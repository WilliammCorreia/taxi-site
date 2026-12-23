/**
 * Récupère auprès de l'IGN les trajets routiers depuis Bazoches et le contour des
 * départements, puis les enregistre dans src/data/. Le site n'appelle donc aucun
 * service extérieur, ni au build, ni chez le visiteur.
 *
 * Documentation : https://geoservices.ign.fr/documentation/services/services-geoplateforme
 */
import { writeFile } from 'node:fs/promises';
import { destinationGroups, origin, type Destination } from '../src/config/destinations.ts';
import type { Department, Point, Route } from '../src/lib/map.ts';

const ROUTES_API = 'https://data.geopf.fr/navigation/itineraire';
const SHAPES_API = 'https://data.geopf.fr/wfs/ows';

interface IgnResponse {
  distance: number;
  duration: number;
  geometry: { coordinates: Point[] };
}

async function fetchRoute({ id, position, map }: Destination): Promise<Route> {
  const query = new URLSearchParams({
    resource: 'bdtopo-osrm',
    start: origin.join(','),
    end: position.join(','),
    profile: 'car',
    optimization: 'fastest',
    distanceUnit: 'kilometer',
    timeUnit: 'minute',
    getSteps: 'false',
  });
  const response = await fetch(`${ROUTES_API}?${query}`);
  if (!response.ok) throw new Error(`${id} : l'API a répondu ${response.status}`);

  const { distance, duration, geometry } = (await response.json()) as IgnResponse;
  return {
    id,
    km: Math.round(distance),
    minutes: Math.round(duration),
    // Le tracé ne sert qu'aux destinations dessinées sur la carte.
    line: map ? thinOut(geometry.coordinates) : [],
  };
}

/** Ne garde qu'un point tous les 700 m environ : invisible à l'échelle de la carte. */
function thinOut(points: Point[]): Point[] {
  const kept: Point[] = [];
  for (const [lon, lat] of points) {
    const last = kept.at(-1);
    if (!last || Math.hypot((lon - last[0]) * 73, (lat - last[1]) * 111) > 0.7) {
      kept.push([Number(lon.toFixed(4)), Number(lat.toFixed(4))]);
    }
  }
  return kept;
}

interface IgnShapes {
  features: {
    properties: { code_insee: string };
    geometry: { coordinates: Point[][][] };
  }[];
}

async function fetchDepartments(): Promise<Department[]> {
  const query = new URLSearchParams({
    SERVICE: 'WFS',
    VERSION: '2.0.0',
    REQUEST: 'GetFeature',
    TYPENAMES: 'ADMINEXPRESS-COG-CARTO-PE.LATEST:departement',
    OUTPUTFORMAT: 'application/json',
    SRSNAME: 'EPSG:4326',
    BBOX: '47.6,-0.4,49.9,5.6,urn:ogc:def:crs:EPSG::4326',
  });
  const response = await fetch(`${SHAPES_API}?${query}`);
  if (!response.ok) throw new Error(`Départements : l'API a répondu ${response.status}`);

  const { features } = (await response.json()) as IgnShapes;
  return features.map(({ properties, geometry }) => ({
    code: properties.code_insee,
    rings: geometry.coordinates.map(([outline = []]) => snap(outline)).filter((ring) => ring.length > 3),
  }));
}

/**
 * Arrondit les points sur une grille de 0,004° (300 m) et retire les doublons.
 * Deux départements voisins partagent les mêmes points : leur frontière reste jointe.
 */
function snap(points: Point[]): Point[] {
  const round = (value: number) => Number((Math.round(value / 0.004) * 0.004).toFixed(3));
  const snapped = points.map(([lon, lat]): Point => [round(lon), round(lat)]);
  return snapped.filter(([lon, lat], i) => lon !== snapped[i - 1]?.[0] || lat !== snapped[i - 1]?.[1]);
}

async function save(name: string, data: unknown): Promise<void> {
  await writeFile(new URL(`../src/data/${name}.json`, import.meta.url), `${JSON.stringify(data)}\n`);
}

const routes: Route[] = [];
for (const destination of destinationGroups.flatMap((group) => group.destinations)) {
  const route = await fetchRoute(destination);
  console.log(`${destination.name} : ${route.km} km, ${route.minutes} min`);
  routes.push(route);
}

await save('routes', routes);
await save('departments', await fetchDepartments());

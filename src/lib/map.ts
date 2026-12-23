export type Point = [longitude: number, latitude: number];

export interface Route {
  id: string;
  km: number;
  minutes: number;
  /** Tracé simplifié du trajet, vide si la destination n'est pas sur la carte. */
  line: Point[];
}

export interface Department {
  code: string;
  /** Contours extérieurs. Plusieurs si le département a des îles. */
  rings: Point[][];
}

/** 95 → « 1 h 35 », arrondi à 5 minutes près : la durée réelle dépend du trafic. */
export function formatDuration(minutes: number): string {
  const rounded = Math.round(minutes / 5) * 5;
  const hours = Math.floor(rounded / 60);
  const rest = rounded % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${String(rest).padStart(2, '0')}`;
}

export interface Bounds {
  west: number;
  east: number;
  south: number;
  north: number;
}

/**
 * Projette des coordonnées GPS sur une image de largeur donnée.
 * Un degré de longitude est plus court qu'un degré de latitude : on corrige avec
 * le cosinus de la latitude moyenne, suffisant à l'échelle de quelques départements.
 */
export function createProjection({ west, east, south, north }: Bounds, width: number) {
  const shrink = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const scale = width / ((east - west) * shrink);

  const project = ([longitude, latitude]: Point): [x: number, y: number] => [
    (longitude - west) * shrink * scale,
    (north - latitude) * scale,
  ];

  const toPath = (points: Point[]): string =>
    points.map((point, i) => `${i === 0 ? 'M' : 'L'}${project(point).map((n) => n.toFixed(1)).join(' ')}`).join('');

  return { width, height: (north - south) * scale, project, toPath };
}

/** Cadre de la carte : de Deauville à l'est du Bassin parisien. */
export const regionalMap = createProjection({ west: -0.25, east: 5.5, south: 47.72, north: 49.72 }, 1220);

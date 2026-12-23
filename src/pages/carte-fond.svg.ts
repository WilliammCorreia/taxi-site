/** Fond de carte : les départements, en gris, avec l'Île-de-France plus soutenue. */
import type { APIRoute } from 'astro';
import departments from '../data/departments.json';
import { regionalMap, type Department, type Point } from '../lib/map.ts';

const ILE_DE_FRANCE = ['75', '77', '78', '91', '92', '93', '94', '95'];

/** Tracé en coordonnées relatives entières : deux fois plus léger que des décimales. */
function toCompactPath(ring: Point[]): string {
  let [x0, y0] = [0, 0];
  let path = '';
  for (const point of ring) {
    const [x, y] = regionalMap.project(point).map((n) => Math.round(n * 2)) as Point;
    if (path === '') path = `M${x} ${y}l`;
    else if (x !== x0 || y !== y0) path += `${x - x0} ${y - y0} `;
    [x0, y0] = [x, y];
  }
  return `${path.trimEnd()}z`;
}

const draw = (list: Department[]) => list.flatMap(({ rings }) => rings.map(toCompactPath)).join('');

export const GET: APIRoute = () => {
  const all = departments as Department[];
  const region = all.filter(({ code }) => ILE_DE_FRANCE.includes(code));
  const others = all.filter(({ code }) => !ILE_DE_FRANCE.includes(code));
  const size = `${Math.round(regionalMap.width * 2)} ${Math.round(regionalMap.height * 2)}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size}"><g stroke="#fff" stroke-width="2.5" stroke-linejoin="round"><path fill="#eff1f3" d="${draw(others)}"/><path fill="#e0e4ea" d="${draw(region)}"/></g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};

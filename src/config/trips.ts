/**
 * Destinations citées sur la page et trajets dessinés sur la carte.
 * Après une modification de `places` ou de `trips`, lancer `npm run map`.
 */
import type { Point } from '../lib/map.ts';

export const destinationGroups = [
  { title: 'Aéroports', names: ['Paris-Orly', 'Paris-Charles-de-Gaulle', 'Beauvais-Tillé'] },
  {
    title: 'Gares',
    names: ['Paris-Montparnasse', 'Paris Gare de Lyon', 'Paris Gare du Nord', 'Massy TGV'],
  },
  {
    title: 'Hôpitaux',
    names: ['André-Mignot au Chesnay', 'Georges-Pompidou', 'Pitié-Salpêtrière', 'Gustave-Roussy'],
  },
  { title: 'Province', names: ['Chartres', 'Orléans', 'Rouen', 'Le Mans', 'Deauville'] },
];

interface Place {
  label: string;
  /** Longitude puis latitude, l'ordre attendu par l'API de l'IGN. */
  position: Point;
  /** De quel côté du point écrire le nom. */
  side: 'left' | 'right' | 'above' | 'above-right';
}

export const places = {
  bazoches: { label: 'Bazoches-sur-Guyonne', position: [1.8567, 48.7861], side: 'left' },
  orly: { label: 'Orly', position: [2.3652, 48.7289], side: 'right' },
  cdg: { label: 'Roissy-CDG', position: [2.5708, 49.0047], side: 'right' },
  beauvais: { label: 'Beauvais', position: [2.1111, 49.4597], side: 'right' },
  paris: { label: 'Paris', position: [2.3205, 48.8412], side: 'right' },
  chartres: { label: 'Chartres', position: [1.4811, 48.4485], side: 'left' },
  orleans: { label: 'Orléans', position: [1.9046, 47.9077], side: 'right' },
  rouen: { label: 'Rouen', position: [1.0943, 49.4489], side: 'above' },
  lemans: { label: 'Le Mans', position: [0.1925, 47.9955], side: 'right' },
  deauville: { label: 'Deauville', position: [0.0756, 49.3594], side: 'above-right' },
} satisfies Record<string, Place>;

export type PlaceId = keyof typeof places;

/** Volontairement pas tous au départ de Bazoches : le taxi prend aussi des courses plus loin. */
export const trips: [from: PlaceId, to: PlaceId][] = [
  ['bazoches', 'cdg'],
  ['bazoches', 'orly'],
  ['bazoches', 'chartres'],
  ['bazoches', 'deauville'],
  ['paris', 'lemans'],
  ['paris', 'rouen'],
  ['orly', 'orleans'],
  ['orly', 'beauvais'],
  ['cdg', 'orleans'],
];

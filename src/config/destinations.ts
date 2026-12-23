/**
 * Destinations affichées dans le tableau des distances.
 * Après une modification, lancer `npm run map` pour recalculer les trajets.
 */
export interface Destination {
  id: string;
  name: string;
  /** Longitude puis latitude, l'ordre attendu par l'API de l'IGN. */
  position: [longitude: number, latitude: number];
  /** Présent si la destination est dessinée sur la carte. `side` : où écrire le nom. */
  map?: { label: string; side: 'left' | 'right' | 'above' | 'above-right' };
}

export interface DestinationGroup {
  title: string;
  destinations: Destination[];
}

/** Mairie de Bazoches-sur-Guyonne. */
export const origin: [longitude: number, latitude: number] = [1.8567, 48.7861];

export const destinationGroups: DestinationGroup[] = [
  {
    title: 'Aéroports',
    destinations: [
      { id: 'orly', name: 'Paris-Orly', position: [2.3652, 48.7289], map: { label: 'Orly', side: 'right' } },
      { id: 'cdg', name: 'Paris-Charles-de-Gaulle', position: [2.5708, 49.0047], map: { label: 'Roissy-CDG', side: 'above' } },
      { id: 'beauvais', name: 'Beauvais-Tillé', position: [2.1111, 49.4597], map: { label: 'Beauvais', side: 'right' } },
    ],
  },
  {
    title: 'Gares',
    destinations: [
      { id: 'massy', name: 'Massy TGV', position: [2.2612, 48.7259] },
      { id: 'montparnasse', name: 'Paris-Montparnasse', position: [2.3205, 48.8412], map: { label: 'Paris', side: 'right' } },
      { id: 'lyon', name: 'Paris Gare de Lyon', position: [2.3735, 48.8448] },
      { id: 'nord', name: 'Paris Gare du Nord', position: [2.3553, 48.8803] },
    ],
  },
  {
    title: 'Hôpitaux',
    destinations: [
      { id: 'mignot', name: 'André-Mignot, Le Chesnay', position: [2.1296, 48.8352] },
      { id: 'pompidou', name: 'Georges-Pompidou, Paris', position: [2.2737, 48.8389] },
      { id: 'pitie', name: 'Pitié-Salpêtrière, Paris', position: [2.3652, 48.8385] },
      { id: 'roussy', name: 'Gustave-Roussy, Villejuif', position: [2.3487, 48.7943] },
    ],
  },
  {
    title: 'Province',
    destinations: [
      { id: 'chartres', name: 'Chartres', position: [1.4811, 48.4485], map: { label: 'Chartres', side: 'left' } },
      { id: 'orleans', name: 'Orléans', position: [1.9046, 47.9077], map: { label: 'Orléans', side: 'right' } },
      { id: 'rouen', name: 'Rouen', position: [1.0943, 49.4489], map: { label: 'Rouen', side: 'above' } },
      { id: 'lemans', name: 'Le Mans', position: [0.1925, 47.9955], map: { label: 'Le Mans', side: 'right' } },
      { id: 'deauville', name: 'Deauville', position: [0.0756, 49.3594], map: { label: 'Deauville', side: 'above-right' } },
    ],
  },
];

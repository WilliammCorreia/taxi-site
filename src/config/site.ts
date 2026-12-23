/**
 * Toutes les informations propres au taxi sont ici, et nulle part ailleurs.
 *
 * Une valeur entourée de `todo(...)` est un exemple. Pour la remplir, remplace
 * tout l'appel par la vraie valeur :
 *
 *   vat: todo('numéro de TVA', 'FR00…')   →   vat: 'FR12345678901'
 *
 * Tant qu'il reste un `todo`, le site affiche un bandeau « aperçu » et demande
 * à Google de ne pas l'indexer. `npm run check:config` liste ce qui manque.
 */

export interface SiteConfig {
  /** Adresse finale du site, sans « / » à la fin. */
  url: string;
  /** Nom affiché dans l'en-tête et transmis à Google. */
  name: string;
  /** Commune de rattachement de la licence (ADS). */
  city: string;
  postalCode: string;
  /** Ville voisine plus connue, celle que les gens tapent dans Google. */
  hub: string;
  /** Communes proches où il prend souvent des clients. */
  nearbyCities: string[];
  /** Numéro français à 10 chiffres. */
  phone: string;
  hours: {
    /** Texte lu par les visiteurs. */
    label: string;
    /** Même information pour Google : https://schema.org/openingHours */
    schema: string;
  };
  driver: {
    name: string;
    experience: string;
  };
  vehicle: {
    model: string;
    type: string;
    passengers: number;
  };
  legal: {
    /** Dénomination exacte au registre du commerce. */
    company: string;
    form: string;
    capital: string;
    address: string;
    /** Numéro et ville du greffe, par exemple « 123 456 789 RCS Versailles ». */
    rcs: string;
    vat: string;
    /** Représentant légal, responsable du contenu du site. */
    director: string;
    /** Hébergeur du site : nom, adresse et téléphone. */
    host: string;
    /** Médiateur de la consommation : nom et site web. */
    mediator: string;
  };
}

const missing: string[] = [];

function todo<T>(label: string, example: T): T {
  missing.push(label);
  return example;
}

export const site: SiteConfig = {
  url: todo('nom de domaine', 'https://taxi-correia.fr'),
  name: 'Taxi Correia Carlos',
  city: 'Bazoches-sur-Guyonne',
  postalCode: '78490',
  hub: 'Montfort-l’Amaury',
  // Les sept communes limitrophes, puis les plus peuplées à moins de 6 km.
  nearbyCities: [
    'Montfort-l’Amaury',
    'Méré',
    'Les Mesnuls',
    'Mareil-le-Guyon',
    'Le Tremblay-sur-Mauldre',
    'Saint-Rémy-l’Honoré',
    'Neauphle-le-Vieux',
    'Jouars-Pontchartrain',
    'Neauphle-le-Château',
    'Villiers-Saint-Frédéric',
  ],
  phone: '0607620067',
  hours: {
    label: '24 h/24',
    schema: 'Mo-Su 00:00-23:59',
  },
  driver: {
    name: 'Carlos Correia',
    experience: 'plus de 30 ans',
  },
  vehicle: {
    model: 'BYD Sealion 7',
    type: 'SUV 100 % électrique',
    passengers: 4,
  },
  legal: {
    company: 'TAXI CORREIA CARLOS',
    form: 'SARL',
    capital: todo('capital social', '… €'),
    address: '11 chemin du Saint-Sacrement, 78490 Bazoches-sur-Guyonne',
    rcs: '834 760 555 RCS Versailles',
    vat: todo('numéro de TVA (calculé depuis le SIREN, à confirmer)', 'FR85 834 760 555'),
    director: 'Carlos Da Balinha Correia, gérant',
    host: 'OVH SAS, 2 rue Kellermann, 59100 Roubaix, téléphone 1007',
    mediator: todo('médiateur de la consommation', 'Nom et site web du médiateur'),
  },
};

export const missingFields: readonly string[] = missing;

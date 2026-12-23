/**
 * Toutes les informations propres au taxi sont ici, et nulle part ailleurs.
 *
 * Une valeur entourée de `todo(...)` est un exemple. Pour la remplir, remplace
 * tout l'appel par la vraie valeur :
 *
 *   city: todo('commune', 'Votre-Ville')   →   city: 'Meaux'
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
  legal: {
    owner: string;
    status: string;
    address: string;
    siret: string;
    /** Hébergeur du site : nom, adresse, téléphone. */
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
  url: todo('nom de domaine', 'https://taxi.example'),
  name: todo('nom commercial', 'Taxi Votre-Ville'),
  city: todo('commune', 'Votre-Ville'),
  postalCode: todo('code postal', '00000'),
  nearbyCities: todo('communes voisines', [
    'Commune-Nord',
    'Commune-Est',
    'Commune-Sud',
    'Commune-Ouest',
    'Commune-sur-Seine',
  ]),
  // 06 39 98 xx xx : plage réservée par l'Arcep à la fiction, n'appelle personne.
  phone: todo('téléphone', '0639980000'),
  hours: todo('horaires', {
    label: 'Tous les jours, de 6 h à 22 h',
    schema: 'Mo-Su 06:00-22:00',
  }),
  legal: {
    owner: todo('nom du titulaire', 'Prénom Nom'),
    status: todo('statut juridique', 'Entrepreneur individuel'),
    address: todo('adresse professionnelle', 'Adresse, code postal, ville'),
    siret: todo('SIRET', '000 000 000 00000'),
    host: todo('hébergeur', 'Nom, adresse et téléphone de l’hébergeur'),
    mediator: todo('médiateur de la consommation', 'Nom et site web du médiateur'),
  },
};

export const missingFields: readonly string[] = missing;

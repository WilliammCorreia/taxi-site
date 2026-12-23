import type { SiteConfig } from '../config/site.ts';
import { toInternationalPhone } from './format.ts';

/**
 * Fiche d'entreprise lisible par Google (JSON-LD).
 * L'adresse se limite à la commune : pas de rue, pour ne pas exposer un domicile.
 */
export function localBusiness(site: SiteConfig, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#taxi`,
    name: site.name,
    legalName: site.legal.company,
    description,
    url: site.url,
    image: `${site.url}/og.png`,
    telephone: toInternationalPhone(site.phone),
    openingHours: site.hours.schema,
    paymentAccepted: 'Espèces, carte bancaire',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      postalCode: site.postalCode,
      addressRegion: 'Île-de-France',
      addressCountry: 'FR',
    },
    areaServed: [site.city, ...site.nearbyCities].map((name) => ({ '@type': 'City', name })),
  };
}

/** Empêche une valeur contenant « </script> » de fermer la balise. */
export function toJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

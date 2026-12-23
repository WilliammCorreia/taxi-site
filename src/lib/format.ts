const NBSP = '\u00A0';

function assertFrenchPhone(phone: string): void {
  if (!/^0[1-9]\d{8}$/.test(phone)) {
    throw new Error(`Numéro invalide : « ${phone} ». Attendu : 10 chiffres, par exemple 0612345678.`);
  }
}

/** 0612345678 → 06 12 34 56 78, avec des espaces insécables. */
export function formatPhone(phone: string): string {
  assertFrenchPhone(phone);
  return (phone.match(/\d{2}/g) ?? []).join(NBSP);
}

/** 0612345678 → +33612345678, le format attendu par les liens tel: et par Google. */
export function toInternationalPhone(phone: string): string {
  assertFrenchPhone(phone);
  return `+33${phone.slice(1)}`;
}

/** « à Meaux », mais « au Pecq » et « aux Ulis ». */
export function atCity(city: string): string {
  if (city.startsWith('Le ')) return `au ${city.slice(3)}`;
  if (city.startsWith('Les ')) return `aux ${city.slice(4)}`;
  return `à ${city}`;
}

# Site taxi

Site vitrine d'un taxi longue distance dans les Yvelines. Un seul objectif : faire appeler.
Astro et TypeScript, HTML statique, aucun JavaScript envoyé au visiteur.

## Démarrer

```bash
npm install
npm run dev
```

| Commande | Rôle |
| --- | --- |
| `npm run build` | Vérifie les types, puis génère le site dans `dist/` |
| `npm run preview` | Sert `dist/` en local |
| `npm test` | Teste le format du numéro, la grammaire de la commune et la carte |
| `npm run map` | Recalcule les distances et la carte avec l'API de l'IGN |
| `npm run check:config` | Liste les informations à remplir avant la mise en ligne |

## Avant la mise en ligne

1. Remplacer chaque `todo(...)` de `src/config/site.ts` par la vraie valeur.
2. Relancer `npm run check:config` jusqu'à ce qu'il n'y ait plus rien.
3. Lancer `npm run build` et publier le contenu de `dist/`.

Tant qu'il reste un `todo`, le site affiche un bandeau « Version de travail » et porte une
balise `noindex` : Google ne référencera pas un faux numéro.

## Où modifier quoi

- `src/config/site.ts` : commune, téléphone, horaires, mentions légales
- `src/config/destinations.ts` : destinations du tableau et de la carte, puis `npm run map`
- `src/components/Booking.astro` : les textes sur la réservation et les tarifs
- `src/assets/voiture.jpg` : photo de la voiture, affichée dès que le fichier existe
- `src/lib/structured-data.ts` : la fiche d'entreprise lue par Google (JSON-LD)
- `public/og.png` : image affichée quand on partage le lien

# Site taxi

Site vitrine d'un taxi en Île-de-France. Un seul objectif : faire appeler.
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
| `npm test` | Teste le format du numéro et la grammaire de la commune |
| `npm run check:config` | Liste les informations à remplir avant la mise en ligne |

## Avant la mise en ligne

1. Remplacer chaque `todo(...)` de `src/config/site.ts` par la vraie valeur.
2. Relancer `npm run check:config` jusqu'à ce qu'il n'y ait plus rien.
3. Lancer `npm run build` et publier le contenu de `dist/`.

Tant qu'il reste un `todo`, le site affiche un bandeau « Aperçu » et porte une
balise `noindex` : Google ne référencera pas un faux numéro.

## Où modifier quoi

- `src/config/site.ts` : commune, téléphone, horaires, mentions légales
- `src/components/Services.astro` : les trois services et leurs destinations
- `src/components/Pricing.astro` : les textes sur le prix
- `src/lib/structured-data.ts` : la fiche d'entreprise lue par Google (JSON-LD)
- `public/og.png` : image affichée quand on partage le lien

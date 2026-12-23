# Site taxi

Site vitrine d'un taxi dans les Yvelines. Un seul objectif : faire appeler.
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
| `npm run map` | Recalcule les tracés de la carte avec l'API de l'IGN |
| `npm run check:config` | Liste les informations à remplir avant la mise en ligne |

## Avant la mise en ligne

1. Remplacer chaque `todo(...)` de `src/config/site.ts` par la vraie valeur.
2. Relancer `npm run check:config` jusqu'à ce qu'il n'y ait plus rien.
3. Fusionner dans `main` : le site part en ligne tout seul (voir plus bas).

Tant qu'il reste un `todo`, le site affiche un bandeau « Version de travail » et porte une
balise `noindex` : Google ne référencera pas un faux numéro.

## Mise en ligne

Chaque push sur `main` lance `.github/workflows/deploy.yml` : tests, build, puis envoi de `dist/`
dans le dossier `www` de l'hébergement OVH, en SFTP. Si une étape échoue, la suivante ne part pas.
Rien n'est supprimé sur le serveur : un fichier retiré du site s'efface à la main.

Secrets à créer dans GitHub (Settings > Secrets and variables > Actions) :

| Secret | Valeur |
| --- | --- |
| `OVH_HOST` | Le serveur FTP, du type `ftp.clusterXXX.hosting.ovh.net` |
| `OVH_LOGIN` | Le login FTP |
| `OVH_PASSWORD` | Le mot de passe FTP |
| `OVH_KNOWN_HOSTS` | Le résultat de `ssh-keygen -F <serveur FTP>`, après une première connexion |

Le dernier prouve que l'on parle bien au serveur d'OVH avant d'envoyer le mot de passe.

## Où modifier quoi

- `src/config/site.ts` : commune, téléphone, horaires, mentions légales
- `src/config/trips.ts` : destinations citées et trajets de la carte, puis `npm run map`
- `src/components/Booking.astro` : les textes sur la réservation et les tarifs
- `src/assets/voiture.jpg` : photo de la voiture, affichée dès que le fichier existe
- `src/lib/structured-data.ts` : la fiche d'entreprise lue par Google (JSON-LD)
- `public/og.png` : image affichée quand on partage le lien

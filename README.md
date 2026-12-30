# Les Box d'Ameley (LBA) : site officiel

Site de LBA : des livres à l'unité et des box de livres à offrir. Pas de panier ni de paiement en ligne :
chaque bouton « Commander » ouvre WhatsApp avec un message déjà rédigé.

- Next.js 16 (App Router, TypeScript), hébergé sur Vercel
- Payload CMS 3 pour l'administration (`/admin`, en français), intégré au même projet
- PostgreSQL chez Neon (`@payloadcms/db-postgres`)
- Photos (couvertures, box) sur Vercel Blob, store **public** (`@payloadcms/storage-vercel-blob`)
- Style « autocollant » repris du logo : contours encre, ombres pleines, Fredoka + Nunito + Caveat

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Accueil : livres et box à égalité, coups de cœur (Tout / Livres / Box), « Être conseillé » en 3 questions, « Prépare ta box cadeau » avec petit mot, comment ça marche |
| `/livres` | Le grand livre « Découvrir » (un chapitre par catégorie, pages qui tournent, une seule page sur mobile), puis tous les livres avec filtres (genre, disponibilité, maison d'édition, tri) |
| `/livres/<adresse>` | Fiche : titre, auteur, prix, photo, résumé, disponibilité, maison d'édition, année ; commande ou alerte « épuisé » sur WhatsApp |
| `/box` | Les box (filtre pour soi / à offrir / pour un enfant), box du mois « bientôt », « Compose ta box », FAQ |
| `/box/<adresse>` | Détail d'une box (la box dessinée s'ouvre si pas de photo), prénom + petit mot, commande WhatsApp |
| `/univers` | L'univers LBA |
| `/contact` | Contacts, formulaire qui rédige un message WhatsApp, FAQ par thème |
| `/infos` | Livraison et paiement, conditions de vente, mentions légales (`#livraison`, `#conditions`, `#mentions`) |
| `/admin` | L'administration Payload |

La loupe de l'en-tête cherche dans les livres, les box et les pages du site.

## Administration (Payload)

- **Livres** : titre, auteur, prix, photo de couverture, maison d'édition, année, catégorie, disponibilité,
  résumé, « Coup de cœur » (accueil), « Fiche d'exemple ».
- **Box** : nom, prix (vide = « Prix à confirmer »), pour qui, disponibilité, phrase d'accroche, contenu
  (une ligne par objet), photo, couleur du dessin quand il n'y a pas de photo, « La plus offerte », ordre.
- **Catégories** : nom, phrase du chapitre, ordre. Chaque catégorie qui a au moins un livre devient un
  chapitre du grand livre « Découvrir ».
- **Photos** : toutes les images envoyées (réduites à 1200 px, en WebP).
- **Réglages du site** : numéro WhatsApp, e-mail, réseaux, horaires, livraison, paiement, prix de la boîte
  de « Compose ta box ».
- **Administrateurs** : les comptes qui peuvent entrer dans l'admin.

## À compléter avec Annette

Tout ce qui est **surligné en jaune entre crochets** sur le site attend une vraie information :

- dans **Admin > Réglages du site** : numéro WhatsApp, e-mail, réseaux, horaires, livraison, paiement, prix de la boîte ;
- dans le code (`src/app/(frontend)/univers`, `infos`, `contact`) : l'histoire de LBA, la photo d'Annette, les délais
  et frais de livraison, retours, mentions légales. Les mentions légales et les conditions de vente sont une
  **trame à faire relire** avant la mise en ligne.

Au premier déploiement, la base reçoit des **exemples** (6 catégories, 8 livres, 5 box inventés, case
« Fiche d'exemple » cochée). Pour les retirer : dans Livres puis dans Box, filtrer sur « Fiche d'exemple »,
tout sélectionner, Supprimer.

## Déployer sur Vercel

1. Importer ce dépôt dans Vercel (Add New > Project).
2. Onglet **Storage** du projet :
   - **Neon** (Postgres) : créer une base et la relier. Vercel ajoute `DATABASE_URL` et `DATABASE_URL_UNPOOLED`.
   - **Blob** : créer un store en accès **Public** et le relier. Vercel ajoute `BLOB_READ_WRITE_TOKEN`.
3. **Settings > Environment Variables** : ajouter `PAYLOAD_SECRET` (longue chaîne aléatoire, 32 caractères ou plus).
4. Redéployer. Le build crée les tables (`payload migrate`) et met les exemples (seulement si la base est vide).
5. Ouvrir tout de suite `https://<ton-site>/admin` et créer le premier compte administrateur
   (tant qu'aucun compte n'existe, le premier visiteur de `/admin` peut le créer).

## En local

```bash
cp .env.example .env   # puis remplir DATABASE_URL et PAYLOAD_SECRET
npm install
npx payload migrate
npm run db:seed
npm run dev
```

Sans `BLOB_READ_WRITE_TOKEN`, les photos sont enregistrées dans le dossier `media/`.

Après un changement de collection : `npx payload migrate:create <nom>` puis commit du fichier créé dans
`src/migrations`.

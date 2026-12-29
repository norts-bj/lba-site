# Les Box d'Ameley (LBA) : site officiel

Site de LBA : des livres à l'unité et des box de livres à offrir. Pas de panier ni de paiement en ligne :
chaque bouton « Commander » ouvre WhatsApp avec un message déjà rédigé.

- Next.js 16 (App Router, TypeScript), hébergé sur Vercel
- PostgreSQL chez Neon, via Prisma 7
- Photos (couvertures, box) sur Vercel Blob (store **public**)
- Espace admin `/admin` protégé par un mot de passe (variable `ADMIN_PASSWORD`)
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
| `/admin` | Livres, box, catégories (chapitres du grand livre), réglages |

La loupe de l'en-tête cherche dans les livres, les box et les pages du site.

## À compléter avec Annette

Tout ce qui est **surligné en jaune entre crochets** sur le site attend une vraie information :

- dans **Admin > Réglages** : numéro WhatsApp, e-mail, réseaux, horaires, livraison, paiement, prix de la boîte de « Compose ta box » ;
- dans le code (`src/app/univers/page.tsx`, `src/app/infos/page.tsx`, `src/app/contact/page.tsx`) : l'histoire de LBA, la photo d'Annette, les délais et frais de livraison, retours, mentions légales. Les mentions légales et les conditions de vente sont une **trame à faire relire** avant la mise en ligne.

Au premier déploiement, la base reçoit des **exemples** (6 catégories, 8 livres, 5 box inventés, marqués
« exemple »). L'admin affiche un bouton « Supprimer les exemples ». Une fiche d'exemple modifiée et
enregistrée devient une vraie fiche.

## Déployer sur Vercel

1. Importer ce dépôt dans Vercel (Add New > Project).
2. Dans le projet Vercel, onglet **Storage** :
   - **Neon** (Postgres) : créer une base et la relier au projet. Vercel ajoute `DATABASE_URL` et `DATABASE_URL_UNPOOLED`.
   - **Blob** : créer un store en accès **Public** et le relier au projet. Vercel ajoute `BLOB_READ_WRITE_TOKEN`.
3. **Settings > Environment Variables** : ajouter
   - `ADMIN_PASSWORD` : le mot de passe de l'espace admin
   - `SESSION_SECRET` : une longue chaîne aléatoire (32 caractères ou plus)
4. Redéployer (Deployments > ⋯ > Redeploy).

Le build lance tout seul `prisma migrate deploy` (création des tables) puis le seed, qui ne remplit la
base que si elle est vide : ce qui est saisi dans l'admin n'est jamais écrasé.

## En local

```bash
cp .env.example .env   # puis remplir les valeurs
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

L'envoi de photos demande un `BLOB_READ_WRITE_TOKEN` valide.

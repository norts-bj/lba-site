// Données de départ, lancées par `payload run src/seed.ts` (à chaque build).
// Ne fait rien si la base contient déjà des livres, des box ou des catégories : ce qu'Annette saisit
// dans l'admin n'est jamais écrasé. Les livres et les box créés ici sont des EXEMPLES (case « Fiche d'exemple »).
import { getPayload } from "payload";
import config from "@payload-config";

const categories: [string, string, string][] = [
  ["roman", "Roman", "Des histoires qui t\u2019emportent, à lire d\u2019une traite ou chapitre après chapitre."],
  ["poesie", "Poésie", "Des mots courts qui restent longtemps. À lire le soir, ou à offrir."],
  ["recit", "Récit", "Des vies racontées de près, comme si on y était."],
  ["jeunesse", "Jeunesse", "Des albums et des histoires à partager avec les plus jeunes."],
  ["essai", "Essai", "Des idées pour penser le monde, sans se prendre la tête."],
  ["nouvelles", "Nouvelles", "Des histoires courtes, parfaites pour un trajet ou une pause."],
];

type B = [string, string, string, number, string, number, string, "DISPONIBLE" | "STOCK_LIMITE" | "SUR_COMMANDE" | "EPUISE", boolean, string];
const books: B[] = [
  ["le-silence-des-lagunes", "Le Silence des lagunes", "Akossiwa Dègbé", 7500, "Éditions Lagune Claire", 2023, "roman", "DISPONIBLE", true,
    "Une femme revient au village de son enfance pour vendre la maison de sa grand-mère. Entre les pirogues immobiles et les voix qui se taisent, elle découvre ce que la famille n'a jamais voulu dire."],
  ["la-maison-aux-volets-bleus", "La Maison aux volets bleus", "Romaric Hounsou", 6000, "Atelier Cauris", 2021, "roman", "STOCK_LIMITE", false,
    "Trois générations sous un même toit, une cour pleine de linge et de secrets. Une chronique tendre et drôle d'une famille qui se dispute pour mieux rester ensemble."],
  ["ce-que-le-vent-dit-aux-palmiers", "Ce que le vent dit aux palmiers", "Inès Ahouansou", 5000, "Éditions Lagune Claire", 2024, "poesie", "DISPONIBLE", true,
    "Quarante poèmes courts écrits au bord de la mer, à l'heure où la chaleur tombe. Une voix simple et précise, qui parle d'attente, de départs et de retours."],
  ["lettres-d-une-saison-seche", "Lettres d'une saison sèche", "Félicien Tossou", 8500, "Presses du Couchant", 2019, "recit", "EPUISE", false,
    "Pendant une année, un instituteur écrit à son frère parti au loin. Ses lettres racontent la classe, la poussière, les petites victoires et l'absence."],
  ["l-enfant-qui-comptait-les-etoiles", "L'Enfant qui comptait les étoiles", "Mireille Agbo", 4500, "Atelier Cauris", 2022, "jeunesse", "DISPONIBLE", true,
    "Kofi ne s'endort jamais avant d'avoir compté toutes les étoiles. Une nuit, il en manque une. Un album à lire à voix haute, dès 5 ans."],
  ["petite-grammaire-des-retours", "Petite grammaire des retours", "Sènan Kpossou", 9000, "Presses du Couchant", 2025, "essai", "SUR_COMMANDE", false,
    "Que veut dire rentrer chez soi quand on a vécu ailleurs ? Un essai personnel et vif, fait de rencontres, de souvenirs et de questions sans réponse toute faite."],
  ["nuits-de-marche", "Nuits de marché", "Gildas Zinsou", 6500, "Éditions Lagune Claire", 2020, "nouvelles", "DISPONIBLE", false,
    "Neuf nouvelles qui se passent toutes entre la fermeture des étals et le lever du jour. Des vendeuses, un gardien, un voleur maladroit, et beaucoup de lumière de lampe."],
  ["le-jardin-d-indigo", "Le Jardin d'indigo", "Prisca Dossou", 7000, "Atelier Cauris", 2024, "roman", "DISPONIBLE", false,
    "Une teinturière hérite d'un atelier en ruine et d'un carnet de recettes de couleurs. Pour le sauver, elle devra apprendre à faire confiance à ceux qu'elle évitait."],
];

type X = [string, string, number, "MOI" | "OFFRIR" | "ENFANT", "DISPONIBLE" | "STOCK_LIMITE", string, string[], "ROUGE" | "MIEL" | "ROSE" | "SAUGE" | "CIEL", boolean];
const boxes: X[] = [
  ["box-decouverte", "Box Découverte", 9500, "MOI", "DISPONIBLE", "Un roman choisi pour toi, selon ce que tu aimes lire.", ["Un roman choisi selon tes goûts", "Un marque-page illustré", "Un petit mot écrit à la main"], "SAUGE", false],
  ["box-cadeau", "Box Cadeau", 16000, "OFFRIR", "DISPONIBLE", "Deux livres et un joli emballage, pour offrir sans te tromper.", ["Deux livres choisis ensemble", "Un emballage cadeau soigné", "Une carte avec ton message"], "ROUGE", true],
  ["box-jeunesse", "Box Jeunesse", 7500, "ENFANT", "STOCK_LIMITE", "Un album à lire ensemble et une activité pour prolonger l\u2019histoire.", ["Un album jeunesse", "Une activité à faire après la lecture", "Un marque-page à colorier"], "MIEL", false],
  ["box-poesie", "Box Poésie", 8000, "MOI", "DISPONIBLE", "Un recueil de poèmes et de quoi écrire les tiens.", ["Un recueil de poésie", "Un petit carnet pour écrire", "Un marque-page illustré"], "CIEL", false],
  ["box-anniversaire", "Box Anniversaire", 12000, "OFFRIR", "DISPONIBLE", "Un livre, une carte d\u2019anniversaire et une boîte qui fait la fête.", ["Un livre choisi pour la personne", "Une carte d\u2019anniversaire", "Un emballage festif"], "ROSE", false],
];

async function main() {
  const payload = await getPayload({ config });
  const counts = await Promise.all(
    (["categories", "books", "boxes"] as const).map((collection) => payload.count({ collection }).then((r) => r.totalDocs)),
  );
  if (counts.some((n) => n > 0)) {
    console.log("Base déjà remplie : rien à faire.");
    return;
  }
  const ids: Record<string, number> = {};
  for (const [i, [slug, name, blurb]] of categories.entries()) {
    ids[slug] = (await payload.create({ collection: "categories", data: { slug, name, blurb, position: i + 1 } })).id;
  }
  for (const [slug, title, author, price, publisher, year, cat, availability, featured, summary] of books) {
    await payload.create({
      collection: "books",
      data: { slug, title, author, price, publisher, year, category: ids[cat], availability, featured, summary, isSample: true },
    });
  }
  for (const [i, [slug, name, price, audience, availability, line, items, color, featured]] of boxes.entries()) {
    await payload.create({
      collection: "boxes",
      data: { slug, name, price, audience, availability, line, items: items.join("\n"), color, featured, position: i + 1, isSample: true },
    });
  }
  console.log(`Exemples créés : ${categories.length} catégories, ${books.length} livres, ${boxes.length} box.`);
}

await main();
process.exit(0);

import type { CollectionConfig } from "payload";
import { slugField } from "./fields";

// Une catégorie de livres = un chapitre du grand livre « Découvrir » (s'il a au moins un livre).
export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "Catégorie", plural: "Catégories" },
  admin: { useAsTitle: "name", group: "Catalogue", defaultColumns: ["name", "position"] },
  access: { read: () => true },
  defaultSort: "position",
  fields: [
    { name: "name", label: "Nom", type: "text", required: true, maxLength: 60 },
    { name: "blurb", label: "Phrase du chapitre (page de gauche du grand livre)", type: "textarea", maxLength: 240 },
    slugField("categories", "name", ""),
    { name: "position", label: "Ordre d'affichage", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};

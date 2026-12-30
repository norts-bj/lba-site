import type { CollectionConfig } from "payload";
import { AVAILABILITY_OPTIONS, sampleField, slugField } from "./fields";

export const Books: CollectionConfig = {
  slug: "books",
  labels: { singular: "Livre", plural: "Livres" },
  admin: {
    useAsTitle: "title",
    group: "Catalogue",
    defaultColumns: ["title", "author", "price", "category", "availability", "featured"],
    listSearchableFields: ["title", "author", "publisher"],
  },
  access: { read: () => true },
  defaultSort: "-createdAt",
  fields: [
    { name: "title", label: "Titre", type: "text", required: true, maxLength: 160 },
    {
      type: "row",
      fields: [
        { name: "author", label: "Auteur", type: "text", required: true, maxLength: 120 },
        { name: "price", label: "Prix (FCFA)", type: "number", required: true, min: 0 },
      ],
    },
    { name: "cover", label: "Photo de couverture", type: "upload", relationTo: "media" },
    {
      type: "row",
      fields: [
        { name: "publisher", label: "Maison d'édition", type: "text", maxLength: 120 },
        { name: "year", label: "Année de parution", type: "number", min: 1000, max: 2100 },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "category", label: "Catégorie", type: "relationship", relationTo: "categories", index: true },
        { name: "availability", label: "Disponibilité", type: "select", required: true, defaultValue: "DISPONIBLE", options: AVAILABILITY_OPTIONS },
      ],
    },
    { name: "summary", label: "Résumé", type: "textarea", maxLength: 3000 },
    {
      name: "featured",
      label: "Coup de cœur",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "Mis en avant sur l'accueil." },
    },
    sampleField,
    slugField("books", "title", "/livres/"),
  ],
};

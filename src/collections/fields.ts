import type { Field, FieldHook } from "payload";
import { slugify } from "../lib/format";

export const AVAILABILITY_OPTIONS = [
  { label: "Disponible", value: "DISPONIBLE" },
  { label: "Stock limité", value: "STOCK_LIMITE" },
  { label: "Sur commande", value: "SUR_COMMANDE" },
  { label: "Épuisé", value: "EPUISE" },
];

// Adresse de la page, tirée du titre et rendue unique (« mon-livre », puis « mon-livre-2 »…).
function uniqueSlug(collection: "books" | "boxes" | "categories", from: string): FieldHook {
  return async ({ value, data, req, originalDoc }) => {
    const root = slugify(value || data?.[from] || "");
    let slug = root;
    for (let i = 2; ; i++) {
      const { docs } = await req.payload.find({
        collection,
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
        req,
      });
      if (!docs.length || docs[0].id === originalDoc?.id) return slug;
      slug = `${root}-${i}`;
    }
  };
}

export function slugField(collection: "books" | "boxes" | "categories", from: string, path: string): Field {
  return {
    name: "slug",
    label: "Adresse de la page",
    type: "text",
    unique: true,
    index: true,
    admin: {
      position: "sidebar",
      description: "Laisser vide : remplie à partir du nom." + (path ? ` La page sera ${path}<adresse>.` : ""),
    },
    hooks: { beforeValidate: [uniqueSlug(collection, from)] },
  };
}

export const sampleField: Field = {
  name: "isSample",
  label: "Fiche d'exemple",
  type: "checkbox",
  defaultValue: false,
  index: true,
  admin: { position: "sidebar", description: "Fiche inventée pour la démonstration. Décoche-la quand la fiche est vraie, ou supprime-la." },
};

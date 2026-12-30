import type { CollectionConfig } from "payload";
import { AVAILABILITY_OPTIONS, sampleField, slugField } from "./fields";

export const Boxes: CollectionConfig = {
  slug: "boxes",
  labels: { singular: "Box", plural: "Box" },
  admin: { useAsTitle: "name", group: "Catalogue", defaultColumns: ["name", "price", "audience", "availability", "position"] },
  access: { read: () => true },
  defaultSort: "position",
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", label: "Nom de la box", type: "text", required: true, maxLength: 120 },
        { name: "price", label: "Prix (FCFA)", type: "number", min: 0, admin: { description: "Vide : « Prix à confirmer »." } },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "audience",
          label: "Pour qui",
          type: "select",
          required: true,
          defaultValue: "OFFRIR",
          options: [
            { label: "Pour soi", value: "MOI" },
            { label: "À offrir", value: "OFFRIR" },
            { label: "Pour un enfant", value: "ENFANT" },
          ],
        },
        { name: "availability", label: "Disponibilité", type: "select", required: true, defaultValue: "DISPONIBLE", options: AVAILABILITY_OPTIONS },
      ],
    },
    { name: "line", label: "Phrase d'accroche", type: "text", maxLength: 240 },
    { name: "items", label: "Ce qu'il y a dedans (une ligne par objet)", type: "textarea" },
    { name: "photo", label: "Photo de la box", type: "upload", relationTo: "media" },
    {
      name: "color",
      label: "Couleur du dessin (quand il n'y a pas de photo)",
      type: "select",
      required: true,
      defaultValue: "ROUGE",
      options: [
        { label: "Rouge", value: "ROUGE" },
        { label: "Miel", value: "MIEL" },
        { label: "Rose", value: "ROSE" },
        { label: "Sauge", value: "SAUGE" },
        { label: "Ciel", value: "CIEL" },
      ],
    },
    {
      name: "featured",
      label: "« La plus offerte »",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "Badge sur la carte, et la box passe en premier sur l'accueil." },
    },
    { name: "position", label: "Ordre d'affichage", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
    sampleField,
    slugField("boxes", "name", "/box/"),
  ],
};

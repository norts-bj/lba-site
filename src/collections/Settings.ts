import type { GlobalConfig } from "payload";

// Infos reprises sur tout le site. Un champ vide s'affiche comme un emplacement surligné à compléter.
export const Settings: GlobalConfig = {
  slug: "settings",
  label: "Réglages du site",
  admin: { group: "Réglages" },
  access: { read: () => true },
  fields: [
    {
      name: "whatsappNumber",
      label: "Numéro WhatsApp de LBA",
      type: "text",
      admin: { description: "Chiffres seulement, avec l'indicatif sans + (ex : 2290100000000). Tous les boutons « Commander » écrivent à ce numéro." },
      validate: (v: string | null | undefined) => !v || /^\d{8,15}$/.test(v) || "Chiffres seulement, 8 à 15, indicatif compris",
    },
    { name: "email", label: "Adresse e-mail", type: "email", admin: { description: "Affichée sur la page Contact." } },
    { name: "socials", label: "Réseaux sociaux", type: "text", admin: { description: "Par exemple : Instagram @…, Facebook …" } },
    { name: "hours", label: "Horaires de réponse", type: "text", admin: { description: "Par exemple : du lundi au samedi, de 9 h à 19 h." } },
    { name: "delivery", label: "Livraison (zones et délais)", type: "text", admin: { description: "Une phrase, reprise sur l'accueil, les box, la FAQ et les infos pratiques." } },
    { name: "payment", label: "Moyens de paiement", type: "text", admin: { description: "Une phrase, par exemple : Mobile Money ou espèces à la livraison." } },
    { name: "boxPrice", label: "Prix de la boîte (Compose ta box)", type: "text", admin: { description: "Ce qui s'ajoute au prix du livre, par exemple 3 000 FCFA." } },
  ],
};

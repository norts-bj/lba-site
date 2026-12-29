// Petites fonctions partagées par le serveur et le navigateur.

export const COLORS = {
  ink: "#2A1E16",
  red: "#CC2226",
  miel: "#F9C676",
  rose: "#F4B6C2",
  sauge: "#BEC06F",
  ciel: "#A9DCE3",
} as const;

// Fonds qui tournent sur les cartes quand il n'y a pas encore de photo.
export const TONES = [COLORS.miel, COLORS.ciel, COLORS.rose, COLORS.sauge];

export function money(n: number | null | undefined) {
  if (n === null || n === undefined) return "Prix à confirmer";
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " FCFA";
}

export function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "fiche"
  );
}

// Recherche sans accents ni majuscules.
export function norm(t: string | null | undefined) {
  return String(t || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export const AVAILABILITY = {
  DISPONIBLE: { label: "Disponible", bg: COLORS.sauge },
  STOCK_LIMITE: { label: "Stock limité", bg: COLORS.miel },
  SUR_COMMANDE: { label: "Sur commande", bg: COLORS.ciel },
  EPUISE: { label: "Épuisé", bg: COLORS.rose },
} as const;
export type AvailabilityKey = keyof typeof AVAILABILITY;

export const AUDIENCE = {
  MOI: "Pour soi",
  OFFRIR: "À offrir",
  ENFANT: "Pour un enfant",
} as const;
export type AudienceKey = keyof typeof AUDIENCE;

// Couleurs d'une box dessinée (sans photo) : fond de carte, boîte, couvercle, ruban, livres.
export const BOX_COLORS = {
  ROUGE: { label: "Rouge", ground: COLORS.ciel, bg: COLORS.red, lid: "#B01E22", ribbon: COLORS.miel, book1: COLORS.miel, book2: COLORS.sauge },
  MIEL: { label: "Miel", ground: COLORS.rose, bg: COLORS.miel, lid: "#E8B260", ribbon: COLORS.ciel, book1: COLORS.ciel, book2: COLORS.red },
  ROSE: { label: "Rose", ground: COLORS.miel, bg: COLORS.rose, lid: "#E7A3B1", ribbon: COLORS.sauge, book1: COLORS.red, book2: COLORS.ciel },
  SAUGE: { label: "Sauge", ground: COLORS.miel, bg: COLORS.sauge, lid: "#A9AB57", ribbon: COLORS.rose, book1: COLORS.red, book2: COLORS.ciel },
  CIEL: { label: "Ciel", ground: COLORS.sauge, bg: COLORS.ciel, lid: "#93C9D1", ribbon: COLORS.red, book1: COLORS.rose, book2: COLORS.miel },
} as const;
export type BoxColorKey = keyof typeof BOX_COLORS;

export const HELLO = "Bonjour Les Box d\u2019Ameley, ";

// Lien WhatsApp avec un message déjà rédigé. Sans numéro, WhatsApp laisse choisir le contact.
export function waLink(number: string, text: string) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function isNew(year: number | null | undefined) {
  return !!year && year >= new Date().getFullYear() - 1;
}

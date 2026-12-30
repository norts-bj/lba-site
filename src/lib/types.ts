import type { AudienceKey, AvailabilityKey, BoxColorKey } from "./format";

export type Settings = {
  whatsappNumber: string;
  email: string;
  socials: string;
  hours: string;
  delivery: string; // zones et délais, en une phrase
  payment: string; // moyens de paiement, en une phrase
  boxPrice: string; // prix de la boîte pour « Compose ta box »
};

export type CategoryView = {
  id: string;
  slug: string;
  name: string;
  blurb: string | null;
  position: number;
};

export type BookView = {
  id: string;
  slug: string;
  title: string;
  author: string;
  price: number;
  publisher: string | null;
  year: number | null;
  categoryId: string | null;
  category: string | null;
  availability: AvailabilityKey;
  summary: string | null;
  coverUrl: string | null; // photo réduite (listes)
  coverLarge: string | null; // photo entière (fiche)
  featured: boolean;
  isSample: boolean;
  createdAt: string;
};

export type BoxView = {
  id: string;
  slug: string;
  name: string;
  price: number | null;
  audience: AudienceKey;
  availability: AvailabilityKey;
  line: string | null;
  items: string[];
  photoUrl: string | null;
  photoLarge: string | null;
  color: BoxColorKey;
  featured: boolean;
  position: number;
  isSample: boolean;
};

// Ce dont la recherche a besoin, chargé une fois avec la page.
export type SearchIndex = {
  books: { slug: string; title: string; author: string; category: string | null; publisher: string | null }[];
  boxes: { slug: string; name: string; line: string | null; audience: AudienceKey; items: string[] }[];
};

import "server-only";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import type { BookView, BoxView, CategoryView, SearchIndex, Settings } from "./types";
import type { Book, Box, Category, Media } from "@/payload-types";
import type { AudienceKey, AvailabilityKey, BoxColorKey } from "./format";

// Lectures du catalogue via l'API locale de Payload (sans passer par le réseau).

const payload = () => getPayload({ config });

function mediaUrl(m: number | Media | null | undefined, size?: "card") {
  if (!m || typeof m === "number") return null;
  return (size && m.sizes?.[size]?.url) || m.url || null;
}

function catOf(c: number | Category | null | undefined) {
  return c && typeof c === "object" ? c : null;
}

function bookView(b: Book): BookView {
  const c = catOf(b.category);
  return {
    id: String(b.id),
    slug: b.slug || String(b.id),
    title: b.title,
    author: b.author,
    price: b.price,
    publisher: b.publisher || null,
    year: b.year ?? null,
    categoryId: c ? String(c.id) : typeof b.category === "number" ? String(b.category) : null,
    category: c?.name ?? null,
    availability: b.availability as AvailabilityKey,
    summary: b.summary || null,
    coverUrl: mediaUrl(b.cover, "card"),
    coverLarge: mediaUrl(b.cover),
    featured: !!b.featured,
    isSample: !!b.isSample,
    createdAt: b.createdAt,
  };
}

function boxView(b: Box): BoxView {
  return {
    id: String(b.id),
    slug: b.slug || String(b.id),
    name: b.name,
    price: b.price ?? null,
    audience: b.audience as AudienceKey,
    availability: b.availability as AvailabilityKey,
    line: b.line || null,
    items: (b.items || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    photoUrl: mediaUrl(b.photo, "card"),
    photoLarge: mediaUrl(b.photo),
    color: b.color as BoxColorKey,
    featured: !!b.featured,
    position: b.position || 0,
    isSample: !!b.isSample,
  };
}

export async function getSettings(): Promise<Settings> {
  const s = await (await payload()).findGlobal({ slug: "settings" });
  return {
    whatsappNumber: (s.whatsappNumber || "").replace(/\D/g, ""),
    email: s.email || "",
    socials: s.socials || "",
    hours: s.hours || "",
    delivery: s.delivery || "",
    payment: s.payment || "",
    boxPrice: s.boxPrice || "",
  };
}

export async function getCategories(): Promise<CategoryView[]> {
  const { docs } = await (await payload()).find({ collection: "categories", sort: ["position", "name"], limit: 200, depth: 0 });
  return docs.map((c) => ({ id: String(c.id), slug: c.slug || String(c.id), name: c.name, blurb: c.blurb || null, position: c.position || 0 }));
}

export async function getBooks(where: Where = {}): Promise<BookView[]> {
  const { docs } = await (await payload()).find({ collection: "books", where, sort: "-createdAt", limit: 1000, depth: 1 });
  return docs.map(bookView);
}

export async function getBook(slug: string): Promise<BookView | null> {
  const { docs } = await (await payload()).find({ collection: "books", where: { slug: { equals: slug } }, limit: 1, depth: 1 });
  return docs[0] ? bookView(docs[0]) : null;
}

export async function getBoxes(): Promise<BoxView[]> {
  const { docs } = await (await payload()).find({ collection: "boxes", sort: ["position", "createdAt"], limit: 200, depth: 1 });
  return docs.map(boxView);
}

export async function getBox(slug: string): Promise<BoxView | null> {
  const { docs } = await (await payload()).find({ collection: "boxes", where: { slug: { equals: slug } }, limit: 1, depth: 1 });
  return docs[0] ? boxView(docs[0]) : null;
}

export async function getSearchIndex(): Promise<SearchIndex> {
  const [books, boxes] = await Promise.all([getBooks(), getBoxes()]);
  return {
    books: books.map((b) => ({ slug: b.slug, title: b.title, author: b.author, publisher: b.publisher, category: b.category })),
    boxes: boxes.map((b) => ({ slug: b.slug, name: b.name, line: b.line, audience: b.audience, items: b.items })),
  };
}

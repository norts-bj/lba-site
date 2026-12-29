import "server-only";
import { connection } from "next/server";
import { db } from "./db";
import type { BookView, BoxView, CategoryView, SearchIndex, Settings } from "./types";
import type { Prisma } from "@/generated/prisma/client";

// Lectures de la base. connection() : on lit à chaque requête, jamais pendant le build,
// pour que les changements de l'admin soient visibles tout de suite.

export const SETTING_KEYS = ["whatsappNumber", "email", "socials", "hours", "delivery", "payment", "boxPrice"] as const;

export async function getSettings(): Promise<Settings> {
  await connection();
  const rows = await db.setting.findMany();
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value])) as Record<string, string>;
  return {
    whatsappNumber: map.whatsappNumber || "",
    email: map.email || "",
    socials: map.socials || "",
    hours: map.hours || "",
    delivery: map.delivery || "",
    payment: map.payment || "",
    boxPrice: map.boxPrice || "",
  };
}

export async function getCategories(): Promise<CategoryView[]> {
  await connection();
  const rows = await db.category.findMany({
    orderBy: [{ position: "asc" }, { name: "asc" }],
    include: { _count: { select: { books: true } } },
  });
  return rows.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    blurb: c.blurb,
    position: c.position,
    bookCount: c._count.books,
  }));
}

const bookInclude = { category: { select: { name: true } } } satisfies Prisma.BookInclude;
type BookRow = Prisma.BookGetPayload<{ include: typeof bookInclude }>;

function bookView(b: BookRow): BookView {
  return {
    id: b.id,
    slug: b.slug,
    title: b.title,
    author: b.author,
    price: b.price,
    publisher: b.publisher,
    year: b.year,
    categoryId: b.categoryId,
    category: b.category?.name ?? null,
    availability: b.availability,
    summary: b.summary,
    coverUrl: b.coverUrl,
    featured: b.featured,
    isSample: b.isSample,
    createdAt: b.createdAt.toISOString(),
  };
}

export async function getBooks(where: Prisma.BookWhereInput = {}): Promise<BookView[]> {
  await connection();
  const rows = await db.book.findMany({ where, include: bookInclude, orderBy: [{ createdAt: "desc" }] });
  return rows.map(bookView);
}

export async function getBook(slug: string): Promise<BookView | null> {
  await connection();
  const row = await db.book.findUnique({ where: { slug }, include: bookInclude });
  return row ? bookView(row) : null;
}

type BoxRow = Prisma.BoxGetPayload<object>;
function boxView(b: BoxRow): BoxView {
  return {
    id: b.id,
    slug: b.slug,
    name: b.name,
    price: b.price,
    audience: b.audience,
    availability: b.availability,
    line: b.line,
    items: b.items,
    photoUrl: b.photoUrl,
    color: b.color,
    featured: b.featured,
    position: b.position,
    isSample: b.isSample,
  };
}

export async function getBoxes(): Promise<BoxView[]> {
  await connection();
  const rows = await db.box.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  return rows.map(boxView);
}

export async function getBox(slug: string): Promise<BoxView | null> {
  await connection();
  const row = await db.box.findUnique({ where: { slug } });
  return row ? boxView(row) : null;
}

export async function getSearchIndex(): Promise<SearchIndex> {
  await connection();
  const [books, boxes] = await Promise.all([
    db.book.findMany({
      select: { slug: true, title: true, author: true, publisher: true, category: { select: { name: true } } },
      orderBy: { title: "asc" },
    }),
    db.box.findMany({
      select: { slug: true, name: true, line: true, audience: true, items: true },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    }),
  ]);
  return {
    books: books.map((b) => ({ slug: b.slug, title: b.title, author: b.author, publisher: b.publisher, category: b.category?.name ?? null })),
    boxes,
  };
}

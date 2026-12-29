import type { Metadata } from "next";
import { getBooks, getCategories } from "@/lib/catalog";
import { BooksView } from "@/components/books/books-view";
import type { Chapter } from "@/components/books/discover";

export const metadata: Metadata = { title: "Les livres" };

const DEFAULT_BLURB = "Une sélection de livres choisis avec soin.";

export default async function BooksPage() {
  const [books, categories] = await Promise.all([getBooks(), getCategories()]);
  // Un chapitre du grand livre par catégorie qui a au moins un livre, dans l'ordre choisi dans l'admin.
  const chapters: Chapter[] = categories
    .map((c) => ({ name: c.name, blurb: c.blurb || DEFAULT_BLURB, books: books.filter((b) => b.categoryId === c.id) }))
    .filter((c) => c.books.length);
  return <BooksView books={books} chapters={chapters} />;
}

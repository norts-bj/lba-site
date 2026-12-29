import type { Metadata } from "next";
import { getBooks, getBoxes, getCategories, getSettings } from "@/lib/catalog";
import { isAdmin } from "@/lib/session";
import { Login } from "@/components/admin/login";
import { AdminPanel } from "@/components/admin/admin-panel";

export const metadata: Metadata = { title: "Espace admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isAdmin())) return <Login />;
  const [books, boxes, categories, settings] = await Promise.all([getBooks(), getBoxes(), getCategories(), getSettings()]);
  return <AdminPanel books={books} boxes={boxes} categories={categories} settings={settings} />;
}

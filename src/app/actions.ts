"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";
import { z } from "zod";
import { db } from "@/lib/db";
import { checkPassword, clearSession, createSession, requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/format";
import { SETTING_KEYS } from "@/lib/catalog";

// Toutes les écritures passent par ici et vérifient la session admin côté serveur.

export type ActionResult = { ok: boolean; message: string; id?: string };

const fail = (message: string): ActionResult => ({ ok: false, message });

function refresh() {
  revalidatePath("/", "layout");
}

// Seules les adresses de Vercel Blob sont acceptées pour les photos.
function isBlobUrl(u: string) {
  try {
    const url = new URL(u);
    return url.protocol === "https:" && url.hostname.endsWith(".blob.vercel-storage.com");
  } catch {
    return false;
  }
}

async function deleteBlobs(urls: (string | null | undefined)[]) {
  const list = urls.filter((u): u is string => !!u && isBlobUrl(u));
  if (!list.length || !process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    await del(list);
  } catch (e) {
    console.error("Suppression Blob impossible", e);
  }
}

// Adresse unique à partir d'un titre : « mon-livre », sinon « mon-livre-2 »…
async function uniqueSlug(base: string, taken: (slug: string) => Promise<boolean>) {
  const root = slugify(base);
  let slug = root;
  for (let i = 2; await taken(slug); i++) slug = `${root}-${i}`;
  return slug;
}

/* ---------- Connexion admin ---------- */

const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60 * 1000;

async function clientIp() {
  const h = await headers();
  return h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnue";
}

export async function login(password: string): Promise<ActionResult> {
  const ip = await clientIp();
  const since = new Date(Date.now() - WINDOW_MS);
  const fails = await db.loginAttempt.count({ where: { ip, createdAt: { gte: since } } });
  if (fails >= MAX_FAILS) return fail("Trop d'essais. Réessaie dans 15 minutes.");

  if (typeof password !== "string" || !checkPassword(password)) {
    await db.loginAttempt.create({ data: { ip } });
    await db.loginAttempt.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 86400000) } } });
    return fail("Mot de passe incorrect.");
  }
  await db.loginAttempt.deleteMany({ where: { ip } });
  await createSession();
  refresh();
  return { ok: true, message: "Connectée." };
}

export async function logout(): Promise<ActionResult> {
  await clearSession();
  refresh();
  return { ok: true, message: "Déconnectée." };
}

/* ---------- Champs communs ---------- */

const optText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `${max} caractères maximum`)
    .optional()
    .nullable()
    .transform((v) => v || null);

const photo = z
  .string()
  .optional()
  .nullable()
  .transform((v) => v || null)
  .refine((v) => v === null || isBlobUrl(v), "Photo invalide.");

const availability = z.enum(["DISPONIBLE", "STOCK_LIMITE", "SUR_COMMANDE", "EPUISE"]);

/* ---------- Livres ---------- */

const bookSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Le titre est obligatoire").max(160),
  author: z.string().trim().min(1, "L'auteur est obligatoire").max(120),
  price: z.coerce.number().int("Prix en nombre entier").min(0, "Prix positif").max(10_000_000),
  publisher: optText(120),
  year: z
    .union([z.literal(""), z.coerce.number().int().min(1000, "Année invalide").max(2100, "Année invalide")])
    .optional()
    .nullable()
    .transform((v) => (v === "" || v === undefined ? null : v)),
  categoryId: optText(40),
  availability,
  summary: optText(3000),
  coverUrl: photo,
  featured: z.boolean(),
});
export type BookInput = z.input<typeof bookSchema>;

export async function saveBook(input: BookInput): Promise<ActionResult> {
  await requireAdmin();
  const parsed = bookSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Données invalides");
  const { id, ...d } = parsed.data;
  if (d.categoryId && !(await db.category.findUnique({ where: { id: d.categoryId } })))
    return fail("Catégorie introuvable.");

  if (id) {
    const old = await db.book.findUnique({ where: { id } });
    if (!old) return fail("Livre introuvable.");
    await db.book.update({ where: { id }, data: { ...d, isSample: false } });
    if (old.coverUrl && old.coverUrl !== d.coverUrl) await deleteBlobs([old.coverUrl]);
    refresh();
    return { ok: true, message: "Livre enregistré.", id };
  }
  const slug = await uniqueSlug(d.title, async (s) => !!(await db.book.findUnique({ where: { slug: s } })));
  const created = await db.book.create({ data: { ...d, slug } });
  refresh();
  return { ok: true, message: "Livre ajouté.", id: created.id };
}

export async function deleteBook(id: string): Promise<ActionResult> {
  await requireAdmin();
  const old = await db.book.findUnique({ where: { id } });
  if (!old) return fail("Livre introuvable.");
  await db.book.delete({ where: { id } });
  await deleteBlobs([old.coverUrl]);
  refresh();
  return { ok: true, message: "Livre supprimé." };
}

/* ---------- Box ---------- */

const boxSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Le nom de la box est obligatoire").max(120),
  price: z
    .union([z.literal(""), z.coerce.number().int("Prix en nombre entier").min(0, "Prix positif").max(10_000_000)])
    .optional()
    .nullable()
    .transform((v) => (v === "" || v === undefined ? null : v)),
  audience: z.enum(["MOI", "OFFRIR", "ENFANT"]),
  availability,
  line: optText(240),
  items: z.array(z.string().trim().min(1).max(120)).max(20, "20 éléments maximum"),
  photoUrl: photo,
  color: z.enum(["ROUGE", "MIEL", "ROSE", "SAUGE", "CIEL"]),
  featured: z.boolean(),
  position: z.coerce.number().int().min(0).max(999).default(0),
});
export type BoxInput = z.input<typeof boxSchema>;

export async function saveBox(input: BoxInput): Promise<ActionResult> {
  await requireAdmin();
  const parsed = boxSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Données invalides");
  const { id, ...d } = parsed.data;

  if (id) {
    const old = await db.box.findUnique({ where: { id } });
    if (!old) return fail("Box introuvable.");
    await db.box.update({ where: { id }, data: { ...d, isSample: false } });
    if (old.photoUrl && old.photoUrl !== d.photoUrl) await deleteBlobs([old.photoUrl]);
    refresh();
    return { ok: true, message: "Box enregistrée.", id };
  }
  const slug = await uniqueSlug(d.name, async (s) => !!(await db.box.findUnique({ where: { slug: s } })));
  const created = await db.box.create({ data: { ...d, slug } });
  refresh();
  return { ok: true, message: "Box ajoutée.", id: created.id };
}

export async function deleteBox(id: string): Promise<ActionResult> {
  await requireAdmin();
  const old = await db.box.findUnique({ where: { id } });
  if (!old) return fail("Box introuvable.");
  await db.box.delete({ where: { id } });
  await deleteBlobs([old.photoUrl]);
  refresh();
  return { ok: true, message: "Box supprimée." };
}

/* ---------- Catégories (chapitres du grand livre) ---------- */

const categorySchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Le nom est obligatoire").max(60),
  blurb: optText(240),
  position: z.coerce.number().int().min(0).max(999).default(0),
});
export type CategoryInput = z.input<typeof categorySchema>;

export async function saveCategory(input: CategoryInput): Promise<ActionResult> {
  await requireAdmin();
  const parsed = categorySchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Données invalides");
  const { id, ...d } = parsed.data;
  if (id) {
    await db.category.update({ where: { id }, data: d });
    refresh();
    return { ok: true, message: "Catégorie enregistrée.", id };
  }
  const slug = await uniqueSlug(d.name, async (s) => !!(await db.category.findUnique({ where: { slug: s } })));
  const created = await db.category.create({ data: { ...d, slug } });
  refresh();
  return { ok: true, message: "Catégorie ajoutée.", id: created.id };
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  await requireAdmin();
  // Les livres de cette catégorie restent, sans catégorie.
  await db.category.delete({ where: { id } });
  refresh();
  return { ok: true, message: "Catégorie supprimée. Ses livres sont restés, sans catégorie." };
}

/* ---------- Réglages ---------- */

const settingsSchema = z.object(
  Object.fromEntries(SETTING_KEYS.map((k) => [k, z.string().trim().max(400)])) as Record<
    (typeof SETTING_KEYS)[number],
    z.ZodString
  >,
);

export async function saveSettings(input: Record<string, string>): Promise<ActionResult> {
  await requireAdmin();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Données invalides");
  const d = parsed.data;
  if (d.whatsappNumber && !/^\+?[\d\s.-]{8,20}$/.test(d.whatsappNumber))
    return fail("Numéro WhatsApp invalide : chiffres avec l'indicatif, par exemple 229 01 00 00 00 00.");
  await db.$transaction(
    SETTING_KEYS.map((key) =>
      db.setting.upsert({ where: { key }, create: { key, value: d[key] }, update: { value: d[key] } }),
    ),
  );
  refresh();
  return { ok: true, message: "Réglages enregistrés." };
}

/* ---------- Exemples ---------- */

export async function deleteSamples(): Promise<ActionResult> {
  await requireAdmin();
  const [books, boxes] = await Promise.all([
    db.book.deleteMany({ where: { isSample: true } }),
    db.box.deleteMany({ where: { isSample: true } }),
  ]);
  refresh();
  return { ok: true, message: `${books.count} livre(s) et ${boxes.count} box d'exemple supprimés.` };
}

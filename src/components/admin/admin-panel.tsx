"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  type ActionResult,
  type BookInput,
  type BoxInput,
  deleteBook,
  deleteBox,
  deleteCategory,
  deleteSamples,
  logout,
  saveBook,
  saveBox,
  saveCategory,
  saveSettings,
} from "@/app/actions";
import { AUDIENCE, type AudienceKey, AVAILABILITY, type AvailabilityKey, BOX_COLORS, type BoxColorKey, TONES, money, norm } from "@/lib/format";
import type { BookView, BoxView, CategoryView, Settings } from "@/lib/types";
import { PhotoInput } from "./photo-input";

type Tab = "livres" | "box" | "categories" | "reglages";

function useAction() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<ActionResult | null>(null);
  const run = (fn: () => Promise<ActionResult>, after?: (r: ActionResult) => void) =>
    start(async () => {
      try {
        const r = await fn();
        setMsg(r);
        if (r.ok) {
          after?.(r);
          router.refresh();
        }
      } catch (e) {
        setMsg({ ok: false, message: (e as Error).message || "Erreur inattendue." });
      }
    });
  return { pending, msg, setMsg, run };
}

function Msg({ r }: { r: ActionResult | null }) {
  if (!r) return null;
  return (
    <div className={r.ok ? "msg" : "msg err"} role={r.ok ? "status" : "alert"}>
      {r.message}
    </div>
  );
}

export function AdminPanel({ books, boxes, categories, settings }: { books: BookView[]; boxes: BoxView[]; categories: CategoryView[]; settings: Settings }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("livres");
  const samples = books.filter((b) => b.isSample).length + boxes.filter((b) => b.isSample).length;
  const cleaner = useAction();

  return (
    <div className="wrap admin">
      <div className="admin-top">
        <h1>Espace admin</h1>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/" className="btn">
            Voir le site
          </Link>
          <button type="button" className="btn" onClick={async () => (await logout(), router.refresh())}>
            Se déconnecter
          </button>
        </div>
      </div>

      {!settings.whatsappNumber && (
        <div className="warn">
          Le numéro WhatsApp n&apos;est pas encore réglé : les boutons « Commander » ouvrent WhatsApp sans destinataire. Renseigne-le dans l&apos;onglet Réglages.
        </div>
      )}
      {samples > 0 && (
        <div className="warn" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span>
            {samples} fiche{samples > 1 ? "s" : ""} d&apos;exemple (livres et box inventés pour la démonstration). Une fiche modifiée et enregistrée n&apos;est plus un exemple.
          </span>
          <button
            type="button"
            className="btn red"
            disabled={cleaner.pending}
            onClick={() => confirm("Supprimer toutes les fiches d'exemple ?") && cleaner.run(deleteSamples)}
          >
            Supprimer les exemples
          </button>
          <Msg r={cleaner.msg} />
        </div>
      )}

      <div className="segmented" role="group" aria-label="Que veux-tu gérer ?" style={{ marginBottom: 28 }}>
        {(
          [
            ["livres", `Livres (${books.length})`],
            ["box", `Box (${boxes.length})`],
            ["categories", `Catégories (${categories.length})`],
            ["reglages", "Réglages"],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      {tab === "livres" && <BooksAdmin books={books} categories={categories} />}
      {tab === "box" && <BoxesAdmin boxes={boxes} />}
      {tab === "categories" && <CategoriesAdmin categories={categories} />}
      {tab === "reglages" && <SettingsAdmin settings={settings} />}
    </div>
  );
}

/* ---------- Livres ---------- */

type BookForm = { title: string; author: string; price: string; publisher: string; year: string; categoryId: string; availability: AvailabilityKey; summary: string; coverUrl: string | null; featured: boolean };
const emptyBook: BookForm = { title: "", author: "", price: "", publisher: "", year: "", categoryId: "", availability: "DISPONIBLE", summary: "", coverUrl: null, featured: false };

function BooksAdmin({ books, categories }: { books: BookView[]; categories: CategoryView[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [f, setF] = useState<BookForm>(emptyBook);
  const [q, setQ] = useState("");
  const act = useAction();
  const set = <K extends keyof BookForm>(k: K, v: BookForm[K]) => setF((x) => ({ ...x, [k]: v }));

  const edit = (b: BookView) => {
    setEditing(b.id);
    act.setMsg(null);
    setF({
      title: b.title,
      author: b.author,
      price: String(b.price),
      publisher: b.publisher ?? "",
      year: b.year ? String(b.year) : "",
      categoryId: b.categoryId ?? "",
      availability: b.availability,
      summary: b.summary ?? "",
      coverUrl: b.coverUrl,
      featured: b.featured,
    });
    document.getElementById("book-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const reset = () => {
    setEditing(null);
    setF(emptyBook);
  };
  const shown = books.filter((b) => norm(`${b.title} ${b.author} ${b.publisher ?? ""}`).includes(norm(q).trim()));
  const input: BookInput = { ...f, id: editing ?? undefined, categoryId: f.categoryId || null };

  return (
    <div className="admin-cols">
      <div className="admin-list">
        <button type="button" className="btn miel shadow" style={{ alignSelf: "flex-start" }} onClick={() => (reset(), act.setMsg(null))}>
          + Ajouter un livre
        </button>
        <input className="input" type="search" placeholder="Chercher un livre…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Chercher un livre" />
        {shown.map((b, i) => (
          <button key={b.id} type="button" className="admin-row" aria-current={editing === b.id} onClick={() => edit(b)}>
            <span className="thumb" style={{ background: TONES[i % 4] }}>
              { }
              {b.coverUrl && <img src={b.coverUrl} alt="" />}
            </span>
            <span className="txt">
              <b>{b.title}</b>
              <small>
                {b.author} · {money(b.price)} · {AVAILABILITY[b.availability].label}
                {b.featured ? " · coup de cœur" : ""}
                {b.isSample ? " · exemple" : ""}
              </small>
            </span>
          </button>
        ))}
        {!books.length && <p className="fine">Aucun livre pour l&apos;instant.</p>}
      </div>

      <form
        id="book-form"
        className="admin-form"
        onSubmit={(e) => {
          e.preventDefault();
          act.run(() => saveBook(input), (r) => r.id && setEditing(r.id));
        }}
      >
        <h2>{editing ? "Modifier le livre" : "Ajouter un livre"}</h2>
        <div className="field">
          <label htmlFor="b-title">Titre *</label>
          <input id="b-title" className="input" required maxLength={160} value={f.title} onChange={(e) => set("title", e.target.value)} />
        </div>
        <div className="two">
          <div className="field">
            <label htmlFor="b-author">Auteur *</label>
            <input id="b-author" className="input" required maxLength={120} value={f.author} onChange={(e) => set("author", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="b-price">Prix (FCFA) *</label>
            <input id="b-price" className="input" required inputMode="numeric" pattern="[0-9]*" value={f.price} onChange={(e) => set("price", e.target.value.replace(/\D/g, ""))} />
          </div>
        </div>
        <div className="two">
          <div className="field">
            <label htmlFor="b-pub">Maison d&apos;édition</label>
            <input id="b-pub" className="input" maxLength={120} value={f.publisher} onChange={(e) => set("publisher", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="b-year">Année de parution</label>
            <input id="b-year" className="input" inputMode="numeric" maxLength={4} value={f.year} onChange={(e) => set("year", e.target.value.replace(/\D/g, ""))} />
          </div>
        </div>
        <div className="two">
          <div className="field">
            <label htmlFor="b-cat">Catégorie</label>
            <select id="b-cat" className="input" value={f.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
              <option value="">Sans catégorie</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="b-dispo">Disponibilité</label>
            <select id="b-dispo" className="input" value={f.availability} onChange={(e) => set("availability", e.target.value as AvailabilityKey)}>
              {(Object.keys(AVAILABILITY) as AvailabilityKey[]).map((k) => (
                <option key={k} value={k}>
                  {AVAILABILITY[k].label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="b-sum">Résumé</label>
          <textarea id="b-sum" className="input" rows={5} maxLength={3000} value={f.summary} onChange={(e) => set("summary", e.target.value)} />
        </div>
        <PhotoInput id="b-photo" label="Photo de couverture" folder="livres" value={f.coverUrl} onChange={(u) => set("coverUrl", u)} />
        <label className="check">
          <input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} />
          Coup de cœur (mis en avant sur l&apos;accueil)
        </label>
        <Msg r={act.msg} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <button type="submit" className="btn big ink" disabled={act.pending}>
            {act.pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          {editing && (
            <button
              type="button"
              className="btn red"
              disabled={act.pending}
              onClick={() => confirm(`Supprimer « ${f.title} » ?`) && act.run(() => deleteBook(editing), reset)}
            >
              Supprimer
            </button>
          )}
          {editing && (
            <Link href={`/livres/${books.find((b) => b.id === editing)?.slug ?? ""}`} className="btn link" target="_blank">
              Voir la fiche
            </Link>
          )}
        </div>
      </form>
    </div>
  );
}

/* ---------- Box ---------- */

type BoxForm = { name: string; price: string; audience: AudienceKey; availability: AvailabilityKey; line: string; items: string; photoUrl: string | null; color: BoxColorKey; featured: boolean; position: string };
const emptyBox: BoxForm = { name: "", price: "", audience: "OFFRIR", availability: "DISPONIBLE", line: "", items: "", photoUrl: null, color: "ROUGE", featured: false, position: "0" };

function BoxesAdmin({ boxes }: { boxes: BoxView[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [f, setF] = useState<BoxForm>(emptyBox);
  const act = useAction();
  const set = <K extends keyof BoxForm>(k: K, v: BoxForm[K]) => setF((x) => ({ ...x, [k]: v }));
  const edit = (b: BoxView) => {
    setEditing(b.id);
    act.setMsg(null);
    setF({
      name: b.name,
      price: b.price === null ? "" : String(b.price),
      audience: b.audience,
      availability: b.availability,
      line: b.line ?? "",
      items: b.items.join("\n"),
      photoUrl: b.photoUrl,
      color: b.color,
      featured: b.featured,
      position: String(b.position),
    });
    document.getElementById("box-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const reset = () => {
    setEditing(null);
    setF(emptyBox);
  };
  const input: BoxInput = {
    ...f,
    id: editing ?? undefined,
    items: f.items
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  };

  return (
    <div className="admin-cols">
      <div className="admin-list">
        <button type="button" className="btn miel shadow" style={{ alignSelf: "flex-start" }} onClick={() => (reset(), act.setMsg(null))}>
          + Ajouter une box
        </button>
        {boxes.map((b) => (
          <button key={b.id} type="button" className="admin-row" aria-current={editing === b.id} onClick={() => edit(b)}>
            <span className="thumb" style={{ background: BOX_COLORS[b.color].bg, width: 48, height: 40, borderRadius: 8 }}>
              { }
              {b.photoUrl && <img src={b.photoUrl} alt="" />}
            </span>
            <span className="txt">
              <b>{b.name}</b>
              <small>
                {AUDIENCE[b.audience]} · {money(b.price)} · {AVAILABILITY[b.availability].label}
                {b.isSample ? " · exemple" : ""}
              </small>
            </span>
          </button>
        ))}
        {!boxes.length && <p className="fine">Aucune box pour l&apos;instant.</p>}
      </div>

      <form
        id="box-form"
        className="admin-form"
        style={{ background: "var(--miel)" }}
        onSubmit={(e) => {
          e.preventDefault();
          act.run(() => saveBox(input), (r) => r.id && setEditing(r.id));
        }}
      >
        <h2>{editing ? "Modifier la box" : "Ajouter une box"}</h2>
        <div className="two">
          <div className="field">
            <label htmlFor="x-name">Nom de la box *</label>
            <input id="x-name" className="input" required maxLength={120} value={f.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="x-price">Prix (FCFA)</label>
            <input id="x-price" className="input" inputMode="numeric" placeholder="Vide = prix à confirmer" value={f.price} onChange={(e) => set("price", e.target.value.replace(/\D/g, ""))} />
          </div>
        </div>
        <div className="two">
          <div className="field">
            <label htmlFor="x-aud">Pour qui</label>
            <select id="x-aud" className="input" value={f.audience} onChange={(e) => set("audience", e.target.value as AudienceKey)}>
              {(Object.keys(AUDIENCE) as AudienceKey[]).map((k) => (
                <option key={k} value={k}>
                  {AUDIENCE[k]}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="x-dispo">Disponibilité</label>
            <select id="x-dispo" className="input" value={f.availability} onChange={(e) => set("availability", e.target.value as AvailabilityKey)}>
              {(Object.keys(AVAILABILITY) as AvailabilityKey[]).map((k) => (
                <option key={k} value={k}>
                  {AVAILABILITY[k].label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="x-line">Phrase d&apos;accroche</label>
          <input id="x-line" className="input" maxLength={240} value={f.line} onChange={(e) => set("line", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="x-items">Ce qu&apos;il y a dedans (une ligne par objet)</label>
          <textarea id="x-items" className="input" rows={4} value={f.items} onChange={(e) => set("items", e.target.value)} />
        </div>
        <PhotoInput id="x-photo" label="Photo de la box" folder="box" value={f.photoUrl} onChange={(u) => set("photoUrl", u)} />
        <fieldset>
          <legend style={{ fontSize: 16 }}>Couleur du dessin (quand il n&apos;y a pas de photo)</legend>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {(Object.keys(BOX_COLORS) as BoxColorKey[]).map((k) => (
              <button key={k} type="button" className="swatch" aria-label={BOX_COLORS[k].label} aria-pressed={f.color === k} onClick={() => set("color", k)} style={{ background: BOX_COLORS[k].bg }} />
            ))}
          </div>
        </fieldset>
        <div className="two" style={{ alignItems: "flex-end" }}>
          <label className="check">
            <input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} />
            « La plus offerte » (mise en avant)
          </label>
          <div className="field" style={{ maxWidth: 160 }}>
            <label htmlFor="x-pos">Ordre d&apos;affichage</label>
            <input id="x-pos" className="input" inputMode="numeric" value={f.position} onChange={(e) => set("position", e.target.value.replace(/\D/g, ""))} />
          </div>
        </div>
        <Msg r={act.msg} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <button type="submit" className="btn big ink" disabled={act.pending}>
            {act.pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          {editing && (
            <button type="button" className="btn red" disabled={act.pending} onClick={() => confirm(`Supprimer la « ${f.name} » ?`) && act.run(() => deleteBox(editing), reset)}>
              Supprimer
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* ---------- Catégories ---------- */

function CategoriesAdmin({ categories }: { categories: CategoryView[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [f, setF] = useState({ name: "", blurb: "", position: "0" });
  const act = useAction();
  const reset = () => {
    setEditing(null);
    setF({ name: "", blurb: "", position: String(categories.length) });
  };
  return (
    <div className="admin-cols">
      <div className="admin-list">
        <p className="fine" style={{ margin: 0 }}>
          Chaque catégorie qui a au moins un livre devient un chapitre du grand livre « Découvrir », dans l&apos;ordre d&apos;affichage.
        </p>
        <button type="button" className="btn miel shadow" style={{ alignSelf: "flex-start" }} onClick={() => (reset(), act.setMsg(null))}>
          + Ajouter une catégorie
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className="admin-row"
            aria-current={editing === c.id}
            onClick={() => {
              setEditing(c.id);
              act.setMsg(null);
              setF({ name: c.name, blurb: c.blurb ?? "", position: String(c.position) });
            }}
          >
            <span className="txt">
              <b>
                {c.position}. {c.name}
              </b>
              <small>
                {c.bookCount} livre{c.bookCount > 1 ? "s" : ""}
              </small>
            </span>
          </button>
        ))}
      </div>
      <form
        className="admin-form"
        style={{ background: "var(--ciel)" }}
        onSubmit={(e) => {
          e.preventDefault();
          act.run(() => saveCategory({ ...f, id: editing ?? undefined }), (r) => r.id && setEditing(r.id));
        }}
      >
        <h2>{editing ? "Modifier la catégorie" : "Ajouter une catégorie"}</h2>
        <div className="field">
          <label htmlFor="c-name">Nom *</label>
          <input id="c-name" className="input" required maxLength={60} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="c-blurb">Phrase du chapitre (page de gauche du grand livre)</label>
          <textarea id="c-blurb" className="input" rows={3} maxLength={240} value={f.blurb} onChange={(e) => setF({ ...f, blurb: e.target.value })} />
        </div>
        <div className="field" style={{ maxWidth: 160 }}>
          <label htmlFor="c-pos">Ordre d&apos;affichage</label>
          <input id="c-pos" className="input" inputMode="numeric" value={f.position} onChange={(e) => setF({ ...f, position: e.target.value.replace(/\D/g, "") })} />
        </div>
        <Msg r={act.msg} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <button type="submit" className="btn big ink" disabled={act.pending}>
            {act.pending ? "Enregistrement…" : "Enregistrer"}
          </button>
          {editing && (
            <button
              type="button"
              className="btn red"
              disabled={act.pending}
              onClick={() => confirm(`Supprimer la catégorie « ${f.name} » ? Ses livres restent, sans catégorie.`) && act.run(() => deleteCategory(editing), reset)}
            >
              Supprimer
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* ---------- Réglages ---------- */

const SETTING_FIELDS: { key: keyof Settings; label: string; hint: string }[] = [
  { key: "whatsappNumber", label: "Numéro WhatsApp de LBA", hint: "Avec l'indicatif, par exemple 229 01 00 00 00 00. Tous les boutons « Commander » écrivent à ce numéro." },
  { key: "email", label: "Adresse e-mail", hint: "Affichée sur la page Contact." },
  { key: "socials", label: "Réseaux sociaux", hint: "Par exemple : Instagram @…, Facebook …" },
  { key: "hours", label: "Horaires de réponse", hint: "Par exemple : du lundi au samedi, de 9 h à 19 h." },
  { key: "delivery", label: "Livraison (zones et délais)", hint: "Une phrase, reprise sur l'accueil, les box, la FAQ et les infos pratiques." },
  { key: "payment", label: "Moyens de paiement", hint: "Une phrase, par exemple : Mobile Money ou espèces à la livraison." },
  { key: "boxPrice", label: "Prix de la boîte (Compose ta box)", hint: "Ce qui s'ajoute au prix du livre, par exemple 3 000 FCFA." },
];

function SettingsAdmin({ settings }: { settings: Settings }) {
  const [f, setF] = useState<Settings>(settings);
  const act = useAction();
  return (
    <form
      className="admin-form"
      style={{ background: "var(--sauge)", maxWidth: 760 }}
      onSubmit={(e) => {
        e.preventDefault();
        act.run(() => saveSettings(f));
      }}
    >
      <h2>Réglages</h2>
      <p className="fine" style={{ margin: 0 }}>
        Tant qu&apos;un champ est vide, le site affiche un emplacement surligné à compléter.
      </p>
      {SETTING_FIELDS.map((s) => (
        <div key={s.key} className="field">
          <label htmlFor={`s-${s.key}`}>{s.label}</label>
          <input id={`s-${s.key}`} className="input" maxLength={400} value={f[s.key]} onChange={(e) => setF({ ...f, [s.key]: e.target.value })} />
          <span className="fine">{s.hint}</span>
        </div>
      ))}
      <Msg r={act.msg} />
      <button type="submit" className="btn big ink" style={{ alignSelf: "flex-start" }} disabled={act.pending}>
        {act.pending ? "Enregistrement…" : "Enregistrer les réglages"}
      </button>
    </form>
  );
}

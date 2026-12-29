"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AVAILABILITY, type AvailabilityKey, isNew, money } from "@/lib/format";
import type { BookView } from "@/lib/types";
import { Cover } from "../bits";
import { Discover, type Chapter } from "./discover";

type Sort = "recent" | "titre" | "prix-asc" | "prix-desc";

export function BooksView({ books, chapters }: { books: BookView[]; chapters: Chapter[] }) {
  const [genre, setGenre] = useState("Tous");
  const [dispo, setDispo] = useState<"Toutes" | AvailabilityKey>("Toutes");
  const [pub, setPub] = useState("Toutes");
  const [sort, setSort] = useState<Sort>("recent");

  const genres = useMemo(() => [...new Set(books.map((b) => b.category).filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b, "fr")), [books]);
  const publishers = useMemo(() => [...new Set(books.map((b) => b.publisher).filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b, "fr")), [books]);

  const shown = books
    .filter((b) => (genre === "Tous" || b.category === genre) && (dispo === "Toutes" || b.availability === dispo) && (pub === "Toutes" || b.publisher === pub))
    .sort((a, b) => {
      if (sort === "titre") return a.title.localeCompare(b.title, "fr");
      if (sort === "prix-asc") return a.price - b.price;
      if (sort === "prix-desc") return b.price - a.price;
      return (b.year ?? 0) - (a.year ?? 0) || b.createdAt.localeCompare(a.createdAt);
    });
  const hasFilters = genre !== "Tous" || dispo !== "Toutes" || pub !== "Toutes";
  const clear = () => {
    setGenre("Tous");
    setDispo("Toutes");
    setPub("Toutes");
  };

  return (
    <div className="wrap" style={{ paddingBottom: 72 }}>
      <Discover
        chapters={chapters}
        onSeeAll={(name) => {
          setGenre(name);
          setTimeout(() => document.getElementById("tous")?.scrollIntoView({ block: "start" }), 30);
        }}
      />

      <section id="tous" aria-labelledby="cat-title" style={{ paddingTop: 24 }}>
        <div className="section-head" style={{ marginBottom: 24 }}>
          <div>
            <div className="hand">toute la bibliothèque</div>
            <h2 id="cat-title" style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.02, marginTop: 2 }}>
              Tous les livres
            </h2>
          </div>
          <div className="count-badge" role="status">
            {shown.length} livre{shown.length > 1 ? "s" : ""}
          </div>
        </div>

        <div className="filters" aria-label="Filtres">
          <div className="row">
            <div className="field">
              <label htmlFor="f-dispo">Disponibilité</label>
              <select id="f-dispo" className="input" value={dispo} onChange={(e) => setDispo(e.target.value as typeof dispo)}>
                <option value="Toutes">Toutes</option>
                {(Object.keys(AVAILABILITY) as AvailabilityKey[]).map((k) => (
                  <option key={k} value={k}>
                    {AVAILABILITY[k].label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-pub">Maison d&apos;édition</label>
              <select id="f-pub" className="input" value={pub} onChange={(e) => setPub(e.target.value)}>
                <option value="Toutes">Toutes</option>
                {publishers.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-sort">Trier par</label>
              <select id="f-sort" className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="recent">Les plus récents</option>
                <option value="titre">Titre, de A à Z</option>
                <option value="prix-asc">Prix croissant</option>
                <option value="prix-desc">Prix décroissant</option>
              </select>
            </div>
          </div>
          <div className="genres">
            <span className="label" style={{ marginRight: 4 }}>
              Genre
            </span>
            {["Tous", ...genres].map((g) => (
              <button key={g} type="button" className="pick" aria-pressed={genre === g} onClick={() => setGenre(g)}>
                {g}
              </button>
            ))}
            {hasFilters && (
              <button type="button" className="btn link" style={{ marginLeft: "auto" }} onClick={clear}>
                Effacer les filtres
              </button>
            )}
          </div>
        </div>

        {!shown.length && (
          <div className="empty">
            <b>{books.length ? "Aucun livre ne correspond." : "Les livres arrivent bientôt."}</b>
            {hasFilters && (
              <button type="button" className="btn miel shadow pop" onClick={clear}>
                Tout afficher
              </button>
            )}
          </div>
        )}

        <div className="book-grid">
          {shown.map((b, i) => (
            <Link key={b.id} href={`/livres/${b.slug}`} className="card pop book-card" aria-label={`Voir la fiche de ${b.title}`}>
              <Cover url={b.coverUrl} index={i}>
                <span className="chip">{b.category || "Livre"}</span>
                {isNew(b.year) && <span className="chip new">Nouveau</span>}
              </Cover>
              <span className="info">
                <span className="t">{b.title}</span>
                <span className="a">{b.author}</span>
                <span className="f">
                  <span className="price">{money(b.price)}</span>
                  <span className="chip small" style={{ background: AVAILABILITY[b.availability].bg }}>
                    {AVAILABILITY[b.availability].label}
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

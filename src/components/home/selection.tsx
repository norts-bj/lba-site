"use client";

import { useState } from "react";
import { ItemCard, type Item } from "../item-card";

// « Nos coups de cœur » : livres et box mélangés, avec onglets Tout / Livres / Box.
export function Selection({ books, boxes }: { books: Item[]; boxes: Item[] }) {
  const [tab, setTab] = useState<"tout" | "livres" | "box">("tout");
  const mixed: Item[] = [];
  for (let i = 0; mixed.length < 6 && (i < books.length || i < boxes.length); i++) {
    if (boxes[i]) mixed.push(boxes[i]);
    if (books[i] && mixed.length < 6) mixed.push(books[i]);
  }
  const shown = tab === "livres" ? books : tab === "box" ? boxes : mixed;
  return (
    <section id="selection" className="wrap section" aria-labelledby="sel-title">
      <div className="section-head">
        <div>
          <div className="hand">en ce moment</div>
          <h2 id="sel-title">Nos coups de cœur</h2>
        </div>
        <div className="segmented" role="group" aria-label="Afficher">
          {(
            [
              ["tout", "Tout"],
              ["livres", "Livres"],
              ["box", "Box"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <div className="grid">
          {shown.map((it, i) => (
            <ItemCard key={(it.kind === "book" ? it.book.id : it.box.id) + tab} item={it} index={i} />
          ))}
        </div>
      ) : (
        <p className="fine">Rien à montrer pour l&apos;instant.</p>
      )}
    </section>
  );
}

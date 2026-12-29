"use client";

import Link from "next/link";
import { useState } from "react";
import { BOX_COLORS, type BoxColorKey, TONES, money } from "@/lib/format";
import type { BookView } from "@/lib/types";
import { HELLO, useSite } from "../site-provider";
import { Ph } from "../bits";

const EXTRAS: [string, string][] = [
  ["marque", "Marque-page"],
  ["carte", "Carte avec ton mot"],
  ["emballage", "Emballage cadeau"],
];

// « Compose ta box » : un livre du catalogue, des petites attentions, une couleur de boîte.
export function Composer({ books, initial }: { books: BookView[]; initial?: string }) {
  const { wa, settings } = useSite();
  const list = books.filter((b) => b.availability !== "EPUISE");
  const [bookId, setBookId] = useState(() => (list.find((b) => b.slug === initial) || list.find((b) => b.featured) || list[0])?.id);
  const [extras, setExtras] = useState<Record<string, boolean>>({ marque: true, carte: true, emballage: false });
  const [color, setColor] = useState<BoxColorKey>("ROUGE");
  if (!list.length) return null;

  const book = list.find((b) => b.id === bookId) || list[0];
  // Quelques livres en raccourci, celui choisi toujours compris ; les autres dans la liste.
  const quick = [book, ...list.filter((b) => b.id !== book.id && b.featured), ...list.filter((b) => b.id !== book.id && !b.featured)].slice(0, 5);
  const chosen = EXTRAS.filter(([id]) => extras[id]);
  const text =
    HELLO +
    "je souhaite composer une box avec « " +
    book.title +
    " » (" +
    money(book.price) +
    ")" +
    (chosen.length ? ", avec : " + chosen.map(([, l]) => l.toLowerCase()).join(", ") : "") +
    ". Couleur de la boîte : " +
    BOX_COLORS[color].label.toLowerCase() +
    ". Quel est le prix total ?";

  return (
    <section id="composer" className="wrap" aria-labelledby="comp-title" style={{ paddingBottom: 64 }}>
      <div className="panel ciel split">
        <div className="main" style={{ gap: 22 }}>
          <div>
            <div className="hand dark">ta box, à ta façon</div>
            <h2 id="comp-title" style={{ fontSize: 44, fontWeight: 700, margin: "2px 0 6px" }}>
              Compose ta box
            </h2>
            <p style={{ margin: 0, fontWeight: 600 }}>Tu choisis le livre, on prépare la boîte autour.</p>
          </div>
          <fieldset>
            <legend>1. Le livre</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {quick.map((b, i) => (
                <button key={b.id} type="button" className="choice-book" aria-pressed={b.id === book.id} onClick={() => setBookId(b.id)}>
                  <span className="spine-c" aria-hidden="true" style={{ background: TONES[i % 4] }}>
                    { }
                    {b.coverUrl && <img src={b.coverUrl} alt="" />}
                  </span>
                  <span>{b.title}</span>
                </button>
              ))}
            </div>
            {list.length > quick.length && (
              <div className="field" style={{ marginTop: 12, maxWidth: 420 }}>
                <label htmlFor="comp-book">ou un autre livre</label>
                <select id="comp-book" className="input" value={book.id} onChange={(e) => setBookId(e.target.value)}>
                  {list.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} · {b.author}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <Link href="/livres" style={{ display: "inline-block", marginTop: 10, fontWeight: 800, fontSize: 15 }}>
              Voir tous les livres du catalogue →
            </Link>
          </fieldset>
          <fieldset>
            <legend>2. Les petites attentions</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {EXTRAS.map(([id, label]) => (
                <button key={id} type="button" className="pick" aria-pressed={!!extras[id]} onClick={() => setExtras({ ...extras, [id]: !extras[id] })}>
                  <span aria-hidden="true" style={{ marginRight: 8 }}>
                    {extras[id] ? "✓" : "+"}
                  </span>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>3. La couleur de la boîte</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {(Object.keys(BOX_COLORS) as BoxColorKey[]).map((k) => (
                <button key={k} type="button" className="swatch" aria-label={`Boîte ${BOX_COLORS[k].label.toLowerCase()}`} aria-pressed={color === k} onClick={() => setColor(k)} style={{ background: BOX_COLORS[k].bg }} />
              ))}
            </div>
          </fieldset>
        </div>

        <div className="side">
          <div className="composed" role="status" aria-live="polite">
            <div className="hand" style={{ fontSize: 26 }}>
              ta box
            </div>
            <div aria-hidden="true" style={{ position: "relative", height: 130, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
              <div style={{ position: "absolute", left: "50%", marginLeft: -20, bottom: 60, width: 40, height: 66, background: "var(--miel)", border: "2.5px solid var(--ink)", borderRadius: "2px 5px 5px 2px", transform: "rotate(-6deg)", overflow: "hidden" }}>
                { }
                {book.coverUrl && <img src={book.coverUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
              </div>
              <div style={{ position: "relative", width: 170, height: 76, background: BOX_COLORS[color].bg, border: "2.5px solid var(--ink)", borderRadius: 9, boxShadow: "4px 4px 0 var(--ink)" }}>
                <div style={{ position: "absolute", left: 70, width: 26, top: 0, bottom: 0, background: "#fff", borderLeft: "2.5px solid var(--ink)", borderRight: "2.5px solid var(--ink)" }} />
              </div>
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6, fontWeight: 700 }}>
              <li>{book.title}</li>
              {chosen.map(([id, l]) => (
                <li key={id}>+ {l}</li>
              ))}
            </ul>
            <div style={{ paddingTop: 10, borderTop: "2px dashed var(--ink)", display: "flex", flexDirection: "column", gap: 2 }}>
              <span className="price" style={{ fontSize: 22 }}>
                {money(book.price)} + {settings.boxPrice || <Ph>[prix de la box]</Ph>}
              </span>
              <span className="fine">Le prix final est confirmé sur WhatsApp.</span>
            </div>
            <a href={wa(text)} target="_blank" rel="noopener" className="btn big red shadow pop" style={{ fontSize: 17 }}>
              Envoyer ma box sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { money } from "@/lib/format";
import type { BookView } from "@/lib/types";
import { Cover } from "../bits";

export type Chapter = { name: string; blurb: string; books: BookView[] };

const T = ".85s cubic-bezier(.45,.05,.35,1) forwards";

function count(n: number) {
  return n + (n > 1 ? " livres" : " livre");
}

function LeftContent({ c, num }: { c: Chapter; num: number }) {
  return (
    <>
      <div className="hand">chapitre {num}</div>
      <div className="name" style={{ fontFamily: "var(--title)" }}>
        {c.name}
      </div>
      <p className="blurb">{c.blurb}</p>
      <span className="count" style={{ alignSelf: "flex-start", padding: "4px 14px", borderRadius: 999, background: "var(--miel)", border: "2px solid var(--ink)", fontFamily: "var(--title)", fontWeight: 600, fontSize: 15 }}>
        {count(c.books.length)}
      </span>
    </>
  );
}

function Shelf({ c, links }: { c: Chapter; links: boolean }) {
  return (
    <div className="shelf">
      {c.books.slice(0, 4).map((b, i) => {
        const inner = (
          <>
            <Cover url={b.coverUrl} index={i} label={false} />
            <span>
              <b>{b.title}</b>
              <br />
              <small>{money(b.price)}</small>
            </span>
          </>
        );
        return links ? (
          <Link key={b.id} href={`/livres/${b.slug}`} className="shelf-book" aria-label={`Voir la fiche de ${b.title}`}>
            {inner}
          </Link>
        ) : (
          <div key={b.id} className="shelf-book">
            {inner}
          </div>
        );
      })}
    </div>
  );
}

// Le grand livre « Découvrir » : fermé, puis ouvert en double page. Page de gauche = la catégorie,
// page de droite = ses livres. Passer d'une catégorie à l'autre tourne une vraie page
// (une seule page sur mobile et tablette).
export function Discover({ chapters, onSeeAll }: { chapters: Chapter[]; onSeeAll: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState<{ dir: "next" | "prev"; from: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  if (!chapters.length) return null;
  const n = chapters.length;
  const cur = chapters[idx % n];

  const turn = (dir: number) => {
    if (flip || n < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = idx % n;
    setIdx((from + dir + n * 10) % n);
    if (reduce) return;
    setFlip({ dir: dir > 0 ? "next" : "prev", from });
    timer.current = setTimeout(() => setFlip(null), 880);
  };

  let faces: React.ReactNode = null;
  if (flip) {
    const oldC = chapters[flip.from];
    const L = { left: 0, borderRadius: "15px 0 0 15px", transformOrigin: "right center" } as const;
    const R = { right: 0, borderRadius: "0 15px 15px 0", transformOrigin: "left center" } as const;
    const shadeL = "linear-gradient(to left, rgba(42,30,22,.25), rgba(42,30,22,0) 60%)";
    const shadeR = "linear-gradient(to right, rgba(42,30,22,.25), rgba(42,30,22,0) 60%)";
    const face = (key: string, side: typeof L | typeof R, z: number, anim: string, c: Chapter, num: number, left: boolean, shade: string, shadow: string) => (
      <div key={key} className="face" aria-hidden="true" style={{ ...side, zIndex: z, animation: anim, boxShadow: shadow }}>
        {left ? <LeftContent c={c} num={num} /> : <Shelf c={c} links={false} />}
        <div className="shade" style={{ background: shade }} />
      </div>
    );
    faces =
      flip.dir === "next"
        ? [
            face("a", L, 2, "none", oldC, flip.from + 1, true, "transparent", "none"),
            face("b", L, 3, "inL " + T, cur, (idx % n) + 1, true, shadeL, "-6px 0 18px rgba(42,30,22,.18)"),
            face("c", R, 4, "outL " + T, oldC, flip.from + 1, false, shadeR, "-6px 0 18px rgba(42,30,22,.18)"),
          ]
        : [
            face("a", R, 2, "none", oldC, flip.from + 1, false, "transparent", "none"),
            face("b", R, 3, "inR " + T, cur, (idx % n) + 1, false, shadeR, "6px 0 18px rgba(42,30,22,.18)"),
            face("c", L, 4, "outR " + T, oldC, flip.from + 1, true, shadeL, "6px 0 18px rgba(42,30,22,.18)"),
          ];
  }

  return (
    <section className="discover" aria-labelledby="discover-title">
      <h1 id="discover-title" style={{ textAlign: "center" }}>
        <span className="sr-only">Les livres : </span>
        <span className="hand" style={{ fontSize: 30 }}>
          chaque chapitre, une famille de livres
        </span>
      </h1>

      {!open ? (
        <button type="button" className="closed-book" onClick={() => setOpen(true)} aria-label="Ouvrir le livre Découvrir : les livres par catégorie">
          <span className="pages" aria-hidden="true" />
          <span className="front">
            <span className="spine" aria-hidden="true" />
            <span className="medal" aria-hidden="true">
              { }
              <img src="/logo-lba.png" alt="" />
            </span>
            <span className="word">Découvrir</span>
            <span className="hint">clique pour ouvrir</span>
          </span>
        </button>
      ) : (
        <div className="spread">
          <div className="pg left">
            <div className="hand">chapitre {(idx % n) + 1}</div>
            <h2>{cur.name}</h2>
            <p className="blurb">{cur.blurb}</p>
            <span className="count">{count(cur.books.length)}</span>
            <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
              <div className="label" style={{ fontSize: 15 }}>
                Tous les chapitres
              </div>
              <div className="chapters">
                {chapters.map((c, i) => (
                  <button key={c.name} type="button" className="pick" aria-pressed={i === idx % n} onClick={() => i !== idx % n && turn(i - (idx % n))}>
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="bottom">
              <button type="button" className="btn" onClick={() => turn(-1)} disabled={n < 2}>
                ← Page précédente
              </button>
              <button type="button" className="btn link" onClick={() => setOpen(false)}>
                Refermer le livre
              </button>
            </div>
          </div>
          <div className="pg right">
            <Shelf c={cur} links />
            {cur.books.length > 4 && (
              <button type="button" className="btn ciel" style={{ alignSelf: "flex-start" }} onClick={() => onSeeAll(cur.name)}>
                Voir les {cur.books.length} livres
              </button>
            )}
            <div className="bottom" style={{ justifyContent: "flex-end" }}>
              <button type="button" className="btn miel shadow pop" onClick={() => turn(1)} disabled={n < 2}>
                Page suivante →
              </button>
            </div>
          </div>
          <div className="cover-open" aria-hidden="true">
            Découvrir
          </div>
          {faces}
          {flip && (
            <div
              className="mface"
              aria-hidden="true"
              style={{
                transformOrigin: flip.dir === "next" ? "left center" : "right center",
                animation: (flip.dir === "next" ? "outL " : "outR ") + T,
              }}
            >
              <div className="hand" style={{ fontSize: 26 }}>
                chapitre {flip.from + 1}
              </div>
              <div className="name">{chapters[flip.from].name}</div>
              <div style={{ fontSize: 17, fontWeight: 600 }}>{chapters[flip.from].blurb}</div>
              <div className="shelf" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", marginTop: 8 }}>
                {chapters[flip.from].books.slice(0, 4).map((b, i) => (
                  <Cover key={b.id} url={b.coverUrl} index={i} label={false} className="mcover" />
                ))}
              </div>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(42,30,22,.25), rgba(42,30,22,0) 60%)", animation: "shade .85s ease-in-out forwards" }} />
            </div>
          )}
        </div>
      )}
      <a href="#tous" className="label" style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, textDecoration: "none" }}>
        ou voir tous les livres <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

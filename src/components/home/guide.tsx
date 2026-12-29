"use client";

import Link from "next/link";
import { useState } from "react";
import { COLORS, money, norm } from "@/lib/format";
import type { BookView, BoxView } from "@/lib/types";
import { boxOrderText } from "../item-card";
import { useSite } from "../site-provider";

type Q = { key: "who" | "age" | "pref"; label: string; options: [string, string][] };
const QUESTIONS: Q[] = [
  { key: "who", label: "1. C\u2019est pour qui ?", options: [["moi", "Pour moi"], ["offrir", "Pour offrir"]] },
  { key: "age", label: "2. Qui va lire ?", options: [["adulte", "Un adulte"], ["enfant", "Un enfant"]] },
  { key: "pref", label: "3. Tu préfères…", options: [["livre", "Un livre"], ["box", "Une box"], ["indecis", "Je ne sais pas"]] },
];

// « Être conseillé » : trois questions, une proposition tirée du catalogue réel.
export function Guide({ books, boxes }: { books: BookView[]; boxes: BoxView[] }) {
  const { wa } = useSite();
  const [a, setA] = useState({ who: "offrir", age: "adulte", pref: "indecis" });
  const inStock = <T extends { availability: string }>(l: T[]) => l.filter((x) => x.availability !== "EPUISE");
  const okBooks = inStock(books);
  const okBoxes = inStock(boxes);

  let reco: { kind: string; badge: string; name: string; why: string; price: string; href: string; cta: string; external: boolean } | null = null;
  const kidsBook = (b: BookView) => /jeunesse|enfant|album/.test(norm(b.category));
  if (a.pref === "livre" || !okBoxes.length) {
    const pool = a.age === "enfant" ? okBooks.filter(kidsBook) : okBooks.filter((b) => !kidsBook(b));
    const b = pool.find((x) => x.featured) || pool[0] || okBooks[0];
    if (b)
      reco = {
        kind: "livre",
        badge: "Livre",
        name: b.title,
        why:
          a.who === "offrir"
            ? "Un livre qui se prête bien à un cadeau. Tu peux aussi le glisser dans une box."
            : "Un livre à lire pour toi, que tu peux commander tout de suite.",
        price: money(b.price),
        href: `/livres/${b.slug}`,
        cta: "Voir le livre",
        external: false,
      };
  } else {
    const want = a.age === "enfant" ? "ENFANT" : a.who === "offrir" ? "OFFRIR" : "MOI";
    const pool = okBoxes.filter((x) => x.audience === want);
    const b = pool.find((x) => x.featured) || pool[0] || okBoxes[0];
    const why =
      a.age === "enfant"
        ? "Pensée pour les jeunes lecteurs, avec de quoi prolonger la lecture."
        : a.who === "offrir"
          ? "Prête à offrir, avec une carte où tu écris ton message."
          : "Une box préparée pour toi, selon ce que tu aimes lire.";
    reco = {
      kind: "box",
      badge: "Box",
      name: b.name,
      why: a.pref === "indecis" ? why + " Une box, c\u2019est la façon la plus simple de faire plaisir." : why,
      price: money(b.price),
      href: wa(boxOrderText(b)),
      cta: "Commander sur WhatsApp",
      external: true,
    };
  }

  return (
    <section id="trouver" className="wrap" aria-labelledby="finder-title" style={{ paddingBottom: 64 }}>
      <div className="panel ciel split">
        <div className="main" style={{ gap: 22 }}>
          <div>
            <div className="hand dark">trois questions, c&apos;est tout</div>
            <h2 id="finder-title" style={{ fontSize: 44, fontWeight: 700, marginTop: 2 }}>
              Un livre ou une box ? On t&apos;aide à choisir.
            </h2>
          </div>
          {QUESTIONS.map((q) => (
            <fieldset key={q.key}>
              <legend>{q.label}</legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {q.options.map(([id, label]) => (
                  <button key={id} type="button" className="pick" aria-pressed={a[q.key] === id} onClick={() => setA({ ...a, [q.key]: id })}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="side">
          <div className="reco" role="status" aria-live="polite">
            <div className="hand" style={{ fontSize: 26 }}>
              on te propose…
            </div>
            {reco ? (
              <>
                <span className="chip" style={{ alignSelf: "flex-start", background: reco.kind === "box" ? COLORS.rose : COLORS.sauge }}>
                  {reco.badge}
                </span>
                <div className="name">{reco.name}</div>
                <p style={{ margin: 0 }} className="soft">
                  {reco.why}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 6 }}>
                  <span className="price" style={{ fontSize: 22 }}>
                    {reco.price}
                  </span>
                  {reco.external ? (
                    <a href={reco.href} target="_blank" rel="noopener" className="btn red shadow pop">
                      {reco.cta}
                    </a>
                  ) : (
                    <Link href={reco.href} className="btn red shadow pop">
                      {reco.cta}
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <p className="soft" style={{ margin: 0 }}>
                Le catalogue se remplit. Écris-nous sur WhatsApp, on te conseille directement.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

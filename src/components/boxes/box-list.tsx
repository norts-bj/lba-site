"use client";

import Link from "next/link";
import { useState } from "react";
import { AUDIENCE, AVAILABILITY, type AudienceKey, BOX_COLORS, money } from "@/lib/format";
import type { BoxView } from "@/lib/types";
import { BoxArt } from "../box-art";
import { HELLO, useSite } from "../site-provider";

export function BoxList({ boxes }: { boxes: BoxView[] }) {
  const { wa } = useSite();
  const [filter, setFilter] = useState<"tout" | AudienceKey>("tout");
  const shown = boxes.filter((b) => filter === "tout" || b.audience === filter);
  const defs: ["tout" | AudienceKey, string][] = [["tout", "Toutes"], ...(Object.entries(AUDIENCE) as [AudienceKey, string][])];

  return (
    <>
      <section className="wrap page-head" aria-labelledby="box-title" style={{ paddingBottom: 30 }}>
        <div className="hand">des livres, une boîte, un sourire</div>
        <h1 id="box-title">Les box</h1>
        <p>Chaque box contient un ou plusieurs livres et de petites attentions. Choisis-en une toute prête, ou compose la tienne avec un livre du catalogue.</p>
        <div role="group" aria-label="Pour qui" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
          {defs.map(([id, label]) => (
            <button key={id} type="button" className="pick" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap" aria-label="Liste des box" style={{ paddingBottom: 64 }}>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))" }}>
          {shown.map((b) => (
            <article key={b.id} className="card pop item-card box-card" style={{ borderRadius: 24 }}>
              <Link href={`/box/${b.slug}`} className="top" style={{ background: BOX_COLORS[b.color].ground }} aria-label={`Voir le détail de la ${b.name}`}>
                <span className="chip">{AUDIENCE[b.audience]}</span>
                {b.featured && <span className="chip right">La plus offerte</span>}
                {b.photoUrl ? (
                   
                  <img className="box-photo" src={b.photoUrl} alt="" loading="lazy" />
                ) : (
                  <BoxArt color={b.color} />
                )}
              </Link>
              <div className="body" style={{ gap: 10 }}>
                <h2>{b.name}</h2>
                {b.line && <p>{b.line}</p>}
                {b.items.length > 0 && (
                  <div className="items">
                    {b.items.slice(0, 4).map((it) => (
                      <span key={it} className="chip small">
                        {it}
                      </span>
                    ))}
                  </div>
                )}
                {b.availability !== "DISPONIBLE" && (
                  <span className="chip small" style={{ alignSelf: "flex-start", background: AVAILABILITY[b.availability].bg }}>
                    {AVAILABILITY[b.availability].label}
                  </span>
                )}
                <div className="foot">
                  <span className="price" style={{ fontSize: 22 }}>
                    {money(b.price)}
                  </span>
                  <Link href={`/box/${b.slug}`} className="btn miel">
                    Voir la box
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <article id="bientot" className="soon">
            <div className="hand">bientôt</div>
            <h2>La box du mois, par abonnement</h2>
            <p>Une box qui arrive chaque mois, avec une surprise différente. Pas encore disponible.</p>
            <a href={wa(HELLO + "je voudrais être prévenu quand la box du mois sera disponible.")} target="_blank" rel="noopener" className="btn miel" style={{ alignSelf: "flex-start" }}>
              Être prévenu
            </a>
          </article>
        </div>
        {!shown.length && (
          <p className="fine" style={{ marginTop: 20 }}>
            {boxes.length ? "Aucune box pour ce choix pour l\u2019instant." : "Les box arrivent bientôt."}
          </p>
        )}
      </section>
    </>
  );
}

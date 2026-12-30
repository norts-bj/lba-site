"use client";

import { useState } from "react";
import { money } from "@/lib/format";
import type { BoxView } from "@/lib/types";
import { HELLO, useSite } from "../site-provider";

// « Prépare ta box cadeau » : choix de la box, prénom, petit mot, aperçu de la carte.
export function Gift({ boxes }: { boxes: BoxView[] }) {
  const { wa } = useSite();
  const list = boxes.filter((b) => b.availability !== "EPUISE");
  const [boxId, setBoxId] = useState(() => (list.find((b) => b.audience === "OFFRIR") || list[0])?.id);
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState("");
  if (!list.length) return null;
  const gb = list.find((b) => b.id === boxId) || list[0];
  const t = to.trim();
  const m = msg.trim();
  const text =
    HELLO +
    "je souhaite offrir la " +
    gb.name +
    (gb.price !== null ? " (" + money(gb.price) + ")" : "") +
    (t ? " à " + t : "") +
    "." +
    (m ? " Message pour la carte : « " + m + " »" : "");

  return (
    <section id="offrir" className="wrap" aria-labelledby="gift-title" style={{ paddingBottom: 64 }}>
      <div className="panel rose split" style={{ alignItems: "center" }}>
        <form className="main" style={{ gap: 16 }} onSubmit={(e) => e.preventDefault()}>
          <div>
            <div className="hand dark">pour faire plaisir</div>
            <h2 id="gift-title" style={{ fontSize: 44, fontWeight: 700, margin: "2px 0 6px" }}>
              Prépare ta box cadeau
            </h2>
            <p style={{ margin: 0, fontWeight: 600 }}>Choisis une box, écris ton petit mot, on le glisse dedans. Tu valides ensuite sur WhatsApp.</p>
          </div>
          <div className="field">
            <span className="label">La box</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {list.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className="pick soft-on"
                  style={{ borderRadius: 14, padding: "0 16px", fontSize: 15 }}
                  aria-pressed={b.id === gb.id}
                  onClick={() => setBoxId(b.id)}
                >
                  {b.name} · {money(b.price)}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="gift-to">Pour qui ?</label>
            <input id="gift-to" className="input" type="text" placeholder="Son prénom" maxLength={40} value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="gift-msg">Ton petit mot</label>
            <textarea
              id="gift-msg"
              className="input"
              rows={3}
              maxLength={160}
              placeholder="Joyeux anniversaire, j'ai pensé à toi en voyant ce livre…"
              value={msg}
              onChange={(e) => setMsg(e.target.value.slice(0, 160))}
            />
            <span style={{ alignSelf: "flex-end", fontWeight: 800, fontSize: 13 }}>{msg.length} / 160</span>
          </div>
          <a href={wa(text)} target="_blank" rel="noopener" className="btn big red shadow pop" style={{ alignSelf: "flex-start", fontSize: 18 }}>
            Envoyer ma demande sur WhatsApp
          </a>
        </form>
        <div className="side" style={{ display: "flex", justifyContent: "center" }} aria-label="Aperçu de la carte">
          <div className="gift-card">
            <div className="tape" aria-hidden="true" />
            <div style={{ fontFamily: "var(--title)", fontWeight: 600, fontSize: 13, letterSpacing: ".1em", color: "var(--red)" }}>{gb.name.toUpperCase()}</div>
            <div className="to">Pour {t || "toi"},</div>
            <p className="gift-msg">{m || "Ton petit mot s\u2019affichera ici, tel qu\u2019il sera écrit sur la carte."}</p>
            <div className="sign">Glissée dans ta box par Les Box d&apos;Ameley</div>
          </div>
        </div>
      </div>
    </section>
  );
}

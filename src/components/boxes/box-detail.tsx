"use client";

import Link from "next/link";
import { useState } from "react";
import { AUDIENCE, AVAILABILITY, BOX_COLORS, money } from "@/lib/format";
import type { BoxView } from "@/lib/types";
import { WaIcon } from "../bits";
import { boxOrderText } from "../item-card";
import { useSite } from "../site-provider";

export function BoxDetail({ box, deliveryLine }: { box: BoxView; deliveryLine: React.ReactNode }) {
  const { wa } = useSite();
  const [open, setOpen] = useState(false);
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState("");
  const c = BOX_COLORS[box.color];

  return (
    <article className="detail enter" aria-labelledby="detail-title">
      <div className="visual" style={{ background: c.ground, flexBasis: 440, minWidth: 290 }}>
        {box.photoLarge ? (
           
          <img className="box-photo-big" src={box.photoLarge} alt={`Photo de la ${box.name}`} />
        ) : (
          <>
            <div className={open ? "big-box open" : "big-box"} aria-hidden="true">
              <div className="item b1" style={{ background: c.book1 }} />
              <div className="item b2" style={{ background: c.book2 }} />
              <div className="item b3" />
              <div className="body" style={{ background: c.bg }} />
              <div className="ribbon" style={{ background: c.ribbon }} />
              <div className="lid" style={{ background: c.lid }}>
                <div className="ribbon" style={{ background: c.ribbon }} />
              </div>
            </div>
            <button type="button" className="btn shadow pop" style={{ minHeight: 48, fontSize: 17 }} aria-pressed={open} onClick={() => setOpen(!open)}>
              {open ? "Refermer la box" : "Ouvrir la box"}
            </button>
          </>
        )}
      </div>

      <div className="content">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span className="chip" style={{ background: "var(--miel)" }}>
            {AUDIENCE[box.audience]}
          </span>
          <span className="chip" style={{ background: AVAILABILITY[box.availability].bg }}>
            {AVAILABILITY[box.availability].label}
          </span>
          {box.isSample && <span className="chip small">Box d&apos;exemple</span>}
        </div>
        <div>
          <h1 id="detail-title">{box.name}</h1>
          {box.line && <p style={{ margin: "10px 0 0", fontSize: 19, fontWeight: 600 }}>{box.line}</p>}
        </div>
        <div className="bigprice">{money(box.price)}</div>
        {box.items.length > 0 && (
          <section className="inside" aria-labelledby="inside-title">
            <h2 id="inside-title">Ce qu&apos;il y a dedans</h2>
            <ul>
              {box.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </section>
        )}
        <div className="two">
          <div className="field">
            <label htmlFor="bx-to">C&apos;est pour qui ? (facultatif)</label>
            <input id="bx-to" className="input" type="text" maxLength={40} placeholder="Son prénom" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="bx-msg">Un petit mot sur la carte ? (facultatif)</label>
            <input id="bx-msg" className="input" type="text" maxLength={160} placeholder="Joyeux anniversaire !" value={msg} onChange={(e) => setMsg(e.target.value)} />
          </div>
        </div>
        <div className="actions">
          <a href={wa(boxOrderText(box, to.trim(), msg.trim()))} target="_blank" rel="noopener" className="btn big red shadow pop" style={{ fontSize: 18 }}>
            <WaIcon />
            Commander sur WhatsApp
          </a>
          <Link href="/box#composer" className="advice" style={{ fontSize: 26 }}>
            ou compose la tienne →
          </Link>
        </div>
        <div className="fine">{deliveryLine}</div>
      </div>
    </article>
  );
}

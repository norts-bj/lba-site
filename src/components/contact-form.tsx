"use client";

import { useState } from "react";
import { HELLO, useSite } from "./site-provider";

// Le formulaire ne stocke rien : il rédige un message WhatsApp.
export function ContactForm() {
  const { wa } = useSite();
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("d\u2019une commande");
  const [msg, setMsg] = useState("");
  const text = HELLO + (name.trim() ? "c\u2019est " + name.trim() + ". " : "") + "je vous écris à propos " + topic + "." + (msg.trim() ? "\n" + msg.trim() : "");
  return (
    <div className="panel miel split">
      <div className="main" style={{ gap: 14 }}>
        <h2 id="m-title" style={{ fontSize: 40, fontWeight: 700 }}>
          Écris-nous
        </h2>
        <p style={{ margin: 0, fontWeight: 600 }}>Remplis ces trois champs : ton message part sur WhatsApp, déjà rédigé.</p>
        <div className="field">
          <label htmlFor="c-name">Ton prénom</label>
          <input id="c-name" className="input" type="text" autoComplete="given-name" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="c-topic">C&apos;est à propos de</label>
          <select id="c-topic" className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="d’une commande">Une commande</option>
            <option value="d’un conseil de lecture">Un conseil de lecture</option>
            <option value="d’une box">Une box</option>
            <option value="de la livraison">La livraison</option>
            <option value="d’autre chose">Autre chose</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-msg">Ton message</label>
          <textarea id="c-msg" className="input" rows={4} maxLength={800} value={msg} onChange={(e) => setMsg(e.target.value)} />
        </div>
        <a href={wa(text)} target="_blank" rel="noopener" className="btn big red shadow pop" style={{ alignSelf: "flex-start", fontSize: 18 }}>
          Envoyer sur WhatsApp
        </a>
      </div>
      <div className="side" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="label">Aperçu du message</div>
        <div className="bubble">{text}</div>
      </div>
    </div>
  );
}

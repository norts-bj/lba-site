"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AUDIENCE, COLORS, TONES, norm } from "@/lib/format";
import { SearchIcon } from "./bits";
import { useSite } from "./site-provider";

// Pages du site que la recherche connaît, avec des mots-clés.
const PAGES = [
  { title: "Compose ta box", sub: "Choisis un livre, on prépare la boîte autour", href: "/box#composer", kw: "composer personnaliser sur mesure box livre" },
  { title: "Être conseillé", sub: "Trois questions pour choisir un livre ou une box", href: "/#trouver", kw: "conseil aide choisir idee" },
  { title: "Offrir une box", sub: "Avec ton petit mot sur la carte", href: "/#offrir", kw: "offrir cadeau carte message mot" },
  { title: "Livraison et paiement", sub: "Zones, délais et moyens de paiement", href: "/infos#livraison", kw: "livraison livrer delai paiement payer prix frais" },
  { title: "Contact et questions fréquentes", sub: "Écris-nous sur WhatsApp", href: "/contact", kw: "contact question faq aide joindre ecrire telephone horaires" },
  { title: "L\u2019univers LBA", sub: "Notre histoire et ce qu\u2019on fait", href: "/univers", kw: "histoire propos annette marque qui nous univers" },
  { title: "Conditions de vente", sub: "Commande, retours, échanges", href: "/infos#conditions", kw: "conditions vente retour echange remboursement cgv" },
  { title: "Mentions légales", sub: "Qui édite le site", href: "/infos#mentions", kw: "mentions legales editeur hebergeur donnees" },
  { title: "Comment commander", sub: "Tout se fait sur WhatsApp", href: "/#comment", kw: "commande commander whatsapp marche" },
  { title: "La box du mois", sub: "Abonnement, bientôt disponible", href: "/box#bientot", kw: "abonnement mois mensuel" },
];

export function Search() {
  const { index } = useSite();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const close = () => {
    setOpen(false);
    setQ("");
  };

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const groups = useMemo(() => {
    const words = norm(q).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const hit = (t: string) => {
      const n = norm(t);
      return words.every((w) => n.includes(w));
    };
    const books = index.books
      .filter((b) => hit(`${b.title} ${b.author} ${b.category ?? ""} ${b.publisher ?? ""} livre`))
      .slice(0, 6)
      .map((b, i) => ({ title: b.title, sub: `Livre · ${b.author}${b.category ? " · " + b.category : ""}`, href: `/livres/${b.slug}`, tone: TONES[i % 4], wide: false }));
    const boxes = index.boxes
      .filter((b) => hit(`${b.name} ${b.line ?? ""} ${AUDIENCE[b.audience]} ${b.items.join(" ")} box coffret`))
      .slice(0, 6)
      .map((b) => ({ title: b.name, sub: `Box · ${AUDIENCE[b.audience].toLowerCase()}${b.line ? " · " + b.line : ""}`, href: `/box/${b.slug}`, tone: COLORS.red, wide: true }));
    const pages = PAGES.filter((p) => hit(`${p.title} ${p.sub} ${p.kw}`)).map((p) => ({ ...p, tone: "#FFFFFF", wide: true }));
    return [
      { label: "Livres", color: COLORS.sauge, items: books },
      { label: "Box", color: COLORS.rose, items: boxes },
      { label: "Pages et infos", color: COLORS.ciel, items: pages },
    ].filter((g) => g.items.length);
  }, [q, index]);

  const suggestions = ["roman", "cadeau", "enfant", "poésie", "livraison"];

  return (
    <>
      <button type="button" className="icon-btn" onClick={() => setOpen(true)} aria-label="Rechercher sur le site" aria-expanded={open}>
        <SearchIcon />
      </button>
      {open && (
        <div className="search-overlay" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="search-box" role="dialog" aria-modal="true" aria-label="Rechercher sur Les Box d'Ameley">
            <div className="search-top">
              <div className="field">
                <label htmlFor="site-q">Rechercher sur le site</label>
                <input
                  ref={input}
                  id="site-q"
                  type="search"
                  className="input"
                  placeholder="Un livre, un auteur, une box, une question…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  autoComplete="off"
                />
              </div>
              <button type="button" className="icon-btn" style={{ background: "#fff" }} onClick={close} aria-label="Fermer la recherche">
                ✕
              </button>
            </div>
            <div className="search-results" aria-live="polite">
              {!q.trim() && (
                <div>
                  <div className="label" style={{ marginBottom: 10 }}>
                    Les recherches du moment
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {suggestions.map((s) => (
                      <button key={s} type="button" className="pick" onClick={() => setQ(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {q.trim() && !groups.length && (
                <p style={{ margin: 0, fontWeight: 700 }}>
                  Rien trouvé pour « {q} ». Essaie un autre mot, ou écris-nous sur WhatsApp.
                </p>
              )}
              {groups.map((g) => (
                <section key={g.label}>
                  <div className="search-group-title">
                    <span aria-hidden="true" style={{ width: 14, height: 14, borderRadius: "50%", background: g.color, border: "2px solid var(--ink)" }} />
                    {g.label} · {g.items.length}
                  </div>
                  {g.items.map((r) => (
                    <Link key={r.href + r.title} href={r.href} className="search-hit" onClick={close}>
                      <span aria-hidden="true" className={r.wide ? "thumb wide" : "thumb"} style={{ background: r.tone }} />
                      <span className="txt">
                        <b>{r.title}</b>
                        <br />
                        <span>{r.sub}</span>
                      </span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

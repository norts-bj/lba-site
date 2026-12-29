"use client";

import { useEffect, useState } from "react";

export type InfoPage = { id: string; label: string; content: React.ReactNode };

// Onglets reliés à l'adresse (#livraison, #conditions, #mentions) pour les liens du pied de page.
export function InfoTabs({ pages }: { pages: InfoPage[] }) {
  const [tab, setTab] = useState(pages[0].id);
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (pages.some((p) => p.id === h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pages]);
  const cur = pages.find((p) => p.id === tab) || pages[0];
  return (
    <>
      <div className="segmented" role="tablist" aria-label="Choisir une page" style={{ marginTop: 6 }}>
        {pages.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={p.id === cur.id}
            aria-controls="info-panel"
            onClick={() => {
              setTab(p.id);
              history.replaceState(null, "", "#" + p.id);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div id="info-panel" role="tabpanel" className="card" style={{ padding: "28px 30px", marginTop: 24, borderRadius: 26 }}>
        {cur.content}
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import { Faq, type QA } from "./faq";

export function FaqGroups({ groups, items }: { groups: [string, string][]; items: (QA & { g: string })[] }) {
  const [g, setG] = useState("tout");
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 22 }}>
        {[["tout", "Tout"] as [string, string], ...groups].map(([id, label]) => (
          <button key={id} type="button" className="pick" aria-pressed={g === id} onClick={() => setG(id)}>
            {label}
          </button>
        ))}
      </div>
      <Faq items={items.filter((it) => g === "tout" || it.g === g)} />
    </>
  );
}

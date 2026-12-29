"use client";

import { useState } from "react";
import { uploadPhoto } from "../upload";

// Choix d'une photo : réduite dans le navigateur puis envoyée sur Vercel Blob.
export function PhotoInput({ id, label, value, onChange, folder }: { id: string; label: string; value: string | null; onChange: (url: string | null) => void; folder: "livres" | "box" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="photo-field">
        <div className="prev">
          { }
          {value ? <img src={value} alt="" /> : "Pas de photo"}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <input
            id={id}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              setBusy(true);
              setErr("");
              try {
                onChange(await uploadPhoto(f, folder));
              } catch (x) {
                setErr("Envoi impossible : " + (x as Error).message);
              } finally {
                setBusy(false);
              }
            }}
          />
          {busy && <span className="fine">Envoi de la photo…</span>}
          {value && !busy && (
            <button type="button" className="btn link" style={{ alignSelf: "flex-start", padding: 0 }} onClick={() => onChange(null)}>
              Retirer la photo
            </button>
          )}
          {err && <span className="msg err">{err}</span>}
        </div>
      </div>
    </div>
  );
}

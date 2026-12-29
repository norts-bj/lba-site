"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { login } from "@/app/actions";

export function Login() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  return (
    <div className="wrap">
      <form
        className="gate enter"
        aria-labelledby="gate-title"
        onSubmit={(e) => {
          e.preventDefault();
          start(async () => {
            const r = await login(pw);
            if (r.ok) router.refresh();
            else setErr(r.message);
          });
        }}
      >
        <div className="hand dark" style={{ fontSize: 26 }}>
          accès réservé
        </div>
        <h1 id="gate-title">Espace admin</h1>
        <p style={{ margin: 0, fontWeight: 600 }}>Saisis le mot de passe pour gérer les livres et les box.</p>
        <label htmlFor="pw" className="label">
          Mot de passe
        </label>
        <input id="pw" className="input" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required />
        {err && (
          <div role="alert" style={{ color: "var(--red-dark)", fontWeight: 800 }}>
            {err}
          </div>
        )}
        <button type="submit" className="btn big ink" style={{ boxShadow: "5px 5px 0 var(--red)" }} disabled={pending}>
          {pending ? "Vérification…" : "Entrer"}
        </button>
      </form>
    </div>
  );
}

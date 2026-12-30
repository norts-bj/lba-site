"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HELLO, useSite } from "./site-provider";
import { Search } from "./search";

export function Header() {
  const path = usePathname();
  const { wa } = useSite();
  const on = (p: string) => (path === p || path.startsWith(p + "/") ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Les Box d'Ameley, accueil">
          { }
          <img src="/logo-lba.png" alt="" width={74} height={70} />
        </Link>
        <nav className="nav" aria-label="Navigation principale">
          <Link href="/livres" className="pill" style={{ background: "var(--sauge)" }} aria-current={on("/livres")}>
            Les livres
          </Link>
          <Link href="/box" className="pill" style={{ background: "var(--rose)" }} aria-current={on("/box")}>
            Les box
          </Link>
          <Link href="/#offrir" className="plain hide-sm">
            Offrir
          </Link>
          <Link href="/#trouver" className="plain hide-sm">
            Être conseillé
          </Link>
          <Search />
          <a href={wa(HELLO + "j\u2019ai une question.")} target="_blank" rel="noopener" className="btn red shadow pop">
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

export function MobileBar() {
  const { wa } = useSite();
  return (
    <div className="mbar">
      <Link href="/livres" className="btn sauge">
        Livres
      </Link>
      <Link href="/box" className="btn rose">
        Box
      </Link>
      <a href={wa(HELLO + "j\u2019ai une question.")} target="_blank" rel="noopener" className="btn red">
        WhatsApp
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        { }
        <img src="/logo-lba.png" alt="Les Box d'Ameley" width={90} height={85} />
        <nav aria-label="Pied de page">
          <Link href="/univers">L&apos;univers LBA</Link>
          <Link href="/contact">Contact et FAQ</Link>
          <Link href="/infos#livraison">Livraison et paiement</Link>
          <Link href="/infos#conditions">Conditions de vente</Link>
          <Link href="/infos#mentions">Mentions légales</Link>
          <Link href="/admin" className="admin-link" prefetch={false}>
            Espace admin
          </Link>
        </nav>
      </div>
      <div className="wrap signature">
        <a href="https://norts.vercel.app" target="_blank" rel="noopener">
          <span>Réalisé par</span>
          <NortsLogo />
        </a>
      </div>
    </footer>
  );
}

function NortsLogo() {
  return (
    <svg viewBox="-4 -36 496 140" role="img" aria-label="Norts" className="norts-logo">
      <path
        d="M11 0V100M223 50A39 39 0 1 1 145 50A39 39 0 1 1 223 50M265 0V100M265 50A39 39 0 0 1 304 11H316M332 11H386M359 -32V100M486 11H436A19.5 19.5 0 0 0 436 50H456A19.5 19.5 0 0 1 456 89H406"
        fill="none"
        stroke="#F3ECDD"
        strokeWidth="22"
      />
      <path d="M22 72C28 34 44 11 64 11A25 25 0 0 1 89 36V100" fill="none" stroke="#4E9A63" strokeWidth="22" />
      <path
        d="M83.5 10.6Q99.1 3.7 120 15.1Q113.8 22.6 93.4 23.2ZM95.2 30.1Q108.4 32.4 114.6 49.8Q107.7 53.4 94.7 44.1Z"
        fill="#4E9A63"
      />
      <path d="M59.4 4Q68.3 -14.2 96.4 -22.1Q95.1 -10.4 77.2 6.6Z" fill="#C9A227" />
    </svg>
  );
}

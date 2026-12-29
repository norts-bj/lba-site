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
    </footer>
  );
}

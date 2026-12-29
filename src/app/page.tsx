import Link from "next/link";
import { getBooks, getBoxes, getSettings } from "@/lib/catalog";
import { OrPh } from "@/components/bits";
import type { Item } from "@/components/item-card";
import { Selection } from "@/components/home/selection";
import { Guide } from "@/components/home/guide";
import { Gift } from "@/components/home/gift";

export default async function Home() {
  const [books, boxes, settings] = await Promise.all([getBooks(), getBoxes(), getSettings()]);
  // Coups de cœur : ceux qu'Annette met en avant, sinon les plus récents.
  const featBooks = books.filter((b) => b.featured);
  const featBoxes = boxes.filter((b) => b.featured);
  const selBooks: Item[] = (featBooks.length ? featBooks : books).slice(0, 6).map((book) => ({ kind: "book", book }));
  const selBoxes: Item[] = (featBoxes.length ? [...featBoxes, ...boxes.filter((b) => !b.featured)] : boxes)
    .slice(0, 6)
    .map((box) => ({ kind: "box", box }));

  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="text">
          <h1 id="hero-title">
            Des livres <span className="tag a">à lire</span>,<br />
            des box <span className="tag b">à offrir</span>.
          </h1>
          <p>Chez Les Box d&apos;Ameley, tu prends un livre à l&apos;unité, ou une box déjà préparée avec des livres et de petites attentions. Les deux, au même endroit.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 8 }}>
            <Link href="/livres" className="btn big sauge shadow pop">
              Voir les livres
            </Link>
            <Link href="/box" className="btn big rose shadow pop">
              Voir les box
            </Link>
          </div>
          <a href="#trouver" className="advice">
            <svg aria-hidden="true" width="52" height="30" viewBox="0 0 52 30" fill="none" stroke="#CC2226" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 4c10 18 26 22 44 16" />
              <path d="M38 13l9 7-10 4" />
            </svg>
            pas d&apos;idée ? on te conseille
          </a>
        </div>
        <div className="art" aria-hidden="true">
          <div className="disc" />
          { }
          <img className="float" src="/logo-lba.png" alt="" />
          <div className="sticker" style={{ left: -6, top: 34, rotate: "-8deg" }}>
            {books.length} livre{books.length > 1 ? "s" : ""}
          </div>
          <div className="sticker" style={{ right: -4, top: 70, rotate: "7deg", background: "var(--red)", color: "#fff", animationDelay: "-1.2s" }}>
            {boxes.length} box
          </div>
          <div
            className="sticker"
            style={{ right: 20, bottom: 24, rotate: "-4deg", background: "var(--miel)", borderRadius: 999, fontFamily: "var(--hand)", fontWeight: 700, fontSize: 24, padding: "6px 14px", animationDelay: "-2.4s" }}
          >
            fait avec amour
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>{"LIVRES ✦ BOX ✦ CADEAUX ✦ ROMANS ✦ JEUNESSE ✦ POÉSIE ✦ PETITS MOTS ✦ ".repeat(2)}</div>
      </div>

      <Selection books={selBooks} boxes={selBoxes} />
      <Guide books={books} boxes={boxes} />
      <Gift boxes={boxes} />

      <section id="comment" className="wrap" aria-labelledby="how-title" style={{ paddingBottom: 72 }}>
        <h2 id="how-title" style={{ fontSize: 40, fontWeight: 700, marginBottom: 24 }}>
          Comment ça marche
        </h2>
        <ol className="steps">
          <li>
            <span className="n" aria-hidden="true">1</span>
            <b>Choisis un livre ou une box</b>
            <span>Ou laisse-toi conseiller en trois questions.</span>
          </li>
          <li>
            <span className="n" aria-hidden="true">2</span>
            <b>Écris-nous sur WhatsApp</b>
            <span>Le message part déjà rédigé, tu n&apos;as qu&apos;à l&apos;envoyer.</span>
          </li>
          <li>
            <span className="n" aria-hidden="true">3</span>
            <b>Reçois ta commande</b>
            <span>
              Livraison : <OrPh value={settings.delivery} ph="zones et délais" />. Paiement : <OrPh value={settings.payment} ph="moyens acceptés" />.
            </span>
          </li>
        </ol>
      </section>
    </>
  );
}

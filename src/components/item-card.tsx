"use client";

import Link from "next/link";
import { AUDIENCE, BOX_COLORS, COLORS, TONES, money } from "@/lib/format";
import type { BookView, BoxView } from "@/lib/types";
import { BoxArt } from "./box-art";
import { Cover } from "./bits";
import { HELLO, useSite } from "./site-provider";

export type Item = { kind: "book"; book: BookView } | { kind: "box"; box: BoxView };

export function boxOrderText(b: BoxView, to = "", msg = "") {
  return (
    HELLO +
    "je souhaite commander la " +
    b.name +
    (b.price !== null ? " (" + money(b.price) + ")" : "") +
    (to ? " pour " + to : "") +
    "." +
    (msg ? " Petit mot pour la carte : « " + msg + " »." : "") +
    " Est-elle disponible ?"
  );
}

// Carte « livre » ou « box » de la sélection de l'accueil.
export function ItemCard({ item, index }: { item: Item; index: number }) {
  const { wa } = useSite();
  if (item.kind === "book") {
    const b = item.book;
    return (
      <article className="card pop item-card">
        <div className="top" style={{ background: TONES[(index + 1) % 4] }}>
          <span className="chip" style={{ background: COLORS.sauge }}>
            Livre
          </span>
          <Cover url={b.coverUrl} index={index} className="mini-cover" iconSize={26} />
        </div>
        <div className="body">
          <h3>{b.title}</h3>
          <p>{b.author}</p>
          <div className="foot">
            <span className="price">{money(b.price)}</span>
            <Link href={`/livres/${b.slug}`} className="btn">
              Voir le livre
            </Link>
          </div>
        </div>
      </article>
    );
  }
  const b = item.box;
  return (
    <article className="card pop item-card">
      <Link href={`/box/${b.slug}`} className="top" style={{ background: BOX_COLORS[b.color].ground }} aria-label={`Voir la ${b.name}`}>
        <span className="chip" style={{ background: COLORS.rose }}>
          Box
        </span>
        {b.photoUrl ? (
           
          <img className="box-photo" src={b.photoUrl} alt="" loading="lazy" />
        ) : (
          <BoxArt color={b.color} scale={0.9} />
        )}
      </Link>
      <div className="body">
        <h3>
          <Link href={`/box/${b.slug}`} style={{ textDecoration: "none" }}>
            {b.name}
          </Link>
        </h3>
        <p>{b.line || AUDIENCE[b.audience]}</p>
        <div className="foot">
          <span className="price">{money(b.price)}</span>
          <a href={wa(boxOrderText(b))} target="_blank" rel="noopener" className="btn red">
            Commander
          </a>
        </div>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Ph, PhotoIcon } from "@/components/bits";

export const metadata: Metadata = { title: "L'univers LBA" };

// Les textes entre crochets sont à écrire avec Annette.
export default function UniversPage() {
  return (
    <>
      <section className="wrap enter split" aria-labelledby="u-title" style={{ padding: "48px 24px 56px", alignItems: "center" }}>
        <div className="main" style={{ gap: 18 }}>
          <div className="hand">derrière chaque box, il y a quelqu&apos;un</div>
          <h1 id="u-title" style={{ fontSize: "clamp(44px, 6vw, 64px)", fontWeight: 700 }}>
            L&apos;univers LBA
          </h1>
          <p style={{ margin: 0, fontSize: 19, fontWeight: 600, maxWidth: 620 }}>
            Les Box d&apos;Ameley, c&apos;est une maison qui choisit des livres et les prépare avec soin, à lire pour soi ou à offrir.{" "}
            <Ph>[Une ou deux phrases d&apos;Annette sur ce qui l&apos;a poussée à créer LBA]</Ph>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link href="/livres" className="btn big sauge shadow pop">
              Voir les livres
            </Link>
            <Link href="/box" className="btn big rose shadow pop">
              Voir les box
            </Link>
          </div>
        </div>
        <div className="side">
          <div className="univers-photo" role="img" aria-label="Emplacement pour une photo d'Annette ou de l'atelier">
            <PhotoIcon size={48} />
            Photo d&apos;Annette ou de l&apos;atelier
            <span className="sticker" style={{ right: -10, bottom: 30, rotate: "-6deg", background: "var(--miel)", fontFamily: "var(--hand)", fontSize: 24, borderRadius: 999 }}>
              fait avec amour
            </span>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="h-title" style={{ paddingBottom: 64 }}>
        <div className="card split" style={{ padding: "36px 32px", borderRadius: 30, boxShadow: "8px 8px 0 var(--ink)" }}>
          <div style={{ flex: "1 1 240px" }}>
            <div className="hand">chapitre 1</div>
            <h2 id="h-title" style={{ fontSize: 44, fontWeight: 700 }}>
              Notre histoire
            </h2>
          </div>
          <div className="main" style={{ gap: 14, fontWeight: 600 }}>
            <p style={{ margin: 0 }}>
              <Ph>[Comment LBA est née : l&apos;année, l&apos;idée de départ, la première box.]</Ph>
            </p>
            <p style={{ margin: 0 }}>
              <Ph>[Pourquoi le nom « Les Box d&apos;Ameley ».]</Ph>
            </p>
            <p style={{ margin: 0 }}>
              <Ph>[Ce qu&apos;Annette veut que les lecteurs ressentent en ouvrant une box.]</Ph>
            </p>
            <blockquote className="quote">
              « <Ph>[Une phrase d&apos;Annette, en citation]</Ph> »
            </blockquote>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="w-title" style={{ paddingBottom: 64 }}>
        <div className="hand">ce qu&apos;on fait, concrètement</div>
        <h2 id="w-title" style={{ fontSize: 44, fontWeight: 700, margin: "2px 0 24px" }}>
          Trois choses, bien faites
        </h2>
        <div className="three">
          <div className="card pop">
            <h3>On choisit les livres</h3>
            <p>Chaque livre du catalogue est lu ou choisi avec soin, pour qu&apos;on puisse te le conseiller.</p>
          </div>
          <div className="card pop">
            <h3>On prépare les box</h3>
            <p>Livres, marque-page, petit mot : chaque box est préparée à la main, pour toi ou pour offrir.</p>
          </div>
          <div className="card pop">
            <h3>On te conseille</h3>
            <p>Tu ne sais pas quoi lire ou quoi offrir ? Écris-nous sur WhatsApp, on t&apos;aide à choisir.</p>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="p-title" style={{ paddingBottom: 72 }}>
        <div className="panel" style={{ background: "#fff", padding: "28px 30px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, borderStyle: "dashed", boxShadow: "none" }}>
          <div>
            <h2 id="p-title" style={{ fontSize: 30, fontWeight: 700 }}>
              Maisons d&apos;édition partenaires
            </h2>
            <p className="soft" style={{ margin: "6px 0 0" }}>
              Bientôt : les maisons avec qui LBA travaille, et leurs livres.
            </p>
          </div>
          <span className="chip" style={{ background: "var(--miel)" }}>
            plus tard
          </span>
        </div>
      </section>
    </>
  );
}

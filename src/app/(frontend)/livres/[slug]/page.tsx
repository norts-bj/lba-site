import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBook, getSettings } from "@/lib/catalog";
import { AVAILABILITY, HELLO, TONES, money, waLink } from "@/lib/format";
import { Cover, WaIcon } from "@/components/bits";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = await getBook(decodeURIComponent((await params).slug));
  if (!book) return { title: "Livre introuvable" };
  return {
    title: `${book.title}, ${book.author}`,
    description: book.summary?.slice(0, 160) || undefined,
    openGraph: book.coverLarge ? { images: [book.coverLarge] } : undefined,
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const [book, settings] = await Promise.all([getBook(decodeURIComponent(slug)), getSettings()]);
  if (!book) notFound();

  const out = book.availability === "EPUISE";
  const msg = out
    ? `${HELLO}je cherche « ${book.title} » de ${book.author}. Pouvez-vous me prévenir s\u2019il revient ?`
    : `${HELLO}je souhaite commander « ${book.title} » de ${book.author} (${money(book.price)}). Est-il disponible ?`;
  const tone = TONES[book.title.length % 4];

  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/livres" className="btn">
          ← Retour aux livres
        </Link>
      </div>
      <article className="detail enter" aria-labelledby="detail-title">
        <div className="visual" style={{ background: tone }}>
          <Cover url={book.coverLarge} index={1} iconSize={48} />
        </div>
        <div className="content">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {book.category && (
              <span className="chip" style={{ background: "var(--miel)" }}>
                {book.category}
              </span>
            )}
            <span className="chip" style={{ background: AVAILABILITY[book.availability].bg }}>
              {AVAILABILITY[book.availability].label}
            </span>
            {book.isSample && <span className="chip small">Fiche d&apos;exemple</span>}
          </div>
          <div>
            <h1 id="detail-title">{book.title}</h1>
            <div className="author">{book.author}</div>
          </div>
          <div className="bigprice">{money(book.price)}</div>
          <dl className="facts">
            <div>
              <dt>Maison d&apos;édition</dt>
              <dd>{book.publisher || "Non renseignée"}</dd>
            </div>
            <div>
              <dt>Année de parution</dt>
              <dd>{book.year || "Non renseignée"}</dd>
            </div>
          </dl>
          <section aria-labelledby="resume-title">
            <h2 id="resume-title" style={{ fontSize: 26, fontWeight: 600, marginBottom: 10 }}>
              Résumé
            </h2>
            <p className="lettrine">{book.summary || "Résumé à venir."}</p>
          </section>
          <div className="actions">
            <a href={waLink(settings.whatsappNumber, msg)} target="_blank" rel="noopener" className="btn big red shadow pop" style={{ fontSize: 18 }}>
              <WaIcon />
              {out ? "Être prévenu sur WhatsApp" : "Commander sur WhatsApp"}
            </a>
            <Link href={`/box?livre=${encodeURIComponent(book.slug)}#composer`} className="btn big rose shadow pop" style={{ fontSize: 17 }}>
              L&apos;offrir dans une box
            </Link>
          </div>
          <div className="fine">Le bouton ouvre WhatsApp avec un message déjà rédigé.</div>
        </div>
      </article>
    </div>
  );
}

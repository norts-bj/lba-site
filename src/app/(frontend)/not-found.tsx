import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap empty" style={{ padding: "80px 24px" }}>
      <div className="hand">oups</div>
      <b>Cette page s&apos;est perdue entre deux livres.</b>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/livres" className="btn sauge shadow pop">
          Voir les livres
        </Link>
        <Link href="/box" className="btn rose shadow pop">
          Voir les box
        </Link>
      </div>
    </section>
  );
}

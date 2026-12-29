export type QA = { q: string; a: React.ReactNode };

export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="faq">
      {items.map((it) => (
        <details key={it.q}>
          <summary>
            {it.q}
            <span className="plus" aria-hidden="true">
              +
            </span>
          </summary>
          <div>{it.a}</div>
        </details>
      ))}
    </div>
  );
}

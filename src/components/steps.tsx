export function Steps({ title, steps }: { title: string; steps: [string, React.ReactNode][] }) {
  return (
    <section className="wrap" aria-labelledby="how-title" style={{ paddingBottom: 56 }}>
      <h2 id="how-title" style={{ fontSize: 40, fontWeight: 700, marginBottom: 22 }}>
        {title}
      </h2>
      <ol className="steps">
        {steps.map(([b, t], i) => (
          <li key={b}>
            <span className="n" aria-hidden="true">
              {i + 1}
            </span>
            <b>{b}</b>
            <span>{t}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

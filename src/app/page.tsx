export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <span className="brand">Kanapowi Typerzy</span>
        <span className="badge">MVP w budowie</span>
      </header>
      <section className="panel" aria-labelledby="page-title">
        <p className="eyebrow">Jedna wspólna liga</p>
        <h1 id="page-title">Typuj mecze razem ze znajomymi</h1>
        <p>
          Przygotowujemy konta, terminarz i tabelę punktów. Ten ekran potwierdza
          działanie lokalnego fundamentu aplikacji; zapisywanie typów pojawi się
          w kolejnych kartach.
        </p>
      </section>
    </main>
  );
}

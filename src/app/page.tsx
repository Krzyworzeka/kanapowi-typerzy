import Link from "next/link";

export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <span className="brand">Kanapowi Typerzy</span>
        <span className="badge">MVP</span>
      </header>
      <section className="panel" aria-labelledby="page-title">
        <p className="eyebrow">Jedna wspólna liga</p>
        <h1 id="page-title">Typuj mecze razem ze znajomymi</h1>
        <p>
          Utwórz konto lub zaloguj się do wspólnego typowania. Zapisuj typy przed
          rozpoczęciem meczów, sprawdzaj wyniki i swoją pozycję w tabeli.
        </p>
        <Link className="primary-link" href="/konto">
          Przejdź do konta
        </Link>
        <Link className="secondary-link" href="/terminarz">
          Zobacz terminarz
        </Link>
        <Link className="secondary-link" href="/typowanie">
          Twoje typy
        </Link>
        <Link className="secondary-link" href="/wyniki">
          Wyniki meczów
        </Link>
        <Link className="secondary-link" href="/tabela">
          Tabela ligi
        </Link>
      </section>
    </main>
  );
}

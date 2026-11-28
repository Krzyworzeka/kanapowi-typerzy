import Link from "next/link";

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
          Utwórz konto lub zaloguj się, aby przygotować się do wspólnego
          typowania. Terminarz jest dostępny; typy i tabela punktów pojawią się w kolejnych kartach.
        </p>
        <Link className="primary-link" href="/konto">
          Przejdź do konta
        </Link>
        <Link className="secondary-link" href="/terminarz">
          Zobacz terminarz
        </Link>
      </section>
    </main>
  );
}

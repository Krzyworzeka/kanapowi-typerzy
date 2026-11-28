import Link from "next/link";

export default function ConfirmationErrorPage() {
  return (
    <main className="shell">
      <section className="panel" aria-labelledby="confirmation-error-title">
        <h1 id="confirmation-error-title">Nie udało się potwierdzić adresu</h1>
        <p>Link może być nieaktualny. Wróć do konta i spróbuj ponownie później.</p>
        <Link className="primary-link" href="/konto">Wróć do konta</Link>
      </section>
    </main>
  );
}

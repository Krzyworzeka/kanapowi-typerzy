"use client";

import { useEffect } from "react";

export default function ConfirmEmailPage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const tokenHash = params.get("token_hash");
    const type = params.get("type");
    window.history.replaceState(null, "", "/auth/confirm");

    if (!tokenHash || type !== "email") {
      window.location.replace("/auth/blad");
      return;
    }

    void (async () => {
      try {
        const response = await fetch("/api/auth/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ tokenHash, type })
        });
        window.location.replace(response.ok ? "/konto" : "/auth/blad");
      } catch {
        window.location.replace("/auth/blad");
      }
    })();
  }, []);

  return (
    <main className="shell">
      <section className="panel" aria-labelledby="confirm-title">
        <h1 id="confirm-title">Potwierdzam adres</h1>
        <p>Chwilę poczekaj.</p>
      </section>
    </main>
  );
}

"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Profile = { nick: string; role: "administrator" | "obstawiacz" };
type ViewStatus = "checking" | "signedOut" | "signedIn" | "unavailable";
type FormMode = "register" | "login";
const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

export default function AccountPage() {
  const [view, setView] = useState<ViewStatus>("checking");
  const [mode, setMode] = useState<FormMode>(demoMode ? "login" : "register");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [nick, setNick] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const loadProfile = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (response.status === 401) {
        setProfile(null);
        setView("signedOut");
        return;
      }
      if (!response.ok) {
        setView("unavailable");
        return;
      }
      const account = (await response.json()) as Profile;
      setProfile(account);
      setView("signedIn");
    } catch {
      setView("unavailable");
    }
  }, []);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setFieldErrors({});
    try {
      const response = await fetch(
        mode === "register" ? "/api/auth/register" : "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            mode === "register" ? { nick, email, password } : { nick, password }
          )
        }
      );
      const result = await response.json();
      if (!response.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setMessage(result.error ?? "Sprawdź pola i spróbuj ponownie.");
        return;
      }
      setPassword("");
      if (result.needsConfirmation) {
        setMessage("Jeśli wymagane jest potwierdzenie adresu, sprawdź pocztę.");
        return;
      }
      await loadProfile();
    } catch {
      setMessage("Nie udało się połączyć. Sprawdź sieć i spróbuj ponownie.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        setMessage("Nie udało się wylogować. Spróbuj ponownie.");
        return;
      }
      setProfile(null);
      setView("signedOut");
    } catch {
      setMessage("Nie udało się połączyć. Spróbuj ponownie.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/">Kanapowi Typerzy</a>
        <span className="badge">Konto</span>
      </header>
      <section className="panel account-panel" aria-labelledby="account-title">
        <p className="eyebrow">Wspólna liga</p>
        {view === "checking" && (
          <>
            <h1 id="account-title">Sprawdzam konto</h1>
            <p>Chwilę poczekaj.</p>
          </>
        )}
        {view === "unavailable" && (
          <>
            <h1 id="account-title">Konto chwilowo niedostępne</h1>
            <p>Spróbuj ponownie za moment.</p>
            <button className="secondary-button" onClick={() => void loadProfile()}>
              Ponów
            </button>
          </>
        )}
        {view === "signedIn" && profile && (
          <>
            <h1 id="account-title">Twoje konto</h1>
            <dl className="account-details">
              <div><dt>Nick</dt><dd>{profile.nick}</dd></div>
              <div><dt>Rola</dt><dd>{profile.role}</dd></div>
            </dl>
            <p>Terminarz i typowanie są dostępne.</p>
            <a className="secondary-link" href="/terminarz">Zobacz terminarz</a>
            <a className="secondary-link" href="/typowanie">Twoje typy</a>
            <a className="secondary-link" href="/wyniki">Wyniki meczów</a>
            <a className="secondary-link" href="/tabela">Tabela ligi</a>
            <button className="secondary-button" disabled={busy} onClick={() => void logout()}>
              {busy ? "Wylogowuję…" : "Wyloguj"}
            </button>
          </>
        )}
        {view === "signedOut" && (
          <>
            <h1 id="account-title">
              {mode === "register" ? "Utwórz konto" : "Zaloguj się"}
            </h1>
            <p className="form-intro">
              {demoMode
                ? "Wersja demonstracyjna: zaloguj się danymi konta testowego."
                : mode === "register"
                ? "Nick będzie widoczny w tabeli ligi. E-mail pozostaje prywatny."
                : "Do logowania użyj nicku i hasła."}
            </p>
            <form onSubmit={(event) => void submit(event)} noValidate>
              <div className="form-field">
                <label htmlFor="nick">Nick</label>
                <input
                  id="nick"
                  name="nick"
                  autoComplete="username"
                  value={nick}
                  maxLength={32}
                  aria-invalid={Boolean(fieldErrors.nick)}
                  aria-describedby={fieldErrors.nick ? "nick-error" : undefined}
                  onChange={(event) => setNick(event.target.value)}
                  required
                />
                {fieldErrors.nick && <p className="field-error" id="nick-error">{fieldErrors.nick}</p>}
              </div>
              {mode === "register" && (
                <div className="form-field">
                  <label htmlFor="email">E-mail</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                  {fieldErrors.email && <p className="field-error" id="email-error">{fieldErrors.email}</p>}
                </div>
              )}
              <div className="form-field">
                <label htmlFor="password">Hasło</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  value={password}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? "password-error" : undefined}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                {fieldErrors.password && <p className="field-error" id="password-error">{fieldErrors.password}</p>}
              </div>
              {message && <p className="form-message" role="alert">{message}</p>}
              <button className="primary-button" type="submit" disabled={busy}>
                {busy
                  ? "Zapisuję…"
                  : mode === "register"
                    ? "Utwórz konto"
                    : "Zaloguj się"}
              </button>
            </form>
            {!demoMode && <button
              className="text-button"
              type="button"
              onClick={() => {
                setMode(mode === "register" ? "login" : "register");
                setMessage("");
                setFieldErrors({});
              }}
            >
              {mode === "register" ? "Masz konto? Zaloguj się" : "Nie masz konta? Utwórz je"}
            </button>}
          </>
        )}
        {view === "signedIn" && message && (
          <p className="form-message" role="alert">{message}</p>
        )}
      </section>
    </main>
  );
}

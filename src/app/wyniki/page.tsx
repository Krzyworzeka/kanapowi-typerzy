"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type Match = { id: string; home_team_id: string; away_team_id: string; starts_at: string; result_home: number | null; result_away: number | null; status: string };
type Schedule = { teams: { id: string; name: string }[]; matches: Match[] };
type Prediction = { match_id: string; home_goals: number; away_goals: number; points: number | null };
type Draft = { home: string; away: string };
type FieldErrors = { homeGoals?: string; awayGoals?: string };

const timeFormatter = new Intl.DateTimeFormat("pl-PL", {
  timeZone: "Europe/Warsaw", day: "2-digit", month: "2-digit", year: "numeric",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

export default function ResultsPage() {
  const [view, setView] = useState<"loading" | "signedOut" | "ready" | "unavailable">("loading");
  const [role, setRole] = useState<"administrator" | "obstawiacz">("obstawiacz");
  const [schedule, setSchedule] = useState<Schedule>({ teams: [], matches: [] });
  const [own, setOwn] = useState<Record<string, Prediction>>({});
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [errors, setErrors] = useState<Record<string, FieldErrors>>({});
  const [messages, setMessages] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const pending = useRef(new Set<string>());

  const load = useCallback(async () => {
    try {
      const [accountResponse, scheduleResponse, predictionResponse] = await Promise.all([
        fetch("/api/auth/me", { cache: "no-store" }),
        fetch("/api/schedule", { cache: "no-store" }),
        fetch("/api/predictions", { cache: "no-store" })
      ]);
      if ([accountResponse, scheduleResponse, predictionResponse].some((response) => response.status === 401)) {
        setView("signedOut");
        return false;
      }
      if (![accountResponse, scheduleResponse, predictionResponse].every((response) => response.ok)) {
        setView("unavailable");
        return false;
      }
      const account = (await accountResponse.json()) as { role: "administrator" | "obstawiacz" };
      const data = (await scheduleResponse.json()) as Schedule;
      const predictions = (await predictionResponse.json()) as { predictions: Prediction[] };
      setRole(account.role);
      setSchedule(data);
      setOwn(Object.fromEntries(predictions.predictions.map((item) => [item.match_id, item])));
      setDrafts((current) => Object.fromEntries(data.matches.map((match) => [
        match.id,
        current[match.id] ?? {
          home: match.result_home === null ? "" : String(match.result_home),
          away: match.result_away === null ? "" : String(match.result_away)
        }
      ])));
      setView("ready");
      return true;
    } catch {
      setView("unavailable");
      return false;
    }
  }, []);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function setDraft(id: string, part: "home" | "away", value: string) {
    setDrafts((current) => ({ ...current, [id]: {
      home: current[id]?.home ?? "", away: current[id]?.away ?? "", [part]: value
    } }));
    setErrors((current) => ({ ...current, [id]: {} }));
    setMessages((current) => ({ ...current, [id]: "" }));
  }

  async function save(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    if (pending.current.has(id)) return;
    pending.current.add(id);
    setBusyId(id);
    setErrors((current) => ({ ...current, [id]: {} }));
    setMessages((current) => ({ ...current, [id]: "" }));
    try {
      const response = await fetch(`/api/results/${id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ homeGoals: drafts[id]?.home ?? "", awayGoals: drafts[id]?.away ?? "" })
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors((current) => ({ ...current, [id]: result.fieldErrors ?? {} }));
        setMessages((current) => ({ ...current, [id]: result.error ?? "Sprawdź pola i spróbuj ponownie." }));
        return;
      }
      const saved = result.result as { result_home: number; result_away: number };
      setDrafts((current) => ({ ...current, [id]: { home: String(saved.result_home), away: String(saved.result_away) } }));
      if (!await load()) throw new Error("refresh_failed");
      setMessages((current) => ({ ...current, [id]: "Wynik zapisany i punkty przeliczone." }));
    } catch {
      setMessages((current) => ({ ...current, [id]: "Brak połączenia. Wartości pozostają w formularzu; spróbuj ponownie." }));
    } finally {
      pending.current.delete(id);
      setBusyId(null);
    }
  }

  const teamNames = new Map(schedule.teams.map((team) => [team.id, team.name]));

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/">Kanapowi Typerzy</a>
        <nav className="top-links" aria-label="Nawigacja">
          <a href="/terminarz">Terminarz</a><a href="/typowanie">Twoje typy</a><a href="/tabela">Tabela</a><a href="/konto">Konto</a>
        </nav>
      </header>
      <section className="panel predictions-panel" aria-labelledby="results-title">
        <p className="eyebrow">Wspólna liga</p>
        <h1 id="results-title">Wyniki meczów</h1>
        {view === "loading" && <p>Wczytuję wyniki…</p>}
        {view === "signedOut" && <p>Zaloguj się na <a href="/konto">swoje konto</a>, aby zobaczyć wyniki.</p>}
        {view === "unavailable" && <><p>Nie udało się wczytać wyników.</p><button className="secondary-button" onClick={() => void load()}>Ponów</button></>}
        {view === "ready" && (schedule.matches.length === 0 ? <p>Mecze nie zostały jeszcze dodane.</p> : (
          <div className="prediction-list">
            {schedule.matches.map((match) => {
              const final = match.result_home !== null && match.result_away !== null;
              const started = new Date(match.starts_at).getTime() <= now;
              const status = final ? "Zakończony" : started ? "W toku" : "Nadchodzący";
              const draft = drafts[match.id] ?? { home: "", away: "" };
              const matchErrors = errors[match.id] ?? {};
              const busy = busyId === match.id;
              return <article className="prediction-card" key={match.id}>
                <div className="prediction-heading">
                  <h2>{teamNames.get(match.home_team_id)} – {teamNames.get(match.away_team_id)}</h2>
                  <span>{status}</span>
                </div>
                <p><time dateTime={match.starts_at}>{timeFormatter.format(new Date(match.starts_at))} (Warszawa)</time></p>
                {own[match.id] ? <p className="saved-label">Twój typ: {own[match.id].home_goals}:{own[match.id].away_goals}</p>
                  : <p>Nie zapisano własnego typu.</p>}
                {final ? <><p className="saved-label">Wynik końcowy: {match.result_home}:{match.result_away}</p>
                  {own[match.id] && <p>Twoje punkty: {own[match.id].points ?? "—"}</p>}</>
                  : <p>{started ? "Wynik końcowy i punkty pojawią się po wpisaniu wyniku przez administratora." : "Mecz jeszcze się nie rozpoczął. Wynik końcowy i punkty nie są dostępne."}</p>}
                {role === "administrator" && started && <form onSubmit={(event) => void save(event, match.id)} noValidate>
                  <div className="score-fields">
                    <div className="form-field"><label htmlFor={`result-home-${match.id}`}>Gole gospodarzy</label><input id={`result-home-${match.id}`} inputMode="numeric" value={draft.home} disabled={busy} aria-invalid={Boolean(matchErrors.homeGoals)} onChange={(event) => setDraft(match.id, "home", event.target.value)} />{matchErrors.homeGoals && <p className="field-error">{matchErrors.homeGoals}</p>}</div>
                    <div className="form-field"><label htmlFor={`result-away-${match.id}`}>Gole gości</label><input id={`result-away-${match.id}`} inputMode="numeric" value={draft.away} disabled={busy} aria-invalid={Boolean(matchErrors.awayGoals)} onChange={(event) => setDraft(match.id, "away", event.target.value)} />{matchErrors.awayGoals && <p className="field-error">{matchErrors.awayGoals}</p>}</div>
                  </div>
                  {messages[match.id] && <p className={messages[match.id].startsWith("Wynik zapisany") ? "success-message" : "form-message"} role="alert">{messages[match.id]}</p>}
                  <button className="primary-button" disabled={busy}>{busy ? "Zapisuję…" : final ? "Popraw wynik" : "Zapisz wynik"}</button>
                </form>}
              </article>;
            })}
          </div>
        ))}
      </section>
    </main>
  );
}

"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type Match = { id: string; home_team_id: string; away_team_id: string; starts_at: string; result_home: number | null; result_away: number | null };
type Team = { id: string; name: string };
type Prediction = { id: string; match_id: string; home_goals: number; away_goals: number; points: number | null };
type Draft = { home: string; away: string };
type FieldErrors = { homeGoals?: string; awayGoals?: string };
type Schedule = { championship: { name: string } | null; teams: Team[]; matches: Match[] };

const dayFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit"
});
const timeFormatter = new Intl.DateTimeFormat("pl-PL", {
  timeZone: "Europe/Warsaw", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

function warsawDay(instant: string | Date) {
  const parts = Object.fromEntries(dayFormatter.formatToParts(new Date(instant))
    .map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function moveDay(day: string, amount: number) {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

export default function PredictionsPage() {
  const [view, setView] = useState<"loading" | "signedOut" | "ready" | "unavailable">("loading");
  const [schedule, setSchedule] = useState<Schedule>({ championship: null, teams: [], matches: [] });
  const [predictions, setPredictions] = useState<Record<string, Prediction>>({});
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [selectedDay, setSelectedDay] = useState(warsawDay(new Date()));
  const [now, setNow] = useState(Date.now());
  const [busyId, setBusyId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, FieldErrors>>({});
  const pending = useRef(new Set<string>());

  const load = useCallback(async () => {
    try {
      const [scheduleResponse, ownResponse] = await Promise.all([
        fetch("/api/schedule", { cache: "no-store" }),
        fetch("/api/predictions", { cache: "no-store" })
      ]);
      if (scheduleResponse.status === 401 || ownResponse.status === 401) {
        setView("signedOut");
        return;
      }
      if (!scheduleResponse.ok || !ownResponse.ok) {
        setView("unavailable");
        return;
      }
      const scheduleData = (await scheduleResponse.json()) as Schedule;
      const ownData = (await ownResponse.json()) as { predictions: Prediction[] };
      setSchedule(scheduleData);
      setPredictions(Object.fromEntries(ownData.predictions.map((item) => [item.match_id, item])));
      setDrafts(Object.fromEntries(ownData.predictions.map((item) => [
        item.match_id, { home: String(item.home_goals), away: String(item.away_goals) }
      ])));
      if (scheduleData.matches.length) {
        const nextMatch = scheduleData.matches.find((match) => Date.parse(match.starts_at) > Date.now());
        const initialMatch = nextMatch ?? scheduleData.matches[scheduleData.matches.length - 1];
        setSelectedDay(warsawDay(initialMatch.starts_at));
      }
      setView("ready");
    } catch {
      setView("unavailable");
    }
  }, []);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function setDraft(matchId: string, part: "home" | "away", value: string) {
    setDrafts((current) => ({
      ...current,
      [matchId]: { home: current[matchId]?.home ?? "", away: current[matchId]?.away ?? "", [part]: value }
    }));
    setMessages((current) => ({ ...current, [matchId]: "" }));
    setErrors((current) => ({ ...current, [matchId]: {} }));
  }

  async function save(event: FormEvent<HTMLFormElement>, matchId: string) {
    event.preventDefault();
    if (pending.current.has(matchId)) return;
    pending.current.add(matchId);
    setBusyId(matchId);
    setMessages((current) => ({ ...current, [matchId]: "" }));
    setErrors((current) => ({ ...current, [matchId]: {} }));
    try {
      const response = await fetch("/api/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          matchId,
          homeGoals: drafts[matchId]?.home ?? "",
          awayGoals: drafts[matchId]?.away ?? ""
        })
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors((current) => ({ ...current, [matchId]: result.fieldErrors ?? {} }));
        setMessages((current) => ({ ...current, [matchId]: result.error ?? "Sprawdź pola i spróbuj ponownie." }));
        return;
      }
      const saved = result.prediction as Prediction;
      setPredictions((current) => ({ ...current, [matchId]: saved }));
      setDrafts((current) => ({
        ...current,
        [matchId]: { home: String(saved.home_goals), away: String(saved.away_goals) }
      }));
      setMessages((current) => ({ ...current, [matchId]: "Typ zapisany." }));
    } catch {
      setMessages((current) => ({ ...current, [matchId]: "Brak połączenia. Wartości pozostają w formularzu; spróbuj ponownie." }));
    } finally {
      pending.current.delete(matchId);
      setBusyId(null);
    }
  }

  const teamNames = new Map(schedule.teams.map((team) => [team.id, team.name]));
  const matchesForDay = schedule.matches.filter((match) => warsawDay(match.starts_at) === selectedDay);
  const lastFinished = [...schedule.matches].reverse().find((match) =>
    match.result_home !== null && match.result_away !== null);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/">Kanapowi Typerzy</a>
        <nav className="top-links" aria-label="Nawigacja">
          <a href="/terminarz">Terminarz</a>
          <a href="/wyniki">Wyniki</a>
          <a href="/tabela">Tabela</a>
          <a href="/konto">Konto</a>
        </nav>
      </header>
      <section className="panel predictions-panel" aria-labelledby="predictions-title">
        <p className="eyebrow">Wspólna liga</p>
        <h1 id="predictions-title">Twoje typy</h1>
        <p>Wpisz przewidywane gole przed rozpoczęciem spotkania. Typy innych osób pozostają prywatne.</p>
        {view === "loading" && <p>Wczytuję mecze…</p>}
        {view === "signedOut" && <p>Zaloguj się na <a href="/konto">swoje konto</a>, aby typować.</p>}
        {view === "unavailable" && <><p>Nie udało się wczytać meczów.</p><button className="secondary-button" onClick={() => void load()}>Ponów</button></>}
        {view === "ready" && (
          schedule.matches.length === 0 ? <p>Terminarz nie jest jeszcze gotowy. Nie ma meczów do typowania.</p> : (
            <>
              <div className="day-picker">
                <button type="button" className="secondary-button" aria-label="Poprzedni dzień" onClick={() => setSelectedDay(moveDay(selectedDay, -1))}>←</button>
                <label htmlFor="prediction-day">Dzień</label>
                <input id="prediction-day" type="date" value={selectedDay} onChange={(event) => setSelectedDay(event.target.value)} />
                <button type="button" className="secondary-button" aria-label="Następny dzień" onClick={() => setSelectedDay(moveDay(selectedDay, 1))}>→</button>
                {lastFinished && <button type="button" className="secondary-button" onClick={() => setSelectedDay(warsawDay(lastFinished.starts_at))}>Ostatni rozliczony mecz</button>}
              </div>
              {matchesForDay.length === 0 ? <p>Brak meczów w wybranym dniu.</p> : (
                <div className="prediction-list">
                  {matchesForDay.map((match) => {
                    const open = new Date(match.starts_at).getTime() > now;
                    const final = match.result_home !== null && match.result_away !== null;
                    const draft = drafts[match.id] ?? { home: "", away: "" };
                    const own = predictions[match.id];
                    const matchErrors = errors[match.id] ?? {};
                    const busy = busyId === match.id;
                    return (
                      <article className="prediction-card" key={match.id}>
                        <div className="prediction-heading">
                          <h2>{teamNames.get(match.home_team_id)} – {teamNames.get(match.away_team_id)}</h2>
                          <span>{timeFormatter.format(new Date(match.starts_at))} (Warszawa) · {final ? "Zakończony" : open ? "Nadchodzący" : "W toku"}</span>
                        </div>
                        <form onSubmit={(event) => void save(event, match.id)} noValidate>
                          <div className="score-fields">
                            <div className="form-field"><label htmlFor={`home-${match.id}`}>Gole gospodarzy</label><input id={`home-${match.id}`} inputMode="numeric" value={draft.home} disabled={!open || busy} aria-invalid={Boolean(matchErrors.homeGoals)} onChange={(event) => setDraft(match.id, "home", event.target.value)} />{matchErrors.homeGoals && <p className="field-error">{matchErrors.homeGoals}</p>}</div>
                            <div className="form-field"><label htmlFor={`away-${match.id}`}>Gole gości</label><input id={`away-${match.id}`} inputMode="numeric" value={draft.away} disabled={!open || busy} aria-invalid={Boolean(matchErrors.awayGoals)} onChange={(event) => setDraft(match.id, "away", event.target.value)} />{matchErrors.awayGoals && <p className="field-error">{matchErrors.awayGoals}</p>}</div>
                          </div>
                          {own && <p className="saved-label">Twój typ: {own.home_goals}:{own.away_goals}</p>}
                          {!open && !own && <p>Nie zapisano typu przed rozpoczęciem.</p>}
                          {final ? <><p className="saved-label">Wynik końcowy: {match.result_home}:{match.result_away}</p>
                            {own && <p>Twoje punkty: {own.points ?? "—"}</p>}</>
                            : !open && <p>Wynik końcowy i punkty pojawią się po wpisaniu wyniku przez administratora.</p>}
                          {messages[match.id] && <p className={messages[match.id] === "Typ zapisany." ? "success-message" : "form-message"} role="alert">{messages[match.id]}</p>}
                          <button className="primary-button" type="submit" disabled={!open || busy}>{busy ? "Zapisuję…" : own ? "Zmień typ" : "Zapisz typ"}</button>
                        </form>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )
        )}
      </section>
    </main>
  );
}

"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Championship = {
  id: string; name: string; edition_year: number; discipline: string;
  starts_on: string; ends_on: string;
};
type Team = { id: string; championship_id: string; name: string };
type Match = {
  id: string; championship_id: string; home_team_id: string;
  away_team_id: string; starts_at: string;
};
type Schedule = { championship: Championship | null; teams: Team[]; matches: Match[] };
type Role = "administrator" | "obstawiacz";
type View = "loading" | "signedOut" | "ready" | "unavailable";

const localFormatter = new Intl.DateTimeFormat("pl-PL", {
  timeZone: "Europe/Warsaw", day: "2-digit", month: "2-digit", year: "numeric",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});
const inputFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit",
  day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

function localInput(instant: string) {
  const parts = Object.fromEntries(
    inputFormatter.formatToParts(new Date(instant)).map(({ type, value }) => [type, value])
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

export default function SchedulePage() {
  const [view, setView] = useState<View>("loading");
  const [role, setRole] = useState<Role>("obstawiacz");
  const [schedule, setSchedule] = useState<Schedule>({ championship: null, teams: [], matches: [] });
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [messageKind, setMessageKind] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [editionYear, setEditionYear] = useState(String(new Date().getFullYear()));
  const [startsOn, setStartsOn] = useState("");
  const [endsOn, setEndsOn] = useState("");
  const [teamName, setTeamName] = useState("");
  const [homeTeamId, setHomeTeamId] = useState("");
  const [awayTeamId, setAwayTeamId] = useState("");
  const [localStart, setLocalStart] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [accountResponse, scheduleResponse] = await Promise.all([
        fetch("/api/auth/me", { cache: "no-store" }),
        fetch("/api/schedule", { cache: "no-store" })
      ]);
      if (accountResponse.status === 401 || scheduleResponse.status === 401) {
        setView("signedOut");
        return;
      }
      if (!accountResponse.ok || !scheduleResponse.ok) {
        setView("unavailable");
        return;
      }
      const account = (await accountResponse.json()) as { role: Role };
      const data = (await scheduleResponse.json()) as Schedule;
      setRole(account.role);
      setSchedule(data);
      setView("ready");
    } catch {
      setView("unavailable");
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function save(event: FormEvent<HTMLFormElement>, kind: "championship" | "team" | "match") {
    event.preventDefault();
    setBusy(kind);
    setMessage("");
    setMessageKind(kind);
    setErrors({});
    const url = kind === "championship" ? "/api/schedule/championship"
      : kind === "team" ? "/api/schedule/teams"
        : editingId ? `/api/schedule/matches/${editingId}` : "/api/schedule/matches";
    const payload = kind === "championship"
      ? { name, editionYear: Number(editionYear), discipline: "piłka nożna", startsOn, endsOn }
      : kind === "team"
        ? { championshipId: schedule.championship?.id, name: teamName }
        : { championshipId: schedule.championship?.id, homeTeamId, awayTeamId, localStart };
    try {
      const response = await fetch(url, {
        method: editingId && kind === "match" ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors(result.fieldErrors ?? {});
        setMessage(result.error ?? "Sprawdź pola i spróbuj ponownie.");
        return;
      }
      await load();
      if (kind === "team") setTeamName("");
      if (kind === "match") {
        setEditingId(null);
        setHomeTeamId("");
        setAwayTeamId("");
        setLocalStart("");
      }
      setMessage("Zapisano.");
    } catch {
      setMessage("Nie udało się połączyć. Zachowano wpisane dane.");
    } finally {
      setBusy("");
    }
  }

  function editMatch(match: Match) {
    setEditingId(match.id);
    setHomeTeamId(match.home_team_id);
    setAwayTeamId(match.away_team_id);
    setLocalStart(localInput(match.starts_at));
    setMessage("");
    setMessageKind("");
    setErrors({});
  }

  const teamNameById = new Map(schedule.teams.map((team) => [team.id, team.name]));
  const isAdmin = role === "administrator";

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/">Kanapowi Typerzy</a>
        <nav className="top-links" aria-label="Nawigacja">
          <a href="/typowanie">Twoje typy</a>
          <a href="/wyniki">Wyniki</a>
          <a href="/tabela">Tabela</a>
          <a href="/konto">Konto</a>
        </nav>
      </header>
      <section className="panel" aria-labelledby="schedule-title">
        <p className="eyebrow">Wspólna liga</p>
        <h1 id="schedule-title">Terminarz</h1>
        {view === "loading" && <p>Wczytuję terminarz…</p>}
        {view === "signedOut" && <p>Zaloguj się na <a href="/konto">swoje konto</a>, aby zobaczyć mecze.</p>}
        {view === "unavailable" && <><p>Terminarz chwilowo niedostępny.</p><button className="secondary-button" onClick={() => void load()}>Ponów</button></>}
        {view === "ready" && (
          schedule.championship ? (
            <div>
              <h2>{schedule.championship.name} · {schedule.championship.edition_year}</h2>
              <p>{schedule.championship.discipline}, {schedule.championship.starts_on} – {schedule.championship.ends_on}</p>
              {schedule.matches.length === 0 ? <p>Mecze nie zostały jeszcze dodane.</p> : (
                <ul className="match-list">
                  {schedule.matches.map((match) => (
                    <li key={match.id}>
                      <div>
                        <strong>{teamNameById.get(match.home_team_id)} – {teamNameById.get(match.away_team_id)}</strong>
                        <time dateTime={match.starts_at}>
                          {localFormatter.format(new Date(match.starts_at))} (Warszawa)
                        </time>
                      </div>
                      {isAdmin && new Date(match.starts_at).getTime() > Date.now() && (
                        <button className="secondary-button" onClick={() => editMatch(match)}>Popraw</button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : <p>Nie utworzono jeszcze mistrzostw.</p>
        )}
      </section>

      {view === "ready" && isAdmin && !schedule.championship && (
        <section className="panel" aria-labelledby="championship-title">
          <h2 id="championship-title">Utwórz mistrzostwa</h2>
          <form onSubmit={(event) => void save(event, "championship")} noValidate>
            <div className="form-field"><label htmlFor="championship-name">Nazwa</label><input id="championship-name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} />{errors.name && <p className="field-error">{errors.name}</p>}</div>
            <div className="form-field"><label htmlFor="edition-year">Rok</label><input id="edition-year" type="number" min="1" value={editionYear} onChange={(event) => setEditionYear(event.target.value)} aria-invalid={Boolean(errors.editionYear)} />{errors.editionYear && <p className="field-error">{errors.editionYear}</p>}</div>
            <p>Dyscyplina: piłka nożna</p>
            <div className="form-field"><label htmlFor="starts-on">Data początku</label><input id="starts-on" type="date" value={startsOn} onChange={(event) => setStartsOn(event.target.value)} aria-invalid={Boolean(errors.startsOn)} />{errors.startsOn && <p className="field-error">{errors.startsOn}</p>}</div>
            <div className="form-field"><label htmlFor="ends-on">Data końca</label><input id="ends-on" type="date" value={endsOn} onChange={(event) => setEndsOn(event.target.value)} aria-invalid={Boolean(errors.endsOn)} />{errors.endsOn && <p className="field-error">{errors.endsOn}</p>}</div>
            {message && messageKind === "championship" && <p className="form-message" role="alert">{message}</p>}
            <button className="primary-button" disabled={Boolean(busy)}>{busy ? "Zapisuję…" : "Utwórz mistrzostwa"}</button>
          </form>
        </section>
      )}

      {view === "ready" && isAdmin && schedule.championship && (
        <div className="admin-grid">
          <section className="panel" aria-labelledby="team-title">
            <h2 id="team-title">Drużyny</h2>
            {schedule.teams.length === 0 ? <p>Dodaj pierwszą drużynę.</p> : <ul>{schedule.teams.map((team) => <li key={team.id}>{team.name}</li>)}</ul>}
            <form onSubmit={(event) => void save(event, "team")} noValidate>
              <div className="form-field"><label htmlFor="team-name">Nazwa drużyny</label><input id="team-name" value={teamName} onChange={(event) => setTeamName(event.target.value)} aria-invalid={Boolean(errors.name)} />{errors.name && <p className="field-error">{errors.name}</p>}</div>
              {message && messageKind === "team" && <p className="form-message" role="alert">{message}</p>}
              <button className="primary-button" disabled={Boolean(busy)}>{busy === "team" ? "Zapisuję…" : "Dodaj drużynę"}</button>
            </form>
          </section>
          <section className="panel" aria-labelledby="match-form-title">
            <h2 id="match-form-title">{editingId ? "Popraw mecz" : "Dodaj mecz"}</h2>
            {editingId && <p className="warning-text">Korekta usunie wszystkie dotychczasowe typy tego meczu.</p>}
            <form onSubmit={(event) => void save(event, "match")} noValidate>
              <div className="form-field"><label htmlFor="home-team">Gospodarze</label><select id="home-team" value={homeTeamId} onChange={(event) => setHomeTeamId(event.target.value)} aria-invalid={Boolean(errors.homeTeamId)}><option value="">Wybierz</option>{schedule.teams.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}</select>{errors.homeTeamId && <p className="field-error">{errors.homeTeamId}</p>}</div>
              <div className="form-field"><label htmlFor="away-team">Goście</label><select id="away-team" value={awayTeamId} onChange={(event) => setAwayTeamId(event.target.value)} aria-invalid={Boolean(errors.awayTeamId)}><option value="">Wybierz</option>{schedule.teams.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}</select>{errors.awayTeamId && <p className="field-error">{errors.awayTeamId}</p>}</div>
              <div className="form-field"><label htmlFor="local-start">Rozpoczęcie (Warszawa)</label><input id="local-start" type="datetime-local" value={localStart} onChange={(event) => setLocalStart(event.target.value)} aria-invalid={Boolean(errors.localStart)} />{errors.localStart && <p className="field-error">{errors.localStart}</p>}</div>
              {message && messageKind === "match" && <p className="form-message" role="alert">{message}</p>}
              <button className="primary-button" disabled={Boolean(busy) || schedule.teams.length < 2}>{busy === "match" ? "Zapisuję…" : editingId ? "Zapisz korektę" : "Dodaj mecz"}</button>
              {editingId && <button type="button" className="text-button" onClick={() => { setEditingId(null); setMessage(""); }}>Anuluj korektę</button>}
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";

type Row = { place: number; nick: string; total_points: number };
type View = "loading" | "signedOut" | "ready" | "unavailable";

export default function LeagueTablePage() {
  const [view, setView] = useState<View>("loading");
  const [rows, setRows] = useState<Row[]>([]);
  const [ownNick, setOwnNick] = useState("");

  const load = useCallback(async () => {
    setView("loading");
    setRows([]);
    try {
      const [tableResponse, accountResponse] = await Promise.all([
        fetch("/api/table", { cache: "no-store" }),
        fetch("/api/auth/me", { cache: "no-store" })
      ]);
      if (tableResponse.status === 401 || accountResponse.status === 401) {
        setView("signedOut");
        return;
      }
      if (!tableResponse.ok || !accountResponse.ok) {
        setView("unavailable");
        return;
      }
      const data = (await tableResponse.json()) as { table: Row[] };
      const account = (await accountResponse.json()) as { nick: string };
      setRows(data.table);
      setOwnNick(account.nick);
      setView("ready");
    } catch {
      setView("unavailable");
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/">Kanapowi Typerzy</a>
        <nav className="top-links" aria-label="Nawigacja">
          <a href="/terminarz">Terminarz</a><a href="/typowanie">Twoje typy</a>
          <a href="/wyniki">Wyniki</a><a href="/konto">Konto</a>
        </nav>
      </header>
      <section className="panel table-panel" aria-labelledby="table-title">
        <p className="eyebrow">Wspólna liga</p>
        <h1 id="table-title">Tabela ligi</h1>
        {view === "loading" && <p>Wczytuję tabelę…</p>}
        {view === "signedOut" && <p>Zaloguj się na <a href="/konto">swoje konto</a>, aby zobaczyć tabelę.</p>}
        {view === "unavailable" && <><p>Nie udało się wczytać tabeli.</p><button className="secondary-button" onClick={() => void load()}>Ponów</button></>}
        {view === "ready" && (rows.length === 0
          ? <p>Brak rozliczonych meczów. Tabela pojawi się po wpisaniu pierwszego wyniku.</p>
          : <table className="league-table">
            <caption>Wspólna tabela obstawiaczy</caption>
            <thead><tr><th scope="col">Miejsce</th><th scope="col">Nick</th><th scope="col">Punkty</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.nick} className={row.nick === ownNick ? "own-row" : undefined}>
              <td>{row.place}</td><td>{row.nick}{row.nick === ownNick && <span className="own-marker">Ty</span>}</td><td>{row.total_points}</td>
            </tr>)}</tbody>
          </table>)}
      </section>
    </main>
  );
}

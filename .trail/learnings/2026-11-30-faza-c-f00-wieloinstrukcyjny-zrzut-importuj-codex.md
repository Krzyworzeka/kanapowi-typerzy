---
title: "Faza C F00: Wieloinstrukcyjny zrzut importuj przez psql"
author: Agent projektu
date: 2026-11-30
branch: main
id: l-bff15979
scope: repo
status: active
src: agent
touches:
  - docs/kopie-i-odtwarzanie.md
---

## Decided
W procedurze `docs/kopie-i-odtwarzanie.md` wieloinstrukcyjny zrzut danych importujemy transakcyjnie przez `psql --single-transaction --set ON_ERROR_STOP=1` do osobnego celu testowego.

## Tried and ruled out
Supabase CLI v3.4.0 `db query --file` odrzucił zrzut komunikatem `cannot insert multiple commands into a prepared statement`; lokalna baza pozostała pusta.

## Watch out
Przed importem do pustego celu trzeba usunąć wyłącznie domyślny wiersz `app_private.admin_allocation`, aby uniknąć kolizji. Zgodny import pustej kopii nie potwierdza jeszcze odzyskania kont i danych ligi.

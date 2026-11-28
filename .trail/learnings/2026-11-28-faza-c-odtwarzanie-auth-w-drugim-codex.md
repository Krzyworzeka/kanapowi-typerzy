---
title: "Faza C: Odtwarzanie Auth w drugim lokalnym stosie"
author: Codex
date: 2026-11-28
branch: main
id: l-e95c5aca
scope: repo
status: active
src: agent
touches:
  - docs/kopie-i-odtwarzanie.md
---

## Decided
Do prób odtworzenia danych Auth i aplikacji używać drugiego nazwanego lokalnego stosu Supabase z zastosowanymi migracjami, ponieważ zawiera usługi i uprawnienia wymagane do sprawdzenia logowania. Potwierdzić wynik przez Auth i Data API, ponieważ same zapytania SQL nie sprawdzają działania usług.

## Tried and ruled out
Import rolą `postgres` nie wystarczył, ponieważ nie jest ona właścicielem tabel Auth; w tej próbie transakcyjny import wymagał lokalnej roli `supabase_admin`.

## Watch out
Przed importem danych usunąć z bazy próbnej domyślny wiersz przydziału administratorów, ponieważ powoduje kolizję klucza. Lokalna próba nie zastępuje testu w hostowanym środowisku przedprodukcyjnym.

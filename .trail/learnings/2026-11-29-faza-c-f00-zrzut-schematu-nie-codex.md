---
title: "Faza C F00: Zrzut schematu nie odtwarza wyzwalacza Auth"
author: Agent projektu
date: 2026-11-29
branch: main
id: l-d7464e19
scope: repo
status: active
src: agent
touches:
  - supabase/migrations/20261128163025_f01_accounts_roles.sql
---

## Decided
Odtwarzanie schematu MVP opiera się na wersjonowanych migracjach w supabase/migrations/, w tym na supabase/migrations/20261128163025_f01_accounts_roles.sql, a potem importuje się zrzut danych. Powód: zrzut schema.sql pomija wyzwalacz na zarządzanej tabeli auth.users.

## Tried and ruled out
Import pełnego roles.sql do świeżego hostowanego projektu zatrzymał się na supabase_admin, ponieważ użyty dostęp nie może modyfikować zastrzeżonej roli. Import schema.sql utworzył tabele i polityki, ale nie odtworzył wyzwalacza on_auth_user_created z migracji F01.

## Watch out
Po odtworzeniu sprawdzić wyzwalacz profilu, RLS, historię migracji i utworzenie profilu przez fikcyjne konto. Nie uznawać częściowo wykonanego importu ról za sukces, ponieważ polecenie może zakończyć się błędem po wcześniejszych instrukcjach.

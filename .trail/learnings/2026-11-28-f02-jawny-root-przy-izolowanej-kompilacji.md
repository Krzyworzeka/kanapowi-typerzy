---
title: "F02: Jawny root przy izolowanej kompilacji Next"
author: agent projektu
date: 2026-11-28
branch: main
id: l-304e8138
scope: repo
status: active
src: agent
touches:
  - package-lock.json
---

## Decided
Izolowaną kopię Next.js do sprawdzenia F02 budujemy z jawnym `turbopack.root` ustawionym na katalog tej kopii.

## Tried and ruled out
Automatyczne wykrywanie katalogu przy zagnieżdżonych plikach `package-lock.json` doprowadziło do błędu kompilacji strony błędu.

## Watch out
Kopia testowa nie zawiera `.env`; konfigurację lokalnego Supabase przekazuj wyłącznie do procesu testowego, bez zapisywania wartości w repozytorium.

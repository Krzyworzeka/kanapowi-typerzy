---
title: "Faza C F00: Harmonogram kopii szyfruje lokalnie przed Drive"
author: Agent projektu
date: 2026-11-30
branch: main
id: l-da0f86a2
scope: repo
status: active
src: agent
touches:
  - README.md
  - docs/kopie-i-odtwarzanie.md
  - docs/plan.md
  - scripts/backup-supabase-data.ps1
  - scripts/run-daily-backup.ps1
---

## Decided
Codzienny eksport obejmuje jawnie schematy `auth`, `public` i `app_private`; jawny SQL oraz szyfrogram roboczy powstają w lokalnym katalogu tymczasowym, a do Drive trafia wyłącznie `.age`. Kod `0` zadania potwierdza lokalny zapis; synchronizację chmurową sprawdza się osobno.

## Tried and ruled out
Przekazanie tekstowej tablicy argumentów skryptowi PowerShell spowodowało odrzucenie opcji CLI; użyto splattingu słownika. Windows PowerShell 5.1 nie parsował polskich komunikatów w pliku UTF-8 bez BOM, więc oba skrypty zapisano z BOM.

## Watch out
Zadanie testowe wymaga interaktywnej sesji właściciela, dostępnego Drive i aktywnego dostępu CLI do fikcyjnego projektu. Nie traktować powodzenia tego zadania jako dowodu gotowości kopii produkcyjnych.

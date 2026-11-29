---
title: "Faza C F00: Kopię próbną zapisuj w trwałym katalogu"
author: Agent projektu
date: 2026-11-29
branch: main
id: l-afe3d6d8
scope: repo
status: active
src: agent
touches:
  - docs/kopie-i-odtwarzanie.md
---

## Decided
Próbę opisaną w `docs/kopie-i-odtwarzanie.md` zapisujemy jako zaszyfrowany artefakt poza repozytorium w trwałym katalogu i sprawdzamy odczyt osobnym poleceniem, ponieważ kopia ma być dostępna po zakończeniu procesu eksportu.
## Tried and ruled out
`$env:TEMP` izolowanego polecenia nie zachował pliku przy następnym wywołaniu; odczyt zakończył się błędem braku pliku, więc nie używamy go między krokami próby.
## Watch out
Po weryfikacji usuwać artefakt i jednorazowe hasło, ponieważ nie są potrzebne po zakończeniu próby; Windows DPAPI nie nadaje się do przenośnej archiwizacji.

---
title: "Faza C F00: Pobranie kopii z Drive sprawdzaj poza przeglądarką w aplikacji"
author: Agent projektu
date: 2026-11-30
branch: main
id: l-04f496dc
scope: repo
status: active
src: agent
touches:
  - docs/kopie-i-odtwarzanie.md
---

## Decided
W procedurze `docs/kopie-i-odtwarzanie.md` integralność kopii przesłanej do Google Drive potwierdzamy przez porównanie SHA-256 pliku pobranego z Dysku z lokalnym szyfrogramem.

## Tried and ruled out
Pobranie w przeglądarce w aplikacji nie udostępniło pliku do porównania; pobranie tego samego pliku w Chrome zadziałało.

## Watch out
Zgodna suma potwierdza przesłanie i pobranie bez zmiany bajtów, lecz nie potwierdza jeszcze odszyfrowania ani odtworzenia danych.

---
title: "Faza C F01: Panel Auth nie tworzy konta bez nicku"
author: Agent projektu
date: 2026-11-29
branch: main
id: l-535558e9
scope: repo
status: active
src: agent
---

## Decided
Konta próbne w hostowanym środowisku tworzyć przez rejestrację Auth z metadanymi `nick`, ponieważ wyzwalacz F01 wymaga ich już przy wstawieniu użytkownika.

## Tried and ruled out
Formularz „Create new user” w panelu Auth przekazuje tylko adres i hasło, więc tworzenie konta zakończyło się błędem bazy; hostowany Auth odrzucił także domenę `.test`.

## Watch out
Limit wysyłki wiadomości może zablokować rejestrację próbną; czasową zmianę potwierdzania adresu ograniczyć do pustego projektu testowego i po próbie przywrócić poprzednie ustawienie.

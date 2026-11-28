# Kanapowi Typerzy

Specyfikacja MVP aplikacji do typowania wyników piłkarskich w jednej wspólnej lidze.

## Dokumenty projektu

- `brief.md` — brief prototypu.
- `DESIGN.md` — kierunek wizualny.
- `prototyp/index.html` — prototyp przepływu obstawiacza.
- `docs/specyfikacja.md` — zakres MVP, model danych, decyzje i wymagania.
- `docs/funkcje/` — karty funkcji F00–F05.
- `docs/wnioski-z-testow.md` — wyniki kontroli prototypu; brak badań użyteczności z ludźmi.
- `AGENTS.md` i `CLAUDE.md` — wspólne zasady pracy agentów.
- Wnioski z pracy z agentem: `.trail/learnings/` (Trail-code).

## Budowa

Plan techniczny znajduje się w `docs/plan.md`. F00 odebrano 28 listopada 2026; następną kartą jest F01. Szkielet Next.js i TypeScript służy do uruchamiania interfejsu; konta i zapisy pojawią się w kolejnych kartach. Migracje Supabase w `supabase/migrations/` zakładają prywatny schemat, ograniczają prawo tworzenia obiektów i blokują publiczne wywołanie funkcji wyzwalacza RLS. Zostały zastosowane do odrębnego projektu testowego 28 listopada 2026. Nie zawierają jeszcze tabel aplikacji.

Lokalny interfejs uruchom bez konfiguracji produkcyjnej:

```powershell
npm ci
npm run dev
```

Aplikacja działa na `http://localhost:3000`. Nie wpisuj prawdziwych danych; obecny ekran nie zapisuje kont ani typów.

Do uruchomienia lokalnej bazy potrzebne są Supabase CLI i Docker Desktop. Na tym komputerze CLI 3.4.0 znajduje się w ignorowanym przez Git katalogu `.tools/supabase/`; z katalogu projektu uruchom w PowerShell:

```powershell
$env:SUPABASE_HOME = Join-Path (Get-Location) '.tools/supabase/home'
& '.\.tools\supabase\supabase.exe' start
```

Na innym komputerze zainstaluj CLI według dokumentacji Supabase i uruchom `supabase start`. CLI zastosuje migracje do lokalnej bazy. Używaj wyłącznie fikcyjnych danych. Nie łącz repozytorium z projektem produkcyjnym ani nie stosuj migracji do produkcji podczas prac developerskich.

## Konfiguracja Supabase

`.env.example` zawiera wyłącznie nazwy zmiennych potrzebnych do przyszłego połączenia z Supabase. W lokalnym, odrębnym projekcie testowym właściciel ustawia `SUPABASE_URL` i `SUPABASE_PUBLISHABLE_KEY` w ignorowanym przez Git pliku `.env`. `SUPABASE_SERVICE_ROLE_KEY` jest przeznaczony wyłącznie dla zaufanego kodu serwerowego; nie umieszczaj go w HTML, kodzie przeglądarki ani publicznych zmiennych kompilacji. Wartości kluczy nie zapisuj w repozytorium. Brak wymaganej konfiguracji ma zatrzymać funkcję bez połączenia domyślnego.

Obecny `prototyp/index.html` działa na fikcyjnych danych i nie odczytuje `.env`. Połączenie zostanie wdrożone wraz z aplikacją i regułami dostępu w kolejnych kartach. Sam klucz `anon` nie zastępuje polityk uprawnień w bazie.

## Ochrona danych

Używaj wyłącznie danych fikcyjnych. Nie umieszczaj haseł, kluczy, prawdziwych e-maili ani danych produkcyjnych w repozytorium.

Opis kopii i odtwarzania danych testowych: `docs/kopie-i-odtwarzanie.md`.

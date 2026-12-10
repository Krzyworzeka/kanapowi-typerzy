# Kanapowi Typerzy

Specyfikacja MVP aplikacji do typowania wyników piłkarskich w jednej wspólnej lidze.

## Demo

[Otwórz działające demo](https://kanapowi-eksperci-test-20261130-pqwlb7hnr-typerzy.vercel.app/?_vercel_share=Vbc14HDaYhq69jhmH0rJdbpowTA8eubu). Projekt korzysta wyłącznie z fikcyjnych danych; terminarz zawiera mecze do 24 grudnia 2026. Konto testowe jest przekazywane osobno, bez hasła w repozytorium. W tym wdrożeniu rejestracja jest wyłączona przez `DEMO_MODE=1` na serwerze oraz `NEXT_PUBLIC_DEMO_MODE=1` w interfejsie. Wersja Production nadal pokazuje neutralną stronę startową.

## Dokumenty projektu

- `brief.md` — brief prototypu.
- `DESIGN.md` — kierunek wizualny.
- `prototyp/index.html` — prototyp przepływu obstawiacza.
- `docs/specyfikacja.md` — zakres MVP, model danych, decyzje i wymagania.
- `docs/funkcje/` — karty funkcji F00–F05.
- `docs/wnioski-z-testow.md` — wyniki kontroli prototypu; brak badań użyteczności z ludźmi.
- `docs/odbior-faza-c.md` — lokalny odbiór techniczny MVP i warunki przed publikacją.
- `AGENTS.md` i `CLAUDE.md` — wspólne zasady pracy agentów.
- Wnioski z pracy z agentem: `.trail/learnings/` (Trail-code).

## Budowa

Plan techniczny znajduje się w `docs/plan.md`, a robocza procedura usuwania kont i retencji w `docs/usuwanie-i-retencja.md`. F00–F05 i techniczna weryfikacja Fazy C przeszły lokalnie 28 listopada 2026 na fikcyjnych danych; 29 listopada sprawdzono usunięcie konta, warunek retencji oraz odtworzenie danych Auth i aplikacji w osobnych hostowanych projektach testowych. Próba CLI objęła pełny zrzut danych i import do schematu przygotowanego migracjami. Dodatkowa próba wykazała, że sam zrzut schematu pomija wyzwalacz profilu na `auth.users`, a import ról zatrzymuje się na roli dostawcy; zakres i ograniczenia opisuje `docs/kopie-i-odtwarzanie.md`. Aplikacja Next.js obsługuje konta, terminarz, prywatne typowanie, wyniki końcowe z punktacją i wspólną tabelę ligi. Migracje Supabase tworzą prywatny schemat, profile z RLS, atomowy przydział trzech ról administratora oraz tabele mistrzostw, drużyn, meczów i typów. Budżet usług wynosi 0 zł miesięcznie; właściciel potwierdził prywatny, niekomercyjny użytek i Frankfurt dla przyszłych danych. `vercel.json` ustawia funkcje w `fra1`; chroniony Vercel Preview z 30.11.2026 łączy się wyłącznie z fikcyjnym projektem przedprodukcyjnym, a Production ma neutralną stronę startową. Właściciel zatwierdził 1.12.2026 techniczny odbiór Fazy C na fikcyjnych danych. Przed publikacją z prawdziwymi danymi pozostają działania operacyjne z planu.

Lokalny interfejs uruchom bez konfiguracji produkcyjnej:

```powershell
npm ci
npm run dev
```

Aplikacja działa na `http://localhost:3000`; konto jest pod `/konto`, terminarz pod `/terminarz`, własne typy pod `/typowanie`, wyniki pod `/wyniki`, a ranking pod `/tabela`. Administrator może utworzyć jedną edycję piłkarską, dodawać drużyny i mecze, poprawiać mecze przed rozpoczęciem oraz wpisywać lub korygować wynik końcowy po rozpoczęciu. Zalogowany uczestnik zapisuje i zmienia wyłącznie własny typ przed rozpoczęciem meczu; po rozliczeniu na tej samej karcie widzi własny typ, wynik końcowy i punkty. Strona wyników również pokazuje własny typ, a tabela pozycję w lidze. Używaj wyłącznie fikcyjnych danych.

Po otwarciu „Twoich typów” widok wybiera dzień najbliższego nierozpoczętego meczu; po rozegraniu całego terminarza pokazuje ostatni dzień. Przycisk „Ostatni rozliczony mecz” prowadzi do dnia z końcowym wynikiem i punktami. Próby z właścicielem i drugim obstawiaczem oraz ograniczenia opisuje `docs/odbior-faza-c.md`; drugi obstawiacz pozytywnie ocenił poprawiony układ, ale nie przekazano szczegółowego przebiegu ponownej próby.

Do uruchomienia lokalnej bazy potrzebne są Supabase CLI i Docker Desktop. Na tym komputerze CLI 3.4.0 znajduje się w ignorowanym przez Git katalogu `.tools/supabase/`; z katalogu projektu uruchom w PowerShell:

```powershell
$env:SUPABASE_HOME = Join-Path (Get-Location) '.tools/supabase/home'
& '.\.tools\supabase\supabase.exe' start
```

Na innym komputerze zainstaluj CLI według dokumentacji Supabase i uruchom `supabase start`. CLI zastosuje migracje do lokalnej bazy. Używaj wyłącznie fikcyjnych danych. Nie łącz repozytorium z projektem produkcyjnym ani nie stosuj migracji do produkcji podczas prac developerskich.

## Konfiguracja Supabase

`.env.example` zawiera wyłącznie nazwy zmiennych. Dla odrębnego projektu lokalnego właściciel ustawia `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` i `SUPABASE_SERVICE_ROLE_KEY` w ignorowanym przez Git pliku `.env`. Lokalne wartości udostępnia `supabase status`; nie kopiuj ich do repozytorium ani dokumentacji. Klucz serwisowy jest używany tylko przez serwer do odszukania identyfikatora i adresu Auth przy logowaniu nickiem. Brak wymaganej konfiguracji zatrzymuje funkcję bez połączenia domyślnego.

Lokalny Supabase może działać bez potwierdzania e-maila; wówczas testuj tylko adresy fikcyjne. Przed produkcją włącz potwierdzanie, skonfiguruj nadawcę i szablon linku `{{ .SiteURL }}/auth/confirm#token_hash={{ .TokenHash }}&type=email`, sprawdź doręczenie oraz limit prób logowania. `prototyp/index.html` pozostaje odrębną demonstracją na fikcyjnych danych. Sam klucz publiczny nie zastępuje polityk RLS w bazie.

## Ochrona danych

Używaj wyłącznie danych fikcyjnych. Nie umieszczaj haseł, kluczy, prawdziwych e-maili ani danych produkcyjnych w repozytorium.

Opis kopii i odtwarzania danych testowych: `docs/kopie-i-odtwarzanie.md`. Skrypt `scripts/backup-supabase-data.ps1` tworzy zaszyfrowany plik `.age` poza repozytorium z projektu wskazanego jawnym identyfikatorem; wymaga klucza publicznego przygotowanego przez właściciela i obejmuje dane `auth`, `public` oraz `app_private`. `scripts/run-daily-backup.ps1` nadaje dzienną nazwę i zapisuje lokalny status bez danych kont. Właściciel wybrał codzienne kopie (DEC-18), Google Drive i miesiąc retencji po zakończeniu ligi (DEC-17) oraz potwierdził osobną kopię klucza prywatnego. Na Windows działa codzienne zadanie o 03:00 wyłącznie dla fikcyjnego projektu przedprodukcyjnego; ręczna próba zakończyła się kodem `0`, a zaszyfrowany plik pojawił się w Drive. Przed przyjęciem prawdziwych danych pozostaje przygotować harmonogram właściwego środowiska i kontrolę synchronizacji z Drive.

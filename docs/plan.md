# Plan techniczny MVP

Wersja robocza · 28 listopada 2026. Podstawa: `docs/specyfikacja.md`, karty F00–F05 i `DESIGN.md`.

## Architektura

- Aplikacja: Next.js z TypeScript; kod serwerowy obsługuje operacje wymagające sekretów i logowanie nickiem. Hosting aplikacji zostanie wybrany przed wdrożeniem. Prototyp HTML pozostaje referencją interfejsu.
- Dane i logowanie: oddzielny projekt Supabase dla prac developerskich, Supabase Auth oraz PostgreSQL. Produkcja wymaga osobnego projektu i konfiguracji właściciela.
- Migracje: wersjonowane pliki SQL w `supabase/migrations/`, najpierw stosowane do lokalnej bazy Supabase, potem do odrębnego projektu testowego. Zmian schematu nie wprowadza się ręcznie w produkcji.
- Dostęp: RLS i jawne uprawnienia SQL na każdej tabeli dostępnej przez Data API. Schemat `app_private` nie jest udostępniany przez API. Klucz serwisowy działa tylko w kodzie serwerowym. Brak konfiguracji zatrzymuje funkcję bez wartości domyślnych.

## F00 · Fundament i zabezpieczenia

Pierwsza migracja tworzy prywatny schemat i odbiera publiczne prawo tworzenia obiektów w `public`. Druga odbiera klientom prawo wywołania istniejącej funkcji wyzwalacza `public.rls_auto_enable()`; sam wyzwalacz pozostaje aktywny. Obie zastosowano do projektu testowego 28 listopada 2026. Kolejne migracje muszą jawnie włączyć RLS, odebrać domyślne uprawnienia `anon` i `authenticated`, a następnie przyznać wyłącznie potrzebne operacje. Każdą politykę sprawdzić na dwóch fikcyjnych kontach oraz żądaniach bez sesji.

Lokalna baza wymaga Supabase CLI i Dockera. `supabase/config.toml` służy wyłącznie do pracy lokalnej; lokalne sekrety i dane połączeń nie trafiają do repozytorium. Nie używać produkcyjnego projektu do rozwoju ani testów. Konta i mecze testowe są fikcyjne. Testy nie wysyłają wiadomości do prawdziwych osób.

Kopie danych: migracje odtwarzają strukturę; dane wymagają osobnej kopii. Dla projektu testowego właściciel wykonuje eksport logiczny Supabase CLI i sprawdza odtworzenie w innym projekcie testowym. Przed produkcją trzeba wybrać plan kopii, retencję i procedurę odtwarzania odpowiednią do planu Supabase. Sekretów i zrzutów danych nie umieszczać w repozytorium.

## F01 · Konta i role

Supabase Auth przechowuje e-mail i hasło. Tabela profili przechowuje identyfikator Auth, unikalny nick i rolę, bez kopii e-maila. Rejestracja i przypisanie roli muszą być atomowe: transakcja z blokadą szereguje utworzenie kont i nadaje administratora dokładnie trzem pierwszym. Użytkownik nie może zapisać własnej roli. Logowanie nickiem wymaga serwerowego odczytu e-maila po nicku; odpowiedź dla nieznanego nicku i błędnego hasła jest jednakowa. Rozstrzygnąć ustawienia potwierdzania e-maila bez wysyłania wiadomości w MVP.

## F02 · Mistrzostwa, drużyny i mecze

Tabele przechowują jedną edycję piłkarską, unikalne nazwy drużyn w edycji i mecze z czasem `timestamptz`. Formularz prezentuje daty w `Europe/Warsaw`; baza przechowuje jednoznaczny moment rozpoczęcia. Klucze obce i ograniczenia walidują różne drużyny, zakres dat i spójność edycji. Tylko administrator tworzy i zmienia dane. Korekta nierozegranego meczu usuwa jego typy w tej samej transakcji; meczu nie można usunąć przez aplikację.

## F03 · Typy

Unikalna para konto–mecz dopuszcza jeden aktualny typ. RLS pozwala odczytać i zapisać wyłącznie własny rekord. Ograniczenia SQL wymagają nieujemnych liczb całkowitych. Zapis i zmiana sprawdzają czas bazy oraz blokują wiersz meczu, aby nie ścigały się z korektą terminarza. Od chwili rozpoczęcia meczu zapis jest odrzucany w bazie.

## F04 · Wyniki i punktacja

Tylko administrator zapisuje nieujemny wynik końcowy po rozpoczęciu meczu. Punkty: dokładny wynik 5, inny poprawny zwycięzca 2, inny remis 3, pozostałe 0. Zapis lub korekta wyniku przelicza punkty wszystkich typów meczu w jednej transakcji. Przeglądający widzi wynik meczu i swoje punkty, bez cudzych typów.

## F05 · Tabela ligi

Udostępnić wyłącznie nick, sumę punktów i miejsce. Agregacja ma być wykonywana w bazie bez ujawniania wierszy typów; dostęp do funkcji lub widoku ograniczyć do uczestników. Miejsca wyznacza `rank()` po sumie punktów, co daje 1, 1, 3 przy remisie. Nie przechowywać kopii tabeli wymagającej ręcznej synchronizacji.

## Przed produkcją

Rozstrzygnąć politykę usuwania kont i typów (Q1), termin i budżet (Q3), region oraz aktualne limity i koszty Supabase i hostingu. Rozszerzyć `DESIGN.md` o nowe formularze i stany przed pracą nad interfejsem. Wykonać testy uprawnień i walidacji z kart F00–F05 wyłącznie na fikcyjnych danych.

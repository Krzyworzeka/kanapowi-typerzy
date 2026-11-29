# Faza C · Lokalny odbiór techniczny MVP

**Data:** 28.11.2026

**Zakres:** F00–F05, N1–N5, fikcyjne konta i mecze, lokalny Supabase oraz odizolowana kompilacja Next.js bez `.env`.

**Wynik:** lokalny odbiór techniczny przeszedł. Właściciel projektu nie zatwierdził jeszcze publikacji ani użycia prawdziwych danych.

## Sprawdzone karty

| Karta | Wynik i dowód |
|---|---|
| F00 | Projekt kompiluje się w odizolowanej kopii bez `.env`; plik `.env` nie jest śledzony przez Git. Testy używały wyłącznie lokalnego Supabase i adresów `example.test`; próba kopii i odtworzenia z F00 jest opisana w `docs/kopie-i-odtwarzanie.md`. |
| F01 | Cztery równoległe rejestracje dały dokładnie trzy role administratora i jedną obstawiacza. Odrzucono podrobioną rolę, duplikaty, zmianę roli i odczyt cudzego profilu oraz e-maila. Ponowiono lokalny test F01 z wynikiem pozytywnym. |
| F02 | Ponowiony test lokalny sprawdził walidację dat i drużyn, polską strefę czasu, odmowę zapisu przez obstawiacza, korektę meczu z dwoma typami i blokadę korekty rozpoczętego spotkania. Wszystkie asercje przeszły po aktualizacji ignorowanego skryptu testowego do zapisu typów przez sesje kont. |
| F03 | Ponowiony test sprawdził własność typów dwóch kont, błędne gole, podwójny zapis, korektę terminarza oraz odmowę zapisu przez API i Data API po rozpoczęciu. Wszystkie asercje przeszły. |
| F04 | Ponowiony test sprawdził 5/3/2/0 punktów, statusy, odrzucenie wyniku przed rozpoczęciem i zapisu przez obstawiacza, błędne wartości oraz przeliczenie wszystkich punktów po korekcie. Wszystkie asercje przeszły. W przeglądarce konto obstawiacza z własnym typem zobaczyło wynik `2:1` i „Twoje punkty: 5”. |
| F05 | Ponowiony test sprawdził sumy 10, 10, 7 i miejsca 1, 1, 3, zmianę rankingu po korekcie, odmowę dostępu anonimowego oraz odpowiedź z samymi polami `place`, `nick`, `total_points`. W wycofywanej transakcji usunięcie fikcyjnego konta zmniejszyło liczbę wierszy tabeli z 3 do 2 i przeliczyło sumy. |

## Niezmienniki i interfejs

- **N1:** RLS i testy dwóch kont odrzuciły odczyt i zmianę cudzego typu.
- **N2:** równoległy przydział ról dał dokładnie trzech administratorów; podrobiona rola i bezpośrednia zmiana zostały odrzucone.
- **N3:** wyzwalacz bazy odrzucił zapis typu od czasu rozpoczęcia, także przez Data API.
- **N4:** API i baza odrzuciły tekst, liczby ujemne i ułamkowe w typach lub wynikach.
- **N5:** API tabeli i bezpośrednie RPC zwróciły tylko publiczne pola, RLS ukrył cudze typy, a test lokalnego procesu Next.js nie znalazł fikcyjnego nicku, e-maila ani hasła w jego logach lub odpowiedziach błędów. Logów dostawców zewnętrznych nie objęto tą kontrolą.
- Klawiatura przenosi fokus na nawigację; widoczny obrys potwierdzono w przeglądarce. Przy szerokości 390 px ekrany konta, terminarza, typowania, wyników i tabeli nie miały poziomego przewijania; tekst podstawowy miał 16 px. To kontrola wybranych stanów, nie pełny audyt dostępności.
- Lokalny doradca bezpieczeństwa Supabase nie zgłosił ostrzeżeń. Learning F02 o jawnym `turbopack.root` odpowiada używanej odizolowanej kompilacji i nie zawiera danych osobowych. `trail check` nie wykazał konfliktów.

## Ograniczenia i decyzja właściciela

1. Odbiór Fazy C dotyczył lokalnego środowiska. Skrypty integracyjne w ignorowanym katalogu `.tools/` nie są częścią repozytorium. Późniejsza próba hostowana zastosowała migracje i sprawdziła warunek retencji oraz usunięcie fikcyjnego konta; jej wynik i ograniczenia opisuje `docs/usuwanie-i-retencja.md`.
2. Po odbiorze Fazy C wykonano dodatkową próbę odtworzenia fikcyjnych danych aplikacji i Auth w drugim lokalnym stosie Supabase. Zgadzały się liczby rekordów i relacje; działały logowanie, odczyt własnych punktów i ranking przez API. Późniejsza próba w osobnym hostowanym projekcie potwierdziła odtworzenie wybranych rekordów, nowe logowanie i ranking; nie była pełnym zrzutem projektu. Szczegóły i ograniczenia są w `docs/kopie-i-odtwarzanie.md`.
3. Właściciel ustalił budżet usług na 0 zł miesięcznie (DEC-11), potwierdził brak wyniku na żywo w MVP (DEC-12) oraz miesiąc przechowywania danych po zakończeniu ligi bez nowych spotkań (DEC-13). Użytkownik może usunąć własne konto, a administrator nieaktywne konto; funkcje interfejsu nie są wymagane w MVP (DEC-14). Data końca jest zapisywana przy definiowaniu edycji w `ends_on`; usunięcie po miesiącu wymaga też rozliczenia wszystkich meczów i braku nowych spotkań (DEC-15). Nieaktywność konta oznacza 90 dni bez logowania (DEC-16). Lokalna próba usunięcia fikcyjnego konta i danych ligi jest opisana w `docs/usuwanie-i-retencja.md`. Przed publikacją właściciel potwierdza zgodność z warunkami bezpłatnych planów, sposób sprawdzania nowych spotkań i nieaktywności, zatwierdza oraz sprawdza procedurę w osobnym środowisku przedprodukcyjnym, potwierdza region, konfiguruje odrębne sekrety oraz pocztę Auth, przygotowuje informację o danych i sprawdza pełne odtworzenie w osobnym środowisku Supabase.
4. Właściciel przegląda ten odbiór przed uznaniem MVP za gotowe do publikacji. Do tego czasu nie dopuszczać prawdziwych kont i danych.

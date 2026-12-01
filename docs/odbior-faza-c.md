# Faza C · Lokalny odbiór techniczny MVP

**Data:** 28.11.2026

**Zakres:** F00–F05, N1–N5, fikcyjne konta i mecze, lokalny Supabase oraz odizolowana kompilacja Next.js bez `.env`.

**Wynik:** lokalny odbiór techniczny przeszedł; 1.12.2026 właściciel zatwierdził techniczny odbiór Fazy C z ograniczeniami. Zgoda nie obejmuje publikacji aplikacji jako Production ani użycia prawdziwych danych.

## Przegląd końcowy Fazy C · 30.11.2026

**Wniosek techniczny:** kryteria F00-KA1–KA4, F01-KA1–KA6, F02-KA1–KA6, F03-KA1–KA6, F04-KA1–KA7, F05-KA1–KA5 i niezmienniki N1–N5 mają pozytywne dowody z prób lokalnych opisanych niżej. Od tamtej weryfikacji zmieniono tylko widoki F03/F04 i dokumentację; kod serwera, polityki RLS oraz migracje pozostały bez zmian. Poprawione widoki przeszły kompilację i kontrolę TypeScript w kopii bez `.env`, a drugi obstawiacz pozytywnie ocenił ich układ. To uzasadnia odbiór **techniczny MVP na fikcyjnych danych**, z ograniczeniami podanymi niżej.

Na aktualnym chronionym Preview ponownie zalogowano fikcyjne konto i odczytano zakończony mecz, jego własny typ z punktami oraz własny wiersz tabeli. Odpowiedź tabeli zawierała tylko `nick`, `place` i `total_points`. Żądania typów i tabeli bez sesji aplikacji zwróciły 401. Po próbie usunięto tymczasowy plik żądania i dane sesji; nie używano prawdziwych kont ani produkcyjnego projektu.

**Granica odbioru:** nie zebrano szczegółowego przebiegu ponownej próby drugiego obstawiacza z blokadą rozpoczętego meczu i odczytem rozliczonego spotkania. Testy lokalne sprawdziły te warunki, lecz nie zastępują szerszej obserwacji uczestników. Warunki środowiska docelowego, poczty Auth, usuwania danych i codziennych kopii właściwego projektu pozostają otwarte. Odbiór techniczny nie jest zgodą na dopuszczenie prawdziwych kont ani na zastąpienie neutralnej strony Production aplikacją.

**Decyzja właściciela o odbiorze technicznym:** zatwierdzono 1.12.2026 po przedstawieniu wyników F00–F05, N1–N5 i otwartych warunków. Odbiór dotyczy MVP na fikcyjnych danych; warunki przed uruchomieniem dla prawdziwych osób pozostają otwarte.

## Dodatkowe dowody zebrane 30.11.2026

Po lokalnym odbiorze sprawdzono w osobnych projektach testowych Supabase usunięcie fikcyjnego konta i warunki retencji ligi. Pełny zrzut danych `auth`, `public` i `app_private` odtworzono w projekcie z wcześniej zastosowanymi migracjami; działały logowanie i ranking. Osobna zaszyfrowana kopia pobrana z Google Drive została odszyfrowana przez właściciela i odtworzona w pustym lokalnym stosie: sprawdzono konta, role, prywatność typów i dane ligi. Codzienne zadanie Windows dla **projektu testowego** wykonało pierwszą kopię, a szyfrogram był widoczny w Drive. Dowody i granice prób opisują `docs/usuwanie-i-retencja.md` oraz `docs/kopie-i-odtwarzanie.md`.

Właściciel potwierdził prywatny, niekomercyjny charakter ligi i Frankfurt jako miejsce przyszłego projektu z danymi. `vercel.json` ustawia region funkcji `fra1`. Później uruchomiono chroniony Preview wyłącznie na fikcyjnych danych; projekt Production zawiera neutralną stronę startową.

Kontrola interfejsu wykonana przez agenta 30.11.2026 na lokalnej fikcyjnej lidze objęła terminarz, rozróżnienie statusów, błąd tekstu w polu goli, zapis i odczyt typu po odświeżeniu, blokadę rozpoczętego meczu oraz tabelę trzech graczy z własną pozycją. Wszystkie te kroki przeszły. Wykryto i poprawiono otwieranie najstarszego, zamkniętego dnia typowania: po zmianie widok otwiera dzień najbliższego nierozpoczętego meczu. Nie jest to jeszcze obserwacja zachowania docelowych uczestników, dlatego odpowiedni warunek poniżej pozostaje otwarty.

W krótkiej próbie z właścicielem sformułowanie zadania „rozpoznaj zablokowany mecz” okazało się niejasne. Po wyjaśnieniu, że chodzi o możliwość wpisania lub zmiany typu po rozpoczęciu spotkania, właściciel odpowiedział „jest ok”. Nie zebrano osobnych obserwacji dotyczących samodzielnego znalezienia terminarza, lidera i własnego miejsca. Nie przypisujemy tej odpowiedzi docelowym uczestnikom ani nie zamykamy testu użyteczności.

W drugiej próbie 30.11.2026 właściciel potwierdził, że sam będzie grać w lidze, i przeszedł zadania na fikcyjnym koncie. Według jego relacji znalazł terminarz, zapisał typ dla nierozpoczętego meczu i zobaczył go po odświeżeniu, stwierdził blokadę zmiany rozpoczętego meczu oraz poprawnie wskazał lidera i własne drugie miejsce. Przed czyszczeniem lokalna baza zawierała jeden nowy typ `2:1` dla przyszłego meczu ponad trzy typy przygotowane w próbie. Po próbie zatrzymano podgląd, zresetowano lokalną bazę i potwierdzono zero kont, meczów oraz typów przy siedmiu zachowanych migracjach. Nie obserwowano czasu ani miejsc zawahania; uczestnik zna projekt, więc przed zamknięciem ryzyka użyteczności potrzebna jest próba z osobą nieznającą interfejsu.

W chronionym Preview Vercel 30.11.2026 sprawdzono logowanie fikcyjnego obstawiacza, terminarz trzech meczów, odczyt własnego typu i tabelę dwóch obstawiaczy. Anonimowy adres Preview przekierowuje do uwierzytelnienia Vercel; po zalogowaniu do aplikacji widoczna jest wyłącznie własna prognoza. Projekt Production zawiera jedynie neutralną stronę startową. Właściciel przekazał też wynik próby z drugim obstawiaczem: osoba zapisała typ i znalazła własne miejsce, lecz brakowało jej zestawienia typu z wynikiem na ekranie wyników. Zaproponowała widok typ → wynik → punkty na ekranie typowania. Nie wiadomo, czy wynik obserwowanego spotkania był już wpisany, dlatego brak wyniku sam w sobie nie jest błędem rozliczenia. Poprawkę opisano w DEC-19. Kompilacja i kontrola TypeScript poprawki przeszły w kopii bez `.env`; nowy chroniony Preview jest gotowy, a anonimowy dostęp nadal przekierowuje do logowania Vercel. Po ponownym sprawdzeniu druga osoba pozytywnie oceniła poprawiony układ. Nie przekazano szczegółów o odnalezieniu rozliczonego meczu ani ponownym wykonaniu pozostałych zadań.

### Warunki pozostające przed publikacją

- [x] Właściciel zatwierdził techniczny odbiór F00–F05 i N1–N5 na fikcyjnych danych z ograniczeniami opisanymi w tym dokumencie (1.12.2026).
- [x] Drugi obstawiacz ponownie sprawdził poprawiony układ DEC-19 i ocenił go pozytywnie; informację przekazał właściciel bez danych osobowych.
- [ ] Na fikcyjnych danych uczestnicy docelowi ponownie sprawdzają znalezienie terminarza, blokadę typowania, odczyt tabeli oraz wspólną kartę typu, wyniku i punktów po poprawce DEC-19; wynik badania jest zapisany bez danych osobowych.
- [ ] Właściciel przygotowuje osobne środowisko docelowe, potwierdza jego bezpłatny plan i region oraz weryfikuje reguły dostępu bez przekazywania agentowi sekretów lub prawdziwych danych.
- [ ] Właściciel konfiguruje pocztę Auth, potwierdzanie adresów i ochronę przed wyciekłymi hasłami oraz przygotowuje informację o danych dla uczestników.
- [ ] Właściciel zatwierdza i sprawdza procedurę usuwania kont i retencji: kontrolę `ends_on`, wyników, nowych meczów, 90 dni bez logowania oraz okresu przechowywania kopii.
- [ ] Właściciel uruchamia i sprawdza codzienne kopie **właściwego środowiska**, potwierdza synchronizację z Drive, sposób obsługi nieudanej kopii oraz próbę odtworzenia. Zadanie testowe nie spełnia tego warunku.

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

Punkty poniżej zachowują zakres odbioru z 28.11.2026; późniejsze wyniki i aktualne warunki publikacji podano na początku dokumentu.

1. Odbiór Fazy C dotyczył lokalnego środowiska. Skrypty integracyjne w ignorowanym katalogu `.tools/` nie są częścią repozytorium. Późniejsza próba hostowana zastosowała migracje i sprawdziła warunek retencji oraz usunięcie fikcyjnego konta; jej wynik i ograniczenia opisuje `docs/usuwanie-i-retencja.md`.
2. Po odbiorze Fazy C wykonano dodatkową próbę odtworzenia fikcyjnych danych aplikacji i Auth w drugim lokalnym stosie Supabase. Zgadzały się liczby rekordów i relacje; działały logowanie, odczyt własnych punktów i ranking przez API. Późniejsza próba w osobnym hostowanym projekcie potwierdziła odtworzenie wybranych rekordów, nowe logowanie i ranking; nie była pełnym zrzutem projektu. Szczegóły i ograniczenia są w `docs/kopie-i-odtwarzanie.md`.
3. Właściciel ustalił budżet usług na 0 zł miesięcznie (DEC-11), potwierdził brak wyniku na żywo w MVP (DEC-12) oraz miesiąc przechowywania danych po zakończeniu ligi bez nowych spotkań (DEC-13). Użytkownik może usunąć własne konto, a administrator nieaktywne konto; funkcje interfejsu nie są wymagane w MVP (DEC-14). Data końca jest zapisywana przy definiowaniu edycji w `ends_on`; usunięcie po miesiącu wymaga też rozliczenia wszystkich meczów i braku nowych spotkań (DEC-15). Nieaktywność konta oznacza 90 dni bez logowania (DEC-16). Lokalna próba usunięcia fikcyjnego konta i danych ligi jest opisana w `docs/usuwanie-i-retencja.md`. Przed publikacją właściciel potwierdza zgodność z warunkami bezpłatnych planów, sposób sprawdzania nowych spotkań i nieaktywności, zatwierdza oraz sprawdza procedurę w osobnym środowisku przedprodukcyjnym, potwierdza region, konfiguruje odrębne sekrety oraz pocztę Auth, przygotowuje informację o danych i sprawdza pełne odtworzenie w osobnym środowisku Supabase.
4. Właściciel zatwierdził odbiór techniczny Fazy C. Gotowość do publikacji z prawdziwymi kontami wymaga osobnego zamknięcia warunków z listy powyżej; do tego czasu używać wyłącznie danych fikcyjnych.

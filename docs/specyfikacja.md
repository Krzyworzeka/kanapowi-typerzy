# Specyfikacja MVP: Kanapowi Typerzy

Wersja 1 · 22 listopada 2026 · Źródła: `brief.md`, `docs/plan-testu.md`, `prototyp/index.html`, `DESIGN.md`, odpowiedzi właściciela w rozmowie.

## 1. Cel i użytkownicy

Kanapowi Typerzy to aplikacja do typowania wyników meczów piłkarskich w czasie mistrzostw. Administratorzy przygotowują mistrzostwa, drużyny i terminarz oraz wpisują wyniki. Obstawiacze podają typy przed rozpoczęciem meczu, a po jego zakończeniu widzą punkty i pozycję w tabeli wspólnej ligi. Pierwsza wersja ma obsłużyć jedne mistrzostwa i jedną ligę; ligi prywatne i zespołowe są poza MVP.

## 2. Co pokazały testy

W1–W4 pochodzą z kontroli prototypu, nie z testów z ludźmi. 30.11.2026 właściciel przekazał obserwację z próby drugiego obstawiacza na fikcyjnych danych oraz jego opinię po poprawce (W5–W6).

| ID | Obserwacja | Wniosek | Decyzja | Gdzie |
|---|---|---|---|---|
| W1 | Kontrola: widok typowania otwiera się na bieżącej dacie, pokazuje „Dziś” i status „W toku”. | Prototyp prezentuje te stany. Nie potwierdza zrozumiałości dla obstawiaczy. | Bez zmian; sprawdzić użyteczność w późniejszym teście. | E4, F04 |
| W2 | Kontrola: widok wyników pokazuje mecze zakończone, nadchodzące i trwające. | Prototyp rozróżnia statusy spotkań. | Zachować w MVP. | E5, F04 |
| W3 | Kontrola: kwalifikacje pokazują lidera, dalsze miejsca i aktywnego obstawiacza. | Widok działa na danych przykładowych; nie potwierdza rankingu na danych wspólnej ligi. | Tabela wspólnej ligi jest w MVP z decyzji właściciela; rozbudowane kwalifikacje są „Później”. | E6, F05 |
| W4 | Kontrola: składnia JavaScript prototypu jest poprawna. | Kontrola składni przeszła. | Bez zmian. | prototyp |
| W5 | Drugi obstawiacz zapisał typ i znalazł własne miejsce w tabeli, lecz na stronie wyników brakowało mu zestawienia własnego typu z wynikiem meczu. Zaproponował połączenie typowania, wyniku i punktów na jednej karcie. | Odczyt rozliczenia wymagał przechodzenia między ekranami; dla nierozliczonego meczu potrzebny jest jasny stan oczekiwania. Nie potwierdzono, czy wynik spotkania był już wpisany. | Pokazać własny typ, wynik końcowy i punkty razem w „Twoich typach”; na stronie „Wyniki” dodać własny typ. Nie pokazywać wyniku ani punktów przed rozliczeniem. | E4–E5, F03–F04 |
| W6 | Po ponownym sprawdzeniu drugi obstawiacz pozytywnie ocenił nowe rozwiązanie. Właściciel nie przekazał szczegółowego przebiegu tej próby. | Zmiana układu odpowiada zgłoszonej potrzebie tej osoby; opinia nie dowodzi samodzielnego przejścia wszystkich zadań odbiorowych. | Zachować układ z DEC-19 i udokumentować ograniczony zakres obserwacji. | E4–E5, F03–F04, Faza C |

**Ryzyko:** dotychczasowe próby potwierdziły zapis typu i odnalezienie własnego miejsca u drugiego obstawiacza oraz pozytywny odbiór poprawionego układu. Brak szczegółowej obserwacji blokady typowania i odczytu rozliczonego meczu przez tę osobę; należy je sprawdzić przed publikacją.

## 3. Zakres MVP

**Główna ścieżka:** administrator zakłada edycję mistrzostw, wpisuje drużyny, mecze i wyniki; obstawiacz tworzy konto, typuje otwarte spotkania i śledzi punkty w tabeli wspólnej ligi.

**Czas na pierwszą wersję:** termin MVP to 29.11.2026, przy budżecie usług 0 zł miesięcznie (Q3, DEC-11). Plan techniczny określa kolejność i rozmiar prac.

**W MVP:**
- Rejestracja i logowanie za pomocą unikalnego nicku i hasła; wymagany e-mail.
- Rola administratora dla pierwszych trzech zalogowanych kont.
- Jedna edycja mistrzostw: nazwa, rok, dyscyplina (piłka nożna) oraz daty od–do.
- Katalog nazw drużyn i terminarz meczów z datą i godziną.
- Typowanie wyniku gospodarzy i gości do chwili rozpoczęcia meczu.
- Wpisywanie i poprawianie końcowych wyników przez administratora; automatyczne naliczanie i aktualizacja punktów.
- Podgląd terminarza, statusów meczów, własnych punktów i tabeli ligi.

**Później:**
- Prywatne ligi, dołączanie przez nick lub zaproszenie, akceptowanie członków i limity uczestników — poza pierwszym zakresem jednej ligi.
- Ligi zespołowe i nazwy zespołów — zależą od funkcji grupowych.
- Wiele mistrzostw, schemat rozgrywek, inne dyscypliny i konfigurowalne punktacje — właściciel ogranicza MVP do jednej edycji i piłki nożnej.
- Wyniki na żywo, automatyczne wyniki z API, karne, przypomnienia, odznaki, płatności i nagrody — niepotrzebne do podstawowej ścieżki.
- Reset/zmiana hasła i późniejsze nadawanie uprawnień administratora przez innych adminów — wskazane przez właściciela jako przyszła faza.
- Samoobsługowe usuwanie własnego konta oraz narzędzie administratora do usuwania nieaktywnych kont — później; nie są wymagane jako funkcje interfejsu MVP.
- Dodatkowy tie-break w tabeli — w MVP wspólne miejsce.

## 4. Role i uprawnienia

| Rola | Co widzi | Co tworzy | Co zmienia | Co usuwa |
|---|---|---|---|---|
| Niezalogowany | Ekrany logowania i rejestracji | Konto przez rejestrację | Własne dane rejestracyjne przed zapisem | Nie dotyczy |
| Obstawiacz | Terminarz, statusy i wyniki meczów, własne typy, własne punkty i tabelę ligi | Własne typy | Własny typ przed rozpoczęciem meczu | Własny typ zgodnie z regułą korekty meczu; usuwanie własnego konta poza MVP (DEC-14) |
| Administrator | Wszystkie dane meczów i tabela | Mistrzostwa, drużyny, mecze i wyniki | Mecze przed rozpoczęciem; wyniki po meczu | Nie usuwa kont przez interfejs MVP; usuwanie nieaktywnych kont później (DEC-14). Usunięcie meczu — A6 |

Pierwsze trzy zalogowane konta uzyskują rolę administratora (DEC-3). Każda późniejsza zmiana roli wymaga uprawnionego procesu administracyjnego, który jest poza MVP.

## 5. Ekrany i ścieżki

| ID | Ekran | Rola | Z prototypu | Funkcje |
|---|---|---|---|---|
| E1 | Rejestracja i logowanie | Wszyscy | Nowy | F01 |
| E2 | Panel mistrzostw | Administrator | Nowy | F02 |
| E3 | Drużyny i terminarz | Administrator | Nowy | F02 |
| E4 | Typowanie meczów i własne rozliczenie | Obstawiacz | Zachowany i rozszerzony o konta, trwały zapis oraz wynik i punkty po rozliczeniu | F03, F04 |
| E5 | Wyniki meczów z własnym typem | Obstawiacz | Zachowany i uzupełniony o własny typ | F04 |
| E6 | Tabela ligi | Obstawiacz | Widok prototypu dostosowany do wspólnej ligi | F05 |
| E7 | Wpisanie/poprawa wyniku | Administrator | Nowy formularz dla roli administratora | F04 |

Administrator tworzy mistrzostwa, dodaje drużyny, układa mecze i po spotkaniach wpisuje wyniki. Obstawiacz rejestruje konto, wybiera dostępny mecz i zapisuje typ; po rozliczeniu widzi własny typ, wynik końcowy i punkty razem na karcie tego meczu oraz pozycję w tabeli. Strona wyników również zestawia wynik z własnym typem. Szczegóły stanów pustych, walidacji i błędów są w kartach.

## 6. Model danych

### Konto
Konto reprezentuje administratora lub obstawiacza.

| Pole | Znaczenie | Typ | Wymagane | Przykład fikcyjny | Kategoria | Kto ustawia | Kto widzi |
|---|---|---|---|---|---|---|---|
| nick | Publiczna nazwa konta, unikalna | tekst | tak | `Typer-17` | osobowe/pseudonim | użytkownik | użytkownik, administratorzy, uczestnicy tabeli |
| e-mail | Kontakt i identyfikacja rejestracji | tekst | tak | `typer17@example.test` | osobowe | użytkownik | użytkownik; administrator nie przegląda go w funkcjach MVP |
| hasło | Sekret logowania przechowywany przez usługę logowania w postaci zabezpieczonej | sekret | tak | nie używać prawdziwej wartości | sekret | użytkownik/usługa logowania | nikt w postaci jawnej |
| rola | Administrator albo obstawiacz | wybór | tak | obstawiacz | uprawnienia | aplikacja przy rejestracji | właściciel konta i aplikacja |

### Mistrzostwa

| Pole | Znaczenie | Typ | Wymagane | Przykład fikcyjny | Kategoria | Kto ustawia | Kto widzi |
|---|---|---|---|---|---|---|---|
| nazwa | Nazwa edycji | tekst | tak | Puchar Przykładowy | publiczne | administrator | wszyscy |
| rok | Rok edycji | liczba całkowita | tak | 2026 | publiczne | administrator | wszyscy |
| dyscyplina | Sport obsługiwany w tej edycji | wybór | tak | piłka nożna | publiczne | administrator | wszyscy |
| data początku, data końca | Okres mistrzostw | daty | tak | 2026-06-01, 2026-06-30 | publiczne | administrator | wszyscy |

### Drużyna

| Pole | Znaczenie | Typ | Wymagane | Przykład fikcyjny | Kategoria | Kto ustawia | Kto widzi |
|---|---|---|---|---|---|---|---|
| nazwa | Nazwa drużyny w terminarzu | tekst | tak | Błękitne Lisy | publiczne | administrator | wszyscy |

### Mecz

| Pole | Znaczenie | Typ | Wymagane | Przykład fikcyjny | Kategoria | Kto ustawia | Kto widzi |
|---|---|---|---|---|---|---|---|
| gospodarze, goście | Drużyny spotkania | odwołanie do Drużyny | tak | Błękitne Lisy, Złote Żurawie | publiczne | administrator | wszyscy |
| rozpoczęcie | Data i godzina meczu w polskiej strefie czasu | data i godzina | tak | 2026-06-10 18:00 | publiczne | administrator | wszyscy |
| wynik gospodarzy, wynik gości | Wynik końcowy po dogrywce | nieujemne liczby całkowite | po meczu | 2, 1 | publiczne | administrator | wszyscy po zakończeniu |
| status | Nadchodzący, w toku albo zakończony | wybór | tak | nadchodzący | publiczne | aplikacja na podstawie czasu i wyniku | wszyscy |

### Typ

| Pole | Znaczenie | Typ | Wymagane | Przykład fikcyjny | Kategoria | Kto ustawia | Kto widzi |
|---|---|---|---|---|---|---|---|
| obstawiacz | Właściciel typu | odwołanie do Konto | tak | Typer-17 | osobowe/pseudonim | aplikacja z sesji | właściciel; aplikacja rozlicza prywatnie |
| mecz | Spotkanie, którego dotyczy typ | odwołanie do Mecz | tak | Błękitne Lisy–Złote Żurawie | publiczne | obstawiacz | właściciel, aplikacja |
| typ gospodarzy, typ gości | Przewidywane gole | nieujemne liczby całkowite | po jednym wymaganym | 2, 1 | typ obstawiającego | obstawiacz | właściciel; nie inni obstawiacze przed i po meczu |
| punkty | Wynik rozliczenia | liczba całkowita | po zakończeniu | 5 | wynik | aplikacja | właściciel, tabela pokazuje sumę |

### Tabela ligi

Pozycja nie wymaga osobnego rekordu wejściowego: aplikacja wylicza sumę punktów obstawiacza z rozliczonych typów. Pokazuje publiczny nick, miejsce i sumę punktów. Punkty za dokładne trafienia i inne statystyki szczegółowe nie są w MVP rozstrzygnięciem remisu.

**Powiązania i usuwanie:** Mistrzostwa mają wiele drużyn i meczów; mecz ma dwa odwołania do drużyn; konto może mieć wiele typów; typ wskazuje jedno konto i jeden mecz. Usunięcie konta usuwa jego typy, a tabela ligi przelicza się bez tego konta (DEC-10). Usuwanie drużyny lub mistrzostw po utworzeniu meczów jest niedostępne w MVP. Duplikaty nicków, e-maili i par drużyn w jednym meczu są odrzucane. Ta sama para drużyn może spotkać się ponownie w innym terminie.

## 7. Ochrona danych i bezpieczeństwo

**Poziom:** P1 — konta zawierają e-mail, pseudonim i dane logowania.

**Dane osobowe:** nick służy do identyfikacji i prezentacji w rankingu; e-mail do rejestracji i logowania/identyfikacji konta, bez wiadomości w MVP; hasło do uwierzytelnienia i nie może być przechowywane jawnie. Nick widzą inni uczestnicy tabeli; e-mail widzi jego właściciel oraz usługa logowania; typy i punkty widzi właściciel oraz mechanizm rozliczania. Miesiąc retencji danych ligi, kont i zaszyfrowanych kopii liczy się od daty końca zapisanej przy definiowaniu edycji; usunięcie wymaga też wpisania wyników wszystkich meczów i braku nowych spotkań (DEC-13, DEC-15, DEC-17). Usunięcie konta obejmuje jego typy i usuwa je z tabeli (DEC-10). Konto jest nieaktywne po 90 dniach bez logowania (DEC-16). Przed przyjęciem prawdziwych kont trzeba przygotować bezpieczny proces obsługi żądania usunięcia i wykonania retencji; samodzielny ekran usuwania nie należy do MVP (DEC-14).

**Niezmienniki:**
- N1: Obstawiacz może odczytywać i zmieniać tylko własne typy; test dwóch kont sprawdza również bezpośrednie próby dostępu poza interfejsem.
- N2: Roli administratora nie może ustawić ani zmienić użytkownik; przypisuje ją aplikacja przy pierwszych trzech kontach. Test obejmuje rejestrację i próbę podrobienia roli.
- N3: Typu nie można utworzyć ani zmienić od chwili rozpoczęcia meczu; test sprawdza zapis bezpośredni przy rozpoczęciu i po rozpoczęciu.
- N4: Wynik meczu i typy są nieujemnymi liczbami całkowitymi; test odrzuca tekst, liczbę ujemną i ułamek.
- N5: E-mail, hasło i typy innych osób nie są ujawniane w tabeli, logach ani komunikatach błędów; test sprawdza widok publiczny i logi na fikcyjnych danych.

**Zasady dla agentów:** używać wyłącznie fikcyjnych kont i danych; oddzielić środowisko testowe od produkcyjnego; nie odczytywać `.env` ani kluczy produkcyjnych; nie ujawniać e-maili, haseł i cudzych typów; egzekwować role i własność danych po stronie serwera/bazy, nie tylko w interfejsie; nie logować danych osobowych. Reguły dostępu sprawdzać na dwóch fikcyjnych kontach.

**Usługi zewnętrzne:** dostawca logowania, baza i hosting zostaną wskazane w Fazie A; region przetwarzania, warunki usługi i ewentualne podmioty przetwarzające są do sprawdzenia przed produkcją. Dane prawdziwych użytkowników dopiero po skonfigurowaniu i sprawdzeniu środowiska produkcyjnego, informacji o danych i sposobu usuwania kont.

**Lista weryfikacji:** dla każdej karty potwierdzić jej kryteria, N1–N5, test dostępu dwóch kont, walidację po stronie serwera/bazy, brak prawdziwych danych i sekretów w repozytorium, zgodność z `DESIGN.md` oraz brak zmian poza zakresem karty.

## 8. Założenia techniczne

Dobór technologii, dostawców i architektury należy do Fazy A. Wymagany jest współdzielony zapis danych dla wielu użytkowników oraz usługa uwierzytelniania; własny mechanizm przechowywania haseł nie wchodzi w zakres. Interfejs po polsku, docelowo komputerowy zgodnie z prototypem, z układem czytelnym również na węższym ekranie.

**Plan techniczny rozstrzyga:** architekturę i stos; dostawcę logowania/bazy/hostingu; region przechowywania danych, koszty i limity aktualnych planów; sposób bezpiecznego przydzielenia dokładnie pierwszych trzech ról admina; blokadę typowania względem serwerowego czasu rozpoczęcia; wdrażanie zmian modelu danych; sposób tworzenia i odtwarzania kopii danych. Nie wysyłać e-maili w MVP poza wymaganiami usługi logowania.

## 9. Wymagania ogólne

Zachować kierunek `DESIGN.md`: granat, limonkowy akcent, karty, czytelne komunikaty bez żargonu. Tekst podstawowy co najmniej 16 px, kontrast WCAG AA, cel klikalny co najmniej 44×44 px, widoczny fokus klawiatury. Błędy walidacji wskazują pole i pozostawiają wpisane dane. Przy błędzie zapisu użytkownik widzi komunikat i może ponowić; sukces pojawia się dopiero po potwierdzonym zapisie. Brak sieci nie może udawać zapisanego typu. Uzupełnić `DESIGN.md` o rejestrację/logowanie, administrowanie terminarzem, wpisywanie wyniku, tabelę i błędy zapisu przed implementacją.

## 10. Funkcje

| ID | Funkcja | Priorytet | Złożoność → poziom | Zależy od | Karta |
|---|---|---|---|---|---|
| F00 | Fundament i zabezpieczenia | MVP-1 | wysoka → Wysoki | — | `docs/funkcje/F00-fundament.md` |
| F01 | Konta i role | MVP-1 | wysoka → Wysoki | F00 | `docs/funkcje/F01-konta-i-role.md` |
| F02 | Mistrzostwa, drużyny i terminarz | MVP-1 | średnia → Średni | F00, F01 | `docs/funkcje/F02-terminarz.md` |
| F03 | Typowanie | MVP-1 | wysoka → Wysoki | F01, F02 | `docs/funkcje/F03-typowanie.md` |
| F04 | Wyniki i punktacja | MVP-1 | wysoka → Wysoki | F02, F03 | `docs/funkcje/F04-wyniki-i-punktacja.md` |
| F05 | Tabela ligi | MVP-1 | średnia → Średni | F04 | `docs/funkcje/F05-tabela.md` |

## 11. Decyzje i założenia

**Decyzje**
- DEC-1: MVP obejmuje jedną wspólną ligę i jedne mistrzostwa w piłce nożnej; prywatne/zespołowe ligi oraz inne dyscypliny są później. Źródło: właściciel.
- DEC-2: Punktacja: 5 za dokładny wynik, 2 za trafnego zwycięzcę przy innym wyniku, 3 za niedokładny remis, 0 za nietrafione rozstrzygnięcie. Źródło: brief, potwierdzenie właściciela.
- DEC-3: Pierwsze trzy zalogowane konta są administratorami; późniejsze nadawanie roli przez adminów jest później. Źródło: właściciel.
- DEC-4: Typowanie i zmiana typu zamykają się z chwilą rozpoczęcia meczu. Źródło: brief, potwierdzenie właściciela.
- DEC-5: Poprawienie danych meczu przed rozpoczęciem usuwa wszystkie typy meczu; poprawienie wyniku aktualizuje punkty. Źródło: właściciel.
- DEC-6: Wynik końcowy obejmuje dogrywkę; rzuty karne są pomijane. Źródło: właściciel.
- DEC-7: Remis punktowy oznacza wspólne miejsce. Źródło: właściciel.
- DEC-8: Dobór technologii jest decyzją Fazy A. Źródło: właściciel.
- DEC-9: Kontrola prototypu nie jest badaniem użyteczności; wyników kontroli nie uogólnia się na użytkowników. Źródło: właściciel.
- DEC-10: Usunięcie konta usuwa powiązane typy, a tabela ligi przelicza się bez tego konta. Źródło: właściciel, 28.11.2026.
- DEC-11: Miesięczny budżet na usługi MVP wynosi 0 zł; korzystać wyłącznie z bezpłatnych planów, bez uruchamiania płatnych zasobów. Źródło: właściciel, 28.11.2026.
- DEC-12: MVP nie pokazuje wyniku na żywo przed zakończeniem meczu; administrator wpisuje wynik końcowy. Źródło: właściciel, 28.11.2026.
- DEC-13: Dane ligi i konta przechowuje się przez miesiąc po zakończeniu ligi, pod warunkiem że nie są dodawane kolejne spotkania. Źródło: właściciel, 28.11.2026.
- DEC-14: Użytkownik może usunąć własne konto, a administrator może usunąć konto nieaktywne. Funkcje samoobsługowego i administracyjnego usuwania nie są wymagane w MVP; przed przyjęciem prawdziwych kont musi istnieć bezpieczny proces wykonania usunięcia. Źródło: właściciel, 28.11.2026.
- DEC-15: Datę końca ligi zapisuje się w polu `ends_on` podczas definiowania edycji. Miesiąc retencji liczy się od tej daty; usunięcie danych następuje dopiero po jej upływie, wpisaniu wyników wszystkich meczów i potwierdzeniu, że nie dodano kolejnych spotkań. Źródło: właściciel, 29.11.2026.
- DEC-16: Konto jest nieaktywne po 90 dniach bez logowania. Źródło: właściciel, 29.11.2026.
- DEC-17: Zaszyfrowane kopie danych ligi przechowuje się przez miesiąc od daty `ends_on`, tak jak dane źródłowe. Po upływie tego okresu i spełnieniu warunków z DEC-15 usuwa się kopie obejmujące tę ligę. Źródło: właściciel, 30.11.2026.
- DEC-18: Kopię danych wykonuje się codziennie. Źródło: właściciel, 30.11.2026.
- DEC-19: Po próbie z drugim obstawiaczem karta meczu w „Twoich typach” pokazuje po rozliczeniu własny typ, wynik końcowy i punkty. Strona „Wyniki” również pokazuje własny typ; przed wpisaniem wyniku końcowego jasno wskazuje oczekiwanie na rozliczenie. Typy innych osób pozostają prywatne. Źródło: relacja właściciela z próby, 30.11.2026.

**Założenia do akceptacji**
- A1: Nick i hasło służą do logowania; e-mail jest wymagany przy rejestracji, ale w MVP nie służy do logowania ani odzyskiwania hasła.
- A2: Pierwszeństwo administratora oznacza trzy pierwsze konta utworzone/zalogowane; przy równoległych rejestracjach system przypisuje dokładnie trzy role atomowo.
- A3: Po korekcie meczu obstawiacze mogą ponownie wpisać typ do nowego czasu rozpoczęcia.
- A4: Daty i godziny terminarza używają strefy `Europe/Warsaw`.
- A5: Wynik składa się z nieujemnych liczb całkowitych, nie obejmuje karnych.
- A6: Usunięcie meczu przez administratora nie jest dostępne w MVP; błędnie utworzony mecz przed rozpoczęciem należy poprawić.
- A7: Remisy w tabeli stosują miejsca współdzielone z pominięciem numeru następnej pozycji (1, 1, 3).
- A8: Propozycja przyszłego tie-breaku: liczba dokładnych wyników, potem liczba trafnych rozstrzygnięć, a przy dalszym remisie nadal wspólne miejsce. Nie obowiązuje w MVP.

**Niezmienniki**
- N1–N5 opisane w sekcji 7; akceptacja szkicu przez właściciela: 22.11.2026.

**Pytania otwarte**
- Q1: Rozstrzygnięte w DEC-10, DEC-13–DEC-17. Przed przyjęciem prawdziwych kont pozostaje przygotować i sprawdzić bezpieczną ścieżkę wykonania usunięcia i retencji oraz kontrolę daty `ends_on`, wyników i nowych spotkań.
- Q2: Rozstrzygnięte w DEC-12: MVP nie pokazuje wyniku na żywo. Funkcja widoczna w prototypie pozostaje poza zakresem MVP.
- Q3: Rozstrzygnięte: termin 29.11.2026, budżet usług 0 zł miesięcznie (DEC-11). Bezpłatny wariant wymaga sprawdzenia warunków dostawców przed publikacją.

## 12. Pytania otwarte i ryzyka

- R1: Próby z właścicielem i jednym dodatkowym obstawiaczem wykazały brak czytelnego zestawienia typu z wynikiem i punktami; szersza obserwacja nadal pozostaje do wykonania. Ograniczenie: ponowić próbę na fikcyjnych danych po poprawce przed publikacją.
- R2: Przydział pierwszych trzech adminów jest wrażliwy na równoczesne rejestracje. Ograniczenie: decyzję wdrożyć w sposób atomowy i sprawdzić testem współbieżności.
- R3: Termin 29.11.2026 i budżet 0 zł miesięcznie ograniczają wybór usług oraz dostępność aplikacji i kopii. Ograniczenie: przed publikacją sprawdzić zgodność z bezpłatnymi planami i udokumentować procedurę kopii.
- R4: Prywatne ligi i ligi zespołowe mogą zmienić model uprawnień. Ograniczenie: nie implementować ich jako ukrytej części MVP; zaplanować osobno.

## 13. Jak budować z tą specyfikacją

**Zadania właściciela:** skutki usunięcia konta, retencję, docelowe uprawnienia do usuwania, koniec ligi i nieaktywność ustalono w DEC-10 oraz DEC-13–DEC-16, a termin i budżet usług w Q3 i DEC-11. Przed testem z prawdziwymi osobami lub publikacją przygotować i sprawdzić bezpieczny proces usuwania i retencji, kontrolę daty `ends_on`, wyników oraz nowych spotkań, a także informację o danych; zweryfikować region i aktualne warunki bezpłatnych usług, skonfigurować osobne środowisko produkcyjne i sprawdzić reguły dostępu. Nie przekazywać agentowi prawdziwych danych ani kluczy produkcyjnych.

**Faza A — plan:** uruchom agenta na najwyższym poziomie rozumowania i poproś o plan techniczny całego MVP na podstawie `docs/specyfikacja.md`, kart `docs/funkcje/` i `DESIGN.md`. Plan zapisuje się w `docs/plan.md`; technologia pozostaje do wyboru tej fazy.

**Faza B — budowa:** buduj jedną kartę na sesję, zaczynając od F00. Agent czyta `AGENTS.md`, kartę, wskazaną część `docs/plan.md` oraz wymienione pliki. Po każdej karcie aktualizuje plan i README.

**Faza C — weryfikacja:** agent na najwyższym poziomie sprawdza każdą kartę względem jej kryteriów i niezmienników, a na końcu całe MVP. Następnie wykonaj test użyteczności z kilkoma obstawiaczami na danych fikcyjnych.

**Artefakt nr 2 — końcowe przekazanie:** przygotuj: (1) link do repozytorium aplikacji — publicznego lub prywatnego; (2) publiczny link do działającej aplikacji oraz dane konta testowego z przykładowymi, fikcyjnymi danymi; (3) krótką prezentację końcową obejmującą opis aplikacji, zastosowane technologie, 2–3 slajdy pokazujące działanie, krótką refleksję oraz linki do repozytorium i aplikacji. Hasło konta testowego przekazuj poza repozytorium i nie umieszczaj go w publicznej prezentacji; konto nie może zawierać prawdziwych danych.

| Plik | Zawartość |
|---|---|
| `brief.md`, `docs/brief.md` | Brief prototypu; źródło problemu i początkowego zakresu |
| `DESIGN.md` | Kierunek wizualny, do rozszerzenia o nowe stany |
| `prototyp/index.html` | Referencja przepływu obstawiacza i fikcyjnych danych |
| `docs/specyfikacja.md` | Specyfikacja MVP i decyzje produktowe |
| `docs/funkcje/F00–F05` | Karty budowy funkcji |
| `AGENTS.md`, `CLAUDE.md` | Zasady ochrony danych i wspólne instrukcje agentów |
| `README.md` | Uruchamianie i przegląd projektu, aktualizowany podczas budowy |
| `docs/wnioski-z-testow.md` | Kontrola prototypu; bez wyników badań z uczestnikami |

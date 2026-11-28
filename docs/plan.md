# Plan techniczny MVP

Faza A · 28 listopada 2026. Podstawa: `docs/specyfikacja.md` (§§3–13), karty F00–F05, `DESIGN.md` i istniejące migracje F00. Plan ustala sposób realizacji, nie zmienia zakresu ani kryteriów kart.

## Ramy i kolejność

- Właściciel wskazał **29 listopada 2026** jako termin MVP i sam przegląda zmiany. Budżet miesięczny usług pozostaje nieustalony (Q3). Przy tak krótkim terminie nie należy deklarować gotowości do publikacji bez odbioru wszystkich kart i kontroli bezpieczeństwa.
- Ścieżka krytyczna: F00 → F01 → F02 → F03 → F04 → F05 → Faza C. Jedna karta na sesję; po niej aktualizacja planu i README. Jeśli termin wymaga zmniejszenia MVP, właściciel najpierw aktualizuje specyfikację i karty.
- Q1 rozstrzygnięto: usunięcie konta usuwa jego typy i przelicza tabelę (DEC-10). Przed F04 właściciel rozstrzyga Q2 (wynik na żywo); obecny zakres zakłada brak wyniku na żywo. Przed publikacją rozstrzyga budżet, okres przechowywania, bezpieczną ścieżkę usunięcia, region, przetwarzanie danych i kopie.
- Dwie migracje F00 są już w `supabase/migrations/`; ich istnienie nie oznacza odbioru całej karty.

## Architektura

- Aplikacja: Next.js z TypeScript, interfejs po polsku. Kod serwerowy obsługuje operacje wymagające sekretów i logowanie nickiem. `prototyp/index.html` pozostaje referencją przepływów, nie źródłem danych.
- Dane i logowanie: Supabase Auth przechowuje e-mail i hasło; PostgreSQL przechowuje dane aplikacji. Lokalny stos i oddzielny projekt testowy używają wyłącznie fikcyjnych kont. Produkcja wymaga osobnego projektu i konfiguracji właściciela.
- Hosting: proponowany Vercel, funkcje w regionie `fra1` przy bazie Supabase w `eu-central-1` (Frankfurt). Wybór płatnego planu i wymagania dotyczące regionu właściciel potwierdza przed publikacją.
- Migracje: wersjonowane pliki SQL w `supabase/migrations/`, najpierw stosowane do lokalnej bazy Supabase, potem do odrębnego projektu testowego. Zmian schematu nie wprowadza się ręcznie w produkcji. Przed użyciem CLI sprawdzić wersję i `--help`: CLI v3 zmienił domyślny cel poleceń.
- Dostęp: RLS i jawne uprawnienia SQL na każdej tabeli dostępnej przez Data API. Schemat `app_private` nie jest udostępniany przez API. Klucz serwisowy działa tylko w kodzie serwerowym i wyłącznie dla niezbędnych operacji uprzywilejowanych; zwykłe żądania zachowują kontekst sesji i RLS. Brak konfiguracji zatrzymuje funkcję bez wartości domyślnych.

### Region, koszt i kopie

- Dla produkcji wskazano konkretny region `eu-central-1`, ponieważ ogólna grupa „Europe” może objąć Londyn lub Zurych. Region projektu Supabase można zmienić przez migrację do nowego projektu. Właściciel przed publikacją potwierdza miejsce przetwarzania i warunki usług.
- Według cenników z 28.11.2026 Supabase Free kosztuje $0/mies. (500 MB bazy, 50 tys. aktywnych użytkowników miesięcznie, 5 GB transferu, maksymalnie dwa aktywne projekty, wstrzymanie po tygodniu bezczynności) i nie ma automatycznych kopii. Pro zaczyna się od $25/mies. za pierwszy projekt i obejmuje dzienne kopie przechowywane 7 dni. Vercel Hobby $0/mies. służy do użytku osobistego, niekomercyjnego; Pro zaczyna się od $20/mies. Bazowy wariant płatnej produkcji to zatem **od $45/mies.** przed podatkami, nadwyżkami, domeną i ewentualną pocztą. Bez ustalonego budżetu nie uruchamiać płatnych zasobów.
- Na Free trzeba regularnie wykonywać eksport logiczny danych i próbę odtworzenia w innym projekcie testowym; migracje odtwarzają tylko strukturę. Przed produkcją właściciel wybiera plan, retencję i procedurę odtwarzania. Zrzuty i sekrety pozostają poza repozytorium.
- Źródła: [Supabase pricing](https://supabase.com/pricing), [regions](https://supabase.com/docs/guides/platform/regions), [backups](https://supabase.com/docs/guides/platform/backups), [Vercel pricing](https://vercel.com/pricing), [regions](https://vercel.com/docs/regions), [CLI v3](https://supabase.com/changelog/supabase-cli-v3). Ceny i limity sprawdzić ponownie przy zakupie.

### Model danych i granice dostępu

- `profiles`: klucz do `auth.users`, unikalny nick i rola; bez kopii e-maila. `championships`: jedna edycja, rok, dyscyplina piłka nożna i daty. `teams`: unikalna nazwa w edycji. `matches`: dwie różne drużyny z tej edycji, `starts_at timestamptz` i opcjonalny wynik. `predictions`: unikalna para konto–mecz, dwa typowane gole i punkty po rozliczeniu.
- Ograniczenia między tabelami, np. czas meczu w zakresie edycji, egzekwować w transakcji lub wyzwalaczu bazy; zwykły `CHECK` nie sprawdza innej tabeli. Indeksy obejmują unikalny nick, drużynę w edycji, parę konto–mecz oraz klucze używane przez RLS i sumowanie punktów.
- E-mail istnieje tylko w Auth, hasła nie są zapisywane we własnych tabelach. Identyfikatory w URL są techniczne i nie zawierają nicku, e-maila ani typu. Tabela ligi zwraca tylko nick, sumę i miejsce.
- Funkcje `SECURITY DEFINER` mają kontrolę sesji i roli, ustalony `search_path`, pełne nazwy obiektów oraz jawnie ograniczone `EXECUTE`. Nie wystawiać ich z prywatnego schematu do Data API. Uprawnienia sprawdzać w bazie lub serwerze, nie wyłącznie ukryciem przycisku. Źródła: [Supabase Data API](https://supabase.com/docs/guides/api/securing-your-api), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## F00 · Fundament i zabezpieczenia

Stan 28.11.2026: F00 odebrano przez właściciela. Dodano szkielet Next.js/TypeScript, plik blokady zależności, serwerowy moduł konfiguracji oraz instrukcję kopii. Lokalny stos Supabase uruchomiono i potwierdzono obie migracje; odczyt metadanych bazy wykazał brak prawa `USAGE` do `app_private` oraz `CREATE` w `public` dla `anon`. Funkcji `public.rls_auto_enable()` nie ma w świeżej lokalnej bazie, więc druga migracja jest tu bez działania. Sprawdzenie typów i kompilacja przeszły, również w odizolowanej kopii bez `.env`; serwer Next.js na `127.0.0.1` odpowiedział HTTP 200. Kopię jednego fikcyjnego rekordu odtworzono w nowej lokalnej bazie i usunięto próbne obiekty. Właściciel potwierdził, że instrukcje pozwalają wskazać miejsce sekretów oraz sposób wykonania i odtworzenia kopii.

Pierwsza istniejąca migracja tworzy prywatny schemat i odbiera publiczne prawo tworzenia obiektów w `public`. Druga odbiera klientom prawo wywołania istniejącej funkcji wyzwalacza `public.rls_auto_enable()`; sam wyzwalacz pozostaje aktywny. Według dotychczasowego planu obie zastosowano do projektu testowego 28 listopada 2026; w F00 trzeba potwierdzić stan migracji. Kolejne migracje jawnie włączają RLS, odbierają domyślne uprawnienia `anon` i `authenticated`, po czym przyznają tylko potrzebne operacje. Nowe tabele mogą nie otrzymywać automatycznych grantów Data API. Każdą politykę sprawdzić na dwóch fikcyjnych kontach i żądaniu bez sesji.

Lokalna baza wymaga Supabase CLI i Dockera. `supabase/config.toml` służy wyłącznie do pracy lokalnej; lokalne sekrety i dane połączeń nie trafiają do repozytorium. `.env.example` zawiera same nazwy zmiennych. Konta i mecze testowe są fikcyjne; lokalne wiadomości Auth kierować do Mailpit. Testy nie wysyłają wiadomości do prawdziwych osób ani nie łączą się z produkcją. Brak konfiguracji ma bezpiecznie zatrzymać funkcję.

Odbiór F00-KA1–KA4: lokalny start bez produkcji, przegląd repozytorium i logów bez sekretów lub e-maili fikcyjnych kont, wskazana przez właściciela ścieżka kopii i odtworzenia, brak prawdziwych wiadomości. Nie odczytywać `.env` podczas kontroli.

## F01 · Konta i role

Stan 28.11.2026: F01 odebrano lokalnie przez agenta na zlecenie właściciela, wyłącznie na fikcyjnych danych. Dodano formularze rejestracji, logowania nickiem i wylogowania, serwerowe API oraz migrację `20261128163025_f01_accounts_roles.sql`. Profil powstaje w tej samej transakcji co użytkownik Auth. Prywatny licznik przydziela trzy pierwsze role administratora i nie cofa się po usunięciu konta. RLS udostępnia zalogowanemu wyłącznie własny nick i rolę; e-mail pozostaje w Auth. Potwierdzenie e-maila ma stronę odczytującą token z fragmentu adresu i serwerowe żądanie POST, aby token nie trafił do adresu żądania HTTP.

Sprawdzono F01-KA1–KA5 w lokalnym Supabase na fikcyjnych kontach: walidację pól i brak częściowego konta, konflikty nicku i e-maila, cztery równoległe rejestracje (role 3 + 1), ignorowanie podrobionej roli, odmowę zapisu roli, izolację profili i brak dostępu do cudzego e-maila. Odbiór w przeglądarce potwierdził błędy pustych pól i nieprawidłowego e-maila, utworzenie konta, wylogowanie oraz ten sam nick i rolę po ponownym logowaniu (F01-KA1, KA6). Konto testowe usunięto. Odbiór ujawnił, że porównanie `Origin` z `request.nextUrl.host` odrzucało lokalny formularz; poprawiono je na porównanie z nagłówkiem `Host`. Ponowny test HTTP przeszedł z nagłówkiem `Origin`; obce pochodzenie dało 403, a własne przeszło do walidacji. Kompilacja i kontrola typów przeszły w kopii bez `.env`; doradca bezpieczeństwa lokalnej bazy nie zgłosił ostrzeżeń.

Przed produkcją trzeba włączyć potwierdzanie e-maila, skonfigurować nadawcę oraz szablon linku `{{ .SiteURL }}/auth/confirm#token_hash={{ .TokenHash }}&type=email`, sprawdzić doręczenie i pełny przepływ z prawdziwą usługą pocztową, a także ustawić limit prób logowania odpowiedni dla wspólnego adresu IP serwera. Lokalny test działa z wyłączonym potwierdzaniem i fikcyjnymi adresami; nie dowodzi doręczania. Bez tego oraz ścieżki usunięcia konta nie publikować dla prawdziwych użytkowników.

Supabase Auth przechowuje e-mail i hasło. Tabela profili przechowuje identyfikator Auth, unikalny nick i rolę, bez kopii e-maila. Profil powstaje w wyzwalaczu `auth.users` w tej samej transakcji co konto; błąd profilu przerywa rejestrację. Metadane podane przy rejestracji są wejściem niezaufanym: walidować nick, ignorować podaną rolę. Blokada w transakcji szereguje rejestracje, a prywatny licznik przydziałów nadaje administratora dokładnie trzem pierwszym trwale utworzonym kontom, także przy równoległych żądaniach. Licznik nie cofa się po usunięciu konta. Roli nie można samodzielnie zmienić ani opierać autoryzacji na edytowalnym `user_metadata`.

Logowanie nickiem wymaga serwerowego odczytu identyfikatora profilu po nicku, następnie e-maila z Auth po tym identyfikatorze i przekazania poświadczeń do Supabase Auth. Klient nie otrzymuje mapowania nick–e-mail; odpowiedź dla nieznanego nicku i błędnego hasła jest jednakowa. Ograniczyć liczbę prób, nie logować identyfikatorów ani poświadczeń. Lokalnie i testowo potwierdzanie e-maila może być wyłączone przy fikcyjnych adresach. Przed produkcją włączyć potwierdzanie i skonfigurować dozwoloną pocztę Auth: przy wyłączonym potwierdzeniu Auth uznaje dowolny podany adres za potwierdzony. Właściciel przegląda tę ścieżkę; reset hasła pozostaje poza MVP. Odbiór F01-KA1–KA6 obejmuje współbieżność, próby podrobienia roli, cudzy e-mail i ponowne logowanie. Źródła: [profil przy rejestracji](https://supabase.com/docs/guides/auth/managing-user-data), [potwierdzanie e-maila](https://supabase.com/docs/guides/auth/general-configuration), [testowanie Auth](https://supabase.com/docs/guides/auth/testing-auth-flows).

## F02 · Mistrzostwa, drużyny i mecze

Stan 28.11.2026: F02 odebrano lokalnie na fikcyjnych danych. Migracja `20261128195754_f02_schedule.sql` tworzy jedną edycję piłkarską, drużyny, mecze i zamkniętą dla klientów tabelę typów potrzebną do atomowej korekty. F03 doda do typów polityki zapisu i interfejs. RLS i granty pozwalają zalogowanym czytać terminarz, a zapis i korektę przyznają wyłącznie administratorowi. Wyzwalacz bazy sprawdza czas i powiązania meczu, odrzuca korektę po rozpoczęciu oraz usuwa typy korygowanego spotkania w tej samej transakcji.

Testy F02-KA1–KA6 przeszły w lokalnym Supabase: błędne daty i nazwy, duplikat drużyny, ta sama drużyna po obu stronach, termin poza edycją, zakaz zapisu przez obstawiacza także przez Data API, korekta z dwoma typami, blokada korekty rozpoczętego meczu i zakaz usuwania spotkania. Godzina `2027-06-10T18:00` w Warszawie zapisała się jako `16:00Z`; niejednoznaczna godzina zmiany czasu została odrzucona. W przeglądarce administrator utworzył edycję, dwie drużyny i mecz, a fikcyjny obstawiacz zobaczył go jako 10.06.2027, 18:00 (Warszawa), bez formularzy administracyjnych. Kompilacja i kontrola typów przeszły w odizolowanej kopii bez `.env`; lokalny doradca bezpieczeństwa nie zgłosił ostrzeżeń. Po testach lokalną bazę wyczyszczono i ponownie zastosowano migracje.

Ograniczenia: F02 nie udostępnia jeszcze typowania ani wyników; to zadania F03 i F04. Nieistniejące i podwójne godziny zmiany czasu są odrzucane, więc administrator wybiera jednoznaczną godzinę. Migracja została zastosowana wyłącznie lokalnie, bez danych produkcyjnych.

Tabele przechowują jedną edycję piłkarską, unikalne nazwy drużyn w edycji i mecze z czasem `timestamptz`. Formularz prezentuje daty w `Europe/Warsaw`; baza przechowuje jednoznaczny moment rozpoczęcia, także przy zmianie czasu. Klucze obce i ograniczenia walidują puste nazwy, różne drużyny z tej edycji, zakres dat i spójność powiązań. Tylko administrator tworzy i zmienia dane. Korekta nierozegranego meczu blokuje jego rekord i usuwa wszystkie typy w tej samej transakcji; rozpoczętego meczu nie można tak poprawić, a meczu nie można usunąć przez aplikację. Odbiór F02-KA1–KA6 obejmuje bezpośrednią próbę zapisu obstawiacza, korektę z typami i godzinę w polskiej strefie.

## F03 · Typy

Stan 28.11.2026: F03 odebrano lokalnie na fikcyjnych kontach. Migracja `20261128202818_f03_predictions.sql` nadaje klientom tylko potrzebne granty i polityki RLS dla własnego typu. Wyzwalacz przypisuje właściciela z sesji, blokuje wiersz meczu i sprawdza czas bazy po uzyskaniu blokady. Klient nie może zapisać punktów ani zmienić właściciela. Serwerowe API zapisuje jeden typ na parę konto–mecz, a `/typowanie` pokazuje własne wartości dla wybranego dnia.

Sprawdzenie F03-KA1–KA6 i N1/N3/N4 przeszło: puste, ujemne, ułamkowe i tekstowe gole są odrzucane; typ trwa po odświeżeniu, może zostać zmieniony przed rozpoczęciem i zostaje odrzucony po rozpoczęciu także przez Data API. Równość z czasem rozpoczęcia jest objęta warunkiem `<=` w wyzwalaczu bazy; praktyczny test wykonano tuż przed i po rozpoczęciu. Dwa fikcyjne konta nie odczytały ani nie zmieniły wzajemnie typów. Podrobiony właściciel został zastąpiony identyfikatorem sesji, zapis punktów odrzucono, a dwa równoległe zapisy dały jeden aktualny rekord. Korekta meczu usunęła poprzedni typ i pozwoliła zapisać nowy. W przeglądarce potwierdzono zapis 2:1 po odświeżeniu, pusty dzień oraz błąd połączenia zachowujący niezapisane 3:2 bez fałszywego sukcesu. Kompilacja i kontrola typów przeszły w kopii bez `.env`; lokalny doradca bezpieczeństwa nie zgłosił ostrzeżeń. Po testach dane fikcyjne usunięto przez reset lokalnej bazy.

Ograniczenia: status meczu po rozpoczęciu jest w F03 uproszczony; wynik i punkty doda F04. Rozstrzygnięcie Q2 o wyniku na żywo należy potwierdzić przed F04; plan zakłada brak wyniku na żywo. Test nie obejmuje produkcyjnej poczty ani środowiska produkcyjnego.

Unikalna para konto–mecz dopuszcza jeden aktualny typ. RLS pozwala odczytać i zapisać wyłącznie własny rekord; `UPDATE` wymaga `USING` i `WITH CHECK`. Właściciel typu pochodzi z sesji, nie z formularza; klient nie zapisuje punktów. Ograniczenia SQL wymagają dwóch nieujemnych liczb całkowitych. Zapis i zmiana sprawdzają czas bazy oraz blokują wiersz meczu, aby nie ścigały się z korektą terminarza. Od chwili rozpoczęcia meczu zapis jest odrzucany w bazie. Interfejs zachowuje wartości po błędzie sieci, nie ponawia automatycznie i pokazuje sukces dopiero po trwałym zapisie. Odbiór F03-KA1–KA6 i N1/N3/N4 obejmuje dwa konta, chwilę rozpoczęcia, podwójne kliknięcie i brak sieci.

## F04 · Wyniki i punktacja

Status: zaimplementowano i sprawdzono lokalnie 28.11.2026 na fikcyjnych kontach. Migracja dodaje wynik końcowy, ograniczenie nieujemnych liczb całkowitych, kontrolę czasu rozpoczęcia według zegara bazy i wyzwalacz przeliczający punkty wszystkich typów w transakcji zapisu. Widok z `security_invoker` oblicza status w bazie. API i RLS ograniczają zapis do administratora; ekran `/wyniki` pokazuje status, końcowy wynik i własne punkty, a administratorowi formularz zapisu i korekty.

Sprawdzono F04-KA1–KA7: dokładny wynik 5, trafny zwycięzca 2, inny remis 3, błędne rozstrzygnięcie 0; korekta `2:1` → `1:2` przeliczyła wszystkie pięć fikcyjnych typów. Tekst, liczba ujemna i ułamek zostały odrzucone bez zmiany punktów; bezpośrednia próba zapisu przez obstawiacza i wynik przed rozpoczęciem zostały odrzucone. API pokazało statusy nadchodzący, w toku i zakończony, bez punktów przed wynikiem. W przeglądarce fikcyjny obstawiacz zobaczył zakończony mecz i końcowy wynik bez cudzych typów i bez formularza administratora; przyszły mecz pokazał status nadchodzący i brak punktów końcowych. Kompilacja z kontrolą typów przeszła w kopii bez `.env`.

Ograniczenia: brak oddzielnej chwili zakończenia meczu; administrator odpowiada za wpisanie wyniku dopiero po faktycznym końcu, baza dopuszcza go od chwili rozpoczęcia. Wynik na żywo i karne są poza MVP. Przeglądarka została sprawdzona na koncie bez własnego typu w zakończonym meczu; wyświetlenie punktów własnego typu sprawdził test API. Migracja została zastosowana wyłącznie lokalnie.

Tylko administrator zapisuje nieujemny, całkowity wynik końcowy po rozpoczęciu meczu. Punkty tworzą wykluczające się kategorie: dokładny wynik 5, inny remis 3, inny poprawny zwycięzca 2, pozostałe 0. Zapis lub korekta wyniku przelicza punkty wszystkich typów meczu w jednej transakcji; błąd pozostawia poprzedni wynik i punkty. Status wylicza się z czasu bazy i obecności wyniku: nadchodzący, w toku, zakończony. Przeglądający widzi wynik meczu i swoje punkty, bez cudzych typów. Wynik na żywo i karne są poza zakresem. Odbiór F04-KA1–KA7 obejmuje wszystkie przykłady punktacji, korektę wyniku, odrzucenie błędnej korekty i bezpośrednią próbę zapisu obstawiacza.

## F05 · Tabela ligi

Status: zaimplementowano i sprawdzono lokalnie 28.11.2026 na fikcyjnych kontach. Ranking jest obliczany na żądanie w funkcji `app_private.league_table()` z uprawnieniem tylko do bezpiecznego wywołania; publiczna funkcja wywołująca jest dostępna wyłącznie zalogowanym. API `/api/table` sprawdza sesję i zwraca tylko `place`, `nick`, `total_points`. Widok `/tabela` oznacza własny wiersz, pokazuje pusty stan przed rozliczeniem i przy błędzie pozwala ponowić bez wyświetlania starej tabeli.

Sprawdzono F05-KA1–KA5: dwie osoby z 10 punktami otrzymały miejsce 1, osoba z 7 punktami miejsce 3; po korekcie wyniku kolejność i sumy zmieniły się na 10, 7, 7 z miejscami 1, 2, 2. API i bezpośrednie RPC nie zwróciły e-maili ani typów, a odczyt cudzego profilu i typu przez Data API został odrzucony. Pustą tabelę oraz późniejszy ranking 10/7 i własny wiersz potwierdzono w przeglądarce. Kompilacja i kontrola typów przeszły w kopii bez `.env`; lokalny doradca bezpieczeństwa i `trail check` nie zgłosiły problemów.

Ograniczenia: ranking jest dostępny wyłącznie zalogowanym; brak dodatkowego rozstrzygania remisów zgodnie z DEC-7. Migracja została zastosowana tylko lokalnie. Test nie obejmuje produkcyjnej poczty, danych ani wdrożenia. Przed publikacją nadal wymagane są rozstrzygnięcia z sekcji „Odbiór i publikacja”.

Udostępnić wyłącznie nick, sumę punktów i miejsce. Agregacja w bazie sumuje tylko rozliczone typy bez ujawniania ich wierszy; dostęp do funkcji lub widoku ograniczyć do uczestników. Funkcje uprzywilejowane trzymać w niewystawionym schemacie, z minimalnym prawem `EXECUTE`; serwer sprawdza sesję przed zwróceniem odpowiedzi. Miejsca wyznacza `rank()` po sumie punktów, co daje 1, 1, 3 przy remisie. Nie przechowywać kopii tabeli wymagającej ręcznej synchronizacji. Pusty stan pokazuje brak rozliczonych meczów; błąd ładowania pozwala ponowić i nie udaje aktualnych danych. Odbiór F05-KA1–KA5 obejmuje remis, aktualizację po korekcie i brak e-maili oraz cudzych typów w odpowiedzi.

## Interfejs i dostępność

- Przed implementacją nowych ekranów rozszerzyć `DESIGN.md` o formularze E1–E3 i E7, tabelę E6, blokadę typu, błędy zapisu i stany puste. Zachować granat `#142B3B`, limonkę `#B8F36B`, białe karty, skalę odstępów i typografię projektu.
- Tekst podstawowy ma co najmniej 16 px, kontrast WCAG AA, cel klikalny co najmniej 44×44 px i widoczny fokus. Walidacja wskazuje pole i zachowuje wpisane dane. Układ musi pozostać czytelny na węższym ekranie.
- Prototyp jest referencją widoków typowania, wyników i tabeli; jego kontrola nie zastępuje badania użyteczności z ludźmi.

## Odbiór i publikacja

Weryfikacja techniczna Fazy C została wykonana lokalnie 28.11.2026; wyniki F00–F05, N1–N5 i ograniczenia są w `docs/odbior-faza-c.md`. Dodatkowa próba odtworzyła fikcyjne dane aplikacji i Auth oraz ranking w osobnej lokalnej bazie, lecz nie cały stos i granty Supabase; szczegóły są w `docs/kopie-i-odtwarzanie.md`. Właściciel nadal przegląda wynik przed uznaniem MVP za gotowe. Publikacja i prawdziwe dane pozostają wstrzymane do decyzji i działań z punktu 3 poniżej.

1. Po każdej karcie agent podaje właścicielowi listę zmienionych plików, sprawdzonych kryteriów i ograniczeń. Uruchamia testy wymagane przez kartę na fikcyjnych danych. Przed commitem uruchamia `trail check`; learning proponuje tylko w sytuacjach opisanych w `AGENTS.md`.
2. Faza C sprawdza każdą kartę i N1–N5: bezpośrednie żądania dwóch fikcyjnych kont i `anon`, współbieżność przydziału ról, granicę czasu meczu, transakcyjną korektę wyniku, brak ujawnienia danych w odpowiedziach i logach, działanie klawiaturą oraz wąski ekran. Właściciel przegląda wynik przed uznaniem MVP za gotowe.
3. Przed publikacją właściciel ustala budżet, okres przechowywania i bezpieczną ścieżkę usunięcia według DEC-10, potwierdza region i aktualne warunki usług, konfiguruje odrębne sekrety, pocztę Auth, informację o danych oraz kopie i próbę odtworzenia. Rzeczywiste konta można dopuścić dopiero po tej kontroli.

## Źródła techniczne do ponownego sprawdzenia przy budowie

- [Supabase: zabezpieczanie Data API](https://supabase.com/docs/guides/api/securing-your-api), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [lista produkcyjna](https://supabase.com/docs/guides/security/production-checklist).
- [Vercel: region funkcji](https://vercel.com/docs/functions/configuring-functions/region). Wersje pakietów przypiąć i zachować plik lock. Przed implementacją sprawdzić aktualną dokumentację i zmiany usług.

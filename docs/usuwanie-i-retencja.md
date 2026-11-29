# Usuwanie kont i retencja danych

**Status:** procedura robocza po lokalnej i hostowanej próbie w osobnym projekcie przedprodukcyjnym na fikcyjnych danych, 29.11.2026. Nie uruchamiać jej na prawdziwych kontach, dopóki właściciel nie zamknie warunków operacyjnych poniżej.

## Zasady i warunki uruchomienia

- DEC-10: usunięcie konta usuwa jego typy i przelicza tabelę.
- DEC-13: dane ligi i konta przechowuje się przez miesiąc po zakończeniu ligi, jeśli nie dochodzą nowe spotkania.
- DEC-14: użytkownik może usunąć własne konto; administrator może usunąć nieaktywne konto. Ekrany tych operacji są poza MVP, więc przed dopuszczeniem prawdziwych kont potrzebna jest obsługiwana przez właściciela, bezpieczna ścieżka zgłoszenia i wykonania usunięcia.
- DEC-15: administrator zapisuje datę końca ligi w polu `ends_on` podczas definiowania edycji. Od tej daty liczy miesiąc retencji. Usunięcie wymaga dodatkowo rozliczenia wszystkich meczów i potwierdzenia, że nie dodano kolejnych spotkań; nowy mecz wstrzymuje operację, dopóki te warunki nie są ponownie spełnione.
- DEC-16: konto jest nieaktywne po 90 dniach bez udanego logowania. Dla konta, które nigdy się nie zalogowało, okres liczy się od jego utworzenia. Ta definicja uprawnia administratora do rozpatrzenia usunięcia, ale nie uruchamia automatycznego kasowania.

Data końca jest już zapisywana przy tworzeniu edycji w `public.championships.ends_on`; nie potrzeba osobnego pola ani ekranu. Przed dopuszczeniem prawdziwych kont właściciel musi jeszcze określić, jak operator sprawdza brak nowych spotkań, ostatnie udane logowanie oraz okres przechowywania kopii zawierających usunięte dane. Sama data `ends_on` nie uprawnia do usunięcia, jeśli mecze nadal czekają na wyniki.

## Usunięcie pojedynczego konta

1. Właściciel weryfikuje uprawnienie do żądania i identyfikator konta w zaufanym panelu administracyjnym. Samego nicku nie traktuje jako potwierdzenia tożsamości. Dla usunięcia z powodu nieaktywności sprawdza 90 dni od ostatniego udanego logowania lub, przy jego braku, od utworzenia konta; nie zakłada nieaktywności na podstawie braku typów.
2. Przed wykonaniem identyfikuje projekt i środowisko, zapisuje wyłącznie niezbędny ślad operacyjny bez e-maila, hasła i treści typów oraz sprawdza, czy nie ma obiektów Storage należących do konta. Klucz serwisowy pozostaje poza repozytorium i przeglądarką.
3. Uprawniony operator usuwa wskazanego użytkownika przez Supabase Auth Admin API `deleteUser(id, false)` lub panel Authentication → Users. Nie usuwa samego profilu, ponieważ pozostawiłoby to aktywne konto Auth. W tym projekcie klucze obce z `public.profiles` i `public.predictions` do `auth.users` mają `ON DELETE CASCADE`.
4. Operator sprawdza, że konto Auth, profil i typy tego identyfikatora zniknęły, ponowne logowanie jest odrzucone, a tabela ligi przeliczyła się bez tego konta. W razie błędu nie oznacza żądania jako wykonanego.
5. Usunięcie konta usuwa sesje i tokeny odświeżania, lecz wydany wcześniej token dostępu może pozostać ważny do końca swojego okresu. Przed użyciem z prawdziwymi kontami właściciel sprawdza czas życia JWT i ścieżki dostępu wymagające natychmiastowej blokady. Kopie zapasowe i zewnętrzne logi wymagają osobnych zasad retencji.

Źródła techniczne: [zarządzanie użytkownikami Supabase](https://supabase.com/docs/guides/auth/managing-user-data), [Auth Admin `deleteUser`](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser).

## Usunięcie danych po zakończeniu ligi

1. Właściciel odczytuje datę `ends_on` zapisaną przy definiowaniu edycji i potwierdza, że minął od niej miesiąc, każdy mecz ma wynik końcowy i nie dodano kolejnych spotkań. Przed operacją wykonuje kopię zgodnie z `docs/kopie-i-odtwarzanie.md` oraz sprawdza, czy jej przechowywanie odpowiada ustalonej retencji.
2. Po udanej próbie w odrębnym środowisku przedprodukcyjnym właściciel zatwierdza środowisko i listę identyfikatorów do usunięcia. Operator sprawdza liczbę kont, typów, meczów, drużyn i edycji w tym środowisku, a następnie usuwa konta Auth przez uprawnioną ścieżkę administracyjną; nie opiera wyboru na samych nickach. Usunięć Auth nie da się wycofać w tej samej transakcji co danych ligi: po błędzie zatrzymać operację, porównać stan i wyjaśnić rozbieżność przed ponowieniem.
3. Po potwierdzeniu usunięcia kont operator ponownie liczy pozostałe rekordy i usuwa je w jednej transakcji, w kolejności: typy, mecze, drużyny, edycja. Klucze obce `RESTRICT` blokują odwrotną kolejność. Przed zatwierdzeniem porównuje liczbę usuniętych wierszy z aktualnym podglądem; niezgodność oznacza wycofanie transakcji i wyjaśnienie przyczyny.
4. Po operacji sprawdza brak kont, profili, typów i danych ligi w zakresie usuwanej edycji oraz pusty ranking. Rejestruje datę, środowisko, zakres i wynik bez danych osobowych. Procedurę najpierw przeprowadza na fikcyjnych danych w osobnym projekcie przedprodukcyjnym; próba lokalna poniżej nie zastępuje tego sprawdzenia.

## Wynik lokalnej próby

W drugim, odizolowanym lokalnym stosie Supabase utworzono pięć fikcyjnych kont oraz dwa rozliczone typy. Przed usunięciem ranking zawierał 5 i 2 punkty. Usunięcie jednego konta przez Auth Admin API usunęło jego profil i typ; ranking zawierał potem jedno konto z 2 punktami, a logowanie usuniętego konta zostało odrzucone. W wycofanej transakcji usunięcie typu, meczu, dwóch drużyn i edycji w podanej kolejności pozostawiło zero tych rekordów. Próba nie sprawdziła automatycznego wyznaczania terminu retencji, kryterium nieaktywności, kopii ani hostowanego środowiska.

## Wynik próby przedprodukcyjnej · 29.11.2026

W tej samej organizacji utworzono **nowy**, odrębny projekt Supabase `KanapowiEksperci-Preprod-Fikcyjne` w regionie `eu-central-1`, po potwierdzeniu przez dostawcę kosztu nowego projektu na poziomie 0 USD miesięcznie. Istniejącego projektu nie używano. W nowym projekcie zastosowano siedem migracji F00–F05. Tabele aplikacji mają włączone RLS; role `anon` i `authenticated` nie mają uprawnień do odczytu ani zmiany `app_private.admin_allocation`.

W transakcjach wycofanych po próbach utworzono fikcyjną edycję, drużyny i mecze. Sprawdzenie warunku retencji dawało odmowę przy meczu bez wyniku, dopuszczenie po upływie miesiąca od `ends_on` po wpisaniu wyniku wszystkich meczów oraz ponowną odmowę po dodaniu kolejnego nierozliczonego spotkania. Osobno sprawdzono usunięcie rozliczonego meczu, obu drużyn i edycji we właściwej kolejności. To były ręczne próby w bazie; aplikacja nie ma automatycznego zadania retencji ani dowodu, że od ostatniej kontroli nie dodano spotkań.

Próba utworzenia konta przez przycisk „Create new user” panelu Auth zakończyła się błędem i nie pozostawiła konta: migracja F01 wymaga `nick` w `raw_user_meta_data` już przy wstawieniu `auth.users`, a formularz panelu podaje tylko e-mail i hasło. Publiczne Auth API odrzuciło domenę `.test`; próba z fikcyjnym adresem w `example.com` napotkała limit wysyłki e-maili. Za zgodą właściciela wyłączono potwierdzanie e-maila **tylko w projekcie testowym**, utworzono konto przez Auth API z metadanymi `nick`, a następnie przywrócono potwierdzanie. Licznik przydziału ról ustawiono tymczasowo tak, aby jedyne konto próbne było obstawiaczem. Fikcyjny rozliczony typ miał 5 punktów i był widoczny w rankingu. Po usunięciu konta przez panel Auth potwierdzono zero kont Auth, profili, typów i wierszy rankingu. Pozostałe dane fikcyjnej ligi usunięto w kolejności: mecz, drużyny, edycja; licznik próbny przywrócono do zera. Końcowa kontrola wykazała zero kont, profili, typów, meczów, drużyn i edycji. Potwierdzanie e-maila jest ponownie włączone.

**Pozostałe ograniczenia:** nie sprawdzono ponownego logowania usuniętego konta w tej próbie, bo jednorazowego hasła nie zachowano. Nie sprawdzono 90 dni bez logowania, retencji kopii i logów ani produkcyjnej poczty Auth. Warunek braku nowych spotkań wymaga operacyjnej kontroli przed usunięciem prawdziwych danych. Późniejsza próba odtworzenia fikcyjnego konta i danych ligi do osobnego hostowanego projektu, w tym nowego logowania, jest opisana w `docs/kopie-i-odtwarzanie.md`. Historie migracji obu projektów testowych zostały wyrównane z lokalnymi plikami; przed przyszłym `db push` nadal sprawdzić bieżącą listę migracji.

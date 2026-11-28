# Usuwanie kont i retencja danych

**Status:** procedura robocza po lokalnej próbie na fikcyjnych danych, 29.11.2026. Nie uruchamiać jej na prawdziwych kontach, dopóki właściciel nie zamknie warunków poniżej i nie sprawdzi jej w osobnym środowisku przedprodukcyjnym.

## Zasady i warunki uruchomienia

- DEC-10: usunięcie konta usuwa jego typy i przelicza tabelę.
- DEC-13: dane ligi i konta przechowuje się przez miesiąc po zakończeniu ligi, jeśli nie dochodzą nowe spotkania.
- DEC-14: użytkownik może usunąć własne konto; administrator może usunąć nieaktywne konto. Ekrany tych operacji są poza MVP, więc przed dopuszczeniem prawdziwych kont potrzebna jest obsługiwana przez właściciela, bezpieczna ścieżka zgłoszenia i wykonania usunięcia.

Właściciel musi jeszcze określić, jakie zdarzenie oznacza koniec ligi, jak potwierdza brak kolejnych spotkań, kiedy konto jest nieaktywne oraz jak długo przechowuje się kopie zawierające usunięte dane. Bez tych ustaleń nie wyznaczać terminu automatycznego czyszczenia. Nie usuwać danych ligi, jeśli nadal są dodawane spotkania.

## Usunięcie pojedynczego konta

1. Właściciel weryfikuje uprawnienie do żądania i identyfikator konta w zaufanym panelu administracyjnym. Samego nicku nie traktuje jako potwierdzenia tożsamości. Dla usunięcia z powodu nieaktywności stosuje uprzednio zatwierdzone kryterium, a nie ocenę uznaniową.
2. Przed wykonaniem identyfikuje projekt i środowisko, zapisuje wyłącznie niezbędny ślad operacyjny bez e-maila, hasła i treści typów oraz sprawdza, czy nie ma obiektów Storage należących do konta. Klucz serwisowy pozostaje poza repozytorium i przeglądarką.
3. Uprawniony operator usuwa wskazanego użytkownika przez Supabase Auth Admin API `deleteUser(id, false)` lub panel Authentication → Users. Nie usuwa samego profilu, ponieważ pozostawiłoby to aktywne konto Auth. W tym projekcie klucze obce z `public.profiles` i `public.predictions` do `auth.users` mają `ON DELETE CASCADE`.
4. Operator sprawdza, że konto Auth, profil i typy tego identyfikatora zniknęły, ponowne logowanie jest odrzucone, a tabela ligi przeliczyła się bez tego konta. W razie błędu nie oznacza żądania jako wykonanego.
5. Usunięcie konta usuwa sesje i tokeny odświeżania, lecz wydany wcześniej token dostępu może pozostać ważny do końca swojego okresu. Przed użyciem z prawdziwymi kontami właściciel sprawdza czas życia JWT i ścieżki dostępu wymagające natychmiastowej blokady. Kopie zapasowe i zewnętrzne logi wymagają osobnych zasad retencji.

Źródła techniczne: [zarządzanie użytkownikami Supabase](https://supabase.com/docs/guides/auth/managing-user-data), [Auth Admin `deleteUser`](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser).

## Usunięcie danych po zakończeniu ligi

1. Właściciel potwierdza udokumentowany moment zakończenia ligi, upływ miesiąca i brak nowych spotkań. Przed operacją wykonuje kopię zgodnie z `docs/kopie-i-odtwarzanie.md` oraz sprawdza, czy jej przechowywanie odpowiada ustalonej retencji.
2. Po udanej próbie w odrębnym środowisku przedprodukcyjnym właściciel zatwierdza środowisko i listę identyfikatorów do usunięcia. Operator sprawdza liczbę kont, typów, meczów, drużyn i edycji w tym środowisku, a następnie usuwa konta Auth przez uprawnioną ścieżkę administracyjną; nie opiera wyboru na samych nickach. Usunięć Auth nie da się wycofać w tej samej transakcji co danych ligi: po błędzie zatrzymać operację, porównać stan i wyjaśnić rozbieżność przed ponowieniem.
3. Po potwierdzeniu usunięcia kont operator ponownie liczy pozostałe rekordy i usuwa je w jednej transakcji, w kolejności: typy, mecze, drużyny, edycja. Klucze obce `RESTRICT` blokują odwrotną kolejność. Przed zatwierdzeniem porównuje liczbę usuniętych wierszy z aktualnym podglądem; niezgodność oznacza wycofanie transakcji i wyjaśnienie przyczyny.
4. Po operacji sprawdza brak kont, profili, typów i danych ligi w zakresie usuwanej edycji oraz pusty ranking. Rejestruje datę, środowisko, zakres i wynik bez danych osobowych. Procedurę najpierw przeprowadza na fikcyjnych danych w osobnym projekcie przedprodukcyjnym; próba lokalna poniżej nie zastępuje tego sprawdzenia.

## Wynik lokalnej próby

W drugim, odizolowanym lokalnym stosie Supabase utworzono pięć fikcyjnych kont oraz dwa rozliczone typy. Przed usunięciem ranking zawierał 5 i 2 punkty. Usunięcie jednego konta przez Auth Admin API usunęło jego profil i typ; ranking zawierał potem jedno konto z 2 punktami, a logowanie usuniętego konta zostało odrzucone. W wycofanej transakcji usunięcie typu, meczu, dwóch drużyn i edycji w podanej kolejności pozostawiło zero tych rekordów. Próba nie sprawdziła automatycznego wyznaczania terminu retencji, kryterium nieaktywności, kopii ani hostowanego środowiska.

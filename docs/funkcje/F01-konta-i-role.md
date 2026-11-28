# F01 · Konta i role

**Status:** odebrane 28.11.2026 na lokalnych danych fikcyjnych · **Priorytet:** MVP-1 · **Złożoność:** wysoka → poziom Wysoki — logowanie, dane osobowe oraz autoryzacja administratora.
**Zależy od:** F00 · **Źródło:** odpowiedź właściciela, DEC-3, A1–A2, N1–N2.

## Do przeczytania

`AGENTS.md` · `docs/specyfikacja.md`: §§4, 6–8, 11–12 · `DESIGN.md`: formularze i komunikaty.

## Cel

Utworzyć konto obstawiacza i przydzielić administrację trzem pierwszym kontom.

## Zachowanie

Rejestracja zbiera unikalny nick, e-mail i hasło. Logowanie używa nicku i hasła. E-mail nie służy w MVP do resetu hasła. Usługa uwierzytelniania przechowuje sekret w postaci zabezpieczonej. Aplikacja przyznaje rolę administratora dokładnie trzem pierwszym kontom utworzonym zgodnie z atomową kolejnością w systemie; pozostałe są obstawiaczami. Interfejs nie pozwala użytkownikowi zmienić roli.

## Dane

Tworzy Konto: nick, e-mail, poświadczenie logowania i rola. Właścicielem jest konto; e-mail nie jest widoczny w tabeli.

## Kryteria akceptacji

- F01-KA1 [test, ręcznie]: Gdy rejestracja ma nick, prawidłowy e-mail i hasło, konto zostaje utworzone; puste pole lub nieprawidłowy e-mail pokazuje błąd i nie tworzy konta.
- F01-KA2 [test]: Gdy użytkownik próbuje zarejestrować zajęty nick lub e-mail, zapis jest odrzucony, a komunikat nie ujawnia danych innego konta.
- F01-KA3 [test]: Gdy pierwsze trzy konta kończą rejestrację, otrzymują rolę administratora; czwarte i kolejne otrzymują rolę obstawiacza, również przy równoległych rejestracjach.
- F01-KA4 [test]: Gdy obstawiacz próbuje zmienić własną rolę przez interfejs albo bezpośredni zapis, zmiana zostaje odrzucona.
- F01-KA5 [test]: Gdy konto A próbuje odczytać e-mail lub dane logowania konta B, żądanie jest odrzucone.
- F01-KA6 [ręcznie]: Po ponownym zalogowaniu nick i właściwa rola są zachowane. Nie ma funkcji resetu hasła w MVP.

## Błędy i przypadki brzegowe

Błąd rejestracji lub logowania pokazuje zwięzły komunikat bez e-maila, hasła ani szczegółów konta. Nieudana rejestracja nie tworzy częściowego konta. Nie wysyła się e-maili poza działaniem usługi logowania wymaganym do rejestracji; zachowanie weryfikacji e-mail rozstrzyga Faza A i może wymagać zmiany zakresu.

## Ochrona danych

Poziom P1. E-mail i nick widzi właściciel; publicznie wyświetlany jest wyłącznie nick. Testy dostępu wykonuje się na kontach fikcyjnych A i B. Usunięcie konta usuwa jego typy i przelicza tabelę (DEC-10); przed produkcją musi istnieć bezpieczna ścieżka usunięcia.

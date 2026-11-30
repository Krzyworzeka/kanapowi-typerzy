# F03 · Typowanie

**Status:** odebrane lokalnie 28.11.2026 na danych fikcyjnych · **Priorytet:** MVP-1 · **Złożoność:** wysoka → poziom Wysoki — zapis zależny od czasu rozpoczęcia, prywatność typów i wiele przypadków granicznych.
**Zależy od:** F01, F02 · **Źródło:** brief, prototyp, DEC-2, DEC-4–5, A3–A5, N1, N3–N4.

## Do przeczytania

`AGENTS.md` · `docs/specyfikacja.md`: §§4–9, 11 · `DESIGN.md`: pola wyniku i błędy · `prototyp/index.html`: `#typowanie`.

## Cel

Obstawiacz zapisuje lub zmienia swój typ do chwili rozpoczęcia meczu.

## Zachowanie

Ekran pokazuje terminarz pogrupowany według daty. Użytkownik wybiera dzień, widzi drużyny, godzinę i status. Dla każdego meczu przed rozpoczęciem wpisuje całkowitą liczbę goli gospodarzy i gości. Typ zapisuje się trwale po potwierdzeniu. Po rozpoczęciu pola są zablokowane. Typy innych osób nie są widoczne. Jeśli administrator skorygował mecz przed rozpoczęciem, wcześniejsze typy nie istnieją i obstawiacz wprowadza typ ponownie.

Po rozliczeniu karta tego samego meczu zestawia własny typ, wynik końcowy i własne punkty (DEC-19). Skrót do ostatniego rozliczonego meczu pomaga odnaleźć wcześniejszy dzień. Gdy mecz się rozpoczął, lecz wynik końcowy nie został wpisany, ekran wyjaśnia oczekiwanie na rozliczenie i nie pokazuje punktów.

## Kryteria akceptacji

- F03-KA1 [test, ręcznie]: Gdy zalogowany obstawiacz wpisze `2` i `1` dla meczu rozpoczynającego się później, typ zapisuje się i pozostaje po odświeżeniu.
- F03-KA2 [test]: Gdy jedno pole jest puste, zawiera `-1`, `1.5` lub tekst, typ nie zapisuje się; komunikat wskazuje nieprawidłowe pole, a wpisane wartości pozostają.
- F03-KA3 [test]: Gdy czas jest przed rozpoczęciem, obstawiacz może zmienić swój zapis; dokładnie w chwili rozpoczęcia oraz później zapis jest odrzucany także poza interfejsem.
- F03-KA4 [test]: Gdy konto A próbuje odczytać lub zmienić typ konta B, aplikacja odrzuca żądanie.
- F03-KA5 [test]: Gdy zapis nie powiedzie się z powodu braku połączenia, wpisane wartości pozostają w formularzu, pojawia się błąd, a komunikat sukcesu się nie pokazuje.
- F03-KA6 [ręcznie]: Gdy nie ma meczów w wybranym dniu, ekran pokazuje informację o pustym dniu lub niegotowym terminarzu.

## Błędy i przypadki brzegowe

Zapis typu nie jest automatycznie ponawiany. Przy podwójnym kliknięciu powstaje jeden aktualny typ dla pary obstawiacz–mecz. Serwer/baza sprawdza czas rozpoczęcia przy każdym zapisie; zegar przeglądarki nie jest źródłem uprawnień.

## Ochrona danych

Typ to prywatne dane obstawiającego do zakończenia meczu i rozliczenia. Odczyt oraz zapis wyłącznie dla właściciela; tabela pokazuje sumę punktów i nick, nie typy.

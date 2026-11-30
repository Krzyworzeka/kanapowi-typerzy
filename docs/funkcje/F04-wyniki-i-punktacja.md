# F04 · Wyniki i punktacja

**Status:** odebrano lokalnie 28.11.2026 · **Priorytet:** MVP-1 · **Złożoność:** wysoka → poziom Wysoki — korekta zapisanych danych wpływa na naliczenie punktów wielu kont.
**Zależy od:** F02, F03 · **Źródło:** brief, odpowiedź właściciela, DEC-2, DEC-5–6, A5, N4.

## Do przeczytania

`AGENTS.md` · `docs/specyfikacja.md`: §§4–8, 11 · `DESIGN.md`: statusy i błędy · `prototyp/index.html`: `#wynik` oraz `points()`.

## Cel

Administrator wpisuje końcowy wynik, po czym aplikacja rozlicza typy i pokazuje obstawiaczom ich punkty.

## Zachowanie

Administrator wybiera zakończony mecz i wpisuje gole obu drużyn po dogrywce, bez rzutów karnych. Wynik może później poprawić. Aplikacja przelicza wtedy wszystkie punkty tego meczu. Rozliczenie kategorii nie sumuje się: dokładny wynik daje 5; inaczej trafny zwycięzca 2; inaczej trafny remis 3; nietrafione rozstrzygnięcie 0. Obstawiający widzi końcowy wynik i własne punkty. Widok wyników pokazuje mecze nadchodzące, trwające i zakończone; MVP nie wymaga wpisywania wyniku na żywo.
Na stronie wyników obstawiacz widzi również własny zapisany typ (DEC-19); dla meczu bez wyniku otrzymuje komunikat odpowiedni do stanu meczu. Po rozliczeniu wynik i własne punkty są dostępne także na karcie meczu w „Twoich typach”. Typy innych osób pozostają niewidoczne.

## Kryteria akceptacji

- F04-KA1 [test]: Przy typie `2:1` i wyniku `2:1` aplikacja przyznaje 5 punktów.
- F04-KA2 [test]: Przy typie `3:1` i wyniku `2:0` aplikacja przyznaje 2 punkty; przy typie `1:1` i wyniku `2:2` przyznaje 3; przy typie `0:2` i wyniku `1:0` przyznaje 0.
- F04-KA3 [test, ręcznie]: Gdy administrator zapisze wynik dla zakończonego meczu, obstawiacz widzi wynik, swoje punkty i zmieniony status spotkania.
- F04-KA4 [test]: Gdy administrator poprawi wynik z `2:1` na `1:2`, punkty wszystkich obstawiaczy tego meczu aktualizują się według nowego wyniku.
- F04-KA5 [test]: Gdy administrator wpisze tekst, liczbę ujemną albo ułamek, zapis jest odrzucony i nie zmienia poprzedniego wyniku ani punktów.
- F04-KA6 [test]: Gdy obstawiacz próbuje wpisać lub poprawić wynik meczu, zapis zostaje odrzucony poza interfejsem.
- F04-KA7 [ręcznie]: Gdy administrator nie wprowadził wyniku, widok pokazuje status nadchodzący lub w toku i nie pokazuje punktów końcowych.

## Błędy i przypadki brzegowe

Wynik zapisuje się tylko po potwierdzeniu. Błąd zachowuje formularz i poprzedni zapis. Poprawienie wyniku uruchamia ponowne rozliczenie w tej samej operacji logicznej; nie może pozostać tabela z poprzednimi punktami. Wpis na żywo i karne są poza MVP.

## Ochrona danych

Wynik meczu jest publiczny; punkty danego typu widzi jego właściciel, a tabela pokazuje sumę. Rola administratora jest sprawdzana przy zapisie.

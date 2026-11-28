# F05 · Tabela ligi

**Status:** odebrano lokalnie 28.11.2026 · **Priorytet:** MVP-1 · **Złożoność:** średnia → poziom Średni — zestawia publiczne nicki i sumy wynikające z wielu rozliczeń.
**Zależy od:** F04 · **Źródło:** odpowiedź właściciela, DEC-7, A7–A8, W3.

## Do przeczytania

`AGENTS.md` · `docs/specyfikacja.md`: §§3–7, 11 · `DESIGN.md`: tabele i znaczniki · `prototyp/index.html`: `#kwalifikacje`.

## Cel

Obstawiacz sprawdza własną pozycję i sumę punktów w jednej wspólnej lidze.

## Zachowanie

Tabela pokazuje wszystkich obstawiaczy, publiczne nicki, sumę punktów i miejsce. Punkty są sumowane z rozliczonych typów. Przy remisie uczestnicy mają wspólne miejsce z pominięciem kolejnego numeru (np. 1, 1, 3). Nie stosuje się dodatkowego tie-breaku w MVP. Szczegółowe typy innych osób nie są wyświetlane.

## Kryteria akceptacji

- F05-KA1 [test, ręcznie]: Gdy dwa konta mają odpowiednio 10 i 7 punktów, tabela pokazuje ich w tej kolejności z prawidłowymi sumami.
- F05-KA2 [test]: Gdy dwa konta mają po 10 punktów, oba mają miejsce 1, a kolejna osoba miejsce 3.
- F05-KA3 [test]: Gdy wynik meczu zostaje poprawiony, tabela pokazuje zaktualizowane sumy i kolejność.
- F05-KA4 [test]: Gdy użytkownik przegląda tabelę, widzi nicki i sumy, ale nie e-maile ani cudze typy.
- F05-KA5 [ręcznie]: Gdy nie ma jeszcze rozliczonych meczów, tabela wyświetla pusty stan zamiast fikcyjnych punktów.

## Błędy i przypadki brzegowe

Jeśli tabela nie może się załadować, pokazuje komunikat i możliwość ponowienia; nie pokazuje nieaktualnych danych jako najnowszych. Pozycje sortują się malejąco według punktów.

## Ochrona danych

Nick i suma punktów są widoczne wszystkim uczestnikom ligi. E-mail i poszczególne typy pozostają prywatne.

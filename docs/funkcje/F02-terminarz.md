# F02 · Mistrzostwa, drużyny i terminarz

**Status:** odebrane lokalnie 28.11.2026 na danych fikcyjnych · **Priorytet:** MVP-1 · **Złożoność:** średnia → poziom Średni — formularze tworzą publiczne rekordy i walidują spójność terminarza.
**Zależy od:** F00, F01 · **Źródło:** odpowiedź właściciela, DEC-1, A4, A6.

## Do przeczytania

`AGENTS.md` · `docs/specyfikacja.md`: §§3–8, 11 · `DESIGN.md`: formularze, karty i komunikaty.

## Cel

Administrator przygotowuje jedną edycję mistrzostw, drużyny i mecze do typowania.

## Zachowanie

Administrator podaje nazwę, rok, dyscyplinę, zakres dat oraz nazwy drużyn. Następnie tworzy mecz, wybiera gospodarzy i gości z listy drużyn i ustawia datę oraz godzinę. Mistrzostwa w MVP są piłkarskie. Mecze można poprawić przed rozpoczęciem; taka korekta usuwa istniejące typy. Dodanie drużyn lub spotkań po zapisaniu jest dozwolone. Usuwanie spotkań nie jest dostępne.

## Kryteria akceptacji

- F02-KA1 [test, ręcznie]: Gdy administrator poda nazwę, rok, piłkę nożną i poprawny zakres dat, mistrzostwa zapisują się i są widoczne obstawiaczom.
- F02-KA2 [test]: Gdy zakres końca poprzedza początek, wymagane pole jest puste albo nazwa drużyny się powtarza, zapis zostaje odrzucony z komunikatem przy formularzu.
- F02-KA3 [test, ręcznie]: Gdy administrator wybierze dwie różne drużyny i przyszły czas w zakresie mistrzostw, mecz pojawia się w terminarzu we właściwym dniu i godzinie `Europe/Warsaw`.
- F02-KA4 [test]: Gdy administrator próbuje utworzyć mecz z tą samą drużyną po obu stronach albo z rozpoczęciem poza datami mistrzostw, mecz nie zostaje zapisany.
- F02-KA5 [test]: Gdy administrator poprawi drużyny lub czas przed rozpoczęciem meczu z istniejącymi typami, wszystkie typy tego meczu zostają usunięte; obstawiacze mogą wpisać je ponownie przed nowym rozpoczęciem.
- F02-KA6 [test]: Gdy obstawiacz próbuje utworzyć lub zmienić terminarz, zapis zostaje odrzucony także poza interfejsem.

## Błędy i przypadki brzegowe

Przy błędzie zapisu formularz zachowuje wpisane dane i wyświetla komunikat; brak połączenia nie pokazuje sukcesu. Korekta nie może zmienić rozpoczętego meczu; w takim przypadku administrator musi użyć procesu poprawy wyniku, jeśli dotyczy.

## Ochrona danych

Dane terminarza są publiczne i nieosobowe. Uprawnienie zapisu wymaga roli administratora po stronie serwera/bazy.

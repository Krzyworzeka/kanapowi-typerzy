# Brief prototypu: Liga typowania wyników meczów

## 1. Problem
Podczas poprzednich Mistrzostw Świata zespół chciał wspólnie typować wyniki meczów. Organizowanie zabawy w arkuszu Excel było trudne: ręczne zbieranie typów powodowało opóźnienia i błędy przy liczeniu punktów na podstawie wyników meczów. Uczestnicy wpisywali wyniki w różny sposób, przez co ich porównywanie po wprowadzeniu było trudne.

## 2. Użytkownik
Uczestnik prywatnej ligi, który przed meczami danego dnia chce na komputerze szybko podać swoje typy. Prowadzący ligi korzysta z pomocniczego ekranu wyłącznie po to, aby wprowadzić wynik meczu i umożliwić sprawdzenie rozliczenia typu.

## 3. Wartość
Uczestnik może w jednym miejscu wpisać przewidywane wyniki meczów, które jeszcze się nie rozpoczęły — także w kolejnych dniach, jeżeli zostały już wprowadzone do ligi. Nie może dodać ani zmienić typu po rozpoczęciu danego meczu, co wspiera uczciwość zabawy.

## 4. Zakres
Prototyp pokazuje jedną ścieżkę uczestnika na komputerze: wpisanie typów na nadchodzący dzień.

**Ekran 1 · Typowanie meczów:** uczestnik widzi wprowadzone mecze, pogrupowane według dni; jednego dnia może odbywać się więcej niż jeden mecz. Może wybrać kolejny dzień, jeżeli mecze zostały już wprowadzone do ligi. Przy każdym meczu, który jeszcze się nie rozpoczął, wpisuje przewidywany wynik gospodarzy i gości. Pole typu przyjmuje wyłącznie liczby; przy innej wartości pojawia się błąd. Mecz po godzinie rozpoczęcia nie jest dostępny do typowania.

**Ekran 2 · Wprowadzenie wyniku meczu:** prowadzący wpisuje końcowy, liczbowy wynik gospodarzy i gości dla zakończonego spotkania.

**Ekran 3 · Wynik i rozliczenie typu:** przy zakończonym spotkaniu uczestnik widzi jego wynik oraz punkty przyznane za swój typ.

**Dane w prototypie:** typ meczu: mecz (gospodarze, goście, dzień i godzina rozpoczęcia), przewidywany wynik gospodarzy, przewidywany wynik gości, końcowy wynik gospodarzy, końcowy wynik gości, przyznane punkty. Fikcyjne typy mają te same pola.

**Poza prototypem:** tworzenie prywatnej ligi, zapraszanie uczestników linkiem lub kodem, dołączanie do ligi, panel organizatora do wprowadzania meczów i ich godzin rozpoczęcia, ranking ligi, podgląd typów innych uczestników, przypomnienia, odznaki i wyróżnienia, integracja z zewnętrznym API wyników, płatności i nagrody, zakłady poboczne oraz aplikacja mobilna.

## 5. Co testujemy
**Założenie o użyteczności:** uczestnik bez podpowiedzi wpisze liczbowe typy dla dostępnych meczów, rozpozna komunikat o błędzie dla wartości innej niż liczba i rozpozna, że nie może typować meczu po jego rozpoczęciu. Nie potwierdzi się, jeśli uczestnik może wpisać nieliczbowy wynik spotkania bez komunikatu o błędzie.

**Założenie o technologii:** plik HTML na fikcyjnych danych umożliwi prowadzącemu wpisanie wyniku zakończonego spotkania, a następnie pokaże uczestnikowi wynik meczu i punkty prawidłowo przyznane za jego typ. Nie potwierdzi się, jeśli po wpisaniu wyniku meczu punkty za typ nie zostaną przypisane prawidłowo.

**Zasady punktacji:** za dokładnie wytypowany wynik, także dokładny remis, uczestnik otrzymuje 5 punktów. Za właściwie wskazanego zwycięzcę przy niedokładnym wyniku otrzymuje 2 punkty. Za prawidłowo wytypowany remis przy niedokładnym wyniku otrzymuje 3 punkty. Za nietrafiony wynik i rozstrzygnięcie otrzymuje 0 punktów. Punkty z tych kategorii nie sumują się.

## Samokontrola

| Nr | Kryterium | Wynik |
|---|---|---|
| 1 | Problem opisany konkretnym zdarzeniem, nie ogólnikiem | ✅ |
| 2 | Użytkownik nazwany rolą i sytuacją | ✅ |
| 3 | Wartość mówi, co się zmieni, zamiast wyliczać funkcje | ✅ |
| 4 | Zakres to ekrany i kroki jednej ścieżki | ✅ |
| 5 | Brief wprost wymienia, co zostaje poza prototypem | ✅ |
| 6 | Dwa założenia, każde z warunkiem niepotwierdzenia | ✅ |
| 7 | Brak prawdziwych danych osób, klientów i firm | ✅ |
| 9 | Brief mieści się na dwóch stronach | ✅ |
| D1 | Dane w prototypie: jeden obiekt, tylko pola z ekranów ścieżki | ✅ |
| D2 | Pytania do specyfikacji (jeśli są): każde ma źródło odpowiedzi i żadne nie blokuje ścieżki prototypu | nie dotyczy |

Przegląd danych: nie wskazano danych do zastąpienia.

Pierwszy ekran pokazuje uczestnikowi wyłącznie mecze z wybranego dnia, które jeszcze się nie rozpoczęły, oraz pola na dwa przewidywane wyniki przy każdym z nich.

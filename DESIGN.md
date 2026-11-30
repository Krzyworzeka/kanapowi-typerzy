Wersja 1 — kierunek przyjęty na etapie prototypu, do dalszego rozwijania

# Kierunek wizualny

Interfejs prywatnej ligi sportowej: czytelny, rzeczowy i lekko dynamiczny. Ciemny granat buduje zaufanie, a limonkowa zieleń wyróżnia najważniejsze akcje.

## Kolory
- Główny: #142B3B
- Akcentowy: #B8F36B
- Tło: #F3F6F2
- Powierzchnie: #FFFFFF
- Tekst podstawowy: #17232B
- Tekst pomocniczy: #52616A
- Sukces: #18794E
- Ostrzeżenie: #8A5700
- Błąd: #B42318

## Typografia
- Systemowy stos: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif.
- Nagłówki: 32 px / 24 px / 18 px, mocny krój.
- Tekst podstawowy: 16 px; etykiety i pomocniczy 14 px.

## Odstępy i kształty
- Skala odstępów: 4, 8, 12, 16, 24, 32, 48 px.
- Promienie: 10 px dla pól i kart, 999 px dla znaczników.

## Komponenty i ton
- Przyciski: ciemny granat z jasnym tekstem; główna akcja limonkowa z ciemnym tekstem.
- Pola: białe, wyraźna obwódka i widoczny focus.
- Karty: białe powierzchnie z subtelną obwódką.
- Nawigacja: prosta, zakotwiczona w górnym pasku.
- Komunikaty: krótkie, konkretne i życzliwe; bez żargonu.

## E1 · Konto i logowanie

- Rejestracja ma pola nick, e-mail i hasło; logowanie ma pola nick i hasło. E-mail przy rejestracji jest opisany jako wymagany przez usługę logowania, ale nie jest publiczny. Rola nie jest polem formularza.
- Formularz mieści się w białej karcie na jasnym tle. Główna akcja używa limonkowego przycisku, a przełączanie między rejestracją i logowaniem jest prostym odnośnikiem. Na wąskim ekranie karta zajmuje dostępną szerokość bez przewijania poziomego.
- Etykiety są widoczne nad polami, tekst wejściowy ma co najmniej 16 px, przyciski mają co najmniej 44 px wysokości, a fokus jest wyraźny. Błąd walidacji pojawia się przy odpowiednim polu i nie usuwa wpisanych wartości.
- Błąd logowania i konflikt danych konta mają neutralne komunikaty, bez e-maila, nicku innego konta i szczegółów technicznych. Podczas zapisu przycisk pokazuje trwającą operację; sukces dopiero po potwierdzeniu przez serwer. Brak sieci pozwala ponowić bez ponownego wpisywania danych.
- Po zalogowaniu własny nick i rola są widoczne w karcie konta. E-mail i hasło nie są tam wyświetlane. Wylogowanie jest osobną, czytelną akcją. Reset hasła pozostaje poza MVP.

## E2–E3 · Mistrzostwa i terminarz

- Zalogowani widzą nazwę i daty edycji oraz listę meczów uporządkowaną według czasu w strefie `Europe/Warsaw`. Pusty terminarz wyjaśnia, że mecze nie zostały jeszcze dodane.
- Administrator widzi osobne białe karty: utworzenie mistrzostw, dodanie drużyny i dodanie meczu. Po utworzeniu jednej edycji formularz mistrzostw znika; drużyny i spotkania można dodawać dalej.
- Mecz wybiera gospodarzy i gości z listy drużyn oraz lokalną datę i godzinę. Korekta otwiera formularz z wartościami meczu i ostrzeżeniem, że istniejące typy zostaną usunięte. Nie ma przycisku usuwania meczu.
- Błędy są przy polach lub formularzu, nie czyszczą wpisanych wartości. Podczas zapisu akcja jest nieaktywna; sukces i odświeżony terminarz pojawiają się dopiero po odpowiedzi serwera. Nieistniejące i podwójne godziny zmiany czasu wymagają wybrania innej godziny.
- Formularze i listy składają się w jedną kolumnę na wąskim ekranie. Pola i przyciski mają co najmniej 44 px wysokości, widoczny fokus i tekst co najmniej 16 px.

## E4 · Typowanie meczów

- Widok „Twoje typy” pokazuje wybrany dzień w polskiej strefie czasu oraz mecze tego dnia. Nawigacja dnia jest widoczna, a pusty dzień i niegotowy terminarz mają osobne komunikaty.
- Przy otwartym meczu są dwa podpisane pola na gole gospodarzy i gości oraz osobny przycisk zapisu. Widać wyłącznie własny zapis; po rozpoczęciu meczu pola i zapis są zablokowane.
- Na karcie meczu po rozliczeniu widnieją obok siebie znaczeniowo: „Twój typ”, „Wynik końcowy” i „Twoje punkty”. Przycisk „Ostatni rozliczony mecz” przenosi do odpowiedniego dnia. Po rozpoczęciu, lecz przed wpisaniem wyniku końcowego, karta wyjaśnia oczekiwanie na rozliczenie; punktów nie pokazuje.
- Nieprawidłowa liczba wskazuje odpowiednie pole. Błąd sieci i odrzucenie zapisu pozostawiają wartości, nie pokazują sukcesu i pozwalają ręcznie ponowić. Przycisk jest nieaktywny podczas żądania, aby podwójne kliknięcie nie tworzyło dwóch operacji.
- Typografia, białe karty, granat, limonka i widoczny fokus pozostają zgodne z E1–E3. Na wąskim ekranie pola i akcja układają się pionowo, bez przewijania poziomego.

## E5 i E7 · Wyniki i wpisanie wyniku

- Wyniki są listą białych kart spotkań z datą w strefie `Europe/Warsaw` i czytelnym statusem: nadchodzący, w toku albo zakończony. Przy braku wyniku nie pokazuje się punktów końcowych ani wyniku na żywo.
- Po rozliczeniu karta pokazuje końcowy wynik i wyłącznie punkty własnego typu. Brak własnego typu jest osobnym komunikatem; nie ujawnia typów innych osób.
- Karta wyników pokazuje również „Twój typ”, jeśli został zapisany. Dla meczu nierozliczonego odróżnia przyszłe spotkanie od oczekiwania na wpisanie wyniku przez administratora.
- Administrator po rozpoczęciu meczu widzi dwa podpisane pola goli i przycisk „Zapisz wynik” lub „Popraw wynik”. Poprzedni wynik pozostaje widoczny do potwierdzenia zapisu. Błąd przy polu lub formularzu zachowuje wpisane wartości i umożliwia ponowienie.
- Przyciski i pola mają co najmniej 44 px wysokości, wyraźny fokus i tekst co najmniej 16 px. Na wąskim ekranie pola układają się pionowo, bez przewijania poziomego.

## E6 · Tabela ligi

- Biała karta pokazuje tabelę z trzema kolumnami: miejsce, nick, suma punktów. Wiersze są uporządkowane malejąco według punktów; osoby z równą sumą mają wspólne miejsce. Własny wiersz ma subtelny limonkowy znacznik bez zmiany punktacji.
- Przed pierwszym rozliczeniem widok wyjaśnia, że tabela jest pusta. Błąd ładowania pokazuje przycisk „Ponów”; nie przedstawia poprzednich danych jako aktualnych.
- Na wąskim ekranie tabela pozostaje czytelna, z zawijaniem długich nicków i bez przewijania całej strony w poziomie. Nagłówki kolumn są jawne, a tekst ma co najmniej 16 px.

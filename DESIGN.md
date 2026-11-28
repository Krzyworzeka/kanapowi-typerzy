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

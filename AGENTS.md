# Zasady pracy agentów

- Przed zmianą przeczytaj właściwą kartę w `docs/funkcje/`, odpowiednie sekcje `docs/specyfikacja.md`, `DESIGN.md` i część `docs/plan.md` dotyczącą karty.
- Pracuj wyłącznie na fikcyjnych kontach i danych. Nie używaj prawdziwych e-maili, haseł, typów ani wyników.
- Nie odczytuj, nie wypisuj ani nie zmieniaj `.env`, produkcyjnych kluczy, połączeń ani danych. Sekrety pozostają poza repozytorium; `.env.example` zawiera wyłącznie nazwy zmiennych.
- Egzekwuj uprawnienia na serwerze lub w bazie, nie tylko przez ukrywanie interfejsu. Użytkownik nie może sam nadać sobie roli ani zmienić cudzych danych.
- Typy są prywatne. Publiczna tabela pokazuje wyłącznie nick i sumę punktów. Nie umieszczaj danych osobowych w adresach URL, logach ani komunikatach błędów.
- Używaj usługi uwierzytelniania; nie twórz własnego mechanizmu przechowywania haseł.
- Zachowuj zasady `DESIGN.md`; nie zmieniaj zakresu ani kryteriów karty bez aktualizacji specyfikacji.
- Zmiany danych wynikowych muszą być walidowane po stronie serwera/bazy. Czas rozpoczęcia meczu nie może być zaufany z przeglądarki.
- Po pracy opisz zmienione pliki, kryteria sprawdzone i ograniczenia. Nie uruchamiaj testów, chyba że karta lub właściciel ich wymaga.

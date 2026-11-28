# F00 · Fundament i zabezpieczenia

**Status:** zrobione i odebrane 28.11.2026 · **Priorytet:** MVP-1 · **Złożoność:** wysoka → poziom Wysoki — ustanawia środowiska, dostęp i granice bezpieczeństwa dla wszystkich danych kont.
**Zależy od:** — · **Źródło:** specyfikacja §§7–8, A1–A7, N1–N5.

## Do przeczytania

`AGENTS.md` · `docs/specyfikacja.md`: §§6–9, 11–13 · `DESIGN.md`: formularze i komunikaty.

## Cel

Zapewnić wspólny fundament do bezpiecznej pracy nad aplikacją z fikcyjnymi danymi.

## Zachowanie i dane

Plan techniczny wybiera stos, sposób środowisk testowych i produkcyjnych oraz migracji danych. Środowisko developerskie zawiera wyłącznie fikcyjne konta i mecze. Właściciel konfiguruje osobno produkcję. Klucze i hasła nie trafiają do repozytorium ani logów; agent nie dostaje dostępu do produkcyjnej bazy.

## Kryteria akceptacji

- F00-KA1 [test, ręcznie]: Gdy agent uruchamia projekt lokalnie, korzysta z odrębnego środowiska testowego i fikcyjnych kont; ustawienia produkcyjne nie są wymagane.
- F00-KA2 [test]: Gdy repozytorium i logi są sprawdzane, nie zawierają haseł, kluczy ani e-maili fikcyjnych kont w treści logów.
- F00-KA3 [ręcznie]: Właściciel może wskazać, gdzie konfiguruje się sekrety oraz jak powstaje kopia i jak ją odtworzyć, bez ujawniania wartości agentowi.
- F00-KA4 [test]: Testy automatyczne nie wysyłają wiadomości do prawdziwych osób i nie łączą się z produkcyjną bazą.

## Błędy i przypadki brzegowe

Brak wymaganej konfiguracji oznacza bezpieczne zatrzymanie funkcji, nie użycie produkcyjnych wartości domyślnych. Błędy nie zawierają sekretów ani danych osobowych.

## Ochrona danych

Poziom P1. Dane i testy fikcyjne. Bez dostępu agenta do produkcyjnych sekretów. Faza A wskazuje konkretne mechanizmy zgodne z wybraną technologią.

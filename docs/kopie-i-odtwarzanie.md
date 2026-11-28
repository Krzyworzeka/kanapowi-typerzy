# Kopie i odtwarzanie danych

Ta procedura dotyczy **wyłącznie lokalnej bazy i fikcyjnych danych testowych**. Nie używaj jej z projektem produkcyjnym podczas budowy aplikacji. Pliki kopii zapisuj poza repozytorium; nie umieszczaj w nich prawdziwych danych ani sekretów.

1. Sprawdź wersję i pomoc aktualnego CLI: `supabase --version`, `supabase db dump --help`. W CLI v3 polecenie bez `--remote` dotyczy lokalnego stosu.
2. Uruchom lokalny stos i zastosuj migracje. Zapisz kopię danych poleceniem `supabase db dump --data-only --file <ścieżka-poza-repozytorium>`. Jeśli w przyszłości dane obejmą inne schematy niż domyślny, wskaż je jawnie przez `--schema` i sprawdź zawartość kopii bez ujawniania danych agentowi.
3. Do próby odtworzenia przygotuj **nową, pustą lokalną bazę testową**. Zastosuj do niej te same migracje, następnie przywróć skrypt SQL przez `psql -f <ścieżka-kopii>` przy użyciu połączenia przechowywanego poza repozytorium. Sprawdź liczby rekordów i relacje na danych fikcyjnych. Nie odtwarzaj kopii na istniejącej bazie.
4. Zapisz datę próby, zakres danych i wynik bez wartości połączeń, e-maili i typów. Migracje odtwarzają strukturę, a kopia danych jest osobnym artefaktem.

Przed produkcją właściciel wybiera plan kopii, okres przechowywania i procedurę odtwarzania. Supabase Free nie zapewnia automatycznych kopii; [dokumentacja Supabase](https://supabase.com/docs/guides/platform/backups) zaleca regularny eksport logiczny i kopie poza usługą. Odtworzenie danych Auth oraz zależności między schematami wymaga osobnej próby na projekcie testowym przed przyjęciem prawdziwych kont.

**Próba F00, 28.11.2026:** w wydzielonym lokalnym schemacie zapisano jeden fikcyjny rekord, wykonano `db dump --data-only --schema f00_probe`, odtworzono skrypt w nowej pustej lokalnej bazie i potwierdzono jeden zgodny rekord. Próbna baza, schemat i plik kopii zostały usunięte. Ta próba sprawdza mechanikę kopii danych; nie potwierdza jeszcze odtwarzania przyszłych tabel aplikacji ani użytkowników Auth.

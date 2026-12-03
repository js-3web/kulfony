# KULFONY – Wielka Wyprawa

Gra w stylu klasycznych RPG z Game Boya dla Franka i Tymka. Punkty za prawdziwe obowiązki domowe zatwierdza tata.

**Zagraj:** https://js-3web.github.io/kulfony/

## Pliki
| Plik | Co robi |
|---|---|
| `index.html` | cała gra: grafika, mapy, walki, muzyka, ekran obowiązków |
| `online.js` | komunikacja z bazą Supabase (logowanie, zapis, obowiązki, prezenty) |
| `admin.js` | panel taty (otwiera się po zalogowaniu jako TATA) |
| `swiat2.js` | paczka świata nr 2: Szepczący Las, Wierzbno, Ścieżka 3, Iskrzyce, 13 nowych Kulfonów |
| `config.js` | adres bazy i klucz publiczny (publiczny z założenia – zabezpieczenia są w bazie) |
| `supabase.js` | biblioteka supabase-js 2.119.2 (kopia lokalna, bez zależności od zewnętrznych serwerów) |
| `supabase/schema.sql` | opis bazy danych i reguł bezpieczeństwa (RLS) z komentarzami |

## Jak to działa
1. Chłopiec loguje się w grze → START → OBOWIĄZKI → zgłasza wykonane zadanie (punkty szare).
2. Tata loguje się jako TATA → panel → „Zaliczone”.
3. W grze od razu pojawia się bonus. Przy ≥80% punktów w tygodniu – duża nagroda i 5 minut telefonu.

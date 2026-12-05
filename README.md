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
| `swiat3.js` | paczka świata nr 3: wnętrza domów, Kulfocentra, sale liderów, Jaskinia Echa, Stara Elektrownia, 7 Kulfonów |
| `swiat4.js` | paczka świata nr 4: Mroźna Przełęcz, Szronowo, Mglisty Las, Mglisko, Wieża Duchów, typy LODOWY i DUCH, 13 Kulfonów |
| `swiat5.js` | paczka świata nr 5: Wulkaniczne Zbocze, Żarowo, Wnętrze Wulkanu, Dzika Puszcza, Zielonogaj, Podniebny Szlak, Orłowo, 14 Kulfonów |
| `swiat6.js` | paczka świata nr 6 (finał): Droga Zwycięstwa, Kulfonowa Liga (Elitarna Czwórka + mistrz USZATEK z mega-KULFONIDASEM), napisy końcowe, Dolina Mistrzów, Grota Pradawnych, 41 Kulfonów (razem 100), keyboard w domu, PANI PRZYPOMINAJKA |
| `swiat7.js` | paczka świata nr 7: Droga do Radzyniowa, Radzyniowo (dom babci Danusi, warsztat wujka Jacka), ukryte przejście, Podziemia, Legowisko Pysiulca (legenda #101) |
| `duo.js` | drużyna braci i walki 2 na 2 przez internet |
| `config.js` | adres bazy i klucz publiczny (publiczny z założenia – zabezpieczenia są w bazie) |
| `supabase.js` | biblioteka supabase-js 2.119.2 (kopia lokalna, bez zależności od zewnętrznych serwerów) |
| `tests/` | testy bez internetu: walidator map, cykl obowiązku na podstawionej bazie (opis w `tests/README.md`) |
| `supabase/schema.sql` | opis bazy danych i reguł bezpieczeństwa (RLS) z komentarzami |

## Jak to działa
1. Chłopiec loguje się w grze → przycisk **OBOWIĄZKI** pod ekranem gry (albo klawisz **O**, albo START → OBOWIĄZKI) → zgłasza wykonane zadanie (punkty szare).
2. Tata loguje się jako TATA → panel → „Zaliczone”.
3. W grze od razu pojawia się bonus. Przy ≥80% punktów w tygodniu – duża nagroda i 5 minut telefonu.

## Gra wspólna (od wersji 0.4)
- Bracia widzą się na mapie (podpis nad głową), mogą do siebie pomachać, dać przedmiot lub Kulfona (podejdź i naciśnij A).
- Czat pod ekranem gry: klawisz **T** – pisz, **Enter** – wyślij, **Esc** – wróć do gry.
- Tata: panel → „Wejdź do świata (niewidzialny)”. Klawisze: **1/2** – patrz oczami syna, **0** – swobodny lot, **N** – następna mapa, **U** – ujawnij/ukryj się, **T** – czat, **P** – powrót do panelu.
- Gdy tata jest widoczny, synowie mogą podejść i wyzwać go do walki z SUPERKULFONAMI (przegrana nic nie kosztuje).

## Drużyna i walki 2 na 2 (od wersji 0.5)
Podejdź do brata → A → ZAPROŚ DO DRUŻYNY. Gdy jesteście blisko siebie (do 8 kroków) na tej samej mapie i nic nie robicie,
trawa i jaskinie wypuszczają DWA dzikie Kulfony naraz. Każdy steruje swoim Kulfonem; złapany Kulfon trafia do tego, kto rzucił kulę.

## Tryb boga taty (klawisz G w świecie)
TELEPORT (do mapy albo do syna) • PRZEZ ŚCIANY • DLA SYNA: przywołaj do mnie, ulecz drużynę, ześlij dzikiego Kulfona
(dowolny gatunek i poziom), ześlij walkę z tatą, daj Superkule • WYDARZENIA: 2× doświadczenie lub deszcz rzadkich Kulfonów na 30 minut.

## Finał i dodatki (wersja 0.8)
- **Brama Ligi** w Orłowie otwiera się po 8 odznakach (porozmawiaj ze STRAŻNIKIEM).
- **Kulfonowa Liga**: 4 walki z Elitarną Czwórką i walka z mistrzem USZATKIEM, bez leczenia po drodze. Przegrana = start od pierwszego pokoju. KULFONIDAS mistrza megaewoluuje w walce. Po wygranej: Sala Sław, napisy końcowe, scena w domu z mamą i tatą, wiadomość na czacie.
- **Po zakończeniu**: Dolina Mistrzów i Grota Pradawnych (legendy GAJOWIEC, TSUNAMOR i dziki KULFONIDAS #100), rewanż w Lidze z silniejszymi drużynami (+8 poziomów).
- **Kulfodex 100/100**: asystentka w laboratorium daje nagrody aż do 100, a przy 30 złapanych – dwa startery, których gracz nie wybrał.
- **PANI PRZYPOMINAJKA** w każdym Kulfocentrum (za ladą po prawej) uczy zapomnianych i nowych ruchów.
- **Keyboard** w domu: podejdź i naciśnij A, graj klawiszami 1–0, strzałki góra/dół zmieniają melodię (gama, „Wlazł kotek”, „Oda do radości”).
- **CHRUMCIAS** (pupil Tymka): chodzi krok w krok, nie walczy. Na dworze: odwróć się do niego i naciśnij A albo START → CHRUMCIAS → „PRZYTUL CHRUMASA” (30% PŻ dla wszystkich, co 15 min). Komu przysługuje: `PET_OWNERS` w `index.html`.
- **MILUCH** (peleryna Franka): klawisz L albo START → MILUCH (30% PŻ dla wszystkich, co 15 min; peleryna łopocze 15 s). Komu przysługuje: `CAPE_OWNERS` w `index.html`.
- Nowe przedmioty w sklepie: HIPERMIKSTURA (od 6 odznak), ULTRAKULA (od 6), OŻYWIACZ (od 7).

## Wersja 0.9 – Radzyniowo i mapa świata
- **MAPA** w menu START: cały świat (układ liczony automatycznie z połączeń map), czerwona kropka = gracz, niebieska = brat. A – przybliżenie, B – zamknij. Z budynków i jaskiń pokazuje wejście na zewnątrz.
- **Radzyniowo** – na wschód od Kulfonowa (drogą w prawo). **Babcia Danusia** leczy Kulfony pierogami i zapamiętuje to miejsce jako punkt powrotu; przy pierwszej wizycie daje prezent.
- **Warsztat wujka Jacka** (za domem babci): ukryte przejście. Podpowiedź: „w kącie, gdzie zawsze wieje” – szafa w prawym górnym rogu. Odsuń ją (A na szafie) → schody → Podziemia (dzikie Kulfony 30–38) → Legowisko.
- **PYSIULEC** (#101, Lv 50): stary pies, który po pierwszej rundzie walki megaewoluuje w **WILKOŁAKA-PYSIOŁAKA**. Po złapaniu (i po każdej walce) wraca do postaci psa; w drużynie gracza też megaewoluuje w walce. To samo dotyczy KULFONIDASA złapanego przez gracza.
- Kulfodex liczy teraz 101 Kulfonów.

## Wersja 0.9.1 – obowiązki na wierzchu
Do 5.12 chłopcy nie zgłosili ani jednego obowiązku. Logi bazy pokazały, że ekran OBOWIĄZKI w ogóle nie był otwierany – to nie był błąd, tylko schowana funkcja.
- **Przycisk OBOWIĄZKI pod ekranem gry** (klikany myszką): pokazuje „zgłoszone x/4” i pulsuje, dopóki coś zostało; zielony, gdy wszystko zgłoszone.
- **Klawisz O** otwiera obowiązki prosto ze świata.
- **Przypomnienie** po zalogowaniu i co 20 minut gry (tylko gdy coś zostało), z wyborem ZGŁOŚ TERAZ / PÓŹNIEJ.
- Chłopiec w Kulfonowie nie mówi już, że obowiązki będą „w następnej wersji”.
- **Większy bonus** za potwierdzony obowiązek: 1 SUPERKULA i 100 KD (wcześniej 1 KULFOKULA, której chłopcy już nie używali).
- Format zapisu bez zmian, baza bez zmian.

## Wersja 0.10 – tata gra swoją postacią, drużyna z tatą
- **Tata gra jak zwykły gracz**: w panelu przycisk „Graj swoją postacią” albo w świecie G → GRAJ SWOJĄ POSTACIĄ. Pierwszy raz zaczyna się nowa gra (intro profesora), potem gra wczytuje się z chmury. Zapis taty to osobny wiersz w tabeli `saves` (jego id) – zapisy chłopców nie są ruszane.
- W trybie gry: **G** – tryb boga z opcjami **DODAJ KULFONA** (dowolny gatunek i poziom, do drużyny albo SKRZYNKI) i **ULECZ MOJE KULFONY**, **U** – zapis i powrót do niewidzialnego podglądu, **P** – zapis i powrót do panelu. Swoje Kulfony tata ogląda jak chłopcy: START → KULFONY / KULFODEX, SKRZYNKA w Kulfocentrum.
- **Drużyna z tatą**: syn podchodzi do grającego taty → A → ZAPROŚ DO DRUŻYNY (albo tata zaprasza syna). Można być tylko w jednej drużynie naraz – dołączenie taty rozwiązuje drużynę braci.
- **Walki 2 na 2 z trenerami** (nowość dla wszystkich drużyn, też braci): gdy partner stoi blisko, trener pyta „RAZEM / SAM”. Trener wystawia dwa Kulfony naraz, kolejne wchodzą na miejsce pokonanych; nie można uciekać ani łapać. Nagrodę, odznakę i „pokonany trener” dostaje ten, kto zaczął walkę; pomocnik dostaje PD.
- Zasady pomocy taty w `duo.js` → `TEAM_RULES` (decyzja Jarka 5.12: pomoc wszędzie, także z liderami, pełne PD).
- Bezpiecznik: tata zapisuje grę tylko w trybie gry swoją postacią – podgląd świata nigdy nie nadpisze jego zapisu.
- Baza bez zmian (zapis taty działa na istniejących regułach `saves_write` / `saves_upd`), format zapisu bez zmian.

## Wersja 0.10.1 – start taty bez intro
- Gra taty zaczyna się **bez intro, bez wyboru koloru i pierwszego Kulfona** (drużyna pusta – Kulfony dodaje się przez G → DODAJ KULFONA). Tata zawsze wygląda tak samo (strój taty).
- Za każdym wejściem do gry tata pojawia się **obok domu w Kulfonowie**, w miejscu swojej postaci NPC.
- Gdy tata gra, **NPC taty znika** – u niego i u chłopców (gra widzi to po sygnale „play” w świecie); wraca, gdy tata wyjdzie z gry.
- Bezpiecznik: bez sprawnych Kulfonów walka się nie zaczyna (trenerzy nie zaczepiają).

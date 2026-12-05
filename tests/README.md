# Testy gry KULFONY

Testy działają **bez internetu i bez prawdziwej bazy** – zamiast `supabase.js` gra dostaje
`fake-supabase.js` (baza w pamięci przeglądarki). Zapisy chłopców nie są ruszane.

```
npm install playwright        # raz, jeśli nie ma
npx playwright install chromium
node --check *.js             # składnia wszystkich skryptów
node tests/run.js             # tryb offline + walidator map + cykl obowiązku
KULFONY_SAVES=/tmp/zapisy.json node tests/run.js   # dodatkowo: start z prawdziwych zapisów
```

| Plik | Co robi |
|---|---|
| `run.js` | uruchamia przeglądarkę i wszystkie testy (od 0.10 także tryb gry taty i walka 2 na 2 z trenerem), na końcu pisze „WSZYSTKO OK” albo liczbę błędów |
| `validate-maps.js` | walidator map: wymiary, przejścia, drzwi, postacie, gatunki, czy każdy Kulfon da się zdobyć |
| `fake-supabase.js` | podstawiona baza: logowanie, tabele, funkcje `take_bonus` itd., „tata zatwierdza” (`__db.approveAll()`) |

Plik z prawdziwymi zapisami (`{"FRANEK": {...}, "TYMEK": {...}}` z tabeli `saves`) trzymaj **poza repo** – repo jest publiczne.

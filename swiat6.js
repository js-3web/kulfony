/* =====================================================================
   KULFONY – PACZKA ŚWIATA nr 6 (wersja 0.8) – FINAŁ: KULFONOWA LIGA
   • Brama w ORŁOWIE → DROGA ZWYCIĘSTWA (góra + 2 poziomy jaskini, legenda GLACJOR)
   • KULFONOWA LIGA: Elitarna Czwórka + mistrz USZATEK z KULFONIDASEM,
     który w walce MEGAEWOLUUJE. Potem napisy końcowe i powrót do domu.
   • Po zakończeniu: DOLINA MISTRZÓW i GROTA PRADAWNYCH (legendy, KULFONIDAS #100)
   • 41 nowych Kulfonów (razem 100), nowe ruchy, przedmioty, nauczycielka ruchów,
     keyboard w domu (klawisze 1–0)
   Plik tylko DOPISUJE do świata – zapisy graczy działają bez zmian.
   ===================================================================== */
'use strict';
(function () {

// ---------- nowe szablony grafik ----------
Object.assign(TPL, {
  "dog": [
  "................",
  "..kk......kk....",
  ".kbbk....kbbk...",
  ".kbbakkkkabbk...",
  "..kaaaaaaaaak...",
  "..kawkaaawkak...",
  "..kaaaaaaaaak...",
  "...kaakkkaak....",
  "....kaccak......",
  "...kaaaaaaak....",
  "..kaaaaaaaaak.k.",
  "..kaabaaabaakka.",
  "..kaaaaaaaaaak..",
  "..kaak...kaak...",
  "..kkk....kkk....",
  "................"
  ],
  "squirrel": [
  "................",
  "...k.k......kk..",
  "..kakak....kbbk.",
  "..kaaaak..kbbbbk",
  ".kawkaak..kbbbbk",
  ".kaaaaak.kbbbbk.",
  "kcaaaaak.kbbbk..",
  ".kkaaaakkbbbk...",
  "...kaaaaabbk....",
  "..kaccaaaak.....",
  "..kacckaaak.....",
  "..kaaaaaaak.....",
  "...kaak.kak.....",
  "...kkk..kk......",
  "................",
  "................"
  ],
  "crab": [
  "................",
  ".kk..........kk.",
  "kcck........kcck",
  "kcckk......kkcck",
  ".kkak......kakk.",
  "...kak.kk.kak...",
  "....kkwkkwkk....",
  "...kaakkkkaak...",
  "..kaaaaaaaaaak..",
  ".kabaaaaaaaabak.",
  ".kaaaaaaaaaaaak.",
  "..kkaaaaaaaakk..",
  ".k.k.kkkkkk.k.k.",
  "k..k.k....k.k..k",
  "................",
  "................"
  ],
  "spider": [
  "................",
  "................",
  "k..k........k..k",
  ".k..k......k..k.",
  "..k..kkkkkk..k..",
  "...kkaaaaaakk...",
  "kk.kaaaaaaaak.kk",
  "..kkacwaawcakk..",
  ".k.kaaaaaaaak.k.",
  "k..kabbaabbak..k",
  "..k.kaaaaaak.k..",
  ".k...kkkkkk...k.",
  "k..............k",
  "................",
  "................",
  "................"
  ],
  "snake": [
  "................",
  "................",
  ".....kkkk.......",
  "....kaaaak......",
  "...kawkaaak.....",
  "...kaaaaaak.....",
  "..kcckaaak......",
  "...k.kaaak......",
  ".....kaaaakkkk..",
  "....kaabaaaaaak.",
  "...kaabbbaabaak.",
  "..kaaaaaaaaaak..",
  ".kaabkkkkkkkk...",
  ".kaaaaak........",
  "..kkkkk.........",
  "................"
  ],
  "bear": [
  "................",
  "..kkk......kkk..",
  ".kabak....kabak.",
  ".kaaakkkkkkaaak.",
  "..kaaaaaaaaaak..",
  ".kaawkaaaawkaak.",
  ".kaaaabbbbaaaak.",
  ".kaaabbkkbbaaak.",
  "..kaaabbbbaaak..",
  ".kkaaaaaaaaaakk.",
  "kaakaaccccaakaak",
  "kaakaaccccaakaak",
  ".kkaaaaaaaaaakk.",
  "..kaaak..kaaak..",
  "..kkkk....kkkk..",
  "................"
  ],
  "jelly": [
  "................",
  ".....kkkkkk.....",
  "...kkbbbbbbkk...",
  "..kbbaaaaaabbk..",
  ".kbaaaaaaaaaabk.",
  ".kaawkaaaawkaak.",
  ".kaaaaaaaaaaaak.",
  ".kaaaacccaaaaak.",
  ".kkkkkkkkkkkkkk.",
  "..kck.kck.kck...",
  "..kck.kck.kck...",
  "...kck.kck.kck..",
  "...kck.kck.kck..",
  "..kck.kck.kck...",
  "..kk..kk..kk....",
  "................"
  ],
  "shark": [
  "................",
  "................",
  ".......kk.......",
  "......kaak......",
  ".....kaaak......",
  "..kkkkaaaakkk..k",
  ".kaaaaaaaaaaakak",
  "kawkaaaaaaaaaaak",
  "kaaaaaaaaaaaakak",
  "kkwkwkbbbbbbbk.k",
  ".kbbbbbbbbbbk...",
  "..kkkkbkkkkk....",
  "......kbk.......",
  ".......k........",
  "................",
  "................"
  ],
  "lizard": [
  "................",
  "................",
  "................",
  "..kkkk..........",
  ".kawkak.........",
  "kaaaaaakkkkkkk..",
  "kccaaaaaaaaaaakk",
  ".kkaabaabaabaaak",
  "...kaaaaaaaaaak.",
  "..kak.kak..kakk.",
  "..kk..kk...kk...",
  "................",
  "................",
  "................",
  "................",
  "................"
  ],
  "unicorn": [
  ".........c......",
  "........kck.....",
  ".......kkck.....",
  "......kbkaakk...",
  ".....kbbaaaaak..",
  "....kbbawkaaak..",
  "...kbbaaaaaaak..",
  "..kbbaaaaaakk...",
  "..kbaaaaaaak....",
  "..kbaaaaaaak....",
  "...kaaaaaaaak...",
  "..kaaaaaaaaaak..",
  "..kaaaaaaaaaak..",
  "..kak.kak.kak...",
  "..kdk.kdk.kdk...",
  "..kkk.kkk.kkk..."
  ],
  "bee": [
  "................",
  ".....k....k.....",
  "......k..k......",
  "..ww..kkkk..ww..",
  ".wwww.kaak.wwww.",
  ".wwwwkaaaakwwww.",
  "..wwkawkwakkww..",
  "....kaaaaaak....",
  "...kbbbbbbbbk...",
  "...kaaaaaaaak...",
  "...kbbbbbbbbk...",
  "....kaaaaaak....",
  ".....kbbbbk.....",
  "......kkkk......",
  ".......k........",
  "................"
  ],
  "kulfonidas": [
  "................",
  ".kk..........kk.",
  "kbak........kabk",
  "kbaakkkkkkkkaabk",
  ".kaaaaaaaaaaaak.",
  ".kaawkaaaawkaak.",
  "kaaakkaaaakkaaak",
  "kaaaaaccccaaaaak",
  "kaaaaccccccaaaak",
  "kaaaaaccccaaaaak",
  ".kaaaaakkaaaaak.",
  ".kabbbbbbbbbbak.",
  "..kbbbbbbbbbbk..",
  "..kaak....kaak..",
  "..kkkk....kkkk..",
  "................"
  ],
  "megakulfonidas": [
  ".....d.d.d......",
  ".....ddddd......",
  "hh..kkkkkkk...hh",
  "hhhkaaaaaaakkhhh",
  "hhkaawkaaawkakhh",
  "hhkaakkaaakkaakh",
  "hkaaaaccccaaaakh",
  "hkaaaccccccaaakh",
  ".kaaaaccccaaaak.",
  ".kaaaaakkaaaaak.",
  ".kabbbbbbbbbbak.",
  "..kbbbbbbbbbbk..",
  "..kbbbbbbbbbbk..",
  "..kaak....kaak..",
  ".kkkkk....kkkkk.",
  "................"
  ]
  });

// ---------- muzyka: walka z mistrzem i napisy końcowe (własne melodie) ----------
SONGS.mistrz = { bpm: 172, loop: true, ch: [
  { type: 'sq', duty: 0.5, vol: 0.4, notes: mel('E5 B4 E5 G5 | F#5 E5 D5 B4 | C5 E5 A5 G5 | F#5:2 B4:2 | E5 B4 E5 G5 | A5 G5 F#5 E5 | D#5 F#5 B5 A5 | G5:2 F#5:2 | G5 G5 A5 B5 | C6 B5 A5 G5 | A5 A5 G5 F#5 | E5:2 B4:2 | C5 D5 E5 F#5 | G5 A5 B5 C6 | B5 A5 G5 F#5 | E5:4') },
  { type: 'tri', vol: 0.75, notes: mel('E2 E3 E2 E3 | E2 E3 E2 E3 | A2 A3 A2 A3 | B2 B3 B2 B3 | E2 E3 E2 E3 | C3 C4 C3 C4 | B2 B3 B2 B3 | E2 E3 B2 B3 | C3 C4 C3 C4 | A2 A3 A2 A3 | D3 D4 D3 D4 | E2 E3 E2 E3 | A2 A3 A2 A3 | C3 C4 C3 C4 | B2 B3 B2 B3 | E2 E3 E2 B2') },
  { type: 'noise', vol: 0.28, notes: drums('KSKS', 16) }] };
SONGS.final = { bpm: 112, loop: true, ch: [
  { type: 'sq', duty: 0.25, vol: 0.42, notes: mel('C5:2 E5:2 G5:2 E5:2 | F5:2 A5:2 C6:4 | B4:2 D5:2 G5:2 F5:2 | E5:4 C5:4 | A4:2 C5:2 E5:2 A5:2 | G5:2 F5:2 E5:4 | D5:2 E5:2 F5:2 D5:2 | C5:8') },
  { type: 'tri', vol: 0.7, notes: mel('C3:4 G3:4 | F3:4 F3:4 | G2:4 G3:4 | C3:4 C3:4 | A2:4 E3:4 | C3:4 C3:4 | G2:4 G3:4 | C3:8') }] };

// ---------- nowe ruchy (mocne, na koniec gry) ----------
Object.assign(MV, {
  hiperkulfon: { name: 'HIPERKULFON', type: 'NORMALNY', pow: 90, acc: 90, pp: 5 },
  kulfonada: { name: 'KULFONADA', type: 'NORMALNY', pow: 100, acc: 85, pp: 5 },
  skupienie: { name: 'SKUPIENIE', type: 'NORMALNY', pow: 0, acc: 100, pp: 20, eff: ['atk', 1], self: true },
  trzesienie: { name: 'TRZĘSIENIE', type: 'ZIEMNY', pow: 90, acc: 100, pp: 10 },
  tsunami: { name: 'TSUNAMI', type: 'WODA', pow: 90, acc: 90, pp: 5 },
  promien: { name: 'PROMIEŃ SŁOŃCA', type: 'TRAWA', pow: 90, acc: 90, pp: 5 },
  grom: { name: 'GROM', type: 'ELEKTRYCZNY', pow: 90, acc: 85, pp: 5 },
  sopel: { name: 'LODOWY SOPEL', type: 'LODOWY', pow: 85, acc: 95, pp: 10 },
  koszmar: { name: 'KOSZMAR', type: 'DUCH', pow: 85, acc: 95, pp: 10 },
  roj: { name: 'RÓJ', type: 'ROBAL', pow: 80, acc: 100, pp: 10 },
  niebosklon: { name: 'NIEBOSKŁON', type: 'LATAJĄCY', pow: 90, acc: 90, pp: 5 }
});
// starsze Kulfony też dostają mocne ruchy na wyższych poziomach (kto już jest wyżej – przypomni je u PANI PRZYPOMINAJKI)
const LATE = { plomylis: [[44, 'erupcja']], kropelor: [[44, 'tsunami']], lisciokot: [[44, 'promien']], mysiorek: [[30, 'skupienie']],
  ptasiek: [[40, 'niebosklon']], zuklo: [[32, 'roj']], slimbak: [[36, 'fala']], kretodon: [[40, 'trzesienie']], piorunjez: [[42, 'grom']],
  szczupor: [[42, 'tsunami']], mrokolot: [[40, 'koszmar']], kiculak: [[32, 'skupienie'], [44, 'hiperkulfon']], sowiarz: [[44, 'niebosklon']],
  skorupion: [[44, 'tsunami']], burzowiec: [[44, 'grom']], glazor: [[40, 'trzesienie']], muchomorek: [[42, 'promien']], echolot: [[40, 'niebosklon']],
  pingwor: [[42, 'sopel']], morsor: [[44, 'sopel']], szronlis: [[40, 'sopel']], jelenior: [[36, 'skupienie'], [44, 'hiperkulfon']],
  upiorak: [[40, 'koszmar']], dyniostrach: [[42, 'koszmar']], kotmrok: [[40, 'koszmar']], widmor: [[46, 'koszmar']], wulkanor: [[46, 'trzesienie']],
  zarogon: [[48, 'skupienie']], motylek: [[40, 'roj']], zabor: [[46, 'promien']], koliberka: [[44, 'niebosklon']], orzeligo: [[46, 'niebosklon']],
  burzochmur: [[46, 'grom']], krysztalor: [[45, 'trzesienie']], woltan: [[45, 'grom']], laworos: [[55, 'trzesienie']] };
for (const [id, add] of Object.entries(LATE)) if (SP[id]) for (const a of add) if (!SP[id].learn.some(l => l[1] === a[1])) SP[id].learn.push(a);

// ---------- nowe przedmioty ----------
Object.assign(ITEMS, {
  hipermikstura: { name: 'HIPERMIKSTURA', price: 1500, desc: 'Leczy 200 PŻ.', heal: 200, badges: 6 },
  ultrakula: { name: 'ULTRAKULA', acc: 'ULTRAKULĘ', price: 1200, desc: 'Łapie dużo lepiej niż SUPERKULA.', catch: 2.5, badges: 6 },
  ozywiacz: { name: 'OŻYWIACZ', price: 2000, desc: 'Budzi zemdlonego Kulfona (połowa PŻ).', revive: 1, badges: 7 },
  mistrzkula: { name: 'MISTRZOWSKA KULA', acc: 'MISTRZOWSKĄ KULĘ', price: 0, desc: 'Złapie każdego Kulfona.', catch: 100, badges: 99 }
});

// ---------- 41 nowych Kulfonów (numery 60–100) ----------
const L = (...a) => a;   // skrót: lista [poziom, ruch]
Object.assign(SP, {
  piesek: { n: 60, name: 'PIESEK', type: 'NORMALNY', base: [45, 55, 40, 60], exp: 58, rate: 200, tpl: 'dog', pal: ['#d0a060', '#704020', '#f08090'],
    learn: L([1, 'szarza'], [1, 'warkniecie'], [10, 'ugryzienie']), evo: [18, 'psiarz'], desc: 'Merda ogonem tak mocno, że czasem się przewraca.' },
  psiarz: { n: 61, name: 'PSIARZ', type: 'NORMALNY', base: [75, 85, 65, 85], exp: 150, rate: 75, tpl: 'dog', pal: ['#a06030', '#402010', '#f06070'],
    learn: L([1, 'szarza'], [1, 'warkniecie'], [10, 'ugryzienie'], [26, 'skupienie'], [38, 'hiperkulfon']), desc: 'Najwierniejszy z Kulfonów. Pilnuje domu lepiej niż alarm.' },
  wiewiorek: { n: 62, name: 'WIEWIÓREK', type: 'TRAWA', base: [45, 50, 40, 70], exp: 60, rate: 190, tpl: 'squirrel', pal: ['#d07030', '#e09050', '#f8e8c0'],
    learn: L([1, 'drapniecie'], [1, 'bicz'], [12, 'ugryzienie'], [18, 'liscie']), evo: [22, 'wiewioras'], desc: 'Chowa żołędzie po całym lesie. Połowę zapomina – i rosną z nich dęby.' },
  wiewioras: { n: 63, name: 'WIEWIÓRAS', type: 'TRAWA', base: [70, 80, 60, 100], exp: 155, rate: 60, tpl: 'squirrel', pal: ['#a04020', '#d07030', '#f8e0b0'],
    learn: L([1, 'drapniecie'], [1, 'bicz'], [12, 'ugryzienie'], [18, 'liscie'], [30, 'burza'], [44, 'promien']), desc: 'Skacze z drzewa na drzewo, nie dotykając ziemi.' },
  krabik: { n: 64, name: 'KRABIK', type: 'WODA', base: [40, 60, 70, 35], exp: 62, rate: 180, tpl: 'crab', pal: ['#e05030', '#f8d0a0', '#f08060'],
    learn: L([1, 'drapniecie'], [1, 'babelki'], [12, 'machniecie'], [20, 'strzal']), evo: [26, 'krabor'], desc: 'Chodzi bokiem i udaje, że wcale nie patrzy.' },
  krabor: { n: 65, name: 'KRABOR', type: 'WODA', base: [65, 95, 105, 50], exp: 160, rate: 60, tpl: 'crab', pal: ['#b02020', '#f0b080', '#f04040'],
    learn: L([1, 'drapniecie'], [1, 'babelki'], [12, 'machniecie'], [20, 'strzal'], [30, 'fala'], [44, 'tsunami']), desc: 'Jego szczypce przecinają kamienie jak masło.' },
  pajaczek: { n: 66, name: 'PAJĄCZEK', type: 'ROBAL', base: [40, 50, 40, 60], exp: 55, rate: 200, tpl: 'spider', pal: ['#504060', '#f0d040', '#f03030'],
    learn: L([1, 'ukaszenie'], [1, 'pisk'], [14, 'ugryzienie'], [20, 'zadlo']), evo: [24, 'pajakor'], desc: 'Tka pajęczyny w kształcie serduszek.' },
  pajakor: { n: 67, name: 'PAJĄKOR', type: 'ROBAL', base: [70, 90, 70, 80], exp: 155, rate: 60, tpl: 'spider', pal: ['#302040', '#f08020', '#f03030'],
    learn: L([1, 'ukaszenie'], [1, 'pisk'], [14, 'ugryzienie'], [20, 'zadlo'], [30, 'cien'], [40, 'roj']), desc: 'Jego sieci są mocne jak liny. Łapie w nie nawet deszcz.' },
  wezyk: { n: 68, name: 'WĘŻYK', type: 'ZIEMNY', base: [45, 60, 45, 55], exp: 62, rate: 170, tpl: 'snake', pal: ['#c0a050', '#806030', '#f04040'],
    learn: L([1, 'szarza'], [1, 'warkniecie'], [10, 'grudka'], [18, 'ugryzienie'], [24, 'wstrzas']), evo: [28, 'piaskowaz'], desc: 'Zakopuje się w piasku i wystawia tylko oczy.' },
  piaskowaz: { n: 69, name: 'PIASKOWĄŻ', type: 'ZIEMNY', base: [75, 95, 75, 85], exp: 165, rate: 55, tpl: 'snake', pal: ['#a08040', '#604020', '#f8d040'],
    learn: L([1, 'szarza'], [1, 'warkniecie'], [10, 'grudka'], [18, 'ugryzienie'], [24, 'wstrzas'], [38, 'trzesienie']), desc: 'Gdy pełznie przez pustynię, zostawia ślad jak rzeka.' },
  misiaczek: { n: 70, name: 'MISIACZEK', type: 'NORMALNY', base: [60, 60, 50, 35], exp: 65, rate: 150, tpl: 'bear', pal: ['#a07050', '#f0d0b0', '#f08080'],
    learn: L([1, 'szarza'], [1, 'machniecie'], [12, 'ugryzienie'], [20, 'skorupa']), evo: [32, 'misior'], desc: 'Przytula wszystko, co spotka. Nawet drzewa.' },
  misior: { n: 71, name: 'MISIOR', type: 'NORMALNY', base: [105, 105, 80, 45], exp: 175, rate: 50, tpl: 'bear', pal: ['#704030', '#e0b090', '#f06060'],
    learn: L([1, 'szarza'], [1, 'machniecie'], [12, 'ugryzienie'], [20, 'skorupa'], [40, 'trzesienie'], [48, 'hiperkulfon']), desc: 'Zimą śpi trzy miesiące. Lepiej go nie budzić.' },
  iskrus: { n: 72, name: 'ISKRUŚ', type: 'ELEKTRYCZNY', base: [35, 50, 35, 80], exp: 58, rate: 190, tpl: 'mouse', pal: ['#f8e040', '#f8a0a0', '#f04040'],
    learn: L([1, 'szarza'], [1, 'impuls'], [12, 'pisk'], [20, 'piorun']), evo: [26, 'iskruszon'], desc: 'Gdy się cieszy, iskrzą mu wąsy.' },
  iskruszon: { n: 73, name: 'ISKRUSZON', type: 'ELEKTRYCZNY', base: [60, 85, 55, 115], exp: 160, rate: 60, tpl: 'mouse', pal: ['#f0c020', '#f8d0a0', '#f02020'],
    learn: L([1, 'szarza'], [1, 'impuls'], [12, 'pisk'], [20, 'piorun'], [42, 'grom']), desc: 'Gdy wysiądzie prąd, zasila całe miasteczko.' },
  sopelek: { n: 74, name: 'SOPELEK', type: 'LODOWY', base: [45, 45, 65, 50], exp: 62, rate: 170, tpl: 'orb', pal: ['#d0f0ff', '#80c0f0', '#ffffff'],
    learn: L([1, 'szron'], [1, 'machniecie'], [14, 'skorupa'], [26, 'zamiec']), evo: [34, 'soplor'], desc: 'Zimą wisi pod dachami. Wiosną znika... i wraca.' },
  soplor: { n: 75, name: 'SOPLOR', type: 'LODOWY', base: [75, 80, 100, 65], exp: 165, rate: 55, tpl: 'orb', pal: ['#a0e0ff', '#4090e0', '#f0ffff'],
    learn: L([1, 'szron'], [1, 'machniecie'], [14, 'skorupa'], [26, 'zamiec'], [40, 'sopel']), desc: 'Zamraża powietrze wokół siebie. Brrr!' },
  meduzka: { n: 76, name: 'MEDUZKA', type: 'WODA', base: [55, 40, 50, 55], exp: 60, rate: 180, tpl: 'jelly', pal: ['#f0a0e0', '#c060c0', '#ffffff'],
    learn: L([1, 'babelki'], [1, 'machniecie'], [14, 'mgla'], [22, 'strzal']), evo: [30, 'meduzor'], desc: 'Świeci w nocy jak lampion. Nie dotykać!' },
  meduzor: { n: 77, name: 'MEDUZOR', type: 'WODA', base: [90, 70, 75, 80], exp: 165, rate: 55, tpl: 'jelly', pal: ['#c060e0', '#8030a0', '#f0f0ff'],
    learn: L([1, 'babelki'], [1, 'machniecie'], [14, 'mgla'], [22, 'strzal'], [30, 'fala'], [36, 'impuls'], [46, 'tsunami']), desc: 'Ma sto parzydełek. Liczy je każdego ranka.' },
  jaszczurka: { n: 78, name: 'JASZCZURKA', type: 'OGIEŃ', base: [45, 55, 45, 65], exp: 62, rate: 170, tpl: 'lizard', pal: ['#f08030', '#f0d040', '#f04040'],
    learn: L([1, 'drapniecie'], [1, 'iskierka'], [14, 'ugryzienie'], [20, 'pazur']), evo: [30, 'salamandron'], desc: 'Wygrzewa się na kamieniach, aż zacznie świecić.' },
  salamandron: { n: 79, name: 'SALAMANDRON', type: 'OGIEŃ', base: [75, 95, 70, 90], exp: 170, rate: 50, tpl: 'lizard', pal: ['#c03010', '#f0a020', '#f8f080'],
    learn: L([1, 'drapniecie'], [1, 'iskierka'], [14, 'ugryzienie'], [20, 'pazur'], [30, 'plomien'], [44, 'erupcja']), desc: 'Chodzi po lawie jak po dywanie.' },
  rekinek: { n: 80, name: 'REKINEK', type: 'WODA', base: [50, 70, 40, 60], exp: 65, rate: 150, tpl: 'shark', pal: ['#7090b0', '#f0f0f0', '#f04040'],
    learn: L([1, 'ugryzienie'], [1, 'babelki'], [16, 'strzal'], [24, 'fala']), evo: [32, 'rekinor'], desc: 'Ma trzy rzędy ząbków. Myje je dwa razy dziennie.' },
  rekinor: { n: 81, name: 'REKINOR', type: 'WODA', base: [90, 115, 70, 85], exp: 180, rate: 45, tpl: 'shark', pal: ['#405070', '#e0e8f0', '#f02020'],
    learn: L([1, 'ugryzienie'], [1, 'babelki'], [16, 'strzal'], [24, 'fala'], [40, 'tsunami']), desc: 'Pływa szybciej niż motorówka. Postrach mórz.' },
  swietlik: { n: 82, name: 'ŚWIETLIK', type: 'ROBAL', base: [40, 40, 45, 65], exp: 55, rate: 190, tpl: 'beetle', pal: ['#404030', '#f8f060', '#f8f8a0'],
    learn: L([1, 'ukaszenie'], [1, 'impuls'], [14, 'pisk'], [20, 'zadlo']), evo: [28, 'latarnik'], desc: 'Nocą świeci zielonkawym światełkiem.' },
  latarnik: { n: 83, name: 'LATARNIK', type: 'ROBAL', base: [70, 70, 70, 90], exp: 155, rate: 60, tpl: 'butterfly', pal: ['#f8f060', '#404030', '#ffffff'],
    learn: L([1, 'ukaszenie'], [1, 'impuls'], [14, 'pisk'], [20, 'zadlo'], [28, 'piorun'], [40, 'roj']), desc: 'Prowadzi zagubionych wędrowców do domu.' },
  koziolek: { n: 84, name: 'KOZIOŁEK', type: 'ZIEMNY', base: [55, 65, 55, 50], exp: 65, rate: 150, tpl: 'deer', pal: ['#e0e0d0', '#808070', '#f0c060'],
    learn: L([1, 'szarza'], [1, 'warkniecie'], [12, 'grudka'], [22, 'wstrzas']), evo: [34, 'koziorozec'], desc: 'Wspina się po skałach, gdzie boją się nawet ptaki.' },
  koziorozec: { n: 85, name: 'KOZIOROŻEC', type: 'ZIEMNY', base: [85, 105, 90, 70], exp: 175, rate: 50, tpl: 'deer', pal: ['#c0b8a0', '#605040', '#f8d040'],
    learn: L([1, 'szarza'], [1, 'warkniecie'], [12, 'grudka'], [22, 'wstrzas'], [34, 'ugryzienie'], [42, 'trzesienie']), desc: 'Rogi zakręcają mu się jak ślimak. Bodzie mocno!' },
  polarnik: { n: 86, name: 'POLARNIK', type: 'LODOWY', base: [100, 100, 85, 50], exp: 180, rate: 45, tpl: 'bear', pal: ['#f8f8ff', '#c0d0e0', '#404060'],
    learn: L([1, 'szarza'], [1, 'szron'], [1, 'ugryzienie'], [30, 'zamiec'], [44, 'sopel']), desc: 'Biały jak śnieg. Łowi ryby jedną łapą.' },
  tygrysek: { n: 87, name: 'TYGRYSEK', type: 'OGIEŃ', base: [55, 70, 45, 70], exp: 70, rate: 120, tpl: 'cat', pal: ['#f8a030', '#202020', '#f8f0e0'],
    learn: L([1, 'drapniecie'], [1, 'iskierka'], [14, 'ugryzienie'], [24, 'pazur']), evo: [36, 'tygrognik'], desc: 'Paski na jego futrze świecą jak żar.' },
  tygrognik: { n: 88, name: 'TYGROGNIK', type: 'OGIEŃ', base: [85, 110, 70, 105], exp: 185, rate: 45, tpl: 'cat', pal: ['#f06010', '#201010', '#f8e060'],
    learn: L([1, 'drapniecie'], [1, 'iskierka'], [14, 'ugryzienie'], [24, 'pazur'], [36, 'plomien'], [46, 'erupcja']), desc: 'Ryczy tak, że drżą szyby. Ale uwielbia głaskanie.' },
  zrebaczek: { n: 89, name: 'ŹREBACZEK', type: 'ELEKTRYCZNY', base: [55, 65, 50, 80], exp: 70, rate: 120, tpl: 'unicorn', pal: ['#f8f8f0', '#f8d040', '#f8f040'],
    learn: L([1, 'szarza'], [1, 'impuls'], [14, 'warkniecie'], [24, 'piorun']), evo: [38, 'gromorozec'], desc: 'Z jego grzywy sypią się iskierki.' },
  gromorozec: { n: 90, name: 'GROMOROŻEC', type: 'ELEKTRYCZNY', base: [85, 100, 75, 115], exp: 190, rate: 45, tpl: 'unicorn', pal: ['#f0f0ff', '#4060f0', '#f8f040'],
    learn: L([1, 'szarza'], [1, 'impuls'], [14, 'warkniecie'], [24, 'piorun'], [38, 'skupienie'], [46, 'grom']), desc: 'Jego róg ściąga pioruny prosto z nieba.' },
  pszczolka: { n: 91, name: 'PSZCZÓŁKA', type: 'ROBAL', base: [40, 45, 40, 70], exp: 55, rate: 190, tpl: 'bee', pal: ['#f8d020', '#302010', '#ffffff'],
    learn: L([1, 'ukaszenie'], [1, 'pisk'], [14, 'zadlo']), evo: [22, 'krolowaula'], desc: 'Brzęczy wesoło. Kocha kwiaty i miód.' },
  krolowaula: { n: 92, name: 'KRÓLOWA ULA', type: 'ROBAL', base: [80, 80, 85, 75], exp: 165, rate: 45, tpl: 'bee', pal: ['#f0b010', '#402010', '#f8f0ff'],
    learn: L([1, 'ukaszenie'], [1, 'pisk'], [14, 'zadlo'], [22, 'skorupa'], [36, 'roj']), desc: 'Królowa całego roju. Nosi koronkę z wosku.' },
  morskon: { n: 93, name: 'MORSKOŃ', type: 'WODA', base: [65, 75, 75, 90], exp: 170, rate: 45, tpl: 'fish', pal: ['#f0c040', '#e08030', '#f8f0c0'],
    learn: L([1, 'babelki'], [1, 'machniecie'], [1, 'strzal'], [30, 'fala'], [44, 'tsunami']), desc: 'Konik morski, który tańczy na falach.' },
  mrokosmok: { n: 94, name: 'MROKOSMOK', type: 'DUCH', base: [90, 105, 85, 95], exp: 210, rate: 25, tpl: 'dragon', pal: ['#403060', '#8060c0', '#f040f0'],
    learn: L([1, 'cien'], [1, 'straszenie'], [1, 'ugryzienie'], [40, 'skrzydlo'], [50, 'koszmar']), desc: 'Rzadki smok cieni. Pokazuje się tylko o północy.' },
  cieniasek: { n: 95, name: 'CIENIASEK', type: 'DUCH', base: [45, 55, 40, 70], exp: 62, rate: 170, tpl: 'bat', pal: ['#504070', '#9080c0', '#f0f040'],
    learn: L([1, 'straszenie'], [1, 'pisk'], [14, 'ugryzienie'], [24, 'cien']), evo: [36, 'cienioszpon'], desc: 'Chowa się w twoim cieniu i chichocze.' },
  cienioszpon: { n: 96, name: 'CIENIOSZPON', type: 'DUCH', base: [75, 95, 70, 105], exp: 170, rate: 50, tpl: 'bat', pal: ['#302050', '#7050b0', '#f04080'],
    learn: L([1, 'straszenie'], [1, 'pisk'], [14, 'ugryzienie'], [24, 'cien'], [36, 'mgla'], [44, 'koszmar']), desc: 'Leci bezszelestnie. Zobaczysz go dopiero, gdy będzie za tobą.' },
  glacjor: { n: 97, name: 'GLACJOR', type: 'LODOWY', base: [100, 110, 110, 90], exp: 270, rate: 8, tpl: 'dragon', pal: ['#c0f0ff', '#4080d0', '#ffffff'],
    learn: L([1, 'zamiec'], [1, 'skrzydlo'], [1, 'ugryzienie'], [1, 'sopel']), desc: 'LEGENDA Drogi Zwycięstwa. Lodowy smok z gór. Jest tylko jeden.' },
  tsunamor: { n: 98, name: 'TSUNAMOR', type: 'WODA', base: [110, 105, 100, 95], exp: 270, rate: 8, tpl: 'shark', pal: ['#2050c0', '#80d0f0', '#f8f8ff'],
    learn: L([1, 'fala'], [1, 'ugryzienie'], [1, 'skorupa'], [1, 'tsunami']), desc: 'LEGENDA Groty Pradawnych. Jedno machnięcie płetwą – i jest fala.' },
  gajowiec: { n: 99, name: 'GAJOWIEC', type: 'TRAWA', base: [105, 100, 105, 100], exp: 270, rate: 8, tpl: 'unicorn', pal: ['#60c060', '#f8f0f0', '#f0a0d0'],
    learn: L([1, 'burza'], [1, 'skrzydlo'], [1, 'skupienie'], [1, 'promien']), desc: 'LEGENDA Doliny Mistrzów. Tam, gdzie stąpa, wyrastają kwiaty.' },
  kulfonidas: { n: 100, name: 'KULFONIDAS', type: 'NORMALNY', base: [110, 110, 105, 95], exp: 300, rate: 5, tpl: 'kulfonidas', pal: ['#b080d0', '#f8e0f0', '#f08060'],
    learn: L([1, 'szarza'], [1, 'ugryzienie'], [30, 'skupienie'], [40, 'trzesienie'], [50, 'plomien'], [60, 'kulfonada']), desc: 'LEGENDA. Najstarszy z Kulfonów – od niego wzięła się ich nazwa. Ma największy nos świata.' },
  // forma tylko z walki z mistrzem – nie ma jej w Kulfodexie (numer 0)
  megakulfonidas: { n: 0, name: 'MEGAKULFONIDAS', type: 'NORMALNY', base: [110, 125, 115, 105], exp: 320, rate: 3, tpl: 'megakulfonidas', pal: ['#9050c0', '#f8e0f0', '#f08060', '#f8d040', '#f0f0ff'],
    learn: L([1, 'szarza'], [1, 'ugryzienie'], [30, 'skupienie'], [40, 'trzesienie'], [50, 'plomien'], [60, 'kulfonada']), desc: 'MEGAEWOLUCJA KULFONIDASA. Prawie nikt jej nie widział.' }
});
DEX.length = 0;
for (let n = 1; n <= 100; n++) DEX.push(Object.keys(SP).find(k => SP[k].n === n) || null);
RARE.push('iskrus', 'meduzka', 'tygrysek', 'zrebaczek', 'pszczolka', 'cieniasek', 'krabik');

// nowe Kulfony na dawnych trasach – do złapania już teraz
const addWild = (map, ...rows) => { if (MAPS[map] && MAPS[map].wild) for (const r of rows) MAPS[map].wild.push(r); };
addWild('sciezka1', ['piesek', 3, 5, 10]);
addWild('sciezka2', ['wiewiorek', 8, 10, 12], ['pajaczek', 8, 11, 10], ['krabik', 9, 10, 6]);
addWild('sciezka3', ['iskrus', 14, 16, 10], ['wezyk', 14, 16, 8], ['meduzka', 13, 15, 6]);
addWild('jaskinia2', ['wezyk', 17, 19, 8]);
addWild('elektrownia', ['iskrus', 22, 24, 12]);
addWild('sciezka4', ['sopelek', 25, 27, 10], ['misiaczek', 25, 27, 6]);
addWild('sciezka5', ['cieniasek', 29, 31, 10]);
addWild('wieza1', ['cieniasek', 32, 34, 8]);
addWild('sciezka6', ['jaszczurka', 33, 35, 12]);
addWild('wulkan', ['jaszczurka', 36, 38, 10], ['salamandron', 39, 40, 4]);
addWild('sciezka7', ['pszczolka', 34, 37, 12], ['swietlik', 35, 37, 10]);
addWild('sciezka8', ['zrebaczek', 40, 42, 8], ['koziolek', 40, 42, 8]);

// ---------- postacie ----------
PAL.sniezna = ['#f8d8c0', '#a0d0f0', '#f8f8ff', '#304060', '#f0f0f0'];
PAL.gromek = ['#f0c098', '#f8d020', '#303030', '#202030', '#f8f040'];
PAL.zjawa = ['#e0d0e8', '#503070', '#c0a0e0', '#201030', '#101010'];
PAL.tytan = ['#d0a080', '#a04020', '#806040', '#302010', '#202020'];
PAL.uszatek = ['#f0c098', '#c08040', '#f8f0e0', '#402818', '#f8d040'];
PAL.asTrener = ['#f8c8a0', '#d03030', '#f8f8f8', '#303040', '#202020'];
PAL.przypom = ['#f8c8a0', '#a060c0', '#f0e0f0', '#404060', '#c0c0c8'];
const setCh = (rows, x, y, ch) => { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
const has8 = () => G.badges.length >= 8;

// ---------- ORŁOWO: brama Ligi otwiera się po 8 odznakach ----------
const orl = MAPS.orlowo;
setCh(orl.tiles, 9, 0, '='); setCh(orl.tiles, 10, 0, '=');
async function gateTalk() {
  const n = G.badges.length;
  if (n < 8) { await sayAll(['STRAŻNIK LIGI: Za mną jest DROGA ZWYCIĘSTWA, a na jej końcu KULFONOWA LIGA.', 'Przepuszczę tylko trenera z ośmioma odznakami. Ty masz: ' + n + '.']); return; }
  await sayAll(['STRAŻNIK LIGI: Osiem odznak! Jesteś prawdziwym mistrzem!', 'Otwieram bramę. Za nią jest DROGA ZWYCIĘSTWA – najtrudniejsza droga w krainie.',
    'Na jej końcu czeka KULFONOWA LIGA: czwórka najlepszych trenerów... i mistrz USZATEK z KULFONIDASEM!']);
  G.flags.liga_otwarta = 1; Sound.sfx('up'); save();
}
orl.npcs.find(n => n.id === 'straznik_ligi').talk = gateTalk;
orl.npcs.find(n => n.id === 'straznik_ligi').flag = 'liga_otwarta';    // po otwarciu odsuwa się na bok
orl.npcs.push({ id: 'straznik_ligi2', x: 11, y: 1, dir: 'left', pal: PAL.straznik, need: 'liga_otwarta',
  lines: ['STRAŻNIK LIGI: Powodzenia na DRODZE ZWYCIĘSTWA!', 'Weź dużo HIPERMIKSTUR. W Kulfocentrum już je sprzedają.'] });
orl.npcs.push({ id: 'kolejka_orl', x: 12, y: 1, dir: 'down', pal: PAL.sklep, need: 'liga_byl', talk: async () => {
  const c = await choose(['TAK', 'NIE'], { x: 228, y: 120, w: 88, cancel: 1, prompt: 'KOLEJKA LINOWA: Zawieźć cię prosto do KULFONOWEJ LIGI?', promptW: 200 });
  if (c === 0) await warpTo({ map: 'liga', x: 15, y: 10, dir: 'down' });
} });
orl.exits.up = { map: 'droga1', d: 0, need: 'liga_otwarta', block: async () => { await gateTalk(); } };
// nowe teksty liderów (stare mówiły „w następnej aktualizacji”)
MAPS.sala_orlowo.npcs[0].talk = makeGym({ id: 'sokol', badge: 'PIORO', badgeName: 'PIÓRA', name: 'LIDER SOKÓŁ', pal: PAL.sokol,
  team: [['koliberka', 43], ['sowiarz', 44], ['burzowiec', 45], ['burzochmur', 46], ['orzeligo', 48]], money: 5000,
  intro: ['SALA KULFONOWA ORŁOWA', 'LIDER SOKÓŁ: Jestem ostatnim liderem przed Ligą.', 'Moje Kulfony latają wyżej niż chmury. Dosięgniesz ich?'],
  lose: ['LIDER SOKÓŁ: Sięgnąłeś nieba. Ta odznaka jest twoja!'],
  again: 'Twoja ODZNAKA PIÓRA jest lekka jak wiatr!',
  after: ['LIDER SOKÓŁ: Jeśli to twoja ósma odznaka – STRAŻNIK na północy miasta otworzy ci bramę Ligi.', 'Trenuj drużynę. Mistrz USZATEK nie przegrał od stu lat!'] });
MAPS.sala_mglisko.npcs[0].talk = makeGym({ id: 'mroczek', badge: 'CIEN', badgeName: 'CIENIA', name: 'LIDER MROCZEK', pal: PAL.mroczek,
  team: [['duszek', 32], ['dyniok', 33], ['kotmrok', 34], ['upiorak', 36]], money: 3000,
  intro: ['SALA KULFONOWA MGLISKA', 'LIDER MROCZEK: Ciii... Słyszysz? To szepczą moje Kulfony.', 'Zwykłe ataki przez nie przelatują. Ciekawe, co wymyślisz!'],
  lose: ['LIDER MROCZEK: Rozwiałeś mgłę... Należy ci się odznaka.'],
  again: 'Twoja ODZNAKA CIENIA ciemnieje, gdy zbliża się duch.',
  after: ['LIDER MROCZEK: Masz już pięć odznak. Mistrz USZATEK zaczyna o tobie słyszeć.', 'Na wschód stąd jest WULKANICZNE ZBOCZE i miasto ŻAROWO.', 'A jeśli się odważysz – zajrzyj na szczyt WIEŻY DUCHÓW.'] });
const k2 = MAPS.kulfonowo.npcs.find(n => n.id === 'k2');
if (k2) k2.lines = ['Wiesz, że za prawdziwe obowiązki w domu można dostać bonusy w grze?', 'Zajrzyj do menu START → OBOWIĄZKI. Tata potwierdza i daje nagrody!'];

// ---------- DROGA ZWYCIĘSTWA: podnóże gór ----------
addMap('droga1', { name: 'DROGA ZWYCIĘSTWA', music: 'route', tiles: [
  'OOOOOOOOOOOOOOOOOOOO',
  'OO,,,,,..J..,,,,,,OO',
  'O,,,,,,......,,,,,,O',
  'O,,OOO,,....,,OOO,,O',
  'O,,OOO,,,..,,,OOO,,O',
  'O......=====.......O',
  'O..,,,,..==..,,,,..O',
  'OOO,,,,..==..,,,,OOO',
  'O....OO..==..OO....O',
  'O.X..OO..==..OO..X.O',
  'O,,,,....==....,,,,O',
  'O,,,,..S.==....,,,,O',
  'OOO......==.....OOOO',
  'OOOOOOOOO==OOOOOOOOO'],
  exits: { down: { map: 'orlowo', d: 0 } },
  warps: { '9,1': { map: 'droga2', x: 10, y: 13, dir: 'up' } },
  chests: { '2,9': { id: 'hipermikstura', n: 2 }, '17,9': { id: 'ultrakula', n: 3 } },
  signs: { '7,11': 'DROGA ZWYCIĘSTWA. Przejdą tylko najlepsi. Na północy: jaskinia, a za nią KULFONOWA LIGA.' },
  wild: [['koziolek', 44, 46, 18], ['tygrysek', 44, 46, 16], ['zrebaczek', 44, 46, 14], ['misiaczek', 44, 45, 14], ['psiarz', 45, 47, 12], ['wiewioras', 45, 47, 12], ['orzelek', 45, 46, 8], ['iskruszon', 46, 47, 6]],
  npcs: [
    { id: 'dz_asia', x: 12, y: 10, dir: 'left', pal: PAL.asTrener, trainer: true, range: 3, name: 'AS TRENERKA ASIA',
      team: [['tygrysek', 46], ['wiewioras', 46], ['psiarz', 47]], before: ['Na DROGĘ ZWYCIĘSTWA wchodzą tylko asy. Sprawdźmy, czy nim jesteś!'], lose: ['Jesteś asem. Przyznaję.'], after: 'W jaskini jest podziemne jezioro. Pływają w nim REKINKI!', money: 1200 },
    { id: 'dz_kuba', x: 7, y: 2, dir: 'down', pal: PAL.skaut, trainer: true, range: 3, name: 'AS TRENER KUBA',
      team: [['zrebaczek', 46], ['koziolek', 47], ['iskruszon', 47]], before: ['Trenowałem tu cały rok. Teraz twoja kolej!'], lose: ['Jeszcze rok treningu...'], after: 'Mówią, że na górze jaskini śpi lodowy smok GLACJOR.', money: 1200 },
    { id: 'dz_zbyszek', x: 16, y: 5, dir: 'left', pal: PAL.old, trainer: true, range: 4, name: 'WETERAN ZBYSZEK',
      team: [['misiaczek', 46], ['glazor', 47], ['orzeligo', 48]], before: ['Pięćdziesiąt lat temu przegrałem z USZATKIEM. Ty też przegrasz – ze mną!'], lose: ['Ech, młodzi są coraz lepsi.'], after: 'USZATEK ma sześć Kulfonów. Ostatni jest najgroźniejszy.', money: 1300 }] });

// ---------- DROGA ZWYCIĘSTWA: jaskinia z podziemnym jeziorem ----------
addMap('droga2', { name: 'DROGA ZWYCIĘSTWA – JASKINIA', music: 'route', cave: true, indoor: true, tiles: [
  'OOOOOOOOOOOOOOOOOOOOOO',
  'O::::::OO::::::::O:L:O',
  'O:oo:::OO:::oo:::O:::O',
  'O::::::::::::::::O:::O',
  'OOOO:::OOOOOO:::::::OO',
  'O::::::O::::O::::::::O',
  'O:X::::O::::O::OOO:::O',
  'O::::o:::::::::O~~O::O',
  'O::::::OOOO::::O~~O::O',
  'OOO::::O::O::::OOOO::O',
  'O::::::O::O::::::::::O',
  'O::OOOOO::OOOO::o::::O',
  'O:::::::::::::::::X::O',
  'O::o:::OOO:::::::::::O',
  'O:::::::::J::::::::::O',
  'OOOOOOOOOOOOOOOOOOOOOO'],
  warps: { '10,14': { map: 'droga1', x: 9, y: 2, dir: 'down' }, '19,1': { map: 'droga3', x: 17, y: 10, dir: 'left' } },
  chests: { '2,6': { id: 'ozywiacz', n: 2 }, '18,12': { id: 'kd', n: 5000 } },
  wild: [['misior', 46, 48, 10], ['piaskowaz', 46, 48, 18], ['krabor', 46, 48, 12], ['rekinek', 45, 47, 14], ['glazor', 46, 48, 14], ['cienioszpon', 46, 48, 10], ['mrokolot', 46, 48, 12], ['koziolek', 45, 47, 10]],
  npcs: [
    { id: 'dz_adam', x: 5, y: 3, dir: 'down', pal: PAL.grotolaz, trainer: true, range: 3, name: 'GROTOŁAZ ADAM',
      team: [['piaskowaz', 47], ['krabor', 48]], before: ['Tu jest ciemno, wilgotno i... super! Walczymy!'], lose: ['Zgubiłem latarkę...'], after: 'Drabina na górę jest w prawym górnym rogu jaskini.', money: 1200 },
    { id: 'dz_maja', x: 13, y: 10, dir: 'left', pal: PAL.wanda, trainer: true, range: 4, name: 'NURKOWA MAJA',
      team: [['rekinek', 47], ['meduzor', 48], ['szczupor', 48]], before: ['Nurkuję w podziemnym jeziorze. A ty umiesz pływać?'], lose: ['Glup, glup...'], after: 'REKINEK ewoluuje w REKINORA na poziomie 32.', money: 1300 },
    { id: 'dz_piotr', x: 19, y: 8, dir: 'up', pal: PAL.asTrener, trainer: true, range: 3, name: 'AS TRENER PIOTR',
      team: [['misior', 48], ['cienioszpon', 48], ['mrokolot', 49]], before: ['Na górę przejdziesz tylko po mojej przegranej!'], lose: ['No to idź. Zasłużyłeś.'], after: 'Na górze jest lodowa grota. Zimno jak w zamrażarce!', money: 1400 }] });

// ---------- DROGA ZWYCIĘSTWA: lodowa grota z legendą GLACJOR ----------
addMap('droga3', { name: 'LODOWA GROTA', music: 'route', cave: true, indoor: true, tiles: [
  'OOOOOOOOOOOOOOOOOOOO',
  'O::::**:::J:::**:::O',
  'O:**::::::::::::**:O',
  'O:**::OOO::OOO:::::O',
  'O::::::O:::::O::X::O',
  'OOO::::O:::::O:::OOO',
  'O::::::::::::::::::O',
  'O::OOOO::**::OOOO::O',
  'O::O::::****::::O::O',
  'O::O:X::****::::O::O',
  'O:::::::::::::::::LO',
  'O**::::OO::OO::::::O',
  'O**::::::::::::::**O',
  'OOOOOOOOOOOOOOOOOOOO'],
  warps: { '18,10': { map: 'droga2', x: 19, y: 2, dir: 'down' } },
  doors: { '10,1': async () => { G.flags.liga_byl = 1; await warpTo({ map: 'liga', x: 3, y: 11, dir: 'up' }); } },
  chests: { '16,4': { id: 'hipermikstura', n: 3 }, '5,9': { id: 'ultrakula', n: 3 } },
  wild: [['polarnik', 48, 50, 14], ['soplor', 48, 50, 18], ['sopelek', 46, 48, 18], ['morsor', 48, 50, 14], ['szronlis', 48, 50, 10], ['pingwor', 48, 50, 14], ['glazor', 48, 50, 8]],
  npcs: [
    { id: 'dz_ewa', x: 4, y: 6, dir: 'right', pal: PAL.narciarz, trainer: true, range: 5, name: 'NARCIARKA EWA',
      team: [['soplor', 49], ['pingwor', 49], ['morsor', 50]], before: ['Zjeżdżam tu na nartach! Uwaga, jadę na ciebie!'], lose: ['Wywrotka...'], after: 'Wyjście do LIGI jest na samej górze groty.', money: 1400 },
    { id: 'dz_marek', x: 16, y: 2, dir: 'left', pal: PAL.grotolaz, trainer: true, range: 4, name: 'ALPINISTA MAREK',
      team: [['polarnik', 50], ['glazor', 50], ['koziorozec', 50]], before: ['Na szczyt prowadzi tylko jedna droga. Przeze mnie!'], lose: ['Dobra, wchodź na szczyt.'], after: 'W środku groty śpi GLACJOR. Ma lodowy oddech!', money: 1500 },
    { id: 'glacjor_leg', x: 10, y: 8, dir: 'down', mon: { id: 'glacjor', lvl: 55 }, flag: 'zlapany_glacjor',
      lines: ['Robi się bardzo zimno... Sople na suficie dzwonią!', 'GLACJOR! Lodowy smok otwiera oczy!'] }] });

// ---------- KULFONOWA LIGA: płaskowyż z Kulfocentrum ----------
addMap('liga', { name: 'KULFONOWA LIGA', music: 'town', tiles: [
  'TTTTTTTTTTTTTTTTTTTT',
  'T..RRRRRRRRRRRRRR..T',
  'T..RRRRRRRRRRRRRR..T',
  'T..HHHHHHHGHHHHHH..T',
  'T..U.....===....U..T',
  'T........===........',
  'T.RRRRR..===........',
  'T.RRRRR..===.....f.T',
  'T.HHCHH..===.....f.T',
  'T...=....===.......T',
  'T...=======..S.....T',
  'Tf......===.......fT',
  'T..J...........ff..T',
  'TTTTTTTTTTTTTTTTTTTT'],
  exits: { right: { map: 'dolina', d: 0, need: 'mistrz', block: async () => { await say('Na tablicy: DOLINA MISTRZÓW. Wstęp tylko dla MISTRZA KULFONOWEJ LIGI.'); } } },
  warps: { '3,12': { map: 'droga3', x: 10, y: 2, dir: 'down' } },
  signs: { '13,10': 'KULFONOWA LIGA. Elitarna Czwórka i mistrz USZATEK czekają w wielkim budynku. Na wschód: DOLINA MISTRZÓW.' },
  npcs: [
    { id: 'kolejka_liga', x: 15, y: 9, dir: 'down', pal: PAL.sklep, talk: async () => {
      const c = await choose(['TAK', 'NIE'], { x: 228, y: 120, w: 88, cancel: 1, prompt: 'KOLEJKA LINOWA: Zjechać na dół, do ORŁOWA?', promptW: 200 });
      if (c === 0) await warpTo({ map: 'orlowo', x: 11, y: 2, dir: 'down' });
    } },
    { id: 'liga_kibic', x: 6, y: 11, dir: 'up', pal: PAL.boy, lines: ['Przyjechałem kibicować! Elitarna Czwórka walczy jeden po drugim.', 'Między walkami nie ma leczenia. Weź HIPERMIKSTURY i OŻYWIACZE!'] }] });
makeCenter('liga', 4, 8);
MAPS.liga.doors['10,3'] = { map: 'liga_hol', x: 4, y: 6, dir: 'up' };

// ---------- wnętrza Ligi ----------
const ROOM = floor => [
  'WWWWVVWWWW',
  'WU' + floor + floor + 'VV' + floor + floor + 'UW',
  'W' + floor.repeat(3) + 'VV' + floor.repeat(3) + 'W',
  'W' + floor.repeat(3) + 'VV' + floor.repeat(3) + 'W',
  'WU' + floor + floor + 'VV' + floor + floor + 'UW',
  'W' + floor.repeat(3) + 'VV' + floor.repeat(3) + 'W',
  'W' + floor.repeat(3) + 'VV' + floor.repeat(3) + 'W',
  'WU' + floor + floor + 'VV' + floor + floor + 'UW',
  'W' + floor.repeat(3) + 'VV' + floor.repeat(3) + 'W',
  'WWWWWWWWWW'];
addMap('liga_hol', room('HOL KULFONOWEJ LIGI', [
  'WWWWVVWWWW',
  'WUrrVVrrUW',
  'WrrrVVrrrW',
  'WrrrVVrrrW',
  'WUrrVVrrUW',
  'WrrrVVrrrW',
  'WrrrVVrrrW',
  'WWWWEWWWWW'], { map: 'liga', x: 10, y: 4, dir: 'down' }, { music: 'route', npcs: [
    { id: 'liga_straz', x: 6, y: 2, dir: 'left', pal: PAL.straznik, lines: ['STRAŻNIK: Za tymi drzwiami czeka ELITARNA CZWÓRKA, a potem mistrz USZATEK.', 'Walczysz z nimi po kolei. Nie ma po drodze leczenia ani wyjścia.', 'Jeśli przegrasz – wracasz do Kulfocentrum i zaczynasz od pierwszego pokoju.'] }] }));

// pięciu przeciwników: Elitarna Czwórka i mistrz
const LIGA = [
  { id: 'e1', map: 'liga_1', title: 'POKÓJ LODU', floor: '*', name: 'PANI ŚNIEŻNA', pal: PAL.sniezna, money: 6000,
    team: [['pingwor', 50], ['soplor', 51], ['morsor', 51], ['szronlis', 52], ['polarnik', 53]],
    intro: ['PANI ŚNIEŻNA: Witaj w KULFONOWEJ LIDZE! Jestem pierwsza z ELITARNEJ CZWÓRKI.', 'Moje lodowe Kulfony zamrażają nawet ogień. Brrr... zaczynajmy!'],
    lose: ['PANI ŚNIEŻNA: Roztopiłeś mój lód... Brawo!'], after: 'Idź dalej. Następny pokój jest za drzwiami na górze.' },
  { id: 'e2', map: 'liga_2', title: 'POKÓJ BURZY', floor: '#', name: 'PAN GROMEK', pal: PAL.gromek, money: 6500,
    team: [['iskruszon', 52], ['piorunjez', 53], ['burzochmur', 53], ['burzowiec', 54], ['gromorozec', 55]],
    intro: ['PAN GROMEK: Bzzzt! Ja jestem drugi. Moje Kulfony są szybkie jak błyskawica!', 'Na prąd najlepsza jest ZIEMIA. Ciekawe, czy o tym wiesz!'],
    lose: ['PAN GROMEK: Zwarcie! Wygrałeś!'], after: 'Uważaj na trzeci pokój. Tam straszy... naprawdę!' },
  { id: 'e3', map: 'liga_3', title: 'POKÓJ CIENI', floor: ':', name: 'PANI ZJAWA', pal: PAL.zjawa, money: 7000,
    team: [['upiorak', 54], ['dyniostrach', 54], ['cienioszpon', 55], ['kotmrok', 56], ['mrokosmok', 57]],
    intro: ['PANI ZJAWA: Hi, hi, hi... Ciemno tu, prawda?', 'Zwykłe ciosy przez moje duchy przelatują. Pokaż, co jeszcze umiesz!'],
    lose: ['PANI ZJAWA: Rozproszyłeś cienie. Nieźle...'], after: 'Ostatni z Czwórki to PAN TYTAN. Twardy jak góra!' },
  { id: 'e4', map: 'liga_4', title: 'POKÓJ SKAŁY', floor: '%', name: 'PAN TYTAN', pal: PAL.tytan, money: 7500,
    team: [['piaskowaz', 56], ['glazor', 56], ['koziorozec', 57], ['wulkanor', 58], ['salamandron', 58]],
    intro: ['PAN TYTAN: Jestem najsilniejszy z ELITARNEJ CZWÓRKI.', 'Moje Kulfony to skały i lawa. Woda i trawa? Spróbuj!'],
    lose: ['PAN TYTAN: Skruszyłeś górę. Jesteś gotowy na MISTRZA.'], after: 'Za tymi drzwiami czeka mistrz USZATEK. Powodzenia!' },
  { id: 'uszatek', map: 'liga_mistrz', title: 'SALA MISTRZA', name: 'MISTRZ USZATEK', pal: PAL.uszatek, money: 15000, music: 'mistrz',
    team: [['orzeligo', 58], ['rekinor', 59], ['tygrognik', 59], ['zabor', 60], ['gromorozec', 60], ['kulfonidas', 62]],
    intro: ['MISTRZ USZATEK: A więc to ty! Słyszałem o tobie, ' + '%IMIE%' + '.', 'Sto lat nikt mnie nie pokonał. Ja i mój KULFONIDAS jesteśmy nierozłączni.', 'Pokaż mi wszystko, czego nauczyłeś się w podróży. Walczymy!'],
    lose: ['MISTRZ USZATEK: Niesamowite... Mój KULFONIDAS przegrał pierwszy raz w życiu.', 'Od dziś to TY jesteś MISTRZEM KULFONOWEJ LIGI!'] }];
const ROOM_NEXT = ['liga_2', 'liga_3', 'liga_4', 'liga_mistrz'];

// mega-ewolucja w trakcie walki
async function megaEvolve(E) {
  if (E.id !== 'kulfonidas') return;
  await sayAll(['MISTRZ USZATEK: Pora pokazać ci prawdziwą moc!', 'USZATEK unosi MEGAKAMIEŃ... KULFONIDAS zaczyna świecić!']);
  for (let i = 0; i < 6; i++) { screenFlash = 1; await wait(4); screenFlash = 0; await wait(6); }
  const ratio = E.hp / E.maxhp;
  E.id = 'megakulfonidas'; E.name = SP.megakulfonidas.name; calc(E); E.hp = Math.max(1, Math.round(E.maxhp * ratio)); E.dhp = E.hp;
  Sound.sfx('up'); await say('KULFONIDAS MEGAEWOLUUJE w MEGAKULFONIDASA!');
}

async function ligaOut(text) {   // wyjście awaryjne z Ligi (np. gdy wszystkie Kulfony zemdlały)
  G.flags.liga_etap = 0; save();
  await say(text); await warpTo({ map: 'liga', x: 10, y: 4, dir: 'down' });
}
function ligaTalk(k) {
  const C = LIGA[k - 1];
  return async () => {
    const st = G.flags.liga_etap || 0;
    if (k === 5 && G.flags.mistrz && st < 4) { await say('MISTRZ USZATEK: Gratuluję, mistrzu! Chcesz rewanżu? Przejdź znowu ELITARNĄ CZWÓRKĘ.'); await ligaOut('STRAŻNIK wyprowadza cię przed budynek Ligi.'); return; }
    if (st >= k) { await say(C.name + ': ' + C.after); return; }
    if (!G.party.some(m => m.hp > 0)) { await ligaOut('Twoje Kulfony nie mają sił do walki. STRAŻNIK wyprowadza cię z Ligi – wylecz je w Kulfocentrum!'); return; }
    await sayAll(C.intro.map(t => t.replace('%IMIE%', G.name)));
    const plus = G.flags.mistrz ? 8 : 0;   // rewanż po zostaniu mistrzem: silniejsze drużyny
    const r = await startBattle({ trainer: { id: C.id, name: C.name, leader: true, music: C.music, pal: C.pal,
      team: C.team.map(([s, l]) => [s, l + plus]), lose: C.lose, money: Math.round(C.money * (plus ? 1.5 : 1)), onSend: megaEvolve } });
    if (r === 'win') {
      G.flags.liga_etap = k; save();
      if (k < 5) await say(C.name + ': ' + C.after); else await ligaWin();
    } else if (r === 'lose') { G.flags.liga_etap = 0; save(); await say('Wyzwanie LIGI zaczniesz od nowa – od pierwszego pokoju. Nie poddawaj się!'); }
  };
}
LIGA.forEach((C, i) => {
  const k = i + 1;
  if (k <= 4) addMap(C.map, { name: C.title, music: 'route', indoor: true, tiles: ROOM(C.floor), entries: [[4, 8]],
    npcs: [{ id: C.id, x: 4, y: 3, dir: 'down', pal: C.pal, talk: ligaTalk(k) }] });
});
addMap('liga_mistrz', { name: 'SALA MISTRZA', music: 'route', indoor: true, entries: [[5, 10]], tiles: [
  'WWWWWWWWWWWW',
  'WUrrrVVrrrUW',
  'WrrrrVVrrrrW',
  'WrrrrVVrrrrW',
  'WUrrrVVrrrUW',
  'WrrrrVVrrrrW',
  'WrrrrVVrrrrW',
  'WUrrrVVrrrUW',
  'WrrrrVVrrrrW',
  'WrrrrVVrrrrW',
  'WUrrrVVrrrUW',
  'WWWWWWWWWWWW'],
  npcs: [{ id: 'uszatek', x: 5, y: 2, dir: 'down', pal: PAL.uszatek, talk: ligaTalk(5) }] });
// drzwi: hol → pokój 1 (z potwierdzeniem), pokój k → następny (dopiero po wygranej)
async function ligaStart() {
  if (!has8()) { await say('Drzwi się nie otwierają. Potrzeba ośmiu odznak.'); return; }
  if (!G.party.some(m => m.hp > 0)) { await say('Twoje Kulfony nie mają sił. Najpierw Kulfocentrum!'); return; }
  const c = await choose(['TAK', 'NIE'], { x: 228, y: 120, w: 88, cancel: 1, prompt: 'Wejść do LIGI? Nie będzie powrotu aż do końca wyzwania.', promptW: 200 });
  if (c !== 0) return;
  G.flags.liga_etap = 0; save();
  await warpTo({ map: 'liga_1', x: 4, y: 8, dir: 'up' });
}
for (const k of ['4,0', '5,0']) MAPS.liga_hol.doors[k] = ligaStart;
LIGA.slice(0, 4).forEach((C, i) => {
  const next = ROOM_NEXT[i], to = next === 'liga_mistrz' ? { map: next, x: 5, y: 10, dir: 'up' } : { map: next, x: 4, y: 8, dir: 'up' };
  for (const k of ['4,0', '5,0']) MAPS[C.map].doors[k] = async () => {
    if ((G.flags.liga_etap || 0) < i + 1) { await say('Drzwi są zamknięte. Najpierw pokonaj: ' + C.name + '!'); return; }
    await warpTo(to);
  };
});

// ---------- zwycięstwo nad mistrzem: Sala Sław, napisy, powrót do domu ----------
async function ligaWin() {
  const first = !G.flags.mistrz;
  G.flags.mistrz = 1; G.flags.liga_etap = 0;
  const d = new Date(), day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  G.hof = (G.hof || []).concat([{ d: day, team: G.party.map(m => ({ id: m.id, name: m.name, lvl: m.lvl })) }]).slice(-20);
  save();
  if (Net.profile) Net.chatSend('[LIGA] ' + G.name + ' pokonał mistrza USZATKA i jest MISTRZEM KULFONOWEJ LIGI!').catch(() => {});
  if (!first) {
    await sayAll(['MISTRZ USZATEK: Znowu mnie pokonałeś! Jesteś mistrzem nad mistrzami.', 'Twoja drużyna trafia do SALI SŁAW po raz ' + G.hof.length + '.']);
    await warpTo({ map: 'liga', x: 10, y: 4, dir: 'down' }); return;
  }
  await sayAll(['MISTRZ USZATEK: Chodź ze mną do SALI SŁAW.', 'Zapiszemy tam twoje imię i twoją drużynę. Na zawsze!',
    'I weź to: MISTRZOWSKA KULA. Złapie każdego Kulfona – naprawdę każdego. Użyj jej mądrze!']);
  G.bag.mistrzkula = (G.bag.mistrzkula || 0) + 1; Sound.sfx('up'); await say(G.name + ' otrzymuje MISTRZOWSKĄ KULĘ!');
  await say('MISTRZ USZATEK: Podobno w GROCIE PRADAWNYCH, za DOLINĄ MISTRZÓW, śpi dziki KULFONIDAS. Najstarszy ze wszystkich...');
  await credits();
  // powrót do domu – mama i tata czekają
  G.map = 'dom'; G.x = 4; G.y = 4; G.dir = 'right'; G.heal = { map: 'kulfonowo', x: 3, y: 6 }; healAll(); save();
  scene = 'overworld'; Sound.play('town'); showBanner(); await fade(0, 0.04);
  await sayAll(['MAMA ANIA: Kochanie! Widzieliśmy wszystko w telewizji! Jesteś MISTRZEM KULFONOWEJ LIGI!',
    'TATA JAREK: Wiedziałem, że dasz radę, mistrzu. Jestem z ciebie ogromnie dumny!',
    'MAMA ANIA: Zrobiłam twoje ulubione naleśniki. A potem może pomożesz mi trochę w domu?',
    'TATA JAREK: Hehe. A gdy odpoczniesz – za Ligą, w DOLINIE MISTRZÓW, czekają nowe przygody.',
    'TATA JAREK: Jak zechcesz wrócić do Ligi, pogadaj ze mną. Podwiozę cię autem!']);
}

// ---------- napisy końcowe ----------
const CR = { y: 0, h: 9999, lines: [] };
SCENES.credits = () => {
  ctx.fillStyle = '#101830'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const x = (i * 73) % W, y = (i * 131 + frame * (0.15 + (i % 3) * 0.1)) % H; ctx.fillStyle = i % 5 ? '#405080' : '#f8f0c0'; ctx.fillRect(x, y, 2, 2); }
  let y = CR.y;
  for (const l of CR.lines) {
    if (l.mon) { if (y > -60 && y < H) { const s = SP[l.mon]; ctx.drawImage(sprite(s.tpl, s.pal), W / 2 - 28, y, 56, 56); } y += 60; continue; }
    if (l.me) { if (y > -60 && y < H) ctx.drawImage(humanSprite('down', G.pal || PLAYER_PALS[G.color] || PLAYER_PALS[0]), W / 2 - 28, y, 56, 56); y += 60; continue; }
    if (y > -30 && y < H) txt(l.t, W / 2, y, l.c || '#f0f0f8', l.big ? 'bold 22px "Courier New",monospace' : 'bold 14px "Courier New",monospace', 'center');
    y += l.big ? 34 : (l.t ? 22 : 16);
  }
  CR.h = y - CR.y;
};
async function credits() {
  const t = Math.floor(G.time), hh = Math.floor(t / 3600), mm = String(Math.floor(t / 60) % 60).padStart(2, '0');
  const Y = '#f8d040', A = '#90c0f8';
  CR.lines = [{ t: GAME_NAME, big: true, c: Y }, { t: 'WIELKA WYPRAWA' }, { t: '' }, { t: '' },
    { t: 'MISTRZ KULFONOWEJ LIGI', c: A }, { me: 1 }, { t: G.name, big: true, c: Y }, { t: '' },
    { t: 'DRUŻYNA MISTRZA', c: A }];
  for (const m of G.party) CR.lines.push({ mon: m.id }, { t: m.name + '  Lv' + m.lvl }, { t: '' });
  CR.lines.push({ t: '' }, { t: 'Odznaki: ' + G.badges.length + '   Złapane Kulfony: ' + Object.keys(G.caught).filter(id => SP[id] && SP[id].n > 0).length + '/' + DEX.length }, { t: 'Czas gry: ' + hh + ' godz. ' + mm + ' min.' }, { t: '' }, { t: '' },
    { t: 'POMYSŁ I OPIEKA NAD GRĄ', c: A }, { t: 'TATA JAREK' }, { t: '' },
    { t: 'NAJLEPSZA MAMA NA ŚWIECIE', c: A }, { t: 'MAMA ANIA' }, { t: '' },
    { t: 'TESTERZY I MISTRZOWIE', c: A }, { t: 'FRANEK' }, { t: 'TYMEK' }, { t: '' },
    { t: 'PROGRAM, RYSUNKI I MUZYKA', c: A }, { t: 'CLAUDE (z tatą)' }, { t: '' },
    { t: 'W ROLACH GŁÓWNYCH', c: A }, { t: '100 KULFONÓW' }, { t: 'PROF. GAŁĄZKA' }, { t: 'ELITARNA CZWÓRKA' }, { t: 'MISTRZ USZATEK' }, { mon: 'kulfonidas' }, { t: '' }, { t: '' },
    { t: 'DZIĘKUJEMY ZA GRĘ!', big: true, c: Y }, { t: '' }, { t: 'Ale przygoda trwa dalej...' }, { t: 'Złapiesz wszystkie 100?' }, { t: '' }, { t: '' }, { t: '' }, { t: 'KONIEC', big: true, c: Y });
  CR.y = H; CR.h = 9999;
  await fade(1, 0.05); scene = 'credits'; Sound.play('final'); await fade(0, 0.05);
  await waitUntil(() => { CR.y -= (keys.a || keys.b) ? 3 : 0.6; return CR.y + CR.h < H / 2 - 40; });
  await wait(150);
  await fade(1, 0.03);
}

// ---------- DOLINA MISTRZÓW (po zakończeniu gry) ----------
addMap('dolina', { name: 'DOLINA MISTRZÓW', music: 'route', tiles: [
  'TTTTTTTTTTTTTTTTTTTT',
  'T,,,,,,,,TT,,,,,,,,T',
  'T,,,,,,,,TT,,,J,,,,T',
  'T,,TT,,,,,,,,,,,TT,T',
  'T,,TT,,,....,,,,TT,T',
  '.......,,,....,,,,,T',
  '.......,,,....,,,,,T',
  'T,,,,,,,,,..f.,,,,,T',
  'T,,TT,,,,,,,,,,,,,,T',
  'T,,TT,,,,~~~~,,,TT,T',
  'T,,,,,,,,~~~~,,,TT,T',
  'T,,,,f,,,,,,,,,,,,,T',
  'T,,,,,,,,,,,,,,,f,,T',
  'TTTTTTTTTTTTTTTTTTTT'],
  exits: { left: { map: 'liga', d: 0 } },
  warps: { '14,2': { map: 'grota', x: 10, y: 10, dir: 'up' } },
  wild: [['gromorozec', 55, 58, 12], ['tygrognik', 55, 58, 12], ['koziorozec', 55, 58, 12], ['krolowaula', 55, 58, 10], ['latarnik', 55, 58, 10], ['rekinor', 55, 58, 8], ['meduzor', 55, 57, 10], ['morskon', 55, 57, 10], ['misior', 55, 58, 10], ['mrokosmok', 58, 60, 3]],
  npcs: [
    { id: 'gajowiec_leg', x: 11, y: 4, dir: 'down', mon: { id: 'gajowiec', lvl: 62 }, flag: 'zlapany_gajowiec',
      lines: ['Wokół wyrastają kwiaty... Ktoś tu stąpa bardzo lekko.', 'GAJOWIEC! Strażnik Doliny patrzy ci prosto w oczy!'] },
    { id: 'dm_boguslaw', x: 5, y: 8, dir: 'right', pal: PAL.asTrener, trainer: true, range: 4, name: 'MISTRZ TRENINGU BOGDAN',
      team: [['tygrognik', 60], ['gromorozec', 60], ['krolowaula', 61]], before: ['Tu trenują tylko mistrzowie. Pokaż, czy zasługujesz na ten tytuł!'], lose: ['Prawdziwy mistrz. Szacunek!'], after: 'W GROCIE PRADAWNYCH jest jezioro. Mieszka w nim TSUNAMOR.', money: 3000 },
    { id: 'dm_julia', x: 16, y: 11, dir: 'left', pal: PAL.girl, trainer: true, range: 4, name: 'MISTRZYNI JULIA',
      team: [['meduzor', 60], ['latarnik', 61], ['rekinor', 62]], before: ['Kiedyś też byłam mistrzynią Ligi. Zobaczymy, kto lepszy!'], lose: ['Jesteś lepszy. Na razie!'], after: 'KULFONIDAS śpi na samym końcu groty. Weź MISTRZOWSKĄ KULĘ!', money: 3000 }] });

// ---------- GROTA PRADAWNYCH: TSUNAMOR i dziki KULFONIDAS ----------
addMap('grota', { name: 'GROTA PRADAWNYCH', music: 'route', cave: true, indoor: true, dark: true, tiles: [
  'OOOOOOOOOOOOOOOOOOOO',
  'O::::::O:::::::::::O',
  'O::~~~:O:::OOOO::::O',
  'O::~~~:::::O::O::X:O',
  'O::~~~::o::O::O::::O',
  'O:::::::::::::OO:OOO',
  'OOOO:::OOOO::::::::O',
  'O:::::::::O::o:::::O',
  'O::X::::::O:::::::OO',
  'O::::OOO:::::::::::O',
  'O::::O:::::::OOO:::O',
  'O:::::::::J::::::::O',
  'OOOOOOOOOOOOOOOOOOOO'],
  warps: { '10,11': { map: 'dolina', x: 14, y: 3, dir: 'down' } },
  chests: { '17,3': { id: 'ultrakula', n: 10 }, '3,8': { id: 'ozywiacz', n: 5 } },
  wild: [['mrokosmok', 58, 60, 8], ['cienioszpon', 56, 58, 18], ['upiorak', 56, 58, 14], ['rekinor', 56, 58, 10], ['salamandron', 56, 58, 12], ['piaskowaz', 56, 58, 12], ['polarnik', 56, 58, 8]],
  npcs: [
    { id: 'tsunamor_leg', x: 4, y: 5, dir: 'up', mon: { id: 'tsunamor', lvl: 62 }, flag: 'zlapany_tsunamor',
      lines: ['Woda w jeziorze zaczyna wirować...', 'TSUNAMOR wyskakuje z głębiny!'] },
    { id: 'kulfonidas_leg', x: 12, y: 3, dir: 'down', mon: { id: 'kulfonidas', lvl: 70 }, flag: 'zlapany_kulfonidas', need: 'mistrz',
      lines: ['W ciemności ktoś głośno chrapie... i ma OGROMNY nos.', 'To dziki KULFONIDAS! Najstarszy z Kulfonów budzi się!'] }] });

// ---------- PANI PRZYPOMINAJKA w każdym Kulfocentrum: przypomina ruchy (za darmo) ----------
async function tutorTalk() {
  await say('PANI PRZYPOMINAJKA: Pomogę twoim Kulfonom przypomnieć sobie ruchy, których jeszcze nie znają. Za darmo!');
  for (;;) {
    if (!G.party.length) { await say('Nie masz jeszcze Kulfonów.'); return; }
    const i = await partyScreen({ mode: 'view' }); if (i < 0) return;
    const m = G.party[i];
    const list = [...new Set(SP[m.id].learn.filter(([l, mid]) => l <= m.lvl && MV[mid] && !m.moves.some(x => x.id === mid)).map(([, mid]) => mid))];
    if (!list.length) { await say(m.name + ' zna już wszystkie ruchy ze swojego poziomu. Wróć, gdy awansuje!'); continue; }
    const k = await pickList('RUCHY: ' + m.name, list.map(id => MV[id].name + ' ' + MV[id].type.slice(0, 6) + (MV[id].pow ? ' ' + MV[id].pow : '')));
    if (k < 0) continue;
    await learnMove(m, list[k]); save();
  }
}

// ---------- KEYBOARD w domu: klawisze 1–0 grają nuty ----------
const P_FREQ = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50, 1174.66, 1318.51];
const P_NAME = ['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI', 'DO', 'RE', 'MI'];
const P_KEY = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const P_SONGS = [
  { name: 'WOLNE GRANIE' },
  { name: 'GAMA', seq: '1234567887654321', prize: ['superkula', 3] },
  { name: 'WLAZŁ KOTEK NA PŁOTEK', seq: '533422135533422131', prize: ['supermikstura', 3] },
  { name: 'ODA DO RADOŚCI', seq: '334554321123322334554321123211', prize: ['hipermikstura', 2] }];
const keyIdx = ch => ch === '0' ? 9 : +ch - 1;
function pianoNote(i) {
  Sound.unlock(); if (!Sound.ac) return;
  const t = Sound.ac.currentTime;
  Sound.note({ type: 'sq', duty: 0.25, vol: 0.45 }, P_FREQ[i], t, 0.4);
  Sound.note({ type: 'tri', vol: 0.5 }, P_FREQ[i] / 2, t, 0.4);
}
class Piano {
  constructor(r) { this.r = r; this.cur = 0; this.hl = new Array(10).fill(0); this.song = 0; this.pos = 0; this.won = []; this.msg = 'Naciskaj klawisze 1–0 na klawiaturze!'; this.ok = 0; }
  play(i) {
    pianoNote(i); this.hl[i] = 14; this.cur = i;
    const s = P_SONGS[this.song]; if (!s.seq) return;
    if (i === keyIdx(s.seq[this.pos])) {
      this.pos++; this.msg = 'Dobrze! Dalej...';
      if (this.pos >= s.seq.length) { this.pos = 0; this.ok = 90; this.msg = 'BRAWO! Zagrałeś całą melodię!'; if (!this.won.includes(this.song)) this.won.push(this.song); }
    } else this.msg = 'Ups! Teraz klawisz ' + s.seq[this.pos] + '.';
  }
  update() {
    for (let d = 0; d <= 9; d++) if (take('k' + d)) this.play(d === 0 ? 9 : d - 1);
    if (take('left')) this.cur = Math.max(0, this.cur - 1);
    if (take('right')) this.cur = Math.min(9, this.cur + 1);
    if (take('a')) this.play(this.cur);
    const ch = take('up') ? -1 : (take('down') || take('start')) ? 1 : 0;
    if (ch) { this.song = (this.song + ch + P_SONGS.length) % P_SONGS.length; this.pos = 0; this.msg = P_SONGS[this.song].seq ? 'Graj po kolei cyferki z góry!' : 'Graj, co chcesz!'; }
    for (let i = 0; i < 10; i++) if (this.hl[i]) this.hl[i]--;
    if (this.ok) this.ok--;
    if (take('b')) closeW(this, this.won);
  }
  draw() {
    ctx.fillStyle = '#2a2236'; ctx.fillRect(0, 0, W, H);
    txt('KEYBOARD', W / 2, 8, '#f8d040', 'bold 20px "Courier New",monospace', 'center');
    const s = P_SONGS[this.song];
    txt('◄ ' + s.name + ' ►', W / 2, 34, '#ffffff', 'bold 13px "Courier New",monospace', 'center');
    if (s.seq) {   // nuty do zagrania: zielone – zagrane, żółta – teraz
      const n = s.seq.length, cw = Math.min(10, Math.floor(300 / n)), x0 = W / 2 - n * cw / 2;
      for (let j = 0; j < n; j++) txt(s.seq[j], x0 + j * cw + cw / 2, 56, j < this.pos ? '#60d060' : j === this.pos ? '#f8d040' : '#a0a0b8', 'bold 12px "Courier New",monospace', 'center');
    }
    txt(this.msg, W / 2, 78, this.ok ? '#f8d040' : '#d0d0e0', 'bold 12px "Courier New",monospace', 'center');
    const kx = 10, kw = 30, ky = 100, kh = 120;
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = this.hl[i] ? '#f8e060' : '#f8f8f8'; ctx.fillRect(kx + i * kw, ky, kw - 2, kh);
      ctx.fillStyle = '#202028'; ctx.fillRect(kx + i * kw + kw - 2, ky, 2, kh);
      txt(P_NAME[i], kx + i * kw + kw / 2 - 1, ky + kh - 40, '#806070', 'bold 10px "Courier New",monospace', 'center');
      txt(P_KEY[i], kx + i * kw + kw / 2 - 1, ky + kh - 22, '#202020', 'bold 15px "Courier New",monospace', 'center');
    }
    for (const i of [0, 1, 3, 4, 5, 7, 8]) { ctx.fillStyle = '#181820'; ctx.fillRect(kx + i * kw + kw - 9, ky, 16, 70); }
    if (s.seq) { const nx = keyIdx(s.seq[this.pos]); ctx.fillStyle = '#f8d040'; ctx.fillRect(kx + nx * kw + 4, ky + kh + 4, kw - 10, 4); }
    { const ax = kx + this.cur * kw + kw / 2 - 1; ctx.fillStyle = '#f8f8f8'; ctx.beginPath(); ctx.moveTo(ax - 8, ky + kh + 22); ctx.lineTo(ax + 8, ky + kh + 22); ctx.lineTo(ax, ky + kh + 12); ctx.fill(); }
    txt('1–0 albo A: graj   ←→: klawisz', W / 2, 250, '#c0c0d0', 'bold 11px "Courier New",monospace', 'center');
    txt('↑↓: melodia     B: koniec', W / 2, 266, '#c0c0d0', 'bold 11px "Courier New",monospace', 'center');
  }
}
async function pianoOpen() {
  await say('To KEYBOARD taty! Klawisze mają cyferki od 1 do 0.');
  Sound.unlock(); Sound.stop(); Sound.cur = null;
  if (Sound.master) Sound.master.gain.value = 0.18;   // keyboard gra zawsze, nawet przy wyłączonej muzyce
  const won = await new Promise(r => stack.push(new Piano(r)));
  if (Sound.master) Sound.master.gain.value = Sound.muted ? 0 : 0.18;
  Sound.play(MAPS[G.map].music);
  for (const i of won) {
    const s = P_SONGS[i], f = 'keyboard_' + i; if (!s.prize || G.flags[f]) continue;
    G.flags[f] = 1; G.bag[s.prize[0]] = (G.bag[s.prize[0]] || 0) + s.prize[1]; Sound.sfx('up');
    await say('TATA JAREK: Brawo, zagrałeś „' + s.name + '”! Masz ode mnie ' + s.prize[1] + '× ' + ITEMS[s.prize[0]].name + '.');
    await say('TATA JAREK: A teraz zagraj to na prawdziwym instrumencie – to też obowiązek z bonusem!');
  }
  save();
}
TILE_ACT.Z = pianoOpen;

// ---------- DOM: keyboard i tata ----------
setCh(MAPS.dom.tiles, 5, 1, 'Z'); setCh(MAPS.dom.tiles, 6, 1, 'Z');
MAPS.dom.npcs.push({ id: 'tata_dom', x: 7, y: 5, dir: 'left', pal: PAL.tata, talk: async () => {
  if (!G.flags.mistrz) {
    await sayAll(['TATA JAREK: Cześć, mistrzu! Widzisz ten KEYBOARD? Podejdź i naciśnij A.', 'Grasz cyferkami od 1 do 0. Jak zagrasz całą melodię, dostaniesz nagrodę!']);
    if (G.badges.length >= 8) await say('TATA JAREK: Osiem odznak?! Leć do ORŁOWA – STRAŻNIK otworzy ci bramę LIGI!');
    return;
  }
  const c = await choose(['DO LIGI', 'DO ORŁOWA', 'ZOSTAJĘ'], { x: 150, y: 40, w: 166, cancel: 2, prompt: 'TATA JAREK: Gdzie cię podwieźć autem, mistrzu?' });
  if (c === 0) await warpTo({ map: 'liga', x: 15, y: 10, dir: 'down' });
  else if (c === 1) await warpTo({ map: 'orlowo', x: 11, y: 2, dir: 'down' });
  else await say('TATA JAREK: To może zagramy coś na KEYBOARDZIE?');
} });

// ---------- LABORATORIUM: nagrody za Kulfodex aż do 100 + brakujące startery ----------
const REW = [[5, 'superkula', 3], [10, 'supermikstura', 3], [15, 'superkula', 5], [20, 'supermikstura', 5], [25, 'superkula', 10],
  [35, 'hipermikstura', 3], [45, 'ultrakula', 5], [60, 'ozywiacz', 3], [80, 'hipermikstura', 10], [100, 'mistrzkula', 1]];
const asyst = MAPS.lab.npcs.find(n => n.id === 'asystentka');
if (asyst) asyst.talk = async () => {
  const n = Object.keys(G.caught).filter(id => SP[id] && SP[id].n > 0).length;
  await say('ASYSTENTKA KASIA: Profesor prosił, żebym sprawdzała twój KULFODEX. Złapane: ' + n + '/' + DEX.length + '.');
  let got = false;
  for (const [need, item, cnt] of REW) {
    const f = 'dex_' + need;
    if (n >= need && !G.flags[f]) { G.flags[f] = 1; G.bag[item] = (G.bag[item] || 0) + cnt; Sound.sfx('up'); got = true; await say('Za ' + need + ' złapanych: ' + cnt + '× ' + ITEMS[item].name + '! Gratulacje!'); }
  }
  if (n >= 30 && !G.flags.dex_startery) {   // dwa startery, których gracz nie wybrał na początku
    G.flags.dex_startery = 1; got = true;
    await say('ASYSTENTKA KASIA: Profesor mówi, że zasłużyłeś na coś wyjątkowego...');
    for (const id of ['iskrolis', 'kropelak', 'listkot'].filter(id => !G.caught[id])) {
      const m = makeMon(id, 10); markCaught(id);
      if (G.party.length < 6) G.party.push(m); else G.box.push(m);
      Sound.sfx('up'); await say('Dołącza do ciebie ' + m.name + '!' + (G.party.includes(m) ? '' : ' (trafia do SKRZYNKI)'));
    }
  }
  if (n >= DEX.length && !G.flags.dex_komplet) { G.flags.dex_komplet = 1; await sayAll(['ASYSTENTKA KASIA: STO! KULFODEX JEST KOMPLETNY!', 'Profesor GAŁĄZKA płacze ze szczęścia. Jesteś najlepszym badaczem Kulfonów na świecie!']); }
  const next = REW.find(([need]) => n < need), nextS = n < 30 && !G.flags.dex_startery;
  if (nextS && (!next || 30 < next[0])) await say('Przy 30 złapanych Kulfonach profesor ma dla ciebie niespodziankę!');
  else if (next) await say((got ? 'Następna' : 'Najbliższa') + ' nagroda przy ' + next[0] + ' złapanych Kulfonach. Powodzenia!');
  else if (!got) await say('Zdobyłeś wszystkie nagrody! Profesor jest zachwycony.');
  save();
};

// ---------- PANI PRZYPOMINAJKA we wszystkich Kulfocentrach ----------
for (const [id, m] of Object.entries(MAPS)) if (id.startsWith('centrum_') && !m.npcs.some(n => n.id === id + '_przyp'))
  m.npcs.push({ id: id + '_przyp', x: 8, y: 1, dir: 'down', pal: PAL.przypom, talk: tutorTalk });

window.K6 = { LIGA, credits, ligaWin, megaEvolve };   // do testów
})();

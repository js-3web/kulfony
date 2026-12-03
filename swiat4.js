/* =====================================================================
   KULFONY – PACZKA ŚWIATA nr 4 (wersja 0.6)
   Iskrzyce → MROŹNA PRZEŁĘCZ → SZRONOWO (liderka ŚNIEŻKA, lód)
   → MGLISTY LAS → MGLISKO (lider MROCZEK, duchy) + WIEŻA DUCHÓW
   Nowe typy: LODOWY i DUCH. 13 nowych Kulfonów (razem 45), legenda WIDMOR.
   Plik tylko DOPISUJE do świata – zapisy graczy działają bez zmian.
   ===================================================================== */
'use strict';
(function () {

// ---------- nowe szablony grafik ----------
Object.assign(TPL, {
  penguin: [
    '................',
    '.....kkkkk......',
    '....kaaaaak.....',
    '...kaawwkaak....',
    '...kaawkwaak....',
    '...kaaccaaak....',
    '..kaabbbbbaak...',
    '.kaabbbbbbbaak..',
    '.kaabbbbbbbaak..',
    'kaaabbbbbbbaaak.',
    '.kaabbbbbbbaak..',
    '..kaabbbbbaak...',
    '...kkbbbbbkk....',
    '...kcck.kcck....',
    '................'],
  seal: [
    '................',
    '................',
    '................',
    '......kkkkk.....',
    '....kkaaaaakk...',
    '...kaawkaawkak..',
    '...kaaaaccaaak..',
    '..kaaaawwwaaak..',
    '.kaaaaaaaaaaaak.',
    'kaabbbbbbbbbaaak',
    'kabbbbbbbbbbbaak',
    '.kkbbbbbbbbbbkk.',
    '..kk.kkkkkk.kkk.',
    '.kck.......kck..',
    '................'],
  ghost: [
    '................',
    '.....kkkkkk.....',
    '....kaaaaaak....',
    '...kaaaaaaaak...',
    '..kaawwaawwaak..',
    '..kaawkaawkaak..',
    '..kaaaaaaaaaak..',
    '..kaaaacccaaak..',
    '..kaaaaccaaaak..',
    '.kaaaaaaaaaaaak.',
    '.kaaaaaaaaaaaak.',
    'kaaaaaaaaaaaaaak',
    'kaakaakaakaakaak',
    'kak.kak.kak.kak.',
    '.k...k...k...k..',
    '................'],
  pumpkin: [
    '.......kk.......',
    '.......kck......',
    '......kcck......',
    '...kkkkkkkkkk...',
    '..kaabaabaabak..',
    '.kaabaabaabaaak.',
    '.kabkkaaaakkbak.',
    'kaabwkaabawkbaak',
    'kaabaaabaaabaaak',
    'kaabakkkkkkabaak',
    'kaabaakwwkaabaak',
    '.kabaaakkaaabak.',
    '.kaabaabaabaaak.',
    '..kkkkkkkkkkkk..',
    '................'],
  deer: [
    '.k.k......k.k...',
    '.kck......kck...',
    '..kck....kck....',
    '...kckkkkkck....',
    '....kaaaaak.....',
    '...kawkaawkk....',
    '...kaaaaaaak....',
    '....kaabaak.....',
    '....kkaakkk.....',
    '...kaaaaaaaak...',
    '..kaawaaawaaak..',
    '..kaaaaaaaaaak..',
    '..kakk....kkak..',
    '..kak......kak..',
    '..kk........kk..',
    '................']
});

// ---------- typy LODOWY i DUCH ----------
EFF['LODOWY'] = { 'TRAWA': 2, 'LATAJĄCY': 2, 'ZIEMNY': 2, 'OGIEŃ': .5, 'WODA': .5, 'LODOWY': .5 };
EFF['OGIEŃ']['LODOWY'] = 2;
EFF['DUCH'] = { 'DUCH': 2, 'NORMALNY': 0 };
EFF['NORMALNY'] = Object.assign(EFF['NORMALNY'] || {}, { 'DUCH': 0 });   // zwykłe ataki przelatują przez duchy!
EFF['ROBAL']['DUCH'] = .5;

Object.assign(MV, {
  szron: { name: 'SZRON', type: 'LODOWY', pow: 40, acc: 100, pp: 30 },
  zamiec: { name: 'ZAMIEĆ', type: 'LODOWY', pow: 75, acc: 90, pp: 10 },
  straszenie: { name: 'STRASZENIE', type: 'DUCH', pow: 40, acc: 100, pp: 30 },
  cien: { name: 'CIENISTA KULA', type: 'DUCH', pow: 70, acc: 95, pp: 15 },
  mgla: { name: 'MGŁA', type: 'DUCH', pow: 0, acc: 100, pp: 20, eff: ['atk', -1] }
});
// Kulfony, które w późniejszej grze przydadzą się na lód i duchy
SP.iskrolis.learn.push([30, 'zamiec']); SP.plomylis.learn.push([30, 'zamiec']);
SP.kropelak.learn.push([30, 'zamiec']); SP.kropelor.learn.push([30, 'zamiec']);
SP.nietoperek.learn.push([26, 'cien']); SP.mrokolot.learn.push([26, 'cien']);
SP.sowka.learn.push([26, 'cien']); SP.sowiarz.learn.push([26, 'cien']);

// ---------- nowe Kulfony ----------
Object.assign(SP, {
  pingwinek: { n: 33, name: 'PINGWINEK', type: 'LODOWY', base: [50, 55, 50, 50], exp: 66, rate: 180, tpl: 'penguin', pal: ['#203048', '#f8f8f8', '#f0a030'],
    learn: [[1, 'szarza'], [1, 'szron'], [14, 'ugryzienie'], [22, 'babelki'], [30, 'zamiec']], evo: [30, 'pingwor'],
    desc: 'Ślizga się na brzuchu szybciej, niż biega. Uwielbia zjeżdżalnie.' },
  pingwor: { n: 34, name: 'PINGWOR', type: 'LODOWY', base: [80, 85, 75, 65], exp: 170, rate: 45, tpl: 'penguin', pal: ['#101828', '#e0f0ff', '#f8d040'],
    learn: [[1, 'szarza'], [1, 'szron'], [14, 'ugryzienie'], [22, 'babelki'], [30, 'zamiec']], desc: 'Cesarz lodowych pól. Nosi koronę ze szronu.' },
  fokusia: { n: 35, name: 'FOKUSIA', type: 'LODOWY', base: [65, 45, 60, 40], exp: 68, rate: 170, tpl: 'seal', pal: ['#b0c0d0', '#f0f4f8', '#303040'],
    learn: [[1, 'szarza'], [1, 'machniecie'], [10, 'szron'], [20, 'babelki'], [28, 'strzal']], evo: [32, 'morsor'],
    desc: 'Klaszcze płetwami, gdy jest szczęśliwa. Czyli prawie zawsze.' },
  morsor: { n: 36, name: 'MORSOR', type: 'LODOWY', base: [100, 80, 85, 45], exp: 180, rate: 45, tpl: 'seal', pal: ['#806050', '#c0a090', '#f8f8f0'],
    learn: [[1, 'szarza'], [1, 'machniecie'], [10, 'szron'], [20, 'babelki'], [28, 'strzal'], [34, 'zamiec']], desc: 'Ma wielkie kły i jeszcze większe serce.' },
  szronlis: { n: 37, name: 'SZRONLIS', type: 'LODOWY', base: [65, 75, 60, 95], exp: 160, rate: 60, tpl: 'fox', pal: ['#f0f8ff', '#a0d0f0', '#60b0f0'],
    learn: [[1, 'drapniecie'], [1, 'szron'], [20, 'ugryzienie'], [28, 'zamiec']], desc: 'Rzadki. Biegnie po śniegu, nie zostawiając śladów.' },
  jelonek: { n: 38, name: 'JELONEK', type: 'NORMALNY', base: [55, 60, 50, 70], exp: 64, rate: 180, tpl: 'deer', pal: ['#c08050', '#f0e0c0', '#806040'],
    learn: [[1, 'szarza'], [1, 'warkniecie'], [16, 'ugryzienie']], evo: [30, 'jelenior'], desc: 'Płochliwy, ale ciekawski. Zagląda ludziom do okien.' },
  jelenior: { n: 39, name: 'JELENIOR', type: 'NORMALNY', base: [85, 90, 70, 85], exp: 170, rate: 45, tpl: 'deer', pal: ['#905830', '#e0c8a0', '#604020'],
    learn: [[1, 'szarza'], [1, 'warkniecie'], [16, 'ugryzienie']], desc: 'Jego poroże rośnie przez całe życie. Najstarsze sięgają chmur.' },
  duszek: { n: 40, name: 'DUSZEK', type: 'DUCH', base: [45, 55, 45, 70], exp: 70, rate: 170, tpl: 'ghost', pal: ['#f0f0ff', '#c0c0e0', '#6040a0'],
    learn: [[1, 'straszenie'], [1, 'mgla'], [24, 'cien']], evo: [30, 'upiorak'], desc: 'Psoci w nocy: chowa skarpetki i gasi lampki. Nie jest groźny.' },
  upiorak: { n: 41, name: 'UPIORAK', type: 'DUCH', base: [70, 90, 65, 90], exp: 175, rate: 45, tpl: 'ghost', pal: ['#c0b0e0', '#8060c0', '#f04080'],
    learn: [[1, 'straszenie'], [1, 'mgla'], [24, 'cien']], desc: 'Przenika przez ściany. Lubi straszyć, ale tylko na niby.' },
  dyniok: { n: 42, name: 'DYNIOK', type: 'DUCH', base: [60, 60, 70, 40], exp: 70, rate: 160, tpl: 'pumpkin', pal: ['#f08020', '#c05010', '#40a040'],
    learn: [[1, 'szarza'], [1, 'straszenie'], [16, 'bicz'], [26, 'cien']], evo: [32, 'dyniostrach'], desc: 'W środku świeci się jak latarenka.' },
  dyniostrach: { n: 43, name: 'DYNIOSTRACH', type: 'DUCH', base: [85, 80, 95, 50], exp: 180, rate: 45, tpl: 'pumpkin', pal: ['#d05010', '#802000', '#204020'],
    learn: [[1, 'szarza'], [1, 'straszenie'], [16, 'bicz'], [26, 'cien'], [34, 'liscie']], desc: 'Jego uśmiech świeci w ciemnym lesie. Lepiej się nie zgubić.' },
  kotmrok: { n: 44, name: 'KOTMROK', type: 'DUCH', base: [65, 85, 60, 100], exp: 165, rate: 60, tpl: 'cat', pal: ['#403050', '#a080c0', '#f0e040'],
    learn: [[1, 'drapniecie'], [1, 'straszenie'], [20, 'mgla'], [28, 'cien']], desc: 'Rzadki. Widać go tylko kątem oka. Zawsze trafia na cztery łapy.' },
  widmor: { n: 45, name: 'WIDMOR', type: 'DUCH', base: [95, 105, 90, 100], exp: 240, rate: 15, tpl: 'orb', pal: ['#d0b0f8', '#6030a0', '#f8f0ff'],
    learn: [[1, 'cien'], [1, 'mgla'], [1, 'straszenie'], [40, 'zamiec']], desc: 'LEGENDA Wieży Duchów. Strażnik wszystkich zagubionych Kulfonów. Jest tylko jeden.' }
});
DEX.length = 0;
for (let n = 1; n <= 100; n++) DEX.push(Object.keys(SP).find(k => SP[k].n === n) || null);
RARE.push('szronlis', 'kotmrok', 'pingwinek', 'duszek');

// ---------- postacie ----------
PAL.sniezka = ['#f8d8c0', '#a0d8f8', '#ffffff', '#4080c0', '#f0f0f8'];
PAL.mroczek = ['#d8c0d0', '#402858', '#202020', '#302040', '#100810'];
PAL.narciarz = ['#f8c8a0', '#e04040', '#f0f0f0', '#303050', '#583818'];
PAL.medium = ['#f0d0c0', '#6040a0', '#e0c040', '#402860', '#202020'];

// ---------- Iskrzyce: droga na wschód ----------
MAPS.iskrzyce.tiles[8] = '====================';
MAPS.iskrzyce.exits.right = { map: 'sciezka4', d: -3 };
MAPS.iskrzyce.npcs.find(n => n.id === 'isk2').lines = ['Na wschód stąd wiedzie MROŹNA PRZEŁĘCZ.', 'Weź ciepłą czapkę! A na lodowe Kulfony najlepszy jest ogień.'];

// ---------- ŚCIEŻKA 4 – Mroźna Przełęcz ----------
addMap('sciezka4', { name: 'MROŹNA PRZEŁĘCZ', music: 'route', tiles: [
  'YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY',
  'Y*****;;;;;;*****YYY*****;;;;;***Y',
  'Y*YY**;;;;;;*****YYY*****;;;;;***Y',
  'Y*YY*************;;;;**S********YY',
  'Y*******;;;;*****;;;;*****;;;****Y',
  '======;;;;;;===========;;;;;======',
  'Y=====;;;;;;===========;;;;;=====Y',
  'Y*******;;;;*****;;;;*****;;;****Y',
  'Y**OO************;;;;*******OO***Y',
  'Y****YYYY****;;;;;;****YYYY******Y',
  'Y****YYYY****;;;;;;****YYYY******Y',
  'YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY'],
  exits: { left: { map: 'iskrzyce', d: 3 }, right: { map: 'szronowo', d: 2 } },
  wild: [['pingwinek', 24, 27, 28], ['jelonek', 24, 27, 26], ['fokusia', 25, 27, 20], ['sowka', 25, 27, 10], ['kamyczek', 25, 27, 10], ['szronlis', 27, 28, 6]],
  signs: { '23,3': 'MROŹNA PRZEŁĘCZ. Na wschód: SZRONOWO. Uwaga – śliskie Kulfony!' },
  npcs: [
    { id: 's4_narciarz', x: 15, y: 3, dir: 'down', pal: PAL.narciarz, trainer: true, range: 3, name: 'NARCIARZ BRUNO',
      team: [['pingwinek', 26], ['jelonek', 27]], before: ['Zjeżdżam prosto na ciebie! Do walki!'], lose: ['Wywrotka...'], after: 'Na lód działa ogień. A ogień gaśnie od wody. Proste!', money: 400 },
    { id: 's4_hania', x: 19, y: 8, dir: 'up', pal: PAL.skaut, trainer: true, range: 3, name: 'POLARNICZKA HANIA',
      team: [['fokusia', 27], ['sowka', 27], ['pingwinek', 28]], before: ['Zimno ci? Zaraz się rozgrzejesz w walce!'], lose: ['Brrr... przegrałam!'], after: 'Liderka ŚNIEŻKA trenuje od małego. Jest naprawdę dobra.', money: 450 },
    { id: 's4_lesnik', x: 29, y: 2, dir: 'down', pal: PAL.las, trainer: true, range: 3, name: 'LEŚNIK TADEK',
      team: [['jelonek', 27], ['kamyczek', 27], ['jelonek', 29]], before: ['Tu chodzą jelonki. Uważaj, gdzie stąpasz!'], lose: ['Dobra, dobra, przechodź.'], after: 'SZRONLISA widziałem tylko raz w życiu. Biegł jak wiatr.', money: 420 }] });

// ---------- SZRONOWO – zimowe miasteczko (liderka ŚNIEŻKA) ----------
addMap('szronowo', { name: 'SZRONOWO', music: 'town', tiles: [
  'YYYYYYYYY==YYYYYYYYY',
  'Y********==********Y',
  'Y*RRRRR**==**RRRRR*Y',
  'Y*RRRRR**==**RRRRR*Y',
  'Y*HHCHH**==**HHGHH*Y',
  'Y***=****==****=***Y',
  'Y***============***Y',
  '=====*****S********Y',
  'Y******************Y',
  'Y**;;*****YY****;;*Y',
  'Y*******YYYY*******Y',
  'Y******************Y',
  'Y******************Y',
  'YYYYYYYYYYYYYYYYYYYY'],
  exits: { left: { map: 'sciezka4', d: -2 }, up: { map: 'sciezka5', d: -2 } },
  signs: { '10,7': 'SZRONOWO – tu zima trwa cały rok. SALA KULFONOWA: liderka ŚNIEŻKA.' },
  npcs: [
    { id: 'szr1', x: 6, y: 9, dir: 'right', pal: PAL.girl, lines: ['Lodowe Kulfony nie lubią ognia ani walki z Kulfonami WODNYMI.', 'Za to TRAWA, LATAJĄCE i ZIEMNE bardzo się ich boją!'] },
    { id: 'szr2', x: 14, y: 11, dir: 'left', pal: PAL.old, lines: ['Na północy jest MGLISTY LAS, a za nim MGLISKO.', 'Mówią, że tam nawet zwykłe ataki przelatują przez Kulfony jak przez powietrze...'] }] });
makeCenter('szronowo', 4, 4);
makeGymRoom('szronowo', 15, 4, 'LIDERKA ŚNIEŻKA', PAL.sniezka,
  makeGym({ id: 'sniezka', badge: 'SZRON', badgeName: 'SZRONU', name: 'LIDERKA ŚNIEŻKA', pal: PAL.sniezka,
    team: [['pingwinek', 28], ['fokusia', 29], ['szronlis', 30], ['pingwor', 32]], money: 2400,
    intro: ['SALA KULFONOWA SZRONOWA', 'LIDERKA ŚNIEŻKA: Witaj w mojej zimowej krainie!', 'Moje Kulfony zamrożą każdy atak. Gotowy na zamieć?'],
    lose: ['LIDERKA ŚNIEŻKA: Roztopiłeś mój lód! Brawo!'],
    again: 'Twoja ODZNAKA SZRONU błyszczy jak sopel!',
    after: ['LIDERKA ŚNIEŻKA: Na północy leży MGLISTY LAS i miasto MGLISKO.', 'Lider MROCZEK trenuje Kulfony-duchy. Zwykłe ataki ich nie ranią – pamiętaj o tym!'] }),
  { id: 'u_igor', name: 'ŁYŻWIARZ IGOR', pal: PAL.narciarz, team: [['pingwinek', 27], ['fokusia', 28]],
    before: ['Zanim dojedziesz do liderki, musisz pokonać mnie!'], lose: ['Poślizgnąłem się...'], after: 'Liderka ŚNIEŻKA ma PINGWORA. To prawdziwy cesarz!', money: 380 });

// ---------- ŚCIEŻKA 5 – Mglisty Las ----------
addMap('sciezka5', { name: 'MGLISTY LAS', music: 'route', fog: true, tiles: [
  'TTTTTTT==TTTTTTT',
  'T.....,==,.....T',
  'T.,,,,,==,,,,,.T',
  'T.,,TT.==.TT,,.T',
  'T......==......T',
  'TTTT...==...TTTT',
  'T,,,...==...,,,T',
  'T,,,,,,,,,,,,,,T',
  'T,,,,,,,,,,,,,,T',
  'T......==......T',
  'T.S.TT.==.TT...T',
  'T......==......T',
  'TTT....==....TTT',
  'T,,,,..==..,,,,T',
  'T,,,,..==..,,,,T',
  'T......==......T',
  'T..TTTT==TTTT..T',
  'T......==......T',
  'T,,,,,,==,,,,,,T',
  'T,,,,,,==,,,,,,T',
  'T......==......T',
  'TT.....==.....TT',
  'T..ff..==..ff..T',
  'T......==......T',
  'T,,,...==...,,,T',
  'T,,,...==...,,,T',
  'T......==......T',
  'TTTTTTT==TTTTTTT'],
  exits: { down: { map: 'szronowo', d: 2 }, up: { map: 'mglisko', d: 2 } },
  wild: [['duszek', 28, 31, 30], ['dyniok', 28, 31, 25], ['nietoperek', 28, 30, 15], ['mrokolot', 30, 32, 10], ['grzybek', 28, 30, 12], ['kotmrok', 31, 32, 5], ['jelonek', 28, 30, 8]],
  signs: { '2,10': 'MGLISTY LAS. Nie zbaczaj ze ścieżki! Na północ: MGLISKO.' },
  npcs: [
    { id: 's5_jola', x: 4, y: 11, dir: 'right', pal: PAL.medium, trainer: true, range: 4, name: 'WRÓŻKA JOLA',
      team: [['duszek', 29], ['dyniok', 30]], before: ['Widzę w kryształowej kuli... twoją przegraną!'], lose: ['Kula się pomyliła...'], after: 'Na duchy działają tylko ataki DUCHA. Zwykłe uderzenia przez nie przelatują!', money: 480 },
    { id: 's5_kacper', x: 11, y: 17, dir: 'left', pal: PAL.boy, trainer: true, range: 4, name: 'ODKRYWCA KACPER',
      team: [['mrokolot', 30], ['grzybek', 30], ['duszek', 31]], before: ['Zgubiłem się w mgle... ale walczyć umiem!'], lose: ['Teraz już na pewno się zgubiłem.'], after: 'Mówią, że w WIEŻY DUCHÓW mieszka WIDMOR. Brr...', money: 500 },
    { id: 's5_ula', x: 12, y: 4, dir: 'left', pal: PAL.girl, trainer: true, range: 4, name: 'HARCERKA ULA',
      team: [['jelonek', 30], ['dyniok', 31], ['sowiarz', 31]], before: ['Czuwaj! Ostatnia próba przed Mgliskiem!'], lose: ['Czuwaj... ty wygrałeś.'], after: 'MGLISKO jest tuż za mgłą. Trzymaj się ścieżki!', money: 520 }] });

// ---------- MGLISKO – miasto we mgle (lider MROCZEK) + WIEŻA DUCHÓW ----------
addMap('mglisko', { name: 'MGLISKO', music: 'town', fog: true, tiles: [
  'TTTTTTTTTTTTTTTTTTTT',
  'T..RRRR...RRRRRRR..T',
  'T..RRRR...RRRRRRR..T',
  'T..HHDH...HHHGHHH..T',
  'T....=.......=.....T',
  'T....========......T',
  'T.RRRRR..==........T',
  'T.RRRRR..==...S....T',
  'T.HHCHH..==........T',
  'T...=....==..ff....T',
  'T...=======........T',
  'T..ff....==.....ff.T',
  'T........==........T',
  'TTTTTTTTT==TTTTTTTTT'],
  exits: { down: { map: 'sciezka5', d: -2 } },
  signs: { '14,7': 'MGLISKO – miasto, w którym mgła nigdy nie opada. SALA KULFONOWA: lider MROCZEK. Na północnym zachodzie: WIEŻA DUCHÓW.' },
  npcs: [
    { id: 'mgl1', x: 16, y: 9, dir: 'left', pal: PAL.old, lines: ['WIEŻA DUCHÓW stoi tu od zawsze.', 'Na samej górze krąży WIDMOR – strażnik zagubionych Kulfonów.'] },
    { id: 'mgl2', x: 7, y: 12, dir: 'up', pal: PAL.boy, lines: ['Moja SÓWKA nauczyła się CIENISTEJ KULI!', 'Na duchy działa świetnie. Spróbuj z Kulfonami latającymi!'] }] });
makeCenter('mglisko', 4, 8);
makeGymRoom('mglisko', 13, 3, 'LIDER MROCZEK', PAL.mroczek,
  makeGym({ id: 'mroczek', badge: 'CIEN', badgeName: 'CIENIA', name: 'LIDER MROCZEK', pal: PAL.mroczek,
    team: [['duszek', 32], ['dyniok', 33], ['kotmrok', 34], ['upiorak', 36]], money: 3000,
    intro: ['SALA KULFONOWA MGLISKA', 'LIDER MROCZEK: Ciii... Słyszysz? To szepczą moje Kulfony.', 'Zwykłe ataki przez nie przelatują. Ciekawe, co wymyślisz!'],
    lose: ['LIDER MROCZEK: Rozwiałeś mgłę... Należy ci się odznaka.'],
    again: 'Twoja ODZNAKA CIENIA ciemnieje, gdy zbliża się duch.',
    after: ['LIDER MROCZEK: Masz już pięć odznak. Mistrz USZATEK zaczyna o tobie słyszeć.', 'Dalsza droga otworzy się w następnej aktualizacji gry.', 'Do tego czasu zajrzyj na szczyt WIEŻY DUCHÓW... jeśli się odważysz.'] }),
  { id: 'u_lena', name: 'MEDIUM LENA', pal: PAL.medium, team: [['duszek', 31], ['dyniok', 32]],
    before: ['Duchy mówią mi, że przegrasz!'], lose: ['Duchy kłamały...'], after: 'Lider MROCZEK ma UPIORAKA. Przygotuj ataki DUCHA albo LATAJĄCE z CIENISTĄ KULĄ.', money: 450 });

// Wieża Duchów: 2 piętra, ciemno, duchy w każdym kącie
MAPS.mglisko.doors['5,3'] = { map: 'wieza1', x: 5, y: 8, dir: 'up' };
addMap('wieza1', { name: 'WIEŻA DUCHÓW', music: 'route', cave: true, indoor: true, dark: true, tiles: [
  'WWWWWWWWWWWW',
  'WB__X____L_W',
  'W__________W',
  'W_WW____WW_W',
  'W__________W',
  'W_P______P_W',
  'W__________W',
  'W___WW_____W',
  'W__________W',
  'WWWWWEWWWWWW'],
  warps: { '5,9': { map: 'mglisko', x: 5, y: 4, dir: 'down' }, '9,1': { map: 'wieza2', x: 8, y: 8, dir: 'left' } },
  chests: { '4,1': { id: 'supermikstura', n: 3 } },
  wild: [['duszek', 31, 34, 40], ['dyniok', 31, 34, 30], ['upiorak', 33, 35, 10], ['kotmrok', 33, 35, 8], ['mrokolot', 32, 34, 12]],
  npcs: [
    { id: 'w_irena', x: 1, y: 4, dir: 'right', pal: PAL.medium, trainer: true, range: 6, name: 'MEDIUM IRENA',
      team: [['duszek', 33], ['upiorak', 34], ['dyniostrach', 35]], before: ['Kto zakłóca spokój duchów?!'], lose: ['Duchy... odchodzą...'],
      after: 'Na górze czeka WIDMOR. Weź dużo SUPERKUL.', money: 700 }] });
addMap('wieza2', { name: 'WIEŻA DUCHÓW – SZCZYT', music: 'route', cave: true, indoor: true, dark: true, tiles: [
  'WWWWWWWWWWWW',
  'W_X________W',
  'W_WW____WW_W',
  'W__________W',
  'W__________W',
  'W_P______P_W',
  'W__________W',
  'W__WW__WW__W',
  'W________L_W',
  'WWWWWWWWWWWW'],
  warps: { '9,8': { map: 'wieza1', x: 9, y: 2, dir: 'down' } },
  chests: { '2,1': { id: 'superkula', n: 5 } },
  wild: [['duszek', 33, 36, 35], ['upiorak', 34, 36, 25], ['dyniostrach', 34, 36, 15], ['kotmrok', 34, 36, 15], ['mrokolot', 34, 36, 10]],
  npcs: [
    { id: 'widmor_leg', x: 6, y: 3, dir: 'down', mon: { id: 'widmor', lvl: 42 }, flag: 'zlapany_widmor',
      lines: ['Robi się bardzo zimno... Świece gasną jedna po drugiej.', 'WIDMOR! Legenda Wieży Duchów unosi się przed tobą!'] }] });
})();

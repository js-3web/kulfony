/* =====================================================================
   KULFONY – PACZKA ŚWIATA nr 5 (wersja 0.7) – ostatni trzej liderzy
   Mglisko → WULKANICZNE ZBOCZE → ŻAROWO (lider ŻAR, ogień) + WNĘTRZE WULKANU
   → DZIKA PUSZCZA → ZIELONOGAJ (liderka KONWALIA, trawa i robale)
   → PODNIEBNY SZLAK → ORŁOWO (lider SOKÓŁ, latające) → brama do Ligi
   14 nowych Kulfonów (razem 59), legenda LAWOROS.
   Plik tylko DOPISUJE do świata – zapisy graczy działają bez zmian.
   ===================================================================== */
'use strict';
(function () {

// ---------- nowe szablony grafik ----------
Object.assign(TPL, {
  caterpillar: [
    '................',
    '................',
    '................',
    '..........kk.k..',
    '.........kcckc..',
    '.........kaaak..',
    '..kk.kk.kawaak..',
    '.kbbkbbkkakkak..',
    'kbbbbbbbbaaaak..',
    'kbcbbcbbcbaak...',
    'kbbbbbbbbbbk....',
    '.kkkkkkkkkkk....',
    '..k.k.k.k.k.....',
    '................'],
  butterfly: [
    '................',
    '.kkk......kkk...',
    'kaaak....kaaak..',
    'kacaak..kaacak..',
    'kaaaakkkkaaaak..',
    '.kaaabkkbaaak...',
    '..kaabkkbaak....',
    '..kbbkwwkbbk....',
    '.kbcbkkkkbcbk...',
    '.kbbbbkkbbbbk...',
    '..kbbk..kbbk....',
    '...kk....kk.....',
    '................'],
  frog: [
    '................',
    '................',
    '...kkk....kkk...',
    '..kawwk..kwwak..',
    '..kawkk..kkwak..',
    '.kaaaaakkaaaaak.',
    '.kaaaaaaaaaaaak.',
    'kaacaaaaaaaacaak',
    'kaaakkkkkkkkaaak',
    '.kaaaaaaaaaaaak.',
    '..kbbbbbbbbbbk..',
    '.kaakbbbbbbkaak.',
    'kaaak.kkkk.kaaak',
    'kkkk........kkkk',
    '................'],
  dragon: [
    '.....kk...kk....',
    '....kck...kck...',
    '...kaakkkkkaak..',
    '..kaaaaaaaaaaak.',
    '..kawkaaaaawkak.',
    '..kaaaaaaaaaaak.',
    '...kaacccccaak..',
    'kk..kaaaaaaak.kk',
    'kbbkkaabbbaakkbk',
    'kbbbkaabbbaakbbk',
    '.kbbkaaaaaaakbk.',
    '..kkkaaaaaaakk..',
    '....kaak.kaak...',
    '....kkk..kkk.cc.',
    '............ccc.',
    '................']
});

// ---------- nowe ruchy ----------
Object.assign(MV, {
  huragan: { name: 'HURAGAN', type: 'LATAJĄCY', pow: 80, acc: 90, pp: 10 },
  zadlo: { name: 'ŻĄDŁO', type: 'ROBAL', pow: 60, acc: 100, pp: 20 },
  erupcja: { name: 'ERUPCJA', type: 'OGIEŃ', pow: 90, acc: 85, pp: 5 }
});
SP.zuklo.learn.push([20, 'zadlo']);
SP.ptasiek.learn.push([30, 'huragan']); SP.burzowiec.learn.push([30, 'huragan']);
SP.sowka.learn.push([34, 'huragan']); SP.sowiarz.learn.push([34, 'huragan']);

// ---------- nowe Kulfony ----------
Object.assign(SP, {
  zarzyk: { n: 46, name: 'ŻARZYK', type: 'OGIEŃ', base: [55, 65, 50, 70], exp: 72, rate: 160, tpl: 'axo', pal: ['#f06030', '#f8d080', '#f8f040'],
    learn: [[1, 'szarza'], [1, 'iskierka'], [20, 'pazur'], [30, 'plomien']], evo: [36, 'zarogon'], desc: 'Kąpie się w gorących źródłach. Woda wokół niego zawsze paruje.' },
  zarogon: { n: 47, name: 'ŻAROGON', type: 'OGIEŃ', base: [85, 95, 75, 90], exp: 185, rate: 45, tpl: 'axo', pal: ['#c02010', '#f0a040', '#f8f080'],
    learn: [[1, 'szarza'], [1, 'iskierka'], [20, 'pazur'], [30, 'plomien'], [40, 'erupcja']], desc: 'Jego ogon płonie jak pochodnia. Gaśnie tylko we śnie.' },
  weglik: { n: 48, name: 'WĘGLIK', type: 'OGIEŃ', base: [60, 60, 80, 30], exp: 72, rate: 160, tpl: 'rock', pal: ['#404040', '#202020', '#f06020'],
    learn: [[1, 'szarza'], [1, 'skorupa'], [16, 'iskierka'], [28, 'plomien']], evo: [38, 'wulkanor'], desc: 'Wygląda jak kawałek węgla. Gdy się złości – rozżarza się.' },
  wulkanor: { n: 49, name: 'WULKANOR', type: 'OGIEŃ', base: [95, 95, 110, 40], exp: 190, rate: 45, tpl: 'rock', pal: ['#602010', '#301008', '#f8a020'],
    learn: [[1, 'szarza'], [1, 'skorupa'], [16, 'iskierka'], [28, 'plomien'], [40, 'wstrzas']], desc: 'Mały wulkan na nóżkach. Kiedy kicha, leci lawa.' },
  gasieniczka: { n: 50, name: 'GĄSIENICZKA', type: 'ROBAL', base: [45, 40, 45, 45], exp: 50, rate: 230, tpl: 'caterpillar', pal: ['#80c040', '#a0d050', '#f0e040'],
    learn: [[1, 'szarza'], [1, 'pisk'], [10, 'ukaszenie']], evo: [20, 'motylek'], desc: 'Je liście od rana do wieczora. Śni o lataniu.' },
  motylek: { n: 51, name: 'MOTYLEK', type: 'ROBAL', base: [65, 60, 55, 85], exp: 150, rate: 60, tpl: 'butterfly', pal: ['#f0a0d0', '#604080', '#ffffff'],
    learn: [[1, 'szarza'], [1, 'pisk'], [10, 'ukaszenie'], [22, 'skrzydlo'], [32, 'zadlo']], desc: 'Jego skrzydła mienią się jak tęcza. Każdy jest inny.' },
  zabka: { n: 52, name: 'ŻABKA', type: 'TRAWA', base: [60, 60, 55, 60], exp: 70, rate: 170, tpl: 'frog', pal: ['#60c060', '#f0f0a0', '#f06060'],
    learn: [[1, 'szarza'], [1, 'bicz'], [16, 'babelki'], [26, 'liscie']], evo: [36, 'zabor'], desc: 'Rechocze tak głośno, że słychać ją w całej puszczy.' },
  zabor: { n: 53, name: 'ŻABOR', type: 'TRAWA', base: [90, 90, 80, 75], exp: 185, rate: 45, tpl: 'frog', pal: ['#309040', '#e0e080', '#f04040'],
    learn: [[1, 'szarza'], [1, 'bicz'], [16, 'babelki'], [26, 'liscie'], [40, 'burza']], desc: 'Jednym skokiem przeskakuje rzekę. Na plecach rosną mu kwiaty.' },
  koliberka: { n: 54, name: 'KOLIBERKA', type: 'LATAJĄCY', base: [55, 70, 45, 120], exp: 165, rate: 60, tpl: 'bird', pal: ['#40c080', '#f04060', '#f8f040'],
    learn: [[1, 'dziob'], [1, 'pisk'], [20, 'skrzydlo'], [34, 'huragan']], desc: 'Rzadka. Macha skrzydłami tak szybko, że brzęczy jak pszczoła.' },
  orzelek: { n: 55, name: 'ORZEŁEK', type: 'LATAJĄCY', base: [60, 70, 55, 75], exp: 75, rate: 150, tpl: 'bird', pal: ['#a07040', '#f0f0f0', '#f0c040'],
    learn: [[1, 'dziob'], [1, 'warkniecie'], [18, 'skrzydlo'], [34, 'huragan']], evo: [38, 'orzeligo'], desc: 'Widzi mrówkę z wysokości chmur.' },
  orzeligo: { n: 56, name: 'ORZELIGO', type: 'LATAJĄCY', base: [90, 100, 75, 100], exp: 195, rate: 45, tpl: 'bird', pal: ['#704020', '#ffffff', '#f8d040'],
    learn: [[1, 'dziob'], [1, 'warkniecie'], [18, 'skrzydlo'], [34, 'huragan']], desc: 'Król przestworzy. Gdy rozkłada skrzydła, robi się cień.' },
  chmurka: { n: 57, name: 'CHMURKA', type: 'LATAJĄCY', base: [70, 50, 60, 60], exp: 72, rate: 150, tpl: 'ghost', pal: ['#f8f8ff', '#c0d8f0', '#6090c0'],
    learn: [[1, 'szarza'], [1, 'mgla'], [16, 'skrzydlo'], [28, 'babelki']], evo: [40, 'burzochmur'], desc: 'Mięciutka jak wata cukrowa. Płacze deszczem, gdy jest smutna.' },
  burzochmur: { n: 58, name: 'BURZOCHMUR', type: 'LATAJĄCY', base: [100, 85, 80, 70], exp: 195, rate: 45, tpl: 'ghost', pal: ['#a0a8c0', '#606880', '#f8f040'],
    learn: [[1, 'szarza'], [1, 'mgla'], [16, 'skrzydlo'], [28, 'babelki'], [40, 'piorun']], desc: 'Gdy się złości, grzmi i błyska. Lepiej mieć parasol.' },
  laworos: { n: 59, name: 'LAWOROS', type: 'OGIEŃ', base: [105, 120, 100, 95], exp: 260, rate: 12, tpl: 'dragon', pal: ['#d03010', '#f0a020', '#f8f040'],
    learn: [[1, 'plomien'], [1, 'erupcja'], [1, 'skrzydlo'], [1, 'ugryzienie']], desc: 'LEGENDA Wnętrza Wulkanu. Śpi w lawie od tysiąca lat. Jest tylko jeden.' }
});
DEX.length = 0;
for (let n = 1; n <= 100; n++) DEX.push(Object.keys(SP).find(k => SP[k].n === n) || null);
RARE.push('koliberka', 'zarzyk', 'zabka', 'chmurka');

// ---------- postacie ----------
PAL.zar = ['#f0c098', '#d04020', '#202020', '#401010', '#f08020'];
PAL.konwalia = ['#f8d0b0', '#60b050', '#f0f0f0', '#305030', '#f8e060'];
PAL.sokol = ['#e0b090', '#806040', '#f0f0f0', '#403020', '#202020'];
PAL.ogrodnik = ['#f0c098', '#508040', '#e0c060', '#604020', '#e0e0e0'];
PAL.straznik = ['#f0c098', '#304080', '#f8d040', '#202040', '#202020'];

// pomocnicze: przerabianie gotowych układów map na nowe tereny
const swap = (rows, map) => rows.map(r => [...r].map(c => map[c] !== undefined ? map[c] : c).join(''));
const mirror = rows => rows.map(r => [...r].reverse().join(''));
const setCh = (rows, x, y, ch) => { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
const MGL = MAPS.mglisko.tiles.slice(), SZR = MAPS.szronowo.tiles.slice(), S4 = MAPS.sciezka4.tiles.slice(), S5 = MAPS.sciezka5.tiles.slice();

// ---------- Mglisko: droga na wschód ----------
setCh(MAPS.mglisko.tiles, 19, 12, '=');
MAPS.mglisko.exits.right = { map: 'sciezka6', d: -7 };
MAPS.mglisko.npcs.find(n => n.id === 'mgl2').lines = ['Na wschód stąd jest WULKANICZNE ZBOCZE.', 'Tam mieszkają ogniste Kulfony. Weź ze sobą wodne!'];

// ---------- ŚCIEŻKA 6 – Wulkaniczne Zbocze (z wejściem do wulkanu) ----------
const s6 = swap(S4.map(r => r.replace(/(?<=\*)OO(?=\*)/g, '&&')), { 'Y': 'O', '*': '%', ';': '^' });
setCh(s6, 18, 2, 'J');
addMap('sciezka6', { name: 'WULKANICZNE ZBOCZE', music: 'route', tiles: s6,
  exits: { left: { map: 'mglisko', d: 7 }, right: { map: 'zarowo', d: 2 } },
  warps: { '18,2': { map: 'wulkan', x: 9, y: 11, dir: 'up' } },
  wild: [['zarzyk', 32, 35, 28], ['weglik', 32, 35, 26], ['kamyczek', 33, 35, 14], ['glazor', 34, 36, 8], ['mrokolot', 33, 35, 12], ['zarogon', 36, 37, 4]],
  signs: { '23,3': 'WULKANICZNE ZBOCZE. Na wschód: ŻAROWO. Na górze zbocza: wejście do WULKANU (gorąco!).' },
  npcs: [
    { id: 's6_geolog', x: 15, y: 3, dir: 'down', pal: PAL.naukowiec, trainer: true, range: 3, name: 'GEOLOG STEFAN',
      team: [['weglik', 33], ['kamyczek', 34]], before: ['Badam skały. A ty jesteś twardą sztuką?'], lose: ['Pękłem jak bazalt...'], after: 'WĘGLIKI wyglądają jak kamienie. Nie siadaj na nich!', money: 600 },
    { id: 's6_kucharz', x: 19, y: 8, dir: 'up', pal: PAL.zar, trainer: true, range: 3, name: 'KUCHARZ BOGDAN',
      team: [['zarzyk', 34], ['weglik', 34], ['zarzyk', 35]], before: ['Gotuję zupę na lawie! Chcesz spróbować walki?'], lose: ['Zupa wykipiała...'], after: 'Na ogniste Kulfony najlepsza jest WODA i ZIEMIA.', money: 650 },
    { id: 's6_wspinacz', x: 29, y: 2, dir: 'down', pal: PAL.grotolaz, trainer: true, range: 3, name: 'WSPINACZ ROMAN',
      team: [['mrokolot', 34], ['glazor', 35], ['zarogon', 36]], before: ['Z góry widać wszystko. Na przykład twoją przegraną!'], lose: ['Spadłem z wysokiego konia...'], after: 'W środku wulkanu śpi LAWOROS. Mówią, że to smok!', money: 700 }] });

// WNĘTRZE WULKANU – lawa, skarby i legenda LAWOROS
addMap('wulkan', { name: 'WNĘTRZE WULKANU', music: 'battle', cave: true, indoor: true, tiles: [
  'OOOOOOOOOOOOOOOOOOOO',
  'O%%%%&&&%%%%%%%%%%XO',
  'O%%%%&&&%%%%%OO%%%%O',
  'O%%%%%%%%%%%%OO%%%%O',
  'OOOO%%%%&&&&%%%%%%%O',
  'O%%%%%%%&&&&%%%OO%%O',
  'O%X%%%%%%%%%%%%OO%%O',
  'O%%%%OOOO%%%%%%%%%%O',
  'O%%%%O&&O%%%%&&%%%%O',
  'O%%%%%%%%%%%%&&%%%%O',
  'O%%%%%%%%%%%%%%%%%%O',
  'O%%%OOO%%%%%%%%%%%%O',
  'O%%%%%%%%J%%%%%%%%%O',
  'OOOOOOOOOOOOOOOOOOOO'],
  warps: { '9,12': { map: 'sciezka6', x: 18, y: 3, dir: 'down' } },
  chests: { '18,1': { id: 'supermikstura', n: 3 }, '2,6': { id: 'kd', n: 3000 } },
  wild: [['zarzyk', 36, 39, 28], ['weglik', 36, 39, 28], ['glazor', 37, 39, 16], ['zarogon', 39, 41, 8], ['wulkanor', 39, 41, 8], ['mrokolot', 37, 39, 12]],
  npcs: [
    { id: 'wk_wulkanolog', x: 10, y: 9, dir: 'left', pal: PAL.naukowiec, trainer: true, range: 6, name: 'WULKANOLOG EDEK',
      team: [['weglik', 38], ['zarzyk', 38], ['wulkanor', 40]], before: ['Stój! Tu jest za gorąco dla amatorów!'], lose: ['No dobrze, jesteś zawodowcem.'], after: 'LAWOROS śpi w prawym górnym korytarzu. Nie budź go bez SUPERKUL!', money: 900 },
    { id: 'laworos_leg', x: 17, y: 4, dir: 'down', mon: { id: 'laworos', lvl: 50 }, flag: 'zlapany_laworos',
      lines: ['Lawa bulgocze coraz głośniej... Ziemia drży!', 'LAWOROS! Ognisty smok budzi się z tysiącletniego snu!'] }] });

// ---------- ŻAROWO – miasto u stóp wulkanu (lider ŻAR) ----------
addMap('zarowo', { name: 'ŻAROWO', music: 'town', tiles: swap(SZR, { 'Y': 'O', '*': '%', ';': '&' }),
  exits: { left: { map: 'sciezka6', d: -2 }, up: { map: 'sciezka7', d: -2 } },
  signs: { '10,7': 'ŻAROWO – miasto gorących źródeł. SALA KULFONOWA: lider ŻAR.' },
  npcs: [
    { id: 'zar1', x: 6, y: 9, dir: 'right', pal: PAL.girl, lines: ['Lider ŻAR ma ŻAROGONA. Jego ogon nigdy nie gaśnie!', 'Najlepsze na niego są Kulfony WODNE i ZIEMNE.'] },
    { id: 'zar2', x: 14, y: 11, dir: 'left', pal: PAL.old, lines: ['Na północy rośnie DZIKA PUSZCZA.', 'Za nią leży ZIELONOGAJ. Pełno tam robali – uważaj na ŻĄDŁA!'] }] });
makeCenter('zarowo', 4, 4);
makeGymRoom('zarowo', 15, 4, 'LIDER ŻAR', PAL.zar,
  makeGym({ id: 'zar', badge: 'PLOMIEN', badgeName: 'PŁOMIENIA', name: 'LIDER ŻAR', pal: PAL.zar,
    team: [['zarzyk', 36], ['weglik', 37], ['plomylis', 38], ['zarogon', 40]], money: 3600,
    intro: ['SALA KULFONOWA ŻAROWA', 'LIDER ŻAR: Gorąco tu, prawda? A będzie jeszcze goręcej!', 'Moje Kulfony płoną od środka. Zobaczmy, czy masz czym je ugasić!'],
    lose: ['LIDER ŻAR: Ugaszony! Zasłużyłeś na ten płomień.'],
    again: 'Twoja ODZNAKA PŁOMIENIA jest ciepła w dotyku!',
    after: ['LIDER ŻAR: Na północy, za DZIKĄ PUSZCZĄ, czeka liderka KONWALIA.', 'Jej Kulfony kochają słońce. Ogień i Kulfony latające bardzo je martwią!'] }),
  { id: 'u_iskra', name: 'ŻONGLER LEON', pal: PAL.zar, team: [['zarzyk', 35], ['weglik', 36]],
    before: ['Żongluję ogniem! Złap, jeśli potrafisz!'], lose: ['Upuściłem płomień...'], after: 'Lider ŻAR nienawidzi deszczu. Ma to coś wspólnego z wodą!', money: 550 });

// ---------- ŚCIEŻKA 7 – Dzika Puszcza ----------
const s7 = mirror(S5);
addMap('sciezka7', { name: 'DZIKA PUSZCZA', music: 'route', tiles: s7,
  exits: { down: { map: 'zarowo', d: 2 }, up: { map: 'zielonogaj', d: 2 } },
  wild: [['gasieniczka', 34, 37, 25], ['zabka', 34, 37, 25], ['motylek', 36, 38, 15], ['grzybek', 35, 37, 12], ['kiculak', 36, 38, 10], ['koliberka', 37, 38, 5], ['muchomorek', 37, 38, 8]],
  signs: { '13,10': 'DZIKA PUSZCZA. Tu wszystko rośnie trzy razy szybciej! Na północ: ZIELONOGAJ.' },
  npcs: [
    { id: 's7_entomolog', x: 11, y: 11, dir: 'left', pal: PAL.las, trainer: true, range: 4, name: 'ENTOMOLOG KUBA',
      team: [['gasieniczka', 35], ['motylek', 37]], before: ['Zbieram robaczki! Twoje Kulfony też wyglądają smacznie... to znaczy ciekawie!'], lose: ['Uciekły mi wszystkie motylki...'], after: 'GĄSIENICZKA szybko zmienia się w MOTYLKA. Już na poziomie 20!', money: 700 },
    { id: 's7_tarzan', x: 4, y: 17, dir: 'right', pal: PAL.skaut, trainer: true, range: 4, name: 'HARCERZ TOMASZ',
      team: [['zabka', 36], ['kiculak', 37], ['grzybek', 37]], before: ['Aaaa-ła-aaaaa! Walczymy!'], lose: ['Liana się urwała...'], after: 'ŻABKI rechoczą głośniej, gdy ma padać.', money: 750 },
    { id: 's7_zielarka', x: 3, y: 4, dir: 'right', pal: PAL.girl, trainer: true, range: 4, name: 'ZIELARKA MARTA',
      team: [['muchomorek', 37], ['zabka', 38], ['motylek', 38]], before: ['Zbieram zioła. Na przegraną też mam ziółko!'], lose: ['Muszę zaparzyć sobie rumianku...'], after: 'Liderka KONWALIA zna każdą roślinę w puszczy.', money: 780 }] });

// ---------- ZIELONOGAJ – miasto w puszczy (liderka KONWALIA) ----------
const zg = MGL.slice(); setCh(zg, 19, 12, '=');
addMap('zielonogaj', { name: 'ZIELONOGAJ', music: 'town', tiles: zg,
  exits: { down: { map: 'sciezka7', d: -2 }, right: { map: 'sciezka8', d: -7 } },
  signs: { '14,7': 'ZIELONOGAJ – miasto ogrodów. SALA KULFONOWA: liderka KONWALIA. Na wschód: PODNIEBNY SZLAK.' },
  npcs: [
    { id: 'zg1', x: 16, y: 9, dir: 'left', pal: PAL.girl, lines: ['Na wschodzie jest PODNIEBNY SZLAK. Prowadzi aż do chmur!', 'Na jego końcu leży ORŁOWO – ostatnia sala przed Ligą.'] },
    { id: 'zg2', x: 7, y: 12, dir: 'up', pal: PAL.boy, lines: ['Moja GĄSIENICZKA właśnie zmieniła się w MOTYLKA!', 'Szkoda, że już nie mieści się w pudełku po zapałkach...'] }] });
makeCenter('zielonogaj', 4, 8);
addMap('dom_ogrodnika', room('DOM OGRODNIKA', [
  'WWWWWWWWWW',
  'WPP___PPPW',
  'W________W',
  'W__KK____W',
  'W__KK____W',
  'W________W',
  'WP______PW',
  'WWWWEWWWWW'], { map: 'zielonogaj', x: 5, y: 4, dir: 'down' }, { npcs: [
    { id: 'ogrodnik', x: 6, y: 3, dir: 'left', pal: PAL.ogrodnik, gift: 'supermikstura',
      lines: ['OGRODNIK: Witaj, młody trenerze! Moje kwiaty lubią gości.', 'Weź to na drogę. Liderka KONWALIA nie oszczędza nikogo!'],
      after: 'OGRODNIK: Podlewaj Kulfony dobrym słowem, a wyrosną na mistrzów.' }] }));
MAPS.zielonogaj.doors['5,3'] = { map: 'dom_ogrodnika', x: 4, y: 6, dir: 'up' };
makeGymRoom('zielonogaj', 13, 3, 'LIDERKA KONWALIA', PAL.konwalia,
  makeGym({ id: 'konwalia', badge: 'LISC', badgeName: 'LIŚCIA', name: 'LIDERKA KONWALIA', pal: PAL.konwalia,
    team: [['motylek', 39], ['zabka', 40], ['lisciokot', 41], ['muchomorek', 42], ['zabor', 44]], money: 4200,
    intro: ['SALA KULFONOWA ZIELONOGAJU', 'LIDERKA KONWALIA: Wszystko, co żyje, rośnie. Nawet siła trenera.', 'Pokaż mi, jak bardzo urosłeś od pierwszej odznaki!'],
    lose: ['LIDERKA KONWALIA: Rozkwitłeś jak prawdziwy mistrz. Gratuluję!'],
    again: 'Twoja ODZNAKA LIŚCIA zieleni się nawet zimą!',
    after: ['LIDERKA KONWALIA: Ostatni lider czeka w ORŁOWIE, za PODNIEBNYM SZLAKIEM.', 'Lider SOKÓŁ trenuje Kulfony latające. Na nie najlepsze są prąd i lód!'] }),
  { id: 'u_kwiatek', name: 'OGRODNICZKA ZOSIA', pal: PAL.konwalia, team: [['gasieniczka', 38], ['zabka', 39]],
    before: ['Nie depcz grządek! I walcz!'], lose: ['Moje kwiatki zwiędły...'], after: 'Liderka KONWALIA ma ŻABORA. Na plecach rosną mu prawdziwe kwiaty!', money: 600 });

// ---------- ŚCIEŻKA 8 – Podniebny Szlak ----------
const s8 = swap(mirror(S4).map(r => r.replace(/(?<=\*)OO(?=\*)/g, '~~')), { 'Y': 'T', '*': '.', ';': ',' });
addMap('sciezka8', { name: 'PODNIEBNY SZLAK', music: 'route', tiles: s8,
  exits: { left: { map: 'zielonogaj', d: 7 }, right: { map: 'orlowo', d: 2 } },
  wild: [['orzelek', 40, 43, 26], ['chmurka', 40, 43, 26], ['sowiarz', 41, 43, 12], ['burzowiec', 41, 43, 10], ['jelenior', 41, 43, 10], ['koliberka', 42, 43, 8], ['burzochmur', 43, 44, 4]],
  signs: { '10,3': 'PODNIEBNY SZLAK. Wysoko, wietrznie, pięknie! Na wschód: ORŁOWO.' },
  npcs: [
    { id: 's8_pilot', x: 18, y: 3, dir: 'down', pal: PAL.straznik, trainer: true, range: 3, name: 'PILOT JANUSZ',
      team: [['orzelek', 40], ['burzowiec', 41]], before: ['Kapitan mówi: zapiąć pasy! Walczymy!'], lose: ['Awaryjne lądowanie...'], after: 'CHMURKI ewoluują w BURZOCHMURY. Wtedy uczą się PIORUNA!', money: 800 },
    { id: 's8_balon', x: 14, y: 8, dir: 'up', pal: PAL.girl, trainer: true, range: 3, name: 'BALONIARKA NINA',
      team: [['chmurka', 41], ['koliberka', 42], ['sowiarz', 42]], before: ['Leciałam balonem i wylądowałam akurat tutaj. Walczymy?'], lose: ['Uszło ze mnie powietrze...'], after: 'Lider SOKÓŁ ma ORZELIGO. Jest szybki jak błyskawica.', money: 850 },
    { id: 's8_alpinista', x: 4, y: 2, dir: 'down', pal: PAL.grotolaz, trainer: true, range: 3, name: 'ALPINISTA WOJTEK',
      team: [['jelenior', 41], ['glazor', 42], ['orzeligo', 43]], before: ['Na szczycie zostaje tylko najlepszy!'], lose: ['Zjeżdżam na dół...'], after: 'Za ORŁOWEM jest już tylko KULFONOWA LIGA. I mistrz USZATEK...', money: 900 }] });

// ---------- ORŁOWO – miasto na szczycie (lider SOKÓŁ) + brama Ligi ----------
const orl = swap(SZR, { 'Y': 'T', '*': '.', ';': 'f' });
setCh(orl, 9, 0, 'T'); setCh(orl, 10, 0, 'T');   // brama do Ligi jeszcze zamknięta
addMap('orlowo', { name: 'ORŁOWO', music: 'town', tiles: orl,
  exits: { left: { map: 'sciezka8', d: -2 } },
  signs: { '10,7': 'ORŁOWO – miasto na szczycie świata. SALA KULFONOWA: lider SOKÓŁ. Na północy: BRAMA KULFONOWEJ LIGI.' },
  npcs: [
    { id: 'straznik_ligi', x: 10, y: 1, dir: 'down', pal: PAL.straznik, talk: async () => {
      const n = G.badges.length;
      if (n < 8) { await sayAll(['STRAŻNIK LIGI: Za mną jest droga do KULFONOWEJ LIGI.', 'Przepuszczę tylko trenera z ośmioma odznakami. Ty masz: ' + n + '.']); return; }
      await sayAll(['STRAŻNIK LIGI: Osiem odznak! Jesteś prawdziwym mistrzem!', 'Brama do KULFONOWEJ LIGI otworzy się w finałowej aktualizacji gry.', 'Tam czeka czwórka najlepszych trenerów... i mistrz USZATEK z KULFONIDASEM!']);
    } },
    { id: 'orl1', x: 6, y: 9, dir: 'right', pal: PAL.boy, lines: ['Tu na górze wieje jak w kieszeni!', 'Kulfony latające boją się PRĄDU, LODU i... kamieni z procy!'] },
    { id: 'orl2', x: 14, y: 11, dir: 'left', pal: PAL.old, lines: ['Widziałem kiedyś mistrza USZATKA. Miał wielkie, puchate uszy... na czapce.', 'A jego KULFONIDAS? Tego się nie da opisać. Trzeba zobaczyć.'] }] });
makeCenter('orlowo', 4, 4);
makeGymRoom('orlowo', 15, 4, 'LIDER SOKÓŁ', PAL.sokol,
  makeGym({ id: 'sokol', badge: 'PIORO', badgeName: 'PIÓRA', name: 'LIDER SOKÓŁ', pal: PAL.sokol,
    team: [['koliberka', 43], ['sowiarz', 44], ['burzowiec', 45], ['burzochmur', 46], ['orzeligo', 48]], money: 5000,
    intro: ['SALA KULFONOWA ORŁOWA', 'LIDER SOKÓŁ: Jestem ostatnim liderem przed Ligą.', 'Moje Kulfony latają wyżej niż chmury. Dosięgniesz ich?'],
    lose: ['LIDER SOKÓŁ: Sięgnąłeś nieba. Ta odznaka jest twoja!'],
    again: 'Twoja ODZNAKA PIÓRA jest lekka jak wiatr!',
    after: ['LIDER SOKÓŁ: To była ósma odznaka? Jeśli tak – jesteś gotowy na LIGĘ!', 'Brama na północy miasta otworzy się w finałowej aktualizacji gry.', 'Trenuj drużynę. Mistrz USZATEK nie przegrał od stu lat!'] }),
  { id: 'u_pioro', name: 'SOKOLNIK MAREK', pal: PAL.sokol, team: [['orzelek', 42], ['chmurka', 43]],
    before: ['Mój ORZEŁEK widzi cię z daleka!'], lose: ['Odleciał mi...'], after: 'Lider SOKÓŁ trenował z mistrzem USZATKIEM. Tak mówią.', money: 700 });
})();

/* =====================================================================
   KULFONY – PACZKA ŚWIATA nr 2 (wersja 0.3)
   Szepczący Las (Ścieżka 2) → WIERZBNO (liderka WANDA, woda)
   → Ścieżka 3 → ISKRZYCE (lider PRĄDEK, elektryczność)
   13 nowych Kulfonów, nowy typ ELEKTRYCZNY, nowe ruchy i przedmioty.
   Ten plik niczego nie usuwa – tylko DOPISUJE do świata z index.html,
   więc istniejące zapisy graczy działają bez zmian.
   ===================================================================== */
'use strict';
(function () {

// ---------- nowe szablony grafik (16×16) ----------
Object.assign(TPL, {
  hedge: [
    '................',
    '....c.c.c.c.....',
    '...cbcbcbcbc....',
    '..cbbbbbbbbbc...',
    '.cbbbbbbbbbbbc..',
    'cbbbbbbbbbbbbbc.',
    'cbbbbbbbbbkaaak.',
    '.cbbbbbbbkaaaaak',
    '.cbbbbbbkawkaaak',
    '..cbbbbbkakkaaak',
    '..kbbbbbkaaaakkk',
    '...kbbbbbkaaaak.',
    '....kkbbbbkkkk..',
    '.....kak..kak...',
    '.....kk....kk...',
    '................'],
  fish: [
    '................',
    '................',
    '......kkkkk.....',
    '....kkaaaaakk...',
    '..kkaaaaaaaaak.k',
    '.kaawkaaaaaaakkk',
    'kaaakkaabbaaakck',
    'kaaaaaaabbaaakck',
    '.kaaacaaaaaaakkk',
    '..kkaaaaaaaaak.k',
    '....kkaaaaakk...',
    '......kkkkk.....',
    '................'],
  bat: [
    '................',
    '.k............k.',
    '.kk..k....k..kk.',
    '.kbk.kk..kk.kbk.',
    'kbbbkkaaaakkbbbk',
    'kbbbbkwkkwkbbbbk',
    'kbbbbkaaaakbbbbk',
    'kbbbbbkaakbbbbbk',
    '.kbbbbkaakbbbbk.',
    '..kbkbkcckbkbk..',
    '...k.k.kk.k.k...',
    '................'],
  bunny: [
    '....kk....kk....',
    '...kak...kak....',
    '...kck...kck....',
    '...kck...kck....',
    '...kak...kak....',
    '..kkaakkkaakk...',
    '..kaaaaaaaaak...',
    '.kawkaaaawkaak..',
    '.kaakkaaakkaak..',
    '.kaaaaacaaaaak..',
    '..kaaaacaaaak...',
    '..kbbaaaaabbk...',
    '.kaaaaaaaaaaak..',
    '.kaakaaaaakaak..',
    '..kk.kkkkk.kk...',
    '................'],
  owl: [
    '................',
    '..kk........kk..',
    '..kakkkkkkkkak..',
    '..kaaaaaaaaaak..',
    '.kawwwaaaawwwak.',
    '.kawkwaaaawkwak.',
    '.kawwwacaawwwak.',
    '.kaaaaaccaaaaak.',
    '.kbbaaaaaaaabbk.',
    'kbbbbaabbaabbbbk',
    'kbbbbabbbbabbbbk',
    '.kbbbaabbaabbbk.',
    '..kkaaaaaaaakk..',
    '....kcck.kcck...',
    '................'],
  turtle: [
    '................',
    '................',
    '...kkkkkkk......',
    '..kbcbbbcbk.kkk.',
    '.kbbbbcbbbbkaaak',
    'kbcbbbbbbcbkawak',
    'kbbbbcbbbbbkakak',
    'kbbbbbbbbbbkaaak',
    'kkkkkkkkkkkkaak.',
    '.kaak...kaak.k..',
    '.kaak...kaak....',
    '..kk.....kk.....',
    '................']
});

// ---------- typ ELEKTRYCZNY ----------
EFF['ELEKTRYCZNY'] = { 'WODA': 2, 'LATAJĄCY': 2, 'TRAWA': .5, 'ELEKTRYCZNY': .5, 'ZIEMNY': 0 };
EFF['ZIEMNY']['ELEKTRYCZNY'] = 2;

// ---------- nowe ruchy ----------
Object.assign(MV, {
  impuls: { name: 'IMPULS', type: 'ELEKTRYCZNY', pow: 40, acc: 100, pp: 30 },
  piorun: { name: 'PIORUN', type: 'ELEKTRYCZNY', pow: 70, acc: 90, pp: 10 },
  ugryzienie: { name: 'UGRYZIENIE', type: 'NORMALNY', pow: 60, acc: 100, pp: 25 },
  skrzydlo: { name: 'SKRZYDŁO', type: 'LATAJĄCY', pow: 60, acc: 100, pp: 25 },
  fala: { name: 'WIELKA FALA', type: 'WODA', pow: 75, acc: 95, pp: 10 },
  plomien: { name: 'PŁOMIEŃ', type: 'OGIEŃ', pow: 75, acc: 95, pp: 10 },
  burza: { name: 'BURZA LIŚCI', type: 'TRAWA', pow: 75, acc: 95, pp: 10 },
  skorupa: { name: 'SKORUPA', type: 'NORMALNY', pow: 0, acc: 100, pp: 30, eff: ['def', 1], self: true }
});
// starsze Kulfony dostają ruchy na wyższe poziomy (nie zmienia to ich obecnych ruchów)
for (const id of ['iskrolis', 'plomylis']) SP[id].learn.push([18, 'ugryzienie'], [24, 'plomien']);
for (const id of ['kropelak', 'kropelor']) SP[id].learn.push([18, 'ugryzienie'], [24, 'fala']);
for (const id of ['listkot', 'lisciokot']) SP[id].learn.push([18, 'ugryzienie'], [24, 'burza']);
SP.mysiorek.learn.push([14, 'ugryzienie']);
SP.ptasiek.learn.push([14, 'skrzydlo']);
SP.slimbak.learn.push([12, 'skorupa'], [20, 'strzal']);
SP.zuklo.learn.push([12, 'ugryzienie']);
SP.kreton.learn.push([16, 'ugryzienie']);
SP.kretodon.learn.push([16, 'ugryzienie']);

// ---------- nowe Kulfony ----------
Object.assign(SP, {
  kolczak: { n: 13, name: 'KOLCZAK', type: 'ELEKTRYCZNY', base: [40, 50, 45, 60], exp: 70, rate: 120, tpl: 'hedge', pal: ['#f8e0b0', '#f0d040', '#4060e0'],
    learn: [[1, 'szarza'], [1, 'machniecie'], [1, 'impuls'], [14, 'ugryzienie'], [20, 'piorun']], evo: [22, 'piorunjez'],
    desc: 'Jeżyk, którego kolce iskrzą. Nie głaszcz go po burzy!' },
  piorunjez: { n: 14, name: 'PIORUNJEŻ', type: 'ELEKTRYCZNY', base: [60, 72, 60, 85], exp: 155, rate: 45, tpl: 'hedge', pal: ['#f8d090', '#f8f040', '#2040c0'],
    learn: [[1, 'szarza'], [1, 'machniecie'], [1, 'impuls'], [14, 'ugryzienie'], [20, 'piorun']], desc: 'Zwija się w kulę i toczy jak błyskawica.' },
  rybus: { n: 15, name: 'RYBUŚ', type: 'WODA', base: [35, 40, 40, 70], exp: 55, rate: 220, tpl: 'fish', pal: ['#f09040', '#f8f8f8', '#e05030'],
    learn: [[1, 'babelki'], [1, 'machniecie'], [10, 'ugryzienie'], [16, 'strzal']], evo: [20, 'szczupor'],
    desc: 'Mała rybka z wielkim apetytem. Podgryza palce w stawie.' },
  szczupor: { n: 16, name: 'SZCZUPOR', type: 'WODA', base: [65, 80, 55, 75], exp: 150, rate: 60, tpl: 'fish', pal: ['#609070', '#e0e8c0', '#305040'],
    learn: [[1, 'babelki'], [1, 'machniecie'], [10, 'ugryzienie'], [16, 'strzal'], [24, 'fala']], desc: 'Król jezior. Rybacy opowiadają o nim legendy.' },
  nietoperek: { n: 17, name: 'NIETOPEREK', type: 'LATAJĄCY', base: [40, 45, 35, 65], exp: 52, rate: 230, tpl: 'bat', pal: ['#f0c0a0', '#7050a0', '#f8f040'],
    learn: [[1, 'pisk'], [1, 'ugryzienie'], [12, 'skrzydlo']], evo: [22, 'mrokolot'], desc: 'Śpi do góry nogami. Najodważniejszy, gdy jest ciemno.' },
  mrokolot: { n: 18, name: 'MROKOLOT', type: 'LATAJĄCY', base: [70, 75, 60, 90], exp: 155, rate: 60, tpl: 'bat', pal: ['#d0a090', '#402858', '#f04040'],
    learn: [[1, 'pisk'], [1, 'ugryzienie'], [12, 'skrzydlo']], desc: 'Jego skrzydła zasłaniają księżyc.' },
  kicus: { n: 19, name: 'KICUŚ', type: 'NORMALNY', base: [45, 50, 40, 60], exp: 55, rate: 220, tpl: 'bunny', pal: ['#f0f0f0', '#f8c0d0', '#f080a0'],
    learn: [[1, 'szarza'], [1, 'machniecie'], [9, 'ugryzienie']], evo: [18, 'kiculak'], desc: 'Skacze tak wysoko, że widzi ponad drzewami.' },
  kiculak: { n: 20, name: 'KICUŁAK', type: 'NORMALNY', base: [70, 75, 60, 80], exp: 145, rate: 70, tpl: 'bunny', pal: ['#d0b090', '#f0d0b0', '#e08060'],
    learn: [[1, 'szarza'], [1, 'machniecie'], [9, 'ugryzienie']], desc: 'Jednym kopnięciem tylnych łap przewraca pień.' },
  sowka: { n: 21, name: 'SÓWKA', type: 'LATAJĄCY', base: [50, 45, 45, 50], exp: 58, rate: 190, tpl: 'owl', pal: ['#b08050', '#806040', '#f8c030'],
    learn: [[1, 'dziob'], [1, 'warkniecie'], [13, 'skrzydlo']], evo: [20, 'sowiarz'], desc: 'Kręci głową dookoła. Wie wszystko, co dzieje się w lesie.' },
  sowiarz: { n: 22, name: 'SOWIARZ', type: 'LATAJĄCY', base: [75, 65, 65, 70], exp: 150, rate: 60, tpl: 'owl', pal: ['#806048', '#504030', '#f8e040'],
    learn: [[1, 'dziob'], [1, 'warkniecie'], [13, 'skrzydlo']], desc: 'Strażnik Szepczącego Lasu. Nigdy nie zasypia.' },
  zolwik: { n: 23, name: 'ŻÓŁWIK', type: 'WODA', base: [50, 45, 70, 30], exp: 62, rate: 150, tpl: 'turtle', pal: ['#70c070', '#a07040', '#f8e070'],
    learn: [[1, 'szarza'], [1, 'skorupa'], [8, 'babelki'], [18, 'strzal']], evo: [24, 'skorupion'], desc: 'Chowa się w skorupie, gdy usłyszy hałas.' },
  skorupion: { n: 24, name: 'SKORUPION', type: 'WODA', base: [80, 70, 100, 40], exp: 160, rate: 45, tpl: 'turtle', pal: ['#409050', '#604020', '#f0c040'],
    learn: [[1, 'szarza'], [1, 'skorupa'], [8, 'babelki'], [18, 'strzal'], [26, 'fala']], desc: 'Skorupa twarda jak beton. Śpią na niej inne Kulfony.' },
  burzowiec: { n: 25, name: 'BURZOWIEC', type: 'ELEKTRYCZNY', base: [55, 65, 50, 80], exp: 140, rate: 45, tpl: 'bird', pal: ['#f0d040', '#4070e0', '#ffffff'],
    learn: [[1, 'dziob'], [1, 'impuls'], [18, 'skrzydlo'], [22, 'piorun']], desc: 'Lata tylko w czasie burzy. Łapie pioruny dziobem.' }
});
DEX.length = 0;
for (let n = 1; n <= 100; n++) DEX.push(Object.keys(SP).find(k => SP[k].n === n) || null);

// ---------- nowe przedmioty (w sklepie od 1 odznaki) ----------
Object.assign(ITEMS, {
  superkula: { name: 'SUPERKULA', acc: 'SUPERKULĘ', price: 500, desc: 'Łapie lepiej niż zwykła.', catch: 1.8, badges: 1 },
  supermikstura: { name: 'SUPERMIKSTURA', price: 700, desc: 'Leczy 50 PŻ.', heal: 50, badges: 1 }
});

// ---------- postacie ----------
PAL.mama = ['#f8c8a0', '#e070a0', '#f8e8f0', '#604070', '#7a4020'];
PAL.wanda = ['#f8c8a0', '#3080d0', '#80d0f0', '#204060', '#202020'];
PAL.pradek = ['#f0c098', '#f0d040', '#404040', '#303040', '#f8f040'];
PAL.las = ['#f8c8a0', '#508040', '#806030', '#405030', '#583818'];
PAL.skaut = ['#f8c8a0', '#c08040', '#40a040', '#604020', '#202020'];
PAL.elek = ['#f0c098', '#4060a0', '#f0d040', '#303040', '#202020'];

// liderzy: ten sam schemat dla każdej sali
function makeGym(cfg) {
  return async () => {
    if (G.badges.includes(cfg.badge)) { await say(cfg.name + ': ' + cfg.again); return; }
    if (!G.party.some(m => m.hp > 0)) { await say('Twoje Kulfony nie mają sił. Odwiedź najpierw KULFOCENTRUM!'); return; }
    await sayAll(cfg.intro);
    await startBattle({ trainer: { id: cfg.id, name: cfg.name, leader: true, pal: cfg.pal, team: cfg.team, lose: cfg.lose, money: cfg.money,
      onWin: async () => {
        G.badges.push(cfg.badge); Sound.sfx('up');
        await say(G.name + ' otrzymuje KULFONOWĄ ODZNAKĘ ' + cfg.badgeName + '!');
        await sayAll(cfg.after);
      } } });
  };
}

window.makeGym = makeGym;   // udostępnione kolejnym paczkom świata

// ---------- Brzozowo: otwieramy drogę na północ ----------
MAPS.brzozowo.tiles[0] = 'TTTTTTTTT==TTTTTTTTT';
MAPS.brzozowo.exits.up = { map: 'sciezka2', d: -2 };
MAPS.brzozowo.npcs.find(n => n.id === 'kid').lines = ['Na północy jest SZEPCZĄCY LAS.', 'Mówią, że w nocy sowy rozmawiają tam ludzkim głosem!'];

// ---------- ŚCIEŻKA 2 – Szepczący Las ----------
MAPS.sciezka2 = { name: 'SZEPCZĄCY LAS', music: 'route', tiles: [
  'TTTTTTT==TTTTTTT',
  'TT.....==.....TT',
  'T,,,,..==..,,,,T',
  'T,,,,..==..,,,,T',
  'T.....T==T.....T',
  'TTT...T==T...TTT',
  'T.....,,,,.....T',
  'T....,,,,,,....T',
  'T....,,,,,,....T',
  'T.....,,,,.....T',
  'TT.....==.....TT',
  'T.S....==....f.T',
  'T....TT==TT....T',
  'T,,,...==...,,,T',
  'T,,,...==...,,,T',
  'T......==......T',
  'TTTT...==...TTTT',
  'T.....,==,.....T',
  'T....,,==,,....T',
  'T....,,==,,....T',
  'T......==......T',
  'T..TT..==..TT..T',
  'T......==......T',
  'T,,,,,,==,,,,,,T',
  'T,,,,,,==,,,,,,T',
  'T......==......T',
  'T.ff...==...ff.T',
  'T......==......T',
  'TT.....==.....TT',
  'TTTTTTT==TTTTTTT'],
  exits: { up: { map: 'wierzbno', d: 2 }, down: { map: 'brzozowo', d: 2 } },
  wild: [['kicus', 7, 10, 28], ['sowka', 8, 10, 18], ['zuklo', 8, 10, 14], ['nietoperek', 8, 11, 15], ['kolczak', 9, 11, 10], ['mysiorek', 8, 10, 10], ['zolwik', 9, 10, 5]],
  signs: { '2,11': 'SZEPCZĄCY LAS. Na północ: WIERZBNO. Uwaga: dużo wysokiej trawy!' },
  npcs: [
    { id: 's2_babcia', x: 13, y: 26, dir: 'left', pal: PAL.old, gift: 'superkula', lines: ['Zgubiłeś się, dziecko? Weź to na drogę.'], after: 'SUPERKULA łapie Kulfony dużo lepiej niż zwykła. Szanuj je!' },
    { id: 's2_hania', x: 11, y: 22, dir: 'left', pal: PAL.skaut, trainer: true, range: 4, name: 'HARCERKA HANIA',
      team: [['kicus', 10], ['sowka', 11]], before: ['Czuwaj! Sprawdźmy, kto jest lepszym tropicielem!'], lose: ['Ech, przegrałam. Dobrze tropisz!'],
      after: 'SÓWKI widzą w ciemności. Ciężko je zaskoczyć.', money: 160 },
    { id: 's2_kuba', x: 4, y: 15, dir: 'right', pal: PAL.las, trainer: true, range: 4, name: 'ŁOWCA ROBALI KUBA',
      team: [['zuklo', 10], ['zuklo', 11]], before: ['Moje ŻUKŁA są najszybsze w lesie!'], lose: ['Moje żuczki... potrzebują drzemki.'],
      after: 'Wiesz, że każde ŻUKŁO ma inny wzór kropek?', money: 140 },
    { id: 's2_wiktor', x: 11, y: 11, dir: 'left', pal: PAL.boy, trainer: true, range: 4, name: 'MŁODZIK WIKTOR',
      team: [['nietoperek', 11], ['kreton', 11]], before: ['Nie przejdziesz przez las bez walki ze mną!'], lose: ['No dobra, przechodź...'],
      after: 'NIETOPERKI są silne, ale atak elektryczny bardzo je boli.', money: 150 }] };

// ---------- WIERZBNO – miasto nad jeziorem (liderka WANDA) ----------
MAPS.wierzbno = { name: 'WIERZBNO', music: 'town', tiles: [
  'TTTTTTTTTTTTTTTTTTTT',
  'T..................T',
  'T.RRRRR.....RRRRR..T',
  'T.RRRRR.....RRRRR..T',
  'T.HHCHH.....HHGHH..T',
  'T...=.........=....T',
  'T...===========....T',
  'T~~~~~~.....=......T',
  'T~~~~~~.....========',
  'T~~~~~~.....========',
  'T~~~~~~..f..=......T',
  'T~~~~~~.....=..ff..T',
  'T.......S...=......T',
  'T..ff....====......T',
  'T........==........T',
  'TTTTTTTTT==TTTTTTTTT'],
  exits: { down: { map: 'sciezka2', d: -2 }, right: { map: 'sciezka3', d: -3 } },
  signs: { '8,12': 'WIERZBNO – miasto nad Srebrnym Jeziorem. SALA KULFONOWA: liderka WANDA.' },
  doors: {
    '4,4': async () => { await kulfocentrum(4, 5); },
    '14,4': makeGym({ id: 'wanda', badge: 'KROPLA', badgeName: 'KROPLI', name: 'LIDERKA WANDA', pal: PAL.wanda,
      team: [['rybus', 14], ['zolwik', 15], ['szczupor', 17]], money: 900,
      intro: ['SALA KULFONOWA WIERZBNA', 'LIDERKA WANDA: Woda jest spokojna... dopóki nie zrobi się z niej fala!', 'Zobaczmy, czy utrzymasz się na powierzchni!'],
      lose: ['LIDERKA WANDA: Ależ to był prąd! Wygrałeś uczciwie.'],
      again: 'Wróć, kiedy zechcesz popływać. Twoja ODZNAKA KROPLI lśni jak jezioro!',
      after: ['LIDERKA WANDA: Na wschód stąd biegnie ŚCIEŻKA 3.', 'Prowadzi do ISKRZYC – miasta, w którym nawet lampy mają charakter!'] }) },
  npcs: [
    { id: 'mama_w', x: 10, y: 10, dir: 'down', pal: PAL.mama, gift: 'supermikstura',
      lines: ['MAMA ANIA: Niespodzianka! Przyjechałam zobaczyć, jak ci idzie!', 'Proszę, weź to. I pamiętaj o czapce, w lesie jest zimno!'],
      after: 'MAMA ANIA: Jestem z ciebie dumna. Tylko nie zapomnij o obowiązkach w domu!' },
    { id: 'rybak_w', x: 7, y: 9, dir: 'left', pal: PAL.fish, lines: ['W Srebrnym Jeziorze pływają RYBUSIE.', 'Najstarsze wyrastają na SZCZUPORY. Liderka WANDA ma jednego!'] },
    { id: 'dziewcz_w', x: 16, y: 12, dir: 'left', pal: PAL.girl, lines: ['Na wodne Kulfony najlepsze są TRAWA i ELEKTRYCZNOŚĆ.', 'KOLCZAKI z Szepczącego Lasu potrafią iskrzyć!'] }] };

// ---------- ŚCIEŻKA 3 – Wietrzne Łąki (poziomo, na wschód) ----------
MAPS.sciezka3 = { name: 'ŚCIEŻKA 3', music: 'route', tiles: [
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T.....,,,,,,.....TTTT.....,,,,,..T',
  'T.TT..,,,,,,.....TTTT.....,,,,,..T',
  'T.TT.............,,,,..S........TT',
  'T.......,,,,.....,,,,.....,,,....T',
  '======,,,,,,===========,,,,,======',
  '======,,,,,,===========,,,,,======',
  'T.......,,,,.....,,,,.....,,,....T',
  'T..ff............,,,,.......ff...T',
  'T....TTTT....,,,,,,....TTTT......T',
  'T....TTTT....,,,,,,....TTTT......T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
  exits: { left: { map: 'wierzbno', d: 3 }, right: { map: 'iskrzyce', d: 2 } },
  wild: [['kolczak', 13, 16, 25], ['kicus', 13, 15, 18], ['nietoperek', 14, 16, 18], ['sowka', 14, 16, 14], ['kreton', 14, 16, 10], ['rybus', 13, 15, 8], ['burzowiec', 15, 16, 7]],
  signs: { '23,3': 'ŚCIEŻKA 3 – Wietrzne Łąki. Na wschód: ISKRZYCE. Na zachód: WIERZBNO.' },
  npcs: [
    { id: 's3_ela', x: 15, y: 3, dir: 'down', pal: PAL.girl, trainer: true, range: 3, name: 'OBSERWATORKA ELA',
      team: [['sowka', 15], ['burzowiec', 16]], before: ['Obserwuję niebo. A teraz obserwuję CIEBIE!'], lose: ['Burza minęła. Wygrałeś!'],
      after: 'BURZOWCE pojawiają się, gdy zbiera się na burzę.', money: 220 },
    { id: 's3_tomek', x: 19, y: 8, dir: 'up', pal: PAL.skaut, trainer: true, range: 3, name: 'BIEGACZ TOMEK',
      team: [['kreton', 16], ['kolczak', 16], ['kicus', 17]], before: ['Ścigamy się? Nie, lepiej walczmy!'], lose: ['Zadyszka... Dobra walka!'],
      after: 'KRETOŃ nie boi się prądu. Ziemia gasi iskry!', money: 240 },
    { id: 's3_olek', x: 29, y: 2, dir: 'down', pal: PAL.las, trainer: true, range: 3, name: 'WĘDKARZ OLEK',
      team: [['rybus', 16], ['nietoperek', 17], ['szczupor', 18]], before: ['Złowiłem coś dużego! Sprawdź sam!'], lose: ['Zerwało się z haczyka...'],
      after: 'W ISKRZYCACH lider PRĄDEK ma Kulfony, które przewracają wodne jednym ciosem.', money: 260 }] };

// ---------- ISKRZYCE – miasto elektryczne (lider PRĄDEK) ----------
MAPS.iskrzyce = { name: 'ISKRZYCE', music: 'town', tiles: [
  'TTTTTTTTTTTTTTTTTTTT',
  'T..................T',
  'T..RRRRR...RRRRRR..T',
  'T..RRRRR...RRRRRR..T',
  'T..HCHHH...HHHGHH..T',
  'T...=.........=....T',
  'T...===========....T',
  '=========.....S....T',
  '=========..........T',
  'T.ff..............TT',
  'T........ff.......TT',
  'T.....TT.....TT...TT',
  'T..................T',
  'TTTTTTTTTTTTTTTTTTTT'],
  exits: { left: { map: 'sciezka3', d: -2 } },
  signs: { '14,7': 'ISKRZYCE – tu nawet lampy mają charakter. SALA KULFONOWA: lider PRĄDEK.' },
  doors: {
    '4,4': async () => { await kulfocentrum(4, 5); },
    '14,4': makeGym({ id: 'pradek', badge: 'ISKRA', badgeName: 'ISKRY', name: 'LIDER PRĄDEK', pal: PAL.pradek,
      team: [['kolczak', 20], ['burzowiec', 21], ['piorunjez', 23]], money: 1500,
      intro: ['SALA KULFONOWA ISKRZYC', 'LIDER PRĄDEK: Bzzzt! Czujesz, jak włosy stają ci dęba?', 'Moje Kulfony mają 230 woltów energii! Do walki!'],
      lose: ['LIDER PRĄDEK: Zwarcie! Mój obwód się przepalił... Gratuluję!'],
      again: 'Bzzzt! Twoja ODZNAKA ISKRY ładnie się świeci!',
      after: ['LIDER PRĄDEK: Masz już trzy odznaki. Robi się poważnie!', 'Dalsza droga do mistrza USZATKA otworzy się w następnej aktualizacji gry.', 'Do tego czasu trenuj, łap Kulfony i uzupełniaj KULFODEX!'] }) },
  npcs: [
    { id: 'isk1', x: 8, y: 9, dir: 'down', pal: PAL.elek, lines: ['Prąd nie działa na Kulfony ZIEMNE.', 'KRETOŃ albo KRETODON to dobry wybór na lidera PRĄDKA!'] },
    { id: 'isk2', x: 16, y: 10, dir: 'left', pal: PAL.old, lines: ['Za moich czasów mistrz USZATEK był jeszcze młodzikiem...', 'Już wtedy jego KULFONIDAS był ogromny. Ha!'] }] };

// uzupełnienie brakujących pól nowych map
for (const id of ['sciezka2', 'wierzbno', 'sciezka3', 'iskrzyce']) {
  const m = MAPS[id]; m.h = m.tiles.length; m.w = m.tiles[0].length;
  m.signs = m.signs || {}; m.doors = m.doors || {}; m.npcs = m.npcs || []; m.exits = m.exits || {};
}
})();

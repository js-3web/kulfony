/* =====================================================================
   KULFONY – PACZKA ŚWIATA nr 3 (wersja 0.5)
   • Wnętrza: dom, laboratorium (nagrody za Kulfodex), 4 Kulfocentra,
     3 sale liderów (z uczniami lidera)
   • JASKINIA ECHA (2 poziomy, ciemny dół) w Szepczącym Lesie
   • STARA ELEKTROWNIA (podziemia) w Iskrzycach
   • 7 nowych Kulfonów, w tym 2 rzadkie do złapania tylko raz
   Plik tylko DOPISUJE do świata – zapisy graczy działają bez zmian.
   ===================================================================== */
'use strict';
(function () {

// ---------- nowe szablony grafik ----------
Object.assign(TPL, {
  rock: [
    '................',
    '................',
    '.....kkkkkk.....',
    '...kkaaabaakk...',
    '..kaaabaaaaaak..',
    '.kaabaaaaabaaak.',
    '.kaawkaaaawkaak.',
    'kaaakkaaaakkaaak',
    'kaaaaaacaaaaaaak',
    'kabaaaacccaaabak',
    '.kaaaaaaaaaaaak.',
    '.kaabaaaaabaaak.',
    '..kkaaaaaaaakk..',
    '..kak.kkkk.kak..',
    '..kk........kk..',
    '................'],
  mushroom: [
    '................',
    '.....kkkkkk.....',
    '...kkaawaaakk...',
    '..kaawwaaaawak..',
    '.kaaaaaaawwaaak.',
    '.kawaaaaaawaaak.',
    'kaaaaaawaaaaaaak',
    'kkkkkkkkkkkkkkkk',
    '....kbbbbbbk....',
    '....kbwkbwkb....',
    '....kbkkbkkb....',
    '....kbbccbbk....',
    '...kbbbbbbbbk...',
    '...kbbkkkkbbk...',
    '....kk....kk....',
    '................'],
  orb: [
    '......c..c......',
    '.......cc.......',
    '.....kkkkkk.....',
    '...kkbbbbbbkk...',
    '..kbbaaaaaabbk..',
    '.kbaaaaaaaaaabk.',
    'ckbawwkaawwkabkc',
    '.kbawkkaawkkabk.',
    'ckbaaaaaaaaaabkc',
    '.kbaaaaccaaaabk.',
    '..kbaaaaaaaabk..',
    '...kkbbbbbbkk...',
    '.....kkkkkk.....',
    '.......cc.......',
    '......c..c......',
    '................']
});

// ---------- nowe Kulfony ----------
Object.assign(SP, {
  kamyczek: { n: 26, name: 'KAMYCZEK', type: 'ZIEMNY', base: [45, 55, 75, 25], exp: 60, rate: 190, tpl: 'rock', pal: ['#a09080', '#807060', '#f8e0a0'],
    learn: [[1, 'szarza'], [1, 'skorupa'], [8, 'grudka'], [16, 'wstrzas'], [22, 'ugryzienie']], evo: [25, 'glazor'],
    desc: 'Udaje zwykły kamień. Czasem ktoś na nim usiądzie – wtedy się obraża.' },
  glazor: { n: 27, name: 'GŁAZOR', type: 'ZIEMNY', base: [75, 85, 110, 35], exp: 165, rate: 45, tpl: 'rock', pal: ['#706050', '#504030', '#f0c060'],
    learn: [[1, 'szarza'], [1, 'skorupa'], [8, 'grudka'], [16, 'wstrzas'], [22, 'ugryzienie']], desc: 'Toczy się z gór jak lawina. Nic go nie zatrzyma.' },
  grzybek: { n: 28, name: 'GRZYBEK', type: 'TRAWA', base: [50, 50, 50, 40], exp: 62, rate: 170, tpl: 'mushroom', pal: ['#d04040', '#f0e8d0', '#f0a0a0'],
    learn: [[1, 'szarza'], [1, 'warkniecie'], [10, 'bicz'], [18, 'liscie']], evo: [24, 'muchomorek'],
    desc: 'Rośnie w ciemnych jaskiniach. Pachnie lasem po deszczu.' },
  muchomorek: { n: 29, name: 'MUCHOMOREK', type: 'TRAWA', base: [70, 75, 70, 55], exp: 160, rate: 45, tpl: 'mushroom', pal: ['#e02020', '#f8f8f0', '#f8d040'],
    learn: [[1, 'szarza'], [1, 'warkniecie'], [10, 'bicz'], [18, 'liscie'], [28, 'burza']], desc: 'Jego kropki świecą w ciemności. Lepiej go nie zjadać!' },
  echolot: { n: 30, name: 'ECHOLOT', type: 'LATAJĄCY', base: [60, 65, 50, 95], exp: 150, rate: 60, tpl: 'bat', pal: ['#c0e0f0', '#3050a0', '#80f0f0'],
    learn: [[1, 'pisk'], [1, 'ugryzienie'], [12, 'skrzydlo'], [20, 'impuls']], desc: 'Rzadki. Słyszy echo z drugiego końca jaskini.' },
  krysztalor: { n: 31, name: 'KRYSZTALOR', type: 'ZIEMNY', base: [90, 95, 120, 60], exp: 220, rate: 15, tpl: 'rock', pal: ['#a0e0f8', '#6090e0', '#f8f8ff'],
    learn: [[1, 'skorupa'], [1, 'wstrzas'], [1, 'ugryzienie'], [30, 'piorun']], desc: 'LEGENDA Jaskini Echa. Zbudowany z żywego kryształu. Jest tylko jeden.' },
  woltan: { n: 32, name: 'WOLTAN', type: 'ELEKTRYCZNY', base: [85, 100, 80, 110], exp: 230, rate: 15, tpl: 'orb', pal: ['#f8f080', '#4060f0', '#80f0ff'],
    learn: [[1, 'impuls'], [1, 'piorun'], [1, 'skorupa'], [30, 'skrzydlo']], desc: 'LEGENDA Starej Elektrowni. Kula czystej energii. Jest tylko jeden.' }
});
DEX.length = 0;
for (let n = 1; n <= 100; n++) DEX.push(Object.keys(SP).find(k => SP[k].n === n) || null);
RARE.push('echolot', 'grzybek', 'kamyczek', 'burzowiec', 'kolczak', 'zolwik', 'sowka');

// ---------- postacie ----------
PAL.pielegn = ['#f8c8a0', '#f8b0c8', '#f8f8f8', '#f8b0c8', '#e070a0'];
PAL.sklep = ['#f0c098', '#4080c0', '#305070', '#304050', '#202020'];
PAL.asyst = ['#f8c8a0', '#f0f0f0', '#e0a040', '#405070', '#a05020'];
PAL.naukowiec = ['#f0c098', '#f0f0f0', '#808080', '#303040', '#e0e0e0'];
PAL.grotolaz = ['#f0c098', '#a06030', '#f0d040', '#503020', '#302010'];

// ---------- budowniczy wnętrz ----------
function room(name, tiles, exitTo, extra) {
  const m = Object.assign({ name, music: 'town', tiles, indoor: true, signs: {}, doors: {}, npcs: [], exits: {}, warps: {} }, extra || {});
  m.h = tiles.length; m.w = tiles[0].length;
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (tiles[y][x] === 'E') m.warps[x + ',' + y] = exitTo;
  return m;
}
function addMap(id, m) {
  m.h = m.tiles.length; m.w = m.tiles[0].length;
  m.signs = m.signs || {}; m.doors = m.doors || {}; m.npcs = m.npcs || []; m.exits = m.exits || {}; m.warps = m.warps || {};
  MAPS[id] = m;
}
const CENTER = [
  'WWWWWWWWWWWW',
  'WB___nn___BW',
  'W_KKKKKKKK_W',
  'WnnnnnnnnnnW',
  'WnnnnnnnnnnW',
  'WPnnnnnnnnPW',
  'WnnnnnnnnnnW',
  'WWWWWEWWWWWW'];
const GYM = [
  'WWWWWWWWWWWW',
  'WPrrrrrrrrPW',
  'WrrrrrrrrrrW',
  'WrrrrrrrrrrW',
  'WrPrrrrrrPrW',
  'WrrrrrrrrrrW',
  'WrrrrrrrrrrW',
  'WrPrrrrrrPrW',
  'WrrrrrrrrrrW',
  'WWWWWEWWWWWW'];

// Kulfocentrum: pielęgniarka (leczenie) i sklepikarz za ladą
function makeCenter(town, ox, oy) {
  const id = 'centrum_' + town;
  addMap(id, room('KULFOCENTRUM', CENTER, { map: town, x: ox, y: oy + 1, dir: 'down' }, { npcs: [
    { id: id + '_p', x: 5, y: 1, dir: 'down', pal: PAL.pielegn, talk: async () => { await kulfocentrum(ox, oy + 1); } },
    { id: id + '_s', x: 6, y: 1, dir: 'down', pal: PAL.sklep, talk: async () => { await say('SKLEPIKARZ: Dzień dobry! Czego potrzebujesz na wyprawę?'); await shop(); } }] }));
  MAPS[town].doors[ox + ',' + oy] = { map: id, x: 5, y: 6, dir: 'up' };
}
Object.assign(window, { room, addMap, makeCenter, CENTER, GYM });   // dla kolejnych paczek świata
makeCenter('kulfonowo', 15, 11);
makeCenter('brzozowo', 14, 5);
makeCenter('wierzbno', 4, 4);
makeCenter('iskrzyce', 4, 4);

// Sale liderów: lider w środku + uczeń, który pilnuje przejścia
function makeGymRoom(town, ox, oy, leaderName, pal, talk, apprentice) {
  const id = 'sala_' + town;
  addMap(id, room('SALA KULFONOWA', GYM, { map: town, x: ox, y: oy + 1, dir: 'down' }, { music: 'route', npcs: [
    { id: id + '_lider', x: 5, y: 1, dir: 'down', pal, talk },
    Object.assign({ x: 3, y: 5, dir: 'right', trainer: true, range: 5 }, apprentice)] }));
  MAPS[town].doors[ox + ',' + oy] = { map: id, x: 5, y: 8, dir: 'up' };
}
makeGymRoom('brzozowo', 6, 5, 'LIDER KAMIL', PAL.leader, async () => { await gym(); },
  { id: 'u_romek', name: 'UCZEŃ ROMEK', pal: PAL.las, team: [['kreton', 8], ['kamyczek', 9]],
    before: ['Do lidera KAMILA przejdziesz tylko po mnie!'], lose: ['Twardy jesteś jak skała...'], after: 'Lider KAMIL czeka na końcu sali.', money: 120 });
const wandaTalk = MAPS.wierzbno.doors['14,4'];
makeGymRoom('wierzbno', 14, 4, 'LIDERKA WANDA', PAL.wanda, wandaTalk,
  { id: 'u_zuza', name: 'PŁYWACZKA ZUZA', pal: PAL.girl, team: [['rybus', 13], ['zolwik', 14]],
    before: ['Zanim dopłyniesz do liderki, musisz pokonać mnie!'], lose: ['Plusk! Przegrałam.'], after: 'Liderka WANDA ma SZCZUPORA. Uważaj na jego zęby!', money: 200 });
window.makeGymRoom = makeGymRoom;
const pradekTalk = MAPS.iskrzyce.doors['14,4'];
makeGymRoom('iskrzyce', 14, 4, 'LIDER PRĄDEK', PAL.pradek, pradekTalk,
  { id: 'u_wiesiek', name: 'ELEKTRYK WIESIEK', pal: PAL.elek, team: [['kolczak', 18], ['burzowiec', 19]],
    before: ['Bzzt! Uczeń PRĄDKA melduje się do walki!'], lose: ['Bezpiecznik wysiadł...'], after: 'Lider PRĄDEK nie znosi Kulfonów ZIEMNYCH.', money: 280 });

// Dom gracza: mama leczy Kulfony (dawna akcja drzwi)
const mamaTalk = MAPS.kulfonowo.doors['3,5'];
addMap('dom', room('DOM', [
  'WWWWWWWWWW',
  'WBB_____PW',
  'W________W',
  'W__KK____W',
  'W__KK____W',
  'W________W',
  'W________W',
  'WWWWEWWWWW'], { map: 'kulfonowo', x: 3, y: 6, dir: 'down' }, { npcs: [
    { id: 'mama_dom', x: 6, y: 3, dir: 'left', pal: PAL.mama, talk: mamaTalk }] }));
MAPS.kulfonowo.doors['3,5'] = { map: 'dom', x: 4, y: 6, dir: 'up' };

// Laboratorium: asystentka nagradza za kolejne złapane Kulfony
const DEX_REWARDS = [[5, 'superkula', 3], [10, 'supermikstura', 3], [15, 'superkula', 5], [20, 'supermikstura', 5], [25, 'superkula', 10]];
addMap('lab', room('LABORATORIUM', [
  'WWWWWWWWWWWW',
  'WBBBB__BBBBW',
  'W__________W',
  'W_KK____KK_W',
  'W__________W',
  'W_P______P_W',
  'W__________W',
  'WWWWWEWWWWWW'], { map: 'kulfonowo', x: 16, y: 6, dir: 'down' }, { npcs: [
    { id: 'asystentka', x: 6, y: 2, dir: 'down', pal: PAL.asyst, talk: async () => {
      const n = Object.keys(G.caught).length;
      await say('ASYSTENTKA KASIA: Profesor prosił, żebym sprawdzała twój KULFODEX. Złapane: ' + n + '.');
      let got = false;
      for (const [need, item, cnt] of DEX_REWARDS) {
        const f = 'dex_' + need;
        if (n >= need && !G.flags[f]) { G.flags[f] = 1; G.bag[item] = (G.bag[item] || 0) + cnt; Sound.sfx('up'); got = true; await say('Za ' + need + ' złapanych: ' + cnt + '× ' + ITEMS[item].name + '! Gratulacje!'); }
      }
      const next = DEX_REWARDS.find(([need]) => n < need);
      if (next) await say((got ? 'Następna' : 'Najbliższa') + ' nagroda przy ' + next[0] + ' złapanych Kulfonach. Powodzenia!');
      else if (!got) await say('Zdobyłeś wszystkie nagrody! Profesor będzie zachwycony.');
      save();
    } },
    { id: 'lab_komp', x: 2, y: 2, dir: 'down', pal: PAL.naukowiec, lines: ['NAUKOWIEC: W JASKINI ECHA w Szepczącym Lesie żyje KRYSZTALOR.', 'A w STAREJ ELEKTROWNI pod Iskrzycami – WOLTAN. Każdy jest tylko jeden!'] }] }));
MAPS.kulfonowo.doors['16,5'] = { map: 'lab', x: 5, y: 6, dir: 'up' };
// profesor odsuwa się od drzwi, żeby dało się wejść do laboratorium
const prof = MAPS.kulfonowo.npcs.find(n => n.id === 'prof'); if (prof) { prof.x = 17; prof.y = 6; prof.dir = 'left'; }

// ---------- JASKINIA ECHA (wejście w Szepczącym Lesie) ----------
MAPS.sciezka2.tiles[1] = 'TJ.....==.....TT';
MAPS.sciezka2.warps = MAPS.sciezka2.warps || {};
MAPS.sciezka2.warps['1,1'] = { map: 'jaskinia1', x: 9, y: 13, dir: 'up' };
MAPS.sciezka2.signs['2,11'] = 'SZEPCZĄCY LAS. Na północ: WIERZBNO. W północno-zachodnim rogu: wejście do JASKINI ECHA.';
addMap('jaskinia1', { name: 'JASKINIA ECHA', music: 'route', cave: true, indoor: true, tiles: [
  'OOOOOOOOOOOOOOOOOOOO',
  'O:::::::OO::::::::XO',
  'O::oo:::OO::oo:::::O',
  'O::::::::::::::::::O',
  'OOOO::::::OOOO:::::O',
  'O::::::o:::::OO:::OO',
  'O::X:::::::::::::::O',
  'O:::::OOOO::::o::::O',
  'O:o:::O::O:::::::::O',
  'O:::::O::O::::OOOO:O',
  'O:::::::::::::O:L::O',
  'OOOO::::o:::::O::::O',
  'O:::::::::::::O::::O',
  'O::::OOO::::::::::oO',
  'O::::::::J:::::::::O',
  'OOOOOOOOOOOOOOOOOOOO'],
  warps: { '9,14': { map: 'sciezka2', x: 2, y: 1, dir: 'right' }, '16,10': { map: 'jaskinia2', x: 3, y: 9, dir: 'right' } },
  chests: { '18,1': { id: 'superkula', n: 2 }, '3,6': { id: 'supermikstura', n: 2 } },
  wild: [['kamyczek', 12, 15, 30], ['nietoperek', 12, 15, 25], ['kreton', 13, 15, 18], ['grzybek', 13, 15, 15], ['echolot', 14, 16, 4], ['sowka', 13, 15, 8]],
  npcs: [
    { id: 'j1_mirek', x: 12, y: 12, dir: 'left', pal: PAL.grotolaz, trainer: true, range: 5, name: 'GROTOŁAZ MIREK',
      team: [['kamyczek', 15], ['grzybek', 15], ['nietoperek', 16]], before: ['Echo... echo... Walka... walka!'], lose: ['Moja latarka zgasła...'],
      after: 'Na dole jest ciemno. Mówią, że świeci tam żywy kryształ!', money: 300 }] });
addMap('jaskinia2', { name: 'JASKINIA ECHA – DÓŁ', music: 'route', cave: true, indoor: true, dark: true, tiles: [
  'OOOOOOOOOOOOOOOOOO',
  'O::::::O:::::::::O',
  'O::OO::O::oo:::X:O',
  'O::OO::::::::::::O',
  'O::::::OOOO::::::O',
  'OOOO:::O::O::OOOOO',
  'O::::::O::O::O:::O',
  'O:X::::::::::O:::O',
  'O::::OOOO::::::::O',
  'O:L::O::::::OOO::O',
  'O::::O::oo:::::::O',
  'O::::::::::::OO::O',
  'O::::::::::::::::O',
  'OOOOOOOOOOOOOOOOOO'],
  warps: { '2,9': { map: 'jaskinia1', x: 15, y: 10, dir: 'left' } },
  chests: { '15,2': { id: 'kd', n: 1500 }, '2,7': { id: 'superkula', n: 3 } },
  wild: [['kamyczek', 16, 19, 25], ['echolot', 16, 19, 15], ['grzybek', 16, 18, 18], ['nietoperek', 17, 19, 17], ['mrokolot', 22, 24, 6], ['kreton', 16, 19, 12], ['glazor', 25, 26, 4], ['muchomorek', 24, 25, 3]],
  npcs: [
    { id: 'krysztalor_leg', x: 15, y: 7, dir: 'down', mon: { id: 'krysztalor', lvl: 30 }, flag: 'zlapany_krysztalor',
      lines: ['Jaskinię rozświetla błękitny blask...', 'KRYSZTALOR! Legenda Jaskini Echa patrzy na ciebie!'] }] });

// ---------- STARA ELEKTROWNIA (zejście w Iskrzycach) ----------
MAPS.iskrzyce.tiles[12] = 'T.L................T';
MAPS.iskrzyce.warps = MAPS.iskrzyce.warps || {};
MAPS.iskrzyce.warps['2,12'] = { map: 'elektrownia', x: 4, y: 10, dir: 'right' };
MAPS.iskrzyce.signs['14,7'] = 'ISKRZYCE – tu nawet lampy mają charakter. SALA KULFONOWA: lider PRĄDEK. Na dole miasta: zejście do STAREJ ELEKTROWNI.';
addMap('elektrownia', { name: 'STARA ELEKTROWNIA', music: 'battle', cave: true, indoor: true, tiles: [
  'WWWWWWWWWWWWWWWWWWWW',
  'W##MM####MM####X###W',
  'W##################W',
  'W#MMMMMM##MMMMMM###W',
  'W##################W',
  'WWWWW####WWWWWWW##WW',
  'W#####W##W#######M#W',
  'W#X###W##W##MM#####W',
  'W#####W##W##MM#####W',
  'W#####W##########WWW',
  'W##L###############W',
  'W##########MM######W',
  'W##################W',
  'WWWWWWWWWWWWWWWWWWWW'],
  warps: { '3,10': { map: 'iskrzyce', x: 3, y: 12, dir: 'right' } },
  chests: { '15,1': { id: 'supermikstura', n: 3 }, '2,7': { id: 'superkula', n: 4 } },
  wild: [['kolczak', 22, 25, 30], ['burzowiec', 23, 25, 18], ['nietoperek', 22, 24, 15], ['kamyczek', 22, 24, 15], ['piorunjez', 26, 27, 8], ['echolot', 24, 26, 6], ['mrokolot', 25, 26, 8]],
  npcs: [
    { id: 'e_adam', x: 8, y: 6, dir: 'down', pal: PAL.naukowiec, trainer: true, range: 3, name: 'NAUKOWIEC ADAM',
      team: [['kolczak', 25], ['burzowiec', 26], ['piorunjez', 28]], before: ['Badam tu prąd. A ty mi przeszkadzasz! Do walki!'], lose: ['Mój eksperyment... nieudany.'],
      after: 'Głęboko w środku krąży WOLTAN. Ma więcej mocy niż cała elektrownia!', money: 600 },
    { id: 'woltan_leg', x: 18, y: 12, dir: 'down', mon: { id: 'woltan', lvl: 32 }, flag: 'zlapany_woltan',
      lines: ['Powietrze trzeszczy od prądu...', 'WOLTAN! Legenda Starej Elektrowni lśni przed tobą!'] }] });
MAPS.elektrownia.music = 'route';
})();

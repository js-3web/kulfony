/* =====================================================================
   KULFONY – PACZKA ŚWIATA nr 7 (wersja 0.9): RADZYNIOWO
   • DROGA DO RADZYNIOWA – na wschód od Kulfonowa
   • RADZYNIOWO: dom babci Danusi (pierogi = leczenie) i warsztat wujka Jacka
   • w warsztacie UKRYTE PRZEJŚCIE (szafa w kącie) → PODZIEMIA → LEGOWISKO PYSIULCA
   • PYSIULEC (#101, Lv 50): w walce megaewoluuje w WILKOŁAKA-PYSIOŁAKA
   Plik tylko dopisuje do świata – zapisy graczy działają bez zmian.
   ===================================================================== */
'use strict';
(function () {
const setCh = (rows, x, y, ch) => { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
Object.assign(TPL, {"olddog": ["................", "................", "...kkk....kkk...", "..kdddkkkkdddk..", "..kddaaaaaaddk..", "..kdaaaaaaaadk..", "..kdakkaakkadk..", "...kaaabbaaak...", "...kabbkkbbak...", "....kbbccbbk....", "...kaakbbkaak...", "..kaaaaaaaaaak..", "..kaabaaaabaak..", "..kaabaaaabaakk.", "..kkbbk..kbbkak.", "...kkk....kkkk.."], "werewolf": [".k............k.", "kak..........kak", "kaak.kkkkkk.kaak", "kaaakaaaaaakaaak", ".kaaaaaaaaaaaak.", ".kaacwaaaawcaak.", ".kaaaaaaaaaaaak.", "..kaawkwwkwaak..", "kk.kaaaaaaaak.kk", "kakkaabbbbaakkak", "kaaaabbbbbbaaaak", "dkkaabbbbbbaakkd", ".d.kaaaaaaaak.d.", "...kaaakkaaak...", "..kaaak..kaaak..", ".kddkk....kkddk."]});

// ---------- PYSIULEC i jego mega-forma ----------
MV.kiel = { name: 'KSIĘŻYCOWY KIEŁ', type: 'NORMALNY', pow: 85, acc: 95, pp: 10 };
Object.assign(SP, {
  pysiulec: { n: 101, name: 'PYSIULEC', type: 'NORMALNY', base: [95, 90, 85, 75], exp: 280, rate: 6, tpl: 'olddog', pal: ['#a09080', '#e8e0d0', '#f08090', '#605040'],
    learn: [[1, 'szarza'], [1, 'warkniecie'], [1, 'ugryzienie'], [40, 'skupienie'], [45, 'kiel'], [50, 'hiperkulfon']],
    desc: 'LEGENDA Radzyniowa. Stary, poczciwy pies. Ale przy pełni księżyca... lepiej nie wiedzieć.',
    mega: { to: 'pysiolak', after: 1, wild: true,
      lines: ['Nagle przez szparę w skale wpada światło księżyca...', '%N podnosi siwy łeb i wyje: AUUUUUUUUU!'],
      done: '%N zmienia się w ogromnego WILKOŁAKA-PYSIOŁAKA!' } },
  pysiolak: { n: 0, name: 'PYSIOŁAK', type: 'NORMALNY', base: [105, 120, 95, 115], exp: 300, rate: 6, tpl: 'werewolf', pal: ['#504858', '#a09888', '#f8e040', '#e0e0e0'],
    learn: [[1, 'szarza'], [1, 'warkniecie'], [1, 'ugryzienie'], [40, 'skupienie'], [45, 'kiel'], [50, 'hiperkulfon']],
    desc: 'WILKOŁAK-PYSIOŁAK. Mega-forma PYSIULCA. Po walce znów jest starym, dobrym psem.' }
});
DEX.push('pysiulec');
// KULFONIDAS gracza też megaewoluuje w walce (dziki w grocie – nie)
if (SP.kulfonidas) SP.kulfonidas.mega = { to: 'megakulfonidas', after: 1, wild: false, lines: ['%N czuje w sobie moc MEGAKAMIENIA...'], done: '%N MEGAEWOLUUJE w MEGAKULFONIDASA!' };

// ---------- postacie ----------
PAL.babcia = ['#f8d0b0', '#a050a0', '#e8e8f0', '#503050', '#404040'];
PAL.jacek = ['#f0c098', '#3060a0', '#806040', '#304050', '#202020'];

// ---------- KULFONOWO: droga na wschód ----------
const kt = MAPS.kulfonowo.tiles;
for (const x of [17, 18, 19]) setCh(kt, x, 7, '=');
setCh(kt, 18, 8, 'S'); MAPS.kulfonowo.signs['18,8'] = '→ RADZYNIOWO. Tu mieszka babcia DANUSIA.';
MAPS.kulfonowo.exits.right = { map: 'droga_radz', d: -2 };

// ---------- DROGA DO RADZYNIOWA (łatwa, poziomy 3–7) ----------
addMap('droga_radz', { name: 'DROGA DO RADZYNIOWA', music: 'route', tiles: [
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T,,,,,....TT....,,,,,,....TT,,,,,T',
  'T,,,,,.....T.....,,,,,.........,,T',
  'T,,TT,.....,,,,....TT...,,,,,..,,T',
  'T,,TT.....,,,,,,...TT...,,,,,....T',
  '===================..............=',
  'T......,,,,,,.....========.......T',
  'T.ff...,,,,,,.....,,,,,,..~~~~..,T',
  'T.ff...S......,,,,,,,,....~~~~..,T',
  'T,,,,,,..TT...,,,,,,,,....~~~~,,,T',
  'T,,,,,,..TT.......,,,,,,.....,,,,T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
  exits: { left: { map: 'kulfonowo', d: 2 }, right: { map: 'radzyniowo', d: 6 } },
  signs: { '7,8': '← KULFONOWO     RADZYNIOWO →' },
  wild: [['piesek', 3, 6, 20], ['kicus', 3, 5, 15], ['mysiorek', 3, 5, 15], ['wiewiorek', 4, 6, 15], ['ptasiek', 3, 5, 15], ['pszczolka', 4, 6, 10], ['iskrus', 5, 6, 5]],
  npcs: [
    { id: 'dr_zosia', x: 8, y: 6, dir: 'up', pal: PAL.girl, trainer: true, range: 1, name: 'ZOSIA',
      team: [['piesek', 5], ['kicus', 6]], before: ['Idziesz do babci Danusi? Ja też! Ale najpierw walka!'], lose: ['Ojej! Twoje Kulfony są silne!'], after: 'Babcia Danusia robi najlepsze pierogi w całej krainie!', money: 120 },
    { id: 'dr_stas', x: 22, y: 7, dir: 'up', pal: PAL.boy, trainer: true, range: 2, name: 'STAŚ',
      team: [['wiewiorek', 6], ['ptasiek', 6]], before: ['W nocy słyszałem wycie z Radzyniowa! Boisz się? Ja nie!'], lose: ['No dobra... trochę się boję.'], after: 'To wycie dochodziło chyba spod ziemi...', money: 140 }] });

// ---------- RADZYNIOWO ----------
addMap('radzyniowo', { name: 'RADZYNIOWO', music: 'town', town: true, tiles: [
  'TTTTTTTTTTTTTTTTTTTT',
  'T.ff.....ff.....ff.T',
  'T.....RRRRRRR......T',
  'T.....RRRRRRR...~~.T',
  'T.....HHHHDHH...~~.T',
  'T.........===......T',
  'T.ff........=....f.T',
  'T....RRRRRR.=......T',
  'T....RRRRRR.=..ff..T',
  'T....HHDHHH.=......T',
  'T...S..=....=...f..T',
  '============.......T',
  'T.ff.........ff....T',
  'TTTTTTTTTTTTTTTTTTTT'],
  exits: { left: { map: 'droga_radz', d: -6 } },
  doors: { '7,9': { map: 'dom_babci', x: 4, y: 6, dir: 'up' }, '10,4': { map: 'warsztat', x: 5, y: 7, dir: 'up' } },
  signs: { '4,10': 'RADZYNIOWO. Dom babci DANUSI. Za domem: warsztat wujka JACKA.' },
  npcs: [
    { id: 'radz_dziadek', x: 15, y: 6, dir: 'left', pal: PAL.old, lines: ['SĄSIAD: Dzień dobry! Ty jesteś wnuczek Danusi?', 'Ostatnio po nocach coś wyje. Mój kot nie wychodzi spod łóżka!', 'Ale jak przychodzi pełnia, to... auuu... słychać to aż tutaj.'] },
    { id: 'radz_kot', x: 2, y: 9, dir: 'right', pal: PAL.boy, lines: ['Tu kiedyś stał stary pies dziadka. Nazywał się PYSIULEC.', 'Pewnego dnia zniknął. Babcia mówi, że poszedł „pod ziemię”...'] }] });

// ---------- DOM BABCI DANUSI: pierogi leczą Kulfony ----------
async function babciaTalk() {
  if (!G.flags.babcia_poznana) {
    G.flags.babcia_poznana = 1;
    await sayAll(['BABCIA DANUSIA: ' + G.name + '! Wnusiu kochany! Jak ty urosłeś!', 'Siadaj, siadaj. Zrobiłam pierogi z jagodami.', 'A to dla ciebie na drogę – żebyś mi nie zmarzł w tej podróży.']);
    G.bag.supermikstura = (G.bag.supermikstura || 0) + 5; G.bag.superkula = (G.bag.superkula || 0) + 5; Sound.sfx('up');
    await say(G.name + ' dostaje 5× SUPERMIKSTURA i 5× SUPERKULA!');
    await sayAll(['BABCIA DANUSIA: Wujek Jacek dłubie w warsztacie za domem.', 'Mówi, że po nocach spod podłogi słychać wycie... AUUUU! Aż mi się pierogi w garnku trzęsą.']);
  } else await say('BABCIA DANUSIA: Wnusiu! Zjedz pierożka, odpocznij sobie.');
  healAll(); G.heal = { map: 'radzyniowo', x: 7, y: 10 }; save();
  Sound.play('heal'); await wait(100); Sound.play(MAPS[G.map].music);
  await say('Twoje Kulfony też zjadły po pierożku i są w pełni sił!');
}
addMap('dom_babci', room('DOM BABCI DANUSI', [
  'WWWWWWWWWW',
  'WPPB___BPW',
  'W________W',
  'W__KK____W',
  'W__KK____W',
  'W________W',
  'WP______PW',
  'WWWWEWWWWW'], { map: 'radzyniowo', x: 7, y: 10, dir: 'down' }, { npcs: [
    { id: 'babcia', x: 6, y: 3, dir: 'left', pal: PAL.babcia, talk: babciaTalk }] }));

// ---------- WARSZTAT WUJKA JACKA z ukrytym przejściem ----------
async function jacekTalk() {
  if (G.flags.przejscie_jacka) {
    if (!G.flags.jacek_prezent) {
      G.flags.jacek_prezent = 1;
      await sayAll(['WUJEK JACEK: Przejście za szafą?! No proszę, mamy detektywa w rodzinie!', 'Na dole jest niebezpiecznie. Dzikie Kulfony mają tam po 30–38 poziom.',
        'A ten wyjec... Weź te ULTRAKULE. Jak go złapiesz, babcia wreszcie się wyśpi!']);
      G.bag.ultrakula = (G.bag.ultrakula || 0) + 3; Sound.sfx('up'); await say(G.name + ' dostaje 3× ULTRAKULA!'); save();
    } else await say('WUJEK JACEK: Uważaj na dole! Wróć do babci, jak Kulfony się zmęczą.');
    return;
  }
  if (!G.flags.jacek_poznany) {
    G.flags.jacek_poznany = 1; save();
    await sayAll(['WUJEK JACEK: O, cześć ' + G.name + '! Właśnie naprawiam babci kosiarkę.', 'Słuchaj... od tygodnia w nocy coś WYJE pod warsztatem. AUUUUU!',
      'Dziadek opowiadał, że kiedyś była tu piwnica. Ale wejścia nikt już nie pamięta.', 'Może ty coś znajdziesz? Masz młodsze oczy niż ja.']);
    return;
  }
  const hints = ['WUJEK JACEK: Szukałem pod dywanem. Nic. Pod stołem też nic.', 'WUJEK JACEK: Dziadek mówił, że wejście było „w kącie, gdzie zawsze wieje”.', 'WUJEK JACEK: Zajrzyj do szaf. Tylko nie pomyl mi śrubek!'];
  G.flags.jacek_hint = ((G.flags.jacek_hint || 0) + 1) % hints.length;
  await say(hints[G.flags.jacek_hint]);
}
addMap('warsztat', room('WARSZTAT WUJKA JACKA', [
  'WWWWWWWWWWWW',
  'WAB_A__BB_AW',
  'W__________W',
  'W_KKK___KK_W',
  'W__________W',
  'WA________AW',
  'W__________W',
  'W__________W',
  'WWWWWEWWWWWW'], { map: 'radzyniowo', x: 10, y: 5, dir: 'down' }, { npcs: [
    { id: 'jacek', x: 6, y: 5, dir: 'down', pal: PAL.jacek, talk: jacekTalk }] }));
// szafa w kącie (10,1) ukrywa schody; po odsunięciu stoi obok (9,1)
WORLD_HOOKS.push(() => {
  const t = MAPS.warsztat.tiles, open = G && G.flags.przejscie_jacka;
  setCh(t, 10, 1, open ? 'L' : 'A'); setCh(t, 9, 1, open ? 'A' : '_');
});
MAPS.warsztat.doors['10,1'] = async () => { if (G.flags.przejscie_jacka) await warpTo({ map: 'piwnica', x: 17, y: 1, dir: 'left' }); };
TILE_ACT.A = async (tx, ty, mapId) => {
  if (mapId !== 'warsztat') { await say('Szafa z narzędziami.'); return; }
  const k = tx + ',' + ty;
  if (k === '10,1' && !G.flags.przejscie_jacka) {
    await say('Ta szafa stoi w samym kącie... i jest dziwnie lekka. Zza niej ciągnie zimne powietrze!');
    const c = await choose(['PRZESUŃ SZAFĘ', 'ZOSTAW'], { x: 150, y: 40, w: 166, cancel: 1 });
    if (c !== 0) return;
    G.flags.przejscie_jacka = 1; applyWorldFlags(); save();
    Sound.sfx('up'); await sayAll(['Szuuurrrr... Szafa przesuwa się w bok!', 'Za nią są stare kamienne schody w dół. UKRYTE PRZEJŚCIE!', 'Z dołu dobiega ciche: auuuuu...']);
    return;
  }
  const T = { '1,1': 'Młotki, śrubokręty i... kanapka z zeszłego tygodnia. Fuj!', '4,1': 'Pudełko krzywych gwoździ. Wujek mówi, że „jeszcze się przydadzą”.',
    '1,5': 'Puszki z farbą. Pachnie lakierem.', '10,5': 'Kable, wiertarka i taśma klejąca. Wujek naprawia nią wszystko.', '9,1': 'Odsunięta szafa. Obok są schody w dół.' };
  await say(T[k] || 'Szafa pełna narzędzi.');
};

// ---------- PODZIEMIA i LEGOWISKO PYSIULCA ----------
addMap('piwnica', { name: 'PODZIEMIA WARSZTATU', music: 'route', cave: true, indoor: true, dark: true, entries: [[17, 1]], tiles: [
  'OOOOOOOOOOOOOOOOOOOO',
  'O:::::::OO::::::::LO',
  'O::oo:::OO:::oo::::O',
  'O:::::::::::::::::OO',
  'OOOO::OOOOOO:::OOOOO',
  'O:::::O::::O:::::::O',
  'O:X:::O::o:O::OOO::O',
  'O::::::::::::O~~O::O',
  'O::OOOO::OO::O~~O::O',
  'O::O::::::O::OOOO::O',
  'O::O:S::X:O::::::::O',
  'O:::::::::::OO::o::O',
  'OJ::::::::::OO:::::O',
  'OOOOOOOOOOOOOOOOOOOO'],
  warps: { '18,1': { map: 'warsztat', x: 10, y: 2, dir: 'down' }, '1,12': { map: 'legowisko', x: 7, y: 9, dir: 'up' } },
  chests: { '2,6': { id: 'supermikstura', n: 3 }, '8,10': { id: 'ultrakula', n: 2 } },
  signs: { '5,10': 'Napis wydrapany w skale: TU ŚPI PYSIULEC. NIE BUDZIĆ PRZY PEŁNI KSIĘŻYCA!' },
  wild: [['wezyk', 30, 32, 14], ['piaskowaz', 33, 35, 10], ['cieniasek', 30, 33, 14], ['cienioszpon', 36, 38, 6], ['kretodon', 32, 35, 12], ['misiaczek', 30, 32, 12], ['mrokolot', 33, 35, 12], ['pajakor', 33, 36, 10]] });
addMap('legowisko', { name: 'LEGOWISKO PYSIULCA', music: 'route', cave: true, indoor: true, tiles: [
  'OOOOOOOOOOOOOOOO',
  'OOOOO::::::OOOOO',
  'OOO::::::::::OOO',
  'OO::::::::::::OO',
  'O::::o::::o::::O',
  'O::::::::::::::O',
  'O::::::::::::::O',
  'OO::o::::::o::OO',
  'OOO::::::::::OOO',
  'OOOO::::::::OOOO',
  'OOOOOO:J::OOOOOO',
  'OOOOOOOOOOOOOOOO'],
  warps: { '7,10': { map: 'piwnica', x: 2, y: 12, dir: 'right' } },
  npcs: [{ id: 'pysiulec_leg', x: 7, y: 2, dir: 'down', mon: { id: 'pysiulec', lvl: 50 }, flag: 'zlapany_pysiulec',
    lines: ['W ciemności ktoś cicho chrapie...', 'To stary, siwy pies! Podnosi łeb i patrzy na ciebie zmęczonymi oczami.', 'PYSIULEC powoli wstaje. Coś się w nim budzi...'] }] });

// ---------- mapa świata: Liga leży za jaskiniami Drogi Zwycięstwa ----------
MAP_ANCHOR.liga = { from: 'droga1', dx: 0, dy: -18 };
for (const k of ['liga_1', 'liga_2', 'liga_3', 'liga_4', 'liga_mistrz']) if (MAPS[k]) MAPS[k].parent = { map: 'liga', x: 10, y: 3 };
for (const k of ['piwnica', 'legowisko']) MAPS[k].parent = { map: 'radzyniowo', x: 10, y: 4 };

// ---------- wiadomość od mamy po aktualizacji ----------
WORLD_HOOKS.push(() => {
  if (!G || G.flags.info_radz || Spect.on) return;
  G.flags.info_radz = 1;
  notes.push({ lines: ['MAMA ANIA dzwoni: Kochanie! Babcia DANUSIA zaprasza cię na pierogi!', 'Mieszka w RADZYNIOWIE – wyjdź z Kulfonowa drogą na WSCHÓD (w prawo).', 'Psst... Nowość: w menu START jest MAPA. Zobaczysz na niej cały świat i siebie!'] });
});
window.K7 = { babciaTalk, jacekTalk };
})();

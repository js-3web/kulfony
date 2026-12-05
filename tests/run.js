/* =====================================================================
   TESTY GRY KULFONY (Playwright, bez internetu i bez prawdziwej bazy)
   Uruchom:  node tests/run.js        (z głównego folderu repo)
   1. tryb offline: gra startuje bez bazy, nie ma błędów JavaScript
   2. walidator map (tests/validate-maps.js)
   3. cykl obowiązku na podstawionej bazie (tests/fake-supabase.js):
      przycisk pod ekranem → zgłoszenie → tata zatwierdza → bonus w plecaku
   4. tata gra swoją postacią: osobny zapis, DODAJ KULFONA, bezpiecznik zapisu
   5. walka 2 na 2 z trenerem (syn + udawany tata przez podmienione Net.sendEvt)
   ===================================================================== */
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), HOST = 'http://kulfony.test/';
const TYPES = { '.html': 'text/html', '.js': 'application/javascript' };
let failed = 0;
const check = (cond, msg) => { console.log((cond ? '  ✔ ' : '  ✖ ') + msg); if (!cond) failed++; };

async function openGame(browser, { fake }) {
  const page = await browser.newPage({ viewport: { width: 800, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.route('**/*', route => {
    const url = route.request().url();
    if (!url.startsWith(HOST)) return route.abort();   // żadnego internetu
    let f = url.slice(HOST.length).split('?')[0] || 'index.html';
    if (f === 'supabase.js') {
      if (!fake) return route.fulfill({ body: '/* brak bazy */', contentType: TYPES['.js'] });
      f = 'tests/fake-supabase.js';
    }
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) return route.fulfill({ status: 404, body: '' });
    route.fulfill({ body: fs.readFileSync(p), contentType: TYPES[path.extname(p)] || 'text/plain' });
  });
  await page.goto(HOST + 'index.html');
  await page.waitForTimeout(500);
  return { page, errors };
}
const key = (page, k, n = 1) => (async () => { for (let i = 0; i < n; i++) { await page.keyboard.press(k); await page.waitForTimeout(120); } })();
const ev = (page, code) => page.evaluate(code);
// przewija dymki z tekstem, aż warunek będzie spełniony
async function until(page, code, ms = 15000, k = 'z') {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { if (await ev(page, code)) return true; await key(page, k); }
  return false;
}

(async () => {
  const browser = await chromium.launch();

  console.log('1. Tryb offline');
  { const { page, errors } = await openGame(browser, { fake: false });
    check(await ev(page, 'Net.ok === false'), 'bez bazy gra działa w trybie offline');
    check(await ev(page, "document.getElementById('dutyBtn').style.display !== 'block'"), 'przycisk OBOWIĄZKI ukryty bez logowania');
    await key(page, 'Enter');
    check(await until(page, "scene === 'intro' || (typeof G !== 'undefined' && G && G.name !== 'GRACZ')", 4000), 'nowa gra startuje (intro profesora)');
    check(errors.length === 0, 'brak błędów JavaScript' + (errors.length ? ': ' + errors.join(' | ') : ''));
    await page.close(); }

  console.log('2. Walidator map');
  { const { page } = await openGame(browser, { fake: false });
    const src = ['index.html', ...fs.readdirSync(ROOT).filter(f => /^swiat\d+\.js$|^duo\.js$/.test(f))].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8'));
    await page.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'validate-maps.js'), 'utf8') });
    const r = await page.evaluate(s => window.validateMaps(s), src);
    console.log('  mapy: ' + r.maps + ', Kulfodex: ' + r.dex);
    for (const p of r.problems) console.log('    - ' + p);
    check(r.problems.length === 0, 'walidator: ' + r.problems.length + ' problemów');
    await page.close(); }

  console.log('3. Cykl obowiązku (podstawiona baza)');
  { const { page, errors } = await openGame(browser, { fake: true });
    check(await ev(page, 'Net.ok === true'), 'gra widzi „bazę” (podstawioną)');
    await key(page, 'Enter');
    await page.waitForSelector('#loginBox', { state: 'visible' });
    await page.click('#loginNames button[data-n="FRANEK"]'); await page.fill('#loginPass', 'x'); await page.click('#loginOk');
    check(await until(page, "scene === 'overworld' && G && G.name === 'FRANEK'", 8000, 'Shift'), 'FRANEK zalogowany, jest w świecie');
    await page.waitForTimeout(800);
    const btn = () => page.evaluate("(b => ({ d: b.style.display, t: b.textContent, c: b.className }))(document.getElementById('dutyBtn'))");
    let b = await btn();
    check(b.d === 'block' && /0\/4/.test(b.t) && b.c === 'todo', 'przycisk pod ekranem: „' + b.t + '” (pulsuje)');
    check(await until(page, "stack.length && stack[stack.length-1] instanceof Menu && stack[stack.length-1].opts && stack[stack.length-1].opts[0] === 'ZGŁOŚ TERAZ'", 8000), 'przypomnienie po zalogowaniu daje wybór ZGŁOŚ TERAZ');
    await key(page, 'x');   // PÓŹNIEJ
    await page.waitForTimeout(300);
    const kule0 = await ev(page, 'G.bag.superkula || 0'), kd0 = await ev(page, 'G.money');
    // klik myszką w przycisk pod ekranem otwiera ekran obowiązków
    await page.dispatchEvent('#dutyBtn', 'pointerdown'); await page.dispatchEvent('#dutyBtn', 'pointerup');
    check(await until(page, "stack.some(s => s instanceof ChoresScreen && s.data)", 3000, 'Shift'), 'przycisk otwiera ekran OBOWIĄZKI');
    await key(page, 'z');                  // wybór 1. obowiązku
    await page.waitForTimeout(300);
    await key(page, 'ArrowDown'); await key(page, 'z');   // NIE → TAK
    check(await until(page, '__db.chore_logs.length === 1', 3000, 'Shift'), 'zgłoszenie zapisane w chore_logs (status: ' + (await ev(page, "(__db.chore_logs[0]||{}).status")) + ')');
    await until(page, "!stack.some(s => s instanceof ChoresScreen)", 8000, 'x');
    await ev(page, 'Duty.refresh()'); await page.waitForTimeout(200);
    b = await btn(); check(/1\/4/.test(b.t), 'licznik po zgłoszeniu: „' + b.t + '”');
    // tata zatwierdza → powiadomienie na żywo → bonus
    await ev(page, '__db.approveAll()');
    check(await until(page, '(G.bag.superkula || 0) === ' + (kule0 + 1) + ' && G.money === ' + (kd0 + 100), 8000), 'po zatwierdzeniu +1 SUPERKULA i +100 KD (superkule ' + kule0 + ' → ' + (await ev(page, 'G.bag.superkula')) + ', KD ' + kd0 + ' → ' + (await ev(page, 'G.money')) + ')');
    check(await ev(page, '__db.chore_logs[0].bonus_taken === true'), 'bonus odebrany tylko raz (bonus_taken)');
    // klawisz O
    await until(page, 'scene === "overworld" && stack.length === 0 && !notes.length', 8000);
    await key(page, 'o');
    check(await until(page, "stack.some(s => s instanceof ChoresScreen)", 2000, 'Shift'), 'klawisz O otwiera OBOWIĄZKI');
    await until(page, "!stack.some(s => s instanceof ChoresScreen)", 4000, 'x');
    // zapis nie zmienia formatu: te same klucze co defaultG()
    const extra = await ev(page, "Object.keys(__db.saves[0].data).filter(k => !(k in defaultG()) && !['pet', 'miluch'].includes(k))");
    check(!extra.length, 'format zapisu bez nowych pól (dozwolone dodatki z 0.8: pet, miluch)' + (extra.length ? ': ' + extra : ''));
    check(errors.length === 0, 'brak błędów JavaScript' + (errors.length ? ': ' + errors.join(' | ') : ''));
    await page.screenshot({ path: path.join(__dirname, 'last-run.png') });
    await page.close(); }

  console.log('4. Tata gra swoją postacią (podstawiona baza)');
  { const { page, errors } = await openGame(browser, { fake: true });
    await key(page, 'Enter');
    await page.waitForSelector('#loginBox', { state: 'visible' });
    await page.click('#loginNames button[data-n="TATA"]'); await page.fill('#loginPass', 'x'); await page.click('#loginOk');
    await page.waitForSelector('#admin button:has-text("Graj swoją postacią")', { timeout: 8000 });
    check(true, 'panel taty ma przycisk „Graj swoją postacią”');
    await page.click('#admin button:has-text("Graj swoją postacią")');
    check(await until(page, "Spect.play && scene === 'overworld' && G.name === 'TATA JAREK' && !stack.length", 20000), 'nowa gra taty: od razu świat (tryb gry)');
    check(await ev(page, "G.flags.starter === 1 && G.party.length === 0"), 'bez intro i bez wyboru pierwszego Kulfona');
    check(await ev(page, "G.map === 'kulfonowo' && G.x === 2 && G.y === 7"), 'start obok domu, w miejscu NPC taty (' + (await ev(page, 'G.map + " " + G.x + "," + G.y')) + ')');
    check(await ev(page, "npcHidden(MAPS.kulfonowo.npcs.find(n => n.id === 'tata'))"), 'NPC taty znika, gdy tata gra');
    const rows = () => ev(page, '__db.saves.map(s => s.player)');
    check(JSON.stringify(await rows()) === '["u-tata"]', 'zapis taty w osobnym wierszu, żaden zapis chłopców nie powstał/ruszony: ' + JSON.stringify(await rows()));
    check(await ev(page, 'Spect.on === false && World.visible === true'), 'tata widoczny dla innych, gra jak zwykły gracz');
    // G → DODAJ KULFONA → pierwszy z listy → poziom 5
    const n0 = await ev(page, 'G.party.length + G.box.length');
    await key(page, 'g'); await page.waitForTimeout(200); await key(page, 'z');
    await page.waitForTimeout(200); await key(page, 'z'); await page.waitForTimeout(200); await key(page, 'z');
    check(await until(page, 'G.party.length + G.box.length === ' + (n0 + 1) + ' && !stack.length', 6000), 'tryb boga: DODAJ KULFONA dodaje Kulfona (' + (await ev(page, 'G.party.map(m => m.name + " Lv" + m.lvl).join(", ")')) + ')');
    await ev(page, 'Net.saveNow(G)'); await page.waitForTimeout(200);
    check(await ev(page, "__db.saves[0].data.party.length === G.party.length"), 'nowy Kulfon zapisany w chmurze (zapis taty)');
    const extra = await ev(page, "Object.keys(__db.saves[0].data).filter(k => !(k in defaultG()) && !['pet', 'miluch'].includes(k))");
    check(!extra.length, 'format zapisu taty taki sam jak chłopców' + (extra.length ? ': ' + extra : ''));
    // U → z powrotem niewidzialny; podgląd nie nadpisuje zapisu taty
    await key(page, 'u');
    check(await until(page, 'Spect.on && !Spect.play && !stack.length', 6000), 'U: powrót do niewidzialnego podglądu');
    check(await ev(page, "!npcHidden(MAPS.kulfonowo.npcs.find(n => n.id === 'tata'))"), 'po wyjściu z gry NPC taty wraca');
    const before = await ev(page, 'JSON.stringify(__db.saves[0].data)');
    await ev(page, 'save(); Net.saveNow(G)'); await page.waitForTimeout(300);
    check(before === await ev(page, 'JSON.stringify(__db.saves[0].data)'), 'w podglądzie zapis taty się nie zmienia (bezpiecznik)');
    // G → GRAJ SWOJĄ POSTACIĄ → wczytuje zapis
    await key(page, 'g'); await page.waitForTimeout(200); await key(page, 'z');
    check(await until(page, 'Spect.play && !stack.length && G.party.length === ' + (await ev(page, '__db.saves[0].data.party.length')), 8000), 'G → GRAJ SWOJĄ POSTACIĄ wczytuje zapis taty');
    // P → panel
    await key(page, 'p');
    check(await until(page, "!Spect.play && document.getElementById('admin').style.display === 'block'", 6000, 'Shift'), 'P: zapis i powrót do panelu');
    check(errors.length === 0, 'brak błędów JavaScript' + (errors.length ? ': ' + errors.join(' | ') : ''));
    await page.close(); }

  console.log('5. Syn + tata w drużynie: walka 2 na 2 z trenerem (partner udawany)');
  { const { page, errors } = await openGame(browser, { fake: true });
    await key(page, 'Enter');
    await page.waitForSelector('#loginBox', { state: 'visible' });
    await page.click('#loginNames button[data-n="FRANEK"]'); await page.fill('#loginPass', 'x'); await page.click('#loginOk');
    await until(page, "scene === 'overworld' && G && G.name === 'FRANEK'", 8000, 'Shift');
    await until(page, "stack.length && stack[stack.length-1] instanceof Menu", 6000); await key(page, 'x');
    await until(page, 'scene === "overworld" && !stack.length && !notes.length', 6000);
    // tata (grający) stoi obok; menu syna przy tacie ma „ZAPROŚ DO DRUŻYNY”
    await ev(page, `World.others['u-tata'] = { uid: 'u-tata', name: 'TATA JAREK', admin: true, play: true, map: G.map, x: G.x + 1, y: G.y, px: 0, py: 0, seen: Date.now() + 1e9, status: '' }`);
    await ev(page, "script(() => playerMenu(World.others['u-tata']))"); await page.waitForTimeout(300);
    check(await ev(page, "stack[stack.length-1].opts.includes('ZAPROŚ DO DRUŻYNY')"), 'syn przy tacie widzi „ZAPROŚ DO DRUŻYNY”');
    check(await ev(page, "npcHidden(MAPS.kulfonowo.npcs.find(n => n.id === 'tata'))"), 'u syna NPC taty znika, gdy prawdziwy tata gra');
    await key(page, 'x'); await page.waitForTimeout(200);
    // udawany tata: przyjmuje walkę i zawsze atakuje pierwszym ruchem
    await ev(page, `Team.partner = 'u-tata'; window.__sent = [];
      Net.sendEvt = p => { __sent.push(p.kind);
        if (p.kind === 'duo_start') setTimeout(() => Team.onEvt({ kind: 'duo_join', bid: p.bid, from: 'u-tata', fromName: 'TATA JAREK', admin: true, party: [makeMon('kretodon', 60)] }), 50);
        if (p.kind === 'duo_ask') setTimeout(() => Duo.onEvt({ kind: 'duo_act', bid: p.bid, from: 'u-tata', act: p.need === 'switch' ? { t: 'switch', i: 0 } : { t: 'move', i: 0, target: 0 } }), 50); };`);
    const kd0 = await ev(page, 'G.money'), exp0 = await ev(page, 'G.party[0].exp');
    await ev(page, `window.__r = null; G.party.forEach(m => { m.hp = m.maxhp; }); script(async () => { window.__r = await startBattle({ trainer: { id: 'test_tr', name: 'TRENER TEST', team: [['plomylis', 3], ['kropelor', 3], ['lisciokot', 3]], lose: ['TRENER TEST: Ojej!'], money: 123 } }); })`);
    check(await until(page, "stack.length && stack[stack.length-1].opts && stack[stack.length-1].opts[0] === 'RAZEM'", 5000, 'Shift'), 'trener: pytanie „Walczysz razem?”');
    await key(page, 'z');
    check(await until(page, 'window.__r !== null', 60000), 'walka 2 na 2 z trenerem zakończona: ' + (await ev(page, 'window.__r')));
    check(await ev(page, "window.__r === 'win' && scene === 'overworld'"), 'wygrana, powrót do świata');
    check(await ev(page, 'G.money') === kd0 + 123, 'syn dostał nagrodę trenera (+123 KD)');
    check(await ev(page, 'G.party[0].exp') > exp0, 'syn dostał PD (' + exp0 + ' → ' + (await ev(page, 'G.party[0].exp')) + ')');
    check(await ev(page, "__sent.includes('duo_end')"), 'tata dostał wynik walki (duo_end)');
    check(await ev(page, "Duo.S = { allies: [{ admin: false }, { admin: true }] }; const r = Duo.expMul(0) === TEAM_RULES.tataExp && Duo.expMul(1) === 1; Duo.S = null; r"), 'mnożnik PD syna z tatą = TEAM_RULES.tataExp (' + (await ev(page, 'TEAM_RULES.tataExp')) + ')');
    check(await ev(page, "!Duo.trainerOk({ name: 'TATA', friendly: true, team: [] })"), 'walka z TATĄ (przyjacielska) zawsze 1 na 1');
    check(errors.length === 0, 'brak błędów JavaScript' + (errors.length ? ': ' + errors.join(' | ') : ''));
    await page.close(); }

  // 6. Prawdziwe zapisy (opcjonalnie): KULFONY_SAVES=/ścieżka/zapisy.json node tests/run.js
  //    Plik { "FRANEK": {...}, "TYMEK": {...} } pobrany z tabeli saves. NIE dodawaj go do repo (repo jest publiczne).
  if (process.env.KULFONY_SAVES) {
    console.log('6. Prawdziwe zapisy chłopców');
    const saves = JSON.parse(fs.readFileSync(process.env.KULFONY_SAVES, 'utf8'));
    for (const [name, data] of Object.entries(saves)) {
      const { page, errors } = await openGame(browser, { fake: true });
      await page.evaluate(d => { __db.makeSave = () => JSON.parse(JSON.stringify(d)); }, data);
      await key(page, 'Enter');
      await page.waitForSelector('#loginBox', { state: 'visible' });
      await page.click('#loginNames button[data-n="' + name + '"]'); await page.fill('#loginPass', 'x'); await page.click('#loginOk');
      check(await until(page, "scene === 'overworld' && G && G.name === '" + name + "'", 8000, 'Shift'), name + ': gra startuje z zapisu');
      check(await ev(page, `G.map === '${data.map}' && G.x === ${data.x} && G.y === ${data.y}`), name + ': ta sama mapa i pozycja (' + data.map + ' ' + data.x + ',' + data.y + ')');
      await until(page, "stack.length && stack[stack.length-1] instanceof Menu", 6000);
      await key(page, 'x'); await page.waitForTimeout(300);
      await ev(page, 'save(); Net.saveNow(G)'); await page.waitForTimeout(300);
      const diff = await page.evaluate(d => { const n = __db.saves[0].data; return { extra: Object.keys(n).filter(k => !(k in d)), lost: Object.keys(d).filter(k => !(k in n)), party: n.party.length === d.party.length && n.box.length === d.box.length && n.money === d.money }; }, data);
      check(!diff.lost.length && diff.party, name + ': zapis po grze zachowuje wszystkie dane' + (diff.lost.length ? ' (zgubione: ' + diff.lost + ')' : '') + (diff.extra.length ? ' (dopisane przez grę: ' + diff.extra + ')' : ''));
      check(errors.length === 0, name + ': brak błędów JavaScript' + (errors.length ? ': ' + errors.join(' | ') : ''));
      await page.close();
    }
  }

  await browser.close();
  console.log(failed ? '\nNIEUDANE TESTY: ' + failed : '\nWSZYSTKO OK');
  process.exit(failed ? 1 : 0);
})();

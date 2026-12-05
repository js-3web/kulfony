/* =====================================================================
   TESTY GRY KULFONY (Playwright, bez internetu i bez prawdziwej bazy)
   Uruchom:  node tests/run.js        (z głównego folderu repo)
   1. tryb offline: gra startuje bez bazy, nie ma błędów JavaScript
   2. walidator map (tests/validate-maps.js)
   3. cykl obowiązku na podstawionej bazie (tests/fake-supabase.js):
      przycisk pod ekranem → zgłoszenie → tata zatwierdza → bonus w plecaku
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

  // 4. Prawdziwe zapisy (opcjonalnie): KULFONY_SAVES=/ścieżka/zapisy.json node tests/run.js
  //    Plik { "FRANEK": {...}, "TYMEK": {...} } pobrany z tabeli saves. NIE dodawaj go do repo (repo jest publiczne).
  if (process.env.KULFONY_SAVES) {
    console.log('4. Prawdziwe zapisy chłopców');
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

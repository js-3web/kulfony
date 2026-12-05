/* =====================================================================
   WALIDATOR MAP – uruchamiany WEWNĄTRZ strony gry (przez Playwright),
   bo mapy powstają dopiero po wczytaniu index.html i paczek swiat*.js.
   Zwraca listę problemów (pusta lista = wszystko w porządku).
   Sprawdza: wymiary, przejścia między mapami, drzwi/teleporty, postacie,
   gatunki Kulfonów w trawie i to, czy każdy Kulfon z Kulfodexu da się zdobyć.
   ===================================================================== */
window.validateMaps = function (sources) {
  const bad = [], ok = (m, x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h;
  const tile = (m, x, y) => m.tiles[y][x];
  const walk = (m, x, y) => ok(m, x, y) && !SOLID.has(tile(m, x, y));
  for (const [id, m] of Object.entries(MAPS)) {
    if (!m.tiles || !m.tiles.length) { bad.push(id + ': brak kafelków'); continue; }
    const w = m.tiles[0].length;
    m.tiles.forEach((r, y) => { if (r.length !== w) bad.push(id + ': wiersz ' + y + ' ma ' + r.length + ' zamiast ' + w); });
    if (m.w !== undefined && (m.w !== w || m.h !== m.tiles.length)) bad.push(id + ': w/h nie zgadza się z kafelkami');
    m.w = w; m.h = m.tiles.length;
  }
  const target = (src, what, t) => {
    if (!t || typeof t === 'function') return;
    const m = MAPS[t.map]; if (!m) { bad.push(src + ': ' + what + ' prowadzi do nieistniejącej mapy ' + t.map); return; }
    if (t.x === undefined) return;
    if (!ok(m, t.x, t.y)) bad.push(src + ': ' + what + ' → ' + t.map + ' ' + t.x + ',' + t.y + ' poza mapą');
    else if (SOLID.has(tile(m, t.x, t.y))) bad.push(src + ': ' + what + ' → ' + t.map + ' ' + t.x + ',' + t.y + ' ląduje na ścianie „' + tile(m, t.x, t.y) + '”');
  };
  for (const [id, m] of Object.entries(MAPS)) {
    for (const [k, d] of Object.entries(m.doors || {})) target(id, 'drzwi ' + k, d);
    for (const [k, d] of Object.entries(m.warps || {})) target(id, 'teleport ' + k, d);
    for (const [dir, ex] of Object.entries(m.exits || {})) {
      const t = MAPS[ex.map]; if (!t) { bad.push(id + ': wyjście ' + dir + ' do nieistniejącej mapy ' + ex.map); continue; }
      // każde przejście na krawędzi musi trafić na pole, po którym da się chodzić
      const cells = dir === 'up' ? [...Array(m.w).keys()].map(x => [x, 0]) : dir === 'down' ? [...Array(m.w).keys()].map(x => [x, m.h - 1])
        : dir === 'left' ? [...Array(m.h).keys()].map(y => [0, y]) : [...Array(m.h).keys()].map(y => [m.w - 1, y]);
      let any = false;
      for (const [x, y] of cells) {
        if (!walk(m, x, y)) continue; any = true;
        const [tx, ty] = dir === 'up' ? [x + ex.d, t.h - 1] : dir === 'down' ? [x + ex.d, 0] : dir === 'left' ? [t.w - 1, y + ex.d] : [0, y + ex.d];
        if (!walk(t, tx, ty)) bad.push(id + ': wyjście ' + dir + ' z ' + x + ',' + y + ' → ' + ex.map + ' ' + tx + ',' + ty + ' (ściana albo poza mapą)');
      }
      if (!any) bad.push(id + ': wyjście ' + dir + ' bez żadnego przejścia na krawędzi');
    }
    for (const n of m.npcs || []) if (!ok(m, n.x, n.y)) bad.push(id + ': postać ' + n.id + ' poza mapą');
    for (const w of m.wild || []) if (!SP[w[0]]) bad.push(id + ': nieznany dziki Kulfon ' + w[0]);
  }
  // czy każdy Kulfon z Kulfodexu da się zdobyć: dziki w trawie, ewolucja albo nazwany w kodzie (prezent, starter, legenda)
  const got = new Set();
  for (const m of Object.values(MAPS)) for (const w of m.wild || []) got.add(w[0]);
  const text = sources.join('\n');
  for (const id of Object.keys(SP)) if (new RegExp("['\"]" + id + "['\"]").test(text.replace(new RegExp('\\b' + id + '\\s*:\\s*\\{', 'g'), ''))) got.add(id);
  let more = true; while (more) { more = false; for (const id of [...got]) { const e = SP[id] && SP[id].evo; if (e && !got.has(e[1])) { got.add(e[1]); more = true; } } }
  for (const id of DEX) if (id && !got.has(id)) bad.push('Kulfodex: ' + id + ' (' + SP[id].name + ') nie da się zdobyć');
  if (DEX.includes(null)) bad.push('Kulfodex: dziura w numeracji (nr ' + (DEX.indexOf(null) + 1) + ')');
  return { maps: Object.keys(MAPS).length, dex: DEX.length, problems: bad };
};

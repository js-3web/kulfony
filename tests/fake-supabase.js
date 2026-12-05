/* =====================================================================
   PODSTAWIONA BAZA do testów (zamiast prawdziwej biblioteki supabase.js).
   Udaje te części Supabase, których używa online.js: logowanie, tabele,
   funkcje rpc i kanały na żywo. Dane trzyma w pamięci (window.__db),
   więc test nie dotyka prawdziwej bazy ani zapisów chłopców.
   ===================================================================== */
'use strict';
(function () {
  const uid = { FRANEK: 'u-franek', TYMEK: 'u-tymek', TATA: 'u-tata' };
  const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' });
  const db = window.__db = {
    me: null,   // zalogowany użytkownik (id)
    profiles: [{ id: uid.FRANEK, name: 'FRANEK', role: 'gracz' }, { id: uid.TYMEK, name: 'TYMEK', role: 'gracz' }, { id: uid.TATA, name: 'TATA JAREK', role: 'admin' }],
    chores: [1, 2, 3, 4].map(i => ({ id: i, name: ['Granie na instrumencie (10 min)', 'Ćwiczenia od fizjoterapeuty', 'Spakowanie plecaka', 'Odrobienie lekcji'][i - 1], points: 10, days: [1, 2, 3, 4, 5, 6, 7], bonus: 'kula', active: true })),
    chore_logs: [], saves: [], gifts: [], chat: [], world_events: [], weekly_rewards: [], client_errors: [], save_backups: [], week_summary: [],
    listeners: [], nextId: 1, calls: []
  };
  // gotowe zapisy (tworzone dopiero przy pierwszym odczycie – wtedy gra jest już wczytana)
  db.makeSave = name => Object.assign(defaultG(), { name, map: 'kulfonowo', x: 3, y: 7, flags: { starter: true }, party: [makeMon('kropelor', 12)], bag: { kula: 2 } });
  function emit(table, event, row) { for (const l of db.listeners) if (l.table === table && (l.event === '*' || l.event === event)) l.cb({ new: row }); }
  function q(table) {
    let rows = () => db[table], filters = [], op = 'select', payload = null, single = false, lim = null;
    const b = {
      select() { return b; }, order() { return b; }, limit(n) { lim = n; return b; },
      eq(c, v) { filters.push(r => r[c] === v); return b; }, is(c, v) { filters.push(r => (r[c] ?? null) === v); return b; },
      gte(c, v) { filters.push(r => r[c] >= v); return b; },
      maybeSingle() { single = true; return b; }, single() { single = true; return b; },
      insert(r) { op = 'insert'; payload = r; return b; }, upsert(r) { op = 'upsert'; payload = r; return b; },
      update(r) { op = 'update'; payload = r; return b; }, delete() { op = 'delete'; return b; },
      then(res, rej) { return Promise.resolve().then(run).then(res, rej); }
    };
    function run() {
      db.calls.push(op + ' ' + table);
      const match = r => filters.every(f => f(r));
      if (op === 'insert') {
        for (const r0 of [].concat(payload)) {
          const r = Object.assign({ id: db.nextId++, created_at: new Date().toISOString() }, r0);
          if (table === 'chore_logs') {   // jak reguła RLS „logs_insert” + unikalność (player, chore_id, day)
            Object.assign(r, { day: today(), status: 'zgloszone', bonus_taken: false });
            if (r.player !== db.me) return { data: null, error: { message: 'RLS' } };
            if (db.chore_logs.some(l => l.player === r.player && l.chore_id === r.chore_id && l.day === r.day)) return { data: null, error: { message: 'duplicate key' } };
          }
          db[table].push(r); emit(table, 'INSERT', r);
        }
        return { data: null, error: null };
      }
      if (op === 'upsert') {
        const key = table === 'saves' ? 'player' : 'key';
        const i = db[table].findIndex(r => r[key] === payload[key]);
        if (i >= 0) db[table][i] = Object.assign(db[table][i], payload); else db[table].push(payload);
        return { data: null, error: null };
      }
      if (op === 'update') { for (const r of db[table].filter(match)) { Object.assign(r, payload); emit(table, 'UPDATE', r); } return { data: null, error: null }; }
      if (op === 'delete') { db[table] = db[table].filter(r => !match(r)); return { data: null, error: null }; }
      let out = rows().filter(match); if (lim) out = out.slice(0, lim);
      if (table === 'saves' && single && !out.length && db.me && db.me !== uid.TATA) {   // pierwszy odczyt: gotowy zapis testowy
        const p = db.profiles.find(x => x.id === db.me); const s = { player: db.me, data: db.makeSave(p.name) }; db.saves.push(s); out = [s];
      }
      return { data: single ? (out[0] || null) : out.map(r => Object.assign({}, r)), error: null };
    }
    return b;
  }
  const weekPct = p => { const ok = db.chore_logs.filter(l => l.player === p && l.status === 'potwierdzone').length * 10; return Math.floor(100 * ok / 280); };
  const rpc = {
    my_week: () => ({ percent: weekPct(db.me), week_start: today() }),
    claim_week_bonus: () => null,
    take_bonus: ({ log_id }) => { const l = db.chore_logs.find(x => x.id === log_id && x.player === db.me && x.status === 'potwierdzone' && !x.bonus_taken); if (!l) return null; l.bonus_taken = true; return 'kula'; },
    claim_gift: ({ gift_id }) => { const g = db.gifts.find(x => x.id === gift_id && x.target === db.me && !x.claimed_at); if (!g) return null; g.claimed_at = 1; return { kind: g.kind, payload: g.payload }; }
  };
  function channel() {
    const c = {
      on(type, f, cb) { if (type === 'postgres_changes') db.listeners.push({ table: f.table, event: f.event, cb }); return c; },
      subscribe(cb) { if (cb) setTimeout(() => cb('SUBSCRIBED'), 0); return c; },
      send() {}, track: async () => {}, untrack: async () => {}
    };
    return c;
  }
  window.supabase = { createClient: () => ({
    auth: {
      getSession: async () => ({ data: { session: db.me ? { user: { id: db.me } } : null } }),
      signInWithPassword: async ({ email }) => { const n = email.split('@')[0].toUpperCase(); if (!uid[n]) return { data: null, error: { message: 'Invalid login' } }; db.me = uid[n]; return { data: { user: { id: db.me } }, error: null }; },
      signOut: async () => { db.me = null; }
    },
    realtime: { setAuth: async () => {} },
    from: q,
    rpc: async (name, args) => { db.calls.push('rpc ' + name); return { data: rpc[name] ? rpc[name](args || {}) : null, error: null }; },
    channel, removeChannel() {}
  }) };
  // „tata klika Zaliczone” – do użycia z testu
  db.approveAll = () => { for (const l of db.chore_logs.filter(x => x.status === 'zgloszone')) { l.status = 'potwierdzone'; emit('chore_logs', 'UPDATE', l); } };
})();

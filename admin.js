/* =====================================================================
   KULFONY – PANEL TATY (administratora)
   Zwykła strona HTML nad grą: potwierdzanie obowiązków, postęp tygodnia,
   minuty telefonu, prezenty, wiadomości i walki z TATĄ JARKIEM.
   Wszystkie uprawnienia sprawdza baza (RLS) – ten panel tylko „klika”.
   ===================================================================== */
'use strict';
const Admin = {
  root: null, players: [], chores: [], saves: [], timer: null,

  async open() {
    Sound.stop();
    this.root = document.getElementById('admin');
    this.root.innerHTML = '';
    this.root.appendChild(this.style());
    this.root.style.display = 'block';
    document.getElementById('wrap').style.display = 'none';
    try {
      this.players = await Net.players();
      this.chores = await Net.chores();
    } catch (e) { this.root.append(this.el('p', { className: 'err' }, 'Brak połączenia z serwerem: ' + (e.message || e))); return; }
    this.render();
    Net.listenAdmin(() => { clearTimeout(this.timer); this.timer = setTimeout(() => this.render(), 400); });
  },
  // mała pomocnicza funkcja do tworzenia elementów HTML
  el(tag, props = {}, ...kids) {
    const e = Object.assign(document.createElement(tag), props);
    for (const k of kids.flat()) if (k !== null && k !== undefined) e.append(k instanceof Node ? k : String(k));
    return e;
  },
  btn(label, cls, fn) { const b = this.el('button', { className: cls || '' }, label); b.onclick = async () => { b.disabled = true; try { await fn(); } catch (e) { this.toast('Błąd: ' + (e.message || e)); } b.disabled = false; }; return b; },
  pname(id) { const p = this.players.find(x => x.id === id); return p ? p.name : '?'; },
  cname(id) { const c = this.chores.find(x => x.id === id); return c ? c.name : '?'; },
  fdate(d) { const [y, m, dd] = String(d).split('-'); return dd + '.' + m; },
  toast(msg) { const t = this.el('div', { className: 'toast' }, msg); document.body.append(t); setTimeout(() => t.remove(), 2600); },

  async render() {
    let pending, week, rewards, hist;
    try {
      [pending, week, rewards, hist, this.saves] = await Promise.all([Net.pending(), Net.weekSummary(), Net.rewards(), Net.history(7), Net.allSaves()]);
    } catch (e) { this.toast('Brak połączenia: ' + (e.message || e)); return; }
    let chat = [];
    try { chat = await Net.chatLoad(15); if (!this.allNames) { this.allNames = {}; (await Net.profilesAll()).forEach(p => this.allNames[p.id] = p.name); } } catch (e) {}
    const head = this.el('header', {}, this.el('h1', {}, 'PANEL TATY · KULFONY'),
      this.el('div', {}, this.btn('Wejdź do świata (niewidzialny)', 'ok', () => this.enterWorld()), this.btn('Graj swoją postacią', 'ok', () => { this.enterWorld(); script(() => Spect.playStart()); }), this.btn('Odśwież', '', () => this.render()),
        this.btn('Wyloguj', 'ghost', async () => { await Net.logout(); location.reload(); })));
    const main = this.el('main', {},
      this.cardPending(pending), this.cardWeek(week), this.cardRewards(rewards), this.cardSend(), this.cardChat(chat), this.cardPlayers(), this.cardHistory(hist));
    [...this.root.querySelectorAll('header, main')].forEach(n => n.remove());
    this.root.append(head, main);
  },

  cardPending(list) {
    const c = this.el('section', {}, this.el('h2', {}, 'Do potwierdzenia (' + list.length + ')'));
    if (!list.length) c.append(this.el('p', { className: 'muted' }, 'Nic nie czeka. Chłopcy zgłaszają obowiązki w grze: START → OBOWIĄZKI.'));
    for (const l of list) {
      const t = new Date(l.created_at).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
      c.append(this.el('div', { className: 'row' },
        this.el('b', {}, this.pname(l.player)), this.el('span', { className: 'grow' }, this.cname(l.chore_id)),
        this.el('span', { className: 'muted' }, this.fdate(l.day) + ', ' + t),
        this.btn('✔ Zaliczone', 'ok', async () => { await Net.decide(l.id, 'potwierdzone'); this.toast('Zaliczone – bonus poleci do gry.'); this.render(); }),
        this.btn('✖ Nie', 'no', async () => { await Net.decide(l.id, 'odrzucone'); this.toast('Niezaliczone.'); this.render(); })));
    }
    if (list.length > 1) c.append(this.btn('✔ Zalicz wszystkie (' + list.length + ')', 'ok', async () => {
      for (const l of list) await Net.decide(l.id, 'potwierdzone'); this.toast('Wszystkie zaliczone.'); this.render(); }));
    return c;
  },
  cardWeek(rows) {
    const c = this.el('section', {}, this.el('h2', {}, 'Ten tydzień (cel: 80%)'));
    for (const r of rows) {
      const pc = r.points_max ? Math.floor(100 * r.points_ok / r.points_max) : 0;
      const need = Math.max(0, Math.ceil(0.8 * r.points_max) - r.points_ok);
      const bar = this.el('div', { className: 'bar' }, this.el('i', { style: 'width:' + Math.min(100, pc) + '%' + (pc >= 80 ? ';background:#f0b020' : '') }), this.el('u'));
      c.append(this.el('div', { className: 'row' }, this.el('b', {}, r.name), bar, this.el('span', {}, pc + '%'),
        this.el('span', { className: 'muted' }, need ? 'brakuje ' + need + ' pkt' : 'próg osiągnięty!')));
    }
    return c;
  },
  cardRewards(rows) {
    const c = this.el('section', {}, this.el('h2', {}, 'Duże nagrody i minuty telefonu'));
    if (!rows.length) c.append(this.el('p', { className: 'muted' }, 'Jeszcze nikt nie odebrał dużej nagrody. Pojawi się tu, gdy chłopiec przekroczy 80% w tygodniu.'));
    for (const r of rows) c.append(this.el('div', { className: 'row' },
      this.el('b', {}, this.pname(r.player)), this.el('span', { className: 'grow' }, 'tydzień od ' + this.fdate(r.week_start) + ' – ' + r.percent + '%'),
      r.phone_given ? this.el('span', { className: 'muted' }, '5 min telefonu: wydane ✔')
        : this.btn('Wydałem 5 min telefonu', 'ok', async () => { await Net.phoneGiven(r.player, r.week_start); this.render(); })));
    return c;
  },
  maxLevel(pid) {
    const s = this.saves.find(x => x.player === pid);
    const party = s && s.data && s.data.party || [];
    return party.reduce((m, x) => Math.max(m, x.lvl || 1), 5);
  },
  cardSend() {
    const c = this.el('section', {}, this.el('h2', {}, 'Wyślij do gry'));
    const sel = this.el('select', {}, this.players.map(p => this.el('option', { value: p.id }, p.name)));
    const who = () => sel.value, whoN = () => this.pname(sel.value);
    const gift = (kind, payload, msg) => async () => { await Net.sendGift(who(), kind, payload); this.toast(msg + ' → ' + whoN()); };
    c.append(this.el('div', { className: 'row' }, this.el('span', {}, 'Dla:'), sel));
    c.append(this.el('div', { className: 'row wrap' },
      this.btn('+3 KULFOKULE', '', gift('przedmiot', { id: 'kula', n: 3 }, 'Wysłano 3 Kulfokule')),
      this.btn('+3 MIKSTURY', '', gift('przedmiot', { id: 'mikstura', n: 3 }, 'Wysłano 3 Mikstury')),
      this.btn('+500 KD', '', gift('przedmiot', { id: 'kd', n: 500 }, 'Wysłano 500 KD'))));
    const msg = this.el('input', { placeholder: 'Wiadomość od taty (max 200 znaków)', maxLength: 200, className: 'grow' });
    c.append(this.el('div', { className: 'row' }, msg, this.btn('Wyślij wiadomość', '', async () => {
      if (!msg.value.trim()) return; await Net.sendGift(who(), 'wiadomosc', { text: msg.value.trim() }); msg.value = ''; this.toast('Wiadomość wysłana → ' + whoN()); })));
    const sp = this.el('select', {}, Object.keys(SP).map(k => this.el('option', { value: k }, SP[k].name + ' (' + SP[k].type + ')')));
    const lv = this.el('input', { type: 'number', min: 2, max: 60, value: 8, style: 'width:5em' });
    c.append(this.el('div', { className: 'row' }, this.el('span', {}, 'Kulfon:'), sp, this.el('span', {}, 'poziom'), lv,
      this.btn('Podaruj Kulfona', '', async () => {
        const l = Math.max(2, Math.min(60, +lv.value || 5));
        await Net.sendGift(who(), 'kulfon', { id: sp.value, lvl: l }); this.toast('Wysłano ' + SP[sp.value].name + ' Lv' + l + ' → ' + whoN()); })));
    const diff = this.el('select', {},
      this.el('option', { value: 'latwa' }, 'Łatwa (2 Kulfony, poziom gracza −2)'),
      this.el('option', { value: 'trudna' }, 'Trudna (3 Kulfony, poziom +3)'),
      this.el('option', { value: 'super' }, 'SUPER TATA (6 Kulfonów, poziom +12)'));
    c.append(this.el('div', { className: 'row' }, this.el('span', {}, 'Walka z TATĄ:'), diff, this.btn('Ześlij walkę', 'ok', async () => {
      const base = this.maxLevel(who()), d = diff.value;
      const pool = ['kretodon', 'plomylis', 'kropelor', 'lisciokot', 'ptasiek', 'zuklo'];
      const [n, lvl] = d === 'latwa' ? [2, Math.max(2, base - 2)] : d === 'trudna' ? [3, base + 3] : [6, base + 12];
      const team = pool.slice(0, n).map(id => [id, lvl]);
      const text = d === 'super' ? 'TATA JAREK: Czas na SUPERKULFONY taty! Hehe!' : 'TATA JAREK: Sprawdźmy, czego się nauczyłeś!';
      await Net.sendGift(who(), 'walka', { team, text, money: d === 'super' ? 2000 : 300 });
      this.toast('Walka zesłana (poziom ' + lvl + ') → ' + whoN() + '. Zacznie się, gdy będzie chodził po mapie.'); })));
    c.append(this.el('p', { className: 'muted' }, 'Prezenty dochodzą od razu, jeśli gracz jest w grze – albo przy następnym wejściu.'));
    return c;
  },
  cardChat(list) {
    const c = this.el('section', {}, this.el('h2', {}, 'Czat ogólny'));
    if (!list.length) c.append(this.el('p', { className: 'muted' }, 'Na czacie jeszcze cisza.'));
    for (const m of list) {
      const t = new Date(m.created_at).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
      c.append(this.el('div', { className: 'row' }, this.el('span', { className: 'muted' }, t), this.el('b', {}, (this.allNames || {})[m.author] || '?'),
        this.el('span', { className: 'grow' }, m.text), this.btn('Usuń', 'no', async () => { await Net.chatDelete(m.id); this.render(); })));
    }
    const inp = this.el('input', { placeholder: 'Napisz jako TATA JAREK (to cię ujawni!)', maxLength: 200, className: 'grow' });
    c.append(this.el('div', { className: 'row' }, inp, this.btn('Wyślij', '', async () => {
      if (!inp.value.trim()) return; await Net.chatSend(inp.value.trim()); inp.value = ''; this.render(); })));
    return c;
  },
  enterWorld() {
    this.root.style.display = 'none';
    document.getElementById('wrap').style.display = 'flex';
    resize(); Spect.start();
  },
  back() {
    document.getElementById('wrap').style.display = 'none';
    this.root.style.display = 'block'; this.render();
  },
  cardPlayers() {
    const c = this.el('section', {}, this.el('h2', {}, 'Podgląd graczy'));
    for (const p of this.players) {
      const s = this.saves.find(x => x.player === p.id);
      if (!s) { c.append(this.el('div', { className: 'row' }, this.el('b', {}, p.name), this.el('span', { className: 'muted' }, 'jeszcze nie grał'))); continue; }
      const g = s.data, t = Math.floor(g.time || 0);
      const team = (g.party || []).map(m => m.name + ' Lv' + m.lvl).join(', ') || '—';
      c.append(this.el('div', { className: 'row wrap' }, this.el('b', {}, p.name),
        this.el('span', {}, (MAPS[g.map] ? MAPS[g.map].name : g.map)),
        this.el('span', {}, 'odznaki: ' + ((g.badges || []).length)),
        this.el('span', {}, 'KD: ' + g.money),
        this.el('span', {}, 'czas: ' + Math.floor(t / 3600) + ' h ' + Math.floor(t / 60) % 60 + ' min'),
        this.el('span', { className: 'grow muted' }, 'drużyna: ' + team)));
    }
    const mine = this.saves.find(x => x.player === Net.uid());   // twoja własna gra (osobny zapis, chłopców nie dotyka)
    if (mine) c.append(this.el('div', { className: 'row wrap' }, this.el('b', {}, 'TY'),
      this.el('span', {}, (MAPS[mine.data.map] ? MAPS[mine.data.map].name : mine.data.map)), this.el('span', {}, 'odznaki: ' + ((mine.data.badges || []).length)),
      this.el('span', { className: 'grow muted' }, 'drużyna: ' + ((mine.data.party || []).map(m => m.name + ' Lv' + m.lvl).join(', ') || '—'))));
    c.append(this.el('p', { className: 'muted' }, 'Podgląd na żywo: „Wejdź do świata (niewidzialny)” u góry. W świecie: klawisze 1/2 – patrz oczami syna, U – ujawnij się, G – tryb boga (tam: GRAJ SWOJĄ POSTACIĄ), P – powrót tutaj.'));
    return c;
  },
  cardHistory(list) {
    const c = this.el('section', {}, this.el('h2', {}, 'Historia – ostatnie 7 dni'));
    if (!list.length) { c.append(this.el('p', { className: 'muted' }, 'Brak wpisów.')); return c; }
    const icon = { zgloszone: '⏳', potwierdzone: '✔', odrzucone: '✖' };
    const tbl = this.el('table', {}, this.el('tr', {}, this.el('th', {}, 'Dzień'), this.el('th', {}, 'Gracz'), this.el('th', {}, 'Obowiązek'), this.el('th', {}, 'Stan')));
    for (const l of list) tbl.append(this.el('tr', {}, this.el('td', {}, this.fdate(l.day)), this.el('td', {}, this.pname(l.player)),
      this.el('td', {}, this.cname(l.chore_id)), this.el('td', { className: l.status }, icon[l.status] + ' ' + l.status)));
    c.append(tbl);
    return c;
  },
  style() {
    return this.el('style', {}, `
#admin{display:none;position:fixed;inset:0;overflow:auto;background:#1e2230;color:#eee;font-family:system-ui,Segoe UI,sans-serif;z-index:5}
#admin header{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:#2b3145;position:sticky;top:0}
#admin h1{font-family:"Courier New",monospace;font-size:20px;margin:0;color:#f8d040}
#admin main{max-width:900px;margin:0 auto;padding:16px}
#admin section{background:#2b3145;border-radius:10px;padding:14px 18px;margin-bottom:14px}
#admin h2{font-size:16px;margin:0 0 10px;color:#a8c8ff}
#admin .row{display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #394058}
#admin .row.wrap{flex-wrap:wrap}
#admin .grow{flex:1}
#admin .row > b{min-width:96px}
#admin .muted{color:#9aa3bd;font-size:13px}
#admin button{background:#3d4560;color:#eee;border:1px solid #56608a;border-radius:6px;padding:6px 12px;cursor:pointer;font-size:14px}
#admin button:hover{background:#4a5478}
#admin button.ok{background:#2f7d45;border-color:#3fa05a}
#admin button.no{background:#8a3030;border-color:#b04040}
#admin button.ghost{background:transparent}
#admin button:disabled{opacity:.5}
#admin select,#admin input{background:#1e2230;color:#eee;border:1px solid #56608a;border-radius:6px;padding:6px}
#admin .bar{position:relative;flex:1;height:14px;background:#1e2230;border-radius:7px;overflow:hidden}
#admin .bar i{position:absolute;left:0;top:0;bottom:0;background:#40a0e0}
#admin .bar u{position:absolute;left:80%;top:0;bottom:0;width:2px;background:#e04040}
#admin table{width:100%;border-collapse:collapse;font-size:14px}
#admin th,#admin td{text-align:left;padding:4px 6px;border-bottom:1px solid #394058}
#admin td.potwierdzone{color:#5fd07a} #admin td.odrzucone{color:#ff7070} #admin td.zgloszone{color:#c8c8c8}
#admin .err{color:#ff8080;padding:20px}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#f8d040;color:#222;padding:10px 18px;border-radius:8px;font-weight:bold;z-index:20}`);
  }
};

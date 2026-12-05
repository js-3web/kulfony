/* =====================================================================
   KULFONY – warstwa online (Supabase)
   Ten plik to „pośrednik” między grą a bazą danych. Gra nie gada z bazą
   bezpośrednio – woła funkcje z obiektu Net (np. Net.report(id)).
   Dzięki temu cała komunikacja z serwerem jest w jednym miejscu.
   ===================================================================== */
'use strict';
const Net = {
  ok: false, sb: null, user: null, profile: null, cfg: null, saveTimer: null, choresCache: [],

  init() {
    this.cfg = window.KULFONY_CONFIG;
    if (!this.cfg || !window.supabase) return false;
    this.sb = window.supabase.createClient(this.cfg.url, this.cfg.key);
    this.ok = true; return true;
  },
  uid() { return this.user && this.user.id; },
  isAdmin() { return !!this.profile && this.profile.role === 'admin'; },
  // dzisiejsza data w Polsce, np. "2026-11-29" (komputer może mieć inną strefę)
  today() { return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' }); },
  dow() { const d = new Date(this.today() + 'T12:00:00'); return d.getDay() || 7; }, // 1=pon … 7=niedz
  must(res) { if (res.error) throw res.error; return res.data; },

  // ---- logowanie ----
  async session() {
    const { data } = await this.sb.auth.getSession();
    if (!data.session) return false;
    this.user = data.session.user; await this.loadProfile(); return !!this.profile;
  },
  async login(name, password) {
    const email = name.toLowerCase() + '@' + this.cfg.domain;
    const { data, error } = await this.sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    this.user = data.user; await this.loadProfile();
  },
  async loadProfile() {
    this.profile = this.must(await this.sb.from('profiles').select('*').eq('id', this.uid()).maybeSingle());
  },
  async logout() { try { await this.sb.auth.signOut(); } catch (e) {} this.user = null; this.profile = null; },
  // błędy gry trafiają do bazy (tabela client_errors), żeby tata/Claude mogli je zobaczyć
  async reportError(msg, ver) {
    if (!this.user || !this.sb) return;
    try { await this.sb.from('client_errors').insert({ msg: String(msg).slice(0, 2000), ver: String(ver || '').slice(0, 60) }); } catch (e) {}
  },

  // ---- zapis gry w chmurze ----
  async loadSave() {
    const row = this.must(await this.sb.from('saves').select('data').eq('player', this.uid()).maybeSingle());
    return row ? row.data : null;
  },
  saveSoon(data) { // zapis „z opóźnieniem”: wiele zmian w krótkim czasie = jeden zapis
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.saveNow(data), 1500);
  },
  async saveNow(data) {
    clearTimeout(this.saveTimer);
    if (!this.uid()) return;
    // bezpiecznik: tata ma zapis tylko w trybie gry swoją postacią (podgląd świata nigdy nie nadpisuje jego gry)
    if (this.isAdmin() && !(typeof Spect !== 'undefined' && Spect.play)) return;
    const res = await this.sb.from('saves').upsert({ player: this.uid(), data, updated_at: new Date().toISOString() });
    if (res.error) console.warn('Zapis w chmurze nieudany:', res.error.message);
  },

  // ---- obowiązki (gracz) ----
  async chores() { this.choresCache = this.must(await this.sb.from('chores').select('*').eq('active', true).order('id')); return this.choresCache; },
  async todayLogs() { return this.must(await this.sb.from('chore_logs').select('*').eq('player', this.uid()).eq('day', this.today())); },
  async report(choreId) { this.must(await this.sb.from('chore_logs').insert({ player: this.uid(), chore_id: choreId })); },
  async myWeek() { return this.must(await this.sb.rpc('my_week')); },
  // odbiór wszystkiego, co się należy: małe bonusy, duża nagroda, prezenty
  async collect() {
    const out = { bonuses: [], week: null, gifts: [] };
    const ready = this.must(await this.sb.from('chore_logs').select('id, chore_id').eq('player', this.uid()).eq('status', 'potwierdzone').eq('bonus_taken', false));
    for (const l of ready) {
      const b = this.must(await this.sb.rpc('take_bonus', { log_id: l.id }));
      if (b) out.bonuses.push({ bonus: b, chore: (this.choresCache.find(c => c.id === l.chore_id) || {}).name || 'obowiązek' });
    }
    out.week = this.must(await this.sb.rpc('claim_week_bonus'));
    const gifts = this.must(await this.sb.from('gifts').select('id').eq('target', this.uid()).is('claimed_at', null).order('id'));
    for (const g of gifts) { const r = this.must(await this.sb.rpc('claim_gift', { gift_id: g.id })); if (r) out.gifts.push(r); }
    return out;
  },
  // nasłuch na żywo: tata potwierdził / odrzucił / przysłał prezent
  listen(onEvent) {
    this.sb.channel('gracz-' + this.uid())
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'chore_logs', filter: 'player=eq.' + this.uid() }, p => onEvent('log', p.new))
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'gifts', filter: 'target=eq.' + this.uid() }, p => onEvent('gift', p.new))
      .subscribe();
  },

  // ---- świat wspólny: pozycje graczy na żywo (kanał prywatny, chroniony regułami w bazie) ----
  world: null,
  async joinWorld(h) {
    try { await this.sb.realtime.setAuth(); } catch (e) {}
    const ch = this.sb.channel('kulfony:swiat', { config: { private: true, broadcast: { self: false }, presence: { key: this.uid() } } });
    ch.on('broadcast', { event: 'pos' }, m => h.pos(m.payload))
      .on('broadcast', { event: 'evt' }, m => h.evt(m.payload))
      .on('broadcast', { event: 'emote' }, m => h.emote(m.payload))
      .on('presence', { event: 'join' }, m => h.join(m.key))
      .on('presence', { event: 'leave' }, m => h.leave(m.key));
    this.world = ch;
    return new Promise(res => {
      const t = setTimeout(() => res(false), 15000);
      ch.subscribe(st => { if (st === 'SUBSCRIBED') { clearTimeout(t); res(true); } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { clearTimeout(t); res(false); } });
    });
  },
  // „obecność” = jestem widoczny dla innych; tata w trybie niewidzialnym jej nie ogłasza
  async showMe(info) { if (this.world) await this.world.track(info); },
  async hideMe() { if (this.world) await this.world.untrack(); },
  sendPos(p) { if (this.world) this.world.send({ type: 'broadcast', event: 'pos', payload: p }); },
  sendEmote(p) { if (this.world) this.world.send({ type: 'broadcast', event: 'emote', payload: p }); },
  // zdarzenia drużyny i walk 2 na 2 (zaproszenia, ruchy, stan walki)
  sendEvt(p) { if (this.world) this.world.send({ type: 'broadcast', event: 'evt', payload: p }); },

  // ---- wydarzenia świata włączane przez tatę (podwójne PD, deszcz rzadkich Kulfonów) ----
  async events() { return this.must(await this.sb.from('world_events').select('*')); },
  async setEvent(key, minutes) {
    this.must(await this.sb.from('world_events').upsert({ key, until: new Date(Date.now() + minutes * 60000).toISOString(), set_by: this.uid() }));
  },
  listenEvents(cb) { this.sb.channel('wydarzenia').on('postgres_changes', { event: '*', schema: 'public', table: 'world_events' }, () => cb()).subscribe(); },

  // ---- czat ----
  async profilesAll() { return this.must(await this.sb.from('profiles').select('id, name, role')); },
  async chatLoad(n = 40) { return this.must(await this.sb.from('chat').select('id, author, text, created_at').order('created_at', { ascending: false }).limit(n)).reverse(); },
  async chatSend(text) { this.must(await this.sb.from('chat').insert({ author: this.uid(), text })); },
  async chatDelete(id) { this.must(await this.sb.from('chat').delete().eq('id', id)); },
  listenChat(cb) {
    this.sb.channel('czat').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat' }, p => cb(p.new)).subscribe();
  },
  // prezent dla brata (baza pilnuje: tylko drugi gracz, 1–5 sztuk, bez pieniędzy)
  async giveTo(target, kind, payload) { this.must(await this.sb.from('gifts').insert({ target, kind, payload, created_by: this.uid() })); },

  // ---- panel rodzica ----
  async players() { return this.must(await this.sb.from('profiles').select('id, name').eq('role', 'gracz').order('name')); },
  async pending() {
    return this.must(await this.sb.from('chore_logs')
      .select('id, day, created_at, status, player, chore_id').eq('status', 'zgloszone').order('created_at'));
  },
  async history(days = 7) {
    const from = new Date(Date.now() - days * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' });
    return this.must(await this.sb.from('chore_logs').select('id, day, status, player, chore_id').gte('day', from).order('day', { ascending: false }));
  },
  async decide(id, status) {
    this.must(await this.sb.from('chore_logs').update({ status, decided_by: this.uid(), decided_at: new Date().toISOString() }).eq('id', id));
  },
  async weekSummary() { return this.must(await this.sb.from('week_summary').select('*')); },
  async rewards() { return this.must(await this.sb.from('weekly_rewards').select('*').order('week_start', { ascending: false }).limit(20)); },
  async phoneGiven(player, week) { this.must(await this.sb.from('weekly_rewards').update({ phone_given: true }).eq('player', player).eq('week_start', week)); },
  async sendGift(target, kind, payload) { this.must(await this.sb.from('gifts').insert({ target, kind, payload, created_by: this.uid() })); },
  async allSaves() { return this.must(await this.sb.from('saves').select('player, data, updated_at')); },
  listenAdmin(onEvent) {
    this.sb.channel('rodzic')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chore_logs' }, () => onEvent())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'weekly_rewards' }, () => onEvent())
      .subscribe();
  }
};

/* =====================================================================
   KULFONY – DRUŻYNA BRACI i WALKI 2 NA 2 (wersja 0.5)

   Jak to działa (w skrócie):
   • Bracia łączą się w drużynę (podejdź do brata → A → ZAPROŚ DO DRUŻYNY).
   • Gdy są blisko siebie na tej samej mapie i jeden wejdzie w trawę,
     wyskakują DWA dzikie Kulfony i walczą razem.
   • Walkę „prowadzi” gra tego, kto ją zaczął (GOSPODARZ): liczy obrażenia,
     kolejność ruchów, łapanie. Gra brata (GOŚĆ) wysyła tylko swoje wybory
     i pokazuje to, co przysyła gospodarz. Dzięki temu obaj widzą to samo.
   • Wiadomości idą prywatnym kanałem „kulfony:swiat” (zdarzenie 'evt').
   • Od wersji 0.10: drużyna może razem walczyć też z TRENERAMI (trener
     wystawia dwa Kulfony naraz, kolejne wchodzą na miejsce pokonanych),
     a do drużyny syna może dołączyć TATA grający swoją postacią.
   ===================================================================== */
'use strict';

// Zasady pomocy TATY w walkach drużynowych (decyzja Jarka – zmieniaj tylko tutaj):
//   tataExp     – jaką część PD dostaje syn, gdy w drużynie jest tata (1 = pełne, 0.5 = połowa)
//   tataLeaders – czy tata może pomagać w walkach z liderami i Ligą (odznaka zostaje u syna)
//   trainers    – czy drużyna w ogóle może razem walczyć z trenerami
const TEAM_RULES = { tataExp: 1, tataLeaders: true, trainers: true };   // 5.12.2026: Jarek wybrał „wszędzie, pełne PD”

const Team = {
  partner: null,
  send(kind, data) { if (this.partner) this.sendTo(this.partner, kind, data); },
  sendTo(to, kind, data) { Net.sendEvt(Object.assign({ kind, to, from: Net.uid(), fromName: G.name }, data || {})); },
  async toggle(o) {
    if (this.partner === o.uid) {
      this.sendTo(o.uid, 'team_leave'); this.partner = null;
      await say('Drużyna z ' + o.name + ' rozwiązana.'); return;
    }
    this.sendTo(o.uid, 'team_invite');
    await say('Wysłano zaproszenie do drużyny. ' + o.name + ' musi je przyjąć.');
  },
  async answer(p) {
    const c = await choose(['TAK', 'NIE'], { x: 228, y: 120, w: 88, cancel: 1, prompt: p.fromName + ' zaprasza cię do drużyny! Dołączasz?', promptW: 200 });
    if (c === 0) {
      if (this.partner && this.partner !== p.from) this.sendTo(this.partner, 'team_leave');   // można być tylko w jednej drużynie
      this.partner = p.from; this.sendTo(p.from, 'team_ok'); Sound.sfx('up');
      await sayAll(['Jesteś w drużynie z: ' + p.fromName + '!', 'Gdy będziecie blisko siebie w trawie, Kulfony wyskoczą parami!']);
    } else this.sendTo(p.from, 'team_no');
  },
  // czy jestem tatą, który tylko podgląda (nie gra swoją postacią) – taki tata nie dołącza do drużyny
  watching() { return Net.isAdmin() && !(typeof Spect !== 'undefined' && Spect.play); },
  onEvt(p) {
    if (p.kind === 'team_invite') { if (this.watching()) this.sendTo(p.from, 'team_no'); else notes.push({ invite: p }); }
    else if (p.kind === 'team_ok') { if (this.partner && this.partner !== p.from) this.sendTo(this.partner, 'team_leave'); this.partner = p.from; notes.push({ lines: [p.fromName + ' dołącza do twojej drużyny!', 'Gdy będziecie blisko siebie w trawie, Kulfony wyskoczą parami!'] }); }
    else if (p.kind === 'team_no') notes.push({ lines: [p.fromName + ' nie chce teraz grać w drużynie.'] });
    else if (p.kind === 'team_leave') { if (this.partner === p.from) { this.partner = null; notes.push({ lines: [p.fromName + ' opuszcza drużynę.'] }); } }
    else Duo.onEvt(p);
  },
  lost(uid) {
    if (this.partner !== uid) return;
    this.partner = null;
    if (Duo.active) Duo.partnerGone(); else notes.push({ lines: ['Drużyna rozwiązana – twój towarzysz wyszedł z gry.'] });
  },
  // czy można zacząć walkę 2 na 2: brat jest w drużynie, na tej samej mapie, blisko i nic nie robi
  canDuo() {
    const o = this.partner && World.others[this.partner];
    return !!o && !Duo.active && o.map === G.map && Math.abs(o.x - G.x) + Math.abs(o.y - G.y) <= 8 && !o.status && G.party.some(m => m.hp > 0);
  },
  // czy partner to tata (widać to po znaczniku „admin” w jego pozycji)
  partnerIsTata() { const o = this.partner && World.others[this.partner]; return !!o && !!o.admin; }
};

const Duo = {
  active: false, host: false, bid: null, V: null, S: null, reply: null, guestAct: null,
  ask: null, endData: null, lastT: 0, partnerLost: false, dh: {},

  // ---------- wspólne ----------
  onEvt(p) {
    if (p.kind === 'duo_start') { this.guestStart(p); return; }
    if (p.bid !== this.bid && p.kind !== 'duo_join' && p.kind !== 'duo_no') return;
    this.lastT = Date.now();
    if (p.kind === 'duo_join' || p.kind === 'duo_no') { if (this.waitBid === p.bid) this.reply = p; }
    else if (p.kind === 'duo_act' && this.host) this.guestAct = p.act;
    else if (p.kind === 'duo_state' && !this.host) this.V = p.V;
    else if (p.kind === 'duo_ask' && !this.host) this.ask = p;
    else if (p.kind === 'duo_end' && !this.host) this.endData = p;
  },
  partnerGone() { this.partnerLost = true; },
  pre() { return this.S && this.S.trainer ? 'Wrogi ' : 'Dziki '; },
  // ile PD dostaje sojusznik i: syn w drużynie z tatą dostaje TEAM_RULES.tataExp, reszta pełne
  expMul(i) { const a = this.S.allies[i], b = this.S.allies[1 - i]; return !a.admin && b && b.admin ? TEAM_RULES.tataExp : 1; },
  // czy walkę z tym trenerem można stoczyć razem z partnerem
  trainerOk(tr) {
    if (!tr || tr.friendly || !TEAM_RULES.trainers || !Team.canDuo()) return false;
    if (tr.leader && Team.partnerIsTata() && !Net.isAdmin() && !TEAM_RULES.tataLeaders) return false;
    return true;
  },
  async offerTrainer(tr) {
    const o = World.others[Team.partner];
    const c = await choose(['RAZEM', 'SAM'], { x: 196, y: 120, w: 120, cancel: 1, prompt: tr.name + ' chce walczyć! Walczysz razem z: ' + o.name + '?', promptW: 176 });
    if (c !== 0) return null;
    return this.hostTrainer(tr);
  },
  async hostTrainer(tr) {
    const bid = Net.uid().slice(0, 4) + Date.now().toString(36);
    this.waitBid = bid; this.reply = null;
    Team.send('duo_start', { bid, map: G.map, trainer: tr.name });
    const t0 = Date.now();
    await waitUntil(() => this.reply || Date.now() - t0 > 2500);
    const r = this.reply; this.reply = null; this.waitBid = null;
    if (!r || r.kind !== 'duo_join' || !Array.isArray(r.party) || !r.party.length) { await say('Twój towarzysz jest teraz zajęty – walczysz sam!'); return null; }
    const mons = tr.team.map(([id, l]) => makeMon(id, l));
    return this.runHost(bid, mons.slice(0, 2), r, tr, mons.slice(2));
  },
  firstAlive(party) { return party.findIndex(m => m.hp > 0); },

  // ---------- GOSPODARZ ----------
  async hostStart(m1, m2) {
    const bid = Net.uid().slice(0, 4) + Date.now().toString(36);
    this.waitBid = bid; this.reply = null;
    Team.send('duo_start', { bid, map: G.map });
    const t0 = Date.now();
    await waitUntil(() => this.reply || Date.now() - t0 > 2500);
    const r = this.reply; this.reply = null; this.waitBid = null;
    if (!r || r.kind !== 'duo_join' || !Array.isArray(r.party) || !r.party.length) { await startBattle({ wild: m1 }); return; }   // brat zajęty → walka sam
    await this.runHost(bid, [m1, m2], r, null, []);
  },
  ally(i) { const a = this.S.allies[i]; return a.party[a.i]; },
  build() {
    const S = this.S;
    return {
      foes: S.foes.map(f => ({ id: f.mon.id, name: f.mon.name, lvl: f.mon.lvl, hp: f.mon.hp, maxhp: f.mon.maxhp, gone: f.gone || f.mon.hp <= 0, n: f.n || 0 })),
      trainer: S.trainer ? S.trainer.name : null,
      allies: S.allies.map(a => { const m = a.party[a.i] || a.party[0]; return { owner: a.name, uid: a.uid, i: a.i, id: m.id, name: m.name, lvl: m.lvl, hp: m.hp, maxhp: m.maxhp, out: a.out, pp: m.moves.map(x => x.pp) }; }),
      msg: this.V ? this.V.msg : ''
    };
  },
  // stan walki do narysowania + wysłanie go bratu
  sync(msg) {
    const m = msg !== undefined ? msg : (this.V ? this.V.msg : '');
    this.V = this.build(); this.V.msg = m;
    Team.send('duo_state', { bid: this.bid, V: this.V });
  },
  async dsay(t) { this.sync(t); await say(t); },
  async runHost(bid, foes, r, tr, reserve) {
    const me = { uid: Net.uid(), name: G.name, admin: Net.isAdmin(), party: G.party, i: this.firstAlive(G.party), out: false, st: { atk: 0, def: 0 } };
    const party2 = r.party.filter(m => m && SP[m.id]).map(m => { const c = JSON.parse(JSON.stringify(m)); delete c.dhp; return c; });
    const him = { uid: r.from, name: r.fromName, admin: !!r.admin || !!(World.others[r.from] && World.others[r.from].admin), party: party2, i: Math.max(0, this.firstAlive(party2)), out: this.firstAlive(party2) < 0, st: { atk: 0, def: 0 } };
    this.S = { allies: [me, him], foes: foes.map(m => ({ mon: m, st: { atk: 0, def: 0 }, gone: false, n: 0 })), exp: [[], []], caught: [[], []], trainer: tr || null, reserve: reserve || [] };
    Object.assign(this, { active: true, host: true, bid, partnerLost: false, guestAct: null, dh: {} });
    foes.forEach(m => markSeen(m.id));
    Sound.play(tr ? (tr.music || (tr.leader ? 'leader' : 'battle')) : 'battle');
    for (let i = 0; i < 3; i++) { screenFlash = 1; await wait(5); screenFlash = 0; await wait(5); }
    await fade(1, 0.1); scene = 'duo'; this.sync(''); await fade(0, 0.1);
    if (tr) {
      await this.dsay(tr.name + ' chce walczyć z drużyną ' + me.name + ' i ' + him.name + '!');
      await this.dsay(tr.name + ' wysyła ' + foes.map(m => m.name).join(' i ') + '!');
      if (tr.onSend) for (const m of foes) { await tr.onSend(m); this.sync(); }
    } else {
      await this.dsay('Dzikie Kulfony: ' + foes[0].name + ' i ' + foes[1].name + '!');
      await this.dsay('Drużyna ' + me.name + ' i ' + him.name + ' rusza do walki!');
    }
    let result = await this.hostLoop();
    await this.finish(result, true);
    return result;
  },
  aliveFoes() { return this.S.foes.map((f, i) => i).filter(i => !this.S.foes[i].gone && this.S.foes[i].mon.hp > 0); },
  async hostLoop() {
    const S = this.S;
    for (let turn = 0; turn < 200; turn++) {
      // 1) wybory obu graczy
      const g = S.allies[1], needG = !g.out && !this.partnerLost;
      this.guestAct = null;
      if (needG) Team.send('duo_ask', { bid: this.bid, need: 'act', V: this.build() });
      const myAct = S.allies[0].out ? null : await duoMenu(this.ally(0), this.build().foes, G.party, !S.trainer, !!S.trainer);
      if (needG) {
        this.sync('Czekamy na ruch: ' + g.name + '...');
        const t0 = Date.now();
        await waitUntil(() => this.guestAct || this.partnerLost || Date.now() - t0 > 90000);
      }
      const acts = [myAct, needG && !this.partnerLost ? this.guestAct : null];
      if (this.partnerLost && !g.out) { g.out = true; await this.dsay(g.name + ' rozłączył się. Walczysz dalej sam!'); }
      // 2) ucieczka
      if (!S.trainer && acts.some(a => a && a.t === 'run')) {
        if (rnd() < 0.7) { await this.dsay('Drużyna ucieka z walki!'); return 'run'; }
        await this.dsay('Nie udało się uciec!');
      }
      // 3) zmiany, przedmioty, kule – przed atakami
      for (let i = 0; i < 2; i++) {
        const a = acts[i], al = S.allies[i]; if (!a || al.out) continue;
        if (a.t === 'switch' && al.party[a.i] && al.party[a.i].hp > 0 && a.i !== al.i) {
          await this.dsay(al.name + ': Wróć, ' + al.party[al.i].name + '!'); al.i = a.i; al.st = { atk: 0, def: 0 };
          await this.dsay(al.name + ': Naprzód, ' + al.party[al.i].name + '!');
        } else if (a.t === 'potion' && al.party[a.i] && ITEMS[a.id]) {
          const m = al.party[a.i], h = Math.min(ITEMS[a.id].heal, m.maxhp - m.hp);
          if (m.hp > 0) { m.hp += h; await this.dsay(al.name + ' używa: ' + ITEMS[a.id].name + '. ' + m.name + ' odzyskuje ' + h + ' PŻ!'); }
          if (i === 0) G.bag[a.id] = Math.max(0, (G.bag[a.id] || 0) - 1);
        } else if (a.t === 'ball' && ITEMS[a.id] && !S.trainer) {
          if (i === 0) G.bag[a.id] = Math.max(0, (G.bag[a.id] || 0) - 1);
          if (await this.throwBall(i, a)) { if (!this.aliveFoes().length) return 'win'; }
        }
      }
      // 4) ataki w kolejności szybkości (Kulfony graczy i dzikie)
      const order = [];
      for (let i = 0; i < 2; i++) { const a = acts[i], al = S.allies[i]; if (a && a.t === 'move' && !al.out) order.push({ side: 'a', i, act: a, spd: this.ally(i).spd }); }
      for (const fi of this.aliveFoes()) order.push({ side: 'f', i: fi, spd: S.foes[fi].mon.spd });
      order.sort((x, y) => y.spd - x.spd || rnd() - 0.5);
      for (const o of order) {
        if (!this.aliveFoes().length) break;
        if (S.allies.every(a => a.out)) break;
        if (o.side === 'a') {
          const al = S.allies[o.i], att = this.ally(o.i); if (al.out || att.hp <= 0) continue;
          let t = o.act.target; if (!this.aliveFoes().includes(t)) t = this.aliveFoes()[0];
          const slot = att.moves[o.act.i];
          await this.doAttack(att, al.st, S.foes[t].mon, S.foes[t].st, slot, '', '');
          if (S.foes[t].mon.hp <= 0) await this.foeFainted(t);
        } else {
          const f = S.foes[o.i]; if (f.gone || f.mon.hp <= 0) continue;
          const targets = [0, 1].filter(i => !S.allies[i].out && this.ally(i).hp > 0); if (!targets.length) break;
          const ti = targets[ri(0, targets.length - 1)], al = S.allies[ti], def = this.ally(ti);
          const ms = f.mon.moves.filter(x => x.pp > 0); const slot = ms.length ? ms[ri(0, ms.length - 1)] : null;
          await this.doAttack(f.mon, f.st, def, al.st, slot, this.pre(), '');
          if (def.hp <= 0) await this.dsay(al.name + ': ' + def.name + ' mdleje!');
        }
      }
      if (!this.aliveFoes().length) return 'win';
      // 5) wymiana zemdlonych Kulfonów graczy
      for (let i = 0; i < 2; i++) {
        const al = S.allies[i]; if (al.out || this.ally(i).hp > 0) continue;
        if (this.firstAlive(al.party) < 0) { al.out = true; await this.dsay(al.name + ' nie ma już sprawnych Kulfonów!'); continue; }
        let ni = -1;
        if (i === 0) ni = await partyScreen({ mode: 'forced' });
        else if (!this.partnerLost) {
          this.guestAct = null; Team.send('duo_ask', { bid: this.bid, need: 'switch', V: this.build() });
          this.sync('Czekamy, aż ' + al.name + ' wybierze Kulfona...');
          const t0 = Date.now(); await waitUntil(() => this.guestAct || this.partnerLost || Date.now() - t0 > 60000);
          ni = this.guestAct && this.guestAct.t === 'switch' ? this.guestAct.i : -1;
        }
        if (!al.party[ni] || al.party[ni].hp <= 0) ni = this.firstAlive(al.party);
        al.i = ni; al.st = { atk: 0, def: 0 };
        await this.dsay(al.name + ': Naprzód, ' + al.party[ni].name + '!');
      }
      if (S.allies.every(a => a.out)) return 'lose';
    }
    return 'run';
  },
  async doAttack(A, sA, D, sD, slot, preA, preD) {
    const mv = MV[slot ? slot.id : 'szarza']; if (slot) slot.pp = Math.max(0, slot.pp - 1);
    await this.dsay(preA + A.name + ' używa: ' + mv.name + '!');
    if (rnd() * 100 >= mv.acc) { await this.dsay('Ale chybił!'); return; }
    if (!mv.pow) {
      const [stat, ch] = mv.eff, st = mv.self ? sA : sD, who = mv.self ? A : D, nm = stat === 'atk' ? 'ATAK' : 'OBRONA';
      if ((ch < 0 && st[stat] <= -6) || (ch > 0 && st[stat] >= 6)) { await this.dsay('Nic się nie stało!'); return; }
      st[stat] = Math.max(-6, Math.min(6, st[stat] + ch));
      await this.dsay(who.name + ': ' + nm + (ch > 0 ? ' rośnie!' : ' spada!')); return;
    }
    const e = eff(mv.type, SP[D.id].type);
    if (e === 0) { await this.dsay('To nie działa na ' + D.name + '...'); return; }
    const crit = rnd() < 1 / 16;
    let dmg = Math.floor(((2 * A.lvl / 5 + 2) * mv.pow * (A.atk * stageMul(sA.atk)) / (D.def * stageMul(sD.def))) / 50) + 2;
    if (SP[A.id].type === mv.type) dmg *= 1.5;
    dmg *= e; if (crit) dmg *= 1.5;
    dmg = Math.max(1, Math.floor(dmg * (0.85 + rnd() * 0.15)));
    Sound.sfx('hit'); D.hp = Math.max(0, D.hp - dmg); this.sync(this.V.msg); await wait(30);
    if (crit) await this.dsay('Trafienie krytyczne!');
    if (e > 1) await this.dsay('To bardzo skuteczne!'); else if (e < 1) await this.dsay('To niezbyt skuteczne...');
  },
  async foeFainted(t) {
    const S = this.S, f = S.foes[t]; f.gone = true;
    await this.dsay(this.pre() + f.mon.name + ' mdleje!');
    // PD jak w zwykłej walce (trener ×1.5), a syn w drużynie z tatą dostaje część PD (TEAM_RULES.tataExp)
    const base = SP[f.mon.id].exp * f.mon.lvl / 5 * (S.trainer ? 1.5 : 1) * (Events.on('xp2') ? 2 : 1);
    for (let i = 0; i < 2; i++) if (!S.allies[i].out && this.ally(i).hp > 0) S.exp[i].push({ i: S.allies[i].i, gain: Math.max(1, Math.floor(base * this.expMul(i))) });
    if (S.reserve.length) {   // trener wystawia kolejnego Kulfona na zwolnione miejsce
      const m = S.reserve.shift();
      Object.assign(f, { mon: m, st: { atk: 0, def: 0 }, gone: false, n: (f.n || 0) + 1 }); markSeen(m.id);
      await this.dsay(S.trainer.name + ' wysyła ' + m.name + '!');
      if (S.trainer.onSend) { await S.trainer.onSend(m); this.sync(); }
    }
  },
  async throwBall(i, a) {
    const S = this.S, al = S.allies[i];
    let t = a.target; if (!this.aliveFoes().includes(t)) t = this.aliveFoes()[0];
    const f = S.foes[t], E = f.mon;
    await this.dsay(al.name + ' rzuca ' + (ITEMS[a.id].acc || ITEMS[a.id].name) + '!'); Sound.sfx('ball');
    let p = ((3 * E.maxhp - 2 * E.hp) * SP[E.id].rate) / (3 * E.maxhp * 255);
    p = Math.min(1, p * 1.4 * (ITEMS[a.id].catch || 1) + 0.05);
    await wait(30);
    if (rnd() < p) {
      f.gone = true; S.caught[i].push(JSON.parse(JSON.stringify(E)));
      await this.dsay('Hura! ' + E.name + ' złapany! Trafia do: ' + al.name + '.'); return true;
    }
    await this.dsay('O nie! ' + E.name + ' się wyrwał!'); return false;
  },
  // koniec walki u gospodarza: wysyłamy bratu jego wyniki, potem rozliczamy siebie
  async finish(result, isHost) {
    const S = this.S;
    if (isHost) {
      Team.send('duo_end', { bid: this.bid, result, trainer: S.trainer ? S.trainer.name : null, party: S.allies[1].party.map(m => ({ hp: m.hp, pp: m.moves.map(x => x.pp) })), exp: S.exp[1], caught: S.caught[1] });
      if (result === 'win') Sound.play('victory');
      await this.applyMine(result, S.exp[0], S.caught[0], null, S.trainer);
    }
  },
  async applyMine(result, expList, caught, partyState, tr, trName) {
    if (partyState) partyState.forEach((st, i) => { const m = G.party[i]; if (!m || !st) return; m.hp = Math.max(0, Math.min(m.maxhp, st.hp | 0)); (st.pp || []).forEach((pp, k) => { if (m.moves[k]) m.moves[k].pp = Math.max(0, pp | 0); }); });
    await fade(1, 0.1); scene = 'overworld'; this.active = false; this.S = null; this.V = null; await fade(0, 0.1);
    Sound.play(MAPS[G.map].music);
    for (const e of expList || []) { const m = G.party[e.i]; if (m && m.hp > 0) await gainExp(m, e.gain); }
    for (const src of caught || []) {
      if (!SP[src.id]) continue;
      const m = { id: src.id, name: SP[src.id].name, lvl: Math.max(1, Math.min(100, src.lvl | 0)), exp: 0, moves: (src.moves || []).filter(x => MV[x.id]).map(x => ({ id: x.id, pp: MV[x.id].pp })) };
      m.exp = expFor(m.lvl); calc(m); m.hp = Math.max(1, Math.min(m.maxhp, src.hp | 0)); markCaught(m.id);
      if (G.party.length < 6) { G.party.push(m); await say(m.name + ' dołącza do twojej drużyny!'); } else { G.box.push(m); await say(m.name + ' trafia do SKRZYNKI – wyjmiesz go w KULFOCENTRUM.'); }
    }
    if (result === 'win') await checkEvolutions();
    scene = 'overworld';
    if (result === 'win' && tr) {   // gospodarz: nagroda za trenera jak w zwykłej walce (pieniądze, odznaka lidera)
      await say('Pokonano: ' + tr.name + '!'); await sayAll(tr.lose || []);
      G.money += tr.money || 0; await say(G.name + ' otrzymuje ' + (tr.money || 0) + ' KD za wygraną!');
      if (tr.onWin) await tr.onWin();
    } else if (result === 'win' && trName) await say('Brawo! Pomogłeś pokonać: ' + trName + '!');   // gość: tylko PD
    if (!G.party.some(m => m.hp > 0)) {   // wszystkie Kulfony zemdlały – do miejsca leczenia, bez kary
      await say('Twoje Kulfony nie mają sił! Biegniesz je wyleczyć...');
      checkPositions(); await warpTo({ map: G.heal.map, x: G.heal.x, y: G.heal.y, dir: 'down' }); healAll();
      await say('Twoje Kulfony odpoczęły i są w pełni sił.');
    }
    save(); if (Net.profile) Net.saveNow(G);
  },

  // ---------- GOŚĆ ----------
  guestStart(p) {
    const free = !this.active && !busy && stack.length === 0 && scene === 'overworld' && Team.partner === p.from && G.party.some(m => m.hp > 0);
    if (!free) { Team.sendTo(p.from, 'duo_no', { bid: p.bid }); return; }
    P.moving = false; P.off = 0;
    const party = G.party.map(m => { const c = JSON.parse(JSON.stringify(m)); delete c.dhp; return c; });
    Object.assign(this, { active: true, host: false, bid: p.bid, hostUid: p.from, V: null, ask: null, endData: null, lastT: Date.now(), dh: {}, partnerLost: false });
    Team.sendTo(p.from, 'duo_join', { bid: p.bid, party, admin: Net.isAdmin() });
    script(() => this.runGuest());
  },
  async runGuest() {
    Sound.play('battle');
    for (let i = 0; i < 3; i++) { screenFlash = 1; await wait(5); screenFlash = 0; await wait(5); }
    await fade(1, 0.1); scene = 'duo'; await fade(0, 0.1);
    for (;;) {
      await waitUntil(() => this.ask || this.endData || this.partnerLost || Date.now() - this.lastT > 600000);
      if (this.endData) break;
      if (!this.ask) { await say('Połączenie z drużyną przerwane. Walka się kończy.'); await this.applyMine('run', [], [], null); return; }
      const a = this.ask; this.ask = null;
      if (a.V) this.V = a.V;
      const mine = this.V && this.V.allies[1];
      if (mine) { const m = G.party[mine.i]; if (m) { m.hp = mine.hp; mine.pp.forEach((pp, k) => { if (m.moves[k]) m.moves[k].pp = pp; }); } }
      let act;
      if (a.need === 'switch') act = { t: 'switch', i: await partyScreen({ mode: 'forced' }) };
      else {
        act = await duoMenu(G.party[mine ? mine.i : 0], this.V.foes, G.party, !this.V.trainer, !!this.V.trainer);
        if (act.t === 'ball' || act.t === 'potion') G.bag[act.id] = Math.max(0, (G.bag[act.id] || 0) - 1);
      }
      Team.sendTo(this.hostUid, 'duo_act', { bid: this.bid, act });
    }
    const e = this.endData; this.endData = null;
    if (e.result === 'win') Sound.play('victory');
    await this.applyMine(e.result, e.exp, e.caught, e.party, null, e.trainer);
  },

  // ---------- rysowanie (u obu tak samo) ----------
  tick() {
    const V = this.V; if (!V) return;
    const all = (V.foes || []).map((f, i) => ['f' + i + f.id + (f.n || 0), f]).concat((V.allies || []).map((a, i) => ['a' + i + a.id + a.i, a]));
    for (const [k, o] of all) {
      if (this.dh[k] === undefined) this.dh[k] = o.hp;
      const st = Math.max(0.25, o.maxhp / 60);
      this.dh[k] = this.dh[k] > o.hp ? Math.max(o.hp, this.dh[k] - st) : Math.min(o.hp, this.dh[k] + st);
    }
  },
  miniBox(x, y, o, key, owner) {
    box(x, y, 150, 40);
    txt((owner ? owner + ': ' : '') + o.name, x + 9, y + 7, '#202020', 'bold 11px "Courier New",monospace');
    txt('Lv' + o.lvl, x + 9, y + 23, '#202020', 'bold 11px "Courier New",monospace');
    hpBar(x + 48, y + 26, 92, o, this.dh[key] !== undefined ? this.dh[key] : o.hp);
  },
  draw() {
    ctx.fillStyle = '#f8f8f0'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#c8e0a8';
    ctx.beginPath(); ctx.ellipse(236, 100, 80, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(84, 196, 82, 14, 0, 0, Math.PI * 2); ctx.fill();
    const V = this.V; if (!V) return;
    (V.foes || []).forEach((f, i) => {
      const k = 'f' + i + f.id + (f.n || 0);
      if (!f.gone) { const s = SP[f.id]; ctx.drawImage(sprite(s.tpl, s.pal), 168 + i * 72, 26 - i * 10, 72, 72); this.miniBox(6, 4 + i * 44, f, k); }
    });
    (V.allies || []).forEach((a, i) => {
      const k = 'a' + i + a.id + a.i;
      if (!a.out && a.hp > 0) { const s = SP[a.id]; ctx.drawImage(sprite(s.tpl, s.pal, true), 14 + i * 70, 122 + i * 8, 72, 72); }
      this.miniBox(166, 116 + i * 44, a, k, a.owner);
      if (a.out) txt('POZA WALKĄ', 236, 140 + i * 44, '#c02020', 'bold 9px monospace');
    });
    const hasMsgWidget = stack.some(w => w instanceof Msg || w instanceof Menu || w instanceof PartyScreen);
    if (!hasMsgWidget && V.msg) { box(0, 208, 320, 80); wrap(V.msg, 286).slice(0, 2).forEach((l, k) => txt(l, 16, 224 + k * 28)); }
  }
};

// menu wyboru ruchu w walce 2 na 2 (to samo u gospodarza i u gościa)
async function duoMenu(mon, foes, party, canBall, noRun) {
  const alive = foes.map((f, i) => i).filter(i => !foes[i].gone);
  const pickTarget = async (q) => {
    if (alive.length < 2) return alive[0] || 0;
    const t = await choose(alive.map(i => foes[i].name + ' Lv' + foes[i].lvl), { x: 150, y: 40, w: 166, cancel: -1, prompt: q });
    return t < 0 ? null : alive[t];
  };
  for (;;) {
    const c = await choose(['WALCZ', 'PLECAK', 'KULFONY', 'UCIEKAJ'], { x: 140, y: 208, w: 180, h: 80, cols: 2, cancel: null, remember: 'bm', prompt: 'Co zrobi ' + mon.name + '?', promptW: 112 });
    if (c === 0) {
      if (mon.moves.every(x => x.pp <= 0)) return { t: 'move', i: -1, target: alive[0] };
      const k = await choose(mon.moves.map(x => MV[x.id].name + ' ' + x.pp), { x: 0, y: 208, w: 320, h: 80, cols: 2, cancel: -2 });
      if (k === -2) continue;
      if (mon.moves[k].pp <= 0) { await say('Brak PP na ten ruch!'); continue; }
      const t = await pickTarget('Kogo zaatakować?'); if (t === null) continue;
      return { t: 'move', i: k, target: t };
    }
    if (c === 1) {
      const ids = Object.keys(ITEMS).filter(i => (G.bag[i] || 0) > 0 && (ITEMS[i].heal || (ITEMS[i].catch && canBall)));
      if (!ids.length) { await say('Plecak jest pusty!'); continue; }
      const k = await choose(ids.map(i => ITEMS[i].name + ' ×' + G.bag[i]).concat(['ZAMKNIJ']), { x: 90, y: 40, w: 226, cancel: ids.length, prompt: 'Którego przedmiotu użyć?' });
      if (k >= ids.length) continue;
      const id = ids[k];
      if (ITEMS[id].catch) { const t = await pickTarget('Którego Kulfona złapać?'); if (t === null) continue; return { t: 'ball', id, target: t }; }
      const i = await partyScreen({ mode: 'item' }); if (i < 0) continue;
      if (party[i].hp <= 0 || party[i].hp >= party[i].maxhp) { await say(party[i].hp <= 0 ? 'Mikstura nie ocuci zemdlonego Kulfona.' : party[i].name + ' ma pełne PŻ.'); continue; }
      return { t: 'potion', i, id };
    }
    if (c === 2) {
      const i = await partyScreen({ mode: 'battle' }); if (i < 0) continue;
      if (party[i] === mon) { await say(mon.name + ' już walczy!'); continue; }
      if (party[i].hp <= 0) { await say('Ten Kulfon nie ma sił do walki!'); continue; }
      return { t: 'switch', i };
    }
    if (noRun) { await say('Z walki z trenerem nie można uciec!'); continue; }
    return { t: 'run' };
  }
}

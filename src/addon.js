/* ===== RATIO — rôles en plus, personas, Mur des excuses (déc. 2026) ===== */
(function () {
  /* ---------- 1. Nouveaux rôles (mécaniques existantes) ---------- */
  const NEW_ROLES = {
    coach: { camp: 'F', mech: 'vote2', name: 'Le Coach en Virilité', quote: 'Réveil 4 h 30, douche froide, formation à 997 €.', power: 'Son vote de cancel compte double. Ses abonnés votent pour lui, pas avec lui.', meta: ['vote', 'vote'],
      look: { av: { skin: '#E8BC9A', hair: '#1C1C1C', style: 'buzz', shirt: '#2B2B2B', glasses: false, beard: true }, prop: 'phone', expr: 'shout' } },
    parodie: { camp: 'F', mech: 'hidden', name: 'Le Compte Parodique', quote: "C'est du second degré. Au troisième aussi.", power: "Il paraît « pas droitard » au Décolonial. Personne ne sait s'il plaisante, lui non plus.", meta: ['passif', 'hide'],
      look: { av: { skin: '#F5DCCB', hair: '#B98A4E', style: 'quiff', shirt: '#D9C27E', glasses: true, beard: false }, prop: 'mask', expr: 'smug', look: 1 } },
    lanceuse: { camp: 'G', mech: 'expose', name: "La Lanceuse d'alerte en story", quote: 'Elle balance tout. Pendant 24 h.', power: "Une fois par partie, elle révèle publiquement le vrai rôle d'un compte. La story disparaît, les captures restent.", meta: ['nuit1', 'learn'],
      look: { av: { skin: '#D9A27C', hair: '#2B211C', style: 'ponytail', shirt: '#C98F84', glasses: false, beard: false }, prop: 'breaking', expr: 'shout' } },
    therapeute: { camp: 'G', mech: 'protect', name: 'La Thérapeute Instagram', quote: "Elle t'écoute. 15 € la story, 90 € le carrousel.", power: 'Chaque nuit, elle protège un compte du ratio. Jamais le même deux nuits de suite, jamais elle-même.', meta: ['nuit', 'protect'],
      look: { av: { skin: '#F2D3BE', hair: '#A0452D', style: 'long', shirt: '#B9AFC9', glasses: true, beard: false }, prop: 'book', expr: 'smile' } },
    dimanche: { camp: 'G', mech: 'none', name: 'Le Militant du Dimanche', quote: "Il a liké toutes les causes. Il n'en a lu aucune.", power: 'Aucun pouvoir. Il change sa photo de profil à chaque drame.', meta: ['none', 'talk'],
      look: { av: { skin: '#F5DCCB', hair: '#D8B56A', style: 'short', shirt: '#9CB6CF', glasses: false, beard: true }, prop: 'sign', expr: 'neutral' } },
    consultant: { camp: 'C', mech: 'twovotes', name: 'Le Consultant en Transformation', quote: "Il a facturé 3 millions pour dire qu'il fallait se parler.", power: 'À chaque vote, il vote pour deux comptes différents. Il appelle ça « une approche holistique ».', meta: ['vote', 'vote'],
      look: { av: { skin: '#E8BC9A', hair: '#4A3326', style: 'quiff', shirt: '#fff', glasses: true, beard: false }, suit: { jacket: '#2F3A4F', tie: '#6A3BFF' }, prop: 'chart', expr: 'smug' } },
    communicante: { camp: 'C', mech: 'obstruct', name: 'La Communicante de Crise', quote: '« Nous avons entendu la colère. » Puis plus rien.', power: "Une fois par partie, elle étouffe l'affaire : le cancel du jour n'a pas lieu.", meta: ['vote1', 'block'],
      look: { av: { skin: '#B97D57', hair: '#1C1C1C', style: 'bun', shirt: '#fff', glasses: false, beard: false }, suit: { jacket: '#5C3E6E', tie: '#F2B000' }, prop: 'mic', expr: 'smile' } }
  };
  try {
    for (const [k, r] of Object.entries(NEW_ROLES)) {
      if (ROLES[k]) continue;
      ROLES[k] = { camp: r.camp, name: r.name, quote: r.quote, power: r.power, mech: r.mech, core: true };
      MECH_DEFAULT[k] = r.mech;
      ROLE_LOOK[k] = r.look;
      ROLE_META[k] = r.meta;
      const after = { F: 'climato', G: 'hacktiviste', C: 'sondeur' }[r.camp];
      const i = ROLE_ORDER.indexOf(after);
      ROLE_ORDER.splice(i < 0 ? ROLE_ORDER.length : i + 1, 0, k);
    }
  } catch (e) { console.warn('RATIO : rôles en plus ignorés', e); }

  /* ---------- 2. Personas et répliques plus tranchantes ---------- */
  const more = (arr, lines) => { try { if (Array.isArray(arr)) for (const l of lines) if (!arr.includes(l)) arr.push(l); } catch (e) { } };
  try {
    more(T.noise, [
      'Je ne suis ni de droite ni de gauche. Je suis de mon propre avis, qui change selon les likes.',
      "Mon psy m'a dit de moins poster. Je lui ai répondu par un thread.",
      "J'ai mis ma photo en noir et blanc. Je suis en deuil de quelque chose, je vous dis quoi demain.",
      'Petit sondage : qui veut que je me taise ? (Le sondage est clos.)',
      "Je n'ai pas d'avis, j'ai un positionnement.",
      'Je pars en détox numérique. Je vous tiens au courant ici.'
    ]);
    more(T.accuse, [
      "@T a mis un cœur sous un post supprimé. Le post est parti, le cœur est resté.",
      "@T n'a jamais été cancel. À ce stade, c'est louche.",
      "J'ai fait analyser les posts de @T par une IA. Elle a répondu « droitard », puis elle s'est excusée.",
      '@T dit « nuance » à chaque phrase. La nuance, c\'est comme ça que tout commence.',
      "J'ai retrouvé un post de @T de 2014. Je ne l'ai pas lu, la date me suffit."
    ]);
    more(T.defend, [
      "@T s'est déjà excusé trois fois cette année. On ne va pas lui en demander une quatrième ce soir.",
      "Je ne connais pas @T, mais je déteste ceux qui l'accusent. Ça vaut un argument.",
      "@T est problématique, d'accord. Mais pas aujourd'hui."
    ]);
    more(T.death, [
      '@V est supprimé. Son dernier post : « je serai bref ». Promesse tenue.',
      "Une minute de silence pour @V. Disons trente secondes, on a du contenu à poster."
    ]);
    if (REPLIES.annoy) more(REPLIES.annoy.cyn, ['Coupez-lui le micro, par charité.', "On attend la story d'excuses."]);
    more(PTYPES.rat.bios, ['Je vérifie tout, sauf mes propres posts.', 'Data analyst. Mes opinions sont des moyennes pondérées.']);
    more(PTYPES.sen.bios, ['Ici pour la bienveillance. Je bloque au moindre doute.', 'Je traverse une période. Depuis 2019.']);
    more(PTYPES.sui.bios, ["J'ai changé d'avis six fois aujourd'hui. Toujours au bon moment.", 'Je partage avant de lire. Ça va plus vite.']);
    more(PTYPES.cyn.bios, ["Ancien community manager d'une marque de yaourts.", "Je ne crois en rien, sauf aux captures d'écran.", 'Apolitique depuis que ça ne paie plus.']);
    HANDLE_PAT.push(s => `${s}_deconstruit`, s => `${s}_en_reflexion`, s => `ex_${s}`, s => `${s}_compte_pro`, s => `${s}_bis`);
  } catch (e) { console.warn('RATIO : personas ignorés', e); }
  /* ---------- 3. Le Mur des excuses (nuits survécues par pseudo) ---------- */
  const API = 'https://nyx-scores.adressegratuite05.workers.dev/scores', GAME = 'ratio', MODE = 'gameranaute', LKEY = 'ratio-wall-local', NKEY = 'ratio-wall-name';
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } } };
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9 .\-!?]/g, '').replace(/\s+/g, ' ').trim().slice(0, 10);
  const tmo = ms => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal };
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 } return h || 1 };
  const TIERS = {
    S: { t: 'Jamais cancel', lines: ["Je n'ai jamais eu à m'excuser. Je ne vais pas commencer ce soir.", 'Toujours en ligne. Toujours pas désolé.', 'Ils ont voté. Je poste encore.'] },
    A: { t: 'Intouchable', lines: ['Je ne m\'excuse pas. Je suis encore là.', 'Ils ont essayé. Ils réessaieront demain soir.', 'Trois tribunaux, zéro condamnation, une tournée des plateaux.'] },
    B: { t: 'Cancel, mais on l\'aime', lines: ['On m\'a cancel. Je reviens avec un podcast.', 'Merci pour les 4 000 messages de soutien. Et pour les 12 000 autres.', 'Cancel trois fois. Je commence à connaître le chemin.'] },
    C: { t: 'À moitié pardonné', lines: ['Je ne regrette rien, mais je présente mes excuses.', "J'ai beaucoup appris. Surtout à supprimer mes anciens posts.", 'Je fais un travail sur moi. Il avance moins vite que les captures d\'écran.'] },
    D: { t: 'Faute avouée', lines: ["Je tiens à m'excuser auprès de celles et ceux que j'ai pu blesser. Je prends du recul.", 'Mes propos ont été sortis de leur contexte. Le contexte aussi.', "J'ai été maladroit. Pas coupable : maladroit."] }
  };
  const tierOf = (n, won, alive) => won && alive ? 'S' : n >= 5 ? 'A' : n >= 3 ? 'B' : n >= 1 ? 'C' : 'D';
  const nightsOf = e => Math.floor((Number(e.score) || 0) / 10);
  const line = e => { const L = (TIERS[e.rank] || TIERS.D).lines; return L[hash(e.name + e.rank) % L.length] };
  function av(name) { const keep = RNG_STATE; try { const h = hash(name); RNG_STATE = h; const a = makeAvatar(h & 1 ? 'f' : 'm'); return a } finally { RNG_STATE = keep } }
  const avHtml = name => { try { return avatarSVG(av(name)) } catch (e) { return '' } };
  const handle = n => '@' + esc(String(n || '').toLowerCase().replace(/\s+/g, '_'));

  function get() {
    return fetch(API + '?game=' + GAME + '&mode=' + MODE, { signal: tmo(6000), cache: 'no-store' })
      .then(r => { if (!r.ok) throw 0; return r.json() }).then(j => ({ online: true, scores: clean(j.scores) }))
      .catch(() => ({ online: false, scores: clean(ls.get(LKEY, [])) }));
  }
  // les scores viennent d'Internet : on ne garde que des valeurs sûres
  const clean = l => (Array.isArray(l) ? l : []).slice(0, 100).map(e => ({ name: norm(e && e.name) || 'ANONYME', score: Math.max(0, Math.min(99999, Math.floor(Number(e && e.score) || 0))), rank: e && TIERS[e.rank] ? e.rank : 'D', at: Number(e && e.at) || 0 }));
  function localAdd(e) { const l = ls.get(LKEY, []); l.push(e); l.sort((a, b) => b.score - a.score || a.at - b.at); ls.set(LKEY, l.slice(0, 50)); return l }
  function post(e) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ game: GAME, name: e.name, score: e.score, rank: e.rank, mode: MODE, ms: e.ms }), signal: tmo(8000) })
      .then(r => r.json().then(j => { if (!r.ok) throw j; return j }));
  }

  // nuits survécues : +1 à chaque matin pour chaque humain encore en ligne
  try {
    const _morning = morningPhase;
    morningPhase = async function () { try { if (G && !G.t0) G.t0 = Date.now(); if (G && !S.fast) for (const id of G.humans) { const p = P(id); if (p && p.alive) p.nights = (p.nights || 0) + 1 } } catch (e) { } return _morning.apply(this, arguments) };
  } catch (e) { }

  function entryFor(id) {
    const p = P(id), won = p.camp === G.winner, n = p.nights || 0;
    return { name: norm(p.name) || 'ANONYME', nights: n, won, alive: p.alive, rank: tierOf(n, won, p.alive), score: n * 10 + (won ? 5 : 0) + (p.alive ? 2 : 0), ms: Math.max(0, Date.now() - (G.t0 || Date.now())), at: Date.now() };
  }
  const plural = n => n + ' nuit' + (n > 1 ? 's' : '');

  window.wallEndHtml = function () {
    try {
      if (!G || !G.humans || !G.humans.length) return '';
      const es = G.humans.map(entryFor);
      const solo = es.length === 1, e = es[0];
      const last = ls.get(NKEY, '') || e.name;
      const head = solo
        ? `<div class="we-me t-${e.rank}">${avHtml(e.name)}<div><span class="we-tier">${TIERS[e.rank].t}</span><h2>${plural(e.nights)} survécue${e.nights > 1 ? 's' : ''}</h2><p class="we-quote">« ${esc(line({ name: e.name, rank: e.rank }))} »</p></div></div>
           <label class="lbl" for="wallname">Ton pseudo sur le Mur <small>(10 caractères, sans accent)</small></label><input class="inp" id="wallname" maxlength="10" autocomplete="off" value="${esc(norm(last))}">`
        : `<ul class="we-list">${es.map(x => `<li class="t-${x.rank}"><b>${handle(x.name)}</b><span>${plural(x.nights)}</span><em>${TIERS[x.rank].t}</em></li>`).join('')}</ul>`;
      return `<section class="box wall-end" id="wallend"><p class="kicker">Le Mur des excuses</p>${head}
        <div class="row"><button class="btn tri" type="button" data-act="wallpost">${solo ? 'Publier mes excuses' : 'Publier nos excuses'}</button><button class="btn ghost" type="button" data-act="wall">Voir le Mur</button></div><p class="help" id="wallmsg"></p></section>`;
    } catch (e) { return '' }
  };

  GLOBAL.wallpost = async () => {
    if (!G || G.wallDone) return;
    const btn = document.querySelector('[data-act="wallpost"]'), msg = document.getElementById('wallmsg');
    const es = G.humans.map(entryFor);
    const inp = document.getElementById('wallname');
    if (inp && es.length === 1) { const v = norm(inp.value); if (!v) { msg && (msg.textContent = 'Il faut un pseudo pour signer ses excuses.'); return } es[0].name = v; ls.set(NKEY, v) }
    G.wallDone = true; if (btn) { btn.disabled = true; btn.textContent = 'Publication…' }
    let online = true, place = 0;
    for (const e of es) {
      localAdd(e);
      try { const j = await post(e); if (es.length === 1) place = j.place || 0 } catch (err) { online = false }
    }
    if (btn) btn.textContent = 'Publié';
    if (msg) msg.textContent = online ? (place ? `Tu entres au Mur à la ${place}${place === 1 ? 're' : 'e'} place.` : 'Publié sur le Mur.') : 'Pas de connexion au Mur : enregistré sur ce téléphone seulement.';
    openWall(es.length === 1 ? es[0] : null);
  };
  GLOBAL.wall = () => openWall(null);

  const podCard = (e, i, me) => `<li class="wnote t-${e.rank}${me ? ' me' : ''}"><div class="wn-bar"><span>‹ Notes</span><b>${i + 1}</b></div>
    <div class="wn-head">${avHtml(e.name)}<div><b>${handle(e.name)}</b><small>${plural(nightsOf(e))} survécue${nightsOf(e) > 1 ? 's' : ''}</small></div></div>
    <p class="wn-txt">${esc(line(e))}</p><span class="wn-stamp">${TIERS[e.rank] ? TIERS[e.rank].t : 'Faute avouée'}</span></li>`;
  const row = (e, i, me) => `<li class="wrow t-${e.rank}${me ? ' me' : ''}"><span class="wr-n">${i + 1}</span><span class="wr-av">${avHtml(e.name)}</span><span class="wr-name"><b>${handle(e.name)}</b><small>${TIERS[e.rank] ? TIERS[e.rank].t : ''}</small></span><span class="wr-sc"><b>${nightsOf(e)}</b> nuit${nightsOf(e) > 1 ? 's' : ''}</span></li>`;

  async function openWall(mine) {
    const shell = body => openModal(`<button class="tbtn closex" data-act="close">Fermer</button><div class="wall">
      <header class="wall-h"><p class="kicker">Le Mur des excuses</p><h2>Ils sont cancel,<br>mais on les aime quand même.</h2>
      <p class="lead">Classement aux nuits survécues sur Le Tribunal. Une victoire départage les égalités.</p>
      <ul class="wall-legend">${['D', 'C', 'B', 'A', 'S'].map(k => `<li class="t-${k}">${TIERS[k].t}</li>`).join('')}</ul></header>${body}</div>`);
    shell('<p class="lead wall-wait">Chargement des excuses…</p>');
    const { online, scores } = await get();
    if (!document.querySelector('#modal .wall')) return;
    const L = scores.slice(0, 50), isMe = e => mine && e.name === mine.name && Number(e.score) === mine.score;
    const body = L.length
      ? `<ol class="wall-pod">${L.slice(0, 3).map((e, i) => podCard(e, i, isMe(e))).join('')}</ol>${L.length > 3 ? `<ol class="wall-list">${L.slice(3).map((e, i) => row(e, i + 3, isMe(e))).join('')}</ol>` : ''}`
      : '<p class="lead wall-wait">Personne ne s\'est encore excusé. Sois le premier.</p>';
    shell(body + `<p class="help wall-src">${online ? 'Mur en ligne, partagé par tous les joueurs.' : 'Hors ligne : classement de ce téléphone.'}</p>`);
  }

  // accueil : bandeau du Mur
  try {
    const _home = renderHome;
    renderHome = function () {
      const r = _home.apply(this, arguments);
      try {
        const t = document.querySelector('#stage .htiles');
        if (t && !document.querySelector('#stage .hwall')) {
          t.insertAdjacentHTML('afterend', `<button class="hwall" type="button" data-act="wall"><span class="hw-k">Le Mur des excuses</span><b>Ils sont cancel, mais on les aime quand même.</b><small>Le classement des nuits survécues, pseudo par pseudo.</small><span class="hw-av" id="hwav"></span></button>`);
          get().then(({ scores }) => { const el = document.getElementById('hwav'); if (el && scores.length) el.innerHTML = scores.slice(0, 3).map(e => `<i>${avHtml(e.name)}</i>`).join('') + `<em>${handle(scores[0].name)} · ${plural(nightsOf(scores[0]))}</em>` });
        }
      } catch (e) { }
      return r;
    };
    if (!G && document.body.classList.contains('homew')) renderHome();
  } catch (e) { }
})();

/* ===== Musique d'ambiance (une piste par phase) + lien avec le calendrier ===== */
(function () {
  const TRACKS = { fil: 'musique/fil.mp3', journee: 'musique/journee.mp3', nuit: 'musique/nuit.mp3', vote: 'musique/vote.mp3' }, STING = 'musique/supprime.mp3', VOL = .32;
  try { if (SET.music === undefined) SET.music = true } catch (e) { }
  const on = () => { try { return SET.music !== false } catch (e) { return true } };
  let ctx = null, unlocked = false, cur = null, want = 'fil';
  const decks = [0, 1].map(() => { const a = new Audio(); a.loop = true; a.preload = 'none'; return { a, g: null, track: null } });
  const sting = { a: new Audio(), g: null };
  function wire(d) { if (!ctx || d.g) return; try { const src = ctx.createMediaElementSource(d.a); d.g = ctx.createGain(); d.g.gain.value = 0; src.connect(d.g); d.g.connect(ctx.destination) } catch (e) { d.g = null } }
  function level(d, v, t) { if (d.g) { const n = ctx.currentTime; d.g.gain.cancelScheduledValues(n); d.g.gain.setValueAtTime(d.g.gain.value, n); d.g.gain.linearRampToValueAtTime(v, n + t) } else { try { d.a.volume = v } catch (e) { } } }
  function play(name) {
    want = name; if (!unlocked || !on() || document.hidden) return;
    if (cur && cur.track === name) { if (cur.a.paused) cur.a.play().catch(() => { }); return }
    const next = decks.find(d => d !== cur), prev = cur;
    if (next.track !== name) { next.a.src = TRACKS[name]; next.track = name }
    wire(next); level(next, 0, 0); next.a.play().then(() => level(next, VOL, 1.4)).catch(() => { });
    if (prev) { level(prev, 0, 1.2); setTimeout(() => { if (cur !== prev) prev.a.pause() }, 1300) }
    cur = next;
  }
  function stopAll() { decks.forEach(d => { level(d, 0, .4); setTimeout(() => d.a.pause(), 450) }); cur = null }
  function playSting() {
    if (!unlocked || !on()) return;
    try { sting.a.src = STING; if (ctx && !sting.g) { const src = ctx.createMediaElementSource(sting.a); sting.g = ctx.createGain(); sting.g.gain.value = .5; src.connect(sting.g); sting.g.connect(ctx.destination) } else if (!ctx) sting.a.volume = .5; sting.a.currentTime = 0; sting.a.play().catch(() => { }) } catch (e) { }
    if (cur) { level(cur, VOL * .25, .3); setTimeout(() => cur && level(cur, VOL, 2), 9000) }
  }
  function unlock() {
    if (unlocked) return; unlocked = true;
    try { const C = window.AudioContext || window.webkitAudioContext; if (C) { ctx = new C(); ctx.resume && ctx.resume() } } catch (e) { ctx = null }
    play(want);
  }
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => addEventListener(ev, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) decks.forEach(d => d.a.pause()); else if (cur && on()) cur.a.play().catch(() => { }) });
  const pick = t => /Vote|Cancel/.test(t) ? 'vote' : /Nuit/.test(t) ? 'nuit' : /Verdict/.test(t) ? 'fil' : /Jour|Matin|Débat/.test(t) ? 'journee' : 'fil';
  try {
    const ph = document.getElementById('phase');
    const upd = () => play(pick(ph.textContent || ''));
    new MutationObserver(upd).observe(ph, { childList: true, subtree: true, characterData: true }); upd();
    const st = document.getElementById('stage'); let seen = null;
    new MutationObserver(() => { const sp = st.querySelector('.stamp'); if (sp && sp !== seen && /Supprim/i.test(sp.textContent)) { seen = sp; playSting() } }).observe(st, { childList: true });
  } catch (e) { }
  // réglage « Musique »
  try {
    const _set = openSettings;
    openSettings = function () { const r = _set.apply(this, arguments); try { const row = document.querySelector('#modal .setrow'); if (row && !document.querySelector('[data-val="music"]')) row.insertAdjacentHTML('beforebegin', `<div class="setrow"><div><b>Musique</b><small>Une ambiance par phase : fil, nuit, journée, vote.</small></div><button class="tog" type="button" role="switch" aria-checked="${on()}" aria-label="Musique" data-act="setopt" data-val="music"><i></i></button></div>`) } catch (e) { } return r };
    GLOBAL.settings = openSettings;
    const _opt = GLOBAL.setopt;
    GLOBAL.setopt = k => { _opt(k); if (k === 'music') { if (on()) { const w = want; cur = null; play(w) } else stopAll() } };
  } catch (e) { }
  // calendrier : début et fin de partie signalés à la page parente (même convention que les autres jeux)
  const report = (ev, d) => { const m = Object.assign({ type: 'mp-calendrier', game: 'ratio', ev, t: Date.now() }, d || {}); try { if (window.parent && window.parent !== window) window.parent.postMessage(m, '*') } catch (e) { } if (ev === 'end') try { localStorage.setItem('mp-cal:ratio', JSON.stringify(m)) } catch (e) { } };
  try { const _run = runGame; runGame = function () { report('start'); return _run.apply(this, arguments) } } catch (e) { }
  try { const _end = screenEnd; screenEnd = function () { try { const h = G.humans.map(P), won = h.some(p => p.camp === G.winner); report('end', { win: won, score: Math.max(0, ...h.map(p => p.nights || 0)) }) } catch (e) { } return _end.apply(this, arguments) } } catch (e) { }
})();

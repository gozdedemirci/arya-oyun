/* Ekranlar: başlık, harita, bölüm (giriş + oyunlar), ödül, ayarlar. */
(function (root) {
  'use strict';
  var AG = root.AG, C = AG.content, core = AG.core, U = C.ui;
  var appEl = document.getElementById('app'), bgEl = document.getElementById('bg'), toastEl = document.getElementById('toast');

  var ls = null;
  try { ls = root.localStorage; ls.getItem('x'); } catch (e) { ls = null; }
  var store = core.createStore(ls);
  var lastScene = {};
  try { lastScene = JSON.parse((ls && ls.getItem('arya-sahne')) || '{}') || {}; } catch (e) { lastScene = {}; }

  /* ---------- yardımcılar ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  /* Ekran değişince ~300 ms dokunuşları yok say: çift dokunuş yeni ekrana geçmesin */
  var tapGuardUntil = 0;
  document.addEventListener('click', function (e) {
    if (Date.now() < tapGuardUntil && appEl.contains(e.target)) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  function html(s) { appEl.innerHTML = s; root.scrollTo(0, 0); tapGuardUntil = Date.now() + 300; }
  /* Şu an oynanan bölüm. Haritaya/ayarlara dönünce null olur; eski zamanlayıcılar ekranı değiştiremez. */
  var activeEpisode = null;
  function $(sel, ctx) { return (ctx || appEl).querySelector(sel); }
  function on(sel, fn, ctx) { var e = $(sel, ctx); if (e) e.addEventListener('click', fn); return e; }
  function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function pic(item) {
    if (item && item.file) {
      var dir = item.dir || 'assets/drawings/';
      return '<img src="' + esc(dir + item.file) + '" alt="' + esc(item.name || '') + '" data-fallback="' + esc(item.pic || '⭐') + '">';
    }
    return esc((item && item.pic) || '⭐');
  }
  /* yüklenemeyen resimler emojiye döner */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.fallback) { var s = document.createElement('span'); s.textContent = t.dataset.fallback; t.replaceWith(s); }
  }, true);

  function setBg(id, rng) { bgEl.innerHTML = AG.scenes.svg(id, rng || Math.random, false); }

  /* ---------- ses ---------- */
  var actx = null;
  function beep(good) {
    try {
      actx = actx || new (root.AudioContext || root.webkitAudioContext)();
      if (actx.state === 'suspended' && actx.resume) actx.resume();
      var notes = good ? [660, 880] : [300];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.12;
        o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.3);
      });
    } catch (e) { /* ses yok */ }
  }
  function clean(text) { return String(text).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/\s+/g, ' ').trim(); }
  var currentAudio = null, voiceGen = 0, spokeOnce = false;
  /* Her durdurma yeni bir "nesil" başlatır; eski ses istekleri artık çalmaz */
  function stopAudio() {
    voiceGen++;
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) { }
    if (currentAudio) { try { currentAudio.pause(); } catch (e) { } currentAudio = null; }
  }
  function speak(text, lang) {
    lang = lang || 'tr-TR';
    try {
      var ss = root.speechSynthesis; if (!ss) return;
      stopAudio();
      var my = voiceGen;
      var u = new SpeechSynthesisUtterance(clean(text));
      u.lang = lang; u.rate = 0.92;
      var vs = ss.getVoices().filter(function (v) { return v.lang && v.lang.replace('_', '-').toLowerCase().indexOf(lang.slice(0, 2).toLowerCase()) === 0; });
      if (vs.length) u.voice = vs[0];
      /* İlk konuşma dokunuşun içinde olmalı (iOS). Sonrakiler cancel() ardından kısa bekler. */
      if (!spokeOnce) { spokeOnce = true; ss.speak(u); }
      else setTimeout(function () { if (my === voiceGen) ss.speak(u); }, 60);
    } catch (e) { /* desteklenmiyor */ }
  }
  /* Hala kendi sesini eklediyse (content.js: useMyVoice) onu çal, yoksa telefon sesiyle oku */
  function speakIntro(epId, text) {
    if (!C.useMyVoice) return speak(text);
    stopAudio();
    var my = voiceGen, done = false;
    function fallback(e) {
      if (done || my !== voiceGen || (e && e.name === 'AbortError')) return;
      done = true; speak(text);
    }
    try {
      var a = new Audio('assets/voice/ep' + epId + '.mp3');
      currentAudio = a;
      a.addEventListener('error', function () { fallback(); });
      a.addEventListener('playing', function () { done = true; });
      var p = a.play();
      if (p && p.catch) p.catch(fallback);
    } catch (e) { fallback(); }
  }

  var toastTimer = null;
  function toast(msg, good) {
    toastEl.textContent = msg;
    toastEl.className = 'show ' + (good ? 'good' : 'bad');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.className = ''; }, 1300);
  }
  function feedback(good) { beep(good); toast(rnd(good ? U.great : U.tryAgain), good); larenReact(good ? 'happy' : 'puzzled'); }

  /* ---------- Laren: oyunlarda Hala'nın yanında oturan küçük kardeş ---------- */
  function buddy() {
    return '<button class="buddy" id="laren" aria-label="' + esc(C.people.laren.name) + '"><span class="say"></span>' + AG.avatar.svg('laren', 'fit') + '</button>';
  }
  function larenReact(kind) {
    var b = document.getElementById('laren'); if (!b) return;
    var say = b.querySelector('.say');
    say.textContent = rnd(kind === 'happy' ? U.larenHappy : kind === 'tap' ? U.larenTap : U.larenPuzzled);
    b.classList.remove('happy', 'puzzled', 'talk'); void b.offsetWidth;
    b.classList.add(kind === 'puzzled' ? 'puzzled' : 'happy', 'talk');
    clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('talk'); }, 1200);
    if (kind !== 'puzzled') for (var k = 0; k < 3; k++) {
      var h = document.createElement('span'); h.className = 'heart'; h.textContent = kind === 'tap' ? '💗' : rnd(['💗', '⭐', '✨']);
      h.style.left = (20 + k * 18) + '%'; h.style.animationDelay = (k * 0.12) + 's';
      b.appendChild(h); setTimeout(function (n) { return function () { n.remove(); }; }(h), 1300);
    }
  }
  function wireBuddy() {
    var b = document.getElementById('laren'); if (!b) return;
    b.addEventListener('click', function () {
      larenReact('tap');
      try { actx = actx || new (root.AudioContext || root.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
        [988, 1175, 1319].forEach(function (f, i) { var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.08;
          o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
          o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.2); }); } catch (e) { }
    });
  }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  function face(key) { return '<div class="face">' + AG.avatar.svg(key, 'head') + '</div>'; }

  /* ---------- başlık ---------- */
  function title() {
    activeEpisode = null;
    stopAudio();
    setBg('park', Math.random);
    var parts = C.title.split(' ile ');
    html('<section class="stack title-screen">' +
      '<div class="title-box card"><h1>' + esc(parts[0]) + ' ile<span>' + esc(parts[1] || '') + '</span></h1></div>' +
      '<div class="title-scene">' + AG.scenes.svg(core.pick(['park', 'deniz', 'istanbul', 'gece'], Math.random), Math.random, true) + '</div>' +
      '<button class="btn" id="go">' + esc(U.start) + ' ▶</button></section>');
    on('#go', function () { beep(true); map(); });
  }

  /* ---------- harita ---------- */
  function map() {
    activeEpisode = null;
    stopAudio();
    setBg('park', core.makeRng(7));
    var p = store.load(), cur = 0;
    for (var i = 0; i < C.episodes.length; i++) if (core.isUnlocked(p, i)) cur = i;
    var stops = C.episodes.map(function (ep, i) {
      var un = core.isUnlocked(p, i), st = p.stars[i];
      return '<button class="stop' + (un ? '' : ' locked') + (i === cur ? ' current' : '') + '" data-i="' + i + '" aria-label="' + esc(ep.title) + '">' +
        '<span class="ico">' + (un ? ep.icon : '🔒') + '</span><span><span class="t">' + (i + 1) + '. ' + esc(ep.title) + '</span><br>' +
        '<span class="s">' + '⭐'.repeat(st) + '<span style="opacity:.3">' + '⭐'.repeat(3 - st) + '</span></span></span>' +
        (i === cur ? '<span class="me">' + AG.avatar.svg('arya', 'head') + '</span><span class="me baby">' + AG.avatar.svg('laren', 'head') + '</span>' : '') + '</button>';
    }).join('');
    html('<div class="topbar"><button class="icon-btn" id="home" aria-label="' + esc(U.back) + '">🏠</button><h2>' + esc(U.map) + '</h2><button class="icon-btn" id="set" aria-label="' + esc(U.settings) + '">⚙️</button></div>' +
      '<div class="map">' + stops + '</div>');
    on('#home', title); on('#set', settings);
    appEl.querySelectorAll('.stop').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i;
        if (!core.isUnlocked(store.load(), i)) { feedback(false); toast(U.locked, false); shake(b); return; }
        beep(true); runEpisode(i);
      });
    });
    var c = $('.stop.current'); if (c && c.scrollIntoView) setTimeout(function () { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 150);
  }

  /* ---------- bölüm ---------- */
  function chooseScene(i, ep, rng) {
    var opts = ep.scenes.filter(function (s) { return s !== lastScene[i]; });
    var s = core.pick(opts.length ? opts : ep.scenes, rng);
    lastScene[i] = s;
    try { if (ls) ls.setItem('arya-sahne', JSON.stringify(lastScene)); } catch (e) { }
    return s;
  }

  function runEpisode(i) {
    var me = activeEpisode = {};
    function alive() { return activeEpisode === me; }
    var ep = C.episodes[i], rng = core.makeRng(core.newSeed()), scene = chooseScene(i, ep, rng);
    setBg(scene, rng);
    var sceneSvg = AG.scenes.svg(scene, rng, true);
    var line = 0, mistakes = 0;

    function showLine() {
      var l = ep.intro[line], who = l[0], name = C.people[who].name;
      html('<div class="topbar"><button class="icon-btn" id="back" aria-label="' + esc(U.back) + '">⬅️</button><h2>' + ep.icon + ' ' + esc(ep.title) + '</h2><button class="icon-btn" id="say" aria-label="' + esc(U.listen) + '">🔊</button></div>' +
        '<div class="dialog-scene card" style="padding:0">' + sceneSvg + '</div>' +
        '<div class="bubble">' + face(who) + '<div class="txt"><span class="who">' + esc(name) + '</span>' + esc(l[1]) + '</div></div>' +
        '<button class="btn" id="next">' + esc(U.continueText) + ' ▶</button>');
      var say = function () { if (line === 0) speakIntro(ep.id, l[1]); else speak(l[1]); };
      on('#say', say); on('#back', map);
      on('#next', function () { line++; if (line < ep.intro.length) showLine(); else playGame(0); });
      say();
    }

    function playGame(g) {
      stopAudio();
      if (!alive()) return;
      if (g >= ep.games.length) return finish();
      var cfg = ep.games[g];
      var dots = ep.games.map(function (_, k) { return '<i class="' + (k < g ? 'on' : k === g ? 'now' : '') + '"></i>'; }).join('');
      html('<div class="topbar"><button class="icon-btn" id="back" aria-label="' + esc(U.back) + '">⬅️</button><h2>' + ep.icon + ' ' + esc(ep.title) + '</h2><button class="icon-btn" id="say" aria-label="' + esc(U.listen) + '">🔊</button></div>' +
        '<div class="dots">' + dots + '</div>' +
        '<div class="helper">' + face('hala') + '<div class="txt">' + esc(cfg.title) + '</div>' + buddy() + '</div>' +
        '<div class="card game" id="host"></div>');
      on('#back', map); wireBuddy();
      on('#say', function () { speak(cfg.title + '. ' + ($('#host .q') ? $('#host .q').textContent : '')); });
      var finished = false;
      var done = function (m) {
        if (finished) return; finished = true;
        mistakes += m || 0;
        setTimeout(function () { if (alive()) playGame(g + 1); }, 900);
      };
      try { AG.games[cfg.type]($('#host'), cfg, rng, done); }
      catch (e) { console.error(e); done(0); }
    }

    function finish() {
      if (!alive()) return;
      var stars = core.starsFor(mistakes);
      store.awardStars(i, stars);
      reward(i, stars);
    }
    showLine();
  }

  /* ---------- ödül ---------- */
  function confetti() {
    var bits = ['🎉', '⭐', '💗', '🎈', '✨', '🌈'];
    for (var k = 0; k < 26; k++) {
      var s = document.createElement('div');
      s.className = 'confetti'; s.textContent = rnd(bits);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDuration = (2 + Math.random() * 2.5) + 's';
      s.style.animationDelay = (Math.random() * 0.8) + 's';
      document.body.appendChild(s);
      setTimeout(function (n) { return function () { n.remove(); }; }(s), 5500);
    }
  }
  function reward(i, stars) {
    var ep = C.episodes[i], last = i === C.episodes.length - 1;
    var starHtml = [0, 1, 2].map(function (k) { return '<span class="' + (k < stars ? '' : 'off') + '">⭐</span>'; }).join('');
    var words = ep.english.map(function (w) {
      return '<button class="word" data-en="' + esc(w.en) + '"><span class="pic">' + esc(w.pic) + '</span><span><b>' + esc(w.en) + '</b><small>' + esc(w.tr) + '</small></span><span style="margin-left:auto">🔊</span></button>';
    }).join('');
    var extra = '';
    if (last) {
      extra = '<div class="card"><h3 class="center">💌 ' + esc(U.letterTitle) + '</h3><div class="letter">' + C.letter.map(esc).join('<br>') + '</div></div>' +
        '<div class="card cert"><div style="font-size:44px">🏆</div><h2>' + esc(U.certificate) + '</h2><p style="font-size:19px">' + esc(U.certText) + '</p>' +
        '<div style="display:flex;justify-content:center;gap:8px">' +
        '<div style="width:90px">' + AG.avatar.svg('arya') + '</div><div style="width:60px;align-self:flex-end">' + AG.avatar.svg('laren') + '</div><div style="width:96px">' + AG.avatar.svg('hala') + '</div></div>' +
        '<p>' + new Date().toLocaleDateString('tr-TR') + '</p></div>' +
        '<button class="btn alt no-print" id="print">🖨️ Yazdır</button>';
    }
    html('<section class="stack reward"><div class="card"><div class="family"><span class="fa">' + AG.avatar.svg('arya') + '</span>' + buddy() + '<span class="fh">' + AG.avatar.svg('hala') + '</span></div><h2>🎉 ' + esc(U.episodeDone) + '</h2><div class="stars-big">' + starHtml + '</div><p class="sub">' + ep.icon + ' ' + esc(ep.title) + '</p></div>' +
      '<div class="card"><h3 class="center" style="margin-bottom:10px">' + esc(U.englishTitle) + '</h3><div class="words">' + words + '</div></div>' + extra +
      '<button class="btn no-print" id="map">' + esc(U.map) + ' 🗺️</button><button class="btn alt no-print" id="again">' + esc(U.again) + ' 🔁</button></section>');
    confetti(); beep(true); wireBuddy(); setTimeout(function () { larenReact('happy'); }, 400);
    speak(rnd(U.great) + ' ' + U.episodeDone);
    appEl.querySelectorAll('.word').forEach(function (b) { b.addEventListener('click', function () { speak(b.dataset.en, 'en-US'); }); });
    on('#map', map); on('#again', function () { runEpisode(i); });
    on('#print', function () { root.print(); });
  }

  /* ---------- ayarlar ---------- */
  function settings() {
    activeEpisode = null;
    var code = core.encodeProgress(store.load());
    html('<div class="topbar"><button class="icon-btn" id="back" aria-label="' + esc(U.back) + '">⬅️</button><h2>' + esc(U.settings) + '</h2><span style="width:48px"></span></div>' +
      '<div class="card stack"><h3>' + esc(U.codeTitle) + '</h3><p class="sub">' + esc(U.codeHelp) + '</p><div class="codebox">' + esc(code) + '</div>' +
      '<input class="code" id="code" placeholder="ARYA-0000-0000-00-0" autocomplete="off" autocapitalize="characters" spellcheck="false">' +
      '<button class="btn small" id="load">' + esc(U.codeEnter) + '</button><div class="err" id="err"></div></div>' +
      '<div class="card stack"><button class="btn alt small" id="reset">' + esc(U.reset) + '</button><div id="sure"></div></div>');
    on('#back', map);
    var input = $('#code'), err = $('#err');
    input.addEventListener('input', function () { err.textContent = ''; });
    on('#load', function () {
      var p = core.decodeProgress(input.value);
      if (!p) { err.textContent = U.codeBad; shake(input); beep(false); return; }
      store.merge(p); toast(U.codeOk, true); beep(true); map();
    });
    on('#reset', function () {
      $('#sure').innerHTML = '<p class="center">' + esc(U.resetSure) + '</p><div style="display:flex;gap:10px"><button class="btn small" id="y" style="flex:1;background:#E8774E;box-shadow:0 5px 0 #993C1D">' + esc(U.yes) + '</button><button class="btn alt small" id="n" style="flex:1">' + esc(U.no) + '</button></div>';
      on('#y', function () { store.reset(); map(); }); on('#n', function () { $('#sure').innerHTML = ''; });
    });
  }

  AG.app = { speak: speak, toast: toast, feedback: feedback, shake: shake, beep: beep, pic: pic, esc: esc, fill: fill, face: face, map: map, runEpisode: runEpisode };
  if (root.speechSynthesis && root.speechSynthesis.getVoices) { root.speechSynthesis.getVoices(); }
  title();
})(this);

/*
 * Mini oyunlar. Her biri: AG.games[tip](host, cfg, rng, done)
 * done(hataSayısı) oyun bitince bir kez çağrılır. Yanlış cevap hiçbir şey kaybettirmez.
 */
(function (root) {
  'use strict';
  var AG = root.AG, C = AG.content, core = AG.core, U = C.ui;
  function A() { return AG.app; }
  function esc(s) { return A().esc(s); }
  function onlySymbols(s) { return !/[\p{L}\p{N}]/u.test(s); }
  function onClicks(host, sel, fn) {
    host.querySelectorAll(sel).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); });
  }
  function pop(el) { if (!el) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  function distinctNear(ans, rng, lo, spread) {
    var out = [ans];
    while (out.length < 3) {
      var d = core.int(1, spread, rng) * (rng() < 0.5 ? -1 : 1), v = ans + d;
      if (v >= lo && out.indexOf(v) < 0) out.push(v);
    }
    return core.shuffle(out, rng);
  }
  /* Ortak "soru + 3 seçenek" adımı */
  function ask(host, top, question, options, isRight, rng, onRight, onWrong) {
    var big = options.every(function (o) { return onlySymbols(String(o)); });
    host.innerHTML = top + '<div class="q">' + esc(question) + '</div><div class="opts' + (big ? ' row3' : '') + '">' +
      options.map(function (o) { return '<button class="opt' + (big ? ' big' : '') + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    var locked = false;
    onClicks(host, '.opt', function (b, i) {
      if (locked || b.disabled) return;
      if (isRight(options[i])) { locked = true; b.classList.add('right'); A().feedback(true); setTimeout(onRight, 750); }
      else { b.classList.add('wrong'); b.disabled = true; A().feedback(false); A().shake(b); onWrong(); }
    });
  }

  var G = {};

  /* Çoktan seçmeli sorular */
  G.quiz = function (host, cfg, rng, done) {
    var bank = typeof cfg.bank === 'string' ? C.banks[cfg.bank] : cfg.bank;
    var qs = core.sample(bank, cfg.count, rng), k = 0, m = 0;
    function show() {
      if (k >= qs.length) return done(m);
      var q = qs[k];
      var opts = core.shuffle([q.a].concat(core.sample(q.wrong, 2, rng)), rng);
      ask(host, '<div class="sub">' + (k + 1) + ' / ' + qs.length + '</div>', q.q, opts,
        function (o) { return q.any || o === q.a; }, rng, function () { k++; show(); }, function () { m++; });
    }
    show();
  };

  /* Hafıza kartları */
  G.memory = function (host, cfg, rng, done) {
    var items = cfg.set === 'cizimler' ? C.drawings : C.sets[cfg.set];
    var n = core.int(cfg.pairs[0], cfg.pairs[1], rng), chosen = core.sample(items, n, rng);
    var cards = core.shuffle(chosen.map(function (it, i) { return { it: it, id: i }; }).concat(chosen.map(function (it, i) { return { it: it, id: i }; })), rng);
    var cols = cards.length <= 6 ? 3 : cards.length === 10 ? 5 : 4;
    host.innerHTML = '<div class="sub">' + esc(U.tapToFlip) + '</div><div class="grid" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' +
      cards.map(function () { return '<button class="tile back">✨</button>'; }).join('') + '</div>';
    var open = [], found = 0, misses = 0, lock = false;
    onClicks(host, '.tile', function (b, i) {
      if (lock || !b.classList.contains('back')) return;
      b.classList.remove('back'); b.innerHTML = A().pic(cards[i].it); pop(b);
      open.push({ b: b, i: i });
      if (open.length < 2) return;
      var x = open[0], y = open[1]; open = [];
      if (cards[x.i].id === cards[y.i].id) {
        x.b.classList.add('found'); y.b.classList.add('found'); A().beep(true); found++;
        if (found === n) { A().feedback(true); done(Math.max(0, misses - n)); }
      } else {
        misses++; lock = true;
        setTimeout(function () { [x.b, y.b].forEach(function (t) { t.classList.add('back'); t.textContent = '✨'; }); lock = false; }, 900);
      }
    });
  };

  /* Doğru sıraya dokunma */
  G.order = function (host, cfg, rng, done) {
    var list;
    if (cfg.source === 'recipe') list = C.recipe.steps;
    else if (cfg.source === 'memories') list = C.memories.slice().sort(function (a, b) { return a.year - b.year; })
      .map(function (mm) { return { text: mm.text, pic: mm.pic, file: mm.photo, dir: 'assets/photos/', year: mm.year }; });
    else list = cfg.items;
    var count = Math.min(cfg.count, list.length);
    var idx = core.sample(list.map(function (_, i) { return i; }), count, rng).sort(function (a, b) { return a - b; });
    var picked = idx.map(function (i) { return list[i]; }), shown = core.shuffle(picked, rng), next = 0, m = 0;
    host.innerHTML = '<div class="sub">' + esc(cfg.source === 'memories' ? U.oldestFirst : U.tapInOrder) + '</div><div class="placed"></div><div class="opts">' +
      shown.map(function (it) { return '<button class="opt ordopt"><span class="pic">' + A().pic(it) + '</span><span>' + esc(it.text) + '</span></button>'; }).join('') + '</div>';
    var placed = host.querySelector('.placed');
    onClicks(host, '.ordopt', function (b, i) {
      if (b.disabled) return;
      if (shown[i] === picked[next]) {
        next++; A().beep(true);
        var d = document.createElement('div');
        d.innerHTML = '<b>' + next + '</b><span>' + A().pic(shown[i]) + '</span><span>' + esc(shown[i].text) + (shown[i].year ? ' <small>(' + shown[i].year + ')</small>' : '') + '</span>';
        placed.appendChild(d); b.remove();
        if (next === picked.length) { A().feedback(true); done(m); }
      } else { m++; A().feedback(false); A().shake(b); }
    });
  };

  /* Kutulara ayırma */
  G.sort = function (host, cfg, rng, done) {
    var items = core.sample(cfg.items, cfg.count, rng), k = 0, m = 0;
    function show() {
      if (k >= items.length) { A().feedback(true); return done(m); }
      host.innerHTML = '<div class="sub">' + esc(U.putInBin) + ' · ' + (k + 1) + ' / ' + items.length + '</div>' +
        '<div class="big-item" id="item">' + A().pic(items[k]) + '</div>' +
        '<div class="bins" style="grid-template-columns:repeat(' + cfg.bins.length + ',minmax(0,1fr))">' +
        cfg.bins.map(function (bn) { return '<button class="bin"><span class="pic">' + esc(bn.pic) + '</span>' + esc(bn.name) + '</button>'; }).join('') + '</div>';
      var busy = false;
      onClicks(host, '.bin', function (b, i) {
        if (busy) return;
        if (i === items[k].bin) { busy = true; A().beep(true); pop(b); pop(host.querySelector('#item')); setTimeout(function () { k++; show(); }, 450); }
        else { m++; A().feedback(false); A().shake(b); }
      });
    }
    show();
  };

  /* Desen tamamlama */
  var TEMPLATES = { 1: ['AB', 'ABC'], 2: ['AAB', 'ABB', 'ABC', 'AABB'], 3: ['ABCD', 'AABC', 'ABAC', 'ABCB', 'ABBC'] };
  G.pattern = function (host, cfg, rng, done) {
    var r = 0, m = 0, level = cfg.level || 1;
    function show() {
      if (r >= cfg.rounds) { return done(m); }
      var unit = core.pick(TEMPLATES[level], rng), letters = [];
      unit.split('').forEach(function (c) { if (letters.indexOf(c) < 0) letters.push(c); });
      var syms = core.sample(cfg.symbols, letters.length, rng), map = {};
      letters.forEach(function (c, i) { map[c] = syms[i]; });
      var reps = level === 1 ? 3 : 2, seq = [];
      for (var i = 0; i < reps; i++) unit.split('').forEach(function (c) { seq.push(map[c]); });
      if (level > 1) seq.push(map[unit[0]]);
      var miss = core.int(unit.length, seq.length - 1, rng), ans = seq[miss];
      var others = core.sample(cfg.symbols.filter(function (s) { return s !== ans; }), 2, rng);
      var top = '<div class="sub">' + (r + 1) + ' / ' + cfg.rounds + ' · ' + esc(U.whichNext) + '</div><div class="seq">' +
        seq.map(function (s, k) { return '<span class="' + (k === miss ? 'miss' : '') + '">' + (k === miss ? '❓' : esc(s)) + '</span>'; }).join('') + '</div>';
      ask(host, top, '', core.shuffle([ans].concat(others), rng), function (o) { return o === ans; }, rng, function () { r++; show(); }, function () { m++; });
    }
    show();
  };

  /* Toplama + sayma */
  G.collect = function (host, cfg, rng, done) {
    var goal = core.int(cfg.goal[0], cfg.goal[1], rng);
    var total = Math.min(20, Math.ceil((goal + Math.max(5, Math.ceil(goal * 0.8))) / 4) * 4);
    var tiles = [];
    for (var i = 0; i < total; i++) tiles.push(i < goal ? cfg.target.pic : core.pick(cfg.distractors, rng));
    tiles = core.shuffle(tiles, rng);
    var got = 0, m = 0, cols = total > 16 ? 5 : 4;
    host.innerHTML = '<div class="q">' + esc(U.tapTarget) + ' <span style="font-size:36px">' + esc(cfg.target.pic) + '</span></div>' +
      '<div class="counter">' + esc(U.collected) + ': <span id="got">0</span></div>' +
      '<div class="grid" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' + tiles.map(function (t) { return '<button class="tile">' + esc(t) + '</button>'; }).join('') + '</div>';
    onClicks(host, '.tile', function (b, i) {
      if (b.classList.contains('gone')) return;
      if (tiles[i] === cfg.target.pic) {
        b.classList.add('gone'); got++; A().beep(true); host.querySelector('#got').textContent = got;
        if (got === goal) setTimeout(countQ, 500);
      } else { m++; A().feedback(false); A().shake(b); }
    });
    function countQ() {
      var top = '<div class="big-item" style="font-size:40px;line-height:1.3">' + new Array(goal + 1).join(cfg.target.pic + ' ') + '</div>';
      ask(host, top, A().fill(U.howManyCollected, { n: cfg.target.name }), distinctNear(goal, rng, 1, 2),
        function (o) { return o === goal; }, rng, function () { done(m); }, function () { m++; });
    }
  };

  /* Saat */
  function clockSvg(h, mi, night) {
    var nums = '';
    for (var n = 1; n <= 12; n++) { var a = n * Math.PI / 6; nums += '<text x="' + (100 + 72 * Math.sin(a)).toFixed(1) + '" y="' + (107 - 72 * Math.cos(a)).toFixed(1) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#2E2440">' + n + '</text>'; }
    var ha = ((h % 12) + mi / 60) * 30, ma = mi * 6;
    return '<svg class="clock" viewBox="0 0 200 200" role="img" aria-label="saat"><circle cx="100" cy="100" r="94" fill="' + (night ? '#2B3A67' : '#FFF6C8') + '" stroke="#8F7FE0" stroke-width="8"/>' +
      '<circle cx="100" cy="100" r="84" fill="#fff"/>' + nums +
      '<line x1="100" y1="100" x2="100" y2="52" stroke="#2E2440" stroke-width="8" stroke-linecap="round" transform="rotate(' + ha + ' 100 100)"/>' +
      '<line x1="100" y1="100" x2="100" y2="32" stroke="#E57FA6" stroke-width="5" stroke-linecap="round" transform="rotate(' + ma + ' 100 100)"/>' +
      '<circle cx="100" cy="100" r="7" fill="#2E2440"/></svg>';
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hm(h, mi) { return h + ':' + pad(mi); }
  function isDay(h) { return h >= 7 && h < 19; }
  G.clock = function (host, cfg, rng, done) {
    var r = 0, m = 0, diff = C.timeDiff;
    function show() {
      if (r >= cfg.rounds) return done(m);
      var top = '<div class="sub">' + (r + 1) + ' / ' + cfg.rounds + '</div>', opts, ans, q, after;
      if (cfg.mode === 'zone') {
        var a = core.int(9, 21, rng), hh = ((a - diff) % 24 + 24) % 24;
        ans = pad(hh) + ':00';
        var seen = [ans]; opts = [ans];
        [1, -1, 2, -2, 3].forEach(function (d) { var v = pad(((hh + d) % 24 + 24) % 24) + ':00'; if (opts.length < 3 && seen.indexOf(v) < 0 && rng() < 0.7) { seen.push(v); opts.push(v); } });
        while (opts.length < 3) { var v2 = pad(core.int(0, 23, rng)) + ':00'; if (opts.indexOf(v2) < 0) opts.push(v2); }
        opts = core.shuffle(opts, rng);
        top += '<div class="clocks"><figure>' + clockSvg(a, 0, !isDay(a)) + '<figcaption>' + esc(C.people.arya.name) + ' ' + (isDay(a) ? '☀️' : '🌙') + ' ' + pad(a) + ':00</figcaption></figure>' +
          '<figure><div style="font-size:70px">❓</div><figcaption>' + esc(C.people.hala.name) + '</figcaption></figure></div>' +
          '<div class="sub">' + esc(A().fill(U.zoneHint, { d: diff })) + '</div>';
        q = A().fill(U.zoneQ, { a: pad(a) + ':00' });
        after = function () { A().toast(A().fill(U.zoneAnswer, { t: ans, i: isDay(hh) ? '☀️' : '🌙' }), true); };
      } else {
        var h = core.int(1, 12, rng), mi = r === 0 ? 0 : (rng() < 0.5 ? 0 : 30);
        ans = hm(h, mi);
        var cands = [hm(h % 12 + 1, mi), hm((h + 10) % 12 + 1, mi), hm(h, 30 - mi), hm((h + 5) % 12 + 1, mi)];
        opts = core.shuffle([ans].concat(core.sample(cands.filter(function (c) { return c !== ans; }), 2, rng)), rng);
        top += clockSvg(h, mi, false);
        q = U.whatTime;
        after = function () { };
      }
      ask(host, top, q, opts, function (o) { return o === ans; }, rng, function () { after(); r++; setTimeout(show, cfg.mode === 'zone' ? 900 : 0); }, function () { m++; });
    }
    show();
  };

  /* Uçuş: her durakta bir soru */
  G.flight = function (host, cfg, rng, done) {
    var k = 0, m = 0, n = cfg.stops;
    function pos(i) { return 12 + (76 * i / n); }
    function show() {
      if (k >= n) { A().toast(U.arrived, true); A().beep(true); return setTimeout(function () { done(m); }, 600); }
      var kind = core.pick(['plus', 'minus', 'count'], rng), q, ans, extra = '';
      if (kind === 'plus') { var a = core.int(1, 10, rng), b = core.int(1, 10, rng); ans = a + b; q = A().fill(U.plus, { a: a, b: b }); }
      else if (kind === 'minus') { var c = core.int(5, 20, rng), d = core.int(1, c - 1, rng); ans = c - d; q = A().fill(U.minus, { a: c, b: d }); }
      else { ans = core.int(3, 9, rng); var sym = core.pick(['☁️', '🐦', '⭐', '🎈'], rng); extra = '<div class="big-item" style="font-size:36px;line-height:1.3">' + new Array(ans + 1).join(sym + ' ') + '</div>'; q = U.countThem; }
      var top = '<div class="route"><div class="path"></div><span class="flag" style="left:2%">🇹🇷</span><span class="flag" style="right:2%">' + esc(C.auntFlag) + '</span>' +
        '<span class="plane" id="plane" style="left:' + pos(k) + '%">✈️</span></div><div class="sub">' + (k + 1) + ' / ' + n + ' · ' + esc(U.flightQ) + '</div>' + extra;
      ask(host, top, q, distinctNear(ans, rng, 0, 3), function (o) { return o === ans; }, rng, function () {
        k++; var p = host.querySelector('#plane'); if (p) p.style.left = pos(k) + '%';
        setTimeout(show, 700);
      }, function () { m++; });
    }
    show();
  };

  /* Bavul hazırlama */
  G.pack = function (host, cfg, rng, done) {
    var trip = C.trips[core.pick(cfg.trips, rng)];
    var goods = core.sample(trip.good, cfg.count, rng), bads = core.sample(trip.bad, 3, rng);
    var all = core.shuffle(goods.concat(bads), rng), got = 0, m = 0;
    host.innerHTML = '<div class="q"><span style="font-size:40px">' + esc(trip.pic) + '</span><br>' + esc(trip.name) + '</div><div class="sub">' + esc(U.packHint) + ' (' + goods.length + ')</div>' +
      '<div class="suitcase" id="case">🧳</div><div class="grid" style="grid-template-columns:repeat(' + (all.length > 8 ? 4 : all.length > 6 ? 4 : 3) + ',minmax(0,1fr))">' +
      all.map(function (t) { return '<button class="tile">' + esc(t) + '</button>'; }).join('') + '</div>';
    var box = host.querySelector('#case');
    onClicks(host, '.tile', function (b, i) {
      if (b.classList.contains('gone')) return;
      if (goods.indexOf(all[i]) >= 0) {
        b.classList.add('gone'); got++; A().beep(true);
        var s = document.createElement('span'); s.textContent = all[i]; box.appendChild(s); pop(box);
        if (got === goods.length) { A().feedback(true); setTimeout(function () { done(m); }, 300); }
      } else { m++; A().beep(false); A().toast(U.packNo, false); A().shake(b); }
    });
  };

  AG.games = G;
})(this);

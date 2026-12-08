/* Oyunun saf mantığı: rastgelelik, ilerleme kaydı, aktarım kodu. */
(function (root) {
  'use strict';
  var EPISODES = 10;
  var KEY = 'arya-oyun-v1';
  var GAME_TYPES = ['quiz', 'memory', 'order', 'sort', 'pattern', 'collect', 'clock', 'flight', 'pack'];

  function makeRng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function newSeed() { return (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0; }
  function shuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function sample(arr, n, rng) { return shuffle(arr, rng).slice(0, Math.min(n, arr.length)); }
  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }
  function int(lo, hi, rng) { return lo + Math.floor(rng() * (hi - lo + 1)); }

  function empty() { var s = []; for (var i = 0; i < EPISODES; i++) s.push(0); return { stars: s }; }
  function valid(p) {
    if (!p || !Array.isArray(p.stars) || p.stars.length !== EPISODES) return false;
    return p.stars.every(function (x) { return x === 0 || x === 1 || x === 2 || x === 3; });
  }
  function isUnlocked(p, i) { return i === 0 || p.stars[i - 1] > 0; }
  function starsFor(mistakes) { return mistakes <= 2 ? 3 : mistakes <= 6 ? 2 : 1; }

  function createStore(storage) {
    var mem = empty();
    function read() {
      try {
        if (!storage) return null;
        var raw = storage.getItem(KEY);
        if (!raw) return null;
        var p = JSON.parse(raw);
        return valid(p) ? p : null;
      } catch (e) { return null; }
    }
    var saved = read();
    if (saved) mem = saved;
    function save(p) {
      mem = { stars: p.stars.slice() };
      try { if (storage) storage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* özel mod: bellekte kalır */ }
    }
    return {
      load: function () { return { stars: mem.stars.slice() }; },
      save: save,
      awardStars: function (ep, n) {
        var p = { stars: mem.stars.slice() };
        if (n > p.stars[ep]) p.stars[ep] = n;
        save(p);
        return { stars: p.stars.slice() };
      },
      merge: function (other) {
        var p = { stars: mem.stars.map(function (x, i) { return Math.max(x, other.stars[i] || 0); }) };
        save(p);
        return { stars: p.stars.slice() };
      },
      reset: function () { save(empty()); }
    };
  }

  function checksum(d) {
    var s = 0;
    var W = [1, 3, 7, 9]; /* 10 ile ortak böleni yok: tek haneli her hata yakalanır */
    for (var i = 0; i < d.length; i++) s += (+d[i] + 1) * W[i % 4];
    return String(s % 10);
  }
  function encodeProgress(p) {
    var d = p.stars.join('');
    return 'ARYA-' + d.slice(0, 4) + '-' + d.slice(4, 8) + '-' + d.slice(8) + '-' + checksum(d);
  }
  function decodeProgress(code) {
    if (typeof code !== 'string') return null;
    var c = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
    var m = /^ARYA([0-3]{10})([0-9])$/.exec(c);
    if (!m || checksum(m[1]) !== m[2]) return null;
    return { stars: m[1].split('').map(Number) };
  }

  var api = {
    EPISODES: EPISODES, GAME_TYPES: GAME_TYPES,
    makeRng: makeRng, newSeed: newSeed, shuffle: shuffle, sample: sample, pick: pick, int: int,
    isUnlocked: isUnlocked, starsFor: starsFor, createStore: createStore,
    encodeProgress: encodeProgress, decodeProgress: decodeProgress, empty: empty
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AG = root.AG || {}; root.AG.core = api; }
})(this);

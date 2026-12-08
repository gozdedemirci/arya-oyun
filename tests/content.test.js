const test = require('node:test');
const assert = require('node:assert');
const core = require('../js/core.js');
const C = require('../js/content.js');

test('ten episodes with at least four known games each', () => {
  assert.strictEqual(C.episodes.length, 10);
  C.episodes.forEach((ep, i) => {
    assert.ok(ep.title && ep.intro.length > 0, 'episode ' + i + ' needs title and intro');
    assert.ok(ep.games.length >= 4, 'episode ' + i + ' has ' + ep.games.length + ' games');
    ep.games.forEach(g => assert.ok(core.GAME_TYPES.includes(g.type), 'unknown type ' + g.type));
    assert.ok(ep.scenes.length >= 2, 'episode ' + i + ' needs 2+ scenes');
    assert.strictEqual(ep.english.length, 3, 'episode ' + i + ' needs 3 english words');
  });
});

test('question banks are bigger than one play uses', () => {
  C.episodes.forEach((ep, i) => ep.games.forEach(g => {
    if (g.type === 'quiz') {
      const bank = typeof g.bank === 'string' ? C.banks[g.bank] : g.bank;
      assert.ok(Array.isArray(bank), 'episode ' + i + ' quiz bank missing: ' + g.bank);
      assert.ok(bank.length > g.count, 'episode ' + i + ' quiz bank ' + g.bank + ' too small');
      bank.forEach(q => assert.ok(q.q && q.a && (q.any || q.wrong.length >= 2), 'bad question ' + q.q));
    }
  }));
});

test('no private-detail keys anywhere', () => {
  const bad = /^(surname|soyad|soyadi|school|okul|address|adres)$/i;
  (function walk(o) {
    if (o && typeof o === 'object') for (const k of Object.keys(o)) { assert.ok(!bad.test(k), 'private key ' + k); walk(o[k]); }
  })(C);
});

test('ui strings are filled', () => {
  for (const [k, v] of Object.entries(C.ui)) assert.ok(v && (typeof v === 'string' || Array.isArray(v)), 'ui.' + k);
});

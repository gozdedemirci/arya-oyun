const test = require('node:test');
const assert = require('node:assert');
const core = require('../js/core.js');

test('shuffle keeps all items and is deterministic per seed', () => {
  const a = [1, 2, 3, 4, 5, 6, 7, 8];
  const s1 = core.shuffle(a, core.makeRng(42));
  const s2 = core.shuffle(a, core.makeRng(42));
  assert.deepStrictEqual([...s1].sort(), [...a].sort());
  assert.deepStrictEqual(s1, s2);
  assert.deepStrictEqual(a, [1, 2, 3, 4, 5, 6, 7, 8]);
});

test('different seeds usually give different orders', () => {
  const a = Array.from({ length: 10 }, (_, i) => i);
  const seen = new Set();
  for (let s = 1; s <= 5; s++) seen.add(core.shuffle(a, core.makeRng(s)).join(','));
  assert.ok(seen.size >= 4);
});

test('sample returns n distinct items', () => {
  const r = core.sample(['a', 'b', 'c', 'd', 'e'], 3, core.makeRng(7));
  assert.strictEqual(r.length, 3);
  assert.strictEqual(new Set(r).size, 3);
  assert.strictEqual(core.sample(['a'], 3, core.makeRng(1)).length, 1);
});

function memStorage() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } };
}

test('awardStars keeps the maximum', () => {
  const st = core.createStore(memStorage());
  st.awardStars(2, 3);
  const p = st.awardStars(2, 1);
  assert.strictEqual(p.stars[2], 3);
  assert.strictEqual(st.load().stars[2], 3);
});

test('unlock rule', () => {
  const p = { stars: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  assert.ok(core.isUnlocked(p, 0));
  assert.ok(!core.isUnlocked(p, 1));
  p.stars[0] = 1;
  assert.ok(core.isUnlocked(p, 1));
});

test('store survives throwing storage', () => {
  const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  const st = core.createStore(bad);
  assert.deepStrictEqual(st.load().stars, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  assert.doesNotThrow(() => st.awardStars(0, 2));
  assert.strictEqual(st.load().stars[0], 2);
  const st2 = core.createStore(null);
  assert.strictEqual(st2.load().stars.length, 10);
});

test('store ignores corrupt saved data', () => {
  const s = memStorage();
  s.setItem('arya-oyun-v1', '{not json');
  assert.strictEqual(core.createStore(s).load().stars.length, 10);
});

test('encode/decode round trip', () => {
  const p = { stars: [3, 2, 1, 3, 0, 0, 0, 0, 0, 0] };
  const code = core.encodeProgress(p);
  assert.match(code, /^ARYA-/);
  assert.deepStrictEqual(core.decodeProgress(code), p);
  assert.deepStrictEqual(core.decodeProgress(code.toLowerCase().replace(/-/g, ' ')), p);
});

test('decode rejects garbage', () => {
  assert.strictEqual(core.decodeProgress('xx!'), null);
  assert.strictEqual(core.decodeProgress(''), null);
  const code = core.encodeProgress({ stars: [3, 2, 1, 3, 0, 0, 0, 0, 0, 0] });
  const tampered = code.replace(/3/, '1');
  assert.strictEqual(core.decodeProgress(tampered), null);
  assert.strictEqual(core.decodeProgress('ARYA-9999-9999-99-0'), null);
});

test('decode rejects every single-digit typo', () => {
  const p = { stars: [3, 2, 1, 3, 2, 1, 0, 3, 1, 2] };
  const digits = core.encodeProgress(p).replace(/[^0-9]/g, '');
  for (let i = 0; i < 10; i++) for (let v = 0; v <= 3; v++) {
    if (v === +digits[i]) continue;
    const t = digits.slice(0, i) + v + digits.slice(i + 1);
    const code = 'ARYA' + t;
    assert.strictEqual(core.decodeProgress(code), null, 'typo at ' + i + ' -> ' + v + ' accepted');
  }
});

test('merge keeps the higher stars per episode', () => {
  const s = memStorage();
  const st = core.createStore(s);
  st.save({ stars: [3, 3, 2, 0, 0, 0, 0, 0, 0, 0] });
  const p = st.merge({ stars: [1, 2, 3, 1, 0, 0, 0, 0, 0, 0] });
  assert.deepStrictEqual(p.stars, [3, 3, 3, 1, 0, 0, 0, 0, 0, 0]);
  assert.deepStrictEqual(core.createStore(s).load().stars, [3, 3, 3, 1, 0, 0, 0, 0, 0, 0]);
});

test('starsFor maps mistakes to stars', () => {
  assert.strictEqual(core.starsFor(0), 3);
  assert.strictEqual(core.starsFor(2), 3);
  assert.strictEqual(core.starsFor(3), 2);
  assert.strictEqual(core.starsFor(6), 2);
  assert.strictEqual(core.starsFor(7), 1);
});

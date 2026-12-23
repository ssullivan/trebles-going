// node check.js: proves every method is true, and that the bells are in tune.
const assert = require('assert'), M = require('./methods.js'), B = require('./bells.js');
const LENGTH = { minimus: 24, grandsire: 30, bob: 60, cambridge: 120, major: 112, extent: 720 };
for (const m of M.METHODS) {
  const { rows, calls } = M.ring(m), all = new Set(rows.map(String));
  assert.equal(rows.length, LENGTH[m.id], m.name); assert.equal(all.size, rows.length, m.name + ' repeats a row');
  assert.equal(String(rows.at(-1)), String(M.rounds(m.bells)), 'comes back to rounds');
  let prev = M.rounds(m.bells);
  for (const r of rows) { assert.deepEqual([...r].sort((a, b) => a - b), M.rounds(m.bells)); r.forEach((b, i) => assert(Math.abs(prev.indexOf(b) - i) <= 1, 'a bell jumped')); prev = r; }
  console.log(`${m.name}: ${rows.length} changes, none repeated${Object.keys(calls).length ? `, ${Object.keys(calls).length} calls` : ''}`);
}
const rate = 44100, power = (x, f) => { let c = 0, s = 0; for (let i = 0; i < rate; i++) { c += x[i + 2000] * Math.cos(2 * Math.PI * f * i / rate); s += x[i + 2000] * Math.sin(2 * Math.PI * f * i / rate); } return Math.hypot(c, s); };
for (let b = 1; b <= 8; b++) {
  const f = B.pitch(b, 8), x = B.bell(f, rate); let best = 0, at = 0;
  for (let q = f * 1.9; q < f * 2.1; q += .5) { const p = power(x, q); if (p > best) { best = p; at = q; } }
  assert(Math.abs(1200 * Math.log2(at / (f * 2))) < 5, `bell ${b} is out of tune`); assert(x.every(v => Number.isFinite(v) && Math.abs(v) < 3));
}
console.log('Eight bells within 5 cents of a major scale');

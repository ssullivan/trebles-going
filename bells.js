// A church bell as a sum of partials. The note you name is the "strike", an octave below the loud nominal.
(function (root) {
'use strict';
// [ratio to the strike note, loudness, seconds to die away]
const PARTIALS = [[.5, .30, 5.5], [1, .42, 2.8], [1.2, .40, 2.6], [1.5, .14, 1.6], [2, .55, 1.7], [2.5, .16, .9], [2.67, .14, .8], [3, .24, .8], [4.2, .16, .45], [5.4, .10, .3], [6.8, .06, .2]];
const SCALE = [0, 2, 4, 5, 7, 9, 11, 12], TENOR = 261.63;
// Bell 1, the treble, is the highest; the biggest bell, the tenor, is the key note.
const pitch = (bell, bells) => TENOR * Math.pow(2, SCALE[bells - bell] / 12);
function bell(freq, rate, seconds = 5) {
  const out = new Float32Array(Math.floor(rate * seconds));
  for (const [ratio, loud, life] of PARTIALS) for (const [bend, part] of [[1, .7], [1.0012, .3]]) {      // two close tones give the slow waver
    const w = 2 * Math.PI * freq * ratio * bend / rate, c = 2 * Math.cos(w), k = Math.exp(-6.9 / (life * rate) * Math.pow(freq / 400, .35));
    let a = 0, b = -Math.sin(w), env = loud * part;
    for (let i = 0; i < out.length; i++) { out[i] += a * env; const n = c * a - b; b = a; a = n; env *= k; }
  }
  const soft = Math.floor(rate * .0025), tail = Math.floor(rate * .3);
  for (let i = 0; i < soft; i++) out[i] *= i / soft;
  for (let i = 0; i < tail; i++) out[out.length - 1 - i] *= i / tail;
  return out;
}
const api = { bell, pitch };
if (typeof module !== 'undefined') module.exports = api; else root.Bells = api;
})(this);

// Change ringing as permutations. No DOM.
(function (root) {
'use strict';
// Place notation: each step names the places that stand still, and everyone else swaps with a neighbour.
// "-" means everyone swaps. A part before or after a comma runs forwards, then back again.
const METHODS = [
  { id: 'minimus', name: 'Plain Bob Minimus', bells: 4, pn: '-14-14,12', about: 'Four bells, and every order they can be rung in. Start here if you want to take a rope.' },
  { id: 'grandsire', name: 'Grandsire Doubles', bells: 5, pn: '3,1.5.1.5.1', about: 'Five bells changing places and usually a sixth keeping time behind. Here it is without the sixth. Rung since the 1600s.' },
  { id: 'bob', name: 'Plain Bob Minor', bells: 6, pn: '-16-16-16,12', about: 'The classic on six bells. Follow bell 1: it walks out to the back and home again, over and over.' },
  { id: 'cambridge', name: 'Cambridge Surprise Minor', bells: 6, pn: '-36-14-12-36-14-56,12', about: 'Much knottier. Even bell 1 doubles back on itself, and the others hardly walk straight at all.' },
  { id: 'major', name: 'Plain Bob Major', bells: 8, pn: '-18-18-18-18,12', about: 'The same idea as Plain Bob Minor with eight bells and a much bigger noise.' },
  { id: 'extent', name: 'All 720 changes', bells: 6, pn: '-16-16-16,12', calls: 'ppppbppppbpppbppppbpppbppppsppppbpppbppppbpppbppppbppppbbsbb', about: 'Every possible order of six bells, once each, using Plain Bob with extra swaps called along the way.' },
];
const CALL = { b: '14', s: '1234' };       // a bob or a single replaces the last step of a lead

const rounds = n => Array.from({ length: n }, (_, i) => i + 1);
function steps(pn) {
  return pn.split(',').flatMap(part => { const t = part.match(/-|[^.\-]+/g); return t.concat(t.slice(0, -1).reverse()); });
}
function change(row, step) {
  const still = step === '-' ? [] : [...step].map(Number), out = row.slice();
  for (let i = 0; i < row.length - 1; i++) if (!still.includes(i + 1)) { out[i] = row[i + 1]; out[i + 1] = row[i]; i++; }
  return out;
}
// Every row from the first change until the bells come back into rounds.
function ring(m) {
  const lead = steps(m.pn), home = rounds(m.bells).join(), rows = [], calls = {};
  let row = rounds(m.bells), n = 0;
  do {
    const c = m.calls ? m.calls[n] : 'p';
    lead.forEach((s, i) => {
      const last = i === lead.length - 1;
      if (last && CALL[c]) { s = CALL[c]; calls[rows.length - 1] = c === 'b' ? 'Bob!' : 'Single!'; }   // called just before it happens
      row = change(row, s); rows.push(row);
    });
    n++;
  } while (row.join() !== home && n < 200);
  return { rows, calls, lead: lead.length };
}
const api = { METHODS, CALL, steps, change, ring, rounds };
if (typeof module !== 'undefined') module.exports = api; else root.Methods = api;
})(this);

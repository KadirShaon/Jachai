import assert from 'node:assert/strict';
import { demandScore, weightedIntent, pct } from './score.js';

const chips = { goal: 500, deposits: 412, likes: 900, comments: 120, votes: 125 };
assert.equal(weightedIntent(chips), 10125);
assert.equal(demandScore(chips), 81); // matches the deck's sample screen
assert.equal(demandScore({ goal: 10, deposits: 999 }), 100);
assert.equal(demandScore({ goal: 10 }), 0);
assert.equal(pct(600, 500), 100);
console.log('score checks passed');

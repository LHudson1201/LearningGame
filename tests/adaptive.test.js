import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as A from '../app/js/adaptive.js';
import { makeRng } from '../app/js/util.js';

test('levels come from the rating', () => {
  assert.equal(A.levelOf(1.0), 1);
  assert.equal(A.levelOf(2.99), 2);
  assert.equal(A.levelOf(9), 5);
  assert.equal(A.levelOf(-3), 1);
});

test('right answers move up, misses move down more', () => {
  assert.ok(A.update(2, 'first') > 2);
  assert.ok(A.update(2, 'miss') < 2);
  assert.ok(2 - A.update(2, 'miss') > A.update(2, 'first') - 2);
  assert.ok(A.update(2, 'second') > 2 && A.update(2, 'second') < A.update(2, 'first'));
  assert.equal(A.update(5.99, 'first'), A.MAX);
  assert.equal(A.update(1, 'miss'), A.MIN);
});

test('review questions only count when missed', () => {
  assert.equal(A.update(3, 'first', { review: true }), 3);
  assert.ok(A.update(3, 'miss', { review: true }) < 3);
});

test('a strong player climbs to level 5, a struggling one drops to level 1', () => {
  let r = A.START;
  for (let i = 0; i < 40; i++) r = A.update(r, 'first');
  assert.equal(A.levelOf(r), 5);
  for (let i = 0; i < 10; i++) r = A.update(r, 'miss');
  assert.equal(A.levelOf(r), 1);
});

test('rating settles where a player answers about 75% right first try', () => {
  // Simulated player: chance of first-try success falls as level rises past their ability (3).
  const rng = makeRng(7);
  const ability = 3;
  let r = A.START;
  let right = 0;
  let n = 0;
  for (let i = 0; i < 4000; i++) {
    const lvl = A.levelOf(r);
    const p = 1 / (1 + Math.exp((lvl - ability - 0.4) * 1.6));
    const ok = rng() < p;
    r = A.update(r, ok ? 'first' : 'miss');
    if (i > 500) { n += 1; if (ok) right += 1; }
  }
  const acc = right / n;
  assert.ok(acc > 0.68 && acc < 0.82, `accuracy ${acc}`);
});

test('pickLevel gives some review below the current level, never below 1', () => {
  const rng = makeRng(3);
  let review = 0;
  for (let i = 0; i < 1000; i++) {
    const { level, review: rv } = A.pickLevel(3.5, rng);
    if (rv) { review += 1; assert.equal(level, 2); } else assert.equal(level, 3);
  }
  assert.ok(review > 120 && review < 280, `review ${review}`);
  for (let i = 0; i < 100; i++) assert.deepEqual(A.pickLevel(1.2, rng), { level: 1, review: false });
});

test('grade suggestions need enough evidence', () => {
  assert.equal(A.gradeSuggestion(5.5, Array(10).fill(true)), null);
  assert.equal(A.gradeSuggestion(5.5, Array(20).fill(true)), 'up');
  assert.equal(A.gradeSuggestion(1.1, Array(20).fill(false)), 'down');
  assert.equal(A.gradeSuggestion(3, Array(20).fill(true)), null);
});

// Small helpers shared by the game. No dependencies.

/** Seeded random number generator (mulberry32). Returns a function giving floats in [0, 1). */
export function makeRng(seed = Date.now()) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const randInt = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sample = (rng, arr, n) => shuffle(rng, arr).slice(0, n);

export const GRADES = ['PK', 'K', '1', '2', '3', '4', '5'];
export const GRADE_LABEL = { PK: 'Pre-K', K: 'Kindergarten', 1: '1st grade', 2: '2nd grade', 3: '3rd grade', 4: '4th grade', 5: '5th grade' };
export const gradeCode = (g) => (g === 'PK' || g === 'K' ? g : `G${g}`);
export const isEarly = (g) => g === 'PK' || g === 'K';
export const readsAloudByDefault = (g) => ['PK', 'K', '1', '2'].includes(g);
/** Number of answer choices for a grade: 3 for Pre-K and K, 4 otherwise. */
export const choiceCount = (g) => (isEarly(g) ? 3 : 4);
/** Questions per round by age band (shorter rounds for younger kids). */
export const roundLength = (g) => (isEarly(g) ? 5 : ['1', '2'].includes(g) ? 8 : 10);

const norm = (c) => (typeof c === 'object' ? c : { text: String(c) });

/**
 * Build shuffled choices from a correct answer and candidate distractors.
 * Duplicates (by text) are dropped; the first n-1 unique distractors are used.
 */
export function buildChoices(rng, correct, distractors, n) {
  const right = norm(correct);
  const seen = new Set([right.text]);
  const others = [];
  for (const d of distractors.map(norm)) {
    if (others.length >= n - 1) break;
    if (d.text && !seen.has(d.text)) {
      seen.add(d.text);
      others.push(d);
    }
  }
  const all = shuffle(rng, [right, ...others]);
  return { choices: all, answer: all.indexOf(right) };
}

// ---- fractions
export const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export function fracText(n, d, simplify = false) {
  if (simplify) {
    const g = gcd(n, d);
    n /= g;
    d /= g;
  }
  if (d === 1) return String(n);
  return `${n}/${d}`;
}
/** Numeric value of "3/4", "2", "0.45". */
export function textValue(t) {
  const s = String(t).replace(/[^0-9./-]/g, '');
  if (s.includes('/')) {
    const [n, d] = s.split('/').map(Number);
    return n / d;
  }
  return Number(s);
}

/** Format hundredths as a decimal string without trailing zeros: 250 -> "2.5". */
export function hundredths(x) {
  return (x / 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

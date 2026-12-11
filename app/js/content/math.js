// Math questions, generated fresh each time, for Pre-K to grade 5 at levels 1-5.
// Follows docs/math.md: CCSS critical areas per grade, wrong answers tied to common mistakes.
import { randInt, pick, buildChoices, choiceCount, gradeCode, fracText, textValue, hundredths, gcd, shuffle } from '../util.js';

const THINGS = [
  ['🚀', 'rocket', 'rockets'], ['⭐', 'star', 'stars'], ['🪐', 'planet', 'planets'], ['🌙', 'moon', 'moons'],
  ['👽', 'alien', 'aliens'], ['🛸', 'spaceship', 'spaceships'], ['🍎', 'apple', 'apples'], ['🐶', 'puppy', 'puppies'],
  ['🐟', 'fish', 'fish'], ['🌸', 'flower', 'flowers'], ['🦆', 'duck', 'ducks'], ['🍪', 'cookie', 'cookies'],
];
const SHAPES = [['⚪', 'circle'], ['🔺', 'triangle'], ['🟦', 'square'], ['⭐', 'star'], ['❤️', 'heart']];
const SHAPE_HINT = {
  circle: 'A circle is round, with no corners.', triangle: 'A triangle has 3 sides and 3 corners.',
  square: 'A square has 4 sides that are all the same length.', star: 'A star has 5 points.', heart: 'A heart looks like a valentine.',
};
const nameFor = (t, n) => (n === 1 ? t[1] : t[2]);

/** Number choices: misconception candidates first, then nearby numbers. */
function numQ(c, correct, cands, fmt = String, min = 0) {
  const n = choiceCount(c.grade);
  const pool = [];
  for (const x of cands) if (Number.isFinite(x) && x >= min && x !== correct && !pool.includes(x)) pool.push(x);
  for (let k = 1; pool.length < n + 2; k++) {
    for (const x of [correct + k, correct - k]) if (x >= min && x !== correct && !pool.includes(x)) pool.push(x);
  }
  return buildChoices(c.rng, fmt(correct), pool.map(fmt), n);
}
/** Text choices whose numeric value must differ from the answer (so no "equivalent" second right answer). */
function valueQ(c, correct, cands, n = choiceCount(c.grade)) {
  const seen = [textValue(correct)];
  const ok = [];
  for (const t of cands) {
    const x = textValue(t);
    if (Number.isFinite(x) && !seen.some((y) => Math.abs(x - y) < 1e-9)) { seen.push(x); ok.push(t); }
  }
  return buildChoices(c.rng, correct, ok, n);
}
const eq = (text) => ({ type: 'big', text });

// ---------- Pre-K and K
function countQ(c, lo, hi) {
  const n = randInt(c.rng, lo, hi);
  const t = pick(c.rng, THINGS);
  return {
    skill: `COUNT_TO_${hi}`, prompt: `How many ${t[2]}?`, say: `How many ${t[2]}? Count them!`,
    visual: { type: 'emoji', items: Array(n).fill(t[0]), label: t[1] },
    ...numQ(c, n, [n + 1, n - 1, n + 2], String, 1),
    hint: 'Touch each one as you count: 1, 2, 3…', explain: `There ${n === 1 ? 'is' : 'are'} ${n} ${nameFor(t, n)}.`,
  };
}
function shapeQ(c) {
  const [target, ...rest] = shuffle(c.rng, SHAPES);
  const { choices, answer } = buildChoices(c.rng, { text: target[1], emoji: target[0] },
    rest.map(([e, t]) => ({ text: t, emoji: e })), 3);
  return {
    skill: 'SHAPES', prompt: `Which one is a ${target[1]}?`, choiceStyle: 'picture', choices, answer,
    hint: SHAPE_HINT[target[1]], explain: `This is a ${target[1]}. ${SHAPE_HINT[target[1]]}`,
  };
}
function compareGroupsQ(c) {
  const t = pick(c.rng, THINGS);
  const a = randInt(c.rng, 1, 5);
  const b = a + randInt(c.rng, 2, 4);
  const more = { text: `${b} ${t[2]}`, emoji: t[0].repeat(b) };
  const fewer = { text: `${a} ${nameFor(t, a)}`, emoji: t[0].repeat(a) };
  const { choices, answer } = buildChoices(c.rng, more, [fewer], 2);
  return {
    skill: 'COMPARE_GROUPS', prompt: 'Which group has more?', choiceStyle: 'picture', choices, answer,
    hint: 'Count each group. The bigger number has more.', explain: `${b} is more than ${a}.`,
  };
}
function pictureAddQ(c, max, symbols) {
  const a = randInt(c.rng, 1, max - 1);
  const b = randInt(c.rng, 1, max - a);
  const t = pick(c.rng, THINGS);
  return {
    skill: `ADD_WITHIN_${max}`,
    prompt: symbols ? `${a} + ${b} = ?` : `${a} ${nameFor(t, a)} and ${b} more. How many in all?`,
    visual: { type: 'groups', groups: [a, b], emoji: t[0], op: '+' },
    ...numQ(c, a + b, [a + b + 1, a + b - 1, a, b], String, 1),
    hint: `Count all the ${t[2]} together.`, explain: `${a} and ${b} make ${a + b}.`,
  };
}
function pictureSubQ(c, max) {
  const a = randInt(c.rng, 2, max);
  const b = randInt(c.rng, 1, a - 1);
  return {
    skill: `SUBTRACT_WITHIN_${max}`, prompt: `There are ${a} rockets. ${b} blast off. How many are left?`,
    visual: { type: 'takeaway', total: a, gone: b, emoji: '🚀' },
    ...numQ(c, a - b, [a + b, a - b + 1, a - b - 1, b], String, 0),
    hint: 'Cover the ones that left, then count the rest.', explain: `${a} take away ${b} is ${a - b}.`,
  };
}
function biggestNumberQ(c, max) {
  const set = new Set();
  while (set.size < choiceCount(c.grade)) set.add(randInt(c.rng, 0, max));
  const arr = [...set];
  const top = Math.max(...arr);
  const { choices, answer } = buildChoices(c.rng, String(top), arr.filter((x) => x !== top).map(String), arr.length);
  return {
    skill: 'COMPARE_NUMBERS', prompt: 'Which number is the biggest?', choices, answer,
    hint: 'Which number comes last when you count?', explain: `${top} is the biggest.`,
  };
}
function nextNumberQ(c, max) {
  const x = randInt(c.rng, 1, max - 1);
  return {
    skill: 'COUNT_FORWARD', prompt: `What number comes right after ${x}?`,
    ...numQ(c, x + 1, [x - 1, x + 2, x]),
    hint: `Count up: …, ${x}, ?`, explain: `After ${x} comes ${x + 1}.`,
  };
}
function makeTenQ(c) {
  const a = randInt(c.rng, 1, 9);
  return {
    skill: 'MAKE_TEN', prompt: `${a} + ? = 10`, visual: { type: 'tenframe', filled: a },
    ...numQ(c, 10 - a, [10 - a + 1, 10 - a - 1, a, 10]),
    hint: 'Count the empty boxes in the ten-frame.', explain: `${a} and ${10 - a} make 10.`,
  };
}

// ---------- Grades 1-2
function factQ(c, op, max) {
  const r = c.rng;
  if (op === '+') {
    const a = randInt(r, 0, max);
    const b = randInt(r, 0, max - a);
    const s = a + b;
    return {
      skill: `ADD_WITHIN_${max}`, prompt: `${a} + ${b} = ?`, visual: eq(`${a} + ${b} = ?`),
      ...numQ(c, s, [s + 1, s - 1, Math.abs(a - b), s + 2]),
      hint: `Start at ${Math.max(a, b)} and count on ${Math.min(a, b)}.`, explain: `${a} + ${b} = ${s}.`,
    };
  }
  const a = randInt(r, 1, max);
  const b = randInt(r, 0, a);
  const d = a - b;
  return {
    skill: `SUBTRACT_WITHIN_${max}`, prompt: `${a} − ${b} = ?`, visual: eq(`${a} − ${b} = ?`),
    ...numQ(c, d, [a + b, d + 1, d - 1, b]),
    hint: `Start at ${b} and count up to ${a}. How many jumps?`, explain: `${a} − ${b} = ${d}.`,
  };
}
function missingAddendQ(c, max) {
  const a = randInt(c.rng, 1, max - 1);
  const total = randInt(c.rng, a + 1, max);
  const m = total - a;
  return {
    skill: 'MISSING_ADDEND', prompt: `${a} + ? = ${total}`, visual: eq(`${a} + ? = ${total}`),
    ...numQ(c, m, [total + a, m + 1, m - 1, total]),
    hint: `Count up from ${a} to ${total}.`, explain: `${a} + ${m} = ${total}.`,
  };
}
function tenMoreQ(c) {
  const x = randInt(c.rng, 10, 89);
  const more = c.rng() < 0.5;
  const ans = more ? x + 10 : x - 10;
  return {
    skill: 'TEN_MORE_LESS', prompt: `What is 10 ${more ? 'more' : 'less'} than ${x}?`,
    ...numQ(c, ans, [more ? x + 1 : x - 1, more ? x - 10 : x + 10, more ? x + 11 : x - 11]),
    hint: 'Only the tens digit changes.', explain: `10 ${more ? 'more' : 'less'} than ${x} is ${ans}.`,
  };
}
function twoDigitPlusQ(c) {
  const r = c.rng;
  let a; let b;
  if (r() < 0.5) {
    a = randInt(r, 1, 8) * 10 + randInt(r, 0, 5);
    b = randInt(r, 1, 9 - (a % 10));
  } else {
    a = randInt(r, 1, 5) * 10;
    b = randInt(r, 1, 4) * 10;
  }
  const s = a + b;
  return {
    skill: 'ADD_WITHIN_100', prompt: `${a} + ${b} = ?`, visual: eq(`${a} + ${b} = ?`),
    ...numQ(c, s, [b < 10 ? a + b * 10 : s + 1, s + 10, s - 10, s + 1]),
    hint: 'Add the ones to the ones and the tens to the tens.', explain: `${a} + ${b} = ${s}.`,
  };
}
function twoDigitQ(c, regroup) {
  const r = c.rng;
  const add = r() < 0.5;
  for (;;) {
    const a = randInt(r, 10, 99);
    const b = randInt(r, 10, 99);
    if (add) {
      const carries = (a % 10) + (b % 10) >= 10;
      if (carries !== regroup || a + b > 99) continue;
      const s = a + b;
      return {
        skill: regroup ? 'ADD_REGROUP_100' : 'ADD_100', prompt: `${a} + ${b} = ?`, visual: eq(`${a} + ${b} = ?`),
        ...numQ(c, s, [regroup ? s - 10 : s + 10, s + 1, s - 1, s + 10]),
        hint: regroup ? 'Add the ones. If you get 10 or more, make a new ten.' : 'Add ones, then tens.',
        explain: `${a} + ${b} = ${s}.`,
      };
    }
    const [big, small] = a > b ? [a, b] : [b, a];
    if (big === small) continue;
    const borrows = big % 10 < small % 10;
    if (borrows !== regroup) continue;
    const d = big - small;
    const wrong = (Math.floor(big / 10) - Math.floor(small / 10)) * 10 + Math.abs((big % 10) - (small % 10));
    return {
      skill: regroup ? 'SUBTRACT_REGROUP_100' : 'SUBTRACT_100', prompt: `${big} − ${small} = ?`, visual: eq(`${big} − ${small} = ?`),
      ...numQ(c, d, [wrong, d + 10, d - 10, d + 1]),
      hint: regroup ? `You can't take ${small % 10} from ${big % 10}, so trade a ten for 10 ones.` : 'Subtract ones, then tens.',
      explain: `${big} − ${small} = ${d}.`,
    };
  }
}
function placeValueQ(c) {
  const r = c.rng;
  if (r() < 0.5) {
    const h = randInt(r, 1, 9); const t = randInt(r, 0, 9); const o = randInt(r, 1, 9);
    const n = h * 100 + t * 10 + o;
    return {
      skill: 'PLACE_VALUE_1000', prompt: `What number has ${h} hundreds, ${t} tens, and ${o} ones?`,
      ...numQ(c, n, [o * 100 + t * 10 + h, h * 100 + o * 10 + t, h * 10 + t + o, n + 100]),
      hint: 'Hundreds go first, then tens, then ones.', explain: `${h} hundreds, ${t} tens, ${o} ones is ${n}.`,
    };
  }
  for (;;) {
    const n = randInt(r, 100, 999);
    const digits = String(n).split('');
    const pos = randInt(r, 0, 2);
    const d = Number(digits[pos]);
    if (d === 0 || digits.filter((x) => x === digits[pos]).length > 1) continue;
    const val = d * 10 ** (2 - pos);
    return {
      skill: 'DIGIT_VALUE', prompt: `In ${n}, what is the value of the ${d}?`,
      ...numQ(c, val, [d, d * 10, d * 100, d * 1000]),
      hint: 'Is the digit in the hundreds, tens, or ones place?', explain: `The ${d} in ${n} means ${val}.`,
    };
  }
}
function moneyQ(c) {
  const r = c.rng;
  for (;;) {
    const q = randInt(r, 0, 3); const d = randInt(r, 0, 4); const n = randInt(r, 0, 3); const p = randInt(r, 0, 4);
    const kinds = [q, d, n, p].filter(Boolean).length;
    const total = q * 25 + d * 10 + n * 5 + p;
    if (kinds < 2 || total >= 100) continue;
    const parts = [];
    if (q) parts.push(`${q} quarter${q > 1 ? 's' : ''}`);
    if (d) parts.push(`${d} dime${d > 1 ? 's' : ''}`);
    if (n) parts.push(`${n} nickel${n > 1 ? 's' : ''}`);
    if (p) parts.push(`${p} penn${p > 1 ? 'ies' : 'y'}`);
    const swapped = q * 25 + d * 5 + n * 10 + p;
    return {
      skill: 'MONEY', prompt: `How much money is ${parts.join(', ')}?`,
      visual: { type: 'coins', coins: { quarter: q, dime: d, nickel: n, penny: p } },
      ...numQ(c, total, [swapped, q + d + n + p, total + 5, total - 5, total + 10], (x) => `${x}¢`),
      hint: 'Quarter = 25¢, dime = 10¢, nickel = 5¢, penny = 1¢. Start with the biggest coins.',
      explain: `That's ${total}¢.`,
    };
  }
}

// ---------- Grades 3-5
function multQ(c, factors) {
  const a = pick(c.rng, factors);
  const b = randInt(c.rng, 1, 10);
  const p = a * b;
  const story = c.rng() < 0.3;
  return {
    skill: 'MULTIPLY_FACTS', prompt: story ? `${b} rockets each carry ${a} astronauts. How many astronauts in all?` : `${a} × ${b} = ?`,
    visual: story ? undefined : eq(`${a} × ${b} = ?`),
    ...numQ(c, p, [a * (b + 1), a * (b - 1), a + b, (a + 1) * b]),
    hint: `Think of ${b} groups of ${a}. Skip count by ${a}.`, explain: `${a} × ${b} = ${p}.`,
  };
}
function divQ(c) {
  const a = randInt(c.rng, 2, 10);
  const b = randInt(c.rng, 1, 10);
  return {
    skill: 'DIVIDE_FACTS', prompt: `${a * b} ÷ ${a} = ?`, visual: eq(`${a * b} ÷ ${a} = ?`),
    ...numQ(c, b, [b + 1, b - 1, a * b - a, a]),
    hint: `What times ${a} makes ${a * b}?`, explain: `${a} × ${b} = ${a * b}, so ${a * b} ÷ ${a} = ${b}.`,
  };
}
function compareFracQ(c) {
  const r = c.rng;
  if (r() < 0.5) {
    const [d1, d2] = shuffle(r, [2, 3, 4, 6, 8]).slice(0, 2);
    const big = `1/${Math.min(d1, d2)}`;
    const { choices, answer } = buildChoices(r, big, [`1/${Math.max(d1, d2)}`, 'They are the same'], 3);
    return {
      skill: 'COMPARE_UNIT_FRACTIONS', prompt: `Which is bigger: 1/${d1} or 1/${d2}?`, choices, answer,
      hint: 'If you cut a pizza into more pieces, is each piece bigger or smaller?',
      explain: `${big} is bigger. Fewer pieces means each piece is bigger.`,
    };
  }
  const d = pick(r, [4, 6, 8]);
  const [a, b] = shuffle(r, [1, 2, 3, 4, 5, 6, 7].filter((x) => x < d)).slice(0, 2);
  const big = `${Math.max(a, b)}/${d}`;
  const { choices, answer } = buildChoices(r, big, [`${Math.min(a, b)}/${d}`, 'They are the same'], 3);
  return {
    skill: 'COMPARE_SAME_DENOMINATOR', prompt: `Which is bigger: ${a}/${d} or ${b}/${d}?`, choices, answer,
    hint: 'The pieces are the same size. Which has more pieces?', explain: `${big} has more of the same-size pieces.`,
  };
}
function shadedFracQ(c) {
  const d = pick(c.rng, [2, 3, 4, 6, 8]);
  const n = randInt(c.rng, 1, d - 1);
  const correct = `${n}/${d}`;
  return {
    skill: 'FRACTION_OF_SHAPE', prompt: 'What fraction of the squares are blue?', visual: { type: 'squares', shaded: n, total: d },
    ...buildChoices(c.rng, correct, [`${d - n}/${d}`, `${n}/${d - n}`, `${d}/${n}`, `${n}/${d + 1}`, `${n + 1}/${d}`], 4),
    hint: 'Bottom number: how many squares in all. Top number: how many are blue.',
    explain: `${n} of the ${d} squares are blue, so it's ${correct}.`,
  };
}
function areaQ(c) {
  const l = randInt(c.rng, 2, 7);
  const w = randInt(c.rng, 2, 6);
  return {
    skill: 'AREA', prompt: `A space garden is ${l} units long and ${w} units wide. What is its area?`,
    visual: { type: 'grid', cols: l, rows: w },
    ...numQ(c, l * w, [2 * (l + w), l + w, l * w + l], (x) => `${x} square units`, 1),
    hint: 'Area = how many squares cover it. Try rows × columns.',
    explain: `${l} × ${w} = ${l * w} square units. (Perimeter would be the distance around: ${2 * (l + w)}.)`,
  };
}
function roundQ(c, places) {
  const place = pick(c.rng, places);
  const n = place === 10 ? randInt(c.rng, 11, 989) : place === 100 ? randInt(c.rng, 101, 9899) : randInt(c.rng, 1001, 98999);
  const ans = Math.round(n / place) * place;
  const down = Math.floor(n / place) * place;
  const other = ans === down ? down + place : down;
  return {
    skill: `ROUND_TO_${place}`, prompt: `Round ${n.toLocaleString('en-US')} to the nearest ${place.toLocaleString('en-US')}.`,
    ...numQ(c, ans, [other, ans + place, ans - place], (x) => x.toLocaleString('en-US')),
    hint: `Look at the digit to the right of the ${place}s place. 5 or more rounds up.`,
    explain: `${n.toLocaleString('en-US')} rounds to ${ans.toLocaleString('en-US')}.`,
  };
}
function mult2x1Q(c) {
  const a = randInt(c.rng, 12, 98);
  const b = randInt(c.rng, 3, 9);
  const p = a * b;
  const noCarry = Math.floor(a / 10) * b * 10 + ((a % 10) * b) % 10;
  return {
    skill: 'MULTIPLY_2X1', prompt: `${a} × ${b} = ?`, visual: eq(`${a} × ${b} = ?`),
    ...numQ(c, p, [noCarry, p + 10, a * (b - 1), p - 10]),
    hint: `Break ${a} into tens and ones: ${Math.floor(a / 10) * 10} × ${b} plus ${a % 10} × ${b}.`,
    explain: `${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b} and ${a % 10} × ${b} = ${(a % 10) * b}. Together: ${p}.`,
  };
}
function digitValueQ(c) {
  for (;;) {
    const n = randInt(c.rng, 10000, 999999);
    const s = String(n);
    const pos = randInt(c.rng, 0, s.length - 1);
    const d = Number(s[pos]);
    if (d === 0 || s.split(s[pos]).length > 2) continue;
    const exp = s.length - 1 - pos;
    const val = d * 10 ** exp;
    const fmt = (x) => x.toLocaleString('en-US');
    return {
      skill: 'PLACE_VALUE_MILLION', prompt: `What is the value of the ${d} in ${fmt(n)}?`,
      ...numQ(c, val, [d * 10 ** (exp + 1), d * 10 ** Math.max(exp - 1, 0), d * 10 ** (exp + 2), d], fmt),
      hint: 'Name the place: ones, tens, hundreds, thousands, ten thousands, hundred thousands.',
      explain: `The ${d} is worth ${fmt(val)}.`,
    };
  }
}
const BASES = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]];
function equivFracQ(c) {
  const [a, b] = pick(c.rng, BASES);
  const k = randInt(c.rng, 2, 4);
  if (c.rng() < 0.5) {
    return {
      skill: 'EQUIVALENT_FRACTIONS', prompt: `${a}/${b} = ?/${b * k}`, visual: eq(`${a}/${b} = ?/${b * k}`),
      ...numQ(c, a * k, [a + (b * k - b), b * k - a * k, a * k + 1, a], String, 1),
      hint: `${b} times what makes ${b * k}? Do the same to the top.`, explain: `${a}/${b} = ${a * k}/${b * k} (multiply top and bottom by ${k}).`,
    };
  }
  const correct = `${a * k}/${b * k}`;
  return {
    skill: 'EQUIVALENT_FRACTIONS', prompt: `Which fraction is equal to ${a}/${b}?`,
    ...valueQ(c, correct, [`${a + k}/${b + k}`, `${a * k}/${b}`, `${a}/${b * k}`, `${b * k}/${a * k}`, `${a * k + 1}/${b * k}`]),
    hint: 'Multiply the top and bottom by the same number.', explain: `${a}/${b} = ${correct}.`,
  };
}
function likeFracQ(c) {
  const d = pick(c.rng, [4, 5, 6, 8, 10, 12]);
  const a = randInt(c.rng, 1, d - 2);
  const b = randInt(c.rng, 1, d - 1 - a);
  const add = c.rng() < 0.6 || a === b;
  const [x, y] = add ? [a, b] : [Math.max(a, b), Math.min(a, b)];
  const num = add ? x + y : x - y;
  const correct = `${num}/${d}`;
  const sym = add ? '+' : '−';
  return {
    skill: add ? 'ADD_LIKE_FRACTIONS' : 'SUBTRACT_LIKE_FRACTIONS', prompt: `${x}/${d} ${sym} ${y}/${d} = ?`, visual: eq(`${x}/${d} ${sym} ${y}/${d} = ?`),
    ...valueQ(c, correct, [add ? `${num}/${2 * d}` : `${num}/0`, `${num + 1}/${d}`, add ? `${Math.abs(x - y)}/${d}` : `${x + y}/${d}`, `${Math.max(num - 1, 1)}/${d}`, `${x}/${d}`, `${num + 2}/${d}`, `${x + y}/${2 * d}`].filter((t) => !t.endsWith('/0'))),
    hint: 'The pieces are the same size, so the bottom number stays the same. Just add or subtract the tops.',
    explain: `${x}/${d} ${sym} ${y}/${d} = ${correct}.`,
  };
}
function compareDecQ(c) {
  const r = c.rng;
  const tenths = randInt(r, 1, 9);
  let hund = randInt(r, 11, 99);
  if (hund % 10 === 0) hund += 1;
  const same = r() < 0.15;
  const left = `0.${tenths}`;
  const right = same ? `0.${tenths}0` : `0.${String(hund).padStart(2, '0')}`;
  const lv = tenths * 10;
  const rv = same ? lv : hund;
  const correct = lv === rv ? 'They are equal' : lv > rv ? left : right;
  const { choices, answer } = buildChoices(r, correct, [left, right, 'They are equal'].filter((t) => t !== correct), 3);
  return {
    skill: 'COMPARE_DECIMALS', prompt: `Which number is greater: ${left} or ${right}?`, choices, answer,
    hint: `Write both with two decimal places: ${(lv / 100).toFixed(2)} and ${(rv / 100).toFixed(2)}.`,
    explain: correct === 'They are equal' ? `${left} and ${right} are the same amount.` : `${correct} is greater. Compare tenths first, then hundredths.`,
  };
}
function factorQ(c) {
  const n = pick(c.rng, [12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48]);
  const facs = [3, 4, 5, 6, 7, 8, 9].filter((f) => n % f === 0);
  const non = [3, 4, 5, 6, 7, 8, 9, 11].filter((f) => n % f !== 0);
  const f = pick(c.rng, facs);
  return {
    skill: 'FACTORS', prompt: `Which number is a factor of ${n}?`,
    ...buildChoices(c.rng, String(f), shuffle(c.rng, non).map(String), 4),
    hint: `A factor divides ${n} with nothing left over.`, explain: `${f} × ${n / f} = ${n}, so ${f} is a factor of ${n}.`,
  };
}
function decimalQ(c) {
  const r = c.rng;
  const add = r() < 0.6;
  let a = randInt(r, 10, 999);
  let b = randInt(r, 10, 999);
  if (!add && b > a) [a, b] = [b, a];
  if (!add && a === b) a += 25;
  const ans = add ? a + b : a - b;
  const sym = add ? '+' : '−';
  const p = `${hundredths(a)} ${sym} ${hundredths(b)} = ?`;
  return {
    skill: add ? 'ADD_DECIMALS' : 'SUBTRACT_DECIMALS', prompt: p, visual: eq(p),
    ...numQ(c, ans, [ans + 10, ans - 10, ans + 100, ans - 1, ans + 1], hundredths, 0),
    hint: 'Line up the decimal points, then add or subtract like whole numbers.', explain: `${hundredths(a)} ${sym} ${hundredths(b)} = ${hundredths(ans)}.`,
  };
}
function mult2x2Q(c) {
  const a = randInt(c.rng, 11, 49);
  const b = randInt(c.rng, 11, 29);
  const p = a * b;
  const forgotZero = a * (b % 10) + a * Math.floor(b / 10);
  return {
    skill: 'MULTIPLY_2X2', prompt: `${a} × ${b} = ?`, visual: eq(`${a} × ${b} = ?`),
    ...numQ(c, p, [forgotZero, p + 10, p - 10, p + 100]),
    hint: `${a} × ${b % 10} plus ${a} × ${Math.floor(b / 10) * 10}.`,
    explain: `${a} × ${b % 10} = ${a * (b % 10)} and ${a} × ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}. Total: ${p}.`,
  };
}
const UNLIKE = [[2, 4], [2, 6], [3, 6], [4, 8], [2, 8], [3, 9], [5, 10], [2, 10]];
function unlikeFracQ(c) {
  for (;;) {
    const [d1, d2] = pick(c.rng, UNLIKE);
    const n1 = randInt(c.rng, 1, d1 - 1);
    const n2 = randInt(c.rng, 1, d2 - 1);
    const num = n1 * (d2 / d1) + n2;
    if (num > d2) continue;
    const correct = fracText(num, d2, true);
    return {
      skill: 'ADD_UNLIKE_FRACTIONS', prompt: `${n1}/${d1} + ${n2}/${d2} = ?`, visual: eq(`${n1}/${d1} + ${n2}/${d2} = ?`),
      ...valueQ(c, correct, [`${n1 + n2}/${d1 + d2}`, `${n1 + n2}/${d2}`, fracText(num + 1, d2, true), fracText(Math.max(num - 1, 1), d2, true), `${n1 + n2}/${d1 * d2}`]),
      hint: `Change ${n1}/${d1} into ${d2}ths first.`, explain: `${n1}/${d1} = ${n1 * (d2 / d1)}/${d2}, and ${n1 * (d2 / d1)}/${d2} + ${n2}/${d2} = ${fracText(num, d2)}${fracText(num, d2) !== correct ? ` = ${correct}` : ''}.`,
    };
  }
}
function fracMultQ(c) {
  const r = c.rng;
  if (r() < 0.6) {
    const d = pick(r, [2, 3, 4, 5, 6, 8]);
    const n = randInt(r, 1, d - 1);
    const whole = d * randInt(r, 2, 6);
    const ans = (whole / d) * n;
    return {
      skill: 'FRACTION_OF_WHOLE', prompt: `What is ${n}/${d} of ${whole}?`,
      ...numQ(c, ans, [whole / d, whole * n, whole - ans, ans + n], String, 1),
      hint: `First find 1/${d} of ${whole}, then take ${n} of those.`, explain: `1/${d} of ${whole} is ${whole / d}, so ${n}/${d} is ${ans}.`,
    };
  }
  const [a, b] = pick(r, BASES);
  const [cc, d] = pick(r, BASES);
  const correct = fracText(a * cc, b * d, true);
  return {
    skill: 'MULTIPLY_FRACTIONS', prompt: `${a}/${b} × ${cc}/${d} = ?`, visual: eq(`${a}/${b} × ${cc}/${d} = ?`),
    ...valueQ(c, correct, [`${a + cc}/${b + d}`, `${a * cc}/${b + d}`, `${a * d}/${b * cc}`, fracText(a * cc + 1, b * d, true), `${a + cc}/${b * d}`, fracText(a * cc, b * d + 1, true)]),
    hint: 'Multiply the tops, then multiply the bottoms.', explain: `${a}×${cc} over ${b}×${d} is ${a * cc}/${b * d}${fracText(a * cc, b * d) !== correct ? ` = ${correct}` : ''}.`,
  };
}
function volumeQ(c) {
  const [l, w, h] = [randInt(c.rng, 2, 6), randInt(c.rng, 2, 6), randInt(c.rng, 2, 6)];
  const v = l * w * h;
  return {
    skill: 'VOLUME', prompt: `A space crate is ${l} cm long, ${w} cm wide, and ${h} cm tall. What is its volume?`,
    ...numQ(c, v, [l + w + h, l * w, 2 * (l * w + w * h + l * h), v + l * w], (x) => `${x} cubic cm`, 1),
    hint: 'Volume = length × width × height.', explain: `${l} × ${w} × ${h} = ${v} cubic cm.`,
  };
}
function orderOpsQ(c) {
  const r = c.rng;
  const a = randInt(r, 2, 9); const b = randInt(r, 2, 9); const k = randInt(r, 2, 6);
  const form = randInt(r, 0, 2);
  let p; let ans; let wrong;
  if (form === 0) { p = `(${a} + ${b}) × ${k}`; ans = (a + b) * k; wrong = a + b * k; }
  else if (form === 1) { p = `${a} + ${b} × ${k}`; ans = a + b * k; wrong = (a + b) * k; }
  else { const big = b + k; p = `${a} × (${big} − ${k})`; ans = a * b; wrong = a * big - k; }
  return {
    skill: 'ORDER_OF_OPERATIONS', prompt: `${p} = ?`, visual: eq(`${p} = ?`),
    ...numQ(c, ans, [wrong, ans + 1, ans - 1, ans + k]),
    hint: 'Parentheses first, then multiply, then add or subtract.', explain: `${p} = ${ans}.`,
  };
}

const coin = (c, p) => c.rng() < p;
const GEN = {
  PK: { 1: (c) => countQ(c, 1, 3), 2: (c) => (coin(c, 0.3) ? shapeQ(c) : countQ(c, 1, 5)), 3: (c) => (coin(c, 0.3) ? shapeQ(c) : countQ(c, 4, 10)), 4: compareGroupsQ, 5: (c) => pictureAddQ(c, 5, false) },
  K: { 1: (c) => countQ(c, 5, 10), 2: (c) => (coin(c, 0.5) ? biggestNumberQ(c, 10) : nextNumberQ(c, 20)), 3: (c) => pictureAddQ(c, 5, true), 4: (c) => pictureSubQ(c, 5), 5: (c) => (coin(c, 0.5) ? makeTenQ(c) : factQ(c, coin(c, 0.5) ? '+' : '-', 10)) },
  1: { 1: (c) => factQ(c, '+', 10), 2: (c) => factQ(c, '-', 10), 3: (c) => factQ(c, coin(c, 0.5) ? '+' : '-', 20), 4: (c) => (coin(c, 0.6) ? missingAddendQ(c, 20) : tenMoreQ(c)), 5: twoDigitPlusQ },
  2: { 1: (c) => factQ(c, coin(c, 0.5) ? '+' : '-', 20), 2: (c) => twoDigitQ(c, false), 3: (c) => twoDigitQ(c, true), 4: placeValueQ, 5: moneyQ },
  3: { 1: (c) => multQ(c, [2, 5, 10]), 2: (c) => multQ(c, [3, 4, 6, 7, 8, 9]), 3: divQ, 4: (c) => (coin(c, 0.5) ? compareFracQ(c) : shadedFracQ(c)), 5: (c) => (coin(c, 0.6) ? areaQ(c) : roundQ(c, [10, 100])) },
  4: { 1: mult2x1Q, 2: (c) => (coin(c, 0.5) ? roundQ(c, [100, 1000]) : digitValueQ(c)), 3: equivFracQ, 4: likeFracQ, 5: (c) => (coin(c, 0.5) ? compareDecQ(c) : factorQ(c)) },
  5: { 1: decimalQ, 2: mult2x2Q, 3: unlikeFracQ, 4: fracMultQ, 5: (c) => (coin(c, 0.5) ? volumeQ(c) : orderOpsQ(c)) },
};

export function generate(grade, level, rng) {
  const q = GEN[grade][level]({ grade, level, rng });
  return { ...q, skill: `MATH.${gradeCode(grade)}.${q.skill}` };
}

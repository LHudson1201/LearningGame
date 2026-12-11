// Every destination, grade and level must produce well-formed questions with exactly one right answer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, makeQuestion } from '../app/js/content/index.js';
import { GRADES, makeRng, textValue, choiceCount } from '../app/js/util.js';
import { parseLine } from '../app/js/content/bank.js';
import * as reading from '../app/js/content/reading.js';
import * as vocabulary from '../app/js/content/vocabulary.js';
import * as science from '../app/js/content/science.js';

const RUNS = 150;
const SKILL_ID = /^(MATH|READ|VOCAB|SPELL|SCI)\.(PK|K|G[1-5])\.[A-Z0-9_]+$/;

for (const cat of CATEGORIES) {
  test(`${cat.name}: all grades and levels make valid questions`, () => {
    for (const grade of GRADES) {
      for (let level = 1; level <= 5; level++) {
        const rng = makeRng(grade.charCodeAt(0) * 100 + level * 7 + cat.id.length);
        const recent = [];
        for (let i = 0; i < RUNS; i++) {
          const q = makeQuestion(cat.id, grade, level, rng, recent);
          recent.push(q.key);
          if (recent.length > 10) recent.shift();
          const where = `${cat.id} ${grade} L${level}: ${q.prompt}`;
          const texts = q.choices.map((c) => c.text);
          assert.ok(q.prompt && q.prompt.length > 0, `prompt missing (${where})`);
          assert.ok(q.hint && q.explain, `hint/explain missing (${where})`);
          assert.match(q.skill, SKILL_ID, `bad skill id ${q.skill} (${where})`);
          assert.ok(texts.length >= 2 && texts.length <= choiceCount(grade), `choice count ${texts.length} (${where})`);
          assert.equal(new Set(texts).size, texts.length, `duplicate choices ${texts} (${where})`);
          assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < texts.length, `answer index (${where})`);
          assert.ok(!/undefined|NaN|null/.test(JSON.stringify(q)), `undefined/NaN in question (${where})`);
          texts.forEach((t) => assert.ok(String(t).trim().length > 0, `empty choice (${where})`));
        }
      }
    }
  });
}

test('math: fraction answers have no equal-value choices', () => {
  for (const grade of ['3', '4', '5']) {
    for (let level = 3; level <= 5; level++) {
      const rng = makeRng(level * 31);
      for (let i = 0; i < 300; i++) {
        const q = makeQuestion('math', grade, level, rng);
        const texts = q.choices.map((c) => c.text);
        if (!texts.every((t) => /^\d+(\/\d+)?$/.test(t))) continue;
        const vals = texts.map(textValue);
        assert.equal(new Set(vals.map((v) => v.toFixed(9))).size, vals.length, `equal values ${texts} for ${q.prompt}`);
      }
    }
  }
});

test('math: answers are arithmetically right for simple equations', () => {
  const rng = makeRng(99);
  for (const grade of ['1', '2', '3']) {
    for (let level = 1; level <= 3; level++) {
      for (let i = 0; i < 200; i++) {
        const q = makeQuestion('math', grade, level, rng);
        const m = q.prompt.match(/^(\d+) ([+−×÷]) (\d+) = \?$/);
        if (!m) continue;
        const [a, op, b] = [Number(m[1]), m[2], Number(m[3])];
        const want = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b;
        assert.equal(Number(q.choices[q.answer].text), want, q.prompt);
      }
    }
  }
});

test('question banks: every line parses with enough wrong answers', () => {
  const banks = [vocabulary._data, science._data];
  for (const bank of banks) {
    for (const [grade, levels] of Object.entries(bank)) {
      for (const [level, lines] of Object.entries(levels)) {
        assert.ok(lines.length >= 4, `bank ${grade}/${level} has only ${lines.length} lines`);
        for (const line of lines) {
          const it = parseLine(line);
          assert.ok(it.prompt.text && it.answer.text && it.explain, `incomplete line: ${line}`);
          assert.ok(it.wrong.length >= 1, `no wrong answers: ${line}`);
          assert.ok(!it.wrong.some((w) => w.text === it.answer.text), `answer repeated as wrong: ${line}`);
        }
      }
    }
  }
});

test('reading: every passage has one question per level 1-5', () => {
  for (const [grade, passages] of Object.entries(reading._data.P)) {
    assert.ok(passages.length >= 4, `grade ${grade} needs at least 4 passages`);
    for (const p of passages) {
      const levels = p.qs.map((l) => Number(l[0])).sort();
      assert.deepEqual(levels, [1, 2, 3, 4, 5], `${p.title} levels`);
    }
  }
  for (const s of reading._data.STORIES_EARLY) assert.deepEqual(s.qs.map(([l]) => l), [3, 4, 5], s.title);
});

test('no question repeats within a short window when the bank allows it', () => {
  const rng = makeRng(5);
  const recent = [];
  let repeats = 0;
  for (let i = 0; i < 40; i++) {
    const q = makeQuestion('science', '3', 2, rng, recent.slice(-3));
    if (recent.slice(-3).includes(q.key)) repeats += 1;
    recent.push(q.key);
  }
  assert.equal(repeats, 0);
});

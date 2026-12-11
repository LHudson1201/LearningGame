// The five destinations on the star map, and one entry point that makes a question for any of them.
import * as math from './math.js';
import * as reading from './reading.js';
import * as vocabulary from './vocabulary.js';
import * as spelling from './spelling.js';
import * as science from './science.js';

export const CATEGORIES = [
  { id: 'math', name: 'Number Planet', subject: 'Math', emoji: '🪐', color: 'orange', gen: math },
  { id: 'reading', name: 'Story Moon', subject: 'Reading', emoji: '🌙', color: 'blue', gen: reading },
  { id: 'vocabulary', name: 'Word Comet', subject: 'Vocabulary', emoji: '☄️', color: 'pink', gen: vocabulary },
  { id: 'spelling', name: 'Spelling Station', subject: 'Spelling', emoji: '🛰️', color: 'green', gen: spelling },
  { id: 'science', name: 'Discovery Planet', subject: 'Science', emoji: '🔭', color: 'purple', gen: science },
];
export const categoryById = (id) => CATEGORIES.find((c) => c.id === id);

/** A key that identifies a question for "don't repeat it soon" checks. */
export const questionKey = (q) => q.key || q.prompt + (q.visual && q.visual.text ? `|${q.visual.text}` : '') + (q.sayWord ? `|${q.sayWord}` : '');

/** Make one question, retrying a few times to avoid anything in `recent` (a list of keys). */
export function makeQuestion(catId, grade, level, rng, recent = []) {
  const gen = categoryById(catId).gen;
  let q;
  for (let i = 0; i < 8; i++) {
    q = gen.generate(grade, level, rng, recent);
    if (!recent.includes(questionKey(q))) break;
  }
  return { ...q, key: questionKey(q), category: catId, grade, level };
}

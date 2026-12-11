// Turns compact hand-written question lines into question objects.
// Line format:  "prompt | answer | wrong1 ; wrong2 ; wrong3 | explanation | hint (optional)"
// A choice may carry a picture: "dog~🐶". A prompt may carry a picture the same way: "Which one is alive?~🌱".
import { buildChoices, choiceCount, pick } from '../util.js';

const splitPic = (s) => {
  const [text, emoji] = s.split('~').map((x) => x.trim());
  return emoji ? { text, emoji } : { text };
};

export function parseLine(line) {
  const [prompt, answer, wrong, explain, hint] = line.split('|').map((x) => x.trim());
  return { prompt: splitPic(prompt), answer: splitPic(answer), wrong: wrong.split(';').map((w) => splitPic(w)), explain, hint };
}

/** Build a question from one bank line. `opts` can set skill, hint, say, visual, n, choiceStyle. */
export function lineQ(rng, grade, line, opts = {}) {
  const it = parseLine(line);
  const n = opts.n || choiceCount(grade);
  const { choices, answer } = buildChoices(rng, it.answer, it.wrong, Math.min(n, it.wrong.length + 1));
  const picChoices = choices.every((c) => c.emoji);
  return {
    skill: opts.skill,
    prompt: it.prompt.text,
    say: opts.say,
    visual: opts.visual || (it.prompt.emoji ? { type: 'emoji', items: [it.prompt.emoji], label: '' } : undefined),
    choices,
    answer,
    choiceStyle: opts.choiceStyle || (picChoices ? 'picture' : undefined),
    hint: it.hint || opts.hint || 'Read each choice carefully. Which one fits best?',
    explain: it.explain || `The answer is ${it.answer.text}.`,
  };
}

/** Pick a line from a bank, avoiding prompts listed in `recent`, and build it. */
export function bankQ(rng, grade, lines, opts = {}, recent = []) {
  const fresh = lines.filter((l) => !recent.includes(parseLine(l).prompt.text));
  return lineQ(rng, grade, pick(rng, fresh.length ? fresh : lines), opts);
}

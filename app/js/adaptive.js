// Adaptive difficulty, one rating per player per destination.
// Rating runs from 1.0 to 5.99; its whole part is the level (1-5) within the chosen grade.
// A first-try correct answer moves the rating up a little; a miss moves it down more. With
// UP = 0.2 and DOWN = 0.6 the rating settles where the child gets about 75% right on the first
// try (0.2 x p = 0.6 x (1 - p) gives p = 0.75), and with second tries and review questions
// overall success lands near the 80-85% target in docs/learning-science-and-game-design.md.
export const MIN = 1;
export const MAX = 5.99;
export const START = 1.5;
export const UP = 0.2;
export const DOWN = 0.6;
export const SECOND_TRY = 0.05;
export const REVIEW_SHARE = 0.2;

export const clamp = (r) => Math.min(MAX, Math.max(MIN, r));
export const levelOf = (rating) => Math.floor(clamp(rating));

/**
 * New rating after one answer.
 * result: 'first' (right on first try), 'second' (right after a hint), 'miss' (shown the answer).
 * Review questions (easier than the player's level) only count when they are missed.
 */
export function update(rating, result, { review = false } = {}) {
  if (review && result !== 'miss') return clamp(rating);
  if (result === 'first') return clamp(rating + UP);
  if (result === 'second') return clamp(rating + SECOND_TRY);
  return clamp(rating - (review ? DOWN / 2 : DOWN));
}

/** Level to ask next: usually the current level, sometimes one below as review. */
export function pickLevel(rating, rng) {
  const lvl = levelOf(rating);
  if (lvl > 1 && rng() < REVIEW_SHARE) return { level: lvl - 1, review: true };
  return { level: lvl, review: false };
}

/**
 * Suggest a grade change to the parent from recent first-try results (true/false, newest last).
 * Needs at least 20 answers in the category.
 */
export function gradeSuggestion(rating, recentResults) {
  if (recentResults.length < 20) return null;
  const last = recentResults.slice(-20);
  const acc = last.filter(Boolean).length / last.length;
  if (levelOf(rating) === 5 && acc >= 0.85) return 'up';
  if (levelOf(rating) === 1 && acc < 0.5) return 'down';
  return null;
}

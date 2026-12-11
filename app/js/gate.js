// Grown-ups gate (ADR 0007): the only door from kid mode to grown-up screens. It is harder than a
// times-table fact: a two-digit by one-digit product, sometimes written in words. Three wrong
// answers lock it for a minute. Passing it opens the door for five minutes in this tab only.
import { h, mount } from './ui.js';

const STATE_KEY = 'cosmo-star-academy.gate';
const PASS_KEY = 'cosmo-star-academy.gate-pass';
export const MAX_TRIES = 3;
export const LOCK_MS = 60 * 1000;
export const PASS_MS = 5 * 60 * 1000;

const WORDS = { 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 12: 'twelve', 13: 'thirteen',
  14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen' };


/** A new challenge: { text, answer }. */
export function makeChallenge(random = Math.random) {
  const r = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
  const a = r(12, 19);
  const b = r(3, 9);
  const words = random() < 0.5;
  return { text: words ? `What is ${WORDS[a]} times ${WORDS[b]}?` : `What is ${a} × ${b}?`, answer: a * b };
}

function readState(storage) {
  try { return JSON.parse(storage.getItem(STATE_KEY) || 'null') || { fails: 0, lockUntil: 0 }; } catch { return { fails: 0, lockUntil: 0 }; }
}
function writeState(storage, s) { try { storage.setItem(STATE_KEY, JSON.stringify(s)); } catch { /* ignore */ } }

export function lockedFor(storage = globalThis.localStorage, now = Date.now()) {
  return Math.max(0, readState(storage).lockUntil - now);
}

/** Check an answer and update the lockout. Returns 'pass' | 'wrong' | 'locked'. */
export function checkAnswer(challenge, value, storage = globalThis.localStorage, now = Date.now()) {
  const s = readState(storage);
  if (s.lockUntil > now) return 'locked';
  if (Number(String(value).trim()) === challenge.answer && String(value).trim() !== '') {
    writeState(storage, { fails: 0, lockUntil: 0 });
    return 'pass';
  }
  s.fails += 1;
  if (s.fails >= MAX_TRIES) { s.fails = 0; s.lockUntil = now + LOCK_MS; writeState(storage, s); return 'locked'; }
  writeState(storage, s);
  return 'wrong';
}

export function markPassed(session = globalThis.sessionStorage, now = Date.now()) {
  try { session.setItem(PASS_KEY, String(now)); } catch { /* ignore */ }
}
export function passedRecently(session = globalThis.sessionStorage, now = Date.now()) {
  try { return now - Number(session.getItem(PASS_KEY) || 0) < PASS_MS; } catch { return false; }
}
export function clearPass(session = globalThis.sessionStorage) {
  try { session.removeItem(PASS_KEY); } catch { /* ignore */ }
}

/**
 * Show the gate in `root`. `header` is a node for the top of the screen (a top bar).
 * `note` is optional text under the question (for example the 18+ statement).
 */
export function showGate(root, { header = null, onPass, note = null } = {}) {
  let ch = makeChallenge();
  const label = h('label', { for: 'gate', class: 'gate-q' }, ch.text);
  const input = h('input', { id: 'gate', type: 'text', inputmode: 'numeric', pattern: '[0-9]*', autocomplete: 'off', 'data-autofocus': true });
  const err = h('p', { class: 'error', role: 'alert' });
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Continue');
  let timer = null;
  const showLock = () => {
    const ms = lockedFor();
    if (ms <= 0) { input.disabled = false; submit.disabled = false; err.textContent = ''; clearInterval(timer); timer = null; return; }
    input.disabled = true; submit.disabled = true;
    err.textContent = `Too many tries. Please wait ${Math.ceil(ms / 1000)} seconds.`;
  };
  const startLock = () => { showLock(); if (!timer) timer = setInterval(() => { if (!input.isConnected) { clearInterval(timer); return; } showLock(); }, 1000); };
  mount(root,
    header,
    h('main', { class: 'screen' },
      h('h1', {}, 'Grown-ups only'),
      h('p', {}, 'This part is for parents and guardians. To continue, please answer:'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        const r = checkAnswer(ch, input.value);
        if (r === 'pass') { clearInterval(timer); markPassed(); onPass(); return; }
        input.value = '';
        ch = makeChallenge();
        label.textContent = ch.text;
        if (r === 'locked') startLock();
        else { err.textContent = 'That\'s not right. Here is a new one.'; input.focus(); }
      } },
        label, input, err, submit),
      note ? h('p', { class: 'muted small' }, note) : null,
    ));
  if (lockedFor() > 0) startLock();
}

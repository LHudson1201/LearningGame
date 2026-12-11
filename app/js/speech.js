// Read-aloud using the device's built-in speech (no audio files, nothing sent anywhere).

const DENOM = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'],
  6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 9: ['ninth', 'ninths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'] };

/** Turn math symbols into words so speech engines read them naturally (e.g. "1/3" is not read as a date). */
export function speakify(text) {
  return String(text)
    .replace(/(\d+)\/(\d+)/g, (m, n, d) => {
      const w = DENOM[d];
      if (!w) return `${n} over ${d}`;
      return `${n} ${Number(n) === 1 ? w[0] : w[1]}`;
    })
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/−/g, ' minus ')
    .replace(/\+/g, ' plus ')
    .replace(/=\s*\?/g, ' equals what?')
    .replace(/\?\s*=/g, ' what equals ')
    .replace(/=/g, ' equals ')
    .replace(/(\d)¢/g, '$1 cents')
    .replace(/_+/g, ' blank ')
    .replace(/\s+/g, ' ')
    .trim();
}

let enabled = true;
let rate = 0.9;
export function configureSpeech({ on = true, speed = 0.9 } = {}) {
  enabled = on;
  rate = speed;
  if (!on) stopSpeaking();
}
export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function englishVoice() {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => /en[-_]US/i.test(v.lang) && v.localService) ||
    voices.find((v) => /^en/i.test(v.lang)) || null;
}

export function speak(text, { force = false } = {}) {
  if (!speechSupported() || (!enabled && !force) || !text) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(speakify(text));
  const v = englishVoice();
  if (v) u.voice = v;
  u.lang = 'en-US';
  u.rate = rate;
  u.pitch = 1.1;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel();
}

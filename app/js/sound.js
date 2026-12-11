// Short tones made on the device with Web Audio (no sound files to download).
let ctx = null;
let on = true;
export const setSoundOn = (v) => { on = v; };

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function ready() {
  if (!on) return false;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  } catch {
    return false;
  }
}

const SONGS = {
  correct: [[660, 0, 0.15], [880, 0.1, 0.25]],
  tryAgain: [[330, 0, 0.18, 'triangle', 0.08], [294, 0.14, 0.22, 'triangle', 0.08]],
  boost: [[523, 0, 0.12], [659, 0.1, 0.12], [784, 0.2, 0.12], [1047, 0.3, 0.35]],
  sticker: [[784, 0, 0.1], [988, 0.08, 0.1], [1175, 0.16, 0.1], [1568, 0.24, 0.4]],
  tap: [[520, 0, 0.06, 'sine', 0.05]],
};
export function play(name) {
  if (!ready()) return;
  for (const [f, s, d, type, g] of SONGS[name] || []) tone(f, s, d, type, g);
}

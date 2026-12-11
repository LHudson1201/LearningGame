// Cosmo's Star Academy: screens and game flow.
import { h, mount, celebrate } from './ui.js';
import { createStore, STICKERS, STARS_PER_STICKER } from './store.js';
import { robotSvg, robotName, STYLES, COLORS, colorById } from './robot.js';
import { showGate } from './gate.js';
import { isSetUp } from './setup.js';
import { CONTACT } from './contact.js';
import { CATEGORIES, categoryById, makeQuestion } from './content/index.js';
import * as adaptive from './adaptive.js';
import { GRADES, GRADE_LABEL, makeRng, randInt, roundLength, readsAloudByDefault, isEarly } from './util.js';
import { speak, stopSpeaking, configureSpeech, speechSupported } from './speech.js';
import { play, setSoundOn } from './sound.js';

const store = createStore();
const rng = makeRng(Date.now() ^ Math.floor(Math.random() * 1e9));
const root = document.getElementById('app');
const PRAISE = ['Great thinking!', 'You got it!', 'Stellar!', 'Out of this world!', 'Nice work!', 'Super star!', 'Way to go!'];
const EFFORT = ['You kept trying. That\'s how brains grow!', 'Good thinking on the second try!', 'You figured it out!'];
const BREAK_AFTER = 3;
let sessionMissions = 0;
let installEvent = null;
let updateWaiting = false;
const reloadIfUpdated = () => { if (updateWaiting) { location.reload(); return true; } return false; };
const IDLE_MS = 5 * 60 * 1000;
let idleTimer = null;
const ACCOUNT_URL = 'account/';
const COSMO = { style: 'style_c', color: 'teal' };

// Grown-up screens go back to kid mode after 5 minutes without a tap or key press.
function resetIdle() { if (idleTimer) { clearTimeout(idleTimer); idleTimer = setTimeout(() => { stopIdle(); home(); }, IDLE_MS); } }
function startIdle() { stopIdle(); idleTimer = setTimeout(() => { stopIdle(); home(); }, IDLE_MS); }
function stopIdle() { if (idleTimer) clearTimeout(idleTimer); idleTimer = null; }
['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));

// ---------- settings
function speechOn(p) {
  const s = store.settings.speech;
  if (s === 'on') return true;
  if (s === 'off') return false;
  return p ? readsAloudByDefault(p.grade) : true;
}
function applySettings() {
  configureSpeech({ on: speechOn(store.active()) });
  setSoundOn(store.settings.sound);
}

// ---------- shared pieces
function topBar({ back, title, showParent = true } = {}) {
  return h('header', { class: 'topbar' },
    back ? h('button', { class: 'icon-btn', 'aria-label': 'Back', onclick: back }, '⬅️') : h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, '🚀'),
    h('div', { class: 'topbar-title' }, title || 'Cosmo\'s Star Academy'),
    showParent ? h('button', { class: 'icon-btn', 'aria-label': 'Grown-ups area', onclick: () => parentGate(parentArea) }, '🔒') : h('span'),
  );
}
const cosmo = (text) => h('div', { class: 'cosmo' }, h('div', { class: 'cosmo-face' }, robotSvg(COSMO, { size: 64, label: false })), h('p', { class: 'bubble' }, text));
const playerRobot = (p, size) => robotSvg(p.robot || COSMO, { size, label: false });
const starCount = (p) => h('div', { class: 'stars-pill', 'aria-label': `${p.stars} stars` }, '⭐ ', String(p.stars));

// ---------- welcome / players
function home() {
  if (reloadIfUpdated()) return;
  stopIdle();
  applySettings();
  if (!isSetUp()) return needGrownUp();
  const ps = store.profiles();
  if (!ps.length) return noPlayers();
  mount(root,
    topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Who\'s flying today?'),
      h('div', { class: 'player-grid' },
        ps.map((p) => h('button', { class: 'player-card', 'aria-label': `${p.name}, ${GRADE_LABEL[p.grade]}`, onclick: () => { store.setActive(p.id); play('tap'); starMap(); } },
          h('span', { class: 'avatar' }, playerRobot(p, 72)),
          h('span', { class: 'player-name' }, p.name),
          h('span', { class: 'player-grade' }, GRADE_LABEL[p.grade]))),
      ),
      h('p', { class: 'muted center' }, 'Grown-ups: tap 🔒 to add a player or change settings.'),
    ));
}

function goToAccount() { location.assign(ACCOUNT_URL); }

/** First launch, or the device was signed out: a grown-up has to sign in before kids can play. */
function needGrownUp() {
  stopIdle();
  const msg = 'Hi! I\'m Cosmo. Ask a grown-up to get Star Academy ready for you!';
  mount(root,
    topBar({ showParent: false }),
    h('main', { class: 'screen center' },
      h('div', { class: 'hero' }, robotSvg(COSMO, { size: 120, label: false })),
      h('h1', {}, 'Welcome to Cosmo\'s Star Academy!'),
      cosmo(msg),
      h('button', { class: 'btn primary big', 'data-autofocus': true, onclick: () => grownUpGate(goToAccount, true) }, 'Grown-ups: start here'),
      h('p', { class: 'muted small' }, 'Grown-ups: sign in or create a free account, then add a player for your child. Players and progress stay on this device. No ads.'),
      h('button', { class: 'link-btn', onclick: () => privacyPage(home) }, 'Privacy'),
    ));
  speak(msg);
}

function noPlayers() {
  const msg = 'Ask a grown-up to add you as a player!';
  mount(root,
    topBar(),
    h('main', { class: 'screen center' },
      h('div', { class: 'hero' }, robotSvg(COSMO, { size: 120, label: false })),
      h('h1', {}, 'Almost ready!'),
      cosmo(msg),
      h('button', { class: 'btn primary big', 'data-autofocus': true, onclick: () => grownUpGate(goToAccount) }, 'Grown-ups: add a player'),
    ));
  speak(msg);
}

// ---------- robot builder (ADR 0009): Style -> Color -> Done, one choice per screen
function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = randInt(rng, 0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function robotBuilder(p, { first = false } = {}) {
  const draft = { style: p.robot ? p.robot.style : null, color: p.robot ? p.robot.color : null };
  const order = shuffled(STYLES);
  const exit = () => (p.robot ? starMap() : home());

  function styleScreen() {
    const msg = first && !p.robot ? `Hi ${p.name}! Let's build your robot. Pick one!` : 'Pick a robot!';
    const previewColor = draft.color || 'orange';
    mount(root,
      topBar({ back: exit, title: 'My robot', showParent: false }),
      h('main', { class: 'screen center' },
        h('h1', {}, 'Pick a robot'),
        cosmo(msg),
        h('div', { class: 'style-grid', role: 'group', 'aria-label': 'Robot styles' },
          order.map((st) => h('button', {
            class: `style-card${draft.style === st.id ? ' on' : ''}`, 'aria-pressed': String(draft.style === st.id),
            onclick: () => { draft.style = st.id; play('tap'); speak(st.label, { force: true }); colorScreen(); },
          },
          robotSvg({ style: st.id, color: previewColor }, { size: 96, label: false }),
          h('span', { class: 'style-label' }, st.label)))),
        h('button', { class: 'btn secondary', onclick: surprise }, '🎲 Surprise me!'),
      ));
    speak(msg);
  }

  function colorScreen() {
    const preview = h('div', { class: 'robot-preview', 'aria-live': 'polite' });
    const doneBtn = h('button', { class: `btn primary big${draft.color ? '' : ' hidden'}`, onclick: () => doneScreen() }, 'Done ✓');
    const showPreview = () => preview.replaceChildren(robotSvg({ style: draft.style, color: draft.color || 'orange' }, { size: 140 }));
    const swatches = COLORS.map((c) => h('button', {
      class: `swatch${draft.color === c.id ? ' on' : ''}`, 'aria-pressed': String(draft.color === c.id), 'aria-label': c.name,
      style: { background: c.hex },
      onclick: (e) => {
        draft.color = c.id;
        swatches.forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
        e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true');
        play('tap'); speak(c.name, { force: true }); showPreview();
        doneBtn.classList.remove('hidden');
      },
    }, h('span', { class: 'swatch-cue', 'aria-hidden': 'true' }, c.cue)));
    showPreview();
    mount(root,
      topBar({ back: styleScreen, title: 'My robot', showParent: false }),
      h('main', { class: 'screen center' },
        h('h1', {}, 'Pick a color'),
        preview,
        h('div', { class: 'swatch-grid', role: 'group', 'aria-label': 'Robot colors' }, swatches),
        doneBtn,
      ));
    speak('Pick a color!');
  }

  function surprise() {
    draft.style = STYLES[randInt(rng, 0, STYLES.length - 1)].id;
    draft.color = COLORS[randInt(rng, 0, COLORS.length - 1)].id;
    play('boost');
    doneScreen();
  }

  function doneScreen() {
    store.setRobot(p.id, draft);
    const msg = `Wow! Your ${colorById(draft.color).name.toLowerCase()} robot looks great, ${p.name}!`;
    celebrate(16);
    mount(root,
      topBar({ back: colorScreen, title: 'My robot', showParent: false }),
      h('main', { class: 'screen center' },
        h('h1', {}, 'This is you!'),
        h('div', { class: 'robot-preview big' }, robotSvg(draft, { size: 170 })),
        h('p', { class: 'bubble' }, msg),
        h('div', { class: 'btn-row' },
          h('button', { class: 'btn primary big', 'data-autofocus': true, onclick: () => { play('boost'); starMap(); } }, 'Blast off! 🚀'),
          h('button', { class: 'btn secondary', onclick: styleScreen }, 'Change it')),
      ));
    speak(msg);
  }

  styleScreen();
}

// ---------- star map
function starMap() {
  if (reloadIfUpdated()) return;
  stopIdle();
  if (!isSetUp()) return needGrownUp();
  const p = store.active();
  if (!p) return home();
  applySettings();
  if (!p.robot) return robotBuilder(p, { first: true });
  mount(root,
    topBar({ back: home, title: h('span', { class: 'title-robot' }, playerRobot(p, 30), ' ', p.name) }),
    h('main', { class: 'screen' },
      h('div', { class: 'map-head' }, h('h1', {}, 'Star Map'), starCount(p)),
      cosmo(isEarly(p.grade) ? 'Tap a planet to start a mission!' : 'Pick a destination. Each mission is a few questions.'),
      h('div', { class: 'planets' },
        CATEGORIES.map((c) => {
          const lvl = adaptive.levelOf(p.ratings[c.id]);
          return h('button', { class: `planet ${c.color}`, onclick: () => { play('tap'); startMission(c.id); }, 'aria-label': `${c.name}, ${c.subject}, level ${lvl} of 5` },
            h('span', { class: 'planet-emoji', 'aria-hidden': 'true' }, c.emoji),
            h('span', { class: 'planet-name' }, c.name),
            h('span', { class: 'planet-subject' }, c.subject),
            h('span', { class: 'level-dots', 'aria-hidden': 'true' }, [1, 2, 3, 4, 5].map((i) => h('span', { class: i <= lvl ? 'dot on' : 'dot' }))));
        })),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn secondary', onclick: stickerBook }, `🌟 Sticker book (${p.stickers.length})`),
        h('button', { class: 'btn secondary', 'aria-label': `My robot: ${robotName(p.robot)}. Change it`, onclick: () => robotBuilder(p) }, '🎨 My robot')),
    ));
}

// ---------- missions
function startMission(catId) {
  // A signed-out device lets the child finish the mission they are on, then asks for a grown-up.
  if (!isSetUp()) return needGrownUp();
  const p = store.active();
  const mission = { catId, n: roundLength(p.grade), i: 0, stars: 0, firstTry: 0, startLevel: adaptive.levelOf(p.ratings[catId]), recent: [], stickers: [] };
  nextQuestion(mission);
}

function nextQuestion(m) {
  const p = store.active();
  if (m.i >= m.n) return missionEnd(m);
  const pickL = adaptive.pickLevel(p.ratings[m.catId], rng);
  const q = makeQuestion(m.catId, p.grade, pickL.level, rng, m.recent);
  m.recent = [...m.recent, q.key].slice(-12);
  showQuestion(m, q, pickL.review);
}

function renderVisual(v) {
  if (!v) return null;
  switch (v.type) {
    case 'emoji':
      return h('div', { class: `vis-emoji${v.items.length > 6 ? ' many' : ''}`, role: 'img', 'aria-label': v.label ? `${v.items.length} ${v.label}` : 'picture' }, v.items.map((e) => h('span', {}, e)));
    case 'groups':
      return h('div', { class: 'vis-groups', role: 'img', 'aria-label': `${v.groups[0]} and ${v.groups[1]}` },
        h('div', { class: 'grp' }, Array.from({ length: v.groups[0] }, () => h('span', {}, v.emoji))),
        h('div', { class: 'op' }, v.op),
        h('div', { class: 'grp' }, Array.from({ length: v.groups[1] }, () => h('span', {}, v.emoji))));
    case 'takeaway':
      return h('div', { class: 'vis-emoji', role: 'img', 'aria-label': `${v.total} rockets, ${v.gone} flying away` },
        Array.from({ length: v.total }, (_, i) => h('span', { class: i >= v.total - v.gone ? 'gone' : '' }, v.emoji)));
    case 'tenframe':
      return h('div', { class: 'tenframe', role: 'img', 'aria-label': `ten frame with ${v.filled} filled` },
        Array.from({ length: 10 }, (_, i) => h('span', { class: i < v.filled ? 'cell on' : 'cell' }, i < v.filled ? '⭐' : '')));
    case 'big':
      return h('div', { class: 'vis-big' }, v.text);
    case 'coins': {
      const names = { quarter: ['25¢', 'q'], dime: ['10¢', 'd'], nickel: ['5¢', 'n'], penny: ['1¢', 'p'] };
      const coins = [];
      for (const [k, n] of Object.entries(v.coins)) for (let i = 0; i < n; i++) coins.push(h('span', { class: `coin ${names[k][1]}` }, names[k][0]));
      return h('div', { class: 'vis-coins', role: 'img', 'aria-label': 'coins' }, coins);
    }
    case 'squares':
      return h('div', { class: 'vis-squares', role: 'img', 'aria-label': `${v.shaded} of ${v.total} squares shaded` },
        Array.from({ length: v.total }, (_, i) => h('span', { class: i < v.shaded ? 'sq on' : 'sq' })));
    case 'grid': {
      const g = h('div', { class: 'vis-grid', role: 'img', 'aria-label': `${v.cols} by ${v.rows} grid` },
        Array.from({ length: v.cols * v.rows }, () => h('span')));
      g.style.gridTemplateColumns = `repeat(${v.cols}, 1fr)`;
      g.style.maxWidth = `${v.cols * 2.4}rem`;
      return g;
    }
    case 'passage':
      return h('article', { class: 'passage' }, v.title ? h('h3', {}, v.title) : null, h('p', {}, v.text));
    default:
      return null;
  }
}

function showQuestion(m, q, review) {
  const p = store.active();
  const cat = categoryById(m.catId);
  let tries = 0;
  let done = false;
  const sayText = q.say || q.prompt;
  const feedback = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const nextBtn = h('button', { class: 'btn primary big hidden', onclick: () => { stopSpeaking(); m.i += 1; nextQuestion(m); } }, m.i + 1 >= m.n ? 'Finish mission 🏁' : 'Next ➡️');
  const style = q.choiceStyle || 'text';
  const buttons = q.choices.map((c, idx) => h('button', {
    class: `choice ${style}`, onclick: (e) => answer(idx, e.currentTarget),
    'aria-label': c.text,
  },
  c.emoji ? h('span', { class: 'choice-emoji', 'aria-hidden': 'true' }, c.emoji) : null,
  c.emoji && q.hideLabels ? null : h('span', { class: 'choice-text' }, c.text)));

  function finish(result) {
    done = true;
    const before = p.ratings[m.catId];
    const after = adaptive.update(before, result, { review });
    const star = result !== 'miss';
    if (star) m.stars += 1;
    if (result === 'first') m.firstTry += 1;
    const { newSticker } = store.record(p.id, m.catId, { rating: after, firstTry: result === 'first', star });
    if (newSticker) m.stickers.push(newSticker);
    buttons.forEach((b) => { b.disabled = true; });
    buttons[q.answer].classList.add('correct');
    nextBtn.classList.remove('hidden');
    nextBtn.focus({ preventScroll: true });
    nextBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function answer(idx, btn) {
    if (done) return;
    if (idx === q.answer) {
      play('correct');
      const praise = tries === 0 ? PRAISE[randInt(rng, 0, PRAISE.length - 1)] : EFFORT[randInt(rng, 0, EFFORT.length - 1)];
      feedback.replaceChildren(h('p', { class: 'good' }, `⭐ ${praise}`), tries > 0 || !isEarly(p.grade) ? h('p', { class: 'explain' }, q.explain) : null);
      speak(praise);
      finish(tries === 0 ? 'first' : 'second');
      return;
    }
    tries += 1;
    btn.disabled = true;
    btn.classList.add('wrong');
    if (tries === 1) {
      play('tryAgain');
      feedback.replaceChildren(h('p', { class: 'hint' }, '💡 Not quite. Here\'s a clue: ', q.hint), h('p', { class: 'muted small' }, 'Try again!'));
      speak(`Not quite. ${q.hint} Try again!`);
    } else {
      feedback.replaceChildren(h('p', { class: 'show' }, '🛰️ Let\'s look at it together.'), h('p', { class: 'explain' }, q.explain));
      speak(q.explain);
      finish('miss');
    }
  }

  const progress = h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(m.n), 'aria-valuenow': String(m.i), 'aria-label': `Question ${m.i + 1} of ${m.n}` },
    h('div', { class: 'track' }, Array.from({ length: m.n }, (_, i) => h('span', { class: i < m.i ? 'pip done' : i === m.i ? 'pip now' : 'pip' }))),
    h('span', { class: 'rocket', 'aria-hidden': 'true' }, '🚀'));
  const visual = renderVisual(q.visual);
  const isPassage = q.visual && q.visual.type === 'passage';
  const sameAsVisual = q.visual && q.visual.type === 'big' && q.visual.text === q.prompt;
  const rocket = progress.querySelector('.rocket');
  rocket.style.left = `${(m.i / m.n) * 100}%`;

  mount(root,
    topBar({ back: () => { stopSpeaking(); starMap(); }, title: `${cat.emoji} ${cat.name}` }),
    h('main', { class: `screen play ${cat.color}` },
      progress,
      h('section', { class: 'question' },
        isPassage ? visual : null,
        h('div', { class: 'prompt-row' },
          h('h2', { class: 'prompt', 'data-autofocus': true }, sameAsVisual ? h('span', { class: 'sr-only' }, q.prompt) : q.prompt, sameAsVisual ? h('span', { 'aria-hidden': 'true' }, 'Solve it!') : null),
          speechSupported() ? h('button', { class: 'icon-btn speak', 'aria-label': 'Read it to me', onclick: () => speak(sayText, { force: true }) }, '🔊') : null),
        isPassage ? null : visual),
      h('div', { class: `choices ${style}${q.choices.length === 2 ? ' two' : q.choices.length === 3 ? ' three' : ''}` }, buttons),
      feedback,
      nextBtn,
    ));
  speak(sayText);
}

function missionEnd(m) {
  const p = store.active();
  const cat = categoryById(m.catId);
  store.missionDone(p.id);
  sessionMissions += 1;
  const endLevel = adaptive.levelOf(p.ratings[m.catId]);
  const boosted = endLevel > m.startLevel;
  const eased = endLevel < m.startLevel;
  play(boosted ? 'boost' : 'correct');
  if (m.stickers.length) setTimeout(() => play('sticker'), 500);
  celebrate(boosted ? 40 : 20);
  const msg = boosted ? `Rocket boost! ${cat.name} is now level ${endLevel}!`
    : eased ? `We'll practice a bit more at level ${endLevel}. Every mission makes you stronger!`
      : `Mission complete! You earned ${m.stars} star${m.stars === 1 ? '' : 's'}.`;
  speak(msg);
  mount(root,
    topBar({ back: starMap, title: 'Mission complete' }),
    h('main', { class: 'screen center' },
      h('div', { class: 'hero', 'aria-hidden': 'true' }, boosted ? '🚀✨' : '🌟'),
      h('h1', {}, boosted ? 'Rocket boost!' : 'Mission complete!'),
      cosmo(msg),
      h('p', { class: 'big-stars' }, `⭐ × ${m.stars}`),
      m.stickers.length ? h('div', { class: 'new-sticker' }, h('p', {}, 'New sticker!'), h('span', { class: 'sticker big' }, m.stickers.join(' '))) : null,
      sessionMissions >= BREAK_AFTER && sessionMissions % BREAK_AFTER === 0
        ? h('p', { class: 'break' }, '🧘 Great flying! Time for a stretch or a drink of water. Your planets will be here when you come back.') : null,
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn primary big', 'data-autofocus': true, onclick: () => startMission(m.catId) }, 'Another mission'),
        h('button', { class: 'btn secondary big', onclick: starMap }, 'Star map 🗺️')),
    ));
}

function stickerBook() {
  const p = store.active();
  const toNext = STARS_PER_STICKER - (p.stars % STARS_PER_STICKER);
  mount(root,
    topBar({ back: starMap, title: 'Sticker book' }),
    h('main', { class: 'screen' },
      h('h1', {}, 'Sticker book'),
      cosmo(`Earn a sticker for every ${STARS_PER_STICKER} stars. ${toNext} more star${toNext === 1 ? '' : 's'} to your next one!`),
      h('div', { class: 'sticker-grid' },
        STICKERS.map((s) => (p.stickers.includes(s)
          ? h('span', { class: 'sticker', role: 'img', 'aria-label': 'sticker' }, s)
          : h('span', { class: 'sticker locked', role: 'img', 'aria-label': 'locked sticker' }, '❔')))),
    ));
}

// ---------- grown-ups
function grownUpGate(onPass, firstLaunch = false) {
  stopSpeaking();
  showGate(root, {
    header: topBar({ back: home, title: 'Grown-ups only', showParent: false }),
    onPass,
    note: firstLaunch ? 'Next you\'ll sign in or create an account. You must be a parent or guardian, 18 or older.' : null,
  });
}
const parentGate = grownUpGate;

function parentArea() {
  applySettings();
  startIdle();
  const ps = store.profiles();
  const s = store.settings;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  mount(root,
    topBar({ back: home, title: 'Grown-ups', showParent: false }),
    h('main', { class: 'screen' },
      h('h1', {}, 'Grown-ups area'),
      h('section', { class: 'card' },
        h('h2', {}, 'Account and players'),
        h('p', {}, 'Add or remove players, sign out, or delete data on your account page. It needs the internet.'),
        h('button', { class: 'btn primary', onclick: goToAccount }, '👤 Account and players')),
      h('section', { class: 'card' },
        h('h2', {}, 'Progress'),
        ps.length ? ps.map((p) => playerReport(p)) : h('p', { class: 'muted' }, 'No players yet.')),
      h('section', { class: 'card' },
        h('h2', {}, 'Settings'),
        h('label', { for: 'speech' }, 'Read questions aloud'),
        h('select', { id: 'speech', onchange: (e) => { store.setSetting('speech', e.target.value); applySettings(); } },
          [['auto', 'Automatic (on for Pre-K to grade 2)'], ['on', 'Always'], ['off', 'Only when 🔊 is tapped']].map(([v, t]) => h('option', { value: v, selected: s.speech === v }, t))),
        !speechSupported() ? h('p', { class: 'muted small' }, 'This browser does not support read-aloud.') : null,
        h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.sound, onchange: (e) => { store.setSetting('sound', e.target.checked); applySettings(); } }), ' Sound effects')),
      h('section', { class: 'card' },
        h('h2', {}, 'Install on this device'),
        standalone ? h('p', {}, '✅ Installed. Cosmo\'s Star Academy works offline too.')
          : installEvent ? h('button', { class: 'btn primary', onclick: async () => { installEvent.prompt(); await installEvent.userChoice; installEvent = null; parentArea(); } }, '📲 Install app')
            : isIOS ? h('p', {}, 'On iPhone or iPad: tap the Share button ', h('span', { 'aria-hidden': 'true' }, '⬆️'), ' in Safari, then "Add to Home Screen".')
              : h('p', {}, 'Use your browser menu and choose "Install app" or "Add to Home screen".')),
      h('section', { class: 'card' },
        h('h2', {}, 'Privacy'),
        h('p', {}, 'Players and progress are stored only on this device. No ads, no tracking.'),
        h('button', { class: 'link-btn', onclick: () => privacyPage(parentArea) }, 'Read the privacy notice')),
      h('button', { class: 'btn secondary', onclick: home }, 'Done'),
    ));
}

function playerReport(p) {
  const rows = CATEGORIES.map((c) => {
    const st = p.stats[c.id] || { answered: 0, firstTry: 0 };
    const lvl = adaptive.levelOf(p.ratings[c.id]);
    const acc = st.answered ? Math.round((st.firstTry / st.answered) * 100) : null;
    const sug = adaptive.gradeSuggestion(p.ratings[c.id], p.history[c.id] || []);
    return h('tr', {},
      h('th', { scope: 'row' }, `${c.emoji} ${c.subject}`),
      h('td', {}, `${lvl} / 5`),
      h('td', {}, st.answered ? `${acc}%` : '–'),
      h('td', {}, String(st.answered)),
      h('td', { class: 'small' }, sug === 'up' ? '⬆️ Ready for a harder grade?' : sug === 'down' ? '⬇️ Try an easier grade?' : ''));
  });
  const gradeSel = h('select', { 'aria-label': `Grade for ${p.name}`, onchange: (e) => {
    if (confirm(`Change ${p.name} to ${GRADE_LABEL[e.target.value]}? Levels will restart at the new grade.`)) { store.setGrade(p.id, e.target.value); }
    parentArea();
  } }, GRADES.map((g) => h('option', { value: g, selected: g === p.grade }, GRADE_LABEL[g])));
  return h('div', { class: 'report' },
    h('h3', {}, p.name),
    h('p', { class: 'muted small' }, `⭐ ${p.stars} stars · ${p.missions} missions · ${p.stickers.length} stickers`),
    h('div', { class: 'row' }, h('span', {}, 'Grade: '), gradeSel),
    h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Subject'), h('th', { scope: 'col' }, 'Level'), h('th', { scope: 'col' }, 'First-try'), h('th', { scope: 'col' }, 'Answered'), h('th', { scope: 'col' }, 'Note'))),
      h('tbody', {}, rows))),
    h('p', { class: 'muted small' }, 'Level adjusts automatically within the grade: up after correct answers, down after misses. "First-try" is the share answered right without a hint.'));
}

function privacyPage(back) {
  mount(root,
    topBar({ back, title: 'Privacy', showParent: false }),
    h('main', { class: 'screen prose' },
      h('h1', {}, 'Privacy notice'),
      h('p', {}, 'Cosmo\'s Star Academy is made for children in Pre-K through grade 5. Children never sign in, and nothing a child enters in the game is sent to us.'),
      h('h2', {}, 'Grown-up account'),
      h('ul', {},
        h('li', {}, 'A parent or guardian (18 or older) signs in once per device with an email and password or with Google. Our sign-in provider, Supabase, stores the grown-up\'s email address, a protected password and an account role.'),
        h('li', {}, 'With Google sign-in, Google shares the grown-up\'s name, email address and profile picture link with Supabase. We do not show or use the name or picture.'),
        h('li', {}, 'Supabase also records sign-in events and the grown-up\'s IP address in its logs.'),
        h('li', {}, 'This device keeps only a "set up" note with the account number and the date. Kid mode does not read the email address or sign-in tokens.')),
      h('h2', {}, 'Children\'s players'),
      h('ul', {},
        h('li', {}, 'A player is a nickname, a grade, a robot (style and color) and progress. They are saved only in this browser on this device (local storage) and are never sent to our servers.'),
        h('li', {}, 'No ads, no analytics, no tracking, no third-party scripts, and no links out of the game for children.'),
        h('li', {}, 'Our web host (Netlify) automatically records the IP address of every device that loads the app, as all websites do. We do not use it to identify anyone.'),
        h('li', {}, 'Read-aloud uses your device\'s built-in voice. Some devices may use their own online voice service; see your device settings.'),
        h('li', {}, 'A grown-up can delete a player or all data at any time on the account page. Clearing your browser data also removes it.')),
      h('h2', {}, 'Who we are'),
      h('p', {}, `${CONTACT.name}. ${CONTACT.email ? `Contact: ${CONTACT.email}.` : 'Contact details will be published before launch.'}`),
      h('p', { class: 'muted small' }, 'Draft notice; to be reviewed by counsel before public launch.'),
      h('button', { class: 'btn secondary', onclick: back }, 'Back'),
    ));
}

// ---------- start
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  // When a new version of the app takes over, reload to it at the next safe moment
  // (a menu screen, never in the middle of a mission).
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return;
    updateWaiting = true;
    if (!document.querySelector('.screen.play')) location.reload();
  });
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').then((r) => r.update()).catch(() => {}));
}
if (isSetUp() && store.active()) starMap(); else home();

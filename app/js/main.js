// Cosmo's Star Academy: screens and game flow.
import { h, mount, celebrate } from './ui.js';
import { createStore, AVATARS, STICKERS, STARS_PER_STICKER } from './store.js';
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
const cosmo = (text, mood = '🤖') => h('div', { class: 'cosmo' }, h('div', { class: 'cosmo-face', 'aria-hidden': 'true' }, mood), h('p', { class: 'bubble' }, text));
const starCount = (p) => h('div', { class: 'stars-pill', 'aria-label': `${p.stars} stars` }, '⭐ ', String(p.stars));

// ---------- welcome / players
function home() {
  applySettings();
  const ps = store.profiles();
  if (!ps.length) return welcome();
  mount(root,
    topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Who\'s flying today?'),
      h('div', { class: 'player-grid' },
        ps.map((p) => h('button', { class: 'player-card', onclick: () => { store.setActive(p.id); play('tap'); starMap(); } },
          h('span', { class: 'avatar', 'aria-hidden': 'true' }, p.avatar),
          h('span', { class: 'player-name' }, p.name),
          h('span', { class: 'player-grade' }, GRADE_LABEL[p.grade]))),
      ),
      h('p', { class: 'muted center' }, 'Grown-ups: tap 🔒 to add a player or change settings.'),
    ));
}

function welcome() {
  mount(root,
    topBar({ showParent: false }),
    h('main', { class: 'screen center' },
      h('div', { class: 'hero', 'aria-hidden': 'true' }, '🤖🚀'),
      h('h1', {}, 'Welcome to Cosmo\'s Star Academy!'),
      cosmo('Hi! I\'m Cosmo. Let\'s explore the planets and learn together!'),
      h('p', { class: 'muted' }, 'Grown-ups: set up a player for your child. Everything stays on this device. No sign-up, no ads.'),
      h('button', { class: 'btn primary big', 'data-autofocus': true, onclick: () => newPlayer(home) }, 'Set up a player'),
      h('button', { class: 'link-btn', onclick: () => privacyPage(home) }, 'Privacy'),
    ));
}

function newPlayer(back) {
  let avatar = AVATARS[0];
  let grade = 'K';
  const name = h('input', { id: 'nick', type: 'text', maxlength: '16', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', placeholder: 'e.g. Star Kid', 'data-autofocus': true });
  const err = h('p', { class: 'error', role: 'alert' });
  const avatarBtns = AVATARS.map((a) => h('button', { type: 'button', class: `avatar-pick${a === avatar ? ' on' : ''}`, 'aria-pressed': String(a === avatar), 'aria-label': `Avatar ${a}`, onclick: (e) => {
    avatar = a;
    avatarBtns.forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
    e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true');
  } }, a));
  const gradeSel = h('select', { id: 'grade', onchange: (e) => { grade = e.target.value; } },
    GRADES.map((g) => h('option', { value: g, selected: g === grade }, GRADE_LABEL[g])));
  mount(root,
    topBar({ back, title: 'New player', showParent: false }),
    h('main', { class: 'screen' },
      h('h1', {}, 'New space cadet'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        const n = name.value.trim();
        if (!n) { err.textContent = 'Please type a nickname.'; name.focus(); return; }
        store.addProfile({ name: n, avatar, grade });
        play('boost');
        starMap();
      } },
        h('label', { for: 'nick' }, 'Nickname'),
        name,
        h('p', { class: 'muted small' }, 'Use a nickname or first name only. It is saved on this device and never sent anywhere.'),
        h('fieldset', {}, h('legend', {}, 'Pick an avatar'), h('div', { class: 'avatar-row' }, avatarBtns)),
        h('label', { for: 'grade' }, 'Grade (grown-ups choose)'),
        gradeSel,
        h('p', { class: 'muted small' }, 'Each planet starts easy and adjusts to your child as they play.'),
        err,
        h('button', { class: 'btn primary big', type: 'submit' }, 'Blast off! 🚀'),
      )));
}

// ---------- star map
function starMap() {
  const p = store.active();
  if (!p) return home();
  applySettings();
  mount(root,
    topBar({ back: home, title: `${p.avatar} ${p.name}` }),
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
      h('button', { class: 'btn secondary', onclick: stickerBook }, `🌟 Sticker book (${p.stickers.length})`),
    ));
}

// ---------- missions
function startMission(catId) {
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
      cosmo(msg, boosted ? '🤩' : '🤖'),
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
function parentGate(onPass) {
  stopSpeaking();
  const a = randInt(rng, 6, 9);
  const b = randInt(rng, 6, 9);
  const input = h('input', { id: 'gate', type: 'text', inputmode: 'numeric', pattern: '[0-9]*', autocomplete: 'off', 'data-autofocus': true });
  const err = h('p', { class: 'error', role: 'alert' });
  mount(root,
    topBar({ back: home, title: 'Grown-ups only', showParent: false }),
    h('main', { class: 'screen' },
      h('h1', {}, 'Grown-ups only'),
      h('p', {}, 'To continue, please answer:'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        if (Number(input.value) === a * b) onPass();
        else { err.textContent = 'That\'s not right. Please try again.'; input.value = ''; input.focus(); }
      } },
        h('label', { for: 'gate', class: 'gate-q' }, `What is ${a} × ${b}?`), input, err,
        h('button', { class: 'btn primary', type: 'submit' }, 'Continue')),
    ));
}

function parentArea() {
  applySettings();
  const ps = store.profiles();
  const s = store.settings;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  mount(root,
    topBar({ back: home, title: 'Grown-ups', showParent: false }),
    h('main', { class: 'screen' },
      h('h1', {}, 'Grown-ups area'),
      h('section', { class: 'card' },
        h('h2', {}, 'Players'),
        ps.length ? ps.map((p) => playerReport(p)) : h('p', { class: 'muted' }, 'No players yet.'),
        h('button', { class: 'btn primary', onclick: () => newPlayer(parentArea) }, '➕ Add a player')),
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
        h('h2', {}, 'Privacy & data'),
        h('p', {}, 'All progress is stored only on this device. Nothing is sent to us or anyone else. No ads, no tracking.'),
        h('button', { class: 'link-btn', onclick: () => privacyPage(parentArea) }, 'Read the privacy notice'),
        h('button', { class: 'btn danger', onclick: () => {
          if (confirm('Delete ALL players and progress on this device? This cannot be undone.')) { store.deleteAll(); home(); }
        } }, '🗑️ Delete all data')),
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
    h('h3', {}, `${p.avatar} ${p.name}`),
    h('p', { class: 'muted small' }, `⭐ ${p.stars} stars · ${p.missions} missions · ${p.stickers.length} stickers`),
    h('div', { class: 'row' }, h('span', {}, 'Grade: '), gradeSel),
    h('div', { class: 'table-wrap' }, h('table', {},
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Subject'), h('th', { scope: 'col' }, 'Level'), h('th', { scope: 'col' }, 'First-try'), h('th', { scope: 'col' }, 'Answered'), h('th', { scope: 'col' }, 'Note'))),
      h('tbody', {}, rows))),
    h('p', { class: 'muted small' }, 'Level adjusts automatically within the grade: up after correct answers, down after misses. "First-try" is the share answered right without a hint.'),
    h('button', { class: 'btn danger small', onclick: () => { if (confirm(`Delete ${p.name} and all their progress?`)) { store.deleteProfile(p.id); parentArea(); } } }, `Delete ${p.name}`));
}

function privacyPage(back) {
  mount(root,
    topBar({ back, title: 'Privacy', showParent: false }),
    h('main', { class: 'screen prose' },
      h('h1', {}, 'Privacy notice'),
      h('p', {}, 'Cosmo\'s Star Academy is made for children in Pre-K through grade 5. We designed it to collect no personal information.'),
      h('ul', {},
        h('li', {}, 'No accounts, no email, no sign-up.'),
        h('li', {}, 'A player\'s nickname, avatar, grade and progress are saved only in this browser on this device (local storage). They are never sent to us or anyone else.'),
        h('li', {}, 'No ads, no analytics, no tracking, no third-party scripts, and no links out of the game for children.'),
        h('li', {}, 'Read-aloud uses your device\'s built-in voice. Some devices may use their own online voice service; see your device settings.'),
        h('li', {}, 'You can delete a player or all data at any time in the Grown-ups area. Clearing your browser data also removes it.')),
      h('p', { class: 'muted small' }, 'This notice describes the app as built. Have it reviewed by qualified counsel before public launch.'),
      h('button', { class: 'btn secondary', onclick: back }, 'Back'),
    ));
}

// ---------- start
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
if (store.active()) starMap(); else home();

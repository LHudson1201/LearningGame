// Grown-ups account page (Phase 2, ADRs 0001, 0005, 0006, 0007, 0008).
// - Sign up, log in, log out, forgot and reset password, Continue with Google (Supabase Auth, PKCE).
// - After sign-in the device is "set up": a local flag with the account id only (see ../js/setup.js).
// - Players (children) are added here by a grown-up: nickname and grade only, saved on this device.
// - Deleting players or data, and changing email or password, need a sign-in in the last 5 minutes.
// - Reached only through the grown-ups gate; returns to kid mode after 5 minutes without input.
// Only the project URL and publishable key are used (config.js). Never a secret key.
import { h, mount } from '../js/ui.js';
import { createStore } from '../js/store.js';
import { GRADES, GRADE_LABEL } from '../js/util.js';
import { robotSvg } from '../js/robot.js';
import { showGate, passedRecently, clearPass } from '../js/gate.js';
import { writeSetup, clearSetup } from '../js/setup.js';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js';
import { CONTACT } from '../js/contact.js';

const root = document.getElementById('app');
const store = createStore();
const HERE = `${location.origin}${location.pathname}`;
const KID_MODE = new URL('../', location.href).href;
const FRESH_MS = 5 * 60 * 1000;
const IDLE_MS = 5 * 60 * 1000;
const MIN_PASSWORD = 8;

let sb = null;
let recovering = false;
let gateOpen = passedRecently();
let notice = '';
let shown = null; // 'in' or 'out': which kind of screen render() last chose
let quiet = false; // true while confirming identity, so the sign-in event doesn't redraw the page

// ---------- idle: back to kid mode
let idle = null;
const backToKids = () => { clearPass(); location.assign(KID_MODE); };
const armIdle = () => { clearTimeout(idle); idle = setTimeout(backToKids, IDLE_MS); };
['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, armIdle, { passive: true }));
armIdle();

// ---------- shared pieces
const topBar = (title = 'Grown-ups account') => h('header', { class: 'topbar' },
  h('button', { class: 'icon-btn', 'aria-label': 'Back to kid mode', onclick: backToKids }, '⬅️'),
  h('div', { class: 'topbar-title' }, title),
  h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, '🔒'));

const field = (id, label, attrs = {}) => [h('label', { for: id }, label), h('input', { id, name: id, ...attrs })];
const errorBox = () => h('p', { class: 'error', role: 'alert' });
const noticeBox = () => {
  const n = notice; notice = '';
  return n ? h('p', { class: 'notice', role: 'status' }, n) : null;
};

/** Friendly text for Supabase Auth errors. Never says whether an email has an account. */
function friendly(err, fallback = 'Something went wrong. Please try again.') {
  const code = err && (err.code || err.error_code);
  const map = {
    invalid_credentials: 'That email and password don\'t match. Try again, or reset your password.',
    email_not_confirmed: 'Please confirm your email first. Check your inbox for our message.',
    weak_password: `Please choose a stronger password (at least ${MIN_PASSWORD} characters, not a common one).`,
    same_password: 'That is your current password. Please choose a new one.',
    over_email_send_rate_limit: 'Too many emails were sent. Please wait a few minutes and try again.',
    over_request_rate_limit: 'Too many tries. Please wait a few minutes and try again.',
    user_already_exists: 'Check your email to finish setting up, or log in.',
    email_exists: 'Check your email to finish setting up, or log in.',
    reauthentication_needed: 'Please sign in again first.',
  };
  if (map[code]) return map[code];
  if (err && /fetch|network/i.test(String(err.message))) return 'Can\'t reach the sign-in service. Check the internet connection and try again.';
  return fallback;
}

async function busy(btn, fn) {
  btn.disabled = true;
  try { return await fn(); } finally { btn.disabled = false; }
}

// ---------- signed out
function signIn() {
  const [el, email] = field('email', 'Email', { type: 'email', autocomplete: 'email', required: true, 'data-autofocus': true });
  const [pl, password] = field('password', 'Password', { type: 'password', autocomplete: 'current-password', required: true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Log in');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Grown-ups: sign in'),
      noticeBox(),
      h('p', {}, 'Sign in once on this device so your child can play. Children never sign in.'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        busy(submit, async () => {
          const { error } = await sb.auth.signInWithPassword({ email: email.value.trim(), password: password.value });
          if (error) { err.textContent = friendly(error); password.value = ''; password.focus(); }
        });
      } }, el, email, pl, password, err, submit,
      h('button', { class: 'link-btn', type: 'button', onclick: forgot }, 'Forgot password?')),
      googleBlock(),
      h('p', { class: 'center' }, 'New here? ', h('button', { class: 'link-btn', onclick: signUp }, 'Create a free account')),
      privacyBlock(),
    ));
}

function googleBlock(requireAdult = null) {
  const err = errorBox();
  const btn = h('button', { class: 'btn secondary google', type: 'button', onclick: () => busy(btn, async () => {
    if (requireAdult && !requireAdult.checked) { err.textContent = 'Please confirm you are a parent or guardian, 18 or older.'; requireAdult.focus(); return; }
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: HERE } });
    if (error) err.textContent = friendly(error);
  }) }, 'Continue with Google');
  return h('section', { class: 'card center' }, btn, err,
    h('p', { class: 'muted small' }, 'Use your own Google account, not your child\'s. By continuing you confirm you are a parent or guardian, 18 or older.'));
}

function signUp() {
  const [el, email] = field('email', 'Your email', { type: 'email', autocomplete: 'email', required: true, 'data-autofocus': true });
  const [pl, password] = field('password', `Choose a password (at least ${MIN_PASSWORD} characters)`, { type: 'password', autocomplete: 'new-password', required: true, minlength: String(MIN_PASSWORD) });
  const adult = h('input', { type: 'checkbox', id: 'adult', required: true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Create account');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Create a grown-up account'),
      h('p', {}, 'For parents and guardians. We ask only for your email and a password. Your child\'s players stay on this device.'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        if (!adult.checked) { err.textContent = 'Please confirm you are a parent or guardian, 18 or older.'; return; }
        if (password.value.length < MIN_PASSWORD) { err.textContent = `Please use at least ${MIN_PASSWORD} characters.`; password.focus(); return; }
        busy(submit, async () => {
          const { data, error } = await sb.auth.signUp({ email: email.value.trim(), password: password.value, options: { emailRedirectTo: HERE } });
          if (error) { err.textContent = friendly(error); return; }
          if (!data.session) checkEmail('We sent you an email. Open the link in it on this device to finish creating your account.');
        });
      } }, el, email, pl, password,
      h('label', { class: 'check', for: 'adult' }, adult, ' I am a parent or guardian, 18 or older.'),
      err, submit),
      googleBlock(adult),
      h('p', { class: 'center' }, 'Already have an account? ', h('button', { class: 'link-btn', onclick: signIn }, 'Log in')),
      privacyBlock(),
    ));
}

function forgot() {
  const [el, email] = field('email', 'Your email', { type: 'email', autocomplete: 'email', required: true, 'data-autofocus': true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Send reset link');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Reset your password'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        busy(submit, async () => {
          const { error } = await sb.auth.resetPasswordForEmail(email.value.trim(), { redirectTo: HERE });
          if (error && error.code && /rate_limit/.test(error.code)) { err.textContent = friendly(error); return; }
          checkEmail('If that email has an account, we sent a link to reset the password. Open it on this device.');
        });
      } }, el, email, err, submit),
      h('button', { class: 'link-btn', onclick: signIn }, 'Back to log in'),
    ));
}

function checkEmail(text) {
  mount(root, topBar(),
    h('main', { class: 'screen center' },
      h('div', { class: 'hero', 'aria-hidden': 'true' }, '📬'),
      h('h1', {}, 'Check your email'),
      h('p', {}, text),
      h('button', { class: 'btn secondary', 'data-autofocus': true, onclick: signIn }, 'Back to log in'),
    ));
}

function newPassword() {
  const [pl, password] = field('password', `New password (at least ${MIN_PASSWORD} characters)`, { type: 'password', autocomplete: 'new-password', required: true, minlength: String(MIN_PASSWORD), 'data-autofocus': true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Save new password');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Choose a new password'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        if (password.value.length < MIN_PASSWORD) { err.textContent = `Please use at least ${MIN_PASSWORD} characters.`; return; }
        busy(submit, async () => {
          const { error } = await sb.auth.updateUser({ password: password.value });
          if (error) { err.textContent = friendly(error); return; }
          recovering = false;
          notice = 'Your password was changed.';
          render();
        });
      } }, pl, password, err, submit),
    ));
}

// ---------- signed in
const isFresh = (user) => Date.now() - Date.parse(user.last_sign_in_at || 0) < FRESH_MS;
const hasPassword = (user) => (user.identities || []).some((i) => i.provider === 'email') || (user.app_metadata && user.app_metadata.provider === 'email');

/** Run `action` only after a sign-in in the last 5 minutes; otherwise ask the grown-up to sign in again. */
async function withFreshSignIn(what, action) {
  const { data } = await sb.auth.getSession();
  const user = data.session && data.session.user;
  if (!user) return render();
  if (isFresh(user)) return action(user);
  if (!hasPassword(user)) {
    mount(root, topBar(),
      h('main', { class: 'screen' },
        h('h1', {}, 'Confirm it\'s you'),
        h('p', {}, `To ${what}, please sign in with Google again. Then choose it again within 5 minutes.`),
        h('button', { class: 'btn primary', 'data-autofocus': true, onclick: () => sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: HERE } }) }, 'Confirm with Google'),
        h('button', { class: 'btn secondary', onclick: render }, 'Cancel')));
    return null;
  }
  const [pl, password] = field('password', 'Your password', { type: 'password', autocomplete: 'current-password', required: true, 'data-autofocus': true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Confirm');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Confirm it\'s you'),
      h('p', {}, `To ${what}, please enter your password again.`),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        busy(submit, async () => {
          quiet = true;
          try {
            const { data: d, error } = await sb.auth.signInWithPassword({ email: user.email, password: password.value });
            if (error) { err.textContent = friendly(error); password.value = ''; return; }
            action(d.user);
          } finally { setTimeout(() => { quiet = false; }, 0); }
        });
      } }, pl, password, err, submit),
      h('button', { class: 'btn secondary', onclick: render }, 'Cancel')));
  return null;
}

function playerRow(p) {
  return h('li', { class: 'player-row' },
    h('span', { class: 'mini-robot' }, p.robot ? robotSvg(p.robot, { size: 44, label: false }) : h('span', { 'aria-hidden': 'true' }, '❔')),
    h('span', { class: 'player-row-name' }, h('strong', {}, p.name), h('span', { class: 'muted small' }, ` · ${GRADE_LABEL[p.grade] || p.grade}${p.robot ? '' : ' · robot not built yet'}`)),
    h('button', { class: 'btn primary small', onclick: () => handOff(p) }, `Play as ${p.name}`),
    h('button', { class: 'btn danger small', 'aria-label': `Delete ${p.name}`, onclick: () => withFreshSignIn(`delete ${p.name}`, () => {
      if (confirm(`Delete ${p.name} and all their progress on this device? This cannot be undone.`)) { store.deleteProfile(p.id); notice = `${p.name} was deleted.`; }
      render();
    }) }, 'Delete'));
}

function handOff(p) {
  store.setActive(p.id);
  mount(root, topBar(),
    h('main', { class: 'screen center' },
      h('div', { class: 'hero', 'aria-hidden': 'true' }, '🤝'),
      h('h1', {}, `Hand the device to ${p.name}`),
      h('p', {}, p.robot ? `${p.name}'s robot is ready to fly.` : `${p.name} will build their own robot next.`),
      h('button', { class: 'btn primary big', 'data-autofocus': true, onclick: backToKids }, `Start kid mode for ${p.name} 🚀`),
      h('button', { class: 'link-btn', onclick: render }, 'Back to the account page'),
    ));
}

function addPlayerForm() {
  const [nl, nick] = field('nick', 'Nickname', { type: 'text', maxlength: '16', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', placeholder: 'e.g. Star Kid' });
  const grade = h('select', { id: 'grade' }, GRADES.map((g) => h('option', { value: g, selected: g === 'K' }, GRADE_LABEL[g])));
  const err = errorBox();
  return h('form', { class: 'form', onsubmit: (e) => {
    e.preventDefault();
    const n = nick.value.trim();
    if (!n) { err.textContent = 'Please type a nickname.'; nick.focus(); return; }
    handOff(store.addProfile({ name: n, grade: grade.value }));
  } },
  h('h3', {}, 'Add a player'),
  nl, nick,
  h('p', { class: 'muted small' }, 'Use a nickname, not your child\'s full name. It is saved only on this device.'),
  h('label', { for: 'grade' }, 'Grade'), grade,
  h('p', { class: 'muted small' }, 'Each subject starts easy and adjusts as your child plays. You can change the grade later.'),
  err,
  h('button', { class: 'btn primary', type: 'submit' }, '➕ Add player'));
}

function accountHome(user) {
  const ps = store.profiles();
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Grown-ups account'),
      noticeBox(),
      h('p', { class: 'muted' }, 'Signed in as ', h('strong', {}, user.email || 'your account'), '. This device is set up for kid mode.'),
      h('section', { class: 'card' },
        h('h2', {}, 'Players on this device'),
        ps.length ? h('ul', { class: 'player-list' }, ps.map(playerRow)) : h('p', { class: 'muted' }, 'No players yet. Add one below.'),
        addPlayerForm()),
      h('button', { class: 'btn primary big', onclick: backToKids }, 'Go to kid mode 🚀'),
      h('section', { class: 'card' },
        h('h2', {}, 'Data on this device'),
        h('p', {}, 'Players and progress are saved only in this browser on this device. They are not sent to our servers.'),
        h('button', { class: 'btn danger', onclick: () => withFreshSignIn('delete all players on this device', () => {
          if (confirm('Delete ALL players and progress on this device? This cannot be undone.')) { store.deleteAll(); notice = 'All players on this device were deleted.'; }
          render();
        }) }, '🗑️ Delete all players on this device')),
      h('section', { class: 'card' },
        h('h2', {}, 'Your account'),
        hasPassword(user) ? h('button', { class: 'btn secondary', onclick: () => withFreshSignIn('change your password', changePassword) }, 'Change password') : null,
        h('button', { class: 'btn secondary', onclick: () => withFreshSignIn('change your email', changeEmail) }, 'Change email'),
        h('button', { class: 'btn secondary', onclick: signOut }, 'Sign out on this device'),
        h('p', { class: 'muted small' }, `Delete your account: ${CONTACT.email ? `email ${CONTACT.email} from the address you signed up with` : 'contact the app owner (contact details will be published before launch)'}. We delete it by hand and confirm by email. Players on this device are not affected; delete them above.`)),
      privacyBlock(),
    ));
}

function changePassword() {
  const [pl, password] = field('password', `New password (at least ${MIN_PASSWORD} characters)`, { type: 'password', autocomplete: 'new-password', required: true, minlength: String(MIN_PASSWORD), 'data-autofocus': true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Save');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Change password'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        if (password.value.length < MIN_PASSWORD) { err.textContent = `Please use at least ${MIN_PASSWORD} characters.`; return; }
        busy(submit, async () => {
          const { error } = await sb.auth.updateUser({ password: password.value });
          if (error) { err.textContent = friendly(error); return; }
          notice = 'Your password was changed.';
          render();
        });
      } }, pl, password, err, submit),
      h('button', { class: 'btn secondary', onclick: render }, 'Cancel')));
}

function changeEmail() {
  const [el, email] = field('email', 'New email', { type: 'email', autocomplete: 'email', required: true, 'data-autofocus': true });
  const err = errorBox();
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Save');
  mount(root, topBar(),
    h('main', { class: 'screen' },
      h('h1', {}, 'Change email'),
      h('form', { class: 'form', onsubmit: (e) => {
        e.preventDefault();
        busy(submit, async () => {
          const { error } = await sb.auth.updateUser({ email: email.value.trim() }, { emailRedirectTo: HERE });
          if (error) { err.textContent = friendly(error); return; }
          notice = 'Check your email (old and new address) to confirm the change.';
          render();
        });
      } }, el, email, err, submit),
      h('button', { class: 'btn secondary', onclick: render }, 'Cancel')));
}

async function signOut() {
  if (!confirm('Sign out on this device? Kids can finish the mission they are on. After that, a grown-up needs to sign in again before they can play.')) return;
  await sb.auth.signOut({ scope: 'local' });
  clearSetup();
  notice = 'You are signed out on this device.';
  render();
}

function privacyBlock() {
  return h('details', { class: 'card privacy' },
    h('summary', {}, 'Privacy: what we keep'),
    h('ul', {},
      h('li', {}, 'Your account: your email address and a protected password, kept by our sign-in provider (Supabase), plus an account role. With Google, Google also shares your name and profile picture link; we do not use them.'),
      h('li', {}, 'Children: nothing about your child is sent to our servers. Players (nickname, grade, robot, progress) stay in this browser on this device.'),
      h('li', {}, 'This device keeps a "set up" note with your account number, so kid mode can open without signing in. Signing out removes it.'),
      h('li', {}, 'Supabase records sign-in events and your IP address in its logs. Our web host (Netlify) records the IP address of devices that load the app. No ads, no analytics, no tracking.'),
      h('li', {}, `Who we are: ${CONTACT.name}. ${CONTACT.email ? `Contact: ${CONTACT.email}.` : 'Contact details will be published before launch.'}`)),
    h('p', { class: 'muted small' }, 'Draft notice; to be reviewed by counsel before public launch.'));
}

// ---------- start
async function render() {
  if (!gateOpen) {
    showGate(root, { header: topBar('Grown-ups only'), onPass: () => { gateOpen = true; render(); },
      note: 'You must be a parent or guardian, 18 or older, to use this page.' });
    return;
  }
  if (!sb) return;
  const { data } = await sb.auth.getSession();
  const session = data.session;
  if (session) writeSetup(session.user.id);
  shown = session ? 'in' : 'out';
  if (recovering && session) return newPassword();
  if (session) return accountHome(session.user);
  return signIn();
}

function urlError() {
  const params = new URLSearchParams(location.search + location.hash.replace(/^#/, '&'));
  const desc = params.get('error_description') || params.get('error');
  if (desc) notice = /expired|invalid/i.test(desc) ? 'That link has expired or was already used. Please try again.' : 'Sign-in did not finish. Please try again.';
  if (params.has('code') || desc) history.replaceState(null, '', HERE);
}

async function boot() {
  if (!globalThis.supabase || typeof globalThis.supabase.createClient !== 'function') {
    mount(root, topBar(), h('main', { class: 'screen center' }, h('h1', {}, 'Sign-in could not load'),
      h('p', {}, 'Please check the internet connection and reload this page.'),
      h('button', { class: 'btn secondary', onclick: backToKids }, 'Back to kid mode')));
    return;
  }
  sb = globalThis.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
  });
  sb.auth.onAuthStateChange((event, session) => {
    // Keep this callback synchronous; Supabase calls inside it can deadlock, so render later.
    if (event === 'PASSWORD_RECOVERY') recovering = true;
    if (event === 'SIGNED_OUT') clearSetup();
    if (session && session.user) writeSetup(session.user.id);
    // Redraw only when the kind of screen must change, so a grown-up filling in a form is not interrupted.
    const redraw = event === 'PASSWORD_RECOVERY' || (event === 'SIGNED_IN' && shown === 'out' && !quiet) || (event === 'SIGNED_OUT' && shown === 'in');
    if (redraw) setTimeout(render, 0);
  });
  // Let supabase-js finish reading any ?code= from a Google, confirm-email or reset link
  // before the URL is cleaned; cleaning it first would break those sign-ins.
  try { await sb.auth.initialize(); } catch { /* shown as signed out */ }
  urlError();
  render();
}

boot();

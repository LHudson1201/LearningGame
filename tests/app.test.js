// Store behaviour, the service worker file list, and privacy guardrails in the shipped code.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore, KEY, STARS_PER_STICKER } from '../app/js/store.js';
import { STYLES, COLORS, robotParts, robotName, isValidRobot } from '../app/js/robot.js';
import { makeChallenge, checkAnswer, lockedFor, MAX_TRIES, LOCK_MS } from '../app/js/gate.js';
import { readSetup, writeSetup, clearSetup, SETUP_KEY } from '../app/js/setup.js';

const APP = fileURLToPath(new URL('../app/', import.meta.url));
const SUPABASE_ORIGIN = 'https://theaohgwehultqzpbvmg.supabase.co';
const VENDOR_SHA256 = '41d8bb734a812c41b876a55beb410fe817b5f3910effa2c0cae5199efdd1e474';
const rel = (f) => relative(APP, f).split('\\').join('/');
const isAccount = (f) => rel(f).startsWith('account/');
const isVendor = (f) => rel(f).startsWith('account/vendor/');
const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k), m }; };

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p))); else out.push(p);
  }
  return out;
}

test('store saves players, stars and stickers, and deletes everything', () => {
  const mem = memory();
  const s = createStore(mem);
  const p = s.addProfile({ name: '  Zoe  ', grade: '2' });
  assert.equal(p.name, 'Zoe');
  let sticker = null;
  for (let i = 0; i < STARS_PER_STICKER; i++) sticker = s.record(p.id, 'math', { rating: 2, firstTry: true, star: true }).newSticker || sticker;
  assert.ok(sticker);
  const again = createStore(mem);
  assert.equal(again.active().stars, STARS_PER_STICKER);
  assert.equal(again.active().stickers.length, 1);
  assert.equal(again.active().stats.math.answered, STARS_PER_STICKER);
  again.deleteAll();
  assert.equal(mem.getItem(KEY), null);
  assert.equal(createStore(mem).profiles().length, 0);
});

test('store survives corrupted data', () => {
  const mem = memory();
  mem.setItem(KEY, '{not json');
  assert.equal(createStore(mem).profiles().length, 0);
});

test('changing grade restarts levels', () => {
  const s = createStore(memory());
  const p = s.addProfile({ name: 'A', grade: '1' });
  s.record(p.id, 'math', { rating: 4.4, firstTry: true, star: true });
  s.setGrade(p.id, '2');
  assert.equal(s.active().grade, '2');
  assert.ok(s.active().ratings.math < 2);
});

test('players get a robot only from valid codes, and older emoji players are kept', () => {
  const mem = memory();
  mem.setItem(KEY, JSON.stringify({ v: 1, profiles: [{ id: 'old', name: 'Kai', avatar: '👽', grade: '1', ratings: {}, history: {}, stats: {}, stars: 3, stickers: [], missions: 1 }], activeId: 'old' }));
  const s = createStore(mem);
  assert.equal(s.active().name, 'Kai');
  assert.equal(s.active().robot, undefined);
  s.setRobot('old', { style: 'style_b', color: 'teal' });
  assert.deepEqual(createStore(mem).active().robot, { style: 'style_b', color: 'teal' });
  assert.equal(createStore(mem).active().avatar, undefined);
  s.setRobot('old', { style: 'boy', color: 'teal' });
  assert.deepEqual(createStore(mem).active().robot, { style: 'style_b', color: 'teal' });
  assert.equal(s.addProfile({ name: 'B', grade: 'K', robot: { style: 'x', color: 'y' } }).robot, null);
});

test('every robot style and color draws, with an accessible name', () => {
  assert.equal(STYLES.length, 3);
  assert.deepEqual(STYLES.map((x) => x.id), ['style_a', 'style_b', 'style_c']);
  assert.deepEqual(STYLES.map((x) => x.label), ['Boy robot', 'Girl robot', 'Just a robot']);
  assert.equal(COLORS.length, 8);
  assert.equal(new Set(COLORS.map((c) => c.cue)).size, 8, 'each color has its own shape cue');
  const allowed = new Set(['path', 'rect', 'circle', 'ellipse', 'line', 'polygon', 'polyline']);
  for (const st of STYLES) for (const c of COLORS) {
    const r = { style: st.id, color: c.id };
    assert.ok(isValidRobot(r));
    const parts = robotParts(r);
    assert.ok(parts.length > 10);
    for (const [tag, attrs] of parts) {
      assert.ok(allowed.has(tag), tag);
      for (const v of Object.values(attrs)) assert.ok(!/NaN|undefined/.test(String(v)), `${st.id}/${c.id} ${tag}`);
    }
    // Amber eyes in every color (ADR 0010).
    assert.ok(parts.some(([t, a]) => t === 'ellipse' && a.fill === '#ffb703'));
    assert.match(robotName(r), new RegExp(`^${c.name} robot with`));
  }
  assert.equal(isValidRobot({ style: 'boy', color: 'orange' }), false);
});

test('grown-ups gate: harder questions, lockout after wrong tries', () => {
  for (let i = 0; i < 50; i++) {
    const ch = makeChallenge();
    assert.ok(ch.answer >= 36 && ch.answer <= 171, ch.text);
    assert.match(ch.text, /^What is /);
  }
  const mem = memory();
  const ch = makeChallenge(() => 0.1);
  for (let i = 1; i < MAX_TRIES; i++) assert.equal(checkAnswer(ch, '1', mem, 1000), 'wrong');
  assert.equal(checkAnswer(ch, '1', mem, 1000), 'locked');
  assert.equal(checkAnswer(ch, String(ch.answer), mem, 2000), 'locked', 'right answer is refused while locked');
  assert.ok(lockedFor(mem, 2000) > 0);
  assert.equal(checkAnswer(ch, String(ch.answer), mem, 1000 + LOCK_MS + 1), 'pass');
  assert.equal(checkAnswer(ch, '', mem, 1000 + LOCK_MS + 2), 'wrong');
});

test('set-up flag holds only the account id and the date', () => {
  const mem = memory();
  assert.equal(readSetup(mem), null);
  writeSetup('abc-123', mem);
  const v = JSON.parse(mem.getItem(SETUP_KEY));
  assert.deepEqual(Object.keys(v).sort(), ['accountId', 'linkedAt']);
  assert.equal(readSetup(mem).accountId, 'abc-123');
  clearSetup(mem);
  assert.equal(readSetup(mem), null);
  mem.setItem(SETUP_KEY, '{"accountId":""}');
  assert.equal(readSetup(mem), null);
});

test('service worker precaches every kids\' file and never the account page', async () => {
  const sw = await readFile(join(APP, 'sw.js'), 'utf8');
  const listed = new Set([...sw.matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter((f) => f !== 'account/'));
  const all = (await walk(APP)).map(rel).filter((f) => f !== 'sw.js');
  const kids = all.filter((f) => !f.startsWith('account/'));
  for (const f of kids) assert.ok(listed.has(f), `sw.js is missing ${f}`);
  for (const f of listed) if (f) assert.ok(kids.includes(f), `sw.js lists ${f}, which is not a kids' file`);
  assert.match(sw, /ACCOUNT_PATH/);
});

test('kids\' area: no outside requests, trackers, inline scripts or sign-in code', async () => {
  for (const f of await walk(APP)) {
    if (isAccount(f) || !/\.(js|html|css|webmanifest)$/.test(f)) continue;
    const src = await readFile(f, 'utf8');
    assert.ok(!/https?:\/\/(?!www\.w3\.org)/.test(src), `${rel(f)} references an external URL`);
    assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket)\s*\(/.test(src) || f.endsWith('sw.js'), `${rel(f)} makes network calls`);
    assert.ok(!/innerHTML|outerHTML|eval\(/.test(src), `${rel(f)} uses innerHTML or eval`);
    assert.ok(!/supabase\.[a-z]|createClient|auth\.(getSession|getUser)|sb_publishable|['"`]sb-/i.test(src), `${rel(f)} touches sign-in code or tokens`);
    assert.ok(!/from\s+['"][^'"]*account\//.test(src), `${rel(f)} imports from the account page`);
    if (f.endsWith('.html')) assert.ok(!/<script(?![^>]*src=)/.test(src) && !/ style=/.test(src), 'inline script or style in HTML');
  }
});

test('account page: only the Supabase project is reached, never with a secret key', async () => {
  for (const f of await walk(APP)) {
    if (!isAccount(f) || isVendor(f) || !/\.(js|html)$/.test(f)) continue;
    const src = await readFile(f, 'utf8');
    for (const [url] of src.matchAll(/https?:\/\/[^\s'"`;)]+/g)) assert.equal(url, SUPABASE_ORIGIN, `${rel(f)} references ${url}`);
    assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket)\s*\(/.test(src), `${rel(f)} makes its own network calls`);
    assert.ok(!/innerHTML|outerHTML|eval\(/.test(src), `${rel(f)} uses innerHTML or eval`);
    if (f.endsWith('.html')) assert.ok(!/<script(?![^>]*src=)/.test(src) && !/ style=/.test(src), 'inline script or style in HTML');
  }
  for (const f of await walk(APP)) {
    if (isVendor(f)) continue;
    const src = await readFile(f, 'utf8').catch(() => '');
    assert.ok(!/sb_secret_|service_role\s*[:=]|SUPABASE_SERVICE_ROLE/i.test(src), `${rel(f)} contains a secret key`);
  }
  const cfg = await readFile(join(APP, 'account/config.js'), 'utf8');
  assert.match(cfg, /sb_publishable_/);
});

test('vendored supabase-js matches its recorded checksum', async () => {
  const buf = await readFile(join(APP, 'account/vendor/supabase.js'));
  assert.equal(createHash('sha256').update(buf).digest('hex'), VENDOR_SHA256);
  const readme = await readFile(join(APP, 'account/vendor/README.md'), 'utf8');
  assert.ok(readme.includes(VENDOR_SHA256));
});

test('headers: strict CSP for kids, Supabase only for the account page, no CSP on /*', async () => {
  const toml = await readFile(fileURLToPath(new URL('../netlify.toml', import.meta.url)), 'utf8');
  const blocks = toml.split('[[headers]]').slice(1).map((b) => ({ path: b.match(/for = "([^"]+)"/)[1], csp: (b.match(/Content-Security-Policy = "([^"]+)"/) || [])[1] }));
  const by = Object.fromEntries(blocks.map((b) => [b.path, b.csp]));
  assert.equal(by['/*'], undefined, 'no CSP on /*, so policies never overlap');
  for (const p of ['/', '/index.html', '/sw.js']) assert.match(by[p], /connect-src 'self'$/);
  assert.match(by['/account/*'], new RegExp(`connect-src 'self' ${SUPABASE_ORIGIN}$`));
  const html = await readFile(join(APP, 'index.html'), 'utf8');
  assert.match(html, /http-equiv="Content-Security-Policy" content="[^"]*connect-src 'self';/);
});

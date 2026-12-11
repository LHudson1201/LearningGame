// Store behaviour, the service worker file list, and privacy guardrails in the shipped code.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore, KEY, STARS_PER_STICKER } from '../app/js/store.js';

const APP = fileURLToPath(new URL('../app/', import.meta.url));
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
  const p = s.addProfile({ name: '  Zoe  ', avatar: '🤖', grade: '2' });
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
  const p = s.addProfile({ name: 'A', avatar: '👽', grade: '1' });
  s.record(p.id, 'math', { rating: 4.4, firstTry: true, star: true });
  s.setGrade(p.id, '2');
  assert.equal(s.active().grade, '2');
  assert.ok(s.active().ratings.math < 2);
});

test('service worker precaches every app file', async () => {
  const sw = await readFile(join(APP, 'sw.js'), 'utf8');
  const listed = new Set([...sw.matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]));
  const files = (await walk(APP)).map((f) => relative(APP, f).split('\\').join('/')).filter((f) => f !== 'sw.js');
  for (const f of files) assert.ok(listed.has(f), `sw.js is missing ${f}`);
  for (const f of listed) if (f) assert.ok(files.includes(f), `sw.js lists ${f}, which does not exist`);
});

test('no third-party requests, trackers or inline scripts in the app', async () => {
  for (const f of await walk(APP)) {
    if (!/\.(js|html|css|webmanifest)$/.test(f)) continue;
    const src = await readFile(f, 'utf8');
    assert.ok(!/https?:\/\/(?!www\.w3\.org)/.test(src), `${relative(APP, f)} references an external URL`);
    assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket)\s*\(/.test(src) || f.endsWith('sw.js'), `${relative(APP, f)} makes network calls`);
    assert.ok(!/innerHTML|outerHTML|eval\(/.test(src), `${relative(APP, f)} uses innerHTML or eval`);
    if (f.endsWith('.html')) assert.ok(!/<script(?![^>]*src=)/.test(src) && !/ style=/.test(src), 'inline script or style in HTML');
  }
});

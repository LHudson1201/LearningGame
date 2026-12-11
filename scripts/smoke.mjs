// End-to-end check in a phone-sized Chromium (Phase 2 flow):
//  1. First launch: kid mode asks for a grown-up; the gate leads to the account page, which loads
//     the sign-in form. Requests to Supabase are blocked here (no live project in tests).
//  2. Simulate a signed-in grown-up: write the local set-up flag and add a player on the device.
//  3. The child builds a robot (Style -> Color -> Done), plays three missions, opens the
//     grown-ups area through the gate; then kid mode reloads offline.
//  4. Signed out mid-session: the mission finishes, then kid mode asks for a grown-up.
// Fails on console errors, CSP violations, or any request from kid mode that leaves the site.
// Run: npm run smoke   (screenshots go to .smoke/)
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { start } from './serve.mjs';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const PORT = 8123;
const SUPABASE = 'https://theaohgwehultqzpbvmg.supabase.co';
const server = await start(PORT);
const base = `http://localhost:${PORT}/`;
await mkdir('.smoke', { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['Pixel 7'] });
const page = await ctx.newPage();
const problems = [];
const supabaseCalls = [];
await ctx.route(`${SUPABASE}/**`, (route) => { supabaseCalls.push(route.request().url()); route.abort(); });
page.on('console', (m) => { if (m.type() === 'error' && !/supabase\.co|net::ERR_FAILED/.test(m.text())) problems.push(`console: ${m.text()}`); });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
page.on('request', (r) => {
  const u = r.url();
  if (u.startsWith(base) || u.startsWith('data:')) return;
  if (u.startsWith(SUPABASE) && page.url().includes('/account/')) return; // the account page may call Supabase
  problems.push(`outside request: ${u} (from ${page.url()})`);
});
const shot = (n) => page.screenshot({ path: `.smoke/${n}.png`, fullPage: true });

const WORDS = { three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, twelve: 12, thirteen: 13, fourteen: 14,
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };
async function passGate() {
  const q = await page.locator('.gate-q').textContent();
  const m = q.match(/What is (\w+) (?:×|times) (\w+)\?/);
  const n = (w) => (/^\d+$/.test(w) ? Number(w) : WORDS[w]);
  await page.fill('#gate', String(n(m[1]) * n(m[2])));
  await page.getByRole('button', { name: 'Continue' }).click();
}

// 1. First launch
await page.goto(base);
await page.getByRole('heading', { name: /Welcome to Cosmo/ }).waitFor();
await shot('1-first-launch');
await page.getByRole('button', { name: 'Grown-ups: start here' }).click();
await page.fill('#gate', '1');
await page.getByRole('button', { name: 'Continue' }).click();
const wrongShown = await page.getByText('That\'s not right').isVisible();
await passGate();
await page.waitForURL('**/account/');
await page.getByRole('heading', { name: 'Grown-ups: sign in' }).waitFor();
await shot('2-account-sign-in');
await page.getByRole('button', { name: 'Create a free account' }).click();
await page.getByLabel('I am a parent or guardian, 18 or older.').waitFor();
await shot('3-account-sign-up');
const accountOk = true;

// 2. Simulate the signed-in grown-up adding a player on this device.
await page.evaluate(async () => {
  const { writeSetup } = await import('../js/setup.js');
  const { createStore } = await import('../js/store.js');
  writeSetup('00000000-0000-4000-8000-000000000001');
  createStore().addProfile({ name: 'Nova', grade: '2' });
});

// 3. Kid mode: build a robot
await page.goto(base);
await page.getByRole('heading', { name: 'Pick a robot' }).waitFor();
const styleLabels = await page.locator('.style-label').allTextContents();
await shot('4-robot-style');
await page.getByRole('button', { name: 'Just a robot' }).click();
await page.getByRole('heading', { name: 'Pick a color' }).waitFor();
await page.getByRole('button', { name: 'Ocean teal' }).click();
await shot('5-robot-color');
await page.getByRole('button', { name: 'Done ✓' }).click();
await page.getByRole('heading', { name: 'This is you!' }).waitFor();
await shot('6-robot-done');
await page.getByRole('button', { name: /Blast off/ }).click();
await page.getByRole('heading', { name: 'Star Map' }).waitFor();
await shot('7-star-map');

async function playMission(planet, prefix, { signOutMidway = false } = {}) {
  await page.getByRole('button', { name: new RegExp(planet) }).click();
  for (let i = 0; i < 12; i++) {
    if (await page.getByRole('heading', { name: /Mission complete|Rocket boost/ }).isVisible()) break;
    await page.locator('.choice').first().waitFor();
    if (i === 0 && prefix) await shot(`${prefix}-question`);
    if (i === 1 && signOutMidway) await page.evaluate(() => localStorage.removeItem('cosmo-star-academy.setup'));
    const n = await page.locator('.choice').count();
    for (let k = 0; k < n; k++) {
      const b = page.locator('.choice').nth(k);
      if (await b.isDisabled()) continue;
      await b.click();
      if (await page.locator('.btn.primary.big:not(.hidden)').count()) break;
    }
    await page.locator('.btn.primary.big:not(.hidden)').click();
  }
  await page.getByRole('heading', { name: /Mission complete|Rocket boost/ }).waitFor();
  if (prefix) await shot(`${prefix}-end`);
  await page.getByRole('button', { name: /Star map/ }).click();
}
await playMission('Number Planet', '8-math');
await playMission('Story Moon');
await playMission('Spelling Station');
const stars = await page.locator('.stars-pill').textContent();

await page.getByRole('button', { name: 'Grown-ups area' }).click();
await passGate();
await page.getByRole('heading', { name: 'Grown-ups area' }).waitFor();
await shot('9-grown-ups');
await page.getByRole('button', { name: 'Done' }).click();

const sw = await page.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()));
await page.evaluate(() => navigator.serviceWorker.ready);
await page.reload();
await ctx.setOffline(true);
await page.reload();
await page.getByRole('heading', { name: /Star Map|Who's flying/ }).waitFor();
const offlineOk = true;
await ctx.setOffline(false);

// 4. Signed out during a mission: the mission finishes, then a grown-up is needed.
if (!(await page.getByRole('heading', { name: 'Star Map' }).isVisible())) await page.getByRole('button', { name: /Nova/ }).click();
await playMission('Number Planet', null, { signOutMidway: true });
const askedForGrownUp = await page.getByRole('heading', { name: /Welcome to Cosmo/ }).isVisible();
await shot('10-signed-out');

await browser.close();
server.close();
const kidSupabase = supabaseCalls.length;
console.log({ wrongShown, accountOk, styleLabels, stars, serviceWorker: sw, offlineOk, askedForGrownUp, supabaseRequestsFromAccountPage: kidSupabase, problems });
if (problems.length || !sw || !askedForGrownUp || !wrongShown || styleLabels.length !== 3) process.exit(1);

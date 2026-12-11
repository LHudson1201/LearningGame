// End-to-end check in a phone-sized Chromium: set up a player, play a full mission, open the
// grown-ups area, and confirm there are no console errors, CSP violations or outside requests.
// Run: npm run smoke   (screenshots go to .smoke/)
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { start } from './serve.mjs';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const PORT = 8123;
const server = await start(PORT);
const base = `http://localhost:${PORT}/`;
await mkdir('.smoke', { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['Pixel 7'] });
const page = await ctx.newPage();
const problems = [];
page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
page.on('request', (r) => { if (!r.url().startsWith(base) && !r.url().startsWith('data:')) problems.push(`outside request: ${r.url()}`); });
const shot = (n) => page.screenshot({ path: `.smoke/${n}.png`, fullPage: true });

await page.goto(base);
await page.getByRole('button', { name: 'Set up a player' }).click();
await page.fill('#nick', 'Nova');
await page.selectOption('#grade', '2');
await shot('1-new-player');
await page.getByRole('button', { name: /Blast off/ }).click();
await page.getByRole('heading', { name: 'Star Map' }).waitFor();
await shot('2-star-map');

async function playMission(planet, prefix) {
  await page.getByRole('button', { name: new RegExp(planet) }).click();
  for (let i = 0; i < 12; i++) {
    if (await page.getByRole('heading', { name: /Mission complete|Rocket boost/ }).isVisible()) break;
    await page.locator('.choice').first().waitFor();
    if (i === 0) await shot(`${prefix}-question`);
    const n = await page.locator('.choice').count();
    for (let k = 0; k < n; k++) {
      const b = page.locator('.choice').nth(k);
      if (await b.isDisabled()) continue;
      await b.click();
      if (await page.locator('.btn.primary.big:not(.hidden)').count()) break;
    }
    if (i === 0) await shot(`${prefix}-feedback`);
    await page.locator('.btn.primary.big:not(.hidden)').click();
  }
  await page.getByRole('heading', { name: /Mission complete|Rocket boost/ }).waitFor();
  await shot(`${prefix}-end`);
  await page.getByRole('button', { name: /Star map/ }).click();
}
await playMission('Number Planet', '3-math');
await playMission('Story Moon', '4-reading');
await playMission('Spelling Station', '5-spelling');

const stars = await page.locator('.stars-pill').textContent();
await page.getByRole('button', { name: 'Grown-ups area' }).click();
const q = await page.locator('.gate-q').textContent();
const [, a, b] = q.match(/(\d+) × (\d+)/);
await page.fill('#gate', String(Number(a) * Number(b)));
await page.getByRole('button', { name: 'Continue' }).click();
await page.getByRole('heading', { name: 'Grown-ups area' }).waitFor();
await shot('6-parent');

const sw = await page.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()));
const manifest = await page.evaluate(async () => (await (await fetch('manifest.webmanifest')).json()).name);

// Offline reload should still work from the service worker cache.
await page.evaluate(() => navigator.serviceWorker.ready);
await page.reload();
await ctx.setOffline(true);
await page.reload();
const offlineOk = await page.getByRole('heading', { name: 'Star Map' }).isVisible();
await ctx.setOffline(false);

await browser.close();
server.close();
console.log({ stars, serviceWorker: sw, manifest, offlineOk, problems });
if (problems.length || !sw || !offlineOk) process.exit(1);

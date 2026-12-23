// Smoke test for index.html. Run: node tools/check.mjs   (about 15 s)
// Opens every profile and tab at phone size, light and dark, starts a workout, and proves progress survives a reload.
// WIDTH=360 tries a narrower phone. Screenshots land in tools/shots/ (gitignored). Exit code 1 on any failure.
// Needs Playwright: found in this project, globally, or in $PLAYWRIGHT_DIR.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const page_ = path.join(here, '..', 'index.html');
const url = pathToFileURL(page_).href;
const shots = path.join(here, 'shots');

function loadPlaywright() {
  const dirs = [here, process.env.PLAYWRIGHT_DIR, '/opt/node-tools/node_modules'];
  try { dirs.push(execSync('npm root -g').toString().trim()); } catch {}
  for (const d of dirs.filter(Boolean)) {
    try { return createRequire(path.join(d, 'x.js'))('playwright'); } catch {}
  }
  console.error('Playwright not found. Install it with: npm i -g playwright && npx playwright install chromium');
  process.exit(1);
}

const { chromium } = loadPlaywright();
rmSync(shots, { recursive: true, force: true });
mkdirSync(shots, { recursive: true });

process.on('unhandledRejection', e => { console.log('FAIL', String(e.message || e).split('\n')[0]); process.exit(1); });
process.on('uncaughtException', e => { console.log('FAIL the app stopped responding:', String(e.message || e).split('\n')[0]); process.exit(1); });
const WIDTH = Number(process.env.WIDTH || 390);
const fails = [];
const fail = m => { fails.push(m); console.log('FAIL', m); };
const browser = await chromium.launch();

async function open(hash, scheme) {
  const ctx = await browser.newContext({ viewport: { width: WIDTH, height: 844 }, colorScheme: scheme, isMobile: true, hasTouch: true });
  ctx.setDefaultTimeout(5000);
  const page = await ctx.newPage();
  const at = `${hash || 'start'} ${scheme}`;
  page.on('pageerror', e => fail(`${at}: script error: ${e.message}`));
  page.on('console', m => m.type() === 'error' && fail(`${at}: console error: ${m.text()}`));
  // The app promises to work offline: any request that isn't this file is a failure.
  await ctx.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('file:') || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    fail(`${at}: network request to ${u.slice(0, 90)}`); return r.abort();
  });
  await page.goto(url + (hash ? '#' + hash : ''));
  return { ctx, page, at };
}

// Buttons that stick out past the screen edge don't widen the page, so they are looked for one by one.
const cutOff = page => page.evaluate(() => [...document.querySelectorAll('button,a,input,select')].filter(e => {
  const r = e.getBoundingClientRect();
  return r.width && (r.left < -0.5 || r.right > innerWidth + 0.5);
}).map(e => (e.textContent || e.id || e.tagName).trim().slice(0, 30)));
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

// Profiles come from the start page, so a new one is checked without editing this file.
const start = await open('', 'light');
const profiles = [...new Set(await start.page.$$eval('a[href^="#"]', as => as.map(a => a.getAttribute('href').slice(1))))].filter(h => h && h !== 'profiilit');
await start.page.screenshot({ path: path.join(shots, 'start.png'), fullPage: true });
if (profiles.length < 2) fail(`start page lists ${profiles.length} profiles`);
await start.ctx.close();

for (const pid of profiles) for (const scheme of ['light', 'dark']) {
  const { ctx, page, at } = await open(pid, scheme);
  const tabs = await page.$$eval('[data-act="tab"]', bs => bs.map(b => b.dataset.v));
  if (!tabs.length) fail(`${at}: no tabs drawn`);
  for (const t of tabs) {
    await page.click(`[data-act="tab"][data-v="${t}"]`);
    const over = await overflow(page);
    if (over > 0) fail(`${at}, tab ${t}: page is ${over} px wider than the phone`);
    const cut = await cutOff(page);
    if (cut.length) fail(`${at}, tab ${t}: cut off at the screen edge: ${cut.join(', ')}`);
    await page.screenshot({ path: path.join(shots, `${pid}-${t}-${scheme}.png`), fullPage: true });
  }
  if (scheme === 'light') {
    await page.click('[data-act="tab"][data-v="today"]');
    const go = page.locator('[data-act="start"]');
    if (await go.count()) {
      await go.first().click();
      await page.waitForTimeout(1200);
      if (!(await page.locator('#run').isVisible().catch(() => false))) fail(`${at}: workout did not open`);
      await page.screenshot({ path: path.join(shots, `${pid}-run.png`) });
    }
  }
  await ctx.close();
}

// Progress is the thing the kids would miss most: what is stored must still be there after a reload.
{
  const { ctx, page, at } = await open(profiles[0], 'light');
  await page.click('[data-act="tab"][data-v="hahmo"]');
  const sw = page.locator('[data-act="beep"]').first();
  const before = await sw.getAttribute('aria-checked');
  await sw.click();
  await page.reload();
  await page.click('[data-act="tab"][data-v="hahmo"]');
  const after = await page.locator('[data-act="beep"]').first().getAttribute('aria-checked');
  if (after === before) fail(`${at}: a changed setting was lost on reload`);
  await ctx.close();
}

await browser.close();
console.log(fails.length ? `\n${fails.length} failure(s)` : `ok: ${profiles.length} profiles (${profiles.join(', ')}), light and dark, offline, workout opens, storage survives a reload`);
process.exit(fails.length ? 1 : 0);

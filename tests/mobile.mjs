// Manual check, not run in CI: `npm run build && node tests/mobile.mjs`
// Needs a browser: `npx playwright install chromium` once, or CHROMIUM_PATH=/path/to/chrome.
// Opens every page at 360px wide and fails if anything overflows horizontally.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const PAGES = ['/', '/certifications/', '/projects/cargosentinel/', '/projects/hackagou-2025/'];
const BASE = 'http://localhost:4321';
const SHOTS = process.env.SHOTS_DIR ?? 'screenshots';

const server = spawn('npx', ['astro', 'preview', '--port', '4321'], { stdio: 'ignore' });
let failed = false;
try {
  for (let i = 0; i < 50; i++) {
    try { await fetch(BASE); break; } catch { await new Promise((r) => setTimeout(r, 200)); }
  }
  mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  );
  for (const width of [360, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 740 } });
    for (const path of PAGES) {
      await page.goto(BASE + path);
      const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
      const ok = scroll <= width;
      failed ||= !ok;
      console.log(`${ok ? 'OK  ' : 'FAIL'} ${width}px ${path} (scrollWidth ${scroll})`);
      const name = path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home';
      await page.screenshot({ path: `${SHOTS}/${name}-${width}.png`, fullPage: true });
    }
    await page.close();
  }
  await browser.close();
} finally {
  server.kill();
}
process.exit(failed ? 1 : 0);

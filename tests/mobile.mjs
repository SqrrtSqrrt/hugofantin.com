// Manual check, not run in CI: `npm run build && node tests/mobile.mjs`
// Needs a browser: `npx playwright install chromium` once, or CHROMIUM_PATH=/path/to/chrome.
// Opens every page at 360px wide and fails if anything overflows horizontally.
import { chromium } from 'playwright';
import { serveDist } from '../scripts/serve-dist.mjs';
import { mkdirSync } from 'node:fs';

const PAGES = ['/', '/resume/', '/certifications/', '/projects/cargosentinel/', '/projects/hackagou-2025/'];
const SHOTS = process.env.SHOTS_DIR ?? 'screenshots';

const server = await serveDist();
const BASE = server.url;
let failed = false;
try {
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
  server.close();
}
process.exit(failed ? 1 : 0);

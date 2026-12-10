// Builds the resume PDF by printing the /resume/ page, so the page and the PDF never drift apart.
//
//   npm run build && node scripts/resume-pdf.mjs                 -> public/resume.pdf (public, no phone)
//   PHONE="04xx xxx xxx" OUT=~/Resume.pdf node scripts/resume-pdf.mjs   -> private copy for applications
//
// The phone number is added at print time only and never written to the repo.
// Needs a browser: `npx playwright install chromium` once, or CHROMIUM_PATH=/path/to/chrome.
import { chromium } from 'playwright';
import { serveDist } from './serve-dist.mjs';
import { resolve } from 'node:path';

const OUT = resolve(process.env.OUT ?? 'public/resume.pdf');
const PHONE = process.env.PHONE ?? '';

if (PHONE && OUT.startsWith(resolve('public'))) {
  console.error('Refusing to write a resume with a phone number into public/.');
  process.exit(1);
}

const server = await serveDist();
try {
  const url = `${server.url}/resume/`;
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  );
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  if (PHONE) {
    await page.evaluate((phone) => {
      const first = document.querySelector('.resume-contact span');
      const span = document.createElement('span');
      span.textContent = phone;
      first.after(span);
    }, PHONE);
  }
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log(`Wrote ${OUT}`);
} finally {
  server.close();
}

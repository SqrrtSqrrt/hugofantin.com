import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readPage } from './helpers.mjs';

const html = () => readPage('/resume');

test('resume page shows the resume as HTML', () => {
  const h = html();
  assert.match(h, /<h1[^>]*>Hugo Fantin<\/h1>/);
  for (const s of ['Projects &amp; competitions', 'CargoSentinel', 'HacKagou 2025', 'Top 5 finalist',
    'ENGIE Pacifique Informatique', 'Angular', 'Spring Boot', 'Master of Cyber Security']) {
    assert.ok(h.includes(s), s);
  }
});

test('resume page offers the PDF download', () => {
  assert.match(html(), /<a[^>]+href="\/resume\.pdf"[^>]+download/);
});

test('resume page holds no phone number', () => {
  assert.doesNotMatch(html(), /\b04\d{2}\s?\d{3}\s?\d{3}\b/);
});

test('nav and hero point to the resume page', () => {
  const home = readPage('/');
  assert.ok(home.includes('href="/resume/"'));
  assert.match(html(), /<a href="\/resume\/" aria-current="page"/);
});

test('published resume PDF is one page', async () => {
  const { execFileSync } = await import('node:child_process');
  const info = execFileSync('pdfinfo', ['public/resume.pdf'], { encoding: 'utf8' });
  assert.match(info, /^Pages:\s+1$/m);
});

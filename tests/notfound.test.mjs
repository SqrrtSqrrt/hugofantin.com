import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DIST, distExists } from './helpers.mjs';

const html = () => readFileSync(DIST + '404.html', 'utf8');

test('a custom 404 page is built', () => {
  assert.ok(distExists('404.html'));
  assert.match(html(), /What are you looking for\?/);
});

test('404 page points back to the real pages', () => {
  const h = html();
  for (const href of ['href="/"', 'href="/#projects"', 'href="/certifications/"', 'href="/#contact"']) {
    assert.ok(h.includes(href), href);
  }
});

test('404 page is kept out of search results', () => {
  const h = html();
  assert.match(h, /<meta name="robots" content="noindex"/);
  assert.ok(!h.includes('rel="canonical"'));
  const sitemap = readFileSync(DIST + 'sitemap-0.xml', 'utf8');
  assert.ok(!sitemap.includes('404'));
});

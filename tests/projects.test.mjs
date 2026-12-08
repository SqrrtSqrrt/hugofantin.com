import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readPage, distExists, buildWith } from './helpers.mjs';

test('featured projects get a page', () => {
  assert.match(readPage('/projects/cargosentinel'), /<h1[^>]*>CargoSentinel<\/h1>/);
  assert.match(readPage('/projects/hackagou-2025'), /<h1[^>]*>HacKagou 2025<\/h1>/);
});

test('non-featured projects get no page', () => {
  assert.ok(!distExists('projects/async-checker/index.html'));
});

test('drafts are not published', () => {
  const r = buildWith({
    'src/content/projects/draft-test.md':
      '---\ntitle: Draft test\nsummary: x\ntags: []\nfeatured: true\norder: 9\ndraft: true\n---\nBody\n',
  });
  assert.equal(r.status, 0, r.output);
  assert.ok(!existsSync(join(r.dist, 'projects/draft-test')));
  assert.ok(!readFileSync(join(r.dist, 'index.html'), 'utf8').includes('Draft test'));
});

test('hackagou proof links', () => {
  const h = readPage('/projects/hackagou-2025');
  assert.ok(h.includes('https://www.hackagou.nc/edition2025-classement.html'));
  assert.ok(h.includes('href="https://www.youtube.com/watch?v=S0ffQg7e-Xg"'));
  assert.ok(h.includes('21st of 78'));
  assert.ok(!h.includes('<iframe'));
});

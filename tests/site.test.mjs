import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DIST, readPage, distExists, distFiles } from './helpers.mjs';

test('home page is English and canonical', () => {
  const html = readPage('/');
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/hugofantin\.com\/"/);
});

test('CNAME targets the domain', () => {
  assert.equal(readFileSync(DIST + 'CNAME', 'utf8').trim(), 'hugofantin.com');
});

test('sitemap is generated', () => {
  assert.ok(distExists('sitemap-index.xml'));
});

test('personal gmail never leaks', () => {
  for (const f of distFiles()) {
    assert.ok(!readFileSync(f, 'latin1').includes(['@', 'gmail', '.com'].join('')), f);
  }
});

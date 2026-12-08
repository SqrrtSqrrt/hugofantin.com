import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { distFiles } from './helpers.mjs';

const pages = () =>
  distFiles().filter((f) => f.endsWith('.html')).map((f) => [f, readFileSync(f, 'utf8')]);

test('no third-party requests', () => {
  for (const [f, h] of pages()) {
    assert.doesNotMatch(h, /<(script|img|iframe|source|video|audio)[^>]+src="(https?:)?\/\//i, f);
    assert.doesNotMatch(h, /<link[^>]+href="(https?:)?\/\/(?!hugofantin\.com)/i, f);
    assert.ok(!h.includes('<iframe'), f);
  }
});

test('images have alt text', () => {
  for (const [f, h] of pages()) {
    for (const img of h.match(/<img[^>]*>/g) ?? []) assert.match(img, /alt="[^"]+"/, `${f}: ${img}`);
  }
});

test('one h1 per page', () => {
  for (const [f, h] of pages()) assert.equal((h.match(/<h1[\s>]/g) ?? []).length, 1, f);
});

test('og image is set', () => {
  for (const [f, h] of pages()) {
    assert.ok(h.includes('<meta property="og:image" content="https://hugofantin.com/og.png"'), f);
  }
});

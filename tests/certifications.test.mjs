import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readPage } from './helpers.mjs';

const html = () => readPage('/certifications');

test('lists every certification', () => {
  const h = html();
  for (const s of ['ISC2 Certified in Cybersecurity', 'CompTIA Security+', 'Blue Team Level 1']) {
    assert.ok(h.includes(s), s);
  }
});

test('empty groups are hidden', () => {
  const h = html();
  assert.doesNotMatch(h, /<h2[^>]*>\s*Earned\s*<\/h2>/);
  assert.doesNotMatch(h, /<h2[^>]*>\s*In progress\s*<\/h2>/);
  assert.match(h, /<h2[^>]*>\s*Planned\s*<\/h2>/);
});

test('no empty fields', () => {
  const h = html();
  for (const s of ['undefined', 'null', 'Target: <']) assert.ok(!h.includes(s), s);
});

test('nav marks the current page', () => {
  assert.match(html(), /<a href="\/certifications\/" aria-current="page"/);
});

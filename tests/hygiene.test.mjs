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

test('strict content security policy on every page', () => {
  for (const [f, h] of pages()) {
    const m = h.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
    assert.ok(m, f);
    for (const d of ["default-src 'self'", "script-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"]) {
      assert.ok(m[1].includes(d), `${f}: ${d}`);
    }
    assert.ok(!m[1].includes('unsafe-inline'), f);
    // Would break CSS over plain HTTP before the HTTPS certificate exists; Enforce HTTPS does the upgrade.
    assert.ok(!m[1].includes('upgrade-insecure-requests'), f);
  }
});

test('no inline scripts or styles', () => {
  for (const [f, h] of pages()) {
    // Only JSON-LD data blocks are allowed: browsers never execute them.
    for (const tag of h.match(/<script[^>]*>/g) ?? []) {
      assert.equal(tag, '<script type="application/ld+json">', `${f}: ${tag}`);
    }
    assert.doesNotMatch(h, /<style[\s>]|\sstyle="/, f);
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWith } from './helpers.mjs';

const cert = (body) => ({ 'src/content/certifications/bad.md': `---\n${body}\n---\n` });

test('an earned certification without verifyUrl fails the build', () => {
  const r = buildWith(cert('name: Bad\nissuer: X\nstatus: earned\ndate: "2027-03"'));
  assert.notEqual(r.status, 0);
});

test('an unknown certification status fails the build', () => {
  const r = buildWith(cert('name: Bad\nissuer: X\nstatus: done'));
  assert.notEqual(r.status, 0);
});

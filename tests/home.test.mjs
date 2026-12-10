import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { readPage, distExists } from './helpers.mjs';

const html = () => readPage('/');

test('hero states who and what', () => {
  const h = html();
  for (const s of ['Hugo Fantin', 'Griffith University', 'defensive security', 'July 2028', 'Brisbane / Gold Coast']) {
    assert.ok(h.includes(s), s);
  }
});

test('featured projects come first, in order', () => {
  const h = html();
  const a = h.indexOf('CargoSentinel');
  const b = h.indexOf('HacKagou 2025');
  const c = h.indexOf('Other projects');
  assert.ok(a > -1 && a < b && b < c, `${a} ${b} ${c}`);
});

test('case study links exist', () => {
  const h = html();
  assert.ok(h.includes('href="/projects/cargosentinel/"'));
  assert.ok(h.includes('href="/projects/hackagou-2025/"'));
});

test('contact links', () => {
  const h = html();
  assert.ok(h.includes('mailto:contact@hugofantin.com'));
  assert.ok(h.includes('https://www.linkedin.com/in/hugo-fantin-5a11ba374'));
  assert.ok(h.includes('https://github.com/SqrrtSqrrt'));
});

test('resume button links to the resume page, and the PDF is published', () => {
  assert.ok(existsSync('public/resume.pdf'), 'public/resume.pdf is missing');
  assert.ok(html().includes('href="/resume/"'));
  assert.ok(distExists('resume.pdf'));
});

test('public resume holds no phone number or street address', () => {
  const text = execFileSync('pdftotext', ['public/resume.pdf', '-'], { encoding: 'utf8' });
  assert.doesNotMatch(text, /\b04\d{2}\s?\d{3}\s?\d{3}\b/, 'phone number');
  assert.doesNotMatch(text, /\bStreet\b/i, 'street address');
  assert.doesNotMatch(text, /gmail/i, 'personal email');
});

test('certifications preview links to the full page', () => {
  const h = html();
  assert.ok(h.includes('href="/certifications/"'));
  assert.ok(h.includes('Planned'));
});

test('structured data describes Hugo as a Person', () => {
  const m = html().match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(m, 'no JSON-LD block');
  const data = JSON.parse(m[1]);
  const person = data['@graph'].find((n) => n['@type'] === 'Person');
  assert.equal(person.name, 'Hugo Fantin');
  assert.equal(person.url, 'https://hugofantin.com/');
  assert.equal(person.email, 'mailto:contact@hugofantin.com');
  assert.ok(person.sameAs.includes('https://www.linkedin.com/in/hugo-fantin-5a11ba374'));
  assert.ok(person.sameAs.includes('https://github.com/SqrrtSqrrt'));
  assert.equal(person.affiliation.name, 'Griffith University');
  assert.ok(data['@graph'].some((n) => n['@type'] === 'WebSite'));
});

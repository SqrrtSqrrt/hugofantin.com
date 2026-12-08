import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('no personal email address in tracked files or history', () => {
  const pattern = ['[a-z0-9._-]+', '@', 'gmail', '\\.com'].join('');
  const revs = execFileSync('git', ['rev-list', '--all'], { encoding: 'utf8' }).trim().split('\n');
  let hits = '';
  try {
    hits = execFileSync('git', ['grep', '-iIE', pattern, ...revs, '--'], { encoding: 'utf8' });
  } catch (e) {
    if (e.status !== 1) throw e; // 1 = no match
  }
  assert.equal(hits, '', hits);
});

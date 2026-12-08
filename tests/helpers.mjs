import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const DIST = new URL('../dist/', import.meta.url).pathname;

/** Reads the built HTML for a route such as '/' or '/certifications'. */
export function readPage(route) {
  const clean = route.replace(/^\/|\/$/g, '');
  const file = clean ? join(DIST, clean, 'index.html') : join(DIST, 'index.html');
  return readFileSync(file, 'utf8');
}

export function distExists(rel) {
  return existsSync(join(DIST, rel));
}

/** Every file under dist/, as absolute paths. */
export function distFiles(dir = DIST) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? distFiles(p) : [p];
  });
}

import { cpSync, mkdtempSync, symlinkSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname } from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = new URL('../', import.meta.url).pathname;

/**
 * Copies the site to a temp folder, adds `files` ({ relPath: content }),
 * runs `astro build` there and returns { status, output, dist }.
 */
export function buildWith(files) {
  const dir = mkdtempSync(join(tmpdir(), 'site-'));
  for (const name of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json']) {
    cpSync(join(ROOT, name), join(dir, name), { recursive: true });
  }
  symlinkSync(join(ROOT, 'node_modules'), join(dir, 'node_modules'));
  for (const [rel, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), content);
  }
  const run = spawnSync('npx', ['astro', 'build'], { cwd: dir, encoding: 'utf8' });
  return { status: run.status, output: run.stdout + run.stderr, dist: join(dir, 'dist') };
}

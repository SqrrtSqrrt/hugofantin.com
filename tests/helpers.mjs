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

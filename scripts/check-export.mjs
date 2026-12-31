#!/usr/bin/env node
// Checks the static export in out/: every page exists and every local link,
// image and file referenced from the HTML resolves to a real file.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = 'out';
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const pages = ['index.html', '404.html', 'projects/bfhotel/index.html', 'projects/bf-property/index.html',
  'projects/bf-property-mobile/index.html', 'projects/dictionary/index.html'];

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const errors = [];
for (const p of pages) if (!existsSync(join(out, p))) errors.push(`missing page: ${p}`);

for (const file of walk(out).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#|data:)/.test(url)) continue;
    if (base && !url.startsWith(base + '/')) { errors.push(`${file}: link without base path: ${url}`); continue; }
    let path = decodeURI(url.slice(base.length).split(/[?#]/)[0]);
    if (path.endsWith('/')) path += 'index.html';
    if (!existsSync(join(out, path))) errors.push(`${file}: broken link: ${url}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`export OK: ${pages.length} pages checked, base path "${base}"`);

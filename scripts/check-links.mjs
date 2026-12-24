/**
 * Verifies every internal href="/..." link inside built dist/ HTML files resolves
 * to an existing built page or asset.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function targetExists(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  const rel = clean.replace(/^\//, '');
  const candidates = [
    path.join(DIST, rel),
    path.join(DIST, rel, 'index.html'),
    path.join(DIST, `${rel}.html`),
  ];
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

const files = walkHtml(DIST);
const broken = [];
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const relFile = path.relative(DIST, file);
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/_astro/') || href.startsWith('/pagefind/')) continue;
    if (!targetExists(href)) broken.push(`${relFile} -> ${href}`);
  }
}

if (broken.length > 0) {
  console.error(`Broken internal links found (${broken.length}):`);
  for (const b of broken) console.error(`  - ${b}`);
  process.exit(1);
}
console.log(`Internal link check passed across ${files.length} HTML files.`);

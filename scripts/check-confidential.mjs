import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { extractScannableText, findTerms, loadTerms } from '../src/lib/confidential.ts';

const ROOT = process.cwd();
const TARGETS = [
  { dir: 'dist', ext: /\.(html|xml|txt|json|svg|webmanifest)$/ },
  { dir: 'src/content', ext: /\.(md|mdx|json|ya?ml)$/ },
  // A képregényes változat saját forrása (a feliratai, a szkriptjei); a buildje a dist/comic alatt van.
  { dir: 'comic/src', ext: /\.(astro|ts|js|md)$/ },
];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const fileTerms = existsSync('.confidential-terms') ? readFileSync('.confidential-terms', 'utf8') : undefined;
const terms = loadTerms(process.env.CONFIDENTIAL_TERMS, fileTerms);

if (terms.length === 0) {
  const msg = 'Titoktartási kapu: a tiltólista üres (CONFIDENTIAL_TERMS vagy .confidential-terms).';
  if (process.env.CI === 'true') {
    console.error(msg);
    process.exit(1);
  }
  console.warn(`${msg} Helyben csak a beépített jegykulcs-minták futnak.`);
}

let failed = 0;
for (const { dir, ext } of TARGETS) {
  if (!existsSync(dir)) continue;
  for (const file of walk(dir).filter((f) => ext.test(f))) {
    const text = extractScannableText(readFileSync(file, 'utf8'));
    for (const hit of findTerms(text, terms)) {
      const n = terms.indexOf(hit.term);
      const label = n >= 0 ? `tiltott szó #${n + 1}` : 'beépített minta';
      console.error(`${relative(ROOT, file)}:${hit.index}  ${label}`);
      failed++;
    }
  }
}

if (failed) {
  console.error(`Titoktartási kapu: ${failed} találat.`);
  process.exit(1);
}
console.log(`Titoktartási kapu: tiszta (${terms.length} tiltott szó és minta).`);

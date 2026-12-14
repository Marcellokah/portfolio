// A közös Markdown a v2 esettanulmányaira mutat (/munkak/…, /en/work/…); a képregényes buildben ezek a
// /comic alatti megfelelőjükre íródnak át, hogy a látogató a választott változatban maradjon.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'dist/comic';
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
let n = 0;
for (const f of walk(ROOT).filter((f) => f.endsWith('.html'))) {
  const s = readFileSync(f, 'utf8');
  const out = s.replace(/href="\/(munkak|en\/work)\//g, (_, p) => (n++, `href="/comic/${p}/`));
  if (out !== s) writeFileSync(f, out);
}
console.log(`comic-links: ${n} link átírva`);

import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Az éles oldal Cloudflare Pages-en fut: a fejléceket a public/_headers adja, Netlify-beállítás nincs.
describe('Cloudflare Pages beállítás', () => {
  const headers = readFileSync('public/_headers', 'utf8');
  it('biztonsági fejlécek minden útvonalra', () => {
    expect(headers).toMatch(/^\/\*\n {2}X-Content-Type-Options: nosniff$/m);
    expect(headers).toMatch(/^ {2}Referrer-Policy: strict-origin-when-cross-origin$/m);
  });
  it('a hash-elt fájlok és a betűk hosszan gyorsítótárazhatók', () => {
    expect(headers).toMatch(/^\/_astro\/\*\n {2}Cache-Control: public, max-age=31536000, immutable$/m);
    expect(headers).toMatch(/^\/fonts\/\*\n {2}Cache-Control: public, max-age=31536000, immutable$/m);
  });
  it('nincs Netlify-specifikus fájl, és a Node-verzió rögzítve van', () => {
    expect(existsSync('netlify.toml')).toBe(false);
    expect(existsSync('public/_redirects')).toBe(false);
    expect(readFileSync('.nvmrc', 'utf8').trim()).toBe('24');
  });
});

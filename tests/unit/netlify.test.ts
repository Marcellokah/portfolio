import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Netlify _redirects', () => {
  it('az /en alatti ismeretlen címek az angol 404-et kapják 404-es státusszal', () => {
    const rules = readFileSync('public/_redirects', 'utf8').split('\n').map((l) => l.trim().split(/\s+/));
    expect(rules).toContainEqual(['/en/*', '/en/404.html', '404']);
  });
  it('a régi 3D-s oldal fájljai 301-gyel az új megfelelőjükre mutatnak', () => {
    const rules = readFileSync('public/_redirects', 'utf8').split('\n').map((l) => l.trim().split(/\s+/));
    expect(rules).toContainEqual(['/og-image.jpg', '/og/hu/index.png', '301']);
    expect(rules).toContainEqual(['/logo.svg', '/favicon.svg', '301']);
  });
});

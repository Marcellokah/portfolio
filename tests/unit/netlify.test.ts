import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Netlify _redirects', () => {
  it('az /en alatti ismeretlen címek az angol 404-et kapják 404-es státusszal', () => {
    const rules = readFileSync('public/_redirects', 'utf8').split('\n').map((l) => l.trim().split(/\s+/));
    expect(rules).toContainEqual(['/en/*', '/en/404.html', '404']);
  });
});

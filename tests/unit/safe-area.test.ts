import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// viewport-fit=cover mellett fekvő iPhone-on a notch és a lekerekített sarok a tartalomba lógna, ha a margók nem
// számolnak a biztonságos sávval (a böngészős tesztkörnyezet ezt nem tudja emulálni, ezért a forrást ellenőrizzük).
describe('safe area', () => {
  it('a margó legalább akkora, mint a bal és a jobb biztonságos sáv', () => {
    const css = readFileSync('src/styles/tokens.css', 'utf8');
    const gutter = css.match(/--gutter:([^;]+);/)![1];
    expect(gutter).toContain('env(safe-area-inset-left');
    expect(gutter).toContain('env(safe-area-inset-right');
  });
  it('a lebegő fejléc a felső biztonságos sáv alatt kezdődik', () => {
    const header = readFileSync('src/components/Header.astro', 'utf8');
    expect(header).toMatch(/\.site-header \{[^}]*env\(safe-area-inset-top/);
  });
  it('a viewport kitölti a kijelzőt (viewport-fit=cover)', () => {
    expect(readFileSync('src/layouts/Base.astro', 'utf8')).toContain('viewport-fit=cover');
  });
});

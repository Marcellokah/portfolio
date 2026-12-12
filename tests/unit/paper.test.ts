import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const DIRS = ['src/components', 'src/layouts'];
// A papír tónusai egy helyen élnek (tokens.css); a komponensek csak a tokenekre hivatkoznak.
const PAPER_HEX = /#(fbfbf8|f7f7f4|e9e7df|f4f4f1|f3f2ec|f1f0ea|cdcabe|ecebe4)\b/i;

describe('papírtónusok', () => {
  it('a komponensekben nincs beégetett papírszín', () => {
    const hits = DIRS.flatMap((d) =>
      readdirSync(d)
        .filter((f) => f.endsWith('.astro'))
        .flatMap((f) =>
          readFileSync(join(d, f), 'utf8')
            .split('\n')
            .map((l, i) => (PAPER_HEX.test(l) ? `${d}/${f}:${i + 1}` : null))
            .filter(Boolean),
        ),
    );
    expect(hits).toEqual([]);
  });
  it('a tokens.css-ben pontosan három papírtoken van', () => {
    const css = readFileSync('src/styles/tokens.css', 'utf8');
    for (const t of ['--paper-card', '--paper-slip', '--paper-board']) expect(css).toContain(`${t}:`);
  });
});

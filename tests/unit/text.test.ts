import { describe, expect, it } from 'vitest';
import { keepShortHyphens } from '../../src/lib/text';

const WJ = '⁠';

describe('keepShortHyphens', () => {
  it('a rövid előtag után nem enged sortörést', () => {
    expect(keepShortHyphens('Hatósági e-ügyintézési portál')).toBe(`Hatósági e-${WJ}ügyintézési portál`);
  });
  it('a számhoz kötött toldalékot a számmal tartja', () => {
    expect(keepShortHyphens('Laravel 13-mal.')).toBe(`Laravel 13-${WJ}mal.`);
  });
  it('a hosszú összetett szót nem érinti', () => {
    expect(keepShortHyphens('AI-fejlesztői infrastruktúra')).toBe('AI-fejlesztői infrastruktúra');
  });
});

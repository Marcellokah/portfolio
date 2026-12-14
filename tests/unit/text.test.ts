import { describe, expect, it } from 'vitest';
import { fitStyle, keepShortHyphens, longestWord } from '../../src/lib/text';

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
  it('a rövid toldalékot a szóval tartja', () => {
    expect(keepShortHyphens('A korábbi, 3D-s portfólióm')).toBe(`A korábbi, 3D-${WJ}s portfólióm`);
  });
});

describe('longestWord', () => {
  it('a leghosszabb, sorban nem törhető darab hossza', () => {
    expect(longestWord('AI-asszisztens termékgazdáknak')).toBe(15);
    expect(longestWord('Hamburger-menü telefonon')).toBe(10);
    expect(longestWord('A korábbi, 3D-s portfólióm')).toBe(10);
  });
  it('fitStyle a --lw változót adja', () => {
    expect(fitStyle('Változásnapló')).toBe('--lw:13');
  });
});

import { describe, expect, it } from 'vitest';
import { LATEST, ROUNDS } from '../../src/data/changelog';

describe('változásnapló', () => {
  it('a körök 1-től folyamatosan számozottak, a dátumok nem csökkennek', () => {
    ROUNDS.forEach((r, i) => expect(r.round).toBe(i + 1));
    const dates = ROUNDS.map((r) => r.date);
    expect(dates).toEqual([...dates].sort());
  });
  it('minden körnek van magyar és angol címe és pontja, azonos számban', () => {
    for (const r of ROUNDS) {
      expect(r.hu.title.length).toBeGreaterThan(3);
      expect(r.en.title.length).toBeGreaterThan(3);
      expect(r.hu.points.length).toBe(r.en.points.length);
    }
  });
  it('a lábléc a legutolsó kört mutatja', () => {
    expect(LATEST).toBe(ROUNDS[ROUNDS.length - 1]);
  });
});

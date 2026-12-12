import { describe, expect, it } from 'vitest';
import { missingTranslations } from '../../src/lib/parity';

describe('missingTranslations', () => {
  it('visszaadja azokat a slugokat, amelyeknek hiányzik az egyik nyelve', () => {
    expect(missingTranslations(['hu/a', 'en/a', 'hu/b'])).toEqual(['b']);
  });
  it('angol-only slugot is jelez', () => {
    expect(missingTranslations(['en/c'])).toEqual(['c']);
  });
  it('teljes paritásnál üres', () => {
    expect(missingTranslations(['hu/a', 'en/a'])).toEqual([]);
  });
});

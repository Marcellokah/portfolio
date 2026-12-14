import { readdirSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

const DIR = 'src/assets/photos';
const files = readdirSync(DIR).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));

describe('portréfotók', () => {
  it('minden fotó megvan, és nincs felesleges', () => {
    expect(files.sort()).toEqual([
      'budapest-night.jpg',
      'hero-figure.png',
    ]);
  });

  it.each(files)('%s: nincs EXIF/GPS/XMP metaadat', async (f) => {
    const meta = await sharp(`${DIR}/${f}`).metadata();
    expect(meta.exif).toBeUndefined();
    expect(meta.xmp).toBeUndefined();
    expect(meta.iptc).toBeUndefined();
  });

  it.each(files)('%s: fekete-fehér', async (f) => {
    const { channels } = await sharp(`${DIR}/${f}`).stats();
    const means = channels.slice(0, 3).map((c) => c.mean);
    expect(Math.max(...means) - Math.min(...means)).toBeLessThan(1);
  });

});

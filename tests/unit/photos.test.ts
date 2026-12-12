import { readdirSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

const DIR = 'src/assets/photos';
const files = readdirSync(DIR).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));

describe('portréfotók', () => {
  it('minden fotó megvan, és nincs felesleges', () => {
    expect(files.sort()).toEqual([
      'about-doorway.jpg',
      'budapest-night.jpg',
      'hero-figure.png',
      'hero-museum-tall.jpg',
      'hero-museum-wide.jpg',
      'portrait-square.jpg',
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

  it('a négyzetes portré 1200×1200', async () => {
    const meta = await sharp(`${DIR}/portrait-square.jpg`).metadata();
    expect([meta.width, meta.height]).toEqual([1200, 1200]);
  });

  it.each(['hero-museum'])('%s: a fekvő kivágás fekvő, az álló kivágás álló', async (name) => {
    const wide = await sharp(`${DIR}/${name}-wide.jpg`).metadata();
    const tall = await sharp(`${DIR}/${name}-tall.jpg`).metadata();
    expect(wide.width! / wide.height!).toBeGreaterThan(1.5);
    expect(tall.width! / tall.height!).toBeLessThan(0.7);
    expect(wide.width!).toBeGreaterThanOrEqual(1440);
  });
});

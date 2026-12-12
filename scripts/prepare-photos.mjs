// Fotók előkészítése: kivágás, fekete-fehérre váltás; a sharp a metaadatot (EXIF/GPS/XMP) eldobja.
// Minden fotó az eredeti felvétel kivágása, generált rész nincs bennük.
// A kivágások úgy vannak megválasztva, hogy más ember ne kerüljön a képre.
// Használat: node scripts/prepare-photos.mjs <forrásmappa>   (a forrásképek nincsenek a repóban)
import sharp from 'sharp';
import { join } from 'node:path';

const SRC = process.argv[2];
const OUT = 'src/assets/photos';
if (!SRC) throw new Error('Add meg a forrásmappát.');

// Egységes fekete-fehér: szürkeárnyalat, kicsit húzott kontraszt.
const mono = (img) => img.greyscale().linear(1.08, -8).jpeg({ quality: 88, mozjpeg: true });
const cut = (file, region, name) => mono(sharp(join(SRC, file)).rotate().extract(region)).toFile(join(OUT, name));

// Múzeum (1600×2000): a jobb oldalon (x ≥ 1370, y 1335–1445) egy látogató ül. Az álló kivágásból kimarad;
// a fekvő kivágás jobb alsó sarkába belelógna, ezért azt a sarkot lágy szélű sötétítés takarja ki.
{
  const shade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="2000"><defs><radialGradient id="g"><stop offset="0.55" stop-color="#0d0d0d"/><stop offset="1" stop-color="#0d0d0d" stop-opacity="0"/></radialGradient></defs><ellipse cx="1450" cy="1420" rx="210" ry="190" fill="url(#g)"/></svg>`
  );
  const base = await sharp(join(SRC, 'muzeum-portre.jpg')).rotate().composite([{ input: shade }]).toBuffer();
  await mono(sharp(base).extract({ left: 0, top: 545, width: 1440, height: 900 })).toFile(join(OUT, 'hero-museum-wide.jpg'));
}
await cut('muzeum-portre.jpg', { left: 220, top: 300, width: 1125, height: 1700 }, 'hero-museum-tall.jpg');
// Kapualj (1440×1800): a Rólam-oldalra.
await cut('kapualj.jpg', { left: 0, top: 100, width: 1440, height: 1700 }, 'about-doorway.jpg');

// A hero alakja (hero-figure.png) nem fotó: a tulajdonos jóváhagyásával generált, tusrajz-szerű illusztráció
// (Gemini, a két saját fotója alapján). A fehér hátteret a scripts/ink-cutout.mjs vágja le róla.

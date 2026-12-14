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

// A régi múzeumi és négyzetes portrék kikerültek; jelenleg egyetlen fotó van, a budapest-night.jpg.

// A hero alakja (hero-figure.png) nem fotó: a tulajdonos jóváhagyásával generált, tusrajz-szerű illusztráció
// (Gemini, a két saját fotója alapján). A fehér hátteret a scripts/ink-cutout.mjs vágja le róla.

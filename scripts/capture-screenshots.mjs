// Használat: node scripts/capture-screenshots.mjs [spartancode|portfolio3d]
// A nyilvános oldalakról egységes képernyőképek a src/assets/shots alá.
import { chromium } from '@playwright/test';

const which = process.argv[2] ?? 'spartancode';
const OUT = 'src/assets/shots';
const sizes = { mobile: { width: 375, height: 812 }, desktop: { width: 1440, height: 900 } };

const browser = await chromium.launch();
try {
  if (which === 'spartancode') {
    for (const scheme of ['light', 'dark']) {
      for (const [name, viewport] of Object.entries(sizes)) {
        const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: 2 });
        const page = await ctx.newPage();
        await page.goto('https://spartancode.hu/', { waitUntil: 'networkidle' });
        // A tulajdonos kérése: megnyitás után legalább fél perc, hogy minden belépő animáció biztosan lefusson
        // (különben félkész, üres állapot kerül a képre).
        await page.waitForTimeout(32000);
        const file = `${OUT}/spartancode-hu-${scheme}-${name}.png`;
        await page.screenshot({ path: file });
        console.log(file);
        await ctx.close();
      }
    }
  } else {
    const ctx = await browser.newContext({ viewport: sizes.desktop, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.goto('https://marcell-almasi.netlify.app/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(10000);
    const file = `${OUT}/portfolio-3d-desktop.png`;
    await page.screenshot({ path: file });
    console.log(file);
    await ctx.close();
  }
} finally {
  await browser.close();
}

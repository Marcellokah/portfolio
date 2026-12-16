// Használat: node scripts/capture-self.mjs [alap-URL]
// Ennek az oldalnak a nyitóképe (v2), sötét témában, a munkák közé: src/assets/shots/portfolio-v2-desktop.png
import { chromium } from '@playwright/test';

const base = process.argv[2] ?? 'http://localhost:4400';
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'src/assets/shots/portfolio-v2-desktop.png' });
  console.log('src/assets/shots/portfolio-v2-desktop.png');
  await ctx.close();
} finally {
  await browser.close();
}

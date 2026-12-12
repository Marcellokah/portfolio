import { expect, test } from '@playwright/test';
import { allPages, expectNoHorizontalOverflow } from './helpers';

for (const path of allPages()) {
  test(`no-horizontal-overflow ${path}`, async ({ page }) => {
    await page.goto(path);
    await expectNoHorizontalOverflow(page);
  });

  test(`large-default-font ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'w375', 'csak a 375-ös projekten');
    await page.goto(path);
    // Elválasztás nélkül is: a Linuxos Chromiumban (CI) nincs elválasztási szótár, a hyphens: auto ott nem tör.
    await page.addStyleTag({
      content: 'html { font-size: 32px !important; } * { hyphens: manual !important; -webkit-hyphens: manual !important; }',
    });
    await expectNoHorizontalOverflow(page);
  });
}

// 400%-os nagyítás egy 1280 × 720-as ablakban = 320 × 180 CSS px (WCAG 1.4.10): nincs vízszintes görgetés,
// és billentyűzettel a fókuszált elem a nézetbe kerül.
for (const path of ['/', '/en', '/munkak/ai-infrastruktura', '/rolam']) {
  test(`zoom-400 ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'w1440', 'egyszer elég');
    await page.setViewportSize({ width: 320, height: 180 });
    await page.goto(path);
    await expectNoHorizontalOverflow(page);
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const box = await page.evaluate(() => {
        const r = (document.activeElement as HTMLElement).getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, h: innerHeight };
      });
      expect(box.bottom, `${i + 1}. Tab`).toBeGreaterThan(0);
      expect(box.top, `${i + 1}. Tab`).toBeLessThan(box.h);
    }
  });
}

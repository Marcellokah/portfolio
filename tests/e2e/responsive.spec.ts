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
      // A fókuszált elem lágyan érkezik a helyére (pl. a beúszó „Ugrás a tartalomra”, a sima görgetés): várunk rá.
      const inView = () =>
        page.evaluate(() => {
          const r = (document.activeElement as HTMLElement).getBoundingClientRect();
          return r.bottom > 0 && r.top < innerHeight;
        });
      await expect.poll(inView, { message: `${i + 1}. Tab`, timeout: 2000 }).toBe(true);
    }
  });
}

// Asztalon és tableten egy címben sem törhet szó a sor végén (2. kör: „termékgazdákna-k”). Kötőjelnél törhet.
for (const path of allPages()) {
  test(`no-broken-heading-words ${path}`, async ({ page }, info) => {
    test.skip(!['w768', 'w1440'].includes(info.project.name), 'telefonon a végszükség-törés megengedett');
    await page.goto(path);
    const broken = await page.evaluate(() => {
      const out: string[] = [];
      for (const h of document.querySelectorAll('h1, h2, h3')) {
        const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const text = n.textContent ?? '';
          const re = /[^\s\-‐–—⁠­]+/g;
          for (let m = re.exec(text); m; m = re.exec(text)) {
            const r = document.createRange();
            r.setStart(n, m.index);
            r.setEnd(n, m.index + m[0].length);
            const tops = new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top)));
            if (tops.size > 1) out.push(m[0]);
          }
        }
      }
      return out;
    });
    expect(broken, 'tört szavak a címekben').toEqual([]);
  });
}

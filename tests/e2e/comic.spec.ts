import { expect, test } from '@playwright/test';
import { comicPages, expectNoHorizontalOverflow, runAxe } from './helpers';

// A képregényes nézet ugyanaz az oldal a /comic alatt, csak a vizuális rétege más. Ezek a tesztek azt őrzik, hogy
// a szerkezet és a tartalom tényleg azonos maradjon, a linkek a nézetben maradjanak, és a keresőnek ne legyen
// kettőzött tartalom.
const v2 = (p: string) => p.replace(/^\/comic/, '') || '/';

test('minden v2-oldalnak megvan a képregényes párja', async () => {
  expect(comicPages()).toEqual(
    expect.arrayContaining(['/comic', '/comic/rolam', '/comic/valtozasok', '/comic/en', '/comic/en/about', '/comic/en/changelog', '/comic/munkak/spartancode-hu', '/comic/en/work/spartancode-hu']),
  );
});

for (const path of comicPages()) {
  test(`képregényes ${path}: azonos szerkezet és szöveg, mint ${v2(path)}`, async ({ page }) => {
    const shape = async (p: string) => {
      await page.goto(p);
      return page.evaluate(() => ({
        comps: [...document.querySelectorAll('[data-c]')].map((e) => e.getAttribute('data-c')),
        heads: [...document.querySelectorAll('main h1, main h2, main h3')].map((e) => e.textContent!.trim()),
        text: document.querySelector('main')!.innerText.replace(/\s+/g, ' ').length,
      }));
    };
    const a = await shape(v2(path));
    const b = await shape(path);
    expect(b.comps).toEqual(a.comps);
    expect(b.heads).toEqual(a.heads);
    // A hero váltógombjának felirata nézetenként más („Képregényes változat” / „Alap változat”).
    expect(Math.abs(b.text - a.text)).toBeLessThan(10);
  });

  test(`képregényes ${path}: noindex, kanonikus a v2-re, a linkek a nézetben maradnak`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-view', 'comic');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const canon = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(new URL(canon!).pathname).toBe(v2(path));
    const hrefs = await page
      .locator('a[href^="/"]:not([data-variant="v2"])')
      .evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    for (const href of hrefs) expect(href, href).toMatch(/^\/comic(\/|$|#)/);
  });

  test(`képregényes ${path}: akadálymentes, nincs vízszintes görgetés`, async ({ page }) => {
    await page.goto(path);
    await expectNoHorizontalOverflow(page);
    await runAxe(page);
  });
}

test('képregényes nézet világos témában is AAA-kontrasztú', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  for (const p of ['/comic', '/comic/munkak/spartancode-hu']) {
    await page.goto(p);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await runAxe(page);
  }
});

test('a nézetváltás megmarad, és vissza is lehet váltani', async ({ page }) => {
  await page.goto('/en');
  await page.locator('[data-stage] a[data-variant="comic"]').click();
  await expect(page).toHaveURL(/\/comic\/en$/);
  // Egy alap nézetű link a választott nézet párjára visz.
  await page.goto('/munkak/spartancode-hu');
  await expect(page).toHaveURL(/\/comic\/munkak\/spartancode-hu$/);
  // A képregényes nézetben a fejléc nézetváltója az alapra visz vissza.
  const cyc = page.locator('header a[data-view-cycle]');
  await expect(cyc).toHaveAccessibleName(/Nézet: képregényes\. Váltás erre: alap/);
  await cyc.click();
  await expect(page).toHaveURL(/\/munkak\/spartancode-hu$/);
  await expect(page).not.toHaveURL(/comic/);
  await page.goto('/comic/rolam');
  await expect(page).not.toHaveURL(/comic/);
});

test('a képregényes réteg és az írógépes betű csak a /comic oldalakon van', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('html').getAttribute('data-view')).toBeNull();
  expect(await page.content()).not.toContain('Courier Prime');
  await page.goto('/comic');
  expect(await page.content()).toContain('Courier Prime');
});

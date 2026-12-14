import { comic, expect, test } from './fixture';
import { allPages } from './helpers';

const expectedCounterpart = (path: string): string => {
  const u = new URL(path, 'https://x');
  const isEn = /^\/en(\/|$)/.test(u.pathname);
  const rest = (isEn ? u.pathname.replace(/^\/en/, '') : u.pathname).replace(/\/+$/, '');
  if (rest === '') return comic(isEn ? '/' : '/en');
  const map: Record<string, string> = isEn ? { about: 'rolam', work: 'munkak' } : { rolam: 'about', munkak: 'work' };
  const [first, ...tail] = rest.slice(1).split('/');
  const seg = map[first] ?? first;
  return comic(`${isEn ? '' : '/en'}/${[seg, ...tail].join('/')}`);
};

for (const path of allPages()) {
  test(`switcher-counterpart ${path}`, async ({ page }) => {
    await page.goto(path);
    const link = page.locator('a[data-lang-switch]');
    await expect(link).toHaveAttribute('href', expectedCounterpart(path));
    const isEn = /^\/en(\/|$)/.test(path);
    await expect(link).toHaveAttribute('hreflang', isEn ? 'hu' : 'en');
    await expect(link).toHaveAttribute('lang', isEn ? 'hu' : 'en');
    await expect(link).toHaveText(isEn ? 'Magyar' : 'English');
  });

  test(`html-lang ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', /^\/en(\/|$)/.test(path) ? 'en' : 'hu');
  });
}

test('unknown-slug-404: ismeretlen esettanulmány 404-es státuszt kap', async ({ page }) => {
  const hu = await page.goto('/munkak/nincs-ilyen');
  expect(hu?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'hu');
  const en = await page.goto('/en/work/nincs-ilyen');
  expect(en?.status()).toBe(404);
});

// A képregényes változatnak nincs saját 404-oldala: a nem létező címeket a v2 404-oldala szolgálja ki
// (a v2 tesztjei őrzik), ezért itt csak a státusz számít.

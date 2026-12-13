import { expect, test } from '@playwright/test';

const toggle = 'header button[data-theme-toggle]';

test('default-dark: ha a böngésző nem jelez preferenciát, sötét az első paintnél', async ({ page }) => {
  await page.addInitScript(() => {
    const none = (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} });
    Object.defineProperty(window, 'matchMedia', { value: none });
    document.addEventListener('readystatechange', () => {
      (window as unknown as { __early?: string }).__early ??= document.documentElement.dataset.theme;
    });
  });
  await page.goto('/');
  const early = await page.evaluate(() => (window as unknown as { __early?: string }).__early);
  expect(early).toBe('dark');
});

test('follows-system: világos rendszertéma mellett világos', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('toggle-persists: a választás újratöltés után megmarad', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const btn = page.locator(toggle);
  await expect(btn).toBeVisible();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await btn.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test.describe('JS nélkül', () => {
  test.use({ javaScriptEnabled: false });
  test('theme-no-js: a kapcsoló rejtett, a szöveg kontrasztja ≥ 7:1', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('button[data-theme-toggle]')).toHaveCount(2);
    for (const b of await page.locator('button[data-theme-toggle]').all()) await expect(b).toBeHidden();
    const ratio = await page.evaluate(() => {
      const parse = (c: string) => (c.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number);
      const lum = ([r, g, b]: number[]) =>
        [r, g, b]
          .map((v) => v / 255)
          .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
          .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
      const s = getComputedStyle(document.body);
      const a = lum(parse(s.color));
      const b = lum(parse(getComputedStyle(document.documentElement).backgroundColor));
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    });
    expect(ratio).toBeGreaterThanOrEqual(7);
  });
});

test('theme-storage-blocked: tiltott localStorage mellett nincs hiba, a kapcsoló működik', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked');
      },
    });
  });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.locator(toggle).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(errors).toEqual([]);
});

import { expect, test } from '@playwright/test';
import { allPages, runAxe } from './helpers';

for (const path of allPages()) {
  for (const scheme of ['dark', 'light'] as const) {
    test(`axe-clean ${path} (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(path);
      await runAxe(page);
    });
  }
}

test('skip-link: az első Tab a tartalomra ugró linkre visz', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toHaveAttribute('href', '#main');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('focus-visible: minden link és gomb fókuszban legalább 2 px-es körvonalat kap', async ({ page }) => {
  await page.goto('/');
  const count = await page.locator('a:visible, button:visible').count();
  for (let i = 0; i < count; i++) {
    await page.keyboard.press('Tab');
    const width = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      return el ? parseFloat(getComputedStyle(el).outlineWidth) : 0;
    });
    expect(width).toBeGreaterThanOrEqual(2);
  }
});

test('target-size: az önálló interaktív elemek legalább 44×44 px-esek', async ({ page }) => {
  await page.goto('/');
  const small = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('a, button')]
      .filter((el) => el.offsetParent !== null && !el.closest('p, li.inline, td, dd, figcaption'))
      .map((el) => ({ el: el.outerHTML.slice(0, 80), r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width < 44 || r.height < 44)
      .map(({ el, r }) => `${el} ${Math.round(r.width)}×${Math.round(r.height)}`),
  );
  expect(small).toEqual([]);
});

test('forced-colors-focus: nagy kontrasztú módban is látszik a fókusz', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const style = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement as HTMLElement);
    return { w: parseFloat(s.outlineWidth), st: s.outlineStyle };
  });
  expect(style.w).toBeGreaterThanOrEqual(2);
  expect(style.st).not.toBe('none');
});

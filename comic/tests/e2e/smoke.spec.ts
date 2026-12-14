import { expect, test } from './fixture';

test('a főoldal betölt, magyar nyelvű', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'hu');
});

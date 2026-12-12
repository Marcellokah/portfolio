import { expect, test } from '@playwright/test';
import { allPages } from './helpers';

const SITE = 'https://marcell-almasi.netlify.app';
const local = (abs: string) => abs.replace(SITE, '');
const isEn = (p: string) => /^\/en(\/|$)/.test(p);

for (const path of allPages()) {
  test(`seo-meta ${path}`, async ({ page, request }) => {
    await page.goto(path);
    await expect(page.locator('title')).toHaveCount(1);
    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc?.length ?? 0).toBeGreaterThanOrEqual(50);
    expect(desc?.length ?? 999).toBeLessThanOrEqual(160);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe(`${SITE}${path}`);

    const alt = async (l: string) => page.locator(`link[rel="alternate"][hreflang="${l}"]`).getAttribute('href');
    expect(await alt('hu')).toMatch(/^https:\/\//);
    expect(await alt('en')).toMatch(/^https:\/\//);
    expect(await alt('x-default')).toBe(await alt('hu'));

    for (const p of ['og:title', 'og:description', 'og:image', 'og:url', 'og:locale']) {
      await expect(page.locator(`meta[property="${p}"]`)).toHaveCount(1);
    }
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', isEn(path) ? 'en_US' : 'hu_HU');

    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toMatch(/^https:\/\//);
    const img = await request.get(local(og!));
    expect(img.status()).toBe(200);
    expect(img.headers()['content-type']).toContain('image/png');
    const buf = await img.body();
    expect([buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([1200, 630]);

    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.length).toBeGreaterThan(0);
    const types = ld.flatMap((t) => (JSON.parse(t)['@graph'] ?? []).map((n: { '@type': string }) => n['@type']));
    expect(types).toContain('Person');

    for (const href of [
      'https://www.linkedin.com/in/marcell-almasi/',
      'https://github.com/Marcellokah',
      'https://www.instagram.com/marcell_almasi/',
    ]) {
      await expect(page.locator(`link[rel="me"][href="${href}"]`)).toHaveCount(1);
    }
  });
}

test('a főoldal címe a teljes névvel', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Marcell Almási – Full-stack Developer, Budapest');
  await page.goto('/en');
  await expect(page).toHaveTitle('Marcell Almási – Full-stack Developer, Budapest');
});

test('a 404-oldalak noindex-esek', async ({ page }) => {
  for (const p of ['/404', '/en/404']) {
    await page.goto(p);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  }
});

test('robots.txt és sitemap', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  const index = await (await request.get('/sitemap-index.xml')).text();
  const sub = index.match(/<loc>([^<]+)<\/loc>/)![1];
  const sitemap = await (await request.get(local(sub))).text();
  for (const p of allPages().filter((p) => !p.endsWith('/404'))) {
    expect(sitemap).toContain(`<loc>${SITE}${p}</loc>`);
  }
  expect(sitemap).not.toContain('/404');
  expect(sitemap).toContain('xhtml:link');
});

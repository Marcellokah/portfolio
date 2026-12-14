import { expect, test } from '@playwright/test';
import { allPages, expectNoHorizontalOverflow, runAxe } from './helpers';

const isEn = (p: string) => /^\/en(\/|$)/.test(p);
const casePages = allPages().filter((p) => /^\/(en\/work|munkak)\//.test(p));

async function workOrder(page: import('@playwright/test').Page, en: boolean): Promise<string[]> {
  await page.goto(en ? '/en' : '/');
  const rows = await page.locator('main [data-order]').evaluateAll((els) =>
    els.map((e) => ({ order: Number(e.getAttribute('data-order')), href: e.querySelector('a')!.getAttribute('href')! })),
  );
  return rows.sort((a, b) => a.order - b.order).map((r) => r.href);
}

test('van legalább egy titkos és egy nem titkos esettanulmány mindkét nyelven', async ({ page }) => {
  for (const en of [false, true]) {
    let secret = 0;
    for (const p of casePages.filter((p) => isEn(p) === en)) {
      await page.goto(p);
      if ((await page.locator('article[data-confidential="true"]').count()) > 0) secret++;
    }
    expect(secret).toBeGreaterThan(0);
    expect(secret).toBeLessThan(casePages.filter((p) => isEn(p) === en).length);
  }
});

for (const path of casePages) {
  test(`esettanulmány ${path}`, async ({ page }) => {
    const en = isEn(path);
    const order = await workOrder(page, en);
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('article header h1')).toHaveCount(1);
    const fields = en ? ['Role', 'Period', 'Team', 'Stack', 'Status'] : ['Szerep', 'Időszak', 'Csapat', 'Stack', 'Státusz'];
    for (const f of fields) await expect(page.locator('[data-spec-header] dt', { hasText: f })).toHaveCount(1);
    for (const cell of await page.locator('[data-metric]').all()) {
      await expect(cell.locator('[data-metric-source]')).toBeVisible();
    }
    await expect(page.locator('a[data-back]')).toHaveAttribute('href', en ? '/en#work' : '/#munkak');

    const i = order.indexOf(path);
    expect(i).toBeGreaterThanOrEqual(0);
    const prev = page.locator('a[rel="prev"]');
    const next = page.locator('a[rel="next"]');
    if (i > 0) await expect(prev).toHaveAttribute('href', order[i - 1]);
    else await expect(prev).toHaveCount(0);
    if (i < order.length - 1) await expect(next).toHaveAttribute('href', order[i + 1]);
    else await expect(next).toHaveCount(0);

    if ((await page.locator('article[data-confidential="true"]').count()) > 0) {
      await expect(page.locator('main img')).toHaveCount(0);
      await expect(page.locator('[data-confidential-note]')).toBeVisible();
      await expect(page.locator('[data-spec-header] dt', { hasText: en ? 'Client' : 'Megrendelő' })).toHaveCount(1);
      await expect(page.locator('figure[data-flow] li .desc').first()).not.toBeEmpty();
    } else {
      await expect(page.locator('main .device img').first()).toHaveAttribute('loading', 'eager');
    }
  });
}

for (const [path, lang] of [['/rolam', 'hu'], ['/en/about', 'en']] as const) {
  test(`rólam-oldal ${path}`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const alts = await page.locator('main img').evaluateAll((els) => els.map((e) => e.getAttribute('alt') ?? ''));
    // Egyetlen fotó: az éjszakai budapesti kép az oldal tetején (a kapualjas portré kikerült).
    expect(alts).toHaveLength(1);
    await expect(page.locator('main .intro .night img')).toHaveAttribute('loading', 'eager');
    for (const a of alts) expect(a.length).toBeGreaterThan(20);
    await expect(page.locator('main .facts a[href^="mailto:"]')).toHaveCount(1);
    const graph = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => JSON.parse(t)['@graph']);
    const about = graph.find((n: { '@type': string }) => n['@type'] === 'AboutPage');
    expect(about?.mainEntity?.['@id']).toMatch(/\/#person$/);
  });
}

for (const path of ['/munkak/ai-infrastruktura', '/en/work/ai-infrastruktura']) {
  test(`folyamatábra ${path}`, async ({ page }) => {
    await page.goto(path);
    const flow = page.locator('figure[data-flow]');
    await expect(flow).toHaveCount(1);
    await expect(flow.locator('figcaption')).not.toBeEmpty();
    const steps = flow.locator('ol > li');
    await expect(steps).toHaveCount(6);
    for (const s of await steps.all()) await expect(s.locator('.desc')).not.toBeEmpty();
  });
}

test('esettanulmány: asztalon a mérések oldalt, a szöveg mellett; telefonon egymás alatt', async ({ page }, info) => {
  await page.goto('/munkak/spartancode-hu');
  const col = (await page.locator('.body .col').boundingBox())!;
  const prose = (await page.locator('.body .prose').boundingBox())!;
  if (info.project.name === 'w1440') expect(col.x + col.width).toBeLessThanOrEqual(prose.x);
  else expect(prose.y).toBeGreaterThanOrEqual(col.y + col.height - 1);
});

for (const [path, lang] of [['/valtozasok', 'hu'], ['/en/changelog', 'en']] as const) {
  test(`változásnapló ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const rounds = page.locator('[data-rounds] > li');
    expect(await rounds.count()).toBeGreaterThan(0);
    const nums = await rounds.evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-round'))));
    expect(nums).toEqual([...nums].sort((a, b) => b - a));
    await expect(rounds.first().locator('h2')).not.toBeEmpty();
    // A jelenet: minden kör egy izzó a zsinóron; a legújabbé ég; a fejléc a valós körszámot és buildet mutatja.
    await expect(page.locator('[data-rounds] .bulb')).toHaveCount(await rounds.count());
    const lit = await rounds
      .first()
      .locator('.bulb')
      .evaluate((el) => getComputedStyle(el, '::after').opacity);
    expect(Number(lit)).toBe(1);
    await expect(page.locator('.stats')).toContainText(String(nums.length));
    await expect(page.locator('.stats')).toContainText(/build [0-9a-f]{7,}/);
  });
}

test('a 404-oldalak mindkét nyelvre linkelnek', async ({ page }) => {
  for (const p of ['/404', '/en/404']) {
    await page.goto(p);
    await expect(page.locator('main a[href="/"]')).toHaveCount(1);
    await expect(page.locator('main a[href="/en"]')).toHaveCount(1);
  }
});

// A portfólió esettanulmányában képlapozó mutatja az első változat (v1) képeit.
for (const path of ['/munkak/portfolio', '/en/work/portfolio']) {
  test(`képlapozó ${path}: nyolc kép alt-szöveggel, gombokkal és számlálóval lapozható`, async ({ page }) => {
    await page.goto(path);
    const g = page.locator('[data-gallery]');
    const slides = g.locator('[data-gallery-track] > li');
    await expect(slides).toHaveCount(8);
    for (const img of await g.locator('img').all()) expect((await img.getAttribute('alt'))!.length).toBeGreaterThan(10);
    const prev = g.locator('[data-gallery-prev]');
    const next = g.locator('[data-gallery-next]');
    const count = g.locator('[data-gallery-count]');
    await expect(prev).toHaveAccessibleName(path.startsWith('/en') ? 'Previous image' : 'Előző kép');
    await expect(count).toHaveText('1 / 8');
    await expect(prev).toHaveAttribute('aria-disabled', 'true');
    await g.scrollIntoViewIfNeeded();
    await next.click();
    await expect(count).toHaveText('2 / 8');
    // A második kép a sáv bal szélén áll.
    await expect
      .poll(async () => Math.abs(Math.round((await slides.nth(1).boundingBox())!.x - (await g.locator('[data-gallery-track]').boundingBox())!.x)))
      .toBe(0);
    await prev.click();
    await expect(count).toHaveText('1 / 8');
    for (let i = 2; i <= 8; i++) {
      await next.click();
      await expect(count).toHaveText(`${i} / 8`);
    }
    await expect(count).toHaveText('8 / 8');
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expectNoHorizontalOverflow(page);
    await runAxe(page);
  });
}

test.describe('képlapozó JavaScript nélkül', () => {
  test.use({ javaScriptEnabled: false });
  test('a sáv görgethető és fókuszálható, a gombok rejtve', async ({ page }) => {
    await page.goto('/munkak/portfolio');
    await expect(page.locator('[data-gallery-ctrl]')).toBeHidden();
    const track = page.locator('[data-gallery-track]');
    await expect(track).toHaveAttribute('tabindex', '0');
    expect(await track.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  });
});

// Telefonon egy cím sem törhet szó közben (pl. „termékgazdáknak”): a sor csak szóköznél vagy kötőjel után törhet.
for (const path of allPages()) {
  test(`a címek szavai nem törnek ketté ${path}`, async ({ page }, info) => {
    test.skip(!['w320', 'w375'].includes(info.project.name), 'telefonos szélességek');
    await page.goto(path);
    const broken = await page.evaluate(() => {
      const out: string[] = [];
      for (const h of document.querySelectorAll('h1, h2, h3')) {
        if (!(h as HTMLElement).offsetParent) continue;
        const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        let n: Node | null;
        while ((n = walker.nextNode())) {
          const text = (n as Text).data;
          for (const m of text.matchAll(/[^\s]+?(?:-(?!\u2060)|(?=\s)|$)/g)) {
            const r = document.createRange();
            r.setStart(n, m.index!);
            r.setEnd(n, m.index! + m[0].length);
            if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) out.push(m[0]);
          }
        }
      }
      return out;
    });
    expect(broken).toEqual([]);
  });
}

import { expect, test } from '@playwright/test';

const HOMES = [
  { path: '/', lang: 'hu', exp: ['SpartanCode', 'origin/develop', 'Strikingly'], workPrefix: '/munkak/' },
  { path: '/en', lang: 'en', exp: ['SpartanCode', 'origin/develop', 'Strikingly'], workPrefix: '/en/work/' },
] as const;

for (const h of HOMES) {
  test.describe(`főoldal ${h.lang}`, () => {
    test('egy h1, a címsorszintek nem ugranak', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText('Marcell Almási');
      const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((els) => els.map((e) => Number(e.tagName[1])));
      for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
    });

    test('a hero nem hirdet státuszt, és nincs számtábla a főoldalon', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('[data-status]')).toHaveCount(0);
      await expect(page.locator('[data-metric]')).toHaveCount(0);
      await expect(page.locator('.hero')).not.toContainText(/mellékprojekt|side project/i);
    });

    test('a munkatapasztalat időrendben, cégnévvel és időszakkal látszik', async ({ page }) => {
      await page.goto(h.path);
      const items = page.locator('.log ol > li');
      await expect(items).toHaveCount(h.exp.length);
      for (const [i, company] of h.exp.entries()) {
        await expect(items.nth(i).locator('.company')).toHaveText(company);
        await expect(items.nth(i).locator('.period')).not.toBeEmpty();
      }
    });

    test('a munkalista order szerinti, és a saját nyelvű esettanulmányra visz', async ({ page }) => {
      await page.goto(h.path);
      const rows = page.locator('[data-work-list] h3 a');
      expect(await rows.count()).toBeGreaterThan(0);
      const orders = await page.locator('[data-work-list] [data-order]').evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-order'))));
      expect(orders).toEqual([...orders].sort((a, b) => a - b));
      for (const href of await rows.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
        expect(href!.startsWith(h.workPrefix)).toBe(true);
        const res = await page.request.get(href!);
        expect(res.status()).toBe(200);
      }
    });

    test('van mailto-link', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('footer a[href="mailto:almasimarcell@gmail.com"]')).toHaveCount(1);
    });

    test('a hero képe azonnal, elsőbbséggel töltődik, a betűtípus előtöltve, a portré késleltetve jön', async ({ page }) => {
      await page.goto(h.path);
      const lead = page.locator('.hero img[data-lead]');
      await expect(lead).toHaveCount(1);
      await expect(lead).toHaveAttribute('loading', 'eager');
      await expect(lead).toHaveAttribute('fetchpriority', 'high');
      expect(((await lead.getAttribute('alt')) ?? '').length).toBeGreaterThan(20);
      await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(1);
      const img = page.locator('[data-look] .print img');
      await expect(img).toHaveCount(1);
      await expect(img).toHaveAttribute('loading', 'lazy');
      expect(((await img.getAttribute('alt')) ?? '').length).toBeGreaterThan(20);
    });

    test('minden aktán bizonyíték van: nyílt munkán képernyőkép, titkoson kép nélküli ügyjelentés', async ({ page }) => {
      await page.goto(h.path);
      const rows = page.locator('[data-work-list] [data-row]');
      const n = await rows.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        const ev = rows.nth(i).locator('[data-evidence]');
        await expect(ev).toHaveCount(1);
        const kind = await ev.getAttribute('data-evidence');
        if (kind === 'shot') {
          await expect(ev.locator('img')).toHaveCount(1);
          await expect(ev.locator('img')).toHaveAttribute('loading', 'lazy');
        } else {
          expect(kind).toBe('report');
          await expect(ev.locator('img')).toHaveCount(0);
          await expect(ev.locator('dd').first()).not.toBeEmpty();
        }
      }
      // A titkos munkák (ügyjelentés kitakart megrendelővel) képernyőképet nem kapnak.
      await expect(page.locator('[data-evidence="report"] .bar')).not.toHaveCount(0);
      await expect(page.locator('[data-evidence="shot"]')).toHaveCount(3);
    });

    test('a munkák legfeljebb másfél képernyőnyi görgetés után kezdődnek', async ({ page }) => {
      for (const size of [{ width: 1280, height: 800 }, { width: 375, height: 812 }]) {
        await page.setViewportSize(size);
        await page.goto(h.path);
        const top = await page.locator(h.lang === 'hu' ? '#munkak' : '#work').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
        expect(top, `${size.width}px`).toBeLessThanOrEqual(size.height * 1.5);
      }
    });

    test('a papíron lévő címkék a betöltött írógépbetűt használják', async ({ page }) => {
      await page.goto(h.path);
      const tab = page.locator('[data-work-list] .tab span').first();
      expect(await tab.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/^"?Courier Prime/);
      await expect.poll(() => page.evaluate(async () => { await document.fonts.ready; return document.fonts.check('700 16px "Courier Prime"'); })).toBe(true);
    });

    test('a regiszterfülek egymás mellett állnak, sosem fedik egymást', async ({ page }) => {
      for (const size of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
        await page.setViewportSize(size);
        await page.goto(h.path);
        const boxes = await page.locator('[data-work-list] .tab').evaluateAll((els) =>
          els.map((e) => {
            const r = e.getBoundingClientRect();
            return { l: r.left, r: r.right };
          }),
        );
        expect(boxes.length).toBeGreaterThan(1);
        for (let i = 1; i < boxes.length; i++) expect(boxes[i].l, `${size.width}px, ${i}. fül`).toBeGreaterThanOrEqual(boxes[i - 1].r - 1);
      }
    });

    test('mobilon egy akta legfeljebb 1,1 képernyőnyi, és az időszak minden aktán olvasható', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(h.path);
      const rows = page.locator('[data-work-list] [data-row]');
      const heights = await rows.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
      for (const [i, hgt] of heights.entries()) expect(hgt, `${i}. akta`).toBeLessThanOrEqual(812 * 1.1);
      const whens = rows.locator('.when');
      await expect(whens).toHaveCount(heights.length);
      for (const w of await whens.all()) await expect(w).toBeVisible();
    });

    test('nincs commitszám a munkák között', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('[data-work-list]')).not.toContainText(/commit/i);
    });

    test('nincs rögzített hamutál vagy más tartalmat takaró rögzített elem a jobb alsó sarokban', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('[data-top]')).toHaveCount(0);
    });
  });
}

test('a főoldal átvitt mérete < 300 KB, font és kép nélkül < 95 KB', async ({ browser }) => {
  for (const h of HOMES) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    const sizes: { type: string; bytes: number }[] = [];
    page.on('response', async (res) => {
      try {
        sizes.push({ type: res.request().resourceType(), bytes: (await res.body()).length });
      } catch {}
    });
    await page.goto(h.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState('networkidle');
    const total = sizes.reduce((s, r) => s + r.bytes, 0);
    const core = sizes.filter((r) => !['font', 'image'].includes(r.type)).reduce((s, r) => s + r.bytes, 0);
    expect(total, `${h.path} összesen`).toBeLessThan(300 * 1024);
    expect(core, `${h.path} font és kép nélkül`).toBeLessThan(95 * 1024);
    await ctx.close();
  }
});

test('nincs magától futó, végtelen mozgás; csökkentett mozgásnál a jelenetek nem rögzülnek', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/motion/);
  // A háttérmozgás (ventilátor, eső) 5 másodpercnél tovább fut, ezért szüneteltethetőnek kell lennie (WCAG 2.2.2):
  // a gomb megnyomása után semmi sem mozog magától, és a választás újratöltés után is megmarad.
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  const pause = page.locator('.hero button[data-motion-toggle]');
  await expect(pause).toHaveAttribute('aria-pressed', 'false');
  await pause.click();
  await expect(pause).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(5000);
  expect(await running()).toBe(0);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/paused/);
  await page.waitForTimeout(5000);
  expect(await running()).toBe(0);
  await page.evaluate(() => localStorage.removeItem('motion'));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/motion/);
  expect(await page.locator('[data-look] .pin').evaluate((el) => getComputedStyle(el).position)).not.toBe('sticky');
  await expect(page.locator('[data-over] .about')).toBeVisible();
});

test('a hero adatsora kódként áll, a felolvasó egy mondatot kap belőle', async ({ page }) => {
  await page.goto('/');
  const line = page.locator('.hero .tagline');
  await expect(line.locator('.visually-hidden')).toContainText('Full-stack fejlesztő');
  await expect(line.locator('.tl-text')).toHaveAttribute('aria-hidden', 'true');
  await expect(line.locator('.tl-text')).toContainText("szerep: 'full-stack fejlesztő'");
  // A gépelés egyszer fut le, utána a kész sor marad, villogó kurzor nélkül.
  await expect(page.locator('html')).not.toHaveClass(/tl-run/, { timeout: 15000 });
  await expect(line.locator('.caret')).toHaveCount(0);
});

test('a hero kódjában az e-mail és a GitHub valódi, kattintható link', async ({ page }) => {
  await page.goto('/');
  const mail = page.locator('.hero .tagline a[href^="mailto:"]');
  await expect(mail).toHaveCount(1);
  await expect(mail).toHaveAccessibleName(/almasimarcell@gmail\.com/);
  await expect(page.locator('.hero .tagline a[href="https://github.com/Marcellokah"]')).toHaveAccessibleName(/GitHub/);
  await expect(mail).toBeVisible();
});

test('a név minden szélességen vízszintesen középen áll', async ({ page }) => {
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/en']) {
      await page.goto(path);
      const { l, r } = await page.locator('.hero .name').evaluate((el) => {
        const b = el.getBoundingClientRect();
        return { l: b.left, r: document.documentElement.clientWidth - b.right };
      });
      expect(Math.abs(l - r), `${path} @ ${width}px`).toBeLessThanOrEqual(4);
    }
  }
});

test('telefonon a stack-tábla rövid, a leírás gombbal nyílik; széles nézetben minden látszik', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const board = page.locator('.stack .panel');
  expect((await board.boundingBox())!.height).toBeLessThan(1400);
  const first = page.locator('[data-uses]').first();
  await expect(first.locator('.use').first()).toBeHidden();
  const why = first.locator('.why');
  await expect(why).toHaveAccessibleName(/Frontend/);
  await expect(why).toHaveAttribute('aria-expanded', 'false');
  await why.click();
  await expect(why).toHaveAttribute('aria-expanded', 'true');
  await expect(first.locator('.use').first()).toBeVisible();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.stack .use').first()).toBeVisible();
  await expect(page.locator('.stack .why').first()).toBeHidden();
});

test('a menü egy üvegtábla, írógépbetűvel', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('.site-header [data-drawer]').first();
  expect(await link.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/^"?Courier Prime/);
});

test('billentyűzettel a képen lévő linkre lépve a szöveg láthatóvá válik', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-over] a').focus();
  await expect.poll(() => page.locator('[data-over]').evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThanOrEqual(1);
  await expect(page.locator('[data-over] a')).toBeInViewport();
});

test('a hero húzózsinórja meghúzva témát vált; puszta kattintásra nem, billentyűzetről igen', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const cord = page.locator('[data-pull-toggle]');
  await expect(cord).toBeVisible();
  await expect(cord).toHaveAttribute('aria-pressed', 'false');
  // A név betöltési animációja (és a betűtípus cseréje) alatt a zsinór még a névvel együtt mozdul.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2000);
  const box = (await cord.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;

  await page.mouse.click(x, y);
  await page.waitForTimeout(300);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 90, { steps: 6 });
  await page.mouse.up();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(cord).toHaveAttribute('aria-pressed', 'true');

  await cord.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(cord).toHaveAttribute('aria-pressed', 'false');
});

test('húzás nélküli témaváltó a láblécben van, és együtt jár a zsinórral', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const toggle = page.locator('footer button[data-theme-toggle]');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('[data-pull-toggle]')).toHaveAttribute('aria-pressed', 'true');
});

for (const path of ['/', '/en', '/rolam', '/en/about']) {
  test(`${path}: mindhárom menüpont (fiók) a főoldal egy létező szakaszára visz`, async ({ page }) => {
    await page.goto(path);
    const hrefs = await page.locator('header nav a[data-drawer]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    expect(hrefs).toHaveLength(3);
    const home = path.startsWith('/en') ? '/en' : '/';
    for (const h of hrefs) expect(h.startsWith(`${home}#`), h).toBe(true);
    await page.goto(home);
    for (const h of hrefs) await expect(page.locator(`[id="${h.split('#')[1]}"]`)).toHaveCount(1);
  });
}

test('a menüpontra kattintva a szakasz a nézetbe kerül, és a fiókja nyitva marad', async ({ page }) => {
  await page.goto('/');
  await page.locator('header nav a[data-drawer]').nth(1).click();
  await expect(page).toHaveURL(/#rolam$/);
  await expect(page.locator('[data-over] .about')).toBeInViewport();
  await expect(page.locator('header nav a[data-drawer]').nth(1)).toHaveAttribute('aria-current', 'location');
});

test('kapcsolat: írógépbe fűzött lap, rajta a cím, a felhívás és a cím másolása; a gép díszítő kép', async ({ page }) => {
  await page.goto('/');
  const sheet = page.locator('footer [data-typewriter] .sheet');
  await expect(sheet.locator('h2#contact-h')).toBeVisible();
  await expect(sheet.locator('a[href="mailto:almasimarcell@gmail.com"]')).toHaveCount(1);
  await expect(sheet.locator('button[data-copy]')).toHaveCount(1);
  // Egyetlen kép: a gép díszítő tusrajza (üres alt, a felolvasó elől rejtve); ablak, levél, eső nincs.
  await expect(page.locator('footer img')).toHaveCount(1);
  await expect(page.locator('footer [data-typewriter] .machine')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('footer img')).toHaveAttribute('alt', '');
  await expect(page.locator('footer canvas, footer .window, footer .envelope')).toHaveCount(0);
});

test('az oldal alján a böngésző sávja mögött is a lábléc sötét színe látszik', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor))
    .toBe(await page.evaluate(() => getComputedStyle(document.querySelector('footer.cta')!).backgroundColor));
});

test('írógép: görgetésre gépel, és közben leütődnek a billentyűk', async ({ page }) => {
  await page.goto('/');
  const tw = page.locator('[data-typewriter]');
  const shown = () =>
    tw.evaluate((el) => {
      const cs = [...el.querySelectorAll('.sheet [data-ch]')];
      return { all: cs.length, on: cs.filter((c) => c.classList.contains('on')).length };
    });
  await tw.evaluate((el) => scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.88));
  await page.waitForTimeout(200);
  const start = await shown();
  expect(start.all).toBeGreaterThan(100);
  expect(start.on).toBeLessThan(start.all * 0.2);
  // Félúton: részben legépelve, és közben leütődtek billentyűk (a leütés csak egy pillanatig tart, ezért számoljuk).
  await tw.evaluate((el) => {
    (window as any).strikes = 0;
    new MutationObserver((ms) => ms.forEach((m) => (m.target as Element).classList.contains('down') && (window as any).strikes++)).observe(el, {
      subtree: true,
      attributeFilter: ['class'],
    });
    const r = el.getBoundingClientRect();
    scrollTo(0, r.top + scrollY + (r.height - innerHeight) * 0.5);
  });
  await expect.poll(async () => (await shown()).on).toBeGreaterThan(start.all * 0.3);
  await expect.poll(() => page.evaluate(() => (window as any).strikes)).toBeGreaterThan(0);
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(async () => { const s = await shown(); return s.on === s.all; }).toBe(true);
});

test('írógép kevesebb mozgással: a teljes szöveg azonnal ott van', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto('http://localhost:' + (process.env.PORT ?? '4330') + '/');
  const tw = page.locator('[data-typewriter]');
  await tw.scrollIntoViewIfNeeded();
  const n = await tw.evaluate((el) => [el.querySelectorAll('.sheet [data-ch]').length, el.querySelectorAll('.sheet [data-ch]:not(.on)').length]);
  expect(n[0]).toBeGreaterThan(100);
  expect(n[1]).toBe(0);
  await page.close();
});

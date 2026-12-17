import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { expectNoHorizontalOverflow, openMenuIfPhone, runAxe } from './helpers';

const HOMES = [
  { path: '/', lang: 'hu', exp: ['SpartanCode', 'origin/develop', 'Strikingly'], workPrefix: '/munkak/', work: '#munkak', contact: '#kapcsolat' },
  { path: '/en', lang: 'en', exp: ['SpartanCode', 'origin/develop', 'Strikingly'], workPrefix: '/en/work/', work: '#work', contact: '#contact' },
] as const;

for (const h of HOMES) {
  test.describe(`főoldal ${h.lang}`, () => {
    test('egy h1 a teljes névvel, a címsorszintek nem ugranak', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(h.lang === 'hu' ? 'Almási Marcell Full-stack fejlesztő' : 'Marcell Almási Full-stack developer');
      await expect(page.locator('h1 > #name')).toHaveText(h.lang === 'hu' ? 'Almási Marcell' : 'Marcell Almási');
      const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((els) => els.map((e) => Number(e.tagName[1])));
      for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
    });

    test('a hero: alak, a név alatt a szerep; a gombok a munkákra és a kapcsolatra visznek', async ({ page }) => {
      await page.goto(h.path);
      const hero = page.locator('[data-stage]');
      // A szerep a név alatt áll (a bemutatkozás a következő szakaszé).
      await expect(hero.locator('.billing > h1 > #name + .role')).toHaveText(h.lang === 'hu' ? 'Full-stack fejlesztő' : 'Full-stack developer');
      await expect(hero.locator('.lead')).toHaveCount(0);
      // Két nézet van: az eredeti és a fejlesztői (tervrajz); képregényes változat nincs.
      await expect(hero.locator('a[href^="/comic"]')).toHaveCount(0);
      const hrefs = await hero.locator('.ctas a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
      expect(hrefs).toEqual([h.work, h.contact]);
      for (const id of [h.work, h.contact]) await expect(page.locator(id)).toHaveCount(1);
    });

    test('a munkatapasztalat időrendben, cégnévvel és időszakkal látszik', async ({ page }) => {
      await page.goto(h.path);
      const items = page.locator('.log > li');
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
      // A tulajdonos sorrendje: 2. a spartancode.hu, 4. ez a portfólió (a többi relatív sorrendje változatlan).
      const slugs = await rows.evaluateAll((els) => els.map((e) => e.getAttribute('href')!.split('/').pop()));
      expect(slugs).toEqual(['ai-infrastruktura', 'spartancode-hu', 'e-ugyintezes', 'portfolio', 'po-asszisztens']);
      for (const href of await rows.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
        expect(href!.startsWith(h.workPrefix)).toBe(true);
        const res = await page.request.get(href!);
        expect(res.status()).toBe(200);
      }
    });

    test('minden munkán bizonyíték: nyílt munkán képernyőkép eszközkeretben, titkoson folyamatábra kép nélkül', async ({ page }) => {
      await page.goto(h.path);
      const rows = page.locator('[data-work-list] [data-row]');
      const n = await rows.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        const ev = rows.nth(i).locator('[data-evidence]');
        await expect(ev).toHaveCount(1);
        if ((await ev.getAttribute('data-evidence')) === 'shot') {
          await expect(ev.locator('.laptop img')).toHaveCount(1);
          for (const img of await ev.locator('img').all()) {
            await expect(img).toHaveAttribute('loading', 'lazy');
            expect(((await img.getAttribute('alt')) ?? '').length).toBeGreaterThan(20);
          }
        } else {
          await expect(ev.locator('img')).toHaveCount(0);
          expect(await ev.locator('[data-flow] li').count()).toBeGreaterThanOrEqual(4);
        }
      }
      await expect(page.locator('[data-evidence="shot"]')).toHaveCount(2);
    });

    test('a stack négy rétege mind a négy területet és minden eszköz használatát megnevezi', async ({ page }) => {
      await page.goto(h.path);
      const layers = page.locator('.layers > .layer');
      await expect(layers).toHaveCount(4);
      for (const l of await layers.all()) {
        await expect(l.locator('h3')).not.toBeEmpty();
        const items = l.locator('ul > li');
        expect(await items.count()).toBeGreaterThan(0);
        for (const it of await items.all()) await expect(it.locator('.use')).not.toBeEmpty();
      }
      await expect(page.locator('.plates')).toHaveAttribute('aria-hidden', 'true');
      // A sorrend felülről lefelé: a lista (és a görgetés) a legfelső lemezzel, az AI-jal kezd, és lemezről
      // lemezre lefelé halad – ugyanabban a sorrendben, ahogy a lemezek az ábrán egymás alatt állnak.
      const names = await layers.locator('h3').allTextContents();
      expect(names[0]).toBe('AI');
      const plates = await page
        .locator('.plate')
        .evaluateAll((els) =>
          (els as HTMLElement[]).sort((a, b) => Number(b.dataset.pos) - Number(a.dataset.pos)).map((e) => e.dataset.layer),
        );
      expect(plates).toEqual(names);
    });

    test('a hero képe azonnal, elsőbbséggel töltődik, a betűtípus előtöltve', async ({ page }) => {
      await page.goto(h.path);
      const lead = page.locator('[data-stage] img[data-lead]');
      await expect(lead).toHaveCount(1);
      await expect(lead).toHaveAttribute('loading', 'eager');
      await expect(lead).toHaveAttribute('fetchpriority', 'high');
      expect(((await lead.getAttribute('alt')) ?? '').length).toBeGreaterThan(20);
      await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(1);
    });

    test('a kapcsolat: mailto, profilok, változásnapló-link verziószám nélkül', async ({ page }) => {
      await page.goto(h.path);
      const footer = page.locator(`footer${h.contact}`);
      await expect(footer.locator('a[href="mailto:almasimarcell@gmail.com"]')).toHaveCount(1);
      await expect(footer.locator('a[rel="me"]')).toHaveCount(3);
      const log = footer.locator('a[data-changelog]');
      await expect(log).toHaveAttribute('href', h.lang === 'hu' ? '/valtozasok' : '/en/changelog');
      await expect(log).toHaveText(h.lang === 'hu' ? 'Változásnapló' : 'Changelog');
      await expect(footer).not.toContainText(/\bv2\b|\d+\. kör|round \d/);
    });

    test('nincs kitalált státusz a hero-ban', async ({ page }) => {
      await page.goto(h.path);
      await expect(page.locator('[data-stage]')).not.toContainText(/mellékprojekt|side project|open to work/i);
    });
  });
}

test('a főoldal átvitt mérete végiggörgetve < 300 KB, font és kép nélkül < 120 KB', async ({ browser }) => {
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
    // Lépésenként végiggörgetve, hogy minden lusta kép is betöltődjön (az egyszeri ugrás átugorná őket).
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    await page.waitForLoadState('networkidle');
    const total = sizes.reduce((s, r) => s + r.bytes, 0);
    const core = sizes.filter((r) => !['font', 'image'].includes(r.type)).reduce((s, r) => s + r.bytes, 0);
    expect(total, `${h.path} összesen`).toBeLessThan(300 * 1024);
    // 16. kör: 95 → 105 KB. A 12. kör óta a teljes CSS az oldalba ágyazva érkezik (nincs külön, renderelést
    // blokkoló kérés), így ez a szám a CSS-t is tartalmazza, tömörítetlenül. A 16. kör (hover- és fókuszállapotok,
    // egyenként érkező üzenetek, új hero) ~5 KB-tal növelte; tömörítve a HTML ~21 KB.
    // 17. kör: 105 → 115 KB. A lámpa kódból rajzolt SVG (a főoldalon kétszer: hero és kapcsolat), egy generált kép
    // helyett, ami 30–80 KB lett volna (az a „kép” rovatba esne, de a teljes letöltést növelné); plusz a bemutatkozás
    // hibakövető sínje. Tömörítve a HTML 21,3 → 23,4 KB.
    // 33. kör: 115 → 120 KB. Az eszközkeretek képei 2–3× sűrű kijelzőn is élesek: a srcset 3 helyett 6 (a telefoné
    // 2 helyett 4) szélességet sorol fel formátumonként, ez képenként ~1 KB szöveg a HTML-ben. Tömörítve ~0,5 KB.
    expect(core, `${h.path} font és kép nélkül`).toBeLessThan(120 * 1024);
    await ctx.close();
  }
});

test('a beépített CSS-ben egyetlen animation rövidítés sem visz görgetési idővonalat (a böngésző eldobná)', () => {
  const dist = join(process.cwd(), 'dist');
  const files = [
    ...readdirSync(dist).filter((f) => f.endsWith('.html')).map((f) => join(dist, f)),
    ...readdirSync(join(dist, '_astro')).filter((f) => f.endsWith('.css')).map((f) => join(dist, '_astro', f)),
  ];
  const bad = files.flatMap((f) =>
    (readFileSync(f, 'utf8').replace(/var\(--[\w-]+\)/g, '').match(/animation:[^;}]*(--[\w-]+|view\(|scroll\()/g) ?? []).map((m) => `${f}: ${m}`),
  );
  expect(bad).toEqual([]);
});

test('görgetésre vezérelt jelenetek: a hero rögzül, a név kettéválik, a stack rétegei sorra jönnek', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztali nézetben elég');
  await page.goto('/');
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  test.skip(!supported, 'a böngésző nem tud görgetésre vezérelt animációt');
  await expect(page.locator('[data-stage] .pin')).toHaveCSS('position', 'sticky');
  const opacity = () => page.locator('.name .first').evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(await opacity()).toBe(1);
  await page.evaluate(() => scrollTo(0, innerHeight * 0.8));
  await expect.poll(opacity).toBeLessThan(0.5);

  const visibleLayer = () =>
    page.locator('.layers > .layer').evaluateAll((els) => els.map((e) => Number(getComputedStyle(e).opacity) > 0.9));
  const scene = page.locator('.stack .scene');
  const at = (f: number) =>
    scene.evaluate((el, f) => {
      const top = el.getBoundingClientRect().top + scrollY;
      scrollTo(0, top - innerHeight + ((el as HTMLElement).offsetHeight + innerHeight) * f);
    }, f);
  await at(0.36);
  await expect.poll(visibleLayer).toEqual([true, false, false, false]);
  // Az első tárgyalt réteg a legfelső lemez: az gyullad ki.
  const lit = () => page.locator('.plate .lit').evaluateAll((els) => els.map((e) => Number(getComputedStyle(e).opacity) > 0.9));
  const top = await page.locator('.plate').evaluateAll((els) => els.findIndex((e) => (e as HTMLElement).dataset.pos === String(els.length - 1)));
  await expect.poll(async () => (await lit()).indexOf(true)).toBe(top);
  await at(0.6);
  await expect.poll(visibleLayer).toEqual([false, false, true, false]);
  await at(0.78);
  await expect.poll(visibleLayer).toEqual([false, false, false, true]);
});

test('a munkák fejezetenként rögzülnek: a fejezet közepén a bizonyíték teljesen látszik, a fókuszált link a nézetben marad', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztali nézetben elég');
  await page.goto('/');
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  test.skip(!supported, 'a böngésző nem tud görgetésre vezérelt animációt');
  const chapters = page.locator('[data-work-list] > .chapter');
  const n = await chapters.count();
  for (let i = 0; i < n; i++) {
    const ch = chapters.nth(i);
    await expect(ch.locator('.visual')).toHaveCSS('position', 'sticky');
    await ch.evaluate((el) => {
      const top = el.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top - innerHeight + ((el as HTMLElement).offsetHeight + innerHeight) * 0.4, behavior: 'instant' });
    });
    const ev = ch.locator('.visual > *').first();
    await expect.poll(() => ev.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
    const box = await ev.boundingBox();
    expect(box!.y, `${i + 1}. fejezet bizonyítéka a nézetben`).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(900);
    // Egyszerre csak ez a fejezet látszik, és a címére kattintva a saját esettanulmányára visz (nem a ráfutó szomszédéra).
    const shown = await chapters.evaluateAll((els) =>
      els.map((e) => Number(getComputedStyle(e.querySelector('.text > h3')!).opacity) > 0.05),
    );
    expect(shown.filter(Boolean)).toHaveLength(1);
    const hit = await ch.locator('h3 a').evaluate((a) => {
      const r = a.getBoundingClientRect();
      return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('a') === a;
    });
    expect(hit, `${i + 1}. fejezet címe kattintható`).toBe(true);
    const btnHit = await ch.locator('.open').evaluate((a) => {
      const r = a.getBoundingClientRect();
      return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('a') === a;
    });
    expect(btnHit, `${i + 1}. fejezet gombja kattintható`).toBe(true);
  }
  // Tabbal előre, majd vissza lépkedve a fókuszált fejezetcím mindig a nézetbe kerül (a görgetés sima, ezért várunk).
  await page.locator('.statement .more').focus();
  const inView = () =>
    page.evaluate(() => {
      const r = document.activeElement!.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight;
    });
  for (const key of ['Tab', 'Tab', 'Tab', 'Shift+Tab']) {
    await page.keyboard.press(key);
    await expect.poll(inView, { timeout: 4000 }).toBe(true);
  }
});

test('csökkentett mozgásnál semmi sem rögzül, és minden réteg egyszerre látszik', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseURL}/`);
  await expect(page.locator('[data-stage] .pin')).not.toHaveCSS('position', 'sticky');
  await expect(page.locator('.stack .pin')).not.toHaveCSS('position', 'sticky');
  await expect(page.locator('[data-work-list] .visual').first()).not.toHaveCSS('position', 'sticky');
  await expect(page.locator('.career .log > li').first()).not.toHaveCSS('position', 'sticky');
  for (const l of await page.locator('.layers > .layer').all()) {
    await l.scrollIntoViewIfNeeded();
    await expect(l).toBeVisible();
    expect(await l.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  }
  await page.close();
});

test('nincs magától, 5 másodpercnél tovább futó mozgás (csak görgetésre vezérelt)', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(5200);
  const running = await page.evaluate(
    () => document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline).length,
  );
  expect(running).toBe(0);
});

test('a hero lámpájának zsinórja témát vált, és együtt jár a fejléc gombjával', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const cord = page.locator('[data-cord]');
  const head = page.locator('header [data-theme-toggle]');
  await expect(cord).toBeVisible();
  await expect(cord).toHaveAccessibleName(/zsinór/);
  await cord.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(cord).toHaveAttribute('aria-pressed', 'true');
  await expect(head).toHaveAttribute('aria-pressed', 'true');
  await cord.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(head).toHaveAttribute('aria-pressed', 'false');
});

for (const path of ['/', '/en', '/rolam', '/en/about', '/munkak/spartancode-hu']) {
  test(`${path}: a menü három pontja létező helyre visz`, async ({ page }) => {
    await page.goto(path);
    const hrefs = await page.locator('header nav a[data-nav]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    expect(hrefs).toHaveLength(3);
    const en = path.startsWith('/en');
    expect(hrefs[0]).toBe(en ? '/en#work' : '/#munkak');
    expect(hrefs[1]).toBe(en ? '/en/about' : '/rolam');
    expect(hrefs[2]).toBe(en ? '#contact' : '#kapcsolat');
    await expect(page.locator(hrefs[2])).toHaveCount(1);
  });
}

// Telefonon a fejléc hamburgere nyitja a menüt; asztalon a menü végig a sávban van.
test('telefonon a menü a hamburger mögött van: nyitás, fókuszcsapda, Esc, görgetészár, bezárás linkre', async ({ page }, info) => {
  const phone = ['w320', 'w375'].includes(info.project.name);
  await page.goto('/');
  const burger = page.locator('[data-menu-toggle]');
  const menu = page.locator('#site-menu');
  if (!phone) {
    await expect(burger).toBeHidden();
    await expect(menu.locator('a[data-nav]').first()).toBeVisible();
    return;
  }
  await expect(burger).toBeVisible();
  await expect(burger).toHaveAccessibleName('Menü');
  await expect(burger).toHaveAttribute('aria-controls', 'site-menu');
  await expect(burger).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeHidden();
  // A hamburger, a témaváltó és a menü pontjai legalább 44 px-esek.
  for (const el of [burger, page.locator('.bar > [data-theme-toggle]')]) {
    const b = (await el.boundingBox())!;
    expect(Math.min(b.width, b.height)).toBeGreaterThanOrEqual(44);
  }
  await burger.click();
  await expect(burger).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toBeVisible();
  const links = menu.locator('a[data-nav]');
  await expect(links.first()).toBeFocused();
  // A nyitó animáció végén mérünk.
  await expect.poll(() => menu.evaluate((e) => getComputedStyle(e).transform)).toBe('none');
  for (const a of await menu.locator('a, button:visible').all()) {
    const b = (await a.boundingBox())!;
    expect(b.height, (await a.textContent()) ?? '').toBeGreaterThanOrEqual(43.5);
  }
  // A háttér nem görgethető és nem érhető el.
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden');
  expect(await page.locator('main').evaluate((m) => (m as HTMLElement).inert)).toBe(true);
  // A Tab körbejár a menüben (a hamburgerrel együtt), nem szökik ki.
  const n = await page.evaluate(
    () => document.querySelectorAll('#site-menu a[href], #site-menu button:not([hidden]), .bar > [data-theme-toggle]:not([hidden]), [data-menu-toggle]').length,
  );
  for (let k = 0; k < n; k++) await page.keyboard.press('Tab');
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(burger).toBeFocused();
  // Esc bezárja, a fókusz a gombra kerül vissza.
  await page.keyboard.press('Escape');
  await expect(burger).toHaveAttribute('aria-expanded', 'false');
  await expect(burger).toBeFocused();
  await expect(menu).toBeHidden();
  expect(await page.locator('main').evaluate((m) => (m as HTMLElement).inert)).toBe(false);
  // Egy pont választása bezárja a menüt, és odavisz.
  await burger.click();
  await links.nth(2).click();
  await expect(burger).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/#kapcsolat$/);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).not.toBe('hidden');
});

test('telefonon a hamburger X-szé fordul, csökkentett mozgásnál animáció nélkül', async ({ page }, info) => {
  test.skip(info.project.name !== 'w375', 'telefonon');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('[data-menu-toggle]').click();
  const lines = page.locator('[data-menu-toggle] .lines span');
  expect(await lines.first().evaluate((e) => getComputedStyle(e).transform)).not.toBe('none');
  const durs = await page.locator('#site-menu').evaluate((e) => getComputedStyle(e).transitionDuration.split(',').map(parseFloat));
  for (const d of durs) expect(d).toBeLessThan(0.02);
});

test.describe('JavaScript nélkül, telefonon', () => {
  test.use({ javaScriptEnabled: false });
  test('a menü pontjai a sávban látszanak', async ({ page }, info) => {
    test.skip(!['w320', 'w375'].includes(info.project.name), 'telefonon');
    await page.goto('/');
    await expect(page.locator('[data-menu-toggle]')).toBeHidden();
    for (const a of await page.locator('header a[data-nav], header a[data-lang-switch]').all()) await expect(a).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });
});

test('átvilágítás: a hero gombja tervrajzzá váltja az oldalt, a fejléc gombja vele együtt jár', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('[data-stage] [data-xray-toggle]');
  const head = page.locator('header [data-xray-toggle]');
  await expect(hero).toBeVisible();
  await hero.click();
  await expect(page.locator('html')).toHaveAttribute('data-xray', 'on');
  await expect(hero).toHaveAttribute('aria-pressed', 'true');
  await expect(head).toHaveAttribute('aria-pressed', 'true');
  const comps = await page.locator('[data-c]').count();
  expect(comps).toBeGreaterThanOrEqual(8);
  await expect(page.locator('.xr-tag')).toHaveCount(comps);
  await expect(page.locator('[data-stage] > .xr-tag')).toHaveText(/<section> Hero · \d+ (elem|nodes) · \d+×\d+$/);
  await expect(page.locator('[data-xray-panel]')).toBeVisible();
  await expect(page.locator('[data-xray-panel]')).toContainText(/Astro \d+\.\d+\.\d+ · build [0-9a-f]{7,}/);
  // A tervrajz is AAA-kontrasztú.
  await runAxe(page);
  // Telefonon a fejléc tervrajz-gombja a menüben van.
  await openMenuIfPhone(page);
  await expect(head).toBeVisible();
  await head.click();
  await expect(page.locator('html')).not.toHaveAttribute('data-xray', 'on');
  await expect(page.locator('[data-xray-panel]')).toBeHidden();
  await expect(hero).toHaveAttribute('aria-pressed', 'false');
});

test.describe('JavaScript nélkül', () => {
  test.use({ javaScriptEnabled: false });
  test('minden tartalom olvasható, a JS-függő gombok rejtve', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('[data-theme-toggle]').first()).toBeHidden();
    await expect(page.locator('[data-copy]')).toBeHidden();
    for (const b of await page.locator('[data-xray-toggle]').all()) await expect(b).toBeHidden();
    await expect(page.locator('[data-work-list] [data-row]').first()).toBeVisible();
    await expect(page.locator('footer a[href^="mailto:"]')).toBeVisible();
  });
});

test('telefonon a munkák és a pálya lapozható kártyasor; 22rem alatt és tableten függőleges lista', async ({ page }, info) => {
  await page.goto('/');
  const rails = ['[data-work-list]', '.career .log'];
  const rail = info.project.name === 'w375';
  for (const sel of rails) {
    const el = page.locator(sel);
    const m = await el.evaluate((e) => ({
      snap: getComputedStyle(e).scrollSnapType,
      over: e.scrollWidth > e.clientWidth + 1,
    }));
    expect(m.over, sel).toBe(rail);
    expect(m.snap.startsWith('x'), sel).toBe(rail);
  }
  if (!rail) return;
  // A kártyasor billentyűvel is bejárható: a következő munka linkjére lépve a sáv odagörget.
  const list = page.locator('[data-work-list]');
  const second = list.locator('h3 a').nth(1);
  await list.locator('h3 a').first().focus();
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect
    .poll(() => list.evaluate((e) => e.scrollLeft))
    .toBeGreaterThan(100);
  // A görgetés sima: megvárjuk, míg a link teljesen a nézetbe ér.
  await expect
    .poll(async () => {
      const b = (await second.boundingBox())!;
      return b.x >= 0 && b.x + b.width <= page.viewportSize()!.width;
    })
    .toBe(true);
});

test('a hero szerepét (a név alatt) az alak egyik szélességen sem takarja ki', async ({ page }) => {
  await page.goto('/');
  // Az alak képének doboza a teljes kabátot fedi: a szerep egyik szava sem érhet bele.
  const img = await page.locator('[data-stage] .figure img').boundingBox();
  for (const w of await page.locator('[data-stage] .role > span').all()) {
    // A betűk doboza (a térköz nélkül): egy Range a szövegcsomóponton.
    const b = await w.evaluate((el) => {
      const r = document.createRange();
      r.selectNodeContents(el);
      const { x, y, width, height } = r.getBoundingClientRect();
      return { x, y, width, height };
    });
    const overlap = !(b.x + b.width <= img!.x || b.x >= img!.x + img!.width || b.y + b.height <= img!.y || b.y >= img!.y + img!.height);
    expect(overlap, (await w.textContent()) ?? "").toBe(false);
  }
});

test('a hero alakja nem lóg rá a bemutatkozásra', async ({ page }, info) => {
  test.skip(info.project.name === 'w1440', 'asztalon az alak középen, a szöveg mellette áll');
  await page.goto('/');
  const img = (await page.locator('[data-stage] .figure img').boundingBox())!;
  const intro = (await page.locator('[data-stage] .intro').boundingBox())!;
  expect(img.y + img.height).toBeLessThanOrEqual(intro.y + 1);
});

test('asztalon a hero gombjai a fejléc sávjának széléhez igazodnak', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztalon');
  for (const w of [1440, 1920, 2560]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto('/');
    const bar = (await page.locator('.site-header .bar').boundingBox())!;
    const first = (await page.locator('[data-stage] .intro .xr-hero').boundingBox())!;
    const last = (await page.locator('[data-stage] .ctas a').last().boundingBox())!;
    expect(Math.abs(first.x - bar.x), `${w}: bal szél`).toBeLessThan(2);
    expect(Math.abs(last.x + last.width - (bar.x + bar.width)), `${w}: jobb szél`).toBeLessThan(2);
  }
});

// Telefonon az alak a hero főszereplője: állva a képernyő legalább 38%-a (magas telefonon 50%-a), fekvőben legalább
// fele. A név, a szerep, az alak, a gombok és a lámpa húzókapcsolója nem fedik egymást.
type Box = { x: number; y: number; width: number; height: number };
const edges = (b: Box) => ({ l: b.x, t: b.y, r: b.x + b.width, b: b.y + b.height });
const hits = (a: Box, b: Box) => {
  const p = edges(a);
  const q = edges(b);
  return !(p.r <= q.l || p.l >= q.r || p.b <= q.t || p.t >= q.b);
};
for (const v of [
  { w: 320, h: 640, min: 0.38 },
  { w: 375, h: 667, min: 0.38 },
  { w: 375, h: 812, min: 0.5 },
  { w: 390, h: 844, min: 0.5 },
  { w: 430, h: 932, min: 0.5 },
  { w: 667, h: 375, min: 0.5 },
  { w: 844, h: 390, min: 0.5 },
  { w: 932, h: 430, min: 0.5 },
]) {
  test.describe(`telefonos hero ${v.w}×${v.h}`, () => {
    // A nézet a kontextussal együtt jön létre, mint egy valódi, már elforgatott telefonon.
    test.use({ viewport: { width: v.w, height: v.h }, reducedMotion: 'reduce' });
    test('nagy alak, semmi nem fed semmit', async ({ page }, info) => {
      test.skip(info.project.name !== 'w375', 'a nézetet a teszt maga állítja');
      await page.goto('/');
      const img = (await page.locator('[data-stage] .figure img').boundingBox())!;
      expect(img.height / v.h).toBeGreaterThanOrEqual(v.min);
      expect(img.y + img.height).toBeLessThanOrEqual(v.h + 1);
      // A szöveg a betűk dobozával (Range), a gombok a saját dobozukkal; a húzókapcsoló a látható fogantyú.
      const parts = await page.evaluate(() => {
        const rect = (r: DOMRect, name: string) => ({ x: r.x, y: r.y, width: r.width, height: r.height, name });
        const text = [...document.querySelectorAll('[data-stage] :is(.first, .last, .r1, .r2)')].map((el) => {
          const r = document.createRange();
          r.selectNodeContents(el);
          return rect(r.getBoundingClientRect(), el.textContent!.trim());
        });
        const buttons = [...document.querySelectorAll('[data-stage] .intro :is(a, button)')]
          .filter((e) => getComputedStyle(e).display !== 'none' && !(e as HTMLElement).hidden)
          .map((e) => rect(e.getBoundingClientRect(), e.textContent!.trim()));
        const bead = document.querySelector('[data-stage] .bead')!.getBoundingClientRect();
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const handle = { x: bead.x + bead.width / 2 - 0.35 * rem, y: bead.y + 0.7 * rem, width: 0.7 * rem, height: 1.6 * rem, name: 'fogantyú' };
        return { text, buttons, handle };
      });
      for (const t of [...parts.text, ...parts.buttons]) expect(hits(t, img), `${t.name} × alak`).toBe(false);
      for (const t of parts.text) {
        expect(hits(t, parts.handle), `${t.name} × fogantyú`).toBe(false);
        for (const b of parts.buttons) expect(hits(t, b), `${t.name} × ${b.name}`).toBe(false);
      }
      await expectNoHorizontalOverflow(page);
    });
  });
}

test('az utolsó munka beszélgetésének üzenetei görgetésre egyenként érkeznek', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztali nézetben elég');
  await page.goto('/');
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  test.skip(!supported, 'a böngésző nem tud görgetésre vezérelt animációt');
  const ch = page.locator('[data-work-list] > .chapter').last();
  const msgs = ch.locator('.dg.chat li');
  const n = await msgs.count();
  expect(n).toBeGreaterThanOrEqual(4);
  const shown = () => msgs.evaluateAll((els) => els.filter((e) => Number(getComputedStyle(e).opacity) > 0.95).length);
  const seen: number[] = [];
  for (const f of [0.3, 0.38, 0.45, 0.52, 0.62]) {
    await ch.evaluate((el, f) => {
      const top = el.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top - innerHeight + ((el as HTMLElement).offsetHeight + innerHeight) * f, behavior: 'instant' });
    }, f);
    await page.waitForTimeout(150);
    seen.push(await shown());
  }
  // Egyre több üzenet látszik, de nem egyszerre: van köztes állapot, és a végén mind ott van.
  for (let i = 1; i < seen.length; i++) expect(seen[i]).toBeGreaterThanOrEqual(seen[i - 1]);
  expect(seen[0]).toBeLessThan(n);
  expect(new Set(seen).size).toBeGreaterThanOrEqual(3);
  expect(seen.at(-1)).toBe(n);
});


for (const h of [
  { path: '/', words: ['Vue-tól', 'Node-on', 'MariaDB-n', 'Kubernetesig.'] },
  { path: '/en', words: ['Vue', 'Node', 'MariaDB', 'Kubernetes.'] },
]) {
  test(`a bemutatkozás mellett a stack útja ${h.path}: négy állomás, a szövegben ugyanabban a sorrendben`, async ({ page }) => {
    await page.goto(h.path);
    const trace = page.locator('.statement [data-trace]');
    await expect(trace).toHaveAttribute('aria-hidden', 'true');
    await expect(trace.locator('li')).toHaveCount(4);
    const hits = page.locator('.statement .say .hit');
    expect(await hits.allTextContents()).toEqual(h.words);
    expect(await hits.evaluateAll((els) => els.map((e) => Number((e as HTMLElement).dataset.stop)))).toEqual([0, 1, 2, 3]);
    // A felolvasó egyetlen folyó mondatot kap, a jelentés nem változott.
    expect(await page.locator('.statement .say').evaluate((e) => /\s{2,}/.test(e.textContent ?? ''))).toBe(false);
  });
}

test('a lámpa húzókapcsolója: hoverre felirat jelzi, mire való, a neve változatlan', async ({ page }) => {
  await page.goto('/');
  const bead = page.locator('[data-cord]');
  await expect(bead).toHaveAccessibleName(/zsinór/);
  const hint = bead.locator('.hint');
  await expect(hint).toHaveAttribute('aria-hidden', 'true');
  await bead.hover();
  await expect.poll(() => hint.evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.9);
});

test('a zsinór hajló kötél: a mutató irányába követ, görbül, a búrán marad; lehúzva vált, lengetésre nem', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztali nézetben elég');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const bead = page.locator('[data-cord]');
  await expect(bead).toBeVisible();
  await expect(page.locator('[data-stage] .rope path')).toHaveCount(1);
  // A kötél pontjai a képernyőn, a rögzítési ponttal együtt.
  const rope = () =>
    page.evaluate(() => {
      const cord = document.querySelector('[data-stage] .cord')!;
      const path = cord.querySelector<SVGPathElement>('.rope path')!;
      const m = path.getScreenCTM()!;
      const len = path.getTotalLength();
      const pts = Array.from({ length: 9 }, (_, k) => {
        const p = path.getPointAtLength((len * k) / 8);
        return { x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f };
      });
      const r = cord.getBoundingClientRect();
      const b = cord.querySelector('[data-cord]')!.getBoundingClientRect();
      // Görbület: a pontok legnagyobb eltérése a két végpontot összekötő egyenestől.
      const [p0, pn] = [pts[0], pts[8]];
      const L = Math.hypot(pn.x - p0.x, pn.y - p0.y) || 1;
      const bend = Math.max(...pts.map((p) => Math.abs((pn.x - p0.x) * (p0.y - p.y) - (p0.x - p.x) * (pn.y - p0.y)) / L));
      return { top: pts[0], end: pts[8], anchor: { x: r.left + r.width / 2, y: r.top }, beadX: b.left + b.width / 2, bend };
    });
  // Nyugalomban (a betöltési lengés után).
  await expect.poll(async () => Math.abs((await rope()).end.x - (await rope()).anchor.x), { timeout: 8000 }).toBeLessThan(1);
  const rest = await rope();
  const box = (await bead.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  // Balra húzva balra megy (nem tükrözve), és a kötél görbül; a teteje a búrán marad.
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 80, y - 10, { steps: 10 });
  await page.waitForTimeout(150);
  const left = await rope();
  expect(left.beadX).toBeLessThan(rest.beadX - 50);
  expect(left.end.x).toBeLessThan(rest.end.x - 50);
  expect(left.bend).toBeGreaterThan(2); // egyenes, egészben forduló vonalnál ~0
  expect(Math.hypot(left.top.x - rest.anchor.x, left.top.y - rest.anchor.y)).toBeLessThan(1.5);
  // Jobbra húzva jobbra.
  await page.mouse.move(x + 60, y, { steps: 10 });
  await page.waitForTimeout(150);
  expect((await rope()).beadX).toBeGreaterThan(rest.beadX + 30);
  // Oldalra lengetve elengedve: nincs témaváltás, a kötél hullámozva megnyugszik.
  await page.mouse.up();
  await page.waitForTimeout(300);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(async () => Math.abs((await rope()).end.x - rest.end.x), { timeout: 8000 }).toBeLessThan(1);
  // Lehúzva: kicsit megnyúlik, a teteje a helyén marad, és témát vált.
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 5, y + 50, { steps: 8 });
  await page.waitForTimeout(100);
  const pulled = await rope();
  // Csak kicsit nyúlik: a mutatót 50 px-re lehúzva is legfeljebb ~25 px.
  expect(pulled.end.y).toBeGreaterThan(rest.end.y + 10);
  expect(pulled.end.y).toBeLessThan(rest.end.y + 26);
  expect(Math.hypot(pulled.top.x - rest.anchor.x, pulled.top.y - rest.anchor.y)).toBeLessThan(1.5);
  await page.mouse.up();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

// A fénykúp teteje a búra opál szája mögött kezdődik: nincs sötét rés, nyugalomban és görgetés közben sem.
test('a fénykúp a búra szájából indul, rés nélkül', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const gap = () =>
    page.evaluate(() => {
      const m = document.querySelector('[data-stage] .lamp-mouth')!.getBoundingClientRect();
      const c = document.querySelector('[data-stage] .cone')!.getBoundingClientRect();
      return { gap: c.top - m.bottom, above: m.top - c.top };
    });
  for (const y of [0, 200, 450]) {
    await page.evaluate((t) => scrollTo({ top: t, behavior: 'instant' }), y);
    await page.waitForTimeout(200);
    const g = await gap();
    expect(g.gap, `rés ${y}px görgetésnél`).toBeLessThanOrEqual(0);
    expect(g.above, `a kúp nem kezdődhet a száj fölött (${y}px)`).toBeLessThan(2);
  }
});

test('asztalon a lámpa és az alak feje között bő levegő van', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztali elrendezés');
  await page.goto('/');
  const air = await page.evaluate(() => {
    const m = document.querySelector('[data-stage] .lamp-mouth')!.getBoundingClientRect();
    const img = document.querySelector('[data-stage] .figure img')!.getBoundingClientRect();
    return img.top - m.bottom;
  });
  expect(air).toBeGreaterThan(80);
});

for (const h of [
  { path: '/', reply: /alábbi felületek egyikén/gi },
  { path: '/en', reply: /platforms below/gi },
]) {
  test(`a kapcsolat ${h.path}: lámpa helyett a cím pontja a fényforrás, a bevezető egyszer szerepel, Budapest nem ismétlődik`, async ({ page }) => {
    await page.goto(h.path);
    const footer = page.locator('footer.contact');
    await expect(footer.locator('.lamp-svg')).toHaveCount(0);
    await expect(footer.locator('h2 [data-signal]')).toHaveText('.');
    const text = (await footer.textContent()) ?? '';
    expect(text.match(h.reply)?.length).toBe(1);
    // A város egyszer, az impresszum-sorban (a cím „Budapest” szavának tartalmi párja).
    expect(text.match(/Budapest/g)?.length).toBe(1);
    await expect(footer.locator('.base > p').first()).toContainText('Budapest');
  });
}

test('a kurzor nem taszítja a zsinórt: mellette elhúzva és ráállva a kötél nyugton marad', async ({ page }, info) => {
  test.skip(info.project.name !== 'w1440', 'asztali, egeres nézet');
  await page.goto('/');
  const bead = page.locator('[data-cord]');
  const endX = () => page.locator('[data-stage] .rope path').evaluate((p: SVGPathElement) => p.getPointAtLength(p.getTotalLength()).x);
  await expect.poll(async () => Math.abs(await endX()), { timeout: 8000 }).toBeLessThan(0.5);
  const b = (await bead.boundingBox())!;
  await page.mouse.move(b.x - 60, b.y + b.height / 2);
  await page.mouse.move(b.x + b.width + 60, b.y + b.height / 2, { steps: 12 });
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 });
  await page.waitForTimeout(250);
  expect(Math.abs(await endX())).toBeLessThan(0.5);
});

// Ujjal húzva a böngésző nem küld click-et: a lehúzásnak magának kell témát váltania (telefonon ez volt a hiba).
test('telefonon ujjal lehúzva a zsinór témát vált, oldalra lengetve nem, és utána a koppintás is működik', async ({ page }, info) => {
  test.skip(info.project.name !== 'w375', 'érintős telefonnézet');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const bead = page.locator('[data-cord]');
  await expect(bead).toBeVisible();
  const cdp = await page.context().newCDPSession(page);
  const swipe = async (dx: number, dy: number) => {
    const b = (await bead.boundingBox())!;
    const x = b.x + b.width / 2;
    const y = b.y + b.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let k = 1; k <= 10; k++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * k) / 10, y: y + (dy * k) / 10 }] });
      await page.waitForTimeout(16);
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const html = page.locator('html');
  const y0 = await page.evaluate(() => scrollY);
  await swipe(-50, 4);
  await page.waitForTimeout(300);
  await expect(html).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => scrollY)).toBe(y0);
  await page.waitForTimeout(600);
  await bead.tap();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.waitForTimeout(1500);
  await swipe(0, 60);
  await expect(html).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => scrollY)).toBe(y0);
});

// 320 px-en a hosszú összetett szó ne törjön egy árva betűvel („termékgazdákna / k”): a címek sorai mind érdemi hosszúak.
for (const path of ['/', '/en']) {
  test(`keskeny telefonon a címekben nincs árva betűs sor ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'w320', 'a legkeskenyebb nézet');
    await page.goto(path);
    const short = await page.evaluate(() =>
      [...document.querySelectorAll('main h1, main h2, main h3')]
        .map((h) => {
          const r = document.createRange();
          r.selectNodeContents(h);
          const lines: Record<number, number> = {};
          for (const q of r.getClientRects()) lines[Math.round(q.top / 4)] = (lines[Math.round(q.top / 4)] ?? 0) + q.width;
          const ws = Object.values(lines);
          return { t: h.textContent!.trim(), min: Math.min(...ws), n: ws.length };
        })
        .filter((x) => x.n > 1 && x.min < 45),
    );
    expect(short).toEqual([]);
  });
}

test('gombfelirat nem szótagolódik', async ({ page }) => {
  await page.goto('/');
  for (const sel of ['.who button', 'footer .btn']) {
    for (const el of await page.locator(sel).all()) expect(await el.evaluate((e) => getComputedStyle(e).hyphens)).toBe('manual');
  }
});

// Telefonos kártyasor: egy soron belül a kártyák egyforma magasak, a gomb mindegyik alján egy vonalban.
for (const path of ['/', '/en']) {
  test(`a kártyasorban egyforma magas kártyák, a gomb alul ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'w375', 'a lapozható kártyasor telefonon van');
    await page.goto(path);
    for (const sel of ['[data-work-list]', '.career .log']) {
      const r = await page.locator(sel).evaluate((el) => {
        const kids = [...el.children] as HTMLElement[];
        return {
          hs: kids.map((k) => k.getBoundingClientRect().height),
          gaps: kids.map((k) => {
            const b = k.querySelector('.open');
            return b ? k.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom : null;
          }),
        };
      });
      expect(Math.max(...r.hs) - Math.min(...r.hs), `${sel} magasságai`).toBeLessThan(1);
      const g = r.gaps.filter((x): x is number => x !== null);
      if (g.length) expect(Math.max(...g) - Math.min(...g), `${sel} gombjai`).toBeLessThan(1);
    }
  });
}

// Lábléc: a szerzői jog és a verzió egy magasságban, közös alapvonalon; tördelve egymás alatt, középre rendezve.
for (const path of ['/', '/en']) {
  test(`a lábléc alsó sora rendezett ${path}`, async ({ page }) => {
    await page.goto(path);
    const r = await page.locator('footer .base').evaluate((base) => {
      const B = base.getBoundingClientRect();
      return [...base.querySelectorAll(':scope > p')].map((p) => {
        // A látható szöveg sorai (a rejtett felolvasói előtag és a link érintési doboza nélkül).
        const rects: DOMRect[] = [];
        const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
        for (let n = w.nextNode(); n; n = w.nextNode()) {
          if (!n.textContent!.trim() || n.parentElement!.closest('.visually-hidden')) continue;
          const rg = document.createRange();
          rg.selectNodeContents(n);
          rects.push(...[...rg.getClientRects()].filter((q) => q.width > 0));
        }
        const box = p.getBoundingClientRect();
        return { top: box.top, base: Math.max(...rects.map((q) => q.bottom)), mid: box.left + box.width / 2 - (B.left + B.width / 2) };
      });
    });
    expect(r).toHaveLength(2);
    if (Math.abs(r[0].top - r[1].top) < 1) expect(Math.abs(r[0].base - r[1].base)).toBeLessThan(1);
    else for (const p of r) expect(Math.abs(p.mid)).toBeLessThan(2);
  });
}

test('a témaváltó hagyományos: sötétben nap, világosban hold', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const t = page.locator('header [data-theme-toggle]');
  const icons = t.locator('svg');
  await expect(icons.nth(0)).toBeVisible();
  await expect(icons.nth(1)).toBeHidden();
  await t.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(icons.nth(0)).toBeHidden();
  await expect(icons.nth(1)).toBeVisible();
});

test('a lábléc évszáma mindig az aktuális év', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2031-03-01T10:00:00'));
  await page.goto('/');
  await expect(page.locator('footer [data-year]')).toHaveText('2031');
});

// iPhone Safariban az eszköztárak miatt a látható rész csak ~41rem magas (iPhone 15: 393 × 659). A jelenetek itt is
// animálnak, és a stack leghosszabb rétege is a képernyőn belül, a lemezek alatt marad.
for (const v of [
  { w: 393, h: 659 },
  { w: 430, h: 739 },
  { w: 375, h: 580 },
]) {
  test.describe(`alacsony telefon ${v.w}×${v.h}`, () => {
    test.use({ viewport: { width: v.w, height: v.h } });
    test('a hero és a stack animál, a rétegek a képernyőn belül maradnak', async ({ page }, info) => {
      test.skip(info.project.name !== 'w375', 'a nézetet a teszt maga állítja');
      await page.goto('/');
      test.skip(!(await page.evaluate(() => CSS.supports('animation-timeline: view()'))), 'nincs görgetésre vezérelt animáció');
      await expect(page.locator('[data-stage] .pin')).toHaveCSS('position', 'sticky');
      await expect(page.locator('.stack .pin')).toHaveCSS('position', 'sticky');
      const scene = page.locator('.stack .scene');
      for (let f = 0.25; f <= 0.8; f += 0.05) {
        const r = await scene.evaluate(async (el, f) => {
          const top = el.getBoundingClientRect().top + scrollY;
          scrollTo(0, top - innerHeight + ((el as HTMLElement).offsetHeight + innerHeight) * f);
          await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
          const plates = document.querySelector('.plates')!.getBoundingClientRect();
          return [...document.querySelectorAll('.layers > .layer')]
            .filter((e) => Number(getComputedStyle(e).opacity) > 0.5)
            .map((e) => {
              const b = e.getBoundingClientRect();
              return { top: b.top, bottom: b.bottom, plates: plates.bottom, vh: innerHeight };
            });
        }, f);
        for (const x of r) {
          expect(x.bottom, `réteg alja ${f.toFixed(2)}`).toBeLessThanOrEqual(x.vh + 1);
          expect(x.top, `réteg teteje ${f.toFixed(2)}`).toBeGreaterThanOrEqual(x.plates - 1);
        }
      }
    });
  });
}

test('telefonon a munkakártyák bizonyítéka kitölti a kártya szélességét', async ({ page }, info) => {
  test.skip(info.project.name !== 'w375', 'a kártyasor telefonos elrendezés');
  await page.goto('/en');
  const gaps = await page.locator('.chapter').evaluateAll((els) =>
    els.map((el) => {
      const cs = getComputedStyle(el);
      // offsetWidth: a szélső kártyák bizonyítéka animációval kicsinyített (transform), az nem számít.
      const inner = (el as HTMLElement).clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      return Math.abs(inner - (el.querySelector('.visual') as HTMLElement).offsetWidth);
    }),
  );
  for (const g of gaps) expect(g).toBeLessThan(2);
});

test('a fejléc jele rajzolt A+M-monogram, nem egymás melletti betűpár', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.brand .mark svg')).toHaveCount(1);
  await expect(page.locator('.brand .mark')).toHaveText('');
});

// A fejléc gombjai és linkjei egységesen viselkednek hoverre: ugyanaz a háttér, a szöveg vagy ikon teljes színre vált.
for (const scheme of ['dark', 'light'] as const) {
  test(`egységes fejléc-hover (${scheme})`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.goto('/');
    const phone = (page.viewportSize()?.width ?? 1440) < 768;
    const sel = phone ? ['.bar > .mode', '.burger'] : ['nav a >> nth=1', '.lang', '.xr', '.bar > .mode'];
    const bgs = new Set<string>();
    for (const s of sel) {
      const el = page.locator(s);
      const before = await el.evaluate((e) => getComputedStyle(e).backgroundColor);
      await el.hover();
      await expect.poll(() => el.evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe(before);
      bgs.add(await el.evaluate((e) => getComputedStyle(e).backgroundColor));
      await page.mouse.move(0, 400);
    }
    expect([...bgs], `${info.project.name}: egy közös hover-háttér`).toHaveLength(1);
  });
}

// Asztalon a fejléc feliratai és ikonjai közt mindenhol ugyanakkora a látható rés (betűtől ikonig mérve).
test('a fejléc elemei közt egyenletes a térköz', async ({ page }, info) => {
  test.skip(!['w768', 'w1440'].includes(info.project.name), 'asztali sáv');
  for (const path of ['/', '/en']) {
    await page.goto(path);
    const gaps = await page.evaluate(() => {
      const items = [...document.querySelectorAll('nav a, .tools .lang, .tools .xr, .bar > .mode')].filter((e) => (e as HTMLElement).offsetParent);
      const ink = items.map((e) => {
        if (e.matches('a')) {
          const r = document.createRange();
          r.selectNodeContents(e);
          return r.getBoundingClientRect();
        }
        return [...e.querySelectorAll('svg')].map((s) => s.getBoundingClientRect()).find((x) => x.width > 0)!;
      });
      const tops = new Set(items.map((e) => Math.round(e.getBoundingClientRect().top)));
      return { gaps: ink.slice(1).map((x, i) => x.left - ink[i].right), rows: tops.size };
    });
    expect(gaps.rows, `${path}: egy sorban`).toBe(1);
    const min = Math.min(...gaps.gaps);
    const max = Math.max(...gaps.gaps);
    expect(max - min, `${path}: rések ${gaps.gaps.map(Math.round).join(', ')}`).toBeLessThanOrEqual(2);
  }
});

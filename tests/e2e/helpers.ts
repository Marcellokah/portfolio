import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

const DIST = join(process.cwd(), 'dist');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** A build minden HTML-oldala URL-útként (`/`, `/rolam`, `/en/`, `/404` …). */
export function allPages(): string[] {
  return walk(DIST)
    .filter((f) => f.endsWith('.html'))
    .map((f) => '/' + relative(DIST, f).replace(/\\/g, '/'))
    .map((p) => (p === '/index.html' ? '/' : p.replace(/\.html$/, '')))
    .sort();
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth, 'vízszintes túlcsordulás').toBeLessThanOrEqual(clientWidth);
}

export async function runAxe(page: Page): Promise<void> {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice', 'wcag2aaa'])
    .analyze();
  const summary = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
  expect(summary, 'axe-hibák').toEqual([]);
}

/** Telefonon a fejléc menüje a hamburger mögött van: ha a gomb látszik, kinyitja. */
export async function openMenuIfPhone(page: Page): Promise<boolean> {
  const burger = page.locator('[data-menu-toggle]');
  if (!(await burger.isVisible())) return false;
  if ((await burger.getAttribute('aria-expanded')) !== 'true') await burger.click();
  await expect(page.locator('#site-menu')).toBeVisible();
  return true;
}

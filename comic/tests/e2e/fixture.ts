// A képregényes változat a /comic alatt él: a v1 tesztjei változatlan útvonalakkal (/, /rolam, /en/…)
// hívják a page.goto-t, ez az előtagot elé teszi.
import { test as base, expect } from '@playwright/test';

export const comic = (url: string) => (/^\/(?!comic(\/|$))/.test(url) ? `/comic${url === '/' ? '' : url}` : url);

export const test = base.extend({
  page: async ({ page }, use) => {
    const goto = page.goto.bind(page);
    page.goto = (url, opts) => goto(comic(url), opts);
    await use(page);
  },
});
export { expect };

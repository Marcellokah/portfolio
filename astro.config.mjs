// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { siteUrl } from './src/config/site.ts';
import { counterpart } from './src/i18n/utils.ts';

const SITE = siteUrl();
const isEn = (/** @type {string} */ p) => /^\/en(\/|$)/.test(p);

export default defineConfig({
  // A hatókör osztályként rövidebb, mint a data-astro-cid attribútum: a főoldal HTML-je így ~5 KB-tal kisebb.
  scopedStyleStrategy: 'class',
  site: SITE,
  trailingSlash: 'never',
  // A CSS az oldalba ágyazva érkezik: a mobilprofilon három renderelést blokkoló kérés helyett egy sem.
  build: { format: 'file', inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'hu',
    locales: ['hu', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  markdown: { syntaxHighlight: false },
  // A Lightning CSS-tömörítő az `animation-timeline`-t beolvasztja az `animation` rövidítésbe, ahol az
  // érvénytelen, és a böngésző az egész deklarációt eldobja (a görgetésre vezérelt animáció nem fut).
  // Az esbuild nem vonja össze őket.
  vite: { build: { cssMinify: 'esbuild' } },
  integrations: [
    sitemap({
      filter: (page) => !/\/404(\.html)?$/.test(page),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\.html$/, '') || '/';
        const other = counterpart(new URL(path, SITE));
        const hu = isEn(path) ? other : path;
        const en = isEn(path) ? path : other;
        item.url = `${SITE}${path}`;
        item.links = [
          { lang: 'hu-HU', url: `${SITE}${hu}` },
          { lang: 'en-US', url: `${SITE}${en}` },
          { lang: 'x-default', url: `${SITE}${hu}` },
        ];
        return item;
      },
    }),
  ],
});

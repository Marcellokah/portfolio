// @ts-check
// A képregényes (v1) változat: önálló Astro-projekt, a v2 buildje mellé, a /comic alá kerül.
// A tartalmat a v2-ből olvassa (../src/content), így ugyanazokat a tényeket mutatja; nem indexelhető.
import { defineConfig } from 'astro/config';
import { siteUrl } from './src/config/site.ts';

export default defineConfig({
  scopedStyleStrategy: 'class',
  site: siteUrl(),
  base: '/comic',
  outDir: '../dist/comic',
  trailingSlash: 'never',
  // A stílus az oldalba ágyazva érkezik, mint a v2-ben: nincs renderelést blokkoló külön CSS-kérés.
  build: { format: 'file', inlineStylesheets: 'always' },
  markdown: { syntaxHighlight: false },
});

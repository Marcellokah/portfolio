// A /comic oldalak ugyanazok a komponensek, mint a v2-éi, ezért a linkjeik a v2 útvonalaira mutatnak. Build közben
// itt íródnak át a /comic alá, hogy a látogató a képregényes nézetben maradjon. A v2-re visszaváltó linkek
// (data-variant="v2") és az erőforrások (/_astro, /fonts, /og, favicon) érintetlenek maradnak.
import { defineMiddleware } from 'astro:middleware';

const PAGE = /^\/(?:$|[#?]|(?:rolam|munkak|en|valtozasok)(?:[/#?]|$))/;

export const comicHref = (href: string) => (PAGE.test(href) ? `/comic${href === '/' ? '' : href.replace(/^\/(?=[#?])/, '')}` : href);

export const rewriteComic = (html: string) =>
  html.replace(/<a\b[^>]*>/g, (tag) =>
    tag.includes('data-variant="v2"') ? tag : tag.replace(/\shref="([^"]*)"/, (m, h: string) => ` href="${comicHref(h)}"`),
  );

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  if (!/^\/comic(\/|\.html$|$)/.test(ctx.url.pathname) || !res.headers.get('content-type')?.includes('text/html')) return res;
  return new Response(rewriteComic(await res.text()), { status: res.status, headers: res.headers });
});

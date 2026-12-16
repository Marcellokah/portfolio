# Élesítés: almasimarcell.dev, Cloudflare Workers (statikus assetek)

Az éles oldal a `Marcellokah/portfolio` repó `main` ágából épül a `portfolio` nevű Cloudflare Workeren, a
`https://almasimarcell.dev` címen. A Worker Git-kötésű: minden push a `main`-re magától buildel és élesít. A régi,
3D-s portfólió változatlanul marad a `https://marcell-almasi.netlify.app` címen (a `3d-portfolio` repóból, noindexszel);
az új oldal a portfólió-esettanulmányból linkel rá.

## A kód oldala

- **Alapcím:** egyetlen beállítás, `src/config/site.ts` `DEFAULT_SITE_URL` (felülírható a `SITE_URL` környezeti
  változóval). Ebből jön a canonical, a hreflang, a sitemap, az OG-kép, a JSON-LD és a `robots.txt` sitemap-sora.
- **`wrangler.jsonc`:** csak statikus assetek, szerverkód nélkül (`assets.directory = ./dist`). Enélkül a Workers-build
  a Wrangler automatikus beállítását futtatja, ami szerveroldali Astro-adaptert akar betenni, és elbukik.
  - `html_handling: drop-trailing-slash`: a `/rolam` a `rolam.html`-t adja, a `/rolam/` és a `/rolam.html` a
    `/rolam`-ra irányít (az Astro `trailingSlash: 'never'`, `format: 'file'` beállításához illik).
  - `not_found_handling: 404-page`: ismeretlen címre a legközelebbi `404.html`, így `/en/...` alatt az angol.
- **Fejlécek:** `public/_headers`: biztonsági fejlécek mindenre, egyéves cache a `/_astro/*` és a `/fonts/*` alatt.
- **Helyi próba:** `npm run build && npx wrangler dev`.
- **Build a Cloudflare-en:** build command `npm run build`, deploy command `npx wrangler deploy`, Node a `.nvmrc`-ből (24).

## Domain
A `almasimarcell.dev` a Cloudflare Registrarnál van. A Worker **Settings → Domains & Routes** alatt custom domainként
szerepel az `almasimarcell.dev` és a `www.almasimarcell.dev`; a DNS-rekordot a Cloudflare kezeli. A `www` → gyökér
átirányítás: **Rules → Redirect Rules** → sablon „Redirect from WWW to root”, 301.

### 4. Search Console
Javasolt: **Domain property** (az összes aldomaint és a http/https változatot is lefedi).
1. search.google.com/search-console → **Add property → Domain** → `almasimarcell.dev`.
2. A Google egy TXT-rekordot ad. Cloudflare-en: a domain → **DNS → Records → Add record** → Type `TXT`,
   Name `@`, Content: a Google-től kapott érték → Save. (Ha a Google felajánlja a Cloudflare-es automatikus
   ellenőrzést, az ugyanezt csinálja.)
3. Vissza a Search Console-ba → **Verify**. (Percek, ritkán órák.)
4. **Sitemaps** → `https://almasimarcell.dev/sitemap-index.xml` → Submit.
5. **URL Inspection** → `https://almasimarcell.dev/` → **Request indexing**; ugyanígy a `/en` oldalra.

Alternatíva URL-prefix property-vel: HTML-címke. A címke `content` értékét a `src/config/site.ts`
`googleSiteVerification` mezőjébe kell írni, és egy deploy kiteszi.

## Előnézet (marcellokah.github.io)

Marad: minden oldala noindex, a canonical az éles domainre mutat, a robots.txt nem tilt (így a Google látja a
noindexet).

## A régi 3D-s oldal és a keresés

A `marcell-almasi.netlify.app` `noindex`-et kapott (`3d-portfolio` `5e5bf86`): élő és linkelhető, de nem versenyez
az új oldallal a névre keresésben.

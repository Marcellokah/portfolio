# Élesítés: almasimarcell.dev, Cloudflare Pages

Az éles oldal a `Marcellokah/portfolio` repó `main` ágából épül Cloudflare Pages-en, a `https://almasimarcell.dev`
címen. A régi, 3D-s portfólió változatlanul marad a `https://marcell-almasi.netlify.app` címen (a `3d-portfolio`
repóból); az új oldal a portfólió-esettanulmányból linkel rá.

## A kód oldala (kész)

- **Alapcím:** egyetlen beállítás, `src/config/site.ts` `DEFAULT_SITE_URL` (felülírható a `SITE_URL` környezeti
  változóval). Ebből jön a canonical, a hreflang, a sitemap, az OG-kép, a JSON-LD és a `robots.txt` sitemap-sora.
- **Fejlécek:** `public/_headers` (Cloudflare Pages-szintaxis): biztonsági fejlécek mindenre, egyéves cache a
  `/_astro/*` és a `/fonts/*` alatt.
- **Átirányítás nem kell:** a Pages a `rolam.html`-t `/rolam`-ra irányítja (308), és ismeretlen címre a legközelebbi
  `404.html`-t adja, így `/en/...` alatt az angol 404-et. `wrangler pages dev dist`-tel ellenőrizve.
- **Build-beállítás a Pagesen:**

  | Mező | Érték |
  |---|---|
  | Framework preset | Astro |
  | Build command | `npm run build` |
  | Build output directory | `dist` |
  | Production branch | `main` |
  | Node-verzió | a repó `.nvmrc`-je (24); ha a build mégis régebbit használ: környezeti változó `NODE_VERSION = 24` |

  `wrangler.toml` nem kell: a beállítások a felületen vannak, és egy `wrangler.toml` a felületi beállítást felülírná.

## A felhasználó lépései

### 1. Domain
1. dash.cloudflare.com → **Domain Registration → Register Domains** → `almasimarcell.dev` → fizetés.
   A `.dev` HSTS-előtöltött, csak HTTPS-en működik: ezt a Pages magától megoldja.

### 2. Pages-projekt
1. **Workers & Pages → Create → Pages → Connect to Git.**
2. GitHub-app telepítése, hozzáférés csak a `Marcellokah/portfolio` repóhoz.
3. Repó: `Marcellokah/portfolio`, production branch: `main`, a fenti build-beállítások → **Save and Deploy**.
4. Az első build után a projekt elérhető egy `*.pages.dev` címen.

### 3. Saját domain
1. A Pages-projektben **Custom domains → Set up a custom domain** → `almasimarcell.dev` → Activate
   (mivel a domain a Cloudflare-nél van, a DNS-rekordot automatikusan felveszi).
2. Ugyanígy a `www.almasimarcell.dev` is.
3. A `www` → apex átirányítás: **Rules → Redirect Rules → Create rule** → sablon „Redirect from WWW to root”,
   301, „Preserve query string” bekapcsolva.
4. Opcionális: a `*.pages.dev` cím is az élesre mutasson. A canonical már oda mutat, így ez nem kötelező;
   ha kell: **Bulk Redirects** `<projekt>.pages.dev` → `https://almasimarcell.dev`, 301.

Szólj, ha kész: élesben lefut a Lighthouse, a robots, a sitemap, a canonical, a strukturált adat, a 404 és a
nyelvváltás ellenőrzése.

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

Marad, változatlan szereppel: minden oldala noindex, a canonical az éles domainre mutat, a robots.txt nem tilt
(így a Google látja a noindexet). A Pages-projekt után a Cloudflare ág-előnézetei (`<ág>.<projekt>.pages.dev`)
kiválthatják: minden pushra maguktól készülnek, és a Cloudflare `X-Robots-Tag: noindex`-et tesz rájuk. Javaslat:
az első néhány éles hét után, ha az ág-előnézetek beváltak, a GitHub Pages-előnézet leállítható.

## A régi 3D-s oldal és a keresés

A `marcell-almasi.netlify.app` a névre keresésben versenyezhet az új oldallal. Javaslat: a `3d-portfolio` repó
`index.html`-jébe `<meta name="robots" content="noindex">`; élő és linkelhető marad, de nem jelenik meg a
Google-ben a v2 helyett. Ez a repó csak a felhasználó jóváhagyásával módosul.

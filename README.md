# Marcell Almási – portfolio

My personal site, in Hungarian and English. It is a static Astro site. Version 2 (branch `v2`) is a monochrome stage lit by a single pendant lamp, with scroll-driven scenes in the style of a product page: the name splits around the figure, the stack pulls apart layer by layer. The previous film-noir version is kept as the `v1` branch and tag. The design brief is in `docs/v2-vizio.md`, the round-by-round review in `docs/v2-korok.md`.

## Stack

- **Astro 7.5**, TypeScript (strict), content collections with a Zod schema for every case study
- **Hand-written CSS**, no framework: design tokens in `src/styles/tokens.css`, scoped component styles
- **Scroll scenes in CSS only** (`animation-timeline: view()`), gated on support, `prefers-reduced-motion` and viewport height; animations touch only `transform` and `opacity`. The CSS is minified with esbuild, because Lightning CSS folds `animation-timeline` into the `animation` shorthand, which browsers drop (a test guards this).
- **Small vanilla scripts** in `src/scripts/`: theme (the lamp cord and the header button), copy-address. They are inlined and minified at build time. Without JavaScript every piece of content is still readable.
- **Tests:** Vitest for unit tests, Playwright with axe-core for end-to-end tests (four viewport widths, 320 to 1440 px)

## Quality bars

These are checked by tests, not just aimed for:

| Bar | How it is checked |
|---|---|
| WCAG 2.2 AA, AAA text contrast | axe on every page, every theme, every viewport |
| No horizontal scroll at 320 px, at 32 px default font size and at 400% zoom (320 × 180) | `tests/e2e/responsive.spec.ts` |
| Keyboard focus always visible | zoom and focus tests |
| Reduced motion respected; background motion can be paused | `tests/e2e/theme.spec.ts`, `home.spec.ts` |
| Home page under 300 KB in total when scrolled through, under 95 KB without fonts and images | `tests/e2e/home.spec.ts` |
| No heading breaks a word at a line end (768 and 1440 px) | `tests/e2e/responsive.spec.ts` |
| Hungarian and English pages have the same structure | `tests/unit/parity.test.ts`, `i18n.spec.ts` |
| SEO basics: titles, descriptions, hreflang, canonical, JSON-LD, sitemap | `seo.spec.ts`, `seo.test.ts` |
| No confidential client detail in the output | confidentiality gate (below) |

Lighthouse, measured by hand on the mobile profile: 100 in all four categories on the home page and the inner pages (the 404 page is `noindex` on purpose, so its SEO score is lower).

## Confidentiality gate

Some case studies are about client work under NDA. Before release, `npm run gate:confidential` scans the built HTML (text, attributes, meta tags, JSON-LD), the sitemap and the content files for a list of forbidden terms. Matching ignores case and accents.

The list itself is not in the repo. It is read from the git-ignored `.confidential-terms` file locally and from the `CONFIDENTIAL_TERMS` secret in CI. A line starting with `re:` is a regular expression, for example a ticket-key pattern. With an empty list the gate fails on purpose. On a hit it prints only where the match is, never the term.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | development server |
| `npm run build` | static build into `dist/` |
| `npm run check` | type check (`astro check`) |
| `npm test` | unit tests |
| `npm run test:e2e` | end-to-end, accessibility and responsive tests on the built site |
| `npm run gate:confidential` | confidentiality gate on the build output |
| `./scripts/deploy-preview.sh "label"` | pushes the build to the noindex preview at marcellokah.github.io |
| `PORT=4330 ./scripts/verify.sh` | all of the above, in order |

The base URL comes from the `SITE_URL` environment variable.

## Photos and screenshots

The original photos are kept outside the repo. The processed copies in `src/assets/photos` are cropped and stripped of metadata:

```bash
node scripts/prepare-photos.mjs <source.jpg> src/assets/photos/portrait.jpg --crop 150,330,1200,1500
node scripts/capture-screenshots.mjs spartancode   # the public spartancode.hu
```

Crops are chosen so that nobody else in the background of a source photo ends up in the picture.

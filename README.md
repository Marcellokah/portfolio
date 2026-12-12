# Marcell Almási – portfólió

Statikus, kétnyelvű (magyar/angol) személyes oldal. Astro 7.5, TypeScript strict, saját CSS, kliens-JS csak a témaváltóhoz.

## Parancsok

| Parancs | Mit csinál |
|---|---|
| `npm run dev` | fejlesztői szerver |
| `npm run build` | statikus build a `dist/`-be |
| `npm run check` | `astro check` (típusok) |
| `npm test` | unit tesztek (Vitest) |
| `npm run test:e2e` | e2e, akadálymentességi és reszponzív tesztek (Playwright, a buildelt oldalon) |
| `npm run gate:confidential` | titoktartási kapu a build-kimenetre |

Az alap-URL a `SITE_URL` környezeti változóból jön (alapértéke `https://marcell-almasi.netlify.app`).

## Fotók és képernyőképek

A portrék forrása a repón kívül van; a feldolgozott, metaadat-mentes változatok a `src/assets/photos` alatt:

```bash
node scripts/prepare-photos.mjs <muzeum-portre.jpg> src/assets/photos/portrait-square.jpg --crop 300,480,960,960 --width 1200
node scripts/prepare-photos.mjs <muzeum-portre.jpg> src/assets/photos/portrait.jpg --crop 150,330,1200,1500
node scripts/prepare-photos.mjs <budapest-ejszaka.jpg> src/assets/photos/budapest-night.jpg --width 1600
node scripts/capture-screenshots.mjs spartancode   # a nyilvános spartancode.hu
node scripts/capture-screenshots.mjs portfolio3d   # a régi 3D-portfólió (az átállás előtt)
```

A kivágások úgy vannak megválasztva, hogy a forrásfotó hátterében ülő másik ember ne kerüljön a képre.

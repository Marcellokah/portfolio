---
title: "Ez a portfólió"
summary: "Személyes oldal Astro alapon: a jelenetek görgetésre, CSS-ből mozognak, és JavaScript nélkül is olvasható. Minden kiadás automatikus kapukon megy át."
role: "tervező és fejlesztő, AI-ügynökökkel párban"
period: "2026. dec."
team: "egyedül"
stack: ["Astro", "TypeScript", "CSS", "Playwright", "axe-core", "Vitest", "GitHub Actions"]
status: "live"
order: 4
featured: true
confidential: false
cover: "../../../assets/shots/portfolio-v2-desktop.png"
coverAlt: "Ennek az oldalnak a nyitóképe sötét témában: fekete színpad, felül egy függőlámpa, a fényében tusrajzos alak hosszú kabátban, két oldalán nagy „Almási Marcell” felirat."
gallery:
  title: "Az első változat (v1) képei"
  items:
    - src: "../../../assets/shots/portfolio-v1-hero-desktop.png"
      alt: "A v1 nyitóképe: fekete háttér, mennyezeti ventilátor lámpával, nagy szürke „ALMÁSI MARCELL” felirat, előtte tusrajzos alak hosszú kabátban, bal alul kódblokkba írt névjegy."
      caption: "A nyitókép: mennyezeti ventilátor, húzókapcsolós lámpa, a névjegy kódként."
    - src: "../../../assets/shots/portfolio-v1-work-desktop.png"
      alt: "A v1 munkák szakasza: az esettanulmányok iratgyűjtő mappákként, mellettük gépelt ügyjelentés, a titkos megrendelő neve kitakarva."
      caption: "A munkák iratgyűjtő aktaként; a titkos megrendelő neve kitakarva."
    - src: "../../../assets/shots/portfolio-v1-stack-desktop.png"
      alt: "A v1 stack-szakasza: parafatáblára tűzött kartonlapok Frontend, Backend és Adat és infra címmel, írógépes betűvel."
      caption: "A stack parafatáblára tűzött kartonlapokon."
    - src: "../../../assets/shots/portfolio-v1-exp-desktop.png"
      alt: "A v1 pálya-szakasza: vonalas füzetlapon a munkahelyek, a margón pontokkal jelölt időszakokkal."
      caption: "A pálya vonalas füzetlapon."
    - src: "../../../assets/shots/portfolio-v1-contact-desktop.png"
      alt: "A v1 kapcsolat-szakasza: tusrajzos írógép, a befűzött papíron a „Dolgozzunk együtt” szöveg és az e-mail-cím."
      caption: "A kapcsolat: az írógép görgetésre gépeli be a lapot."
    - src: "../../../assets/shots/portfolio-v1-case-desktop.png"
      alt: "A v1 esettanulmány-oldala aktaként: bal oldalt gemkapoccsal tűzött képernyőkép és „Tárgyi bizonyítékok”, jobb oldalt írógépes adatlap."
      caption: "Egy esettanulmány nyitott aktaként: bizonyítékok balra, adatlap jobbra."
    - src: "../../../assets/shots/portfolio-v1-hero-mobile.png"
      alt: "A v1 nyitóképe mobilon: felül keretes menü, alatta a lámpa, a név és a tusrajzos alak."
      caption: "A nyitókép mobilon."
    - src: "../../../assets/shots/portfolio-v1-case-mobile.png"
      alt: "A v1 esettanulmány-oldala mobilon: „Akta 02” címke, „élesben” pecsét, alatta a cím és az adatlap."
      caption: "Egy esettanulmány mobilon, pecséttel."
links:
  - label: "Forráskód a GitHubon"
    href: "https://github.com/Marcellokah/portfolio"
  - label: "Az első, 3D-s portfólióm (2023)"
    href: "https://marcell-almasi.netlify.app/"
metrics:
  - value: "≈ 140 KB"
    label: "az első képernyő összes letöltött adata, 9 kérésben, betűvel és a hero rajzával"
    source: "saját mérés Playwrighttal, 1440 × 900, csökkentett mozgás"
    measuredAt: 2026-12-13
  - value: "100"
    label: "Lighthouse-teljesítmény a főoldalon, mobilprofilon; akadálymentesség, bevált gyakorlatok és SEO szintén 100"
    source: "Lighthouse 12, három egymás utáni futás, helyi build"
    measuredAt: 2026-12-13
  - value: "≈ 870"
    label: "böngészőteszt négy képernyőszélességen, axe-ellenőrzéssel mindkét témában"
    source: "Playwright-futás a verify.sh-ban"
    measuredAt: 2026-12-14
---

## A feladat

Feltűnő, de gyors oldal, amely felolvasóval és JavaScript nélkül is működik. A [régi, 3D-s portfólióm](/munkak/portfolio-3d) ennek az ellentéte volt. Az első, képregényes noir változat (v1) után ez a második. A v1 képei lent, a lapozóban láthatók.

## Amit megépítettem

- **Jelenetek görgetésre, a böngésző saját animációjával.** A név kettéválik, a fény összeszűkül, a stack rétegei szétnyílnak: mindez CSS görgetés-vezérelt animáció (`animation-timeline`), csak `transform` és `opacity`, JavaScript nélkül. Csökkentett mozgásnál vagy alacsony nézetben minden a végállapotában, folyó szövegként jelenik meg.
- **Kódból rajzolt képek.** A lámpa, a robbantott stack és az eszközkeretek SVG és CSS; egyetlen rajz van, az alak.
- **Tartalom gyűjteményekből.** A munkák kétnyelvű Markdown-fájlok, sémával ellenőrizve: titkos munkához például nem lehet képet csatolni.
- **Titoktartási kapu.** Build után egy szkript végignézi a kész oldalt, és megáll, ha egy tiltott szó (megrendelő, belső rendszer neve) bekerült.
- **Kapuk a kiadás előtt.** Típusellenőrzés, unit- és böngészőtesztek négy szélességen, axe-akadálymentességi ellenőrzés mindkét témában és méretkorlát.

## Amit tanultam

Hogy a látványos mozgás és a gyors oldal nem ellenségei egymásnak, ha a mozgást a böngésző kompozitora viszi, nem a fő szál. A legtöbb munka nem az animáció volt, hanem hogy nélküle is minden ott legyen.

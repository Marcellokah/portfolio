---
title: "Ez a portfólió"
summary: "Monokróm, keynote-hangulatú személyes oldal Astro alapon: görgetésre vezérelt jelenetek, mégis gyors, akadálymentes, és JavaScript nélkül is olvasható."
role: "tervező és fejlesztő, AI-ügynökökkel párban"
period: "2026. dec. – folyamatban"
team: "egyedül"
stack: ["Astro", "TypeScript", "CSS", "Playwright", "axe-core", "Vitest", "GitHub Actions"]
status: "in-progress"
order: 3
featured: true
confidential: false
cover: "../../../assets/shots/portfolio-v2-desktop.png"
coverAlt: "Ennek az oldalnak a nyitóképe sötét témában: fekete színpad, felül egy függőlámpa, a fényében tusrajzos alak hosszú kabátban, két oldalán nagy „Marcell Almási” felirat."
links:
  - label: "Forráskód a GitHubon"
    href: "https://github.com/Marcellokah/portfolio"
metrics:
  - value: "≈ 140 KB"
    label: "az első képernyő összes letöltött adata, 9 kérésben, betűvel és a hero rajzával (a régi, 3D-s portfólió ≈ 25 MB volt)"
    source: "saját mérés Playwrighttal, 1440 × 900, csökkentett mozgás"
    measuredAt: 2026-12-13
  - value: "100"
    label: "Lighthouse-teljesítmény a főoldalon, mobilprofilon; akadálymentesség, bevált gyakorlatok és SEO szintén 100"
    source: "Lighthouse 12, három egymás utáni futás, helyi build"
    measuredAt: 2026-12-13
  - value: "≈ 770"
    label: "böngészőteszt négy képernyőszélességen, axe-ellenőrzéssel mindkét témában"
    source: "Playwright-futás a verify.sh-ban"
    measuredAt: 2026-12-13
---

## A feladat

Olyan oldal, amire emlékeznek, de nem lassú, és nem csak képernyőn működik. A régi, 3D-s portfólióm ennek az ellentéte volt: látványos, de 25 MB-os nyitóoldallal, és a keresők üresnek látták. Az első noir változat (v1) már gyors volt, de túl képregényesre sikerült; ez a második (v2).

## Amit megépítettem

- **Jelenetek görgetésre, a böngésző saját animációjával.** A név kettéválik, a fény összeszűkül, a stack rétegei szétnyílnak: mindez CSS görgetés-vezérelt animáció (`animation-timeline`), csak `transform` és `opacity`, JavaScript nélkül. Csökkentett mozgásnál vagy alacsony nézetben minden a végállapotában, folyó szövegként jelenik meg.
- **Kódból rajzolt képek.** A lámpa, a robbantott stack és az eszközkeretek SVG és CSS; egyetlen rajz van, az alak.
- **Tartalom gyűjteményekből.** A munkák kétnyelvű Markdown-fájlok, sémával ellenőrizve: titkos munkához például nem lehet képet csatolni.
- **Titoktartási kapu.** Build után egy szkript végignézi a kész oldalt, és megáll, ha egy tiltott szó (megrendelő, belső rendszer neve) bekerült.
- **Kapuk a kiadás előtt.** Típusellenőrzés, unit- és böngészőtesztek négy szélességen, axe-akadálymentességi ellenőrzés mindkét témában és méretkorlát.

## Amit tanultam

Hogy a látványos mozgás és a gyors oldal nem ellenségei egymásnak, ha a mozgást a böngésző kompozitora viszi, nem a fő szál. A legtöbb munka nem az animáció volt, hanem hogy nélküle is minden ott legyen.

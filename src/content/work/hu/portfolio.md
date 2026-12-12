---
title: "Ez a portfólió"
summary: "Noir hangulatú személyes oldal Astro alapon: tusrajzos jelenetek, mégis gyors, akadálymentes, és JavaScript nélkül is olvasható."
role: "tervező és fejlesztő, AI-ügynökökkel párban"
period: "2026. dec. – folyamatban"
team: "egyedül"
stack: ["Astro", "TypeScript", "CSS", "Playwright", "axe-core", "Vitest", "GitHub Actions"]
status: "in-progress"
order: 3
featured: true
confidential: false
cover: "../../../assets/shots/portfolio-noir-desktop.png"
coverAlt: "Ennek az oldalnak a nyitóképe: sötét szoba mennyezeti ventilátorral, hatalmas szürke „Almási Marcell” felirat, előtte tusrajzos alak kabátban, a bal alsó sarokban kódként gépelt adatsor."
links:
  - label: "Forráskód a GitHubon"
    href: "https://github.com/Marcellokah/portfolio"
metrics:
  - value: "≈ 65 KB"
    label: "az első képernyő összes letöltött adata, 19 kérésben (a régi, 3D-s portfólió ≈ 25 MB volt)"
    source: "saját mérés Playwrighttal, 1440 × 900, csökkentett mozgás"
    measuredAt: 2026-12-12
  - value: "99–100"
    label: "Lighthouse-teljesítmény a főoldalon; akadálymentesség, bevált gyakorlatok és SEO 100"
    source: "Lighthouse 12, három futás"
    measuredAt: 2026-12-12
  - value: "≈ 640"
    label: "böngészőteszt négy képernyőszélességen, axe-ellenőrzéssel"
    source: "Playwright-futás a verify.sh-ban"
    measuredAt: 2026-12-12
---

## A feladat

Olyan oldal, amire emlékeznek, de nem lassú, és nem csak képernyőn működik. A régi, 3D-s portfólióm ennek az ellentéte volt: látványos, de 25 MB-os nyitóoldallal, és a keresők üresnek látták.

## Amit megépítettem

- **Jelenetek görgetésre, nem videóval.** A hero, a Rólam-asztal és a kapcsolati ablak tusrajz-rétegekből áll, a mozgást pár soros CSS és egy kis szkript adja. Csökkentett mozgásnál minden állóképként jelenik meg, és a háttérmozgás egy gombbal megállítható.
- **Tartalom gyűjteményekből.** A munkák kétnyelvű Markdown-fájlok, sémával ellenőrizve: titkos munkához például nem lehet képet csatolni.
- **Titoktartási kapu.** Build után egy szkript végignézi a kész oldalt, és megáll, ha egy tiltott szó (megrendelő, belső rendszer neve) bekerült.
- **Kapuk a kiadás előtt.** Típusellenőrzés, unit- és böngészőtesztek négy szélességen, axe-akadálymentességi ellenőrzés és méretkorlát: a főoldal font és kép nélkül 100 KB alatt marad.

## Amit tanultam

Hogy a karakteres design és a gyors oldal nem ellenségei egymásnak, ha a képek a hajtás alá kerülnek, a betűk részhalmazra vannak vágva, és a mozgás a görgetést követi, nem a processzort terheli.

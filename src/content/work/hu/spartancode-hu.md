---
title: "A spartancode.hu újraépítése"
summary: "A céges WordPress-oldal kiváltása Laravel 13 alapon: kétnyelvű, akadálymentes, adminolható karrier-modullal, parancssor nélküli tárhelyre telepítve."
role: "fő fejlesztő"
period: "2026. nov. – dec."
team: "egyedül, néhány kisebb kollégai hozzájárulással"
stack: ["Laravel 13", "PHP 8.5", "Blade", "Tailwind CSS 4", "Alpine.js", "MariaDB", "Keycloak", "GitLab CI"]
status: "live"
order: 2
featured: true
confidential: false
cover: "../../../assets/shots/spartancode-hu-dark-desktop.png"
coverAlt: "A spartancode.hu főoldala sötét témában, asztali nézetben: nagy címsor a komplex üzleti kihívásokról, alatta három kártya, jobbra zöld vonalas grafika."
links:
  - label: "spartancode.hu"
    href: "https://spartancode.hu"
metrics:
  - value: "10"
    label: "kiadás az első éles verzióig és utána"
    source: "git tag v*, spartancode.hu-repó"
    measuredAt: 2026-12-11
  - value: "239"
    label: "automatikus teszteset (unit, feature, böngésző)"
    source: "a tests/ alatti Pest-esetek száma"
    measuredAt: 2026-12-11
---

## A feladat

A cég régi WordPress-oldalát kellett kiváltani egy gyorsabb, karbantartható oldallal, amelyen a HR maga kezeli az álláshirdetéseket, és a jelentkezés önéletrajzzal együtt egyenesen a HR-rendszerbe kerül.

## A korlát, ami mindent eldöntött

A tárhely osztott, **parancssor nélküli**: nincs SSH, nincs `composer`, nincs `php artisan`, csak FTPS. Ebből lett az architektúra:

- minden buildet a CI végez, a tárhelyre kész fájlok kerülnek;
- a migrációt és a cache-ürítést a telepítés egy tokennel védett végponton futtatja, utána füstteszt;
- a háttérmunkát (kézbesítés pótlása, pozíciólista frissítése, lejárt önéletrajzok törlése) a tárhely cronja indítja;
- a kiadás egy verziócímkéből indul, és visszaállítható.

## Amit megépítettem

- **Kétnyelvű oldal** (magyar az alap, angol `/en` alatt), világos és sötét témával.
- **Karrier-modul**: adminolható pozíciók, jelentkezési űrlap önéletrajzzal, e-mail a HR-nek és továbbítás a HR-rendszer API-jába; ha a kézbesítés elbukik, a cron pótolja.
- **Admin felület** Keycloakos belépéssel (OIDC + PKCE), szerepkör alapú jogosultsággal.
- **Akadálymentesség** és teljesítmény mint kiadási feltétel, nem utólagos javítás.

![A spartancode.hu főoldala világos témában, mobilnézetben.](../../../assets/shots/spartancode-hu-light-mobile.png)

## Amit tanultam

Egy szűkös tárhely jó tervezési kényszer: ha nincs parancssor, minden lépésnek automatikusnak, ismételhetőnek és visszaállíthatónak kell lennie. A README-t annak írtam, aki átveszi az üzemeltetést.

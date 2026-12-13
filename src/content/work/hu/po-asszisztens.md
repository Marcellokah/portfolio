---
title: "AI-asszisztens termékgazdáknak"
summary: "Köznyelven kérdezhető segítő nem fejlesztőknek: státuszriport, change request-besorolás és jegytervezet a Jirából és a rendszer adataiból."
role: "fejlesztő"
period: "2026. okt. – folyamatban"
team: "egyedül, a termékgazdák visszajelzéseivel"
stack: ["Claude Code", "Jira API", "Confluence API", "Python", "GitHub Actions"]
status: "live"
order: 5
featured: true
confidential: true
links: []
diagram: chat
flow:
  - { step: "Kérdés", note: "A termékgazda köznyelven kérdez." }
  - { step: "Források", note: "A Jira, a Confluence és a rendszer saját adatai." }
  - { step: "Tervezet", note: "Státuszriport, change request-besorolás vagy jegytervezet duplikátum-kereséssel." }
  - { step: "Jóváhagyás", gate: true, note: "A termékgazda átnézi; jóváhagyás nélkül semmi nem kerül a Jirába." }
  - { step: "Jira", note: "Címkézés vagy új jegy, a kapcsolódó jegyek linkelésével." }
metrics: []
---

## Miért

A termékgazdák sok időt töltenek azzal, hogy a Jirából és a rendszerből összerakják, hol tart egy terület, és hogy egy kérés új igény vagy pontosítás. Ezek a kérdések jól megfogalmazhatók köznyelven, és a válaszuk ellenőrizhető forrásból jön.

## Mit tud

- **Státuszriport** Wordben és Excelben, diagramokkal: mi kész, mi folyamatban, mi nem kezdődött el.
- **Change request-besorolás** a megállapodott szabályok alapján, riporttal; a Jirát csak jóváhagyás után címkézi.
- **Jegytervezet** duplikátum-kereséssel és a kapcsolódó jegyek linkelésével; csak jóváhagyás után kerül a Jirába.
- **Forrásmegjelölt válaszok** a működésről, hogy a termékgazda maga is ellenőrizhesse őket.

## Ami fontos volt

A felhasználó nem fejlesztő, ezért a telepítés egy lépés, a frissítés automatikus, és a hibák is érthető mondatként jönnek vissza. Amit még nem tud, azt megmondja, és felajánlja, hogy javaslatként továbbítja.

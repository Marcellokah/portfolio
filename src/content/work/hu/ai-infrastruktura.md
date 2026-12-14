---
title: "AI-fejlesztői infrastruktúra egy kormányzati rendszer csapatának"
summary: "Kötelező kapuk, visszaolvasás és AI-ügynökös munkafolyamatok egy olyan low-code platform köré, amely a hibáit nem jelzi."
role: "fejlesztő, az automatizálás felelőse"
period: "2026 – folyamatban"
team: "háromfős csapat (az én részem lent)"
stack: ["Claude Code", "Node.js", "GitHub Actions", "MCP", "Slack API", "Kubernetes"]
status: "live"
order: 1
featured: true
confidential: true
links:
  - label: "Kibana log-kereső MCP-szerver a GitHubon"
    href: "https://github.com/Marcellokah/kibana-log-mcp"
  - label: "Csak olvasó Kubernetes MCP-indító a GitHubon"
    href: "https://github.com/Marcellokah/k8s-readonly-mcp-launcher"
diagram: pipeline
flow:
  - { step: "Jegy", note: "A feladat a Jirában: leírás, becslés, elfogadási eset." }
  - { step: "Ügynök és skill", note: "Claude Code a jegytípus saját skilljével, így minden gépen ugyanaz a menet." }
  - { step: "Olvasás", note: "Csak olvasó MCP-k: klaszter, log, adatbázis. A nagy kimenet subagentben marad." }
  - { step: "Írás jóváhagyással", gate: true, note: "A platform saját végpontján; előtte mentés, utána visszaolvasás." }
  - { step: "Kapuk", gate: true, note: "Űrlap-, legördülő- és folyamat-validátor, majd log-ellenőrzés." }
  - { step: "PR", note: "A címkézett issue-ból a szerző gépe nyit PR-t, egy másik gép review-zik, a merge kézi." }
metrics:
  - value: "4"
    label: "AI-skill a Jira-folyamatokra (fejlesztés, hibajegy, platform-QA, platformjegy)"
    source: "a skill-fájlok első commitjának szerzője"
    measuredAt: 2026-12-11
  - value: "5"
    label: "saját eszköz: PR-automatizálás, napi összefoglaló, CSS-kapu, Slack-app, biztonságos indító a Kubernetes MCP-hez"
    source: "git log --diff-filter=A, belső repó"
    measuredAt: 2026-12-11
---

## A probléma

A csapat egy low-code platformon fejleszt, amely a hibák nagy részét nem jelzi: a mentés sikert jelent, az adat mégsem megy át; a repóbeli fájl nem az, ami fut; a gyorsítótár mást szolgál ki, mint ami az adatbázisban van. Ilyen környezetben az AI-ügynök sem jobb az embernél, ha ugyanúgy a HTTP-válaszban bízik.

## A megközelítés

Nem az ügynököt tettük okosabbá, hanem a környezetét szigorúbbá:

- **Kötelező kapuk**: minden mentés után lefutnak, és a kapu dönt, nem a saját review.
- **Visszaolvasás**: a változtatás csak akkor kész, ha a futó rendszer által kiszolgált tartalom is megváltozott.
- **Leírt munkafolyamatok** a gyakori feladatokra, hogy minden gépen ugyanúgy fussanak.

## Az én részem

- **Automatizált PR-folyamat**: a címkézett issue-ból a szerző gépe nyit PR-t, egy másik gép review-zik, a javítást visszaviszi, a merge kézi marad. Függőség nélküli Node-eszköz, tesztekkel.
- **Négy AI-skill a Jira-folyamatokra**: jegy fejlesztése, hibajegy felvétele, platformhiba QA-ja és platformjegy írása. Mindegyik jóváhagyott tervezetből ír a Jirába, sosem magától.
- **CSS-kapu**: a platform saját CSS-feldolgozójával ellenőrzi a stílust mentés előtt, mert egy rossz komment az egész portált le tudta vinni.
- **Napi összefoglaló** a csapatcsatornába a Jira, az adatbázis és a git alapján, ütemezve.
- **Saját Kibana log-kereső MCP-szerver**, egy **csak olvasó indító** a nyílt forrású Kubernetes MCP-hez (a token nem kerül a kubeconfigba), és két subagent (adatbázis-olvasás, kapufuttatás), hogy a nagy kimenet ne töltse meg a fő beszélgetést.

## Amit tanultam

Az ügynök annyira megbízható, amennyire a kapui. A legtöbb időt nem a kód megírása vitte el, hanem annak kimérése, hol hazudik a platform, és ezt leírni úgy, hogy a következő futás már tudja.

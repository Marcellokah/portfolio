---
title: "Hatósági e-ügyintézési portál"
summary: "A napi munkám: egy kormányzati ügyintézési portál fejlesztése low-code platformon, ügyfél- és hivatali felülettel."
role: "full-stack fejlesztő"
period: "2026 – folyamatban"
team: "háromfős fejlesztőcsapat"
stack: ["Vue", "Node.js", "MariaDB", "MongoDB", "Kubernetes", "low-code platform"]
status: "in-progress"
order: 3
featured: true
confidential: true
links: []
diagram: lanes
flow:
  - { step: "Kérelem", lane: "Ügyfélfelület", note: "Az ügyfél elektronikusan nyújtja be az ügyfélfelületen." }
  - { step: "Munkalap", lane: "Hivatali felület", note: "A hivatal munkalapon dolgozza fel, a platform folyamatai szerint." }
  - { step: "Döntés", lane: "Hivatali felület", note: "A döntésből nyilvántartási bejegyzés lesz." }
  - { step: "Kiadmány", lane: "Hivatali felület", note: "A döntésből kiadmányozott dokumentum készül." }
  - { step: "Visszaolvasás", lane: "Fejlesztés", gate: true, note: "Minden módosítás után ellenőrzöm, amit a futó rendszer ténylegesen kiszolgál, és megnézem a logokat." }
metrics: []
---

## Miről szól

Egy hatóság ügyintézési portálja: az ügyfelek elektronikusan nyújtanak be kérelmeket, a hivatal munkalapokon dolgozza fel őket, a döntésekből nyilvántartás és kiadmányozott dokumentum lesz. A rendszer egy low-code platformra épül: űrlapok, folyamatok, egyedi Vue-komponensek és SQL-lekérdezések együttese.

## A kihívás

A platform sokat ad készen, de keveset mond el magáról. A legdrágább hibák némák: a mentés sikert jelez, a legördülő üres marad, a gyorsítótár régi tartalmat szolgál ki. Egy hiba oka gyakran nem az alkalmazásban, hanem a platformban van, és ott csak jelezni lehet, javítani nem.

## Ahogy dolgozom vele

- A platform forrásából indulok, nem a dokumentációból: a viselkedést kimérem, és leírom, amit találtam.
- Minden módosítás után visszaolvasom, amit a futó rendszer ténylegesen kiszolgál, és megnézem a logokat.
- Az ismétlődő munkát leírt folyamattá és eszközzé alakítom; ebből nőtt ki a csapat [AI-fejlesztői infrastruktúrája](/munkak/ai-infrastruktura).
- Az akadálymentességet és a felhasználói szöveget ugyanúgy hibának veszem, mint egy elhasaló mentést.

Az ügyfél és a rendszer részletei titoktartás alatt állnak, ezért itt nincs képernyőkép.

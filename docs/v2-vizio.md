# v2 vízió: Almási Marcell portfóliója

Dátum: 2026-12-13 · Alap: `v1` tag (a `design-fable` csúcsa, `71c1cd8`) · Munkaág: `v2`

## 1. Igényfelmérés (a megbízó szavai alapján, értelmezve)

**Miért cseréljük a v1-et?** A noir nyomozós akta (tusrajzos szoba, mennyezeti ventilátor, írógép,
dossziék, ügynapló) képregényes és gyerekes. Hangulatnak erős, de nem azt mondja, hogy *fejlesztő* vagyok,
hanem azt, hogy illusztrált játékot néz a látogató.

**Mi marad?**
- A monokróm noir hangulat: fekete, fehér, szürkék, egyetlen fényforrás.
- A hero-ból az alakom (a tusrajz) és a nevem. A hero összességében jól sikerült.
- A lámpa mint koncepció, de modernizálva: nem tusrajzos ventilátor, hanem kortárs, design-tárgy lámpa.

**Mi az új?**
- 2026-os, letisztult, „Apple-termékbemutató” hatás: görgetésre vezérelt jelenetek, sticky szekciók,
  finom 3D és mélység, maszkos átmenetek, modern ikonok.
- Első ránézésre: *senior full-stack fejlesztő*. Nem „kreatív”, hanem pontos, rendszerszintű, megbízható.

**Kemény határok** (a feladatleírásból): 320 px-től széles kijelzőig; Lighthouse 100/100/100/100 mobilon is;
reduced motion mellett minden tartalom látszik; billentyűzet, látható fókusz, 400% nagyítás, felolvasó,
JavaScript nélküli olvashatóság; csak `transform` és `opacity` animálva; nincs nehéz 3D; a meglévő kapuk
maradnak; csak valós tartalom; a titkos munkák megrendelője nem nevezhető meg.

**Kiolvasott preferenciák:** a megbízó a részletekért él (v1: AAA-kontraszt, méretkeret, titoktartási kapu);
a „sok szöveg, kevés vizuál” korábban már kritika volt (a B-irány elvetésénél); a „sablonszagot” (3D-tutorial)
kifejezetten kerüli. Tehát: kevés, de erős szöveg; sok, de értelmes mozgás; semmi sablon.

## 2. Három irány

### A · Reflektor (Keynote-színpad)
Sötét színpad, felette egy kortárs függőlámpa (vékony zsinór, matt henger búra, világító perem). A fény
a narrátor: a hero-ban az alakra és a névre esik, görgetéskor a fénykör kitágul és átvezet a következő
jelenetbe (írisz-maszk), a kapcsolat-részen pedig újra felgyullad. A zsinór meghúzása vált a világos és sötét
téma között. A szöveg Apple-módra, szavanként világosodik fel görgetésre.
- **Erős:** megtartja a v1 lelkét (alak, név, lámpa, noir), de keynote-nyelven beszél.
- **Gyenge:** önmagában „szép oldal”, nem feltétlenül *fejlesztői*.

### B · Konzol (terminál-noir)
Minden kódablak és terminál: gépelt parancsok, commit-gráf, JSON-kártyák, monospace mindenhol.
- **Erős:** azonnal fejlesztői.
- **Gyenge:** 2026-ban ez a legnagyobb közhely a fejlesztői portfóliók közt, hideg, és a tusrajzos alak
  idegen benne. A v1 hero kódsora is ebbe az irányba ment, és nem az vitte el a hatást.

### C · Rendszerterv (robbantott ábra)
Műszaki rajz: az egész oldal egy architektúra-ábra. A stack rétegei (felület, szerver, adat és infra, AI)
3D-ben egymás fölött lebegnek, és görgetésre szétnyílnak, mint az Apple robbantott termékábrái;
a munkák folyamatábrák.
- **Erős:** pontosan azt mondja, amit egy senior full-stack fejlesztő tud: rétegeken átlátni.
- **Gyenge:** végig így túl sematikus és személytelen; az alak és a lámpa nem illik bele.

## 3. Választás: A + C, „Reflektor, robbantott stackkel”

Az **A** adja a keretet (színpad, lámpa, alak, név, fény mint narrátor, Apple-mozgásnyelv), a **C** adja
a fejlesztői bizonyítékot egyetlen, emlékezetes jelenetben: a stack robbantott 3D-ábráját. A **B**-ből csak
annyi marad, amennyi valódi: rendszer-monospace a valódi technikai adatokban (stack, időszak), betöltött betű nélkül.

Indok: a megbízó a v1-ből a hangulatot, az alakot és a lámpát szerette, és a „fejlesztő-érzetet”
hiányolta. A Reflektor a hangulatot viszi tovább, a robbantott stack a hiányzó állítást teszi meg,
képernyőnyi szöveg helyett egy látvánnyal. Mindkettő CSS-ből rajzolható, így kicsi és éles marad.

### Token-rendszer

| Szerep | Sötét | Világos |
|---|---|---|
| Háttér (színpad) | `#000000` | `#F5F5F7` |
| Felület (lemez, kártya) | `#0E0E10` → `#1C1C1F` | `#FFFFFF` |
| Szöveg | `#F5F5F7` | `#1D1D1F` |
| Másodlagos szöveg | `#A1A1A6` (AAA a feketén) | `#515154` |
| Fény (egyetlen „szín”) | meleg fehér `#FFF6E5` izzás | ugyanaz, visszafogva |

- **Betű:** egyetlen család, az Archivo változtatható betű (wght 400–900, wdth 62–125), már részhalmazra
  vágva megvan. Kijelző-címek: széles (wdth 112–125), nehéz (800), szűk betűköz. Szövegtörzs: wdth 100,
  400/500. Technikai adat: a rendszer monospace-e (SF Mono / Menlo), letöltés nélkül.
- **Elrendezés:** egy 12 oszlopos rács, de a jelenetek centrálisak (színpad-logika); a szövegblokkok balra
  zártak, 60–70 karakteres sorral. Lekerekítés hierarchia szerint: eszközkeret 2,2 rem, lemez 1,25 rem,
  gomb kapszula. Árnyék helyett fény és hajszálvonal.
- **Ikonok:** saját, 1,5 px-es vonalikonok inline SVG-ben (profilok, nyíl, másolás, lámpa, rétegek).

### Jelenetek (főoldal)

```
1. SZÍNPAD (sticky, ~2 képernyő)        2. ÁLLÍTÁS (szavanként világosodik)
   ┌──────── zsinór ─────────┐             „Szeretem, ha egy rendszer akkor is
   │        ▄███▄  lámpa      │              kiszámítható, amikor a platform
   │       /  ·  \  fénykúp   │              alatta nem az…”
   │  MARCELL [alak] ALMÁSI   │
   │  full-stack · Budapest   │           3. ROBBANTOTT STACK (sticky)
   └─ görgetés: írisz-maszk ──┘              AI           ◇  ← rétegek görgetésre
                                             Adat, infra  ◇     szétnyílnak, mellette
4. MUNKÁK (fejezetenként sticky)             Szerver      ◇     a valós lista: mit
   nyílt munka: eszközkeretben               Felület      ◇     mire használtam
   felbillenő képernyőkép
   titkos munka: folyamatábra, a lépések  5. PÁLYA (görgetésre rajzolódó vonal)
   görgetésre gyulladnak ki               6. KAPCSOLAT (a lámpa újra felgyullad)
```

### Mozgásnyelv
- Kizárólag `transform` és `opacity`, CSS görgetés-vezérelt animációval (`animation-timeline: view()`),
  ami a böngésző kompozitorán fut, JavaScript nélkül. Ahol a böngésző nem tudja (`@supports`), ott
  az oldal állóképként, teljes tartalommal jelenik meg.
- `prefers-reduced-motion: reduce` és alacsony nézet (kevesebb mint ~34 rem, pl. 400%-os nagyítás) esetén
  nincs sticky jelenet és nincs mozgás: minden a végállapotában, sima folyó szövegként látszik.
- Maszkos átmenet transzformmal: az írisz egy statikus, lyukas gradiens-réteg, amit `scale` tágít.
- JavaScript csak két helyen: a téma kapcsolása (zsinór, fejléc-gomb) és a cím másolása. Mindkettő
  progresszív: nélküle a rendszer témája érvényes, a cím szövegként kijelölhető.

### Aloldalak egysége
- **Esettanulmány:** ugyanaz a színpad-fejléc (cím, összefoglaló, adatlap), a borítókép eszközkeretben,
  a titkos munkánál folyamatábra; mérőszámok forrással és dátummal; előző/következő munka.
- **Rólam:** portré a lámpa fényében, majd a próza, végül az éjszakai fotó maszkos feltárással.
- **Változásnapló:** a körök (1., 2., …) rövid leírása, a lábléc verziósora ide mutat.

### Amit szándékosan nem csinálunk
WebGL/Three.js, egérkövető kurzor, betöltő-animáció, bento-rács üres csempékkel, készségszázalék-csíkok,
logófal, kitalált szám vagy idézet, „passionate developer” szöveg.

## 4. Mérhető cél
- Lighthouse 100/100/100/100 a főoldalon és minden aloldalon, mobil profilon is.
- A főoldal font és kép nélkül ≤ 95 KiB (a v1 kerete); ha lazítani kell, itt indokolva.
- `verify.sh` zöld: unit, e2e négy szélességen axe-ellenőrzéssel, titoktartási kapu.
- Körönkénti értékelés: `docs/v2-korok.md`.

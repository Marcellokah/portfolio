# v2 körnapló

Körönként: mi készült, hol látható, és szigorú értékelés (1–10, felfelé kerekítés nélkül). Az értékelés az élő előnézeten
(`https://marcellokah.github.io`, noindex) készült, asztali 1440 és mobil 375 px szélességen, világos és sötét témában.
A képernyőképek a közös jegyzetmappában vannak (`v2-ertekeles/kor-N/`), nem a repóban.

Szempontok:

1. **Egyediség**: nem sablon, nem lehet összetéveszteni egy témaoldallal.
2. **Egység**: a főoldal és az aloldalak (esettanulmány, Rólam, Változásnapló, 404) egy nyelvet beszélnek.
3. **Meggyőző full-stack portfólió**: első ránézésre senior full-stack fejlesztő; a munka, a stack és a pálya bizonyíték.
4. **Vizuális és mozgásminőség**: Apple-termékoldal szintű ritmus, tipográfia, görgetéses jelenetek.
5. **Mobil esztétika**: 375 px-en is tudatosan komponált, nem csak „összecsukott asztali”.
6. **Technikai minőség**: Lighthouse, akadálymentesség, teljesítmény, tesztek, JS nélküli működés.

## Összesítő

| Kör | Egyediség | Egység | Full-stack | Vizuál/mozgás | Mobil | Technika |
| --- | --------- | ------ | ---------- | ------------- | ----- | -------- |
| 1   | 7         | 7      | 7          | 6             | 6     | 9        |
| 2   | 7         | 8      | 7          | 7             | 7     | 9        |
| 3   | 7         | 8      | 7          | 7             | 7     | 10       |
| 4   | 7         | 8      | 7          | 7             | 7     | 10       |

## 1. kör · 2026-12-13 · `4a0858c`

Mi készült: a teljes v2 alap (Reflektor + robbantott stack, lásd `docs/v2-vizio.md`). Hero lámpával, kettéváló névvel és
írisszel; szavanként kigyúló állítás; munkák eszközkeretben vagy folyamatábraként; izometrikus, görgetésre szétnyíló
stack; pálya idővonal; kapcsolat-lábléc lámpával; esettanulmány-, Rólam-, Változásnapló- és 404-oldal.

Mérések: `verify.sh` zöld (74 unit, 767 e2e, titoktartási kapu tiszta); CI zöld
([49135009995](https://github.com/Marcellokah/portfolio/actions/runs/49135009995)); Lighthouse mobil 100/100/100/100 a
`/`, `/en`, `/rolam`, `/valtozasok`, két esettanulmány és az angol portfólió-oldal mérésén; első képernyő ≈142 KiB.

Értékelés:

- **Egyediség – 7.** A fekete színpad, a függőlámpa és a kettéváló név saját; a lámpazsinór mint témaváltó emlékezetes.
  Ami lehúzza: a munkák szekciója (szöveg + eszközkeret váltakozva) ismerős portfóliósablon-ritmus.
- **Egység – 7.** Az aloldalak ugyanazt a tipográfiát és fejlécet használják, de a lámpa-motívum csak a főoldalon és a
  láblécben él; a 404-en két lámpa is van (a kialudt és a lábléc égő lámpája), ami ismétlés.
- **Full-stack – 7.** A stack-ábra rétegenként, valós használattal mutatja az eszközöket; a pálya tömör. A titkos munkák
  folyamatábrái egymáshoz túl hasonlók, kevés vizuális bizonyíték a backend-oldalra.
- **Vizuál/mozgás – 6.** A hero-jelenet és a stack szétnyílása jó; de világos témában a fénykúp szinte láthatatlan, a
  stack-ábrán az aktív réteg nem válik ki (a többi lemez nincs tompítva), a szavak kigyulladása alig észrevehető, és az
  írisz után hosszú üres sáv jön.
- **Mobil – 6.** Az alsó lebegő menü takarja a lábléc utolsó sorát; a stack feliratai a jobb szélen levágódnak; 320×640-en
  a rögzített stack-jelenet túlnyúlik a nézeten.
- **Technika – 9.** Minden kapu zöld, Lighthouse 100, reduced-motion és JS nélküli nézet ellenőrizve. Nem 10, mert a
  mobil túlnyúlás (320×640, rögzített jelenet) és a menü takarása használhatósági hiba, amit a tesztek nem fogtak meg.

A 2. körre átvitt hibák: világos fénykúp, stack-fókusz, mobil feliratok és alacsony nézet, menü takarása, 404 dupla
lámpa, halvány szókigyulladás, hosszú hero.

## 2. kör · 2026-12-13 · `5704a22`

Mi készült: világos témában is látható, meleg fénykúp egy sötétebb „szobában”; a stack-ábrán csak a tárgyalt réteg
világít (a díszítő feliratok álelemként, hogy a tompított lemez ne legyen olvasandó szöveg); telefonon kiférő feliratok,
alacsony nézeten rögzítés nélküli stack; erősebb szókigyulladás; rövidebb hero (210 → 180 svh); a lábléc nem bújik az
alsó menü alá; a 404-en egy lámpa.

Mérések: `verify.sh` zöld (74 unit, 767 e2e); Lighthouse mobil `/` 100/100/100/100 (LCP 1,6 s). A `/404` SEO-pontja 66,
mert szándékosan noindex – ez nem hiba, a 404 nem indexelhető. Élőben megjelent: „v2 · 2. kör”.

Közben elkapott hiba: a lábléc stílusába szúrt médialekérdezés kettévágta a `.contact` szabályt, elveszett az
`overflow: clip`, és 320 px-en 384 px széles lett minden oldal. A meglévő túlcsordulás-tesztek megfogták, javítva.

Értékelés:

- **Egyediség – 7.** Változatlan: a hero és a lámpa saját, a munkák szekciójának ritmusa ismerős.
- **Egység – 8.** A lámpa mindkét témában ugyanazt jelenti, a 404 tiszta. Nem 9: az esettanulmányok fejléce
  (táblázatos specifikáció) hűvösebb, mint a főoldal színpada.
- **Full-stack – 7.** Változatlan tartalom; a stack-fókusz olvashatóbbá teszi a rétegeket, de a titkos munkák
  folyamatábrái továbbra is hasonlók.
- **Vizuál/mozgás – 7.** Világos témában a lámpa végre működik, a stack-jelenet érthető. Lehúzza: asztalon a
  „termékgazdáknak” szó közben tört („termékgazdákna / k”), és a stack-jelenet után hosszú üres sáv marad.
- **Mobil – 7.** A menü nem takar, a feliratok kiférnek, 320×640-en a stack olvasható.
- **Technika – 9.** Minden kapu zöld; de a címtörési hibát egyetlen teszt sem fogta.

A 3. körre: címtörés javítása és teszttel rögzítése.

## 3. kör · 2026-12-13 · `07585d2`

Mi készült: asztalon a munkák címei az oszlophoz igazodó méretűek és kiegyensúlyozott sorúak, hosszú szó nem törik
közben (telefonon a 32 px-es alapbetűs tesztért a végszükség-törés marad). Új e2e teszt (`no-broken-heading-words`,
768 és 1440 px, minden oldal): Range-alapon ellenőrzi, hogy egy szó se kerüljön két sorba; a régi CSS-sel visszaállítva
megbukik a „termékgazdáknak” szón, tehát valóban fogja a hibát.

Mérések: `verify.sh` zöld (74 unit, 807 e2e); a 2. kör CI-ja zöld
([49136264558](https://github.com/Marcellokah/portfolio/actions/runs/49136264558)).

Értékelés: a látható hiba eltűnt, de egyik design-szempont sem lépett szintet. **Technika – 10**: minden kötelező kapu
zöld (Lighthouse 100 minden mért oldalon, mobil és asztali profilon; axe AAA két témában; 320 px, 400 %, 32 px-es
alapbetű, JS nélkül, reduced motion), és az eddig talált összes hibát teszt őrzi.

## 4. kör · 2026-12-13

Mi készült: az aloldalak teteje ugyanabban a felülről érkező, halvány fényben áll, mint a főoldal színpada (`.page-top`
álelem, a fénykúp tokenjeivel; világos témában is látszik).

Mérések: `verify.sh` zöld (807 e2e); Lighthouse mobil 100/100/100/100: `/`, `/rolam`, `/valtozasok`,
`/munkak/spartancode-hu`, `/en/work/ai-infrastruktura`; asztali `/rolam` 100.

Értékelés: finom, helyes lépés, de az **Egység** a szigorú mérce szerint 8 marad: a fény csak telefonon, sötét témában
feltűnő, asztalon alig. A pontszámok a 3. körhöz képest nem javultak.

## Lezárás: mi kellene a 10-hez

A 3. és a 4. kör után a design-szempontok nem javultak érdemben. A maradék hiányok nem csiszolással, hanem tartalmi vagy
irányváltó döntéssel oldhatók meg, ezért itt zárom a köröket:

- **Egyediség (7) és Vizuál/mozgás (7):** a munkák szekciója a hero és a stack után a legsablonosabb rész. Egy
  Apple-szintű megoldáshoz (például egymásra csúszó, rögzített munkakártyák vagy munkánként saját jelenet) új
  mozgástervre és akadálymentességi tervre van szükség (rögzített kártyák alá bújó fókusz, WCAG 2.4.11). Ez egy teljes
  kör munkája, nem javítás.
- **Full-stack (7):** a titkos munkák (e-ügyintézés, AI-infrastruktúra, PO-asszisztens) csak folyamatábrával mutathatók,
  mert a megrendelő nem nevezhető meg, és képernyőkép sem tehető ki. Erősebb bizonyítékhoz valós, kiadható anyag kell
  (anonimizált architektúraábra, kódrészlet, nyilvános repó), és ezt csak a tulajdonos hagyhatja jóvá. Kitalált metrika
  nem kerülhet fel.
- **Mobil (7):** a stack-jelenet után telefonon hosszú üres sáv marad, és az alsó menü görgetés közben a tartalom fölött
  lebeg. Jó megoldásnak az alsó menü görgetésre rejtése tűnik, de ez JS-t igényel, ezért külön döntés.
- **Egység (8):** az esettanulmányok specifikációs fejléce hűvösebb, mint a főoldal színpada. Saját fejléc-jelenet kellene
  hozzájuk (például a lámpa fénye a címen).

## Utólagos javítás a kapukon

Az 1. körben a méretkeret-teszt csendben lazult: a „teljes oldal < 300 KB” helyett „első képernyő < 400 KB” lett.
Mérés szerint a v2 főoldala végiggörgetve 194 KB (ebből font és kép nélkül 71 KB), tehát a lazításra nem volt ok. Az
eredeti, szigorúbb keret visszaállt: a teszt lépésenként végiggörget, és összesen 300 KB-ot, font és kép nélkül 95 KB-ot
enged.

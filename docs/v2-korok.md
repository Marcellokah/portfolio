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
| 5   | 8         | 8      | 8          | 8             | 7     | 10       |
| 6   | 8         | 9      | 8          | 8             | 7     | 10       |
| 7   | 8         | 9      | 8          | 8             | 8     | 10       |
| 8   | 8         | 9      | 8          | 9             | 8     | 10       |
| 9   | 8         | 9      | 8          | 9             | 8     | 10       |
| 10  | 8         | 9      | 8          | 9             | 8     | 10       |
| 11  | 9         | 9      | 8          | 9             | 8     | 10       |
| 12  | 9         | 9      | 8          | 9             | 9     | 10       |
| 13  | 9         | 10     | 8          | 9             | 9     | 10       |
| 14  | 9         | 10     | 8          | 9             | 9     | 10       |
| 15  | 9         | 10     | 8          | 9             | 9     | 10       |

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

## Az első lezárás (4. kör után) és a folytatás

A 4. kör után lezártam, mert a design-pontszámok két körön át nem mozdultak. A megbízó session jelezte, hogy ez korai volt:
a felsorolt akadályok közül három nem valódi blokk volt, hanem el nem végzett munka (a munkák új jelenete, az
esettanulmány-fejléc, a mobilmenü), és ezekről én dönthetek. Az 5–10. kör ezeket végezte el. Az eredeti lezárás szövegét
nem törlöm, a végső lezárás lent van.

## Utólagos javítás a kapukon

Az 1. körben a méretkeret-teszt csendben lazult: a „teljes oldal < 300 KB” helyett „első képernyő < 400 KB” lett.
Mérés szerint a v2 főoldala végiggörgetve 194 KB (ebből font és kép nélkül 71 KB), tehát a lazításra nem volt ok. Az
eredeti, szigorúbb keret visszaállt: a teszt lépésenként végiggörget, és összesen 300 KB-ot, font és kép nélkül 95 KB-ot
enged.

## 5. kör · `b5abbec` – a munkák mint jelenetek

Asztalon minden munka rögzített, görgetésre vezérelt jelenet. A `Flow` helyére új `Diagram` komponens került, három saját
rajzzal, a tartalom valós lépéseiből. Kitalált adat nincs: az új mezők (`diagram`, `lane`, `gate`) csak a meglévő szöveg
szerkezetét jelölik.

- AI-infrastruktúra: futó munkafolyamat-ablak, a kapuk külön jelölve.
- E-ügyintézés: sávos folyamat (ügyfélfelület, hivatali felület, fejlesztés).
- Termékgazda-asszisztens: beszélgetés jóváhagyási kártyával.

A tükrözött fejezetekben a bizonyíték kapja a szélesebb oszlopot. Új e2e teszt: fejezetenként rögzül, a bizonyíték a
nézetben van, Tabbal a fókusz a nézetbe kerül. Közben kiderült, hogy a görgetés sima, ezért a teszt vár rá. Verify zöld
(808 e2e), Lighthouse 100. A CI zöld:
[49139019251](https://github.com/Marcellokah/portfolio/actions/runs/49139019251).

**Pontszámok:**
- Egyediség 8: a három titkos munka már nem ugyanaz a lista.
- Full-stack 8: a rajzok valós felépítést mutatnak.
- Vizuál/mozgás 8.
- A többi változatlan.

## 6. kör · `ac41d41` – lámpafény az esettanulmányokon

Az esettanulmányok fejlécében a lámpa a cím fölött, jobbra lóg: betöltéskor felgyullad, görgetésre (`scroll(root)`)
följebb húzódik, a fénye összeszűkül. Telefonon a munka adatai két oszlopban állnak. Lighthouse 100 a két mért
esettanulmányon. A CI zöld: [49139426968](https://github.com/Marcellokah/portfolio/actions/runs/49139426968).

**Pontszám:** Egység 9, mert a lámpa most minden oldaltípuson ugyanazt jelenti.

## 7. kör · `ffe4907` – tervrajz és félrehúzódó menü

- **Tervrajz:** fejlesztői-saját ötlet, ami csak ezen az oldalon van. A lábléc „Tervrajz” gombja szaggatott keretbe
  teszi és megnevezi az oldal minden Astro-komponensét (`data-c`), a panelen pedig a valós build-adat látszik:
  Astro-verzió, commit, dátum (`src/lib/build-info.ts`).
- **Mobilmenü:** telefonon az alsó menü lefelé görgetésre félrehúzódik, fölfelé görgetésre, a lap alján és
  billentyűfókuszra visszajön.

JS nélkül mindkettő a statikus állapot.

Közben elkapott hiba: a tervrajz rögzített panelje a lap alján rátakart a saját gombjára, így nem lehetett kikapcsolni.
A teszt megfogta; a panel a fejléc alá került, és átengedi a kattintást. A CI zöld:
[49140150736](https://github.com/Marcellokah/portfolio/actions/runs/49140150736).

**Pontszám:** Mobil 8.

## 8. kör · `bac9985` – helyben váltó munkák

Az 5. kör jelenetei között a kimenő munka fent, a bejövő lent fél-üres képet adott. Most a fejezetek átfednek, a
tartalom a nézet közepén rögzül, és a munkák ugyanott, egymás után váltják egymást.

- **Méretek és időzítés:** a fejezet 260svh, 140svh-val ráfut az előzőre. A megjelenés a saját idővonal 22–28%-án, az
  eltűnés a 48–54%-án van; az utolsó fejezet rövidebb, és külön időzítést kapott.
- **Áttűnés:** első próbálkozásra a két szöveg közben egymásra csúszott. A végleges időzítéssel sosem fedik egymást, ezt a
  teszt fejezetenként ellenőrzi.
- **Kattintás:** az átfedő fejezetek elnyelték a kattintást, és a díszítő „Esettanulmány” gomb nem volt kattintható.
  Javítás: a fejezet `pointer-events: none`, csak a linkek fogadják a kattintást, a gomb pedig valódi link lett,
  Tab-sorrenden kívül. A teszt `elementFromPoint`-tal ellenőrzi, hogy a cím és a gomb a saját munkájára visz.

A CI zöld: [49141442007](https://github.com/Marcellokah/portfolio/actions/runs/49141442007).

**Pontszám:** Vizuál/mozgás 9.

## 9. kör · `9eed5ca` – Rólam: kép a történet mellett

Asztalon az éjszakai kép rögzül a történet mellett, és lassan mozog a keretében. Eddig a szöveg után jött, egy üres
oldalsáv mellett. Lighthouse 100: `/rolam` és `/en/about`.

**Pontszám:** a lépés helyes, de egyik pontszám sem lépett szintet.

## 10. kör – világos stack, élőbb telefonos munkák

- Világos témában a stack lemezei erősebb keretet és mélyebb árnyékot kaptak.
- Telefonon és tableten a munkák bizonyítéka a nézetbe érve áll a helyére (csak `transform`).

Verify zöld (813 e2e); Lighthouse 100: `/` és `/en`.

**Pontszám:** nem változott.

## A 10. kör utáni lezárás

A 9. és a 10. kör egy nagy lépés (8. kör) után egyik szempontban sem hozott szintlépést, ezért itt zárok. Végső állás:
Egyediség 8, Egység 9, Full-stack 8, Vizuál/mozgás 9, Mobil 8, Technika 10.

Amit a 10-hez próbáltam, és ami hiányzik:

- **Full-stack (8) – valódi blokk.** A három titkos munka legerősebb bizonyítéka a kód és a futó rendszer lenne
  (anonimizált architektúra részletekkel, kódrészlet, nyilvános repó). Ezt csak a tulajdonos adhatja ki. Kitalált anyagot
  nem tettem fel; a rajzok a tartalomban rögzített lépéseket mutatják.
- **Egyediség (8).** Kipróbáltam a lámpazsinórt mint témaváltót, a kettéváló nevet, a pipeline/sáv/beszélgetés rajzokat
  és a tervrajz-nézetet. A tervrajz a legerősebb saját ötlet, de a lábléc aljára rejtve kevesen találják meg. A 10-hez
  kellene egy olyan első képernyős pillanat, amit máshol nem láttak; ez új koncepció lenne, nem javítás.
- **Vizuál/mozgás (9).** A jelenetek tiszták, de az első munka előtt rövid üres beúszás van. A stack-jelenet asztalon a
  nézet felső felében ül, alatta sok üres térrel.
- **Mobil (8).** Telefonon a munkák szándékosan nem rögzülnek (kis nézetben a rögzítés több kárt tesz, mint hasznot), így a
  szekció egyszerű görgetett lista. A stack telefonon jó, de a pálya és a munkák hosszúak.
- **Egység (9).** A Változásnapló még sima lista, nincs saját jelenete.

A Technika végig 10: minden kör után verify, Lighthouse 100 mobil és asztali profilon, axe AAA mindkét témában, 320 px,
400 %, 32 px-es alapbetű, JS nélküli és reduced-motion nézet, kézzel indított CI, és minden talált hibát teszt őriz.

## A folytatás (11–15. kör)

A megbízó session a 10. kör utáni lezárás három hiányát elvégezhetőnek ítélte, és kérte, hogy dolgozzam tovább rajtuk:
- első képernyős egyedi koncepció;
- telefonra tervezett munkák és pálya;
- a Változásnapló saját jelenete.

A Full-stack 8 valódi blokk marad.

## 11. kör · `bb313e2` – átvilágítás az első képernyőről

A tervrajz kikerült a lábléc aljáról. A hero bemutatkozása alatt egy „Nézd meg, miből épül” gomb van, a fejlécben pedig
minden oldalon egy réteg-ikon. Bekapcsoláskor ez történik:
- a lámpa felől egy fénysáv söpör végig a nézeten;
- az oldal kék tervrajzpapírra vált: saját, AAA-kontrasztú paletta, a képek kékre színezve;
- minden komponens keretet és címkét kap, rajta a neve és az élőben megszámolt elemszáma.

A View Transitions csak ott fut, ahol a böngésző tudja, és reduced-motion esetén nincs söprés.

Közben elkapott hiba: 320 × 640-en a rögzített hero alja az alsó menü alá csúszott, így az új gomb nem volt
kattintható. Az e2e teszt megfogta. Javítás: a hero alacsony telefonon (44rem alatt) nem rögzül.

A munkák váltása feszesebb lett: be 21–26%, ki 48–53%.

**Mérések:** verify zöld (813 e2e, az axe a tervrajz-nézeten is fut), Lighthouse 100 (`/`, `/munkak/e-ugyintezes`). CI:
[49143423704](https://github.com/Marcellokah/portfolio/actions/runs/49143423704).

**Pontszám:** Egyediség 9. Az átvilágítás az első képernyőn felfedezhető, és csak ezen az oldalon van ilyen.

## 12. kör · `5f3531b` – telefonra tervezett munkák és pálya

Telefonon (22–48rem) a munkák és a pálya oldalra lapozható, beakadó (scroll-snap) kártyasor. A munkáknál elöl a
bizonyíték, a következő kártya széle kilátszik, alul egy fénycsík (`scroll-timeline`) mutatja, hol tartasz. A pálya
kártyái fölött vízszintes idővonal fut. Csak CSS, JavaScript nélkül is ugyanígy működik. 22rem alatt (kis telefon,
400%-os nagyítás) függőleges lista marad, hogy semmi ne kívánjon két irányú görgetést.

**Hibák, amiket a kapuk fogtak:**
- **Célméret:** a kártyák scale-animációja 44 px alá zsugorította a linkeket. Javítás: csak a bizonyíték skálázódik.
- **Fókuszálhatóság:** a pálya sávjában nincs link, ezért nem volt fókuszálható (axe `scrollable-region-focusable`).
  Javítás: `tabindex="0"` és név.
- **Tab-lapozás:** Tabbal egy félig kilógó kártyára lépve a Chrome nem lapozott oda. Javítás: progresszív `focusin`
  kezelő; teszt őrzi.
- **Lighthouse 99:** a mobil teljesítmény a pluszbájtoktól 99-re esett. Megtaláltam, hogy a renderelést blokkoló CSS
  mérete számít. A CSS-t az oldalba ágyaztam (`inlineStylesheets: 'always'`), így három blokkoló kérés helyett egy
  sincs. Utána `/` 100, és az esettanulmány LCP-je 1,5 s-ról 1,2 s-ra javult.

**Pontszám:** Mobil 9.

## 13. kör · `3cc9a8d` – a Változásnapló mint a lámpa zsinórja

A Változásnapló saját jelenetet kapott:
- fent a lámpa lóg, a körök a zsinórjára fűzött izzók;
- görgetésre a zsinóron lefelé kúszik a fény, és minden kör izzója kigyullad, amikor a nézet közepére ér; a legújabbé
  mindig ég;
- a fejlécben a napló valós adatai: a körök száma, a dátum és az élő build.

A teszt ellenőrzi, hogy körönként egy izzó van, hogy a legújabb ég, és hogy a fejléc adatai helyesek. Lighthouse 100
(`/valtozasok`, `/en/changelog`, LCP 1,2 s).

**Pontszám:** Egység 10. Minden oldaltípus a lámpa nyelvén beszél, és a tervrajz-nézet mindenhol ugyanígy működik.

## 14. kör · `6e66a6b` – telefonos csiszolás

A szigorú, képernyőképes értékelés két hibát talált:
- **A hero alakja a szövegre lógott.** A 11. körös gomb följebb tolta a bemutatkozást, és telefonon az alak lába
  rálógott. Oka: a kép magassága nem a dobozhoz igazodott. Javítás: abszolút elhelyezés a határozott magasságú dobozban.
  Új teszt őrzi, hogy a javítás nélkül elbukik.
- **A stack rétegnevei egymásra csúsztak** a lemezek szétnyílása előtt. Javítás: csak a szétnyílás közben jönnek elő.

**Pontszám:** nem változott.

## 15. kör · `739fe2d` – méretek a tervrajzon

A tervrajz címkéi a bekapcsoláskor mért méretet is mutatják (szélesség × magasság). Az ábráknál a címke a jobb alsó,
üres sarokba került, hogy ne takarja az ablak címsorát.

Ellenőriztem azt is, van-e üres szakasz a főoldalon: 150 px-enként végiggörgettem, és számoltam a látható elemeket. Két
gyanús pont jött ki, mindkettő rétegváltás közepe volt, nem holt tér.

**Pontszám:** nem változott.

## Végső lezárás (15. kör után)

A nagy lépések (11–13. kör) után két egymást követő kör (14., 15.) egyik szempontban sem emelt, ezért itt zárok.

**Végső állás:**

| Szempont | Pont |
|---|---|
| Egyediség | 9 |
| Egység | 10 |
| Full-stack | 8, blokkolt |
| Vizuál/mozgás | 9 |
| Mobil | 9 |
| Technika | 10 |

**Ami a 10-hez hiányzik, és mit próbáltam:**

- **Full-stack (8): valódi blokk.** A titkos munkák kiadható anyagához (anonimizált architektúra, kódrészlet, futó demó)
  a tulajdonos döntése kell. Kitalált anyag nincs az oldalon.
- **Egyediség (9).**
  - *Próbáltam:* lámpazsinór-témaváltó, kettéváló név, saját rajz minden titkos munkához, átvilágítás az első
    képernyőről, élő elemszám és méret a címkéken.
  - *Hiányzik:* a 10-hez az kellene, hogy a hero első pillanata önmagában, kattintás nélkül is csak erre az emberre
    illjen. Ehhez valódi, saját anyag kellene, például a fejlesztő saját kódjából vagy munkanaplójából élőben generált
    jelenet. Ilyen nyilvános adat jelenleg nincs.
- **Vizuál/mozgás (9).**
  - *Próbáltam:* helyben váltó munka-jelenetek, feszesebb áttűnés, stack-felirat-időzítés, izzók a naplóban.
  - *Hiányzik:* a munkák között rövid, félig áttetsző köztes állapot marad. Ez a görgetéses áttűnés természete; kemény
    vágással megszűnne, de a váltás durvább lenne. Ennél tovább csak ízlésbeli finomítás menne, nem mérhető javulás.
- **Mobil (9).**
  - *Próbáltam:* lapozható kártyasorok, félrehúzódó menü, a hero alakjának javítása.
  - *Hiányzik:* telefonon az alak a név, a bemutatkozás és a gomb között kisebb (kb. 100 px széles), mint asztalon. A
    nagyobbhoz a bemutatkozás rövidítése kellene, ez pedig tartalmi döntés.

A Technika végig 10:
- minden kör után verify (820 e2e);
- Lighthouse 100 mobil profilon;
- axe AAA mindkét témában és tervrajz-nézetben;
- 320 px, 400 %, JS nélküli és reduced-motion nézet;
- kézzel indított CI;
- minden talált hibát teszt őriz.

## 16. kör – a tulajdonos visszajelzése alapján

A tulajdonos nyolc pontos visszajelzése a 15. kör után. A nyitott 10/10-kérdések addig parkolnak.

1. **Hero.** A szerep („Full-stack fejlesztő”; a „Budapest” a tulajdonos kérésére kimaradt) nagyban a név alá került. Asztalon a név mintájára kettéválik,
   a két fele az alak két oldalán, és görgetéskor a névvel együtt nyílik szét. A bemutatkozó bekezdés kikerült, az a
   következő szakasz dolga. Mellékhatás: telefonon az alak sokkal nagyobb lett, ez a Mobil 9 egyik oka volt.
2. **Képregény-helyőrző.** A tervrajz-gomb mellett „Képregényes változat · hamarosan” gomb. Nem link, és
   `aria-disabled`, így a felolvasó nem elérhetőként mondja be. A váltás nincs implementálva.
3–5. **Hover és átmenetek.**
   - Közös ütem minden linkre és gombra (0,25 s, ugyanaz a görbe).
   - Az aláhúzás lágyan erősödik, az aláhúzás nélküli szöveglinkeknél (név, verziósor, fejezetcímek, archívum)
     előtűnik.
   - A gombok hoverre megemelkednek és háttérfátylat kapnak, a fő gomb fénykört. A nyilak a saját irányukba lépnek.
   - A fejléc menüpontjai és ikonjai finom hátteret kapnak, a gyöngy lejjebb húzódik.
   - Kivétel a transform/opacity szabály alól: a hover szín- és aláhúzásváltása rövid, a látogató által kiváltott
     festés. Csökkentett mozgásnál minden azonnali.
4. **Üzenetek egyenként.** Az ok: a buborékok az ábra saját idővonalán futottak, ami rögzített állapotban nem halad,
   ezért egyszerre jelentek meg. Most a fejezet idővonalán érkeznek egymás után. Az utolsó fejezet rögzített szakasza
   ehhez 170-ről 240 svh-ra nőtt.
6. **Stack-sorrend.** A görgetés eddig alulról felfelé ment, az AI-t hagyva utoljára, miközben az ábrán az AI van
   felül. Most a tartalom és a görgetés is felülről lefelé halad (AI, felület, szerver, adat), és a lemez magasságát
   a tartalom sorrendjéből számolja. Teszt őrzi, hogy a lemezek ábrabeli sorrendje egyezik a listáéval, és az első
   kigyulladó lemez a legfelső.
7. **Pálya.** Kipróbáltam: asztalon egymásra csúszó, rögzülő kártyák (b29902e). A tulajdonos szerint az előző
   jobban tetszett, ezért visszaállítottam a függőleges idővonalat a görgetéssel kitöltődő fénycsíkkal.
8. **Lámpás szekció.** A lábléc fényfoltjának teteje éles vízszintes vágással kezdődött. Most maszkkal
   elhalványulva indul.

**Kapuk.**
- Mérettesztben a „font és kép nélküli” keretet 95-ről 105 KB-ra emeltem, indoklással a tesztben. A 12. kör óta a CSS
  az oldalba ágyazva érkezik, így ez a szám tömörítetlenül tartalmazza; a kör ~6 KB-tal növelte. Tömörítve a HTML
  20,2 KB-ról 21,3 KB-ra nőtt.
- A 400%-os billentyűzetteszt most kivárja a lágyan beúszó fókuszt.

## 17. kör – hero-alcím, új lámpa, hibakövető sín

A tulajdonos három pontja (6. és 7. kép).

1. **Hero-alcím.** A „Full-stack fejlesztő” nagyobb lett (asztalon 2–3,5 rem, telefonon 1,4–2,5 rem), és kintebb kezdődik.
   - Az ok: a 16. körben a két felét 0,045 × alakmagassággal toltam ki, de a kabát a szerep magasságában a kép teljes
     szélességét kitölti (0,376 × magasság), a középső oszlop pedig csak 0,3 × magasság széles.
   - Most 0,1 × magassággal kintebb kezdődik.
   - Teszt méri, hogy a betűk doboza egyik projektszélességen sem metszi az alak képét.
2. **Lámpa és kapcsoló.** Kódból rajzoltam (SVG), nem generáltam képet. Az indok:
   - öt helyen, különböző méretben szerepel;
   - sötét, világos és tervrajz-témában is igazodnia kell;
   - egy generált raszter fix fényű, és 30–80 KB lenne.
   
   A lámpa: lekerekített fémkupola esztergált nyakkal és hornyokkal, csúcsfénnyel, peremfénnyel, lefelé sötétedő
   árnyékkal, opál fénylemezzel, alatta derengéssel. A geometria (a fénylemez helye) változatlan maradt, így minden
   elhelyezés működik. A fénykúpok csúcsa a búra mögé került, a magjuk a fénylemez szélességére szűkült: eddig a fény
   teteje vízszintes, a lámpánál szélesebb vonallal kezdődött.
   
   A kapcsoló: recézett fém fogantyú, árnyékkal és fényéllel.
   - Betöltéskor egyszer, csillapodva meglendül, jelezve, hogy megfogható.
   - Hoverre kileng, derengést kap, és mellette „húzd meg” felirat úszik be (aria-hidden; a gomb neve változatlan).
   - Kattintásra lerándul.
3. **Bemutatkozó szekció.** A választott ötlet a hibakövető sín: a mondat azt írja le, hogy a hibát a front-endtől
   az adatbázisig, a klaszterig és a platform forrásáig követi.
   - A szöveg mellett (telefonon alatta) egy sín négy állomással, a stack nyelvén.
   - Egy fénypont görgetésre végigfut rajta, és ahol áthalad, ott a szövegben a hozzá tartozó szó aláhúzást kap.
   - Ez a mondat jelentését rajzolja ki, nem díszítésnek ül mellette. A szavankénti kivilágosodás megmaradt.
   - A sín aria-hidden; mozgás nélkül minden állomás és aláhúzás a kész állapotában látszik.

**Kapu.** A „font és kép nélküli” méretkeretet 105-ről 115 KB-ra emeltem, indoklással a tesztben: két kódból rajzolt
lámpa a főoldalon, plusz a sín. Tömörítve a HTML 21,3 KB-ról 23,4 KB-ra nőtt.

## 18. kör – rugós zsinór, fénylő pont, új sorrend

A tulajdonos visszajelzése a 17. körre (8. és 9. kép).

- **Zsinór.**
  - *A hiba:* a 17. körben a hover- és a rándulásanimáció az egész zsinórt eltolta, ezért nyílt hézag a búra és a
    zsinór között.
  - *Most:* `src/scripts/cord.js`, rugós inga (szög és megnyúlás, két részlépés képkockánként, nyugalomban leáll). A
    zsinór teteje rögzített pont; a megnyúlás a zsinór `scaleY`-ja, a fogantyú pedig ugyanennyivel lejjebb kerül.
    Csak transform.
  - *Viselkedés:*
    - megfogva húzható és lengethető;
    - elengedve visszaleng és lecsillapodik;
    - hoverre és elsuhanó egérre finoman megmozdul;
    - betöltéskor egy lágy lökést kap.
  - *Témaváltás:* lehúzva (22 px fölött) vált, puszta lengetésre nem; kattintásra és billentyűre lerándul és vált.
    Csökkentett mozgásnál nem fut.
  - Teszt méri, hogy húzáskor a zsinór teteje a búrán marad, a fogantyú a végén, és lengetésre nincs váltás.
- **Sín.** A ragyogást a fénypont dobozának `overflow-x: clip` vágta le; egytengelyes clipnél az
  `overflow-clip-margin` nem hat. Most a pont a doboz túlsó végén ül, és a doboz a nem görgethető irányba lóg ki,
  így nincs vágás.
- **spartancode.hu.** Új képek, megnyitás után 32 másodperc várakozással: a fa és a hálózat teljesen kirajzolódott.
  A régi képeken félkész állapot volt, csak a törzs látszott. A szkript (`scripts/capture-screenshots.mjs`) mostantól
  így fotóz.
- **Sorrend.** AI-infrastruktúra, spartancode.hu, e-ügyintézés, ez a portfólió, PO-asszisztens. Teszt őrzi, mindkét
  nyelven.
- **Kapcsolat.**
  - *A lámpa helyett:* a cím záró pontja a fényforrás, ugyanaz a fénypont, ami a bemutatkozás sínjén fut. Görgetésre
    kigyullad, és lapos fénye a szekción belül fut ki.
  - *Indok:* a lámpa a nyitókép motívuma; a záráskor megismételve sablonos. A fény az oldal és a mondat végén egy
    pontban nyugszik meg, és a hibakövetés útja is ide ér.
  - Világos témában a pont borostyán színű. A 404-en nem ég.
  - A „pár napon belül válaszolok” csak a bekezdésben maradt, az e-mail mellett „Budapesten élek.” áll.

## 19. kör – hajló kötél, összeérő fény

A tulajdonos visszajelzése a 18. körre (10. kép).

- **Zsinór iránya.** A 18. kör ingájában a szög előjele fordított volt: balra húzva jobbra lendült. Most a lánc
  vége a mutatót követi; teszt méri, hogy balra húzva a fogantyú x-e csökken, jobbra húzva nő.
- **Zsinór merevsége.**
  - Az egyenes, egészben forgó vonal helyett hajló kötél: 12 szegmensből álló, verlet-integrált pontlánc
    távolság-kényszerrel (`src/scripts/cord.js`), SVG-görbeként rajzolva. Az első pont a búrához rögzített, és a
    kötél nem lendülhet a búra fölé.
  - Lefelé legfeljebb ~80 px-re nyúlik, elengedve fokozatosan rugózik vissza; oldalra nem tágul, csak kileng.
  - A fogantyú a lánc végét követi, és az utolsó szegmensek irányába billen; a felirata vízszintes marad.
  - A gomb általános transform-átmenetét kikapcsoltam, mert minden képkockán újraindult volna.
  - JS nélkül és csökkentett mozgásnál a statikus, egyenes zsinór látszik.
  - Teszt méri: a kötél görbül, a teteje a rögzítési ponton marad, oldalra lengetve nincs váltás, lehúzva van.
- **Fénykúp.**
  - *Rés:* görgetéskor a lámpa felemelkedett (`lift`), a kúp viszont a helyén maradt és keskenyedett (`scaleX`). Most
    a kúp ugyanúgy emelkedik, és csak halványul.
  - *Szélesség:* a kúp csúcsa a száj fölött annyival van, hogy a fény a perem teljes szélességével induljon.
  - Teszt méri mind a négy szélességen, nyugalomban és két görgetett állapotban, hogy a búra alja és a kúp teteje
    között nincs rés.
- **Levegő a fej fölött.** Asztalon a lámpa a szélessége 30%-ával feljebb lóg (`--lamp-y`), az alak nagyítása a
  fejnél rögzített (`transform-origin: 50% 8%`). Teszt: asztalon a búra alja és az alak teteje között legalább
  90 px. Telefonon a név a lámpa és az alak között áll, ott a fej messze van.
- **Kurzor.** A tulajdonos jelezte, hogy a kurzor taszítja a zsinórt. Az egérközelségre és hoverre adott lökés
  kikerült: a kötél csak megfogva vagy kattintásra mozdul, hoverre a derengés és a felirat jelez. Teszt őrzi.
- **Csillapítás, lámpa helye.** A tulajdonos szerint túl ingatag és remegős volt: erősebb a csillapítás (0,975
  képlépésenként), lassabban rugózik vissza, kisebb a betöltési és a kattintási lökés. Asztalon a lámpa lejjebb
  került (`--lamp-y`: −0,2 × lámpaszélesség); 1440 px-en a búra és a fej között 92 px a levegő (a teszt
  legalább 80-at kér).
- **Merevebb kötél, rövidebb húzás.** A tulajdonos szerint még mindig túl hajlékony volt, és túl hosszan lehetett
  lehúzni. Most 8 szegmensből áll, hajlítási merevséget kapott (minden belső pont a szomszédai közepe felé húz),
  így ívben hajlik. Erősebb a csillapítása (0,955), és lefelé legfeljebb ~24 px-re nyúlik; a témaváltáshoz 12 px
  lehúzás kell. Teszt: 50 px-es húzásra 10 és 26 px közt nyúlik.
- **Rólam-oldal fotói.** A tulajdonos döntése: két portré egy oldalon albumszerű, ezért csak az éjszakai budapesti
  kép maradt, a noir stílushoz illik, és a hosszú kabát visszaköszön a heróból. Asztalon a bemutatkozás és az
  adatlap mellett áll (3:4), telefonon a bevezető és az adatlap között (4:5). Betöltése azonnali (`eager`,
  `fetchpriority=high`). A sticky, alsó elhelyezés megszűnt, a történet egy hasábban áll, oldalsáv nélkül.
  Az `about-doorway.jpg` kikerült a repóból, a buildből, a fotóelőkészítő szkriptből, a sémából (`portraitAlt`)
  és a tesztekből.

## 20. kör – átfogó teszt, telefonos javítások

A teljes jelentés: [v2-tesztjelentes.md](v2-tesztjelentes.md). Négy javítás, mindegyik regressziós teszttel:
a zsinór ujjal lehúzva is vált; nincs árva betűs címsor 320 px-en; a gombfeliratok nem szótagolódnak; a margók
számolnak a safe area-val.
- **Kártyamagasság, lábléc (a tulajdonos kérése).** A telefonos kártyasor elemei a legmagasabbhoz igazodnak
  (`align-items: stretch`), a kártya oszlop, a gomb `margin-top: auto`-val alul, a bizonyíték a maradék hely
  közepén. A beszélgetés-diagram a sorban csak a lépések címét mutatja (`.desc` rejtve, a teljes az
  esettanulmányban), különben ez az egy kártya kétszer olyan magas lenne (727 vs. 150–325 px), és a többi
  üresen állna. A lábléc két sora egy-egy 44 px magas, középre igazított doboz. Tesztek: egyenlő magasság és
  gombalj a két kártyasorban; a lábléc sorai egy alapvonalon, vagy tördelve középen.

## 21. kör – tartalom-átvizsgálás
Az összevető tábla: `docs/tartalom-atiras.md` (a tulajdonos válaszai és jóváhagyása alapján, két sorát ő módosította).
Duplikátumok ki, sablonszöveg ki, Rólam új bevezető + „Hogyan lettem fejlesztő” + „Amire büszke vagyok”, MCP-pontosítás,
kapcsolat: „Ha megkeresnél, írj e-mailt.”, lábléc Budapest nélkül; nem használt home-mezők és három fotó törölve.
Az e-ügyintézés jegyszámai a tulajdonos döntése szerint nem kerültek fel.

## 22. kör – képregényes változat (v1) a /comic alatt
Döntés: a v1 forrása a `comic/` mappába került önálló Astro-projektként (`base: '/comic'`, kimenet `dist/comic`),
a v2 buildje után épül (`npm run build`). Miért így: a v1 kódja nem keveredik a v2-vel, egy repóban, egy buildben,
egy előnézetre megy ki, és a tartalmat a v2 `src/content`-jéből olvassa, így a tények egy helyen élnek.
Útvonalak: /comic, /comic/rolam, /comic/munkak/…, /comic/en/… (a /en/comic helyett, mert a v1 egy fában, egy base-zel épül).
Váltás: `src/scripts/variant.js` (localStorage `variant`), JS nélkül sima link. SEO: noindex + kanonikus a v2 oldalára.
A közös Markdown v2-linkjeit a `scripts/comic-links.mjs` írja át a /comic alá. Tesztek: a v1 e2e a `comic-w*`
projektekben (fixture teszi elé a /comic-ot), a titoktartási kapu a `comic/src`-t is nézi, `npm run check` a comicot is.
A v1 unit tesztjei nem jöttek át: a közös tartalmat a v2 unit tesztjei már őrzik.

## 23. kör – nézetváltó, témaváltó, MCP-linkek
A tulajdonos kérése: a fejléc rétegek-gombja háromállású nézetváltó (alap → fejlesztői → képregényes), a lámpa-gomb
hagyományos nap/hold témaváltó. A két MCP-repó (kibana-log-mcp, k8s-readonly-mcp-launcher) a munkáltató engedélyével
publikus, a linkjük az AI-infrastruktúra aktán. A v1 mobil-LCP-je 2,1 s volt (99): a Courier Prime (~34 KB) az első
képernyő előtt töltődött; most a betöltés után 250 ms-mal jön (JS nélkül noscript), és a CSS inline. Mind 100.

## 24. kör – a képregényes nézet bőr ugyanazon a komponensfán
A tulajdonos: a comic legyen a v2 pontos képregényes párja, ne a v1. Döntés: egy komponensfa, a /comic oldalak
(src/pages/comic/…) ugyanazokat az oldalkomponenseket renderelik; a Base a /comic útvonalról tudja, hogy
html[data-view=comic], noindex és a src/styles/comic.css kell; a linkeket a src/middleware.ts írja át build közben.
Miért: a tartalom és a szerkezet nem csúszhat szét, egy szövegmódosítás mindkét nézetben megjelenik, és nincs
második kódbázis. A comic/ mappa kikerült, a v1 a v1 ágon és tagen él. Új bemutatkozás a tulajdonos választása
szerint (Vue → Node → MariaDB → Kubernetes sínnel). Teszt: tests/e2e/comic.spec.ts (szerkezet-egyezés, noindex, linkek, axe).

## 25. kör – a képregényes változat kikerült
A tulajdonos döntése: „kukázd ki az egészet. Két layer marad csak eredeti/fejlesztői.” Kikerült: src/pages/comic,
comic.css, courier.css és a Courier-betűk, middleware, variant.js, a hero váltógombja és a nézetváltó; a fejléc
rétegek-gombja újra kétállású tervrajz-kapcsoló. A nap/hold témaváltó és a 24. kör bemutatkozása marad. A v1 a v1 ágon és tagen.
A v1-ről három képernyőkép (hero asztal/mobil, esettanulmány) került a /munkak/portfolio oldalra, a v1 tagből buildelve.

## 26. kör – hamburger-menü telefonon, nagyobb alak
A tulajdonos iPhone-os képe alapján: az alsó úszó menü rálógott a hero gombjaira, az alak kicsi volt. Telefonon (48rem alatt)
a fejléc hamburgere nyit lenyíló panelt (Munkák, Rólam, Kapcsolat, nyelv, tervrajz); a témaváltó a sávban marad, mert
egyetlen, gyakran használt ikon. aria-expanded/-controls, fókuszcsapda, Esc, inert háttér és görgetészár; JS nélkül a
linkek a sávban tördelődnek. Az alak megkapta a menü helyét (álló telefonon 40–56%); alacsony fekvő nézetben (≤31rem) az
asztali, osztott elrendezés. Tesztek: menü-viselkedés, JS nélküli tartalék, alakméret és átfedés 8 telefonméreten.
A /comic nézet a 25. körben kikerült, ezért ott nincs külön bőr.
Asztalon a hero gombjai a --wrap sávhoz igazodnak (a tulajdonos észrevétele), teszt 1440/1920/2560 px-en.

## 27. kör – képlapozó a v1 képeivel
Friss portfolio-v2-desktop.png (scripts/capture-self.mjs). Új Gallery komponens (scroll-snap sáv, JS-sel előző/következő és
számláló, aria-roledescription), a work-sémában gallery mező (titkos munkán tiltva). 8 v1-kép a v1 tagből buildelve; a régi
bemutatkozó szöveget mutató Rólam-képek kimaradtak.

## 28. kör – magyarul Almási Marcell
SITE.names (hu: Almási Marcell, en: Marcell Almási) mindenhol; Person JSON-LD name nyelvenként, givenName/familyName
mindkét nyelven, alternateName a többi írásmód. Monogram MA marad (logó, favicon, OG egységes). Lábléc évszáma build-
időben + ui.js frissíti. Teszt: névsorrend minden oldalon (szöveg, meta, alt, aria, JSON-LD name).

## 29. kör – animációk iPhone Safariban
Ok: a hero és a stack animációja min-height: 44rem-hez kötött volt; iPhone Safari látható magassága ~41rem (393×659).
Hero 34rem, stack 36rem; a stack pin alsó 5,5rem-es menühelye 1,5rem lett, telefonon kisebb lemezek és sűrűbb sorok.
Ellenőrizve Playwright WebKit 27.2 iPhone SE/15/15 Pro Max emulációval; teszt 393×659, 430×739, 375×580 nézetben.

## 30. kör – lámpa-jel, munkakártya telefonon
MA monogram helyett SVG függőlámpa a fejlécben, favicon.svg/.ico is. WorkChapters telefonos kártya: align-items: stretch
(az örökölt center zsugorította a .visual-t, a chat-diagram „Ap-prova-l” tört). Teszt: visual = kártya belső szélesség.

## 31. kör – címek szavai nem törnek
lib/text.ts longestWord/fitStyle → style="--lw:N"; base.css: --fit = (100cqi - --fit-pad) / (N*0.68), font-size: min(step, --fit).
Konténer: WorkChapters .text, Changelog [data-round]. WorkChapters h3 hyphens: auto törölve; keepShortHyphens a rövid toldalékot is köti.
Teszt: pages.spec minden oldal h1–h3 szava egy sorban (w320, w375); unit: longestWord.

## 32. kör – A+M-monogram
Header .mark SVG: A ágai = M oldalsó szárai, a keresztszár helyén az M V-je (M11.36 14 16 21l4.64-7). favicon.svg/.ico ugyanez.

## 33. kör – kiemelés aláhúzás helyett, éles képernyőképek
Statement .hit::after: attr(data-word) / '' átlátszó másolat; --hit-shadow (sötét: ragyogás) / --hit-band (világos: kiemelősáv) a tokens.css-ben.
Device: widths 480–2880 (telefon 200–750), quality 75, sizes/phoneSizes prop; CaseStudy 67rem. Mérve 320–1920 px, DPR 2–3: egy kép sem alulmintavételezett.

## 34. kör – szövegek, tudásbázis, fénylő jel
A felhasználó kézi szövegmódosításai átnézve, helyesírás javítva (front-enden, stacken, Kubernetesig, e-mailt, pixelpontos), lefordítva.
Rólam: Szeged, önálló fejlődés; munka: fejlesztés/automatizálás/AI-környezet/üzleti logika; büszkeség: spartancode.hu + 2027-es arculat-megújítás.
PO-asszisztens: tudásbázis. Header .mark hover: --mark-glow; ContactFooter világos pont: porcelánizzó.
Témaváltó: helyben forgás 25°; világos Statement-kiemelés: tusszerű ragyogás sárga sáv helyett. Playwright alapport 4321 → 4400 (a dev szerver ne akadjon bele).

## 35. kör – egységes fejléc-hover
--hover-bg token (sötét 8% fehér, világos 6% fekete); nav a, .lang, .theme, .burger: közös háttér+szín hover/focus-visible, ikonok alapból muted.
Csak .mode ikon forog; .brand név ul-fade nélkül. Teszt: egységes fejléc-hover (dark/light), egy közös háttérszín.
Fejléc térköz: link-padding 0.75rem, bar/tools/ul gap 0.25rem → minden látható rés 28 px (teszt: egyenletes a térköz).

## 36. kör – almasimarcell.dev előkészítése
Alapcím almasimarcell.dev; netlify.toml és _redirects ki, public/_headers (Cloudflare Pages), .nvmrc 24; 3D-s portfólió link az esettanulmányban. Útmutató: docs/elesites-cloudflare.md.

// A v2 körei. A lábléc verziósora a legutolsót mutatja, a Változásnapló mindet.
export interface Round {
  round: number;
  date: string;
  hu: { title: string; points: string[] };
  en: { title: string; points: string[] };
}

export const ROUNDS: Round[] = [
  {
    round: 1,
    date: '2026-12-13',
    hu: {
      title: 'Reflektor: az új alap',
      points: [
        'Új vizuális nyelv: fekete színpad, egyetlen fényforrás, széles Archivo címek. A tusrajzos szoba, a dossziék és az írógép kikerültek.',
        'A lámpa modern függőlámpa lett, a zsinórja váltja a témát. Az alak és a név maradt.',
        'Görgetésre vezérelt jelenetek a böngésző saját animációjával: a név kettéválik, a fény összeszűkül, a stack rétegei szétnyílnak.',
        'Munkák eszközkeretben vagy (titkos munkánál) folyamatábraként; esettanulmány-, Rólam- és 404-oldal ugyanebben a nyelvben.',
      ],
    },
    en: {
      title: 'Spotlight: the new base',
      points: [
        'A new visual language: a black stage, one light source, wide Archivo headings. The ink-drawn room, the dossiers and the typewriter are gone.',
        'The lamp became a modern pendant; its cord switches the theme. The figure and the name stayed.',
        'Scroll-driven scenes using the browser’s own animation engine: the name splits, the light narrows, the stack layers pull apart.',
        'Work in device frames or, for confidential work, as a flow diagram; case study, About and 404 pages in the same language.',
      ],
    },
  },
  {
    round: 2,
    date: '2026-12-13',
    hu: {
      title: 'Fény világosban is, fókusz a stackben',
      points: [
        'Világos témában is látszik a lámpa fénykúpja: a szoba sötétebb a kúpnál, a fény meleg.',
        'A stack-ábrán mindig csak a tárgyalt réteg világít, a többi háttérbe húzódik; telefonon a feliratok kiférnek, alacsony kijelzőn rögzítés nélkül olvasható.',
        'A bevezető mondat szavai láthatóbban gyúlnak ki görgetés közben; a hero rövidebb lett.',
        'Telefonon az alsó lebegő menü nem takarja a lábléc végét; a 404-oldalon egyetlen, kialudt lámpa marad.',
      ],
    },
    en: {
      title: 'Light in the light theme, focus in the stack',
      points: [
        'The lamp’s light cone now shows in the light theme too: the room is darker than the cone, and the light is warm.',
        'In the stack diagram only the layer being discussed is lit, the rest step back; on phones the labels fit, and short screens get it unpinned.',
        'The words of the opening statement light up more visibly while scrolling; the hero got shorter.',
        'On phones the floating bottom menu no longer covers the end of the footer; the 404 page keeps a single lamp, switched off.',
      ],
    },
  },
  {
    round: 3,
    date: '2026-12-13',
    hu: {
      title: 'Tördelés',
      points: [
        'A munkák címei asztalon nem törnek szó közben (a „termékgazdáknak” egyben marad), a sorok kiegyensúlyozottak.',
        'Új automatikus teszt: tableten és asztalon egyetlen címben sem törhet szó a sor végén.',
      ],
    },
    en: {
      title: 'Line breaking',
      points: [
        'Work titles no longer break mid-word on desktop, and their lines are balanced.',
        'A new automated test: on tablet and desktop, no heading may break a word at the end of a line.',
      ],
    },
  },
  {
    round: 4,
    date: '2026-12-13',
    hu: {
      title: 'Közös fény az aloldalakon',
      points: [
        'Az esettanulmányok, a Rólam, a Változásnapló és a 404 teteje ugyanabban a felülről érkező, halvány fényben áll, mint a főoldal színpada.',
      ],
    },
    en: {
      title: 'Shared light on the inner pages',
      points: [
        'The tops of the case studies, About, Changelog and 404 stand in the same faint light from above as the home stage.',
      ],
    },
  },
  {
    round: 5,
    date: '2026-12-13',
    hu: {
      title: 'A munkák mint jelenetek',
      points: [
        'Asztalon minden munka egy rögzített jelenet: a szöveg és a bizonyíték a nézet közepén áll, amíg a fejezet tart, a bizonyíték alulról érkezik és fölfelé adja át a helyét.',
        'A titkos munkák saját rajzot kaptak a valós lépéseikből: az AI-infrastruktúra futó munkafolyamat-ablakot kapuk jelölésével, az e-ügyintézés sávos folyamatot (ki melyik felületen lép), a termékgazda-asszisztens beszélgetést jóváhagyási kártyával.',
        'A tükrözött fejezetekben a bizonyíték kapja a szélesebb oszlopot.',
      ],
    },
    en: {
      title: 'Work as scenes',
      points: [
        'On desktop each piece of work is a pinned scene: text and evidence stay in the middle of the view for the length of the chapter; the evidence arrives from below and hands over upwards.',
        'The confidential work got its own drawing from its real steps: the AI infrastructure a running workflow window with its gates marked, the e-services portal a swimlane flow (who acts on which interface), the product-owner assistant a conversation with an approval card.',
        'In mirrored chapters the evidence gets the wider column.',
      ],
    },
  },
  {
    round: 6,
    date: '2026-12-13',
    hu: {
      title: 'Lámpafény az esettanulmányokon',
      points: [
        'Minden esettanulmány fejléce saját jelenet: a lámpa a cím fölött, jobbra lóg, betöltéskor felgyullad, görgetésre följebb húzódik, és a fénye összeszűkül.',
        'Telefonon a munka adatai két oszlopban állnak, kevesebb görgetéssel.',
      ],
    },
    en: {
      title: 'Lamplight on the case studies',
      points: [
        'Every case-study header is a scene of its own: the lamp hangs above the title on the right, switches on when the page loads, lifts and narrows its light as you scroll.',
        'On phones the project facts sit in two columns, with less scrolling.',
      ],
    },
  },
  {
    round: 7,
    date: '2026-12-13',
    hu: {
      title: 'Tervrajz és félrehúzódó menü',
      points: [
        'Új a lábléc alján: a Tervrajz gomb megmutatja az oldal saját vázát. Minden komponens szaggatott keretet és nevet kap, alul pedig ott a build adata (Astro-verzió, commit, dátum).',
        'Telefonon az alsó menü lefelé görgetéskor félrehúzódik, fölfelé görgetéskor, a lap alján és billentyűfókuszra visszajön. JavaScript nélkül végig látszik.',
      ],
    },
    en: {
      title: 'Blueprint and a menu that steps aside',
      points: [
        'New at the bottom of the footer: the Blueprint button shows the page’s own skeleton. Every component gets a dashed frame and its name, and the build data (Astro version, commit, date) shows at the bottom.',
        'On phones the bottom menu steps aside while you scroll down and returns when you scroll up, at the end of the page and on keyboard focus. Without JavaScript it stays put.',
      ],
    },
  },
  {
    round: 8,
    date: '2026-12-13',
    hu: {
      title: 'Helyben váltó munkák',
      points: [
        'A munkák jelenetei asztalon már nem egymás után gördülnek ki és be, hanem ugyanott váltják egymást: az egyik munka elhalványul, és a helyén megjelenik a következő. A két szöveg sosem fedi egymást.',
        'Az „Esettanulmány” gomb jelenetek közben is kattintható, és mindig a saját munkájára visz.',
      ],
    },
    en: {
      title: 'Work that changes in place',
      points: [
        'On desktop the work scenes no longer scroll out and in one after another; they replace each other in place: one fades away and the next appears where it stood. The two texts never overlap.',
        'The “Case study” button stays clickable during the scenes and always opens its own work.',
      ],
    },
  },
  {
    round: 9,
    date: '2026-12-13',
    hu: {
      title: 'Rólam: kép a történet mellett',
      points: [
        'Asztalon a Rólam-oldal története mellett az éjszakai kép végig a nézetben marad, és lassan mozog a keretében, amíg a szöveg elgördül mellette. Eddig a kép a szöveg után, üres oldalsáv mellett jött.',
      ],
    },
    en: {
      title: 'About: the picture beside the story',
      points: [
        'On desktop the night photo on the About page stays in view beside the story and moves slowly inside its frame while the text scrolls past. Before, it came after the text, next to an empty column.',
      ],
    },
  },
  {
    round: 10,
    date: '2026-12-13',
    hu: {
      title: 'Világos stack, élőbb telefonos munkák',
      points: [
        'Világos témában a stack lemezei erősebb keretet és mélyebb árnyékot kaptak, így nem olvadnak bele a háttérbe.',
        'Telefonon és tableten a munkák bizonyítéka a nézetbe érve alulról, kicsit kisebbről áll a helyére.',
      ],
    },
    en: {
      title: 'A clearer light stack, livelier work on phones',
      points: [
        'In the light theme the stack plates got a stronger edge and a deeper shadow, so they no longer melt into the background.',
        'On phones and tablets each piece of work’s evidence settles into place from slightly below and slightly smaller as it enters the view.',
      ],
    },
  },
  {
    round: 11,
    date: '2026-12-13',
    hu: {
      title: 'Átvilágítás az első képernyőről',
      points: [
        'A tervrajz kikerült a lábléc aljáról: a hero „Nézd meg, miből épül” gombjával (és a fejléc ikonjával minden oldalon) a lámpa fénysávja végigsöpör, és az oldal kék tervrajzpapírra vált.',
        'Tervrajzban minden komponens keretet kap a nevével és az élőben megszámolt elemszámával; alul a build valós adatai látszanak. A tervrajz is AAA-kontrasztú.',
        'Alacsony telefonon (pl. 320 × 640) a hero nem rögzül, így a bemutatkozás és a gomb nem csúszik az alsó menü alá. A munkák váltása feszesebb lett.',
      ],
    },
    en: {
      title: 'X-ray from the first screen',
      points: [
        'The blueprint left the bottom of the footer: with the hero’s “See how it’s built” button (and the header icon on every page) a band of lamplight sweeps down and the page turns into blue blueprint paper.',
        'In the blueprint every component gets a frame with its name and a live count of its nodes; the real build data shows at the bottom. The blueprint is AAA-contrast too.',
        'On short phones (e.g. 320 × 640) the hero no longer pins, so the intro and the button do not slide under the bottom menu. The work scenes change more tightly.',
      ],
    },
  },
  {
    round: 12,
    date: '2026-12-13',
    hu: {
      title: 'Telefonra tervezett munkák és pálya',
      points: [
        'Telefonon a munkák oldalra lapozható, beakadó kártyasorban állnak, elöl a bizonyítékkal; a következő kártya széle kilátszik, alul egy fénycsík mutatja, hol tartasz.',
        'A pálya ugyanígy lapozható: kártyánként egy állomás, felül vízszintes idővonallal. Csak CSS, JavaScript nélkül is így működik; 352 px alatt (és 400%-os nagyításnál) függőleges lista marad.',
        'A CSS mostantól az oldalba ágyazva érkezik: három renderelést blokkoló kéréssel kevesebb (esettanulmány LCP mobilprofilon 1,5 s → 1,2 s).',
      ],
    },
    en: {
      title: 'Work and career designed for phones',
      points: [
        'On phones the work sits in a sideways, snapping card row with the evidence first; the edge of the next card peeks in, and a line of light shows where you are.',
        'The career swipes the same way: one stop per card, with a horizontal timeline on top. Pure CSS, so it works without JavaScript; below 352 px (and at 400% zoom) it stays a vertical list.',
        'All CSS is now inlined into each page: three fewer render-blocking requests (case-study LCP 1.5 s → 1.2 s on the mobile profile).',
      ],
    },
  },
  {
    round: 13,
    date: '2026-12-13',
    hu: {
      title: 'A változásnapló mint a lámpa zsinórja',
      points: [
        'A Változásnapló saját jelenetet kapott: fent a lámpa lóg, a körök a zsinórjára fűzött izzók. Görgetésre a zsinóron lefelé kúszik a fény, és minden kör izzója kigyullad, amikor a nézet közepére ér; a legújabbé mindig ég.',
        'A fejlécben a napló valós adatai: hány kör készült, mikor, és melyik buildből él most az oldal.',
      ],
    },
    en: {
      title: 'The changelog as the lamp’s cord',
      points: [
        'The changelog got its own scene: the lamp hangs at the top, and the rounds are bulbs threaded on its cord. As you scroll, light creeps down the cord and each round’s bulb lights up as it reaches the middle of the view; the newest one is always lit.',
        'The header shows the log’s real data: how many rounds, when, and which build is live now.',
      ],
    },
  },
  {
    round: 14,
    date: '2026-12-13',
    hu: {
      title: 'Telefonos csiszolás: alak és stack',
      points: [
        'Telefonon és tableten a hero alakja pontosan a név és a bemutatkozás közti helyet kapja, így a lába nem lóg rá a szövegre.',
        'A stack-jelenetben a rétegnevek csak a lemezek szétnyílása közben jelennek meg, így előtte nem csúsznak egymásra.',
      ],
    },
    en: {
      title: 'Phone polish: the figure and the stack',
      points: [
        'On phones and tablets the hero figure gets exactly the space between the name and the intro, so its feet no longer overlap the text.',
        'In the stack scene the layer names only appear while the plates open, so they no longer pile up before that.',
      ],
    },
  },
  {
    round: 15,
    date: '2026-12-13',
    hu: {
      title: 'Méretek a tervrajzon',
      points: [
        'A tervrajz-nézetben minden komponens címkéje a bekapcsolás pillanatában mért méretét is mutatja (szélesség × magasság, CSS-pixelben), a neve és az élőben megszámolt elemszáma mellett.',
      ],
    },
    en: {
      title: 'Dimensions on the blueprint',
      points: [
        'In the blueprint view every component’s label also shows its size measured when you switch it on (width × height in CSS pixels), next to its name and live node count.',
      ],
    },
  },
  {
    round: 16,
    date: '2026-12-13',
    hu: {
      title: 'Visszajelzés alapján: hero, mozgás, sorrend',
      points: [
        'A hero-ban a név alatt nagyban áll a szerep („Full-stack fejlesztő”), a név mintájára kettéválva; a bemutatkozó bekezdés a következő szakaszra marad.',
        'A tervrajz-gomb mellett helyőrző gomb a képregényes változatnak („hamarosan”), még nem működik, és ezt be is mondja.',
        'Minden link és gomb kapott hover- és fókuszállapotot; az aláhúzások, színek és kis mozdulatok lágyan váltanak, csökkentett mozgásnál azonnal.',
        'Az AI-asszisztens beszélgetésének üzenetei görgetésre egyenként érkeznek.',
        'A stack rétegei felülről lefelé jönnek, az AI-jal kezdve, ahogy az ábrán egymás alatt állnak; teszt őrzi a sorrendet.',
        'A lábléc lámpájának fénye elhalványulva indul, nincs éles vágás a szakasz határán.',
      ],
    },
    en: {
      title: 'From feedback: hero, motion, order',
      points: [
        'In the hero the role (“Full-stack developer”) now stands large under the name, split in two like the name; the intro paragraph is left to the next section.',
        'Next to the blueprint button, a placeholder for the comic version (“soon”); it does nothing yet and says so.',
        'Every link and button has a hover and focus state; underlines, colours and small movements change smoothly, instantly with reduced motion.',
        'The AI assistant’s conversation now arrives one message at a time as you scroll.',
        'The stack layers come top to bottom, starting with AI, in the order the plates sit in the drawing; a test guards the order.',
        'The footer lamp’s light now fades in, with no hard edge where the section starts.',
      ],
    },
  },
  {
    round: 17,
    date: '2026-12-14',
    hu: {
      title: 'Új lámpa, hibakövető sín',
      points: [
        'A hero-ban a „Full-stack fejlesztő” nagyobb, és kintebb kezdődik: az alak egyik szélességen sem takarja ki (teszt őrzi).',
        'Új függőlámpa mindenütt (hero, esettanulmány, kapcsolat, változásnapló, 404): lekerekített fémkupola esztergált nyakkal, csúcsfénnyel, opál fénylemezzel; a fénykúp most a búrából indul.',
        'Új húzókapcsoló: recézett fém fogantyú, betöltéskor egyszer meglendül, hoverre kileng, felderül, és felirat mondja, mire való.',
        'A bemutatkozás mellett a hiba útja: egy fénypont görgetésre végigfut a front-endtől az adatbázison és a klaszteren át a forrásig, és a szövegben ugyanazok a szavak sorra aláhúzást kapnak.',
      ],
    },
    en: {
      title: 'New lamp, a bug-tracing rail',
      points: [
        'In the hero “Full-stack developer” is larger and starts further out: the figure covers it at no width (a test guards it).',
        'A new pendant lamp everywhere (hero, case studies, contact, changelog, 404): a rounded metal dome with a turned neck, a specular highlight and an opal diffuser; the light cone now starts from the shade.',
        'A new pull switch: a knurled metal pull that swings once on load, sways and brightens on hover, with a label saying what it does.',
        'Next to the intro, the path of a bug: a spark runs as you scroll from the front-end through the database and the cluster to the source, and the same words in the text get underlined one by one.',
      ],
    },
  },
  {
    round: 18,
    date: '2026-12-14',
    hu: {
      title: 'Rugós zsinór, fénylő pont, új sorrend',
      points: [
        'A lámpa zsinórjának fizikája van: rugós inga. Megfogva húzható és lengethető, elengedve visszaleng és lecsillapodik, hoverre és elsuhanó egérre finoman megmozdul; húzás közben sem válik el a búrától. Lehúzva vált témát, puszta lengetésre nem; billentyűvel is működik, csökkentett mozgásnál áll.',
        'A bemutatkozás sínjén a fénypontok ragyogása lágyan fut ki, semmi nem vágja le.',
        'Új spartancode.hu-képernyőképek: megnyitás után fél perc várakozással, hogy minden animáció lefusson.',
        'A munkák sorrendje: 2. a spartancode.hu, 4. ez a portfólió.',
        'A kapcsolat-szekcióból kikerült a lámpa: a „Dolgozzunk együtt.” záró pontja a fényforrás, görgetésre kigyullad; a válaszidő csak egyszer szerepel.',
      ],
    },
    en: {
      title: 'A springy cord, a glowing point, a new order',
      points: [
        'The lamp cord has physics: a spring pendulum. Grab it to pull and swing, let go and it swings back and settles; it moves gently on hover and when the mouse brushes past, and never comes away from the shade. Pulling it down switches the theme, a mere swing does not; it works from the keyboard and stays still with reduced motion.',
        'On the intro’s rail the sparks’ glow now fades out softly; nothing clips it.',
        'New spartancode.hu screenshots, taken half a minute after opening so every animation has finished.',
        'Work order: spartancode.hu second, this portfolio fourth.',
        'The lamp left the contact section: the closing full stop of “Let’s work together.” is the light source and lights up as you scroll; the reply time appears only once.',
      ],
    },
  },
  {
    round: 19,
    date: '2026-12-14',
    hu: {
      title: 'Hajló kötél, összeérő fény',
      points: [
        'A lámpa zsinórja hajló kötél lett: pontláncból álló, verlet-szimulált görbe, a teteje a búrához rögzítve. Arra megy, amerre húzod, lengetésre görbül, elengedve hullámozva megnyugszik. Lehúzva vált témát, csak meglengetve nem; billentyűvel is működik, csökkentett mozgásnál egyenesen lóg.',
        'A fénykúp a búra opál szájából indul, a perem teljes szélességével, és görgetés közben is a lámpával együtt mozog: nincs rés a búra és a fény között.',
        'Asztalon a lámpa feljebb lóg, a fej közelében rögzített nagyítás pedig nem növeli az alakot a lámpa felé: több levegő maradt a fej fölött.',
        'A kurzor nem taszítja a zsinórt: hoverre csak a derengés és a felirat jelez, a kötél csak megfogva vagy kattintásra mozdul.',
        'A kötél erősebben csillapított, nyugodtan leng, nem remeg; asztalon a lámpa kicsit lejjebb lóg.',
        'A kötél merevebb: kevesebb pontból áll, hajlítási merevséget kapott, így ívben hajlik, nem kígyózik; lehúzva csak kicsit nyúlik.',
        'A Rólam-oldalon egy fotó maradt: az éjszakai budapesti kép felkerült az oldal tetejére, a bemutatkozás mellé (telefonon a bevezető és az adatlap közé); a kapualjas portré kikerült, a történet egy hasábban olvasható.',
      ],
    },
    en: {
      title: 'A bending rope, light that stays attached',
      points: [
        'The lamp cord is now a bending rope: a verlet-simulated chain of points drawn as a curve, its top fixed to the shade. It goes where you pull it, bends as it swings and settles in waves when released. Pulling it down switches the theme, a mere swing does not; it works from the keyboard and hangs straight with reduced motion.',
        'The light cone starts at the shade’s opal mouth at its full width, and moves with the lamp while you scroll: no gap between the shade and the light.',
        'On desktop the lamp hangs higher and the figure’s zoom is anchored near the head, so it no longer grows towards the lamp: more air above the head.',
        'The cursor no longer pushes the cord away: on hover only the glow and the label respond; the rope moves only when grabbed or clicked.',
        'The rope is more strongly damped, so it swings calmly instead of jittering; on desktop the lamp hangs a little lower.',
        'The rope is stiffer: fewer points and bending stiffness make it curve in an arc instead of wriggling; pulling it down stretches it only slightly.',
        'The About page keeps one photo: the night shot of Budapest moved to the top, next to the intro (on phones between the lead and the facts); the doorway portrait is gone and the story reads in a single column.',
      ],
    },
  },
  {
    round: 20,
    date: '2026-12-14',
    hu: {
      title: 'Átfogó teszt, telefonos javítások',
      points: [
        'Végigjártam az egész oldalt iPhone- és Android-emulációval, érintéssel, hat szélességen és fekvő tájolásban, két témában, két nyelven, valamint asztalon; mértem 4× lassított CPU-val, és mind a 20 oldalon lefuttattam a Lighthouse-t.',
        'Telefonon ujjal lehúzva a zsinór most már témát vált (eddig csak koppintásra), és egy oldalra lengetés után sem vész el a következő koppintás.',
        'Keskeny telefonon a hosszú cím szótagolva törik, nem egy árva betűvel; a gombfeliratok nem szótagolódnak.',
        'Fekvő iPhone-on a tartalom nem csúszik a notch alá: a margók számolnak a biztonságos sávval.',
        'Telefonon a munkák kártyasorában a kártyák egyforma magasak, a gomb mindegyiken alul, egy vonalban; a beszélgetés-diagram a sorban csak a lépések címét mutatja.',
        'A lábléc alsó sora (szerzői jog és verzió) egy magasságban, közös alapvonalon áll; keskeny kijelzőn egymás alatt, középre rendezve.',
      ],
    },
    en: {
      title: 'A full test pass, phone fixes',
      points: [
        'I went through the whole site with iPhone and Android emulation and touch, at six widths and in landscape, in both themes and languages, and on desktop; I measured it with a 4× slower CPU and ran Lighthouse on all 20 pages.',
        'On phones, pulling the cord down with a finger now switches the theme (until now only a tap did), and a sideways swing no longer swallows the next tap.',
        'On narrow phones a long title breaks with a hyphen instead of leaving a single letter behind; button labels are not hyphenated.',
        'On an iPhone in landscape the content no longer slides under the notch: the margins respect the safe area.',
        'On phones the work cards in the swipeable row are equally tall, with the button at the bottom, in line; in the row the chat diagram shows only the step titles.',
        'The footer’s bottom line (copyright and version) sits at one height on a shared baseline; on narrow screens the two stack, centred.',
      ],
    },
  },
  {
    round: 21,
    date: '2026-12-14',
    hu: {
      title: 'Tartalom-átvizsgálás',
      points: [
        'Minden szöveget átnéztem mindkét nyelven: ami két helyen is szerepelt (a bemutatkozás mondata, Budapest, a mellékprojektek, a titoktartás magyarázata, a régi portfólió mérete), az most egyszer áll, a legjobb helyén.',
        'Kikerültek az üres jelzők és a bárkire illő mondatok; a Rólam-oldal új bevezetőt és két új részt kapott: hogyan lettem fejlesztő, és melyik munkámra vagyok a legbüszkébb.',
        'Pontosítottam az MCP-eszközöket: saját a Kibana log-kereső és a Kubernetes MCP csak olvasó indítója; a klaszter-szerver nyílt forrású, az adatbázis-szerver a csapaté.',
        'A spartancode.hu-nál a szerep „tervezés és fejlesztés”: a designt is én készítettem.',
      ],
    },
    en: {
      title: 'Content review',
      points: [
        'I went through every text in both languages: whatever appeared in two places (the intro line, Budapest, side projects, the confidentiality note, the old portfolio’s size) now appears once, where it fits best.',
        'Empty adjectives and lines that could sit on anyone’s site are gone; the About page has a new intro and two new parts: how I became a developer, and the project I’m proudest of.',
        'The MCP tools are now stated precisely: my own are the Kibana log search and a read-only launcher for the Kubernetes MCP; the cluster server is open source, the database server is the team’s.',
        'On spartancode.hu my role reads “design and development”: I designed it too.',
      ],
    },
  },
  {
    round: 22,
    date: '2026-12-14',
    hu: {
      title: 'A képregényes változat',
      points: [
        'A hero „Képregényes változat” gombja most működik: az első, noir-képregényes változatra (v1) visz, a /comic alá, ugyanannak a nyelvnek a megfelelő oldalára. A v1-ben a fejlécből és a láblécből lehet visszaváltani.',
        'A választás megmarad: aki a képregényeset választotta, egy v2-es link megnyitásakor is annak megfelelő oldalára kerül, amíg vissza nem vált. JavaScript nélkül a váltó sima link.',
        'A v1 ugyanazt a tartalmat mutatja, mint a v2 (közös forrásból épül), így nincs benne elavult tény; a saját képregényes hangneme marad.',
        'A képregényes oldalak nem indexelhetők, és a v2 megfelelő oldalát nevezik meg kanonikusnak, hogy a keresőben ne legyen kettőzött tartalom. A v1 böngészőtesztjei visszakerültek, a /comic útvonalon futnak.',
      ],
    },
    en: {
      title: 'The comic version',
      points: [
        'The hero’s “Comic version” button now works: it takes you to the first, noir comic-book version (v1) under /comic, to the matching page in the same language. In v1 you can switch back from the header and the footer.',
        'The choice is remembered: once you pick the comic version, opening a v2 link takes you to its comic counterpart until you switch back. Without JavaScript the switch is a plain link.',
        'v1 shows the same content as v2 (it is built from the same source), so it carries no outdated facts; it keeps its own comic-book voice.',
        'The comic pages are not indexed and name the matching v2 page as canonical, so search engines see no duplicate content. The v1 browser tests are back and run on the /comic path.',
      ],
    },
  },
  {
    round: 23,
    date: '2026-12-14',
    hu: {
      title: 'Nézetváltó, témaváltó, MCP-forráskód',
      points: [
        'A fejléc rétegek-gombja nézetváltó lett: alap → fejlesztői (tervrajz) → képregényes változat, onnan a fejlécben vissza az alapra. A neve mindig bemondja, melyik nézetben vagy, és mi jön; JavaScript nélkül a képregényes változatra visz.',
        'A lámpa-ikon helyén hagyományos témaváltó áll: sötét témában nap, világosban hold. A hero lámpájának zsinórja továbbra is vált.',
        'Az AI-infrastruktúra esettanulmányán ott a két saját MCP-eszköz forráskódja: a Kibana log-kereső szerver és a Kubernetes MCP csak olvasó indítója.',
        'A képregényes oldalak is 100-as Lighthouse-teljesítményt kapnak: a stílus az oldalba ágyazva érkezik, az írógépes betű az első képernyő után töltődik be.',
      ],
    },
    en: {
      title: 'View switch, theme switch, MCP source code',
      points: [
        'The header’s layers button is now a view switch: standard → developer (blueprint) → comic version, and from there back to standard in the header. Its name always says which view you are in and what comes next; without JavaScript it links to the comic version.',
        'The lamp icon is now a conventional theme switch: a sun in the dark theme, a moon in the light one. The hero lamp’s cord still switches too.',
        'The AI infrastructure case study links to the source code of my two MCP tools: the Kibana log-search server and the read-only launcher for the Kubernetes MCP.',
        'The comic pages now score 100 for Lighthouse performance too: their styles are inlined, and the typewriter font loads after the first screen.',
      ],
    },
  },
  {
    round: 24,
    date: '2026-12-14',
    hu: {
      title: 'A képregényes nézet ugyanaz az oldal',
      points: [
        'A /comic már nem a régi, első változat, hanem ugyanez az oldal képregényes bőrben: ugyanazok a szakaszok, szövegek, aloldalak és interakciók, tusvonalas panelekkel, kemény árnyékkal, papír- és szemcsetextúrával, raszterpontos heróval, írógépes címkékkel, narrációs dobozokkal és szövegbuborékkal.',
        'Egy komponensfa, két nézet: a szöveg vagy a szerkezet változása mindkettőn egyszerre jelenik meg, és teszt őrzi, hogy a két nézet szakaszai és címei egyezzenek. A régi változat a v1 ágon és tagen megmaradt.',
        'Új bemutatkozó mondat: front-enden kezdtem, ma a teljes stacken dolgozom, Vue-tól a Kubernetesig. A mellette futó sín ennek a négy állomását gyújtja fel.',
      ],
    },
    en: {
      title: 'The comic view is the same site',
      points: [
        '/comic is no longer the old first version but this very site in a comic-book skin: the same sections, text, subpages and interactions, with inked panels, hard shadows, paper and grain texture, a halftone hero, typewriter labels, caption boxes and a speech bubble.',
        'One component tree, two views: a change to the text or structure shows up in both at once, and a test checks that their sections and headings match. The old version lives on in the v1 branch and tag.',
        'A new intro line: I started on the front end and now work across the whole stack, from Vue to Kubernetes. The rail beside it lights up those four stops.',
      ],
    },
  },
  {
    round: 25,
    date: '2026-12-14',
    hu: {
      title: 'Két nézet: eredeti és fejlesztői',
      points: [
        'A képregényes változat kikerült: a /comic oldalak, a képregényes réteg, az írógépes betű és a váltás is. Az oldalnak két nézete van, az eredeti és a fejlesztői (tervrajz).',
        'A fejléc rétegek-gombja újra kétállású: be- és kikapcsolja a tervrajz-nézetet, együtt a hero gombjával.',
        'A portfólió esettanulmányába bekerült három képernyőkép az első, képregényes noir változatról: a nyitókép asztalon és mobilon, és egy esettanulmány-oldal.',
      ],
    },
    en: {
      title: 'Two views: standard and developer',
      points: [
        'The comic version is gone: the /comic pages, the comic layer, the typewriter font and the switching. The site has two views, the standard one and the developer (blueprint) view.',
        'The header’s layers button is a two-state switch again: it turns the blueprint view on and off, together with the hero’s button.',
        'The portfolio case study now has three screenshots of the first, comic-book noir version: the opening screen on desktop and mobile, and a case study page.',
      ],
    },
  },
  {
    round: 26,
    date: '2026-12-14',
    hu: {
      title: 'Hamburger-menü telefonon, nagyobb alak',
      points: [
        'Telefonon az alul úszó menü helyett a fejléc hamburgere nyitja a menüt: lágyan ereszkedik le, a pontjai egymás után érkeznek, a gomb X-szé fordul. Benne a Munkák, a Rólam, a Kapcsolat, a nyelvváltó és a tervrajz-nézet; a témaváltó a sávban maradt, mert egy ikon, és azonnal látszik a hatása.',
        'Nyitva a fókusz a menüben marad, a lap mögötte nem görgethető, Esc vagy egy pont választása bezárja. JavaScript nélkül a linkek a sávban látszanak.',
        'A felszabadult hellyel nagyobb lett az alak: álló telefonon a képernyő 40–56%-a, fekvőben a név két szava az alak két oldalán áll. A lámpa húzókapcsolója már nem lóg a névbe; teszt méri, hogy a hero elemei nem fedik egymást.',
        'Asztalon a hero gombjai a fejléc és a tartalom sávjának széléhez igazodnak, nem a képernyő széléhez.',
      ],
    },
    en: {
      title: 'A hamburger menu on phones, a larger figure',
      points: [
        'On phones, a hamburger in the header replaces the floating bottom menu: the menu glides down, its items arrive one after another, and the button turns into an X. It holds Work, About, Contact, the language switch and the blueprint view; the theme switch stays in the bar, since it is a single icon with an instant effect.',
        'While it is open, focus stays inside, the page behind it does not scroll, and Esc or choosing an item closes it. Without JavaScript the links show in the bar.',
        'The figure got the freed space: 40–56% of the screen on a phone held upright, and in landscape the two words of the name stand on either side of it. The lamp’s pull cord no longer hangs into the name; a test checks that the hero’s parts do not overlap.',
        'On desktop the hero’s buttons line up with the edges of the header and content column, not the screen edges.',
      ],
    },
  },
  {
    round: 27,
    date: '2026-12-14',
    hu: {
      title: 'Képlapozó az első változat képeivel',
      points: [
        'A portfólió esettanulmányában friss nyitókép van a mai oldalról, és egy lapozó nyolc képpel az első, képregényes noir változatról: nyitókép asztalon és mobilon, munkák, stack, pálya, kapcsolat és egy esettanulmány.',
        'A lapozó gombjai és számlálója JavaScripttel jelennek meg; nélküle a sáv ujjal, görgetősávval vagy a nyilakkal lapozható. Minden képnek leíró alt-szövege és felirata van.',
      ],
    },
    en: {
      title: 'A carousel with screenshots of the first version',
      points: [
        'The portfolio case study has a fresh cover of today’s site and a carousel of eight screenshots of the first, comic-book noir version: the opening screen on desktop and mobile, the work, stack, career and contact sections, and a case study.',
        'The carousel’s buttons and counter appear with JavaScript; without it the strip scrolls by swipe, scrollbar or arrow keys. Every image has descriptive alt text and a caption.',
      ],
    },
  },
  {
    round: 28,
    date: '2026-12-14',
    hu: {
      title: 'Magyarul elöl a családnév',
      points: [
        'A magyar oldalakon a név magyar sorrendben áll, elöl a családnévvel: a heróban, a fejlécben, a láblécben, a címekben, a meta- és OG-adatokban, az alt-szövegekben és a strukturált adatokban. Az angol oldalakon maradt a keresztnév elöl.',
        'A monogram (MA) maradt: logóként mindkét nyelven, a faviconon és a megosztási képen is ugyanaz.',
        'A lábléc évszáma mindig az aktuális év. Teszt nézi, hogy egyik nyelven se kerüljön elő a másik sorrend.',
      ],
    },
    en: {
      title: 'Family name first in Hungarian',
      points: [
        'On the Hungarian pages the name is in Hungarian order, family name first: in the hero, the header, the footer, titles, meta and OG data, alt text and structured data. The English pages keep the given name first.',
        'The monogram (MA) stays: as a logo it is the same in both languages, on the favicon and the share image.',
        'The footer year is always the current year. A test checks that neither language shows the other order.',
      ],
    },
  },
  {
    round: 29,
    date: '2026-12-14',
    hu: {
      title: 'Animációk iPhone Safariban is',
      points: [
        'iPhone Safariban a címsor és az eszköztár miatt a látható rész alacsonyabb, mint amennyit a hero és a stack animációja megkövetelt, így ott minden állva maradt. A határ a hero-nál 34rem, a stacknél 36rem lett, amióta az alsó menü helye felszabadult.',
        'Telefonon a stack jelenete sűrűbb: kisebb lemezek, sűrűbb sorok, hogy a leghosszabb réteg is egy képernyőre férjen. Teszt nézi iPhone-méretű, alacsony nézetekben.',
      ],
    },
    en: {
      title: 'Animations in iPhone Safari too',
      points: [
        'In iPhone Safari the address bar and toolbar leave less visible height than the hero and stack animations required, so everything stayed still there. Since the bottom menu’s space is free, the threshold is now 34rem for the hero and 36rem for the stack.',
        'On phones the stack scene is tighter: smaller plates and denser rows, so even the longest layer fits one screen. A test checks it in short, iPhone-sized views.',
      ],
    },
  },
  {
    round: 30,
    date: '2026-12-14',
    hu: {
      title: 'Lámpa a monogram helyett, ép munkakártya telefonon',
      points: [
        'A fejléc jele és a böngészőfül ikonja a betűpár helyett a hero függőlámpája lett: ugyanaz a motívum, amely a nyitóképen az alakot megvilágítja.',
        'Telefonon a munkák kártyasorában az ábra a kártya teljes szélességét kapja. Eddig tartalomszélességre zsugorodott, és a „Jóváhagyás” lépés betűnként tört. Teszt őrzi.',
      ],
    },
    en: {
      title: 'A lamp instead of the monogram, a whole work card on phones',
      points: [
        'The header mark and the browser tab icon are now the hero’s pendant lamp instead of a letter pair: the same motif that lights the figure in the opening view.',
        'On phones the diagram in the work cards takes the card’s full width. It used to shrink to its content, and the “Approval” step broke letter by letter. A test guards it.',
      ],
    },
  },
  {
    round: 31,
    date: '2026-12-14',
    hu: {
      title: 'A címek szavai nem törnek ketté',
      points: [
        'Telefonon a nagy címek (esettanulmány, munkakártya, változásnapló) a leghosszabb szavukhoz méreteződnek, így egy szó sem törik ketté. A build számolja ki a cím leghosszabb szavát; JavaScript nem kell hozzá.',
        'A kártyacímeken kikapcsolt az automatikus elválasztás, és a rövid toldalék (3D-s) sem válik le. Teszt nézi minden oldalon, telefonos szélességben.',
      ],
    },
    en: {
      title: 'Heading words no longer break in two',
      points: [
        'On phones the large headings (case studies, work cards, changelog) size themselves to their longest word, so no word breaks in two. The build works out the longest word; no JavaScript is involved.',
        'Automatic hyphenation is off on the card titles, and short suffixes (3D-s) stay attached. A test checks every page at phone widths.',
      ],
    },
  },
  {
    round: 32,
    date: '2026-12-14',
    hu: {
      title: 'A+M-monogram',
      points: [
        'A fejléc jele és a böngészőfül ikonja rajzolt monogram lett: egy A, amelynek két ága egyben az M két oldalsó szára, a vízszintes szár helyén pedig az M „V”-je áll. A két betű nem egymás mellett, hanem egymásban van.',
      ],
    },
    en: {
      title: 'An A+M monogram',
      points: [
        'The header mark and the browser tab icon are now a drawn monogram: an A whose two legs are also the M’s outer strokes, with the M’s “V” in place of the crossbar. The two letters sit inside each other, not side by side.',
      ],
    },
  },
  {
    round: 33,
    date: '2026-12-16',
    hu: {
      title: 'Kiemelés aláhúzás helyett, élesebb képernyőképek',
      points: [
        'A bemutatkozó mondat kiemelt szavai (Vue, Node, MariaDB, Kubernetes) nem aláhúzottak, mert linknek tűntek. Sötét témában a lámpa fénye ragyog körülöttük, világosban meleg kiemelősáv fut alattuk.',
        'Az eszközkeretben látható képernyőképek élesebbek: a böngésző a ténylegesen megjelenített méretnek és a kijelző sűrűségének megfelelő, legfeljebb 2880 px-es változatot tölti le, enyhébb tömörítéssel.',
      ],
    },
    en: {
      title: 'Highlight instead of underline, sharper screenshots',
      points: [
        'The highlighted words in the intro sentence (Vue, Node, MariaDB, Kubernetes) are no longer underlined, because they looked like links. In the dark theme the lamp’s light glows around them; in the light theme a warm highlighter band runs under them.',
        'The screenshots in the device frames are sharper: the browser downloads a version that matches the size actually shown and the screen’s pixel density, up to 2880 px, with lighter compression.',
      ],
    },
  },
  {
    round: 34,
    date: '2026-12-16',
    hu: {
      title: 'Átírt bemutatkozás, tudásbázis, fénylő jel',
      points: [
        'A Rólam oldal új szöveget kapott: honnan jöttem (Szeged, önálló tanulás), mit csinálok valójában (fejlesztés, automatizálás, AI-alapú fejlesztői környezet, üzleti logika), és mire vagyok büszke (a spartancode.hu, és a cég teljes arculatának megújítása 2027-ben).',
        'Az AI-asszisztens esettanulmánya kiegészült: egy teljes tudásbázis áll mögötte. A főoldal szövegei pontosabbak, angolul is.',
        'A fejléc jele hoverre felizzik, a témaváltó ikonja helyben fordul, egyik sem biccen. Világos témában eltűnt a sárga: a bemutatkozó mondat kiemelt szavai lágyan, tusszerűen ragyognak, a kapcsolat-cím pontja porcelánizzó.',
      ],
    },
    en: {
      title: 'A rewritten introduction, the knowledge base, a glowing mark',
      points: [
        'The About page has new copy: where I come from (Szeged, self-taught), what I actually do (development, automation, an AI-assisted development environment, business logic), and what I am proud of (spartancode.hu, and the company’s full brand rework in 2027).',
        'The AI assistant case study now says it is backed by a full knowledge base. The home page copy is more precise, in English too.',
        'On hover the header mark glows and the theme icon turns in place; neither tilts. The light theme has no more yellow: the highlighted words in the intro glow softly like ink, and the dot after the contact heading is a porcelain bulb.',
      ],
    },
  },
  {
    round: 35,
    date: '2026-12-16',
    hu: {
      title: 'Egységes fejléc-hover',
      points: [
        'A fejléc minden gombja és linkje ugyanúgy reagál hoverre és billentyűfókuszra: ugyanaz a témához igazodó háttér (szövegnél kapszula, ikonnál kör), és a halvány felirat vagy ikon teljes színre vált. Világos témában is jól látszik; eddig ott szinte láthatatlan volt.',
        'Mozgás csak a témaváltón maradt (a nap vagy a hold helyben fordul), a jel a lámpa módjára izzik. A név alól lekerült az aláhúzás.',
        'A feliratok és ikonok közt mindenhol ugyanakkora, 28 px a látható rés; eddig 28 és 45 px között váltakozott.',
      ],
    },
    en: {
      title: 'Consistent header hover',
      points: [
        'Every button and link in the header reacts the same way to hover and keyboard focus: the same theme-aware background (a pill for text, a circle for icons), and the dimmed label or icon turns full colour. It is clearly visible in the light theme too, where it used to be almost invisible.',
        'Only the theme toggle moves (the sun or moon turns in place), and the mark glows like the lamp. The name no longer gets an underline.',
        'The visible space between labels and icons is the same 28 px everywhere; it used to vary between 28 and 45 px.',
      ],
    },
  },
  {
    round: 36,
    date: '2026-12-16',
    hu: {
      title: 'Saját domain előkészítése',
      points: [
        'Az oldal a saját domainjére, az almasimarcell.dev-re költözik Cloudflare Pages-re: a canonical, a hreflang, a sitemap, a megosztási kép és a strukturált adat már oda mutat.',
        'Az első, 3D-s portfólió (2023) élő oldalként megmarad, az esettanulmányból link mutat rá.',
      ],
    },
    en: {
      title: 'Preparing the own domain',
      points: [
        'The site is moving to its own domain, almasimarcell.dev, on Cloudflare Pages: the canonical, hreflang, sitemap, share image and structured data already point there.',
        'My first portfolio, in 3D (2023), stays online, linked from the case study.',
      ],
    },
  },
];

export const LATEST = ROUNDS[ROUNDS.length - 1];

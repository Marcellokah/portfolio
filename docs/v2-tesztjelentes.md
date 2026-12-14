# v2 – átfogó tesztjelentés (2026-12-14, a 20. kör előtt)

Az előnézet egésze, telefonra helyezett hangsúllyal. Minden mérés a helyi `astro preview` buildjén futott (ugyanaz a
`dist`, amit a deploy feltölt). Az élő előnézeten a noindexet, a linkeket és a 404-et néztem.

## Mit és min

| Terület | Eszköz | Lefedettség |
| --- | --- | --- |
| Mobil végigjárás | Playwright WebKit (iPhone 13 profil) és Chromium (Pixel 7 profil), érintéssel | 320, 360, 375, 390, 414, 430 px álló és 844×390 fekvő; világos és sötét; 20 oldal (hu+en, 404-ek is); minden oldal végiggörgetve, lépésenként mérve. Összesen 560 oldalbetöltés. |
| Asztali végigjárás | Chromium | 1024, 1440, 1920 px; két téma; 20 oldal; 120 oldalbetöltés |
| Mérés lépésenként | – | vízszintes görgetés, a nézetből kilógó elem, levágott szöveg, 44 px alatti érintési cél, konzolhiba és -figyelmeztetés, oldalhiba, 4xx/5xx, sikertelen kérés |
| Érintés | Chromium CDP-érintés, WebKit koppintás | zsinór (oldalra, lefelé, koppintás), munka- és pálya-kártyasor (snap, véletlen függőleges görgetés), alsó menü rejtése és előjövetele, tervrajz-nézet, másolás (vágólap), nyelvváltó; 390×844, 320×640, 844×390 |
| iOS | – | viewport-meta, `viewport-fit=cover` és safe area, `100vh` használat, `text-size-adjust`, `touch-action`, fekvő tájolás |
| JS nélkül, csökkentett mozgással | Chromium | 14 oldal 390 és 1440 px-en; halvány vagy rejtett szöveg, túlcsordulás |
| Teljesítmény | Chromium, 4× CPU-lassítás | 7 oldal telefonon és asztalon: hosszú feladatok betöltéskor és görgetés közben, layout shift, képkockaidő görgetés alatt |
| Lighthouse | mobil profil | mind a 20 oldal |
| Linkek, meta | a `dist` összes HTML-je | belső linkek és horgonyok, külső linkek (HTTP), title, description, canonical, hreflang, OG-kép, robots; élő előnézeten noindex és robots.txt |
| Billentyű, 400%, axe AAA, reduced-motion, JS nélkül | a `verify.sh` meglévő tesztjei | mind a négy szélességen |

## Eredmény

- **Vízszintes görgetés, kilógó elem:** egy sem, egyik szélességen és tájolásban sem.
- **Konzol- és oldalhiba, HTTP-hiba:** egy sem. Egy WebKit-figyelmeztetés 320×640-en: az Archivo betű előtöltése
  nem használódik fel pár másodpercen belül (lásd lent).
- **Érintési célok:** mind legalább 44 px. A zsinór gombja 44 px; a mérés kerekítés miatt jelezte.
- **„Levágott szöveg”:** csak a szándékosan, a felolvasónak rejtett feliratok (`visually-hidden`, a sávnevek a
  folyamatábrában, telefonon a fejléc teljes neve).
- **Kártyasorok:** ujjal lapozva a kártya pontosan beakad, a lap függőlegesen nem mozdul. 320 px-en szándékosan
  egymás alatti lista.
- **Alsó menü:** lefelé görgetve elhúzódik, fölfelé visszajön.
- **Tervrajz-nézet:** be- és kikapcsol, 12 címke, nincs túlcsordulás.
- **Másolás:** a vágólapra a cím kerül, a felirat „Másolva”, a felolvasó is megkapja.
- **Nyelvváltó:** a megfelelő oldalra visz.
- **Teljesítmény 4× lassítással:** betöltéskor 50–100 ms-os feladatok, görgetés közben egy sem; CLS 0; a képkockák
  16,7 ms-osak.
- **Lighthouse mobil:** 19 oldal 100/100/100/100. A két 404 SEO-pontja 66, mert szándékosan noindex.
- **Linkek:** belső hibás link vagy horgony nincs. A külsők 200-at adnak, a LinkedIn 999-et (botvédelem, böngészőből
  működik). Minden OG-kép megvan.
- **Előnézet:** minden oldal `noindex, nofollow`, a robots.txt mindent tilt.
- **JS nélkül és csökkentett mozgással:** minden szöveg látszik. A JS nélküli hero görgetésre halványul, ez CSS-ből
  vezérelt, és szándékos.

## Hibák és javításuk (mind regressziós teszttel)

1. **Telefonon a zsinór lehúzása nem váltott témát.**
   - *Ok:* ujjal húzás után a böngésző nem küld click-et, a váltás pedig a click-en múlt. Egérrel működött, ezért nem
     derült ki.
   - *Mellékhatás:* egy oldalra lengetés után a következő koppintás is elveszett.
   - *Javítás:* a lehúzás elengedéskor maga vált (`cord.js`). A húzás utáni valódi click-et csak 400 ms-ig nyeli el.
   - *Teszt:* `home.spec.ts`, „telefonon ujjal lehúzva…”, CDP-érintéssel. Lehúzva vált, oldalra lengetve nem, utána a
     koppintás vált, és a lap nem görög.
2. **320 px-en a „termékgazdáknak” egy árva „k”-val tört** („termékgazdákna / k”).
   - *Javítás:* telefonon a munkacímek szótagolnak („termékgazdák-nak”). Asztalon nem, ott a meglévő teszt tiltja.
   - *Teszt:* „keskeny telefonon a címekben nincs árva betűs sor” (hu és en, w320).
3. **320 px-en a hero gombfeliratai szótagolódtak** („Képregényes válto-zat”, „hamaro-san”).
   - *Javítás:* gombon nincs automatikus elválasztás; a jelvény egy sorban marad.
   - *Teszt:* „gombfelirat nem szótagolódik”.
4. **iOS, fekvő tájolás: a tartalom a notch alá kerülhetett.**
   - *Ok:* a `viewport-fit=cover` mellett a margók nem számoltak a safe area-val.
   - *Javítás:* a `--gutter` legalább akkora, mint a bal és a jobb biztonságos sáv, a fejléc a felső sáv alatt
     kezdődik.
   - *Teszt:* `tests/unit/safe-area.test.ts`. A böngészős tesztkörnyezet nem tud safe area-t emulálni, ezért a
     forrást ellenőrzi; valódi iPhone-on érdemes megnézni.

## Nyitott design-észrevételek (nem változtattam)

- **Fejléc sötét témában:** a lebegő sáv háttere 72%-os, a többit a háttér-elmosás adja. Ahol az elmosás nem fut
  (például a tesztelő WebKit), a nagy címek áttűnnek a sávon, és az „English” felirat kontrasztja romlik. Valódi
  Safariban az elmosás fut. Ha biztosra kell menni: 85–90%-os háttér.
- **320×640, betöltéskor:** a hero alján a „Képregényes változat” gomb a lebegő alsó menü alá esik, görgetve előjön.
- **Telefonon (390 px):** a zsinór fogantyúja a „Marcell” szó „c” betűje fölé lóg.
- **WebKit 320×640:** figyelmeztetés az Archivo betű előtöltéséről. Kis kijelzőn a hero alatt használódik csak.
  Hatása nincs (Lighthouse 100), de az előtöltés kis kijelzőn feleslegesnek tűnhet.
- **LinkedIn:** a profil link automatán 999-et ad. Ez a LinkedIn botvédelme, nem hiba.

## Képernyőképek

A gépen, a munkamenet ideiglenes mappájában (újraindításkor törlődhet):

- mobil, laponként összefűzve: `/private/tmp/claude-501/s/633928881192/scratchpad/qa/sheets1/` (WebKit 390 sötét,
  WebKit 320 világos, Chromium 360 világos, Chromium 844×390 sötét; 80 lap)
- asztali: `/private/tmp/claude-501/s/633928881192/scratchpad/qa/sheets2/` (1024 világos, 1440 sötét, 1920 világos;
  60 lap)
- egyes képkockák: `…/qa/shots1/`, `…/qa/shots2/`; tervrajz-nézet telefonon: `…/qa/shots/touch-xray-*.png`;
  JS nélkül és csökkentett mozgással: `…/qa/modes/`
- a nyers eredmények: `…/qa/out/results-mobile.json`, `…/qa/shots2/results-desktop.json`

# Szekvenciális menet

A Szergej A1-ből C1-be megy B1-en át. Ott 10 másodpercet vár, majd B2-n át tér vissza A1-be. Ehhez két útvonalat válassz. B1 és B2 csak az út része, külön sort egyiknek sem kell felvenned. Ha a vonatnak ugyanazon a vágányon kell visszatérnie, ugorj az Ingamenet (Shuttle) részhez.

## 1. Melyik Új gombot válaszd?

A jobb oldali Mozgások panelen válaszd a Szekvenciális fület. A kék, pluszjeles Új gomb a listás szerkesztőt nyitja meg. Az Add route gombbal egyetlen útvonalat is felvehetsz, majd mentheted a menetet. A listás példához folytasd a 2. lépéssel. A türkiz, útvonalikonos Új gombbal a pályarajzon jelölheted ki a blokkokat. Ezt a C1 → A1 → C1 példán mutatjuk be.

![Az angol felületen a Sequential fülön két New gomb van. A bal oldalival listából, a jobb oldalival a pályarajzon választhatsz útvonalat.](images/seq-open.png)

## Pályarajz · Honnan induljon a vonat?

Adj nevet a menetnek, majd kattints a zöld keretes C1 blokkra. Az 1-es szám az indulás helyét jelöli. A zöld keretek most az innen választható célokat mutatják. A görgővel nagyíthatsz, húzással mozgathatod a rajzot. A célkereszttel újra a teljes pályát látod. A tervezőben a sínek színe nem mutatja az élő foglaltságot. Indítás előtt a fő pályarajzon ellenőrizd a szabad utat.

![A narancssárga C1 az útvonalterv jelenlegi vége. A zöld keret választható célt jelöl, a foglaltságot indulás előtt külön ellenőrizd.](images/seq-map-start.png)

## Alternatív útvonalválasztás a listából

Kattints az A1 blokkra. Ha egyetlen út vezet oda, a Hub rögtön hozzáadja. Több lehetőségnél a jobb oldali lista narancssárga keretet kap. Mutass sorban a változatokra, és kövesd a zöld nyilakat a rajzon. A kiválasztott sorra kattintva veszed fel az útvonalat. A Vissza gombbal másik célt választhatsz. Mindkét szerkesztőben az Előre (FORWARD) és a Hátra (REVERSE) azt jelzi, merre hagyja el a vonat az induló blokkot a pályarajzon. A Hub a mozdony tájolása alapján választ előre- vagy hátramenetet. Egy hurokvágány után a mozdony a REVERSE jelölésű útvonalon is továbbhaladhat előremenetben.

![A FORWARD változat balról, a REVERSE jobbról éri el A1-et. A példában a FORWARD sort választjuk. A felvett útvonal kék lesz.](images/seq-map-alternatives.png)

## Ugyanaz a blokk, két külön várakozás

Az A1 sorában állíts be 12 másodperc fix várakozást. Kattints újra a C1 blokkra, és válaszd a FORWARD visszautat. A C1 most az 1-es és a 3-as számot is viseli. Kattints a 3-asra vagy a Menet sorrendje lista harmadik sorára, és adj meg 7 másodpercet. Az indulás előtti várakozás ettől változatlan marad. A 0 másodperces fix várakozás is megállást jelent. Folyamatos továbbhaladáshoz az Áthaladás módot használd, ha az útvonal engedi.

![A kék nyilak a kész kört mutatják. A köztes blokkokon a vonat áthalad, csak a külön kiválasztott blokkok kapnak sorszámot.](images/seq-map-visits.png)

## Javítás, ingamenet és mentés

Az utolsó kártyán a kuka, a Visszavonás vagy a Ctrl+Z az utolsó választást vonja vissza. Az Újrakezdés kiüríti a tervet. Ha A1-ből ugyanazon a vágányon jönnél vissza, a második C1 felvétele helyett kapcsold be az Ingamenetet. Zárt körnél és ingamenetnél az Ismétlés új ciklust indít. További blokk hozzáadásához kapcsold ki az ismétlést. A Mentés után a terv a mentett menetek közé kerül. Az indítás külön művelet.

## Figyelem · Sárga háromszög a tervezett úton

A hibás példán A1 érzékelője hiányzik, a bal oldali váltóhoz pedig nincs kimeneti cím. Az útvonal kártyáján a #228 a váltó elemazonosítója. A Hub ezt a váltót nem tudja átállítani. Indítás előtt javítsd a címeket a fő pályaszerkesztőben, és ellenőrizd a váltó állását. Ha a kék vonal megszakad, és a Hub hiányos útvonalrajzot jelez, nézd át a síncsatlakozásokat és a váltókat is.

![A lista már tartalmazza A1-et, de a címhibák még fennállnak. A háromszögek kapcsolóját a Pályaszerkesztő lépésről lépésre fejezetben találod.](images/seq-map-warning.png)

## Miért szürke az indítógomb és a három pont?

A piros Indítás letiltva üzenet megnevezi a hibás szakaszt. A Hub a kiválasztott útvonal összes blokkját és váltóját ellenőrzi, beleértve a köztes blokkokat és az ingamenet visszaútját is. Ha egy blokknál hiányzik az érzékelő, vagy valamelyik váltóhajtásnak nincs címe, a menetet továbbra is szerkesztheted és mentheted. Az indítás az első és az aktuális blokkból is tiltott, és az odamenetet sem kérheted.

![Az Enabled jelzi, hogy a menet engedélyezett. Az A1 hiányzó érzékelője és a #228 váltó hiányzó kimeneti címe miatt mindkét indítógomb szürke. A ceruza továbbra is használható.](images/seq-start-locked.png)

## Hogyan oldható fel a tiltás?

A pályaszerkesztőben rendeld hozzá A1-hez a megfelelő érzékelőt, add meg a váltó tényleges kimeneti címét, majd mentsd a pályát. Ha maga a mentett útvonal vált elérhetetlenné, válaszd ki újra a menetszerkesztőben. Az odamenetet is ellenőrzi a Hub, mielőtt elindul a vonat. A pályarajzos példa itt véget ér. A 2. lépéstől a listás szerkesztő A1 → C1 → A1 példája következik.

![A javítás után eltűnik a piros üzenet, az indítógomb újra zöld, a három pont kék. A javítás önmagában nem indítja el a mozdonyt.](images/seq-start-fixed.png)

## 2. Listás szerkesztő · Adj nevet a menetnek

Írd be az A1 → C1 → A1 nevet. Ez csak felirat. Az útvonalakat az Add route gombbal választod ki. Az Enabled kapcsoló engedélyezi az indítást. A sebességet a Hub az induló mozdony beállításaiból veszi.

![Az üres listában az Útvonal hozzáadása (Add route) gomb fölött olvasható az irányok magyarázata.](images/seq-new.png)

## 3. Odaút B1-en át

Írd a FROM mezőbe az A1, a TO mezőbe a C1 nevet. A Path oszlopban mindkét sor azonosnak tűnik. A Block path mutatja a különbséget. Az A1 → B1 → C1 sor végén kattints a Select gombra. A másik sor B2-n vinne át.

![A blokksor alatt a szakaszok és a szükséges váltóállások segítenek megkülönböztetni a változatokat.](images/seq-pick.png)

## 4. Visszaút B2-n át

Kattints újra az Add route gombra. A FROM már C1, mert ott ér véget az odaút. Írd be célként az A1-et és válaszd a C1 → B2 → A1 sort. Ha nincs találat, töröld a célszűrőt. Ha így sem látod a kívánt kapcsolatot, ellenőrizd a mentett útvonalakat a Routes ablakban.

![A narancssárga REVERSE az útvonal indulási irányát jelöli. Önmagában nem utasítja hátramenetre a mozdonyt.](images/seq-return.png)

## 5. Állítsd be a várakozásokat

A Before departure mezőben állíts be 15 másodpercet. Az első sor végén, az On arrival · C1 mellett adj meg 10-et. A visszaút végén maradjon 0. Hagyd kikapcsolva a Repeat sequence kapcsolót, így a vonat egyszer járja be a tervet és A1-ben befejezi a menetet. A 0 másodperc itt nem jelent továbbhaladást.

![A cím alatt a Path mutatja a teljes blokksort. Csak az utolsó útvonal cserélhető a ceruzával vagy törölhető a kukával. Korábbi módosításhoz haladj visszafelé.](images/seq-editor.png)

## 6. Megállás vagy áthaladás?

A Fixed wait rögzített időt ad meg. A Random wait esetén alsó és felső határt állítasz be, például 5 és 20 másodpercet. A Pass through két sort egyetlen folyamatos menetté kapcsol. Ehhez pontosan egy mentett útvonalnak kell lefednie a két sort együtt, irányváltás nélkül. C1-ben megfordulunk, ezért itt maradjon Fixed wait. A köztes B1-ben nincs tervezett várakozás, de váltóállítás vagy foglaltság miatt megtorpanhat a vonat.

![A várakozási módot az érkezési sorban válaszd ki. Irányváltáshoz a 0 másodperces fix megállás is használható.](images/seq-waits.png)

## 7. Mentsd és ellenőrizd a kártyát

Kattints a Save gombra, majd a kártya jobb szélén a nyílra. Olvasd össze a két útvonalat és a mellettük szereplő időket. Az IDLE azt jelenti, hogy a terv még nem fut. Indítás előtt ellenőrizd, hogy a 12-es mozdony valóban A1-ben áll, a hozzárendelés helyes, a visszajelzés működik és másik menet nem vezérli.

![A zöld háromszög az első blokkból indít. A lila ceruza a mentett tervet nyitja meg.](images/seq-details.png)

## 8. Indulás előtt

A zöld háromszögre kattintva elindítod a szekvenciát. A példában a vonat még 15 másodpercig A1-ben marad. A narancssárga WAITING alatt a Waiting before departure szöveg megerősíti, hogy tervezett várakozás zajlik. Nem kell még egyszer indítani vagy kézzel sebességet adni.

![A kiemelt Start · A1 sorhoz tartozik a 15 másodperc.](images/seq-waiting.png)

## 9. Menet közben

A Running route 1/2 az első kiválasztott útvonalat jelenti. A vonat B1-en áthaladva is az első útvonalon marad. A második akkor kezdődik, amikor C1-ből elindul visszafelé. A zöld sor önmagában nem igazolja, hogy a teljes út szabad.

![A szimulációban az első útvonal aktív. A kártyán a teljes A1 → B1 → C1 sor kiemelt.](images/seq-running.png)

## 10. Megérkezés C1-be

C1-ben a vonat megáll. A Stopped at C1 · waiting 10 s üzenet a beállított tartózkodást jelzi. A szekvencia még fut. Az irányváltáshoz nem kell kézzel megfordítanod a mozdonyt a vezérlőn.

![A narancssárga C1 és a kártya alján látható üzenet együtt mutatja, hol és miért áll a vonat.](images/seq-arrival.png)

## Miért nincs csúszka álló helyzetben?

A nulla sebesség önmagában nem jelenti a menet végét. Az Automata és a Várakozás jelzés együtt azt mutatja, hogy a szekvencia még aktív. A megadott idő letelte után a Hub akkor indítja a következő szakaszt, ha szabad az út. Az Állj gombbal a várakozás alatt is leállíthatod a teljes menetet.

![A Szergej C1-ben 10 másodpercet vár. A Stop és az Abort továbbra is elérhető.](images/loco-wait-cards.png)

## 11. Visszaút és befejezés

A 2/2 jelzésnél a C1 → B2 → A1 sor aktív. Az első zászlóval a következő biztonságos blokknál fejezheted be a menetet. A Stop megnyomásakor a vonat két blokk között is megállhat.

![A három ponttól jobbra az első zászló a következő biztonságos blokkra vonatkozik. A második itt szürke, mert egyszeri menet fut.](images/seq-back.png)

## A szekvencia megszakítása

A Stop a teljes szekvenciát megszakítja. Várakozás alatt is törli a hátralévő szakaszokat és az ismétlést az aktuális futásból. Az Abort ugyanezt teszi, és E-STOP-ot kér a központtól. A mentett terv mindkét esetben megmarad.

![A Mozgásoknál a két zászló tervezett befejezést kér. A sárga négyzet és a piros X azonnal megszakítja a futást.](images/seq-abort-route.png)

## 12. Visszaérkezés A1-be

A COMPLETED állapot lezárt menetet jelent. Ismétléshez nyisd meg a tervet a ceruzával, és kapcsold be a Repeat sequence lehetőséget. Ez akkor érhető el, ha az utolsó útvonal célja az első indulóblokk. Ha új sort adnál hozzá, előbb kapcsold ki az ismétlést.

![Az egyszeri szimulált menet A1-ben ért véget. A terv megmarad a következő indításhoz.](images/seq-complete.png)

## Egy kör vagy ismétlés?

Csak sikeres egyszeri próba után kapcsold be az ismétlést. A visszatéréskor a szerelvénynek teljesen el kell férnie A1-ben, és a következő induláshoz is szabad útra lesz szüksége.

![Bekapcsolt ismétlésnél az Add route gomb inaktív.](images/seq-repeat.png)

## Melyik zászlót válaszd?

Ismétlődő menet közben a második, fecskefarkú zászlóval kérhetsz befejezést a ciklus végén. A szekvencia kártyáján, a táblázatban és a feladatkezelőben is megtalálod. Ha A1 és C1 között megnyomod, a vonat C1-ben kivárja a 10 másodpercet, majd B2-n át visszatér A1-be.

![A körkörös nyíl az ismétlést jelzi. Az újraindítást a második zászlóval tudod letiltani erre a futásra.](images/seq-repeat-running.png)

## Utolsó ciklus

Az Utolsó ciklus jelzés után a vonat a kezdőblokkban marad. Ingamenetnél a visszaút is a ciklus része. Ha a vonat már az újraindulásra vár, a kérés lezárja a menetet. A következő kézi indításkor a mentett ismétlés továbbra is érvényes.

![A kiemelt második zászló és a LAST CYCLE jelzés visszaigazolja a kérést. A visszaút még aktív. Az első zászló, a Stop és az Abort továbbra is használható.](images/seq-cycle.png)

## Ingamenet (Shuttle) beállítása

A Movements → Sequential fülön a New gombbal hozz létre egy A1 ↔ C1 nevű menetet. Az Add route gombbal csak az A1 → B1 → C1 útvonalat vedd fel. Állíts be A1-ben 15, C1-ben 10 másodperc várakozást, majd kapcsold be alul az Ingamenet (Shuttle) kapcsolót. Ellenőrizd az előnézetet, és az első próbához hagyd kikapcsolva az Ismétlést. A Save gombbal mentsd a tervet.

![Egyetlen megadott útvonalból a Hub a teljes A1 → B1 → C1 → B1 → A1 ingamenetet állítja össze.](images/seq-shuttle-editor.png)

## Egyszeri próba és ismétlés

Ellenőrizd a mozdony helyét és hozzárendelését A1-ben, majd a zöld háromszöggel indítsd el a menetet. Ismétlés nélkül a vonat egyszer megteszi az oda-vissza utat, és A1-ben marad. Sikeres próba után a lila ceruzával nyisd meg a tervet, kapcsold be az Ismétlést (Repeat sequence), mentsd el, majd indítsd el újra. A kártya jobb szélén lévő nyíllal nyisd le a részleteket.

![A SHUTTLE · OUTBOUND az odautat jelzi. Az 1/2 sor zöld, az utolsó sorban az Újrakezdés (Restart) jelzi az ismétlést.](images/seq-shuttle-outbound.png)

## Megállás és irányváltás C1-ben

C1-ben a vonat megáll, és kivárja a beállított 10 másodpercet. A Hub automatikusan vált irányt. A példában B1-en mindkét irányban áthalad a vonat. Ha ott is megállót szeretnél, az odautat két útvonalként vedd fel, A1-ből B1-be, majd B1-ből C1-be. A B1-nél beállított várakozás a visszaútra is érvényes.

![A narancssárga C1 és a WAITING a tervezett megállást jelzi. A visszaút még hátravan.](images/seq-shuttle-turn.png)

## Visszaút és újraindulás

A vonat C1-ből B1-en át tér vissza A1-be. A kártyán a SHUTTLE · RETURN és a 2/2 jelzés mutatja a visszautat. Bekapcsolt ismétlésnél a következő teljes oda-vissza út előtt a vonat egyszer vár 15 másodpercet A1-ben. Amint szabad az út, újra elindul C1 felé.

![A zöld C1 → B1 → A1 sor az aktív visszautat mutatja. A Stop melletti Restart jelzi, hogy az A1-ben tervezett megállás után új ciklus következik.](images/seq-shuttle-return.png)

## Hogyan fejezd be az ingamenetet A1-ben?

Nyomd meg a második, fecskefarkú zászlót akár már az odaúton. A vonat befejezi a teljes oda-vissza utat, majd A1-ben marad. Ha már ott vár az újraindulásra, a menet azonnal véget ér. A mentett Ismétlés beállítás megmarad. Az Állj (Stop) gombbal az aktuális menetet azonnal megszakítod, így a hátralévő visszaút is elmarad.

![Az Utolsó ciklus (LAST CYCLE) jelzés mellett még aktív a visszaút. A Restart felirat már eltűnt.](images/seq-shuttle-last.png)

## Miért nem menthető az ingamenet?

Az Ingamenet kapcsolóhoz az odaút kezdő- és végblokkjának különböznie kell. Ha már felvetted a visszautat A1-be, azt a sort hagyd ki az ingamenetből. Ha a Save gomb inaktív, ellenőrizd a Routes ablakban, hogy minden szakaszhoz pontosan egy visszaút tartozik-e ugyanazon a vágányon, azonos váltóállásokkal. Ha B2-n át szeretnél visszatérni, kapcsold ki az Ingamenetet, és a 4. lépés szerint add hozzá a visszautat.

![A figyelmeztetés szerint a Hub nem talál egyértelmű visszautat C1-ből A1-be B1-en át. A B2-n át vezető út erre az ingamenetre nem használható.](images/seq-shuttle-missing.png)

## Másik indulási hely

A hárompontos menüben a Start from current block akkor hasznos, ha a mozdony már egy olyan blokkban áll, ahonnan folytatható a terv. A Go to starting block előbb az első blokkba viszi a mozdonyt. Ehhez a jelenlegi helyéről mentett útvonalnak kell vezetnie a kezdőblokkba.

![A három pont a zöld indítógomb mellett van. Az első lehetőség a tervbe kapcsolódik be, a második odavezet a kezdőponthoz.](images/seq-options.png)

## Ha egy blokk többször szerepel

Válaszd ki a mozdonyt, majd a Start at sequence step mezőben nézd meg a sorszámot és a következő célt. Ha A1-ből egyszer C1, később C2 következik, a kívánt folytatás szerint válassz. Csak azután nyomd meg a Start gombot, hogy a tényleges helyet és irányt ellenőrizted.

![A példában a 12-es mozdony A1-ben van. Az első lépés C1-be vezet.](images/seq-from.png)

## Odamenet az első blokkhoz

Ha a vonat a terven kívül áll, a Go to starting block ablakban válaszd ki az odamenetre alkalmas mozdonyt. A Start már vonatmozgást kér. A Hub először A1-be vezeti a vonatot, majd az ott megadott indulási várakozás után kezdi az első útvonalat.

![Indítás előtt ellenőrizd az odamenetet is. A Cancel bezárja az ablakot.](images/seq-approach.png)

## Miért nem menthető az áthaladás?

A példában C1-nél áthaladást választottunk, de ugyanott irányt is váltunk. Állítsd vissza a C1 érkezési sorát Fixed wait módra és írd be a 10 másodpercet. Ha egyenes továbbhaladásnál sem működik az összekapcsolás, válaszd ki egyben a teljes utat, vagy tervezz megállást a két útvonal közös blokkjába.

![A figyelmeztetés megnevezi a hibás blokkot. Itt a menet tervén kell változtatni.](images/seq-pass.png)

## Hiba · Nem indul el

A képen a Hub nem ismeri A1 érzékelőjének állapotát. Az UNKNOWN nem jelent szabad blokkot. Ellenőrizd az érzékelő címét, a visszajelző kapcsolatot és a mozdony hozzárendelését. Ha precíziós fékezést használsz, mindkét irányban ellenőrizd a betanított utazósebességet és a blokkhosszakat is.

![A #1001 ebben a példában az induló blokk érzékelője. A saját pályádon más lehet a cím.](images/seq-blocked.png)

## Figyelem · Váratlan foglaltság

A szimulációban a C1 jelzését túl korán adtuk meg. Hiába szerepel C1 a tervben, a Hub még nem engedélyezte a belépést. Ilyenkor vészleállítás történhet. Ellenőrizd a vonatok valódi helyét, a váltókat és az érzékelők sorrendjét. Ne kapcsold át kézzel a jelzést a továbbhaladás kikényszerítéséhez.

![Az Acknowledge nyugtázza az üzenetet. A vészleállítás feloldása előtt keresd meg az okot.](images/seq-fault.png)

## Események · Csak visszafelé szóljon a kürt

A mentett menetet a listás szerkesztőben nyisd meg, akkor is, ha a pályarajzon készítetted. Az Útvonal és várakozások fülön külön sorokkal építsd fel az A1 → B1 → C1 utat. B1 legyen áthaladás, C1 megálló. Kapcsold be az ingamenetet. Ha B1 csak egy hosszabb útvonal része, helyszínként nem választhatod ki.

## Áthaladás · A negyedik látogatás

Az Események és műveletek → Áthaladás fülön adj hozzá egy funkcióműveletet. A Helyszín mezőben válaszd a 4. látogatást (B1, visszaút). Válaszd a rövid kürt kötését és egy 500 ms-os impulzust. Mentsd a menetet. A 2. látogatáskor a vonat csendben halad át B1-en. A 4. látogatáskor megállás nélkül kürtöl. Ha módosítod az útvonalat vagy a megállásokat, mentés előtt ellenőrizd újra a helyszíneket.

![A 4. B1 · Return kiválasztásával a rövid kürt csak visszafelé szól 500 ms-ig.](images/guide-events.png)

## Mikor futnak le a műveletek?

A Menet indítása a rájárás után egyszer fut le. Megálláskor a Megérkezés eseményt használd. C1-ben például állíts be 10 másodperc várakozást, majd az Indulás előkészítése alatt kapcsold be a motorhangot 15 000 ms utólagos késleltetéssel. A vonat legkorábban 25 másodperc múlva indul, ha az út szabad. A Közvetlenül indulás előtt műveletei tovább növelik ezt az időt. Az Elindult az indulási parancs után fut le.

## Ismétlés és mozdonycsere

A Menet befejezése a teljes menet szabályos végén egyszer fut le. Ismétlésnél a körök között nem kapcsolja le a világítást. Stop vagy Abort után ellenőrizd a bekapcsolva maradt funkciókat. A Hub induláskor a kiválasztott mozdonyhoz rendeli a kötéseket. Hiányzó kötésnél figyelmeztet, kihagyja az érintett műveletet és folytatja a menetet. A kötéseket a 13. fejezet, a bemondásokat és az időzítést a 17.23–17.30. pont mutatja be.

## Futó szekvencia megtekintése

Kattints a szekvencia kártyáján a szem ikonra. A listás nézetben a Route & waits fülön megnézheted az útvonalakat és a várakozásokat. Az Events & actions fülön válassz eseményt a műveletek sorrendjének és időzítésének ellenőrzéséhez. Ha másik eszközről indítják el a szekvenciát, a már nyitott szerkesztő is csak olvashatóvá válik. A mentéshez a menet vége után zárd be és nyisd meg újra a szerkesztőt.

![A Prepare departure alatt a két egymást követő késleltetés összesen 5 másodperccel növeli az indulás előtti várakozást.](images/sequence-view.png)

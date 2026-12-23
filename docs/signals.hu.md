# Jelzőautomatika

Mitől vált az 5-ös jelző vörösről két sárgára? Először megadjuk, milyen fényeket lássunk és mit kapjon a dekóder. Utána beállítjuk, melyik vágányhoz milyen váltóállás és szabad szakasz kell. A példát szimulált visszajelzésekkel próbáltuk ki. A jelzés önmagában nem állítja meg a vonatot.

## 1. Jelző kiválasztása vagy felvétele

A Layout Panel felső sorában a ceruzával lépj szerkesztésbe. Meglévő jelzőnél válaszd a nyilat. Ha most építed a pályát, kattints a pluszra. A lemez ikon menti a pályarajzot. A SIGNALS gomb az egész pálya jelzőautomatikáját kapcsolja.

![Balról a ceruza, a nyíl és a plusz. A SIGNALS ON az automatika állapotát mutatja.](images/sig-tools.png)

## Új jelző a rajzon

A Railway elements lapon görgess a Signal elemhez, válaszd ki, majd kattints a kívánt helyre a rajzon. Az R billentyűvel forgathatod az elemet. A jelző elhelyezése után még meg kell adnod, melyik kimenetet és melyik útvonalat figyelje az automatika.

![A Signal a Sensor alatti sorban található.](images/sig-palette.png)

## Hogyan találod meg az 5-öst?

Kattints egy üres helyre a rajzon. A jobb oldali Display panelen jelöld be a Show signal address lehetőséget. A címek akkor is segítenek, ha több egyforma jelző van egymás mellett.

![A Show signal address csak a feliratokat kapcsolja. A címek változatlanok maradnak.](images/sig-display.png)

## A példa helye

Nagyíts az egérgörgővel a B1 és B2 melletti jelzőkre. Kattints a B2 bal oldalán lévő alsó jelzőre. A #5 a példában a jelző DCC Extended címe. A mellette látható #2 másik jelző.

![A piros keret a kijelölést mutatja. A jelzőn éppen két sárga fény világít.](images/sig-selected.png)

## Két ablak, két feladat

A Signal configuration ablakban adod meg, mit jelent egy jelzési kép a rajzon és a hardveren. A Signal automation szabályai döntik el, mikor jelenjen meg. Először a kimenetet állítsd be. Az Aspects kártyák kézi jelzésváltást is indíthatnak.

![Az összesítőben az 5 a cím, a 4 a lámpák száma, a 3 a választható jelzési képek száma.](images/sig-properties.png)

## 2. Signal configuration · A jelző felépítése

Az 5-ös jelző tényleges beállítása DCC Extended. Válaszd ki felül a protokollt, írd be a dekóder címét, majd állítsd a Physical lamps értékét 4-re. Ez a jelzőfej lámpahelyeinek száma. A Hub egytől ötig engedi beállítani. A Single lamp display csak a pályarajzot egyszerűsíti. A teljes kiosztás, a jelzési képek és a parancsok megmaradnak.

![A felső rész a teljes jelzőre vonatkozik. A táblázatban soronként egy jelzési képet állítasz be.](images/sig-ext.png)

## Mit jelent az aspect?

Egy aspect a jelző egy lehetséges állapota. Az Add aspect új sort ad hozzá. Adj neki beszédes nevet, majd az On négyzetekkel jelöld be az egyszerre világító lámpákat. A példában Red esetén a 3., Green esetén az 1. és 4., Yellow esetén a 2. és 4. lámpa világít. Ebben a modellvasúti példában a Red jelentése „Megállj!”, a Green jelentése „Szabad a megengedett legnagyobb sebességgel”, a Yellow jelentése pedig „Szabad csökkentett sebességgel”, mert a vonat kitérő irányban halad át a váltón. A jelzési kép önmagában nem változtatja meg a vonat sebességét. A kuka a teljes sort törli. Legalább két sor marad.

![Az előnézetben a teli kör világít, az üres színes karika sötét. Négy lámpával itt három képet használunk.](images/sig-rows.png)

## A lámpa színe és állapota

Kattints egy körre a Preview oszlopban. Az itt kiválasztott szín ugyanarra a lámpahelyre minden sorban érvényes. Ha a 4. lámpa sárga, de csak két képnél kell világítania, a színét egyszer állítsd be, majd a megfelelő két sorban kapcsold be.

![A színválasztó a rajzot módosítja. A dekóder kimeneteit külön kell hozzárendelni.](images/sig-color.png)

## DCC Extended · Egy cím, több kód

Az Aspect oszlop száma a dekódernek küldött kód. A példában az 5-ös címen 0 a Red, 1 a Green és 2 a Yellow. A <A 5 2> parancs az 5-ös címen a 2-es képet kéri. A 2 itt nem lámpaszám. A Hub mezője 0–255 közötti értéket fogad, de csak a parancsközpont és a dekóder által támogatott kódokat használd. A saját dekódered táblázata az irányadó.

![A Command preview a DCC-EX parancsformátumában mutatja a beállítást. Az előnézet megtekintése nem küld parancsot.](images/sig-extcmd.png)

## DCC · Egymást követő tartozékcímek

Ha a dekódered alap DCC tartozékparancsokat fogad, válaszd a DCC fület. A Start DCC address az első cím, a DCC output addresses a használt címek száma (1–16). Az 5-ös kezdőcím és két kimenet az 5-ös és 6-os címet használja. Mindkét oszlopban minden jelzési képhez válassz R vagy G értéket. Ellenőrizd, hogy a teljes címtartomány szabad-e.

![Ez alternatív beállítás. Az 5-ös jelző a működő példában továbbra is DCC Extended módban marad.](images/sig-dcc.png)

## Az R és G értelmezése

Az R a 0, a G az 1 parancsérték. A Red sor például G/R, ezért az 5-ös cím 1-et, a 6-os 0-t kap. A Green sor R/G, a Yellow R/R. Ezek a dekóder bemeneti kombinációi. A lámpák színét és működését a saját dekódered kiosztása alapján párosítsd hozzájuk.

![A kis a alap DCC tartozékparancs. Két címhez két parancs tartozik.](images/sig-dcccmd.png)

## DCC-EX OUTPUT (Vpin) · Közvetlen kimenetek

Akkor válaszd, ha a jelzőt a DCC-EX parancsközpont digitális kimenetei vagy egy hozzá kapcsolt bővítő vezérli. Először a központban ellenőrizd a kimenetek kiosztását. A bővítőnek és a VPIN-tartománynak már konfigurálva kell lennie, vagy a központ alapbeállításában kell szerepelnie. A Hub nem hozza létre a hardverhez tartozó címeket. Csak szabad, digitális kimenetként használható VPIN-eket válassz.

![A Start Vpin az első kimenet. Két kimenetnél a 164-es példacím mellé automatikusan a 165-ös kerül. A saját kiosztásod eltérhet.](images/sig-vpin.png)

## HIGH és LOW · Mit jelent a mínuszjel?

A <z 164> a 164-es kimenetet HIGH, a <z -165> a 165-öst LOW szintre állítja. A Hub kis z parancsa közvetlenül a VPIN-t használja, ezért külön nagy Z kimeneti azonosítót nem kell létrehozni. A vezérlőáramkörtől függ, hogy HIGH vagy LOW gyújtja ki a lámpát. A képen két vezérlőjellel kódolunk három állapotot. Külön vezérelt lámpákhoz a ténylegesen bekötött kimenetek számát add meg.

![A mínuszjel a LOW állapotot jelöli. A címmezőben pozitív számot adj meg.](images/sig-vpincmd.png)

## 3. Kézi jelzőkezelés · SIGNALS

Ha kézzel szeretnéd állítani a jelzőket, először állítsd meg a forgalmat, majd válaszd a felső eszköztáron a SIGNALS → Disable automation lehetőséget. Bekapcsolt automatika mellett a szabályok következő kiértékelésekor a Hub felülírhatja a kézzel beállított jelzésképet. A kapcsoló az összes jelzőre vonatkozik. Kikapcsoláskor a jelzők nem feltétlenül váltanak vörösre, ezért ellenőrizd az állásukat a terepasztalon is.

![Kézi üzemben kattints a pályarajzon a jelzőre, majd válaszd ki a kívánt jelzésképet. Az automatikus vezérlést a SIGNALS → Enable automation menüponttal kapcsolhatod vissza.](images/sig-global.png)

## Figyelem · A villám valódi parancsot küld

A Signal configuration ablakban először csak vidd az egeret a villám fölé. Ellenőrizd a címet és a parancsot. A Test gomb megnyomásakor a Hub az aktuális beállításokat alkalmazza a szerkesztett jelzőre és elküldi a parancsot. Próbáld végig a képeket, majd állítsd vissza a vöröset. A Cancel nem vonja vissza a már kiadott parancsot.

![A Yellow sor villámánál az <A 5 2> parancs látszik. Az Apply után mentsd a pályát is a lemez ikonnal, mielőtt szabályt készítesz.](images/sig-test.png)

## 4. Signal automation · A szabályok sorrendje

A mentett pályán jelöld ki az 5-ös jelzőt és nyisd meg a Signal automation ablakot. Ellenőrizd a címsorban a Signal #5 feliratot. A Hub felülről lefelé vizsgálja a szabályokat. Egy soron belül minden feltételnek teljesülnie kell. Az első megfelelő sor Result értéke érvényesül. Ha egyik sor sem illik, a Default state lép életbe. Itt ez Red.

![Az A1, A2 és A3 sor ugyanannak a jelzőnek három alternatív útját írja le. Az alsó sorokhoz görgess lefelé.](images/sig-auto.png)

## Az első szabály létrehozása

Az A2 felé vezető utat építjük fel egy üres példában. Ha már vannak szabályaid, hagyd meg őket. Válaszd a Red alapállapotot, majd kattints az Add rule gombra. Az üres listára figyelmeztetés jelenik meg. Szabály nélkül ez a jelző nem vesz részt az automatikában, ezért önmagában az alapállapot megadása nem elég.

![Az Add rule új feltételcsoportot hoz létre. A meglévő sor bővítésére az Add condition szolgál.](images/sig-blank.png)

## Name és Result

A Name mezőbe írd be, hogy A2. A név segít felismerni az utat, de nem választ ki blokkot vagy érzékelőt. A Result listából válaszd a Yellow képet. Ezt a listát a Signal configuration ablakban felvett állapotok adják. Ha hiányzik egy kép, előbb ott add hozzá, majd mentsd a pályát.

![A Yellow eredmény az előbb beállított két sárga fényt és a 2-es kódot használja.](images/sig-result.png)

## Feltétel típusa

Az új sorban már lehet előre kitöltött feltétel. Írd át a példának megfelelően. Az első mezőben a Turnout váltóállást, a Sensor érzékelőállapotot vizsgál. A középső mezőben válaszd ki az elemet, a jobb oldaliban az elvárt állapotát.

![Az A2 szabályhoz először a Turnout típust válaszd.](images/sig-type.png)

## Első váltó · #20–21

Válaszd a W turnout #20-21 · 3way elemet és a Straight állást. A háromállású váltónak két meghajtója van, a Hub mégis egyetlen kiválasztható elemként mutatja. A Straight a váltó egyenes ágát jelenti.

![Az első feltétel a #20 és #21 című két meghajtó közös állását ellenőrzi.](images/sig-first.png)

## Második váltó · #25

Ugyanabban a sorban kattints az Add condition gombra. Válaszd újra a Turnout típust, majd a #25 váltót és a Thrown állást. A szabály a váltók állását figyeli. A feltétel hozzáadása nem állítja át a váltókat.

![A Cond 1 után a Cond 3 következhet. A háromállású váltó két meghajtója két belső feltételt foglal el.](images/sig-second.png)

## Három szabad szakasz

Az Add condition gombbal háromszor adj hozzá Sensor feltételt. Válaszd ki rendre a #1002, #1004 és #1005 címet. Mindháromnál Inactive kell. A #1002 az A2 blokkot, a másik kettő a váltók körüli közös szakaszokat figyeli. Ismeretlen visszajelzésnél az adott feltétel nem teljesül. Az UNKNOWN nem azonos az Inactive állapottal.

![Az Active feltételhez ON, az Inactive feltételhez OFF visszajelzés kell.](images/sig-sensor.png)

## Ellenőrizd a kész A2 szabályt

Olvasd végig a sort. Ha a háromállású váltó egyenesen áll, a #25 kitérőben van, A2 és mindkét közös szakasz szabad, akkor jelenjen meg a Yellow kép. Ha csak az A2 sor létezik, már egyetlen eltérés is elég ahhoz, hogy a Hub a Red alapállapotot válassza.

![Öt látható feltétel tartozik egyetlen eredményhez. Öt külön szabályként már bármelyik önmagában is elég lehetne.](images/sig-built.png)

## 5. A teljes példa · A1 felé

A mentett példában A1 az első szabály. A #20–21 állása Right, a #25 állása Thrown. A #1001, #1004 és #1005 érzékelőnek egyaránt Inactive állapotot kell jeleznie. Az eredmény Yellow. Ha ez a sor nem teljesül, a Hub tovább vizsgálja az A2, majd az A3 sort.

![A Right a váltó saját ágát jelenti. A rajzon a váltó elforgatva is állhat.](images/sig-a1.png)

## A3 felé

Az A3 sorban a háromállású váltó Left állása és az A3 blokk #1003 érzékelője szerepel. A #25 továbbra is Thrown, a #1003, #1004 és #1005 mind Inactive. Mindhárom út Yellow képet kér. A Green kézi próbához elérhető, de az itt mentett szabályok egyike sem választja.

![A saját pályádon a váltóállásokat és az érzékelőcímeket mindig a tényleges bekötéshez igazítsd.](images/sig-a3.png)

## Feltétel vagy szabály törlése

Ha kevés a hely, görgess vízszintesen a táblázat jobb szélére. A feltétel melletti kuka egy ellenőrzést töröl. A sor legszélén lévő kuka a teljes szabályt eltávolítja. Törlés után ellenőrizd a maradék feltételeket, mert kevesebb feltételnél több helyzetben jelenhet meg a jelzés.

![Az öt kicsi kuka egy-egy feltételhez tartozik, a jobb szélső a sorhoz.](images/sig-delete.png)

## Mentés és bekapcsolás

Kattints az automatika ablakának jobb felső Save gombjára. Várd meg a Signal automation saved üzenetet. A környíl újratölti a mentett adatokat, ezért szerkesztés közben elveszhetnek a még nem mentett változtatások. Zárd be az ablakot, majd a SIGNALS menüben válaszd az Enable automation lehetőséget. A szabályok mentése és az automatika bekapcsolása két külön lépés.

![A visszaigazolás a szabályok mentését jelzi. A valódi lámpák állapotát külön ellenőrizd.](images/sig-saved.png)

## Jelzőpróba · B1 (#2) és B2 (#5)

A #25 váltó Closed állásában B1, Thrown állásában B2 felől vezet az út az A blokkokhoz. A lista a kiválasztott indulási oldal szabályait mutatja. Az Alaphelyzet gomb eltávolítja a mozdonyokat, szabaddá teszi a szakaszokat és visszaállítja a B1 → A2 útvonalat. Ha egyetlen szabály sem teljesül, a jelző a beállított alapállapotot veszi fel. A próbában ez mindkét jelzőnél vörös (Megállj!).

## 6. Próba az A2 útvonalon

Valódi pályán álló forgalommal, szabad és nem zárolt váltókkal próbáld ki. Kezelő módban válaszd a #20–21 váltón a Straight állást, a #25-ön pedig a Thrown állást. A váltókat a valóságban is ellenőrizd.

![A háromállású váltó menüjében a középső Straight vezet A2 felé.](images/sig-turn.png)

## Szabad út · Két sárga

A #1002, #1004 és #1005 érzékelő OFF állapotot jelentett. A két váltóállás is megfelelt. A Hub a Yellow képet választotta, és a szimulált parancsközpont megkapta az <A 5 2> parancsot.

![A két jelző közül az alsót figyeld, közvetlenül B2 előtt.](images/sig-clear.png)

## Foglalt szakasz · Vissza vörösre

A szimulátorban csak a #1004 váltott ON állapotba. Ezt a szakaszt mindhárom szabály szabadnak várja, így egyik sem teljesült. A Hub az alapállapotot küldte ki, <A 5 0>. Amikor a #1004 ismét OFF lett, változatlan váltóállások mellett újra <A 5 2> érkezett. Élő forgalomban ne hamisíts érzékelőjelet a próba kedvéért.

![Balra piros a foglalt szakasz, jobbra az alsó jelzőn már csak a vörös lámpa világít.](images/sig-occupied.png)

## Hibaelhárítás · A rajzon helyes, a pályán más

Állítsd meg a forgalmat. Ha a kézi próba is hibás, ellenőrizd a protokollt, címet, kódot, kimeneti sorrendet és a dekóder beállításait. Ha csak az automatika hibás, ellenőrizd a SIGNALS állapotát, a mentett feltételeket és a szabályok sorrendjét. Tápbekapcsolás után várd meg a friss visszajelzéseket. Ha minden piros marad, először a közös #1004 és #1005 jelzést nézd meg. Cím vagy protokoll módosítása után mentsd a pályát, majd nyisd meg újra és ellenőrizd a szabályokat.

## Flow Editor

Az Automation → Flows alatt eseményekhez rendelhetsz műveleteket, például érkezéshez hangbemondást. A mozdony funkcióinak hozzárendelését a Locomotives → Binding rész mutatja be. A részletes Flow-útmutató később készül.

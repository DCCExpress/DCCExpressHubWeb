# Station-to-Station – Állomási menet

Egy feladathoz egy mozdony tartozik, amely két állomás között jár oda-vissza. A vonat az induló állomás bármelyik vágányáról (blokkjából) indulhat, ha onnan van érvényes útvonal a célállomásig. A célállomáson a Hub a szabad és elérhető vágányok közül választ. Miközben a Szergej #12 automatikusan jár Central és Riverside között, egy másik vonatot kézzel is vezethetsz. Az Automation → Tracking lapon ellenőrizd, hogy a Hub a megfelelő blokkban jelzi-e a vonatodat. Ha a Hub indulás előtt látja, hogy a vonatod a B2-n áll, a Szergej Junctionben a B1-en is megállhat, ha az szabad és elérhető. Ha a következő megállóig nincs szabad út, az automata vonat vár, majd az út felszabadulásakor magától továbbindulhat. Kézi vezetéskor neked kell megállnod a foglalt vagy másik menetnek lefoglalt szakasz előtt. Automata menet közben egy váratlan reedjel vészleállítást válthat ki.

![A két vonat Junctionben találkozik. A Szergej #12 a B1-en vár Riverside felé, a TRAXX #13 a B2-n vár Central felé. A nyilak a továbbhaladás irányát mutatják.](images/station-shuttle-layout.png)

## 1. Az A, B és C jelű vágányok csoportosítása

A mintapályán mindhárom állomáshoz két vágány tartozik. Az A1 és A2 blokkot a Central, a B1 és B2 blokkot a Junction, a C1 és C2 blokkot a Riverside állomáshoz rendeld. A betű az állomást, a szám a vágányt jelöli. A Hub a Station mező alapján csoportosít, ezért minden blokknál külön válaszd ki az állomást.

![A három pont nyitja meg a pálya közös állomáslistáját.](images/station-shuttle-field.png)

## 2. A blokkok hozzárendelése az állomáslistából

Szerkesztő módban jelöld ki az A1 blokkot, majd a Station mező három pontjával nyisd meg az állomáslistát. Az Add station gombbal hozd létre egyszer a három állomást. Jelöld ki a Central sorát, majd kattints a Save gombra. A2-nél válaszd ki a már meglévő Central sort. Ugyanígy rendeld B1-et és B2-t a Junction, C1-et és C2-t a Riverside állomáshoz. Minden blokknál kattints a Save gombra. Végül mentsd a pályát a Ctrl+S billentyűkkel.

![A kék keret jelzi, hogy B2-höz is a Junction állomást választottad. A No station → Save csak ezt a blokkot választja le. A kuka az egész pályáról törli az állomást.](images/station-shuttle-stations.png)

## 3. Ellenőrizd az oda- és visszautat

Mindkét irányban legyen érvényes útvonal az előírt VIA-pontokon át, köztes irányváltás nélkül. Próbáld ki például az A1 → B1 → C1 odautat és a C1 → B2 → A2 visszautat. A vonat ugyanarra az állomásra tér vissza, akár másik vágányra is. Ha hiányzik egy cél vagy VIA-pont a listáról, ellenőrizd a vágánykapcsolatokat, a blokkérzékelőket, a váltócímeket és mindkét irány VIA-sorrendjét. Ha közben vissza kell tolni, használj szekvenciális menetet két szakasszal.

## 4. Hozd létre a Regional Express feladatot

A Mozgások → Állomási lapon válaszd az Új gombot. A név legyen Regional Express, a mozdony Szergej #12, az induló állomás Central, a cél Riverside. Kapcsold be az Engedélyezve és az Ismétlés kapcsolót. Válaszd az Auto módot. Central várakozása legyen véletlen 10–30 s, Riverside-é fix 20 s.

![A teljes mintabeállítás. Az odaúton Junction egy állomásként megadott VIA-pont, a visszaút tükrözött.](images/station-shuttle-editor.png)

## 5. Állítsd be a köztes megállást

Az Outbound részben kattints az Add waypoint gombra. Válaszd a Station típust, a Junction állomást és a Fixed wait módot 15 másodperccel. A Return részben hagyd bekapcsolva a tükrözést. A visszaút fordított sorrendben örökli a pontokat és a várakozásokat. A tükrözést kikapcsolva külön visszautat adhatsz meg. A Pass through áthaladást jelent. A fix 0 s is megállítja a vonatot, de nincs kötelező kivárási idő.

## 6. Melyik vágányt választja a Hub?

A Station típus bármely alkalmas vágányt megenged. A Block → B1 csak B1-et engedi meg, akkor is, ha B2 üres. Az Auto a járható útvonalak közül a legkisebb költségűt választja, a blokkok közötti átmenetek és a szükséges váltóállások alapján. A Véletlen mód először a következő megálló szabad vágányai közül sorsol, majd az odáig útba eső VIA-állomásokon választ. Egy vágány csak egyszer szerepel a sorsolásban. A következő szakaszról a megállás után dönt a Hub.

## 7. Mentés és indulás

Kattints a Save gombra. Az útvonalikon előnézetet ad, vágányt nem foglal. Üzemi módban kattints az A1 blokkra, és rendeld hozzá a ténylegesen ott álló Szergej #12 mozdonyt. Az Automation → Tracking lapon ellenőrizd az ACTIVE és a GRAPH READY jelzést. A zöld indítógomb közvetlenül a hozzárendelt mozdony feladatát indítja. A gép álljon valamelyik végállomáson, a követés azonosítsa biztosan a blokkban, és ne legyen más aktív feladata. Egy mozdony csak egy engedélyezett állomási feladathoz rendelhető. Régi mentésnél előbb válassz mozdonyt.

![Indítás előtt ellenőrizd a nevet, a mozdonyt és a két VIA-sort. Az ábrán Junction mindkét irányban 15 s.](images/station-shuttle-start.png)

## 8. Így fut le egy teljes forduló

A1-ből az első indulás előtt nincs 10–30 másodperces várakozás. A vonat megáll Junctionben 15 másodpercre, majd Riverside-ban 20 másodperc után indul vissza. Junctionben újból 15 másodpercet áll. Centralba visszaérve csak újabb forduló előtt vár 10–30 másodpercet. Kikapcsolt Ismétlés mellett egy oda-vissza utat tesz meg. Ha a gép C1-en áll, Riverside-ból kezdi a fordulót, és oda tér vissza.

## Miért vár? 1. Még tart az előírt megállás

A visszaszámlálás a hátralévő időt mutatja. A képen a B1-re előírt 15 másodpercből még 8 van hátra. A vonat akkor is kivárja ezt az időt, ha C1 már szabad. A számláló lejártakor a Hub ellenőrzi a következő szakaszt. Foglaltság miatt nem indítja újra az időzítőt.

![A WAITING jelzés mellett alul látható, hogy a vonat B1-ben még 8 másodpercig vár.](images/station-shuttle-dwell.png)

## Miért vár? 2. Foglalt az út a következő megállóig

Ha B1 és B2 is foglalt, a vonat A1-ben vár. Ha Junctionben megállást írtál elő és B1-ig szabad az út, a vonat akkor is elindulhat, ha C1 és C2 foglalt. A 15 másodperc letelte után B1-ben vár, amíg Riverside legalább egyik vágányára szabad út nyílik. Ha C2 már elérhető, C1 pedig még foglalt, a vonat C2-re mehet. Áthaladás esetén már A1-ben meg kell várnia, hogy az út Riverside-ig szabad legyen.

![A TaskMan → Why waiting? sorában a visszaszámlálás helyett már a következő megállóig szükséges szabad útra vár a vonat.](images/station-shuttle-task.png)

## Miért vár? 3. Még nincs menetengedély

Az üres célvágány önmagában kevés. Nézd meg a köztes blokkok foglaltságát, a biztonsági érzékelőket, a Dispatcher foglalásait és a SwitchMan váltózárait. Egy másik vonat még használhatja a bejáratot. Ha a védett út szabaddá válik, a váltók beállíthatók és a Dispatcher engedélyt ad, a menet automatikusan folytatódhat. A következő megállóig végzett ellenőrzés nem foglalja le egyszerre a teljes utat. Ha több vonat vár ugyanarra az útra, a 17.22. pontban találod az indulási sorrend szabályait.

## Miért nem indul? 4. Hiányzó visszajelzés vagy hiba

Tiltott indításnál vagy ERROR állapotban ellenőrizd a pályatápot, a vészleállítást, a mozdony címét, a követett blokkot és az érzékelők állapotát. Az ismeretlen foglaltság nem számít szabadnak. Nézd meg az útvonalra és a precíziós fékezésre vonatkozó hibaüzenetet is. Megszakadt feladatnál a hiba javítása után ellenőrizd a vonat tényleges helyét és az indítási feltételeket, majd indítsd újra a feladatot.

## A menet befejezése

Az első zászló a következő biztonságos blokknál fejezi be a menetet. A második, villás zászló ismétléskor az aktuális fordulót még végigengedi. A vonat visszatér a kiinduló állomásra, akár másik vágányra, és nem indul újra. A Stop várakozás közben is megszakítja a feladatot. Az Abort vészleállítást is kér.

![A LAST CYCLE azt jelzi, hogy ez az utolsó forduló. A zöld útvonalsor az aktuális irányt mutatja.](images/station-shuttle-run.png)

## Figyelem · Mikor alakul ki holtpont?

A két vonat A1-ben és C1-ben áll. Mindkettőnek B1 az egyetlen megengedett VIA-megállója. Tegyük fel, hogy C2 tartósan foglalt. Ha az első vonat beáll B1-re, már csak C1-re mehetne tovább. A második vonat viszont C1-ben vár B1-re. Egyikük sem tudja felszabadítani a másik útját. A hosszabb várakozás ezen nem segít. A Hub nem oldja fel automatikusan ezt a holtpontot.

## Vágánykiosztás vonatonként – egy vonat, egy vágány mindkét irányban

A második példa előtt fejezd be és tiltsd le a Regional Express feladatot. Készíts Eastbound néven Central → Riverside menetet a Szergej #12 számára, fix B1 VIA-blokkal. A két egymásra helyezett négyzet ikonjával klónozd a feladatot. A másolat neve legyen Westbound, a gépe TRAXX #13. Cseréld fel a végállomásokat és állítsd a VIA-blokkot B2-re. Mindkét feladatban hagyd bekapcsolva a tükrözést, adj meg 15 s megállást, az Ismétlést pedig kapcsold ki. Először mindkét feladatot külön próbáld ki.

![Két külön feladat, két mozdony és két kijelölt keresztezővágány. A klónhoz újra kell választani a mozdonyt.](images/station-shuttle-crossing.png)

## Mit ellenőrizz a találkozás előtt?

Mindkét vonat férjen el teljes hosszában a saját vágányán, a közös váltókat szabadon hagyva. Mindkét irányban legyen járható a bejárat és a kijárat. Ha közös egyvágányú szakasz marad közöttük, időzítsd külön az indulást, vagy várd meg, amíg az egyik vonat elhagyja azt. Két vágány vagy a Véletlen mód önmagában nem garantálja a holtpont elkerülését.

## Ha már egymásra várnak

A TaskManban nézd meg mindkét vonat helyét, a várt blokkokat és a foglalásokat. Állítsd le az érintett feladatokat, mert a szabaddá váló útra egy várakozó vonat magától elindulhat. A tényleges helyzet ellenőrzése után szabadíts fel egy vágányt biztonságos, felügyelt mozgatással. Foglalt blokkot ne jelölj kézzel szabadnak. Az újraindításhoz a követésnek ismét valamelyik végállomáson kell azonosítania a mozdonyt.

## Vágánykiosztás irányonként – oda B1, vissza B2

Ha kipróbáltad a vonatonkénti kiosztást, előbb állítsd le és tiltsd le az Eastbound és Westbound feladatot. Engedélyezd újra a Regional Express feladatot. Az Outbound sorban válaszd a Block → B1 beállítást. A Return résznél kapcsold ki a tükrözést, majd az Add waypoint gombbal add hozzá a Block → B2 pontot. Mindkét irányban állíts be 15 s fix megállást. Így a vonat Centralból B1-re, Riverside-ból B2-re érkezik.

![A két VIA-sor külön szerkeszthető. Az Auto beállítás mellett is kötelező a megadott B1, illetve B2 blokk.](images/station-shuttle-direction.png)

## Mit állíts be a szembejövő vonatnál?

Klónozd a feladatot, és válassz másik mozdonyt. Ha a két állomás sorrendje változatlan, hagyd meg a VIA-sorokat is. A Riverside-ból induló gép a Return sorral kezd, így B2-re megy. Ha viszont a második feladatban Riverside az induló állomás és Central a cél, akkor az Outbound sorba B2, a Return sorba B1 kerül. Így a szembejövők mindkét találkozáskor külön vágányra érkeznek.

## Mikor érdemes mindkét vonatot megállítani Junctionben?

Tegyük fel, hogy a két vonat A1-ben és C1-ben áll, A2 és C2 pedig foglalt. Ha Junction csak áthaladási pont, mindkét vonat a másik indulására vár. Tervezz megállást B1-en az egyik, B2-n a másik vonatnak. A fix 0 s is megállásnak számít, így induláskor elég, ha a saját VIA-vágányig szabad az út. A 15 s letelte önmagában nem jelenti azt, hogy a másik vonat már megérkezett vagy a kijárat szabad.

## Próbáld ki egy késő vonattal is

Az első közös próbán kapcsold ki az Ismétlést. A következő próbán indítsd később az egyik vonatot. Figyeld meg, hogy az utolsó kocsi is elhagyja-e a bejárati váltót, és mindkét vonat ki tud-e járni. Ha valamelyik vár, nézd meg a TaskMan → Why waiting? sorát mindkét feladatnál. Ismétlést csak sikeres oda-vissza próba után kapcsolj be. A külön vágányok csökkentik a holtpont esélyét, de a közös váltók és az egyvágányú szakaszok továbbra is okozhatnak fennakadást.

## Melyik várakozó vonat indul előbb?

Ha két állomási menetnek ugyanaz a blokk, váltó vagy pályaszakasz kell a következő megállóig, az indulásra kész vonatok közül a régebb óta váró kap elsőbbséget. A vonat a végállomáson és a VIA-megállónál is az előírt várakozás letelte után áll sorba. Tegyük fel, hogy Szergej az A1 vágányon már B1-re vár, amikor a TRAXX 15 másodperces várakozása lejár A2-ben. Ha B1 felszabadul és mindkét vonat útja szabad, Szergej indul előbb. Ha A1 felől még foglalt az út, a TRAXX elindulhat, Szergej pedig megtartja a helyét a sorban. Amint a Dispatcher lefoglalja a vonatnak az első szakaszt, a vonat kikerül a sorból. A következő megállónál újra sorba áll. Egymástól független útvonalakon a vonatok egyszerre is indulhatnak. Az Auto és a Véletlen beállítás a vágányválasztást szabályozza.

## Események és műveletek · 1. Készítsd elő a mozdonyt

A Regional Express világítása a teljes menet alatt ég. Riverside-ban leáll a motorhang, visszaindulás előtt újra felpörög a motor, majd bemondás és rövid kürtjel hallatszik. A mozdony funkcióinál a Binding oszlop három pontjával rendeld hozzá a szerepeket. A példában Lights = F0, Engine sound = F1 és Short horn = F2. A saját dekódered kiosztását kövesd. Ha az új mozdonyon például hiányzik a Short horn kötése, a szerkesztő megjelöli a sort. Mentéskor a kötés megmarad. Indításkor a Hub egyszer figyelmeztet a hiányzó azonosítókra. A kürt kimarad, a beállított utólagos várakozás és a többi művelet megmarad. A következő indítás előtt a mozdony funkcióinál pótolhatod a kötést. Ha a Short horn egyszerre F2 és F5 funkcióhoz tartozik, a Hub egyiket sem kapcsolja. A központ által nem támogatott funkciószámnál is csak figyelmeztet és kihagyja az érintett műveletet. A kötés neve a közös listában egyedi, de ugyanazt a kötést egy eseményben többször is használhatod. Két kürtjelhez rendeld a Short horn szerepet egyetlen funkcióhoz, majd adj hozzá két Impulzus sort ugyanazon az eseményfülön. Az első sor Utána vár mezőjébe írj például 300 ms-ot a két kürtjel közötti szünethez.

## 2. Kapcsold be a világítást és a motorhangot

Nyisd meg a Regional Express feladatot, majd az Események és műveletek → Menet indítása fület. Kattints kétszer a Művelet hozzáadása gombra. Mindkét sorban válaszd a Be műveletet. Az első sor legyen Lights, a második Engine sound. A második sor Utána vár mezőjébe írj 15000-et. Ez a két lépés egyszer fut le, akkor is, ha a vonat több kört tesz meg.

![A sorok felülről lefelé futnak. A pontozott fogantyúval vagy a nyilakkal módosíthatod a sorrendet. A füleken a kész példa műveletszámai látszanak.](images/station-shuttle-startfn.png)

## 3. Csak Riverside-ban állítsd le a motorhangot

A Megérkezés fülön adj hozzá egy sort. Helyszínnek válaszd Riverside-ot, a funkció legyen Engine sound, a művelet Ki. A vonat megáll, kikapcsolja a motorhangot, majd elkezdődik a 20 másodperces állomási várakozás. Junction 15 másodperces megállójában így tovább jár a motor.

![A Minden alkalommal beállítás a köztes megállásokra is vonatkozna.](images/station-shuttle-arrival.png)

## 4. Indítsd újra a motort, majd játssz le egy bemondást

Az Indulás előkészítése fülön mindkét sor helyszíne Riverside legyen. Először állítsd az Engine sound funkciót Be értékre, utána várj 15000 ms-ot. A Hang lejátszása gombbal adj hozzá egy sort. A mappa ikonnal válaszd ki a saját hangfájlodat a Hub tárhelyéről. Jelöld be a Várja meg a hang végét opciót, majd állíts be további 1000 ms várakozást.

![Az előkészítéshez le kell telnie az állomási várakozásnak, és a Hubnak le kell foglalnia az utat a következő megállóig. Foglalt út esetén a bemondás is vár.](images/station-shuttle-prepare.png)

## 5. Indulás előtt adj rövid kürtjelet

A Közvetlenül indulás előtt fülön válaszd a Minden alkalommal helyszínt, a Short horn funkciót és az Impulzus műveletet. Az impulzus legyen 500 ms, az utána következő várakozás 0 ms. A Hub fél másodperc után kikapcsolja a kürtöt, majd ismét ellenőrzi az indulás feltételeit. Ha csak szünetet szeretnél két sor közé, adj hozzá önálló késleltetést.

![A kürt Junctionból induláskor is megszólal. Ha csak a visszainduláskor kéred, helyszínnek válaszd Riverside-ot.](images/station-shuttle-horn.png)

## 6. Válaszd ki, mi történjen menet közben

Az Elindult esemény az indulási parancs után fut. A VIA-áthaladás akkor fut, ha a vonat megállás nélkül halad át a kijelölt VIA-ponton. A példában Junction megálló, ezért ott a Megérkezés érvényes. Áthaladás kipróbálásához az Útvonal és várakozások fülön válts áthaladásra. A 0 másodperces fix várakozás is megállást jelent. Menet közbeni késleltetéssel a következő műveletet időzíted, a vonat közben továbbhalad.

## 7. Kapcsold ki a funkciókat a menet végén

A Menet befejezése fülön állítsd először az Engine sound, majd a Lights funkciót Ki értékre. Mentsd a feladatot. Indítsd el Centralból, majd az első odaúton kattints a kék zászlóra. A vonat visszatér Centralba, és mindkét funkció kikapcsol. Ismétléskor a köztes körök végén a világítás égve marad. A Stop és az Abort megszakítja a menetet, ilyenkor a befejező műveletek elmaradnak.

![A Megérkezés minden kiválasztott megállásnál lefut. A Menet befejezése csak egyszer, a teljes feladat szabályos lezárásakor.](images/station-shuttle-endfn.png)

## 8. Ellenőrizd az időzítést és a hangot

Riverside-ban 4 másodperces bemondással legalább 40,5 másodperc telik el az indulásig. A 20 másodperces megálláshoz 15 másodperc motorindítás, 4 másodperc bemondás, 1 másodperc szünet és fél másodperc kürtjel adódik. Ha az út foglalt, a várakozás hosszabb. A Feladatkezelőben nézd meg, mire vár a vonat. A lejátszás gomb helyi előhallgatást ad. Az automatikus hanghoz kattints a pályaablak alsó állapotsorában a hangszóróra azon az eszközön, amelyen a bemondást hallani szeretnéd. A zöld ikon aktív lejátszót jelez. Hagyd nyitva a lapot. Ha nincs aktív lejátszó, a Hub figyelmeztet, kihagyja a hangot, és a beállított utólagos várakozás után folytatja a menetet. Ha a kiválasztott fájl hiányzik, a figyelmeztetésben láthatod a fájl nevét. A Hub a következő lejátszáskor ismét ellenőrzi a fájlt.

## Futó menet beállításainak megtekintése

A menet kártyáján a ceruza helyén megjelenő szem ikonra kattints. Ez várakozás és a menet befejezése közben is működik. A Route & waits fülön ellenőrizheted a két állomás várakozási idejét és az oda- és visszaút VIA-pontjait. Az Events & actions fülön megnézheted az eseményeket. A Read only jelzés mellett nem módosíthatsz és nem menthetsz. A Close csak az ablakot zárja be. Ha szerkeszteni szeretnél, a menet vége után nyisd meg újra a ceruzával.

![A Coast shuttle mindkét állomáson 3 másodperces várakozásra van beállítva. A menet a megtekintés alatt folytatódik.](images/station-view.png)

# Útvonalak és vonatkövetés

A pályarajz a lehetséges kapcsolatokat mutatja. Az érzékelő jelzi a foglaltságot. A vonatkövetés dönti el, melyik mozdonyhoz tartozhat a jelzés.

## Routes → Preview

Mentés után nyisd meg az Automation → Routes ablakot. Szűrj az induló és célblokkra. Ellenőrizd a köztes blokkokat és az irányt. Ha módosult a pálya és hiányzik a kapcsolat, ellenőrizd az illesztéseket és az irányjelölőt, majd használd a Regenerate gombot. Az előnézethez a Preview gombot válaszd. A TEST tényleges beavatkozást indíthat.

![A1 → C1 több úton is elérhető. A Block path oszlopban keresd a kívánt változatot.](images/help-routes.png)

## Az előnézet olvasása

Kövesd balról jobbra a blokkok, szakaszok és váltók sorrendjét. Kattints egy elemre a hozzá tartozó érzékelők és események megtekintéséhez. Precíziós módban a blokkra kattintva a megállási célt is ellenőrizheted.

![A nyilak a bejárási sorrendet mutatják.](images/help-path.png)

## Tracking · Hol van a mozdony?

Kezelő módban kattints az induló blokkra és rendeld hozzá a ténylegesen ott álló mozdonyt. Automation → Tracking alatt ellenőrizd az ACTIVE és GRAPH READY jelzést. Nézd meg a blokkot, az utolsó érzékelőt és a naplót. Ha több mozdony is szóba jöhet, a Hub nem találgat. Ellenőrizd a váltók tényleges állását és az A vég tájolását.

![Mindkét mozdony helye biztos (CERTAIN), bár egyikhez sem érkezett RailCom-címjelentés (UNVERIFIED).](images/help-tracking.png)

## Mit tud a követés RailCom nélkül?

A foglaltságérzékelő jelzi, hogy valami van a szakaszon. A pontérzékelő csak az áthaladás pillanatában jelez. Egyik jelből sem derül ki a mozdony címe. A Hub az induló blokkhoz rendelt mozdonyból, a mentett pályakapcsolatokból, a váltóállásokból és a menetirányból következtet arra, melyik vonat érhette el az érzékelőt. Ha egy várt jel kimarad, a korábbi blokk maradhat a táblázatban. Ellenőrizd a vonat tényleges helyét és a követési naplót.

## Miért térhet el a Blokk és a RailCom pozíció?

A Blokk a követés szerinti aktuális blokk. A RailCom pozíció megmutatja, melyik vevő jelenti éppen a mozdony DCC-címét. A példában a 8-as mozdony utolsó ismert blokkja B1, de a címét már az S6.2 szakasz 12-es érzékelője látja. Így két blokk között is azonosíthatod a mozdonyt, és hamarabb észreveheted, ha másik vonat érkezett. Több jelentésnél minden érintett érzékelőt látsz. Ha nincs ismert név, csak a szenzorszám jelenik meg. A gondolatjel azt jelenti, hogy nincs aktuális címjelentés. Ettől a szakasz még lehet foglalt.

## Mit mutat a sebesség a RailCom-pozíció alatt?

A Követett mozdonyok táblázatban a RailCom pozíció oszlop második sorában a dekóder által legutóbb jelentett sebesség látható km/h-ban. A Hub a DCC-cím alapján párosítja az adatot a mozdonnyal. A kijelzés akkor is működik, ha a LocoPanelen kikapcsoltad a RailCom-adatokat.

![A #3 megállást jelentett (0 km/h), a #8 pedig 50 km/h-t. A friss érték türkiz. A #5 utolsó jelentése (22 km/h) tíz másodperc után szürkére váltott. A #12 címét a vevő megerősítette, de sebességadat nem érkezett, ezért üres a második sor.](images/help-tracking-position.png)

## Mikor zöld a VERIFIED?

A Verification mindig a Blokk oszlopban látható blokk saját RailCom-érzékelőjét ellenőrzi. Az első jelzésnél, blokk- vagy címváltozáskor a PENDING két másodpercet ad a visszajelzéseknek. Ha pontosan egy cím látszik, az egyezés zöld VERIFIED, az eltérés piros MISMATCH. UNVERIFIED jelenik meg, ha a blokkhoz nincs beállítva RailCom, vagy a vevő nulla vagy több címet jelent. DISABLED esetén a követés inaktív. Egy köztes vevő jelzése önmagában nem igazolja a blokkot, és nem írja át a hozzárendelést.

## Mit jelent az F, az R és a kérdőjel?

A Loco oszlopban az F és az R a mozdony két tájolását jelöli a vevőhöz képest. A mozdony tolatáskor is ugyanúgy állhat a sínen, ezért irányváltáskor a betű változatlan maradhat. A ? azt jelzi, hogy a cím megvan, de a tájolás hiányzik vagy a vevők ellentmondanak egymásnak. Címjelentés nélkül nincs jelvény. A Debug → RailCom live sensors nézetben ellenőrizd a címet és a tájolást. D0 üzeneteknél a Hub irányérzékelési beállítása egyezzen a vevőével.

## Ismeretlen RailCom-adatok a Debugban

Nyisd meg a Debug → RailCom fület. Az itt beérkező, még nem értelmezett DYN-jelentéseknél a Hub legfeljebb 20 cím és DYN-sorszám párosához mutatja a legutóbbi értéket és a vétel idejét. A LocoPanel ezeket elrejti. A DYN 7 hibaarány csak 0 és 100 között érvényes. A 255-öt a Hub figyelmen kívül hagyja, így az utolsó érvényes érték megmarad.

![Példa a nyers adatra. A #4 a cím, az 5 a DYN-sorszám, a 22 az érték. A sor végén a vétel ideje látható.](images/railcom-debug.png)

## Hogyan keresd meg az eltérés okát?

A Következő blokk előrejelzés. Az Aktív szenzorok és a Szakaszrészek az adott mozdonyhoz társított jelzéseket mutatják. Az Utolsó szenzor a legutóbbi találat, a Path gombbal visszanézheted a sorrendet. A Confidence a követés bizonyosságát jelzi. CERTAIN esetén a blokk ismert, LIKELY esetén a jel illik az útvonalhoz, AMBIGUOUS esetén több mozdony is szóba jöhet. Ez külön értékelés a RailCom-ellenőrzéstől. MISMATCH esetén vesd össze a tényleges mozdony címét, a blokkhoz rendelést és az érzékelő számát.

## Mit foglalt le a Hub?

A jobb oldali vágólapikonnal nyisd meg a Feladatkezelőt. A cím melletti szám az aktív menetek száma. A 12-es Szergej célja C1, de a Dispatcher eddig csak az A1 → B1 szakaszra adott engedélyt. Egyetlen útvonalfoglaláshoz (Reservations) három váltózár (Locks) tartozik. A SwitchMan felsorolja a 20-as, 21-es és 25-ös váltót. A kártyán zöld az aktuális blokk, mellette a következő látszik.

![Az SR szekvenciális menetet jelöl. A vonat halad, a következő várt jel az S6.2, ezért a Várakozók számlálója 0. Az első zászló a következő biztonságos blokknál, a második a ciklus végén fejezi be a menetet.](images/seq-tasks.png)

## Egyetlen menet vagy az összes leállítása

A Feladatkezelő fejlécében az Összes leállítása (Stop All) minden aktív mozgást és szekvenciát leállít. Az Összes abortálása (Abort All) ezenfelül egyszer vészleállítást kér a központtól. Ha csak egy menetet szeretnél leállítani, a saját kártyáján nyomd meg a négyzetet. A piros X megszakítja a menetet, és a többi vonatra is ható vészleállítást kér.

![Tervezett megálláskor az aktuális blokk narancssárgára vált. A Szergej C1-ben áll, az előírt várakozás 10 másodperc. Az okot a „Mire vár a vonat?” részben is látod.](images/seq-abort-task.png)

## Dispatcher és SwitchMan

Az A1 → B1 → C1 menetben a zöld vonal a tervezett utat jelzi, az élénk lime a lefoglalt részt. A Dispatcher szakaszonként engedélyezi a haladást. A SwitchMan sorában a váltószám mellett a foglaló mozdony vagy kliens és a szakasz látszik. A színezés a foglalást mutatja, a fizikai foglaltságot külön ellenőrizd.

![A szimulált menet A1-ből B1-en át C1-be tart. A kétféle zöld a lefoglalt és a tervezett utat különíti el.](images/seq-map.png)

A borostyánszínű, pulzáló keret a következő lefoglalt célblokkot jelöli. A benne látható mozdonykép előnézet. A sárgászöld nyíl menet közben villog, a sárga álló mozdonyt jelez. Patthelyzetben mindkét mozdony vár, ezért a nyilak sárgák. Piros nyíl akkor jelenik meg, ha a mozdony áll és a menet hibaállapotba került.

Válassz helyzetet, majd lépj a Tovább gombbal, vagy indítsd el a lejátszást. A Közös váltó példában figyeld B1-et. Először üres, de már lefoglalták, utána Bobó áll benne. Szergej mindkét esetben vár. A Patthelyzet utolsó lépései egy lehetséges kezelői megoldást mutatnak.

## Figyelem · Running, de a sebesség nulla

A Feladatkezelő → Forgalomirányítás → Mire vár a vonat? sorában keresd a várt szakaszt. Ha a vonat két érzékelőn áll, a Stop után is maradhat foglaltság. Ellenőrizd a teljes szerelvényt és a másik menetet. Ne oldd fel vaktában a váltózárakat. Két egymásra váró vonatnál előbb döntsd el, melyiknek van szabad menekülőútja.

Mikor alakulhat ki patthelyzet? Kézzel indított és menetrend szerinti meneteknél is előfordulhat, hogy két vonat egymás blokkjára vár. A példában Szergej csak akkor mehet tovább B1-ből, ha Bobó elhagyja A1-et. Bobó viszont éppen B1-be szeretne bejutni.

A menetrend összehangolása a te feladatod. A Hub induláskor ellenőrzi az induló blokkot, de nem szimulálja előre az összes kört. Egy Flow-művelet, egy hosszabb váltóállítás vagy egy korábbi várakozás miatt a következő körben már másik vonat érhet előbb B1-hez. Próbáld ki a menetrendet több körön át, és hagyj szabadon egy kitérési lehetőséget, például C1-et.

## Melyik menetet válasszam?

A Mozgások panelen az Állomási fülön két állomás között közlekedő vonatot állíthatsz be. A Szekvenciális fülön te választod ki a pontos útvonalat. Egyetlen mentett menethez adj hozzá egy útvonalat, és hagyd kikapcsolva az Ingamenet és az Ismétlés kapcsolót. Ha csak egy célblokkig szeretnél eljutni mentés nélkül, használd a Quick Route funkciót. A korábbi Normál fül rejtve van. A mentett menetek és a rájuk hivatkozó menetrendi sorok megmaradtak.

![Az A1 → B1 → C1 menet egyetlen útvonalból áll. A vonat B1-en áthalad, C1-ben megáll, és ott befejezi a menetet.](images/help-move.png)

## E-STOP · Miért jelez B2, ha Bobót B1-be várjuk?

Bobó A1-ből B1 felé indul. A Hub a #20-as váltónak az egyenes állásra ad parancsot. Ha a váltó csúcssínje megszorul és kitérőben marad, Bobó B2 felé haladhat. Ilyenkor B1 érzékelője (#1002) helyett B2 érzékelője (#1003) jelez foglaltságot. A példában B2-be egyetlen menet sem vár vonatot, nincs ott nyilvántartott mozdony, és egy ismert szerelvény vége sem magyarázza a jelzést. A Hub ezért automatikus vészleállítást kér. Próbáld ki először a B1 · #1002 ON gombot, majd az Alaphelyzet után válaszd a B2 · #1003 ON gombot.

## Mit ellenőrizz a vészleállítás feloldása előtt?

A Nyugtázás után az E-STOP aktív marad. Nézd meg, hol áll Bobó és a teljes szerelvény, majd ellenőrizd a #20-as váltó csúcssínjeinek tényleges állását. Ha Bobó a helyes vágányon van, nézd meg, maradt-e kocsi B2-ben, és ellenőrizd, hogy a két érzékelő címét vagy bekötését nem cserélted-e fel. Csak akkor oldd fel a vészleállítást, ha az okot elhárítottad, és a Hubban látható foglaltságok és mozdonyhelyzetek egyeznek a terepasztalon látottakkal.

## Mit jelent az „Adatokra vár” jelzés?

Csatlakozáskor vagy a kapcsolat helyreállása után a Forgalomirányítás még várhat a Dispatcher útvonalfoglalásaira vagy a SwitchMan váltózáraira. Amíg valamelyik adat hiányzik, a helyén gondolatjel (—) áll. Az „Adatokra vár” jelzés eltűnik, amint mindkét adat megérkezett. Ha tartósan látszik, ellenőrizd a kapcsolatot a Hubbal.

![A képen még mindkét érték ismeretlen. Ha az Útvonalfoglalások vagy a Váltózárak alatt 0 áll, az adott szolgáltatás már jelezte, hogy nincs ilyen foglalás vagy zár. A vágányok foglaltságát külön ellenőrizd.](images/taskman-awaiting.png)

## Miért látszik a mozdony egy lezárt vágányon is?

Az 5-ös mozdony D1-ben áll. Ha kézzel elindítod a jelzett irányba, a V2 és a V3 jelenlegi állása mellett a lezárt A1-be jutna. A vágányzár kizárja A1-et az automatikus útvonalfoglalásból, kézi vezetéskor viszont a vonatot neked kell megállítanod. Indulás előtt ellenőrizd a váltók tényleges állását és a szabad utat. Betöltéskor a Hub visszaállíthatja a mentett váltórajzot. A követés csak akkor számol az adott váltóval, ha a Hub azóta állításból vagy visszajelzésből ismeri az állását. Az előnézet hiánya sem garantál szabad utat.

![A piros D1 az 5-ös mozdony helye. A1-en a piros sraffozás és a két piros tábla a vágányzárat jelzi. A szaggatott sárga keretben látható mozdony csak előnézet, A1-et a Hub nem foglalta le.](images/turnout-preview.png)

## Vágányzár · Hogyan zárd le az A1 blokkot?

Karbantartás előtt ellenőrizd a terepasztalon, hogy a teljes szerelvény elhagyta A1-et. Kezelő módban kattints az A1 blokk téglalapjára, majd a piros lakatra (Vágány lezárása). Ha a blokkhoz mozdony tartozik, vagy egy menet már lefoglalta a vágányt, várd meg, amíg felszabadul.

![A piros lakatot a blokk felugró menüjében találod. A képen A1 még szabad.](images/closure-menu.png)

## A lezárás megerősítése

Az indok megadása nem kötelező. Írd be például, hogy „Vágánykarbantartás”, majd kattints a Vágány lezárása gombra. A Hub a munkaterületen tárolja a zárat, ezért újraindítás után is érvényben marad. A lezárt blokkot automatikus és félautomata menet sem használhatja. Kézi vezetéskor neked kell megállítanod a vonatot.

![Ha a Hub elutasítja a lezárást, ellenőrizd a foglalásokat és az érzékelő címét. Foglaltságérzékelésnél a Hubnak szabad jelzés kell. Reedrelénél az impulzusok közötti csendből nem lehet megállapítani, hogy üres-e a vágány.](images/closure-close.png)

## Mi történik egy már futó szekvenciával?

Az A2 → D1 → A1 menet közben lezárod a még le nem foglalt A1-et. A vonat D1-ben vár, a szekvencia aktív marad. A kártyán a „Várakozás a vágányzár feloldására · A1” sor megmutatja, melyik blokk miatt áll. Ha nem szeretnéd, hogy a vonat a feloldás után továbbinduljon, előbb állítsd le a menetet a négyzet alakú Stop gombbal.

![A narancssárga D1 az aktuális blokk. A várakozás oka a lezárt A1. A szekvenciát nem kell újra elindítani.](images/closure-wait.png)

## Hogyan ismered fel a vágányzárat?

A piros sraffozás és a blokk két végén látható piros táblák jelzik a zárat. Ha rámutatsz a blokkra, az indokot is elolvashatod. Ha a lezárt vágány érzékelője jelez, a Hub piros figyelmeztetést küld. Ellenőrizd a vágányt és a vonatok helyét. A figyelmeztetés önmagában nem állítja meg a vonatot.

![Kezelő módban kattints újra A1-re. A türkiz nyitott lakattal megnyithatod a feloldás ablakát. A zár ekkor még érvényben van.](images/closure-menu-open.png)

## Vágányzár feloldása

Csak akkor oldd fel a zárat, ha befejezted a munkát, eltávolítottad a szerszámokat, és a vágány szabad. Ellenőrizd a blokk nevét és az indokot, majd kattints a Vágányzár feloldása gombra. A várakozó szekvencia újra ellenőrzi az útvonalat. Ha minden feltétel teljesül, a vonat automatikusan továbbindulhat.

![A feloldás után a vonat akár azonnal elindulhat. Ha még dolgozol a pályán, válaszd a Mégse gombot.](images/closure-reopen.png)

## Menet blokkhoz · Miért nincs megerősítve a mozdony helye?

„A mozdony pozíciója nincs megerősítve.” A Hub ismeri a mozdonyhoz rendelt blokkot, de a követés még bizonytalan, ezért a menet nem indult el. A LIKELY azt jelentheti, hogy a vonat már elért egy köztes érzékelőt, de a várt blokkjel még hiányzik. Az AMBIGUOUS azt jelzi, hogy több mozdony vagy útvonal is magyarázhatja a jelzést.

![Ha a vonat még két blokk között van, várd meg a tényleges megérkezését. A Követés alaphelyzet gombot csak az álló vonatok helyének ellenőrzése után használd.](images/tracking-unconfirmed.png)

## Követés alaphelyzet · Mikor és hogyan használd?

Állíts le minden vonatot, és ellenőrizd, hogy nincs aktív vagy várakozó menet. Nyisd meg az Automatizálás → Követés fület. A Követett mozdonyok táblázatban minden mozdony blokkját vesd össze a tényleges helyével és az érzékelők jelzéseivel. A hibás hozzárendelést előbb javítsd a pályarajzon. Ha minden hozzárendelés helyes, de a bizonytalanság megmaradt, kattints a narancssárga Követés alaphelyzet gombra. A gomb csak aktív követésnél használható.

![Az 5-ös mozdony sorában D1 mellett LIKELY látszik. A jobb felső Reset tracking gomb az összes mozdonyra hat. A mellette lévő Clear csak a naplót törli.](images/tracking-reset.png)

## Mit ellenőrizz az alaphelyzetbe állítás után?

A Hub törli a korábbi követési állapotokat és a követéshez megjegyzett útvonalakat, majd a meglévő blokk-hozzárendelésekből újraépíti a követést. A mozdonyok helyét nem méri újra. Ellenőrizd az AKTÍV és a GRÁF KÉSZ jelzést, a helyes blokkot és a zöld CERTAIN értéket a Confidence oszlopban. Ezután indítsd újra kézzel a Menet blokkhoz műveletet. Ha a hiba visszatér, nézd át a Követési naplót, az érzékelők sorrendjét és a váltók tényleges állását.

![Az 5-ös mozdony D1-ben már CERTAIN. A Verification oszlopban az UNVERIFIED a RailCom-azonosításra vonatkozik. A követés RailCom nélkül is lehet CERTAIN.](images/tracking-certain.png)

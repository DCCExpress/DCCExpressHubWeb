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

![A rajzon két vonat áll. A foglaltság és a mozdony azonosítása két külön ellenőrzés.](images/help-tracking.png)

## Mit foglalt le a Hub?

A jobb oldali vágólapikon nyitja meg a TaskMan panelt. A példában A1-től C1-ig tart az első útvonal, de a Dispatcher még csak A1 és B1 között adott engedélyt a 12-es mozdonynak. A SwitchMan szerint a 20-as, 21-es és 25-ös váltót ez a vonat használja. A Waiting for S6.2 a következő várt visszajelzést jelöli, ezért önmagában még nem jelent elakadást.

![A forgalmi panelen egy engedély és három váltózár látszik. Az SR itt a szekvenciális menetet jelöli.](images/seq-tasks.png)

## Dispatcher és SwitchMan

Az A1 → B1 → C1 menetben a zöld vonal a tervezett utat jelzi, az élénk lime a lefoglalt részt. A Dispatcher szakaszonként engedélyezi a haladást. A SwitchMan sorában a váltószám mellett a foglaló mozdony vagy kliens és a szakasz látszik. A színezés a foglalást mutatja, a fizikai foglaltságot külön ellenőrizd.

![A szimulált menet A1-ből B1-en át C1-be tart. A kétféle zöld a lefoglalt és a tervezett utat különíti el.](images/seq-map.png)

A borostyánszínű, pulzáló keret a következő lefoglalt célblokkot jelöli. A benne látható mozdonykép előnézet. A sárgászöld nyíl menet közben villog, a sárga álló mozdonyt jelez. Patthelyzetben mindkét mozdony vár, ezért a nyilak sárgák. Piros nyíl akkor jelenik meg, ha a mozdony áll és a menet hibaállapotba került.

Válassz helyzetet, majd lépj a Tovább gombbal, vagy indítsd el a lejátszást. A Közös váltó példában figyeld B1-et. Először üres, de már lefoglalták, utána Bobó áll benne. Szergej mindkét esetben vár. A Patthelyzet utolsó lépései egy lehetséges kezelői megoldást mutatnak.

## Figyelem · Running, de a sebesség nulla

A TaskMan → Traffic control → Why waiting? sorában keresd a várt szakaszt. Ha a vonat két érzékelőn áll, a Resume után is maradhat foglaltság. Ellenőrizd a teljes szerelvényt és a másik menetet. Ne oldd fel vaktában a váltózárakat. Két egymásra váró vonatnál előbb döntsd el, melyiknek van szabad menekülőútja.

Mikor alakulhat ki patthelyzet? Kézzel indított és menetrend szerinti meneteknél is előfordulhat, hogy két vonat egymás blokkjára vár. A példában Szergej csak akkor mehet tovább B1-ből, ha Bobó elhagyja A1-et. Bobó viszont éppen B1-be szeretne bejutni.

A menetrend összehangolása a te feladatod. A Hub induláskor ellenőrzi az induló blokkot, de nem szimulálja előre az összes kört. Egy Flow-művelet, egy hosszabb váltóállítás vagy egy korábbi várakozás miatt a következő körben már másik vonat érhet előbb B1-hez. Próbáld ki a menetrendet több körön át, és hagyj szabadon egy kitérési lehetőséget, például C1-et.

## Movement · Kivezetésre kerül

A Movements panel Movement fülén még elérhetők a mentett egyszeri menetek. Ezt a fület kivezetjük. Egy célhoz már most használhatod a félautomata Quick Route funkciót. Kattints a pályán a mozdonyra, az útvonalikonra, majd a kívánt célblokkra. Ha a pontos útvonalat is te választanád ki, a Sequential fülön akár egyetlen útvonalat is menthetsz.

![A régi Movement kártya. A Sequential fül megmarad.](images/help-move.png)

## Station Routes · Kivezetésre kerül

Az állomások közötti külön fület is kivezetjük. Például ha C1 és C2 ugyanazon állomás két vágánya, Quick Route módban közvetlenül kattints a kiválasztott vágány blokkjára. Itt te döntesz a célvágányról. A régi Station Routes automatikus vágányválasztását ne várd a Quick Route-tól.

![A régi állomási kapcsolat. Az új menet indítását a Quick Route fejezet mutatja be.](images/help-station.png)

## E-STOP · Miért jelez B2, ha Bobót B1-be várjuk?

Bobó A1-ből B1 felé indul. A Hub a #20-as váltónak az egyenes állásra ad parancsot. Ha a váltó csúcssínje megszorul és kitérőben marad, Bobó B2 felé haladhat. Ilyenkor B1 érzékelője (#1002) helyett B2 érzékelője (#1003) jelez foglaltságot. A példában B2-be egyetlen menet sem vár vonatot, nincs ott nyilvántartott mozdony, és egy ismert szerelvény vége sem magyarázza a jelzést. A Hub ezért automatikus vészleállítást kér. Próbáld ki először a B1 · #1002 ON gombot, majd az Alaphelyzet után válaszd a B2 · #1003 ON gombot.

## Mit ellenőrizz a vészleállítás feloldása előtt?

A Nyugtázás után az E-STOP aktív marad. Nézd meg, hol áll Bobó és a teljes szerelvény, majd ellenőrizd a #20-as váltó csúcssínjeinek tényleges állását. Ha Bobó a helyes vágányon van, nézd meg, maradt-e kocsi B2-ben, és ellenőrizd, hogy a két érzékelő címét vagy bekötését nem cserélted-e fel. Csak akkor oldd fel a vészleállítást, ha az okot elhárítottad, és a Hubban látható foglaltságok és mozdonyhelyzetek egyeznek a terepasztalon látottakkal.

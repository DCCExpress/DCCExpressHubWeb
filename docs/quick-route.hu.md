# Quick Route – Félautomata menet

Te választod ki a célblokkot. A Quick Route automatikusan keres hozzá szabad útvonalat, kezeli a váltókat, és megállítja a vonatot a célban.

## 1. Válaszd ki a mozdonyt

Kezelő módban kattints a blokkban álló mozdonyra, majd a felugró menüben válaszd a két pontot összekötő kanyargós vonallal jelölt útvonalikont.

![A 12-es mozdony menüjében balról a harmadik gomb az útvonalikon.](images/quick-route-start.png)

## 2. Kattints a célblokkra

A sárga keret az induló blokkot jelöli. A zöld keretes blokkok közül választhatsz célt. A kattintással már kéred a menet indítását. Ha mégsem indulnál, kattints a pályarajz üres részére.

![A 12-es mozdony a bal felső blokkból indulhat. Középen két, jobb oldalon négy cél választható.](images/quick-route-targets.png)

## 3. Kövesd a menetet

A zöld keret még nem jelent lefoglalt útvonalat. A Hub szakaszonként ellenőrzi, hogy szabad-e az út, és lefoglalja, majd beállítja a szükséges váltókat. Ha a következő szakasz foglalt, a vonat vár. Amikor szabad az út, a vonat a mozdonyhoz beállított utazósebességgel (Cruising Speed) halad, majd megáll a célblokkban.

![A szimulációban a cél C1. A B1-ig vezető élénkzöld rész már le van foglalva, a folytatás zölddel jelzi a tervet.](images/qr-drive.png)

## 4. Miért vár a vonat?

A jobb oldali vágólapikonra kattintva nyisd meg a TaskMan panelt. A QR jelzi a félautomata menetet. A képen a 12-es mozdony célja C1, de egyelőre csak A1 és B1 között kapott engedélyt. A SwitchMan megmutatja, ki foglalja a váltókat. A Why waiting? sorban az S6.2 visszajelzést várja a Hub.

![Ha a vonat már áthaladt a jelzett szakaszon és az üzenet marad, ellenőrizd az érzékelőt és a tényleges váltóállást.](images/qr-status.png)

## 5. Melyik útvonalat választja a Quick Route?

A1-ből C1-be B1-en és B2-n át is eljuthatsz. Ha B1 foglalt, de a B2 felé vezető út szabad és használható, a Hub B2 felé küldi a vonatot. Ha egyik út sem teljesen szabad, az első jelöltet adja át az indítási ellenőrzésnek. A vonat csak az engedélyezett szakaszon haladhat, így akár már induláskor várnia kell.

## Hogyan dől el a sorrend?

A Hub a használható útvonalak közül a legkisebb pontszámút választja. Két szomszédos blokk közötti áthaladás 100 pont, minden előírt váltóállás további 1 pont. A példában mindkét út 202 pontos, mert két blokkátmenet és két váltóállás kell hozzá. Döntetlennél az Előre (Forward) megelőzi a Hátra (Reverse) irányt. Ha az irány is azonos, a jelöltek listájában előrébb álló út nyer.

## Mit ellenőriz a Hub a választás előtt?

A Hub ellenőrzi az induló mozdony helyét, a köztes blokkok és a célblokk foglaltságát, a szükséges érzékelők jelzéseit és az első szakasz foglalásait. Bekapcsolt precíziós fékezésnél annak feltételeit is vizsgálja. A Dispatcher menet közben minden szakasz előtt újra ellenőrzi, hogy szabad-e az út.

## Miért nyerhet a hosszabb út?

Pontszám = (blokkok száma − 1) × 100 + az előírt váltóállások száma. Az induló és a célblokkot is számold bele. Egy közvetlen út öt váltóállással 105 pontot kap, egy köztes blokkon át vezető út két váltóállással 202-t. Ha mindkettő szabad és használható, a 105 pontos út nyer akkor is, ha hosszabb. A már megfelelően álló váltó is beleszámít. A várható menetidő, a sínelemek száma és a fizikai távolság nem befolyásolja a pontszámot.

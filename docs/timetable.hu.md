# Menetrend és modellóra

A felső játékvezérlő ikon alatt válaszd a Timetable lehetőséget. A FastClock a modellidőt lépteti. A menetrend külön kapcsolóval indítja az esedékes feladatokat.

## Első indulás 08:15-kor

Leállított menetrendnél nyisd meg az Edit timetable ablakot. Válaszd az Add row → Exact time lehetőséget, és állítsd be a 08:15-öt. A From–To művelettel add hozzá az A1 → B1 → C1 útvonalat, engedélyezd a sort, majd mentsd el. A Hub 08:15-kor az A1-ben álló vonatnak adja a feladatot. Ha A1 üres, vagy nincs hozzá mozdony rendelve, ez az indulás kimarad. Ha Bobónak már ott kellene lennie, ellenőrizd a helyét, a hozzárendelést és a foglaltságjelzést.

![Az Every N minutes ismétlődik. A Current + Offset a menetrend indításától számít. Egy sor több feladatot is indíthat.](images/help-schedule.png)

## Indulhat egyszerre több vonat?

Igen, több vonat indulását is beállíthatod ugyanarra az időpontra. Ha két vonatnak ugyanaz a szakasz kell, az egyik megvárja, amíg a szakasz felszabadul és a Dispatcher engedélyezi a továbbhaladást. A példában Szergej 08:16-kor kapja meg az A2 → B1 → C2 feladatot. A2-ben vár, amíg Bobó megérkezik C1-be, és a Hub visszajelzést kap arról, hogy B1 szabad. A menetrend tervezésekor kerüld a patthelyzetet. Ha két vonat egymás blokkjára vár, egyik sem tud továbbhaladni. Hagyj szabadon egy kitérővágányt, vagy időzítsd későbbre az egyik indulást.

## Figyelem · A modellóra megállítása nem állítja meg a vonatokat!

A modellóra szüneteltetésekor a már elindított vonatok folytatják útjukat. Új időzített indulásra csak az óra újraindítása után kerülhet sor. Veszély esetén használd az E-STOP gombot.

![A képen a FastClock jár, miközben a menetrend áll.](images/help-clock.png)

## A menetrend indítása és befejezése

Kezdj 1× sebességgel. Ellenőrizd az induló blokk mozdonyát és a szabad utat, majd indítsd az órát és a menetrendet az időpont előtt. A panelváltás nem állítja le a menetrendet. A Finish után ellenőrizd a már futó feladatokat a TaskMan alatt.

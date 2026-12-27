# Menetrend és modellóra

A jobb oldali Játékok fülön nyisd meg a Játékválasztót, és válaszd a Menetrendet. Állítsd le a menetrendet, majd kattints a Menetrend szerkesztése gombra. Rögtön a táblázat nyílik meg. Egy sorhoz több műveletet is hozzáadhatsz. A From–To közvetlen útvonalat, a Sequential Movement mentett szekvenciát, a Szkript pedig egy mentett szkriptet indít.

## Első indulás 08:15-kor

Mindkét sor engedélyezett. Az első vonat 08:15-kor A1-ből, a második 08:16-kor A2-ből indulhat. Mindkét útvonal érinti B1-et.

![A két engedélyezett sorban az első vonat 08:15-kor A1-ből, a második 08:16-kor A2-ből indulhat. Mindkét útvonal érinti B1-et.](images/help-schedule.png)

## Indulhat egyszerre több vonat?

Igen, több vonat indulását is beállíthatod ugyanarra az időpontra. Ha két vonatnak ugyanaz a szakasz kell, az egyik megvárja, amíg a szakasz felszabadul és a Dispatcher engedélyezi a továbbhaladást. A példában Szergej 08:16-kor kapja meg az A2 → B1 → C2 feladatot. A2-ben vár, amíg Bobó megérkezik C1-be, és a Hub visszajelzést kap arról, hogy B1 szabad. A menetrend tervezésekor kerüld a patthelyzetet. Ha két vonat egymás blokkjára vár, egyik sem tud továbbhaladni. Hagyj szabadon egy kitérővágányt, vagy időzítsd későbbre az egyik indulást.

## Figyelem · A modellóra megállítása nem állítja meg a vonatokat!

A modellóra szüneteltetésekor a már elindított vonatok továbbhaladnak. A pontos időpontra és a percenkénti ismétlésre beállított indulások a modellórát követik. A Current + Offset a menetrend indításától eltelt valós időt méri, így megállított modellóra mellett is elindíthat egy vonatot. Veszély esetén használd az E-STOP gombot.

![A képen a FastClock jár, miközben a menetrend áll.](images/help-clock.png)

## A menetrend indítása és befejezése

Kezdj 1× sebességgel. Ellenőrizd az induló blokk mozdonyát és a szabad utat, majd indítsd az órát és a menetrendet az időpont előtt. A panelváltás nem állítja le a menetrendet. A Finish után ellenőrizd a már futó feladatokat a TaskMan alatt.

## Mi történik egy letiltott indulással?

A piros Indítás letiltva üzenet az érintett művelet alatt jelenik meg. A Hub ellenőrzi a From–To útvonalakat, a szekvenciákat és a korábban mentett Normál menetekre hivatkozó műveleteket is. Az időpont elérése nem írja felül a tiltást. Javítsd a jelzett útvonalat vagy címet, és ellenőrizd a következő indulást. A többi érvényes művelet elindulhat.

![Az ötpercenként ismétlődő C1 → A1 menet engedélyezett, de az A1 és a váltó címhibája miatt nem indulhat el.](images/timetable-start-locked.png)

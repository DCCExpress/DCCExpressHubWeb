# Az első vonat

Első célod, hogy egyetlen mozdony kis sebességgel elinduljon és megálljon. Ehhez elég a parancsközpont és a mozdony. Az automatikához később pályarajzra, visszajelzésre és ismert vonathelyzetre is szükség lesz.

## 1. Csatlakozz a parancsközponthoz

Indítsd el a Desktop alkalmazást. DCC-EX hálózati kapcsolathoz válaszd a TCP profilt, és add meg a központ IP-címét és portját. USB-n válaszd a Serial profilt és a megfelelő COM-portot. Z21 esetén a Z21 + R-BUS, LocoNet esetén a TCP vagy Serial kapcsolatot válaszd a használt csatlakozó szerint. Indítsd el a Hub szerverét.

## Figyelem · Mindkét kapcsolatot ellenőrizd

A WS Online csak a böngésző és a Hub közötti kapcsolatot jelzi. A központ állapotát külön ellenőrizd. Ha nincs kapcsolat, ellenőrizd az IP-címet és a portot, USB-n pedig zárd be a soros portot használó másik programot.

## 2. A mozdony felvétele · General

A Layout Panel tetején kattints a LOCOS gombra, majd balra a New locomotive gombra. A General fülön adj nevet a mozdonynak (Name), és írd be a dekóder jelenlegi DCC-címét (Address). Jelöld be az Active on layout négyzetet, majd kattints a Save gombra.

![A példában a Csörgő 2182 címe 10. A saját mozdonyod címét add meg. A többi füllel később foglalkozunk.](images/dlg-overview.png)

## 3. A mozdony kiválasztása a LocoPanelen

Zárd be a Locomotives ablakot a Close gombbal. A bal oldali vezérlőn válaszd ki az imént mentett mozdonyt a neve és a címe alapján.

![A név mellett a címet is ellenőrizd. A példában a Csörgő címe 10.](images/loco-choose.png)

## 4. Első kézi próba

Szabad, egyenes szakaszon, álló mozdonnyal kezdj. Ellenőrizd, hogy nincs aktív automatikus menet, a szabályzó nullán van és eléred az Emergency gombot. A POWER vezérlővel kapcsold be a pályatápot, ha ki van kapcsolva. Válassz irányt, óvatosan emeld a sebességet, majd nyomj Stopot. Várd meg a tényleges megállást.

## Figyelem · Ha másik mozdony indul

Vészhelyzetben használd az Emergency gombot. Újabb indítás előtt ellenőrizd, nincs-e két azonos dekódercím. Ha csak az irány téves, külön vizsgáld a kézi vezérlés irányát és a pályarajz tájolását.

## 5. Próbálj ki egy váltót

A következő gyakorlatban A1 felől először B1, majd B2 felé állítod a váltót. A Quick Route később következik, amikor már a blokkok és a visszajelzések is működnek.

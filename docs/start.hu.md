# Az első vonat

Első célod, hogy egyetlen mozdony kis sebességgel elinduljon és megálljon. Ehhez elég a parancsközpont és a mozdony. Az automatikához később pályarajzra, visszajelzésre és ismert vonathelyzetre is szükség lesz.

## 1. Csatlakozz a parancsközponthoz

Az indítóban a Command station mezőben válaszd ki a központ típusát és a csatlakozást. Hálózaton a központ saját IP-címét add meg. A DCC-EX jellemzően TCP 2560-at, a Roco Z21 és a fehér z21 UDP 21105-öt használ. USB-n a megfelelő soros portot válaszd. Az androidos indító hálózati kapcsolatokat kínál.

![A példában a YaMoRC YD7010 LAN-kapcsolatot és TT méretarányt választottuk. A 192.0.2.81 helyére a saját központod címét írd.](images/station-scale.png)

## Méretarány az egész terepasztalhoz

Az indító Méretarány (Model scale) mezőjében válaszd ki a terepasztal méretarányát, majd indítsd el a Hubot. Az alapérték H0 (1:87). TT esetén válaszd az 1:120, N esetén az 1:160 arányt. A beállítás a pálya összes mozdonyára és minden csatlakozó böngészőre érvényes.

## YaMoRC YD7010 · LAN

Ha eddig LocoNet TCP-t használtál, a központi mérésekhez válts a YaMoRC YD7010 · LocoNet TCP + Z21 profilra. Tartsd meg a működő IP-címet és a LocoNet-portot (általában 1234). A Hub ugyanerről a címről automatikusan lekéri a méréseket a Z21 UDP 21105 porton. A vezérlés és a visszajelzés LocoNeten marad.

![Terepasztal → jobb oldali fogaskerék. A kártya tetején a központ típusa látható. A sínfeszültség 16,9 V, a központ tápfeszültsége 18,1 V.](images/station-info.png)

## Mit mutat a villám a státuszsorban?

A sínfeszültség, az összes fővágányi áramfelvétel és a központ hőmérséklete az egész központra vonatkozik. A villám fölé húzva az egeret a tápfeszültséget is látod. A Hub a YD7010 által jelentett fővágányi áramot mutatja. Próbánk során a központ menet közben is küldött 0 mA-t. Az értékből nem állapítható meg egyetlen mozdony fogyasztása vagy az, hogy a pálya feszültségmentes-e. Ha néhány másodpercen át nincs friss mérés, a kijelzés eltűnik. Ettől a LocoNet-vezérlés tovább működhet.

![A 9 mA a központ mérése. Ebből nem állapítható meg egyetlen mozdony fogyasztása.](images/station-bar.png)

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

# Pályaszerkesztő lépésről lépésre

Az első rajzodhoz elég két blokk és a köztük lévő vágány. A blokk egy névvel ellátott pályaszakasz, ahol a Hub követni vagy megállítani tud egy vonatot. Az állomás több blokkot foghat össze.

## Biztonsági másolat

Meglévő pályán előbb exportáld a munkaterületet ZIP-be. A lefelé mutató nyíl exportál, a felfelé mutató ZIP-et importál. A lemez a pályát menti a szerverre. A környíl újratölti a pályát, ezért előbb mentsd a módosításaidat.

![Balról a ceruza, a kijelölés, a hozzáadás, a törlőmód, majd a nézet igazítása következik. Az oldalsó panelek a jobb szélen kapcsolhatók.](images/help-toolbar.png)

## A1 és B1 összekötése

Az E billentyűvel lépj szerkesztésbe. A + menü Railway elements lapjáról helyezz el két Block elemet, nevezd el őket A1-nek és B1-nek. A Straight elemek csatlakozó végei érjenek össze. A teljes pályán pontosan egy Direction elemmel add meg a referenciairányt. A zsákvágányt Track end zárja. A hibás irányt kijelölés után R-rel javíthatod.

![A Crossing vágánykeresztezés, a Level crossing közúti átjáró. Egyik sem helyettesíti a váltót.](images/help-picker.png)

## A blokk tulajdonságai

Kattints a blokkra. A Name legyen egyedi. A Length mezőbe a ténylegesen használható hosszt írd milliméterben. A Sensor address a visszajelző címe. Az állomás neve és a mozdony DCC-címe más adat. Ments Ctrl+S-sel, majd ellenőrizd a CHECK eredményét.

![A C2 blokk 400 mm hosszú, visszajelzője 1019. Ezek a példapálya adatai.](images/help-block.png)

## Rétegek és hibakeresés

Kattints üres területre. A Show block names és a Show occupancy address segít a címek ellenőrzésében. A Show segments megmutatja a vágányszakaszokat. Szakadásnál nagyíts rá a csatlakozásra. Az épületek, feliratok, City Economy kártyák és a rács külön elrejthetők. Az elrejtés nem törli az elemeket.

## Hol kapcsolhatók be a hibajelzések?

Kattints a pályarajz üres részére. A Terepasztal láthatósága (Layout visibility) panelen a Rács mutatása alatt találod a kiemelt Hibajelzések mutatása (Show layout warnings) sort. Alapból be van kapcsolva, a böngésző megjegyzi a választásodat. A kapcsoló a fő pályarajzon és a szekvenciális menetszerkesztő térképén is elrejti a háromszögeket. A CHECK és az útvonalak szöveges figyelmeztetései ilyenkor is működnek.

![A sárga háromszöges sorral az összes hibajelzést egyszerre kapcsolod. A blokknevek és a címek külön kapcsolhatók.](images/help-layers.png)

## Mit jelent a sárga háromszög?

Mutass a háromszögre az egérrel, majd jelöld ki az érintett elemet a pályaszerkesztőben. Váltónál a hiányzó hajtáscímet, jelzőnél és közúti átjárónál a kimeneti címet ellenőrizd. Az önálló érzékelőnek érvényes bemeneti cím kell. Sima sínelemhez csak akkor adj címet, ha tartozik hozzá foglaltságérzékelő.

![Alul balról az A1 blokk, a váltó és a kerek érzékelő kapott jelzést. Felül a jelzőnél van hiba, a B1 blokk érzékelője rendben van.](images/help-warnings.png)

## Hogyan javítsd az A1 blokkot?

Nyisd meg a CHECK jelentést. Az A1 foglaltságérzékelőjének címe hiányzik. A blokk tulajdonságainál add meg az A1-et figyelő sínelem vagy érzékelő címét. A háromszög akkor is megjelenik, ha a beírt címhez a pályán egyetlen ilyen elem sem tartozik. Javítás után a jel eltűnik. Mentsd a pályát, majd futtasd újra az ellenőrzést a Check again gombbal.

![A négy háromszögből a jelentés egy hibát és három figyelmeztetést mutat. Érvényes érzékelő nélkül az A1-ből induló vagy oda tartó automata menet nem indítható.](images/help-check.png)

## Mi van, ha a cím jó, mégsem jön jel?

A CHECK jelentésben az ON foglalt, az OFF szabad állapotot jelent. Az UNKNOWN azt jelzi, hogy még nincs érvényes visszajelzés. Ilyenkor a cím mellett nem jelenik meg külön sárga háromszög. Ellenőrizd a kapcsolatot és a visszajelzőt, majd friss adat érkezése után ismételd meg az ellenőrzést.

## Melyik menetet érinti a címhiba?

A sárga háromszög egy beállítási hibát jelöl. A CHECK jelentés Hibás mentett útvonalak részében keresd az Indítás letiltva (Start blocked) üzenetet. A Hub itt a hibás elem mellett az érintett mentett menetet és a rá hivatkozó menetrendi műveletet is megnevezi. A jelző hiányzó kimeneti címe önmagában figyelmeztetés. Az útvonalon kívüli címhiba sem tiltja le a kiválasztott menetet. A háromszögek elrejtése az indítási feltételeket nem módosítja.

![A C1 → A1 menetet és az ötpercenkénti indítást ugyanaz a két hiba érinti. A #228 a váltó azonosítója, a kimeneti címet a bekötés alapján add meg.](images/route-check-locked.png)

# Kézi vezetés egy váltóval

A1 felől két irányba indulhatsz. Egyenesen B1-re, kitérőben B2-re jutsz. Az első gyakorlatban a három név csak felirat. Te állítod a váltót, te adsz sebességet, és te állítod meg a vonatot.

## 1. Rajzold meg a két ágat

A Layout Panelen nyomj E-t. A + menüben válassz egyenes síneket (Straight), és illessz közéjük egy jobbos váltót (Right Turnout). Az alsó ághoz tegyél le egy 45°-ban elforgatott egyenest, majd egy ívet (Curve), végül vízszintes síneket. R-rel forgathatsz. Zárd le a három véget (Track end), és adj hozzá három feliratot (Label). Ha a kész demót használod, a Fit layout gombbal igazítsd a rajzot a vászonhoz.

![A1 → B1. A váltó fehér vonala egyenesen folytatódik a fehér pontnál.](images/help-fork1.png)

## 2. Add meg a váltó címét

Szerkesztés közben kattints az elágazásra. A jobb oldali panelen válaszd a Basic accessory kimenetet. Az Accessory address/id mezőbe a példában 1 kerül. Saját pályán a váltódekóder adott kimenetének címét használd. A Sensor address külön visszajelzésre szolgál, itt maradjon 0. Ments Ctrl+S-sel, majd E-vel lépj vissza kezelő módba.

![A példában az egyenes álláshoz (Closed) 1, a kitérőhöz (Opened) 0 tartozik. Mindkettő ugyanazt a kimenetet vezérli.](images/help-manual-address.png)

## 3. Válts B1 és B2 között

Álló vonattal, szabad váltón próbáld ki. Kattints a két ág találkozására. Figyeld meg a rövid fehér vonalat közvetlenül a pont mellett. Kattints újra az ellenkező álláshoz. Valódi pályán indulás előtt nézd meg a váltó tényleges állását is. Visszajelzés nélkül a rajz csak a parancsot mutatja.

![A1 → B2. A fehér vonal most ferdén lefelé indul. Ha a tulajdonságok jelennek meg, E-vel lépj ki a szerkesztésből.](images/help-fork2.png)

## 4. Indulj el és állj meg

A böngészős demóban ellenőrizd a DEMO jelzést és a POWER ON állapotot. Balra kattints a mozdony képére, válaszd ki a Bobót (#18), majd nulla sebességnél a Forward irányt. Nyomd meg az 5-ös gombot, figyeld a sebességmérőt, majd nyomj Stopot. Várd meg a nullát. A demóban a kezelőszerveket próbálod ki. A rajzon nincs mozgó vonat, automatikus útvonal-foglalás vagy célmegállás.

![Az 5-ös gomb 5%-os beállítást választ. A kijelző km/h-ban mutatja a sebességet, ezért a két szám eltérhet.](images/help-driving.png)

## Később · Három foglaltságérzékelő

Ha már a foglaltságot is látni szeretnéd, helyezz egy-egy Block elemet a három felirat alatti egyenesre. A váltó maradjon a blokkokon kívül. A második példában mindhárom blokk 600 mm hosszú, és mindegyikhez külön érzékelt szakasz tartozik.

![A szürke téglalapok a blokkok. A felirat önmagában nem érzékel vonatot.](images/help-manual-feedback.png)

## A blokk érzékelőcíme

Szerkesztésben kattints a szürke blokkra. Töltsd ki a Name, Length (mm) és Sensor address mezőket. Példánkban A1 → 1, B1 → 2, B2 → 3. A váltó 1-es kimenete és az A1 1-es bemenete két külön címkör. Saját pályán a mért hosszt és a Hubban látott visszajelzőcímet add meg. Mentés után egyenként ellenőrizd, hogy a jármű felhelyezésekor csak a megfelelő blokk jelez foglaltságot, levételkor pedig felszabadul.

![Az A1 blokk adatai a Track Block panelen. A címek és a hossz példaértékek.](images/help-manual-block.png)

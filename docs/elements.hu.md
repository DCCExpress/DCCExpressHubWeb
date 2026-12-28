# Elemek és tulajdonságaik

Szerkesztő módban kattints a + gombra, válassz elemet, majd kattints a helyére a pályán. A kijelölt elem beállításait a jobb oldali panelen találod. Az Útvonal gomb váltókat állít, az Automata gomb mentett meneteket indít. Egyetlen lámpához vagy más tartozékhoz a Kimeneti gombot válaszd.

![A Vasúti elemek teljes listája. Kisebb ablakban görgess le a zöld Automata gombig a jobb alsó sarokban.](images/elements-picker.png)

## Sínek és irányjelölő

Az egyenes, a sarok és az ív adja a vágány vonalát. A keresztezést két vágány találkozásához, a hidat egy másik szint ábrázolásához, a vágányvéget a csonkavágány lezárásához használd. A vasúti átjárónál külön állítható a sorompó és a fényjelzés. Az Irány elem zöld nyila a pálya viszonyítási irányát jelöli. Elhelyezés után ellenőrizd a csatlakozásokat az útvonal-előnézetben.

## Blokk és érzékelő

A Blokk jelöli azt a szakaszt, ahová a vonatot küldheted. Adj neki nevet, például A1, add meg a hosszát és rendeld hozzá a megfelelő visszajelzést. Egy külön Érzékelővel a bemenet állapotát is megjelenítheted a rajzon. Ha az érzékelőt az A1 mellé rajzolod, attól még nem lesz a blokkhoz rendelve. Ellenőrizd a címet a blokk tulajdonságainál is.

## Váltók

Balos, jobbos vagy Y-váltónál a rajzot a fizikai elágazás szerint válaszd ki. Az R billentyűvel forgasd a helyére. A T1 példában a kimenet típusa Basic accessory, a váltó dekódercíme 21. Az érzékelő címe külön bemenet. DCC-EX esetén ellenőrizd, hogy a központ váltóazonosítót, VPIN-t vagy tartozékcímet vár-e.

![A T1 egyenes állásához a 0, a kitérőhöz az 1 tartozik. Álló forgalom mellett próbáld ki mindkét állást. Ha a rajz fordítva jelzi a váltót, cseréld fel a két értéket.](images/elements-turnout.png)

A W / hármas váltónál és a két hajtású kettős váltónál mindkét hajtás címét add meg. Soronként kövesd a kis rajzot, és állítsd be a két kimenet értékét. Minden sort külön próbálj ki. Ha a kettős váltót egyetlen hajtás mozgatja, a Double Turnout (Single Drive) elemet válaszd.

![A T3 hajtásainak címe 23 és 24. A négy sor négy külön beállítás. Az egyik sor módosítása a többit nem változtatja meg.](images/elements-double.png)

## Jelzők

A Jelző elemnél először a lámpákat, a jelzésképeket és a hozzájuk tartozó kimeneti parancsokat állítsd be. Kezelő módban a jelzőre kattintva kézzel választhatsz jelzésképet. Ha a váltók és a foglaltság alapján szeretnéd vezérelni, kövesd a jelzőautomatika példáját. A vörös jelzés önmagában nem állítja meg a vonatot.

## Dekorációk és városok

A Dekorációk között fa, bokor, lámpa, állomásépület, váltóőrház és kerti ház található. A lámpánál válassz típust, címet és kapcsolási értékeket. Az állomásépület a rajz része. Az állomás vágányait a blokkok Station mezőjével csoportosítsd. A Városok fülön mezőgazdasági, ipari és energiatermelő várost, valamint külső terminált helyezhetsz el a fuvarjátékhoz.

## Útvonal gomb

Ha az A1 és B1 közötti utat gyakran állítod be kézzel, válaszd a Vasúti elemek → Útvonal elemet. Helyezd el a gombot, majd adj neki nevet. A Váltók hozzáadása után kattints a pályán a T1 és a T2 váltóra, végül a Kijelölés befejezése gombra. A listában a kis rajzokra kattintva állítsd be a kívánt vágányutat, majd mentsd a pályát.

![A példában T1 egyenes (C), T2 kitérő (T) állásban van. Az előnézet csak a tárolt állást módosítja. Az Útvonal tesztelése és a gomb kezelő módban való megnyomása ténylegesen átállíthatja a váltókat.](images/elements-route.png)

Ha már vannak generált útvonalak, a Kiválasztás gombbal keress rá az A1 → B1 irányra. Ellenőrizd a köztes blokkokat és a váltókat. A kiválasztott útvonal lecseréli a gomb váltólistáját. A másik gombhoz már rendelt útvonalak nem jelennek meg. A váltóállások kézi módosításával megszűnik a kapcsolat a generált útvonallal.

Tesztelés előtt állítsd meg a forgalmat, és ellenőrizd, hogy a váltók szabadok. A gomb a váltókat állítja. A vonatot külön kell elindítani. Ha a Hubra bíznád a vonat eljuttatását B1-be és a megállítást, válaszd a Quick Route funkciót.

## Automata gomb

Mentsd el és engedélyezd előre a kívánt meneteket. A + → Vasúti elemek fül alján válaszd az Automata elemet. Kattints a pályára, majd a jobb oldali Automatikus menetek panelen jelöld be az indítandó állomásközi és szekvenciális meneteket. Adj nevet a gombnak, például Morning, majd mentsd el a pályát.

![A Morning gomb a Regional Express és a Freight shuttle indítását kéri. A másik két menetet nem indítja el. Ha töröltél egy mentett menetet, vedd ki a pipát a hiányzó tétel mellől.](images/elements-automatic.png)

Kezelő módban a zöld gombbal kérheted a kijelölt menetek indítását. Legyen bekapcsolva a sínáram, és ellenőrizd a vonatok helyét. A Hub minden menetet külön ellenőriz. Ha az egyik nem indulhat, a másik már mozgásban lehet. A Feladatkezelőben ellenőrizd, melyik fut, és melyik várakozik.

![Balról jobbra a zöld indítógomb, az aktív kék zászló és a halványabb, inaktív zászló. A három pont feldolgozást jelez.](images/elements-modes.png)

A kék Utolsó ciklus zászló az összes futó vagy várakozó, ismétlődő állomásközi és szekvenciális menetet érinti. Ha valaki telefonról indította az Evening service ismétlődő menetet, az is befejezi az aktuális körét, pedig nincs bepipálva. Az állomásközi vonat még visszatér a kiinduló állomásra. A zászló nem állítja meg azonnal a vonatokat. Ha már csak egyszeri vagy befejeződő menetek aktívak, a zászló inaktív. Amikor mind befejeződtek, ismét indíthatsz.

## Kimeneti gomb

A peronvilágításhoz válaszd a Kimeneti gombot. Add meg a kimenet típusát és címét. A Basic tartozékparancs két értékkel dolgozik, az Extended kimenethez állapotkódot adhatsz meg, a DCC-EX VPIN pedig a központ adott kimenetét vezérli. A zöld tesztgombok valódi parancsot küldenek.

![A 31-es című világítást a Toggle minden kattintásra átkapcsolja. A Push időzített impulzust ad, a Momentary a gomb nyomva tartásáig aktív.](images/elements-output.png)

## Hanggomb, óra, felirat és vészleállítás

A Hanggombhoz válassz hangfájlt. Kezelő módban a gomb a megnyitott böngészőben játssza le, például egy kézi állomási bemondáshoz. A Fast Clock a modellidőt mutatja, a felirattal vágányt vagy gombcsoportot nevezhetsz el. Az Emergency Stop az egész pályára vészleállítást küld. Tervezett befejezéshez használd az Automata gomb kék zászlóját.

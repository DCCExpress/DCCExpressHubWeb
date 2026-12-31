# LocoPanel – Mozdonyvezérlés

A bal oldali panelen egy mozdony összes funkcióját vagy több mozdony kártyáját láthatod. A példában a 10-es című Csörgő 2182 világítását, motorhangját és kürtjét követjük végig a beállítástól a kezelőgombokig.

## 1. Válassz mozdonyt a képére kattintva

Nyisd meg a Layout Panelt. Kattints a bal felső mozdonyképre, majd válassz a listából. Ellenőrizd a nevet és a DCC-címet, különösen két hasonló mozdony esetén. Ha egy gép hiányzik, a felső LOCOS gombbal nyisd meg a Locomotives ablakot, és ellenőrizd az Active on layout jelölést.

![A kék keret a kiválasztott Csörgőt jelöli. A Szergej címe 12.](images/loco-choose.png)

## 2. A teljes vezérlő és a sarokikonok

A bal oldali fogaskerék a LocoPanel beállítások ablakot nyitja meg. A jobb oldali négy négyzettel válthatsz kártyanézetre. A képen az A a mozdony A végét jelöli. Ha megjelenik az Orientation sor, a Normal és Reversed a pályához viszonyított tájolást adja meg. Csak álló, szabad mozdonyon módosítsd.

![Felül a becsült km/h, alatta a távolság és az üzemóra. Az F0–F28 közül a kék F0 és F1 aktív.](images/loco-control.png)

## 3. Sebesség, irány és megállás

Kézi módban a csúszkával finoman állíthatsz sebességet. Az 5–100 gombok a beállított maximum százalékát kérik. Ha a maximum 80 DCC-fokozat, a 40-es gomb 32-es fokozatot kér. A Reverse és Forward menetirányt választ. Irányváltás előtt állj meg. A Stop a kiválasztott mozdony sebességét nullázza. Az Emergency a parancsközpont vészleállítását vezérli, így más vonatokat is érint.

## Automata és félautomata vezérlés

A LocoPanel és a mozdonykártya mozdonyonként vált nézetet. Szekvenciánál a kék Automata, Quick Route esetén a lila Félautomata jelzés jelenik meg. A csúszka, a százalékos sebességgombok és a kézi irányváltás helyén az aktív útvonalat és a menet állapotát látod. A Hub a beállított utazósebességgel vezeti a mozdonyt, és gondoskodik a fékezésről és a várakozásról. A sebességkijelző és a funkciógombok elérhetők maradnak.

![A 12-es Szergej a második útvonalon halad a 24-es DCC-fokozaton. Az F0 és az F1 aktív.](images/loco-auto-panel.png)

## Melyik mozdonyt vezethetem kézzel?

Mindig az adott kártya üzemmódját nézd. A képen a Szergej szekvenciát futtat, Bobó a kijelölt célblokk felé halad, a Csörgőt pedig kézzel vezetheted. A kártya kiválasztásakor a többi mozdony üzemmódja változatlan marad. Amikor a Hub lezárja a menetet és elengedi a mozdonyt, visszatérnek a kézi kezelőszervek.

![A három kártya felülről lefelé automata, félautomata és kézi üzemet mutat. Csak a Csörgőnél látszik a sebességcsúszka.](images/loco-auto-cards.png)

## A teljes menet leállítása

A sárga Állj (Stop) megállítja a kiválasztott mozdonyt, és megszakítja a teljes menetét. A TaskManban és a Mozgásoknál ugyanezt teszi a menet sorában a négyzet. Ha várakozás közben állítod le a menetet, a hátralévő szakaszok, az ingamenet visszaútja és az ismétlések is elmaradnak. A mentett terv megmarad.

## Mi történik az Abort után?

A piros Megszakítás (Abort) lezárja a kiválasztott menetet, és E-STOP-ot kér a központtól. Ez a többi vonatot is érinti. A veszély elhárítása után a Folytatás (Resume) feloldja a központ vészleállítását. A megszakított menetet külön kell újraindítani.

![A piros Resume gomb és az E-STOP ACTIVE felirat jelzi a vészleállítást. A sebesség nulla, a csúszka le van tiltva.](images/loco-abort-cards.png)

## Hol találom a vészleállítót?

A központi E-STOP a pályanézet állapotsorában érhető el. Mobilon és a programozási nézetben az aktív menet fölött külön vészleállító gomb marad. Vészhelyzetben azonnal használd az E-STOP-ot.

![Mobilon az ESTOP gomb a mozdony fölött látszik, a menet saját Stop és Abort gombjai az útvonal alatt maradnak.](images/loco-mobile-estop.png)

## Miért számít az utazósebesség a precíziós fékezésnél?

A precíziós fékezés az adott utazósebességnél mért fékúttal számol. Ha a vonat két blokk között megáll, újraindításkor a fékezés kezdetéig már kevés lehet a távolság az utazósebesség eléréséhez. Ilyenkor a vonat a tervezett megállási pont előtt vagy után állhat meg. Új menet indítása előtt ellenőrizd a vonat tényleges helyét és a blokkhoz rendelését.

## 4. Loco Card – több mozdony egy helyen

Kattints a kártya üres részére a kiválasztáshoz. A zöld keret jelzi a kijelölt mozdonyt. Kézi módban a nyilakkal választhatsz irányt, a csúszkával állíthatod a sebességet, a négyzettel megállíthatod a mozdonyt. A kártya ugyanazt a sebességegységet használja, mint a főpanel. A jobb felső csúszkák ikonjával térhetsz vissza a teljes vezérlőhöz.

![A Csörgőn a lámpa és a motor kék, a kürt inaktív. Az F3 és F4 saját ikon nélkül is használható.](images/loco-compact.png)

## 5. Honnan jön a kép, a név és a sebesség?

A LOCOS → Locomotives → General fülön válaszd ki a mozdonyt. A Select image, Name és Address adja a két nézet közös adatait. A Maximum speed a kézi vezérlés felső határa. A Cruising speed az automata és félautomata menetekhez tartozik. A kép tükrözése csak az adott böngészőben látszik. Az Invert DCC command direction a dekódernek küldött irányt fordítja meg.

![A Csörgő utazósebessége 20, a maximuma 100 DCC-fokozat.](images/loco-profile.png)

## 6. Funkciók és az öt gyorsgomb

A Locomotives → Functions fülön a Name a felirat, a Binding a hozzárendelt szerep, az Icon a kép. A Loco Card oszlopban legfeljebb öt funkciót jelölj ki. Ha már 5 / 5 látszik, előbb vegyél ki egy jelölést. A Momentary funkció csak nyomva tartásig aktív. Az On connect csatlakozáskor aktiválja a funkciót. A Test valódi parancsot küldhet.

![Az F2 ezen a mozdonyon a kürt. A Loco Card és a Momentary is be van jelölve. Más dekódernél az F2 mást vezérelhet.](images/loco-keys.png)

## 7. Ikon kiválasztása és megjelenítése

Kattints a funkció sorában az Icon mezőre. Válassz a Built-in készletből vagy a My icons saját képeiből. A Colors a színezést állítja, a Clear icon eltávolítja a hozzárendelést. Az OK után mentsd a mozdonyt is. Ha a teljes panel még mindig F-számokat mutat, a Functions tetején a Default helyett válaszd az Icon, Icon + text vagy Text nézetet.

![A Headlight a fényszóró, az Engine a motor, a Horn a kürt ikonja.](images/loco-icons.png)

## 8. Így néz ki az Icon + text mód

Ez a nézetválasztás a böngészőben marad meg. A funkció nevét és ikonját továbbra is az adott mozdony beállításai adják. A kürt melletti csillag nyomva tartandó funkciót jelez.

![A Csörgő első öt gombja ikonokkal és feliratokkal. A Kürt az F2 helyén látható.](images/loco-legend.png)

## 9. LocoPanel beállítások

Kattints a fogaskerékre. A Sebességkijelzés alatt válaszd a becsült sebességet (km/h, alapértelmezett) vagy az aktuális DCC-fokozatot. A beállítás azonnal érvényes a fő panelen és az összes mozdonykártyán. A böngésző megjegyzi a választást. A sebességegység váltása csak a kijelzést módosítja. A RailCom adatok kapcsoló alaphelyzetben ki van kapcsolva. Ha bekapcsolod, a fő LocoPanel számlálói alatt megjelennek a kiválasztott mozdony jelentései. A kapcsolót minden böngészőben külön állíthatod be.

![A megtett távolságot és az üzemórát külön kapcsolhatod be. A napi értékek a Hub legutóbbi indítása óta gyűlnek. Kapcsold ki ezt az opciót az összesített értékekhez. Beállíthatod a számjegyek számát és magasságát, számlálónként a tizedesjegyek számát, valamint a piros kiemelést.](images/loco-settings.png)

## 10. A mozdony saját számlálói

A Locomotives → Mechanical counters fülön találod a kiválasztott mozdony számlálóit. A Calibrated maximum speed a km/h-ban megadott becsléshez kell. Ha 100 a legnagyobb DCC-fokozat és 120 km/h a kalibrált végsebesség, a 20-as fokozat kijelzése 24 km/h vagy 20 DCC.

![Ha a számláló hiányzik, először a panel fogaskerekénél ellenőrizd a láthatóságát.](images/loco-values.png)

## 11. Miért mutat kétféle sebességet a LocoPanel?

A példában a Szergej legnagyobb DCC-fokozata 100, a kalibrált végsebessége 100 km/h. Az 55-ös fokozatból a Hub így 55 km/h-t becsül. Alatta a Dekódersebesség a dekóder legutóbbi saját jelentése, itt 50 km/h. A két érték gyorsítás, fékezés vagy eltérő kalibráció miatt is különbözhet. Az indítóban beállított méretarány csak a fékpróba km/h-kijelzésére hat. A LocoPanel mindkét értéke változatlan marad. A RailCom kijelzése nem módosítja a sebességparancsot vagy a fékprofilt.

![A #4 a mozdony DCC-címe. A 2-es érzékelő R tájolást jelez, miközben az Előre gomb aktív.](images/railcom-panel.png)

## 12. Mit jelent a hibaarány és a tájolás?

A dekóder DCC-hibaaránya hibásan vett DCC-csomagok százaléka az adott mozdonyon. A 0% érvényes érték. Az érzékelő száma mellett az F és az R a mozdony két lehetséges tájolása a vevőhöz képest. Irányváltáskor a betű maradhat. A ? hiányzó tájolást jelez. Több érzékelő külön sorban jelenhet meg.

## 13. Ha csak a cím látszik

Ellenőrizd a címet a Debug → RailCom live sensors fülön. A sebességhez és a hibaarányhoz a dekódernek és a vevőnek dinamikus RailCom-adatokat is kell továbbítania LocoNeten (D0/E0). A gondolatjel hiányzó adatot jelöl. Tíz másodperc után a régi érték halványabb. A dekódertől függően terhelés, sebességfokozat vagy hőmérséklet is megjelenhet.

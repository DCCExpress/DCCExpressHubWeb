# LocoPanel – Mozdonyvezérlés

A bal oldali panelen egy mozdony összes funkcióját vagy több mozdony kártyáját láthatod. A példában a 10-es című Csörgő 2182 világítását, motorhangját és kürtjét követjük végig a beállítástól a kezelőgombokig.

## 1. Válassz mozdonyt a képére kattintva

Nyisd meg a Layout Panelt. Kattints a bal felső mozdonyképre, majd válassz a listából. Ellenőrizd a nevet és a DCC-címet, különösen két hasonló mozdony esetén. Ha egy gép hiányzik, a felső LOCOS gombbal nyisd meg a Locomotives ablakot, és ellenőrizd az Active on layout jelölést.

![A kék keret a kiválasztott Csörgőt jelöli. A Szergej címe 12.](images/loco-choose.png)

## 2. A teljes vezérlő és a sarokikonok

Balra a fogaskerék a számlálókat állítja, jobbra a négy négyzet a kártyanézetet nyitja. A képen az A a mozdony A végét jelöli. Ha megjelenik az Orientation sor, a Normal és Reversed a pályához viszonyított tájolást adja meg. Csak álló, szabad mozdonyon módosítsd.

![Felül a becsült km/h, alatta a távolság és az üzemóra. Az F0–F28 közül a kék F0 és F1 aktív.](images/loco-control.png)

## 3. Sebesség, irány és megállás

A csúszkával finoman állíthatsz sebességet. Az 5–100 gombok a beállított maximum százalékát kérik. Ha a maximum 80 DCC-fokozat, a 40-es gomb 32-es fokozatot kér. A Reverse és Forward menetirányt választ. Irányváltás előtt állj meg. A Stop a kiválasztott mozdony sebességét nullázza. Az Emergency a parancsközpont vészleállítását vezérli, így más vonatokat is érint.

## 4. Loco Card – több mozdony egy helyen

A kártya üres részére kattintva válassz mozdonyt. A zöld keret jelzi a kiválasztást. A két nyíl az irányt váltja, a négyzet megállítja a kártyán látható mozdonyt. A csúszka mellett a jobb felső szám a DCC-fokozatot mutatja. Alul a Manual vagy az aktuális feladat látszik. A jobb felső csúszkák ikonjával térhetsz vissza a teljes vezérlőhöz.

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

## 9. Számlálók a panelen

A fogaskerék a panel közös megjelenítését állítja. A Show Km a távolságot, a Show Worktime az üzemórát mutatja. A Show daily values a Hub szerverének indulása óta gyűjtött értékeket mutatja. Ha a szerver délben indult, a számlálás is déltől értendő. Kapcsold ki az összesített értékekhez.

![Integer digits és Digit height az egész számjegyek számát és magasságát adja meg. A két Decimals mező külön állítja a tizedesjegyeket. A Red fractional drums pirossal emeli ki őket.](images/loco-settings.png)

## 10. A mozdony saját számlálói

A Locomotives → Mechanical counters fülön a kiválasztott gép kilométer- és üzemóra-értékeit találod. A Calibrated maximum speed a sebességkijelző számításához kell. Ha 100 a legnagyobb DCC-fokozat és 120 km/h a kalibrált maximum, a 20-as fokozat kijelzett értéke 24 km/h. Ez számított becslés.

![Ha a számláló hiányzik, először a panel fogaskerekénél ellenőrizd a láthatóságát.](images/loco-values.png)

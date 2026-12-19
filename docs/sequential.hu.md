# Szekvenciális menet

Egy szekvenciában blokkonként adod meg, merre induljon tovább a vonat és hol várjon. A képeken látható menet első négy sora A1 → B1 → C1 → B2. A vonat C1-ben irányt vált, így ugyanazon az állomáson másik vágányon térhet vissza.

## 1. Új menet vagy meglévő szerkesztése

A jobb oldali panelen nyisd meg a Movements → Sequential fület. A New új menetet nyit, a lila ceruza a mentett menetet szerkeszti. A kis nyíllal megnézheted a megállásokat. Az IDLE azt jelenti, hogy a menet éppen nem fut. A zöld háromszög már indítást kér.

![Az ENABLED a bekapcsolt menetek számát mutatja. A kék kettős nyíl ismétlődő menetet jelöl.](images/sequence-list.png)

## 2. Állítsd össze a blokklistát

Adj nevet a menetnek (Name), és kapcsold be az Enabled kapcsolót. A Block oszlopban válaszd ki az induló blokkot, a Depart oszlopban az innen induló vonat irányát. A következő sor a mentett útvonalak alapján kínál célokat. Az Add block új sort ad hozzá. A vonat a mozdony beállított utazósebességét használja.

![A1 és B1 után előre indulunk. C1-be még előre érkezünk, de a 3. sorban már Reverse kell a B2 felé induláshoz.](images/sequence-editor.png)

## 3. Áthaladás vagy várakozás

A Stop / wait mezőben a Pass tervezett megállás nélküli áthaladás. A Fixed wait a Fixed (s) mezőben megadott másodpercekig várakoztat. A Random wait a Min (s) és Max (s) közötti időt választ. A példában B1-ben 10 másodpercet vár a vonat. Ha C1-ben rögtön visszaindulnál, válassz Fixed wait értéket 0 másodperccel. Ilyenkor is megáll az irányváltáshoz.

![A 2. sorban a Fixed wait aktív. A Min és Max csak véletlen várakozásnál szerkeszthető.](images/sequence-wait.png)

## 4. Egyszeri menet vagy ismétlés

Az utolsó blokkban a vonat megáll. Ismétléshez vezesd vissza a kezdőblokkba, majd kattints a Restart Sequence gombra. A példában a 11. sor újra A1. Az ismétlés az első sor várakozását is figyelembe veszi. Ha további blokkot adnál hozzá, előbb töröld az ismétlés sorát. A Save sequence menti a tervet.

## 5. Indítás a megfelelő helyről

A zöld háromszög az első blokkhoz rendelt mozdonnyal indít. Ha máshol áll, a hárompontos menüben válassz indítási módot és mozdonyt. A Start from current block az aktuális blokktól folytatja a tervet. B1 többször szerepel, ezért válaszd ki, melyik előfordulástól induljon. A Go to starting block először az első blokkba vezeti a mozdonyt, majd elkezdi a menetet. Ehhez elérhető út kell a kezdőblokkig.

![B1-ből C1 felé a 2. sort válaszd. A 6. sorból ugyanonnan C2 felé indulnál.](images/sequence-modes.png)

## 6. A mentés le van tiltva

A narancssárga üzenetben keresd a sorszámokat és az irányt. A képen az 1–2. sorhoz nincs egybefüggő előremeneti út A1-ből A2-be. Ellenőrizd a Depart mezőt és a Routes alatt mentett útvonalakat. Válassz elérhető következő blokkot. Ha két külön útvonalat kapcsolsz össze, a közös blokkban állíts be megállást. A Pass csak akkor használható, ha egyetlen mentett útvonal lefedi a teljes megállás nélküli szakaszt.

![A Reachable block mezőben válassz új célt. Az útvonalhiba önmagában nem jelent foglaltságot.](images/sequence-warning.png)

## 7. Ha a vonat nem indul

Ellenőrizd, hogy a menet engedélyezett-e, a mozdony pontosan egy blokkhoz tartozik-e, és nem vezérli-e már másik menet. Precíziós fékezésnél ellenőrizd a kalibrált utazósebességet és a blokkhosszakat is. Ha a menet már fut, a Traffic control → Why waiting? mutatja a várakozás okát. A SwitchMan alatt nézd meg, ki foglalja a váltót.

## 8. Menet befejezése

A zászló (Finish) a következő blokkban kéri a befejezést. A Stop megszakítja a menetet, ezért a vonat két blokk között is megállhat. Az Abort vészleállítást kér. Újraindítás előtt ellenőrizd a vonat tényleges helyét és a foglaltságjelzést.

# Precíziós fékezés a pályán

A fékpróba a mozdony viselkedését tanítja meg. A blokkban azt adod meg, hol szeretnél megállni. A kettőt a beállított utazósebesség és a belépési érzékelő kapcsolja össze.

## Próbáld ki · Mikor kezdjen fékezni a Bobó?

A példában a vonat eleje a B1 határánál bekapcsolja az érzékelőt. Nyomd meg egyszer a Léptetés gombot. A kék jelhez érve a Hub nulla sebességet kér, de a vonat még gurul. A következő lépéssel a megállást látod. A narancssárga jel a cél, a vastag vonal a szerelvény helyét mutatja. Hasonlítsd össze a 400 és a 600 mm-es blokkot ugyanazzal a vonattal, majd próbáld ki a túlfutást.

## Mit jelent a két fékút?

A betanult fékút azt mutatja, meddig jutna a vonat eleje, ha a belépési jelre azonnal kiadnánk a nullparancsot. A tényleges fékút itt egy elképzelt próba eredménye. A rajz állandó lassulást feltételez. A sebességet mm/s-ban adhatod meg, minden példához feltételezünk egy azon a sebességen mért profilt. A valódi pályán az utazósebesség módosításakor ellenőrizd a hozzá tartozó fékpróbát.

## 1. Elfér a teljes szerelvény?

A blokk hasznos hossza legalább a mozdony, az összes kocsi és a tartalék összege legyen. Példánkban 200 + 160 + 10 = 370 mm a minimum. A 400 mm-es blokkban a 360 mm-es szerelvény két végére összesen 40 mm jut. A 10 mm tartalék fele, azaz legalább 5 mm kell mindkét végén.

## 2a. Kapcsold be a precíziós fékezést

Állítsd le a forgalmat, majd a jobb oldali fogaskerékkel nyisd meg a Settings panelt. Az Automation detection mode alatt válaszd az Occupancy módot, és kapcsold be a Precision braking (experimental) kapcsolót.

![Itt az egész pályára kapcsolod be a precíziós fékezést. A megállás helyét blokkonként választhatod ki.](images/blk-settings.png)

## 2b. Nyisd meg a kiválasztott blokk beállításait

Válts szerkesztő módba, majd kattints a pályarajzon arra a blokkra, ahol a vonatnak meg kell állnia. A példában ez a C2. A blokk tulajdonságainál kattints a kék Stopping position gombra. Ezzel megnyitod a blokk megállási helyének beállítóablakát.

![A vonalzó ikonnal jelölt Stopping position gombot az Advanced settings fölött találod. A Configure gomb a blokkesemények beállításait nyitja meg.](images/blk-extra.png)

## 2c. Válassz megállási helyet mindkét menetirányhoz

A Stopping position ablakban külön állítsd be a Forward és a Reverse irányt. A képen a C2 blokk 400 mm, a szerelvény 360 mm hosszú. Az Automatic · block end beállítással elöl 5 mm, hátul 35 mm marad. A Center train beállítással mindkét végén 20 mm jut. Ha saját távolságot adsz meg, a vonat elejét a kijárattól, a végét a bejárattól mérd. Ebben a példában 85 mm megadásával a vonat kilógna a blokkból.

![A narancssárga jel mutatja a megállási pontot. A Preview train csak az előnézetet változtatja meg. A beállítás a blokk minden vonatára érvényes. Ellenőrizd mindkét irányt, majd kattints a Save gombra.](images/help-fit.png)

## 3. Mit ellenőriz a Hub?

Futtasd a CHECK ellenőrzést a pályára helyezett mozdonyokkal. Nézd meg az induló blokkot is. A megálláshoz az adott menetirányhoz és utazósebességhez jóváhagyott profil kell. Ha 20-ról 24-re módosítod a Cruising speed értékét, a 20-as mérés nem elég. A betanítás lépéseit a Locomotives → Precision Braking részben találod.

## Figyelem · A jó mérés sem garantál elegendő helyet

Az 5 mm-es helyre tervezett megállásnál már 8 mm túlfutás is sok. A Hub összeveti az utolsó mérés abszolút hibáját a kisebbik szabad hellyel. Hagyj elegendő helyet a szórásra, és legyen elég út felgyorsulni még a célblokk előtt. Precíziós módban a régi blokkkésleltetések megmaradnak, de inaktívak.

## CV4 · Hogyan rövidítheted le a fékutat?

A Hub dönti el, mikor kér nulla sebességet. A mozdony dekóderében a CV4 (Deceleration) szabályozza, milyen fokozatosan lassít a mozdony a parancs után. Ha csökkented az értéket, a mozdony gyorsabban lassít, így azonos indulósebességről általában rövidebb úton áll meg. Ha növeled, finomabban, hosszabb úton fékez. A túl kis értéktől a szerelvény hirtelen, rántással állhat meg.

## Mi van, ha a vonat még azonnali fékezéssel is túlfut?

Ha a vonat eleje a 400 mm-es blokk elején kapcsolja be az érzékelőt, és a kijárat előtt 5 mm-rel szeretnél megállni, a fékezésre legfeljebb 395 mm marad. Ha a fékpróbán 550 mm-t mértél, a vonat még azonnali nullparancs mellett is 155 mm-rel túlfutna a célon. Csökkentsd a CV4 értékét vagy az utazósebességet. A CV4 értéke nem milliméterben adja meg a fékutat.

## CV3 · Eléri a mozdony az utazósebességet?

A CV3 (Acceleration) a gyorsítást szabályozza. Nagyobb értéknél a mozdony lassabban gyorsul, így több idő és hosszabb pályaszakasz kell az utazósebesség eléréséhez. Kisebb értéknél hamarabb éri el. A fékpróbához olyan induló szakaszt válassz, ahol a mozdony már a célblokk érzékelője előtt eléri a beállított sebességet.

## Tipp · Egyszerre egy beállítást változtass

Nézd meg a dekóder kézikönyvét, és írd fel az eredeti CV-értéket. Kis lépésekben állíts rajta. Ha a CV4-et vagy az utazósebességet módosítod, ismételd meg a fékpróbát mindkét használt menetirányban, még az automatikus menetek előtt. A Locomotives → Precision Braking részben leírtak szerint használj elkülönített, a megálláshoz elegendően hosszú tesztpályát. Az új mérések alapján hagyj tartalékot a fékút ingadozására is.

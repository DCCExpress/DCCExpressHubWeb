# Precíziós fékezés a pályán

A fékpróbát mindig a kocsik nélküli mozdonnyal végezd a 13. fejezet szerint. Itt már a teljes szerelvény megállását tervezzük. A blokkban adod meg a célt, a Hub pedig a menetirány, az érzékelés és a jóváhagyott fékprofil alapján számolja ki a fékezés kezdetét.

## Próbáld ki · Mikor kezdjen fékezni a Bobó?

A példában a vonat eleje a B1 határánál bekapcsolja az érzékelőt. Nyomd meg egyszer a Léptetés gombot. A kék jelhez érve a Hub nulla sebességet kér, de a vonat még gurul. A következő lépéssel a megállást látod. A narancssárga jel a cél, a vastag vonal a szerelvény helyét mutatja. Hasonlítsd össze a 400 és a 600 mm-es blokkot ugyanazzal a vonattal, majd próbáld ki a túlfutást.

## Mit jelent a két fékút?

A betanult fékút azt mutatja, meddig jutna a vonat eleje, ha a belépési jelre azonnal kiadnánk a nullparancsot. A tényleges fékút itt egy elképzelt próba eredménye. A rajz állandó lassulást feltételez. A sebességet mm/s-ban adhatod meg, minden példához feltételezünk egy azon a sebességen mért profilt. A valódi pályán az utazósebesség módosításakor ellenőrizd a hozzá tartozó fékpróbát.

## Miért kell új menetet indítani Stop után?

A precíziós fékezés az adott utazósebességnél mért fékúttal számol. Ha a vonat két blokk között megáll, újraindításkor a fékezés kezdetéig már kevés lehet a távolság az utazósebesség eléréséhez. Ilyenkor a vonat a tervezett megállási pont előtt vagy után állhat meg. Új menet indítása előtt ellenőrizd a vonat tényleges helyét és a blokkhoz rendelését.

## 1. Elfér a teljes szerelvény?

A blokk hasznos hossza legalább a mozdony, az összes kocsi és a tartalék összege legyen. Példánkban 200 + 160 + 10 = 370 mm a minimum. A 400 mm-es blokkban a 360 mm-es szerelvény két végére összesen 40 mm jut. A 10 mm tartalék fele, azaz legalább 5 mm kell mindkét végén. Ha csak a mozdony érzékelhető, és a 160 mm-nyi kocsi halad elöl, a foglaltság jelzésekor a szerelvény eleje már ennyivel beljebb van. A 395 mm-es célhoz a Hub a mozdonyra 235 mm-rel számol. Visszafelé a mozdony ér be elsőként, így a teljes 395 mm-rel számol. Ha a szerelvény mindkét vége érzékelhető, egyik irányban sem vonja le a kocsihosszt. Kocsicsere után ellenőrizd az első megállásokat mindkét irányban, mert a terhelés a tényleges fékutat is módosíthatja.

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

A CV3 (Acceleration) a gyorsítást szabályozza. Nagyobb értéknél a mozdony lassabban gyorsul, így több idő és hosszabb pályaszakasz kell az utazósebesség eléréséhez. Kisebb értéknél hamarabb éri el. Fékpróbánál a mozdony mindkét irányban érje el az utazósebességét, mire az induló blokk felszabadul (OFF). Ekkor kezdődik a sebességmérés, amely a célblokk foglalttá válásáig (ON) tart.

## Tipp · Egyszerre egy beállítást változtass

Nézd meg a dekóder kézikönyvét, és írd fel az eredeti CV-értéket. Kis lépésekben állíts rajta. Ha a CV4-et vagy az utazósebességet módosítod, ismételd meg a fékpróbát mindkét használt menetirányban, még az automatikus menetek előtt. A Locomotives → Precision Braking részben leírtak szerint használj elkülönített, a megálláshoz elegendően hosszú tesztpályát. Az új mérések alapján hagyj tartalékot a fékút ingadozására is.

## Hol találom a Féknaplót?

Nyisd meg a Debug ablakot, majd kattints a Refresh snapshot melletti Féknapló (Brake log) gombra. A Hub a legutóbbi 30 precíziós megállást őrzi a memóriában. A legfrissebb van legfelül. A megnyitott lista két másodpercenként frissül, a Hub újraindításakor kiürül.

![A Féknaplót a Runtime Debug ablak tetején találod. A megnyitásához nem kell frissítened a pillanatképet.](images/brake-log-open.png)

## Mennyivel tért el a sebesség a fékpróbától?

Keresd meg a mozdony nevét, címét, a célblokkot, a menetirányt és a DCC-fokozatot. A Brake trial az azonos irányhoz és fokozathoz tartozó legutóbbi jóváhagyott próba sebessége. A Measured average az adott menet átlagsebessége az induló szakasz felszabadulása (OFF) és a cél foglalttá válása (ON) között. A Difference from trial a kettő eltérését mutatja. A pozitív érték gyorsabb, a negatív lassabb menetet jelent. Az eltérés −5% és +5% között a határértékekkel együtt zöld, ezen kívül narancssárga.

![A BR110 referenciaértéke 80 mm/s. A régebbi menetben 82 mm/s volt az átlag (+2,5%, zöld), a legutóbbiban 74 mm/s (−7,5%, narancssárga). A 78 mm/s az időzítéshez használt sebesség.](images/brake-log.png)

## Miért hiányzik a színes összehasonlítás?

Csak a fékpróbához mentett mérési szakaszon számítható eltérés. Ugyanazon az úton haladj végig, akár visszafelé. Más útvonal, hiányzó mérési távolság vagy érvénytelen OFF–ON idő esetén a napló az okot jelzi. Ha a teljes szerelvény érzékelhető és kocsik is vannak rajta, a kocsik megváltoztatják a jelzések időpontját, így az összehasonlítás kimarad. Ne kapcsold ki emiatt az érzékelést. Ismétlődő narancssárga értéknél ellenőrizd a terhelést és a gyorsításhoz rendelkezésre álló utat. A kijelzés önmagában nem módosítja a fékezést.

## Mennyi többletutat okozhat a késés?

A Planned hold a foglaltságjelzés beérkezésétől a tervezett fékparancsig tart. A fenti példában ez 1600 ms. Az időzítő késése (Timer lag) 2 ms, a parancs küldése (Command duration) 5 ms. A Hub a Speed used for timing értékével számol, így a becsült többletút (Est. extra travel) 78 × 0,007 ≈ 0,55 mm. A DCC 0 sent a parancs elküldését igazolja. A tényleges megállási helyet a pályán ellenőrizd.

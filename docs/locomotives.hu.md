# Locomotives – Mozdonyok beállítása

A pályarajz eszköztárán a Mozdonyok és a Vagonok gombbal nyithatod meg a két járműlistát. A Csörgőn a funkciókat, a Bobón a szerelvény összeállítását mutatjuk be. A fékpróbát mindig a mozdonnyal egyedül végezd. A képekre kattintva kinagyíthatod a részleteket.

## Mozdonylista és mentés

Balra válassz mozdonyt, vagy kattints a New locomotive gombra. A kék keret mutatja, melyik gépet szerkeszted. Az Active on layout kapcsolóval a listában tarthatod a ritkábban használt gépeket akkor is, ha a vezérlőn nincs rájuk szükség. A Delete a kiválasztott bejegyzést törli. Bezárás előtt kattints a Save gombra, és várd meg a sikeres mentés jelzését.

![Balra a mozdonylista, jobbra a hét fül, alul a Save és a Close gomb.](images/dlg-overview.png)

Húzd a kártyát a kívánt helyre. Érintőképernyőn a bal oldali pontozott fogantyút fogd meg. A lista szélén a nézet automatikusan görget. Engedd el a kártyát a kék keretben, vagy nyomj Esc-et a húzás megszakításához. Billentyűzettel a fogantyún állva a fel és le nyíllal rendezhetsz. Az új sorrendet a Save gombbal mentsd el.

![A szaggatott keret pontosan akkora helyet nyit az M41 számára, amekkorát a kártyája elfoglal.](images/loco-reorder.png)

## General · Cím, kép és sebesség

A Name és a Select image alapján azonosítod a mozdonyt a LocoPanelen. Az Address mezőbe a dekóder tényleges DCC-címe kerül. A mező átírásával a Hub más címre küldi a parancsokat, a dekóder címét külön kell programozni. A Mirror csak helyben tükrözi a képet. Az Invert DCC command direction felcseréli az elküldött előre és hátra parancsokat, valamint a visszajelzett irány értelmezését.

![Minimum a legkisebb stabil fokozat, Medium a közepes beállítás, Cruising az automatikus menetek és a fékpróba sebessége, Maximum a kézi felső határ. Mindegyik DCC-fokozat.](images/loco-profile.png)

A Sebességprofil mellett a CC az adott DCC-címhez tartozó, a parancsközpont által jelzett fokozatszámot mutatja. A CV29 jelvény a mozdony előzményeiben mentett legutóbbi sikeres CV29-olvasásból származik. Ha azóta csak más CV-ket olvastál, ez az érték megmarad. A szerkesztő megnyitása nem indít dekóderolvasást.

A képen a CC: 128 és a CV29: 28/128 összhangban van. A CV29 1-es bitje a 14 fokozatot különbözteti meg a 28/128 fokozatú üzemmódtól. A szürke kérdőjel hiányzó adatot jelent. A DCC-EX például nem jelenti a fokozatszámot. A Hub csak akkor jelez eltérést, ha mindkét adat ismert.

Ha narancssárga háromszöget látsz, mutass a CV29 jelvényre. Ellenőrizd a kiolvasás időpontját és a tényleges CV-értéket. Dekódercsere vagy átprogramozás után olvasd ki újra a CV29-et a Dekóder CV-k fülön. Ha az eltérés megmarad, ellenőrizd a központban az adott cím fokozatbeállítását.

![A központ 128 fokozatot jelez. A kiolvasott CV29 értéke 4, ami 14 fokozatú üzemmódot jelent.](images/loco-cv29-warning.png)

Az Általános fül alján a Jegyzetek mezőbe írd be például a dekóder típusát, a kürt funkciószámát és az utolsó karbantartás dátumát. A nagyítás ikonnal ugyanazt a szöveget szerkesztheted nagyobb ablakban. A Kész, az X és az Esc visszavisz a piszkozathoz. A mozdony adatlapján kattints a Mentés gombra. A jegyzet a mozdonyhoz tartozik, így címcsere után is megmarad.

![A nagyított jegyzetben a Kész gombbal térhetsz vissza a mozdony adatlapjára. A Mentés ott található.](images/guide-notes.png)

## Functions · Funkciók és gyorsgombok

Keresd ki a dekóder leírásából a funkció F-számát. A sorban add meg a nevet és az ikont. A Loco Card oszlopban legfeljebb öt gombot választhatsz. A Momentary nyomva tartásig működik, az On connect csatlakozáskor aktiválja a funkciót. A Test parancsot küld a mozdonyra. A felső nézetválasztóval számot, ikont, feliratot vagy ikont és feliratot jeleníthetsz meg.

![A Csörgőn az F2 a kürt. Másik dekódernél ellenőrizd a kiosztást.](images/loco-keys.png)

LocoNeten TCP- és soros kapcsolattal is használhatod az F0–F28 funkciókat. Az F9–F28 vezérléséhez a központnak fogadnia kell az OPC_IMM_PACKET parancsot. A Hub együtt küldi az F9–F12, F13–F20 és F21–F28 csoport egyes tagjainak állapotát. Csatlakozás után az első kapcsolás kikapcsolhatja ugyanabban a csoportban a még ismeretlen állapotú funkciókat. Ellenőrizd a mozdonyon is a hatást, mert a gomb állapota önmagában nem igazolja a végrehajtást.

## Binding · Funkciók hozzárendelése és egyedi nevek

A kötés egy funkció szerepét azonosítja. Nyisd meg a Csörgő beállításainál a Functions fület. Az F2 sorában kattints a Binding mező melletti három pontra. Ha a rövid kürt már szerepel a listában, jelöld ki a Short horn sort. Új szerephez kattints az Add gombra, és írd be az egyedi nevet a Name mezőbe. Kattints az OK gombra, majd a mozdony ablakában a Save gombra.

![A kék keret a kijelölt sort mutatja. A 3 a Short horn azonosítója. A Csörgőn az F2 kapcsolja a kürtöt.](images/dlg-binding.png)

A közös listában minden név csak egyszer szerepelhet. A Hub figyelmen kívül hagyja a kis- és nagybetűk közötti különbséget és a név elején vagy végén lévő szóközöket. A Short horn és a SHORT HORN ezért ütközik. Ha a második sor a hosszú kürté, nevezd át Long hornra. Ha ugyanazt a szerepet akartad használni, töröld az új, felesleges sort, és jelöld ki a meglévőt.

![Mindkét ütköző mező piros. Az OK gomb a névütközés megszüntetése után válik elérhetővé.](images/dlg-binding-duplicate.png)

Másik mozdonyon a rövid kürt lehet például F5. Ott az F5 sorában válaszd ki ugyanezt a Short horn kötést. A Flow és a menet eseményei az azonosítót használják. Két rövid kürtjelhez ugyanazt a kötést válaszd ki két Impulzus sorban. A 17. fejezetben erre is találsz példát.

Régi listában az első azonos nevű kötés megtartja a nevét. A további azonos nevekhez a Hub hozzáfűzi az azonosítót, például Short horn #4. A hozzárendelések megmaradnak. Ellenőrizd a neveket, majd mentsd a listát.

## Wagons · Vagonok felvétele

A pályarajz eszköztárán a Mozdonyok mellett nyisd meg a Vagonok ablakot. Minden fizikai kocsit egyszer vegyél fel. Az Új (Add) menüben válassz új vagont vagy sablont. A Tillig 01500 egyszerre két fehér Hbis-tt és egy konténeres Sgmmns kocsit ad a listához.

![Üres listánál a sablonok középen is elérhetők. A három teherkocsihoz a Tillig 01500 sort válaszd.](images/wagon-add.png)

A név és a cikkszám ismétlődhet. Az egyedi vagonkód különbözteti meg a két fehér kocsit, például TH01 és TH02. A TH01 és a th01 azonos kódnak számít. A Másolás (Duplicate) új kódot ad a másolatnak. A személy- és teherkocsik csoportját a fejlécére kattintva nyithatod meg vagy csukhatod össze.

Válaszd ki a típust, és mérd meg a kocsit ütközőtől ütközőig milliméterben. A 01500 sablonban a 118 mm kiinduló érték, ellenőrizd a saját kocsidon. Hossz nélkül is menthetsz, de csatolni csak a hossz megadása után tudsz. A kép ikonjával feltölthetsz egy fotót, a jegyzetet a nagyítás ikonnal külön ablakban is szerkesztheted. Végül kattints a Mentés gombra.

![A későbbi csatolás után a Bobó #18 · Car 1 gomb közvetlenül a Szerelvény fülre visz. A TH01 áll legközelebb a mozdonyhoz. Előbb mentsd a módosításaidat.](images/wagon-catalog.png)

A Statisztika fülön minden csatolt kocsi külön gyűjti a mozgó mozdony üzemidejét és becsült útját. A szóló fékpróba kimarad. Ha három kocsi együtt fut 1 km-t, az összesítés 3 km-rel nő. A teljes kocsihossz a listában lévő összes kocsit tartalmazza, a szabadokat is.

![Az öt kocsi együtt 778 mm hosszú. A Bobó szerelvényének hosszát a Szerelvény fülön ellenőrizd.](images/wagon-statistics.png)

## Consist · A szerelvény összeállítása

A fékpróbát a mozdonnyal egyedül végezd. Ezután kapcsold rá a kocsikat, és a Mozdonyok ablakban válaszd ki a Bobót. A Szerelvény (Consist) fülön állítsd be a vonat típusát, a mozdony saját hosszát és a biztonsági ráhagyást. A Vagon csatolása mezőben keress név vagy kód szerint. A mozdonyhoz legközelebbi kocsival kezdd, majd haladj kifelé.

![A szürke SZ01 már a Szergejhez tartozik. Átcsatoláshoz először ott csatold le és ments, majd válaszd ki az új mozdonyt.](images/wagon-couple.png)

Vedd fel sorban a TH01, TH02 és TH03 kocsit. A fogantyúval húzd a sort a kívánt helyre, vagy használd a nyilakat. Az első sor mindig a mozdony melletti kocsi. A rajzon a kódok alapján ellenőrizd a sorrendet. A 115 mm-es Bobó és a három 118 mm-es kocsi együtt 469 mm. A 30 mm ráhagyással legalább 499 mm hasznos blokkhossz kell.

![Húzott (Pull) állásban előremenetben a Bobó vezet. A TH01 a lista első sora, a rajzon közvetlenül a mozdony bal oldalán látható.](images/dlg-train.png)

A Húzott és a Tolt beállítás mindig a mozdony előremenetére vonatkozik. Ha ilyenkor a kocsik haladnak elöl, válaszd a Tolt lehetőséget. Irányváltáskor hagyd a kapcsolót és a sorrendet változatlanul. A Hub automatikusan felcseréli a húzást és a tolást. Csak akkor kapcsold be a teljes szerelvény érzékelését, ha mindkét vége megbízhatóan foglaltságot jelez. Ha csak a mozdony érzékelhető, toláskor a Hub a kocsik hosszával rövidebb utat hagy a mozdonynak. A megállás számítását a 14. fejezet mutatja be.

![Tolt (Push) állásban előremenetben a TH03 ér be elsőként. A teljes hossz ugyanannyi marad. Mentsd a tényleges összeállítást. Kocsicsere után a jóváhagyott mozdonyprofil megmarad.](images/wagon-push.png)

Az × egy kocsit választ le, az Összes lecsatolása az összeset. Hosszmódosítás vagy törlés előtt csatold le a kocsit, és mentsd a mozdonyt. Ha nem vezetsz kocsilistát, add meg kézzel a kocsik együttes hosszát. Az első csatolás felülírja a kézi értéket. Az utolsó kocsi levételekor a kocsihossz 0 mm-re áll vissza.

## Mechanical counters · Kilométer és üzemóra

A Kilometre counter és az Operating hours az adott gép számlálóértékei. A Calibrated maximum speed a km/h kijelzés számításához használt sebesség. A sebesség kijelzési módját, a számlálók láthatóságát, méretét és tizedesjegyeit a LocoPanel fogaskerekénél állíthatod. A Last run / stopped at mezőben az utolsó rögzített időpontot keresd.

![A 120 km/h a kijelzés kalibrációja. A DCC-fokozatokat a General fülön állítod.](images/loco-values.png)

## Precision Braking · Fékpróba csak a mozdonnyal

Kapcsold le az összes kocsit. A mentett kocsihosszt és a Pull vagy Push beállítást hagyd változatlanul. A Hub mindkét irányban a mozdonyt tanítja be az elmentett utazósebességen. A kocsikat csak a próba lezárása után kapcsold vissza.

Ha az adott utazósebességhez nincs jóváhagyott fékprofil, végezz új próbát. A Start trial törli a kiválasztott DCC-fokozat korábbi méréseit. Pusztán a kocsik cseréje miatt nem kell újrakezdened a fékpróbát.

Az első próbához általában megtarthatod a dekóder beállításait. A CV a dekóder számozott beállítása. A CV3 a gyorsítást, a CV4 a lassítást szabályozza.

## CV3 – Elég hosszú a gyorsításhoz a pálya?

A CV3 (Acceleration) a gyorsítást szabályozza. Nagyobb értéknél a mozdony hosszabb úton éri el az utazósebességét. Ellenőrizd mindkét végblokkban, hogy a megállási ponttól a blokk felszabadulásáig van-e elég hely a gyorsításhoz. Ha kevés a hely, először próbálj hosszabb induló blokkot választani. A CV3-at csak akkor csökkentsd, ha azt szeretnéd, hogy a mozdony a többi menetben is hamarabb érje el az utazósebességét.

## CV4 – Miért gurul még a mozdony a nullparancs után?

A CV4 (Deceleration) a lassítást szabályozza. Azonos sebességről nagyobb értéknél általában finomabban, hosszabb úton áll meg a mozdony, kisebbnél határozottabban, rövidebb úton. Ha már a blokkba lépéskor nulla sebességet kér a Hub, de a vonat így is túlfut a célon, próbálj kisebb utazósebességet vagy csökkentsd a CV4 értékét. Módosítás előtt jegyezd fel az eredeti értéket. Egyszerre csak egy dolgon változtass, majd ismételd meg a fékpróbát mindkét használt irányban.

## Hol állítható be a méretarány?

A Hub indítójában állítsd be a pálya méretarányát. A fékpróba ezt használja a mért sebesség átszámításához. TT-ben például 100 mm/s a modellen 43,2 km/h-nak felel meg. A távolságokat továbbra is a terepasztalon mért milliméterben add meg. A méretarány átállítása megőrzi a fékprofilokat, és nem módosítja a mozdony kalibrált végsebességét.

## Útvonalválasztás a fékpróbához

A kísérleti próba valódi sebességparancsokat küld, és nem foglal útvonalat. Csak fizikailag elkülönített, szabad, felügyelt tesztpályán használd, elérhető vészleállítással. Mentsd a mozdony beállításait. A Select Route ablakban ellenőrizd a kezdőblokkot, a Via útvonalat, az irányt és a visszautat. A célblokk foglaltságérzékelője a viszonyítási pont. Reed üzemmódban a próba nem indítható.

![A1 és C1 között B1-en és B2-n át is van út. A Via dönt, a Return oszlop jelzi a visszaút elérhetőségét.](images/dlg-route.png)

## Két különböző távolság

Fontos! A mozdony mindkét irányban érje el az utazósebességét, mire az induló blokk felszabadul (OFF), és tartsa ezt a sebességet a célblokk foglalttá válásáig (ON). Ha az OFF jel után még gyorsul, a mért átlagsebesség túl alacsony lesz. A gyorsításhoz az OFF jel előtt kell több helyet hagyni.

A Hub minden menetben újra méri a sebességet. A Travel distance mezőbe az induló blokk felszabadulása (OFF) és a célblokk foglalttá válása (ON) között megtett utat írd. Mindkét irányban az OFF jelnek kell előbb érkeznie. Ha a két foglaltság átfed, válassz hosszabb mérési szakaszt. A próba nem használ mentett sebességkalibrációt. Útvonalváltáskor add meg az új útvonalhoz tartozó mérési utat.

![A középső nyíl a 2110 mm-es mérési utat szemlélteti. Megálláskor a szélső piros nyilakat kövesd. A szaggatott belépési határtól a mozdony menetirány szerinti elejéig mérj, A-ban balra, C-ben jobbra. Mindkét érték pozitív, milliméterben.](images/dlg-geometry.png)

## Miért szürke a Start trial?

A mozdony és az előtte kért szabad hely együtt férjen el mindkét végblokkban. A képen 200 mm-es mozdonyhoz 220 mm-t kértünk, ami összesen 420 mm. A blokkok csak 400 mm hosszúak. A példát 20 mm-es ráhagyással folytatjuk, így a cél a belépéstől 380 mm. A narancssárga emlékeztető önmagában nem tiltja le a fékpróba indítását.

![A mérési távolság alatt látható figyelmeztetés arra emlékeztet, hogy az OFF jel érkezésekor a mozdony már utazósebességgel haladjon. Ellenőrizd a figyelmeztetés minden sorát. A jelölőnégyzetet csak a kocsik lekapcsolása és a tesztpálya elkülönítése után pipáld ki.](images/dlg-trial.png)

## Alapmérés, finomhangolás és jóváhagyás

1. Alapmérés. Az első belépéskor a Hub azonnal nulla sebességet kér. Az ARRIVED csak az érzékelő jelét jelenti. Várd meg a teljes megállást, mérd meg a befutást, írd be, majd nyomj OK-t. A mozdony állva marad. A Próba folytatása indítja a visszautat. A másik irány saját alapmérést kap.

2. Finomhangolás. A következő menetekben a Hub késlelteti a nullparancsot. A mért befutást írd be, ne a hiányzó távolságot. Ha a cél 380 mm és 360 mm-t mértél, a beírandó érték 360. A kijelzett −20 mm korai megállást jelent, a pozitív hiba túlfutást. A két irány alapmérése változatlan marad.

![A hátrameneti alapmérés 125 mm. A finomhangoló próbán 380 mm a mért befutás, így a hiba 0 mm.](images/dlg-solo-fine.png)

3. Védelmi megállás. Ha a belépési sebesség több mint 5%-kal eltér az irányhoz rögzített alapértéktől, a Hub azonnal fékez. Válaszd a Mérés kihagyása gombot. Mindkét irány korábbi eredménye megmarad. A mozdony csak a Próba folytatása gombbal indul el.

![Itt 48 helyett 51,6 mm/s a sebesség. Tartós eltérésnél a kihagyás után az Új alapmérés kérése gombbal csak ezt az irányt mérheted újra. A régi értékeket a Hub az új alapmérés rögzítésekor cseréli le.](images/dlg-solo-guard.png)

4. Jóváhagyás. Irányonként egy alapmérés és legalább egy finomhangoló próba szükséges. Ha a Hub ellenőrző próbát kér, azt is végezd el. Az OK-APPROVED az utolsó méréssel együtt menti a profilt. Ha már OK-t nyomtál, a Finish gombbal fejezheted be. Az Abort elveti a folyamatban lévő tanítást.

![A jóváhagyott példában két mérés tartozik mindkét irányhoz. A Next hold a nullparancsig tartó késleltetés a próba célpontjához. Automatikus menetnél a Hub a tényleges szerelvényhez és blokkhoz újraszámolja.](images/dlg-profile.png)

## Decoder CV · Kiolvasási előzmények

Ellenőrizd a mozdony nevét és DCC-címét. A CV8 a gyártót, a CV7 a verziót jelzi. Nyisd meg a Kiolvasási előzményeket (Read history), és csillagozd meg a referenciának szánt mentést. Az alapértékek a mozdony azonosítójához tartoznak, így címváltoztatás után is megmaradnak. A csillagra újra kattintva megszüntetheted a kijelölést.

![A kijelölt PROG-mentésben 8 értékből 7 szerepel (Partial). A lefelé mutató nyíllal letöltheted a JSON-fájlt. A kuka a mentést törli, a dekóder beállításait érintetlenül hagyja. A megcsillagozott mentés törlése a kijelölést is megszünteti.](images/dlg-history.png)

## Hogyan hasonlítsak össze két kiolvasást?

A másik mentésnél kattints a Compare gombra. A Stored baseline a megcsillagozott mentést, a Selected reading az összehasonlításhoz kiválasztott értékeket, a Last read a legutóbbi kiolvasást mutatja. A narancssárga ↑ magasabb, a türkiz ↓ alacsonyabb értéket jelez az alapértékhez képest. A gondolatjel hiányzó adatot jelent. Az összehasonlítás nem ír a dekóderbe.

![A Szergej CV3 értéke 20-ról 10-re csökkent, a CV5 190-ről 200-ra nőtt. A CV4 változatlanul 15. A CV2 alapértéke hiányzik, így a kiolvasott 0 mellett nincs nyíl.](images/dlg-compare.png)

## Program decoder · PROG és tartományolvasás

PROG módban csak a kiválasztott mozdony legyen az elkülönített programozóvágányon. A Hub művelet előtt ellenőrzi a címet. A Read CV egy értéket kér le. A Read 10 common CVs a tíz gyakori CV-t olvassa. A First CV és Last CV határozza meg a tartományt, mindkét szélső értékkel együtt. A Read range gombon ellenőrizd a darabszámot.

![Az 1–29 tartomány 29 CV-t jelent. A Write CV ténylegesen módosítja a dekódert.](images/dlg-program.png)

## POM · Fővágány és bitszerkesztő

A POM a kiválasztott DCC-címet használja. Az olvasáshoz a központnak támogatnia kell a RailCom-visszajelzést, és azt a dekóderen is engedélyezni kell. Válasz nélkül időtúllépést kapsz. POM-ban nincs automatikus írásellenőrzés. Ne módosítsd így a mozdony címét. A CV neve melletti nyíl magyarázatot nyit. Írás előtt ellenőrizd a dekóder saját leírását.

![A beírt példa DEC 20 = HEX 0x14 = BIN 00010100. A b4 és b2 aktív. Az értéket nem írtuk ki a dekóderre.](images/dlg-bits.png)

## Statistics · A teljes mozdonypark

A felső négy érték a teljes állományt összesíti. A Fleet comparison jobb felső kapcsolóival válassz távolságot vagy üzemidőt. A Daily a szerver indulása óta gyűjtött érték, a Total az összesített adat. Az ábrán a Total km szerinti sorrend látható.

![A példában a Bobó 549,11 km-rel vezet, utána a Szergej következik 540,67 km-rel.](images/dlg-rank.png)

## Egyetlen mozdony adatainak ellenőrzése

Görgess a diagram alá, és keresd meg a mozdonyt a neve és címe alapján. A táblázat négy oszlopa egymás mellett mutatja az aktuális és összesített adatokat. Az alsó Fleet total sor minden felsorolt gépet tartalmaz, az inaktívakat is.

![A #12 sorában 22,4 üzemóra szerepel. A 62,42 óra a hat mozdony együttes értéke.](images/dlg-numbers.png)

## Kiegészítődekóder · DCC-cím beállítása

DCC-EX, LocoNet és Z21 használatakor nyisd meg a programozóoldal DCC-cím beállítása fülét. Ellenőrizd, hogy az új címen más eszköz nem fog váratlanul átváltani. Állítsd a kiegészítődekódert a saját útmutatója szerint programozási módba, írd be a címet, majd az egyik iránygombbal küldj kapcsolási parancsot a MAIN kimenetre. Ellenőrizd a dekóder visszajelzését. Ez a művelet a kapcsolási cím beállítására szolgál. A mozdony címét a programozóvágányon állítsd be.

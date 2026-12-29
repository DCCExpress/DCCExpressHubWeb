# Locomotives – Mozdonyok beállítása

Nyisd meg a Layout Panel felső eszköztárán a LOCOS ablakot. A Csörgő 2182 példáján beállítjuk a vezérlőgombokat, majd a Szergejen megnézzük, hogyan hat a szerelvény hossza a fékpróbára. A képekre kattintva a mezőket eredeti felbontásban láthatod.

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

## Advanced settings · A szerelvény méretei

Válaszd ki a Train type értékét. A Locomotive length (mm) mezőbe a mozdony hosszát írd, a Total wagon length (mm) mezőbe pedig az összes kocsi együttes hosszát, a mozdony nélkül. Ha a Szergej 200 mm hosszú, és két 80 mm-es kocsit kapcsolsz hozzá, a két mezőbe 200 és 160 kerül. A teljes szerelvény így 360 mm. A Forward nyíl irányában a mozdony Pull esetén húzza, Push esetén tolja a kocsikat. A hosszakat mindkét esetben ugyanúgy add meg.

![A Train clearance margin külön tartalék. Az Entire train electrically detectable csak akkor indokolt, ha az utolsó jármű is megbízhatóan foglaltságot jelez. Egyébként az OFF után még maradhat kocsi a blokkban.](images/dlg-train.png)

## Mechanical counters · Kilométer és üzemóra

A Kilometre counter és az Operating hours az adott gép számlálóértékei. A Calibrated maximum speed a km/h kijelzés számításához használt sebesség. A sebesség kijelzési módját, a számlálók láthatóságát, méretét és tizedesjegyeit a LocoPanel fogaskerekénél állíthatod. A Last run / stopped at mezőben az utolsó rögzített időpontot keresd.

![A 120 km/h a kijelzés kalibrációja. A DCC-fokozatokat a General fülön állítod.](images/loco-values.png)

## Precision Braking · Kell állítanom a dekóderen a fékpróba előtt?

Az első fékpróbához általában megtarthatod a jelenlegi beállításokat. A CV (Configuration Variable) a dekóderben tárolt, számozott beállítás. A szám azt jelöli, mit állítasz, a hozzá tartozó érték pedig azt, hogyan viselkedjen a mozdony. A fékpróbán te méred meg, hol állt meg a vonat eleje. A megadott távolságból a Hub kiszámítja, mennyit várjon a belépési jel után, mielőtt nulla sebességet kér. A CV3 és a CV4 segít megérteni, miért viselkedik így a mozdony.

## CV3 – Elég hosszú a gyorsításhoz a pálya?

A CV3 (Acceleration) a gyorsítást szabályozza. Nagyobb értéknél a mozdony lassabban éri el a beállított utazósebességet, kisebbnél hamarabb. Ha a célblokk érzékelőjénél még gyorsul, a mérés félrevezető lehet. Először válassz hosszabb utat a gyorsításhoz. A CV3-at akkor csökkentsd, ha azt szeretnéd, hogy a mozdony a többi menetben is gyorsabban érje el az utazósebességet.

## CV4 – Miért gurul még a mozdony a nullparancs után?

A CV4 (Deceleration) a lassítást szabályozza. Azonos sebességről nagyobb értéknél általában finomabban, hosszabb úton áll meg a mozdony, kisebbnél határozottabban, rövidebb úton. Ha már a blokkba lépéskor nulla sebességet kér a Hub, de a vonat így is túlfut a célon, próbálj kisebb utazósebességet vagy csökkentsd a CV4 értékét. Módosítás előtt jegyezd fel az eredeti értéket. Egyszerre csak egy dolgon változtass, majd ismételd meg a fékpróbát mindkét használt irányban.

## Útvonalválasztás a fékpróbához

A kísérleti próba valódi sebességparancsokat küld, és nem foglal útvonalat. Csak fizikailag elkülönített, szabad, felügyelt tesztpályán használd, elérhető vészleállítással. Mentsd a mozdony beállításait. A Select Route ablakban ellenőrizd a kezdőblokkot, a Via útvonalat, az irányt és a visszautat. A célblokk foglaltságérzékelője a viszonyítási pont. Reed üzemmódban a próba nem indítható.

![A1 és C1 között B1-en és B2-n át is van út. A Via dönt, a Return oszlop jelzi a visszaút elérhetőségét.](images/dlg-route.png)

## Két különböző távolság

A Hub minden menetben újra méri a sebességet. A Travel distance mezőbe az induló blokk felszabadulása (OFF) és a célblokk foglalttá válása (ON) között megtett utat írd. Mindkét irányban az OFF jelnek kell előbb érkeznie. Ha a két foglaltság átfed, válassz hosszabb mérési szakaszt. A próba nem használ mentett sebességkalibrációt. Útvonalváltáskor add meg az új útvonalhoz tartozó mérési utat.

![A példában 2110 mm a mérési út. Megállás után a szélső piros nyilak szerint mérj a célblokk belépési határától a vonat elejéig. C-ben balról, A-ban jobbról mérj, és mindkét irányban pozitív értéket adj meg milliméterben.](images/dlg-geometry.png)

## Miért szürke a Start trial?

A Desired front clearance a vonat eleje és a blokk vége között kívánt hely. A képen 360 mm a szerelvény, 400 mm a blokk. Összesen 40 mm marad a két végén, így az elöl kért 200 mm nem fér el. Ellenőrizd mindkét blokkot. A vonatnak belépés előtt el kell érnie az utazósebességét. Az elkülönítést csak akkor igazold vissza, ha a feltételek tényleg teljesülnek.

![A figyelmeztetés az új próba feltételeit vizsgálja. Egy korábban elfogadott profil ettől még látható marad.](images/dlg-trial.png)

## Mérés és jóváhagyás

Az ARRIVED azt jelzi, hogy a célérzékelő foglaltságot jelzett. Várd meg a teljes megállást, majd írd be a mért befutást. A pozitív Last error túlfutást, a negatív korai megállást jelent. Ha a Hub eltérést jelez, mérj újra. Ha nem engedi rögzíteni a mérést, ellenőrizd a beírt értéket, a mérési utat és az érzékelők jelzési sorrendjét. Az OK után a vonat visszaindulhat. Az OK – Approved elfogadja az eredményt és lezárja a próbát. Az Abort megszakítja a próbát.

![A Szergej mentett profilja három-három próbából áll. A Next hold a nullás sebességparancs előtti késleltetés. DCC 20-nál előre 2,881 s, hátra 6,960 s.](images/dlg-profile.png)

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

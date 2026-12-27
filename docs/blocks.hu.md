# Blokkok és megállás

A blokk a pálya névvel ellátott szakasza, ahol a Hub egy vonat helyét nyilvántartja. A B1 példáján végigvesszük, mit állíts be az első menethez. Precíziós fékezésnél a Configure ablakot nyugodtan kihagyhatod. A megállás helyét a Stopping position alatt választhatod meg.

## 1. Jelöld ki a blokkot

Szerkesztő módban kattints a blokk szürke téglalapjára. Ha a jobb oldalon Label jelenik meg, a feliratot jelölted ki. Kattints a téglalap másik végére. A megfelelő panel címe Track Block.

![A piros keret a kijelölt B1 blokkot mutatja. Alatta a B2-ben áll egy vonat.](images/blk-pick.png)

## Név, hossz és érzékelőcím

Adj a blokknak egyedi nevet. A Length mezőbe a ténylegesen használható hosszt írd milliméterben. A Sensor address a blokk saját visszajelzőjének címe. B1 neve, 400 mm-es hossza, #1006 érzékelője és a mozdony DCC-címe négy külön adat. A RailCom jelölést megfelelő visszajelzővel használd. Ugyanezt az érzékelőcímet használja, és nem pótolja a foglaltságjelzést.

![A 400 és az 1006 ennek a pályának az adatai. A saját pályádon mérj és ellenőrizd a címet.](images/blk-base.png)

## Block type és Station

A Block type a vágány szerepét írja le. Például a Normal átmenő vágány, a Terminal station végállomás, a Staging rejtett tároló. A Station mezőben az azonos állomáshoz tartozó blokkokat csoportosíthatod. A megállást a menet célja és a fékezési mód határozza meg. A típustól még nem lesz B1 tervezett megálló. Mentsd a pályát a Ctrl+S billentyűkkel. A Station mező három pontjánál hozd létre vagy válaszd ki az állomást, majd ments. B1 és B2 csoportosításához mindkét blokknál ugyanazt a sort válaszd ki. A 17. fejezet Station-to-Station példája a teljes beállítást bemutatja.

![B1 átmenő vágányként is lehet egy menet célja.](images/blk-type.png)

## 2. Melyik beállítást használd?

A jobb oldali fogaskerékkel nyisd meg a Settings panelt. Az Automation detection mode az egész pályára érvényes. Folyamatos érzékeléshez válaszd az Occupancy módot. Betanított fékezéshez kapcsold be a Precision braking funkciót is. Hagyományos időzítéshez hagyd kikapcsolva. Mágnessel működő pontérzékelőhöz a Reed / Point mód való. Módot álló forgalomnál válts.

![A képen a precíziós fékezés aktív. A Reed / Point csak a kapcsoló kikapcsolása után választható.](images/blk-settings.png)

## 3. Precíziós fékezés · Kell a Configure?

Nem. Az A1 → B1 menetben a Hub A1 saját érzékelőjének felszabadulását és B1 saját érzékelőjének bekapcsolását figyeli. A fékezés időzítését B1 belépési jele indítja. A Hub ehhez a menethez félreteszi a Configure egyedi Arrival, Arrived és Leave feltételeit és mindhárom késleltetést. Az értékek megmaradnak a hagyományos módhoz. A váltók és a többi szakasz biztonsági ellenőrzése továbbra is érvényes.

![Az Advanced settings alatt látható Configure gombbal a hagyományos beállításokat érheted el. A megállási pontot a fölötte lévő gombbal módosítsd.](images/blk-extra.png)

## Automatikus megállás a blokk végén

A Stopping position megnyitása sem kötelező. Ha nincs mentett megállási pont, az Automatic · block end érvényes. A teljes blokk legyen érzékelt. A példában a 400 mm-es B1-be 360 mm-es szerelvény érkezik, a beállított összes tartalék 10 mm. A Hub legalább 5 mm-t hagy mindkét végén. Automatikus módban a vonat eleje 5 mm-re kerül a kijárattól, a vége 35 mm-re a bejárattól.

![A zöld sáv jelzi a teljes szerelvényt, a narancssárga vonal a célt. A járműrajz nem méretarányos.](images/blk-auto.png)

## Stopping position · Középre állítás

A Preview train mezőben válaszd ki az ellenőrizni kívánt szerelvényt. A választás csak az előnézetre szolgál. A mentett szabály a blokk minden vonatára érvényes az adott irányban. A Forward és Reverse külön állítható. A Center train a fennmaradó 40 mm-t egyenlően osztja el. Az ellenkező irányban maradhat az automatikus cél.

![Előre 20–20 mm marad. Hátramenetben az ábrán balra van a kijárat. Mindig a nyilat és az Entry, Exit feliratokat kövesd.](images/blk-middle.png)

## Vonat eleje vagy vége egy adott pontnál

A Train front távolságát a kijárattól visszafelé mérd a vonat elejéig. A Train rear távolságát a bejárattól a vonat végéig mérd. Így például a vonat elejét jelzőhöz, a végét határjelzőhöz igazíthatod. A példában 5–35 mm választható. A 40 mm-ből legalább 5 mm-nek a túloldalon is meg kell maradnia. Mentés előtt mindkét irányt ellenőrizd a leghosszabb szerelvénnyel is.

![Fent az eleje 20 mm-re áll a kijárattól. Lent a vége 10 mm-re áll a bejárattól. Toláskor az első kocsi is lehet a vonat eleje.](images/blk-offset.png)

## Mit ellenőrizz indulás előtt?

Futtasd a CHECK ellenőrzést. Mérd meg az induló, a köztes és a célblokkot is. A mozdonynak a kocsikkal és a teljes tartalékkal együtt el kell férnie. Az adott menetirányhoz a beállított utazósebességen jóváhagyott fékpróba kell. A vonat már belépéskor érje el ezt a sebességet. A Hub a belépéstől számolja, mikor adjon nulla sebességparancsot. A dekóder ezután még lassít. A rajzon látható hely tervezett cél, az első próbán mérd meg a tényleges megállást.

## 4. Hagyományos megállás foglaltságérzékelővel

Az Occupancy mód folyamatos foglaltságot vár. Első próbára kapcsold ki a Precision braking funkciót, hagyd üresen az egyedi feltételeket, és minden blokkhoz állíts be saját érzékelőt. A célblokk ON jelére a Hub felismeri az érkezést. A kiinduló blokk felszabadulásához a korábban foglalt szakasznak OFF állapotba kell kerülnie.

![A Sensor OFF delay a rövid jelkimaradásokat szűri. A példában 250 ms-ig folyamatos OFF kell a felszabaduláshoz. Az ON azonnali.](images/blk-classic.png)

## Hol találod a Configure gombot?

Nyisd meg a blokk tulajdonságait. Kikapcsolt precíziós fékezésnél a Block events résznél találod a Configure gombot. Itt adhatod meg, milyen érzékelőállapotokra és mennyi ideig várjon a Hub az egyes eseményeknél. Egyszerű pályán az alapértékekkel is indulhatsz.

![A 6-os jelvény négy feltételt és két beállított késleltetést számol a két irányban együtt.](images/blk-normal.png)

## Arrival és Arrived · Közeledik vagy megérkezett?

Az A1 → B1 menetnél B1-ben az Arrival a közeledés eseménye. Üresen hagyva a Hub a menet utolsó szakaszán külön érzékelő nélkül is jelezheti a közeledést. Az Arrived a tényleges érkezés feltétele. Foglaltságérzékelésnél B1 saját érzékelőjének mindenképpen aktívnak kell lennie. Minden hozzáadott feltételnek egyszerre kell teljesülnie. Ismeretlen állapot nem számít OFF-nak.

![Forward · B1 vár, amíg #1005 OFF és #1006 ON egyszerre teljesül. A felső rajz a környezetet mutatja. A feltételeket a listában olvasd le.](images/blk-config.png)

## Reverse és Leave · Melyik blokkot szerkeszd?

A Forward és Reverse fülek a pálya szerinti irányokat követik. A célblokknál a belépés irányát, az induló blokknál a kilépés irányát nézd. A1 → B1 esetén az A1-ben beállított Leave szabályozza a távozás eseményét. A B1-ben megadott Leave akkor számít majd, amikor onnan indul a vonat. A Leave késleltetése a távozás jelzését és a szakasz lezárását is késleltetheti.

![Reverse · B1 ezúttal #1006 ON és #1022 OFF jelet vár. Másolás után ellenőrizd a címeket, mert a másolás felülírja a másik irányt, és nem cseréli fel az érzékelőket.](images/blk-reverse.png)

## Érzékelő hozzáadása

Az eseménynél válaszd az Add sensor gombot, keresd meg a címet, majd válaszd ki az ON vagy OFF állapotot. Csak akkor kérj egy szomszédos szakaszra OFF jelet, ha az biztosan felszabadul, miközben a célblokk még foglalt. Ha a vonat mindkét szakaszon áll, a Hub tovább várhat az érkezésre.

![A címet a tényleges visszajelzés alapján válaszd ki. A felesleges sort a kuka ikonnal törölheted.](images/blk-sensors.png)

## Arrived késleltetés · Mennyit gurul még?

A célállomáson az Arrived feltételeinek teljesülése után a Hub kivárja a megadott időt az esemény feldolgozása és a megállási parancs előtt. A képen 2000 ms két másodperc. Ha a vonat 50 mm/s sebességgel halad, ezalatt körülbelül 100 mm-t tesz meg, és utána még fékez. Kezdj 0 ms-mal. A megállás utáni várakozást az állomási vagy szekvenciális menetben állítsd be.

![A 2000 ms csak példa. Az Arrival késleltetése a közeledés eseményéhez tartozik.](images/blk-delay.png)

## Miért késik még mindig a megállás?

A feltételsorok törlése után külön nullázd az Arrived késleltetését mindkét irányban. Mentsd a beállításokat a Save gombbal. Ha csak az egyik irányban fut túl a vonat, először az adott irány fülét ellenőrizd.

![Az Arrived lista már üres, de a 2000 ms továbbra is érvényes.](images/blk-default.png)

## 5. Reed / Point · Egy impulzus a vonat áthaladásakor

Kapcsold ki a Precision braking funkciót, majd válaszd a Reed / Point módot. Rendeld a mozdonyt az induló blokkhoz. Az útvonal minden további blokkjához, a köztesekhez is, saját pontérzékelő kell. A Hub a várt blokk új ON impulzusát akkor is felismerheti, ha a mágnes már elhaladt. Az OFF csak azt jelenti, hogy a mágnes nincs az érintkezőnél. A szerelvény vége még a blokkban lehet.

![A reed relé a mágnes helyét jelzi. A megállásnál számolj a mágnes és a vonat eleje közötti távolsággal és a fékúttal is.](images/blk-reed.png)

## Reed relé és Configure · Mi marad érvényben?

Első próbára hagyd üresen a feltételeket, és állítsd a késleltetéseket nullára. A reed üzem a várt érkezéshez nem várja meg az Arrived egyedi érzékelőlistáját, de az Arrived késleltetése továbbra is érvényes. A Leave érzékelőfeltételei és késleltetése kimaradnak. Az Arrival külön közeledési esemény marad. A Hub a vonat helyét a hozzárendelés és a várt útvonal alapján követi.

![Ellenőrizd mindkét irányt, különösen ha előzőleg foglaltságérzékeléssel használtad a pályát.](images/blk-zero.png)

## Első próba · A1 → B1

Egyetlen vonattal, szabad útvonalon próbálj. Előbb kézi menetben ellenőrizd a visszajelzések sorrendjét, majd indíts Quick Route menetet B1-be. Ha a Hub vár, nézd meg a Traffic control panelen, melyik jel hiányzik. Ha váratlan reed impulzus miatt vészleállítás történt, ellenőrizd a tényleges vonathelyzetet, a várt blokkot, a címet és a váltókat. Ne kattintással pótold a hiányzó jelet. Csak a hiba tisztázása után oldd fel a vészleállítást.

## 6. Flow Editor · Ki küldi az eseményt?

B1 saját érzékelője a #1006. Amikor bekapcsol, a Hub megkapja a #1006 ON jelzést. Kézi vezetéskor a vonatkövetés ettől akár B1-be is átteheti a mozdonyt a rajzon. Vonat eseményt azonban csak a Hub által vezérelt menet küld, például a Quick Route vagy a szekvenciális menet. A Configure azt szabályozza, hogy a menet mikor tekint egy feltételt teljesültnek. Egy érzékelő felvétele ide önmagában nem indít Flow-t.

## Szenzor esemény vagy Vonat esemény?

Ha minden #1006 ON jelzéskor szeretnél hangot, kézi vezetésnél is, válaszd a Szenzor esemény → Hang lejátszása ágat. Ha csak a B1-be irányított vonat igazolt érkezésekor kell bemondás, válaszd a Vonat esemény → Hang lejátszása ágat, az arrived típust és a B1 blokkszűrőt. Üres Configure mellett is működik. Egy menetben mindkét ág lefuthat, ezért ugyanahhoz a bemondáshoz csak az egyiket használd. Mentsd és engedélyezd a Flow oldalt.

## Mire való a másik két bemenet?

A Mozdony esemény a mozdony címéhez tartozó sebesség, menetirány vagy funkciók változását figyeli. A Blokk esemény a Hubban tárolt blokkállapot változására reagál, például ha megváltozik a hozzárendelt mozdony. Ha egy konkrét mozdony érkezését várod, a Vonat esemény bemenetnél szűrj a blokk mellett a mozdony címére is.

## „Vonat érkezik” · Bemondás B1 előtt

Hagyományos Occupancy módban nyisd meg a B1 → Configure ablakot. A belépés irányánál az Arrival listába vedd fel a B1 előtti érzékelőt, például #1005 ON állapottal. Kezdj 0 ms késleltetéssel. A Flow Editorban kösd össze a Vonat esemény → Hang lejátszása (Play Audio) elemeket. Eseménytípusnak válaszd az arrival értéket, blokknak B1-et, majd válaszd ki a bemondás hangfájlját. A feltétel állapotot vizsgál. Ha #1005 már aktív, a bemondás rögtön elindulhat. Az arrived értéket akkor válaszd, ha a célblokkba érkezést szeretnéd jelezni. Ekkor a vonat még gurulhat.

## Hagyományos Occupancy · „A vonat elhagyta az állomást” · A1 → B1

A távozáshoz a Vonat esemény bemenetnél az induló A1 blokkot és a leave értéket válaszd. Csatlakoztass egy másik hangfájlt a Hang lejátszása elemmel. Hagyományos foglaltságérzékelésnél üres Leave listával a Hub a korábban foglalt A1 felszabadulását figyeli. Saját feltételekkel és késleltetéssel módosíthatod a jelzés idejét. Ha csak a mozdony vesz fel áramot, az utolsó kocsi még A1-ben lehet.

## Occupancy · Mit kapsz üres Configure mellett?

A1 → B1 menetben a Hub az utolsó bevezető szakaszon küldheti a B1-hez tartozó arrival eseményt. Ha az útvonalon nincs ilyen szakasz, a közeledést approach jelzi. Mindkettőt kiválaszthatod egy Vonat esemény bemeneten. A közeledés akár a belépéssel egyszerre is jelezhet. A B1-hez tartozó arrived feltétele a saját érzékelő ON jelzése, az A1-hez tartozó leave feltétele a korábban foglalt A1 felszabadulása. A két esemény sorrendje a pályától és a vonat hosszától függ.

## Precíziós fékezés · Megmaradnak a vonatesemények?

Igen. A menet a fenti alapfeltételeket használja. A Configure egyedi érzékelőlistái és késleltetései ilyenkor a Vonat esemény időpontját sem módosítják. Ha kifejezetten a B1 előtti #1005 ON jelre szeretnél bemondást, válaszd a Szenzor eseményt. A B1-hez tartozó arrived a belépés visszaigazolása. A fékezés még tarthat.

## Reed / Point · Melyik bemondásra számíthatsz?

Az érkezéshez használd a B1-re szűrt arrived eseményt. A Hub a várt impulzust figyeli, és az Arrived késleltetése érvényes marad. A köztes szakaszok figyelése kimarad, ezért alapbeállítással elmaradhat az előzetes bemondás. Egyedi Arrival feltétel kiválthat arrival eseményt, ha a Hub az ellenőrzéskor teljesülve látja. Rövid impulzushoz közvetlen Szenzor eseményt használj. Ismételt ON jelzés újra elindíthatja a hangot.

## Reed / Point · Távozás az A1 blokkból

A1 blokkhoz reed módban nem érkezik leave esemény. Az A1-re szűrt afterLeave a menetszakasz végén jelzi a logikai távozást. Egy szakaszhoz tartozó leave ettől még megjelenhet, ezért fontos a blokkszűrő. Sem az afterLeave, sem a reed érintkező OFF jele nem igazolja, hogy az utolsó kocsi is elhagyta A1-et.

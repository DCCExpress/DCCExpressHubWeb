# Szekvenciális menet

A Szergej A1-ből C1-be megy B1-en át. Ott 10 másodpercet vár, majd B2-n át tér vissza A1-be. Ehhez két útvonalat válassz. B1 és B2 csak az út része, külön sort egyiknek sem kell felvenned.

## 1. Nyisd meg a menetszerkesztőt

A jobb oldali Automation panelen válaszd a Movements → Sequential fület, majd a New gombot. Az egyszeri félautomata menethez elég a Quick Route. Itt akkor érdemes tervet készíteni, ha ugyanazt az utat újra bejárnád, megállót iktatnál be vagy másik vágányon jönnél vissza.

![A Sequential melletti szám a mentett szekvenciák száma. A New új tervet nyit.](images/seq-open.png)

## 2. Adj nevet a menetnek

Írd be az A1 → C1 → A1 nevet. Ez csak felirat. Az útvonalakat az Add route gombbal választod ki. Az Enabled kapcsoló engedélyezi az indítást. A sebességet a Hub az induló mozdony beállításaiból veszi.

![Az Add route balra lent nyitja meg az útvonalválasztót.](images/seq-new.png)

## 3. Odaút B1-en át

Írd a FROM mezőbe az A1, a TO mezőbe a C1 nevet. A Path oszlopban mindkét sor azonosnak tűnik. A Block path mutatja a különbséget. Az A1 → B1 → C1 sor végén kattints a Select gombra. A másik sor B2-n vinne át.

![A blokksor alatt a szakaszok és a szükséges váltóállások segítenek megkülönböztetni a változatokat.](images/seq-pick.png)

## 4. Visszaút B2-n át

Kattints újra az Add route gombra. A FROM már C1, mert ott ér véget az odaút. Írd be célként az A1-et és válaszd a C1 → B2 → A1 sort. Ha nincs találat, töröld a célszűrőt. Ha így sem látod a kívánt kapcsolatot, ellenőrizd a mentett útvonalakat a Routes ablakban.

![A visszaút irányát a kiválasztott útvonal adja. A példában a REVERSE jelölés narancssárga.](images/seq-return.png)

## 5. Állítsd be a várakozásokat

A Before departure mezőben állíts be 15 másodpercet. Az első sor végén, az On arrival · C1 mellett adj meg 10-et. A visszaút végén maradjon 0. Hagyd kikapcsolva a Repeat sequence kapcsolót, így a vonat egyszer járja be a tervet és A1-ben befejezi a menetet. A 0 másodperc itt nem jelent továbbhaladást.

![A cím alatt a Path mutatja a teljes blokksort. Csak az utolsó útvonal cserélhető a ceruzával vagy törölhető a kukával. Korábbi módosításhoz haladj visszafelé.](images/seq-editor.png)

## 6. Megállás vagy áthaladás?

A Fixed wait rögzített időt ad meg. A Random wait esetén alsó és felső határt állítasz be, például 5 és 20 másodpercet. A Pass through két sort egyetlen folyamatos menetté kapcsol. Ehhez pontosan egy mentett útvonalnak kell lefednie a két sort együtt, irányváltás nélkül. C1-ben megfordulunk, ezért itt maradjon Fixed wait. A köztes B1-ben nincs tervezett várakozás, de váltóállítás vagy foglaltság miatt megtorpanhat a vonat.

![A várakozási módot az érkezési sorban válaszd ki. Irányváltáshoz a 0 másodperces fix megállás is használható.](images/seq-waits.png)

## 7. Mentsd és ellenőrizd a kártyát

Kattints a Save gombra, majd a kártya jobb szélén a nyílra. Olvasd össze a két útvonalat és a mellettük szereplő időket. Az IDLE azt jelenti, hogy a terv még nem fut. Indítás előtt ellenőrizd, hogy a 12-es mozdony valóban A1-ben áll, a hozzárendelés helyes, a visszajelzés működik és másik menet nem vezérli.

![A zöld háromszög az első blokkból indít. A lila ceruza a mentett tervet nyitja meg.](images/seq-details.png)

## 8. Indulás előtt

A zöld háromszögre kattintva elindítod a szekvenciát. A példában a vonat még 15 másodpercig A1-ben marad. A narancssárga WAITING alatt a Waiting before departure szöveg megerősíti, hogy tervezett várakozás zajlik. Nem kell még egyszer indítani vagy kézzel sebességet adni.

![A kiemelt Start · A1 sorhoz tartozik a 15 másodperc.](images/seq-waiting.png)

## 9. Menet közben

A Running route 1/2 az első kiválasztott útvonalat jelenti. A vonat B1-en áthaladva is az első útvonalon marad. A második akkor kezdődik, amikor C1-ből elindul visszafelé. A zöld sor önmagában nem igazolja, hogy a teljes út szabad.

![A szimulációban az első útvonal aktív. A kártyán a teljes A1 → B1 → C1 sor kiemelt.](images/seq-running.png)

## 10. Megérkezés C1-be

C1-ben a vonat megáll. A Stopped at C1 · waiting 10 s üzenet a beállított tartózkodást jelzi. A szekvencia még fut. Az irányváltáshoz nem kell kézzel megfordítanod a mozdonyt a vezérlőn.

![A narancssárga C1 és a kártya alján látható üzenet együtt mutatja, hol és miért áll a vonat.](images/seq-arrival.png)

## 11. Visszaút és befejezés

A 2/2 jelzésnél a C1 → B2 → A1 sor aktív. Ha korábban fejeznéd be, a zászlóval kérj befejezést a következő blokknál. A négyzet (Stop) megszakítja a menetet, így a vonat két blokk között is maradhat. Az X (Abort) az aktív menetet vészleállítással szakítja meg. Veszély esetén azonnal használd az E-STOP-ot.

![A zászló, a négyzet és az X a három ponttól jobbra van. A felső Stop All és Abort All több menetet érinthet.](images/seq-back.png)

## 12. Visszaérkezés A1-be

A COMPLETED állapot lezárt menetet jelent. Ismétléshez nyisd meg a tervet a ceruzával, és kapcsold be a Repeat sequence lehetőséget. Ez akkor érhető el, ha az utolsó útvonal célja az első indulóblokk. Ha új sort adnál hozzá, előbb kapcsold ki az ismétlést.

![Az egyszeri szimulált menet A1-ben ért véget. A terv megmarad a következő indításhoz.](images/seq-complete.png)

## Egy kör vagy ismétlés?

Csak sikeres egyszeri próba után kapcsold be az ismétlést. A visszatéréskor a szerelvénynek teljesen el kell férnie A1-ben, és a következő induláshoz is szabad útra lesz szüksége.

![Bekapcsolt ismétlésnél az Add route gomb inaktív.](images/seq-repeat.png)

## Másik indulási hely

A hárompontos menüben a Start from current block akkor hasznos, ha a mozdony már egy olyan blokkban áll, ahonnan folytatható a terv. A Go to starting block előbb az első blokkba viszi a mozdonyt. Ehhez a jelenlegi helyéről mentett útvonalnak kell vezetnie a kezdőblokkba.

![A három pont a zöld indítógomb mellett van. Az első lehetőség a tervbe kapcsolódik be, a második odavezet a kezdőponthoz.](images/seq-options.png)

## Ha egy blokk többször szerepel

Válaszd ki a mozdonyt, majd a Start at sequence step mezőben nézd meg a sorszámot és a következő célt. Ha A1-ből egyszer C1, később C2 következik, a kívánt folytatás szerint válassz. Csak azután nyomd meg a Start gombot, hogy a tényleges helyet és irányt ellenőrizted.

![A példában a 12-es mozdony A1-ben van. Az első lépés C1-be vezet.](images/seq-from.png)

## Odamenet az első blokkhoz

Ha a vonat a terven kívül áll, a Go to starting block ablakban válaszd ki az odamenetre alkalmas mozdonyt. A Start már vonatmozgást kér. A Hub először A1-be vezeti a vonatot, majd az ott megadott indulási várakozás után kezdi az első útvonalat.

![Indítás előtt ellenőrizd az odamenetet is. A Cancel bezárja az ablakot.](images/seq-approach.png)

## Miért nem menthető az áthaladás?

A példában C1-nél áthaladást választottunk, de ugyanott irányt is váltunk. Állítsd vissza a C1 érkezési sorát Fixed wait módra és írd be a 10 másodpercet. Ha egyenes továbbhaladásnál sem működik az összekapcsolás, válaszd ki egyben a teljes utat, vagy tervezz megállást a két útvonal közös blokkjába.

![A figyelmeztetés megnevezi a hibás blokkot. Itt a menet tervén kell változtatni.](images/seq-pass.png)

## Hiba · Nem indul el

A képen a Hub nem ismeri A1 érzékelőjének állapotát. Az UNKNOWN nem jelent szabad blokkot. Ellenőrizd az érzékelő címét, a visszajelző kapcsolatot és a mozdony hozzárendelését. Ha precíziós fékezést használsz, mindkét irányban ellenőrizd a betanított utazósebességet és a blokkhosszakat is.

![A #1001 ebben a példában az induló blokk érzékelője. A saját pályádon más lehet a cím.](images/seq-blocked.png)

## Figyelem · Váratlan foglaltság

A szimulációban a C1 jelzését túl korán adtuk meg. Hiába szerepel C1 a tervben, a Hub még nem engedélyezte a belépést. Ilyenkor vészleállítás történhet. Ellenőrizd a vonatok valódi helyét, a váltókat és az érzékelők sorrendjét. Ne kapcsold át kézzel a jelzést a továbbhaladás kikényszerítéséhez.

![Az Acknowledge nyugtázza az üzenetet. A vészleállítás feloldása előtt keresd meg az okot.](images/seq-fault.png)

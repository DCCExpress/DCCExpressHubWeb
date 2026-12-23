# Pályatervezés, orientáció és útvonalak

Képzeld el, hogy egy kis A matricát ragasztasz a mozdony egyik végére. Ha tolatni kezdesz, a matrica a helyén marad. Ha felemeled és megfordítod a mozdonyt, a matrica már a másik irányba néz. Az első esetben a menetirány változik, a másodikban az orientáció.

## 1. Melyik a mozdony A vége?

A Hubban azt a véget tekintsd A végnek, amelyik a LocoPanel Forward parancsára menet közben elöl halad. Két egyforma vezetőállásnál válassz egy jól felismerhető részletet, például a vezetőállás számát. A kis A betű tolatáskor a mozdony hátul haladó végén lesz. Ha kocsikat tolsz, a teljes vonat legeleje akár egy kocsi is lehet.

## 2. Hol van a pályán az előre?

A pályán is kell egy viszonyítási irány. Nyomj E-t, majd a + menü Railway elements lapján válaszd a Direction elemet. Illeszd a vágányba egy egyenes helyére. A zöld nyíl jelöli, merre van ott a pálya szerinti előre. Az R billentyűvel forgathatod. A Hub végigköveti a csatlakozásokat, így egy ív túloldalán az előre akár a képernyő bal széle felé is mutathat. A gráfépítéshez a teljes pályán pontosan egy Direction elem szükséges. Ha hiányzik, cserélj egy egyenes sínt Direction elemre. Ha több van, a feleslegeseket cseréld vissza egyenes sínre. A félkész pályát így is mentheted. Csak a jelölővel összekötött vágányok kapnak tőle referenciairányt.

![A Direction elem a bal felső sarokban található.](images/help-picker.png)

## 3. Normal vagy Reversed? Próbáld ki!

A példában a pálya szerinti előre jobbra mutat. Ha az A vég is jobbra néz, válaszd a Normal beállítást. Ha balra néz, válaszd a Reversed beállítást. Először csak a menetirányt váltsd át, utána fordítsd meg a mozdonyt is. A zöld nyíl a pályáé, a narancssárga a haladásé.

A próba során a Bobó dekódere mindig az A vég felé hajt DCC Forward parancsra. Nyomd meg az Alaphelyzet gombot, majd kapcsold be az Inverted kapcsolót. A kézi Forward most DCC Reverse parancsot küld. Az A vég továbbra is jobbra néz, de a Bobó balra indul.

Most válaszd a Reversed állást. Ezzel megfordítod a modellt a rajzon. A DCC-parancs változatlan, a Bobó mégis jobbra indul. A saját mozdonyodon csak akkor fordítsd meg a DCC-parancsot, ha a dekóder fordítva hajtja a motort.

## 4. Így állítsd be a saját mozdonyodat

Szabad, egyenes vágányon kis sebességgel ellenőrizd, melyik vég indul elöl a kézi Forward parancsra, majd állj meg. Hasonlítsd össze ezt a véget a blokk helyi előre irányával. A blokkhoz rendeléskor a Locomotive orientation ablakban válassz Normal vagy Reversed állást. A LocoPanelen álló, aktív menethez nem tartozó mozdonynál is javíthatod. Ha kézzel megfordítod a modellt, ellenőrizd újra.

![A LocoPanel képén Normal esetén jobb oldalt, Reversed esetén bal oldalt van az A. A pályarajzon a jelölés a blokk helyi irányát is követi.](images/loco-control.png)

## Miért más a kézi Forward és az útvonal Forward jelölése?

A LocoPanel Forward gombjával az A vég felé vezetsz. A Routes ablakban a Forward az induló blokk pálya szerinti iránya. Ha az útvonal jobbra indul és ott jobbra van az előre, a Hub Normal állásnál a mozdonyt előre, Reversed állásnál hátra vezérli. A vonat mindkét esetben jobbra indul. A mozdony beállításainál az Invert DCC command direction a dekóder parancsait és visszajelzéseit cseréli fel. Ezt a dekóderhez igazítsd, és hagyd változatlanul, amikor megfordítod a modellt.

## 5. Az első útvonalak egy váltóval

Balra legyen A1, a váltó után fent B1, lent B2. A feliratok mellé tegyél valódi Block elemeket is. A1 és a váltó közé illessz jobbra mutató Direction elemet. A sínek végei illeszkedjenek, a váltó közös ága A1 felé nézzen. Add meg a váltó címét és a blokkok visszajelzőit. Ments Ctrl+S-sel. A1-ből B1 és B2 felé is előre indulsz. A kitérő ág választása önmagában nem fordítja meg a mozdonyt.

![A három szürke téglalap a három blokk. Ez a kiinduló rajz, a Direction elemet még neked kell beillesztened.](images/help-manual-feedback.png)

## 6. Mit generál a Hub?

Nyisd meg az Automation → Routes ablakot. A Regenerate újraszámítja az útvonalakat a kapcsolódó sínekből, a váltók lehetséges állásaiból és a blokkokból. Mentsd a pályát az újragenerálás után is. Szűrj először A1 → B1-re, majd A1 → B2-re. Nézd meg a Preview nézetben, melyik ágat választja a Hub. Az ellenőrzéshez kerüld a TEST gombot, mert valódi parancsot küldhet.

![Nagyobb pályán ugyanoda több út vezethet. Itt A1 és C1 között a Block path oszlopban láthatod a köztes blokkokat. Azonos blokksorrendnél a váltókat is hasonlítsd össze.](images/help-routes.png)

## 7. Miért különleges a hurokvágány?

Kövesd az A véget! A mozdony jobbra indul, körbejárja a hurkot, és ugyanarra a vágányra bal felé tér vissza. Végig az A vége halad elöl. A bejárati vágány előre iránya közben ugyanúgy jobbra mutat. Így induláskor Normal, visszatéréskor Reversed az orientáció. Egyszerű tolatáskor ezzel szemben a mozdony ugyanúgy áll a sínen, csak a másik vége halad elöl.

## Honnan tudja a Hub, hogy megfordult a mozdony?

A foglaltságérzékelő nem látja az A betűt. A Hub az azonosított útvonal alapján hasonlítja össze az indulás és az érkezés helyi irányát. Ha ezek ellentétesek, a blokkátadáskor átfordítja a nyilvántartott orientációt. Ez a pályán máshol is megtörténhet, mint ahol a rajzon a mozdony éppen kanyarodik. Ha a követés nem tudja egyértelműen azonosítani az utat, ellenőrizd a blokkot és az A véget a következő menet előtt.

## 8. Mit jelent a piros körben a fehér ×?

Kapcsold be a Show segments opciót. A piros körben lévő × azt jelzi, hogy két összekapcsolt elemnél a két oldalról számított előre irány ütközik. Hurokban ez előfordulhat ép vágánynál is. Ha megvan a várt útvonal, ellenőrizd a kezdő és az érkezési irányt. Ha nincs útvonal, nagyíts rá a sínvégekre, nézd meg a váltó csatlakozásait és a Direction elemek számát. A jelölés önmagában nem bizonyít sínszakadást.

![A Show segments az irányütközések megkeresésében segít. A Show orientation az A jelölést mutatja. A megjelenítés kikapcsolása nem fordítja meg a mozdonyt.](images/help-layers.png)

## Reference routes · Forward → Reverse

Ha a Routes ablakban megjelenik a Reference routes fül, válaszd a Flipped arrival szűrőt. A Forward → Reverse azt jelenti, hogy a vonat a kezdőblokk előre irányában indul, a célblokkban pedig a helyi előre iránnyal szemben érkezik. Ettől még közben egyszer sem kell tolatnia. Két ilyen irányváltás után az eredeti orientáció áll vissza, így a teljes út elején és végén azonos lehet az irány.

## Figyelem · A hurok elektromos oldala

Kétsínes DCC-pályán képzeletben kövesd végig az egyik sínszálat a hurokban. Visszaérve a másik sínszálhoz csatlakozna, ami közvetlen összekötésnél rövidzárlatot okozhat. Ehhez külön elektromos megoldás kell, például megfelelően elszigetelt szakasz és hurokmodul. A modul a sínek DCC-jelét illeszti. A Hub A jelölése csak a mozdony helyzetét követi. A modul bekötését a gyártó útmutatója alapján ellenőrizd.

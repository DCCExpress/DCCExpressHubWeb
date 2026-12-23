# Foglaltságérzékelés vagy reed relé?

A foglaltságérzékelő arra válaszol, hogy érzékelhető-e jármű egy szakaszon. A reed relé azt jelzi, hogy egy mágnes elérte az adott pontot. A jobb oldali Settings alatt a felszerelt érzékeléshez válassz üzemmódot.

## Próbáld ki · Ugyanaz a vonat, kétféle jel

A Bobó egy kocsit húz át B1-en. A sárga mágnes a mozdony alatt van. A két görbén a magas szint ON, az alacsony OFF. A fehér vonal mutatja, hol tartasz. A Léptetés gombbal állj meg először a mágnesnél, majd ott, ahol már csak a kocsi maradt B1-ben. Kapcsold be a kocsi áramfelvételét ugyanennél a helyzetnél. Csak a felső görbe változik. A példa ideális jeleket mutat, kikapcsolási késleltetés nélkül.

## Occupancy · Folyamatos visszajelzés

Áramérzékelésnél a szakasz addig foglalt, amíg áramot felvevő jármű van rajta. Az álló vonat is követhető, és a blokk belépési határa használható precíziós fékezéshez. Cserébe külön érzékelt szakaszokra és megbízható áramfelvételre van szükség.

## Figyelem · Ha csak a mozdony látszik

Húzáskor az utolsó kocsi még a váltón lehet, amikor a régi blokk már OFF. Toláskor az első kocsi jóval a mozdony előtt érhet a következő blokkba. Az Entire train electrically detectable kapcsoló nem teszi érzékelhetővé a kocsikat. Ellenőrizd a vonat mindkét végét mindkét irányban.

## Reed / Point · Pontszerű érzékelés

Egy mágnes és egy kontaktus elég lehet egy áthaladás jelzéséhez, külön áramérzékelt szakasz nélkül. A Hub a mentett pályakapcsolatokból, a mozdony helyéből és a foglalásokból követi a menetet. Egy kimaradt impulzus vagy kézzel áthelyezett vonat téves helyzetet okozhat. Az OFF csak a kontaktus elengedését jelzi. A precíziós fékezés ebben a módban nem érhető el.

![A Sensor OFF delay ezredmásodpercben késlelteti a felszabadulás elfogadását. Túl nagy érték késlelteti a következő menetet.](images/help-settings.png)

## Tipp · Próba automatika nélkül

Egyetlen vonattal, lassan járd be az A1 → B1 szakaszt. Figyeld meg, hogy a megfelelő cím változik-e, majd ismételd meg visszafelé. Rövid OFF–ON váltakozásnál ellenőrizd a szakaszhatárt és az áramszedést. Két szomszédos foglaltság önmagában még nem hiba, ha a vonat átnyúlik a határon.

## CHECK · Szabad vagy ismeretlen?

Nyisd meg a felső eszköztár CHECK gombjával az ellenőrzést. Az ON és az OFF is ismert állapot. Az UNKNOWN azt jelenti, hogy nincs érvényes visszajelzés. A példában mind a kilenc blokk címe rendben van, mégis hibát jelez a Sensors rész. Az 1-es címre két pályaelem is hivatkozik. Ellenőrizd a rajzon a címeket, majd a visszajelző modul kapcsolatát.

![A Blocks sor zöld, de a Sensors sorban egy ismeretlen cím maradt. A 304 és a 305 az érintett pályaelemek azonosítója.](images/guide-check.png)

## Ellenőrzés új visszajelzés után

Ha megérkeztek a friss érzékelőadatok, kattints a Check again gombra. A zöld eredmény az ismert állapotot igazolja. Azt külön próbáld ki, hogy a megfelelő helyen lévő jármű valóban a megfelelő címet kapcsolja-e. Két felcserélt érzékelő is küldhet érvényes adatot.

![A szimulációban az 1-es címről is megérkezett a visszajelzés. A próba során a pályarajz nem változott.](images/guide-checked.png)

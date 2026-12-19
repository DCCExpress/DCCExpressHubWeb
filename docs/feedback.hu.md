# Foglaltságérzékelés vagy reed relé?

A foglaltságérzékelő arra válaszol, hogy érzékelhető-e jármű egy szakaszon. A reed relé azt jelzi, hogy egy mágnes elérte az adott pontot. A jobb oldali Settings alatt a felszerelt érzékeléshez válassz üzemmódot.

## Occupancy · Folyamatos visszajelzés

Áramérzékelésnél a szakasz addig foglalt, amíg áramot felvevő jármű van rajta. Az álló vonat is követhető, és a blokk belépési határa használható precíziós fékezéshez. Cserébe külön érzékelt szakaszokra és megbízható áramfelvételre van szükség.

## Figyelem · Ha csak a mozdony látszik

Húzáskor az utolsó kocsi még a váltón lehet, amikor a régi blokk már OFF. Toláskor az első kocsi jóval a mozdony előtt érhet a következő blokkba. Az Entire train electrically detectable kapcsoló nem teszi érzékelhetővé a kocsikat. Ellenőrizd a vonat mindkét végét mindkét irányban.

## Reed / Point · Pontszerű érzékelés

Egy mágnes és egy kontaktus elég lehet egy áthaladás jelzéséhez, külön áramérzékelt szakasz nélkül. A Hub a mentett pályakapcsolatokból, a mozdony helyéből és a foglalásokból követi a menetet. Egy kimaradt impulzus vagy kézzel áthelyezett vonat téves helyzetet okozhat. Az OFF csak a kontaktus elengedését jelzi. A precíziós fékezés ebben a módban nem érhető el.

![A Sensor OFF delay ezredmásodpercben késlelteti a felszabadulás elfogadását. Túl nagy érték késlelteti a következő menetet.](images/help-settings.png)

## Tipp · Próba automatika nélkül

Egyetlen vonattal, lassan járd be az A1 → B1 szakaszt. Figyeld meg, hogy a megfelelő cím változik-e, majd ismételd meg visszafelé. Rövid OFF–ON váltakozásnál ellenőrizd a szakaszhatárt és az áramszedést. Két szomszédos foglaltság önmagában még nem hiba, ha a vonat átnyúlik a határon.

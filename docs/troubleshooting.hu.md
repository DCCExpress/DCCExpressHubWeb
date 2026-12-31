# Problémák és megoldások

Hibakereséskor egyszerre csak egy dolgon változtass, majd ismételd meg a próbát.

## Váratlan vészleállítás (E-STOP) rövid foglaltságjel miatt

Automata menet közben egy üres vágányról érkező rövid, téves foglaltságjel is kiválthatja a Hub vészleállítását. Mire a pályarajzra nézel, a jel már eltűnhet. A kézi próba előtt nyisd meg a Debug → Protocol Monitor fület. Az érintett érzékelőnél keresd az egymást gyorsan követő OCCUPIED és FREE bejegyzéseket.

Az egyik lehetséges ok a vezetékek közötti áthallás. A foglaltságérzékelőktől a sínekhez futó vezetékeket ne vezesd hosszan, szorosan egymás mellett. Átrendezés előtt áramtalanítsd a pályát és a visszajelző modult.

## A YD7010 csatlakozik, de hiányoznak a mért értékek

Ha a mozdony vezérelhető, de a státuszsorban nincs villámjel, ellenőrizd az indítóban a kiválasztott profilt. Az általános LocoNet és az USB-kapcsolat nem indít külön hálózati lekérdezést. A YaMoRC YD7010 LAN-profilnál ellenőrizd, hogy a központ megadott IP-címén a Z21 válaszai is eljutnak-e a Hubhoz (UDP 21105).

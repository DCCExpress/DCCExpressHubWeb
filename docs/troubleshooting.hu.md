# Problémák és megoldások

Hibakereséskor egyszerre csak egy dolgon változtass, majd ismételd meg a próbát.

## Váratlan vészleállítás (E-STOP) rövid foglaltságjel miatt

Automata menet közben egy üres vágányról érkező rövid, téves foglaltságjel is kiválthatja a Hub vészleállítását. Mire a pályarajzra nézel, a jel már eltűnhet. A kézi próba előtt nyisd meg a Debug → Protocol Monitor fület. Az érintett érzékelőnél keresd az egymást gyorsan követő OCCUPIED és FREE bejegyzéseket.

Az egyik lehetséges ok a vezetékek közötti áthallás. A foglaltságérzékelőktől a sínekhez futó vezetékeket ne vezesd hosszan, szorosan egymás mellett. Átrendezés előtt áramtalanítsd a pályát és a visszajelző modult.

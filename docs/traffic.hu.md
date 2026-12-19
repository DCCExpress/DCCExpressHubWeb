# Útvonalak és vonatkövetés

A pályarajz a lehetséges kapcsolatokat mutatja. Az érzékelő jelzi a foglaltságot. A vonatkövetés dönti el, melyik mozdonyhoz tartozhat a jelzés.

## Routes → Preview

Mentés után nyisd meg az Automation → Routes ablakot. Szűrj az induló és célblokkra. Ellenőrizd a köztes blokkokat és az irányt. Ha módosult a pálya és hiányzik a kapcsolat, ellenőrizd az illesztéseket és az irányjelölőt, majd használd a Regenerate gombot. Az előnézethez a Preview gombot válaszd. A TEST tényleges beavatkozást indíthat.

![A1 → C1 több úton is elérhető. A Block path oszlopban keresd a kívánt változatot.](images/help-routes.png)

## Az előnézet olvasása

Kövesd balról jobbra a blokkok, szakaszok és váltók sorrendjét. Kattints egy elemre a hozzá tartozó érzékelők és események megtekintéséhez. Precíziós módban a blokkra kattintva a megállási célt is ellenőrizheted.

![A nyilak a bejárási sorrendet mutatják.](images/help-path.png)

## Tracking · Hol van a mozdony?

Kezelő módban kattints az induló blokkra és rendeld hozzá a ténylegesen ott álló mozdonyt. Automation → Tracking alatt ellenőrizd az ACTIVE és GRAPH READY jelzést. Nézd meg a blokkot, az utolsó érzékelőt és a naplót. Ha több mozdony is szóba jöhet, a Hub nem találgat. Ellenőrizd a váltók tényleges állását és az A vég tájolását.

![A rajzon két vonat áll. A foglaltság és a mozdony azonosítása két külön ellenőrzés.](images/help-tracking.png)

## Dispatcher és SwitchMan

Az A1 → B1 → C1 menetben a zöld vonal a tervezett utat jelzi, az élénk lime a lefoglalt részt. A Dispatcher szakaszonként engedélyezi a haladást. A SwitchMan sorában a váltószám mellett a foglaló mozdony vagy kliens és a szakasz látszik. A színezés a foglalást mutatja, a fizikai foglaltságot külön ellenőrizd.

## Figyelem · Running, de a sebesség nulla

A TaskMan → Traffic control → Why waiting? sorában keresd a várt szakaszt. Ha a vonat két érzékelőn áll, a Resume után is maradhat foglaltság. Ellenőrizd a teljes szerelvényt és a másik menetet. Ne oldd fel vaktában a váltózárakat. Két egymásra váró vonatnál előbb döntsd el, melyiknek van szabad menekülőútja.

## Movement · Mentett menet

A Movements → Movement fülön a New gombbal ments el egy rendszeresen használt útvonalat. A ceruzával szerkesztheted. A zöld indítógombbal a kezdőblokk mozdonyát indítod. Több megálláshoz vagy irányváltáshoz válaszd a Sequential fület.

![Az IDLE menet jelenleg nem fut.](images/help-move.png)

## Station Routes · Állomások között

A blokkok Station mezőjével csoportosítsd az állomási vágányokat. A Station Routes fülön válaszd ki az induló és a célállomást. Indításkor konkrét célvágányt vagy automatikus választást kérhetsz. Automatikus módban a Hub a megfelelő útvonalak közül szabad célblokkot keres.

![A ONE-WAY egyirányú kapcsolatot jelöl.](images/help-station.png)

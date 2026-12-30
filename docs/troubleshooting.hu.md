# Problémák és megoldások

Ha egy menet váratlanul leáll, jegyezd fel az időpontot és az érintett blokkot. A következő példában a napló segített megkülönböztetni a téves foglaltságjelzést a mozdony helyének téves azonosításától.

## Az üres szomszédos vágány foglaltnak látszik

A vonat C1 felől a tervezett útvonalon haladt. Az üres C2 rövid időre foglaltnak látszott, ezért a Hub vészleállítást kért. Ezen a pályán C1 a 2-es, C2 az 1-es érzékelőhöz tartozott. A visszajelző egy YaMoRC YD6016LN-RC volt.

Nyisd meg a Debug → Protocol Monitor fület még a próba előtt. Válaszd az All sources és az All events lehetőséget. Keresd meg az érintett érzékelő OCCUPIED és FREE sorait a Hub sensor események között. Nézd meg, érkezett-e előttük azonos állapotú LocoNet OPC_INPUT_REP üzenet. Ha a Hubban címeltolást használsz, vedd figyelembe, hogy a LocoNet sorában a nyers cím látszik.

Ebben az esetben a LocoNet már a vészleállítás előtt foglaltnak jelezte C2-t. A két LocoNet-jel között 863 ms telt el. A RailCom közben a 3-as szakaszon azonosította a mozdonyt. A foglaltságjel tehát már a LocoNetről megérkezett. A RailCom-cím hiánya önmagában nem bizonyítja, hogy egy vágány üres.

A hiba akkor is jelentkezett, amikor C2-t leválasztottuk a főpályáról. Miután az asztal alatt áthelyeztük az 1-es és 2-es érzékelőbemenethez tartozó sínbetápokat, a téves jelzés megszűnt. Lehetséges, hogy a vezetékek között áthallás volt, de ezt a napló önmagában nem igazolja.

Hasonló hibánál állítsd le az automatikát, és áramtalanítsd a pályát és a visszajelzőt, mielőtt a vezetékekhez nyúlsz. Próbáld meg külön vezetni az érintett szakaszok vezetékeit. Egyszerre egy dolgon változtass. Visszakapcsolás után kézi vezérléssel többször járd be ugyanazt az útvonalat. Ellenőrizd mindkét vágányon külön, hogy csak a megfelelő érzékelő jelez-e foglaltságot. Csak ezután indítsd újra az automatikát.

Ha a hiba megismétlődik, kattints a Pause gombra a naplózás szüneteltetéséhez. Ürítsd ki a keresőmezőt, válaszd az All sources és az All events lehetőséget, majd mentsd el a naplót az Export JSON gombbal. Így a foglaltságjelzések mellett a váltóparancsok és a vészleállítás időpontja is megmarad.

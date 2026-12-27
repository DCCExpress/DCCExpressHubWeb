# Raspberry Pi telepítés

A DCCExpressHub a Raspberry Pi-n fut. A pályát ugyanazon a helyi hálózaton, számítógép vagy tablet böngészőjéből kezelheted. Az Alpha 15 telepítését Raspberry Pi 3 Model B+ gépen, 64 bites Debian 13 (trixie) rendszeren próbáltuk ki.

## 1. Belépés és előkészítés

Engedélyezd az SSH-t a Pi-n. Windows alatt nyiss egy PowerShell-ablakot. A hubtest helyére a saját Pi-felhasználónevedet, a dccexpress.local helyére a Pi hálózati nevét vagy IP-címét írd. Ha nem ismered a címet, keresd meg a router csatlakozott eszközei között.

```powershell
ssh hubtest@dccexpress.local
```

Belépés után a parancsok már a Pi-n futnak. Ellenőrizd a rendszer architektúráját.

```bash
dpkg --print-architecture
```

![Az arm64 válaszhoz a linux-arm64 csomag tartozik. Ha armhf jelenik meg, a rendszer 32 bites, így ez a csomag nem fut rajta.](images/pi-platform.png)

Két címet fogsz használni. A böngészőben a Pi címét és az 5174-es webportot add meg. A Pi beállítómenüjében a DCC-EX parancsközpont címét és a hozzá tartozó TCP-portot kell megadni. Ez a példában 2560.

## 2. Letöltés és ellenőrzés

Frissítés előtt készíts biztonsági mentést a munkaterületről, majd állítsd le a korábbi Hubot. A csomag tartalmazza a .NET futtatókörnyezetet és a webfelületet. A telepítéshez nem kell külön .NET SDK, Node.js, npm vagy Git.

A példához használj új, üres dcc-test15 mappát. Maradj ugyanabban az SSH-ablakban, hogy a pkg és az url változó értéke megmaradjon.

```bash
mkdir -p "$HOME/dcc-test15" && cd "$HOME/dcc-test15"
pkg=DCCExpressHub-0.1.0-alpha.15-linux-arm64
url=https://github.com/DCCExpress/DCCExpressHub/releases/download/alpha15
wget "$url/$pkg.tar.gz" "$url/SHA256SUMS.txt"
grep -F "  $pkg.tar.gz" SHA256SUMS.txt | sha256sum -c -
```

Csak akkor folytasd, ha a csomag neve után OK jelenik meg. Ha hibát kapsz, vagy nincs eredmény, ellenőrizd a két letöltött fájlt. Ismételt letöltéskor a wget a másolat nevéhez .1 végződést tehet.

```bash
tar -xzf "$pkg.tar.gz" && cd "$pkg"
ls -1
```

![A képen a wget csendes módban futott. Kicsomagolás után a listában látnod kell a start-hub.sh fájlt.](images/pi-ready.png)

## 3. Első indítás és a dialog telepítése

A munkamappa a program könyvtára mellett legyen, hogy frissítéskor az adataid külön maradjanak. Az alábbi parancsokat a kicsomagolt program könyvtárában futtasd.

```bash
mkdir -p "$HOME/dcc-test15/workspace"
DCCEXPRESS_CONTENT_ROOT="$HOME/dcc-test15/workspace" bash start-hub.sh
```

![Az Install dialog now? kérdés csak akkor jelenik meg, ha az indító nem találja a dialog programot. A képen ezt külön próbában mutatjuk be.](images/pi-optional.png)

Ha megjelenik a kérdés, írj y-t, és nyomj Entert. A dialog telepítéséhez rendszergazdai jogosultság kell. Ha nincs ilyen jogod, kérd meg a Pi gazdáját a dialog telepítésére, majd ismételd meg az indítást. A Hubot saját felhasználóként futtasd.

![A nyilakkal mozogsz, Enterrel választasz. A Tab a gombok közt vált, az Esc visszalép. A két magyar súgósort a menüképekhez külön példányban angolra fordítottuk.](images/pi-panel-main.png)

## 4. A DCC-EX címének beállítása

A főmenüben válaszd az 1 · Command station sort. A kapcsolati ablakban az 1 · Protocol nyitja meg a listát. Hálózati kapcsolathoz válaszd a DCC-EX TCP lehetőséget.

![Közvetlen USB-soros kapcsolathoz a DCC-EX Serial lehetőség tartozik.](images/pi-panel-protocol.png)

A 2 · IP / host mezőbe a központ saját hálózati címe kerül. Ezt a router eszközlistájában vagy a központ beállításainál találod. Csak a címet írd be, a http:// előtagot és a portot hagyd ki.

![A 192.0.2.40 mintacím. Cseréld a saját parancsközpontod címére.](images/pi-panel-host-example.png)

A 3 · TCP port alapértéke 2560. Ha a központod más porton figyel, annak a számát írd be. Az OK után az Esc visszavisz a főmenübe.

![A parancsközpont TCP-portja külön mezőbe kerül.](images/pi-panel-port.png)

Ha csak a webfelületet próbálnád ki, és a Pi 2560-as portja szabad, hagyd meg a 127.0.0.1 címet és a 2560-as portot. A 127.0.0.1 itt magát a Pi-t jelenti. A központ ilyenkor offline marad.

## 5. Webfelület és munkamappa

A főmenü 2 · Web server pontjában nyisd meg az 1 · Mode sort. Ha másik gépről vagy tabletről szeretnél csatlakozni, válaszd a Server módot.

![Server módban a Hub a hálózatról is elérhető. Local módban csak a Pi-ről nyitható meg.](images/pi-panel-server.png)

A 2 · HTTP port maradhat 5174. Ezt a portot használja a böngésző. Csak megbízható helyi hálózaton használd a Server módot. A routeren ne továbbítsd ezt a portot az internet felé.

Az Esc billentyűvel térj vissza a főmenübe. Ellenőrizd a 3 · Workspace mezőt. Az indítóparancs már kitöltötte az elérési utat a saját könyvtárad alapján.

![A képen a hubtest a példában használt fiók neve. A saját felhasználónevedet keresd az útvonalban.](images/pi-panel-workspace.png)

Ha kézzel adod meg, írható könyvtárat válassz, és a teljes útvonalat írd be a kezdő / jellel együtt. A ~ és a $HOME rövidítést csak a parancssorban használd.

## 6. Kapcsolatteszt és mentés

A 4 · Test DCC-EX TCP connection a megadott gép TCP-portját ellenőrzi. Nézd meg, hogy a saját központod címe szerepel-e a képernyőn. Hardver nélküli próbánál ezt a lépést kihagyhatod.

![A képen a Pi ideiglenes tesztportja válaszolt. A TCP socket open csak azt igazolja, hogy a port fogadta a kapcsolatot.](images/pi-panel-checktcp.png)

Ha TCP connection failed jelenik meg, ellenőrizd a központ IP-címét, portját és a hálózati kapcsolatot. A DCC-EX protokoll működését a Hub elindítása után ellenőrizheted.

Válaszd az 5 · Save settings sort, majd a Save gombot. Az üzenetet nyugtázd az OK gombbal, végül válaszd a 6 · Exit lehetőséget. Ekkor a start-hub.sh elindítja a szervert.

![Az Exit önmagában nem menti az új beállításokat.](images/pi-panel-save.png)

![A Hub HTTP address sorban a 0.0.0.0 a figyelési cím. A böngészőbe a Pi nevét vagy IP-címét írd.](images/pi-launch.png)

## 7. Az első böngészős próba

Hagyd nyitva az SSH-ablakot. A Pi-vel azonos hálózaton lévő számítógépen vagy tableten írd be a böngésző címsorába a Pi címét. A példában használt gépnévvel és porttal így néz ki a cím.

```text
http://dccexpress.local:5174
```

![Üres munkamappában még nincs mozdony vagy pályaelem. A Restore ZIP backup korábbi mentést tölt be, az Open layout editor új pálya készítésére szolgál.](images/pi-browser.png)

A WS: Online jelzi, hogy a böngésző és a Hub kommunikál. A mellette lévő DCC-EX jelzésből látod, hogy a Hub eléri-e a parancsközpontot. A felület ellenőrzéséhez hagyd kikapcsolva a sínáramot.

![A böngésző kapcsolódott a Pi-hez. A hardver nélküli próbán a DCC-EX jelzése piros.](images/pi-online.png)

A képekhez külön bemutatópéldányban angolra fordítottuk a menü két magyar súgósorát, és az első indítás kérdésének bemutatásához ideiglenesen elrejtettük a már telepített dialog programot. A szerverpróba a változatlan Alpha 15 kiadással futott.

## 8. Leállítás, újraindítás és hibaelhárítás

A szerver az SSH-ablakban, előtérben fut. A böngésző bezárásától még futva marad. Az SSH-kapcsolat bontása viszont megszakíthatja a folyamatot. Ha azt szeretnéd, hogy a Hub a Pi bekapcsolásakor magától elinduljon, kövesd a 9. lépést.

Leállításhoz előbb állítsd meg a vonatokat. A szervert futtató terminálban nyomj Ctrl+C-t, majd várd meg a parancssor visszatérését. Új SSH-ablakban így indíthatod a Hubot a mentett beállításokkal.

```bash
cd "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64" && bash start-hub.sh
```

Másik központ vagy port beállításához leállított Hub mellett nyisd meg újra a menüt. Ments, majd lépj ki a menüből.

```bash
cd "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64" && bash start-hub.sh --configure
```

Ha a böngésző nem éri el a futó szervert, egy másik SSH-ablakban kérd le a Pi címeit és a helyi Hub verzióját. Ha másik webportot állítottál be, cseréld ki az 5174-et.

```bash
hostname -I
wget -qO- http://127.0.0.1:5174/version.json
```

Ha megjelenik a verzió, próbáld meg a böngészőben a Pi IPv4-címét a gépnév helyett. Ellenőrizd a Server módot és azt, hogy a Wi-Fi eszközök elérhetik-e egymást. Ha helyben sincs válasz, nézd meg az indítóablak hibaüzenetét.

## 9. Automatikus indítás a Pi bekapcsolásakor

A következő egyszeri beállítás után elég bekapcsolni a Pi-t, megvárni a hálózati kapcsolatot, majd a 7. lépésben megadott címet megnyitni a böngészőben. A Hub a mentett munkamappával és központbeállításokkal indul. Ehhez többé nem kell SSH-n belépned.

Jelentkezz be azzal a felhasználóval, amellyel a Hubot telepítetted. Előbb mentsd a beállításokat Server módban, és próbáld ki a böngészős elérést. Állítsd meg a vonatokat, majd a kézzel elindított Hubot a 8. lépés szerint. Egy porton egyszerre csak egy példány futhat.

Az alábbi blokk létrehozza vagy felülírja a saját dccexpresshub.service fájlodat. A %h a felhasználó saját könyvtárát jelenti. Ha máshová telepítettél, a WorkingDirectory sorban add meg a start-hub.sh mappáját. A szolgáltatás indulás előtt ellenőrzi, hogy olvasható-e a mentett .env.linux beállításfájl.

```bash
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/dccexpresshub.service" <<'UNIT'
[Unit]
Description=DCCExpressHub
[Service]
WorkingDirectory=%h/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64
ExecStartPre=/usr/bin/test -r desktop/DCCExpressHub.Net/.env.linux
ExecStart=/bin/bash ./start-hub.sh
[Install]
WantedBy=default.target
UNIT
systemctl --user daemon-reload
```

Engedélyezd, hogy a systemd bejelentkezés nélkül is elindítsa a felhasználói szolgáltatásaidat. Ez a beállítás a teljes fiókra vonatkozik. A második parancs eredménye Linger=yes legyen.

```bash
loginctl enable-linger "$USER"
loginctl show-user "$USER" -p Linger
```

Ha a rendszer megtagadja az engedélyt, kérd meg a rendszergazdát, hogy a saját adminfiókjából futtassa a sudo loginctl enable-linger hubtest parancsot a hubtest helyén a Hubot futtató felhasználó nevével. A további parancsokat a Hub felhasználójaként, sudo nélkül futtasd.

A következő parancs azonnal elindítja a Hubot, és bekapcsolja az automatikus indítást. Az enabled jelzi, hogy a szolgáltatás induláskor betöltődik, az active pedig azt, hogy jelenleg fut.

```bash
systemctl --user enable --now dccexpresshub.service
systemctl --user is-enabled dccexpresshub.service
systemctl --user is-active dccexpresshub.service
```

Zárd be az SSH-ablakot, majd frissítsd a böngészőt. A következő bekapcsolás után SSH-belépés előtt próbáld megnyitni a Hubot. Ha nem éred el, a 8. lépés hálózati ellenőrzései mellett nézd meg a szolgáltatás állapotát és az utolsó 30 naplóbejegyzést.

```bash
systemctl --user status dccexpresshub.service --no-pager
journalctl --user -u dccexpresshub.service -b -n 30 --no-pager
```

Beállításmódosítás vagy frissítés előtt állítsd meg a vonatokat, majd állítsd le a szolgáltatást.

```bash
systemctl --user stop dccexpresshub.service
```

Futtasd a 8. lépésben bemutatott --configure parancsot. Mentés és kilépés után a kézzel elindult Hubot állítsd le Ctrl+C-vel.

Frissítéskor az új verzió mappájában is mentsd a beállításokat a korábbi munkamappával, és a szolgáltatásfájlban frissítsd a WorkingDirectory sort. Ezután töltsd újra a szolgáltatásfájlt, és indítsd el a Hubot.

```bash
systemctl --user daemon-reload
systemctl --user start dccexpresshub.service
```

Csak akkor futtasd az alábbi parancsot, ha visszatérnél a kézi indításhoz. A vonatok megállítása után ezzel leállítod a Hubot, és kikapcsolod az automatikus indítását. A munkamappád és a többi felhasználói szolgáltatás beállításai megmaradnak.

```bash
systemctl --user disable --now dccexpresshub.service
```

## 10. A ~/hub segédparancs

A 9. lépés után a Hub magától indul. Ha kézzel is szeretnéd kezelni a szolgáltatást, egyszer másold be az alábbi blokkot a Pi-n a Hubot futtató felhasználóként. A példában ez a hubtest. A parancs a saját fiókodhoz igazodik, a felhasználónevet nem kell átírnod.

A blokk létrehozza a ~/hub fájlt. Ha már létezik ilyen fájl, érintetlenül hagyja. A csomaghoz tartozó start-hub.sh fájlt és a ~/hub parancsot is sudo nélkül futtasd.

```bash
(
  set -eC
  umask 077
  test "$(id -u)" != 0
  cat > "$HOME/hub" <<'HUB'
#!/bin/sh
set -eu
uid=$(id -u)
if [ "$uid" = 0 ] || [ "$uid" != "$(stat -c %u -- "$0")" ]; then
    echo 'Run as the Hub user without sudo.' >&2
    exit 1
fi
unset DBUS_SESSION_BUS_ADDRESS
export XDG_RUNTIME_DIR="/run/user/$uid"
unit=dccexpresshub.service
case "${1:-start}" in
    start) systemctl --user start "$unit"; systemctl --user is-active "$unit" ;;
    status) systemctl --user --no-pager status "$unit" ;;
    stop|restart) systemctl --user "$1" "$unit" ;;
    *) echo 'Usage: ~/hub [start|status|stop|restart]' >&2; exit 2 ;;
esac
HUB
  chmod 700 "$HOME/hub"
)
```

Állapotlekérdezés. Az active (running) azt jelenti, hogy a szolgáltatás fut. A központ kapcsolatát a böngészőben ellenőrizd a 7. lépés szerint.

```bash
~/hub status
```

Indítás. Ha már fut a Hub, ez a parancs nem szakítja meg a működését.

```bash
~/hub
```

Leállítás. Előbb állítsd meg a vonatokat. A Pi következő bekapcsolásakor a Hub ismét elindul, ha a 9. lépésben engedélyezett automatikus indítás bekapcsolva maradt.

```bash
~/hub stop
```

Újraindítás. Csak álló vonatoknál használd. A böngésző kapcsolata rövid időre megszakad.

```bash
~/hub restart
```

## 11. Kapcsolati hiba a sudo su után

Ha a sudo su hubtest után a systemctl a Failed to connect to user scope bus hibát írja ki, nézd meg, szerepel-e az üzenetben a DBUS_SESSION_BUS_ADDRESS vagy az XDG_RUNTIME_DIR neve. Felhasználóváltáskor ezek hiányozhatnak. Ilyenkor a parancs nem éri el a felhasználói szolgáltatáskezelőt, a Hub közben akár futhat is.

A whoami parancsnak a Hub felhasználóját kell mutatnia. Ha már ebben a fiókban vagy, a 10. lépésben létrehozott ~/hub status parancsot közvetlenül használhatod. A segédparancs a megfelelő felhasználói munkamenetet keresi meg.

Ha még nincs segédparancsod, nyiss új SSH-kapcsolatot a számítógépről közvetlenül a Hub felhasználójaként az 1. lépés szerint. Ezután a Pi-n ellenőrizd a szolgáltatást. A sudo systemctl --user másik felhasználó szolgáltatásait keresné.

```bash
systemctl --user status dccexpresshub.service --no-pager
```

## 12. Ha a Hub nem olvashatja a .env.linux fájlt

Ha a szolgáltatás állapota failed, és az ExecStartPre sorban a test -r ellenőrzés status=1 eredménnyel zárult, a beállításfájl hiányozhat vagy nem olvasható. A Hub felhasználójaként ellenőrizd a 9. lépés WorkingDirectory mappájában lévő fájlt. Eltérő telepítési útvonal esetén igazítsd hozzá a példát.

```bash
ls -l "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64/desktop/DCCExpressHub.Net/.env.linux"
```

Ha a fájl hiányzik, a 8. lépésben bemutatott --configure paranccsal mentsd a beállításokat a megfelelő mappában. A mentés után állítsd le a terminálban elindult Hubot a Ctrl+C billentyűkkel.

Ha az ls kimenetében a fájl tulajdonosa root, a jogosultság pedig -rw-------, csak a root olvashatja. Ez például akkor fordulhat elő, ha a beállításokat sudo használatával mentetted. Csak ebben az esetben futtasd az alábbi javítást egy rendszergazdai fiókból. Mindkét helyen cseréld a hubtest nevet a Hub felhasználónevére, és ellenőrizd a teljes útvonalat. A parancs csak ennek az egy fájlnak a tulajdonosát és csoportját módosítja.

```bash
sudo chown -h --from=root hubtest: /home/hubtest/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64/desktop/DCCExpressHub.Net/.env.linux
```

Ezután a Hub felhasználójaként futtasd a ~/hub parancsot. Ha a 10. lépést kihagytad, közvetlen SSH-belépés után így indíthatod a szolgáltatást.

```bash
systemctl --user start dccexpresshub.service
```

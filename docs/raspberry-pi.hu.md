# Linux & Raspberry Pi – Hub Manager

A Manager telepíti és felügyeli a Hubot. A Manager a 8080-as porton fut, a pályát a Hubban kezeled, alaphelyzetben az 5174-es porton. A példában a Manager 1.0.5 és a Hub Alpha 15 szerepel. Az angol képernyőképek mintaadatokat mutatnak.

## 1. Előkészítés Linuxon vagy Raspberry Pi-n

A telepítést 64 bites Debian 13 rendszeren, Raspberry Pi-n próbáltuk ki. A Manager Intel és AMD gépekhez is keres x64-es csomagot. Asztali Linuxon nyiss terminált. Távoli Pi esetén lépj be SSH-val a saját felhasználóneveddel és a Pi címével.

```powershell
ssh alex@dccexpress.local
```

A Linux-gépen ellenőrizd az architektúrát. Az arm64 és az amd64 támogatott. A telepítő Debian-alapú rendszert, systemd-t, sudo-t, wgetet és legalább Python 3.11-et igényel a tarfile.data_filter funkcióval. A Python és a tanúsítványok telepítését szükség esetén az APT végzi.

```bash
dpkg --print-architecture
```

## 2. A Manager egyszeri telepítése

Azzal a normál felhasználóval dolgozz, aki a Hubot futtatni fogja. Ha már van Hubod, állítsd meg a vonatokat, kapcsold le a sínáramot, állítsd le a régi Hubot és mentsd el a munkaterület másolatát. A telepítéshez internet kell.

```bash
wget -O install-manager.sh https://raw.githubusercontent.com/DCCExpress/DCCExpressHub/manager-v1.0.5/install-manager.sh
sudo bash install-manager.sh
```

A Manager felhasználói szolgáltatásként indul, kijelentkezés után is fut. A telepítő engedélyezi ennek a felhasználónak a teljes Linux-gép jelszó nélküli újraindítását és leállítását. A végén megjelenő címet és Access key kulcsot tedd el. A kulcsot kezeld jelszóként.

## 3. Belépés a böngészőből

Ugyanazon a Linux-gépen az alábbi címet nyisd meg. Másik eszközön a localhost helyére a Linux-gép IP-címét írd. A Manager titkosítatlan HTTP-t használ. Csak megbízható helyi hálózaton használd, az internet felé ne nyisd meg a portokat.

```text
http://localhost:8080/
```

Illeszd be a telepítő kulcsát az Access key from installer mezőbe, majd válaszd a Sign in gombot. A jobb felső sarokban válthatsz nyelvet.

![A Manager belépőoldala](images/manager-login.png)

## 4. A Hub telepítése

Az Updates fülön az alsó Hub updates kártyán kattints a Check for Hub updates gombra. A Hub version listában a gépedhez illő kiadások jelennek meg. Nézd meg a Release notes leírását, majd válaszd az Install gombot a kívánt verzió mellett. A felső kártya magát a Managert frissíti.

![Első telepítés az Alpha 15 kiválasztásával](images/manager-install.png)

## 5. A parancsközpont beállítása

A Hub settings alatt válaszd ki a parancsközpontot. DCC-EX TCP esetén a Host or IP address mezőbe a parancsközpont saját címét írd. A példában ez 192.0.2.20, a Port értéke 2560. A 127.0.0.1 csak ugyanazon a gépen futó szolgáltatást ér el. USB-s kapcsolatnál válaszd a soros módot és a megfelelő eszközt, például /dev/ttyACM0.

![DCC-EX TCP és a Hub külön portja](images/manager-config.png)

A Hub HTTP port maradhat 5174. Telefonos vagy tabletes vezérléshez hagyd kikapcsolva a Local access only kapcsolót. Kattints a Save gombra. A beállítások a Hub következő indításakor lépnek életbe.

## 6. Első indítás és automatikus indulás

Az Overview fülön ellenőrizd a verziót és a munkaterület útvonalát. Új telepítésnél az alapértelmezett mappa ~/dccexpress-workspace. Ha másik mappában van a pályád, előbb ellenőrizd a mentésedet. A Start at boot kapcsolóval kérhetsz automatikus indítást a gép bekapcsolásakor. Az első indításhoz kattints a Start gombra.

![Telepített, még álló Hub bekapcsolt automatikus indítással](images/manager-start.png)

## 7. A pálya megnyitása

A Running jelzés után kattints az Open Hub gombra. Azonos hálózaton telefonról a saját Managered QR-kódját olvasd be. A képen a Linux-gép címe 192.0.2.12, a saját géped címe ettől eltér. A Running csak a Hub futását jelzi. A sínáram bekapcsolása előtt ellenőrizd a Hubban a parancsközpont kapcsolatát és a betöltött pályát.

![A futó Hub hálózati címe és QR-kódja](images/manager-overview.png)

## 8. Terhelés és memóriahasználat

Az Overview alján a System health és a System performance az egész gépről ad képet. A Hub performance csak a Hub főfolyamatát méri. A 100% az összes mag kapacitása, az RSS a folyamat RAM-ban lévő memóriája. A Manager három másodpercenként mér, zárt böngésző mellett is. Az 5, 15 vagy 60 perces előzmény a memóriában marad, a Manager újraindításakor törlődik.

![Rendszerterhelés és a Hub saját grafikonjai](images/manager-health.png)

## 9. Biztonságos leállítás

Állíts meg minden vonatot, majd a Hubban kapcsold le a sínáramot. Csak ezután jelöld be az Overview oldalon a Trains stopped and track power off kapcsolót. Ez a visszaigazolás önmagában nem kapcsolja le a sínáramot. A Stop a Hubot állítja le, a Manager elérhető marad. A Restart a Hubot indítja újra.

A Linux system fülön a Shut down Linux a teljes gépet leállítja, a Restart Linux újraindítja. Asztali Linuxon előbb mentsd a többi programban végzett munkádat is. A gombok futó Hub mellett inaktívak. A Pi tápját csak a rendszer leállása után húzd ki.

![Napló és letiltott rendszerparancsok futó Hub mellett](images/manager-system.png)

## 10. Frissítés és visszaállítás

A Manager frissítéséhez mentsd a módosításaidat. Az Updates felső kártyáján válaszd a Check for updates, majd az Update Manager gombot. A böngésző újracsatlakozik, a Hub tovább futhat.

Hub-verzióváltás előtt a 9. lépés szerint állítsd le a Hubot, és készíts másolatot a munkaterületről. Az alsó kártyán keress kiadást a 4. lépés szerint. A Restore previous installation a korábbi programot és beállításokat hozza vissza. A közös munkaterület fájljai változatlanok maradnak.

## 11. Ha nem éred el a Managert

Ha a .local név nem működik, használd a Linux-gép IP-címét a 8080-as porttal. A következő parancsokat a telepítő felhasználó saját termináljában vagy közvetlen SSH-kapcsolatában futtasd, sudo nélkül.

```bash
hostname -I
systemctl --user status dccexpress-manager.service --no-pager
```

Ha a szolgáltatás áll, indítsd el. A hozzáférési kulcsot az utolsó parancs jeleníti meg. Csak privát terminálban használd.

```bash
systemctl --user start dccexpress-manager.service
```

```bash
cat ~/.local/share/dccexpress-manager/token
```

## 12. Ha a Hub nem indul vagy nem csatlakozik

Telepítési hibánál nyisd meg a Linux system → Manager log naplót. Ha a Hub fut, de a telefonról nem érhető el, ellenőrizd a Local access only kapcsolót és a Hub HTTP-portját. Ha a pálya nem reagál, ellenőrizd a parancsközpont típusát, IP-címét és portját. A Hub saját naplóját így nézheted meg.

```bash
journalctl --user -u dccexpresshub.service -n 50 --no-pager
```

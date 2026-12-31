"use strict";
const base=[["overview",["A Hub működése","How the Hub works","So funktioniert der Hub"],["Mit szeretnél átadni a Hubnak? Ugyanazon az A1 → B1 → C1 útvonalon vezethetsz kézzel, kérhetsz egyetlen menetet, vagy rábízhatod a teljes oda-vissza utat a megállásokkal együtt.","How much driving do you want the Hub to handle? On the same A1 → B1 → C1 route you can drive by hand, request one trip or let the Hub manage a round trip with stops.","Wie viel soll der Hub übernehmen? Auf derselben Strecke A1 → B1 → C1 kannst du selbst fahren, eine einzelne Fahrt anfordern oder dem Hub die Hin- und Rückfahrt mit Aufenthalten überlassen."],[["Mit csinál a parancsközpont?","What does the command station do?","Was macht die Digitalzentrale?"],["A LocoPanelen megadod a sebességet. A Hub továbbítja a parancsot a központnak, a központ DCC-jelet küld a sínre, a címzett mozdony dekódere pedig vezérli a motort. A visszajelző modul az ellenkező irányban juttatja el az érzékelők jelét a Hubhoz.","You set the speed on the LocoPanel. The Hub passes your command to the station, which sends a DCC signal to the rails. The addressed locomotive’s decoder drives the motor. A feedback module carries sensor reports back to the Hub.","Du stellst im LocoPanel die Geschwindigkeit ein. Der Hub übermittelt den Befehl an die Zentrale. Sie sendet ein DCC-Signal ans Gleis und der angesprochene Lokdecoder steuert den Motor. Ein Rückmeldemodul überträgt Sensormeldungen zurück zum Hub."],["Kézi vezérlés · Te vezetsz","Manual driving · You drive","Handbetrieb · Du fährst selbst"],["A1-ből elindulsz, figyeled a pályát, beállítod a váltókat, és C1-ben te fékezel. Az első próbához elég a Hubot futtató gép, egy támogatott, tápegységgel ellátott parancsközpont, a bekötött pálya és egy ismert című DCC-mozdony. Pályarajz és érzékelő nélkül is vezethetsz.","You leave A1, watch the track, set the turnouts and brake at C1. Start with a computer running the Hub, a supported command station with its power supply, connected track and a DCC locomotive whose address you know. You can drive without a track plan or sensors.","Du fährst in A1 los, beobachtest die Strecke, stellst die Weichen und bremst in C1. Zum Einstieg genügen ein Rechner mit dem Hub, eine unterstützte Zentrale mit Netzteil, angeschlossene Gleise und eine DCC-Lok mit bekannter Adresse. Du kannst ohne Gleisplan und Melder fahren."],["Félautomata menet · Te adod meg a célt","Semi-automatic · You choose the destination","Halbautomatik · Du wählst das Ziel"],["A Quick Route-ban kijelölöd C1-et. A Hub szabad útvonalat keres, lefoglalja, beállítja a váltókat, átvezeti a vonatot B1-en, majd megállítja C1-ben. A következő célról ismét te döntesz.","Select C1 in Quick Route. The Hub finds and reserves an available route, sets the turnouts, drives through B1 and stops at C1. You decide where to go next.","Wähle in Quick Route C1 aus. Der Hub sucht und reserviert eine freie Fahrstraße, stellt die Weichen, fährt durch B1 und hält in C1. Das nächste Ziel bestimmst wieder du."],["Automata menet · Előre megadod a feladatot","Automatic · You define the task in advance","Automatik · Du legst die Aufgabe vorher fest"],["Ha B1-ben is megállnál, majd C1-ből visszatérnél, szekvenciális menetben add meg a megállókat és a várakozásokat. Ha az állomásokon több vágány közül a Hub válasszon, csoportosítsd a blokkokat állomásokba, és használj állomások közötti menetet. Ismétléskor a következő körhöz sem kell új célt kijelölnöd.","For a stop at B1 and a return from C1, set the stops and waits in a sequential movement. To let the Hub choose among several tracks at a station, group blocks into stations and use Station-to-Station. With repeat enabled, the next cycle needs no new destination.","Für einen Halt in B1 und die Rückfahrt ab C1 legst du Halte und Wartezeiten in einer sequenziellen Fahrt fest. Soll der Hub zwischen mehreren Bahnhofsgleisen wählen, fasse Blöcke zu Bahnhöfen zusammen und nutze Station-to-Station. Bei Wiederholung brauchst du kein neues Ziel zu wählen."],["Mi kell mindkét automatizált módhoz?","What do both assisted modes require?","Was brauchen Halbautomatik und Automatik?"],["A kézi vezérlés eszközei mellé kell egy kompatibilis visszajelző modul és minden érintett blokkhoz saját érzékelő, B1-hez akkor is, ha csak áthaladsz rajta. Az útvonal váltóihoz a Hubból vezérelhető hajtás és dekóderkimenet kell. Mentsd a pályarajzot, rendeld hozzá a címeket, kapcsold be a vonatkövetést, és ellenőrizd a mozdony helyét A1-ben. A két üzemmódhoz ugyanaz a kiépítés használható.","Add a compatible feedback module and a dedicated sensor for every block on the route, including B1 even if you pass through. Turnouts on the route need drives and decoder outputs the Hub can control. Assign the addresses, save the track plan, enable train tracking and verify the locomotive’s position in A1. The same equipment serves both modes.","Ergänze die Grundausstattung um ein passendes Rückmeldemodul und einen eigenen Melder je Block, auch bei reiner Durchfahrt durch B1. Weichen auf der Strecke brauchen Antriebe und vom Hub steuerbare Decoderausgänge. Ordne die Adressen zu, speichere den Gleisplan, aktiviere die Zugverfolgung und prüfe die Lokposition in A1. Dieselbe Ausstattung reicht für beide Betriebsarten."],["Folyamatos foglaltságérzékelés · Occupancy","Continuous detection · Occupancy","Fortlaufende Belegtmeldung · Occupancy"],["Ha álló vonatot is érzékelnél vagy precíziós fékezést szeretnél, válassz áramérzékelést. A szakaszokat elektromosan külön kell választani és külön érzékelőbemenetre kötni. Ha csak a mozdony vesz fel áramot, B1 már szabadnak látszhat, miközben az utolsó kocsi még ott áll.","Choose current sensing to detect stationary trains or use precision braking. Isolate the sections electrically and wire each to its own detector input. If only the locomotive draws current, B1 can appear clear while the last coach is still there.","Wähle Stromfühler, wenn du stehende Züge erkennen oder präzise bremsen möchtest. Trenne die Abschnitte elektrisch und schließe jeden an einen eigenen Meldereingang an. Nimmt nur die Lok Strom auf, kann B1 bereits frei erscheinen, obwohl der letzte Wagen noch dort steht."],["Reed relé · Reed / Point","Spot detection · Reed / Point","Punktmeldung · Reed / Point"],["Ha a síneket nem szeretnéd szakaszolni, a jármű alatti mágnes és a pályába épített reed relé jelezheti az áthaladást. Mindkét automatizált mód használható. Az OFF csak a kontaktus elengedését jelzi. Kimaradt impulzus vagy kézi áthelyezés után ellenőrizd a vonat helyét. Precíziós fékezés itt nincs, ezért a kontaktus helyénél számolj a fékúttal.","A magnet under the vehicle and a reed contact in the track can report passage without isolating rail sections. Both assisted modes work. OFF only means the contact opened. Check train position after a missed pulse or moving a train by hand. Precision braking is unavailable, so allow for stopping distance when placing the contact.","Ein Magnet unter dem Fahrzeug und ein Reedkontakt im Gleis melden die Durchfahrt ohne elektrisch getrennte Abschnitte. Beide Betriebsarten sind möglich. OFF bedeutet nur, dass der Kontakt geöffnet hat. Prüfe nach einem verpassten Impuls oder dem Umsetzen von Hand die Zugposition. Die Präzisionsbremsung ist hier nicht verfügbar. Berücksichtige beim Einbau des Kontakts den Bremsweg."],["Kell RailCom?","Do I need RailCom?","Brauche ich RailCom?"],["Nem. Mindkét érzékelési módnál először egy mozdonnyal, kézzel járd be a pályát mindkét irányban. Ellenőrizd a visszajelzések sorrendjét. Ha a dekóder és a helyi vevő támogatja a RailComot, a Hub az észlelt címet is összevetheti a követett mozdony címével. A foglaltságot továbbra is az érzékelő jelzi.","No. For either detection method, drive one locomotive manually in both directions first and check the order of the reports. With a compatible decoder and local RailCom detector, the Hub can also compare the reported address with the tracked locomotive. Occupancy still comes from the sensor.","Nein. Fahre bei beiden Meldearten zuerst mit einer Lok von Hand in beide Richtungen und prüfe die Reihenfolge der Meldungen. Mit passendem Decoder und lokalem RailCom-Empfänger kann der Hub zusätzlich die gemeldete Adresse mit der verfolgten Lok vergleichen. Die Belegtmeldung kommt weiterhin vom Sensor."]]],["platforms",["Windows és Linux","Windows and Linux","Windows und Linux"],["A telepítési lépések a fő projekt README-jéből származnak. Windows alatt Desktop alkalmazás, Linuxon böngészőből elérhető szerver fut.","Installation steps come from the main project's README. Windows provides a Desktop app; Linux runs a browser-accessible server.","Die Installationsschritte stammen aus der README des Hauptprojekts. Windows bietet eine Desktop-App, Linux einen über den Browser erreichbaren Server."],[["Windows indítás","Start on Windows","Start unter Windows"],["A GitHub Releases oldalról töltsd le a win-x64 ZIP-et. Csomagold ki egy írható mappába, majd indítsd el a DCCExpressHub.Desktop.exe fájlt. Az első indításkor válaszd ki a parancsközpontot, a kapcsolatot és a pálya méretarányát. Windows 10/11 x64 és WebView2 szükséges; a csomag saját .NET runtime-ot tartalmaz.","Download the win-x64 ZIP from Releases, extract it to a writable folder and start DCCExpressHub.Desktop.exe. On first launch, select the command station, connection and layout scale. Windows 10/11 x64 and WebView2 are required; .NET runtime is bundled.","win-x64-ZIP von Releases laden, in einen beschreibbaren Ordner entpacken und DCCExpressHub.Desktop.exe starten. Wähle beim ersten Start Zentrale, Verbindung und Maßstab der Anlage. Windows 10/11 x64 und WebView2 sind erforderlich; die .NET-Laufzeit ist enthalten."],["Linux indítás","Start on Linux","Start unter Linux"],["A forrásból történő indításhoz Git, .NET 10 SDK, Node.js 20.19+ vagy 22.12+ és npm kell. A README szerinti parancsok: git clone https://github.com/DCCExpress/DCCExpressHub.git; cd DCCExpressHub; ./run-linux.sh --build; ./run-linux.sh. A kiszolgált webes felületet böngészőben nyisd meg.","For source installation, use Git, .NET 10 SDK, Node.js 20.19+ or 22.12+ and npm. README commands: git clone https://github.com/DCCExpress/DCCExpressHub.git; cd DCCExpressHub; ./run-linux.sh --build; ./run-linux.sh. Open the hosted interface in your browser.","Für den Quellcode-Build werden Git, .NET 10 SDK, Node.js 20.19+ oder 22.12+ und npm benötigt. README: git clone https://github.com/DCCExpress/DCCExpressHub.git; cd DCCExpressHub; ./run-linux.sh --build; ./run-linux.sh. Die Oberfläche im Browser öffnen."],["Parancsközpont és visszajelző kiválasztása","Choosing a station and feedback interface","Zentrale und Rückmeldung auswählen"],["Azt a profilt válaszd, amelyen a központ a parancsokat fogadja és a visszajelzéseket továbbítja. A DCC-EX hálózaton vagy USB-n csatlakozhat. Roco Z21 és z21 esetén használhatsz R-BUS visszajelzőt. Ha a YaMoRC YD7010-hez LocoNet modulokat kötöttél, válaszd a YD7010 LocoNet profilt. A csatlakozás után egy ismert érzékelővel ellenőrizd a címezést.","Choose a profile that carries your commands and supports your feedback modules. DCC-EX connects over LAN or USB. Roco Z21 and z21 support R-BUS feedback. For LocoNet modules on a YaMoRC YD7010, select the YD7010 LocoNet profile. Check the address with a known sensor after connecting.","Wähle ein Profil, das deine Befehle überträgt und deine Rückmelder unterstützt. DCC-EX lässt sich per Netzwerk oder USB verbinden. Bei Roco Z21 und z21 ist R-BUS möglich. Für LocoNet-Module an einer YaMoRC YD7010 wählst du das YD7010-LocoNet-Profil. Prüfe nach dem Verbinden die Adresse mit einem bekannten Melder."],["Linux · Ki fér hozzá a soros porthoz?","Linux · Who needs serial port access?","Linux · Wer braucht Zugriff auf die serielle Schnittstelle?"],["USB-n a Hubot futtató felhasználónak olvasási és írási jog kell a soros eszközre. A Linux gépen az ls -lL /dev/ttyACM0 paranccsal nézd meg a saját eszközöd csoportját. Debian és Raspberry Pi OS alatt ez többnyire dialout. A 22. fejezet 5. pontjában megtalálod a csoporttagság beállítását és a szolgáltatás újraindítását. Hálózati kapcsolatnál ezt kihagyhatod.","For USB, the account running the Hub needs read and write access to the serial device. On the Linux host, run ls -lL /dev/ttyACM0 with your device path to check the group. On Debian and Raspberry Pi OS it is usually dialout. Chapter 22, step 5 explains group membership and restarting the service. Skip this for network connections.","Bei USB braucht das Benutzerkonto des Hubs Lese- und Schreibrechte für das serielle Gerät. Prüfe auf dem Linux-Rechner mit ls -lL /dev/ttyACM0 die Gruppe deines Geräts. Passe den Pfad an. Unter Debian und Raspberry Pi OS ist es meist dialout. Kapitel 22, Schritt 5 erklärt Gruppenmitgliedschaft und Neustart des Dienstes. Bei einer Netzwerkverbindung entfällt dieser Schritt."]]],["editing",["Szerkesztői gyorsbillentyűk","Editor shortcuts","Tastenkürzel"],["Előbb kattints a pályarajzra. Szövegmezőben és nyitott ablakban a billentyűk másként működhetnek.","Click the track plan first. Shortcuts may behave differently in text fields and dialogs.","Klicke zuerst auf den Gleisplan. In Eingabefeldern und Dialogen können Tasten anders wirken."],[["E – szerkesztés be/ki","E – toggle edit mode","E – Bearbeitung umschalten"],["Ha nem szövegmezőbe írsz, az E megnyomásával váltasz szerkesztő mód és kezelő mód között. Az eszköztáron is van szerkesztéskapcsoló.","Press E outside a text field to toggle edit mode. The toolbar also provides an edit-mode button.","Mit E außerhalb eines Eingabefelds den Bearbeitungsmodus umschalten. Es gibt auch eine Schaltfläche in der Werkzeugleiste."],["Jobb egérgomb + húzás","Right-button drag","Rechte Maustaste ziehen"],["Tartsd nyomva a jobb egérgombot, és húzd arrébb a teljes pályarajzot.","Hold the right mouse button and drag to pan the whole canvas, without moving elements.","Mit gedrückter rechter Maustaste die Ansicht verschieben, ohne Elemente zu bewegen."],["Egérgörgő","Mouse wheel","Mausrad"],["A kurzor körül nagyít vagy kicsinyít, 0,2× és 4× között. A rajz nézetét változtatja, nem a pályaelemek méretét.","Zoom around the cursor between 0.2× and 4×. This changes the view, not element dimensions.","Um den Mauszeiger zoomen, von 0,2× bis 4×. Das ändert die Ansicht, nicht die Elementgröße."],["Kijelölés és húzás","Selection and drag","Auswahl und Ziehen"],["Szerkesztő módban kattints egy elemre a kijelöléshez; húzással áthelyezhető. Üres területen húzva kijelölő téglalapot rajzolhatsz.","In edit mode click to select an element; drag to move it. Drag across empty space to create a selection rectangle.","Im Bearbeitungsmodus ein Element anklicken und ziehen, um es zu bewegen. Auf leerer Fläche durch Ziehen ein Auswahlrechteck erzeugen."],["Ctrl + kattintás","Ctrl + click","Strg + Klick"],["Egy elemet hozzáad a többes kijelöléshez vagy kivesz belőle. Ezután több elem együtt húzható.","Add or remove an element from the current multi-selection; selected items can be dragged together.","Element zur Mehrfachauswahl hinzufügen oder daraus entfernen; markierte Elemente können gemeinsam verschoben werden."],["R – forgatás","R – rotate","R – Drehen"],["Jelölj ki egy forgatható elemet, majd nyomd meg az R billentyűt.","In edit mode R is handled by the canvas rotation control, but not while typing or in dialogs. Rotation depends on the element type.","Im Bearbeitungsmodus wird R von der Drehfunktion der Zeichenfläche verarbeitet, nicht in Eingabefeldern oder Dialogen. Die Drehbarkeit hängt vom Elementtyp ab."],["Ctrl+C – klónozás","Ctrl+C – clone","Strg+C – Klonen"],["Kattintással helyezd el a másolatot. Saját azonosítót kap, de a másolt dekódercímet ellenőrizd.","Creates a placeable copy of the selected element. The placed clone gets its own ID. Check inherited accessory addresses.","Erzeugt eine platzierbare Kopie. Der Klon erhält eine eigene ID. Übernommene Zubehöradressen prüfen."],["Esc és Ctrl+S","Escape and Ctrl+S","Esc und Strg+S"],["Esc visszavált kijelölésre. A Ctrl+S a szerverre menti a pályát. Előbb lépj ki a szövegmezőből.","Esc returns to the cursor tool; Ctrl+S saves the layout to the server. Esc is ignored in text inputs.","Esc aktiviert das Cursorwerkzeug; Strg+S speichert das Gleisbild auf dem Server. In Eingabefeldern wird Esc nicht als Editor-Kürzel verarbeitet."],["F, Del és visszavonás","F, Del and undo","F, Entf und Rückgängig"],["F a teljes pályát mutatja, Del törli a kijelölést. Ctrl+Z visszavon, Ctrl+Y vagy Ctrl+Shift+Z újra végrehajt.","F fits the layout. Del deletes the selection. Ctrl+Z undoes an edit. Ctrl+Y or Ctrl+Shift+Z redoes it.","F passt die Ansicht an. Entf löscht die Auswahl. Strg+Z macht eine Änderung rückgängig, Strg+Y oder Strg+Umschalt+Z wiederholt sie."]]],["manual",["Kézi vezérlés","Manual operation","Manuelle Bedienung"],["Lépj ki a szerkesztésből az E billentyűvel. A kezelő módban adott parancs a valódi pályát is működtetheti.","Press E to leave edit mode. Commands in operating mode can affect the physical layout.","Verlasse den Bearbeitungsmodus mit E. Befehle im Betriebsmodus können die reale Anlage steuern."],[["Mozdonyvezérlés","Locomotive throttle","Loksteuerung"],["A mozdonyvezérlőben sebességet, irányt és funkciókat állíthatsz. A jobb oldali panel a Properties és Locomotive control nézet között váltható.","Use the locomotive throttle for speed, direction and functions. The right-hand panel can switch between Properties and Locomotive control.","Am Lokregler Geschwindigkeit, Richtung und Funktionen bedienen. Der rechte Bereich kann zwischen Eigenschaften und Loksteuerung wechseln."],["Blokkra kattintás","Click a block","Block anklicken"],["Kezelő módban kattints a blokkban álló mozdonyra az elérhető műveletekhez.","In operating mode, click the locomotive in its block to see available actions.","Klicke im Betriebsmodus auf die Lok im Block, um die verfügbaren Aktionen zu sehen."],["Jelzőre kattintás","Click a signal","Signal anklicken"],["Kezelő módban a jelzőre kattintva megnyílik a jelzőképek kiválasztására szolgáló felugró kezelő.","Outside edit mode, clicking a signal opens its aspect-selection popover.","Außerhalb des Bearbeitungsmodus öffnet ein Signal-Klick die Signalbildauswahl."],["Összetett váltóra kattintás","Click a multi-motor turnout","Mehrmotorweiche anklicken"],["Dupla vagy háromutas váltóra kattintva külön állásválasztó felugró vezérlés jelenik meg.","Clicking a double or three-way turnout opens a dedicated position-selection popover.","Ein Klick auf eine Doppel- oder Dreiwegeweiche öffnet die Stellungswahl."],["Pályafeszültség és E-STOP","Track power and E-STOP","Gleisspannung und Not-Halt"],["A POWER a pálya tápellátását kapcsolja. Az E-STOP vészleállítást kér. Újraindítás előtt ellenőrizd a vonatok helyét és a szabályzók állását.","The Hub provides track-power and emergency-stop controls. Verify the actual track and feedback state before driving.","Der Hub besitzt Gleisspannungs- und Not-Halt-Bedienung. Vor dem Fahren Gleis- und Rückmelderzustand prüfen."]]]];
const {start,demo,workshop,orientation,feedback,blocks,stopping,traffic,signals,timetable,games}=handbook;
const sections=[base[0],base[1],start,demo,workshop,base[2],handbook.elements,orientation,feedback,blocks,base[3],locoPanel,locomotivesGuide,stopping,traffic,quickRoute,handbook["station-to-station"],sequential,signals,timetable,games,handbook["raspberry-pi"],handbook.troubleshooting];

function addLocomotiveLinks(content) {
  // Preserve the single-locomotive statistics bookmark after adding CV comparison.
  const stats = content.querySelector('img[src$="dlg-numbers.png"]');
  if (stats) stats.closest('.subsection').id = 'locomotives-step-18';
  const links = document.createElement('div');
  links.className = 'loco-links';
  for (const section of content.querySelectorAll('.subsection')) {
    const title = section.querySelector('h3').textContent;
    if (!title.includes(' · ')) continue;
    const label = title.split(' · ')[0];
    const link = document.createElement('a');
    section.id = 'locomotives-' + label.toLowerCase().replaceAll(' ', '-');
    link.href = '#' + section.id;
    link.textContent = label;
    links.append(link);
  }
  content.prepend(links);
}
const ui={"hu":["Tartalom","Kezelési útmutató","Kiadások és letöltés ↗","Telepítés a README-ben ↗","Éles automatizálás előtt mindig ellenőrizd a visszajelzéseket és a váltókat.","Alapműveletek és szerkesztés · Windows / Linux"],"en":["Contents","User guide","Releases and downloads ↗","Installation in README ↗","Verify feedback and turnouts before running automatic movements.","Essential operations and editing · Windows / Linux"],"de":["Inhalt","Benutzerhandbuch","Releases und Downloads ↗","Installation in der README ↗","Vor automatischen Fahrten Rückmelder und Weichen prüfen.","Grundlagen und Bedienung · Windows / Linux"]};
const langs=["hu","en","de"];
const byId=id=>document.getElementById(id);
function guideCommand({ syntax, code }, index) {
  const panel = document.createElement('div');
  panel.className = 'guide-command';
  const bar = document.createElement('div');
  const label = {
    powershell: 'Windows · PowerShell',
    bash: 'Linux / Raspberry Pi · Bash',
    text: ['Böngésző · Címsor', 'Browser · Address bar', 'Browser · Adresszeile'][index]
  }[syntax];
  const pre = document.createElement('pre');
  const snippet = document.createElement('code');
  snippet.textContent = code;
  pre.append(snippet);
  const button = document.createElement('button');
  button.type = 'button';
  const copy = ['Másolás', 'Copy', 'Kopieren'][index];
  button.textContent = copy;
  button.setAttribute('aria-live', 'polite');
  let reset;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = ['Másolva', 'Copied', 'Kopiert'][index];
    } catch {
      const range = document.createRange();
      range.selectNodeContents(snippet);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = ['Ctrl+C', 'Ctrl+C', 'Strg+C'][index];
    }
    reset = setTimeout(() => { button.textContent = copy; }, 2500);
  });
  bar.append(label, button);
  panel.append(bar, pre);
  return panel;
}

function guideFigure(image, id, index) {
  const figure = document.createElement("figure");
  const zoom = document.createElement("a");
  const img = document.createElement("img");
  const caption = document.createElement("figcaption");
  zoom.href = img.src = image[0];
  zoom.target = "_blank";
  zoom.rel = "noopener";
  img.width = image[2];
  if (id === 'loco-panel' || id === 'locomotives' || image[0].includes("help-") || id === "start") img.style.setProperty('--shot-width', image[2] / 2 + 'px');
  if (id === 'elements') img.style.setProperty('--shot-width', image[2] + 'px');
  img.height = image[3];
  img.alt = caption.textContent = image[1][index];
  zoom.append(img);
  if (image[0].endsWith('/loco-control.png')) zoom.classList.add('loco-target');
  if (image[0].endsWith('/loco-choose.png')) {
    const cue = document.createElement('div');
    cue.className = 'loco-cue';
    const header = document.createElement('div');
    header.className = 'loco-target';
    const panel = document.createElement('img');
    panel.src = 'docs/images/loco-control.png';
    panel.alt = '';
    header.append(panel);
    const instruction = document.createElement('strong');
    instruction.textContent = [
      'A LocoPanelen kattints a szaggatott keretben látható mozdonyra. Ekkor nyílik meg a mozdonylista.',
      'Click the locomotive inside the dashed outline in LocoPanel to open the locomotive list.',
      'Klicke im LocoPanel auf die Lok im gestrichelten Rahmen. Dann öffnet sich die Lokliste.'
    ][index];
    cue.append(header, instruction);
    figure.append(cue);
  }
  figure.append(zoom,caption);
  return figure;
}
function setLanguage(lang){const index=Math.max(0,langs.indexOf(lang));const selected=langs[index];document.documentElement.lang=selected;byId("language").value=selected;byId("contents-label").textContent=ui[selected][0];byId("hero-description").textContent=["Modellvasút-vezérlés, pályaszerkesztés és kézi kezelés Windows és Linux rendszeren.","Model railway control, layout editing and manual operation on Windows and Linux.","Modellbahnsteuerung, Gleisbildbearbeitung und manuelle Bedienung unter Windows und Linux."][index];byId("releases-link").textContent=ui[selected][2];byId("readme-link").textContent=ui[selected][3];byId("alpha-notice").textContent=ui[selected][4];byId("footer-note").textContent=ui[selected][5];const nav=byId("guide-nav"),main=byId("guide-content");nav.replaceChildren();main.replaceChildren();
  sections.forEach(([id,title,intro,cards,images,introImage],n)=>{
    const link=document.createElement("a");
    link.href="#"+id;
    const h=document.createElement("h2");
    for(const element of [link,h]){
      const number=document.createElement("span");
      number.className="chapter-number";
      number.textContent=(n+1)+". ";
      element.append(number,title[index]);
    }
    nav.append(link);
    const article=document.createElement("section");
    article.id=id;
    article.className="guide-section";
    const summary=document.createElement("p");summary.className="section-intro";summary.textContent=intro[index];const content=document.createElement("div");content.className="chapter-content";const asList=id==="editing"||id==="manual";const list=asList?document.createElement("ul"):null;if(list)list.className="chapter-list";for(let i=0;i<cards.length;i+=2){if(list){const item=document.createElement("li");const label=document.createElement("strong");label.textContent=cards[i][index]+" – ";item.append(label,document.createTextNode(cards[i+1][index]));list.append(item)}else{const subsection=document.createElement("div");subsection.className="subsection";const heading=document.createElement("h3");heading.textContent=cards[i][index];const para=document.createElement("p");para.textContent=cards[i+1][index];subsection.append(heading,para);
const image = images?.[i/2];
if (image?.blocks) {
  for (const block of image.blocks) {
    if (block.image) subsection.append(guideFigure(block.image, id, index));
    else if (block.code) subsection.append(guideCommand(block, index));
    else {
      const paragraph = document.createElement('p');
      paragraph.textContent = block.text[index];
      subsection.append(paragraph);
    }
  }
} else if (image) subsection.append(guideFigure(image, id, index));
content.append(subsection)}}if(list)content.append(list);if(id === 'locomotives') addLocomotiveLinks(content);
article.append(h,summary);
if (introImage) article.append(guideFigure(introImage, id, index));
article.append(content);main.append(article)});try{localStorage.setItem("dccexpresshub-guide-lang",selected)}catch{}}
const words = {
 hu:['Keresés a kézikönyvben','Nincs találat. Próbálj rövidebb kifejezést.','Vissza az oldal tetejére','Bezárás','Nyelv','Fejezetek','Első lépések','Nagyítás','Kezelési útmutató'],
 en:['Search this guide','No matches. Try a shorter phrase.','Back to top','Close','Language','Chapters','Getting started','Zoom','User guide'],
 de:['Handbuch durchsuchen','Keine Treffer. Versuche einen kürzeren Begriff.','Nach oben','Schließen','Sprache','Kapitel','Erste Schritte','Vergrößern','Handbuch']
};
const searchBox=byId('search'), hits=byId('hits'), viewer=byId('viewer');
let entries=[], currentLink;
const fold = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/ß/g,'ss');
function searchGuide(){
  hits.replaceChildren();
  const query=fold(searchBox.value.trim());
  hits.hidden=!query;
  if (!query) return;
  const terms=query.split(/\s+/);
  const matches=entries.filter(item=>terms.every(word=>item.text.includes(word)));
  matches.sort((a,b)=>Number(b.heading.includes(query))-Number(a.heading.includes(query)));
  // A chapter number should win over a matching CV, address or step.
  if (/^\d{1,2}\.?$/.test(query)) {
    const chapter = entries.filter(item=>item.major)[parseInt(query,10)-1];
    if (chapter) {
      const current = matches.indexOf(chapter);
      if (current >= 0) matches.splice(current,1);
      matches.unshift(chapter);
    }
  }
  for(const item of matches){
    const link=document.createElement('a');
    link.href='#'+item.id;
    link.textContent=item.label;
    hits.append(link);
  }
  if(!matches.length)hits.textContent=words[document.documentElement.lang][1];
}
function clearSearch(){
  searchBox.value='';
  searchGuide();
}
searchBox.addEventListener('input',searchGuide);
searchBox.addEventListener('keydown',e=>{
  if(e.key==='Escape')clearSearch();
  if(e.key==='Enter')hits.querySelector('a')?.click();
});
hits.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(!link)return;
  e.preventDefault();
  const id=link.hash.slice(1);
  clearSearch();
  location.hash=id;
  byId(id).scrollIntoView();
  byId(id).focus({preventScroll:true});
});
function trackChapter(){
  const visible=entries.filter(item=>item.major&&item.el.getBoundingClientRect().top<=190);
  const next=visible.at(-1)?.link;
  byId('back-top').hidden=scrollY<400;
  if(next===currentLink)return;
  currentLink?.removeAttribute('aria-current');
  currentLink=next;
  if(!next)return;
  next.setAttribute('aria-current','location');
  const nav=byId('guide-nav');
  if(next.offsetTop<nav.scrollTop || next.offsetTop+next.offsetHeight>nav.scrollTop+nav.clientHeight)
    nav.scrollTop=next.offsetTop-nav.clientHeight/2;
}
window.addEventListener('scroll',trackChapter,{passive:true});
function addBrakingLinks() {
  const cv4 = chapter => [...byId(chapter).querySelectorAll('.subsection h3')]
    .find(heading => heading.textContent.startsWith('CV4 '))?.closest('.subsection');
  const source = cv4('locomotives');
  const example = cv4('stopping');
  if (!source || !example) return;
  const links = document.createElement('div');
  links.className = 'loco-links';
  for (const target of [example, byId('locomotives-decoder-cv')]) {
    const link = document.createElement('a');
    link.href = '#' + target.id;
    link.textContent = target.querySelector('h3').textContent;
    links.append(link);
  }
  source.append(links);
}

function addBlockLinks() {
  const section = byId('blocks');
  const links = document.createElement('div');
  links.className = 'loco-links';
  const labels = new Map([
    ['extra', 'Precision braking'], ['auto', 'Stopping position'],
    ['normal', 'Configure'], ['config', 'Arrival / Arrived'],
    ['reverse', 'Leave'], ['reed', 'Reed / Point']
  ]);
  function jump(row, label) {
    const link = document.createElement('a');
    link.href = '#' + row.id;
    link.textContent = label;
    links.append(link);
  }
  for (const img of section.querySelectorAll('figure img')) {
    const key = img.src.match(/\/blk-([\w-]+)\.png$/)?.[1];
    img.style.maxWidth = 'min(100%, ' + Math.round(Number(img.getAttribute('width')) / 1.6) + 'px)';
    if (labels.has(key)) jump(img.closest('.subsection'), labels.get(key));
  }
  const flow = [...section.querySelectorAll('.subsection')].find(row => row.textContent.includes('6. Flow Editor'));
  if (flow) jump(flow, 'Flow Editor');
  for (const id of ['feedback', 'stopping']) {
    const target = byId(id);
    jump(target, target.querySelector('h2').textContent);
  }
  section.querySelector('.subsection').before(links);
}

function addSignalLinks(lang) {
  const section = byId('signals');
  const links = document.createElement('div');
  links.className = 'loco-links';
  const labels = {
    hu: ['Lámpák és jelzési képek', 'Kézi jelzőkezelés', 'A2 szabály', 'A2 próba', 'Hibaelhárítás'],
    en: ['Lamps and aspects', 'Manual signal control', 'A2 rule', 'Test A2', 'Troubleshooting'],
    de: ['Lampen und Signalbilder', 'Manuelle Signalsteuerung', 'Regel für A2', 'A2 testen', 'Fehlersuche']
  }[lang];
  const targets = new Map([
    ['ext', labels[0]], ['extcmd', 'DCC Extended'], ['dcc', 'DCC'],
    ['vpin', 'DCC-EX VPIN'], ['global', labels[1]], ['auto', 'Signal automation'],
    ['blank', labels[2]], ['turn', labels[3]]
  ]);
  function jump(row, label) {
    const a = document.createElement('a');
    a.href = '#' + row.id;
    a.textContent = label;
    links.append(a);
  }
  for (const img of section.querySelectorAll('figure img')) {
    const key = img.src.match(/\/sig-([\w-]+)\.png$/)?.[1];
    if (!key) continue;
    const row = img.closest('.subsection');
    img.style.maxWidth = 'min(100%, ' + Math.round(Number(img.getAttribute("width")) / 1.6) + 'px)';
    if (targets.has(key)) jump(row, targets.get(key));
    if (key === 'occupied' && row.nextElementSibling) jump(row.nextElementSibling, labels[4]);
    if (key === 'vpincmd') {
      const ref = document.createElement('a');
      ref.href = 'https://dcc-ex.com/reference/software/command-reference.html';
      ref.textContent = 'DCC-EX Native Commands · <z> / <Z> ↗';
      ref.target = '_blank';
      ref.rel = 'noopener noreferrer';
      row.append(ref);
    }
  }
  section.querySelector('.subsection').before(links);
}

const guideVersion = 'v0.1.0-alpha.17';

// Compare once per page load so changing language keeps the notice visible.
function checkGuideUpdate() {
  const key = 'dccexpresshub-guide-last-opened';
  const current = { version: guideVersion, date: guideUpdated, revision: guideRevision };
  try {
    let previous;
    try { previous = JSON.parse(localStorage.getItem(key)); } catch {}
    localStorage.setItem(key, JSON.stringify(current));
    if (!previous || typeof previous.version !== 'string' || !previous.version ||
        typeof previous.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(previous.date)) return false;
    return previous.version !== current.version || previous.date !== current.date ||
      (typeof previous.revision === 'string' && previous.revision !== current.revision);
  } catch {
    // The guide also works when browser storage is disabled.
    return false;
  }
}
const guideChanged = checkGuideUpdate();

// Station-to-Station used to occupy traffic steps 16–33. Keep the
// existing E-STOP bookmarks and translate links into the moved section.
// Alpha 17 additions have named anchors so existing numbered bookmarks stay valid.
const insertedSteps = {
  start: {2: 'scale', 3: 'yd7010', 4: 'telemetry'},
  locomotives: {11: 'scale'},
  traffic: {6: 'railcom-speed', 9: 'railcom-debug'}
};
const oldStationStart = 16;
const oldStationCount = 18;

function guideAnchor(id) {
  if (id === "automation") return "quick-route";
  const match = /^traffic-step-(\d+)$/.exec(id);
  if (!match) return id;
  const offset = Number(match[1]) - oldStationStart;
  if (offset < 0 || offset >= oldStationCount) return id;
  return offset ? "station-to-station-step-" + offset : "station-to-station";
}

function prepareGuide(lang){
  const notice = byId('guide-update');
  notice.hidden = !guideChanged;
  if (guideChanged) {
    byId('guide-update-text').textContent = {
      hu: 'A dokumentáció az utolsó megnyitás óta frissült.',
      en: 'The guide has been updated since you last opened it.',
      de: 'Seit deinem letzten Besuch wurde die Anleitung aktualisiert.'
    }[lang];
  }
  byId('docs-notice').textContent={
    hu:'A dokumentáció még készül, egyes funkciók leírása hiányzik.',
    en:'This guide is a work in progress. Some features are not yet documented.',
    de:'Diese Anleitung ist noch in Arbeit. Einige Funktionen sind noch nicht beschrieben.'
  }[lang];
  const [placeholder,,top,close,language,chapters,start,zoom,title]=words[lang];
  searchBox.placeholder=placeholder;
  searchBox.setAttribute('aria-label',placeholder);
  byId('language-label').textContent=language;
  byId('language').setAttribute('aria-label',language);
  byId('guide-nav').setAttribute('aria-label',chapters);
  byId('back-top').title=top;
  byId('back-top').setAttribute('aria-label',top);
  byId('dismiss').textContent=close;
  byId('zoom').textContent=zoom;
  byId('begin').textContent=start+' →';
  const updatedLabel = {hu:'Utolsó módosítás', en:'Last updated', de:'Zuletzt aktualisiert'}[lang];
  const date = new Intl.DateTimeFormat(lang, {dateStyle:'long', timeZone:'UTC'}).format(new Date(guideUpdated));
  byId('eyebrow').textContent = [title, guideVersion, updatedLabel + ' ' + date].join(' · ');
  document.title='DCCExpressHub — '+title;
  document.querySelector('.brand-suffix').textContent=title;
  byId('footer-note').textContent=title+' · '+guideVersion;
  entries=[];
  for(const el of document.querySelectorAll('.guide-section')){
    const name=el.querySelector('h2').textContent;
    const link=byId('guide-nav').querySelector('[href="#'+el.id+'"]');
    el.tabIndex=-1;
    entries.push({major:true,id:el.id,el,link,label:name,heading:fold(name),text:fold(name+' '+el.querySelector('.section-intro').textContent)});
    let step = 0;
    el.querySelectorAll('.subsection,.chapter-list li').forEach((row,i)=>{
      const inserted = insertedSteps[el.id]?.[i+1];
      if (inserted) row.id = el.id + '-' + inserted;
      else if (++step === oldStationStart && el.id === 'traffic') step += oldStationCount;
      row.id ||= el.id+'-step-'+step;
      row.tabIndex=-1;
      const heading=row.querySelector('h3,strong').textContent.replace(/ – $/,'');
      if(/^(Figyelem|Warning|Achtung) ·/.test(heading))row.classList.add('caution');
      if(/^(Tipp|Tip) ·/.test(heading))row.classList.add('hint');
      entries.push({id:row.id,label:name+' › '+heading,heading:fold(heading),text:fold(name+' '+row.innerText)});
    });
  }
  // Use the rendered headings so chapter links follow the current numbering and language.
  for (const [source, ...targets] of [
    ['#blocks-step-9 p', '#traffic-step-38'],
    ['#traffic-step-8 p', '#traffic-step-44'],
    ['#traffic-step-37 p', '#traffic-step-38', '#traffic-step-42'],
    ['#quick-route-step-8 p', '#traffic-step-43', '#traffic-step-38'],
    ['#sequential-step-35 p', '#traffic-step-40'],
    ['#sequential-step-1 p', '#sequential-step-37'],
    ['#sequential-step-40 p', '#locomotives-binding', '#station-to-station-step-23'],
    ['#overview-step-1 p', '#platforms-step-3'],
    ['#overview-step-2 p', '#loco-panel'],
    ['#overview-step-3 p', '#quick-route'],
    ['#overview-step-4 p', '#station-to-station', '#sequential'],
    ['#overview-step-5 p', '#blocks', '#traffic'],
    ['#overview-step-6 p', '#feedback', '#stopping'],
    ['#overview-step-7 p', '#blocks-step-17'],
    ['#overview-step-8 p', '#traffic-step-5', '#traffic-railcom-debug'],
    ['#platforms-step-3 p', '#start'],
    ['#platforms-step-4 p', '#raspberry-pi-step-5'],
    ['#platforms-step-2 p', '#raspberry-pi'],
    ['#feedback-step-7 p', '#troubleshooting-step-1'],
    ['#troubleshooting-step-1 p:last-child', '#feedback-step-2', '#feedback-step-6'],
    ['#elements .section-intro', ...Array.from(document.querySelectorAll('#elements .subsection'), row => '#' + row.id)],
    ['#elements-step-1 p', '#orientation', '#editing'],
    ['#elements-step-2 p', '#feedback', '#blocks'],
    ['#elements-step-3 figure:last-child', '#orientation-step-6'],
    ['#elements-step-4 p', '#signals'],
    ['#elements-step-5 p', '#station-to-station-step-1', '#games-step-1'],
    ['#elements-step-6 p:last-child', '#traffic', '#quick-route'],
    ['#elements-step-7 p:last-child', '#station-to-station', '#sequential'],
    ['#elements-step-9 p', '#timetable', '#traffic-step-10'],
    ['#raspberry-pi .section-intro', '#raspberry-pi-step-2', '#raspberry-pi-step-4', '#raspberry-pi-step-5', '#raspberry-pi-step-9', '#raspberry-pi-step-10',
      '#raspberry-pi-step-11', '#raspberry-pi-step-12']
  ]) {
    const links = document.createElement('div');
    links.className = 'loco-links';
    for (const target of targets) {
      const link = document.createElement('a');
      link.href = target;
      link.textContent = document.querySelector(target + ' :is(h2,h3)').textContent + ' →';
      links.append(link);
    }
    document.querySelector(source).after(links);
  }
  addOrientationExamples(lang);
  addRouteDemo(lang);
  addFeedbackExample(lang);
  addBrakeDemo(lang);
  addBrakingLinks();
  addBlockLinks();
  addBlockFlowDemo(lang);
  addSignalLinks(lang);
  addSignalDemo(lang);
  addTrafficDemo(lang);
  addSequenceDemo(lang);
  addOperationsDemos(lang);
  searchGuide();
  trackChapter();
}
byId('guide-content').addEventListener('click',e=>{
  const link=e.target.closest('figure a');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  const image=link.querySelector('img');
  byId('large').src=image.src;
  byId('large').alt=image.alt;
  byId('caption').textContent=image.alt;
  byId('large-frame').classList.toggle('loco-target',link.classList.contains('loco-target'));
  viewer.classList.remove('enlarged');
  byId('zoom').setAttribute('aria-pressed','false');
  viewer.showModal();
  byId('stage').scrollTo(0,0);
});
byId('dismiss').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
byId('large').onclick=byId('zoom').onclick=()=>{
  byId('zoom').setAttribute('aria-pressed',String(viewer.classList.toggle('enlarged')));
};

let saved="hu";try{saved=localStorage.getItem("dccexpresshub-guide-lang")||"hu"}catch{}if(!langs.includes(saved))saved=(navigator.language||"").slice(0,2);if(!langs.includes(saved))saved="en";const url = new URL(location.href);
function showGuide(lang) {
  setLanguage(lang);
  prepareGuide(document.documentElement.lang);
  byId('hero-description').textContent=[
    'Az első kézi menettől a pontos megálláson át a menetrend szerinti közlekedésig.',
    'From your first manual run to precise stops and scheduled departures.',
    'Von der ersten manuellen Fahrt über präzise Halte bis zum Fahrplanbetrieb.'
  ][langs.indexOf(document.documentElement.lang)];
  const anchor = location.hash.slice(1);
  byId(guideAnchor(anchor))?.scrollIntoView({behavior:"instant"});
}
byId("language").addEventListener("change", e => {
  const current = new URL(location.href);
  current.searchParams.set("lang", e.target.value);
  history.replaceState(null, "", current);
  showGuide(e.target.value);
});
const requested = url.searchParams.get("lang");
showGuide(langs.includes(requested) ? requested : saved);

"use strict";
const base=[["overview",["A Hub működése","How the Hub works","So funktioniert der Hub"],["A Hub vezérli a parancsközpontot. A sínre a parancsközpont küldi a DCC-jelet.","The Hub controls the command station, which sends the DCC signal to the track.","Der Hub steuert die Zentrale. Die Zentrale erzeugt das DCC-Gleissignal."],[["Kapcsolati lánc","Connection flow","Verbindungsweg"],["Böngésző vagy Desktop → Hub szerver → parancsközpont → pálya.","Client (browser or Windows Desktop) → Hub backend → DCC-EX / Roco Z21 / YaMoRC YD7010 → layout.","Client (Browser oder Windows Desktop) → Hub-Backend → DCC-EX / Roco Z21 / YaMoRC YD7010 → Anlage."],["Fő funkciók","Main features","Hauptfunktionen"],["Kézi vezérléshez válaszd a LocoPanelt. Egy célhoz Quick Route, több megálláshoz szekvenciális menet, időzítéshez menetrend használható.","Use LocoPanel for manual driving, Quick Route for one destination, a sequence for multiple stops and a timetable for scheduled departures.","Wähle LocoPanel zum manuellen Fahren, Quick Route für ein Ziel, eine Sequenz für mehrere Halte und den Fahrplan für zeitgesteuerte Abfahrten."]]],["platforms",["Windows és Linux","Windows and Linux","Windows und Linux"],["A telepítési lépések a fő projekt README-jéből származnak. Windows alatt Desktop alkalmazás, Linuxon böngészőből elérhető szerver fut.","Installation steps come from the main project's README. Windows provides a Desktop app; Linux runs a browser-accessible server.","Die Installationsschritte stammen aus der README des Hauptprojekts. Windows bietet eine Desktop-App, Linux einen über den Browser erreichbaren Server."],[["Windows indítás","Start on Windows","Start unter Windows"],["A GitHub Releases oldalról töltsd le a win-x64 ZIP-et. Csomagold ki egy írható mappába, majd indítsd el a DCCExpressHub.Desktop.exe fájlt. Az első indításkor add meg a digitális központ kapcsolatát. Windows 10/11 x64 és WebView2 szükséges; a csomag saját .NET runtime-ot tartalmaz.","Download the win-x64 ZIP from Releases, extract it to a writable folder and start DCCExpressHub.Desktop.exe. Configure the station on first run. Windows 10/11 x64 and WebView2 are required; .NET runtime is bundled.","win-x64-ZIP von Releases laden, in einen beschreibbaren Ordner entpacken und DCCExpressHub.Desktop.exe starten. Beim ersten Start die Zentrale konfigurieren. Windows 10/11 x64 und WebView2 sind erforderlich; die .NET-Laufzeit ist enthalten."],["Linux indítás","Start on Linux","Start unter Linux"],["A forrásból történő indításhoz Git, .NET 10 SDK, Node.js 20.19+ vagy 22.12+ és npm kell. A README szerinti parancsok: git clone https://github.com/DCCExpress/DCCExpressHub.git; cd DCCExpressHub; ./run-linux.sh --build; ./run-linux.sh. A kiszolgált webes felületet böngészőben nyisd meg.","For source installation, use Git, .NET 10 SDK, Node.js 20.19+ or 22.12+ and npm. README commands: git clone https://github.com/DCCExpress/DCCExpressHub.git; cd DCCExpressHub; ./run-linux.sh --build; ./run-linux.sh. Open the hosted interface in your browser.","Für den Quellcode-Build werden Git, .NET 10 SDK, Node.js 20.19+ oder 22.12+ und npm benötigt. README: git clone https://github.com/DCCExpress/DCCExpressHub.git; cd DCCExpressHub; ./run-linux.sh --build; ./run-linux.sh. Die Oberfläche im Browser öffnen."],["Visszajelzés","Feedback","Rückmeldung"],["Roco Z21-nél R-BUS, YaMoRC YD7010-nél R-BUS és külön LocoNet kapcsolat támogatott. A támogatás és a címeltolások a központbeállításoktól függnek.","Roco Z21 supports R-BUS; YaMoRC YD7010 supports R-BUS and a separate LocoNet connection. Address offsets depend on configuration.","Roco Z21 unterstützt R-BUS, YaMoRC YD7010 R-BUS sowie eine separate LocoNet-Verbindung. Adress-Offsets hängen von der Konfiguration ab."]]],["editing",["Szerkesztői gyorsbillentyűk","Editor shortcuts","Tastenkürzel"],["Előbb kattints a pályarajzra. Szövegmezőben és nyitott ablakban a billentyűk másként működhetnek.","Click the track plan first. Shortcuts may behave differently in text fields and dialogs.","Klicke zuerst auf den Gleisplan. In Eingabefeldern und Dialogen können Tasten anders wirken."],[["E – szerkesztés be/ki","E – toggle edit mode","E – Bearbeitung umschalten"],["Ha nem szövegmezőbe írsz, az E megnyomásával váltasz szerkesztő mód és kezelő mód között. Az eszköztáron is van szerkesztéskapcsoló.","Press E outside a text field to toggle edit mode. The toolbar also provides an edit-mode button.","Mit E außerhalb eines Eingabefelds den Bearbeitungsmodus umschalten. Es gibt auch eine Schaltfläche in der Werkzeugleiste."],["Jobb egérgomb + húzás","Right-button drag","Rechte Maustaste ziehen"],["Tartsd nyomva a jobb egérgombot, és húzd arrébb a teljes pályarajzot.","Hold the right mouse button and drag to pan the whole canvas, without moving elements.","Mit gedrückter rechter Maustaste die Ansicht verschieben, ohne Elemente zu bewegen."],["Egérgörgő","Mouse wheel","Mausrad"],["A kurzor körül nagyít vagy kicsinyít, 0,2× és 4× között. A rajz nézetét változtatja, nem a pályaelemek méretét.","Zoom around the cursor between 0.2× and 4×. This changes the view, not element dimensions.","Um den Mauszeiger zoomen, von 0,2× bis 4×. Das ändert die Ansicht, nicht die Elementgröße."],["Kijelölés és húzás","Selection and drag","Auswahl und Ziehen"],["Szerkesztő módban kattints egy elemre a kijelöléshez; húzással áthelyezhető. Üres területen húzva kijelölő téglalapot rajzolhatsz.","In edit mode click to select an element; drag to move it. Drag across empty space to create a selection rectangle.","Im Bearbeitungsmodus ein Element anklicken und ziehen, um es zu bewegen. Auf leerer Fläche durch Ziehen ein Auswahlrechteck erzeugen."],["Ctrl + kattintás","Ctrl + click","Strg + Klick"],["Egy elemet hozzáad a többes kijelöléshez vagy kivesz belőle. Ezután több elem együtt húzható.","Add or remove an element from the current multi-selection; selected items can be dragged together.","Element zur Mehrfachauswahl hinzufügen oder daraus entfernen; markierte Elemente können gemeinsam verschoben werden."],["R – forgatás","R – rotate","R – Drehen"],["Jelölj ki egy forgatható elemet, majd nyomd meg az R billentyűt.","In edit mode R is handled by the canvas rotation control, but not while typing or in dialogs. Rotation depends on the element type.","Im Bearbeitungsmodus wird R von der Drehfunktion der Zeichenfläche verarbeitet, nicht in Eingabefeldern oder Dialogen. Die Drehbarkeit hängt vom Elementtyp ab."],["Ctrl+C – klónozás","Ctrl+C – clone","Strg+C – Klonen"],["Kattintással helyezd el a másolatot. Saját azonosítót kap, de a másolt dekódercímet ellenőrizd.","Creates a placeable copy of the selected element. The placed clone gets its own ID. Check inherited accessory addresses.","Erzeugt eine platzierbare Kopie. Der Klon erhält eine eigene ID. Übernommene Zubehöradressen prüfen."],["Esc és Ctrl+S","Escape and Ctrl+S","Esc und Strg+S"],["Esc visszavált kijelölésre. A Ctrl+S a szerverre menti a pályát. Előbb lépj ki a szövegmezőből.","Esc returns to the cursor tool; Ctrl+S saves the layout to the server. Esc is ignored in text inputs.","Esc aktiviert das Cursorwerkzeug; Strg+S speichert das Gleisbild auf dem Server. In Eingabefeldern wird Esc nicht als Editor-Kürzel verarbeitet."],["F, Del és visszavonás","F, Del and undo","F, Entf und Rückgängig"],["F a teljes pályát mutatja, Del törli a kijelölést. Ctrl+Z visszavon, Ctrl+Y vagy Ctrl+Shift+Z újra végrehajt.","F fits the layout. Del deletes the selection. Ctrl+Z undoes an edit. Ctrl+Y or Ctrl+Shift+Z redoes it.","F passt die Ansicht an. Entf löscht die Auswahl. Strg+Z macht eine Änderung rückgängig, Strg+Y oder Strg+Umschalt+Z wiederholt sie."]]],["elements",["Elemek és tulajdonságaik","Elements and properties","Elemente und Eigenschaften"],["A + ablakban a Railway elements, Decorations és Cities füleken választhatsz. A kijelölt elem tulajdonságai jobb oldalon jelennek meg.","Choose Railway elements, Decorations or Cities under +. Select an item to see its properties on the right.","Wähle unter + Railway elements, Decorations oder Cities. Die Eigenschaften des markierten Elements erscheinen rechts."],[["Pályaelemek","Track pieces","Gleiselemente"],["Az egyenes, az ív és a keresztezés csatlakozásait ellenőrizd. Az útvonalakhoz összefüggő vágány és irányjelölő kell.","Place straight, corner, curve, crossing, end and TrackDirection elements. Route graph generation needs connected tracks and direction markers.","Geraden, Ecken, Bögen, Kreuzungen, Gleisenden und TrackDirection platzieren. Für das Streckennetz sind Verbindungen und Richtungsmarker erforderlich."],["Blokk és érzékelő","Block and sensor","Block und Melder"],["A blokknál add meg a hosszt, típust és a hozzá tartozó érzékelő címét. A külön Sensor elem a megadott cím állapotát jelzi a választott színekkel.","A block stores, among other fields, length, locomotive address, sensor address, block type and event configuration. A sensor stores its address and display colors.","Ein Block speichert u. a. Länge, Lokadresse, Melderadresse, Blocktyp und Ereigniskonfiguration. Ein Melder besitzt Adresse und Darstellungsfarben."],["Váltók","Turnouts","Weichen"],["A fizikai váltónak megfelelő típust válassz. Add meg a dekóder címét és a két állás kimeneti értékeit. Több hajtásnál ellenőrizd mindegyik címet. Álló forgalom mellett hasonlítsd össze az egyenes és kitérő állást a rajzzal.","Match the turnout type to the hardware. Set the decoder address and output for each position. Verify each drive address on multi-drive models. With traffic stopped compare straight and diverging positions with the diagram.","Wähle die passende Weichenbauart und trage Decoderadresse und Schaltwerte ein. Prüfe bei mehreren Antrieben alle Adressen. Vergleiche bei ruhendem Verkehr Gerade und Abzweig mit dem Gleisplan."],["Jelző és kimeneti gomb","Signal and accessory button","Signal und Zubehörtaste"],["A jelző minden képéhez kimeneti érték tartozik. A gomb egyszerű (Basic, 0 vagy 1) vagy kiterjesztett (Extended, 0–255) parancsot küldhet. A működés lehet váltó, nyomó vagy pillanatkapcsoló.","Signals use output and aspect configuration. Buttons support Basic (0/1) or Extended aspects (0–255) and toggle, push or momentary behavior.","Signale haben Ausgangs- und Aspectkonfiguration. Tasten unterstützen Basic (0/1) oder Extended (0–255) sowie Toggle-, Push- und Momentary-Verhalten."],["Dekorációs lámpák","Decorative lamps","Dekorative Lampen"],["A lámpánál válassz típust, címet és be- és kikapcsolási értékeket. A pályarajzon a fényudvar a visszajelzést követi.","Classic, Modern and Double lamps have accessory address and Basic ON/OFF bits or Extended ON/OFF aspects. Feedback drives their canvas glow.","Classic-, Modern- und Double-Lampen haben Zubehöradresse sowie Basic-ON/OFF-Bits oder Extended-Aspects. Rückmeldungen steuern den Lichtschein."]]],["manual",["Kézi vezérlés","Manual operation","Manuelle Bedienung"],["Lépj ki a szerkesztésből az E billentyűvel. A kezelő módban adott parancs a valódi pályát is működtetheti.","Press E to leave edit mode. Commands in operating mode can affect the physical layout.","Verlasse den Bearbeitungsmodus mit E. Befehle im Betriebsmodus können die reale Anlage steuern."],[["Mozdonyvezérlés","Locomotive throttle","Loksteuerung"],["A mozdonyvezérlőben sebességet, irányt és funkciókat állíthatsz. A jobb oldali panel a Properties és Locomotive control nézet között váltható.","Use the locomotive throttle for speed, direction and functions. The right-hand panel can switch between Properties and Locomotive control.","Am Lokregler Geschwindigkeit, Richtung und Funktionen bedienen. Der rechte Bereich kann zwischen Eigenschaften und Loksteuerung wechseln."],["Blokkra kattintás","Click a block","Block anklicken"],["Kezelő módban kattints a blokkban álló mozdonyra az elérhető műveletekhez.","In operating mode, click the locomotive in its block to see available actions.","Klicke im Betriebsmodus auf die Lok im Block, um die verfügbaren Aktionen zu sehen."],["Jelzőre kattintás","Click a signal","Signal anklicken"],["Kezelő módban a jelzőre kattintva megnyílik a jelzőképek kiválasztására szolgáló felugró kezelő.","Outside edit mode, clicking a signal opens its aspect-selection popover.","Außerhalb des Bearbeitungsmodus öffnet ein Signal-Klick die Signalbildauswahl."],["Összetett váltóra kattintás","Click a multi-motor turnout","Mehrmotorweiche anklicken"],["Dupla vagy háromutas váltóra kattintva külön állásválasztó felugró vezérlés jelenik meg.","Clicking a double or three-way turnout opens a dedicated position-selection popover.","Ein Klick auf eine Doppel- oder Dreiwegeweiche öffnet die Stellungswahl."],["Pályafeszültség és E-STOP","Track power and E-STOP","Gleisspannung und Not-Halt"],["A POWER a pálya tápellátását kapcsolja. Az E-STOP vészleállítást kér. Újraindítás előtt ellenőrizd a vonatok helyét és a szabályzók állását.","The Hub provides track-power and emergency-stop controls. Verify the actual track and feedback state before driving.","Der Hub besitzt Gleisspannungs- und Not-Halt-Bedienung. Vor dem Fahren Gleis- und Rückmelderzustand prüfen."]]]];
const {start,demo,workshop,orientation,feedback,blocks,stopping,traffic,signals,timetable,games}=handbook;
const sections=[base[0],base[1],start,demo,workshop,base[2],base[3],orientation,feedback,blocks,base[4],locoPanel,locomotivesGuide,stopping,traffic,quickRoute,handbook["station-to-station"],sequential,signals,timetable,games,handbook["raspberry-pi"]];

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
    bash: 'Raspberry Pi · SSH',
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
    const summary=document.createElement("p");summary.className="section-intro";summary.textContent=intro[index];const content=document.createElement("div");content.className="chapter-content";const asList=id==="editing"||id==="elements"||id==="manual";const list=asList?document.createElement("ul"):null;if(list)list.className="chapter-list";for(let i=0;i<cards.length;i+=2){if(list){const item=document.createElement("li");const label=document.createElement("strong");label.textContent=cards[i][index]+" – ";item.append(label,document.createTextNode(cards[i+1][index]));list.append(item)}else{const subsection=document.createElement("div");subsection.className="subsection";const heading=document.createElement("h3");heading.textContent=cards[i][index];const para=document.createElement("p");para.textContent=cards[i+1][index];subsection.append(heading,para);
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

const guideVersion = 'v0.1.0-alpha.15';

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
    notice.textContent = {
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
    el.querySelectorAll('.subsection,.chapter-list li').forEach((row,i)=>{
      const step = el.id === 'traffic' && i+1 >= oldStationStart ? i+1+oldStationCount : i+1;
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
    ['#platforms-step-2 p', '#raspberry-pi'],
    ['#raspberry-pi .section-intro', '#raspberry-pi-step-9', '#raspberry-pi-step-10',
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

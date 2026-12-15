import {Connection} from "./Connection";
import {settings as connectionSettings,transport} from "./socket";
import defaultLayout from "./default-layout.json";
import {StationCard} from "./StationCard";
import {tr} from "./lang";
import {Timing,view} from "./Timing";
import React,{useState,useRef,useMemo,useEffect,useCallback} from "react";
import {createRoot} from "react-dom/client";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@/i18n";
import i18next from "i18next";
import "@/styles.css";
import "@/styles/propertypanel.css";
import "./browser.css";
import {MantineProvider,ActionIcon,Stack,Text,Title,Card,Group,Button,Badge,ScrollArea,SimpleGrid,FileButton,Divider} from "@mantine/core";
import {Notifications,notifications} from "@mantine/notifications";
import {IconEdit,IconPointer,IconPlus,IconTrash,IconArrowBackUp,IconArrowForwardUp,IconFocusCentered,IconDeviceFloppy,IconDownload,IconUpload,IconTrain,IconPower,IconChevronLeft,IconChevronRight,IconUsb,IconSettings,IconLayoutSidebar,IconLayoutSidebarRight,IconArrowLeft} from "@tabler/icons-react";
import TrackCanvas from "@/components/TrackCanvas";
import {LayoutView} from "@/models/editor/core/LayoutView";

import {wsApi} from "@/services/wsApi";
import {wsClient} from "@/services/wsClient";
import {CommandCenterContext} from "@/context/CommandCenterContext";
import {EditorSettingsProvider} from "@/context/EditorSettingsContext";
import {GamepadProvider} from "@/context/GamepadContext";
import AppModal from "@/components/common/AppModal";
import LocoPanel from "@/layout/LocoPanel";
import {LitePropertyPanel,items,ElementPreview} from "hub-panels";
import {example,validate} from "studio-engine";
import {bus,connect,togglePower,rosterChanged} from "./link";
import {Roster,download,storage,decode} from "./Roster";
import {useTranslation} from "react-i18next";
import {language} from "./lang";
language(localStorage.getItem("lang")||"hu");
function switchLanguage(){
 const next=tr("en","hu");
 localStorage.setItem("lang",next);
 const url=new URL(location.href);
 if(url.searchParams.has("lang")){url.searchParams.set("lang",next);history.replaceState(history.state,"",url)}
 language(next)
}
const pageKey="hub.web.layout.v1",panelKey="hub.web.panels.v1";
const pointer={mode:"cursor",elementType:"general"};
const error=e=>notifications.show({color:"red",message:e.message||String(e)});
function read(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
const emptyProject=()=>({version:1,locos:[],functionBindings:[]});
bus.project=read(storage,emptyProject());try{validate(bus.project)}catch{bus.project=emptyProject()}
function restore(value){
 if(!value||!Array.isArray(value.layers))throw Error(tr("Hub JSON pályafájlt válassz.","Choose a Hub layout JSON file."));
 const data=structuredClone(value);
 data.stationRoutes=[];data.stations=[];
 for(const layer of data.layers){
  layer.elements=layer.elements.filter(e=>items.some(item=>item.type===e.type));
  for(const e of layer.elements){e.selected=false;e.locked=false;e.marked=false;e.enabled=true}
 }
 const view=LayoutView.fromJSON(data);
 return view;
}
function initial(){
 const saved=read(pageKey,null);
 if(saved)try{return restore(saved)}catch(e){console.warn(e)}
 return new LayoutView()
}
function icon(Icon,label,cb,active=false,color="blue"){
 return <ActionIcon size="lg" aria-label={label} title={label} color={color} variant={active?"filled":"light"} onClick={cb}><Icon size={18}/></ActionIcon>
}
function Desk(){
 useTranslation();
 const [layout,setLayout]=useState(initial),[project,setProject]=useState(bus.project),[edit,setEdit]=useState(()=>location.hash==="#layout"||!layout.getAllElements().length);
 const [pan,setPan]=useState(()=>read(panelKey,{left:305,right:335,lc:innerWidth<880,rc:innerWidth<720}));
 const [selectedElement,setSelectedElement]=useState(null),[selectionRevision,setSelectionRevision]=useState(0),[tool,setTool]=useState(pointer),[fit,setFit]=useState(0);
 const [rev,bump]=useState(0),[modal,open]=useState(""),[tick,refresh]=useState(0),[width,setWidth]=useState(innerWidth);
 const resetting=useRef(false);

 bus.dialog=()=>open("connection");
 const [saveError,failed]=useState("");
 const invalidate=useCallback(()=>bump(n=>n+1),[]);
 const [turnoutSelectionMode,setTurnoutSelectionMode]=useState(false);
 const setBusy=useCallback(()=>{},[]);
 const locos=useMemo(()=>project.locos.map(decode).filter(l=>l.active!==false),[project]);
 const update=useCallback(()=>refresh(n=>n+1),[]);
 bus.update=update;
 const save=useCallback((manual=false)=>{
  try{localStorage.setItem(pageKey,JSON.stringify(layout));failed("");if(manual)notifications.show({message:tr("A pálya mentve ebben a böngészőben.","Layout saved in this browser."),color:"teal"})}
  catch(e){failed(tr("Nem sikerült menteni. Exportáld a pályát JSON-fájlba.","Save failed. Export your layout as JSON."))}
 },[layout]);
 useEffect(()=>{const fn=()=>setWidth(innerWidth);window.addEventListener("resize",fn);return()=>window.removeEventListener("resize",fn)},[]);
 useEffect(()=>{try{localStorage.setItem(panelKey,JSON.stringify(pan))}catch(e){error(e)}},[pan]);

   const historyLayoutRef = useRef(layout);
  historyLayoutRef.current = layout;
  const undoHistoryRef = useRef<string[]>([]);
  const redoHistoryRef = useRef<string[]>([]);
  const pendingHistoryRef = useRef<string | null>(null);
  const commitLayoutHistory = useCallback(() => {
    const before = pendingHistoryRef.current;
    pendingHistoryRef.current = null;
    if (before === null) return;
    const after = JSON.stringify(historyLayoutRef.current);
    if (before === after) return; // e.g. click without dragging
    const stack = undoHistoryRef.current;
    if (stack[stack.length - 1] !== before) stack.push(before);
    if (stack.length > 60) stack.shift();
    redoHistoryRef.current = [];
  }, []);
  const beforeLayoutChange = useCallback(() => {
    commitLayoutHistory();
    pendingHistoryRef.current = JSON.stringify(historyLayoutRef.current);
  }, [commitLayoutHistory]);
  const onCanvasLayoutChange = useCallback<React.Dispatch<React.SetStateAction<LayoutView>>>(
    update => {
      commitLayoutHistory();
      setLayout(update);
    }, [commitLayoutHistory]
  );
  const restoreHistory = useCallback((direction: "undo" | "redo") => {
    commitLayoutHistory();
    const source = direction === "undo" ? undoHistoryRef.current : redoHistoryRef.current;
    const destination = direction === "undo" ? redoHistoryRef.current : undoHistoryRef.current;
    const current = JSON.stringify(historyLayoutRef.current);
    let previous: string | undefined;
    do { previous = source.pop(); } while (previous === current);
    if (previous === undefined) return;
    destination.push(current);
    if (destination.length > 60) destination.shift();
    const restored = LayoutView.fromJSON(JSON.parse(previous));
    historyLayoutRef.current = restored;
    setLayout(restored);
    setSelectedElement(null);
    setSelectionRevision(value => value + 1);
    setTurnoutSelectionMode(false);
    invalidate();
  }, [commitLayoutHistory, invalidate]);
  const undoLayout = useCallback(() => restoreHistory("undo"), [restoreHistory]);
  const redoLayout = useCallback(() => restoreHistory("redo"), [restoreHistory]);

  const handleSelectedElementChange =
    useCallback(
      (
        element:
          BaseElement |
          null
      ) => {
        setSelectedElement(
          element
        );

        setSelectionRevision(
          value =>
            value + 1
        );
      },
      []
    );
 const [dirty,mark]=useState(0);
 const changed=useCallback(()=>{mark(v=>v+1);invalidate()},[invalidate]);
 const commit=useCallback(()=>{commitLayoutHistory();changed()},[changed,commitLayoutHistory]);
 const apply=useCallback(fn=>{onCanvasLayoutChange(fn);changed()},[onCanvasLayoutChange,changed]);
 useEffect(()=>{if(!dirty)return;save()},[dirty,layout,save]);
 function pick(item){if(small)setPan(p=>({...p,rc:true}));setTool({mode:"draw",elementType:item.type});setSelectedElement(null);open("")}
 function toggle(){if(small)setPan(p=>({...p,rc:edit,lc:!edit}));setEdit(!edit);setTool(pointer);setSelectedElement(null);layout.getAllElements().forEach(x=>x.selected=false);setSelectionRevision(n=>n+1);invalidate()}
 function changeHistory(redo){redo?redoLayout():undoLayout();changed()}
 useEffect(()=>{
  const key=ev=>{
   if(!edit||document.querySelector('[role="dialog"]')||ev.target.closest("input,textarea,select,[contenteditable=true]"))return;
   if(ev.key==="Escape"){setTool(pointer);handleSelectedElementChange(null)}
   if(ev.ctrlKey&&["z","y"].includes(ev.key.toLowerCase())){ev.preventDefault();changeHistory(ev.shiftKey||ev.key==="y")}
   if(ev.key==="+"||ev.key==="Insert")open("add")
  };
  window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)
 },[edit,layout]);
 function replace(next){
  beforeLayoutChange();historyLayoutRef.current=next;setLayout(next);commit();setTool(pointer);handleSelectedElementChange(null);setFit(n=>n+1);setEdit(true)
 }
 function clearData(){
  if(bus.port||bus.retrying||bus.connecting)return;
  if(!confirm(tr("Törlöd a WebHub összes helyi adatát? A pálya, mozdonyok, képek, funkciók és beállítások elvesznek. Előbb exportáld, amit meg szeretnél tartani. A művelet nem vonható vissza.","Delete all local WebHub data? Your layout, locomotives, images, functions and settings will be lost. Export anything you want to keep first. This cannot be undone.")))return;
  try{
   resetting.current=true;
   for(const k of Object.keys(localStorage)){
    if([storage,"lang","web.track.view","dcc-express.editor.settings"].includes(k)||
      ["hub.web.","dcc-express.loco-","dcc-express-lite.gamepad-","dcc-express-lite.selected-gamepad."].some(prefix=>k.startsWith(prefix)))localStorage.removeItem(k)
   }
   location.replace(location.pathname)
  }catch(e){resetting.current=false;error(e)}
 }
 function loadDefault(){
  if(!confirm(tr("Lecseréled az aktuális pályát? A hiányzó mintamozdonyokat is hozzáadjuk. A már használt DCC-címeken a saját mozdonyaid maradnak.","Replace the layout and add missing sample locomotives? Existing locomotives at matching DCC addresses will be kept.")))return;
  try{
   const next=restore(defaultLayout);
   const used=new Set(project.locos.map(l=>l[1]));
   const missing=example().locos.filter(l=>!used.has(l[1]));
   if(missing.length){
    const updated={...project,locos:[...project.locos,...missing]};
    validate(updated);
    localStorage.setItem(storage,JSON.stringify(updated));
    bus.project=updated;setProject(updated);rosterChanged()
   }
   replace(next)
  }catch(e){error(e)}
 }
 const dataCard=<Card withBorder p="sm"><Stack gap="xs">
 <Text fw={600}>{tr("Helyi adatok","Local data")}</Text>
 <Button variant="light" onClick={loadDefault}>{tr("Alapértelmezett pálya betöltése","Load default layout")}</Button>
 <Button color="red" variant="light" disabled={!!bus.port||bus.retrying||bus.connecting} onClick={clearData}>{tr("Minden helyi adat törlése","Delete all local data")}</Button>
 {(bus.port||bus.retrying||bus.connecting)&&<Text size="xs" c="dimmed">{tr("Törlés előtt állítsd meg a vonatokat és bontsd a kapcsolatot.","Stop trains and disconnect before clearing data.")}</Text>}
 </Stack></Card>
 async function load(file){
  if(!file)return;try{
   if(file.size>5000000)throw Error(tr("Túl nagy pálya.","Layout too large."));
   let data=JSON.parse(await file.text());let next=restore(data);
   if(confirm(tr("A jelenlegi pályát lecseréled? Csak a vasúti elemek kerülnek be.","Replace the current layout? Only railway elements will be imported.")))replace(next)
  }catch(e){error(e)}
 }
 function resize(side,e){
  if(e.target.closest("button"))return;
  const x=e.clientX,size=pan[side];
  e.currentTarget.setPointerCapture(e.pointerId);
  e.currentTarget.onpointermove=ev=>{if(ev.currentTarget.hasPointerCapture(e.pointerId))setPan(old=>({...old,[side]:Math.min(640,Math.max(260,size+(ev.clientX-x)*(side==="left"?1:-1)))}))}
 }
 const small=width<=960;
 useEffect(()=>{if(small)setPan(p=>p.lc||p.rc?p:{...p,lc:edit,rc:!edit})},[small,edit]);
 useEffect(()=>{
  if(!edit)return;
  const saveOnExit=()=>{if(!resetting.current)save()};window.addEventListener("pagehide",saveOnExit);
  return()=>window.removeEventListener("pagehide",saveOnExit)
 },[layout,edit,save]);
 const left=pan.lc?0:Math.min(pan.left,small?width-48:width*.32);
 const right=pan.rc?0:Math.min(pan.right,small?width-48:width*.34);
 function side(l){setPan(old=>({...old,[l?"lc":"rc"]:!old[l?"lc":"rc"],...(small?{[l?"rc":"lc"]:true}:{})}))}
 const resizer=l=><div className={"lite-panel-resizer lite-panel-resizer-"+(l?"left":"right")} onPointerDown={e=>resize(l?"left":"right",e)}><button title={l?tr("Mozdonypanel","Locomotive panel"):tr("Tulajdonságpanel","Properties panel")} onClick={()=>side(l)}>{(l?pan.lc:!pan.rc)?<IconChevronRight size={16}/>:<IconChevronLeft size={16}/>}</button></div>;
 const status=bus.retrying?tr("Újracsatlakozás","Reconnecting"):bus.connecting?tr("Kapcsolódás","Connecting"):bus.port?(bus.ready?transport():tr("Válaszra vár","Waiting for response")):tr("Demó · nincs kapcsolat","Demo · offline");
 const ready=!bus.retrying&&!bus.connecting&&(!bus.port||bus.ready);
 const center={alive:ready,locked:!ready,type:"dcc-ex",powerInfo:{trackVoltageOn:!!bus.power,emergencyStop:bus.emergency}};
 const elements=layout.getAllElements();
 view.refresh=invalidate;view.ready=ready;
 const palette=<SimpleGrid cols={{base:2,sm:4}}>{items.filter(i=>i.type!=="trackblock").map(item=><Card p="xs" style={{alignItems:"center",justifyContent:"center"}} withBorder key={item.type} className="web-tile" data-selected={tool.elementType===item.type} title={item.label} onClick={()=>pick(item)}><ElementPreview element={item.preview} label={item.label} width={54} height={54} translateX={4} translateY={10} onClick={()=>pick(item)}/></Card>)}</SimpleGrid>;

 return <CommandCenterContext.Provider value={center}>
 <Stack gap={6} className="lite-layout-page">
 <Card withBorder px={8} py={5} radius="sm" className="lite-layout-toolbar">
 <Group justify="space-between" wrap="nowrap" gap={8}>
 <Group gap="xs" wrap="nowrap">{icon(IconArrowLeft,tr("Kezdőlap","Home"),()=>{location.href="../index.html"},false,"gray")}<Title order={3} lh={1}>{tr("Terepasztal","Layout")}</Title><Button size="compact-xs" variant="light" onClick={switchLanguage} title={tr("English","Magyar")} aria-label="Magyar / English">{tr("HU / EN","EN / HU")}</Button></Group>
 <Group gap={5} wrap="nowrap">
 {icon(IconEdit,tr("Szerkesztés","Edit"),toggle,edit,"violet")}
 {edit&&<>{icon(IconPointer,tr("Kijelölés","Select"),()=>setTool(pointer),tool.mode==="cursor")}{icon(IconPlus,tr("Pályaelem hozzáadása","Add layout element"),()=>open("add"),tool.mode==="draw")}{icon(IconTrash,tr("Törlés","Delete"),()=>{setTool({mode:"delete",elementType:"general"});setSelectedElement(null)},tool.mode==="delete","red")}
 {icon(IconArrowBackUp,tr("Visszavonás","Undo"),()=>changeHistory(false))}{icon(IconArrowForwardUp,tr("Újra","Redo"),()=>changeHistory(true))}</>}
 {icon(IconFocusCentered,tr("Teljes pálya","Fit layout"),()=>setFit(n=>n+1))}
 {icon(IconDeviceFloppy,tr("Mentés","Save"),()=>save(true),false,"teal")}
 {icon(IconDownload,tr("Pálya exportálása","Export layout"),()=>download("Terepasztal.json",layout))}
 <FileButton accept=".json" onChange={load}>{props=><ActionIcon {...props} title={tr("Pálya betöltése","Load layout")} aria-label={tr("Pálya betöltése","Load layout")} size="lg" variant="light" color="cyan"><IconUpload size={18}/></ActionIcon>}</FileButton>
 <Divider orientation="vertical"/>
 <Button size="xs" variant="light" color={bus.port?"teal":"blue"} onClick={connect} loading={bus.connecting} leftSection={<IconUsb size={17}/>}>{bus.port?tr("Bontás","Disconnect"):bus.retrying?tr("Mégse","Cancel"):connectionSettings.mode==="ws"?"WebSocket":"USB / WS"}</Button>
 <Button size="xs" variant={bus.power?"filled":"light"} color={bus.power?"green":"gray"} onClick={togglePower} disabled={!ready} leftSection={<IconPower size={17}/>}>{tr("Pályafeszültség","Track power")} {bus.power===null?"?":bus.power?tr("BE","ON"):tr("KI","OFF")}</Button>
 <Button size="xs" variant="light" color="violet" onClick={()=>open("loco")} leftSection={<IconTrain size={17}/>}>{tr("MOZDONYOK","LOCOMOTIVES")}</Button>
 {icon(IconLayoutSidebar,tr("Mozdonypanel","Locomotive panel"),()=>side(true),!!left)}
 {icon(IconLayoutSidebarRight,tr("Tulajdonságpanel","Properties panel"),()=>side(false),!!right)}
 </Group></Group></Card>
 <div className="lite-layout-workspace" style={{"--lite-loco-width":left+"px","--lite-property-width":right+"px"}}>
 {!!left&&<div className="lite-loco-panel"><LocoPanel key={bus.port?(bus.ready?"usb":"waiting"):"demo"} locos={locos} tabletMode={false}/></div>}
 {resizer(true)}
 <Card withBorder p={4} className="lite-track-card">
 <TrackCanvas editMode={edit} tool={tool} onToolChange={setTool} layout={layout} onLayoutChange={apply} onBeforeLayoutChange={beforeLayoutChange} selectedElement={selectedElement} onSelectedElementChange={handleSelectedElementChange} invalidateCounter={rev} onInvalidate={invalidate} fitCounter={fit} turnoutSelectionMode={turnoutSelectionMode} setBusy={setBusy} locos={locos} emergencyStopActive={bus.emergency} viewStorageKey="web.track.view"/>
 </Card>
 {resizer(false)}
 {!!right&&<Card withBorder p="sm" className="lite-property-panel">
 {edit?<><Group justify="space-between" mb="xs"><Title order={5}>{selectedElement?tr("Tulajdonságok","Properties"):tr("Pályaelemek","Layout elements")}</Title>{icon(IconSettings,tr("Megjelenítés","Display"),()=>open("settings"))}</Group>
 {selectedElement||elements.filter(e=>e.selected).length>1?<LitePropertyPanel {...{selectedElement,layout,turnoutSelectionMode,setTurnoutSelectionMode,setBusy,invalidate,selectionRevision}} setLayout={apply} onBeforeLayoutChange={beforeLayoutChange} onLayoutEdited={commit}/>:<ScrollArea style={{flex:1,minHeight:0}}><Stack gap="xs"><Text size="xs" c="dimmed">{tr("Válassz elemet, majd kattints a rácsra. R – forgatás · Esc – kijelölés · Delete – törlés","Choose an element, then click the grid. R – rotate · Esc – select · Delete – remove")}</Text><Button leftSection={<IconPlus size={16}/>} onClick={()=>open("add")}>{tr("Pályaelem hozzáadása","Add layout element")}</Button><Button variant="light" color="red" onClick={()=>{if(confirm(tr("Üres pályát kezdesz?","Start a blank layout?")))replace(new LayoutView())}}>{tr("Új pálya","New layout")}</Button>{dataCard}</Stack></ScrollArea>}</>:
 <><Title order={5} mb="sm">{tr("Beállítások","Settings")}</Title>
 <ScrollArea style={{flex:1,minHeight:0}}><Stack gap="sm"><Timing/><StationCard/>{dataCard}</Stack></ScrollArea></>}
 </Card>}
 </div>
 <Card withBorder className="lite-status-bar" px="xs" py={4}><Group gap="xs" wrap="nowrap">
 <Button size="compact-sm" color="red" variant={bus.emergency?"filled":"light"} onClick={()=>wsApi.emergencyStop()}>{bus.emergency?tr("Feloldás","Release"):tr("VÉSZSTOP","E-STOP")}</Button>
 <Badge color={bus.ready?"green":"yellow"} variant="light">{status}</Badge>
 <Text size="xs" c={saveError?"red":"dimmed"} truncate style={{flex:1}} onClick={()=>open("log")}>{saveError||bus.last||tr("Helyi mentés · Részletek","Local storage · Details")}</Text>
 <Text size="xs" c="dimmed">{elements.length} {tr("elem",elements.length===1?"element":"elements")} · {locos.length} {tr("mozdony",locos.length===1?"locomotive":"locomotives")}</Text></Group></Card>
 {modal==="connection"&&<Connection close={()=>open("")}/>}
 {modal==="loco"&&<Roster update={setProject} close={()=>open("")}/>}
 <AppModal opened={modal==="add"} onClose={()=>open("")} title={i18next.t("ui.addLayoutElement")} size="lg" returnFocus={false} centered draggable styles={{content:{height:"min(620px, calc(100dvh - 32px))",display:"flex",flexDirection:"column"},body:{flex:1,minHeight:0,overflow:"hidden"}}}>
 <ScrollArea h="100%" type="auto">{palette}</ScrollArea></AppModal>
 <AppModal opened={["settings","log"].includes(modal)} onClose={()=>open("")} title={modal==="settings"?tr("Megjelenítés","Display"):tr("Soros napló","Serial log")} draggable centered size="lg">
 <div style={{height:"min(540px,65dvh)"}}>{modal==="settings"?<LitePropertyPanel selectedElement={null} layout={layout} selectionRevision={selectionRevision}/>:<ScrollArea h="100%">{bus.rows.map((s,i)=><Text size="sm" ff="monospace" key={i}>{s}</Text>)}</ScrollArea>}</div></AppModal>
 </Stack></CommandCenterContext.Provider>
}
createRoot(document.getElementById("root")).render(<MantineProvider defaultColorScheme="dark"><Notifications position="bottom-center"/><EditorSettingsProvider><GamepadProvider><Desk/></GamepadProvider></EditorSettingsProvider></MantineProvider>)

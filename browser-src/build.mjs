// Build alongside the matching DCCExpressHub checkout without touching the desktop build.
import {readFileSync,existsSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {createRequire} from "node:module";
const root=dirname(fileURLToPath(import.meta.url));
const ui=resolve(process.env.HUB_UI||resolve(root,"../../DCCExpressHub/web-ui"));
const deps=createRequire(resolve(ui,"package.json"));
const {build}=await import(pathToFileURL(deps.resolve("vite")));
const src=resolve(ui,"src");
function between(text,a,b){
 const start=text.indexOf(a),end=text.indexOf(b,start+1);
 if(start<0||end<0)throw new Error("Hub version mismatch near "+a);
 return text.slice(start,end)
}
function hubPanels(){
 const lite=readFileSync(resolve(src,"LiteLayoutPage.tsx"),"utf8").replaceAll("\r","");
 const imports=lite.split("\n").filter(l=>l.startsWith("import ")&&/from ".*(elements\/|core\/TrackElement|ElementPreviewRenderer|property-panel\/|elementTypeNames|VisibilitySettings)/.test(l)).join("\n").replaceAll('from "./models/','from "@/models/');
 const items=between(lite,"const RAILWAY_PICKER_ITEMS", "const DECORATION_PICKER_ITEMS").split("\n").filter(l=>l.includes("ELEMENT_TYPES.TRACK_")).join("\n");
 let props=between(lite,"function updateProperty(","{selectedElement instanceof BlockElement && (");
 props=props.replace(between(props,"{selectedElement instanceof\n            RouteButtonElement","</Group>"),"")
  .replace(between(props,"{selectedElement instanceof IndustryElement &&","{properties.filter"),"")
  .replace(between(props,'property.type === "turnoutSelection"','property.type === "bittoggle"'),"")
  .replace(between(props,'property.type === "industryCargoSelect"','property.type === "blockTypeSelect"'),"")
  .replace("properties.filter(","properties.filter(p=>p.type!=='stationSelect'&&!/automation|script|routebutton/i.test(p.key)).filter(");
 return [
 'import {useEffect,useMemo,useState} from "react";import {Card,Stack,Text,ScrollArea,NumberInput,Group,Button} from "@mantine/core";import {useTranslation} from "react-i18next";import i18next from "i18next";import {ELEMENT_TYPES} from "@domain/layout/elementTypes";',
 imports,between(lite,"function createSignalPreview","function createStationBuildingPreview"),
 "export const items=[",items,"];",
 props,"</Stack></ScrollArea>)}","export {LitePropertyPanel,ElementPreview};"
 ].join("\n")
}
await build({
 configFile:false,root,base:"./",publicDir:false,
 resolve:{alias:{"@":src,"@domain":resolve(src,"domain")}},
 plugins:[{name:"hub-browser",enforce:"pre",
 resolveId(id,importer){
  if(id==="browser-lang")return resolve(root,"lang.ts").replaceAll("\\\\","/");
  if(id==="timing")return resolve(root,"Timing.tsx").replaceAll("\\","/");
  if(id==="browser-roster")return resolve(root,"Roster.tsx").replaceAll("\\","/");
  if(id==="browser-link")return resolve(root,"link.ts").replaceAll("\\","/");
  if(id==="hub-panels")return resolve(root,"HubPanels.tsx");
  if(id==="studio-engine")return resolve(root,"../studio/engine.js");
  if(importer?.replaceAll("\\","/").startsWith(root.replaceAll("\\","/"))&&/^(react|react-dom|i18next|react-i18next|@mantine|@tabler)(\/|$)/.test(id))return this.resolve(id,resolve(src,"main.tsx"),{skipSelf:true})
 },
 load(id){if(id.endsWith("HubPanels.tsx"))return hubPanels()},
 transform(code,id){id=id.replaceAll("\\","/");
  if(id.endsWith("studio/engine.js"))return code+"\nexport {Link,example,validateRoster as validate,images,inverted};";
  if(id.endsWith("CommandCenterContext.tsx"))return code.replace("const CommandCenterContext =","export const CommandCenterContext =");
  if(id.endsWith("LocoDialogContent.tsx"))return code.replace('t("locodialog.noselectedloco")','tr("Válassz vagy adj hozzá egy mozdonyt","Select or add a locomotive")').concat('\nimport {tr} from "browser-lang";')
   .replace(/<Tabs.Tab value="extended"[\s\S]*?<\/Tabs.List>/,"</Tabs.List>")
   .replace(/<Tabs.Panel value="actions"[\s\S]*?<\/Tabs>/,"</Tabs>");
  if(id.endsWith("LocoGeneralTab.tsx"))return code.replace("</FileButton>",'</FileButton><PresetImages choose={image=>onPatch({image})}/>')+'\nimport {PresetImages} from "browser-roster";';
  if(id.endsWith("LocoListPanel.tsx"))return code.replace('label="Active on layout"','label={tr("Pályán","Active on layout")}').replace('" · Inactive"','tr(" · Elrejtve"," · Inactive")')+'\nimport {tr} from "browser-lang";';
  if(id.endsWith("useLocoDialogState.ts"))return code
   .replace(/return \{\s*locos,\s*functionBindings,/,"return {setLocos,locos,functionBindings,")
   .replace("getFunctionBindings(),","bus.project.functionBindings ?? [],")
   .replace(/\)\)\),\s*saveFunctionBindings\(\s*functionBindings\s*\),/,")), functionBindings),")
   .replace("await uploadLocoImage(file)","await browserImage(file)")
   +'\nimport {browserImage} from "browser-roster"; import {bus} from "browser-link";';
  if(id.endsWith("LocoDialog.tsx"))return code.replace('<Group justify="space-between">','<Group justify="space-between"><Backups state={state}/>')+'\nimport {Backups} from "browser-roster";';
  if(/\/(Track\w*Turnout\w*Element\.ts|TrackCanvasDoubleTurnoutPopover\.tsx)$/.test(id)){
   const t=id.endsWith("Popover.tsx")?"turnout":"this";
   if(/(SingleDriveTurnoutElement|TurnoutThreeWayElement|DoubleTurnoutPopover)\./.test(id)){
    const marker="if ("+t+".locked) {";
    if(!code.includes(marker))throw Error("Missing turnout guard in "+id);
    code=code.replace(marker,"if (!"+t+".locked && !begin("+t+")) return;\n    "+marker)
   }
   return code.replace(/this\.locked\s*\?/g,"(this.locked || moving(this)) ?")+'\nimport {begin,moving} from "timing";'
  }
  if(id.endsWith("TurnoutBitPropertyEditor.tsx")){
   const guarded=code.replace(/(function send(?:SingleTurnoutState|DoubleTurnoutValues|ConfiguredThreeWayValues)\([^)]*\): void \{)/g,"$1\n  if(element.locked || !begin(element))return;");
   if(guarded.split("!begin(element)").length!==4)throw Error("Hub turnout editor changed");
   return guarded+'\nimport {begin} from "timing";'
  }
  if(id.endsWith("/services/layoutOutput.ts")){
   if(!code.includes("export function sendTurnoutOutput("))throw Error("Hub turnout output changed");
   return code.replace("export function sendTurnoutOutput(","function writeTurnout(")+
    '\nimport {turnoutSent} from "browser-link";\nexport function sendTurnoutOutput(...args:Parameters<typeof writeTurnout>){const sent=writeTurnout(...args);if(sent)turnoutSent(args[0],args[1],args[2]);return sent}'
  }
  if(id.endsWith("/core/TrackElement.ts")){
   const marker="const occupancyByAddress = new Map<number, boolean>();";
   if(!code.includes(marker))throw Error("Hub sensor cache changed");
   return code.replace(marker,'import {occupancy as occupancyByAddress} from "timing";')
  }
  if(id.endsWith("/TrackSensorElement.ts"))return code.replace("this.on ? this.colorOn","active ? this.colorOn");
  if(id.endsWith("TrackCanvas.tsx"))return code.replace(/<TrackCanvasBlockLocoPicker[\s\S]*?\/>/,"");
  if(id.endsWith("SignalAspectPropertyEditor.tsx"))return code.replace(/<Button\s+variant="light"\s+color="yellow"[\s\S]*?<\/Button>/,"");
 }}],
 build:{outDir:resolve(root,"../studio"),emptyOutDir:false,assetsDir:"hub",sourcemap:false},
 worker:{format:"es"}
})

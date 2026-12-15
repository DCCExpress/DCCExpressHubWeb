import {tr} from "./lang";
import React,{useCallback} from "react";
import {Button,Group,FileButton} from "@mantine/core";
import {notifications} from "@mantine/notifications";
import LocoDialog from "@/components/LocoDialog";
import {ensureLocoFunctions} from "@domain/locoFunctions";
import {images,validate} from "studio-engine";
import {bus,rosterChanged} from "./link";
export const storage="dccex.studio.v1";
export const picture=pic=>images.includes(pic)?("./"+pic+".png"):pic;
export function download(name,data){
 const el=document.createElement("a");el.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));el.download=name;el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}

export function decode([name,address,pic,invert,settings]){
 return ensureLocoFunctions({id:"web-"+address,maxSpeed:126,length:0,active:true,...settings,name,address,image:picture(pic),invert:!!invert})
}
function encode({name,address,image,invert,...settings}){
 const pic=images.find(x=>picture(x)===image)||image||images[0];
 return [name.trim(),address,pic,!!invert,settings]
}
export async function browserImage(file){
 let b;
 try{
 if(file.size>15000000)throw Error(tr("Legfeljebb 15 MB méretű képet válassz.","Choose an image up to 15 MB."));
   b=await createImageBitmap(file);
   const ratio=Math.min(768/b.width,384/b.height,1),c=document.createElement("canvas");
   c.width=Math.max(1,Math.round(b.width*ratio));c.height=Math.max(1,Math.round(b.height*ratio));
   c.getContext("2d").drawImage(b,0,0,c.width,c.height);
 return c.toDataURL("image/webp",.87)
 }finally{b?.close()}
}
export function Backups({state}){
 return <Group gap="xs">
 <Button variant="light" onClick={()=>download("Mozdonyok.json",{version:2,locos:state.locos.map(encode),functionBindings:state.functionBindings})}>{tr("Exportálás","Export")}</Button>
 <FileButton accept=".json" onChange={async file=>{
 if(!file)return;
 try{
 const {locos,functionBindings=[]}=JSON.parse(await file.text());
 validate({...bus.project,locos});
 if(!Array.isArray(functionBindings))throw Error(tr("Hibás funkciólista","Invalid function list"));
 const next=locos.map(decode);
 if(!confirm(tr("Lecseréled a szerkesztett listát? A Mentés gombbal véglegesítheted.","Replace the list in the editor? Click Save to confirm.")))return;
 state.setLocos(next);state.setFunctionBindings(functionBindings);state.setSelectedId(next[0]?.id??"");
 }catch(e){notifications.show({message:e.message,color:"red"})}
 }}>{props=><Button variant="light" {...props}>{tr("Betöltés","Load")}</Button>}</FileButton></Group>
}
export function Roster({update,close}){
 const load=useCallback(async()=>bus.project.locos.map(decode),[]);
 async function save(list,functionBindings){
 try{
 const project={...bus.project,locos:list.map(encode),functionBindings};
 validate(project);localStorage.setItem(storage,JSON.stringify(project));
 bus.project=project;rosterChanged();update(project)
 }catch(e){notifications.show({message:e.message,color:"red"});throw e}
 }
 return <LocoDialog opened onClose={close} loadLocos={load} saveLocos={save}/>
}
export function PresetImages({choose}){
 return <Group gap={4}>{images.map(key=><Button key={key} px={4} variant="light" onClick={()=>choose(picture(key))}><img src={picture(key)} width={65} style={{maxHeight:30,objectFit:"contain"}} alt={key}/></Button>)}</Group>
}

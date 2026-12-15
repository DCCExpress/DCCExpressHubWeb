import {tr} from "./lang";
import React,{useState} from "react";
import {Card,Stack,Button,NumberInput,Text} from "@mantine/core";
import {notifications} from "@mantine/notifications";
const key="hub.web.timing.v1";
const fields=[
 ["sensor",100,1000,()=>tr("Érzékelő kikapcsolási késleltetése","Sensor OFF delay"),()=>tr("A bekapcsolás azonnali. A kikapcsolásnak ennyi ideig kell folyamatosan fennállnia.","ON is immediate. OFF must remain stable for this duration.")],
 ["interval",0,5000,()=>tr("Váltóparancsok közötti idő","Turnout command interval"),()=>tr("Másik váltót ennyi idő múlva állíthatsz. A túl korai kattintásokat a rendszer elveti.","Wait this long before operating another turnout. Earlier clicks are ignored.")],
 ["settle",0,30000,()=>tr("Váltó átállási ideje","Turnout settling time"),()=>tr("Az érintett címeket ennyi ideig zároljuk. Állítsd a hajtómű mozgási idejéhez. A 0 kikapcsolja a zárolást.","Locks the affected addresses while the motor moves. Set to 0 to disable locking.")]
] as const;
function valid(v){return fields.every(([id,min,max])=>Number.isInteger(v?.[id])&&v[id]>=min&&v[id]<=max)}
export let timing={sensor:250,interval:150,settle:1000};
try{const v=JSON.parse(localStorage.getItem(key));if(valid(v))timing=v}catch{}
export function Timing(){
 const [draft,set]=useState(timing);
 return <Card withBorder p="sm"><Stack gap="sm">
 <Text fw={600}>{tr("Váltók és érzékelők","Turnouts and sensors")}</Text>
 {fields.map(([id,min,max,label,description])=><NumberInput key={id} min={min} max={max} step={50} allowDecimal={false} label={label()+" (ms)"} description={description()} value={draft[id]} onChange={v=>set(old=>({...old,[id]:v}))}/>)}
 <Button disabled={!valid(draft)||fields.every(([id])=>draft[id]===timing[id])} onClick={()=>{
 try{localStorage.setItem(key,JSON.stringify(draft));timing=draft;set({...draft});notifications.show({message:tr("Időzítések mentve","Timing settings saved"),color:"teal"})}
 catch(e){notifications.show({message:e.message,color:"red"})}
 }}>{tr("Mentés","Save")}</Button></Stack></Card>
}
const until=new Map<string,number>();
let last=-Infinity,lastKeys:string[]=[];
function keys(t){
 return [t.turnoutAddress??t.turnout1Address,t.turnout2Address].filter(a=>a>0).map(a=>(t.outputMode||"accessory")+":"+a)
}
export function moving(t){return keys(t).some(k=>until.has(k))}
export const view={refresh:()=>{},ready:false};
export function begin(t){
 const ids=keys(t),now=performance.now();
 if(!view.ready||!ids.length||moving(t))return false;
 if(now-last<timing.interval&&!ids.some(k=>lastKeys.includes(k))){
 notifications.show({message:tr("Várj a következő váltóparanccsal.","Wait before operating another turnout."),color:"orange",autoClose:1100});return false
 }
 lastKeys=ids;last=now;
 if(timing.settle){
 const deadline=now+timing.settle;
 ids.forEach(k=>until.set(k,deadline));
 view.refresh();
 setTimeout(()=>{for(const k of ids)if(until.get(k)===deadline)until.delete(k);view.refresh()},timing.settle)
 }
 return true
}
// Live feedback belongs to the USB session, independent of layout edits.
export const occupancy=new Map<number,boolean>();
const pending=new Map();
export function sensorInput(id,on,apply){
 if(on){clearTimeout(pending.get(id));pending.delete(id);apply(id,true)}
 else if(!pending.has(id))pending.set(id,setTimeout(()=>{pending.delete(id);apply(id,false)},timing.sensor))
}
export function resetSensors(){occupancy.clear();view.refresh();pending.forEach(timer=>clearTimeout(timer));pending.clear()}

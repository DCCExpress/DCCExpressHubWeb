import {SocketLink,settings,transport} from "./socket";
import {readStation,clearStation} from "./station";
import {tr} from "./lang";
import {sensorInput,resetSensors,occupancy,view} from "./Timing";
import {wsClient} from "@/services/wsClient";
import {Link,inverted} from "studio-engine";
import {notifications} from "@mantine/notifications";
const cache=new Map(), listeners=new Map();
export const bus={dialog:()=>{},retrying:false,port:null,connecting:false,ready:false,power:false,rows:[],last:"",update:()=>{},project:null,emergency:false};
function emit(type,data){listeners.get(type)?.forEach(fn=>fn(data,{type,data}))}
function log(line){bus.last=line;bus.rows.unshift(line);if(bus.rows.length>80)bus.rows.pop();bus.update()}
function state(id,speed,dir,functionsMask){
 const loco={address:id,speed,direction:dir?"forward":"reverse",functionsMask};
 cache.set(id,loco);emit("locoState",{loco})
}
function setSensor(address:number,on:boolean){
 if(!Number.isSafeInteger(address)||address<=0)return;
 occupancy.set(address,on);
 emit("sensorChanged",{address,on});
 view.refresh()
}
export function requestStation(status=true){
 if(!bus.ready||!bus.port)return;
 if(status){send("s");return}
 for(const query of ["#","=","JG","JI"])send(query)
}
export function requestCurrent(){
 if(bus.ready&&bus.port&&!bus.port.closing)send("JI")
}
function frame(line){
 const info=readStation(line);
 if(/^j[IG]/.test(line)){bus.update();return}
 log("← <"+line+">");
 const [code,arg,,raw,mask]=line.split(/\s+/),id=Number(arg);
 if(info){
   attempt=0;bus.ready=true;bus.update();resetSensors();send("Q");refresh();requestStation(false)
 }
 if(/^p[01](?: MAIN|$)/.test(line)){bus.power=line[1]==="1";bus.update()}
 if(code==="l"&&raw!==undefined&&mask!==undefined){
  const n=Number(raw);
  state(id,Math.max(0,(n&127)-1),Boolean(n&128)!==inverted(bus.project,id),Number(mask))
 }
 // Ignore <Q id pin pullup> definitions. Only status frames carry one ID.
 const sensor=/^([Qq])\s*(\d+)$/.exec(line);
 if(sensor) sensorInput(Number(sensor[2]),sensor[1]==="Q",setSensor);
 if(code==="H"){const a=line.split(/\s+/);if(a.length===3)emit("turnoutChanged",{address:id,closed:["1","T"].includes(a[2]),outputMode:"dccex-turnout"})}
 if(code==="X")notifications.show({message:tr("A központ elutasította a parancsot.","The command station rejected the command."),color:"red"})
}
function send(cmd){
 const port=bus.port;
 if(bus.retrying||bus.connecting||port&&!bus.ready&&!["s","!","0 MAIN"].includes(cmd))return false;
 if(cmd!=="JI")log((port?"→ ":tr("DEMÓ · ","DEMO · "))+"<"+cmd+">");
 if(port)port.write("<"+cmd+">").catch(e=>port.close(e.message));
 return true
}
function refresh(){
 for(const [,id,,,settings] of bus.project.locos)if(settings?.active!==false)dispatch({type:"getLoco",data:{locoAddress:id}});
}
export function rosterChanged(){cache.clear();refresh()}
function dispatch({type,data:d}){
 if(!d)return false;
 const id=d.locoAddress,a=d.address,prev=cache.get(id);
 switch(type){
 case "getLoco":
   if(bus.port)return send("t "+id);
   if(!bus.connecting)queueMicrotask(()=>{if(!bus.port&&!bus.connecting){let current=cache.get(id);if(current)emit("locoState",{loco:current});else state(id,0,true,0)}});return true;
 case "setLoco":{
   if(bus.port&&!prev&&d.speed!==0){send("t "+id);return false}
   const dir=d.direction==="forward";
   if(bus.emergency&&d.speed>0)return false;
   if(!send("t "+id+" "+d.speed+" "+Number(dir!==inverted(bus.project,id))))return false;
   if(!bus.port)state(id,d.speed,dir,prev?.functionsMask||0);return true
 }
 case "setLocoFunction":
   if(!send("F "+id+" "+d.functionNumber+" "+Number(d.active)))return false;
   if(!bus.port){let m=prev?.functionsMask||0,b=1<<d.functionNumber;state(id,prev?.speed??0,prev?.direction!=="reverse",d.active?m|b:m&~b)}return true;
 case "setDccExTurnout":return send("T "+a+" "+Number(d.closed));
 case "setTurnout":case "setBasicAccessory":return send("a "+a+" "+Number(d.closed??d.active));
 case "setVpin":return send("z "+(d.active?d.vpin:-d.vpin));
 case "setSignalAspect":return send("A "+a+" "+d.aspect);
 case "emergencyStop":
   if(!bus.emergency){
    send("!");for(const [n,f] of cache)state(n,0,f.direction==="forward",f.functionsMask)
   }
   bus.emergency=!bus.emergency;
   emit("powerInfo",{emergencyStop:bus.emergency});bus.update();return true;
 case "setSensor":if(!bus.port)setSensor(Number(a),d.on);return !bus.port;
 default:return false;
 }
}
Object.assign(wsClient,{
 on(type,fn){if(!listeners.has(type))listeners.set(type,new Set());let list=listeners.get(type);list.add(fn);return ()=>list.delete(fn)},
 send:dispatch,getLatestLocoState:id=>cache.get(id),connect(){},disconnect(){},isConnected:()=>false
});
export function togglePower(){
 const on=!bus.power;
 if(bus.port&&on&&!confirm(tr("Bekapcsolod a MAIN pályafeszültséget?","Turn on MAIN track power?")))return;
 if(send((on?"1":"0")+" MAIN")&&!bus.port){bus.power=on;bus.update()}
}
let attempt=0,timer:number,manual=false;
function retry(){
 if(manual||settings.mode!=="ws"||!settings.retry||attempt>=3)return;
 attempt++;
 bus.retrying=true;bus.update();
 timer=window.setTimeout(()=>{bus.retrying=false;void openPort(true)},3000*attempt)
}
export async function connect(){
 if(bus.connecting)return;
 if(bus.retrying){clearTimeout(timer);bus.retrying=false;bus.update();return}
 if(!bus.port){bus.dialog();return}
 if(confirm(tr("A bontás nem állítja meg a vonatokat. Bontod a kapcsolatot?","Disconnecting does not stop trains. Disconnect anyway?"))){
  manual=true;await bus.port.close()
 }
}
export async function openPort(reconnect=false){
 if(bus.connecting||bus.port||bus.retrying)return;
 const wifi=settings.mode==="ws";
 if(!wifi&&!navigator.serial){notifications.show({color:"orange",message:tr("USB-hez használj Chrome vagy Edge böngészőt HTTPS-en vagy localhoston.","For USB use Chrome or Edge over HTTPS or localhost.")});return}
 manual=false;if(!reconnect)attempt=0;
 bus.connecting=true;bus.update();
 const LinkType=wifi?SocketLink:Link;
 const port=new LinkType(line=>{if(bus.port===port)frame(line)},reason=>{
   if(bus.port!==port)return;
   const lost=bus.ready;
   clearStation();resetSensors();Object.assign(bus,{port:null,ready:false,power:null,emergency:false});cache.clear();
   log(transport()+tr(" bontva "," disconnected ")+(reason||""));
   if(!manual){
    notifications.show({color:"orange",message:lost?tr("A kapcsolat megszakadt. A vonatok tovább haladhatnak.","Connection lost. Trains may still be moving."):reason});
    if(lost||reconnect)retry()
   }
 });
 try{
   await port.open();cache.clear();resetSensors();
   Object.assign(bus,{port,power:null,emergency:false,connecting:false});send("s");
   for(const ms of [1250,3500,6500])setTimeout(()=>{if(bus.port===port&&!bus.ready)send("s")},ms);
   setTimeout(()=>{if(bus.port===port&&!bus.ready)port.close(tr("Nem érkezett DCC-EX válasz.","No DCC-EX reply."))},10000)
 }catch(e){
  if(e.name!=="NotFoundError")notifications.show({message:e.message,color:"red"});
  if(reconnect)retry()
 }finally{bus.connecting=false;bus.update()}
}
window.addEventListener("beforeunload",e=>{if(bus.port){e.preventDefault();e.returnValue=""}});

export function turnoutSent(outputMode:string,address:number,closed:boolean){
 emit("turnoutChanged",{address,closed,outputMode});
 bus.update()
}

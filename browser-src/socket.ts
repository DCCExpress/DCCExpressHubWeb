import {tr} from "./lang";
const key="hub.web.connection";
export const settings={mode:"usb",host:"192.168.1.145",port:2560,retry:false};
export function valid(host:string,port:number){
 const ip=host.split(".");
 return ip.length===4 && ip.every(x=>/^(0|[1-9]\d{0,2})$/.test(x)&&Number(x)<256)
 &&Number.isInteger(port)&&port>0&&port<=65535
}
export function configure(config){
 if(!valid(config.host,config.port))throw Error(tr("Hibás IPv4-cím vagy port.","Invalid IPv4 address or port."));
 localStorage.setItem(key,JSON.stringify(config));
 Object.assign(settings,config)
}
try{
 const v=JSON.parse(localStorage.getItem(key));
 if(v&&valid(v.host,v.port)&&["usb","ws"].includes(v.mode))Object.assign(settings,{mode:v.mode,host:v.host,port:v.port,retry:v.retry===true})
}catch{}
export function transport(){
 return settings.mode==="usb"?"USB · 115200 baud":"WebSocket · "+settings.host+":"+settings.port
}
export class SocketLink{
 socket:WebSocket
 closing=false
 constructor(private frame:(s:string)=>void,private end:(s:string)=>void){}
 open(){
  return new Promise<void>((resolve,reject)=>{
   const ws=this.socket=new WebSocket("ws://"+settings.host+":"+settings.port+"/","DCCEX");
   ws.binaryType="arraybuffer";
   let opened=false,buffer="";
   const fail=()=>{
    clearTimeout(timeout);
    reject(Error(tr("Nem sikerült kapcsolódni. Ellenőrizd a címet és a böngésző helyi hálózati engedélyét.","Connection failed. Check the address and browser local network permission.")));
    ws.close()
   }
   const timeout=setTimeout(fail,9000);
   ws.onopen=()=>{clearTimeout(timeout);opened=true;resolve()};
   ws.onclose=()=>{if(!opened)fail();else this.close()};
   ws.onerror=()=>{if(!opened)fail()};
   ws.onmessage=e=>{
    if(this.closing)return;
    buffer+=typeof e.data==="string"?e.data:new TextDecoder().decode(e.data);
    buffer=buffer.replace(/<([^<>]*)>/g,(_,s)=>{this.frame(s.trim());return ""}).slice(-8192)
   }
  })
 }
 async write(message:string){
  if(this.closing||this.socket.readyState!==WebSocket.OPEN)throw Error("WebSocket offline");
  this.socket.send(message)
 }
 async close(reason=""){
  if(this.closing)return;
  this.closing=true;this.socket.close();this.end(reason)
 }
}

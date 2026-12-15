import {settings as connectionSettings,transport} from "./socket";
import React,{useEffect,useState} from "react";
import {Card,Group,Text,Stack,Badge,Button,Switch,Divider} from "@mantine/core";
import {IconCpu,IconRefresh} from "@tabler/icons-react";
import {bus,connect,requestStation,requestCurrent} from "./link";
import {station as s} from "./station";
import {tr} from "./lang";
const key="hub.web.station.live";
export function StationCard(){
 const [live,setLive]=useState(()=>localStorage.getItem(key)==="1");
 const [,tick]=useState(0);
 useEffect(()=>{
  if(!live||!bus.ready)return;
  const timer=setInterval(()=>{if(!document.hidden){requestCurrent();tick(n=>n+1)}},1500)
  return ()=>clearInterval(timer)
 },[live,bus.ready])
 const row=(name:string,value:string,color="blue")=><Group key={name} justify="space-between" gap="xs" wrap="nowrap">
 <Text size="sm" c="dimmed" style={{overflowWrap:"anywhere"}}>{name}</Text>
 <Badge size="lg" variant="light" color={value?color:"gray"} maw="65%" h="auto" mih={26}
 styles={{label:{whiteSpace:"normal",overflowWrap:"anywhere",lineHeight:1.35,paddingBlock:3}}}>{value?.replaceAll("_","_\u200b")||"—"}</Badge>
 </Group>
 const currentColor=(current:number,limit:number)=>{
 if(outdated||current==null||!limit)return "orange";
 const ratio=current/limit;
 return ratio>=.9?"red":ratio>=.7?"orange":"teal"
 }
 const on=b=>b==null?"—":b?tr("BE","ON"):tr("KI","OFF")
 const tracks=Array.from("ABCDEFGH").filter((id,i)=>s.modes[id]||s.current[i]!=null||s.limit[i]!=null)
 const outdated=live&&Date.now()-s.sample>4800
 return <Card p="sm" withBorder><Stack gap={7}>
 <Group justify="space-between" gap={4}><Group gap={5}><IconCpu size={18}/><Text fw={700}>DCC-EX</Text></Group>
 <Badge color={bus.ready?"green":bus.port?"orange":"gray"} variant="light">{bus.ready?"Online":bus.port||bus.connecting?tr("Várakozás","Waiting"):"Offline"}</Badge></Group>
 {row(tr("Kapcsolat","Connection"),transport(),"cyan")}
 {!bus.ready?<Text size="xs" c="dimmed">{bus.port?tr("Várakozás a központ válaszára.","Waiting for a station reply."):tr("Az adatokhoz csatlakozz a központhoz.","Connect to read station properties.")}</Text>:<>
 {row("Firmware",s.firmware,"violet")}
 {row(tr("Processzor","Processor"),s.cpu,"indigo")}
 {row(tr("Motorvezérlő","Motor driver"),s.driver,"cyan")}
 {row("Build",s.build,"gray")}
 {row(tr("Mozdonyhelyek száma","Max loco slots"),s.slots)}
 {row(tr("Pályafeszültség","Track power"),on(bus.power),bus.power==null?"gray":bus.power?"green":"red")}
 {row(tr("Vészleállítás","Emergency stop"),on(bus.emergency),bus.emergency?"red":"green")}
 <Divider/>
 <Switch size="xs" label={tr("Élő árammérés","Live current readings")} checked={live} onChange={e=>{const v=e.currentTarget.checked;setLive(v);localStorage.setItem(key,v?"1":"0");if(v)requestCurrent()}}/>
 {tracks.length>0&&<Text size="xs" c="dimmed">{tr("Kimenet · áram / leoldási határ","Output · current / trip limit")} · mA</Text>}
 {tracks.map(id=>{
 const i=id.charCodeAt(0)-65,mode=s.modes[id]||"";
 const power=s.power[id]??s.power[mode.split(" ")[0]]??s.power.ALL;
 return row([id,mode,power==null?"":on(power)].join(" "), (outdated?"—":s.current[i]??"—")+" / "+(s.limit[i]??"—"),currentColor(s.current[i],s.limit[i]))
 })}
 {s.sample&&!outdated?row(tr("Utolsó mérés","Last reading"),new Date(s.sample).toLocaleTimeString(),"gray"):<Text size="xs" c="dimmed">{tr("Nincs friss áramadat.","No recent current data.")}</Text>}
 </>}
 <Group grow>{bus.ready&&<Button size="compact-sm" variant="light" leftSection={<IconRefresh size={14}/>} onClick={()=>requestStation()}>{tr("Frissítés","Refresh")}</Button>}
 <Button size="compact-sm" variant="light" loading={bus.connecting} onClick={connect}>{bus.port?tr("Bontás","Disconnect"):bus.retrying?tr("Mégse","Cancel"):tr("Csatlakozás","Connect")}</Button></Group>
 </Stack></Card>
}

import React,{useState} from "react";
import {Stack,Button,TextInput,NumberInput,Switch,Group,Text,SegmentedControl} from "@mantine/core";
import AppModal from "@/components/common/AppModal";
import {tr} from "./lang";
import {settings,configure,valid} from "./socket";
import {openPort} from "./link";
export function Connection({close}){
 const [mode,select]=useState(settings.mode),[host,address]=useState(settings.host),[port,number]=useState(settings.port),[retry,toggle]=useState(settings.retry),[error,fail]=useState("");
 const ws=mode==="ws";
 function start(){
  try{
   configure({mode,host:ws?host.trim():settings.host,port:ws?port:settings.port,retry});
   close();void openPort()
  }catch(e){fail(e.message)}
 }
 return <AppModal opened draggable centered title={tr("DCC-EX kapcsolat","DCC-EX connection")} onClose={close} size="sm">
 <Stack gap="sm">
 <SegmentedControl fullWidth value={mode} onChange={select} data={[{label:"USB / Serial",value:"usb"},{label:"WebSocket",value:"ws"}]}/>
 {ws?<><Group grow><TextInput label={tr("IPv4-cím","IPv4 address")} value={host} onChange={e=>address(e.currentTarget.value)}/><NumberInput label="Port" allowDecimal={false} min={1} max={65535} value={port} onChange={v=>number(Number(v))}/></Group>
 <Switch label={tr("Újracsatlakozás bontás után (3 próba)","Reconnect on connection loss (3 attempts)")} checked={retry} onChange={e=>toggle(e.currentTarget.checked)}/>
 <Text size="sm" c="dimmed">{tr("A központ WiFi-címét add meg. Engedélyezd a böngésző helyi hálózati hozzáférését.","Enter the station’s WiFi address. Allow local network access in the browser.")}</Text></>:<Text size="sm">USB · 115200 baud</Text>}
 {error&&<Text c="red">{error}</Text>}
 <Button disabled={ws&&!valid(host.trim(),port)} onClick={start}>{tr("Csatlakozás és ellenőrzés","Connect and verify")}</Button>
 </Stack></AppModal>
}

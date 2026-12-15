export function emptyStation(){
 return {firmware:"",cpu:"",driver:"",build:"",slots:"",modes:{} as Record<string,string>,power:{} as Record<string,boolean>,current:[] as number[],limit:[] as number[],sample:0}
}
export let station=emptyStation()
export function clearStation(){station=emptyStation()}
export function readStation(line:string){
 const info=/^i\s*DCC-?EX\s*(.*)$/i.exec(line)
 if(info){
  clearStation()
  const [version,cpu="",driver="",...rest]=info[1].split("/").map(s=>s.trim())
  const [hardware,build=""]=driver.split(/\s+(?=G-)/)
  Object.assign(station,{firmware:version.replace(/^V-?/i,""),cpu,driver:hardware,build:rest.join("/")||build})
  return true
 }
 const count=/^#\s*(\d+)$/.exec(line)
 if(count)station.slots=count[1]
 const track=/^=\s*([A-H])\s+(.+)$/.exec(line)
 if(track)station.modes[track[1]]=track[2]
 const power=/^p([01])(?:\s+([A-H]|MAIN|PROG))?$/.exec(line)
 if(power){
  if(power[2])station.power[power[2]]=power[1]==="1"
  else station.power={ALL:power[1]==="1"}
 }
 const values=/^j([IG])\s+(-?\d+(?:\s+-?\d+)*)$/.exec(line)
 if(values){
  const numbers=values[2].split(/\s+/).slice(0,8).map(Number)
  if(values[1]==="I"){station.current=numbers;station.sample=Date.now()}
  else station.limit=numbers
 }
 return false
}

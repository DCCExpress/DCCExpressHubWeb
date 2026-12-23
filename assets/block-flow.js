// Selected events from two successive legs in conventional Occupancy mode.
// S1–S4 are detected segments. Only B1 is a block in this view.
function addBlockFlowDemo(lang) {
  const section=document.getElementById('blocks');
  const row=[...section.querySelectorAll('.subsection')].find(r=>r.querySelector('h3').textContent.includes('6. Flow Editor'));
  const t={
    hu:{
      title:'Öt szakasz, egy állomás',manual:'Kézi vezetés',sensor:'Szenzor',train:'Vonat',log:'Eseménynapló',
      nav:['Vissza','Tovább','Lejátszás','Szünet','Alaphelyzet'],
      intro:'Kövesd a Bobót balról jobbra. A piros ON jelzi a foglalt szakaszt. A zöld kártyák az adott lépésben kiváltott eseményeket mutatják. Válts kézi vezetésre, és hasonlítsd össze ugyanazt a helyzetet.',
      setup:'Hagyományos foglaltságérzékelés, 0 ms késleltetés. B1 beállításai a Configure ablakban',
      note:'A szakaszokra belépéskor enter, felszabaduláskor leave érkezik. Alapbeállítással a szakasz összes érzékelőjének OFF állapotban kell lennie a leave eseményhez. A név mutatja, melyik szakasz vagy blokk küldte az eseményt. Az időpontok példák.',
      manualHint:'Kézi vezetésnél a szenzorjel változása indíthat Flow-t. A Vonat eseményekhez a Hub által vezérelt menet kell.',
      steps:[
        'Bobó eléri az első szakaszt. A #1004 bekapcsol. Az enter itt S1-re vonatkozik.',
        'A #1005 bekapcsol. Bobó belép S2-be, és teljesül B1 közeledési feltétele is. Az arrival már most indíthat bemondást, miközben B1 még szabad.',
        'S1 felszabadul. A #1005 továbbra is aktív, ezért nincs új bekapcsolás és nem ismétlődik meg a bemondás.',
        'Bobó eleje B1-be ér. A #1006 bekapcsol, a Hub igazolja az érkezést. Az arrived akkor is létrejön, ha a vonat továbbhalad.',
        'S2 felszabadul. Bobó teljesen B1-ben van. A blokk foglalt marad, az arrived csak egyszer jelzett.',
        'Bobó eleje már S3-on van, de a hátulja még B1-ben. A #1007 ON önmagában kevés a B1 leave eseményéhez.',
        'A #1006 kikapcsol, miközben a #1007 aktív. Mindkét feltétel teljesül, így B1 leave eseménye indíthatja a távozási bemondást.',
        'Bobó belép S4-be. Az enter most S4-hez tartozik, B1 már szabad.',
        'A #1007 kikapcsol, ezért S3 felszabadul és megjelenik az S3 · leave. Bobó még S4-en van, így az S4 · leave csak később következik.'
      ]
    },
    en:{
      title:'Five sections, one station',manual:'Manual driving',sensor:'Sensor',train:'Train',log:'Event log',
      nav:['Back','Next','Play','Pause','Reset'],
      intro:'Follow Bobó from left to right. Red ON marks an occupied section. Green cards show events fired at this step. Switch to manual driving to compare the same position.',
      setup:'Conventional occupancy detection, 0 ms delay. B1 settings in Configure',
      note:'Each segment has enter and leave events. By default, all its sensors must be OFF for leave to fire. The name identifies the segment or block. Times are illustrative.',
      manualHint:'Sensor changes can trigger a Flow during manual driving. Train events require a movement controlled by the Hub.',
      steps:[
        'Bobó reaches the first section. Sensor #1004 turns on. The enter event refers to S1.',
        'Sensor #1005 turns on. Bobó enters S2 and meets the approach condition for B1. The arrival event can start an announcement while B1 is still clear.',
        'S1 clears. Sensor #1005 stays on without another rising edge. The announcement does not repeat.',
        'The front reaches B1. Sensor #1006 turns on and the Hub confirms arrival. The arrived event can fire while the train is moving.',
        'S2 clears. Bobó is entirely inside B1. The block stays occupied, but arrived fired only once.',
        'The front is on S3 but the rear is still inside B1. Sensor #1007 ON alone does not trigger leave for B1.',
        'Sensor #1006 turns off while #1007 is on. Both conditions now hold. The leave event for B1 can start a departure announcement.',
        'Bobó enters S4. This enter event belongs to S4. B1 is clear.',
        'Sensor #1007 turns off, triggering S3 · leave. Bobó still occupies S4, so S4 · leave comes later.'
      ]
    },
    de:{
      title:'Fünf Abschnitte, ein Bahnhof',manual:'Handbetrieb',sensor:'Sensor',train:'Zug',log:'Ereignisprotokoll',
      nav:['Zurück','Weiter','Abspielen','Pause','Zurücksetzen'],
      intro:'Folge Bobó von links nach rechts. Ein rotes ON kennzeichnet einen belegten Abschnitt. Grüne Karten zeigen die Ereignisse dieses Schritts. Wechsle zum Vergleich in den Handbetrieb.',
      setup:'Klassische Belegtmeldung, 0 ms Verzögerung. Einstellungen für B1 unter Configure',
      note:'Jeder Abschnitt hat die Ereignisse enter und leave. Standardmäßig müssen für leave alle Sensoren des Abschnitts OFF melden. Der Name zeigt den Abschnitt oder Block. Die Zeiten sind Beispiele.',
      manualHint:'Im Handbetrieb können Sensorwechsel einen Flow auslösen. Zugereignisse erfordern eine vom Hub gesteuerte Fahrt.',
      steps:[
        'Bobó erreicht den ersten Abschnitt. Sensor #1004 schaltet ein. Das Ereignis enter gehört zu S1.',
        'Sensor #1005 schaltet ein. Bobó erreicht S2 und erfüllt die Annäherungsbedingung für B1. Das Ereignis arrival kann die Ansage starten, obwohl B1 noch frei ist.',
        'S1 wird frei. Sensor #1005 bleibt eingeschaltet. Ohne erneutes Einschalten wiederholt sich die Ansage nicht.',
        'Die Lokspitze erreicht B1. Sensor #1006 schaltet ein. Der Hub bestätigt die Ankunft mit arrived, auch wenn der Zug weiterfährt.',
        'S2 wird frei. Bobó befindet sich ganz in B1. Der Block bleibt belegt, arrived wurde nur einmal ausgelöst.',
        'Die Lokspitze ist auf S3, das Lokende noch in B1. Sensor #1007 ON allein reicht für leave von B1 nicht aus.',
        'Sensor #1006 schaltet aus und #1007 ist aktiv. Beide Bedingungen sind erfüllt. Das Ereignis leave von B1 kann die Abfahrtsansage auslösen.',
        'Bobó erreicht S4. Dieses enter gehört zu S4. B1 ist frei.',
        'Sensor #1007 schaltet aus und löst S3 · leave aus. Bobó belegt noch S4. Deshalb folgt S4 · leave erst später.'
      ]
    }
  }[lang];
  const arrivalExample={
    hu:['Várja meg S2 felszabadulását is (#1005 OFF)', 'Alapbeállítás',
      'B1 már foglalt (#1006 ON), de a Bobó hátulja még S2-n van (#1005 ON). Az arrived még nem történt meg. Vedd ki a pipát az alapbeállítás kipróbálásához.',
      'S2 felszabadult (#1005 OFF), B1 pedig továbbra is foglalt (#1006 ON). Most teljesül mindkét feltétel, ezért most érkezik az arrived esemény.'],
    en:['Also wait for S2 to clear (#1005 OFF)', 'Default',
      'B1 is occupied (#1006 ON), but the rear of Bobó is still on S2 (#1005 ON). No arrived event yet. Uncheck the box to try the default.',
      'S2 is clear (#1005 OFF) and B1 is still occupied (#1006 ON). Both conditions now hold, so arrived fires now.'],
    de:['Auch auf die Freigabe von S2 warten (#1005 OFF)', 'Standard',
      'B1 ist belegt (#1006 ON), aber das Lokende ist noch auf S2 (#1005 ON). Das Ereignis arrived steht noch aus. Entferne das Häkchen zum Vergleich mit der Standardeinstellung.',
      'S2 ist frei (#1005 OFF) und B1 weiterhin belegt (#1006 ON). Jetzt sind beide Bedingungen erfüllt und arrived wird ausgelöst.']
  }[lang];
  const blockLabels={
    hu:['Belépés B1-be','Igazolt érkezés','A Flow Editorban a Vonat esemény bemenetnél válaszd az enter típust és a B1 blokkot. Ha minden blokk belépését figyelnéd, válaszd az enter mellé a Blokk erőforrástípust. A szűretlen bemenetek nem kapnak külön blokkbelépési eseményt. Az arrived megvárja az érkezési feltételeket és a késleltetést.'],
    en:['Entry into B1','Confirmed arrival','In Flow Editor, select enter and block B1 on the Train event input. To detect entry into any block, select enter and the Block resource type. Unscoped inputs do not receive block entry events. The arrived event waits for the arrival conditions and delay.'],
    de:['Einfahrt in B1','Bestätigte Ankunft','Wähle im Flow Editor beim Zugereignis enter und den Block B1. Für alle Blöcke wähle enter und den Ressourcentyp Block. Ungefilterte Eingänge erhalten keine Blockeinfahrten. Das Ereignis arrived wartet auf die Ankunftsbedingungen und die Verzögerung.']
  }[lang];
  const sections=['S1','S2','B1','S3','S4'];
  const events=[t.sensor,'enter','arrival','arrived','leave'];
  // One snapshot per sensor edge. The locomotive spans two sections at a boundary.
  const steps=Array.from({length:9},(_,i)=>{
    const x=60*(i+1);
    const occupied=sections.map((_,n)=>Math.abs(x-(60+120*n))<90);
    return {x,occupied};
  });
  const box=document.createElement('div');
  box.className='traffic-demo bf-demo';
  const buttons=a=>a.map(v=>'<button type="button">'+v+'</button>').join('');
  box.innerHTML=`
    <strong>${t.title}</strong>
    <div class="bf-help">${t.intro}</div>
    <div class="bf-mode">${buttons(['Quick Route',t.manual])}</div>
    <div class="bf-help">${t.setup}</div>
    <div class="bf-config"><span>Arrival · #1005 ON</span><span class="bf-rule"></span><span>Leave · #1006 OFF + #1007 ON</span></div>
    <label class="bf-extra"><input type="checkbox" checked> ${arrivalExample[0]}</label>
    <div class="bf-track">
      <canvas width="1800" height="300" role="img"></canvas>
      <img src="./studio/bobo.png" alt="Bobó">
    </div>
    <div class="bf-sensors"></div>
    <div class="bf-comparison"></div>
    <div class="bf-events"></div>
    <div class="td-nav">${buttons([t.nav[0],t.nav[1],t.nav[2],t.nav[4]])}</div>
    <div class="td-note" aria-live="polite"></div>
    <div class="bf-help">${blockLabels[2]}</div>
    <strong>${t.log}</strong><div class="bf-help">${t.note}</div><ol></ol>`;
  row.append(box);
  const el=q=>box.querySelector(q);
  const canvas=el('canvas'),ctx=canvas.getContext('2d'),atlas=new Image();
  const modes=box.querySelectorAll('.bf-mode button');
  const [back,next,play,reset]=box.querySelectorAll('.td-nav button');
  const extra=el(".bf-extra input");
  let manual=false,index=0,timer=null;
  function draw({x,occupied}){
    el('.bf-sensors').innerHTML=occupied.map((on,i)=>`<span class="${on?'bf-on':''}">#${1004+i}<b>${on?'ON':'OFF'}</b></span>`).join('');
    canvas.setAttribute('aria-label',sections.map((name,i)=>name+' #'+(1004+i)+(occupied[i]?' ON':' OFF')).join(' · '));
    el('img').style.left=(100*x/600)+'%';
    if(!atlas.naturalWidth)return;
    ctx.setTransform(3,0,0,3,0,0);
    ctx.fillStyle='#303030';ctx.fillRect(0,0,600,100);
    ctx.fillStyle='#ffffff12';
    for(let i=0;i<600;i+=40)ctx.fillRect(i,0,1,100);
    for(let i=0;i<100;i+=40)ctx.fillRect(0,i,600,1);
    for(let i=0;i<15;i++)ctx.drawImage(atlas,20,occupied[Math.floor(i/3)]?480:160,160,160,i*40,40,40,40);
    ctx.drawImage(atlas,occupied[2]?1120:320,720,480,160,240,40,120,40);
    ctx.textAlign='center';ctx.font='bold 21px system-ui';ctx.fillStyle='white';
    sections.forEach((v,i)=>ctx.fillText(v,60+120*i,28));
    ctx.strokeStyle='#b7c7d7';ctx.setLineDash([4,4]);
    for(let pos=120;pos<600;pos+=120){ctx.beginPath();ctx.moveTo(pos,6);ctx.lineTo(pos,94);ctx.stroke()}
  }
  function changes(i){
    const now=steps[i].occupied,prev=steps[i-1]?.occupied||sections.map(()=>false);
    const n=now.findIndex((value,k)=>value!==prev[k]);
    const hits=[[0,'#'+(1004+n)+(now[n]?' ON':' OFF')]];
    if(manual)return hits;
    // Each intermediate segment has one detector and uses the default leave rule.
    if(now[n])hits.push([1,sections[n]]);
    else if(n!==2)hits.push([4,sections[n]]);
    if(now[1] && !prev[1])hits.push([2,'B1']);
    const arrived=s=>s[2] && (!extra.checked || !s[1]);
    if(arrived(now) && !arrived(prev))hits.push([3,'B1']);
    if(prev[2] && !now[2] && now[3])hits.push([4,'B1']);
    return hits;
  }
  function stop(){
    clearInterval(timer);timer=null;
    play.dataset.running='false';play.textContent='▶ '+t.nav[2];
  }
  const timestamp=i=>'00:'+String(i*2).padStart(2,'0');
  const entering=i=>steps[i].occupied[2] && !steps[i-1]?.occupied[2];
  function render(){
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(Boolean(i)===manual)));
    back.disabled=index===0;next.disabled=index===steps.length-1;
    if(next.disabled)stop();
    extra.disabled=manual;
    el('.bf-rule').textContent='Arrived · '+(extra.checked?'#1005 OFF + #1006 ON':'#1006 ON ('+arrivalExample[1]+')');
    draw(steps[index]);
    const hits=new Map(changes(index));
    // Show physical entry separately from the train events the Hub publishes.
    const entry=steps.findIndex((_,i)=>entering(i));
    const confirmed=steps.findIndex((_,i)=>changes(i).some(([id])=>id===3));
    el('.bf-comparison').innerHTML=[entry,confirmed].map((at,k)=>
      `<div class="${index===at?'bf-now':''}"><b>${blockLabels[k]}</b>
       ${k?'B1 · arrived':manual?'#1006 ON':'B1 · enter'} · ${at>=0 && index>=at?timestamp(at):'—'}</div>`).join('');
    el('.bf-events').innerHTML=events.map((event,k)=>
      `<div class="${hits.has(k)?'bf-active':''}"><strong>${event}</strong><span>${hits.get(k)||'—'}</span></div>`).join('');
    const description=manual?hits.get(0)+' · '+t.manualHint:extra.checked && (index===3 || index===4)?arrivalExample[index-1]:t.steps[index];
    el('.td-note').textContent=(index+1)+' / '+steps.length+' · '+description;
    el('ol').innerHTML=steps.slice(0,index+1).map((_,i)=>{
      const text=changes(i).map(([id,v])=>id===0?(manual && entering(i)?v+' · '+blockLabels[0]:v):v+' · '+events[id]).join(' | ');
      return `<li class="${i===index?'bf-current':''}"><time>${timestamp(i)}</time><span>${text}</span></li>`;
    }).join('');
  }
  modes.forEach((b,i)=>b.onclick=()=>{stop();manual=Boolean(i);render()});

  extra.onchange=()=>{stop();render()};
  back.onclick=()=>{stop();index--;render()};
  next.onclick=()=>{stop();index++;render()};
  reset.onclick=()=>{stop();index=0;manual=false;extra.checked=true;render()};
  play.onclick=()=>{
    if(timer){stop();return}
    if(next.disabled)index=0;
    render();play.dataset.running='true';play.textContent='Ⅱ '+t.nav[3];
    timer=setInterval(()=>{
      if(!box.isConnected || document.hidden || !box.getClientRects().length){stop();return}
      index++;render();
    },4400);
  };
  atlas.onload=()=>draw(steps[index]);
  atlas.src='./docs/images/signal-tiles.png';
  stop();render();
}

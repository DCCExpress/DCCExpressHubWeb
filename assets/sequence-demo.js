function addSequenceDemo(lang) {
  const t = {
    hu: {
      title:'Próbáld ki Bobóval a menetet!', start:'Indulás előtt', turn:'Irányváltás előtt', repeat:'Ismétlés',
      modes:['Áthaladás','Megállás · 0 s'], play:'Lejátszás', pause:'Szünet', resume:'Folytatás', reset:'Alaphelyzet', lap:'Kör',
      keys:['Tervezett út','Lefoglalt szakasz','Foglalt blokk','Célblokk'],
      tips:['Bobó áthalad B1-en. Két sor összekapcsolásához válaszd a Pass through lehetőséget. Ehhez pontosan egy összefüggő útvonal kell A1-ből B1-en át C1-be, irányváltás nélkül.',
      'A Fixed wait 0 s mellett Bobó megáll B1-ben, majd külön menetben indul C1 felé. A megállást lassítva mutatjuk. A 0 s csak a várakozást hagyja ki.'],
      states:['Bobó A1-ben vár az indulásra.','Bobó B1 felé indul.','Bobó megáll B1-ben.','Bobó újra elindul C1 felé.','Bobó megáll C1-ben, és visszafelé indul majd.','Bobó B2-n át tér vissza.','Bobó A1 felé halad.','Bobó visszaért A1-be. A menet véget ért.','Bobó megállás nélkül halad tovább C1 felé.','Bobó visszaért A1-be. Új kör következik.'],
      note:'Az áthaladásnál nincs tervezett megállás. Foglaltság vagy váltóállítás miatt a vonat ilyenkor is megtorpanhat. C1-ben az irányváltáshoz mindig megáll.'
    },
    en: {
      title:'Try the sequence with Bobó',start:'Before departure',turn:'Before reversing',repeat:'Repeat',
      modes:['Pass through','Stop · 0 s'],play:'Play',pause:'Pause',resume:'Resume',reset:'Reset',lap:'Lap',
      keys:['Planned route','Reserved leg','Occupied block','Target block'],
      tips:['Bobó runs through B1. To join two rows, select Pass through. Exactly one continuous route must cover A1 via B1 to C1 without reversing.',
      'With Fixed wait at 0 s, Bobó stops at B1 and starts a separate movement to C1. The stop is shown in slow motion. Zero skips only the dwell time.'],
      states:['Bobó is waiting at A1.','Bobó heads towards B1.','Bobó stops at B1.','Bobó starts again towards C1.','Bobó stops at C1 to reverse.','Bobó returns via B2.','Bobó heads towards A1.','Bobó is back at A1. Sequence complete.','Bobó continues towards C1 without stopping.','Bobó is back at A1. Another lap follows.'],
      note:'Pass through has no scheduled stop. Occupancy or turnout switching can still cause a brief stop. Bobó always stops to reverse at C1.'
    },
    de: {
      title:'Teste die Fahrt mit Bobó',start:'Vor der Abfahrt',turn:'Vor dem Richtungswechsel',repeat:'Wiederholen',
      modes:['Durchfahrt','Halt · 0 s'],play:'Abspielen',pause:'Pause',resume:'Fortsetzen',reset:'Zurücksetzen',lap:'Runde',
      keys:['Geplante Strecke','Reservierter Abschnitt','Belegter Block','Zielblock'],
      tips:['Bobó fährt durch B1. Wähle Pass through, um zwei Zeilen zu verbinden. Dafür muss genau eine durchgehende Fahrstraße von A1 über B1 nach C1 ohne Richtungswechsel vorhanden sein.',
      'Bei Fixed wait mit 0 s hält Bobó in B1 und startet eine neue Fahrt nach C1. Der Halt ist in Zeitlupe zu sehen. Nur die Wartezeit entfällt.'],
      states:['Bobó wartet in A1 auf die Abfahrt.','Bobó fährt nach B1.','Bobó hält in B1.','Bobó fährt wieder an, in Richtung C1.','Bobó hält zum Richtungswechsel in C1.','Bobó fährt über B2 zurück.','Bobó fährt nach A1.','Bobó ist zurück in A1. Die Fahrt ist beendet.','Bobó fährt ohne Halt weiter nach C1.','Bobó ist zurück in A1. Die nächste Runde beginnt.'],
      note:'Bei Durchfahrt ist kein Halt vorgesehen. Belegte Abschnitte oder das Stellen von Weichen können dennoch einen kurzen Halt erfordern. In C1 hält Bobó immer zum Richtungswechsel.'
    }
  }[lang];
  const row = [...document.querySelectorAll('#sequential .subsection')].find(r=>r.querySelector('h3').textContent.startsWith('6. '));
  const box=document.createElement('div');
  box.className='traffic-demo sq-demo';
  const waitSeconds=3;
  box.innerHTML=`
    <strong>${t.title}</strong>
    <div class="sq-options"><span>A1 · ${t.start} <b>${waitSeconds} s</b></span><span>C1 · ${t.turn} <b>${waitSeconds} s</b></span>
      <label><input type="checkbox"> ${t.repeat}</label></div>
    <div class="sq-modes"><b>B1</b>${t.modes.map(v=>'<button type="button">'+v+'</button>').join('')}</div>
    <div class="td-board"><canvas width="1360" height="360" role="img"></canvas><svg viewBox="0 0 680 180" aria-hidden="true"></svg></div>
    <div class="td-keys">${t.keys.map(k=>'<span>'+k+'</span>').join('')}</div>
    <div class="sq-status"><b></b><span role="status"></span><strong></strong></div>
    <div class="sq-actions"><button type="button" disabled></button><button type="button">↺ ${t.reset}</button></div>
    <div class="sq-rows"></div><div class="td-note"></div><div>${t.note}</div>`;
  row.append(box);
  const el=q=>box.querySelector(q);
  const repeat=el('input');
  const modes=box.querySelectorAll('.sq-modes button'),[play,reset]=box.querySelectorAll('.sq-actions button');
  const ctx=el('canvas').getContext('2d'), svg=el('svg');
  const [rails,tiles,loco]=['docs/images/route-rails.png','docs/images/signal-tiles.png','studio/bobo.png'].map(src=>{
    const img=new Image();img.src='./'+src;return img;
  });
  const blocks={A1:[60,70],B1:[340,70],B2:[340,110],C1:[620,70]};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let stop=false,lap=1,steps,index,elapsed,running=false,frame,previous,ready=false;
  // Use the two full route snapshots from the Hub. Tint just the yellow route markings.
  function railStrip(row,color){
    const c=document.createElement('canvas');c.width=1360;c.height=200;
    const g=c.getContext('2d');
    // Canvas compositing also works when the handbook is opened via file://.
    g.filter='grayscale(1) brightness(115%)';
    g.drawImage(rails,0,row*200,1360,200,0,0,1360,200);
    if(color){
      g.filter='none';
      // Keep the unselected branch white even when it shares a turnout column.
      g.beginPath();
      g.rect(0,row===3?0:100,1360,100);
      if(row===4){g.rect(0,0,400,100);g.rect(960,0,400,100)}
      g.clip();
      g.globalCompositeOperation='multiply';
      g.fillStyle='rgb(0,'+color+',0)';g.fillRect(0,0,1360,200);
      g.globalCompositeOperation='destination-in';
      g.drawImage(rails,0,row*200,1360,200,0,0,1360,200);
    }
    return c;
  }
  let strips;
  function paint(s,u){
    const {from,to,back=false}=s, moving=!!to;
    const [x0,y0]=blocks[from], [x1]=blocks[to||from];
    const x=x0+(x1-x0)*(reduced.matches?0:u);
    const offset=back?Math.max(0,Math.min(40,x-180,500-x)):0;
    const y=back?70+offset:y0;
    ctx.setTransform(2,0,0,2,0,0);
    ctx.fillStyle='#303030';ctx.fillRect(0,0,680,180);
    ctx.fillStyle='#ffffff12';
    for(let i=0;i<680;i+=40)ctx.fillRect(i,0,1,180);
    for(let i=10;i<180;i+=40)ctx.fillRect(0,i,680,1);
    const [neutral,green,lime]=strips[Number(back)];
    ctx.drawImage(neutral,0,40,680,100);
    // Keep the Hub's green Direction marker on the approach.
    ctx.drawImage(rails,240,0,80,200,120,40,40,100);
    function leg(img,left){
      const a=left?120:400;
      ctx.drawImage(img,a*2,0,320,200,a,40,160,100);
      if(left)ctx.drawImage(rails,260,0,40,200,130,40,20,100);
    }
    const left=moving && Math.min(x0,x1)===60;
    if(moving){
      if(back||!stop)leg(green,!left);
      leg(lime,left);
    }
    function label(name,a,b,color='#fff'){
      ctx.font='bold 19px system-ui';ctx.textAlign='center';
      const w=ctx.measureText(name).width+10;
      ctx.fillStyle='#141414';ctx.fillRect(a-w/2,b-18,w,24);
      ctx.fillStyle=color;ctx.fillText(name,a,b);
    }
    label('#20',180,32,left?'#ffc45c':'#ddd');
    label('#25',500,32,moving&&!left?'#ffc45c':'#ddd');
    let marks='';
    for(const [name,[a,b]] of Object.entries(blocks)){
      const occupied=Math.abs(x-a)<75 && Math.abs(y-b)<20;
      ctx.drawImage(tiles,occupied?1120:320,720,480,160,a-60,b-20,120,40);
      if(name===to&&!occupied){
        ctx.fillStyle='#8a5a00';ctx.fillRect(a-54,b-9,108,18);
        const k=Math.min(80/loco.naturalWidth,16/loco.naturalHeight);
        const w=loco.naturalWidth*k,h=loco.naturalHeight*k;
        ctx.drawImage(loco,a-w/2,b-h/2,w,h);
        marks+='<rect class="td-target" x="'+(a-56)+'" y="'+(b-11)+'" width="112" height="22" fill="none" stroke="#ffb000" stroke-width="2"/>';
      }
      label(name,a,name==='B2'?154:32);
    }
    const scale=Math.min(80/loco.naturalWidth,20/loco.naturalHeight);
    ctx.save();ctx.translate(x,y);
    const slope=back?(Math.max(0,Math.min(40,x+20-180,500-x-20))-Math.max(0,Math.min(40,x-20-180,500-x+20)))/40:0;
    ctx.rotate(Math.atan(slope));
    ctx.scale(scale,scale);ctx.drawImage(loco,-loco.naturalWidth/2,-loco.naturalHeight/2);ctx.restore();
    const dir=back?-1:1;
    const ax=x+dir*40,ay=back?70+Math.max(0,Math.min(40,ax-180,500-ax)):70;
    svg.innerHTML=marks+'<path class="'+(moving&&running?'td-moving':'td-stopped')+'" transform="translate('+ax+' '+ay+') rotate('+(back&&ay>70&&ay<110?(ax<340?45:-45):0)+') scale('+dir+' 1)" d="M5 0 L-5 -6 V6 Z"/>';
  }

  function plan(){
    steps=[
      {from:'A1',ms:waitSeconds*1000,msg:0},
      {from:'A1',to:'B1',ms:3300,msg:1},
      ...(stop?[{from:'B1',ms:1350,msg:2}]:[]),
      {from:'B1',to:'C1',ms:3300,msg:stop?3:8},
      {from:'C1',ms:waitSeconds*1000,msg:4},
      {from:'C1',to:'B2',ms:3700,msg:5,back:true},
      {from:'B2',to:'A1',ms:3700,msg:6,back:true},
      {from:'A1',ms:1200,msg:7,back:true}
    ];
    const paths=stop?['A1 → B1','B1 → C1']:['A1 → B1 → C1'];
    paths.push('C1 → B2 → A1');
    el('.sq-rows').innerHTML=paths.map((path,i)=>'<div><b>'+(i+1)+'</b><span>'+path+'</span><strong>'+(i===paths.length-2?waitSeconds:0)+' s</strong></div>').join('');
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(stop))));
    el('.td-note').textContent=t.tips[Number(stop)];
  }
  function status(){
    const s=steps[index],done=index===steps.length-1&&!running&&!repeat.checked&&elapsed>=s.ms;
    play.dataset.running=String(running);
    play.textContent=running?'Ⅱ '+t.pause:'▶ '+(done||(!elapsed&&!index)?t.play:t.resume);
    const msg=t.states[s.msg===7&&repeat.checked?9:s.msg];
    el('.sq-status span').textContent=msg;
    el('.sq-status b').textContent=t.lap+' '+lap;
    el('canvas').setAttribute('aria-label',msg);
    const active=s.back?Number(stop)+1:stop&&(s.from==='C1'||s.from==='B1'&&s.to)?1:0;
    [...el('.sq-rows').children].forEach((r,i)=>r.classList.toggle('sq-active',i===active));
    if(ready)render();
  }
  function render(){
    const s=steps[index],u=Math.min(1,elapsed/(s.ms||1));
    const time=s.msg===0||s.msg===4?Math.ceil((s.ms-elapsed)/1000)+' s':'';
    const clock=el('.sq-status strong');
    if(clock.textContent!==time)clock.textContent=time;
    // Ease only at actual stops. Both halves share the same speed through B1/B2.
    const easeIn=s.to&&(s.from==='A1'||s.from==='C1'||stop&&s.from==='B1');
    const easeOut=s.to&&(s.to==='A1'||s.to==='C1'||stop&&s.to==='B1');
    const progress=easeIn&&easeOut?u*u*(3-2*u):easeIn?u*u*(2-u):easeOut?u+u*u*(1-u):u;
    paint(s,progress);
  }
  function pause(){
    cancelAnimationFrame(frame);running=false;status();
  }
  function tick(now){
    if(!box.isConnected||document.hidden||!box.getClientRects().length){pause();return}
    const delta=Math.max(0,now-previous);previous=now;elapsed+=delta;
    while(elapsed>=steps[index].ms){
      elapsed-=steps[index].ms;
      if(index===steps.length-1){
        if(!repeat.checked){elapsed=steps[index].ms;pause();return}
        lap++;index=0;
      }else index++;
      status();
    }
    if(steps[index].to&&!reduced.matches||Math.floor(elapsed/1000)!==Math.floor((elapsed-delta)/1000))render();
    frame=requestAnimationFrame(tick);
  }
  function restart(){
    cancelAnimationFrame(frame);running=false;lap=1;index=elapsed=0;plan();status();
  }
  function visibility(){
    if(!box.isConnected)document.removeEventListener('visibilitychange',visibility);
    else if(document.hidden&&running)pause();
  }
  document.addEventListener('visibilitychange',visibility);
  play.onclick=()=>{
    if(running){pause();return}
    if(index===steps.length-1&&elapsed>=steps[index].ms)restart();
    running=true;previous=performance.now();status();frame=requestAnimationFrame(tick);
  };
  modes.forEach((b,i)=>b.onclick=()=>{if(stop!==!!i){stop=!!i;restart()}});
  repeat.onchange=()=>{if(index===steps.length-1&&!running)restart();else status()};
  reset.onclick=()=>{repeat.checked=false;stop=false;restart()};
  restart();
  Promise.all([rails.decode(),tiles.decode(),loco.decode()]).then(()=>{
    strips=[3,4].map(n=>[railStrip(n,0),railStrip(n,128),railStrip(n,255)]);
    ready=true;play.disabled=false;status();
  });
}

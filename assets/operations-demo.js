// The halves of each track strip use independent Hub turnout and reservation states.
function addOperationsDemos(lang) {
  const t = {
    hu:{
      reset:'Alaphelyzet',play:'Lejátszás',pause:'Szünet',resume:'Folytatás',done:'Megérkezett',ready:'Indulásra vár',moving:'Úton',delay:'Várakozik · B1',
      occupied:'Foglalt blokk vagy szakasz',keys:['Tervezett út','Lefoglalt szakasz','Foglalt blokk','Célblokk'],
      clock:'Két indulás a modellóra szerint',freeze:'Óra megállítása',unfreeze:'Óra indítása',
      clockHelp:'Indítsd el a példát, majd Bobó indulása után állítsd meg csak a modellórát. Figyeld meg, mikor indulhat Szergej.',
      clockRun:'Egy valós másodperc alatt tíz modellmásodperc telik el. Az óra gyorsítása a vonat sebességét nem változtatja meg.',
      clockOff:'A modellóra áll. A már elindított menetek folytatódnak. A következő időpont eléréséhez indítsd újra az órát.',
      clockWait:'Szergej indulási ideje eljött, de A2-ben vár. Az induló blokk a következő blokkba érkezésig foglalt marad. A piros sáv a vonat által éppen elfoglalt sínszakaszt jelzi.',
      waitForOff:'Bobó megérkezett C1-be. A szerelvény vége még foglalhatja B1-et, ezért Szergej megvárja a B1 OFF jelzést és a Dispatcher engedélyét.',
      clockEnd:'Bobó C1-ben, Szergej C2-ben áll. Az időpont a menet kérését jelöli. A vonat csak szabad úton indulhat el.',
      qr:"A próbához kattints a mozdonyra, majd válassz célblokkot!",tools:["Mozdony eltávolítása","Mozdony kiválasztása","Útvonalválasztás"],
      choose:["A szaggatott keret jelöli a Szergejt (#12). Kattints rá a menü megnyitásához.","Kattints a jobb szélső útvonalikonra.","A sárga keret az induló blokk. Válassz zöld keretes célt, vagy kattints egy üres területre a megszakításhoz.","Megérkeztél. Kattints újra a mozdonyra a következő menethez.","Útvonal ellenőrzése","Utazósebesség"],
      via:"A két út azonos pontszámú, B1 az első a listán. Új célhoz kattints ismét a mozdonyra.",
      safety:'Mi történik, ha másik blokk jelez?',signal:'Foglaltság jelzése',expected:'Várt blokk',actual:'Jelzett blokk',ack:'Nyugtázás',
      safe:['Bobó A1-ből B1 felé tart. Válaszd ki, melyik foglaltságérzékelő jelezzen.','A várt B1 jelzett. A Hub Bobóhoz tudja társítani a foglaltságot.','B2 foglaltságot jelez. Ott nincs azonosított vonat, várt célfoglalás vagy igazolt vonatvég. A Hub vészleállítást kér, az aktív menetek leállnak.','Az üzenetet nyugtáztad. A vészleállítás továbbra is aktív.'],
      check:'Ellenőrizd a vonatok helyét, a #20 váltó tényleges állását és a két érzékelő címét. A jelzés önmagában nem bizonyítja, hogy Bobó rossz vágányra ment. Csak a hiba tisztázása és elhárítása után oldd fel a vészleállítást.'
    },
    en:{
      reset:'Reset',play:'Play',pause:'Pause',resume:'Resume',done:'Arrived',ready:'Scheduled',moving:'En route',delay:'Waiting for B1',
      occupied:'Occupied block or section',keys:['Planned route','Reserved leg','Occupied block','Target block'],
      clock:'Two departures on the model clock',freeze:'Pause clock',unfreeze:'Start clock',
      clockHelp:'Play the example and pause just the model clock after Bobó starts. Watch when Szergej can depart.',
      clockRun:'One real second advances the clock by ten model seconds. Speeding up the clock does not change train speed.',
      clockOff:'The model clock is paused. Movements already launched continue. Restart the clock to reach the next departure time.',
      clockWait:'Szergej is due but waits in A2. The departure block stays occupied until the train reaches the next block. The red band marks the track section occupied by the train.',
      waitForOff:'Bobó has arrived at C1. The tail of the train could still occupy B1. Szergej waits for B1 OFF and permission from the Dispatcher.',
      clockEnd:'Bobó has arrived at C1 and Szergej at C2. The scheduled time triggers a request. A train can depart only once the route is clear.',
      qr:"Click the locomotive, then choose a destination block.",tools:["Remove locomotive","Select locomotive","Drive to Block"],
      choose:["Click Szergej (#12) in the dashed outline to open the menu.","Click the route icon on the right.","Yellow marks the start. Choose a green destination or click an empty area to cancel.","Arrived. Click the locomotive again to start another trip.","Checking route","Cruising speed"],
      via:"Both routes have the same score. B1 comes first in the list. Click the locomotive again to choose another destination.",
      safety:'What if a different block reports occupancy?',signal:'Report occupancy',expected:'Expected block',actual:'Reported block',ack:'Acknowledge',
      safe:['Bobó is heading from A1 to B1. Choose which occupancy detector reports ON.','B1 reported occupancy as expected. The Hub can associate it with Bobó.','B2 reports occupancy without an assigned train, target reservation or confirmed trailing train. The Hub requests an emergency stop and stops active movements.','Message acknowledged. The emergency stop remains active.'],
      check:'Check train positions, the actual position of turnout #20 and both sensor addresses. This report alone cannot prove Bobó took the wrong track. Resolve the cause before releasing the emergency stop.'
    },
    de:{
      reset:'Zurücksetzen',play:'Abspielen',pause:'Pause',resume:'Fortsetzen',done:'Angekommen',ready:'Geplant',moving:'Unterwegs',delay:'Wartet auf B1',
      occupied:'Belegter Block oder Abschnitt',keys:['Geplante Strecke','Reservierter Abschnitt','Belegter Block','Zielblock'],
      clock:'Zwei Abfahrten nach Modellzeit',freeze:'Uhr anhalten',unfreeze:'Uhr starten',
      clockHelp:'Starte das Beispiel und halte nach Bobós Abfahrt nur die Modelluhr an. Beobachte, wann Szergej abfahren kann.',
      clockRun:'In einer realen Sekunde vergehen zehn Modellsekunden. Die Geschwindigkeit der Züge bleibt gleich.',
      clockOff:'Die Modelluhr steht. Bereits gestartete Fahrten laufen weiter. Starte die Uhr, damit die nächste Abfahrtszeit erreicht wird.',
      clockWait:'Szergejs Abfahrtszeit ist erreicht, doch er wartet in A2. Der Startblock bleibt bis zur Ankunft im nächsten Block belegt. Das rote Band zeigt den vom Zug belegten Gleisabschnitt.',
      waitForOff:'Bobó ist in C1 angekommen. Das Zugende kann B1 noch belegen. Szergej wartet auf B1 OFF und die Freigabe des Dispatchers.',
      clockEnd:'Bobó steht jetzt in C1, Szergej in C2. Zur geplanten Zeit wird die Fahrt angefordert. Der Zug fährt erst bei freier Strecke los.',
      qr:"Klicke zum Ausprobieren auf die Lok und wähle einen Zielblock.",tools:["Lok entfernen","Lok auswählen","Zum Block fahren"],
      choose:["Klicke auf Szergej (#12) im gestrichelten Rahmen, um das Menü zu öffnen.","Klicke rechts auf das Fahrstraßensymbol.","Gelb markiert den Startblock. Wähle ein grünes Ziel oder klicke zum Abbrechen auf eine freie Fläche.","Angekommen. Klicke für die nächste Fahrt erneut auf die Lok.","Fahrweg wird geprüft","Reisegeschwindigkeit"],
      via:"Beide Wege haben die gleiche Punktzahl. B1 steht zuerst in der Liste. Klicke für ein neues Ziel erneut auf die Lok.",
      safety:'Was passiert bei einer Meldung aus dem falschen Block?',signal:'Belegung melden',expected:'Erwarteter Block',actual:'Gemeldeter Block',ack:'Bestätigen',
      safe:['Bobó fährt von A1 nach B1. Wähle den Belegtmelder, der ON melden soll.','B1 meldet die erwartete Belegung. Der Hub kann sie Bobó zuordnen.','B2 meldet eine Belegung ohne zugeordneten Zug, Zielreservierung oder bestätigtes Zugende. Der Hub fordert einen Nothalt an und beendet die aktiven Fahrten.','Meldung bestätigt. Der Nothalt bleibt aktiv.'],
      check:'Prüfe Zugpositionen, die tatsächliche Stellung der Weiche #20 und beide Melderadressen. Die Meldung allein beweist keine Fehlfahrt. Hebe den Nothalt erst nach Klärung und Behebung der Ursache auf.'
    }
  }[lang];
  const images=['docs/images/operations-track.png','docs/images/signal-tiles.png','studio/bobo.png','studio/szergej.png','docs/images/timetable-track.png'].map(src=>{
    const img=new Image();img.src='./'+src;return img;
  });
  const ready=Promise.all(images.map(img=>img.decode()));
  const blocks={A1:[60,70],B1:[340,70],B2:[340,110],C1:[620,70]};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const button=(name,label)=>'<button type="button" class="op-'+name+'">'+label+'</button>';
  function panel(id,host,title,head,actions,details=''){
    const box=document.createElement('div');
    box.className='traffic-demo op-demo';box.id=id;
    box.innerHTML=`<strong>${title}</strong>${head}
      <div class="op-map"><canvas width="1360" height="360" role="img"></canvas></div>
      <div class="td-keys">${t.keys.map((k,i)=>'<span>'+(id==='demo-timetable'&&i===2?t.occupied:k)+'</span>').join('')}</div>
      <div class="op-actions">${actions}${button('reset','↺ '+t.reset)}</div>
      ${details}<div class="td-note" role="status"></div>`;
    host.append(box);
    const el=q=>box.querySelector(q),canvas=el('canvas'),ctx=canvas.getContext('2d');
    const timetableMap=id==='demo-timetable';
    const positions=timetableMap?{A1:[100,70],B1:[380,70],C1:[660,70],A2:[100,110],C2:[660,110]}:blocks;
    const width=timetableMap?760:680;
    canvas.width=width*2;
    let loaded=false,current,frame,last;
    function draw(state){
      current=state;
      if(!loaded)return;
      const {legs=[0,0],lower=[false,false],trains=[],targets=[],alert,choices=null}=state;
      ctx.setTransform(2,0,0,2,0,0);
      ctx.fillStyle='#303030';ctx.fillRect(0,0,width,180);
      ctx.fillStyle='#ffffff12';
      for(let x=0;x<width;x+=40)ctx.fillRect(x,0,1,180);
      for(let y=10;y<180;y+=40)ctx.fillRect(0,y,width,1);
      const [rails,tiles]=images;
      if(timetableMap){
        // Draw the detected section behind the rails so the lime reservation stays visible.
        if(state.section){
          const [from,to]=state.section;
          const [a,y]=positions[from],[b,z]=positions[to];
          ctx.save();
          ctx.strokeStyle='#ef6969';ctx.lineWidth=15;ctx.lineJoin='round';
          ctx.beginPath();ctx.moveTo(a+60,y);
          if(y!==z){
            const bend=y===110?220:500;
            ctx.lineTo(bend,y);ctx.lineTo(bend+40,z);
          }
          ctx.lineTo(b-60,z);ctx.stroke();ctx.restore();
        }
        for(let side=0;side<2;side++){
          const strip=3*Number(lower[side])+legs[side];
          ctx.drawImage(images[4],760*side,200*strip,760,200,380*side,40,380,100);
        }
      }else for(let i=0;i<2;i++){
        const row=3*Number(lower[i])+legs[i];
        ctx.drawImage(rails,680*i,200*row,680,200,340*i,40,340,100);
      }
      function tag(text,x,y,color='#fff'){
        ctx.font='bold 20px system-ui';ctx.textAlign='center';
        const w=ctx.measureText(text).width+10;
        ctx.fillStyle='#141414';ctx.fillRect(x-w/2,y-19,w,25);
        ctx.fillStyle=color;ctx.fillText(text,x,y);
      }
      if(timetableMap){
        tag('#20',260,32,legs[0]===2?'#ffbf57':'#ddd');
        tag('#25',500,32,legs[1]===2?'#ffbf57':'#ddd');
      }else{
      tag('#20',180,32,legs[0]===2?'#ffbf57':'#ddd');
      tag('#25',500,32,legs[1]===2?'#ffbf57':'#ddd');
      }
      const points=trains.map(([img,from,to,progress=0])=>{
        const a=positions[from][0],b=positions[to||from][0];
        const u=reduce.matches&&progress<1&&!state.still?0:progress;
        const x=a+(b-a)*u;
        const offset=v=>timetableMap
          ? (img===3?Math.max(0,Math.min(40,260-v))+Math.max(0,Math.min(40,v-500)):0)
          : from==='B2'||to==='B2'?Math.max(0,Math.min(40,v-180,500-v)):0;
        return {img,x,y:70+offset(x),dir:Math.sign(b-a),angle:Math.atan((offset(x+18)-offset(x-18))/36)};
      });
      for(const [name,[x,y]] of Object.entries(positions)){
        const occupied=state.held?.has(name)||points.some(p=>Math.abs(p.x-x)<74&&Math.abs(p.y-y)<20);
        ctx.drawImage(tiles,occupied||alert===name?1120:320,720,480,160,x-60,y-20,120,40);
        const target=!occupied && targets.includes(name) && trains.find(([, ,to])=>to===name);
        if(target){
          ctx.fillStyle='#8a5a00';ctx.fillRect(x-54,y-9,108,18);
          const preview=images[target[0]],scale=Math.min(80/preview.naturalWidth,16/preview.naturalHeight);
          const w=preview.naturalWidth*scale,h=preview.naturalHeight*scale;
          ctx.drawImage(preview,x-w/2,y-h/2,w,h);
        }
        if(choices?.includes(name)||target||name===alert){
          ctx.strokeStyle=name===alert?'#ff5050':target?'#ffb000':name===choices?.[0]?'#ffdb42':'#a3e635';
          ctx.lineWidth=3;ctx.strokeRect(x-57,y-12,114,24);
        }
        if(state.waiting&&name==='B1'&&!occupied&&!target){
          ctx.strokeStyle='#ffbf57';ctx.lineWidth=2;ctx.strokeRect(x-56,y-11,112,22);
          tag('B1 · …',x,155,'#ffbf57');
        }
        if(state.waiting&&name==='A2'){
          ctx.strokeStyle='#ffbf57';ctx.lineWidth=3;ctx.strokeRect(x-57,y-12,114,24);
          ctx.fillStyle='#ffbf57';ctx.fillRect(x+62,y-8,5,16);ctx.fillRect(x+71,y-8,5,16);
        }
        tag(name,x,y===110?155:32,name===alert?'#ff8585':'#fff');
      }
      for(const {img,x,y,angle,dir} of points){
        const loco=images[img],k=Math.min(80/loco.naturalWidth,20/loco.naturalHeight);
        ctx.save();ctx.translate(x,y);ctx.rotate(angle);
        ctx.drawImage(loco,-loco.naturalWidth*k/2,-loco.naturalHeight*k/2,loco.naturalWidth*k,loco.naturalHeight*k);
        if(dir&&!alert){
          ctx.scale(dir,1);ctx.fillStyle='#a3e635';ctx.beginPath();ctx.moveTo(51,0);ctx.lineTo(41,6);ctx.lineTo(41,-6);ctx.fill();
        }
        ctx.restore();
      }
    }
    function note(value){
      if(el('.td-note').textContent===value)return;
      el('.td-note').textContent=value;
      canvas.setAttribute('aria-label',value);
    }
    function cancel(){cancelAnimationFrame(frame)}
    function animate(update){
      cancel();last=performance.now();
      function tick(now){
        if(!box.isConnected)return;
        const delta=Math.max(0,now-last);
        if(delta<30){frame=requestAnimationFrame(tick);return}
        last=now;
        if(update(delta))frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    ready.then(()=>{loaded=true;draw(current)});
    return {box,el,draw,note,cancel,animate};
  }

  function timetable(){
    const {box,el,draw,note,cancel,animate}=panel('demo-timetable',document.querySelector('#timetable .subsection'),t.clock,
      '<div class="op-time"><span>FastClock · 10×</span><strong></strong></div>',
      button('play',t.play)+button('clock',t.freeze),
      `<div class="op-runs"><div><b>08:15</b><span>Bobó · A1 → B1 → C1</span><strong></strong></div>
      <div><b>08:16</b><span>Szergej · A2 → B1 → C2</span><strong></strong></div></div>`);
    const play=el('.op-play'),clock=el('.op-clock'),runs=box.querySelectorAll('.op-runs strong');
    const paths=[['A1','B1','C1'],['A2','B1','C2']];
    const duration=18000;
    // Separate simulated feedback events so the handover is visible.
    // The delay between them is only for illustration.
    const arrivalC1=duration;
    const clearB1=arrivalC1+1800;
    let time,ages,frozen,running,done,waiting;
    function render(){
      const seconds=870+Math.floor(time/100);
      const pad=n=>String(n).padStart(2,'0');
      el('.op-time strong').textContent='08:'+pad(Math.floor(seconds/60))+':'+pad(seconds%60);
      const switched=ages[1]>=0;
      const state={legs:[0,0],lower:[switched,switched],trains:[],targets:[],waiting,held:new Set()};
      // Keep B1 occupied after C1 arrival until its own OFF feedback.
      if(ages[0]>=arrivalC1&&ages[0]<clearB1)state.held.add('B1');
      ages.forEach((age,i)=>{
        const u=Math.min(1,Math.max(0,age/duration));
        const active=age>=0&&u<1;
        runs[i].textContent=i&&waiting?t.delay:age<0?t.ready:u===1?t.done:t.moving;
        runs[i].parentNode.classList.toggle('op-waiting',i===1&&waiting);
        runs[i].parentNode.classList.toggle('op-active',active);
        const path=paths[i];
        if(!active){
          state.trains.push([i+2,u===1?path[2]:path[0]]);
          return;
        }
        // Accelerate and brake only at the two termini, passing B at full speed.
        const progress=2*u*u*(3-2*u);
        const leg=progress<1?0:1;
        // Block handover follows arrival, independently of sprite position.
        state.held.add(path[leg]);
        const distance=(progress-leg)*280;
        if(distance>24&&distance<256)state.section=[path[leg],path[leg+1]];
        state.legs[1-leg] ||= 1;
        state.legs[leg]=2;
        state.targets.push(path[leg+1]);
        state.trains.push([i+2,path[leg],path[leg+1],progress-leg]);
      });
      draw(state);
      play.dataset.running=String(running);
      play.textContent=running?'Ⅱ '+t.pause:'▶ '+(time&&!done?t.resume:t.play);
      clock.textContent=frozen?'▶ '+t.unfreeze:'Ⅱ '+t.freeze;
      clock.disabled=!running;
      note(done?t.clockEnd:waiting?(ages[0]>=arrivalC1?t.waitForOff:t.clockWait):frozen?t.clockOff:time?t.clockRun:t.clockHelp);
    }
    function reset(){
      cancel();time=0;ages=[-1,-1];running=frozen=done=waiting=false;render();
    }
    function tick(delta){
      if(!frozen)time+=delta;
      // Wait for both simulated confirmations before granting A2 → B1.
      // A paused clock prevents new requests, but existing ones continue.
      ages[0]=ages[0]>=0?ages[0]+delta:time>=3000?time-3000:-1;
      const due=time>=9000;
      const released=ages[0]>=arrivalC1&&ages[0]>=clearB1;
      waiting=due&&!released;
      if(ages[1]>=0)ages[1]+=delta;
      else if(due&&released)ages[1]=Math.min(ages[0]-clearB1,frozen?delta:time-9000);
      done=ages[1]>=duration;
      if(done)running=false;
      render();return running;
    }
    play.onclick=()=>{
      if(done)reset();
      running=!running;
      if(running)animate(tick);else cancel();
      render();
    };
    clock.onclick=()=>{frozen=!frozen;render()};
    el('.op-reset').onclick=reset;
    reset();
  }

  function quickRoute(){
    const {box,el,draw,note,cancel,animate}=panel('demo-quick-route',document.querySelectorAll('#quick-route .subsection')[1],t.qr,'','');
    const map=el('.op-map');
    // Hub TrackCanvasBlockLocoPicker icons, rendered from @tabler/icons-react.
    /* MIT License

       Copyright (c) 2020-2026 Paweł Kuna

       Permission is hereby granted, free of charge, to any person obtaining a copy
       of this software and associated documentation files (the "Software"), to deal
       in the Software without restriction, including without limitation the rights
       to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
       copies of the Software, and to permit persons to whom the Software is
       furnished to do so, subject to the following conditions:

       The above copyright notice and this permission notice shall be included in all
       copies or substantial portions of the Software.

       THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
       IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
       FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
       AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
       LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
       OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
       SOFTWARE. */
    const icons=[
      '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-trash " aria-hidden="true"><path d="M4 7l16 0"></path><path d="M10 11l0 6"></path><path d="M14 11l0 6"></path><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"></path><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"></path></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-train " aria-hidden="true"><path d="M21 13c0 -3.87 -3.37 -7 -10 -7h-8"></path><path d="M3 15h16a2 2 0 0 0 2 -2"></path><path d="M3 6v5h17.5"></path><path d="M3 11v4"></path><path d="M8 11v-5"></path><path d="M13 11v-4.5"></path><path d="M3 19h18"></path></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-route " aria-hidden="true"><path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"></path><path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4"></path><path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5"></path></svg>'
    ];
    const popup=document.createElement('div');
    popup.className='qr-popup';
    popup.setAttribute('role','group');
    popup.innerHTML=icons.map((icon,i)=>'<button type="button" aria-label="'+t.tools[i]+'" title="'+t.tools[i]+'" '+(i===2?'class="op-route"':'disabled')+'>'+icon+'</button>').join('');
    map.append(popup);
    const route=popup.lastElementChild;
    // The Hub graph gives the two parallel tracks equal scores. B1 comes first
    // in both directions. B1 and B2 cannot reach each other without reversing.
    const paths={
      A1:{B1:['B1'],B2:['B2'],C1:['B1','C1']},
      B1:{A1:['A1'],C1:['C1']},
      B2:{A1:['A1'],C1:['C1']},
      C1:{A1:['B1','A1'],B1:['B1'],B2:['B2']}
    };
    let source='A1',lower=[false,false],phase;
    const hits={};
    for(const [name,[x,y]] of Object.entries(blocks)){
      const hit=document.createElement('button');
      hit.type='button';hit.className='op-hit';hit.dataset.block=name;
      hit.style.left=x/6.8+'%';hit.style.top=y/1.8+'%';
      map.append(hit);hits[name]=hit;
      hit.onclick=()=>{
        if(phase==='idle'&&name===source){
          select('menu');route.focus({preventScroll:true});
        }else if(phase==='targets'&&paths[source][name])travel(name);
      };
    }
    function dismiss(){
      select('idle');hits[source].focus({preventScroll:true});
    }
    function outside(e){
      if(!box.contains(e.target))select('idle');
    }
    function select(next){
      phase=next;
      const choosing=phase==='targets',menu=phase==='menu';
      popup.hidden=!menu;
      if(menu){
        const [x,y]=blocks[source];
        popup.style.setProperty('--pin',x/6.8+'%');
        popup.dataset.anchor=source;
        popup.dataset.side=x===60?'left':x===620?'right':'center';
        popup.style.top='calc('+y/1.8+'% + 17px)';
        popup.setAttribute('aria-label','Szergej #12 · '+source);
      }
      if(menu||choosing)document.addEventListener('pointerdown',outside);
      else document.removeEventListener('pointerdown',outside);
      for(const [name,hit] of Object.entries(hits)){
        const current=name===source;
        hit.hidden=choosing?!paths[source][name]:phase!=='idle'||!current;
        hit.classList.toggle('qr-source',current);
        hit.setAttribute('aria-label',current?'Szergej #12 · '+name:name);
      }
      draw({lower,trains:[[3,source]],choices:choosing?[source,...Object.keys(paths[source])]:null});
      note(menu?t.choose[1]:choosing?t.choose[2]:t.choose[0]);
    }
    route.onclick=()=>{
      select('targets');
      hits[Object.keys(paths[source])[0]].focus({preventScroll:true});
    };
    box.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&(phase==='menu'||phase==='targets')){e.preventDefault();dismiss()}
    });
    box.addEventListener('click',e=>{
      if((phase==='menu'||phase==='targets')&&!e.target.closest('button,.qr-popup'))dismiss();
    });
    el('.op-reset').onclick=()=>{cancel();source='A1';lower=[false,false];select('idle')};
    function travel(dest){
      const path=[source,...paths[source][dest]];
      const sides=path.slice(1).map((to,i)=>to==='A1'||path[i]==='A1'?0:1);
      const full=path.join(' → ');
      select('moving');
      let total=0;
      animate(delta=>{
        total+=delta;
        const u=Math.max(0,(total-700)/3200),i=Math.floor(u);
        if(i>=sides.length){
          source=dest;select('idle');
          note(full+' · '+(sides.length===2?t.via:t.choose[3]));
          return false;
        }
        const from=path[i],to=path[i+1],pending=total<700;
        const legs=[0,0];
        sides.forEach((side,j)=>{
          lower[side]=path[j]==='B2'||path[j+1]==='B2';
          legs[side]=!pending&&j===i?2:1;
        });
        draw({lower,legs,targets:pending?[]:[to],trains:[[3,from,pending?null:to,u-i]]});
        note(full+' · '+(pending?t.choose[4]:t.choose[5]));
        return true;
      });
    }
    select('idle');
  }
  function safety(){
    const {el,draw,note,cancel,animate}=panel('demo-estop',[...document.querySelectorAll('#traffic .subsection')].find(row=>row.querySelector('h3').textContent.startsWith('E-STOP')),t.safety,
      '<div class="op-feedback">'+t.expected+' <b>B1 · #1002</b></div>',
      button('b1','B1 · #1002 ON')+button('b2','B2 · #1003 ON'),
      `<div class="op-alarm" hidden><strong>⚠ E-STOP</strong><div>${t.actual} <b>B2 · #1003</b></div>
        <p>${t.check}</p>${button('ack',t.ack)}</div>`);
    const alarm=el('.op-alarm'),ack=el('.op-ack');
    const triggers=[el('.op-b1'),el('.op-b2')];
    function reset(){
      cancel();alarm.hidden=true;ack.hidden=false;
      triggers.forEach(b=>b.disabled=false);
      draw({still:true,legs:[2,0],trains:[[2,'A1','B1',0.61]],targets:['B1']});
      note(t.safe[0]);
    }
    triggers.forEach((b,i)=>{
      b.setAttribute('aria-label',t.signal+' · '+b.textContent);
      b.onclick=()=>{
        triggers.forEach(k=>k.disabled=true);
        if(i){
          draw({still:true,alert:'B2',trains:[[2,'A1','B1',0.61]]});
          alarm.hidden=false;note(t.safe[2]);return;
        }
        note(t.safe[1]);let elapsed=0;
        animate(dt=>{
          elapsed+=dt;
          if(elapsed>=1500){draw({trains:[[2,'B1']]});return false}
          draw({still:true,trains:[[2,'A1','B1',reduce.matches?0.61:0.61+0.39*elapsed/1500]],legs:[2,0]});
          return true;
        });
      };
    });
    ack.onclick=()=>{ack.hidden=true;note(t.safe[3])};
    el('.op-reset').onclick=reset;
    reset();
  }
  timetable();quickRoute();safety();
}

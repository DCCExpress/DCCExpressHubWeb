// Snapshots from RouteGraphBuilder + getReferenceAwareRoutePreview, filtered to A1.
// Each sheet group has the neutral track followed by the matching route previews.
// [block path, departure direction, closed states in traversal order (#20, #25)].
function addRouteDemo(lang) {
  const layouts=[{"segments":[2,1,4,3],"routes":[[["A1","B1"],"forward",[true]],[["A1","B2"],"forward",[false]],[["A1","B1","C1"],"forward",[true,true]],[["A1","B2","C1"],"forward",[false,false]]]},
    {"segments":[2,1,4,5],"routes":[[["A1","B1"],"forward",[true]],[["A1","B1","C1"],"forward",[true,true]]]},
    {"segments":[2,1,4,3],"routes":[[["A1","B1"],"forward",[true]],[["A1","B2"],"forward",[false]],[["A1","B1","C1"],"forward",[true,true]]]}];
  const t={
    hu:{
      title:'Hány út vezet A1-ből C1-be?', modes:['Ép pálya','Hiányzó sín','Elfordított ív'],
      intro:'Indítsd el az útvonalak generálását. A listában csak az A1-ből induló utak jelennek meg. Kattints egy sorra, majd hasonlítsd össze a két C1-be vezető utat.',
      segments:'Szakaszok mutatása',generate:'Útvonalak generálása',pause:'Szünet',resume:'Folytatás',again:'Újra',reset:'Alaphelyzet',
      path:'Blokksorrend',direction:'Irány',turnouts:'Váltók',count:'Találatok',unknown:'Ismeretlen',forward:'Előre',
      note:['A #20 váltónál kétfelé ágazik a pálya. B1 és B2 után a #25 váltónál újra találkozik a két vágány.',
        'B2 előtt hiányzik egy egyenes. A1-ből az alsó ág megszakad. C1 még elérhető B1-en át.',
        'B2 után az ív rossz irányba néz. A1-ből B2-ig eljutsz, de onnan C1 felé már nincs kapcsolat.'],
      hints:['A #20 egyenesen B1 felé vezet. A B1-ig tartó menethez a #25 állása nem számít.','A #20 kitérő ága B2-be vezet. A #25 csak a továbbhaladáshoz kell.','B1-en át mindkét váltó egyenesben áll. A köztes blokk is része az útnak.','Ugyanaz a cél, de B2-n át mindkét váltó kitérőben áll. A blokksorrend és a váltóállások különböztetik meg a két útvonalat.'],
      footer:'A sárga kiemelés útvonal-előnézet. A Dispatcher menet közben, szakaszonként ellenőrzi a foglaltságot és ad engedélyt.',
      legend:'Az S jelölések a generált szakaszokat azonosítják. A narancssárga keret a példában módosított elemet jelöli. A Hub piros × jele irányütközést jelez.'
    },
    en:{
      title:'How many routes connect A1 and C1?',modes:['Intact layout','Missing track','Rotated curve'],
      intro:'Generate routes from A1. Select a row to preview its path, then compare the two routes to C1.',
      segments:'Show segments',generate:'Generate routes',pause:'Pause',resume:'Resume',again:'Replay',reset:'Reset',
      path:'Block path',direction:'Direction',turnouts:'Turnouts',count:'Routes',unknown:'Unknown',forward:'Forward',
      note:['Turnout #20 splits the line. The tracks through B1 and B2 meet again at #25.',
        'A straight is missing before B2. The lower branch is cut off from A1. C1 is still reachable via B1.',
        'The curve beyond B2 faces the wrong way. You can still reach B2 from A1, but cannot continue to C1 on this branch.'],
      hints:['Turnout #20 leads straight to B1. The position of #25 is irrelevant for a trip ending here.','The diverging branch of #20 leads to B2. Turnout #25 is needed only to continue.','Both turnouts are straight via B1. The intermediate block is part of the path.','Same destination, but both turnouts diverge via B2. The block path and turnout positions distinguish the two routes.'],
      footer:'Yellow marks a route preview. During a movement the Dispatcher checks occupancy and grants authority one leg at a time.',
      legend:'S labels identify generated segments. An orange outline marks the edit in this example. A red × in the Hub indicates a direction conflict.'
    },
    de:{
      title:'Wie viele Wege führen von A1 nach C1?',modes:['Intakte Anlage','Gleis fehlt','Bogen verdreht'],
      intro:'Erzeuge die Fahrstraßen ab A1. Wähle eine Zeile für die Vorschau und vergleiche die beiden Wege nach C1.',
      segments:'Abschnitte anzeigen',generate:'Fahrstraßen erzeugen',pause:'Pause',resume:'Fortsetzen',again:'Wiederholen',reset:'Zurücksetzen',
      path:'Blockfolge',direction:'Richtung',turnouts:'Weichen',count:'Fahrstraßen',unknown:'Unbekannt',forward:'Vorwärts',
      note:['An Weiche #20 teilt sich die Strecke. Die Gleise über B1 und B2 treffen sich an Weiche #25 wieder.',
        'Vor B2 fehlt eine Gerade. Der untere Zweig ist von A1 aus unterbrochen. C1 bleibt über B1 erreichbar.',
        'Der Bogen hinter B2 ist verdreht. Von A1 aus erreichst du B2, aber über diesen Zweig geht es nicht weiter nach C1.'],
      hints:['Weiche #20 führt gerade nach B1. Die Stellung von #25 spielt für eine Fahrt bis B1 keine Rolle.','Der Abzweig von #20 führt nach B2. Weiche #25 wird erst für die Weiterfahrt benötigt.','Über B1 stehen beide Weichen gerade. Der Zwischenblock gehört zum Fahrweg.','Gleiches Ziel, aber über B2 stehen beide Weichen auf Abzweig. Blockfolge und Weichenstellungen unterscheiden die beiden Fahrstraßen.'],
      footer:'Gelb zeigt die Vorschau. Während der Fahrt prüft der Dispatcher die Belegung und gibt jeweils den nächsten Abschnitt frei.',
      legend:'Die S-Nummern kennzeichnen die erzeugten Abschnitte. Der orange Rahmen markiert die Änderung im Beispiel. Ein rotes × im Hub weist auf einen Richtungskonflikt hin.'
    }
  }[lang];
  const row=[...document.querySelectorAll('#orientation .subsection')].find(r=>r.querySelector('h3').textContent.startsWith('6. '));
  const box=document.createElement('div');
  box.className='traffic-demo rg-demo';
  box.innerHTML=`
    <strong>${t.title}</strong><div class="rg-help">${t.intro}</div>
    <div class="rg-modes">${t.modes.map(v=>'<button type="button">'+v+'</button>').join('')}</div>
    <div class="rg-map"><canvas width="1360" height="440" role="img"></canvas>
      <svg viewBox="0 0 680 220" aria-hidden="true"><circle r="7" fill="#ffdb47" stroke="#181304" stroke-width="2"/></svg>
    </div>
    <div class="rg-bar"><label><input type="checkbox"> ${t.segments}</label><span></span></div>
    <div class="rg-key" hidden>${t.legend}</div>
    <div class="rg-actions"><button type="button"></button><button type="button">${t.reset}</button></div>
    <div class="rg-summary"></div>
    <div class="rg-line"><b>${t.path}</b><b>${t.direction}</b><b>${t.turnouts}</b></div>
    <div class="rg-list"></div>
    <div class="td-note" aria-live="polite"></div><div class="rg-help">${t.footer}</div>`;
  row.append(box);
  const el=q=>box.querySelector(q);
  const modes=box.querySelectorAll('.rg-modes button');
  const [play,reset]=box.querySelectorAll('.rg-actions button');
  const segments=el('input'),canvas=el('canvas'),ctx=canvas.getContext('2d');
  const rails=new Image(),blocks=new Image();
  let ready=false,mode=0,selected=-1,count=0,timer=null,motion=null,paused=false;
  function paint(){
    if(!ready)return;
    const {routes,segments:ids}=layouts[mode],route=routes[selected];
    ctx.setTransform(2,0,0,2,0,0);
    ctx.fillStyle='#303030';ctx.fillRect(0,0,680,220);
    ctx.fillStyle='#ffffff12';
    for(let i=0;i<680;i+=40)ctx.fillRect(i,0,1,220);
    for(let i=10;i<220;i+=40)ctx.fillRect(0,i,680,1);
    ctx.drawImage(rails,0,200*(mode*5+selected+1),1360,200,0,60,680,100);
    function tag(x,y,text,color='#fff'){
      ctx.font='bold 18px system-ui';ctx.textAlign='center';
      const w=ctx.measureText(text).width+10;
      ctx.fillStyle='#151515';ctx.fillRect(x-w/2,y-18,w,24);
      ctx.fillStyle=color;ctx.fillText(text,x,y);
    }
    ['A1','B1','C1','B2'].forEach((name,i)=>{
      const x=[60,340,620,340][i],y=i===3?130:90;
      ctx.drawImage(blocks,320,720,480,160,x-60,y-20,120,40);
      if(route?.[0].includes(name)){
        ctx.strokeStyle='#ffdc4a';ctx.lineWidth=2;ctx.strokeRect(x-55,y-10,110,20);
      }
      tag(x,i===3?171:63,name);
      if(segments.checked)tag(x,i===3?201:31,'S'+ids[i],'#99dcff');
    });
    [20,25].forEach((n,i)=>tag(i?500:180,60,'#'+n,route?.[2][i]===undefined?'#fff':'#ffdc4a'));
    if(mode){
      const x=[0,260,460][mode],y=130;
      ctx.strokeStyle='#ffac40';ctx.lineWidth=2;ctx.strokeRect(x-19,y-19,38,38);
      if(segments.checked&&mode===1)tag(216,171,'S3','#99dcff');
    }
    canvas.setAttribute('aria-label',t.modes[mode]+' · '+(route?.[0].join(' → ')||'A1 → B1 / B2 → C1'));
  }
  function trace(){
    motion?.cancel();
    const dot=el('circle'),route=layouts[mode].routes[selected];
    dot.style.visibility='hidden';
    if(!route || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const lower=route[0][1]==='B2',through=route[0].length===3;
    const points=[[60,90],[180,90],[220,lower?130:90],[340,lower?130:90]];
    if(through)points.push([460,lower?130:90],[500,90],[620,90]);
    dot.style.visibility='visible';
    motion=dot.animate(points.map(([x,y])=>({transform:'translate('+x+'px,'+y+'px)'})),
      {duration:through?2100:1300,fill:'forwards'});
    motion.onfinish=()=>{dot.style.visibility='hidden'};
  }
  function stop(pause=false){
    paused=pause;
    clearInterval(timer);timer=null;
    if(pause && motion?.playState==='running')motion.pause();
  }
  function update(){
    const routes=layouts[mode].routes;
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
    el('.rg-key').hidden=!segments.checked;
    el('.rg-bar span').textContent=t.count+' · '+count;
    play.dataset.running=String(!!timer);
    play.textContent=timer?'Ⅱ '+t.pause:'▶ '+(!count?t.generate:paused||count<routes.length?t.resume:t.again);
    el('.rg-summary').textContent=t.note[mode];
    const list=el('.rg-list');
    while(list.children.length>count)list.lastChild.remove();
    while(list.children.length<count){
      const i=list.children.length,[path,dir,states]=routes[i];
      const b=document.createElement('button');
      b.type='button';b.className='rg-line';
      b.innerHTML='<strong>'+path.join(' → ')+'</strong><span>'+(dir==='unknown'?t.unknown:t.forward)+'</span><span>'+
        states.map((closed,j)=>'#'+(j?25:20)+' '+(closed?'Closed':'Thrown')).join(' · ')+'</span>';
      b.onclick=()=>{stop();selected=i;update();trace()};
      list.append(b);
    }
    [...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
    el('.td-note').textContent=selected<0?'':t.hints[(routes[selected][0].length===3?2:0)+(routes[selected][0][1]==='B2'?1:0)];
    paint();
  }
  function restart(i){
    stop();mode=i;selected=-1;count=0;update();trace();
  }
  function advance(){
    if(!box.isConnected||document.hidden||!box.getClientRects().length){stop(true);update();return}
    if(count===layouts[mode].routes.length){stop();update();return}
    selected=count++;update();trace();
  }
  modes.forEach((b,i)=>b.onclick=()=>restart(i));
  segments.onchange=update;
  reset.onclick=()=>{segments.checked=false;restart(0)};
  play.onclick=()=>{
    if(timer){stop(true);update();return}
    if(paused){
      paused=false;
      if(motion?.playState==='paused')motion.play();
      timer=setInterval(advance,3000);update();return;
    }
    if(count===layouts[mode].routes.length)restart(mode);
    timer=setInterval(advance,3000);
    advance();
  };
  rails.src='./docs/images/route-rails.png';blocks.src='./docs/images/signal-tiles.png';
  restart(0);
  Promise.all([rails.decode(),blocks.decode()]).then(()=>{ready=true;paint()});
}

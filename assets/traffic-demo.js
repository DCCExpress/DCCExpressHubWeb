// Local, discrete snapshots of the Dispatcher leg lifecycle.
function addTrafficDemo(lang) {
  const section = document.querySelector('#traffic');
  const row = [...section.querySelectorAll('.subsection')].find(r=>r.querySelector('h3').textContent.includes('SwitchMan'));
  const t = {
    hu: {
      modes:['Szabad út','Közös váltó','Patthelyzet'],
      keys:['Tervezett út','Lefoglalt szakasz','Foglalt blokk'],
      controls:['Vissza','Tovább','Lejátszás','Szünet','Alaphelyzet'],
      waiting:'Miért vár?', clear:'Senki sem vár.', map:'Forgalmi demópálya',
      reasons:['B1-et Bobó már lefoglalta.','Bobó még B1-ben áll.','B1-ben Szergej áll.','A1-ben Bobó áll.','Szergej már lefoglalta B1-et.'],
      steps:[
        'Bobó A2-ből C1-be tart B1-en át. A zöld útvonal még csak a terv.',
        'B1 szabad. A Dispatcher engedélyt ad B1-ig, a SwitchMan lezárja a #20 váltót. A #25 még szabad.',
        'Bobó beért B1-be, A2 felszabadult. A #20 zárja megszűnt. A piros blokk azt mutatja, hol áll a mozdony.',
        'A következő engedély C1-ig szól. A #25 egyenes állásban van lezárva.',
        'Bobó megérkezett. B1 és a váltók szabadok, C1 foglalt marad.',
        'Mindkét vonat a #20 váltón át kér utat B1-be. Bobó C2-ig megy, Szergej C1-ig.',
        'B1 még üres, de Bobó már lefoglalta. Szergejnek ezért A1-ben kell várnia.',
        'A #20 már szabad, de B1-ben még Bobó áll. A szabad váltó önmagában kevés az induláshoz.',
        'A #25 kitérőbe áll. Bobó C2 felé indul. Szergejnek meg kell várnia, hogy B1 szabaddá váljon.',
        'Bobó már C2-ben áll. Szergej most megkapja B1-et és a #20 váltót kitérő állásban.',
        'Szergej beért B1-be, A1 felszabadult. Mindkét váltózár megszűnt.',
        "Bobó A1-ből C2-be, Szergej C2-ből A1-be tart. Mindketten B1-en át mennének.",
        "Szergej kapta meg először B1-et. Bobó A1-ben vár.",
        "Patthelyzet! Szergej beért B1-be. Bobó útját Szergej zárja el, A1-ben pedig Bobó áll. Szergejt kézzel kell félreállítanod C1-be. A Tovább gombbal nézd meg a lépéseket.",
        "Álló vonatoknál szakítsd meg mindkét menetet. Ellenőrizd, hogy C1 és az oda vezető út szabad.",
        "Kézi módban állítsd a #25 váltót egyenesbe. Vezesd Szergejt C1-be, amíg a teljes szerelvény elhagyja B1-et és a váltót.",
        "Szergej C1-ben áll. Ellenőrizd a blokkhozzárendeléseket és B1 szabaddá válását. Indítsd újra Bobó menetét A1-ből C2-be.",
        "Bobó beért B1-be. A #25 kitérőbe áll, Bobó továbbmehet C2-be.",
        "Bobó megérkezett C2-be. Most indítsd Szergejt C1-ből B1-en át A1-be.",
        "Szergej B1-ben van. A #20 kitérő állásban vezeti A1 felé.",
        "Mindketten célba értek. Bobó C2-ben, Szergej A1-ben áll. B1 és mindkét váltó szabad.",
        'A #25 visszaáll egyenesbe. A SwitchMan most Szergejnek zárja le a váltót a B1 → C1 szakaszra.',
        'Szergej C1-ben, Bobó C2-ben áll. B1 felszabadult, mindkét váltózár megszűnt.'
      ]
    },
    en: {
      modes:['Clear route','Shared turnout','Deadlock'],
      keys:['Planned route','Reserved leg','Occupied block'],
      controls:['Back','Next','Play','Pause','Reset'],
      waiting:'Why waiting?',clear:'No train is waiting.',map:'Traffic demonstration layout',
      reasons:['Bobó has reserved B1.','Bobó still occupies B1.','Szergej occupies B1.','Bobó occupies A1.','Szergej has reserved B1.'],
      steps:[
        'Bobó will travel from A2 via B1 to C1. Green shows the plan.',
        'B1 is clear. Dispatcher grants the leg to B1 and SwitchMan locks #20. Turnout #25 is still free.',
        'Bobó has reached B1 and cleared A2. Lock #20 is released. Red shows where the locomotive is standing.',
        'The next grant covers the leg to C1. Turnout #25 is locked straight.',
        'Bobó has arrived. B1 and the turnouts are free. C1 remains occupied.',
        'Both trains need #20 to reach B1. Bobó continues to C2. Szergej continues to C1.',
        'Bobó received the first grant. B1 is empty but reserved. Szergej cannot reserve it too.',
        'Turnout #20 is free again, but Bobó still occupies B1. A free turnout alone does not clear the route.',
        'Turnout #25 diverges toward C2 for Bobó. Szergej must wait for B1 to clear.',
        'Bobó is in C2. Szergej now gets B1 and the lock on #20 in the diverging position.',
        'Szergej has reached B1 and cleared A1. Both locks are released.',
        "Bobó wants to go from A1 to C2 and Szergej from C2 to A1. Both need B1.",
        "Szergej gets B1 first. Bobó waits in A1.",
        "Deadlock! Szergej has entered B1 and blocks Bobó. Bobó blocks A1. Move Szergej aside manually to C1. Press Next to see how.",
        "With both trains stationary, cancel both movements. Check that C1 and the route to it are clear.",
        "In manual mode set #25 straight. Drive Szergej into C1 until the entire train clears B1 and the turnout.",
        "Szergej is in C1. Check the block assignments and confirm B1 is clear. Restart Bobó from A1 to C2.",
        "Bobó has reached B1. Turnout #25 diverges toward C2.",
        "Bobó has reached C2. Now send Szergej from C1 via B1 to A1.",
        "Szergej is in B1. Turnout #20 diverges toward A1.",
        "Both trains have arrived. Bobó is in C2 and Szergej in A1. B1 and both turnouts are free.",
        'Turnout #25 returns to straight. SwitchMan locks it for Szergej from B1 to C1.',
        'Szergej is in C1 and Bobó is in C2. B1 is clear and both locks are released.'
      ]
    },
    de: {
      modes:['Freie Fahrt','Gemeinsame Weiche','Blockade'],
      keys:['Geplante Strecke','Reservierter Abschnitt','Belegter Block'],
      controls:['Zurück','Weiter','Abspielen','Pause','Zurücksetzen'],
      waiting:'Warum warten?',clear:'Kein Zug wartet.',map:'Beispielanlage für den Zugverkehr',
      reasons:['Bobó hat B1 reserviert.','Bobó belegt noch B1.','Szergej belegt B1.','Bobó belegt A1.','Szergej hat B1 reserviert.'],
      steps:[
        'Bobó soll von A2 über B1 nach C1 fahren. Grün zeigt den geplanten Weg.',
        'B1 ist frei. Dispatcher gibt die Fahrt bis B1 frei. SwitchMan verriegelt Weiche #20. Weiche #25 bleibt frei.',
        'Bobó steht in B1 und hat A2 geräumt. Weiche #20 ist entriegelt. Rot zeigt den Standort der Lok.',
        'Die nächste Freigabe reicht bis C1. Weiche #25 ist in gerader Stellung verriegelt.',
        'Bobó ist angekommen. B1 und die Weichen sind frei. C1 bleibt belegt.',
        'Beide Züge brauchen Weiche #20 für die Fahrt nach B1. Bobó fährt weiter nach C2, Szergej bis C1.',
        'Bobó hat die erste Freigabe erhalten. B1 ist leer, aber bereits reserviert. Szergej muss warten.',
        'Weiche #20 ist wieder frei, aber Bobó belegt noch B1. Die freie Weiche allein genügt nicht.',
        'Weiche #25 steht auf Abzweig nach C2. Szergej muss warten, bis Bobó B1 geräumt hat.',
        'Bobó steht in C2. Szergej erhält die Freigabe für B1. Weiche #20 wird auf Abzweig verriegelt.',
        'Szergej hat B1 erreicht und A1 geräumt. Beide Weichen sind entriegelt.',
        "Bobó soll von A1 nach C2 fahren und Szergej von C2 nach A1. Beide brauchen B1.",
        "Szergej erhält zuerst B1. Bobó wartet in A1.",
        "Blockade! Szergej steht jetzt in B1 und versperrt Bobó den Weg. Bobó belegt A1. Fahre Szergej manuell nach C1. Mit Weiter siehst du die einzelnen Schritte.",
        "Brich bei stehenden Zügen beide Fahrten ab. Prüfe, ob C1 und der Weg dorthin frei sind.",
        "Stelle Weiche #25 im Handbetrieb auf gerade. Fahre Szergej nach C1, bis der ganze Zug B1 und die Weiche geräumt hat.",
        "Szergej steht in C1. Prüfe die Blockzuordnung und ob B1 frei ist. Starte Bobó erneut von A1 nach C2.",
        "Bobó ist in B1. Weiche #25 steht auf Abzweig nach C2.",
        "Bobó hat C2 erreicht. Schicke nun Szergej von C1 über B1 nach A1.",
        "Szergej steht in B1. Weiche #20 führt auf Abzweig nach A1.",
        "Beide Züge sind angekommen. Bobó steht in C2 und Szergej in A1. B1 und beide Weichen sind frei.",
        'Weiche #25 steht wieder gerade. SwitchMan verriegelt sie für Szergej von B1 nach C1.',
        'Szergej steht in C1 und Bobó in C2. B1 ist frei und beide Weichen sind entriegelt.'
      ]
    }
  }[lang];
  const targetText = {hu:'Lefoglalt célblokk',en:'Reserved destination',de:'Reservierter Zielblock'}[lang];
  const names=['Bobó #3','Szergej #12'];
  // A star marks the current block inside the full running plan.
  const frame=(message,bobo,szergej='',owner=null,wait=[],thrown=[])=>{
    const tokens=[bobo,szergej].map(s=>s.split(' ').filter(Boolean));
    const plans=tokens.map(route=>route.map(b=>b.replace('*','')));
    const paths=plans.map((p,i)=>p.slice(Math.max(0,tokens[i].findIndex(b=>b.startsWith('*')))));
    return {message,plans,paths,owner,wait,thrown};
  };
  const scenarios=[
    [frame(0,'A2 B1 C1'),frame(1,'A2 B1 C1','',0),frame(2,'A2 *B1 C1'),frame(3,'A2 *B1 C1','',0),frame(4,'C1')],
    [frame(5,'A2 B1 C2','A1 B1 C1'),frame(6,'A2 B1 C2','A1 B1 C1',0,[[1,0]]),
     frame(7,'A2 *B1 C2','A1 B1 C1',null,[[1,1]]),frame(8,'A2 *B1 C2','A1 B1 C1',0,[[1,1]],[25]),
     frame(9,'C2','A1 B1 C1',1,[],[20,25]),frame(10,'C2','A1 *B1 C1',null,[],[20,25]),
     frame(21,'C2','A1 *B1 C1',1,[],[20]),frame(22,'C2','C1',null,[],[20])],
    [frame(11,'A1 B1 C2','C2 B1 A1'),
     frame(12,'A1 B1 C2','C2 B1 A1',1,[[0,4]],[25]),
     frame(13,'A1 B1 C2','C2 *B1 A1',null,[[0,2],[1,3]],[25]),
     frame(14,'A1','B1',null,[],[25]),frame(15,'A1','B1'),
     frame(16,'A1 B1 C2','C1',0,[],[20]),frame(17,'A1 *B1 C2','C1',0,[],[20,25]),
     frame(18,'C2','C1 B1 A1',1,[],[20]),frame(19,'C2','C1 *B1 A1',1,[],[20]),
     frame(20,'C2','A1',null,[],[20])]
  ];
  const box=document.createElement('div');
  box.className='traffic-demo';
  const buttons=values=>values.map(v=>'<button type="button">'+v+'</button>').join('');
  box.innerHTML=`
    <div class="td-modes">${buttons(t.modes)}</div>
    <div class="td-paths"></div>
    <div class="td-board"><canvas width="1800" height="540" role="img"></canvas>
      <svg viewBox="0 0 600 180" aria-hidden="true"></svg>
    </div>
    <div class="td-keys">${[...t.keys,targetText].map(k=>'<span>'+k+'</span>').join('')}</div>
    <div class="td-nav">${buttons([t.controls[0],t.controls[1],t.controls[2],t.controls[4]])}</div>
    <div class="td-live" aria-live="polite" aria-atomic="true">
      <div class="td-note"></div>
      <div class="td-panel">${['Dispatcher','SwitchMan',t.waiting].map(k=>'<div><b>'+k+'</b><span></span></div>').join('')}</div>
    </div>`;
  row.append(box);
  const modes=box.querySelectorAll('.td-modes button');
  const [back,next,play,reset]=box.querySelectorAll('.td-nav button');
  const fields=box.querySelectorAll('.td-panel span');
  const canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d');
  const images=['docs/images/signal-tiles.png','studio/bobo.png','studio/szergej.png'].map(src=>{
    const img=new Image();img.src='./'+src;return img;
  });
  const [atlas]=images;
  let mode=0,index=0,timer=null,ready=false;
  const blocks={A1:[0,0],A2:[0,1],B1:[6,1],C1:[12,1],C2:[12,2]};
  // Tint only the tile artwork, leaving the grid outside the rails intact.
  function tint(color){
    const c=document.createElement('canvas');
    c.width=atlas.naturalWidth;c.height=atlas.naturalHeight;
    const g=c.getContext('2d');
    g.filter='brightness(120%)';
    g.drawImage(atlas,0,0);
    g.filter='none';
    g.globalCompositeOperation='multiply';
    g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
    g.globalCompositeOperation='destination-in';g.drawImage(atlas,0,0);
    return c;
  }
  let planned,reserved;
  function draw(state,lock){
    if(!ready)return;
    ctx.setTransform(3,0,0,3,0,0);
    ctx.fillStyle='#303030';ctx.fillRect(0,0,600,180);
    ctx.translate(0,30);
    ctx.fillStyle='#ffffff12';
    for(let i=0;i<600;i+=40)ctx.fillRect(i,-30,1,180);
    for(let i=0;i<=120;i+=40)ctx.fillRect(0,i,600,1);
    function rail(tile,x,y,flip=false){
      ctx.save();ctx.translate(x*40+20,y*40+20);
      if(flip)ctx.rotate(Math.PI);
      const pad=tile?3:0;
      const cell=cells.get(x+','+y);
      ctx.drawImage(cell?(cell.active?reserved:planned):atlas,tile*200+20-pad*4,160-pad*4,160+8*pad,160+8*pad,-20-pad,-20-pad,40+pad*2,40+pad*2);
      ctx.restore();
    }
    // Tint the individual track markings without bridging tile boundaries.
    const legs={A1:[[3,0],[4,0],[5,1]],A2:[[3,1],[4,1],[5,1]],C1:[[9,1],[10,1],[11,1]],C2:[[9,1],[10,2],[11,2]]};
    const cells=new Map(),pending=new Set();
    state.plans.forEach((path,i)=>path.slice(1).forEach((to,j)=>{
      const end=to==='B1'?path[j]:to;
      for(const xy of legs[end]){
        // A planned leg cannot turn a switch before its lock is granted.
        if(xy[0]===5 && state.thrown.includes(20)!==(end==='A1')){pending.add(end);continue}
        if(xy[0]===9 && state.thrown.includes(25)!==(end==='C2')){pending.add(end);continue}
        const key=xy.join(',');
        cells.set(key,{xy,active:cells.get(key)?.active || (i===state.owner && path[j]===state.paths[i][0])});
      }
    }));
    for(const [x,y] of [[3,0],[3,1],[4,1],[10,1],[11,1],[11,2]])rail(0,x,y);
    rail(3,4,0,true);rail(3,10,2);
    rail(state.thrown.includes(20)?8:7,5,1,true);
    rail(state.thrown.includes(25)?8:7,9,1);
    for(const end of pending){
      const a=end.startsWith('A'),x=a?220:380;
      if(lock===(a?20:25))continue;
      ctx.save();ctx.strokeStyle='#008000';ctx.lineWidth=3;ctx.setLineDash([4,3]);
      ctx.beginPath();ctx.moveTo(x,60);ctx.lineTo(x+(a?-20:20),end==='A1'?40:end==='C2'?80:60);ctx.stroke();ctx.restore();
    }
    if(state.message===15){
      ctx.fillStyle='#ffcb73';ctx.font='bold 20px system-ui';ctx.textAlign='center';
      ctx.fillText('B1 → C1',450,28);
    }
    function label(text,x,y,color='#fff'){
      ctx.font='bold 17px system-ui';ctx.textAlign='center';
      const w=ctx.measureText(text).width+10;
      ctx.fillStyle='#141414';ctx.fillRect(x-w/2,y-17,w,22);
      ctx.fillStyle=color;ctx.fillText(text,x,y);
    }
    label('#20',220,30,lock===20?'#ffbf57':'#fff');
    label('#25',380,30,lock===25?'#ffbf57':'#fff');
    const target=state.owner===null?null:state.paths[state.owner][1];
    const markers=[];
    for(const [name,[x,y]] of Object.entries(blocks)){
      const preview=name===target;
      const owner=preview?state.owner:state.paths.findIndex(path=>path[0]===name);
      // The three-cell block is an overlay above three straight track tiles.
      for(let n=0;n<3;n++)rail(0,x+n,y);
      ctx.drawImage(atlas,owner<0?320:1120,720,480,160,x*40,y*40,120,40);
      if(owner>=0){
        const cx=x*40+60,cy=y*40+20;
        if(preview){
          ctx.fillStyle='#8a5a00';
          ctx.fillRect(cx-54,cy-9,108,18);
          markers.push(`<rect class="td-target" x="${cx-56}" y="${cy+19}" width="112" height="22" fill="none" stroke="#ffb000" stroke-width="2"/>`);
        }
        const img=images[owner+1],scale=Math.min(80/img.naturalWidth,20/img.naturalHeight);
        const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
        ctx.drawImage(img,cx-w/2,cy-h/2,w,h);
        // Keep the last heading at rest. The manual escape to C1 has no lease.
        const left=owner===1 && mode===2 && (state.message<=14 || state.message>=18);
        const moving=owner===state.owner || (owner===1 && state.message===15);
        markers.push(`<path class="${moving?'td-moving':'td-stopped'}" data-block="${name}"
          transform="translate(${cx+(left?-50:50)} ${cy+30}) scale(${left?-1:1} 1)" d="M3 0 L-3 -4 V4 Z"/>`);
      }
      label(name+(owner>=0?' · '+names[owner].split(' ')[1]:''),x*40+60,y*40+(name==='A2' || name==='C2' ? 56 : -2));
    }
    box.querySelector('.td-board svg').innerHTML=markers.join('');
  }
  function stop(){
    clearInterval(timer);timer=null;
    play.dataset.running='false';play.textContent='▶ '+t.controls[2];
  }
  function render(){
    const frames=scenarios[mode],state=frames[index],{paths,owner}=state;
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
    back.disabled=index===0;next.disabled=index===frames.length-1;
    if(next.disabled || state.message===13)stop();
    box.querySelector('.td-note').classList.toggle('td-alert',state.message===13);
    const leg=paths[owner]?.slice(0,2);
    const lock=leg?(leg.some(b=>b.startsWith('A'))?20:25):null;
    const routes=state.plans.map((path,i)=>path.length?names[i]+' · '+path.join(' → '):'').filter(Boolean).join('     /     ');
    box.querySelector('.td-paths').textContent=routes.replace('     /     ','\n');
    canvas.setAttribute('aria-label',t.map+' · '+routes+(leg?' · '+targetText+' '+leg[1]:''));
    box.querySelector('.td-note').textContent=(index+1)+' / '+frames.length+' · '+t.steps[state.message];
    fields[0].textContent=leg?names[owner]+' · '+leg.join(' → '):'—';
    fields[1].textContent=lock?'#'+lock+' · '+names[owner]+' · '+(state.thrown.includes(lock)?'Thrown':'Closed'):'—';
    fields[2].textContent=state.wait.map(([i,r])=>names[i]+' · '+t.reasons[r]).join('\n')||t.clear;
    fields[2].classList.toggle('td-wait',!!state.wait.length);
    draw(state,lock);
  }
  modes.forEach((b,i)=>b.onclick=()=>{stop();mode=i;index=0;render()});
  back.onclick=()=>{stop();index--;render()};
  next.onclick=()=>{stop();index++;render()};
  reset.onclick=()=>{stop();index=0;render()};
  play.onclick=()=>{
    if(timer){stop();return}
    if(next.disabled)index=0;
    render();play.dataset.running='true';play.textContent='Ⅱ '+t.controls[3];
    timer=setInterval(()=>{
      if(!box.isConnected || document.hidden || !box.getClientRects().length){stop();return}
      index++;render();
    },5500);
  };
  stop();render();
  Promise.all(images.map(img=>img.decode())).then(()=>{planned=tint('#008000');reserved=tint('#00FF00');ready=true;render()});
}

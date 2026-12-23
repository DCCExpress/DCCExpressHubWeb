// doksijelzo · local four-lamp signal #2, independent of the #5 setup tutorial.
function addSignalDemo(lang) {
  const t = {
    hu: {
      name:'Jelzőpróba', stop:'Megállj!', go:'Szabad csökkentett sebességgel', fallback:'Alapállapot', match:'Kiválasztva', skip:'Kimarad',
      sensor:'Érzékelő', turnout:'Váltó',
      hint:'Kattints egy váltóra vagy érzékelőre. Az érzékelő állapotai sorban OFF → ON → N/A (ismeretlen) → OFF.',
      green:'Szabad a megengedett legnagyobb sebességgel', free:'Mindkét váltó egyenesen áll. A Green kép az első és a negyedik lámpát kapcsolja be.',
      blocked:'Foglalt szakasz', unknown:'Nincs visszajelzés',
      other:'A háromutas váltó kitérőben áll. A Yellow kép két sárga fényt mutat.',
    },
    en: {
      name:'Signal demo', stop:'Stop', go:'Proceed at reduced speed', fallback:'Default', match:'Selected', skip:'Skipped',
      sensor:'Sensor', turnout:'Turnout',
      hint:'Click a turnout or sensor. Each sensor cycles through OFF → ON → N/A (unknown) → OFF.',
      green:'Proceed at maximum permitted speed', free:'Both turnouts are straight. Green lights lamps 1 and 4.',
      blocked:'Occupied section', unknown:'No feedback',
      other:'The three-way turnout is diverging. Yellow lights two yellow lamps.',
    },
    de: {
      name:'Signalprobe', stop:'Halt', go:'Fahrt mit reduzierter Geschwindigkeit', fallback:'Grundstellung', match:'Gewählt', skip:'Übersprungen',
      sensor:'Melder', turnout:'Weiche',
      hint:'Klicke auf eine Weiche oder einen Melder. Die Melder wechseln zwischen OFF → ON → N/A (unbekannt) → OFF.',
      green:'Fahrt mit zulässiger Höchstgeschwindigkeit', free:'Beide Weichen stehen gerade. Green schaltet die Lampen 1 und 4 ein.',
      blocked:'Abschnitt belegt', unknown:'Keine Rückmeldung',
      other:'Die Dreiwegweiche steht auf Abzweig. Yellow zeigt zwei gelbe Lichter.',
    }
  }[lang];
  const section = document.getElementById('signals');
  const row = [...section.querySelectorAll('.subsection')].find(item => item.querySelector('h3').textContent.includes('B1') && item.querySelector('h3').textContent.includes('#2'));
  const link = document.createElement('a');
  link.href = '#' + row.id;
  link.textContent = t.name;
  section.querySelector('.loco-links').prepend(link);
  const box = document.createElement('div');
  box.className = 'signal-demo';
  const arms = ['Right','Straight','Left'];
  const routes = arms.map((arm,i)=>({name:'A'+(i+1),arm,sensors:[1001+i,1004,1005],code:i===1?1:2}));
  const instructions = {
    hu:['Kattints az A2 blokkra, és helyezd rá a Bobót. A #2 vörösre vált. Kattints újra a mozdonyra, hogy levedd.', 'Állítsd át a #25 váltót. Most B2 felől az 5-ös jelző mutat két sárgát. Próbáld ki a #20–21 másik két állását is.', 'Foglald el a #1004 szakaszt. Figyeld meg, miért lesz mindkét jelző vörös.', 'Alaphelyzet', 'A #25 kitérőben áll. Az 5-ös jelző mindhárom útvonalon két sárgát mutat, ha az út szabad.'],
    en:['Click block A2 to place Bobó there. Signal #2 turns red. Click the locomotive again to remove it.', 'Switch #25. Signal #5 now shows two yellows from B2. Try the other two positions of #20–21 too.', 'Occupy section #1004. Check why both signals turn red.', 'Reset', 'Turnout #25 is diverging. Signal #5 shows two yellows for any of the three clear routes.'],
    de:['Klicke auf A2, um die Bobó dort abzustellen. Signal #2 zeigt Rot. Klicke erneut auf die Lok, um sie zu entfernen.', 'Stelle Weiche #25 um. Signal #5 zeigt jetzt von B2 aus zweimal Gelb. Probiere auch die anderen beiden Stellungen von #20–21.', 'Belege Abschnitt #1004. Prüfe, warum beide Signale Rot zeigen.', 'Zurücksetzen', 'Weiche #25 steht auf Abzweig. Signal #5 zeigt für jeden der drei freien Fahrwege zweimal Gelb.']
  }[lang];
  const statuses = ['OFF','ON','N/A'];
  let branch, thrown, sensors;
  const buttons = [1001,1002,1003,1004,1005].map((id,i)=>
    `<button type="button" class="sd-sensor" data-id="${id}"><b>${i<3?'A'+(i+1)+' · ':''}#${id}</b> <span></span></button>`).join('');
  box.innerHTML=`
    <ol>${instructions.slice(0,3).map(text=>'<li>'+text+'</li>').join('')}</ol>
    ${[2,5].map(address=>`<div class="sd-result" data-signal="${address}">

      <span class="sd-head" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <strong></strong><code></code>
    </div>`).join('')}
    <div class="sd-board">
      <canvas width="1560" height="600" role="img" aria-label="B1 (#2) / B2 (#5) → A1 / A2 / A3"></canvas>
      ${buttons}
      <button type="button" class="sd-three">#20–21 <b></b></button>
      <button type="button" class="sd-single">#25 <b></b></button>
    </div>
    <div class="sd-hint">${t.hint}</div>
    <div class="sd-controls"><strong></strong><button type="button">↺ ${instructions[3]}</button></div>
    <div class="sd-rules"></div>
    <output aria-live="polite"></output>`;
  row.append(box);
  const el = s=>box.querySelector(s);
  const all = s=>[...box.querySelectorAll(s)];
  const reset=el('.sd-controls button');
  const turn = el('.sd-three'), single = el('.sd-single');
  // doksijelzo: grid cells rendered from Hub TrackElement.draw() at 4x resolution.
  const canvas=el('canvas'), ctx=canvas.getContext('2d');
  const tiles=new Image(), bobo=new Image();
  tiles.src='./docs/images/signal-tiles.png';
  bobo.src='./studio/bobo.png';
  addManualSignalDemo(section,lang,tiles,t,instructions[3]);
  Promise.all([tiles.decode(),bobo.decode()]).then(render);
  function paintBoard(code2,code5){
    if(!tiles.naturalWidth || !bobo.naturalWidth) return;
    ctx.setTransform(3,0,0,3,0,0);
    ctx.fillStyle='#303030';
    ctx.fillRect(0,0,520,200);
    ctx.fillStyle='#ffffff12';
    for(let i=0;i<520;i+=40)ctx.fillRect(i,0,1,200);
    for(let i=0;i<200;i+=40)ctx.fillRect(0,i,520,1);
    function rail(tile,x,y,id){
      // Keep the Hub's own markings. Allow diagonal rail edges to extend
      // beyond the tile corner without connecting the separate white dashes.
      const pad=tile>=1 && tile<=8 ? 3 : 0;
      const size=40+2*pad;
      ctx.drawImage(tiles,200*tile+20-4*pad,(sensors[id]===1?480:160)-4*pad,
        size*4,size*4,x*40-pad,y*40-pad,size,size);
    }
    function label(text,x,y){
      ctx.font='bold 14px system-ui';
      ctx.textAlign='center';
      ctx.fillStyle='#121212';
      const w=ctx.measureText(text).width+10;
      ctx.fillRect(x-w/2,y-14,w,19);
      ctx.fillStyle='white';
      ctx.fillText(text,x,y);
    }
    function block(name,x,y,id){
      for(let n=0;n<3;n++)rail(0,x+n,y,id);
      const full=sensors[id]===1;
      ctx.drawImage(tiles,full?1120:320,720,480,160,x*40,y*40,120,40);
      if(full)ctx.drawImage(bobo,x*40+35,y*40+10,50,19.5);
      label(name+(sensors[id]===2?' N/A':''),x*40+60,y*40+6);
    }
    for(let i=0;i<3;i++){
      block('A'+(i+1),0,1+i,1001+i);
      rail(0,3,1+i,1001+i);
      rail([1,0,2][i],4,1+i,1004);
    }
    rail(4+branch,5,2,1004);
    rail(0,6,2,1004);
    rail(thrown?8:7,7,2,1005);
    rail(0,8,2,1005);
    rail(3,8,3,1005);
    rail(0,9,2,1005);
    rail(0,9,3,1005);
    block('B1',10,2,0);
    block('B2',10,3,0);
    rail(9+code2,9,2);
    rail(9+code5,9,3);
    label('#5',380,165);
    label('#2',380,70);
    label('#20–21',220,54);
    label('#25',300,54);
    label('#1004',246,150);
    label('#1005',319,175);
  }
  canvas.onclick=e=>{
    const rect=canvas.getBoundingClientRect();
    const x=(e.clientX-rect.left)*520/rect.width,y=(e.clientY-rect.top)*200/rect.height;
    if(x<160 && y>=35 && y<160) change(()=>{
      const id=1001+Math.max(0,Math.floor(y/40)-1);
      sensors[id]=sensors[id]===1?0:1;
    });
    else if(x>=190 && x<240 && y>=34 && y<125) turn.click();
    else if(x>=280 && x<325 && y>=34 && y<125) single.click();
    else if(x>=160 && x<280 && y>=40 && y<165) all('.sd-sensor')[3].click();
    else if(x>=280 && x<360 && y>=90) all('.sd-sensor')[4].click();
  };
  function evaluate(address) {
    const rules = address===2 ? [routes[1],routes[2],routes[0]] : routes.map(r=>({...r,code:2}));
    const failures = rules.map(rule=>{
      const errors=[];
      if(rule.arm && rule.arm!==arms[branch]) errors.push('#20–21 '+rule.arm);
      if(rule.arm && thrown!==(address===5)) errors.push(address===5?'#25 Thrown':'#25 Closed');
      for(const id of rule.sensors) if(sensors[id]!==0) errors.push('#'+id+' OFF');
      return errors;
    });
    const winner=failures.findIndex(errors=>!errors.length);
    const selected=rules[winner];
    const code=selected?.code??0;
    const head=el('[data-signal="'+address+'"]');
    head.dataset.aspect=['red','green','yellow'][code];
    head.querySelector('strong').textContent='#'+address+' · '+[t.stop,t.green,t.go][code];
    head.querySelector('code').textContent='<A '+address+' '+code+'>';
    head.querySelectorAll('.sd-head i').forEach((lamp,i)=>{
      lamp.style.backgroundColor=code===1 && i===0?'#40c057':code===0 && i===2?'#fa5252':
        (code===2 && i===1 || code!==0 && i===3)?'#fab005':'#3e5062';
    });
    return {rules,failures,winner,selected,code};
  }
  function render(){
    const b1=evaluate(2), b2=evaluate(5);
    const {rules,failures,winner,selected,code}=thrown?b2:b1;
    box.dataset.aspect=['red','green','yellow'][code];
    el('.sd-controls strong').textContent=thrown?'B2 · #5 → '+routes[branch].name:'B1 · #2 → '+routes[branch].name;
    paintBoard(b1.code,b2.code);
    for(const sensor of all('.sd-sensor')){
      const id=sensor.dataset.id, state=sensors[id];
      sensor.dataset.state=state;
      sensor.querySelector('span').textContent=statuses[state];
      sensor.setAttribute('aria-label',t.sensor+' '+sensor.textContent+' '+(state===2?t.unknown:''));
    }
    turn.querySelector('b').textContent=arms[branch];
    single.querySelector('b').textContent=thrown?'Thrown':'Closed';
    for(const b of [turn,single]) b.setAttribute('aria-label',t.turnout+' '+b.textContent);
    el('.sd-rules').innerHTML=rules.map((r,i)=>{
      const skipped=winner>=0 && i>winner, active=i===winner;
      const label=active?'✓ '+t.match:skipped?'– '+t.skip:'× '+failures[i].join(' · ');
      return `<div class="${active?'sd-active':skipped?'sd-skip':''}"><b>${i+1}. ${r.name}</b><span>${label}</span><b>${['Red','Green','Yellow'][r.code]}</b></div>`;
    }).join('');
    const route=routes[branch];
    const invalid=route.sensors.filter(id=>sensors[id]);
    let reason;
    if(invalid.length) reason=invalid.map(id=>(sensors[id]===1?t.blocked:t.unknown)+' #'+id).join(' · ');
    else reason=thrown?instructions[4]:branch===1?t.free:t.other;
    el('output').textContent=(selected?.name??t.fallback)+' · '+reason;
  }
  function initial(){
    branch=1;
    thrown=false;
    sensors={1001:0,1002:0,1003:0,1004:0,1005:0};
    render();
  }
  function change(action){
    action();
    render();
  }
  for(const button of all('.sd-sensor')) button.onclick=()=>change(()=>{
    const id=button.dataset.id;
    sensors[id]=(sensors[id]+1)%3;
  });
  turn.onclick=()=>change(()=>{branch=(branch+1)%3;});
  single.onclick=()=>change(()=>{thrown=!thrown;});
  reset.onclick=initial;
  initial();
}

// Manual test with the same four-lamp configuration as the #5 setup example.
function addManualSignalDemo(section,lang,tiles,t,resetLabel){
  const host=section.querySelector('img[src$="sig-global.png"]').closest('.subsection');
  const [title,hint,choose,lamps,automation]={
    hu:['Kézi jelzőkezelés','Kattints az 5-ös jelzőre a sínen, majd válassz jelzésképet. Végül állítsd vissza vörösre.','Az 5-ös jelző jelzésképének kiválasztása','Világító lámpák felülről','Automatika kikapcsolva'],
    en:['Manual signal control','Click signal #5 on the track and select an aspect. Return it to red when you finish.','Select an aspect for signal #5','Lit lamps from the top','Automation disabled'],
    de:['Signal manuell stellen','Klicke im Gleisbild auf Signal #5 und wähle ein Signalbild. Stelle es zum Schluss wieder auf Rot.','Signalbild für Signal #5 wählen','Leuchtende Lampen von oben','Automatik aus']
  }[lang];
  const names=['Red','Green','Yellow'];
  const box=document.createElement('div');
  box.id='demo-manual-signal';
  box.className='signal-demo sm-demo';
  box.innerHTML=`
    <div class="sd-controls"><strong>${title}</strong><span>${automation}</span></div>
    <div class="sm-hint">${hint}</div>
    <div class="sm-map">
      <canvas width="1440" height="360" aria-hidden="true"></canvas>
      <button class="sm-trigger" type="button" aria-expanded="false" aria-controls="sm-options" aria-label="${choose}"></button>
      <div id="sm-options" role="group" aria-label="${choose}" hidden>
        ${names.map(name=>`<button type="button"><canvas width="160" height="160" aria-hidden="true"></canvas>${name}</button>`).join('')}
      </div>
    </div>
    <div class="sd-result" data-signal="5" aria-live="polite">
      <canvas width="160" height="160" aria-hidden="true"></canvas>
      <div><strong></strong><div class="sm-lamps"></div></div>
    </div>
    <div class="sd-controls"><code></code><button type="button">↺ ${resetLabel}</button></div>`;
  host.append(box);
  const el=q=>box.querySelector(q);
  const trigger=el('.sm-trigger'),menu=el('#sm-options'),options=[...menu.children];
  const board=el('.sm-map canvas'),ctx=board.getContext('2d');
  const result=el('.sd-result');
  function head(canvas,index){
    const g=canvas.getContext('2d');
    g.clearRect(0,0,160,160);
    g.save();g.translate(80,80);g.rotate(Math.PI/2);
    g.drawImage(tiles,1820+200*index,160,160,160,-80,-80,160,160);g.restore();
  }
  function select(index){
    ctx.fillStyle='#303030';ctx.fillRect(0,0,1440,360);
    ctx.fillStyle='#ffffff12';
    for(let i=0;i<1440;i+=160)ctx.fillRect(i,0,4,360);
    for(let i=60;i<360;i+=160)ctx.fillRect(0,i,1440,4);
    for(let i=0;i<9;i++)ctx.drawImage(tiles,20,160,160,160,i*160,60,160,160);
    ctx.drawImage(tiles,1820+200*index,160,160,160,640,60,160,160);
    ctx.font='bold 62px system-ui';ctx.textAlign='center';
    for(const [x,name] of [[0,'A3'],[960,'B2']]){
      ctx.drawImage(tiles,320,720,480,160,x,60,480,160);
      ctx.fillStyle='white';ctx.fillText(name,x+240,295);
    }
    ctx.fillStyle='#ffcb73';ctx.fillText('#5',720,295);
    head(result.querySelector('canvas'),index);
    result.dataset.aspect=names[index].toLowerCase();
    el('.sd-result strong').textContent=names[index]+' · '+[t.stop,t.green,t.go][index];
    el('.sm-lamps').textContent=lamps+' · '+['3','1 + 4','2 + 4'][index];
    el('code').textContent='<A 5 '+index+'>';
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  }
  function toggle(open,focus=false){
    menu.hidden=!open;
    trigger.setAttribute('aria-expanded',String(open));
    if(open)menu.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    else if(focus)trigger.focus({preventScroll:true});
  }
  trigger.onclick=()=>toggle(menu.hidden);
  options.forEach((b,i)=>b.onclick=()=>{select(i);toggle(false,true)});
  box.onkeydown=e=>{
    if(e.key==='Escape'&&!menu.hidden){e.preventDefault();toggle(false,true)}
  };
  box.onfocusout=e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))toggle(false)};
  box.onclick=e=>{if(!e.target.closest('.sm-trigger,#sm-options'))toggle(false)};
  el('.sd-controls button').onclick=()=>{toggle(false);select(0)};
  trigger.disabled=true;
  tiles.decode().then(()=>{
    options.forEach((b,i)=>head(b.querySelector('canvas'),i));
    select(0);trigger.disabled=false;
  });
}

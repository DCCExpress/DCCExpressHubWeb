// Isolated teaching model. Distances are in mm from the entry detector.
function addBrakeDemo(lang) {
  const t = {
    hu: {
      cases: ['400 mm', '600 mm', 'Túlfutás', 'Rövid blokk'],
      fields: ['Blokkhossz', 'Szerelvényhossz', 'Belépési sebesség', 'Betanult fékút', 'Összes tartalék', 'Távolság', 'Tényleges fékút'],
      rule: 'Megállási hely', modes: ['Automatikus', 'Középen', 'Eleje a kijárattól', 'Vége a bejárattól'],
      position: 'Vonat eleje', entry: 'Belépés', target: 'Cél', command: 'Nullparancs', brake: 'Fékezés', hold: 'Sebességtartás',
      stop: 'Megállt', run: 'Lejátszás', pause: 'Szünet', step: 'Léptetés', reset: 'Elölről', time: 'A menet ideje',
      rear: 'Hátul', front: 'Elöl', over: 'Túlfutás', short: 'Korai megállás', hit: 'Célon', minimum: 'Szükséges blokkhossz',
      space: 'A megállási hely nem biztosít elég helyet. A szükséges tartalék végenként',
      far: 'Azonnali nullparanccsal is túl hosszú a betanult fékút. Válassz távolabbi célt vagy rövidebb fékutat.',
      risk: 'A szerelvény a biztonsági tartalékba ér.', outside: 'A szerelvény kilóg a blokkból.',
      bad: 'A menet nem indítható.', plan: 'Tervezett idő a belépéstől a nullparancsig', drawing: 'Bobó és egy kocsi a B1 blokkban',
      note: 'Próbáld a tényleges fékutat 10 mm-rel növelni. A parancs helye változatlan marad.'
    },
    en: {
      cases: ['400 mm', '600 mm', 'Overshoot', 'Short block'],
      fields: ['Block length', 'Train length', 'Entry speed', 'Calibrated stop', 'Total margin', 'Distance', 'Actual braking distance'],
      rule: 'Stop position', modes: ['Automatic', 'Centred', 'Front from exit', 'Rear from entry'],
      position: 'Train front', entry: 'Entry', target: 'Target', command: 'Zero speed command', brake: 'Braking', hold: 'Cruising',
      stop: 'Stopped', run: 'Play', pause: 'Pause', step: 'Step', reset: 'Restart', time: 'Time into run',
      rear: 'Rear', front: 'Front', over: 'Overshoot', short: 'Stopped short', hit: 'On target', minimum: 'Minimum block length',
      space: 'The stop leaves too little room. Required clearance at each end',
      far: 'Even an immediate stop command would be too late. Choose a farther target or a shorter braking distance.',
      risk: 'The train encroaches on the safety margin.', outside: 'The train extends outside the block.',
      bad: 'Cannot start.', plan: 'Planned time from entry to the zero speed command', drawing: 'Bobó and a car at block B1',
      note: 'Try increasing the actual braking distance by 10 mm. The command point stays the same.'
    },
    de: {
      cases: ['400 mm', '600 mm', 'Zu weit', 'Kurzer Block'],
      fields: ['Blocklänge', 'Zuglänge', 'Einfahrtempo', 'Erlernter Bremsweg', 'Gesamtreserve', 'Abstand', 'Tatsächlicher Bremsweg'],
      rule: 'Halteposition', modes: ['Automatisch', 'Mittig', 'Spitze ab Ausfahrt', 'Zugende ab Einfahrt'],
      position: 'Zugspitze', entry: 'Einfahrt', target: 'Ziel', command: 'Fahrstufe null', brake: 'Bremsen', hold: 'Reisetempo',
      stop: 'Halt', run: 'Start', pause: 'Pause', step: 'Schritt', reset: 'Zum Anfang', time: 'Fahrzeit',
      rear: 'Hinten', front: 'Vorn', over: 'Zu weit', short: 'Zu früh', hit: 'Am Ziel', minimum: 'Erforderliche Blocklänge',
      space: 'Am Haltepunkt bleibt zu wenig Platz. Erforderliche Reserve je Ende',
      far: 'Auch bei sofortigem Haltbefehl ist der erlernte Bremsweg zu lang. Wähle ein weiter entferntes Ziel oder einen kürzeren Bremsweg.',
      risk: 'Der Zug reicht in die Sicherheitsreserve hinein.', outside: 'Der Zug ragt aus dem Block heraus.',
      bad: 'Start nicht möglich.', plan: 'Geplante Zeit von der Einfahrt bis zum Befehl für Fahrstufe null', drawing: 'Bobó mit Wagen am Block B1',
      note: 'Verlängere den tatsächlichen Bremsweg um 10 mm. Der Ort des Befehls bleibt gleich.'
    }
  }[lang];
  const box = document.createElement('div');
  box.className = 'brake-demo';
  const ranges = [[300,900,10],[200,600,10],[30,150,5],[20,600,5],[0,100,2],[0,400,1],[10,650,5]];
  const field = (i) => {
    const [min,max,step] = ranges[i];
    return `<label class="br-field">${t.fields[i]}<strong></strong>
      <input type="range" min="${min}" max="${max}" step="${step}" data-field="${i}" aria-label="${t.fields[i]}"></label>`;
  };
  box.innerHTML = `
    <div class="br-cases">${t.cases.map(label=>'<button type="button">'+label+'</button>').join('')}</div>
    <div class="br-stats"><strong></strong><span></span><span></span></div>
    <svg viewBox="0 0 760 194" aria-label="${t.drawing}" role="img">
      <rect class="br-zone" y="41" height="103" rx="6" fill="#203f54"/>
      <path class="br-ends" stroke="#a3bdcf" stroke-width="2" stroke-dasharray="6 5"/>
      <text class="br-id" y="29" text-anchor="middle" fill="#deefff"></text>
      <path d="M0 119H760" stroke="#61798c" stroke-width="14" stroke-dasharray="3 7"/>
      <path d="M0 116H760" stroke="#c6d6e5" stroke-width="5"/>
      <path class="br-hold" stroke="#7edaff" stroke-width="6"/>
      <path class="br-brake" stroke="#ffb951" stroke-width="6"/>
      <g class="br-train">
        <image href="./studio/vagon.png" x="-330" y="-36" width="224" height="36" preserveAspectRatio="xMidYMax meet"/>
        <image href="./studio/bobo.png" x="-106" y="-42" width="106" height="42" preserveAspectRatio="xMidYMax meet"/>
      </g>
      <path class="br-size" stroke-width="6"/>
      <path class="br-marker" fill="#7edaff" d="M-8 39H8L0 51Z M-1 48H1V142H-1Z"/>
      <path class="br-target" fill="#ffb951" d="M-8 39H8L0 51Z M-1 48H1V142H-1Z"/>
      <path class="br-error" stroke="#ff8492" stroke-width="8"/>
      <text class="br-entry" y="177" fill="#abc7da" text-anchor="middle"></text>
      <text class="br-distance" y="177" fill="#ffcb7b" text-anchor="end"></text>
    </svg>
    <div class="br-key"><span></span><span></span></div>
    <input class="br-time" type="range" min="0" max="1000" value="0" aria-label="${t.time}">
    <div class="br-controls"><button type="button"></button><button type="button">↦ ${t.step}</button><button type="button">↺ ${t.reset}</button></div>
    <output aria-live="polite"></output>
    <div class="br-fields">
      ${field(0)}${field(1)}${field(2)}${field(3)}${field(4)}
      <label class="br-field">${t.rule}<select>${t.modes.map((mode,i)=>'<option value="'+i+'">'+mode+'</option>').join('')}</select></label>
      ${field(5)}${field(6)}
    </div>
    <div class="br-note">${t.note}</div>`;
  document.querySelector('#stopping .subsection').append(box);
  const el = selector => box.querySelector(selector);
  const fields = [...box.querySelectorAll('[data-field]')];
  const mode = el('select'), slider = el('.br-time');
  const [play,step,reset] = box.querySelectorAll('.br-controls button');
  const presets = [...box.querySelectorAll('.br-cases button')];
  const num = new Intl.NumberFormat(lang,{minimumFractionDigits:2,maximumFractionDigits:2});
  const seconds = value => num.format(value)+' s';
  const mm = value => Math.round(value)+' mm';
  const attr = (selector, values) => {
    const node = el(selector);
    for(const [key,value] of Object.entries(values)) node.setAttribute(key,value);
  };
  let frame=0, last=0, time=0, plan;
  function pause() {
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='▶ '+t.run;
  }
  function calculate() {
    pause();
    const [length,train,speed,base,margin,offset,actual] = fields.map(input=>input.valueAsNumber);
    fields.forEach((input,i)=>{
      input.previousElementSibling.textContent=input.value+(i===2?' mm/s':' mm');
    });
    fields[5].closest('label').hidden = mode.selectedIndex < 2;
    // PrecisionStopPlanner and PrecisionBrakingProfile.PlanHold, with a matching example profile.
    const target=[length-margin/2,(length+train)/2,length-offset,train+offset][mode.selectedIndex];
    const command=target-base;
    const fault=train+margin>length ? t.minimum+' · '+mm(train+margin)
      : target-train<margin/2 || length-target<margin/2 ? t.space+' · '+mm(margin/2)
      : command<0 ? t.far : '';
    const hold=Math.max(0,command)/speed;
    const duration=hold+2*actual/speed;
    const scale=690/(train+Math.max(length,target,fault?0:command+actual));
    const x=distance=>35+(train+distance)*scale;
    plan={speed,actual,train,margin,length,target,command,hold,duration,scale,x,fault};
    time=0;
    for(const control of [play,step,slider]) control.disabled=!!fault;
    attr('.br-zone',{x:x(0),width:length*scale});
    attr('.br-ends',{d:'M'+x(0)+' 33V146M'+x(length)+' 33V146'});
    attr('.br-id',{x:(x(0)+x(length))/2});
    el('.br-id').textContent='B1 · '+mm(length);
    attr('.br-entry',{x:Math.min(400,x(0))});
    el('.br-entry').textContent=t.entry;
    attr('.br-distance',{x:737});
    attr('.br-target',{transform:'translate('+x(target)+' 0)'});
    attr('.br-marker',{transform:'translate('+x(command)+' 0)',visibility:fault?'hidden':'visible'});
    attr('.br-hold',{d:fault?'':'M'+x(0)+' 44H'+x(command)});
    attr('.br-brake',{d:fault?'':'M'+x(command)+' 44H'+x(target)});
    el('.br-key span:first-child').textContent=t.command+' · '+(fault?'—':mm(command));
    el('.br-key span:last-child').textContent=t.target+' · '+mm(target);
    plan.formula=t.plan+' · ('+target+' − '+base+') mm ÷ '+speed+' mm/s = '+seconds(hold);
    draw();
  }
  function draw() {
    const {speed,actual,train,margin,length,target,command,hold,duration,scale,x,fault}=plan;
    const stopped=time>=duration;
    const braking=time>=hold;
    // The real profile predicts distance, not a velocity curve. Use uniform deceleration for illustration.
    const u=Math.max(0,Math.min(1,(time-hold)/(duration-hold)));
    const front=fault ? target : braking ? command+actual*u*(2-u) : speed*time;
    el('.br-distance').textContent=t.position+' · '+mm(front);
    const rear=front-train, gap=length-front, error=front-target;
    const warning=!!fault || (stopped && Math.min(rear,gap)<margin/2);
    slider.value=Math.round(1000*time/duration);
    el('.br-stats strong').textContent=fault?t.bad:stopped?t.stop:braking?t.brake:t.hold;
    el('.br-stats span:first-of-type').textContent=fault?'—':seconds(time);
    el('.br-stats span:last-child').textContent=fault?'—':Math.round(speed*(1-u))+' mm/s';
    attr('.br-train',{transform:'translate('+x(front)+' 114) scale('+(scale*train/330)+')'});
    attr('.br-size',{d:'M'+x(rear)+' 136H'+x(front),stroke:warning?'#ff8492':'#70e1c2'});
    attr('.br-error',{d:!fault && stopped && error?'M'+x(target)+' 148H'+x(front):''});
    box.classList.toggle('br-warning',warning);
    const result=error>0?t.over:error<0?t.short:t.hit;
    const danger=Math.min(rear,gap)<0?t.outside:warning?t.risk:'';
    const message=fault || (stopped
      ? [result+(error?' · '+mm(Math.abs(error)):''),t.rear+' '+mm(rear),t.front+' '+mm(gap),danger].filter(Boolean).join('  ·  ')
      : plan.formula);
    if(el('output').textContent!==message) el('output').textContent=message;
  }
  function tick(now) {
    if(!box.isConnected || document.hidden) return pause();
    time=Math.min(plan.duration,time+Math.min(80,now-last)/1000);
    last=now;
    draw();
    if(time>=plan.duration) pause();
    else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame) return pause();
    if(time>=plan.duration) time=0;
    last=performance.now();
    play.textContent='Ⅱ '+t.pause;
    frame=requestAnimationFrame(tick);
  };
  step.onclick=()=>{
    pause();
    time=[plan.hold,plan.duration].find(value=>value>time)??0;
    draw();
  };
  reset.onclick=()=>{ pause(); time=0; draw(); };
  slider.oninput=()=>{ pause(); time=slider.valueAsNumber/1000*plan.duration; draw(); };
  function edit() {
    presets.forEach(button=>button.setAttribute('aria-pressed','false'));
    calculate();
  }
  fields.forEach(input=>input.oninput=edit);
  mode.onchange=edit;
  presets.forEach((button,i)=>{
    button.onclick=()=>{
      const values=[[400,360,60,155,10,20,155],[600,360,60,155,10,20,155],
        [400,360,60,155,10,20,170],[340,360,60,155,10,20,155]][i];
      fields.forEach((input,n)=>input.value=values[n]);
      mode.selectedIndex=0;
      presets.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      calculate();
    };
  });
  presets[0].click();
}

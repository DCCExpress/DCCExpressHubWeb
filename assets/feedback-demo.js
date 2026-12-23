// Standalone comparison of ideal detector signals. No Hub or hardware connection.
function addFeedbackExample(lang) {
  const labels = {
    hu: {
      power: 'A kocsi is vesz fel áramot', magnet: 'Mágnes', reed: 'Reed relé', occupancy: 'Foglaltság',
      play: 'Lejátszás', pause: 'Szünet', reset: 'Elölről', step: 'Léptetés', scrub: 'A vonat helyzete',
      scene: 'A Bobó egy kocsit húz át a B1 blokkon. A mágnes a mozdony alatt van.',
      before: 'Az első áramfelvételi pont még B1 előtt van. Mindkét jel OFF.',
      entry: 'A mozdony első áramfelvételi pontja elérte B1-et. A mágnes még a reed relé előtt van.',
      pulse: 'A mágnes a reed relé fölött van. Mindkét jel ON. Ha itt megállsz, a reed relé zárva marad.',
      passed: 'A mágnes elhaladt. A reed relé már OFF, de a mozdony még foglalja B1-et.',
      hidden: 'B1 már OFF, pedig a kocsi még bent van. Kapcsold be a kocsi áramfelvételét, és figyeld a felső jelet!',
      visible: 'A mozdony már nem vesz fel áramot B1-ből. A kocsi áramfelvétele még ON állapotban tartja B1-et.',
      clear: 'Az utolsó érzékelhető tengely is elhagyta B1-et. Mindkét jel OFF.'
    },
    en: {
      power: 'The car also draws current', magnet: 'Magnet', reed: 'Reed contact', occupancy: 'Occupancy',
      play: 'Play', pause: 'Pause', reset: 'Restart', step: 'Step', scrub: 'Train position',
      scene: 'Bobó pulls a car through B1. The magnet sits under the locomotive.',
      before: 'The first pickup is still outside B1. Both signals are OFF.',
      entry: 'The first pickup has entered B1. The magnet has not yet reached the reed contact.',
      pulse: 'The magnet is over the reed contact. Both signals are ON. Stop here and the contact stays closed.',
      passed: 'The magnet has passed. The reed contact is OFF while the locomotive still occupies B1.',
      hidden: 'B1 reports OFF while the car is still inside. Switch on current draw for the car and watch the upper trace.',
      visible: 'The locomotive no longer draws current in B1. The car still draws current and keeps B1 ON.',
      clear: 'The last detectable axle has left B1. Both signals are OFF.'
    },
    de: {
      power: 'Auch der Wagen nimmt Strom auf', magnet: 'Magnet', reed: 'Reedkontakt', occupancy: 'Belegung',
      play: 'Start', pause: 'Pause', reset: 'Zum Anfang', step: 'Schritt', scrub: 'Zugposition',
      scene: 'Die Bobó zieht einen Wagen durch B1. Der Magnet sitzt unter der Lok.',
      before: 'Die erste Stromabnahme liegt noch vor B1. Beide Signale sind OFF.',
      entry: 'Die erste Stromabnahme hat B1 erreicht. Der Magnet ist noch vor dem Reedkontakt.',
      pulse: 'Der Magnet befindet sich über dem Reedkontakt. Beide Signale sind ON. Beim Halt hier bleibt der Kontakt geschlossen.',
      passed: 'Der Magnet ist vorbei. Der Reedkontakt ist OFF, während die Lok B1 noch belegt.',
      hidden: 'B1 meldet OFF, obwohl der Wagen noch im Block steht. Schalte die Stromaufnahme des Wagens ein und beobachte die obere Kurve.',
      visible: 'Die Lok nimmt in B1 keinen Strom mehr auf. Der Wagen nimmt noch Strom auf und hält B1 auf ON.',
      clear: 'Die letzte erfassbare Achse hat B1 verlassen. Beide Signale sind OFF.'
    }
  }[lang];
  const box = document.createElement('div');
  box.className = 'feedback-demo';
  const traces = [labels.occupancy, labels.reed].map(name => `
    <div class="detector-row">
      <span>${name}</span><b>OFF</b>
      <svg viewBox="0 0 540 36" preserveAspectRatio="none" aria-hidden="true">
        <path class="wave" fill="none" stroke="currentColor" stroke-width="3"/>
        <path class="cursor" d="M0 0V36" stroke="white" stroke-width="3"/>
      </svg>
    </div>`).join('');
  box.innerHTML = `
    <label><input type="checkbox"> ${labels.power}</label>
    <svg class="sensor-track" viewBox="-76 0 912 194" role="img" aria-label="${labels.scene}">
      <rect class="zone" x="273" y="40" width="214" height="106" rx="8"/>
      <path d="M273 18V149M487 18V149" stroke="#88adc7" stroke-width="2" stroke-dasharray="5 5"/>
      <path d="M283 18H338M422 18H477" stroke="#88adc7" stroke-width="2"/>
      <text x="380" y="25" fill="#e1efff">B1</text>
      <path d="M-76 112H836" stroke="#64788c" stroke-width="14" stroke-dasharray="3 7"/>
      <path d="M-76 109H836" stroke="#c6d6e5" stroke-width="5"/>
      <path class="section-rail" d="M273 109H487" stroke-width="6"/>
      <g class="train">
        <image href="./studio/vagon.png" x="-330" y="71" width="224" height="36" preserveAspectRatio="xMidYMax meet"/>
        <image href="./studio/bobo.png" x="-106" y="65" width="106" height="42" preserveAspectRatio="xMidYMax meet"/>
        <path d="M-52 59V65M-52 111V119" stroke="#ffbf59" stroke-width="3"/>
        <rect x="-61" y="112" width="18" height="8" rx="2" fill="#ffbf59"/>
        <text x="-52" y="54" fill="#ffca77">${labels.magnet}</text>
      </g>
      <rect class="contact" x="365" y="125" width="30" height="12" rx="6" stroke="#ffc669" stroke-width="2"/>
      <path d="M380 140V156" stroke="#ffc669" stroke-width="2"/>
      <text x="380" y="182" fill="#ffc669">${labels.reed}</text>
    </svg>
    ${traces}
    <input type="range" min="260" max="824" value="260" aria-label="${labels.scrub}">
    <div class="sensor-actions"><button type="button"></button><button type="button">↦ ${labels.step}</button><button type="button">↺ ${labels.reset}</button></div>
    <output aria-live="polite"></output>`;
  document.querySelector('#feedback .subsection').append(box);
  const find = selector => box.querySelector(selector);
  const car = find('[type=checkbox]');
  const slider = find('[type=range]');
  const [play, step, reset] = box.querySelectorAll('button');
  const [block, reed] = box.querySelectorAll('.detector-row');
  const info = find('output');
  const min = Number(slider.min), max = Number(slider.max);
  const start = 273, end = 487, magnet = 52, contact = 380;
  const pulseStart = contact + magnet - 10, pulseEnd = contact + magnet + 10;
  const entry = start + 14, engineExit = end + 94, carExit = end + 309;
  const stops = [entry, contact + magnet, pulseEnd + 22, engineExit + 65, max];
  let frame = 0, last = 0, position = min;
  function trace(row, from, until) {
    const on = position >= from && position < until;
    const px = x => 540 * (x - min) / (max - min);
    row.classList.toggle('on', on);
    row.querySelector('b').textContent = on ? 'ON' : 'OFF';
    row.querySelector('.wave').setAttribute('d', 'M0 29H'+px(from)+'V7H'+px(until)+'V29H540');
    row.querySelector('.cursor').setAttribute('transform', 'translate('+px(position)+' 0)');
    return on;
  }
  function draw() {
    slider.value = Math.round(position);
    find('.train').setAttribute('transform', 'translate('+position+' 0)');
    const occupied = trace(block, entry, car.checked ? carExit : engineExit);
    const pulse = trace(reed, pulseStart, pulseEnd);
    find('.zone').setAttribute('fill', occupied ? '#19534e' : '#20394e');
    find('.section-rail').setAttribute('stroke', occupied ? '#7ef5ca' : '#88adc7');
    find('.contact').setAttribute('fill', pulse ? '#ffbf59' : '#142331');
    const key = position < entry ? 'before' : position < pulseStart ? 'entry' : pulse ? 'pulse'
      : position < engineExit ? 'passed' : position < carExit ? (car.checked ? 'visible' : 'hidden') : 'clear';
    if (info.textContent !== labels[key]) info.textContent = labels[key];
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = '▶ ' + labels.play;
  }
  function tick(now) {
    if (!box.isConnected || document.hidden) return pause();
    position = Math.min(max, position + Math.min(60, now - last) * 0.045);
    last = now;
    draw();
    if (position === max) pause();
    else frame = requestAnimationFrame(tick);
  }
  play.onclick = () => {
    if (frame) return pause();
    if (position === max) position = min;
    last = performance.now();
    play.textContent = 'Ⅱ ' + labels.pause;
    frame = requestAnimationFrame(tick);
  };
  step.onclick = () => { pause(); position = stops.find(x => x > position) ?? min; draw(); };
  reset.onclick = () => { pause(); position = min; draw(); };
  slider.oninput = () => { pause(); position = slider.valueAsNumber; draw(); };
  car.onchange = draw;
  pause();
  draw();
}

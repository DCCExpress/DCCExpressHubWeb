// Local teaching examples only. No connection to the Hub.
function addOrientationExamples(lang) {
  const section = document.getElementById('orientation');
  const rows = [...section.querySelectorAll('.subsection')];
  const step = n => rows.find(row => row.querySelector('h3').textContent.startsWith(n + '. '));
  const labels = {
    hu: ['Mozdony helyzete', 'Kézi menetirány', 'Pálya', 'Haladás', 'jobbra', 'balra', 'Indulás', 'A hurokban', 'Visszaérkezés', 'Az A vég vezet.', 'Az A vég hátul halad.'],
    en: ['Orientation', 'Manual direction', 'Track', 'Travel', 'right', 'left', 'Departure', 'In the loop', 'Return', 'The A end leads.', 'The A end trails.'],
    de: ['Ausrichtung', 'Manuelle Richtung', 'Gleis', 'Fahrt', 'rechts', 'links', 'Abfahrt', 'In der Schleife', 'Rückkehr', 'Das A-Ende fährt voraus.', 'Das A-Ende fährt hinten.']
  }[lang];
  const links = document.createElement('div');
  links.className = 'loco-links';
  for (const n of [1,3,5,7,8]) {
    const link = document.createElement('a');
    link.href = '#' + step(n).id;
    link.textContent = step(n).querySelector('h3').textContent;
    links.append(link);
  }
  rows[0].before(links);
  for (const img of section.querySelectorAll('figure img')) {
    img.style.maxWidth = Math.round(Number(img.getAttribute('width')) / 1.8) + 'px';
  }
  const source = document.createElement('a');
  source.href = 'https://www.digitrax.com/tsd/KB7/automatic-reversing-sections/';
  source.textContent = 'Digitrax · KB7 · Automatic Reversing Sections ↗';
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  rows.at(-1).append(source);

  function diagram(row, height) {
    const box = document.createElement('div');
    box.className = 'rail-example';
    box.innerHTML = `<svg viewBox="0 0 540 ${height}" aria-hidden="true">
      <g fill="#8fe7a5"><text x="20" y="30">${labels[2]}</text><path d="M92 20h82v-6l16 9-16 9v-6H92z"/></g>
      <g class="engine">
        <image href="./studio/bobo.png" x="-67" y="-56" width="134" height="52" preserveAspectRatio="xMidYMax meet"/>
        <circle cx="82" cy="-29" r="15" fill="#ffdb7d" stroke="#142331" stroke-width="2"/>
        <text x="82" y="-22" text-anchor="middle" fill="#142331">A</text>
      </g>
      <path class="travel" fill="#ffba65" d="M-49 -3h79v-7l19 10-19 10V3h-79z"/>
    </svg><output aria-live="polite"></output>`;
    row.append(box);
    return box;
  }
  // Mirror the side view horizontally and keep the A badge readable.
  function placeBobo(box, x, y, reversed, scale = 1) {
    const engine = box.querySelector('.engine');
    const end = reversed ? -82 : 82;
    engine.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + scale + ')');
    engine.querySelector('image').setAttribute('transform', reversed ? 'scale(-1 1)' : 'scale(1 1)');
    engine.querySelector('circle').setAttribute('cx', end);
    engine.querySelector('text').setAttribute('x', end);
  }
  function options(box, title, values, update) {
    const group = document.createElement('div');
    group.setAttribute('role','group');
    group.setAttribute('aria-label', title);
    if (values.length === 2) {
      const label = document.createElement('span');
      label.textContent = title;
      group.append(label);
    }
    const buttons = values.map((value,i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = value;
      button.setAttribute('aria-pressed', String(i === 0));
      button.onclick = () => {
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        update(i);
      };
      group.append(button);
      return button;
    });
    box.append(group);
  }
  const copy = {
    hu: ['Ki','Be','Kézi → DCC','Alaphelyzet','Bobó indul'],
    en: ['Off','On','Manual → DCC','Reset','Bobó moves'],
    de: ['Aus','Ein','Manuell → DCC','Zurücksetzen','Bobó fährt']
  }[lang];
  // One straight demo track, repeated from the Hub's rendered TrackStraight tile.
  const line = diagram(step(3), 166);
  const svg = line.querySelector('svg');
  svg.insertAdjacentHTML('afterbegin', `
    <defs>
      <pattern id="orientation-straight" x="10" y="68" width="40" height="40" patternUnits="userSpaceOnUse" viewBox="20 160 160 160">
        <image href="./docs/images/signal-tiles.png" width="2400" height="960"/>
      </pattern>
    </defs>
    <rect x="10" y="68" width="520" height="40" fill="url(#orientation-straight)"/>
    <text class="dcc" text-anchor="end" x="520" y="30" fill="#a1e5ff"></text>`);
  const warning = document.createElement('div');
  warning.setAttribute('role', 'status');
  warning.style.cssText = 'margin:1rem auto 0;max-width:640px;border-left:4px solid #ffca48;border-radius:8px;background:#392f14;color:#fff4ce;padding:12px 16px;line-height:1.5';
  const warningText = {
    hu: [
      'A Bobó most az A végével hátul indul, mert az Inverted megfordítja a dekódernek küldött parancsot.',
      'A Bobó most az A végével előre indul, mert az Inverted megfordítja a dekódernek küldött parancsot.',
      'Ha csak megfordítottad a mozdonyt a sínen, a Mozdony helyzete beállítást módosítsd. Az Inverted akkor kell, ha kikapcsolt állapotban a kézi Forward parancsra a mozdony úgy indul el, hogy a kijelölt A vége hátul halad.'
    ],
    en: [
      'The A end trails because Inverted reverses the command sent to the decoder.',
      'The A end leads because Inverted reverses the command sent to the decoder.',
      'If you turned the locomotive around on the track, change Orientation. Use Inverted if the marked A end trails when you press Forward with Inverted off.'
    ],
    de: [
      'Das A-Ende fährt hinten, weil Inverted den Fahrbefehl an den Decoder umkehrt.',
      'Das A-Ende fährt voraus, weil Inverted den Fahrbefehl an den Decoder umkehrt.',
      'Hast du die Lok auf dem Gleis umgedreht, ändere die Ausrichtung. Verwende Inverted, wenn das markierte A-Ende bei manuellem Forward und ausgeschaltetem Inverted hinten fährt.'
    ]
  }[lang];
  let reversed = 0, backing = 0, inverted = 0;
  function refresh() {
    // Fixed demo decoder: DCC Forward always drives toward the marked A end.
    const dccReverse = backing !== inverted;
    const command = dccReverse ? 'Reverse' : 'Forward';
    const left = Boolean(reversed) !== dccReverse;
    placeBobo(line, 270, 88, reversed);
    line.querySelector('.travel').setAttribute('transform', 'translate(270 127) scale(' + (left ? -1 : 1) + ' 1)');
    line.querySelector('.dcc').textContent = 'DCC · ' + command;
    const arrow = line.querySelector(".travel");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      arrow.getAnimations().forEach(a => a.cancel());
      arrow.animate([{translate:"0px"},{translate:(left ? "-105px" : "105px")}], {duration:850,easing:"ease-in-out",fill:"forwards"});
    }
    const out = line.querySelector('output');
    out.textContent = copy[4] + ' ' + labels[left ? 5 : 4] + ' · ' + labels[dccReverse ? 10 : 9];
    const dcc = document.createElement('div');
    dcc.style.color = '#a1e5ff';
    dcc.textContent = copy[2] + ' · ' + (backing ? 'Reverse' : 'Forward') + ' → ' + command;
    out.append(dcc);
    warning.hidden = !inverted;
    warning.replaceChildren();
    if (inverted) {
      const title = document.createElement('strong');
      title.style.color = '#ffdb78';
      title.textContent = '⚠ Inverted · ' + (backing ? 'Reverse' : 'Forward') + ' → DCC ' + command;
      warning.append(title, document.createElement('br'), warningText[backing], ' ', warningText[2]);
    }
  }
  options(line, labels[0], ['Normal','Reversed'], i => { reversed = i; refresh(); });
  options(line, labels[1], ['Forward','Reverse'], i => { backing = i; refresh(); });
  options(line, 'Inverted', copy.slice(0,2), i => { inverted = i; refresh(); });
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = '↺ ' + copy[3];
  reset.style.cssText = 'display:block;margin:1rem auto 0';
  reset.onclick = () => line.querySelectorAll('[role=group] button:first-of-type').forEach(button => button.click());
  line.append(reset, warning);
  refresh();

  const loop = diagram(step(7), 300);
  // Two Hub canvas renders of the same layout: diverging on departure, straight on return.
  loop.querySelector('svg').insertAdjacentHTML('afterbegin', `
    <defs><pattern id="loop-grid" patternUnits="userSpaceOnUse" width="30" height="30">
      <path d="M30 0H0V30" fill="none" stroke="#484848" stroke-width="1"/>
    </pattern></defs>
    <rect width="540" height="300" fill="#303030" rx="8"/>
    <rect width="540" height="300" fill="url(#loop-grid)" rx="8"/>
    <image class="loop-rails" href="./docs/images/loop-track.png" width="540" height="600"/>`);
  function showLoop(i) {
    const [x,y,angle] = [[72,225,0],[375,75,0],[72,225,180]][i];
    loop.querySelector('.loop-rails').setAttribute('y', i === 2 ? '-300' : '0');
    placeBobo(loop, x, y, i === 2, 0.68);
    loop.querySelector('.travel').setAttribute('transform', 'translate(' + x + ' ' + (y+33) + ') rotate(' + angle + ')');
    loop.querySelector('output').textContent = [labels[6] + ' · Normal', labels[7], labels[8] + ' · Reversed'][i] + ' · ' + labels[9];
  }
  options(loop, step(7).querySelector('h3').textContent, labels.slice(6,9), showLoop);
  showLoop(0);
}

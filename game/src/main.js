// The Second Look — spot the difference across four rich venues.
// Engine: scene state, timer/combo/hints/magnifier, markers, campaign tabs.
import { SCENES } from './scenes.js';
import { objectSVG } from './objects.js';
import { sfx } from './audio.js';

const $ = id => document.getElementById(id);
const stages = [$('stageL'), $('stageR')];
let sceneIdx = 0, found = new Set(), score = 0, combo = 1, hints = 3;
let timeLeft = 150, totalTime = 150, paused = false, over = false, zoom = false;
let stars = SCENES.map(() => 0);
const fmt = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;

function renderTabs() {
  $('tabs').innerHTML = SCENES.map((s, i) =>
    `<button class="tab ${i === sceneIdx ? 'active' : ''}" data-i="${i}"><img src="${s.img}" alt=""><span><b>${i + 1} ${s.name}</b><span>${'★'.repeat(stars[i])}${'☆'.repeat(3 - stars[i])} · 12 diffs · ${fmt(s.time)}</span></span></button>`).join('');
  document.querySelectorAll('.tab').forEach(t => t.onclick = () => { sfx.click(); loadScene(+t.dataset.i); });
}
function hud(msg) {
  const left = 12 - found.size;
  $('left').textContent = `${left} LEFT`;
  $('found').textContent = `${found.size} of 12 found`;
  $('score').textContent = `SCORE ${score.toLocaleString()}`;
  $('combo').textContent = `COMBO ×${combo}`;
  $('hints').textContent = `HINTS ${'◆'.repeat(hints)}${'◇'.repeat(3 - hints)}`;
  $('timer').textContent = `TIME ${fmt(timeLeft)}`;
  const bar = $('timerbar');
  bar.style.width = `${Math.max(0, timeLeft / totalTime * 100)}%`;
  bar.classList.toggle('low', timeLeft < 30);
  if (msg) $('msg').firstChild.textContent = msg + ' ';
}
function loadScene(i, keepScore) {
  sceneIdx = i; found = new Set(); combo = 1; hints = 3; over = false; paused = false;
  if (!keepScore) score = 0;
  const sc = SCENES[i];
  totalTime = timeLeft = sc.time;
  stages.forEach((stage, side) => {
    stage.innerHTML = `<img class="bg" src="${sc.img}" alt="${sc.name}">`;
    sc.diffs.forEach((d, di) => {
      const show = d.side === 'C' || (d.side === 'R') === (side === 1);
      if (!show) return;
      const el = document.createElement('div');
      el.className = d.y >= 70 ? 'obj low' : 'obj';
      el.style.cssText = `left:${d.x}%;top:${d.y}%;width:${d.size}px;height:${d.size}px`;
      el.innerHTML = objectSVG(d.type, side === 1 && d.color2 ? d.color2 : d.color);
      stage.appendChild(el);
    });
  });
  stages.forEach(stage=>{for(let k=0;k<26;k++){const sp=document.createElement('div');sp.className='sparkle';sp.style.left=((k*37+i*13)%96+2)+'%';sp.style.top=((k*53+i*29)%92+4)+'%';sp.style.animationDelay=(k*0.17)+'s';stage.appendChild(sp);}});
  renderTabs();
  hud(`${sc.name} — find all 12 differences.`);
}
function mark(di) {
  const d = SCENES[sceneIdx].diffs[di];
  stages.forEach(stage => {
    const m = document.createElement('div');
    m.className = 'marker';
    m.style.left = d.x + '%'; m.style.top = d.y + '%';
    stage.appendChild(m);
  });
}
function win() {
  over = true;
  const st = timeLeft > 60 ? 3 : timeLeft > 25 ? 2 : 1;
  stars[sceneIdx] = Math.max(stars[sceneIdx], st);
  score += Math.round(timeLeft) * 10;
  sfx.win(); renderTabs(); hud('Venue cleared!');
  $('ovTitle').textContent = '★'.repeat(st) + ' Venue Cleared!';
  $('ovText').textContent = `${SCENES[sceneIdx].name} complete with ${fmt(timeLeft)} to spare. Score ${score.toLocaleString()}.`;
  $('ovBtn').textContent = sceneIdx < 3 ? 'Next venue' : 'Play again';
  $('overlay').hidden = false;
}
function clickPanel(side, ev) {
  if (over || paused) return;
  const r = stages[side].getBoundingClientRect();
  const x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100;
  const sc = SCENES[sceneIdx];
  let best = -1, bd = 1e9;
  sc.diffs.forEach((d, di) => {
    if (found.has(di)) return;
    const dist = Math.hypot((d.x - x) * 1.33, d.y - y);
    if (dist < bd) { bd = dist; best = di; }
  });
  if (bd < 7.5) {
    found.add(best);
    const pts = 100 + combo * 25;
    score += pts; combo = Math.min(9, combo + 1);
    mark(best); sfx.find(combo);
    hud(`✓ ${sc.diffs[best].label} +${pts} — ${12 - found.size} still hiding.`);
    if (found.size === 12) win();
  } else {
    combo = 1; timeLeft = Math.max(0, timeLeft - 5); sfx.miss();
    const xEl = document.createElement('div');
    xEl.className = 'wrongx'; xEl.textContent = '✕ −5s';
    xEl.style.left = x + '%'; xEl.style.top = y + '%';
    stages[side].appendChild(xEl);
    setTimeout(() => xEl.remove(), 800);
    hud('Not there — 5 seconds gone. Keep looking.');
  }
}
stages.forEach((stage, side) => {
  stage.addEventListener('click', ev => clickPanel(side, ev));
  stage.addEventListener('mousemove', ev => {
    if (!zoom) return;
    const r = stage.getBoundingClientRect();
    const ox = (ev.clientX - r.left) / r.width * 100, oy = (ev.clientY - r.top) / r.height * 100;
    stages.forEach(s => s.querySelectorAll('img.bg,.obj').forEach(el => el.style.transformOrigin = `${ox}% ${oy}%`));
  });
});
function hint() {
  if (hints <= 0 || over) { hud('No hints left in this venue.'); return; }
  const rest = SCENES[sceneIdx].diffs.map((d, i) => i).filter(i => !found.has(i));
  if (!rest.length) return;
  hints--; score = Math.max(0, score - 50); sfx.hint();
  const d = SCENES[sceneIdx].diffs[rest[0]];
  stages.forEach(stage => {
    const ring = document.createElement('div');
    ring.className = 'hintring';
    ring.style.left = d.x + '%'; ring.style.top = d.y + '%';
    stage.appendChild(ring);
    setTimeout(() => ring.remove(), 1600);
  });
  hud('Hint spent (−50) — look inside the golden ring.');
}
$('ovBtn').onclick = () => { $('overlay').hidden = true; loadScene(sceneIdx < 3 ? sceneIdx + 1 : 0, sceneIdx < 3); };
addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === 'h') hint();
  else if (k === 'm') { zoom = !zoom; stages.forEach(s => s.classList.toggle('zoom', zoom)); hud(zoom ? 'Magnifier on — move over a picture.' : 'Magnifier off.'); }
  else if (k === 'p') { paused = !paused; hud(paused ? 'Paused. Press P to resume.' : 'Resumed.'); }
  else if (k >= '1' && k <= '4') loadScene(+k - 1);
});
setInterval(() => {
  if (paused || over) return;
  timeLeft -= 0.25;
  if (timeLeft <= 0) {
    timeLeft = 0; over = true;
    $('ovTitle').textContent = 'Time Up';
    $('ovText').textContent = `You found ${found.size} of 12 in ${SCENES[sceneIdx].name}. Score ${score.toLocaleString()}.`;
    $('ovBtn').textContent = 'Try this venue again';
    $('overlay').hidden = false;
  }
  hud();
}, 250);

// Screenshot staging: ?shot=wedding|aviary|kitchen|circus with found markers + live HUD.
const shot = new URLSearchParams(location.search).get('shot');
const shotMap = { wedding: [0, 5, 2840, 96, 5], aviary: [1, 4, 1930, 88, 4], kitchen: [2, 6, 2610, 74, 6], circus: [3, 5, 2275, 69, 5] };
if (shot && shotMap[shot]) {
  const [idx, n, sc, t, cb] = shotMap[shot];
  loadScene(idx);
  score = sc; timeLeft = t; combo = cb;
  for (let i = 0; i < n; i++) { found.add(i); mark(i); }
  paused = true;
  const d = SCENES[idx].diffs[n - 1];
  hud(`✓ ${d.label} +225 — ${12 - n} still hiding.`);
} else {
  loadScene(0);
}

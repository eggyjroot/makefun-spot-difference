// The Second Look — a 12-case casebook of spot-the-difference hunts, versus AI rival Vera.
// Engine: case state, timer/combo/hints/magnifier, markers, campaign tabs, versus race,
// daily challenge, and Name the Forger (three gold-seam tells hidden in every case).
// Differences are photoreal crops of the venue photo itself (feathered, graded, contact shadow).
import { SCENES } from './scenes/index.js';
import { VARIANTS, caseDiffs, caseLabel, casebookLabel } from './casebook.js';
import { forgerTells, isTell, tellsFound, forgerLabel, forgerLine, FORGER_BONUS } from './forger.js';
import { sfx } from './audio.js';
import { MODES, modeById, modeClock, modeRivalPace, modeScore } from './modes/modes.js';
import { TIERS, tierById, tierScore } from './modes/difficulty.js';
import { Achievements } from './achievements.js';
import { RunStats } from './stats.js';
import { Campaign, dailyVenueIndex, dailyModifier } from './campaign.js';
import { findLine, missLine, rivalLine, winLine } from './narration.js';

const $ = id => document.getElementById(id);
const stages = [$('stageL'), $('stageR')];
let sceneIdx = 0, caseVariant = 0, curDiffs = [], tells = new Set();
let found = new Set(), score = 0, combo = 1, hints = 3;
let timeLeft = 150, totalTime = 150, paused = false, over = false, zoom = false;
let stars = SCENES.map(() => 0);
let mode = modeById('campaign'), tier = tierById('classic');
const stats = new RunStats(); const campaign = new Campaign(SCENES.length);
let totalFoundEver = 0;
const badges = new Achievements(a => { const t=$('toast');
  t.innerHTML = `🏆 BADGE EARNED<b>${a.name}</b>${a.desc} · ${badges.count}/${badges.total}`;
  t.hidden = false; setTimeout(()=>t.hidden=true, 3400); });
let rivalFound = 0, rivalClock = 9, rivalOrder = []; let freezeUntil = 0, powUsed = {};
const fmt = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
// Daily challenge: venue of the day from the calendar, double score there.
const now = new Date();
const daySeed = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
const dailyIdx = dailyVenueIndex(now, SCENES.length);
const dailyLabel = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
function versus() {
  $('youN').textContent = found.size;
  $('rivalN').textContent = rivalFound;
  $('youBar').style.width = `${found.size / 12 * 100}%`;
  $('rivalBar').style.width = `${rivalFound / 12 * 100}%`;
  $('daily').textContent = `★ DAILY CHALLENGE · ${dailyLabel} · ${SCENES[dailyIdx].name} · ${dailyModifier(now)}`;
}

function renderModes() {
  $('modes').innerHTML = MODES.map(m=>`<button class="modebtn ${m.id===mode.id?'active':''}" data-m="${m.id}" title="${m.blurb}">${m.icon} ${m.name}</button>`).join('');
  $('tiers').innerHTML = TIERS.map(t=>`<button class="tierbtn ${t.id===tier.id?'active':''}" data-t="${t.id}">${t.name}</button>`).join('');
  document.querySelectorAll('.modebtn').forEach(b=>b.onclick=()=>{ mode=modeById(b.dataset.m); sfx.click(); loadScene(mode.id==='daily'?dailyIdx:sceneIdx); });
  document.querySelectorAll('.tierbtn').forEach(b=>b.onclick=()=>{ tier=tierById(b.dataset.t); sfx.click(); loadScene(sceneIdx); });
  $('campaign').textContent = campaign.label() + ` · 🏆 ${badges.count}/${badges.total}`;
}
function renderCasebar() {
  $('casebook').textContent = casebookLabel();
  $('cases').innerHTML = VARIANTS.map(v =>
    `<button class="casebtn ${v.id === caseVariant ? 'active' : ''}" data-v="${v.id}" title="${v.name}">${v.code} · ${v.name}</button>`).join('');
  document.querySelectorAll('.casebtn').forEach(b => b.onclick = () => { sfx.click(); loadScene(sceneIdx, false, +b.dataset.v); });
  $('forger').textContent = forgerLabel(tellsFound(tells, found));
}
function renderTabs() {
  $('tabs').innerHTML = SCENES.map((s, i) =>
    `<button class="tab ${i === sceneIdx ? 'active' : ''}" data-i="${i}"><img src="${s.img}" alt=""><span><b>CASES ${i * 3 + 1}–${i * 3 + 3} · ${s.short}</b><span>${'★'.repeat(stars[i])}${'☆'.repeat(3 - stars[i])} · 36 diffs · ${fmt(s.time)}</span></span></button>`).join('');
  document.querySelectorAll('.tab').forEach(t => t.onclick = () => { sfx.click(); loadScene(+t.dataset.i); });
}
function hud(msg) {
  const left = 12 - found.size;
  $('left').textContent = `${left} LEFT`;
  $('found').textContent = `${found.size} of 12 found`;
  $('dots').textContent = '●'.repeat(found.size) + '○'.repeat(12 - found.size);
  $('score').textContent = `SCORE ${score.toLocaleString()}`;
  $('combo').textContent = `COMBO ×${combo}`;
  $('hints').textContent = `HINTS ${'◆'.repeat(hints)}${'◇'.repeat(Math.max(0,tier.hints - hints))}`;
  $('streak').textContent = `STREAK ${stats.streak}${stats.streak>=4?' 🔥':''}`;
  $('acc').textContent = `ACC ${stats.accuracy}%`;
  $('timer').textContent = `TIME ${fmt(timeLeft)}`;
  const bar = $('timerbar');
  bar.style.width = `${Math.max(0, timeLeft / totalTime * 100)}%`;
  bar.classList.toggle('low', timeLeft < 30);
  if (msg) $('msg').firstChild.textContent = msg + ' ';
  $('forger').textContent = forgerLabel(tellsFound(tells, found));
  versus();
}
function loadScene(i, keepScore, variant) {
  sceneIdx = i; if (variant !== undefined) caseVariant = variant;
  curDiffs = caseDiffs(SCENES[i], caseVariant);
  tells = forgerTells(i, caseVariant);
  found = new Set(); combo = 1; hints = tier.hints; over = false; paused = false; stats.reset();
  rivalFound = 0; rivalClock = 9; freezeUntil = 0; powUsed = {};
  rivalOrder = curDiffs.map((_, di) => di).sort((a, b) => ((a * 37 + i * 11 + caseVariant * 5) % 13) - ((b * 37 + i * 11 + caseVariant * 5) % 13));
  if (!keepScore) score = 0;
  const sc = SCENES[i];
  totalTime = timeLeft = modeClock(mode, sc.time);
  stages.forEach((stage, side) => {
    stage.innerHTML = `<img class="bg" src="${sc.img}" alt="${sc.name}">`;
    curDiffs.forEach((d, di) => {
      const show = d.side === 'C' || (d.side === 'R') === (side === 1);
      if (!show) return;
      // Photoreal crop: a feathered circular patch lifted from elsewhere in the same venue photo.
      let sx = (d.x * 7 + di * 23 + i * 11) % 84 + 8;
      let sy = (d.y * 5 + di * 31 + i * 7) % 78 + 11;
      if (Math.hypot(sx - d.x, sy - d.y) < 30) { sx = (sx + 47) % 84 + 8; sy = (sy + 39) % 78 + 11; }
      const w = (d.size * 1.98) / 6.08; // cqw, stage is 608px at full width; feathered edge needs the extra room
      const el = document.createElement('div');
      el.className = 'patch' + (d.side === 'C' && side === 1 ? ' hue' : '') + (isTell(tells, di) ? ' forged' : '');
      el.style.cssText = `left:${d.x}%;top:${d.y}%;width:${w}cqw;height:${w}cqw`;
      el.innerHTML = `<img src="${sc.img}" alt="" style="width:100cqw;height:75cqw;left:${-sx + w / 2}cqw;top:${-sy * 0.75 + w / 2}cqw">`;
      stage.appendChild(el);
    });
  });
  stages.forEach(stage=>{for(let k=0;k<26;k++){const sp=document.createElement('div');sp.className='sparkle';sp.style.left=((k*37+i*13)%96+2)+'%';sp.style.top=((k*53+i*29)%92+4)+'%';sp.style.animationDelay=(k*0.17)+'s';stage.appendChild(sp);}});
  renderTabs(); renderModes(); renderCasebar();
  hud(`${caseLabel(i, caseVariant)} · ${sc.name} — ${mode.blurb}. Three forged tells hide in this case. Find all 12${mode.id==='zen'?' at your pace':' before Vera does'}.${i === dailyIdx ? ' Daily venue!' : ''}`);
}
function mark(di) {
  const d = curDiffs[di];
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
  campaign.record(sceneIdx, st);
  if (found.size > rivalFound) badges.award('beatvera');
  if (stats.hintsUsed === 0) badges.award('nohint');
  if (stats.accuracy >= 90) badges.award('accurate');
  if (stats.clicks === stats.hits) badges.award('perfect');
  if (timeLeft > 60) badges.award('swift');
  if (timeLeft < 10 && mode.id !== 'zen') badges.award('photo');
  if (sceneIdx === dailyIdx) badges.award('daily');
  if (mode.id === 'blitz') badges.award('blitz');
  if (mode.id === 'zen') badges.award('zen');
  if (tier.id === 'expert') badges.award('expert');
  if (campaign.totalStars >= 6) badges.award('stars6');
  if (campaign.totalStars >= 12) badges.award('stars12');
  if (campaign.tourComplete) badges.award('tour');
  $('ovStats').innerHTML = stats.rows(found.size, rivalFound, score, tellsFound(tells, found)).slice(0,8)
    .map(([k,v])=>`<div><b>${v}</b><span>${k.toUpperCase()}</span></div>`).join('');
  score += Math.round(timeLeft) * 10;
  sfx.win(); renderTabs(); hud(winLine(sceneIdx)); renderModes();
  $('ovTitle').textContent = '★'.repeat(st) + ' Venue Cleared!';
  const tf = tellsFound(tells, found);
  $('ovText').textContent = `${caseLabel(sceneIdx, caseVariant)} complete with ${fmt(timeLeft)} to spare — you beat Vera ${found.size}–${rivalFound}, exposed ${tf}/3 forged tells${tf === 3 ? ' and named the forger' : ''}. Score ${score.toLocaleString()}.`;
  $('ovBtn').textContent = caseVariant < 2 ? 'Next case' : sceneIdx < 3 ? 'Next venue' : 'Play again';
  $('overlay').hidden = false;
}
function clickPanel(side, ev) {
  if (over || paused) return;
  const r = stages[side].getBoundingClientRect();
  const x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100;
  const sc = SCENES[sceneIdx];
  let best = -1, bd = 1e9;
  curDiffs.forEach((d, di) => {
    if (found.has(di)) return;
    const dist = Math.hypot((d.x - x) * 1.33, d.y - y);
    if (dist < bd) { bd = dist; best = di; }
  });
  if (bd < tier.radius) {
    found.add(best); totalFoundEver++;
    stats.hit(combo, zoom);
    badges.award('first');
    if (found.size >= 5) badges.award('sharp');
    if (combo >= 5) badges.award('combo5');
    if (combo >= 9) badges.award('combo9');
    if (stats.streak >= 8) badges.award('streak8');
    if (stats.magnifierFinds >= 3) badges.award('magnifier');
    if (totalFoundEver >= 48) badges.award('detective');
    const tell = isTell(tells, best);
    const pts = tierScore(tier, modeScore(mode, (100 + combo * 25) * (sceneIdx === dailyIdx ? 2 : 1))) + (tell ? FORGER_BONUS : 0);
    score += pts; combo = Math.min(9, combo + 1);
    mark(best); sfx.find(combo);
    hud(tell
      ? `✓ ${curDiffs[best].label} +${pts} — ${forgerLine(tellsFound(tells, found))} ${12 - found.size} still hiding.`
      : `✓ ${curDiffs[best].label} +${pts} — ${findLine()} ${12 - found.size} still hiding.`);
    if (found.size === 12) win();
  } else {
    combo = 1; stats.miss(); timeLeft = Math.max(0, timeLeft - (mode.id==='zen'?0:tier.penalty)); sfx.miss();
    const xEl = document.createElement('div');
    xEl.className = 'wrongx'; xEl.textContent = mode.id==='zen' ? '✕' : `✕ −${tier.penalty}s`;
    xEl.style.left = x + '%'; xEl.style.top = y + '%';
    stages[side].appendChild(xEl);
    setTimeout(() => xEl.remove(), 800);
    hud(`${missLine()}${mode.id==='zen'?'':` −${tier.penalty}s.`}`);
  }
}
stages.forEach((stage, side) => {
  stage.addEventListener('click', ev => clickPanel(side, ev));
  stage.addEventListener('mousemove', ev => {
    if (!zoom) return;
    const r = stage.getBoundingClientRect();
    const ox = (ev.clientX - r.left) / r.width * 100, oy = (ev.clientY - r.top) / r.height * 100;
    stages.forEach(s => s.querySelectorAll('img.bg,.patch').forEach(el => el.style.transformOrigin = `${ox}% ${oy}%`));
  });
});
function hint() {
  if (hints <= 0 || over) { hud('No hints left in this venue.'); return; }
  const rest = curDiffs.map((d, i) => i).filter(i => !found.has(i));
  if (!rest.length) return;
  hints--; stats.hint(); score = Math.max(0, score - 50); sfx.hint();
  const d = curDiffs[rest[0]];
  stages.forEach(stage => {
    const ring = document.createElement('div');
    ring.className = 'hintring';
    ring.style.left = d.x + '%'; ring.style.top = d.y + '%';
    stage.appendChild(ring);
    setTimeout(() => ring.remove(), 1600);
  });
  hud('Hint spent (−50) — look inside the golden ring.');
}
function spendPow(id){ if(powUsed[id]||over) return false; powUsed[id]=true; $(id).disabled=true; return true; }
$('powFreeze').onclick=()=>{ if(!spendPow('powFreeze'))return; freezeUntil=Date.now()+15000; sfx.hint(); hud('❄ Vera frozen for 15 seconds — hunt freely!'); };
$('powTime').onclick=()=>{ if(!spendPow('powTime'))return; timeLeft+=10; totalTime+=10; sfx.find(3); hud('+10 seconds on the clock.'); };
$('powReveal').onclick=()=>{ if(!spendPow('powReveal'))return; const rest=curDiffs.map((d,i)=>i).filter(i=>!found.has(i));
  if(!rest.length)return; const di=rest[0]; found.add(di); totalFoundEver++; mark(di); sfx.find(combo);
  hud(`◎ Revealed: ${curDiffs[di].label}${isTell(tells, di) ? ' — a forged tell!' : ''} — ${12-found.size} still hiding.`);
  if(found.size===12) win(); };
$('ovBtn').onclick = () => { $('overlay').hidden = true; if (caseVariant < 2) loadScene(sceneIdx, true, caseVariant + 1); else loadScene(sceneIdx < 3 ? sceneIdx + 1 : 0, sceneIdx < 3, 0); };
addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === 'h') hint();
  else if (k === 'm') { zoom = !zoom; stages.forEach(s => s.classList.toggle('zoom', zoom)); hud(zoom ? 'Magnifier on — move over a picture.' : 'Magnifier off.'); }
  else if (k === 'p') { paused = !paused; hud(paused ? 'Paused. Press P to resume.' : 'Resumed.'); }
  else if (k >= '1' && k <= '4') loadScene(+k - 1);
  else if (k === 'q') loadScene(sceneIdx, false, 0);
  else if (k === 'w') loadScene(sceneIdx, false, 1);
  else if (k === 'e') loadScene(sceneIdx, false, 2);
  else if (k === 'b') { mode = modeById('blitz'); loadScene(sceneIdx); }
  else if (k === 'z') { mode = modeById('zen'); loadScene(sceneIdx); }
  else if (k === 'x') { tier = tierById(tier.id==='expert'?'classic':'expert'); loadScene(sceneIdx); }
});
setInterval(() => {
  if (paused || over) return;
  timeLeft -= 0.25;
  if (Date.now() > freezeUntil) rivalClock -= 0.25;
  if (rivalClock <= 0 && rivalFound < 12) {
    const di = rivalOrder[rivalFound];
    rivalFound++;
    rivalClock = modeRivalPace(mode, (11 + ((rivalFound * 29 + sceneIdx * 7) % 5)) * tier.rivalScale);
    const d = curDiffs[di];
    const m = document.createElement('div');
    m.className = 'rivalmark';
    m.style.left = d.x + '%'; m.style.top = d.y + '%';
    stages[1].appendChild(m);
    hud(`${rivalLine()} ${rivalFound}–${found.size}.`);
    if (rivalFound >= 12) {
      over = true;
      $('ovTitle').textContent = 'Vera Finished First';
      $('ovText').textContent = `Vera cleared ${caseLabel(sceneIdx, caseVariant)} ${rivalFound}–${found.size}. You exposed ${tellsFound(tells, found)}/3 tells. Score ${score.toLocaleString()}.`;
      $('ovBtn').textContent = 'Rematch this venue';
      $('overlay').hidden = false;
    }
  }
  if (timeLeft <= 0) {
    timeLeft = 0; over = true;
    $('ovTitle').textContent = 'Time Up';
    $('ovText').textContent = `You found ${found.size} of 12 in ${caseLabel(sceneIdx, caseVariant)} and exposed ${tellsFound(tells, found)}/3 tells. Score ${score.toLocaleString()}.`;
    $('ovBtn').textContent = 'Try this venue again';
    $('overlay').hidden = false;
  }
  hud();
}, 250);

// Screenshot staging: ?shot=wedding|aviary|kitchen|circus with found markers + live HUD.
const shot = new URLSearchParams(location.search).get('shot');
const shotMap = { wedding: [0, 5, 2840, 96, 5, 1], aviary: [1, 4, 1930, 88, 4, 2], kitchen: [2, 6, 2610, 74, 6, 0], circus: [3, 8, 3410, 58, 8, 1] };
if (shot && shotMap[shot]) {
  const [idx, n, sc, t, cb, variant] = shotMap[shot];
  loadScene(idx, false, variant);
  score = sc; timeLeft = t; combo = cb;
  for (let i = 0; i < n; i++) { found.add(i); mark(i); }
  rivalFound = n - 1;
  stats.clicks = n + 1; stats.hits = n; stats.streak = n; stats.bestCombo = cb;
  campaign.stars = [3,2,idx>=2?2:0,0]; campaign.cleared = [true,true,idx>=2,false];
  stars = campaign.stars.slice();
  if (shot === 'kitchen') { mode = modeById('blitz'); tier = tierById('expert'); }
  badges.seed(['first', 'sharp', 'combo5', 'nohint', 'swift', 'accurate', 'daily']);
  if (shot === 'circus') badges.seed(['streak8', 'magnifier']);
  renderTabs(); renderModes(); renderCasebar();
  for (let i = 0; i < rivalFound; i++) {
    const d = curDiffs[rivalOrder[i]];
    const m = document.createElement('div');
    m.className = 'rivalmark';
    m.style.left = d.x + '%'; m.style.top = d.y + '%';
    stages[1].appendChild(m);
  }
  paused = true;
  const d = curDiffs[n - 1];
  hud(`✓ ${d.label} +225 — ${12 - n} still hiding.`);
} else {
  loadScene(0);
}

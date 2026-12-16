// Second Chair — spot the difference. Engine, HUD, input, campaign.
import{SCENES,TOTAL_DIFFS}from'./scenes/index.js';
import{grad,circ,ell,rrect,line,ring,glow,text,star}from'./paint.js';
import{sfx}from'./audio.js';

const cv=document.getElementById('game'),c=cv.getContext('2d');
const PW=600,PH=520,PX=[24,656],PY=108;
const q=new URLSearchParams(location.search);
const S={scene:0,found:new Set(),score:0,combo:0,best:0,misses:0,hints:3,time:150,playing:true,
 won:false,paused:false,magnifier:false,mouse:null,cursor:{x:300,y:260},hintAt:0,hintDiff:null,
 flash:[],stars:{},campaign:0,msg:'Find 12 differences — click either picture',started:Date.now()};

function scene(){return SCENES[S.scene];}
function loadScene(i,keepScore=false){
 S.scene=((i%SCENES.length)+SCENES.length)%SCENES.length;
 S.found=new Set();S.combo=0;S.misses=0;S.hints=3;S.time=scene().time;
 S.won=false;S.paused=false;S.hintDiff=null;S.flash=[];
 if(!keepScore){S.score=0;S.campaign=0;}
 S.msg=`${scene().name} — ${scene().diffs.length} differences hiding`;
}
function remaining(){return scene().diffs.length-S.found.size;}
function fmt(t){t=Math.max(0,Math.ceil(t));return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;}

function guess(px,py){
 if(!S.playing||S.won||S.paused)return;
 const d=scene().diffs.find(d=>!S.found.has(d.id)&&Math.hypot(px-d.x,py-d.y)<=Math.max(34,d.r));
 if(d){S.found.add(d.id);S.combo++;S.best=Math.max(S.best,S.combo);
  const pts=100+S.combo*25+Math.ceil(S.time/10);S.score+=pts;
  S.flash.push({x:d.x,y:d.y,t:1,ok:true});S.msg=`✓ ${d.label}  +${pts}`;sfx.find(S.combo);
  if(remaining()===0){S.won=true;const st=S.misses===0&&S.hints===3?3:S.misses<=3?2:1;
   S.stars[scene().id]=Math.max(S.stars[scene().id]||0,st);S.campaign++;
   S.score+=Math.ceil(S.time)*5;S.msg=`Scene complete — ${'★'.repeat(st)}${'☆'.repeat(3-st)}  time bonus +${Math.ceil(S.time)*5}`;sfx.win();}
 }else{S.combo=0;S.misses++;S.time=Math.max(0,S.time-5);
  S.flash.push({x:px,y:py,t:1,ok:false});S.msg='✕ Not there — −5 seconds';sfx.miss();}
}
function useHint(){
 if(S.hints<=0||S.won){S.msg='No hints left — trust your eyes';return;}
 const left=scene().diffs.filter(d=>!S.found.has(d.id));
 if(!left.length)return;
 S.hints--;S.hintDiff=left[Math.floor(Math.random()*left.length)];S.hintAt=performance.now();
 S.score=Math.max(0,S.score-50);S.msg='Hint: watch the pulsing quadrant (−50)';sfx.hint();
}

function panel(i){
 const x=PX[i];c.save();c.beginPath();c.roundRect(x,PY,PW,PH,18);c.clip();c.translate(x,PY);
 scene().paint(c,PW,PH,i===1?new Set(scene().diffs.map(d=>d.id)):new Set());
 // found markers on BOTH panels
 for(const d of scene().diffs)if(S.found.has(d.id)){
  glow(c,d.x,d.y,54,'rgba(80,255,170,.35)');ring(c,d.x,d.y,30,'#2effa8',5);ring(c,d.x,d.y,36,'rgba(255,255,255,.85)',2);
  circ(c,d.x+26,d.y-26,13,'#0b7a4b');text(c,'✓',d.x+26,d.y-25,17,'#fff');}
 for(const f of S.flash){ring(c,f.x,f.y,18+(1-f.t)*42,f.ok?'#2effa8':'#ff4757',4);}
 if(S.hintDiff&&performance.now()-S.hintAt<2600){
  const d=S.hintDiff,qx=d.x<PW/2?0:PW/2,qy=d.y<PH/2?0:PH/2;
  c.fillStyle=`rgba(255,209,102,${.16+.12*Math.sin(performance.now()/140)})`;c.fillRect(qx,qy,PW/2,PH/2);
  ring(c,qx+PW/4,qy+PH/4,54,'#ffd166',4);}
 c.restore();
 c.strokeStyle='#f4c95d';c.lineWidth=4;c.beginPath();c.roundRect(x,PY,PW,PH,18);c.stroke();
 rrect(c,x+16,PY+14,118,34,17,'rgba(10,6,20,.72)');
 text(c,i===0?'ORIGINAL':'SECOND TAKE',x+75,PY+32,16,'#ffe9a8');
}
function header(){
 grad(c,0,0,1280,800,[[0,'#241040'],[.5,'#180a2e'],[1,'#10071e']]);
 for(let i=0;i<70;i++){const x=(i*173)%1280,y=(i*97)%800;star(c,x,y,2,'rgba(255,230,170,.35)');}
 text(c,'SECOND CHAIR',34,42,40,'#ffd166','left',900);
 text(c,'spot the difference · six venues · 72 differences',36,76,19,'#e8dcc0','left',600);
 // counter pill — the brief's counter, huge and readable
 rrect(c,470,16,340,72,20,'rgba(255,209,102,.14)');c.strokeStyle='#ffd166';c.lineWidth=3;c.beginPath();c.roundRect(470,16,340,72,20);c.stroke();
 text(c,`${remaining()} LEFT`,640,44,38,'#fff');
 text(c,`${S.found.size} of ${scene().diffs.length} found`,640,74,18,'#ffe9a8');
 // timer bar
 rrect(c,846,24,250,26,13,'rgba(255,255,255,.16)');
 const frac=Math.max(0,S.time/scene().time);
 rrect(c,846,24,250*frac,26,13,S.time<30?'#ff4757':'#2effa8');
 text(c,`TIME ${fmt(S.time)}`,971,38,20,'#10222e');
 text(c,`SCORE ${S.score.toLocaleString()}`,971,76,22,'#fff');
 text(c,`COMBO ×${S.combo}`,1170,38,20,'#ff8fab');
 text(c,`HINTS ${'◆'.repeat(S.hints)}${'◇'.repeat(3-S.hints)}`,1170,76,18,'#4cc9f0');
}
function footer(){
 rrect(c,24,644,1232,64,16,'rgba(255,255,255,.07)');
 text(c,S.msg,48,676,25,'#fff','left',700);
 text(c,'H hint · M magnifier · P pause',1232,676,19,'#cbb8e8','right',600);
 // scene tabs with stars
 SCENES.forEach((s,i)=>{const x=24+i*208,y=722;
  rrect(c,x,y,196,58,14,i===S.scene?'#ffd166':'rgba(255,255,255,.09)');
  text(c,`${i+1} ${s.name.replace('The ','')}`,x+98,y+22,17,i===S.scene?'#241040':'#f7ead2');
  const st=S.stars[s.id]||0;text(c,`${'★'.repeat(st)}${'☆'.repeat(3-st)}  ${s.diffs.length} diffs · ${fmt(s.time)}`,x+98,y+44,15,i===S.scene?'#5b3418':'#cbb8e8');});
}
function magnifier(){
 if(!S.magnifier||!S.mouse)return;
 const{x,y}=S.mouse;const pi=x<PX[1]?0:1,lx=x-PX[pi],ly=y-PY;
 if(lx<0||lx>PW||ly<0||ly>PH)return;
 c.save();c.beginPath();c.arc(x,y,92,0,7);c.clip();
 c.translate(x,y);c.scale(1.9,1.9);c.translate(-lx,-ly);
 scene().paint(c,PW,PH,pi===1?new Set(scene().diffs.map(d=>d.id)):new Set());
 c.restore();ring(c,x,y,92,'#ffd166',5);line(c,x+64,y+64,x+104,y+104,'#8a5a2b',12);
}
function overlay(){
 if(S.paused){c.fillStyle='rgba(10,6,20,.72)';c.fillRect(0,0,1280,800);text(c,'PAUSED',640,380,64,'#ffd166');text(c,'Press P to resume',640,440,26,'#fff');}
 if(S.won){c.fillStyle='rgba(10,6,20,.55)';c.fillRect(0,100,1280,540);
  rrect(c,390,250,500,260,24,'rgba(20,11,30,.94)');c.strokeStyle='#ffd166';c.lineWidth=4;c.beginPath();c.roundRect(390,250,500,260,24);c.stroke();
  text(c,'SCENE COMPLETE',640,306,44,'#ffd166');
  const st=S.stars[scene().id]||1;text(c,'★'.repeat(st)+'☆'.repeat(3-st),640,362,52,'#ffd166');
  text(c,`${scene().name} · ${fmt(S.time)} to spare · misses ${S.misses}`,640,410,22,'#fff');
  text(c,S.scene<SCENES.length-1?'Press N for the next venue':'Campaign complete — press N to replay',640,458,23,'#2effa8');}
 if(S.time<=0&&!S.won){c.fillStyle='rgba(10,6,20,.6)';c.fillRect(0,100,1280,540);
  text(c,'TIME UP',640,360,60,'#ff4757');text(c,`${remaining()} differences stayed hidden — press R to retry`,640,424,26,'#fff');}
}
function draw(){
 header();panel(0);panel(1);footer();magnifier();
 // keyboard cursor
 if(S.cursorOn){for(const x of PX){ring(c,x+S.cursor.x,PY+S.cursor.y,20,'#fff',3);line(c,x+S.cursor.x-28,PY+S.cursor.y,x+S.cursor.x+28,PY+S.cursor.y,'rgba(255,255,255,.6)',2);line(c,x+S.cursor.x,PY+S.cursor.y-28,x+S.cursor.x,PY+S.cursor.y+28,'rgba(255,255,255,.6)',2);}}
 overlay();
}
let last=performance.now();
function loop(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(S.playing&&!S.won&&!S.paused&&S.time>0&&!q.has('shot'))S.time=Math.max(0,S.time-dt);
 S.flash=S.flash.filter(f=>(f.t-=dt*1.4)>0);
 draw();requestAnimationFrame(loop);
}
// input
function pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*800/r.height};}
cv.addEventListener('pointermove',e=>{S.mouse=pos(e);});
cv.addEventListener('pointerdown',e=>{const p=pos(e);
 if(p.y>722){const i=Math.floor((p.x-24)/208);if(i>=0&&i<6){loadScene(i,true);sfx.click();}return;}
 const pi=p.x<PX[1]?0:1,lx=p.x-PX[pi],ly=p.y-PY;
 if(lx>=0&&lx<=PW&&ly>=0&&ly<=PH)guess(lx,ly);});
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='h')useHint();else if(k==='m'){S.magnifier=!S.magnifier;S.msg=S.magnifier?'Magnifier on — hover a picture':'Magnifier off';}
 else if(k==='p')S.paused=!S.paused;
 else if(k==='r')loadScene(S.scene,true);
 else if(k==='n'&&(S.won||S.time<=0))loadScene(S.scene+1,true);
 else if(k>='1'&&k<='6')loadScene(+k-1,true);
 else if(k.startsWith('arrow')){S.cursorOn=true;e.preventDefault();
  if(k==='arrowleft')S.cursor.x=Math.max(10,S.cursor.x-22);
  if(k==='arrowright')S.cursor.x=Math.min(PW-10,S.cursor.x+22);
  if(k==='arrowup')S.cursor.y=Math.max(10,S.cursor.y-22);
  if(k==='arrowdown')S.cursor.y=Math.min(PH-10,S.cursor.y+22);}
 else if(k==='enter'){S.cursorOn=true;guess(S.cursor.x,S.cursor.y);}
});
// deterministic screenshot states (real renders of this code)
const shot=q.get('shot');
if(shot==='cover'){loadScene(0);['lamp','hat','drum','stand','rose'].forEach(id=>S.found.add(id));S.score=2840;S.combo=5;S.time=96;S.msg='✓ A rose on the stage  +225 — 7 still hiding';}
else if(shot==='aquarium'){loadScene(1,true);['turtle','jelly','chest','crab'].forEach(id=>S.found.add(id));S.score=1930;S.combo=4;S.time=88;S.hints=2;S.msg='✓ Crab gained a hat  +200 — hint spent, 8 to go';}
else if(shot==='greenhouse'){loadScene(5,true);['butterfly','fountain','can','bench','mushroom','snail'].forEach(id=>S.found.add(id));S.score=3410;S.combo=6;S.time=54;S.msg='✓ Snail on the path  +250 — final venue, 6 left';}
else if(shot==='win'){loadScene(4,true);scene().diffs.forEach(d=>S.found.add(d.id));S.won=true;S.stars.bakery=3;S.stars.orchestra=3;S.stars.aquarium=2;S.score=5120;S.time=41;S.msg='Scene complete — ★★★  time bonus +205';}
else loadScene(0);
requestAnimationFrame(loop);

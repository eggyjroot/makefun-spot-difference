// Scene 6: The Glass Greenhouse — panes, plants, butterflies, fountain.
import{grad,circ,ell,rrect,tri,line,ring,glow,text,star,rng}from'../paint.js';
function plant(c,x,y,s,col,pot){rrect(c,x-20*s,y,40*s,30*s,5*s,pot);rrect(c,x-23*s,y-8*s,46*s,12*s,5*s,pot);
 for(let i=0;i<8;i++){const a=-.3-i*.36;ell(c,x+Math.cos(a)*34*s,y-18*s+Math.sin(a)*30*s,19*s,8*s,col,a);}}
function butterfly(c,x,y,s,col){ell(c,x-13*s,y-8*s,14*s,9*s,col,-.6);ell(c,x+13*s,y-8*s,14*s,9*s,col,.6);ell(c,x-11*s,y+8*s,11*s,7*s,col,.5);ell(c,x+11*s,y+8*s,11*s,7*s,col,-.5);ell(c,x,y,4*s,14*s,'#333');}
export const greenhouse={id:'greenhouse',name:'The Glass Greenhouse',sub:'Rain on the roof',time:125,
diffs:[
{id:'butterfly',x:180,y:150,r:34,label:'Butterfly changed colour'},
{id:'sun',x:500,y:92,r:36,label:'Sun behind cloud'},
{id:'fountain',x:300,y:400,r:40,label:'Fountain jet taller'},
{id:'flower',x:110,y:330,r:34,label:'Flower opened'},
{id:'can',x:455,y:452,r:34,label:'Watering can turned red'},
{id:'bird',x:360,y:140,r:32,label:'A bird on the branch'},
{id:'pot',x:205,y:452,r:34,label:'Pot pattern changed'},
{id:'bee',x:275,y:235,r:30,label:'Bee trail appeared'},
{id:'mushroom',x:540,y:452,r:32,label:'Mushrooms grew'},
{id:'bench',x:120,y:442,r:36,label:'Bench cushion colour'},
{id:'lantern',x:300,y:110,r:32,label:'Lantern went out'},
{id:'snail',x:395,y:478,r:30,label:'Snail on the path'}],
paint(c,w,h,D){const R=rng(67);
 grad(c,0,0,w,h,[[0,'#bfe8d8'],[.55,'#8fd0b2'],[1,'#5da87e']]);
 // glass panes
 for(let i=0;i<7;i++)line(c,i*100,0,i*100-60,h,'rgba(255,255,255,.55)',4);
 for(let i=0;i<6;i++)line(c,0,i*96,w,i*96,'rgba(255,255,255,.4)',3);
 c.strokeStyle='rgba(70,120,95,.8)';c.lineWidth=8;c.beginPath();c.arc(300,300,300,Math.PI,0);c.stroke();
 // sun + cloud
 glow(c,500,92,90,'rgba(255,220,120,.65)');circ(c,500,92,34,'#ffd166');
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;line(c,500+Math.cos(a)*42,92+Math.sin(a)*42,500+Math.cos(a)*56,92+Math.sin(a)*56,'#ffb703',5);}
 if(D.has('sun')){ell(c,478,104,44,22,'#fff');ell(c,516,96,38,20,'#fff');ell(c,498,116,48,20,'#f2f2f2');}
 // distant trees
 for(let i=0;i<9;i++){const x=30+i*68;circ(c,x,300-R()*40,34+R()*22,'rgba(46,125,80,.55)');rrect(c,x-5,300,10,70,4,'rgba(90,60,35,.7)');}
 // ground + path
 grad(c,0,420,w,100,[[0,'#4e9a63'],[1,'#2f6b42']]);
 c.fillStyle='#d9c49a';c.beginPath();c.moveTo(258,520);c.lineTo(292,420);c.lineTo(318,420);c.lineTo(362,520);c.closePath();c.fill();
 for(let i=0;i<12;i++)ell(c,282+R()*52,432+R()*78,13,6,'rgba(150,125,85,.6)');
 for(let i=0;i<50;i++)circ(c,R()*w,428+R()*84,2.4,['#ffd166','#ff8fab','#fff'][i%3]);
 // branch + bird
 c.strokeStyle='#6b3a24';c.lineWidth=10;c.beginPath();c.moveTo(600,96);c.quadraticCurveTo(470,120,352,148);c.stroke();
 for(let i=0;i<10;i++)ell(c,380+i*22,128+Math.sin(i)*14,17,8,'#2a9d4a',i*.5);
 if(D.has('bird')){ell(c,360,140,24,16,'#4cc9f0');circ(c,382,130,12,'#4cc9f0');tri(c,392,130,408,135,392,140,'#ffb703');circ(c,385,128,3,'#111');tri(c,338,140,316,128,320,150,'#4361ee');}
 // lantern
 line(c,300,0,300,72,'#33523f',4);rrect(c,282,72,36,52,9,'#274156');
 const lit=!D.has('lantern');rrect(c,289,80,22,36,6,lit?'#ffe9a8':'#5a6b7a');if(lit)glow(c,300,98,58,'rgba(255,220,130,.6)');
 // butterflies + bee
 butterfly(c,180,150,1.15,D.has('butterfly')?'#2ec4b6':'#f72585');
 butterfly(c,120,240,.8,'#ffb703');butterfly(c,500,220,.9,'#8338ec');butterfly(c,420,300,.7,'#ff8c42');
 ell(c,275,235,15,11,'#ffd166');line(c,270,225,270,245,'#333',5);line(c,280,225,280,245,'#333',5);ell(c,272,218,11,6,'rgba(255,255,255,.8)',-.5);
 if(D.has('bee')){c.strokeStyle='rgba(255,255,255,.9)';c.setLineDash([4,7]);c.lineWidth=3;c.beginPath();c.moveTo(230,268);c.quadraticCurveTo(275,300,322,262);c.stroke();c.setLineDash([]);}
 // big plants rows
 plant(c,70,392,1.15,'#1f9d63','#c0392b');plant(c,160,402,.95,'#2a9d4a','#8a5a2b');
 plant(c,520,392,1.15,'#1f9d63','#4361ee');plant(c,440,404,.9,'#57cc6a','#c0392b');
 plant(c,205,452,1,'#2a9d4a',D.has('pot')?'#f72585':'#8a5a2b');
 if(D.has('pot'))for(let i=0;i<4;i++)star(c,188+i*12,466,6,'#ffd166');
 // flower bed left
 for(let i=0;i<7;i++){const x=56+i*20;line(c,x,392,x,352,'#2a9d4a',4);circ(c,x,346,9,['#ff6b9d','#ffd166','#c77dff'][i%3]);}
 if(D.has('flower')){for(let i=0;i<6;i++)ell(c,110+Math.cos(i*1.05)*17,330+Math.sin(i*1.05)*17,13,8,'#ff2e88',i);circ(c,110,330,9,'#ffd166');}
 else{ell(c,110,330,10,16,'#ff8fab');line(c,110,344,110,392,'#2a9d4a',5);}
 // fountain
 ell(c,300,448,86,24,'#9fd8e8');ell(c,300,442,72,18,'#c9f0fa');rrect(c,288,392,24,52,7,'#8a9ba8');ell(c,300,392,40,13,'#b8c9d4');
 const jet=D.has('fountain')?86:52;
 c.strokeStyle='rgba(120,210,245,.95)';c.lineWidth=6;
 for(const dx of[-34,-17,0,17,34]){c.beginPath();c.moveTo(300,388);c.quadraticCurveTo(300+dx,388-jet,300+dx*1.7,442);c.stroke();}
 circ(c,300,388-jet,7,'#c9f0fa');
 // bench
 rrect(c,66,424,108,16,6,'#8a5a2b');rrect(c,66,392,108,14,6,'#a9713d');
 rrect(c,74,406,92,18,8,D.has('bench')?'#2ec4b6':'#e63946');
 for(const dx of[76,152])rrect(c,dx,440,12,34,4,'#5b3418');
 // watering can
 const can=D.has('can')?'#e63946':'#2a9d8f';
 rrect(c,432,438,48,36,8,can);tri(c,480,446,512,428,484,462,can);ring(c,428,452,15,can,7);line(c,444,438,468,424,can,7);
 for(let i=0;i<6;i++)circ(c,514+R()*16,436+R()*26,3,'#7fd4f7');
 // mushrooms + snail
 const mn=D.has('mushroom')?4:2;
 for(let i=0;i<mn;i++){const x=522+i*24;rrect(c,x-6,458,12,22,5,'#fff3d6');c.fillStyle='#e63946';c.beginPath();c.arc(x,458,17,Math.PI,0);c.fill();circ(c,x-6,448,3.4,'#fff');circ(c,x+6,444,2.8,'#fff');}
 if(D.has('snail')){ell(c,395,484,24,11,'#c9a86a');circ(c,386,474,16,'#ff8c42');c.strokeStyle='#c75b12';c.lineWidth=3;c.beginPath();c.arc(386,474,9,0,5);c.stroke();line(c,414,476,420,460,'#c9a86a',4);circ(c,421,458,4,'#333');}
 glow(c,300,220,350,'rgba(255,240,180,.16)');
}};

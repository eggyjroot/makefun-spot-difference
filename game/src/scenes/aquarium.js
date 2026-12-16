// Scene 2: The Midnight Aquarium — fish, coral, turtle, treasure.
import{grad,circ,ell,rrect,tri,line,ring,glow,text,star,rng}from'../paint.js';
function fish(c,x,y,s,col,dir=1){ell(c,x,y,26*s,13*s,col);tri(c,x-dir*24*s,y,x-dir*42*s,y-14*s,x-dir*42*s,y+14*s,col);circ(c,x+dir*14*s,y-3*s,3.4*s,'#10222e');c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3*s;c.beginPath();c.arc(x+dir*4*s,y,10*s,-1,1);c.stroke();}
export const aquarium={id:'aquarium',name:'The Midnight Aquarium',sub:'After closing time',time:145,
diffs:[
{id:'turtle',x:430,y:150,r:42,label:'Turtle lost its spots'},
{id:'chest',x:110,y:452,r:38,label:'Treasure chest opened'},
{id:'fishcol',x:180,y:180,r:34,label:'A fish changed colour'},
{id:'bubble',x:320,y:110,r:30,label:'Bubble ring appeared'},
{id:'starfish',x:520,y:462,r:32,label:'Starfish moved'},
{id:'jelly',x:90,y:120,r:34,label:'Jellyfish turned pink'},
{id:'anchor',x:300,y:448,r:36,label:'Anchor flipped'},
{id:'crab',x:215,y:468,r:32,label:'Crab gained a hat'},
{id:'plant',x:555,y:330,r:34,label:'Seaweed grew a flower'},
{id:'pearl',x:395,y:462,r:30,label:'Pearl in the shell'},
{id:'stripe',x:265,y:270,r:32,label:'Stripes vanished'},
{id:'seahorse',x:480,y:285,r:32,label:'Seahorse appeared'}],
paint(c,w,h,D){const R=rng(23);
 grad(c,0,0,w,h,[[0,'#062a4a'],[.6,'#0a4d68'],[1,'#04263b']]);
 for(let i=0;i<6;i++){c.fillStyle='rgba(160,230,255,.07)';c.beginPath();c.moveTo(60+i*95,0);c.lineTo(110+i*95,0);c.lineTo(70+i*95,h);c.lineTo(10+i*95,h);c.fill();}
 for(let i=0;i<70;i++)circ(c,R()*w,R()*h,1+R()*2.4,'rgba(200,240,255,.5)');
 // sand + rocks
 grad(c,0,452,w,68,[[0,'#c9a86a'],[1,'#8a6d3b']]);
 for(let i=0;i<14;i++)ell(c,R()*w,470+R()*40,16+R()*30,8+R()*10,'rgba(90,70,40,.5)');
 // coral gardens
 const corals=[[52,'#ff6b9d'],[150,'#ff8c42'],[355,'#c77dff'],[545,'#ff6b9d']];
 for(const[x,col]of corals){for(let i=0;i<7;i++){const bx=x+(R()-.5)*56;line(c,bx,470,bx+(R()-.5)*36,470-40-R()*70,col,7);circ(c,bx+(R()-.5)*30,428-R()*40,6,col);}}
 // seaweed
 for(let i=0;i<9;i++){const x=24+i*70;c.strokeStyle='#1f9d63';c.lineWidth=7;c.beginPath();c.moveTo(x,478);c.quadraticCurveTo(x+18,400,x-8,330-R()*60);c.stroke();}
 if(D.has('plant')){for(let i=0;i<5;i++)ell(c,555+Math.cos(i*1.26)*13,330+Math.sin(i*1.26)*13,10,6,'#ffd166',i);circ(c,555,330,7,'#ff6b9d');}
 // fish school
 const cols=['#ffb703','#fb8500','#4cc9f0','#f72585','#80ed99'];
 for(let i=0;i<16;i++){const x=60+R()*480,y=90+R()*300;fish(c,x,y,.55+R()*.5,cols[i%5],i%3?-1:1);}
 fish(c,180,180,1.05,D.has('fishcol')?'#8338ec':'#ffb703',1);
 // striped fish
 fish(c,265,270,1,'#f1fa8c',1);if(!D.has('stripe'))for(let i=-1;i<2;i++)line(c,265+i*13,256,265+i*13,284,'#22223b',6);
 // jellyfish
 const jelly=D.has('jelly')?'rgba(255,110,180,.9)':'rgba(140,220,255,.85)';
 c.fillStyle=jelly;c.beginPath();c.arc(90,112,30,Math.PI,0);c.fill();
 for(let i=0;i<5;i++){c.strokeStyle=jelly;c.lineWidth=4;c.beginPath();c.moveTo(68+i*11,112);c.quadraticCurveTo(62+i*11,140,70+i*11,168);c.stroke();}
 circ(c,82,102,3,'#123');circ(c,98,102,3,'#123');
 // turtle
 ell(c,430,150,58,36,'#2a9d4a');ell(c,430,146,44,27,'#57cc6a');circ(c,492,142,15,'#57cc6a');circ(c,497,138,3,'#123');
 ell(c,392,182,20,10,'#57cc6a',.6);ell(c,468,182,20,10,'#57cc6a',-.6);
 if(!D.has('turtle'))for(const[dx,dy]of[[-24,-8],[0,4],[24,-10],[-8,-18],[14,12]])circ(c,430+dx,146+dy,8,'#1f7a38');
 // bubbles
 for(let i=0;i<22;i++)ring(c,R()*w,R()*430,3+R()*7,'rgba(200,240,255,.65)',2);
 if(D.has('bubble'))ring(c,320,110,26,'rgba(255,255,255,.95)',5);
 if(D.has('seahorse')){c.strokeStyle='#ffb703';c.lineWidth=9;c.beginPath();c.arc(480,285,20,2.4,6.4);c.stroke();circ(c,496,264,10,'#ffb703');tri(c,504,264,520,270,504,274,'#fb8500');star(c,480,252,9,'#ffd166');}
 // chest
 rrect(c,66,438,88,44,6,'#7a4a21');rrect(c,66,438,88,14,6,'#5b3418');
 if(D.has('chest')){c.save();c.translate(110,438);c.rotate(-.5);rrect(c,-44,-26,88,26,8,'#8a5a2b');c.restore();for(let i=0;i<9;i++)circ(c,80+R()*60,434-R()*14,6,'#ffd166');}
 rrect(c,102,452,16,20,3,'#ffd166');
 // anchor
 c.save();c.translate(300,448);if(D.has('anchor'))c.scale(-1,1);line(c,0,-34,0,26,'#9aa5b1',8);ring(c,0,-42,10,'#9aa5b1',5);line(c,-24,-18,24,-18,'#9aa5b1',6);c.strokeStyle='#9aa5b1';c.lineWidth=8;c.beginPath();c.arc(0,4,30,.25,Math.PI-.25);c.stroke();c.restore();
 // crab + shell pearl
 ell(c,215,468,26,16,'#e63946');circ(c,204,452,6,'#fff');circ(c,226,452,6,'#fff');circ(c,204,452,3,'#111');circ(c,226,452,3,'#111');
 circ(c,182,458,13,'#e63946');circ(c,248,458,13,'#e63946');
 if(D.has('crab')){rrect(c,196,428,38,8,3,'#22223b');rrect(c,204,408,22,22,3,'#2b2d42');}
 ell(c,395,468,30,16,'#f4a7c3');ell(c,395,456,30,15,'#ffc8dd');if(D.has('pearl')){circ(c,395,462,10,'#fff');glow(c,395,462,26,'rgba(255,255,255,.5)');}
 star(c,D.has('starfish')?452:520,462,24,'#ff8c42');circ(c,D.has('starfish')?452:520,462,4,'#c75b12');
 glow(c,300,180,330,'rgba(80,200,255,.12)');
}};

// Scene 5: The Corner Bakery — shelves, cakes, jars, cat.
import{grad,circ,ell,rrect,tri,line,ring,glow,text,person,star,rng}from'../paint.js';
function loaf(c,x,y,s,col){ell(c,x,y,26*s,15*s,col);for(let i=-1;i<2;i++)line(c,x+i*12*s-5*s,y-8*s,x+i*12*s+3*s,y-2*s,'rgba(90,50,20,.6)',3*s);}
function cake(c,x,y,s,col,top){rrect(c,x-26*s,y-8*s,52*s,26*s,5*s,col);ell(c,x,y-8*s,26*s,9*s,top);circ(c,x,y-20*s,6*s,'#e63946');line(c,x,y-24*s,x+5*s,y-32*s,'#2a9d4a',3*s);}
export const bakery={id:'bakery',name:'The Corner Bakery',sub:'First batch, 6 a.m.',time:130,
diffs:[
{id:'cat',x:505,y:430,r:36,label:'Cat changed colour'},
{id:'clock',x:300,y:84,r:30,label:'Clock shows another hour'},
{id:'cake',x:110,y:272,r:36,label:'Cake lost its cherry'},
{id:'jar',x:430,y:180,r:32,label:'Jar lid turned blue'},
{id:'awning',x:110,y:96,r:36,label:'Awning stripe missing'},
{id:'bread',x:250,y:190,r:34,label:'A loaf vanished'},
{id:'sign',x:470,y:92,r:34,label:'Open sign flipped'},
{id:'cup',x:335,y:392,r:30,label:'Coffee steam appeared'},
{id:'plant',x:70,y:330,r:32,label:'Plant grew a flower'},
{id:'baker',x:300,y:300,r:34,label:'Baker moustache grew'},
{id:'donut',x:190,y:392,r:32,label:'Donut sprinkles changed'},
{id:'mouse',x:120,y:462,r:30,label:'A mouse appeared'}],
paint(c,w,h,D){const R=rng(53);
 grad(c,0,0,w,h,[[0,'#f7e3c3'],[.6,'#f2d5ae'],[1,'#e3bd8a']]);
 for(let i=0;i<10;i++)line(c,i*66,0,i*66,h,'rgba(160,110,60,.16)',3);
 // awning
 for(let i=0;i<10;i++){const missing=D.has('awning')&&i===1;c.fillStyle=missing?'#f7e3c3':(i%2?'#c0392b':'#fff8e7');c.beginPath();c.moveTo(i*60,36);c.lineTo(i*60+60,36);c.lineTo(i*60+52,86);c.arc(i*60+30,86,22,0,Math.PI);c.lineTo(i*60+8,86);c.closePath();c.fill();}
 // clock + sign
 circ(c,300,84,28,'#fff8e7');ring(c,300,84,28,'#8a5a2b',5);
 const ca=D.has('clock')?1.8:-1.9;line(c,300,84,300+Math.cos(ca)*17,84+Math.sin(ca)*17,'#333',4);line(c,300,84,300,68,'#333',3);
 rrect(c,424,66,92,52,8,'#274156');text(c,D.has('sign')?'CLOSED':'OPEN',470,92,21,'#ffd166');
 // shelves
 for(const y of[212,322]){rrect(c,36,y,528,14,5,'#8a5a2b');for(let i=0;i<6;i++)tri(c,60+i*96,y,76+i*96,y,68+i*96,y+22,'#6b3a24');}
 // top shelf loaves + jars
 const loaves=D.has('bread')?4:5;
 for(let i=0;i<loaves;i++)loaf(c,92+i*62,196,1,['#d99a4e','#c97e35','#e5b06a'][i%3]);
 for(let i=0;i<3;i++){const x=392+i*62;rrect(c,x-20,158,40,54,8,'rgba(255,255,255,.55)');for(let j=0;j<6;j++)circ(c,x-10+R()*20,176+R()*28,6,['#e63946','#ffd166','#2ec4b6'][i]);
  rrect(c,x-22,148,44,14,5,(i===1&&D.has('jar'))?'#4361ee':'#c0392b');}
 // middle shelf cakes
 cake(c,110,292,1,'#f4a7c3','#fff');cake(c,205,292,.92,'#8a5a2b','#f7ead2');cake(c,470,292,1,'#a7d8f4','#fff');cake(c,545,296,.8,'#c3e6a5','#fff8e7');
 if(!D.has('cake')){circ(c,150,300,1,'#000');}
 // cherry diff marker: extra cherry cluster left cake handled by cake(); remove by overpaint
 if(D.has('cake')){circ(c,110,262,9,'#f4a7c3');}
 // baker centre
 person(c,300,282,1.25,'#f2c49b','#fff8e7','#4a2c14');
 rrect(c,278,224,44,30,8,'#fff');ell(c,300,224,30,13,'#fff');
 const mw=D.has('baker')?30:18;ell(c,300,300,mw,7,'#4a2c14');
 rrect(c,272,326,56,44,8,'#c0392b');text(c,'BAKE',300,348,15,'#fff');
 // counter
 grad(c,0,404,w,116,[[0,'#7a4a21'],[1,'#4a2c14']]);rrect(c,0,396,w,18,6,'#a9713d');
 // display case
 rrect(c,48,340,210,62,10,'rgba(200,235,255,.35)');ring(c,0,0,0,'#000',0);
 c.strokeStyle='rgba(120,90,50,.7)';c.lineWidth=4;c.strokeRect(48,340,210,62);
 for(let i=0;i<4;i++){const x=84+i*48;ring(c,x,372,17,'#e5b06a',11);
  const spr=D.has('donut')&&i===2?'#2ec4b6':'#f72585';
  for(let j=0;j<7;j++)circ(c,x-11+R()*22,361+R()*22,2.6,spr);}
 // coffee cup
 rrect(c,312,378,46,34,7,'#fff');ring(c,364,394,12,'#fff',6);ell(c,335,378,23,7,'#6b3a24');
 if(D.has('cup'))for(let i=0;i<3;i++){c.strokeStyle='rgba(120,120,120,.85)';c.lineWidth=3;c.beginPath();c.moveTo(326+i*9,368);c.quadraticCurveTo(320+i*9,352,328+i*9,338);c.stroke();}
 // plant
 rrect(c,48,352,44,40,6,'#c0392b');
 for(let i=0;i<7;i++){const a=-.4-i*.35;ell(c,70+Math.cos(a)*30,330+Math.sin(a)*30,17,8,'#2a9d4a',a);}
 if(D.has('plant')){for(let i=0;i<5;i++)ell(c,70+Math.cos(i*1.26)*12,318+Math.sin(i*1.26)*12,10,6,'#ff6b9d',i);circ(c,70,318,6,'#ffd166');}
 // cat on counter
 const cat=D.has('cat')?'#f4f4f4':'#3a3a4a';
 ell(c,505,438,42,22,cat);circ(c,542,422,19,cat);tri(c,530,408,534,392,542,406,cat);tri(c,546,406,554,392,558,408,cat);
 circ(c,536,422,3,'#ffd166');circ(c,550,422,3,'#ffd166');
 c.strokeStyle=cat;c.lineWidth=8;c.beginPath();c.arc(466,430,20,2.4,5.6);c.stroke();
 line(c,534,432,522,430,'rgba(150,150,150,.8)',2);line(c,552,432,564,430,'rgba(150,150,150,.8)',2);
 if(D.has('mouse')){ell(c,120,466,22,13,'#9aa5b1');circ(c,140,460,10,'#9aa5b1');circ(c,134,450,6,'#ffc8dd');circ(c,143,459,2.4,'#111');c.strokeStyle='#f4a7c3';c.lineWidth=3;c.beginPath();c.moveTo(98,466);c.quadraticCurveTo(76,458,72,442);c.stroke();}
 // hanging lamps
 for(const x of[150,450]){line(c,x,0,x,34,'#333',3);tri(c,x-22,58,x+22,58,x,30,'#274156');glow(c,x,66,42,'rgba(255,205,110,.5)');}
 glow(c,300,240,340,'rgba(255,190,90,.14)');
}};

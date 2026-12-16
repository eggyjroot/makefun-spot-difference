// Scene 1: The Orchestra Pit — curtains, rows of players, stands, lamps.
import{grad,circ,ell,rrect,tri,line,ring,glow,text,person,star,rng}from'../paint.js';
export const orchestra={id:'orchestra',name:'The Orchestra Pit',sub:'Second chair, first rehearsal',time:150,
diffs:[
{id:'bow',x:118,y:300,r:34,label:'A bow has vanished'},
{id:'cello',x:486,y:352,r:40,label:'Cello changed colour'},
{id:'lamp',x:300,y:74,r:30,label:'Chandelier lost a candle'},
{id:'note',x:205,y:150,r:30,label:'A floating note moved'},
{id:'hat',x:392,y:238,r:30,label:'The conductor gained a hat'},
{id:'drum',x:82,y:430,r:36,label:'Drum skin turned teal'},
{id:'stand',x:268,y:368,r:32,label:'Sheet music flipped'},
{id:'curtain',x:548,y:170,r:34,label:'Curtain tie changed'},
{id:'glasses',x:180,y:238,r:28,label:'Glasses appeared'},
{id:'rose',x:505,y:452,r:30,label:'A rose on the stage'},
{id:'clock',x:300,y:196,r:28,label:'Clock hands differ'},
{id:'scarf',x:330,y:300,r:30,label:'Scarf turned gold'}],
paint(c,w,h,D){const R=rng(11);
 grad(c,0,0,w,h,[[0,'#2a1430'],[.55,'#4a1e3c'],[1,'#1c0f24']]);
 // backdrop arches + stars
 for(let i=0;i<5;i++){const x=70+i*115;c.strokeStyle='rgba(255,205,120,.35)';c.lineWidth=5;c.beginPath();c.arc(x,210,52,Math.PI,0);c.stroke();line(c,x-52,210,x-52,430,'rgba(255,205,120,.22)',5);line(c,x+52,210,x+52,430,'rgba(255,205,120,.22)',5);}
 for(let i=0;i<46;i++)star(c,R()*w,R()*300,2+R()*2.5,'rgba(255,225,160,.75)');
 // curtains
 for(const s of[0,1]){const x=s?w:0,d=s?-1:1;for(let i=0;i<7;i++){c.fillStyle=i%2?'#7e1836':'#9c2145';c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+d*(58-i*5),h*.45,x+d*(30-i*3),h);c.lineTo(x,h);c.closePath();c.fill();}}
 const tie=D.has('curtain')?'#2ec4b6':'#f4c95d';circ(c,548,170,10,tie);line(c,548,170,548,205,tie,5);
 // chandelier
 line(c,300,0,300,44,'#d9a441',4);ell(c,300,62,74,15,'#8a5a1e');
 const candles=D.has('lamp')?6:7;for(let i=0;i<candles;i++){const x=240+i*(120/Math.max(1,candles-1));rrect(c,x-3,38,6,20,2,'#fff3d6');glow(c,x,32,20,'rgba(255,190,80,.55)');ell(c,x,32,4,7,'#ffb703');}
 // clock
 circ(c,300,196,24,'#f7ead2');ring(c,300,196,24,'#8a5a1e',4);
 const ha=D.has('clock')?2.4:-1.1;line(c,300,196,300+Math.cos(ha)*15,196+Math.sin(ha)*15,'#33241a',4);line(c,300,196,300,182,'#33241a',3);
 // floating notes
 const notes=[[150,120],[205,150],[430,110],[478,160],[96,190]];
 notes.forEach(([x,y],i)=>{let nx=x,ny=y;if(i===1&&D.has('note')){nx+=34;ny-=26;}text(c,'♪',nx,ny,34,i%2?'#ffd166':'#ff8fab');});
 // stage floor
 grad(c,0,438,w,82,[[0,'#6b3a24'],[1,'#3d2013']]);
 for(let i=0;i<9;i++)line(c,0,448+i*9,w,448+i*9,'rgba(0,0,0,.25)',2);
 // back row players
 const skins=['#f2c49b','#c68642','#8d5524','#ffdbac'],cloth=['#274156','#5b2333','#1f4d3a','#3d348b'];
 for(let i=0;i<6;i++){const x=92+i*84;person(c,x,252,.92,skins[i%4],cloth[i%4],'#2b2118');
   // violin
   ell(c,x+24,282,20,12,'#a85b2a',-.5);line(c,x+34,272,x+52,258,'#6b3a24',4);}
 if(D.has('hat')){rrect(c,366,196,52,10,4,'#14161f');rrect(c,376,168,32,30,4,'#1d2030');rrect(c,376,188,32,8,2,'#f4c95d');}
 if(D.has('glasses')){ring(c,174,239,8,'#111',3);ring(c,190,239,8,'#111',3);line(c,182,239,182,239,'#111',3);}
 // front row
 for(let i=0;i<5;i++){const x=118+i*92;person(c,x,338,1.05,skins[(i+1)%4],cloth[(i+2)%4],'#171310');
   rrect(c,x+8,356,42,30,3,'#f7ead2');line(c,x+14,364,x+44,364,'#777',2);line(c,x+14,372,x+44,372,'#999',2);}
 if(!D.has('bow'))line(c,96,322,142,278,'#e8dcc0',4);
 const scarf=D.has('scarf')?'#f4c95d':'#c0392b';rrect(c,314,286,34,12,6,scarf);
 // music stand flipped
 c.save();c.translate(268,368);if(D.has('stand'))c.scale(-1,1);rrect(c,-24,-16,48,32,3,'#fff8e7');text(c,'♫',0,1,24,'#444');c.restore();line(c,268,384,268,420,'#222',4);
 // cello right
 const cello=D.has('cello')?'#2a9d8f':'#9c4a1f';ell(c,486,366,26,38,cello);ell(c,486,338,18,22,cello);line(c,486,338,486,292,'#5b3418',6);circ(c,486,366,8,'#3d2013');
 // drum left
 ell(c,82,430,42,20,D.has('drum')?'#2ec4b6':'#f1e3c6');rrect(c,40,430,84,34,6,'#7e1836');line(c,52,408,76,428,'#e8dcc0',4);line(c,112,408,88,428,'#e8dcc0',4);
 if(D.has('rose')){circ(c,505,452,10,'#e63946');line(c,505,460,492,478,'#2a9d4a',4);ell(c,498,470,9,5,'#2a9d4a',-.6);}
 // grand piano + harp + audience silhouettes
 c.fillStyle='#14161f';c.beginPath();c.moveTo(150,428);c.quadraticCurveTo(250,392,300,428);c.lineTo(300,444);c.lineTo(150,444);c.closePath();c.fill();
 rrect(c,158,430,120,10,3,'#f7ead2');for(let i=0;i<12;i++)line(c,166+i*10,430,166+i*10,440,'#222',3);
 line(c,168,444,168,472,'#14161f',7);line(c,286,444,286,472,'#14161f',7);
 c.strokeStyle='#d9a441';c.lineWidth=6;c.beginPath();c.moveTo(392,448);c.quadraticCurveTo(356,360,404,300);c.stroke();line(c,392,448,404,300,'#d9a441',5);
 for(let i=0;i<6;i++)line(c,394+i*2,440-i*22,402,306+i*4,'rgba(255,240,200,.75)',1.6);
 for(let i=0;i<11;i++){const x=36+i*54;circ(c,x,506,17,'rgba(8,4,14,.92)');ell(c,x,532,24,16,'rgba(8,4,14,.92)');}
 glow(c,300,240,320,'rgba(255,180,90,.13)');
}};

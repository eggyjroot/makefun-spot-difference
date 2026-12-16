// Scene 3: The Night Train — dining car, windows, luggage, lamps.
import{grad,circ,ell,rrect,tri,line,ring,glow,text,person,star,rng}from'../paint.js';
export const train={id:'train',name:'The Night Train',sub:'Dining car, carriage 7',time:140,
diffs:[
{id:'moon',x:118,y:118,r:34,label:'Moon changed phase'},
{id:'clock',x:300,y:92,r:30,label:'Station clock differs'},
{id:'cat',x:470,y:392,r:34,label:'A cat on the seat'},
{id:'lamp',x:205,y:150,r:30,label:'Lamp shade turned red'},
{id:'suitcase',x:92,y:438,r:36,label:'Suitcase stickers changed'},
{id:'tea',x:335,y:330,r:30,label:'Teapot lost its steam'},
{id:'hat',x:150,y:292,r:30,label:'Passenger hat colour'},
{id:'window',x:478,y:132,r:34,label:'A star outside vanished'},
{id:'menu',x:255,y:330,r:30,label:'Menu card flipped'},
{id:'flower',x:420,y:322,r:30,label:'Table flower changed'},
{id:'ticket',x:520,y:300,r:30,label:'Ticket on the table'},
{id:'curtain',x:300,y:150,r:32,label:'Curtain pattern differs'}],
paint(c,w,h,D){const R=rng(37);
 grad(c,0,0,w,h,[[0,'#1d2b45'],[.5,'#31456b'],[1,'#16213a']]);
 // wood panels
 for(let i=0;i<8;i++)line(c,i*80,0,i*80,h,'rgba(0,0,0,.28)',3);
 grad(c,0,430,w,90,[[0,'#5b3a24'],[1,'#33200f']]);
 for(let i=0;i<7;i++)line(c,0,442+i*12,w,442+i*12,'rgba(0,0,0,.3)',2);
 // windows with night sky
 for(let i=0;i<3;i++){const x=52+i*186;
  rrect(c,x,58,150,168,16,'#0b1630');rrect(c,x+8,66,134,152,12,'#12264d');
  for(let s=0;s<16;s++)star(c,x+16+R()*118,76+R()*130,2+R()*2,'rgba(255,240,200,.85)');
  // passing hills
  ell(c,x+40,224,70,26,'#1d3a2a');ell(c,x+116,228,66,22,'#26503a');
  rrect(c,x,58,150,14,6,'#8a5a2b');rrect(c,x,212,150,14,6,'#8a5a2b');}
 // moon in first window
 circ(c,118,118,26,'#f7ead2');if(D.has('moon'))circ(c,130,110,22,'#12264d');glow(c,118,118,60,'rgba(247,234,210,.35)');
 if(!D.has('window'))star(c,478,132,13,'#ffe9a8');
 // curtains middle window
 const curt=D.has('curtain')?'#2ec4b6':'#b23a48';
 for(const s of[0,1]){const x=238+s*150,d=s?-1:1;for(let i=0;i<4;i++){c.fillStyle=i%2?curt:'#8e2f3c';c.beginPath();c.moveTo(x,58);c.quadraticCurveTo(x+d*30,140,x+d*16,226);c.lineTo(x,226);c.closePath();c.fill();}}
 // clock
 circ(c,300,92,27,'#f7ead2');ring(c,300,92,27,'#8a5a1e',5);
 const ca=D.has('clock')?.6:-2;line(c,300,92,300+Math.cos(ca)*17,92+Math.sin(ca)*17,'#222',4);line(c,300,92,300,76,'#222',3);
 // lamps
 for(const x of[205,420]){line(c,x,226,x,258,'#333',4);const shade=(x===205&&D.has('lamp'))?'#e63946':'#f4c95d';tri(c,x-24,282,x+24,282,x,252,shade);glow(c,x,292,44,'rgba(255,200,90,.45)');}
 // seats + passengers
 const skins=['#f2c49b','#c68642','#ffdbac','#8d5524'],cloth=['#6d3b47','#274156','#1f4d3a','#7a4a21'];
 for(let i=0;i<4;i++){const x=92+i*138;
  rrect(c,x-52,330,104,104,16,i%2?'#7e2f3c':'#5b2333');rrect(c,x-52,330,104,20,10,'rgba(255,255,255,.14)');
  person(c,x,302,1.02,skins[i],cloth[i],'#241a12');}
 // hat on passenger 1
 ell(c,150,276,26,8,D.has('hat')?'#2ec4b6':'#f4c95d');rrect(c,136,252,28,26,6,D.has('hat')?'#2ec4b6':'#e0aa3e');
 // tables
 for(const x of[180,335,470]){ell(c,x,392,72,20,'#f7ead2');rrect(c,x-6,392,12,52,4,'#4a2c14');}
 // teapot + steam
 ell(c,335,362,26,19,'#4cc9f0');tri(c,358,356,378,348,360,368,'#4cc9f0');ring(c,312,360,11,'#4cc9f0',5);circ(c,335,342,6,'#22223b');
 if(!D.has('tea'))for(let i=0;i<3;i++){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.beginPath();c.moveTo(326+i*9,334);c.quadraticCurveTo(320+i*9,318,328+i*9,304);c.stroke();}
 // menu card
 c.save();c.translate(255,330);if(D.has('menu'))c.scale(-1,1);rrect(c,-20,-28,40,56,4,'#fff8e7');text(c,'MENU',0,-14,11,'#7e2f3c');for(let i=0;i<3;i++)line(c,-13,-2+i*10,13,-2+i*10,'#bbb',3);c.restore();
 // flower vase
 rrect(c,412,348,16,30,5,'#4361ee');const fl=D.has('flower')?'#4cc9f0':'#ff6b9d';
 for(let i=0;i<5;i++)circ(c,420+Math.cos(i*1.26)*12,322+Math.sin(i*1.26)*12,9,fl);circ(c,420,322,7,'#ffd166');line(c,420,332,420,350,'#2a9d4a',4);
 if(D.has('ticket')){c.save();c.translate(520,300);c.rotate(-.25);rrect(c,-34,-15,68,30,4,'#ffe9a8');text(c,'NIGHT 7',0,0,13,'#7a4a21');c.restore();}
 // suitcase
 rrect(c,44,408,96,62,10,'#8a5a2b');rrect(c,44,432,96,10,3,'#5b3418');rrect(c,78,394,28,16,6,'#5b3418');
 const st=D.has('suitcase')?['#2ec4b6','#f72585']:['#ffd166','#4cc9f0'];
 circ(c,66,424,11,st[0]);star(c,112,452,12,st[1]);text(c,'7',66,425,13,'#333');
 // cat on seat
 if(D.has('cat')){ell(c,470,398,30,17,'#3a3a4a');circ(c,496,384,14,'#3a3a4a');tri(c,486,374,490,360,496,374,'#3a3a4a');tri(c,498,374,504,360,508,374,'#3a3a4a');circ(c,492,384,2.6,'#ffd166');circ(c,502,384,2.6,'#ffd166');c.strokeStyle='#3a3a4a';c.lineWidth=6;c.beginPath();c.arc(442,392,16,2.6,5.4);c.stroke();}
 // hanging straps + luggage rack
 rrect(c,36,24,528,12,6,'#8a5a2b');
 for(let i=0;i<5;i++){const x=90+i*105;line(c,x,36,x,58,'#d9a441',4);ring(c,x,66,9,'#d9a441',4);}
 glow(c,300,260,340,'rgba(255,190,90,.10)');
}};

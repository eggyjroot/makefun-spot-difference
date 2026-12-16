// Scene 4: The Paper Circus — ring, performers, balloons, bunting.
import{grad,circ,ell,rrect,tri,line,ring,glow,text,person,star,rng}from'../paint.js';
export const circus={id:'circus',name:'The Paper Circus',sub:'One night only',time:135,
diffs:[
{id:'balloon',x:96,y:130,r:34,label:'Balloon changed colour'},
{id:'flag',x:300,y:66,r:30,label:'Top flag flipped'},
{id:'juggle',x:205,y:250,r:36,label:'A juggling ball vanished'},
{id:'lion',x:455,y:390,r:42,label:'Lion lost its mane bow'},
{id:'hat',x:330,y:300,r:30,label:'Ringmaster hat taller'},
{id:'hoop',x:140,y:360,r:36,label:'Hoop turned gold'},
{id:'popcorn',x:540,y:452,r:32,label:'Popcorn overflowed'},
{id:'lights',x:420,y:110,r:32,label:'String light went out'},
{id:'drum',x:80,y:452,r:34,label:'Drum stars differ'},
{id:'rope',x:300,y:180,r:34,label:'Tightrope walker umbrella'},
{id:'ticket',x:520,y:250,r:30,label:'Poster price changed'},
{id:'dog',x:250,y:442,r:34,label:'Dog gained a collar'}],
paint(c,w,h,D){const R=rng(41);
 grad(c,0,0,w,h,[[0,'#241040'],[.55,'#3d1663'],[1,'#180a2e']]);
 // tent stripes backdrop
 for(let i=0;i<12;i++){c.fillStyle=i%2?'rgba(230,57,70,.20)':'rgba(247,234,210,.12)';c.beginPath();c.moveTo(300,30);c.lineTo(i*55-20,h);c.lineTo(i*55+35,h);c.closePath();c.fill();}
 for(let i=0;i<40;i++)star(c,R()*w,R()*260,2+R()*2.4,'rgba(255,230,170,.7)');
 // top flag
 line(c,300,18,300,86,'#d9a441',5);
 const fd=D.has('flag')?-1:1;tri(c,300,20,300+fd*52,34,300,50,'#e63946');star(c,300+fd*18,35,8,'#ffd166');
 // bunting + string lights
 for(let row=0;row<2;row++){const y=78+row*52;c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(300,y+52,600,y);c.stroke();
  for(let i=0;i<13;i++){const t=i/12,x=t*600,yy=y+Math.sin(t*Math.PI)*26;
   if(row===0)tri(c,x-11,yy,x+11,yy,x,yy+24,['#e63946','#ffd166','#2ec4b6','#f72585'][i%4]);
   else{const out=D.has('lights')&&i===8;circ(c,x,yy+8,6,out?'#555':'#ffe9a8');if(!out)glow(c,x,yy+8,18,'rgba(255,220,130,.5)');}}}
 // tightrope + walker
 line(c,90,196,510,196,'rgba(255,255,255,.85)',3);line(c,90,196,90,430,'#8a5a2b',7);line(c,510,196,510,430,'#8a5a2b',7);
 person(c,300,150,.9,'#f2c49b','#f72585','#2b2118');line(c,268,176,332,176,'#ffd166',5);
 if(D.has('rope')){c.fillStyle='#2ec4b6';c.beginPath();c.arc(300,116,44,Math.PI,0);c.fill();line(c,300,116,300,150,'#333',4);}
 else{c.fillStyle='#ffd166';c.beginPath();c.arc(300,116,34,Math.PI,0);c.fill();line(c,300,116,300,150,'#333',4);}
 // ring floor
 ell(c,300,452,272,58,'#c98a4b');ell(c,300,448,238,48,'#e0aa6e');ring(c,300,448,1,'#000',0);
 c.strokeStyle='#e63946';c.lineWidth=7;c.beginPath();c.ellipse(300,448,238,48,0,0,7);c.stroke();
 for(let i=0;i<26;i++)circ(c,70+R()*460,420+R()*66,3+R()*4,'rgba(120,70,30,.45)');
 // juggler
 person(c,205,300,1.05,'#c68642','#2ec4b6','#171310');
 const balls=D.has('juggle')?4:5;
 for(let i=0;i<balls;i++){const a=i/(balls)*Math.PI*1.5-.4;circ(c,205+Math.cos(a)*52,250+Math.sin(a)*34,11,['#e63946','#ffd166','#4cc9f0','#80ed99','#f72585'][i]);}
 // ringmaster
 person(c,330,330,1.12,'#ffdbac','#7e1836','#3a2a1a');
 const hh=D.has('hat')?58:36;rrect(c,306,330-62-hh,48,hh,5,'#14161f');rrect(c,296,266,68,10,5,'#14161f');rrect(c,306,254,48,12,3,'#ffd166');
 line(c,356,352,392,318,'#d9a441',5);star(c,396,314,10,'#ffd166');
 // lion
 ell(c,455,404,52,30,'#e0aa3e');circ(c,508,382,30,'#b5651d');circ(c,508,382,21,'#f2c49b');
 circ(c,500,378,3,'#222');circ(c,516,378,3,'#222');ell(c,508,390,8,5,'#8a4b3a');
 line(c,406,398,376,372,'#e0aa3e',7);circ(c,374,370,9,'#b5651d');
 for(const dx of[-34,-12,14,36])rrect(c,455+dx-8,424,16,30,6,'#e0aa3e');
 if(!D.has('lion')){tri(c,486,352,470,338,472,360,'#f72585');tri(c,486,352,502,338,500,360,'#f72585');circ(c,486,352,6,'#ffd166');}
 // hoop
 ring(c,140,360,42,D.has('hoop')?'#ffd166':'#f72585',9);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;circ(c,140+Math.cos(a)*42,360+Math.sin(a)*42,5,'#fff');}
 // balloons
 const bc=D.has('balloon')?'#2ec4b6':'#e63946';
 ell(c,96,130,30,38,bc);tri(c,90,166,102,166,96,178,bc);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(96,178);c.quadraticCurveTo(84,210,96,238);c.stroke();ell(c,84,116,9,15,'rgba(255,255,255,.45)',-.4);
 ell(c,540,150,24,31,'#ffd166');ell(c,500,116,20,26,'#4cc9f0');
 // poster
 rrect(c,488,214,64,84,5,'#f7ead2');text(c,'CIRCUS',520,234,15,'#7e1836');star(c,520,258,14,'#e63946');text(c,D.has('ticket')?'9¢':'5¢',520,284,18,'#333');
 // drum
 rrect(c,44,428,72,48,7,'#274156');ell(c,80,428,36,13,'#f7ead2');
 const dn=D.has('drum')?2:3;for(let i=0;i<dn;i++)star(c,60+i*20,452,8,'#ffd166');
 // popcorn
 tri(c,516,428,564,428,552,486,'#fff');tri(c,528,428,540,428,540,486,'#e63946');tri(c,540,428,552,428,552,486,'#e63946');
 const pn=D.has('popcorn')?13:8;for(let i=0;i<pn;i++)circ(c,520+R()*42,424-R()*(D.has('popcorn')?26:12),8,'#fff3d6');
 // dog
 ell(c,250,452,30,17,'#f7ead2');circ(c,280,440,15,'#f7ead2');ell(c,272,428,7,13,'#8a5a2b',.4);circ(c,284,438,3,'#222');circ(c,294,444,4,'#222');
 for(const dx of[-18,16])rrect(c,250+dx-5,462,10,20,4,'#f7ead2');
 if(D.has('dog'))rrect(c,262,448,20,9,4,'#e63946');
 glow(c,300,250,340,'rgba(255,190,90,.12)');
}};

// Shared canvas painters: gradients, shapes, figures, glow.
export function grad(c,x,y,w,h,stops){const g=c.createLinearGradient(x,y,x,y+h);for(const[o,col]of stops)g.addColorStop(o,col);c.fillStyle=g;c.fillRect(x,y,w,h);}
export function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
export function ell(c,x,y,rx,ry,col,rot=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fill();}
export function rrect(c,x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
export function tri(c,x1,y1,x2,y2,x3,y3,col){c.fillStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fill();}
export function line(c,x1,y1,x2,y2,col,w=3){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
export function ring(c,x,y,r,col,w=4){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,7);c.stroke();}
export function glow(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
export function text(c,s,x,y,size,col,align='center',weight=800){c.fillStyle=col;c.font=`${weight} ${size}px Georgia,serif`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);}
export function person(c,x,y,s,skin,cloth,hair){ // seated figure, s = scale
  ell(c,x,y+34*s,20*s,26*s,cloth);circ(c,x,y,13*s,skin);
  c.fillStyle=hair;c.beginPath();c.arc(x,y-3*s,13*s,Math.PI,0);c.fill();
  circ(c,x-4.5*s,y+1*s,1.6*s,'#26221f');circ(c,x+4.5*s,y+1*s,1.6*s,'#26221f');
  c.strokeStyle='#8a4b3a';c.lineWidth=1.6*s;c.beginPath();c.arc(x,y+4*s,5*s,0.2,Math.PI-0.2);c.stroke();}
export function star(c,x,y,r,col){c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;c[i?'lineTo':'moveTo'](x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
export function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

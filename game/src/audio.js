// Tiny WebAudio chimes: find, miss, hint, win. No audio files.
let ctx=null;
function tone(f,t=0.16,type='sine',gain=0.12,delay=0){try{ctx??=new AudioContext();const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(gain,ctx.currentTime+delay);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+delay+t);o.connect(g).connect(ctx.destination);o.start(ctx.currentTime+delay);o.stop(ctx.currentTime+delay+t);}catch{}}
export const sfx={
 find(combo=1){tone(660+combo*60,.18,'sine',.14);tone(990+combo*60,.22,'sine',.1,.07);},
 miss(){tone(160,.2,'triangle',.12);},
 hint(){tone(880,.3,'sine',.08);},
 win(){[523,659,784,1046].forEach((f,i)=>tone(f,.35,'sine',.13,i*.13));},
 click(){tone(440,.07,'sine',.06);}
};

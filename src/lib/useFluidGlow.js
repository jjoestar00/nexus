import {useEffect} from 'react';
// Lights the active button with the palette colour of the fluid behind it. Reads pixels only while a button is active.
const PALETTE=[['#ff2bd6',312],['#7c4dff',256],['#00e5ff',186],['#39ff14',111]];
const hue=(r,g,b)=>{const max=Math.max(r,g,b),d=max-Math.min(r,g,b);if(!d)return 0;const h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;return(h*60+360)%360};
export default function useFluidGlow(){useEffect(()=>{
 const probe=document.createElement('canvas');probe.width=probe.height=12;const ctx=probe.getContext('2d');
 let el=null,timer,off,raf,tapped=false;
 const sample=()=>{const c=document.querySelector('[data-fluid] canvas');if(!el||!c)return;
  const b=el.getBoundingClientRect(),v=c.getBoundingClientRect(),k=c.width/v.width,m=28;
  const x=Math.max(0,(b.left-v.left-m)*k),y=Math.max(0,(b.top-v.top-m)*k),w=Math.min(c.width-x,(b.width+m*2)*k),h=Math.min(c.height-y,(b.height+m*2)*k);
  if(w<1||h<1)return;ctx.clearRect(0,0,12,12);ctx.drawImage(c,x,y,w,h,0,0,12,12);const d=ctx.getImageData(0,0,12,12).data;
  let R=0,G=0,B=0,W=0;for(let i=0;i<d.length;i+=4){const n=(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]))*(d[i+3]/255);R+=d[i]*n;G+=d[i+1]*n;B+=d[i+2]*n;W+=n}
  if(W<600)return; // only black behind: keep the previous colour
  const h0=hue(R/W,G/W,B/W),dist=p=>Math.min(Math.abs(p-h0),360-Math.abs(p-h0));
  el.style.setProperty('--glow',PALETTE.reduce((a,p)=>dist(p[1])<dist(a[1])?p:a)[0]);};
 // The frame callback is queued from a timer so that it runs after the fluid has drawn
 const tick=()=>{raf=requestAnimationFrame(sample)};
 const stop=()=>{clearInterval(timer);clearTimeout(off);cancelAnimationFrame(raf);el?.removeAttribute('data-glow');el=null;tapped=false};
 const start=t=>{if(!t||t===el||t.disabled)return;stop();el=t;t.setAttribute('data-glow','');tick();timer=setInterval(tick,140)};
 const find=e=>e.target.closest?.('.btn');
 const over=e=>{if(e.pointerType!=='touch')start(find(e))};
 const out=e=>{if(e.pointerType!=='touch'&&el&&!el.contains(e.relatedTarget))stop()};
 const down=e=>{const t=find(e);if(e.pointerType==='touch'&&t){start(t);tapped=true;clearTimeout(off);off=setTimeout(stop,900)}};
 const focus=e=>{if(e.target.matches?.('.btn:focus-visible'))start(e.target)},blur=e=>{if(e.target===el&&!tapped)stop()};
 const spot=e=>{const t=e.target.closest?.('.lift,.btn');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')};
 const on=[['pointermove',spot],['pointerdown',spot],['pointerover',over],['pointerout',out],['pointerdown',down],['focusin',focus],['focusout',blur]];
 on.forEach(([n,f])=>document.addEventListener(n,f));return()=>{stop();on.forEach(([n,f])=>document.removeEventListener(n,f))};
},[]);}

import {useEffect,useRef} from 'react';
import {createFluid} from '../lib/fluid/engine';
import {SETTINGS} from './NeonFluidBackground.settings';
// Full-page host: fixed behind the site; the pointer is read on <body> so content stays clickable.
export default function NeonFluidBackground(){
 const box=useRef(null);
 useEffect(()=>{const canvas=document.createElement('canvas');canvas.style.cssText='display:block;width:100%;height:100%';box.current.appendChild(canvas);
  const engine=createFluid(document.body,canvas,SETTINGS,{reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches});
  if(typeof engine==='string'){canvas.remove();box.current.dataset.fallback=engine;return}
  return()=>{engine.dispose();canvas.remove()}},[]);
 return <div aria-hidden="true" data-fluid className="fixed inset-x-0 top-0 h-[100lvh] z-0 pointer-events-none bg-black">
  <div ref={box} className="absolute inset-0 data-[fallback]:bg-[radial-gradient(circle_at_20%_25%,rgba(255,43,214,.35),transparent_45%),radial-gradient(circle_at_80%_35%,rgba(0,229,255,.28),transparent_45%),radial-gradient(circle_at_50%_85%,rgba(124,77,255,.35),transparent_50%)]"/>
  <div className="absolute inset-0 bg-black/30"/></div>;
}

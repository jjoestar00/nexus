import {useEffect,useRef,useState} from 'react';
import hd from '../assets/earth-1080.mp4';import sd from '../assets/earth-720.mp4';import webm from '../assets/earth-720.webm';import poster from '../assets/earth-poster.jpg';
export default function HeroVideo(){
 const ref=useRef(null),[failed,setFailed]=useState(false);
 const [still]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[small]=useState(()=>innerWidth<768);
 useEffect(()=>{const v=ref.current;if(!v)return;v.muted=true;
  const play=()=>{if(v.paused&&!document.hidden)v.play().catch(()=>{})}; // blocked autoplay: poster stays until first touch
  const events=['pointerdown','touchstart','visibilitychange'];events.forEach(e=>document.addEventListener(e,play,{passive:true}));play();
  return()=>events.forEach(e=>document.removeEventListener(e,play))},[failed]);
 const box='absolute object-cover left-1/2 -translate-x-1/2 bottom-[4%] w-[150vw] max-w-none aspect-video md:inset-0 md:translate-x-0 md:w-full md:h-full md:aspect-auto';
 return <div aria-hidden className="fixed inset-x-0 top-0 h-[100lvh] z-0 pointer-events-none overflow-hidden bg-black">
  {still||failed?<img src={poster} alt="" className={box}/>:
  <video ref={ref} className={box} poster={poster} autoPlay muted loop playsInline preload="auto" disablePictureInPicture>
   <source src={small?sd:hd} type="video/mp4"/><source src={webm} type="video/webm" onError={()=>setFailed(true)}/></video>}
  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,6,.5)_0%,rgba(5,40,22,.16)_40%,rgba(5,7,6,.3)_100%),radial-gradient(ellipse_at_50%_45%,rgba(5,7,6,.28),rgba(35,201,104,.08)_85%)]"/>
 </div>;}

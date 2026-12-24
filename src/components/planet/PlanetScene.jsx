import {useEffect,useRef} from 'react';import {createScene} from './scene';
// Stars, particles and flames, screen-blended over the hero video
export default function PlanetScene(){const ref=useRef(null);
 useEffect(()=>{try{return createScene(ref.current)}catch(e){console.warn('WebGL unavailable',e);ref.current.style.display='none'}},[]);
 return <canvas ref={ref} aria-hidden className="fixed inset-0 w-screen h-screen pointer-events-none mix-blend-screen"/>;}

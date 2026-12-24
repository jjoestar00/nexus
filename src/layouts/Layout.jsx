import {useEffect} from 'react';import {Outlet,useLocation,useNavigate} from 'react-router-dom';import Lenis from 'lenis';
import HeroVideo from '../components/HeroVideo';import PlanetScene from '../components/planet/PlanetScene';import Navbar from '../components/Navbar';
import {useAuth} from '../contexts/AuthContext';
export default function Layout(){const {pathname,hash,key}=useLocation(),go=useNavigate(),{recovery,session}=useAuth();
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const l=new Lenis({duration:1.15,touchMultiplier:1.5,anchors:true,autoRaf:true});return()=>l.destroy()},[]);
 useEffect(()=>{const el=hash&&document.getElementById(hash.slice(1));el?el.scrollIntoView():window.scrollTo(0,0)},[key]);
 // If a reset link lands elsewhere, still take the person to the reset form
 useEffect(()=>{if(recovery&&session&&pathname==='/')go('/reset-password',{replace:true})},[recovery,session,pathname]);
 return <><HeroVideo/><PlanetScene/><div id="top" className="relative z-10"><Navbar/><Outlet/></div></>;}

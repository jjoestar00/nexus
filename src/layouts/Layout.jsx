import {useEffect,useState} from 'react';import {Outlet,useLocation,useNavigate} from 'react-router-dom';import Lenis from 'lenis';
import NeonFluidBackground from '../components/NeonFluidBackground';import Navbar from '../components/Navbar';
import Ticker from '../components/Ticker';import useFluidGlow from '../lib/useFluidGlow';import {useAuth} from '../contexts/AuthContext';
export default function Layout(){useFluidGlow();const [scrolled,setScrolled]=useState(false);useEffect(()=>{const f=()=>setScrolled(window.scrollY>24);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);const {pathname,hash,key}=useLocation(),go=useNavigate(),{recovery,session}=useAuth();
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const l=new Lenis({duration:1.15,touchMultiplier:1.5,anchors:true,autoRaf:true});return()=>l.destroy()},[]);
 useEffect(()=>{const el=hash&&document.getElementById(hash.slice(1));el?el.scrollIntoView():window.scrollTo(0,0)},[key]);
 // If a reset link lands elsewhere, still take the person to the reset form
 useEffect(()=>{if(recovery&&session&&pathname==='/')go('/reset-password',{replace:true})},[recovery,session,pathname]);
 return <><NeonFluidBackground/><div id="top" className="relative z-10"><header className={`sticky top-[env(safe-area-inset-top,0px)] z-30 border-b transition-colors duration-300 ${scrolled?'bg-black/75 backdrop-blur-md border-ink/10':'border-transparent'}`}><Navbar/></header><Ticker/><Outlet/></div></>;}

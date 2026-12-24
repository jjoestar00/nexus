import {useState} from 'react';import {Link,useLocation} from 'react-router-dom';import {useAuth} from '../contexts/AuthContext';
export const Logo=()=><Link to="/" className="flex items-center gap-2 font-extrabold tracking-[.18em]"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65ff9a" strokeWidth="2"><path d="M4 20V4l16 16V4"/><circle cx="20" cy="4" r="2" fill="#65ff9a"/></svg>NEXUS</Link>;
export const links=[['Home','top'],['Services','services'],['Projects','projects'],['About','about'],['Contact','contact']];
export const SectionLink=({id,...p})=>useLocation().pathname==='/'?<a href={'#'+id} {...p}/>:<Link to={'/#'+id} {...p}/>;
export default function Navbar(){const [open,set]=useState(false),{session}=useAuth();
 return <nav className="relative z-30 max-w-[1180px] mx-auto p-5 flex justify-between items-center"><Logo/>
  <button className="md:hidden btn !py-2" aria-expanded={open} onClick={()=>set(!open)}>{open?'Close':'Menu'}</button>
  <div className={`${open?'flex':'hidden'} glass max-md:!bg-bg2/95 md:!bg-transparent md:!border-0 md:flex absolute md:static top-full inset-x-4 z-20 flex-col md:flex-row md:items-center gap-6 p-6 md:p-0`}>{links.map(([n,id])=><SectionLink key={id} id={id} onClick={()=>set(false)} className="text-muted hover:text-ink">{n}</SectionLink>)}
  <Link to={session?'/dashboard':'/login'} onClick={()=>set(false)} className="btn btn-p !py-2 text-center">{session?'Dashboard':'Log in'}</Link></div></nav>;}

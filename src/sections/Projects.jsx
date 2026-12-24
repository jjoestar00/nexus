import {useState} from 'react';
const P=[['TaskFlow','Productivity platform','Plan work on shared boards, track owners and see what is due next.',['React','PostgreSQL','Supabase'],[40,70,55,90]],
['MoneyTrack','Personal finance dashboard','Follow spending by category and compare each month against a budget.',['React','Charts','Auth'],[80,45,65,30,95,60]],
['CineScope','Entertainment discovery platform','Browse films and series by mood, then save a watchlist.',['React','Search API','Tailwind'],[100,100,100]]];
export default function Projects(){const [open,set]=useState(null);
 return <section id="projects" className="sec"><h2>Selected projects</h2><p className="mt-4 text-muted">Demonstration portfolio projects. These are concepts, not real client work.</p>
 <div className="mt-10 grid lg:grid-cols-3 gap-4">{P.map(([n,k,d,tags,bars])=><article key={n} className="glass overflow-hidden">
  <div aria-hidden className="h-44 flex items-end gap-2 p-5 bg-gradient-to-br from-accent/15 to-bg">{bars.map((h,i)=><i key={i} style={{height:h+'%'}} className="flex-1 rounded-md bg-gradient-to-b from-accent/80 to-accent2/10"/>)}</div>
  <div className="p-6"><h3 className="text-xl font-bold">{n}</h3><p className="text-muted">{k}</p><p className="mt-3 flex flex-wrap gap-2">{tags.map(t=><span key={t} className="text-xs border border-accent/30 rounded-full px-3 py-1">{t}</span>)}</p>
  {open===n&&<p className="mt-4">{d}</p>}<button className="btn mt-5" aria-expanded={open===n} onClick={()=>set(open===n?null:n)}>{open===n?'Close project':'View Project'}</button></div></article>)}</div></section>;}

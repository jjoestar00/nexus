import {motion} from 'framer-motion';import {useLang} from '../lib/i18n';
import {useState} from 'react';
const P=[['TaskFlow','Productivity platform','A shared workspace where teams plan on visual boards, assign an owner to every task and spot upcoming deadlines before they become urgent.','Features: kanban boards, task owners, due-date view.',['React','PostgreSQL','Supabase'],[40,70,55,90]],
['MoneyTrack','Personal finance dashboard','A clear view of personal money: expenses grouped by category, monthly budgets and simple charts that show where spending is growing.','Features: categories, monthly budgets, trend charts.',['React','Charts','Auth'],[80,45,65,30,95,60]],
['CineScope','Entertainment discovery platform','A discovery platform that suggests films and series by mood, gathers the key details in one card and keeps a personal watchlist ready for the evening.','Features: mood filters, title details, watchlist.',['React','Search API','Tailwind'],[100,100,100]]];
const bar='rounded-md bg-gradient-to-br';
function Preview({i}){return <div aria-hidden className={`preview preview-${i} h-44 overflow-hidden p-5 bg-gradient-to-br from-accent/10 to-black`}>
 {i===0&&<div className="grid grid-cols-3 gap-2 h-full">{[3,2,1].map((n,c)=><div key={c} className="rounded-lg bg-ink/5 p-2 space-y-2">{Array.from({length:n},(_,j)=><b key={j} style={{'--d':(c+j)*60+'ms'}} className="block h-8 rounded-md border-l-2 border-accent bg-ink/10"/>)}</div>)}</div>}
 {i===1&&<svg viewBox="0 0 200 90" className="w-full h-full" fill="none"><path className="draw" pathLength="1" d="M0 72C25 70 35 40 60 46s35 24 60 6 45-42 80-40" stroke="#00e5ff" strokeWidth="2.5"/><path className="draw" pathLength="1" d="M0 80C40 78 60 66 90 70s60-24 110-20" stroke="#7c4dff" strokeWidth="2"/><circle className="ping" cx="196" cy="12" r="4" fill="#00e5ff"/></svg>}
 {i===2&&<div className="flex gap-3 h-full">{['from-[#ff2bd6] to-[#2a0830]','from-[#7c4dff] to-[#120a30]','from-[#00e5ff] to-[#04202a]'].map((g,j)=><b key={j} style={{'--d':j*80+'ms'}} className={`${bar} ${g} flex-1 opacity-80`}/>)}</div>}
</div>}
export default function Projects(){const {t:tr}=useLang();const [open,set]=useState(null);
 return <section id="projects" className="sec"><h2>{tr('Selected projects')}</h2><p className="mt-4 text-muted">{tr('Demonstration portfolio projects. These are concepts, not real client work.')}</p>
 <div className="mt-10 grid lg:grid-cols-3 gap-4">{P.map(([n,k,d,extra,tags],i)=><motion.article initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.12,duration:.6}} key={n} className="lift glass overflow-hidden">
  <Preview i={i}/>
  <div className="p-6"><h3 className="text-xl font-bold">{n}</h3><p className="text-muted">{tr(k)}</p><p className="mt-3 leading-relaxed">{tr(d)}</p><p className="mt-3 flex flex-wrap gap-2">{tags.map(t=><span key={t} className="text-xs border border-accent/30 rounded-full px-3 py-1">{tr(t)}</span>)}</p>
  {open===n&&<p className="note mt-4 text-accent">{tr(extra)}</p>}<button className="btn mt-5" aria-expanded={open===n} onClick={()=>set(open===n?null:n)}>{tr(open===n?'Close project':'View Project')}</button></div></motion.article>)}</div></section>;}

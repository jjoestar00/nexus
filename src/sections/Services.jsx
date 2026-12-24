import {motion} from 'framer-motion';
const S=[['Web Development','Modern, responsive and high-performance digital products.','M8 6l-6 6 6 6M16 6l6 6-6 6'],
['UI/UX Design','Intuitive interfaces and memorable user experiences.','M12 19l7-7 3 3-7 7-3-3zM18 13L16 6 2 2l4 14 7 2 5-5zM2 2l8 8'],
['AI Solutions','Intelligent automation and AI-powered applications.','M13 2L3 14h9l-1 8 10-12h-9z'],
['Full Stack Development','Complete applications with secure backend infrastructure.','M12 2L2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5']];
export default function Services(){return <section id="services" className="sec"><h2>Services</h2><div className="mt-10 grid sm:grid-cols-2 gap-4">{S.map(([t,d,p])=>
 <motion.article key={t} whileHover={{y:-6}} className="glass p-8 group hover:!border-accent/60 transition-colors"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#65ff9a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-125 transition-transform"><path d={p}/></svg><h3 className="mt-6 text-xl font-bold">{t}</h3><p className="mt-2 text-muted">{d}</p></motion.article>)}</div></section>;}

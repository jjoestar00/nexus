import {useEffect,useRef} from 'react';import {useLang} from '../lib/i18n';
const S=[['Web Development','Fast, accessible websites and web apps, built to grow.','M8 6l-6 6 6 6M16 6l6 6-6 6'],
['UI/UX Design','Clear interfaces shaped around how people actually work.','M12 19l7-7 3 3-7 7-3-3zM18 13L16 6 2 2l4 14 7 2 5-5z'],
['AI Integration','AI applied where it saves time or improves a decision.','M13 2L3 14h9l-1 8 10-12h-9z'],
['Digital Strategy','A clear plan that links technology to your goals.','M12 2a10 10 0 100 20 10 10 0 000-20zM16 8l-2 6-6 2 2-6z'],
['Creative Solutions','Original ideas for brands that want to stand out.','M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z'],
['Custom Applications','Complete applications with secure backend infrastructure.','M12 2L2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5']];
const colors=['#ff2bd6','#7c4dff','#00e5ff','#39ff14'];
export default function Services(){const {t}=useLang(),ref=useRef(null),ctl=useRef({});
 useEffect(()=>{const el=ref.current,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pos,raf,last=0,hold=0,hover=false,focus=false,visible=false,drag=null;
  const set=()=>el.children[S.length].offsetLeft-el.children[0].offsetLeft;
  const wrap=()=>{const w=set();if(el.scrollLeft<w*.5){el.scrollLeft+=w;if(drag)drag.left+=w}else if(el.scrollLeft>=w*1.5){el.scrollLeft-=w;if(drag)drag.left-=w}};
  el.scrollLeft=set();pos=el.scrollLeft;
  const pause=(ms=2500)=>{hold=performance.now()+ms};
  const loop=now=>{const dt=Math.min(now-last,50);last=now;
   if(!still&&visible&&!hover&&!focus&&!drag&&now>hold){wrap();if(Math.abs(el.scrollLeft-pos)>2)pos=el.scrollLeft;pos+=dt*.03;el.scrollLeft=pos}else pos=el.scrollLeft;
   raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(el);
  const on={scroll:wrap,pointerenter:e=>{if(e.pointerType==='mouse')hover=true},pointerleave:()=>{hover=false},touchstart:()=>pause(4000),touchmove:()=>pause(4000),focusin:()=>{focus=true},focusout:()=>{focus=false},
   pointerdown:e=>{if(e.pointerType==='mouse'){drag={x:e.clientX,left:el.scrollLeft};el.setPointerCapture(e.pointerId);e.preventDefault()}},
   pointermove:e=>{if(drag)el.scrollLeft=drag.left-(e.clientX-drag.x)},pointerup:()=>{drag=null;pause()},pointercancel:()=>{drag=null}};
  Object.entries(on).forEach(([n,f])=>el.addEventListener(n,f,{passive:n!=='pointerdown'}));
  ctl.current.go=d=>{pause(3500);wrap();el.scrollBy({left:d*(el.children[1].offsetLeft-el.children[0].offsetLeft),behavior:still?'auto':'smooth'})};
  return()=>{cancelAnimationFrame(raf);io.disconnect();Object.entries(on).forEach(([n,f])=>el.removeEventListener(n,f))};},[]);
 return <section id="services" className="sec"><p className="eyebrow">{t('What we do')}</p><div className="flex items-end justify-between gap-4"><h2>{t('Services')}</h2><div className="flex gap-2">{[[-1,'‹','Previous service'],[1,'›','Next service']].map(([d,c,l])=><button key={d} className="btn !px-4 !py-2" aria-label={t(l)} onClick={()=>ctl.current.go(d)}>{c}</button>)}</div></div>
  <p className="lead">{t('Six disciplines, one team. Bring us a single piece or the whole product.')}</p>
  <div ref={ref} className="no-bar relative mt-8 flex gap-4 overflow-x-auto py-3 cursor-grab active:cursor-grabbing select-none">{[0,1,2].flatMap(copy=>S.map(([n,d,p],i)=>
   <article key={copy+n} aria-hidden={copy!==1} className="lift glass group shrink-0 w-[78vw] sm:w-80 p-7"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={colors[i%4]} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:scale-125"><path d={p}/></svg><h3 className="mt-6 text-xl font-bold">{t(n)}</h3><p className="mt-2 text-muted min-h-12">{t(d)}</p><i className="block mt-5 h-px w-10 transition-all duration-500 group-hover:w-full" style={{background:colors[i%4]}}/></article>))}</div></section>;}

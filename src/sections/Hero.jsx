import {motion} from 'framer-motion';
const up=d=>({initial:{opacity:0,y:26},animate:{opacity:1,y:0},transition:{duration:.7,delay:d}});
export default function Hero(){return <header className="min-h-[88vh] flex flex-col items-center justify-center text-center px-5"><div className="flex flex-col items-center -translate-y-[6vh]">
 <motion.h1 {...up(.06)} className="font-black tracking-[-.04em] leading-[.95] text-[clamp(48px,10vw,128px)] max-w-[11ch] [text-shadow:0_2px_50px_#000]">WE BUILD WHAT’S NEXT.</motion.h1>
 <motion.p {...up(.18)} className="mt-6 max-w-xl text-lg text-ink/90 [text-shadow:0_1px_3px_#000,0_0_24px_#000]">Digital experiences, intelligent technology and extraordinary ideas. Engineered for the future.</motion.p>
 <motion.div {...up(.3)} className="mt-9 flex flex-wrap gap-3 justify-center"><a className="btn btn-p" href="#projects">Explore Our Work</a><a className="btn glass !rounded-full" href="#contact">Let’s Talk</a></motion.div></div></header>;}

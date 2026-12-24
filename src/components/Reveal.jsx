import {motion} from 'framer-motion';
export default function Reveal({children}){return <motion.div initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.7,ease:[.22,.7,.2,1]}}>{children}</motion.div>;}

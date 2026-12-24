import {useLang} from '../lib/i18n';
const words=['DIGITAL INNOVATION','CREATIVE TECHNOLOGY','WEB DEVELOPMENT','ARTIFICIAL INTELLIGENCE','FUTURE EXPERIENCES','NEXUS'],dots=['#ff2bd6','#7c4dff','#00e5ff','#39ff14'];
export default function Ticker(){const {t}=useLang();const half=hidden=><ul aria-hidden={hidden} className="flex shrink-0">{[...words,...words,...words].map((w,i)=><li key={i} className="flex items-center gap-6 pr-6 py-2 text-xs tracking-[.25em] text-muted whitespace-nowrap">{t(w)}<i className="w-1.5 h-1.5 rounded-full" style={{background:dots[i%4],boxShadow:`0 0 8px ${dots[i%4]}`}}/></li>)}</ul>;
 return <div className="ticker"><div>{half(false)}{half(true)}</div></div>;}

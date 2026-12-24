import {useLang} from '../lib/i18n';
import {useEffect,useState} from 'react';import {supabase,friendly} from '../lib/supabase';import {useAuth} from '../contexts/AuthContext';import {Field,Note,Submit} from '../components/ui';
const cols='full_name,company,phone,bio',labels={full_name:['Full name',100],company:['Company',100],phone:['Phone',30],bio:['About you',500]};
const clean=d=>Object.fromEntries(Object.keys(labels).map(k=>[k,d[k]??'']));
export default function Dashboard(){const {t,lang}=useLang();const {session}=useAuth(),user=session.user;
 const [form,setForm]=useState(null),[loadErr,setLoadErr]=useState(''),[busy,setBusy]=useState(false),[leaving,setLeaving]=useState(false),[note,setNote]=useState({}),[name,setName]=useState('');
 async function load(){setLoadErr('');const {data,error}=await supabase.from('profiles').select(cols).eq('id',user.id).single();
  if(error)return setLoadErr(friendly(error));setForm(clean(data));setName(data.full_name||'')}
 useEffect(()=>{load()},[user.id]);
 async function save(e){e.preventDefault();setBusy(true);setNote({});
  const body=Object.fromEntries(Object.entries(form).map(([k,v])=>[k,v.trim()||null]));
  const {data,error}=await supabase.from('profiles').update(body).eq('id',user.id).select(cols).single();
  if(error)setNote({text:friendly(error)});else{setForm(clean(data));setName(data.full_name||'');setNote({ok:true,text:'Profile saved.'})}setBusy(false)}
 async function logout(){setLeaving(true);const {error}=await supabase.auth.signOut({scope:'local'});if(error){setNote({text:friendly(error)});setLeaving(false)}}
 const date=d=>d?new Date(d).toLocaleDateString(lang,{dateStyle:'medium'}):t('Not available');
 return <main className="max-w-2xl mx-auto px-5 py-10 min-h-[80vh]"><div aria-hidden className="mb-4 grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7c4dff] to-[#00e5ff] text-2xl font-bold">{(name||user.email)[0].toUpperCase()}</div><h1 className="text-4xl font-extrabold break-words">{t('Welcome')}{name?', '+name:''}</h1>
  <div className="lift glass p-6 mt-6 !bg-bg2/80"><h2 className="!text-2xl mb-3">{t('Account')}</h2><p className="break-all">{user.email}</p><p className="text-muted">{t('Member since')} {date(user.created_at)}</p><p className="text-muted">{t('Last sign-in')} {date(user.last_sign_in_at)}</p><button className="btn mt-4" onClick={logout} disabled={leaving}>{t(leaving?'Logging out…':'Log out')}</button></div>
  <div className="glass p-6 mt-4 !bg-bg2/80"><h2 className="!text-2xl mb-4">{t('Profile')}</h2>
  {loadErr?<><Note>{loadErr}</Note><button className="btn" onClick={load}>{t('Retry')}</button></>:!form?<p role="status" className="animate-pulse">{t('Loading your profile…')}</p>:
   <form onSubmit={save}>{Object.entries(labels).map(([k,[label,max]])=><Field key={k} label={label} maxLength={max} disabled={busy} {...(k==='bio'?{as:'textarea',rows:4}:{})} value={form[k]} onChange={e=>{setNote({});setForm({...form,[k]:e.target.value})}}/>)}
   <Note ok={note.ok}>{note.text}</Note><Submit busy={busy} busyText="Saving…">Save profile</Submit></form>}</div></main>;}

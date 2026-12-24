import {useLang} from '../lib/i18n';
import {useState} from 'react';import {supabase,friendly,validEmail} from '../lib/supabase';import {Field,Note,Submit} from '../components/ui';
const types={web_development:'Web Development',ui_ux_design:'UI/UX Design',ai_solutions:'AI Solutions',full_stack:'Full Stack Development',other:'Other'};
const empty={name:'',email:'',project_type:'',message:''};
export default function Contact(){const {t}=useLang();const [v,setV]=useState(empty),[err,setErr]=useState({}),[busy,setBusy]=useState(false),[note,setNote]=useState({});
 const bind=k=>({value:v[k],error:err[k],disabled:busy,onChange:e=>setV({...v,[k]:e.target.value})});
 async function send(e){e.preventDefault();setNote({});
  const d={...v,name:v.name.trim(),email:v.email.trim(),message:v.message.trim()},x={};
  if(!d.name)x.name='Enter your name.';if(!validEmail(d.email))x.email='Enter a valid email address.';if(!d.project_type)x.project_type='Choose a project type.';if(d.message.length<10)x.message='Write at least 10 characters.';
  setErr(x);if(Object.keys(x).length)return;setBusy(true);
  try{if(!supabase)throw new Error();const {error}=await supabase.from('contact_messages').insert(d);if(error)throw error;setV(empty);setNote({ok:true,text:'Message sent. Thank you.'})}
  catch(e){setNote({text:friendly(e)})}finally{setBusy(false)}}
 return <section id="contact" className="sec !max-w-2xl"><p className="eyebrow">{t('Start a project')}</p><h2>{t('Let’s talk')}</h2><p className="lead">{t('Tell us what you want to build. A few lines are enough.')}</p><form noValidate onSubmit={send} className="glass p-7 mt-8">
  <Field label="Name" maxLength={100} autoComplete="name" {...bind('name')}/><Field label="Email" type="email" maxLength={254} autoComplete="email" {...bind('email')}/>
  <Field label="Project type" as="select" {...bind('project_type')}><option value="">{t('Select…')}</option>{Object.entries(types).map(([k,n])=><option key={k} value={k}>{t(n)}</option>)}</Field>
  <Field label="Message" as="textarea" rows={5} maxLength={5000} {...bind('message')}/><Note ok={note.ok}>{note.text}</Note><Submit busy={busy} busyText="Sending…">Send message</Submit></form></section>;}

import {useLang} from '../lib/i18n';
import {useState} from 'react';import {Link} from 'react-router-dom';import {supabase,friendly,validEmail} from '../lib/supabase';import {Card,Field,Note,Submit} from '../components/ui';
export default function ForgotPassword(){const {t}=useLang();const [email,setEmail]=useState(''),[busy,setBusy]=useState(false),[note,setNote]=useState({});
 async function submit(e){e.preventDefault();setNote({});if(!validEmail(email.trim()))return setNote({text:'Enter a valid email address.'});setBusy(true);
  try{if(!supabase)throw new Error();const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:location.origin+'/reset-password'});if(error)throw error;
   setNote({ok:true,text:'If an account exists for that address, a reset link is on its way.'})}catch(e){setNote({text:friendly(e)})}finally{setBusy(false)}}
 return <Card title="Reset password"><form noValidate onSubmit={submit}><Field label="Email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/><Note ok={note.ok}>{note.text}</Note><Submit busy={busy} busyText="Sending…">Send reset link</Submit></form><p className="mt-5 text-accent"><Link to="/login">{t('Back to log in')}</Link></p></Card>;}

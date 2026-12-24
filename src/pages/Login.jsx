import {useLang} from '../lib/i18n';
import {useState} from 'react';import {Link,Navigate,useLocation} from 'react-router-dom';
import {supabase,friendly,validEmail,linkParams} from '../lib/supabase';import {useAuth} from '../contexts/AuthContext';import {Card,Field,Note,Submit} from '../components/ui';
export default function Login(){const {t}=useLang();const {session}=useAuth(),{state}=useLocation();
 const [email,setEmail]=useState(''),[password,setPw]=useState(''),[busy,setBusy]=useState(false),[unconfirmed,setUn]=useState(false);
 const [note,setNote]=useState(()=>state?.notice?{ok:true,text:state.notice}:linkParams.get('error')?{text:'That email link is invalid or has expired.'}:{});
 if(session)return <Navigate to="/dashboard" replace/>;
 async function run(fn){setBusy(true);setNote({});try{if(!supabase)throw new Error();await fn()}catch(e){if(e.code==='email_not_confirmed'){setUn(true);setNote({text:'Confirm your email first, using the link we sent you.'})}else setNote({text:friendly(e)})}finally{setBusy(false)}}
 const login=e=>{e.preventDefault();if(!validEmail(email.trim())||!password)return setNote({text:'Enter your email and password.'});
  run(async()=>{const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(error)throw error})};
 const resend=()=>run(async()=>{const {error}=await supabase.auth.resend({type:'signup',email:email.trim(),options:{emailRedirectTo:location.origin+'/dashboard'}});if(error)throw error;setNote({ok:true,text:'Confirmation email sent.'})});
 return <Card title="Log in"><form noValidate onSubmit={login}><Field label="Email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/><Field label="Password" type="password" autoComplete="current-password" value={password} onChange={e=>setPw(e.target.value)}/>
  <Note ok={note.ok}>{note.text}</Note><Submit busy={busy} busyText="Please wait…">Log in</Submit></form>
  {unconfirmed&&<button onClick={resend} disabled={busy} className="btn w-full mt-3">{t('Resend confirmation email')}</button>}
  <p className="mt-5 flex justify-between gap-3 text-accent"><Link to="/forgot-password">{t('Forgot password?')}</Link><Link to="/register">{t('Create account')}</Link></p></Card>;}

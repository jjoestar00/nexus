import {useLang} from '../lib/i18n';
import {useState} from 'react';import {Link,Navigate} from 'react-router-dom';
import {supabase,friendly,validEmail} from '../lib/supabase';import {useAuth} from '../contexts/AuthContext';import {Card,Field,Note,Submit} from '../components/ui';
export default function Register(){const {t}=useLang();const {session}=useAuth();const [v,setV]=useState({email:'',password:'',confirm:''}),[err,setErr]=useState({}),[busy,setBusy]=useState(false),[note,setNote]=useState({});
 if(session)return <Navigate to="/dashboard" replace/>;
 const bind=k=>({value:v[k],error:err[k],disabled:busy,onChange:e=>setV({...v,[k]:e.target.value})});
 async function submit(e){e.preventDefault();setNote({});const email=v.email.trim(),x={};
  if(!validEmail(email))x.email='Enter a valid email address.';if(v.password.length<8)x.password='Use at least 8 characters.';if(v.password!==v.confirm)x.confirm='The passwords do not match.';
  setErr(x);if(Object.keys(x).length)return;setBusy(true);
  try{if(!supabase)throw new Error();const {error}=await supabase.auth.signUp({email,password:v.password,options:{emailRedirectTo:location.origin+'/dashboard'}});if(error)throw error;
   setNote({ok:true,text:'Check your email to confirm your account. If you already have one, log in instead.'})}catch(e){setNote({text:friendly(e)})}finally{setBusy(false)}}
 return <Card title="Create account"><form noValidate onSubmit={submit}><Field label="Email" type="email" autoComplete="email" {...bind('email')}/><Field label="Password" type="password" autoComplete="new-password" {...bind('password')}/><Field label="Confirm password" type="password" autoComplete="new-password" {...bind('confirm')}/>
  <Note ok={note.ok}>{note.text}</Note><Submit busy={busy} busyText="Creating…">Register</Submit></form><p className="mt-5 text-accent"><Link to="/login">{t('I already have an account')}</Link></p></Card>;}

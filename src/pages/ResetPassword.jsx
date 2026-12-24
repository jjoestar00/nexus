import {useLang} from '../lib/i18n';
import {useState} from 'react';import {Link,useNavigate} from 'react-router-dom';
import {supabase,friendly} from '../lib/supabase';import {useAuth} from '../contexts/AuthContext';import {Card,Field,Note,Submit} from '../components/ui';
export default function ResetPassword(){const {t}=useLang();const {session,loading,recovery}=useAuth(),go=useNavigate();
 const [a,setA]=useState(''),[b,setB]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function submit(e){e.preventDefault();setError('');if(a.length<8)return setError('Use at least 8 characters.');if(a!==b)return setError('The passwords do not match.');setBusy(true);
  const {error}=await supabase.auth.updateUser({password:a});if(error){setError(friendly(error));return setBusy(false)}
  await supabase.auth.signOut();go('/login',{replace:true,state:{notice:'Password updated. Log in with your new password.'}})}
 if(loading)return <Card title="New password"><p role="status">{t('Checking your link…')}</p></Card>;
 if(!busy&&!(session&&recovery))return <Card title="New password"><Note>This reset link is invalid or has expired.</Note><Link className="text-accent" to="/forgot-password">{t('Request a new link')}</Link></Card>;
 return <Card title="New password"><form noValidate onSubmit={submit}><Field label="New password" type="password" autoComplete="new-password" value={a} onChange={e=>setA(e.target.value)}/><Field label="Repeat new password" type="password" autoComplete="new-password" value={b} onChange={e=>setB(e.target.value)}/><Note>{error}</Note><Submit busy={busy} busyText="Saving…">Save password</Submit></form></Card>;}

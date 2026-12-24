import {createContext,useContext,useEffect,useState} from 'react';import {supabase,linkParams} from '../lib/supabase';
const Ctx=createContext();export const useAuth=()=>useContext(Ctx);
const flag='nexus-recovery';if(linkParams.get('type')==='recovery')sessionStorage.setItem(flag,'1');
export function AuthProvider({children}){
 const [session,setSession]=useState(null),[loading,setLoading]=useState(!!supabase),[recovery,setRecovery]=useState(()=>!!sessionStorage.getItem(flag));
 useEffect(()=>{if(!supabase)return;
  supabase.auth.getSession().then(({data})=>setSession(data.session)).finally(()=>setLoading(false));
  const {data}=supabase.auth.onAuthStateChange((event,s)=>{setSession(s);
   if(event==='PASSWORD_RECOVERY'){sessionStorage.setItem(flag,'1');setRecovery(true)}
   if(event==='SIGNED_OUT'){sessionStorage.removeItem(flag);setRecovery(false)}});
  return()=>data.subscription.unsubscribe();},[]);
 return <Ctx.Provider value={{session,loading,recovery}}>{children}</Ctx.Provider>;}

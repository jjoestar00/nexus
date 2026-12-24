import {createClient} from '@supabase/supabase-js';
// Read the email-link parameters before the client consumes them
export const linkParams=new URLSearchParams(window.location.hash.slice(1));
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase=url&&key?createClient(url,key):null; // default implicit flow: email links work in any browser
export const friendly=e=>{const m=e?.message||'';
 if(!supabase)return 'The backend is not configured yet.';
 if(/rate_limit_exceeded/.test(m))return 'Too many messages right now. Please try again in an hour.';
 if(e?.status===429||/rate limit|security purposes/i.test(m))return 'Too many attempts. Please wait a little and try again.';
 if(/fetch|network/i.test(m))return 'Network problem. Check your connection and try again.';
 if(e?.code==='invalid_credentials')return 'Wrong email or password.';
 if(e?.code==='weak_password')return 'Choose a stronger password.';
 if(e?.code==='same_password')return 'Choose a password different from the old one.';
 return 'Something went wrong. Please try again.';};
export const validEmail=v=>v.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);

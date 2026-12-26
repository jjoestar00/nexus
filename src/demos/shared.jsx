import {useEffect,useState} from 'react';import {Link} from 'react-router-dom';import {useLang} from '../lib/i18n';
export function useStored(key,initial){const [v,set]=useState(()=>{try{const x=JSON.parse(localStorage.getItem(key));return x&&Array.isArray(x)===Array.isArray(initial)&&typeof x===typeof initial?x:initial}catch{return initial}});
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v]);return[v,set];}
export const inp='rounded-xl bg-black/70 border border-accent/25 px-3 py-2.5 text-base outline-none focus:border-accent min-w-0';
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
export const day=n=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
export function Shell({title,sub,onReset,children}){const {t}=useLang();
 return <main className="max-w-[1180px] mx-auto px-5 py-8 min-h-[85vh]"><Link to="/#projects" className="link text-muted">← {t('All projects')}</Link>
  <div className="mt-4 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-4xl md:text-5xl font-bold">{title}</h1><p className="lead !mt-2">{t(sub)}</p></div><button className="btn" onClick={onReset}>{t('Restore sample data')}</button></div>
  <div className="mt-8">{children}</div><p className="mt-8 text-sm text-muted">{t('Demo app: your data stays in this browser.')}</p></main>;}

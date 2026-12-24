import {useId} from 'react';
export function Field({label,error,as:As='input',...p}){const id=useId();return <div className="mb-4"><label htmlFor={id} className="block mb-1 text-sm text-muted">{label}</label>
 <As id={id} {...p} aria-invalid={!!error} aria-describedby={error?id+'e':undefined} className="w-full rounded-xl bg-bg/80 border border-accent/25 px-4 py-3 text-base outline-none focus:border-accent disabled:opacity-50"/>
 {error&&<span id={id+'e'} role="alert" className="block mt-1 text-sm text-red-300">{error}</span>}</div>;}
export const Note=({ok,children})=>children?<p role={ok?'status':'alert'} className={`mb-4 rounded-xl border p-3 ${ok?'border-accent/50 text-accent':'border-red-400/50 text-red-300'}`}>{children}</p>:null;
export const Submit=({busy,busyText,children})=><button disabled={busy} className="btn btn-p w-full disabled:opacity-60">{busy?busyText:children}</button>;
export const Card=({title,children})=><main className="max-w-md mx-auto px-5 py-10 min-h-[80vh]"><div className="glass p-7 !bg-bg2/80"><h1 className="text-3xl font-extrabold mb-6">{title}</h1>{children}</div></main>;

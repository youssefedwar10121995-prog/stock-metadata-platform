// Stock Metadata daily counter. Cloudflare Worker + D1 (free plans).
// Receives only a number of requests. Never receives photos, prompts or Gemini keys. Does not log bodies or IPs.
// The visitor id is sha256(SECRET + UTC day + IP): not reversible without SECRET, and it changes every day.
const enc=new TextEncoder();
async function sha256(s){const b=await crypto.subtle.digest('SHA-256',enc.encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const dayOf=()=>new Date().toISOString().slice(0,10);
const resetSec=()=>{const n=new Date();return Math.max(1,Math.ceil((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1)-n.getTime())/1000))};
export default {
  async fetch(req,env){
    const origin=req.headers.get('Origin')||'';
    const allowed=(env.ALLOWED_ORIGIN||'').split(',').map(s=>s.trim()).filter(Boolean);
    const okOrigin=allowed.includes(origin);
    const cors={'Access-Control-Allow-Origin':okOrigin?origin:(allowed[0]||'null'),'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin','Cache-Control':'no-store'};
    const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{...cors,'Content-Type':'application/json'}});
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(!okOrigin)return J({ok:false,error:'origin'},403);
    const url=new URL(req.url);
    const PER=parseInt(env.PER_USER_LIMIT||'2000',10),GLOBAL=parseInt(env.GLOBAL_LIMIT||'200000',10);
    const day=dayOf();
    const ip=req.headers.get('CF-Connecting-IP')||'0';
    const id=await sha256((env.SECRET||'dev')+'|'+day+'|'+ip);
    const get=async()=>{
      const me=await env.DB.prepare('SELECT n FROM use_counts WHERE day=?1 AND id_hash=?2').bind(day,id).first();
      const all=await env.DB.prepare('SELECT COALESCE(SUM(n),0) AS t FROM use_counts WHERE day=?1').bind(day).first();
      return {used:me?me.n:0,total:all?all.t:0};
    };
    if(req.method==='GET'&&url.pathname==='/status'){const g=await get();return J({ok:true,used:g.used,limit:PER,resetSec:resetSec()})}
    if(req.method==='POST'&&url.pathname==='/use'){
      let n=1;try{const b=await req.json();n=Math.floor(Number(b&&b.n))}catch(e){return J({ok:false,error:'bad'},400)}
      if(!(n>=1&&n<=25))return J({ok:false,error:'n'},400);
      const g=await get();
      if(g.used+n>PER||g.total+n>GLOBAL)return J({ok:false,used:g.used,limit:PER,resetSec:resetSec(),scope:g.used+n>PER?'user':'platform'},429);
      await env.DB.prepare('INSERT INTO use_counts(day,id_hash,n) VALUES(?1,?2,?3) ON CONFLICT(day,id_hash) DO UPDATE SET n=n+?3').bind(day,id,n).run();
      // purge old rows (cheap, at most once in a while)
      if(Math.random()<0.02)await env.DB.prepare('DELETE FROM use_counts WHERE day<?1').bind(day).run();
      return J({ok:true,used:g.used+n,limit:PER,resetSec:resetSec()});
    }
    return J({ok:false,error:'not_found'},404);
  }
};

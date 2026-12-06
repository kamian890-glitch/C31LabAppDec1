// JAN TEX LAB backend (Cloudflare Worker).
// 1) /sync : one central database for all phones, browsers and the installed app.
// 2) /ai   : forwards photo-reading requests to Google Gemini. Your Gemini key stays here, never in the app.
// Settings to add in Cloudflare: secret APP_TOKEN (your password), secret GEMINI_KEY (optional), KV binding named DB.
const CORS={"access-control-allow-origin":"*","access-control-allow-headers":"authorization,content-type","access-control-allow-methods":"GET,POST,OPTIONS"};
const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{...CORS,"content-type":"application/json"}});
function mergeStates(a,b){const out={stores:{},tomb:{}},names=new Set([...Object.keys(a.stores||{}),...Object.keys(b.stores||{}),...Object.keys(a.tomb||{}),...Object.keys(b.tomb||{})]);
 names.forEach(n=>{const m={},tm={};[a,b].forEach(x=>{Object.entries((x.tomb||{})[n]||{}).forEach(([id,ts])=>{if(!tm[id]||tm[id]<ts)tm[id]=ts});((x.stores||{})[n]||[]).forEach(r=>{if(!r||!r.id)return;const c=m[r.id];if(!c||(r.updatedAt||0)>(c.updatedAt||0))m[r.id]=r})});
  Object.keys(tm).forEach(id=>{if(m[id]&&(m[id].updatedAt||0)>tm[id])delete tm[id];else delete m[id]});out.stores[n]=Object.values(m);out.tomb[n]=tm});return out}
export default{async fetch(req,env){
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:CORS});
 const p=new URL(req.url).pathname.replace(/\/+$/,"");
 if(p===""||p==="/health")return json({ok:true,name:"jantex-lab-backend",sync:!!env.DB,ai:!!env.GEMINI_KEY});
 if((req.headers.get("authorization")||"")!=="Bearer "+env.APP_TOKEN||!env.APP_TOKEN)return json({error:"Wrong or missing backend password"},401);
 if(p==="/sync"){if(!env.DB)return json({error:"KV namespace DB is not connected to this worker"},500);
  let cur={stores:{},tomb:{}};try{cur=JSON.parse(await env.DB.get("state")||"{}")}catch(e){}if(!cur.stores)cur={stores:{},tomb:{}};
  let inc={stores:{},tomb:{}};if(req.method==="POST"){try{inc=await req.json()}catch(e){return json({error:"Bad data"},400)}}
  const m=mergeStates(cur,inc);await env.DB.put("state",JSON.stringify(m));return json(m)}
 if(p==="/ai"&&req.method==="POST"){if(!env.GEMINI_KEY)return json({error:{message:"GEMINI_KEY is not set in the backend"}},500);
  let q;try{q=await req.json()}catch(e){return json({error:"Bad data"},400)}
  const G="https://generativelanguage.googleapis.com/v1beta/";
  const r=q.action==="models"?await fetch(G+"models?pageSize=200",{headers:{"x-goog-api-key":env.GEMINI_KEY}}):await fetch(G+"models/"+encodeURIComponent(q.model)+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":env.GEMINI_KEY},body:JSON.stringify(q.body)});
  return new Response(await r.text(),{status:r.status,headers:{...CORS,"content-type":"application/json"}})}
 return json({error:"Not found"},404)}};

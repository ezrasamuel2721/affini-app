const crypto=require("crypto");const {put,get}=require("@vercel/blob");
const PATH="affini/state.json";const SESSION="affini_session";const SECRET=process.env.AFFINI_STATE_SECRET||process.env.AFFINI_ADMIN_PASSWORD||"affini-production-state-secret-change-me";
const CATS=[
["government","Government","Moottimma"],["private","Private organizations","Huurate uurrisate"],["business","Business","Moottimma"],["health","Health","Fayyimma"],["education","Education","Barnoota"],["food","Food & restaurants","Maashsha nna restorante"],["hotel","Hotels & tourism","Hotela nna turismi"],["automotive","Cars & automotive","Oto nna motora"],["realestate","Housing & real estate","Mani nna qabeenya"],["agriculture","Agriculture","Hulchimmanna"],["coffee","Coffee","Buna"],["construction","Construction","Ijaarshsha"],["jobs","Jobs & professions","Ooso nna ogga"],["technology","IT & technology","IT nna teknolooji"],["legal","Legal services","Seera owaante"],["transport","Transport","Garbaama"],["manufacturing","Manufacturing & supply","Uurrisate nna soorimma"],["other","Other","Hara"]];
const PLANS=[{id:"starter",name:"Starter",price:1500,days:7},{id:"growth",name:"Growth",price:3000,days:30},{id:"featured",name:"Featured",price:5000,days:30},{id:"premium",name:"Premium",price:10000,days:60}];
function enc(v){const iv=crypto.randomBytes(12),key=crypto.createHash("sha256").update(SECRET).digest();const c=crypto.createCipheriv("aes-256-gcm",key,iv);const d=Buffer.concat([c.update(JSON.stringify(v),"utf8"),c.final()]);return [iv.toString("base64"),c.getAuthTag().toString("base64"),d.toString("base64")].join(".")}
function dec(v){const [iv,tag,data]=String(v).split(".");const key=crypto.createHash("sha256").update(SECRET).digest();const c=crypto.createDecipheriv("aes-256-gcm",key,Buffer.from(iv,"base64"));c.setAuthTag(Buffer.from(tag,"base64"));return JSON.parse(Buffer.concat([c.update(Buffer.from(data,"base64")),c.final()]).toString("utf8"))}
const blank=()=>({users:[],ads:[],payments:[],events:[],settings:{siteName:"Affini",currency:"ETB"},updatedAt:new Date().toISOString()});
async function state(){try{const r=await get(PATH,{access:"public",useCache:false});const t=await new Response(r.stream).text();return dec(t)}catch(e){const s=blank();try{await put(PATH,enc(s),{access:"public",allowOverwrite:true,contentType:"text/plain"})}catch(_){}return s}}
async function save(s){s.updatedAt=new Date().toISOString();await put(PATH,enc(s),{access:"public",allowOverwrite:true,contentType:"text/plain"});return s}
function json(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data))}
async function body(req){return new Promise((resolve,reject)=>{let x="";req.on("data",c=>x+=c);req.on("end",()=>{try{resolve(x?JSON.parse(x):{})}catch(e){reject(e)}});req.on("error",reject)})}
function id(p){return p+crypto.randomBytes(8).toString("hex")}
function hash(p){return crypto.createHash("sha256").update(String(p)).digest("hex")}
function safeUser(u){if(!u)return null;const {password,...x}=u;return x}
function cookie(v,maxAge){return SESSION+"="+v+"; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age="+maxAge}
function token(u){return Buffer.from(JSON.stringify({id:u.id,role:u.role,email:u.email,exp:Date.now()+7*864e5})).toString("base64url")}
function session(req){const h=req.headers.cookie||"";const m=h.match(new RegExp("(?:^|;\\s*)"+SESSION+"=([^;]+)"));if(!m)return null;try{const x=JSON.parse(Buffer.from(m[1],"base64url").toString());return x.exp>Date.now()?x:null}catch(e){return null}}
function currentUser(s,req){const ss=session(req);return ss&&s.users.find(u=>u.id===ss.id)||null}
function admin(req){const ss=session(req);return !!ss&&ss.role==="admin"}
function event(s,type,data){s.events.push({id:id("evt_"),type,...data,at:new Date().toISOString()});if(s.events.length>1000)s.events=s.events.slice(-1000)}
module.exports={CATS,PLANS,state,save,json,body,id,hash,safeUser,cookie,token,session,currentUser,admin,event};

const $=s=>document.querySelector(s);
let lang=localStorage.getItem("affini-admin-lang")||"en";
let state={ads:[],users:[],payments:[],events:[],settings:{},tab:"dashboard"};

const T={
 en:{
  owner:"Owner Control Center",email:"Admin email",password:"Password",signin:"Sign in",invalid:"Invalid email or password",required:"Owner admin access required",
  dashboard:"Dashboard",ads:"Advertisements",users:"Users & Access",payments:"Payments",management:"Management",activity:"Activity & Audit",security:"System & Security",
  refresh:"Refresh",menu:"Menu",logout:"Log out",total:"Total ads",published:"Published",pending:"Pending",blocked:"Blocked users",queue:"Review queue",recent:"Recent activity",
  noitems:"No review items.",noactivity:"No activity yet.",business:"Business",title:"Title",status:"Status",featured:"Featured",actions:"Actions",edit:"Edit",feature:"Feature",unfeature:"Unfeature",
  delete:"Delete",yes:"Yes",no:"No",name:"Name",role:"Role",ownerRole:"Owner",block:"Block",unblock:"Unblock",reference:"Reference",method:"Method",amount:"Amount",verify:"Verify",reject:"Reject",
  platform:"Platform management",active:"Owner controls for advertisements, users, payments and publishing are active.",sectors:"Discovery sectors",settings:"Platform settings",site:"Site name",currency:"Currency",
  system:"Owner-only administration is enforced by the server session. Admin API responses are not cached.",adminUsers:"Admin users",access:"Access policy",
  policy:"Language controls affect only interface text. They never bypass the owner password.",reason:"Reason for rejection?",deleteConfirm:"Delete this advertisement permanently?",
  save:"Save changes",cancel:"Cancel",city:"City",phone:"Phone",description:"Description",saveSettings:"Save settings",saved:"Saved",event:"Event",date:"Date",
  adCount:"Advertisements",userCount:"Users",paymentCount:"Payments",auditCount:"Audit events",session:"Session protection",server:"Server authorization",
  protected:"Protected",settingsSaved:"Platform settings saved successfully.",mobileMenu:"Navigation"
 },
 am:{
  owner:"የባለቤት መቆጣጠሪያ ማዕከል",email:"የአድሚን ኢሜይል",password:"ፓስወርድ",signin:"ግባ",invalid:"ኢሜይል ወይም ፓስወርድ ትክክል አይደለም",required:"የባለቤት አድሚን ፍቃድ ያስፈልጋል",
  dashboard:"ዳሽቦርድ",ads:"ማስታወቂያዎች",users:"ተጠቃሚዎች እና መዳረሻ",payments:"ክፍያዎች",management:"አስተዳደር",activity:"እንቅስቃሴ እና ኦዲት",security:"ስርዓት እና ደህንነት",
  refresh:"አድስ",menu:"ምናሌ",logout:"ውጣ",total:"ጠቅላላ ማስታወቂያ",published:"የታተመ",pending:"በመጠባበቅ ላይ",blocked:"የታገዱ ተጠቃሚዎች",queue:"የግምገማ ዝርዝር",recent:"የቅርብ ጊዜ እንቅስቃሴ",
  noitems:"የግምገማ ነገር የለም።",noactivity:"እስካሁን እንቅስቃሴ የለም።",business:"ንግድ",title:"ርዕስ",status:"ሁኔታ",featured:"ተለይቶ የቀረበ",actions:"ተግባራት",edit:"አርትዕ",feature:"አስተዋውቅ",unfeature:"ከተለዩት አስወግድ",
  delete:"ሰርዝ",yes:"አዎ",no:"አይ",name:"ስም",role:"ሚና",ownerRole:"ባለቤት",block:"አግድ",unblock:"እገዳ አንሳ",reference:"ማጣቀሻ",method:"ዘዴ",amount:"መጠን",verify:"አረጋግጥ",reject:"አትቀበል",
  platform:"የመድረክ አስተዳደር",active:"የማስታወቂያ፣ ተጠቃሚ፣ ክፍያ እና ህትመት የባለቤት መቆጣጠሪያዎች ንቁ ናቸው።",sectors:"የፍለጋ ዘርፎች",settings:"የመድረክ ቅንብሮች",site:"የጣቢያ ስም",currency:"ምንዛሬ",
  system:"የባለቤት ብቻ አስተዳደር በሰርቨር ሴሽን ይጠበቃል። የአድሚን API ምላሾች አይቀመጡም።",adminUsers:"አድሚን ተጠቃሚዎች",access:"የመዳረሻ መመሪያ",
  policy:"የቋንቋ ቁልፎች የበይነገጽ ጽሑፍን ብቻ ይቀይራሉ፤ የባለቤት ፓስወርድን አያልፉም።",reason:"የመከልከያ ምክንያት?",deleteConfirm:"ይህን ማስታወቂያ ለዘላለም ሰርዝ?",
  save:"ለውጦችን አስቀምጥ",cancel:"ሰርዝ",city:"ከተማ",phone:"ስልክ",description:"መግለጫ",saveSettings:"ቅንብሮችን አስቀምጥ",saved:"ተቀምጧል",event:"ክስተት",date:"ቀን",
  adCount:"ማስታወቂያዎች",userCount:"ተጠቃሚዎች",paymentCount:"ክፍያዎች",auditCount:"የኦዲት ክስተቶች",session:"የሴሽን ጥበቃ",server:"የሰርቨር ፈቃድ",protected:"የተጠበቀ",settingsSaved:"የመድረክ ቅንብሮች በትክክል ተቀምጠዋል።",mobileMenu:"የማሰሻ ምናሌ"
 }
};
const t=k=>T[lang][k]||k;

async function api(url,opt={}){
 opt.credentials="same-origin";
 opt.headers=Object.assign({"Content-Type":"application/json"},opt.headers||{});
 const r=await fetch(url,opt);let d={};try{d=await r.json()}catch{}
 if(!r.ok)throw Error(d.error||"Request failed");return d;
}
function esc(x){return String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
async function me(){const d=await api("/api/auth",{method:"POST",body:JSON.stringify({action:"me"})});return d.user}
function toggle(){lang=lang==="en"?"am":"en";localStorage.setItem("affini-admin-lang",lang);location.reload()}

function login(){
 document.body.innerHTML='<div class="login"><div class="loginbox"><div style="display:flex;justify-content:flex-end"><button id="lang">'+(lang==="en"?"አማ":"EN")+'</button></div><h1>Affini Admin</h1><p>'+t("owner")+'</p><form id="login"><label class="field"><span>'+t("email")+'</span><input name="email" type="email" autocomplete="username" placeholder="Admin email" aria-label="Admin email" required></label><label class="field"><span>'+t("password")+'</span><input name="password" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" required></label><div id="err" class="error"></div><button class="primary" style="width:100%">'+t("signin")+'</button></form></div></div>';
 $("#lang").onclick=toggle;
 $("#login").onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(e.target));try{const d=await api("/api/auth",{method:"POST",body:JSON.stringify({action:"login",...b})});if(d.user?.role!=="admin")throw Error(t("required"));location.reload()}catch(x){$("#err").textContent=x.message==="Invalid email or password"?t("invalid"):x.message}}
}

async function load(){const d=await api("/api/admin");state={...state,...d};render()}

function nav(){return [["dashboard","dashboard"],["ads","ads"],["users","users"],["payments","payments"],["management","management"],["activity","activity"],["security","security"]].map(([id,k])=>'<button class="'+(state.tab===id?"active":"")+'" data-tab="'+id+'">'+t(k)+"</button>").join("")}
function shell(){
 return '<div class="shell"><aside class="side" id="side"><div class="brand">Affini Admin<small>'+t("owner")+'</small></div><div class="nav">'+nav()+'</div><div style="position:absolute;bottom:18px;left:16px;right:16px"><button id="logout" style="width:100%">'+t("logout")+'</button></div></aside><main class="main"><header class="top"><strong>'+esc(title())+'</strong><div class="actions"><button id="lang">'+(lang==="en"?"አማ":"EN")+'</button><button id="refresh">'+t("refresh")+'</button><button id="mobileNav" class="mobile">'+t("menu")+'</button></div></header><div class="content" id="view"></div></main></div>';
}
function title(){return t(state.tab)}
function render(){
 document.body.innerHTML=shell();
 $("#view").innerHTML=views[state.tab]();
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{state.tab=b.dataset.tab;render()});
 $("#refresh").onclick=load;$("#lang").onclick=toggle;
 $("#logout").onclick=async()=>{await api("/api/auth",{method:"POST",body:JSON.stringify({action:"logout"})});location.reload()};
 $("#mobileNav").onclick=()=>{$("#side").classList.toggle("open")};
 bind();
}

const views={
 dashboard:()=>'<div class="cards"><div class="card stat"><span>'+t("total")+'</span><b>'+state.ads.length+'</b></div><div class="card stat"><span>'+t("published")+'</span><b>'+state.ads.filter(a=>a.status==="published").length+'</b></div><div class="card stat"><span>'+t("pending")+'</span><b>'+state.ads.filter(a=>a.status!=="published"&&a.status!=="rejected").length+'</b></div><div class="card stat"><span>'+t("blocked")+'</span><b>'+state.users.filter(u=>u.status==="blocked").length+'</b></div></div><div class="grid"><div class="panel"><h2>'+t("queue")+'</h2>'+reviewRows()+'</div><div class="panel"><h2>'+t("recent")+'</h2>'+events(8)+'</div></div>',
 ads:()=>'<div class="panel"><h2>'+t("ads")+'</h2><div class="tablewrap"><table class="table"><thead><tr><th>'+t("business")+'</th><th>'+t("title")+'</th><th>'+t("status")+'</th><th>'+t("featured")+'</th><th>'+t("actions")+'</th></tr></thead><tbody>'+state.ads.map(a=>'<tr><td>'+esc(a.organization)+'</td><td>'+esc(a.title)+'</td><td>'+badge(a.status)+'</td><td>'+badge(a.featured?t("yes"):t("no"))+'</td><td><div class="actions"><button data-edit="'+a.id+'">'+t("edit")+'</button><button data-feature="'+a.id+'">'+(a.featured?t("unfeature"):t("feature"))+'</button><button data-delete="'+a.id+'" class="danger">'+t("delete")+'</button></div></td></tr>').join("")+'</tbody></table></div></div>',
 users:()=>'<div class="panel"><h2>'+t("users")+'</h2><div class="tablewrap"><table class="table"><thead><tr><th>'+t("name")+'</th><th>'+t("email")+'</th><th>'+t("role")+'</th><th>'+t("status")+'</th><th>'+t("actions")+'</th></tr></thead><tbody>'+state.users.map(u=>'<tr><td>'+esc(u.name)+'</td><td>'+esc(u.email)+'</td><td>'+badge(u.role)+'</td><td>'+badge(u.status)+'</td><td>'+(u.role==="admin"?t("ownerRole"):('<button data-user="'+u.id+'">'+(u.status==="blocked"?t("unblock"):t("block"))+"</button>"))+"</td></tr>").join("")+"</tbody></table></div></div>",
 payments:()=>'<div class="panel"><h2>'+t("payments")+'</h2><div class="tablewrap"><table class="table"><thead><tr><th>'+t("reference")+'</th><th>'+t("method")+'</th><th>'+t("amount")+'</th><th>'+t("status")+'</th><th>'+t("actions")+'</th></tr></thead><tbody>'+state.payments.map(p=>'<tr><td>'+esc(p.reference)+'</td><td>'+esc(p.method)+'</td><td>'+Number(p.amount||0).toLocaleString()+" ETB</td><td>"+badge(p.status)+'</td><td><div class="actions"><button data-payment="'+p.id+'" data-status="verified">'+t("verify")+'</button><button data-payment="'+p.id+'" data-status="rejected" class="danger">'+t("reject")+"</button></div></td></tr>").join("")+"</tbody></table></div></div>",
 management:()=>'<div class="grid"><div class="panel"><h2>'+t("platform")+'</h2><p>'+t("active")+'</p><div class="cards mini"><div class="card"><b>18</b><br><span>'+t("sectors")+'</span></div><div class="card"><b>'+state.ads.filter(a=>a.featured).length+'</b><br><span>'+t("featured")+'</span></div></div></div><div class="panel"><h2>'+t("settings")+'</h2><form id="settings"><label class="field">'+t("site")+'<input name="siteName" value="'+esc(state.settings.siteName||"Affini")+'" maxlength="120" required></label><label class="field">'+t("currency")+'<input name="currency" value="'+esc(state.settings.currency||"ETB")+'" maxlength="12" required></label><div id="settingsMsg" class="success"></div><button class="primary">'+t("saveSettings")+"</button></form></div></div>",
 activity:()=>'<div class="panel"><h2>'+t("activity")+'</h2>'+events(300)+'</div>',
 security:()=>'<div class="grid"><div class="panel"><h2>'+t("security")+'</h2><p>'+t("system")+'</p><div class="cards mini"><div class="card"><b>'+state.users.filter(u=>u.role==="admin").length+'</b><br><span>'+t("adminUsers")+'</span></div><div class="card"><b>'+state.events.length+'</b><br><span>'+t("auditCount")+'</span></div></div></div><div class="panel"><h2>'+t("access")+'</h2><p>'+t("policy")+'</p><p><b>'+t("session")+":</b> "+badge(t("protected"))+"</p><p><b>"+t("server")+":</b> "+badge(t("protected"))+"</p></div></div>"
};

function badge(x){let c=["rejected","blocked"].includes(String(x))?"danger":["pending","payment_review"].includes(String(x))?"warn":"";return '<span class="badge '+c+'">'+esc(x||"—")+"</span>"}
function events(n){return state.events.slice(0,n).map(e=>'<div class="event"><b>'+esc(e.type)+'</b><span class="meta">'+new Date(e.at).toLocaleString()+'</span></div>').join("")||"<p>"+t("noactivity")+"</p>"}
function reviewRows(){
 const x=state.ads.filter(a=>a.status!=="published"||(a.flags||0)>0);
 return x.length?x.map(a=>'<div class="review"><b>'+esc(a.organization)+'</b> — '+esc(a.title)+" "+badge(a.status)+'<div class="actions" style="margin-top:8px"><button data-approve="'+a.id+'" class="primary">'+t("verify")+'</button><button data-feature="'+a.id+'">'+t("feature")+'</button><button data-reject="'+a.id+'" class="danger">'+t("reject")+"</button></div></div>").join(""):"<p>"+t("noitems")+"</p>";
}
function modal(id,a){
 document.body.insertAdjacentHTML("beforeend",'<div class="modalback" id="m"><div class="modal"><h2>'+t("edit")+'</h2><form id="edit"><label class="field">'+t("business")+'<input name="organization" value="'+esc(a.organization)+'"></label><label class="field">'+t("title")+'<input name="title" value="'+esc(a.title)+'"></label><label class="field">'+t("city")+'<input name="city" value="'+esc(a.city)+'"></label><label class="field">'+t("phone")+'<input name="phone" value="'+esc(a.phone)+'"></label><label class="field">'+t("description")+'<textarea name="description">'+esc(a.description)+'</textarea></label><div class="actions"><button type="button" id="cancel">'+t("cancel")+'</button><button class="primary">'+t("save")+"</button></div></form></div></div>");
 $("#cancel").onclick=()=>$("#m").remove();
 $("#edit").onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(e.target));await api("/api/admin",{method:"POST",body:JSON.stringify({action:"updateAd",adId:id,...b})});$("#m").remove();await load()};
}
function bind(){
 document.querySelectorAll("[data-approve]").forEach(b=>b.onclick=async()=>{await api("/api/admin",{method:"POST",body:JSON.stringify({action:"approve",adId:b.dataset.approve,verified:true,featured:false})});load()});
 document.querySelectorAll("[data-reject]").forEach(b=>b.onclick=async()=>{const reason=prompt(t("reason"))||"Rejected by owner";await api("/api/admin",{method:"POST",body:JSON.stringify({action:"reject",adId:b.dataset.reject,reason})});load()});
 document.querySelectorAll("[data-feature]").forEach(b=>b.onclick=async()=>{const a=state.ads.find(x=>x.id===b.dataset.feature);await api("/api/admin",{method:"POST",body:JSON.stringify({action:"feature",adId:b.dataset.feature,value:!a?.featured})});load()});
 document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{if(confirm(t("deleteConfirm"))){await api("/api/admin",{method:"POST",body:JSON.stringify({action:"delete",adId:b.dataset.delete})});load()}});
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>modal(b.dataset.edit,state.ads.find(x=>x.id===b.dataset.edit)));
 document.querySelectorAll("[data-user]").forEach(b=>b.onclick=async()=>{const u=state.users.find(x=>x.id===b.dataset.user);await api("/api/admin",{method:"POST",body:JSON.stringify({action:u.status==="blocked"?"unblockUser":"blockUser",userId:u.id})});load()});
 document.querySelectorAll("[data-payment]").forEach(b=>b.onclick=async()=>{await api("/api/admin",{method:"POST",body:JSON.stringify({action:"paymentStatus",paymentId:b.dataset.payment,status:b.dataset.status})});load()});
 const sf=$("#settings");if(sf)sf.onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(sf));const d=await api("/api/admin",{method:"POST",body:JSON.stringify({action:"updateSettings",...b})});state.settings=d.settings;$("#settingsMsg").textContent=t("settingsSaved")};
}
(async()=>{try{const u=await me();if(!u||u.role!=="admin")return login();await load()}catch(e){login()}})();
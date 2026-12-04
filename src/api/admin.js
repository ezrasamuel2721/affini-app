const {state,save,json,cors,body,admin,event}=require("./_lib");

module.exports=async(req,res)=>{
 try{
  cors(req,res);
  if(req.method==="OPTIONS"){res.statusCode=204;return res.end()}
  if(!admin(req))return json(res,403,{error:"Owner access required"});
  const s=await state();

  if(req.method==="GET"){
   return json(res,200,{
    ads:s.ads,
    payments:s.payments,
    users:s.users.map(({password,...u})=>u),
    events:s.events.slice(-300).reverse(),
    settings:s.settings||{}
   });
  }
  if(req.method!=="POST")return json(res,405,{error:"Method not allowed"});

  const b=await body(req);
  const ad=()=>s.ads.find(x=>x.id===b.adId);

  if(b.action==="approve"){
   const a=ad();if(!a)return json(res,404,{error:"Ad not found"});
   a.status="published";a.verified=!!b.verified;a.featured=!!b.featured;
   a.publishedAt=new Date().toISOString();
   a.expiresAt=new Date(Date.now()+(Number(a.days)||30)*86400000).toISOString();
   const p=s.payments.find(x=>x.adId===a.id&&x.status==="pending");if(p)p.status="verified";
   event(s,"ad_published",{adId:a.id});await save(s);return json(res,200,{ad:a});
  }

  if(b.action==="reject"){
   const a=ad();if(!a)return json(res,404,{error:"Ad not found"});
   a.status="rejected";a.rejectReason=String(b.reason||"Rejected by owner").slice(0,500);
   event(s,"ad_rejected",{adId:a.id});await save(s);return json(res,200,{ad:a});
  }

  if(b.action==="feature"){
   const a=ad();if(!a)return json(res,404,{error:"Ad not found"});
   a.featured=!!b.value;
   event(s,a.featured?"ad_featured":"ad_unfeatured",{adId:a.id});
   await save(s);return json(res,200,{ad:a});
  }

  if(b.action==="updateAd"){
   const a=ad();if(!a)return json(res,404,{error:"Ad not found"});
   const allowed=["organization","title","category","city","phone","whatsapp","website","address","hours","mapUrl","description","plan","days","price"];
   allowed.forEach(k=>{if(b[k]!==undefined)a[k]=typeof b[k]==="string"?b[k].trim():b[k]});
   event(s,"ad_updated",{adId:a.id});await save(s);return json(res,200,{ad:a});
  }

  if(b.action==="flag"){
   const a=ad();if(!a)return json(res,404,{error:"Ad not found"});
   a.flags=(a.flags||0)+1;a.reviewNote=String(b.note||"").slice(0,500);
   event(s,"ad_flagged",{adId:a.id});await save(s);return json(res,200,{ad:a});
  }

  if(b.action==="delete"){
   const a=ad();if(!a)return json(res,404,{error:"Ad not found"});
   s.ads=s.ads.filter(x=>x.id!==b.adId);
   s.payments=s.payments.filter(p=>p.adId!==b.adId);
   event(s,"ad_deleted",{adId:b.adId});await save(s);return json(res,200,{ok:true});
  }

  if(b.action==="blockUser"||b.action==="unblockUser"){
   const u=s.users.find(x=>x.id===b.userId);if(!u)return json(res,404,{error:"User not found"});
   if(u.role==="admin")return json(res,403,{error:"Owner cannot be blocked"});
   u.status=b.action==="blockUser"?"blocked":"active";
   if(b.action==="blockUser")s.ads.filter(a=>a.userId===u.id).forEach(a=>a.status="rejected");
   event(s,b.action==="blockUser"?"user_blocked":"user_unblocked",{userId:u.id});
   await save(s);return json(res,200,{user:{id:u.id,status:u.status}});
  }

  if(b.action==="paymentStatus"){
   const p=s.payments.find(x=>x.id===b.paymentId);if(!p)return json(res,404,{error:"Payment not found"});
   if(!["verified","rejected","pending"].includes(b.status))return json(res,400,{error:"Invalid payment status"});
   p.status=b.status;
   event(s,"payment_"+b.status,{paymentId:p.id,adId:p.adId});
   const a=s.ads.find(x=>x.id===p.adId);
   if(a&&b.status==="verified"){
    a.status="published";a.verified=true;a.publishedAt=new Date().toISOString();
    a.expiresAt=new Date(Date.now()+(Number(a.days)||30)*86400000).toISOString();
   }
   if(a&&b.status==="rejected"&&a.status==="payment_review")a.status="rejected";
   await save(s);return json(res,200,{payment:p});
  }

  if(b.action==="updateSettings"){
   const current=s.settings||{};
   const siteName=String(b.siteName??current.siteName??"Affini").trim().slice(0,120);
   const currency=String(b.currency??current.currency??"ETB").trim().slice(0,12);
   if(!siteName)return json(res,400,{error:"Site name is required"});
   s.settings={...current,siteName,currency};
   event(s,"settings_updated",{siteName,currency});
   await save(s);return json(res,200,{settings:s.settings});
  }

  return json(res,400,{error:"Unknown admin action"});
 }catch(e){
  return json(res,500,{error:"Admin operation failed"});
 }
};
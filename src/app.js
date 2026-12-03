const CITIES=["Hawassa","Yirgalem","Aleta Wondo","Aleta Chuko","Wondo Genet","Leku","Daye","Chuko","Yaya","Kebado","Teferi Kela","Hagere Selam","Mejo","Yirba","Darara","Bolela","Gorche","Manicho","Bokasa","Hanitate","Chere","Bursa","Cheko","Bona","Kela"];
const CATS=[
 ['government','Government','Moottimma','መንግሥት','🏛️'],
 ['private','Private organizations','Huurate uurrisate','የግል ድርጅቶች','🏢'],
 ['business','Business','Moottimma','ንግድ','💼'],
 ['health','Health','Fayyimma','ጤና','🩺'],
 ['education','Education','Barnoota','ትምህርት','🎓'],
 ['food','Food & restaurants','Maashsha nna restorante','ምግብ እና ሬስቶራንት','🍽️'],
 ['hotel','Hotels & tourism','Hotela nna turismi','ሆቴል እና ቱሪዝም','🏨'],
 ['automotive','Cars & automotive','Oto nna motora','መኪና እና አውቶሞቲቭ','🚗'],
 ['realestate','Housing & real estate','Mani nna qabeenya','ቤት እና ሪል እስቴት','🏠'],
 ['agriculture','Agriculture','Hulchimmanna','ግብርና','🌱'],
 ['coffee','Coffee','Buna','ቡና','☕'],
 ['construction','Construction','Ijaarshsha','ግንባታ','🏗️'],
 ['jobs','Jobs & professions','Ooso nna ogga','ሥራ እና ሙያ','💼'],
 ['technology','IT & technology','IT nna teknolooji','አይቲ እና ቴክኖሎጂ','💻'],
 ['legal','Legal services','Seera owaante','የሕግ አገልግሎት','⚖️'],
 ['transport','Transport','Garbaama','ትራንስፖርት','🚌'],
 ['manufacturing','Manufacturing & supply','Uurrisate nna soorimma','ማምረት እና አቅርቦት','🏭'],
 ['other','Other','Hara','ሌሎች','✦']
];
var DEFAULT_PLANS=[{id:'starter',name:'Starter',price:1500,days:7,featured:false,description:'Get your business noticed for 7 days.',features:['7 days active','Standard placement','Business profile listing']},{id:'growth',name:'Growth',price:3000,days:30,featured:false,description:'Reach customers throughout the month.',features:['30 days active','Priority placement','Business profile listing']},{id:'featured',name:'Featured',price:5000,days:30,featured:true,description:'Stand out in Featured & active.',features:['30 days active','Featured placement','Priority visibility','Business profile listing']},{id:'premium',name:'Premium',price:10000,days:60,featured:false,description:'Maximum visibility for a longer campaign.',features:['60 days active','Premium placement','Priority visibility','Business profile listing']}];var DATA={ads:[],plans:DEFAULT_PLANS,user:null};var $=function(s){return document.querySelector(s)};var esc=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})};
async function api(url,opt){opt=opt||{};opt.credentials='same-origin';opt.headers=Object.assign({'Content-Type':'application/json'},opt.headers||{});var r=await fetch(url,opt),d={};try{d=await r.json()}catch(e){}if(!r.ok)throw Error(d.error||'Request failed');return d}
async function load(q){try{var d=await api('/api/public'+(q||''));DATA.ads=d.ads||[];DATA.plans=(d.plans&&d.plans.length?d.plans:DEFAULT_PLANS);renderCats(d.categories);renderAds(DATA.ads);renderPlans(DATA.plans)}catch(e){console.error(e);renderAds([]);DATA.plans=DEFAULT_PLANS;renderPlans(DATA.plans)}}
function catArt(id,icon){
  return '<div class="cat-art cat-art-'+esc(id)+'"><span>'+esc(icon)+'</span><i></i><i></i></div>';
}
const I18N={
en:{discover:"Discover",categories:"Categories",featured:"Featured",pricing:"Pricing",heroEy:"SIDAMA REGION • LOCAL DISCOVERY",hero1:"Find what matters.",hero2:"Grow local.",desc:"Discover trusted organizations, businesses, services and opportunities across Sidama.",founder:"Founded by",search:"Search businesses, services or products",cities:"All cities",explore:"EXPLORE",every:"Every sector. One place.",active:"Featured & active",promote:"PROMOTE",reach:"Choose your reach.",refresh:"Refresh",signin:"Sign in",post:"Post an ad",sectors:"18 sectors"},
am:{discover:"ይጎብኙ",categories:"ምድቦች",featured:"ተመራጭ",pricing:"ዋጋ",heroEy:"የሲዳማ ክልል • የአካባቢ ፍለጋ",hero1:"የሚያስፈልግዎትን ያግኙ።",hero2:"አካባቢዎን ያሳድጉ።",desc:"በሲዳማ ውስጥ የታመኑ ድርጅቶችን፣ ንግዶችን፣ አገልግሎቶችንና ዕድሎችን ያግኙ።",founder:"መስራች",search:"ንግዶችን፣ አገልግሎቶችን ወይም ምርቶችን ይፈልጉ",cities:"ሁሉም ከተሞች",explore:"ይመልከቱ",every:"ሁሉም ዘርፎች። በአንድ ቦታ።",active:"ተመራጭ እና ንቁ",promote:"ማስተዋወቂያ",reach:"የማስተዋወቂያ ዕቅድ ይምረጡ።",refresh:"አድስ",signin:"ግባ",post:"ማስታወቂያ ለጥፍ",sectors:"18 ዘርፎች"},
sa:{discover:"Hawisanno",categories:"Fulo",featured:"Dooramanno",pricing:"Kafalcho",heroEy:"SIDAAMA QOQQOWI • HAWA LAGGAA",hero1:"Hasiisanno shiqqo.",hero2:"Baadiidi giddo.",desc:"Sidaama giddo ammanamino uurrisate, daldala, owaante nna badoota adhi.",founder:"Uurrisaano",search:"Daldala, owaante woy maashsha hasiisi",cities:"Konne coye",explore:"Hawisanno",every:"Fulo baalunku. Batto sooronsa.",active:"Dooramanno nna hoola",promote:"Baalate",reach:"Baalate hexxo doori.",refresh:"Haaru",signin:"Seeni",post:"Hajajo maxaafi",sectors:"18 fulo"}
};
function applyLanguage(lang){
  var t=I18N[lang]||I18N.en;
  document.documentElement.lang=lang;
  var q=function(sel,val){var el=document.querySelector(sel);if(el&&val!==undefined)el.textContent=val};
  q('nav a:nth-child(1)',t.discover);q('nav a:nth-child(2)',t.categories);q('nav a:nth-child(3)',t.featured);q('nav a:nth-child(4)',t.pricing);
  q('.eyebrow',t.heroEy);q('.hero h1',t.hero1+'\n'+t.hero2);q('.hero-copy>p',t.desc);
  var founder=document.querySelector('.founder');if(founder)founder.innerHTML=esc(t.founder)+' <strong>Ezra Samuel Abebe</strong>';
  var inp=document.querySelector('#q');if(inp)inp.placeholder=t.search;
  var city=document.querySelector('#city');if(city&&city.options[0])city.options[0].textContent=t.cities;
  q('#signin',t.signin);q('#post',t.post);q('#refresh',t.refresh);q('#categories .kicker',t.explore);q('#categories h2',t.every);q('#featured .kicker',t.discover);q('#featured h2',t.active);q('#pricing .kicker',t.promote);q('#pricing h2',t.reach);
  var count=document.querySelector('#categories .count');if(count)count.textContent=t.sectors;
  document.querySelectorAll('.lang-btn').forEach(function(x){x.classList.toggle('active',x.dataset.lang===lang)});
  localStorage.setItem('affini_lang',lang);
  if(typeof renderCats==='function')renderCats(CATS);
}
function renderCats(cats){
  var lang=localStorage.getItem('affini_lang')||'en';
  var a=cats&&cats.length?cats.map(function(x){
    var local=CATS.find(function(c){return c[0]===x.id||c[0]===x[0]});
    var en=x.name||x[1], sa=x.sa||x[2], am=x.am||(local?local[3]:'');
    var label=lang==='sa'?sa:(lang==='am'?am:en);
    return [x.id||x[0],label,sa,am,local?local[4]:'✦'];
  }):CATS;
  $('#categoryGrid').innerHTML=a.map(function(c){
    return '<button class="category-card" data-cat="'+esc(c[0])+'">'+catArt(c[0],c[4])+
      '<div class="cat-copy"><strong>'+esc(c[1])+'</strong><small class="sa-line">SA · '+esc(c[2])+'</small><small class="am-line">AM · '+esc(c[3])+'</small><small class="en-line">EN · '+esc(c[1])+'</small></div><b class="cat-arrow">→</b></button>';
  }).join('');
  document.querySelectorAll('[data-cat]').forEach(function(btn){
    btn.onclick=function(){load('?category='+encodeURIComponent(btn.dataset.cat));location.hash='featured'};
  });
}

function renderAds(ads){var box=$('#results');if(!ads.length){box.innerHTML='<div class="empty">No active advertisements yet. Be the first local business to publish.</div>';return}box.innerHTML=ads.map(function(a){var img=a.images&&a.images[0]||a.image||'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80';var map=a.mapUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((a.address||'')+' '+(a.city||''));return '<article class="ad-card"><img class="ad-img" src="'+esc(img)+'"><div class="ad-body"><div class="ad-top"><span class="badge">'+esc(a.category)+'</span>'+(a.featured?'<span class="badge gold">FEATURED</span>':'')+'</div><h3>'+esc(a.organization)+'</h3><strong>'+esc(a.title)+'</strong><p>'+esc(a.description).slice(0,180)+(a.description.length>180?'…':'')+'</p><div class="meta">📍 '+esc(a.city)+(a.verified?' · ✓ Verified':'')+'</div><div class="links"><button data-view="'+esc(a.id)+'">View profile</button>'+(a.phone?'<a href="tel:'+esc(a.phone)+'">Call</a>':'')+(a.whatsapp?'<a target="_blank" href="https://wa.me/'+esc(a.whatsapp).replace(/\D/g,'')+'">WhatsApp</a>':'')+'<a target="_blank" href="'+esc(map)+'">Map</a></div></div></article>'}).join('');document.querySelectorAll('[data-view]').forEach(function(b){b.onclick=function(){profile(b.dataset.view)}})}
function renderPlans(plans){$('#plans').innerHTML=(plans||[]).map(function(p){return '<div class="plan '+(p.id==='featured'?'featured':'')+'"><h3>'+esc(p.name)+'</h3><div class="price">'+Number(p.price).toLocaleString()+' ETB</div><div class="muted">'+p.days+' days</div><button class="primary fullbtn" data-plan="'+esc(p.id)+'">Choose plan</button></div>'}).join('');document.querySelectorAll('[data-plan]').forEach(function(b){b.onclick=function(){openAd(b.dataset.plan)}})}
function modal(title,body){$('#modalRoot').innerHTML='<div class="modal-back" id="back"><div class="modal"><button class="close" id="close">×</button><h2>'+title+'</h2>'+body+'</div></div>';$('#close').onclick=closeModal;$('#back').onclick=function(e){if(e.target.id==='back')closeModal()}}function closeModal(){$('#modalRoot').innerHTML=''}
async function me(){try{var d=await api('/api/auth',{method:'POST',body:JSON.stringify({action:'me'})});DATA.user=d.user||null;$('#signin').textContent=DATA.user?'Account':'Sign in'}catch(e){}}
function auth(){modal('Sign in','<form id="authForm" class="form-grid"><label class="field"><span>Email</span><input name="email" type="email" required></label><label class="field"><span>Password</span><input name="password" type="password" required></label><div class="field full muted">New here? <button type="button" id="switchSignup">Create an account</button></div><div class="modal-actions field full"><button class="primary">Sign in</button></div></form>');$('#authForm').onsubmit=async function(e){e.preventDefault();var b=Object.fromEntries(new FormData(e.target));try{var d=await api('/api/auth',{method:'POST',body:JSON.stringify(Object.assign({action:'login'},b))});DATA.user=d.user;closeModal();dashboard()}catch(x){alert(x.message)}};$('#switchSignup').onclick=signup}
function signup(){modal('Create owner account','<form id="signupForm" class="form-grid"><label class="field full"><span>Full name</span><input name="name" required></label><label class="field"><span>Email</span><input name="email" type="email" required></label><label class="field"><span>Password</span><input name="password" type="password" minlength="8" required></label><div class="modal-actions field full"><button class="primary">Create account</button></div></form>');$('#signupForm').onsubmit=async function(e){e.preventDefault();var b=Object.fromEntries(new FormData(e.target));try{var d=await api('/api/auth',{method:'POST',body:JSON.stringify(Object.assign({action:'signup'},b))});DATA.user=d.user;closeModal();dashboard()}catch(x){alert(x.message)}}}
async function uploadImages(fs){var out=[];for(var i=0;i<fs.length;i++){var f=fs[i];if(f.size>3*1024*1024)throw Error('Each image must be under 3 MB');var data=await new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=rej;r.readAsDataURL(f)});var d=await api('/api/media',{method:'POST',body:JSON.stringify({data:data,type:f.type})});out.push(d.url)}return out}
function openAd(plan){if(!DATA.user){signup();return}modal('Post an advertisement','<form id="adForm" class="form-grid"><label class="field"><span>Organization / business</span><input name="organization" required></label><label class="field"><span>Ad title</span><input name="title" required></label><label class="field"><span>Sector</span><select name="category">'+CATS.map(function(c){return '<option value="'+c[0]+'">'+c[1]+' — '+c[2]+'</option>'}).join('')+'</select></label><label class="field"><span>City</span><select name="city"><option>Hawassa</option><option>Yirgalem</option><option>Aleta Wondo</option><option>Aleta Chuko</option><option>Wondo Genet</option><option>Leku</option><option>Daye</option><option>Chuko</option><option>Yaya</option><option>Kebado</option><option>Teferi Kela</option><option>Hagere Selam</option><option>Mejo</option><option>Yirba</option><option>Darara</option><option>Bolela</option><option>Gorche</option><option>Manicho</option><option>Bokasa</option><option>Hanitate</option><option>Chere</option><option>Bursa</option><option>Cheko</option><option>Bona</option><option>Kela</option></select></label><label class="field"><span>Phone</span><input name="phone"></label><label class="field"><span>WhatsApp</span><input name="whatsapp"></label><label class="field"><span>Website</span><input name="website" placeholder="https://"></label><label class="field"><span>Address</span><input name="address"></label><label class="field full"><span>Business hours</span><input name="hours" placeholder="Mon–Sat 8:00–18:00"></label><label class="field full"><span>Google Maps link</span><input name="mapUrl" placeholder="Paste map link"></label><label class="field full"><span>Description</span><textarea name="description" required></textarea></label><label class="field full"><span>Business photos (up to 6)</span><input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple></label><div class="field full muted">Selected plan: <b>'+esc(plan)+'</b>. Submit your payment reference after the ad is created.</div><div class="modal-actions field full"><button type="button" id="cancel">Cancel</button><button class="primary">Submit ad</button></div></form>');$('#cancel').onclick=closeModal;$('#adForm').onsubmit=async function(e){e.preventDefault();var b=Object.fromEntries(new FormData(e.target));b.plan=plan;try{var fs=Array.from($('#photos').files||[]);b.images=fs.length?await uploadImages(fs):[];var d=await api('/api/ads',{method:'POST',body:JSON.stringify(b)});payment(d.id,d.price)}catch(x){alert(x.message)}}}
function payment(adId,amount){modal('Payment submission','<form id="payForm" class="form-grid"><div class="field full"><b>Amount: '+Number(amount).toLocaleString()+' ETB</b><span class="muted">Use the agreed payment channel and enter the transaction/reference number.</span></div><label class="field"><span>Method</span><select name="method"><option>Bank transfer</option><option>Telebirr</option><option>CBE Birr</option><option>Other</option></select></label><label class="field"><span>Reference</span><input name="reference" required></label><label class="field full"><span>Note</span><textarea name="note"></textarea></label><div class="modal-actions field full"><button class="primary">Submit payment</button></div></form>');$('#payForm').onsubmit=async function(e){e.preventDefault();var b=Object.fromEntries(new FormData(e.target));try{await api('/api/payments',{method:'POST',body:JSON.stringify(Object.assign({adId:adId},b))});closeModal();alert('Payment submitted for owner verification.');dashboard()}catch(x){alert(x.message)}}}
async function dashboard(){var d=await api('/api/ads'),p=await api('/api/payments'),ads=d.ads||[];modal('Owner dashboard','<div class="dash-grid"><div class="stat"><span>Ads</span><b>'+ads.length+'</b></div><div class="stat"><span>Views</span><b>'+ads.reduce(function(n,a){return n+(a.views||0)},0)+'</b></div><div class="stat"><span>Payments</span><b>'+((p.payments||[]).length)+'</b></div></div><button class="primary fullbtn" id="newAd">+ Post another ad</button><h3>Your advertisements</h3>'+(ads.length?ads.map(function(a){return '<div class="row"><b>'+esc(a.organization)+'</b> — '+esc(a.title)+'<div class="meta">'+esc(a.status)+' · '+(a.verified?'✓ Verified':'Pending review')+(a.expiresAt?' · expires '+new Date(a.expiresAt).toLocaleDateString():'')+'</div>'+(a.rejectReason?'<div class="dangerbox">'+esc(a.rejectReason)+'</div>':'')+'</div>'}).join(''):'<p class="muted">No advertisements yet.</p>')+'<div class="modal-actions"><button id="logout">Sign out</button></div>');$('#newAd').onclick=function(){openAd('starter')};$('#logout').onclick=async function(){await api('/api/auth',{method:'POST',body:JSON.stringify({action:'logout'})});DATA.user=null;closeModal();$('#signin').textContent='Sign in'}}
async function profile(id){var a=DATA.ads.find(function(x){return x.id===id});if(!a)return;var map=a.mapUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((a.address||'')+' '+(a.city||''));var imgs=(a.images&&a.images.length?a.images:[a.image||'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80']);var expiry=a.expiresAt?new Date(a.expiresAt):null;var expired=expiry&&expiry.getTime()<=Date.now();var days=expiry?Math.max(0,Math.ceil((expiry.getTime()-Date.now())/86400000)):null;var gallery=imgs.map(function(src,i){return '<img class="profile-thumb" src="'+esc(src)+'" alt="Business photo '+(i+1)+'">'}).join('');modal('Business profile','<div class="profile-shell"><div class="profile-hero"><div class="profile-gallery"><img class="profile-img" src="'+esc(imgs[0])+'" alt="'+esc(a.organization)+'"><div class="profile-thumbs">'+gallery+'</div></div><div class="profile-info"><div class="profile-badges"><span class="badge">'+esc(a.category)+'</span> '+(a.featured?'<span class="badge gold">FEATURED</span>':'')+' '+(a.verified?'<span class="badge">✓ Verified</span>':'')+'</div><h2>'+esc(a.organization)+'</h2><h3>'+esc(a.title)+'</h3><p class="profile-desc">'+esc(a.description)+'</p><div class="profile-actions">'+(a.phone?'<a href="tel:'+esc(a.phone)+'">Call</a>':'')+(a.whatsapp?'<a target="_blank" rel="noopener" href="https://wa.me/'+esc(a.whatsapp).replace(/\D/g,'')+'">WhatsApp</a>':'')+(a.website?'<a target="_blank" rel="noopener" href="'+esc(a.website)+'">Website</a>':'')+'<a target="_blank" rel="noopener" href="'+esc(map)+'">Directions</a></div></div></div><div class="profile-sections"><section><h4>About</h4><p>'+esc(a.description)+'</p></section><section><h4>Location</h4><p>📍 '+esc(a.address||a.city)+'</p><a class="map-link" target="_blank" rel="noopener" href="'+esc(map)+'">Open map & get directions →</a></section><section><h4>Business hours</h4><p>'+esc(a.hours||'Contact for hours')+'</p></section><section><h4>Advertisement</h4><p>'+(a.verified?'✓ Verified advertisement':'Advertisement under review')+(a.featured?' · Featured':'')+(expiry?' · Expires '+expiry.toLocaleDateString()+(expired?' · Expired':' · '+days+' day(s) remaining'):'')+'</p></section></div></div>')}
$('#searchForm').onsubmit=function(e){e.preventDefault();var p=new URLSearchParams();if($('#q').value)p.set('q',$('#q').value);if($('#city').value)p.set('city',$('#city').value);load('?'+p.toString());location.hash='featured'};$('#refresh').onclick=function(){load()};async function adminPanel(){
  try{
    var d=await api('/api/admin');
    var users=d.users||[], ads=d.ads||[], payments=d.payments||[];
    var items=ads.filter(function(a){return a.status!=='published'||(a.flags||0)>0});
    var rows=items.length?items.map(function(a){
      return '<div class="row"><b>'+esc(a.organization)+'</b> — '+esc(a.title)+
        '<div class="meta">'+esc(a.status)+' · flags: '+(a.flags||0)+'</div>'+
        '<div class="links">'+
        '<button data-approve="'+esc(a.id)+'">Approve & verify</button>'+
        '<button data-feature="'+esc(a.id)+'">Feature</button>'+
        '<button data-reject="'+esc(a.id)+'">Reject</button>'+
        '<button data-delete="'+esc(a.id)+'">Delete</button>'+
        '</div></div>';
    }).join(''):'<p class="muted">No review items.</p>';
    modal('Owner Control Center',
      '<div class="dash-grid">'+
      '<div class="stat"><span>Users</span><b>'+users.length+'</b></div>'+
      '<div class="stat"><span>Ads</span><b>'+ads.length+'</b></div>'+
      '<div class="stat"><span>Payments</span><b>'+payments.length+'</b></div>'+
      '</div><h3>Review queue</h3>'+rows);
    document.querySelectorAll('[data-approve]').forEach(function(b){
      b.onclick=async function(){
        await api('/api/admin',{method:'POST',body:JSON.stringify({action:'approve',adId:b.dataset.approve,verified:true,featured:false})});
        adminPanel();
      };
    });
    document.querySelectorAll('[data-feature]').forEach(function(b){
      b.onclick=async function(){
        await api('/api/admin',{method:'POST',body:JSON.stringify({action:'feature',adId:b.dataset.feature,value:true})});
        adminPanel();
      };
    });
    document.querySelectorAll('[data-reject]').forEach(function(b){
      b.onclick=async function(){
        var reason=prompt('Reason for rejection?')||'Rejected by owner';
        await api('/api/admin',{method:'POST',body:JSON.stringify({action:'reject',adId:b.dataset.reject,reason:reason})});
        adminPanel();
      };
    });
    document.querySelectorAll('[data-delete]').forEach(function(b){
      b.onclick=async function(){
        if(confirm('Delete this advertisement?')){
          await api('/api/admin',{method:'POST',body:JSON.stringify({action:'delete',adId:b.dataset.delete})});
          adminPanel();
        }
      };
    });
  }catch(e){
    alert(e.message);
  }
}
document.querySelectorAll('.lang-btn').forEach(function(b){b.onclick=function(){applyLanguage(b.dataset.lang)}});
$('#signin').onclick=function(){if(!DATA.user)return auth();if(DATA.user.role==='admin')return adminPanel();return dashboard()};$('#post').onclick=function(){openAd('starter')};$('#year').textContent=new Date().getFullYear();applyLanguage(localStorage.getItem('affini_lang')||'en');me();load();
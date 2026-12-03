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
var DATA={ads:[],plans:[],user:null};var $=function(s){return document.querySelector(s)};var esc=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})};
async function api(url,opt){opt=opt||{};opt.credentials='same-origin';opt.headers=Object.assign({'Content-Type':'application/json'},opt.headers||{});var r=await fetch(url,opt),d={};try{d=await r.json()}catch(e){}if(!r.ok)throw Error(d.error||'Request failed');return d}
async function load(q){try{var d=await api('/api/public'+(q||''));DATA.ads=d.ads||[];DATA.plans=d.plans||[];renderCats(d.categories);renderAds(DATA.ads);renderPlans(DATA.plans)}catch(e){console.error(e);renderAds([])}}
function catArt(id,icon){
  return '<div class="cat-art cat-art-'+esc(id)+'"><span>'+esc(icon)+'</span><i></i><i></i></div>';
}
function renderCats(cats){
  var a=cats&&cats.length?cats.map(function(x){
    var local=CATS.find(function(c){return c[0]===x.id||c[0]===x[0]});
    return [x.id||x[0],x.name||x[1],x.sa||x[2],local?local[3]:'',local?local[4]:'✦'];
  }):CATS;
  $('#categoryGrid').innerHTML=a.map(function(c){
    return '<button class="category-card" data-cat="'+esc(c[0])+'">'+
      catArt(c[0],c[4])+
      '<div class="cat-copy"><strong>'+esc(c[1])+'</strong><small class="sa-line">SA · '+esc(c[2])+'</small><small class="am-line">AM · '+esc(c[3])+'</small><small class="en-line">EN · '+esc(c[1])+'</small></div>'+
      '<b class="cat-arrow">→</b></button>';
  }).join('');
  document.querySelectorAll('[data-cat]').forEach(function(b){
    b.onclick=function(){applyLanguage(b.dataset.lang)};
});

applyLanguage(localStorage.getItem('affini_lang')||'en');

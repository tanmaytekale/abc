import "./style.css";
import { CONFIG } from "./content.js";
import LUMA from "./luma-events.json";
import { paintIllustrations } from "./illustrations.js";
document.documentElement.classList.add("js");
/* ---------- helpers ---------- */
const INK="#121433";
const COL={pink:"#F43DAE",volt:"#4844EA",yellow:"#FFD21F",mint:"#2FF0A0",orange:"#FF6A1F",violet:"#9001E8"};
const ph = s => String(s).replace(/\[([^\]]+)\]/g,'<span class="ph">[$1]</span>');
const mix=(c,p,t)=>`color-mix(in srgb, ${c} ${p}%, ${t})`;
function face(f){
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${INK}"/>`;
  const sp=(x,y)=>`<use href="#spark" x="${x-7}" y="${y-7}" width="14" height="14" fill="${INK}"/>`;
  const arc=`<path d="M36 60 Q50 74 64 60" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  const F={
    smile:dot(36,44)+dot(64,44)+arc,
    grin:dot(36,44)+dot(64,44)+`<path d="M34 58 H66 Q66 76 50 76 Q34 76 34 58Z" fill="${INK}"/>`,
    wink:`<path d="M29 45 Q36 38 43 45" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`+dot(64,44)+arc,
    wow:dot(36,42)+dot(64,42)+`<ellipse cx="50" cy="66" rx="6" ry="8" fill="${INK}"/>`,
    spark:sp(36,44)+sp(64,44)+`<path d="M43 64 Q50 70 57 64" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    focus:`<path d="M30 44 H43 M57 44 H70" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M42 66 H58" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`
  };
  return F[f]||F.smile;
}
function hand(g){
  const H={wave:`<g transform="translate(86 22) rotate(18)"><rect x="-9" y="-6" width="18" height="20" rx="6" fill="#F3F0E8" stroke="${INK}" stroke-width="3"/><path d="M-6 -6 V-16 M0 -6 V-19 M6 -6 V-16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`,
           peace:`<g transform="translate(86 22) rotate(18)"><rect x="-9" y="-6" width="18" height="20" rx="6" fill="#F3F0E8" stroke="${INK}" stroke-width="3"/><path d="M-4 -6 L-8 -18 M4 -6 L8 -18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`};
  return H[g]||"";
}
function crewSVG(c,f,g,hat,id){
  const base=COL[c];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="g${id}" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="${mix(base,70,'white')}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${mix(base,72,'#121433')}"/></radialGradient></defs>
  <circle cx="50" cy="50" r="46" fill="url(#g${id})"/>${face(f)}${hat?`<path d="M42 8 L58 8 L50 -14Z" fill="#F3F0E8" stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="rotate(14 50 4)"/>`:""}${hand(g)}</svg><i class="grain"></i>`;
}
let cid=0;
document.querySelectorAll(".crew").forEach(el=>{
  el.dataset.f0=el.dataset.f;
  el.innerHTML=crewSVG(el.dataset.c,el.dataset.f,el.dataset.g,el.dataset.hat,++cid);
  el.addEventListener("click",()=>{
    el.innerHTML=crewSVG(el.dataset.c,"wow",el.dataset.g,el.dataset.hat,++cid);
    const s=document.createElementNS("http://www.w3.org/2000/svg","svg");
    s.setAttribute("viewBox","-100 -100 200 200");s.setAttribute("class","pop");s.innerHTML='<use href="#spark" fill="currentColor"/>';
    el.appendChild(s);
    setTimeout(()=>{s.remove();el.innerHTML=crewSVG(el.dataset.c,el.dataset.f0,el.dataset.g,el.dataset.hat,++cid)},800);
  });
});
/* cursor parallax */
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!reduce) addEventListener("pointermove",e=>{
  const x=(e.clientX/innerWidth-.5)*2,y=(e.clientY/innerHeight-.5)*2;
  document.querySelectorAll(".crewbox,.line-up").forEach(b=>{b.style.setProperty("--mx",x.toFixed(2));b.style.setProperty("--my",y.toFixed(2));b.querySelectorAll(".crew").forEach(c=>{c.style.setProperty("--mx",x.toFixed(2));c.style.setProperty("--my",y.toFixed(2))})});
},{passive:true});
/* tape */
const t="what is abc? ↓ scroll down ↓ bring the thing ↓ find your crew ↓ build it. back it. ↓ ";
document.getElementById("tapeTxt").innerHTML=(`<span>${t}</span>`).repeat(8);
/* join links */
const joinBtn=document.getElementById("joinBtn");
if(CONFIG.JOIN_URL){document.querySelectorAll("[data-join]").forEach(a=>{a.href=CONFIG.JOIN_URL;a.target="_blank";a.rel="noopener"});}
else{document.getElementById("joinPh").hidden=false;joinBtn.removeAttribute("target");}
document.querySelectorAll("[data-form]").forEach(a=>a.href=CONFIG.FORM_URL);
/* tickets (from luma) */
const TZ_FMT=(tz,o)=>new Intl.DateTimeFormat("en-IN",{timeZone:tz,...o});
const part=(d,tz,o,t)=>TZ_FMT(tz,o).formatToParts(d).find(p=>p.type===t).value;
function shape(r){
  const [title,...rest]=r.name.split(/\s*[:|]\s*/);
  const sub=rest.join(" · ");
  const low=r.name.toLowerCase();
  const type=low.includes("lecture")?"lecture":low.includes("workshop")?"workshop":"meetup";
  const s=new Date(r.start),e=new Date(r.end),tz=r.tz;
  const d1=part(s,tz,{day:"2-digit"},"day"),d2=part(e,tz,{day:"2-digit"},"day");
  const mon=part(s,tz,{month:"short"},"month").toUpperCase(),yr=part(s,tz,{year:"numeric"},"year");
  const t=d=>TZ_FMT(tz,{hour:"numeric",minute:"2-digit",hour12:true}).format(d).toLowerCase().replace(/\s+/g," ");
  const days=d1!==d2;
  const venue=(r.address||r.city||"").replace(/\s+-\s+/g,", ").toLowerCase();
  return {url:r.url,title,sub,type,cover:r.cover,blurb:r.blurb,past:e<new Date(),
    day:days?d1+"–"+d2:d1,mon:mon+" "+yr,when:t(s)+" – "+t(e)+(days?" daily":""),venue};
}
const coverSrc=u=>{try{const x=new URL(u);return "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,quality=75,width=640,height=340"+x.pathname}catch{return ""}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function ticket(e){
  const href=e.url?`https://luma.com/${e.url}`:CONFIG.LUMA_URL;
  const btn=`<a class="key" style="font-size:17px;padding:12px 16px" href="${href}" target="_blank" rel="noopener">${e.past?"see on luma":"register"} <span class="arr">↗</span></a>`;
  const img=e.cover?`<img src="${coverSrc(e.cover)}" alt="" loading="lazy" onerror="this.remove()">`:"";
  return `<article class="tk rv ${e.past?"past":""}"><div class="cover">${img}<span class="stamp"><b>${e.day}</b><i class="mono">${e.mon}</i></span><span class="kind mono">${e.type}</span></div>
  <div class="body"><h3 class="disp">${esc(e.title)}</h3>${e.sub?`<p class="sub2">${esc(e.sub)}</p>`:""}${e.blurb?`<p class="blurb">${esc(e.blurb)}</p>`:""}
  <div class="meta">${esc(e.when)}<br>${esc(e.venue)}</div>
  <div class="foot">${e.past?`<span class="chip fill">done</span>`:`<span class="chip solid">locked in</span>`}${btn}</div></div></article>`;
}
const EV=LUMA.map(shape);
const up=EV.filter(e=>!e.past).sort((a,b)=>0),pastEv=EV.filter(e=>e.past).reverse();
const none=`<p class="empty">nothing scheduled right now. follow us on luma and you'll hear first.</p>`;
document.querySelectorAll("[data-luma]").forEach(a=>a.href=CONFIG.LUMA_URL);
document.getElementById("upTickets").innerHTML=up.length?up.map(ticket).join(""):none;
document.getElementById("pastTickets").innerHTML=pastEv.map(ticket).join("");
document.getElementById("homeTickets").innerHTML=up.length?up.slice(0,3).map(ticket).join(""):none;
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
function observe(){document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el))}
/* router */
const VIEWS=["home","events","abg"];
function route(first){
  let h=(location.hash||"#"+(document.querySelector('meta[name="abc-view"]')?.content||"home")).slice(1);
  if(h==="stpc")h="abg";
  let scrollTo=null;
  if(h==="join"){scrollTo="join";h="home"}
  if(!VIEWS.includes(h))h="home";
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+h));
  document.querySelectorAll("[data-nav]").forEach(a=>{
    const on=a.dataset.nav===(scrollTo||h);
    on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current");
  });
  document.querySelectorAll("#v-"+h+" .rv").forEach(el=>{el.classList.remove("in")});
  observe();
  if(scrollTo){setTimeout(()=>{const el=document.getElementById(scrollTo);el&&el.scrollIntoView({behavior:reduce?"auto":"smooth"})},60)}
  else if(!first){scrollTo=null;window.scrollTo({top:0,behavior:"auto"})}
  document.title=(h==="home"?"":(h==="abg"?"ABG":h)+" · ")+"atlas builders community · abc";
}
addEventListener("hashchange",()=>route(false));
route(true);

paintIllustrations();

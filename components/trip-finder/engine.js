/* Trip Finder engine: the quiz, the 3D atlas of Morocco (three.js) and the vehicle card deck (GSAP).
   Plain DOM code driven from a React client component (TripFinder.tsx).
   initTripFinder(root, options) mounts everything inside `root` and returns a cleanup function.
   Supports multi-language dictionaries and RTL layout. */
import * as THREE from "three";
import { gsap } from "gsap";
import { TRIP_FINDER_TRANSLATIONS } from "./i18n";
import ROUTE_PRICES from "../../content/route-prices.json";
import { isAdVisit, trackWhatsAppLead } from "../../lib/site";
import { CURRENCIES, EUR_RATE } from "../../lib/currency";
import { MAIL_TIP } from "../../lib/mail-tip";
import { RENTAL_CARS, RENTAL_MIN_DAYS, RENTAL_DELIVERY_OUTSIDE_MAD } from "../../content/rental-cars";
import { TRIP_FINDER_EXTRA } from "./i18n-extra";

export function initTripFinder(root, opts = {}) {

const G = gsap;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const WA_NUMBER = opts.whatsappNumber || "212760426269";
const A = (opts.assetBase || "/trip-finder/").replace(/\/?$/, "/");
const LEAD_ENDPOINT = opts.leadEndpoint || "/api/leads";
const LANG = opts.lang || "en";
const T = opts.t || TRIP_FINDER_TRANSLATIONS[LANG] || TRIP_FINDER_TRANSLATIONS.en;
const isRTL = opts.rtl ?? (T.dir === "rtl");
const X = TRIP_FINDER_EXTRA[LANG] || TRIP_FINDER_EXTRA.en;
/* Prices are kept in EUR and shown in the currency picked in the site header (saved as pmt_currency). */
let CUR = "EUR";
try { const s = localStorage.getItem("pmt_currency"); if (s && CURRENCIES[s]) CUR = s; } catch (e) {}
const NF = {};
const fmtIn = (eur, code) => { const c = CURRENCIES[code] || CURRENCIES.EUR;
  const f = NF[code] || (NF[code] = new Intl.NumberFormat(LANG + "-u-nu-latn", { style: "currency", currency: c.code, maximumFractionDigits: 0, minimumFractionDigits: 0 }));
  return f.format(Math.round(eur * c.rate)); };
const fmt = eur => fmtIn(eur, CUR);
const fmtE = eur => fmtIn(eur, "EUR");
/* EUR first, then the visitor's currency in brackets, for messages we read ourselves */
const fmtMsg = eur => CUR === "EUR" ? fmtE(eur) : `${fmtE(eur)} (${fmt(eur)})`;
/* a total shown next to its parts: convert and round each part first, so the sum on screen adds up */
const fmtParts = (parts, code = CUR) => { const c = CURRENCIES[code] || CURRENCIES.EUR;
  const v = parts.reduce((t, [eur, n = 1]) => t + Math.round(eur * c.rate) * n, 0); return fmtIn(v / c.rate, code); };
const totalMsg = parts => CUR === "EUR" ? fmtParts(parts, "EUR") : `${fmtParts(parts, "EUR")} (${fmtParts(parts)})`;
const fmtDate = v => { try { return new Date(v + "T12:00:00").toLocaleDateString(LANG + "-u-nu-latn", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); } catch (e) { return v; } };
const isoToday = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const $ = s => root.querySelector(s);
/* lifecycle helpers so the component can mount/unmount cleanly in React */
let dead = false;
const timers = new Set(), observers = [], listeners = [];
const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); if (!dead) fn(); }, ms); timers.add(id); return id; };
const observe = o => { observers.push(o); return o; };
const on = (t, type, fn, o) => { t.addEventListener(type, fn, o); listeners.push([t, type, fn, o]); };
const tw=(t,v)=>{ if(G) return G.to(t,v); Object.assign(t,v); v.onUpdate&&v.onUpdate(); v.onComplete&&v.onComplete(); };

/* ---------- data ---------- */
const CITIES=T.cities;
const LATLON={RAK:[31.63,-8.0],CMN:[33.57,-7.59],AGA:[30.42,-9.6],FES:[34.03,-5.0],TNG:[35.77,-5.8],RBA:[34.02,-6.84],ESS:[31.51,-9.77],MRZ:[31.08,-4.01],
  ourika:[31.33,-7.78],atlas:[31.14,-7.92],agafay:[31.45,-8.21],benhaddou:[31.05,-7.13],essaouira:[31.51,-9.77],ouzoud:[32.01,-6.72],CAR:[30.2,0.4],
  /* airports and the other places of the price list (content/route-prices.json) */
  RAK_ap:[31.61,-8.04],CMN_ap:[33.37,-7.59],AGA_ap:[30.33,-9.41],ESS_ap:[31.4,-9.68],FES_ap:[33.93,-4.98],
  "agafay-desert":[31.45,-8.21],"ait-ben-haddou":[31.05,-7.13],imlil:[31.14,-7.92],imsouane:[30.84,-9.82],"moulay-bouzerktoune":[31.65,-9.67],
  oualidia:[32.73,-9.03],ouarzazate:[30.92,-6.91],oukaimeden:[31.21,-7.86],"ourika-valley":[31.33,-7.78],"ouzoud-waterfalls":[32.01,-6.72],
  palmeraie:[31.67,-7.97],"setti-fatma":[31.22,-7.68],"sidi-kaouki":[31.35,-9.8],taghazout:[30.54,-9.71]};
const PLACES={
  LAA:[T.places.LAA||"Laâyoune",27.15,-13.2],
  VIL:[T.places.VIL||"Dakhla",23.68,-15.96],
  SMA:[T.places.SMA||"Smara",26.74,-11.67],
  OZZ:[T.places.OZZ||"Ouarzazate",30.92,-6.91],
  CHF:[T.places.CHF||"Chefchaouen",35.17,-5.27],
  TIN:[T.places.TIN||"Tinghir",31.51,-5.53]
};
const COUNTRIES=[
  [T.countries["Spain"]||"Spain",37.9,-4.2,"country"],
  [T.countries["Portugal"]||"Portugal",38.1,-8.3,"country"],
  [T.countries["Algeria"]||"Algeria",28.8,0.6,"country"],
  [T.countries["Mauritania"]||"Mauritania",21.4,-10.8,"country"],
  [T.countries["Canary Islands"]||"Canary Islands",28.9,-16.4,"minor2"],
  [T.countries["Atlantic Ocean"]||"Atlantic Ocean",31.6,-15.2,"sea"],
  [T.countries["Mediterranean"]||"Mediterranean",36.6,-1.8,"sea"]
];
const HTS={"RAK":0.1156,"CMN":0.0329,"AGA":0.0967,"FES":0.1655,"TNG":0.0391,"RBA":0.02,"ESS":0.0207,"MRZ":0.1856,"ourika":0.33,"atlas":0.7971,"agafay":0.1658,"benhaddou":0.3882,"essaouira":0.0207,"LAA":0.0178,"VIL":0.0032,"OZZ":0.2917,"CHF":0.3832,"SMA":0.0517,"TIN":0.3563,"CAR":0.1204,
  "ouzoud":0.33,"RAK_ap":0.1156,"CMN_ap":0.04,"AGA_ap":0.06,"ESS_ap":0.03,"FES_ap":0.15,"agafay-desert":0.1658,"ait-ben-haddou":0.3882,"imlil":0.7971,
  "imsouane":0.02,"moulay-bouzerktoune":0.02,"oualidia":0.02,"ouarzazate":0.2917,"oukaimeden":0.9,"ourika-valley":0.33,"ouzoud-waterfalls":0.33,
  "palmeraie":0.1156,"setti-fatma":0.5,"sidi-kaouki":0.02,"taghazout":0.02};
const AIRPORTS=T.airports;
const D={"CMN-RAK":240,"AGA-RAK":240,"FES-RAK":540,"RAK-TNG":580,"RAK-RBA":330,"ESS-RAK":180,"MRZ-RAK":560,"AGA-CMN":460,"CMN-FES":300,"CMN-TNG":340,"CMN-RBA":90,"CMN-ESS":350,"CMN-MRZ":640,"AGA-FES":760,"AGA-TNG":800,"AGA-RBA":550,"AGA-ESS":175,"AGA-MRZ":720,"FES-TNG":300,"FES-RBA":210,"ESS-FES":720,"FES-MRZ":460,"RBA-TNG":250,"ESS-TNG":690,"MRZ-TNG":760,"ESS-RBA":440,"MRZ-RBA":670,"ESS-MRZ":740};
/* Every place of content/route-prices.json gets a key: the 6 main cities keep their codes,
   airports become "RAK_ap" etc., the rest a slug ("ourika-valley"). */
const routeName=s=>s.replace(/\s*\(.*?\)/g,"").trim().toLowerCase();
const AP_OF={"marrakech airport":"RAK","casablanca airport":"CMN","agadir airport":"AGA","essaouira airport":"ESS","fes airport":"FES"};
const CORE_OF={marrakech:"RAK",casablanca:"CMN",agadir:"AGA",fes:"FES",essaouira:"ESS",merzouga:"MRZ"};
const keyOf=n=>{n=routeName(n); return AP_OF[n]?AP_OF[n]+"_ap":(CORE_OF[n]||n.replace(/[^a-z]+/g,"-"));};
const LEGS={}; ROUTE_PRICES.forEach(r=>{LEGS[keyOf(r.from)+">"+keyOf(r.to)]=r;});
const listedLeg=(a,b)=>LEGS[a+">"+b]||LEGS[b+">"+a]||null;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isCustom=k=>typeof k==="string"&&k[0]==="*";
const CUST={from:"",to:"",airport:"",dest:""};
const nameOf=k=>{ if(!k) return ""; if(typeof k==="string"&&k.startsWith("*s:")) return esc(k.slice(3)); if(T.places[k]) return T.places[k]; if(isCustom(k)) return esc(CUST[k.slice(1).replace("_ap","")]||""); if(T.cities[k]) return T.cities[k]; if(k.endsWith("_ap")) return X.airportOf(T.cities[k.slice(0,-3)]); if(X.places[k]) return X.places[k];
  const r=ROUTE_PRICES.find(r=>keyOf(r.from)===k||keyOf(r.to)===k); return r?(keyOf(r.from)===k?r.fromRaw:r.toRaw):k; };
const ORDER=k=>T.cities[k]?0:k.endsWith("_ap")?1:2;
const sortKeys=ks=>ks.sort((a,b)=>ORDER(a)-ORDER(b)||(ORDER(a)===0?Object.keys(T.cities).indexOf(a)-Object.keys(T.cities).indexOf(b):nameOf(a).localeCompare(nameOf(b),LANG)));
const mapOf=ks=>Object.fromEntries(ks.map(k=>[k,nameOf(k)]));
/* city-to-city starting points: the main cities plus every non-airport origin of the price list */
const ORIGINS=sortKeys([...new Set([...Object.keys(T.cities),...ROUTE_PRICES.map(r=>keyOf(r.from)).filter(k=>!k.endsWith("_ap"))])]);
/* where we can go from `a`: listed routes, plus the main cities we can estimate by distance */
/* stops: every non-airport place we can draw, plus towns tours often pass through */
const STOP_PLACES=()=>sortKeys([...new Set([...ALLPLACES().filter(k=>!k.endsWith("_ap")),"RBA","TNG","CHF","TIN"])]);
const ALLPLACES=()=>sortKeys([...new Set([...ORIGINS,...ROUTE_PRICES.map(r=>keyOf(r.to)),...ROUTE_PRICES.map(r=>keyOf(r.from))])]);
function destsFrom(a){ if(isCustom(a)) return ALLPLACES(); const s=new Set(); ROUTE_PRICES.forEach(r=>{ if(keyOf(r.from)===a) s.add(keyOf(r.to)); });
  const c=a.replace("_ap",""); if(T.cities[c]) Object.keys(T.cities).forEach(k=>{ if(k!==c&&D[pk(c,k)]) s.add(k); });
  s.delete(a); return sortKeys([...s]); }
/* Full-day return prices per sedan, kept in line with the /day-trips page; km is one way. */
const DAY={
  ourika:{n:T.day.ourika.n,p:140,km:45},
  atlas:{n:T.day.atlas.n,p:150,km:65},
  agafay:{n:T.day.agafay.n,p:140,km:30},
  benhaddou:{n:T.day.benhaddou.n,p:285,km:200},
  essaouira:{n:T.day.essaouira.n,p:215,km:180},
  ouzoud:{n:X.ouzoud,p:195,km:155}
};
const TOURS={3:["RAK","MRZ","RAK"],5:["RAK","MRZ","FES","RAK"],7:["RAK","MRZ","FES","CMN","ESS","RAK"]};
/* Same group sizes as the rest of the site: sedan 1–4, van 5–7, minibus 8–12 (bags = suitcases from content/fleet.json). */
const MAX_PAX=12, MAX_BAGS=14;
const CLASSES=[
  {max:4,bags:3,key:"sedan",name:T.classes.sedan,cars:["Škoda Octavia","Mercedes E-Class","BMW 5 Series"],hero:"Mercedes E-Class",m:1},
  {max:7,bags:6,key:"van",name:T.classes.van,cars:["Renault Trafic","Ford Tourneo","Mercedes Vito"],hero:"Mercedes Vito",m:1.4},
  {max:12,bags:14,key:"minibus",name:T.classes.minibus,cars:["Mercedes Sprinter","Mercedes Sprinter","Mercedes Sprinter"],hero:"Mercedes Sprinter",m:1.9}
];
/* groups of 8–12 get one vehicle (Mercedes Sprinter at the listed minibus price): no comfort step */
const oneTier=()=>cls().key==="minibus";
const comfortKey=()=>oneTier()?"value":S.comfort;
const CARFILE={"Škoda Octavia":"skoda-octavia","Hyundai Tucson":"hyundai-tucson","Mercedes E-Class":"mercedes-e-class","BMW 5 Series":"bmw-5-series","Toyota Prado":"toyota-prado","Renault Trafic":"renault-trafic","Ford Tourneo":"ford-tourneo","Mercedes Vito":"mercedes-vito","Ford Transit":"ford-transit","Mercedes Sprinter":"mercedes-sprinter"};
const COMFORT=T.comfort.map((c,i)=>({k:c.k,n:c.n,d:c.d,m:[1,1.15,1.45][i]}));
const TYPES={...T.types,rental:{n:X.rentalType.n,d:X.rentalType.d,e:""}};
const WHEN=T.when;
const pk=(a,b)=>[a,b].sort().join("-");
const hrs=km=>km<40?`${Math.max(15,Math.round(km*1.2))} ${T.labels.min}`:`~${(Math.round(km/80*2)/2).toString().replace(".5","½")} ${T.labels.hours}`;

/* =====================================================================
   3D ATLAS — shaded-relief texture on real elevation, callouts, arcs, podium
   ===================================================================== */
const W = (() => {
  const host=$("#gl"), labelsEl=$("#labels");
  let renderer;
  try{ renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"}); }catch(e){ return null; }
  host.classList.add("ok");
  renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));
  renderer.setClearColor(0x121418,1);
  host.prepend(renderer.domElement);
  const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0x121418,140,330);
  const cam=new THREE.PerspectiveCamera(36,1,.1,800);
  const WU=120, ASP=0.9291479820627803, DS=4.4;
  const mx=lon=>(lon+180)/360, my=lat=>{const r=lat*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2;};
  const MX0=mx(-21),MX1=mx(3.5),MY0=my(38.6),MY1=my(18.8);
  const P=(lat,lon,h=0)=>new THREE.Vector3(((mx(lon)-MX0)/(MX1-MX0)-.5)*WU,h*DS,((my(lat)-MY0)/(MY1-MY0)-.5)*WU*ASP);
  const C=P(28.6,-9.2);
  const rig={x:C.x,y:150,z:C.z+40,tx:C.x,ty:0,tz:C.z}, mouse={x:0,y:0,tx:0,ty:0};

  /* the atlas */
  const loader=new THREE.TextureLoader();
  const mapTex=loader.load(A+"map.webp"); mapTex.anisotropy=renderer.capabilities.getMaxAnisotropy();
  const hTex=loader.load(A+"height.png");
  const pg=new THREE.PlaneGeometry(WU,WU*ASP,460,428); pg.rotateX(-Math.PI/2);
  const atlas=new THREE.Mesh(pg,new THREE.MeshPhongMaterial({color:0x000000,specular:0x000000,shininess:0,emissive:0xffffff,emissiveMap:mapTex,displacementMap:hTex,displacementScale:DS}));
  scene.add(atlas);
  const skirt=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshBasicMaterial({color:0x121418}));
  skirt.rotation.x=-Math.PI/2; skirt.position.y=-.05; scene.add(skirt);
  /* the wider region around the atlas (Iberia, Algeria, the Atlantic) so the map never ends in an empty frame */
  { const tl=P(55.78,-45), br=P(-11.18,33.75), og=new THREE.PlaneGeometry(br.x-tl.x,br.z-tl.z); og.rotateX(-Math.PI/2);
    const ot=loader.load(A+"outer.webp"); ot.anisotropy=4;
    const outer=new THREE.Mesh(og,new THREE.MeshBasicMaterial({map:ot})); outer.position.set((tl.x+br.x)/2,-.03,(tl.z+br.z)/2); scene.add(outer); skirt.userData.outer=outer; }
  scene.add(new THREE.AmbientLight(0xfff1e0,.5));
  const key=new THREE.DirectionalLight(0xffd6a8,1.1); key.position.set(-60,90,40); scene.add(key);
  const dotTex=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d");const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.35,"rgba(255,255,255,.8)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();

  /* positions + labels */
  const POS={}; Object.entries(LATLON).forEach(([k,[la,lo]])=>POS[k]=P(la,lo,(HTS[k]||0)+.02));
  Object.entries(PLACES).forEach(([k,[n,la,lo]])=>POS[k]=P(la,lo,(HTS[k]||0)+.02));
  const labels=[];
  const parseA=a=>a.split(",").map(t=>{t=t.trim();return t.endsWith("%")?{f:parseFloat(t)/100,p:0}:{f:0,p:parseFloat(t)};});
  const add=(cls,html,pos,anchor="-50%,-50%",pri=4)=>{const el=document.createElement("div");el.className="lb "+cls;el.innerHTML=html;labelsEl.appendChild(el);
    const o={el,pos,anchor,a:parseA(anchor),op:1,pri,w:0,h:0};labels.push(o);return o;};
  const LEFT={ESS:1,AGA:1,CMN:1};
  const cityL={}; Object.entries(CITIES).forEach(([k,n])=>cityL[k]=LEFT[k]?add("city lft",n,POS[k],"-100%,-50%",3):add("city",n,POS[k],"-3px,-50%",3));
  Object.entries(PLACES).forEach(([k,[n]])=>add("minor",n,POS[k],"-2px,-50%",5));
  COUNTRIES.forEach(([n,la,lo,c])=>add(c==="minor2"?"minor":c,n,P(la,lo,.05),"-50%,-50%",c==="minor2"?5:4));
  const title=add("title",`<div class="t1">${T.map.t1}</div><div class="t2">${T.map.t2}</div><div class="t3">${T.map.t3}</div>`,P(25.6,-4.6,.2),"-50%,-50%",0);
  const hot=list=>Object.entries(cityL).forEach(([k,o])=>{const h=list.includes(k);o.el.classList.toggle("hot",h);o.pri=h?2:3;o.w=0;});
  /* callouts */
  const callouts=[], glowTex=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");const g=x.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,"rgba(255,214,160,.95)");g.addColorStop(.3,"rgba(227,164,100,.55)");g.addColorStop(1,"rgba(201,128,63,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();

  function glowAt(p){const g=new THREE.Group();g.position.copy(p);g.position.y+=.25;
    const pool=new THREE.Mesh(new THREE.CircleGeometry(4.2,48),new THREE.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,opacity:0}));
    const ring=new THREE.Mesh(new THREE.RingGeometry(1.5,1.72,64),new THREE.MeshBasicMaterial({color:0xffc68a,transparent:true,depthWrite:false,depthTest:false,opacity:0}));
    pool.rotation.x=ring.rotation.x=-Math.PI/2; ring.visible=false; pool.renderOrder=ring.renderOrder=6; g.add(pool,ring); scene.add(g);
    tw(pool.material,{opacity:.55,duration:.8}); return {g,pool,ring,t0:clock?clock.getElapsedTime():0};}
  function callout(key,name,val,desc,side,h){const el=document.createElement("div");el.className="co"+(side==="r"?" r":"");el.style.setProperty("--h",(h||70)+"px");
    el.innerHTML=`<span class="mk"></span><span class="ln"></span><div class="tx"><div class="n">${name}</div>${val?`<div class="v">${val}</div>`:""}${desc?`<div class="d">${desc}</div>`:""}</div>`;
    labelsEl.appendChild(el); const o={el,pos:POS[key],anchor:"0,0",op:1,co:true,pri:1,side,lh:(h||70),w:0,h:0,glow:glowAt(POS[key])}; labels.push(o); callouts.push(o); requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("on"))); return o;}
  /* labels wait a moment before appearing: a newer route or a clear cancels the ones still waiting */
  let coGen=0;
  function calloutLater(ms,...a){ const g=coGen; later(()=>{ if(g===coGen) callout(...a); },ms); }
  function clearCallouts(){coGen++;callouts.splice(0).forEach(o=>{ if(o.glow){const gl=o.glow;tw(gl.pool.material,{opacity:0,duration:.4,onComplete:()=>scene.remove(gl.g)});gl.ring.visible=false;} o.el.classList.remove("on");o.el.style.opacity=0;later(()=>o.el.remove(),500);const i=labels.indexOf(o);if(i>-1)labels.splice(i,1);});}

  /* arcs */
  const arcs=[];
  const head=new THREE.Sprite(new THREE.SpriteMaterial({map:dotTex,color:0xffd9a8,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  head.scale.set(2.6,2.6,1); head.visible=false; scene.add(head);
  function clearArcs(){arcs.forEach(a=>{G&&G.killTweensOf(a);scene.remove(a.mesh,a.glow);a.mesh.geometry.dispose();a.glow.geometry.dispose();});arcs.length=0;head.visible=false;}
  function addArc(a,b,delay=0){
    const A=POS[a].clone(),B=POS[b].clone(),d=A.distanceTo(B),M=A.clone().add(B).multiplyScalar(.5); M.y=Math.max(A.y,B.y)+Math.max(2.5,d*.32);
    const curve=new THREE.QuadraticBezierCurve3(A,M,B);
    const g1=new THREE.TubeGeometry(curve,160,.07,8,false), g2=new THREE.TubeGeometry(curve,160,.3,8,false);
    const mesh=new THREE.Mesh(g1,new THREE.MeshBasicMaterial({color:0xfff0dc,transparent:true,depthWrite:false}));
    const glow=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({color:0xe3a464,transparent:true,opacity:.28,depthWrite:false,blending:THREE.AdditiveBlending}));
    const total=g1.index.count; g1.setDrawRange(0,0); g2.setDrawRange(0,0); scene.add(mesh,glow);
    const o={p:0,curve,mesh,glow}; arcs.push(o);
    const upd=()=>{const n=Math.floor(total*o.p/6)*6;g1.setDrawRange(0,n);g2.setDrawRange(0,n);head.visible=o.p>0&&o.p<1;head.position.copy(curve.getPoint(o.p));};
    if(G) G.to(o,{p:1,duration:reduce?.01:1.6,delay,ease:"power2.inOut",onUpdate:upd}); else {o.p=1;upd();}
  }

  /* vehicle stage: the map hides and a stack of vehicle cards takes over */
  const CARP=new THREE.Vector3(0,0,320);
  const show=new THREE.Group(); scene.add(show);
  const vis={a:1}; const setA=()=>{};
  /* ---- vehicle deck: a stack of dark cards, the top one falls away to reveal the next ---- */
  const deckEl=$("#deck"), stackEl=deckEl.querySelector(".dk-stack"), ambEls=[...deckEl.querySelectorAll(".dk-amb")];
  const DK={top:null,name:null,tier:"",amb:0};
  function deckLayout(){const W=deckEl.clientWidth,H=deckEl.clientHeight; if(!W||!H) return;
    const wideNow=W>1023, x0=wideNow?(isRTL?0:Math.min(580,W*.5)):0, top=wideNow?84:58, bot=wideNow?H-40:H-14;
    const panelW=wideNow?(W-Math.min(580,W*.5)):W;
    const bw=panelW-(wideNow?48:32), bh=bot-top, horiz=!wideNow;
    /* desktop: tall card filling the visual panel. phones/tablets: horizontal card (photo left, details right) filling the top half */
    const ar=horiz?.64:1.2, w=horiz?Math.min(bw*.97,bh*.95/ar,900):Math.min(bw*.84,bh*.95/ar,720);
    const cs=horiz?Math.min(1.2,Math.max(.95,w/520)):Math.min(1.4,w/380);
    deckEl.classList.toggle("narrow",!wideNow); deckEl.classList.toggle("horiz",horiz); stackEl.style.width=w+"px"; deckEl.style.setProperty("--cs",cs.toFixed(3));
    const h=w*ar;
    Object.assign(stackEl.style,{height:h+"px",left:(x0+(panelW-w)/2)+"px",top:(top+(bh-h)/2)+"px"});
  }
  observe(new ResizeObserver(deckLayout)).observe(deckEl);
  function cardEl(name,info){const el=document.createElement("article"); el.className="dk-card";
    const src=carSrc(name,info);
    const tier=info&&info.tier?info.tier:"";
    if(info&&info.img) el.classList.add("photo");
    el.innerHTML=`<div class="dk-ph"><img src="${src}" alt="${name}" decoding="async"></div>
      <div class="dk-c tl"><header class="dk-t">${name}</header></div>
      <div class="dk-c tr"${tier?"":" hidden"}><em class="dk-tier">${tier}</em></div>
      <div class="dk-c bl"><div class="dk-ic">${["seat","bag","ac","shield"].map(k=>`<span>${PI[k]}</span>`).join("")}</div></div>
      <div class="dk-c br"><p class="dk-d">${info?(info.html||info.text):""}</p></div>`; return el;}
  /* chauffeur fleet photos live in /trip-finder/cars/; rental cars pass their own photo as info.img */
  function carSrc(name,info){ return info&&info.img?info.img:`${A}cars/${CARFILE[name]||"mercedes-vito"}.webp`; }
  function setAmb(name,info){const n=ambEls[DK.amb^1]; n.style.backgroundImage=`url(${carSrc(name,info)})`; n.classList.add("on"); ambEls[DK.amb].classList.remove("on"); DK.amb^=1;}
  function idle(el){ /* no looping motion: the card stays still once it lands */ }
  function deckShow(name,info){ deckLayout();
    const tier=info&&info.tier||"";
    if(DK.top&&DK.name===name&&(DK.tier===tier||!tier||!DK.tier)){ if(info) deckInfo(info); DK.tier=tier||DK.tier; return; }
    const old=DK.top, el=cardEl(name,info); DK.top=el; DK.name=name; DK.tier=tier; setAmb(name,info);
    stackEl.appendChild(el); deckLayout(); el.querySelector("img").addEventListener("load",deckLayout,{once:true});
    if(!G||reduce){ if(old) old.remove(); return; }
    if(old){ G.killTweensOf(old); G.killTweensOf(old.querySelector("img"));
      /* the next card waits in the fan, the current one tips forward and drops out of frame */
      G.set(el,{rotation:-7,x:-14,y:10,scale:.93,opacity:1,zIndex:2}); G.set(old,{zIndex:3});
      G.timeline().to(old,{y:"+=26",rotation:-2,duration:.22,ease:"power2.out"})
        .to(old,{y:"118%",rotation:6,rotationX:-24,scale:1.05,opacity:0,duration:.62,ease:"power3.in",onComplete:()=>old.remove()})
        .to(el,{rotation:0,x:0,y:0,scale:1,duration:.75,ease:"power3.out",onStart:()=>G.set(el,{zIndex:4}),onComplete:()=>idle(el)},"-=.35")
        .from(el.querySelectorAll(".dk-c"),{opacity:0,y:8,stagger:.06,duration:.45,ease:"power2.out"},"-=.45");
    } else {
      G.timeline().from(deckEl.querySelectorAll(".dk-back"),{opacity:0,rotation:0,x:0,y:30,stagger:.08,duration:.7,ease:"power3.out"})
        .from(el,{y:60,opacity:0,rotation:3,duration:.8,ease:"power3.out",onComplete:()=>idle(el)},"-=.55")
        .from(el.querySelectorAll(".dk-c"),{opacity:0,y:8,stagger:.06,duration:.45},"-=.4"); } }
  function deckInfo(info){const el=DK.top; if(!el) return; const d=el.querySelector(".dk-d"), t=el.querySelector(".dk-tier");
    if(t){ t.textContent=info.tier||""; t.parentNode.hidden=!info.tier; } if(info.html===d.innerHTML) return;
    if(!G){d.innerHTML=info.html||info.text;return;}
    G.to(d,{opacity:0,y:-6,duration:.2,onComplete:()=>{d.innerHTML=info.html||info.text; d.classList.toggle("trip",!!info.html); deckLayout(); G.fromTo(d,{opacity:0,y:8},{opacity:1,y:0,duration:.45,ease:"power2.out"});}});}
  function deckHide(){ if(DK.top){ if(G){G.killTweensOf(DK.top);} DK.top.remove(); } DK.top=null; DK.name=null; }
  const showCar=(name,info)=>deckShow(name,info);
  const hideCar=()=>{};
  const hideCarNow=()=>deckHide();

  /* camera */
  let wide=false;
  function fly(to,d=2.2,ease="power3.inOut"){ if(!G){Object.assign(rig,to);return;} G.killTweensOf(rig); return G.to(rig,{...to,duration:reduce?.01:d,ease}); }
  const at=(k,dx,dy,dz)=>{const p=POS[k];return {x:p.x+dx,y:dy,z:p.z+dz,tx:p.x,ty:p.y,tz:p.z};};
  const SHOTS={
    map:()=>wide?({x:C.x+(isRTL?-9:9),y:136,z:C.z+52,tx:C.x+(isRTL?-9:9),ty:0,tz:C.z-2}):fitMap(),
    airport:()=>({...at("CMN",0,62,42),tz:POS.CMN.z+4}),
    city:()=>({...at("RAK",4,72,46),tz:POS.RAK.z-4}),
    day:()=>at("RAK",3,20,22),
    tour:()=>({...at("RAK",8,58,44),tx:POS.RAK.x+6}),
    car:()=>({x:CARP.x+(wide?.6:0),y:3.6,z:CARP.z+(wide?21:17),tx:CARP.x+(wide?.6:0),ty:2.2,tz:CARP.z}),
    podium:()=>({x:CARP.x-(wide?2:1.5),y:3.3,z:CARP.z+(wide?20:16.5),tx:CARP.x+(wide?.3:0),ty:2.3,tz:CARP.z}),
    result:()=>({x:CARP.x+(wide?1.4:0),y:3.9,z:CARP.z+(wide?24:18),tx:CARP.x+(wide?1.2:0),ty:2.4,tz:CARP.z})
  };
  /* stacked layouts: frame the whole country, Western Sahara included, inside the clear part of the map panel */
  const OUTLINE=[[35.92,-5.9],[35.1,-2.0],[32.1,-1.1],[29.2,-3.6],[27.67,-8.67],[21.33,-13.0],[20.77,-17.1],[23.7,-16.0],[27.9,-12.9],[31.5,-9.85],[33.6,-7.6]].map(([a,b])=>P(a,b));
  function fitMap(){const tmp=new THREE.PerspectiveCamera(cam.fov,(W0||1)/(H0||1),.1,800), top=Math.min(.3,70/(H0||400)), bot=.9, tw=.88, th=(bot-top)*2*.92, tcy=1-(top+bot);
    const dir=new THREE.Vector3(0,160,52).normalize(), sinE=dir.y, tanH=Math.tan(cam.fov*Math.PI/360), c=C.clone(); c.y=0; let dist=170; const v=new THREE.Vector3();
    for(let i=0;i<14;i++){ tmp.position.copy(c).addScaledVector(dir,dist); tmp.lookAt(c); tmp.updateMatrixWorld(); tmp.updateProjectionMatrix();
      let x0=9,x1=-9,y0=9,y1=-9; for(const q of OUTLINE){v.copy(q).project(tmp); x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}
      c.x+=(x0+x1)/2*dist*tanH*tmp.aspect; c.z-=((y0+y1)/2-tcy)*dist*tanH/sinE; dist*=Math.max((x1-x0)/(2*tw),(y1-y0)/th); }
    scene.fog.near=Math.max(140,dist*.9); scene.fog.far=Math.max(330,dist*2);
    return {x:c.x+dir.x*dist,y:dir.y*dist,z:c.z+dir.z*dist,tx:c.x,ty:0,tz:c.z};}
  let lastShot=null;
  const shot=(n,d)=>{lastShot=n;return fly(SHOTS[n](),d);};
  function frame(keys,d=2.2){const b=new THREE.Box3();keys.forEach(k=>b.expandByPoint(POS[k]));const c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()),r=Math.max(9,Math.max(s.x,s.z));
    return fly({x:c.x+r*.1,y:r*1.25+12,z:c.z+r*1.05+14,tx:c.x,ty:c.y,tz:c.z},d);}
  function setTitle(on){title.want=on;}
  title.want=true;
  function route(keys,info){clearArcs();clearCallouts();hot(keys);setTitle(false);
    for(let i=0;i<keys.length-1;i++) addArc(keys[i],keys[i+1],.4+i*1.1);
    frame(keys);
    if(info){ const a=keys[0], b=keys[keys.length===2?1:Math.floor(keys.length/2)];
      const left=POS[a].x>POS[b].x;
      calloutLater(700,a,info.an,info.av,info.ad,left?"r":"l",56);
      if(b!==a) calloutLater(1700,b,info.bn,info.bv,info.bd,left?"l":"r",84);}
  }
  function travel(){clearArcs();clearCallouts();setTitle(false); if(!G) return;
    const s=P(22.5,-15.5,.3), m=P(29,-10,.3), n=P(35,-6,.3);
    toMap({x:s.x+2,y:30,z:s.z+30,tx:s.x+6,ty:0,tz:s.z-10});
    return G.timeline({delay:.65}).to(rig,{x:s.x+4,y:16,z:s.z+16,tx:s.x+8,ty:1,tz:s.z-16,duration:1,ease:"power2.out"})
      .to(rig,{x:m.x+6,y:13,z:m.z+12,tx:m.x+12,ty:2,tz:m.z-20,duration:1.2,ease:"none"})
      .to(rig,{x:n.x+4,y:16,z:n.z+14,tx:n.x+6,ty:1,tz:n.z-20,duration:1.1,ease:"power1.out"});}

  /* scene modes + cut */
  let mode="map"; const wipeEl=$("#wipe");
  function setMode(m){mode=m; atlas.visible=m==="map"; skirt.visible=m==="map"; skirt.userData.outer.visible=m==="map"; head.visible=false; deckEl.style.display=m==="show"?"block":"none"; root.classList.toggle("showmode",m==="show"); renderer.domElement.style.visibility=m==="show"?"hidden":"visible"; const ins=$("#inset"); if(ins) ins.style.visibility=m==="show"?"hidden":"visible"; labelsEl.style.visibility=m==="map"?"visible":"hidden";
    if(m==="show"){clearArcs();clearCallouts();} show.visible=m==="show";}
  function snap(n){ if(G) G.killTweensOf(rig); lastShot=typeof n==="string"?n:null; Object.assign(rig,typeof n==="string"?SHOTS[n]():n); }
  function cut(mid){ if(!G||reduce){mid();return;}
    G.killTweensOf(wipeEl);
    G.timeline().set(wipeEl,{display:"block",xPercent:-102}).to(wipeEl,{xPercent:0,duration:.55,ease:"power3.in"})
      .call(mid).to(wipeEl,{xPercent:102,duration:.75,ease:"power3.out"},"+=.08").set(wipeEl,{display:"none"});}
  function toShow(shotName,after){ if(mode==="show"){fly(SHOTS[shotName](),1.6);after&&after();return;}
    cut(()=>{vis.a=0;setA();setMode("show");snap(shotName);after&&after();}); }
  function toMap(shotName,after){ if(mode==="map"){after&&after();return;}
    cut(()=>{hideCarNow();setMode("map");snap(shotName||"map");after&&after();}); }

  /* render */
  let W0=0,H0=0;
  function size(){const r=host.getBoundingClientRect();W0=r.width;H0=r.height;if(!W0||!H0) return; renderer.setSize(W0,H0,false);cam.aspect=W0/H0;
    wide=W0>1023;
    if(wide) cam.setViewOffset(W0,H0,isRTL?W0*.21:-W0*.21,0,W0,H0);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    if(lastShot==="map"&&mode==="map"&&W0&&H0){ if(G) G.killTweensOf(rig); Object.assign(rig,SHOTS.map()); }}
  observe(new ResizeObserver(size)).observe(host); size(); Object.assign(rig,SHOTS.map()); lastShot="map";
  on(host.parentElement,"pointermove",e=>{const r=host.getBoundingClientRect();mouse.tx=((e.clientX-r.left)/r.width-.5);mouse.ty=((e.clientY-r.top)/r.height-.5);});
  const v=new THREE.Vector3(), clock=new THREE.Clock(); let visible=true, fN=0;
  observe(new IntersectionObserver(es=>visible=es[0].isIntersecting)).observe(host);
  let rafId=0;
  (function loop(){
    if(dead) return; rafId=requestAnimationFrame(loop); if(!visible) return;
    const t=clock.getElapsedTime(); mouse.x+=(mouse.tx-mouse.x)*.05; mouse.y+=(mouse.ty-mouse.y)*.05;
    const sw=reduce?0:1, k=mode==="show"?.35:Math.min(1,rig.y/60);
    cam.position.set(rig.x+(mouse.x*3+Math.sin(t*.13)*.8)*sw*k, rig.y-mouse.y*1.6*sw, rig.z);
    cam.lookAt(rig.tx,rig.ty,rig.tz);
    if(mode==="map") renderer.render(scene,cam);
    const near=mode!=="map";
    fN++;
    for(const o of labels){ if(fN%20===1||!o.w){ const t=o.co?o.el.querySelector(".tx"):o.el; o.w=t.offsetWidth; o.h=t.offsetHeight; } }
    const placed=[{l:0,t:0,w:W0,h:64}], PADL=6;
    if(wide) {
      if(isRTL) placed.push({l:W0-Math.min(580,W0*.5),t:0,w:Math.min(580,W0*.5),h:H0});
      else placed.push({l:0,t:0,w:Math.min(580,W0*.5),h:H0});
    }
    title.op=title.want&&wide?1:0;
    labels.slice().sort((a,b)=>a.pri-b.pri).forEach(o=>{
      v.copy(o.pos); v.project(cam);
      const sx=(v.x*.5+.5)*W0, sy=(-v.y*.5+.5)*H0;
      let ok=!near&&o.op>0&&v.z<1&&v.x>-1.1&&v.x<1.1&&v.y>-1.1&&v.y<1.1;
      if(ok&&o.w){ let r;
        if(o.co){ let sd=o.side; const L0=wide?(isRTL?8:Math.min(580,W0*.5)+8):8, R0=wide?(isRTL?W0-Math.min(580,W0*.5)-8:W0-8):W0-8;
          if(sd==="r"&&sx+16+o.w>R0&&sx-o.w-16>=L0) sd="l"; else if(sd==="l"&&sx-o.w-16<L0&&sx+16+o.w<=R0) sd="r";
          let l=sd==="r"?sx+16:sx-o.w-16, dx=0; if(l<L0) dx=L0-l; if(l+o.w>R0) dx=R0-(l+o.w);
          o.el.classList.toggle("r",sd==="r"); o.el.style.setProperty("--dx",dx+"px");
          const hitR=q=>placed.some(p=>q.l<p.l+p.w+PADL&&q.l+q.w+PADL>p.l&&q.t<p.t+p.h+2&&q.t+q.h+2>p.t);
          let dy=0; r={l:l+dx,t:sy-14,w:o.w,h:o.h};
          if(hitR(r)){ for(const d of [o.h+10,-(o.h+10),2*o.h+20]){ const q={...r,t:sy-14+d}; if(!hitR(q)){dy=d;r=q;break;} } }
          o.el.style.setProperty("--dy",dy+"px"); }
        else r={l:sx+o.a[0].f*o.w+o.a[0].p,t:sy+o.a[1].f*o.h+o.a[1].p,w:o.w,h:o.h};
        const hit=placed.some(p=>r.l<p.l+p.w+PADL&&r.l+r.w+PADL>p.l&&r.t<p.t+p.h+2&&r.t+r.h+2>p.t);
        if(hit&&!o.co) ok=false; else placed.push(r);
        if(o.co) placed.push({l:sx-10,t:sy-10,w:20,h:20}); }
      o.el.style.opacity=ok?o.op:0;
      o.el.style.transform=`translate(${sx}px,${sy}px)`+(o.co?"":` translate(${o.anchor})`);
    });
  })();
  const dispose=()=>{cancelAnimationFrame(rafId); clearArcs(); renderer.dispose(); try{renderer.forceContextLoss();}catch(e){} renderer.domElement.remove(); labelsEl.innerHTML=""; deckHide();};
  return {calloutLater,deckInfo,shot,route,hot,showCar,hideCar,travel,clearArcs,clearCallouts,frame,setTitle,callout,toShow,toMap,mode:()=>mode,dispose};
})();

/* ---------- quiz ---------- */
const S={stops:[],stopOpen:false,tourCustom:false,cdays:4,note:"",type:null,from:null,to:null,airport:null,dest:null,day:null,start:null,days:null,pax:2,bags:2,child:false,ret:false,comfort:null,when:null,date:null,date2:null,
  rplace:null,rFrom:null,rTo:null,rcar:null};
let idx=0;
const stage=$("#stage"),back=$("#back"),count=$("#count"),ringV=$("#ringV");
const track=(event,x={})=>{try{(window.dataLayer=window.dataLayer||[]).push({event,quiz:"trip_finder_3d",...x})}catch(e){}};
/* smallest vehicle that fits both the group and the suitcases */
const cls=()=>CLASSES.find(c=>S.pax<=c.max&&S.bags<=c.bags)||CLASSES[CLASSES.length-1];
const r5=n=>Math.round(n/5)*5;
const pad=n=>String(n).padStart(2,"0");
const w3=(fn,...a)=>{ if(W) W[fn](...a); };
function setCap(l,t){const L=$("#capL"),T=$("#capT"); if(!G){L.textContent=l;T.textContent=t;return;}
  G.to([L,T],{opacity:0,duration:.2,onComplete:()=>{L.textContent=l;T.textContent=t;G.to([L,T],{opacity:1,duration:.5});}});}
const onMap=(fn)=>{ projClear(); if(W&&W.mode()==="show") W.toMap("map",fn); else fn(); };
const TYPECAM0={
  airport:()=>{w3("clearArcs");w3("clearCallouts");w3("setTitle",false);w3("hot",Object.keys(AIRPORTS));w3("shot","airport");setCap(T.types.airport.n,T.routeInfoTexts.meetAndGreet);},
  city:()=>{w3("clearArcs");w3("clearCallouts");w3("setTitle",false);w3("hot",Object.keys(CITIES));w3("shot","city");setCap(T.types.city.n,T.map.t2);},
  day:()=>{w3("clearArcs");w3("clearCallouts");w3("setTitle",false);w3("hot",["RAK"]);w3("shot","day");setCap(T.types.day.n,T.day.atlas.n);},
  tour:()=>{w3("clearArcs");w3("clearCallouts");w3("setTitle",false);w3("hot",["RAK","MRZ","FES"]);w3("shot","tour");setCap(T.types.tour.n,`${T.cities.RAK} → ${T.cities.MRZ}`);},
  rental:()=>{w3("clearArcs");w3("clearCallouts");w3("setTitle",false);w3("hot",["RAK"]);w3("shot","city");setCap(X.rentalType.n,X.rentalType.d);}};
const TYPECAM=Object.fromEntries(Object.entries(TYPECAM0).map(([k,f])=>[k,()=>onMap(f)]));
const isTransfer=()=>S.type==="city"||S.type==="airport";

function H(text){return "<h2>"+text.replace(/\[([^\]]+)\]|(\S+)/g,(m,g,p)=>(g||p).split(" ").map(x=>`<span class="w ${g?"g":""}"><span class="wi">${x}</span></span>`).join(" "))+"</h2>";}
/* Transfer prices come from content/route-prices.json, the same list as the price table,
   route pages and booking popup. "Standard" comfort = the listed price; higher comfort adds its premium. */
const rowPrice=(r,k)=>k==="sedan"?r.price_sedan:k==="van"?r.price_van:r.price_minibus;
/* Routes not in the list: same per-km estimate as lib/pricing.ts ([minimum €, € per km]). */
/* Multi-day tours: sedan price per day (€185/day -> 3 days = €555, matching /multi-day-tours). */
const TOUR_PER_DAY=185;
const PER_KM={sedan:[35,.72],van:[40,.85],minibus:[60,1.25]};
const estimate=(km,k)=>Math.max(PER_KM[k][0],Math.round(km*PER_KM[k][1]));
/* one leg: the listed route (airport first, then its city), else the distance table */
function leg(a,b,alt){ const r=listedLeg(a,b)||(alt?listedLeg(alt,b):null);
  if(r) return {km:parseInt(r.distance,10)||0,dur:r.duration.replace(/^(\d+)h00$/,"$1h"),r};
  const km=D[pk(a.replace("_ap",""),b.replace("_ap",""))]; return km?{km,dur:hrs(km).replace("~",""),r:null}:null; }
/* a typed place has no price in the list: the trip is quoted on WhatsApp */
const hasCustom=()=>S.type==="city"?[S.from,S.to].some(isCustom):S.type==="airport"?[S.airport,S.dest].some(isCustom):false;
const routeDone=()=>S.type==="city"?!!(S.from&&S.to):S.type==="airport"?!!(S.airport&&S.dest):false;
function curLeg(){ if(hasCustom()) return null;
  if(S.type==="city"&&S.from&&S.to) return leg(S.from,S.to);
  if(S.type==="airport"&&S.airport&&S.dest) return S.dest==="local"?leg(S.airport+"_ap",S.airport):leg(S.airport+"_ap",S.dest,S.airport);
  return null; }
function quote(){
  let base=0,km=null,dur="",route="",an="",bn="",listed=null;const c=cls();
  if(isTransfer()){ const L=curLeg()||{km:0,dur:"",r:null}; km=L.km; dur=L.dur; listed=L.r?rowPrice(L.r,c.key):null; base=estimate(km,c.key);
    if(S.type==="city"){an=nameOf(S.from);bn=nameOf(S.to);} else {an=isCustom(S.airport)?nameOf(S.airport):nameOf(S.airport+"_ap");bn=S.dest==="local"?T.steps.s2.yourHotel:nameOf(S.dest);}
    route=`${an} → ${bn}`;
    if(hasCustom()){ const ci0=COMFORT.findIndex(x=>x.k===comfortKey());
      return {request:true,price:0,parts:[[0]],one:0,back:0,ret:S.ret,km:0,dur:"",route,an,bn,car:c.cars[ci0],cname:c.name,comfort:oneTier()?c.name:COMFORT[ci0].n,tour:false}; } }
  else if(S.type==="day"){km=DAY[S.day].km;dur=hrs(km).replace("~","");base=DAY[S.day].p;an=CITIES.RAK;bn=DAY[S.day].n;route=`${an} → ${bn}`;}
  else{base=S.days*TOUR_PER_DAY;km=S.days*260;an=CITIES[S.start];
    if(S.tourCustom){ route=`${X.customTour(S.days)}: ${[S.start,...S.stops].map(nameOf).join(" → ")}`; bn=nameOf(S.stops[S.stops.length-1]); }
    else { route=`${T.tours.sameDriver(S.days)} (${CITIES[S.start]})`; bn=T.tours.loop(S.days); } }
  const ci=COMFORT.findIndex(x=>x.k===comfortKey());
  const perVehicle=listed??(isTransfer()?base:base*c.m);
  const one=ci===0&&listed!=null?listed:r5(perVehicle*COMFORT[ci].m);
  /* return trip: 5% off the return leg, as in the offer bar */
  const ret=isTransfer()&&S.ret, backLeg=ret?Math.round(one*.95):0;
  return {price:one+backLeg,parts:ret?[[one],[backLeg]]:[[one]],one,back:backLeg,ret,km,dur,route,an,bn,car:c.cars[ci],cname:c.name,comfort:oneTier()?c.name:COMFORT[ci].n,tour:S.type==="tour"};
}
function routeKeys(){
  const st=S.stops.filter(k=>!isCustom(k));
  if(S.type==="city"&&S.from&&S.to) return [S.from,...st,S.to].filter(k=>!isCustom(k));
  if(S.type==="airport"&&S.airport&&S.dest) return (S.dest==="local"?[S.airport,...st]:[S.airport+"_ap",...st,S.dest]).filter(k=>!isCustom(k));
  if(S.type==="tour"&&S.tourCustom) return S.start&&S.stops.length?[S.start,...st]:null;
  if(S.type==="day"&&S.day) return ["RAK",S.day];
  if(S.type==="tour"&&S.start&&S.days){const t=[...TOURS[S.days]];if(S.start!=="RAK"){t[0]=S.start;t[t.length-1]=S.start;}return t;}
  return null;
}
function routeInfo(k){
  if(isTransfer()){ const L=curLeg()||{km:0,dur:""};
    if(S.type==="airport"&&k.length===1) return {an:nameOf(S.airport+"_ap"),av:`≈ ${L.dur}`,ad:T.routeInfoTexts.arrivalsToHotel};
    const city=S.type==="city";
    return {an:nameOf(k[0]),av:"",ad:city?T.routeInfoTexts.pickup:T.routeInfoTexts.meetAndGreet,bn:nameOf(k[1]),bv:`${L.km} KM`,bd:`${L.dur} ${city?T.routeInfoTexts.byPrivateCar:T.routeInfoTexts.doorToDoor}`};}
  if(S.type==="day"){const d=DAY[S.day];return {an:CITIES.RAK,av:"",ad:T.routeInfoTexts.pickupRiad,bn:d.n,bv:T.labels.fromPrice(fmt(d.p)).toUpperCase(),bd:`${d.km} ${T.eachWayBack}`};}
  return {an:CITIES[k[0]],av:"",ad:T.routeInfoTexts.tourStarts,bn:CITIES[k[Math.floor(k.length/2)]],bv:T.tours.sameDriver(S.days).toUpperCase(),bd:T.routeInfoTexts.sameDriverThroughout};
}
function drawRoute(){const k=routeKeys(); if(!k||!W) return;
  if(hasCustom()){ W.clearArcs(); W.clearCallouts(); if(k.length){ W.hot(k.map(x=>x.replace("_ap",""))); W.frame(k); W.calloutLater(600,k[0],nameOf(k[0]),"",X.onRequest,isRTL?"l":"r",60);} return; }
  if((isTransfer()&&S.stops.length)||(S.type==="tour"&&S.tourCustom)){ W.clearArcs(); W.clearCallouts();
    if(k.length<2){ W.hot(k); W.frame(k); W.calloutLater(600,k[0],nameOf(k[0]),"",S.type==="tour"?X.customTour(S.days):"",isRTL?"l":"r",60); return; }
    W.route(k,null);
    const last=k.length-1, endIsDest=isTransfer();
    k.forEach((key,i)=>{ const side=(i%2?"l":"r"), h=i%2?84:56;
      const label=i===0?nameOf(key):(endIsDest&&i===last?nameOf(key):`${i} · ${nameOf(key)}`);
      const desc=i===0?(S.type==="tour"?X.customTour(S.days):T.routeInfoTexts.pickup):(endIsDest&&i===last?"":(S.type==="tour"?"":X.stopLabel));
      W.calloutLater(i===0?500:Math.round((.4+(i-1)*1.1+1.5)*1000),key,label,"",desc,isRTL?(side==="l"?"r":"l"):side,h); });
    return; }
  const info=routeInfo(k);
  if(k.length===1){W.clearArcs();W.clearCallouts();W.hot(k);W.frame(k);W.calloutLater(600,k[0],info.an,info.av,info.ad,isRTL?"l":"r",60);} else W.route(k,info);}

const rowsHTML=(items,sel,attr)=>`<div class="rows a">${items.map((it,i)=>`
  <button class="row ${sel===it.k?"sel":""}" data-${attr}="${it.k}" aria-pressed="${sel===it.k}">
    <span class="n">${pad(i+1)}</span><span class="tx"><b>${it.n}</b>${it.d?`<small>${it.d}</small>`:""}</span>
    <span class="end">${it.e?`<span class="tag">${it.e}</span>`:""}<span class="mk2"></span></span></button>`).join("")}</div>`;
const isSel=(sel,k)=>Array.isArray(sel)?sel.includes(k):String(sel)===k;
const chipLabel=(sel,k,v)=>Array.isArray(sel)&&sel.includes(k)?`${sel.indexOf(k)+1} · ${v}`:v;
const chips=(name,map,sel,dis,extra="")=>`<div class="chips">${Object.entries(map).map(([k,v])=>`<button class="chip ${isSel(sel,k)?"sel":""}" data-${name}="${k}" ${dis===k?"disabled":""}>${chipLabel(sel,k,v)}</button>`).join("")}${extra}</div>`;
/* long place lists: the main options first, the rest behind "+ N more places" (opens by itself if the choice is hidden) */
const OPEN={}, ADDING={};
const withCustom=(f,map)=>CUST[f]?{...map,["*"+f]:esc(CUST[f])}:map;
const addChip=f=>ADDING[f]
  ?`<span class="tf-addbox"><input id="add-${f}" maxlength="60" autocomplete="off" placeholder="${X.placePh}" aria-label="${X.placePh}"><button class="chip sel" data-addok="${f}">${X.addBtn}</button></span>`
  :`<button class="chip tf-more tf-add" data-add="${f}">${X.addPlace}</button>`;
/* tours: at most one new place per day (and 10 in all); fewer places than days is fine, people stay longer somewhere.
   transfers take up to 4 stops on the way */
const maxStops=()=>S.type==="tour"?Math.min(10,S.days||10):4;
const minTourDays=()=>Math.max(2,S.stops.length);
function stopChips(exclude){ const keys=STOP_PLACES().filter(k=>!exclude.includes(k)); const map=mapOf(keys); S.stops.filter(k=>k.startsWith("*s:")).forEach(k=>map[k]=nameOf(k));
  const h=chipsMore("stop",map,Object.keys(T.cities),S.stops);
  return S.stops.length>=maxStops()?h.replace('<div class="chips">','<div class="chips tf-full">'):h; }
function chipsMore(name,map,primary,sel){ map=withCustom(name,map); const keys=Object.keys(map), main=keys.filter(k=>primary.includes(k)||isSel(sel,k)||isCustom(k)), rest=keys.length-main.length;
  if(OPEN[name]||rest<3) return chips(name,map,sel,null,addChip(name));
  return chips(name,Object.fromEntries(main.map(k=>[k,map[k]])),sel,null,`<button class="chip tf-more" data-more="${name}">${X.morePlaces(rest)}</button>`+addChip(name)); }
/* main destinations from a place: the 6 cities plus the routes marked popular in the price list */
const popularFrom=a=>isCustom(a)?Object.keys(T.cities):[...Object.keys(T.cities),...ROUTE_PRICES.filter(r=>r.popular&&keyOf(r.from)===a).map(r=>keyOf(r.to))];
function stat(a,b,L,local){
  if(!(a&&b&&L)) return `<div class="stat a"><span class="n">${T.steps.s2.statRoute}</span><span class="d">${a?T.steps.s2.statChoose:X.chooseStart}</span></div>`;
  const p=L.r?rowPrice(L.r,cls().key):estimate(L.km,cls().key);
  return `<div class="stat a"><span class="n">${a} → ${b}</span><span class="v">${T.labels.fromPrice(fmt(p))}</span><span class="d">${local?`≈ ${L.dur} · ${T.steps.s2.statLocalDesc}`:`${L.km} km · ${L.dur} · ${T.steps.s2.statPerVehicle}`}</span></div>`;
}
const reqOrStat=(a,b,L,local)=>hasCustom()&&routeDone()
  ?`<div class="stat a"><span class="n">${a} → ${b}</span><span class="v">${X.onRequest}</span><span class="d">${X.requestStat}</span></div>`
  :stat(a,b,L,local);
function tourStat(){ if(!S.start||!S.stops.length) return `<span class="n">${X.customTour(S.days)}</span><span class="d">${X.tourStopsCap}</span>`;
  return `<span class="n">${[S.start,...S.stops].map(nameOf).join(" → ")}</span><span class="v">${T.labels.fromPrice(fmt(S.days*TOUR_PER_DAY))}</span><span class="d">${T.tours.sameDriver(S.days)}</span>`; }
/* transfer stops: typed in, shown as numbered tags (tap to remove) */
function stopsBlock(){
  if(!S.stopOpen&&!S.stops.length) return `<div class="a"><button class="chip tf-more tf-add" id="stopT">${X.addStop}</button></div>`;
  const tags=S.stops.map((k,i)=>`<button class="chip sel" data-stop="${esc(k)}">${i+1} · ${nameOf(k)} <span aria-hidden="true">×</span></button>`).join("");
  const box=S.stops.length<maxStops()?`<span class="tf-addbox"><input id="add-stop" maxlength="60" autocomplete="off" placeholder="${X.placePh}" aria-label="${X.stops}"><button class="chip sel" data-addok="stop">${X.addBtn}</button></span>`:"";
  return `<div class="field a"><span class="cap">${X.stops}</span><div class="chips">${tags}${box}</div><p class="tf-note">${X.stopNote}</p></div>`; }
/* a typed stop that matches a known place uses it, so it shows on the map */
const plain=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\(.*?\)/g,"").toLowerCase().replace(/[^a-z\u0600-\u06ff]+/g," ").trim();
function matchPlace(v){ const q=plain(v); if(q.length<3) return null;
  return STOP_PLACES().find(k=>{const n=plain(nameOf(k)); return n===q||n.split(" ")[0]===q&&q.length>=4;})||null; }
const retToggle=()=>`<label class="chk tf-ret a" for="retT"><input type="checkbox" id="retT" ${S.ret?"checked":""}><span class="box" aria-hidden="true"></span><span>${X.returnToggle}</span></label>`;

/* ---------- gold projection on the road ---------- */
const PJ=$("#plane");
const PI={
  seat:'<svg viewBox="0 0 32 32"><path d="M10 4h8a2 2 0 0 1 2 2v12H8V6a2 2 0 0 1 2-2zM6 18h18l2 6H8zM9 24v4M23 24v4"/></svg>',
  bag:'<svg viewBox="0 0 32 32"><rect x="7" y="9" width="18" height="17" rx="3"/><path d="M12 9V5h8v4M12 26v2M20 26v2M16 13v9"/></svg>',
  ac:'<svg viewBox="0 0 32 32"><path d="M16 3v26M4.7 9.5l22.6 13M4.7 22.5l22.6-13M13 6l3 3 3-3M13 26l3-3 3 3"/></svg>',
  wifi:'<svg viewBox="0 0 32 32"><path d="M4 12a17 17 0 0 1 24 0M8 17a11 11 0 0 1 16 0M12 22a5 5 0 0 1 8 0"/><circle cx="16" cy="26" r="1.5"/></svg>',
  shield:'<svg viewBox="0 0 32 32"><path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z"/><path d="M11 16l4 4 6-7"/></svg>',
  clock:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M16 9v7l5 3"/></svg>'
};
let pjKey="", pjTl=null, pjIdle=null;
function projClear(){pjKey="";$("#proj").classList.remove("has");pjTl&&pjTl.kill();pjIdle&&pjIdle.kill(); if(!G){PJ.innerHTML="";return;} G.to(PJ,{opacity:0,duration:.25,onComplete:()=>{if(!pjKey)PJ.innerHTML="";}});}
function cardHTML(inner){return `<div class="pj-card pg"><svg class="fr"><rect x="1" y="1" rx="20" ry="20"/></svg>${inner}</div>`;}
function animate(withRoute){
  pjTl&&pjTl.kill(); pjIdle&&pjIdle.kill();
  const card=PJ.querySelector(".pj-card"), rect=card.querySelector(".fr rect");
  const w=card.offsetWidth,h=card.offsetHeight; rect.setAttribute("width",Math.max(0,w-2)); rect.setAttribute("height",Math.max(0,h-2));
  const L=2*(w+h); rect.style.strokeDasharray=L;
  if(!G||reduce){PJ.style.opacity=1;rect.style.strokeDashoffset=0;return;}
  const sub=PJ.querySelector(".pj-sub"); let cs=[]; if(sub){const t=sub.textContent;sub.innerHTML=[...t].map(c=>`<span class="pj-ch">${c}</span>`).join("");cs=sub.querySelectorAll(".pj-ch");}
  pjTl=G.timeline();
  pjTl.set(PJ,{opacity:1}).fromTo(PJ,{opacity:0,y:14},{opacity:1,y:0,duration:.7,ease:"expo.out",immediateRender:false},0)
    .fromTo(rect,{strokeDashoffset:L},{strokeDashoffset:0,duration:1.2,ease:"power2.inOut"},.1)
    .fromTo(PJ.querySelectorAll(".pj-rule"),{scaleX:0},{scaleX:1,duration:.7,stagger:.1,ease:"expo.out"},.4)
    .fromTo(PJ.querySelectorAll(".pj-shim"),{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)",duration:.9,ease:"power2.out"},.35)
    .fromTo(PJ.querySelectorAll(".pj-big small"),{opacity:0},{opacity:1,duration:.4},.9)
    .fromTo(cs,{opacity:0,y:5},{opacity:1,y:0,duration:.16,stagger:.018,ease:"power2.out"},.6)
    .fromTo(PJ.querySelectorAll(".pj-row .it,.pj-row .sep,.pj-trip > span"),{opacity:0,y:8},{opacity:1,y:0,duration:.5,stagger:.07,ease:"expo.out"},.8)
    .fromTo(PJ.querySelectorAll(".pj-bar i"),{scaleX:0},{scaleX:1,duration:1.3,ease:"power2.inOut"},.9)
    .fromTo(PJ.querySelectorAll(".pj-bar b"),{left:"0%"},{left:"100%",duration:1.3,ease:"power2.inOut"},.9)
    .to(PJ.querySelectorAll(".pj-shim"),{backgroundPosition:"-150% 0",duration:1.5,ease:"power2.inOut"},1.5);
  const pr=PJ.querySelector("[data-count]"); if(pr){const o={v:0},to=+pr.dataset.count;pjTl.to(o,{v:to,duration:1.2,ease:"power3.out",onUpdate:()=>pr.textContent=Math.round(o.v)},1);}
  let line=null,len=0,dot=null;
  if(withRoute){ line=PJ.querySelector(".line"); const core=PJ.querySelector(".core"); dot=PJ.querySelector(".dot"); len=line.getTotalLength();
    [line,core].forEach(p=>{p.style.strokeDasharray=len;p.style.strokeDashoffset=len;});
    pjTl.to([line,core],{strokeDashoffset:0,duration:2,ease:"power2.inOut"},.3)
      .fromTo(PJ.querySelectorAll(".pj-route .pinG"),{scale:0,opacity:0,transformOrigin:"center"},{scale:1,opacity:1,duration:.5,stagger:1.5,ease:"back.out(3)"},.4)
      .fromTo(PJ.querySelectorAll(".pj-route .net path"),{opacity:0},{opacity:1,duration:.6,stagger:.08},.2);}
  pjTl.call(()=>{ pjIdle=G.timeline({repeat:0});
    if(line){pjIdle.set(dot,{opacity:1}).to({},{duration:2.4,ease:"none",onUpdate(){const p=line.getPointAtLength(len*this.progress());dot.setAttribute("cx",p.x);dot.setAttribute("cy",p.y);}}).set(dot,{opacity:0});}
    pjIdle.fromTo(PJ.querySelectorAll(".pj-shim"),{backgroundPosition:"100% 0"},{backgroundPosition:"-150% 0",duration:1.5,ease:"power2.inOut"},.3)
; });
}
function projVehicle(car,tier){
  const c=cls(), key="v|"+car+"|"+(tier||""); if(key===pjKey) return; pjKey=key;
  $("#proj").classList.add("has");
  PJ.innerHTML=cardHTML(`<div class="pj-big"><span class="pj-shim">${car}</span></div>
    <div class="pj-sub">${tier?tier+" · ":""}${c.name} · ${T.labels.privateDriver}</div><div class="pj-rule"></div>
    <div class="pj-row"><span class="it">${PI.seat}<b>${c.max} ${T.labels.seats}</b></span><span class="sep"></span><span class="it">${PI.bag}<b>${c.bags} ${T.labels.bags}</b></span><span class="sep pj-hide-m"></span><span class="it pj-hide-m">${PI.ac}<b>${T.labels.ac}</b></span><span class="sep pj-hide-m"></span><span class="it pj-hide-m">${PI.shield}<b>${T.labels.licensed}</b></span></div>`);
  requestAnimationFrame(()=>animate(false));
}
function projTrip(q){
  pjKey="t|"+q.route;
  const dur=q.tour?T.tours.sameDriver(S.days):q.dur;
  $("#proj").classList.add("has");
  PJ.innerHTML=cardHTML(`<div class="pj-big"><span class="pj-shim">${dur}</span><small>(${q.km.toLocaleString(LANG)} km)</small></div>
    <div class="pj-sub pj-hide-m">${T.projTexts.subTrip}</div><div class="pj-rule"></div>
    <div class="pj-trip"><span>${q.an}</span><span class="pj-bar"><i></i><b></b></span><span>${q.bn}</span></div><div class="pj-rule pj-hide-m"></div>
    <div class="pj-row pj-hide-m"><span class="it"><b>${T.projTexts.fromFixed(fmt(q.price))}</b></span><span class="sep"></span><span class="it">${PI.seat}<b>${S.pax}</b></span><span class="sep pj-hide-m"></span><span class="it pj-hide-m">${PI.clock}<b>${S.when}</b></span></div>`);
  requestAnimationFrame(()=>animate(false));
}
function carInfo(car,tier){const c=cls(); return {tier:tier||"",text:`<small>${c.name} · ${T.labels.fuelTollsAcIncluded}</small><b>${T.labels.upToSeats(c.max)}</b>`};}
function tripInfo(q){const dur=q.tour?T.tours.sameDriver(S.days):q.dur;
  return {tier:q.comfort,html:`<small>${q.an} → ${q.bn} · ${q.km.toLocaleString(LANG)} km · ${dur}</small><b>${T.labels.fromPrice(fmt(q.price))}</b>`};}
/* rental: one row per model (cheapest colour first), photo from /img/rental */
const RMODELS=(()=>{const m=new Map(); RENTAL_CARS.forEach(c=>{const o=m.get(c.model); if(!o||c.priceEur<o.priceEur) m.set(c.model,c);}); return [...m.values()].sort((a,b)=>a.priceEur-b.priceEur);})();
const RMIN=RMODELS[0].priceEur;
const rCar=()=>RMODELS.find(c=>c.id===S.rcar);
function rentInfo(c){return {tier:X.rental.cats[c.category]||c.category,img:c.img,text:`<small>${X.rental.seats(c.seats)} · ${X.rental.includes[1]}</small><b>${X.fromPerDay(fmt(c.priceEur))}</b>`};}
function rentCard(c,fresh){ if(!W) return; W.showCar(c.model,rentInfo(c)); later(()=>projRental(c),fresh?750:350); }
function projRental(c){ const key="r|"+c.id; if(key===pjKey) return; pjKey=key; $("#proj").classList.add("has");
  PJ.innerHTML=cardHTML(`<div class="pj-big"><span class="pj-shim">${c.model}</span></div>
    <div class="pj-sub">${X.rental.cats[c.category]||c.category} · ${X.fromPerDay(fmt(c.priceEur))}</div><div class="pj-rule"></div>
    <div class="pj-row"><span class="it">${PI.seat}<b>${X.rental.seats(c.seats)}</b></span><span class="sep"></span><span class="it">${PI.shield}<b>${X.rental.includes[0]}</b></span></div>`);
  requestAnimationFrame(()=>animate(false)); }
const tierName=k=>(COMFORT.find(x=>x.k===k)||{}).n||"";
function vehicle(car,tier,fresh){ if(!W) return; W.showCar(car,carInfo(car,tier)); later(()=>projVehicle(car,tier),fresh?750:350); }

/* ---------- email quote + marketing consent ---------- */
const isEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
async function submitLead(lead){
  const res=await fetch(LEAD_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({source:"trip_finder_3d",...lead,page:location.pathname,fromAd:isAdVisit()})});
  if(!res.ok) throw {code:"http_"+res.status};
}
function bindMail(el,q){
  const f=el.querySelector("#mailF"), nm=f.querySelector("#mName"), em=f.querySelector("#mEmail"), ok=f.querySelector("#mOk"), btn=f.querySelector("#mSend"), msg=f.querySelector("#mMsg");
  em.addEventListener("input",()=>{em.removeAttribute("aria-invalid");msg.textContent="";msg.className="mail-msg";});
  f.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=em.value.trim(), name=nm.value.trim();
    if(!isEmail(email)){em.setAttribute("aria-invalid","true");msg.className="mail-msg err";msg.textContent=T.result.emailErrorInvalid;em.focus();return;}
    btn.disabled=true; btn.firstChild.textContent=T.result.emailSending;
    const lead={name,email,marketingConsent:ok.checked,consentText:ok.checked?T.result.consentText:null,createdAt:new Date().toISOString(),
      quote:q.lead,...(q.note?{message:q.note}:{}),...(q.rentalLead?{source:"trip_finder_rental"}:{})};
    try{
      await submitLead(lead);
      track("quiz_email_submit",{price:Math.round(q.price),trip:S.type,consent:ok.checked});
      trackWhatsAppLead({label:"Trip Finder: email quote",route:q.route,value:Math.round(q.price),currency:"EUR"});
      f.innerHTML=`<div class="mail-ok"><i></i><div><b>${T.result.thanksMsg(name, email)}</b><span class="mail-tip">${MAIL_TIP[LANG]||MAIL_TIP.en}</span>${ok.checked?`<span>${T.result.consentConfirmed}</span>`:""}</div></div>`;
      G&&G.fromTo(f.firstChild,{opacity:0,y:8},{opacity:1,y:0,duration:.6,ease:"expo.out"});
    }catch(err){
      btn.disabled=false; btn.firstChild.textContent=T.result.emailBtn;
      msg.className="mail-msg err"; msg.textContent=T.result.emailErrorGeneric;
    }
  });
}

const AIR_MIN=Math.min(...ROUTE_PRICES.filter(r=>keyOf(r.from).endsWith("_ap")).map(r=>r.price_sedan));
const DAY_MIN=Math.min(...Object.values(DAY).map(d=>d.p));
const typeTag=(k,t)=>k==="airport"?T.labels.fromPrice(fmt(AIR_MIN)):k==="day"?T.labels.fromPrice(fmt(DAY_MIN)):k==="rental"?X.fromPerDay(fmt(RMIN)):t.e;
const contBtn=(dis)=>`<div class="foot a"><button class="btn" id="next" ${dis?"disabled":""}>${X.continueBtn}</button></div>`;

const sType={ ok:()=>!!S.type, cam:()=>{ if(S.type) TYPECAM[S.type](); else onMap(()=>{w3("clearArcs");w3("clearCallouts");w3("hot",[]);w3("setTitle",true);w3("shot","map");setCap(T.inset.country,T.inset.tagline);}); },
  html:()=>`${H(T.steps.s1.title)}
    <p class="sub a">${T.steps.s1.subtitle}</p>
    ${rowsHTML(Object.entries(TYPES).map(([k,t])=>({k,...t,e:typeTag(k,t)})),S.type,"type")}`,
  bind(el){let ht;el.querySelectorAll("[data-type]").forEach(b=>{
    b.onmouseenter=()=>{clearTimeout(ht);ht=later(()=>TYPECAM[b.dataset.type](),140);};
    b.onclick=()=>{ if(S.type!==b.dataset.type){S.from=S.to=S.airport=S.dest=S.day=S.start=S.days=null;S.ret=false;S.stops=[];S.stopOpen=false;S.tourCustom=false;S.note="";}
      S.type=b.dataset.type;pick(b);TYPECAM[S.type]();auto(); };});}
};
const sRoute={ ok:()=>!!routeKeys(),
  cam:()=>{ if(routeKeys()) onMap(drawRoute); else TYPECAM[S.type](); },
  html(){
    if(S.type==="city"){ const L=curLeg();
      return `${H(T.steps.s2.cityTitle)}
      <div class="field a"><span class="cap">${T.steps.s2.from}</span>${chipsMore("from",mapOf(ORIGINS),Object.keys(T.cities),S.from)}</div>
      ${S.from?`<div class="field a"><span class="cap">${T.steps.s2.to}</span>${chipsMore("to",mapOf(destsFrom(S.from)),popularFrom(S.from),S.to)}</div>`:""}
      ${reqOrStat(nameOf(S.from),nameOf(S.to),L)}
      ${L||(hasCustom()&&routeDone())?`${stopsBlock()}${retToggle()+contBtn()}`:""}`;}
    if(S.type==="airport"){ const local=S.dest==="local", L=curLeg();
      const apName=isCustom(S.airport)?nameOf(S.airport):CITIES[S.airport];
      const dests=S.airport?{local:T.steps.s2.hotelInCity(apName),...mapOf(destsFrom(S.airport+"_ap").filter(k=>k!==S.airport))}:{local:T.steps.s2.sameCityHotel};
      return `${H(T.steps.s2.airportTitle)}
      <div class="field a"><span class="cap">${T.steps.s2.arrivalAirport}</span>${chips("airport",withCustom("airport",AIRPORTS),S.airport,null,addChip("airport"))}</div>
      <div class="field a"><span class="cap">${T.steps.s2.goingTo}</span>${chipsMore("dest",dests,["local",...popularFrom(S.airport+"_ap")],S.dest)}</div>
      ${reqOrStat(S.airport?(isCustom(S.airport)?nameOf(S.airport):nameOf(S.airport+"_ap")):"",local?T.steps.s2.yourHotel:nameOf(S.dest),L,local)}
      ${L||(hasCustom()&&routeDone())?`${stopsBlock()}${retToggle()+contBtn()}`:""}`;}
    if(S.type==="day") return `${H(T.steps.s2.dayTitle)}
      ${rowsHTML(Object.entries(DAY).map(([k,d])=>({k,n:d.n,d:`${d.km} ${T.eachWayBack}`,e:T.labels.fromPrice(fmt(d.p))})),S.day,"day")}`;
    return `${H(T.steps.s2.tourTitle)}
      <div class="field a"><span class="cap">${T.tours.startCity}</span>${chips("start",{RAK:CITIES.RAK,CMN:CITIES.CMN,FES:CITIES.FES,AGA:CITIES.AGA,ESS:CITIES.ESS},S.start)}</div>
      <div class="field a"><span class="cap">${T.tours.length}</span>${chips("days",{3:T.tours.d3,5:T.tours.d5,7:T.tours.d7,custom:X.buildOwn},S.tourCustom?"custom":S.days)}</div>
      ${S.tourCustom?`
      <div class="tf-bags a"><span class="cap">${X.daysLabel}</span><span class="tf-step"><button class="pm" data-td="-1" aria-label="−" ${S.days<=minTourDays()?"disabled":""}>−</button><b id="tdN">${S.days}</b><button class="pm" data-td="1" aria-label="+">+</button></span></div>
      <div class="field a"><span class="cap">${X.tourStopsCap}</span>${stopChips([S.start])}${S.stops.length>=S.days?`<p class="tf-note">${X.tourLimit}</p>`:""}</div>
      <label class="fld a" for="tNote"><span>${X.noteCap}</span><textarea id="tNote" rows="2" maxlength="400" placeholder="${X.notePh}">${esc(S.note)}</textarea></label>
      <div class="stat a" id="tStat">${tourStat()}</div>
      ${contBtn(!(S.start&&S.stops.length))}`:""}`;
  },
  bind(el){
    const choose=(key,val)=>{
      S[key]=val; S.stops=S.stops.filter(x=>x!==val);
      if(key==="from"){ OPEN.to=false; if(S.to&&!destsFrom(S.from).includes(S.to)) S.to=null; }
      if(key==="airport") OPEN.dest=false;
      if(key==="airport"&&S.dest&&S.dest!=="local"&&(S.dest===S.airport||!destsFrom(S.airport+"_ap").includes(S.dest))) S.dest=null;
      refresh();
      const k=routeKeys(); if(k){drawRoute(); if(!isTransfer()&&!(S.type==="tour"&&S.tourCustom)) auto(k.length>3?5200:3800);} else { const one=S.from||S.airport||S.start; if(one&&W&&!isCustom(one)){W.hot([one]);} }
    };
    const set=(attr,key,cast=v=>v)=>el.querySelectorAll(`[data-${attr}]`).forEach(b=>b.onclick=()=>choose(key,cast(b.dataset[attr])));
    el.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{ ADDING[b.dataset.add]=true; refresh(); const i=stage.querySelector(`#add-${b.dataset.add}`); i&&i.focus(); });
    el.querySelectorAll("[data-addok]").forEach(b=>{ const f=b.dataset.addok, inp=el.querySelector(`#add-${f}`);
      const save=()=>{ const v=inp.value.trim().replace(/\s+/g," "); if(v.length<2){inp.focus();return;} ADDING[f]=false; track("quiz_custom_place",{field:f});
        if(f==="stop"){ const ends=S.type==="city"?[S.from,S.to]:S.type==="airport"?[S.airport,S.dest]:[S.start];
          const k=matchPlace(v)||"*s:"+v; if(!S.stops.includes(k)&&!ends.includes(k)&&S.stops.length<maxStops()) S.stops.push(k);
          refresh(); drawRoute(); if(isTransfer()){ const i=stage.querySelector("#add-stop"); i&&i.focus(); } return; }
        CUST[f]=v; choose(f,"*"+f); };
      b.onclick=save; inp.onkeydown=e=>{ if(e.key==="Enter"){e.preventDefault();save();} if(e.key==="Escape"){ADDING[f]=false;refresh();} }; });
    el.querySelectorAll("[data-more]").forEach(b=>b.onclick=()=>{OPEN[b.dataset.more]=true;refresh();});
    set("from","from");set("to","to");set("airport","airport");set("dest","dest");set("start","start");
    el.querySelectorAll("[data-days]").forEach(b=>b.onclick=()=>{ const v=b.dataset.days;
      if(v==="custom"){ S.tourCustom=true; S.days=Math.max(S.cdays,minTourDays()); clearTimeout(autoT); refresh(); drawRoute(); return; }
      S.tourCustom=false; choose("days",Number(v)); });
    const stT=el.querySelector("#stopT"); if(stT) stT.onclick=()=>{S.stopOpen=true;clearTimeout(autoT);refresh(); const i=stage.querySelector("#add-stop"); i&&i.focus();};
    el.querySelectorAll("[data-stop]").forEach(b=>b.onclick=()=>{ const k=b.dataset.stop, i=S.stops.indexOf(k);
      if(i>-1) S.stops.splice(i,1); else if(S.stops.length<maxStops()) S.stops.push(k); clearTimeout(autoT); refresh(); drawRoute(); });
    el.querySelectorAll("[data-td]").forEach(b=>b.onclick=()=>{ const n=Math.min(14,Math.max(minTourDays(),S.days+Number(b.dataset.td))); if(n===S.days) return;
      S.cdays=S.days=n; refresh(); drawRoute(); });
    const tn=el.querySelector("#tNote"); if(tn) tn.oninput=()=>{S.note=tn.value;};
    el.querySelectorAll("[data-day]").forEach(b=>{
      b.onclick=()=>{S.day=b.dataset.day;pick(b);drawRoute();setCap(T.types.day.n,DAY[S.day].n);auto(3200);};});
    const rt=el.querySelector("#retT"); if(rt) rt.onchange=()=>{S.ret=rt.checked;clearTimeout(autoT);};
    const nx=el.querySelector("#next"); if(nx) nx.onclick=()=>go(1);
  }
};
const sPax={ ok:()=>true, cam:()=>{ setCap(`${cls().name} · ${T.labels.upToSeats(cls().max)}`,cls().hero); if(W){const fresh=W.mode()!=="show"; W.toShow("car",()=>vehicle(cls().hero,"",fresh));} },
  html:()=>`${H(T.steps.s3.title)}
    <p class="sub a">${T.steps.s3.subtitle}</p>
    <div class="a" style="display:flex;flex-direction:column;gap:12px">
      <div class="pax-row"><div class="big" id="paxN"><span>${S.pax}</span></div>
        <div class="pms"><button class="pm" data-d="-1" aria-label="${T.steps.s3.fewerPax}">−</button><button class="pm" data-d="1" aria-label="${T.steps.s3.morePax}">+</button></div></div>
      <div class="seats" id="seats">${seats()}</div>
      <p class="tf-note" id="grp"${S.pax>=MAX_PAX?"":" hidden"}>${X.groupNote}</p>
      <div class="tf-bags"><span class="cap">${X.luggage}</span><span class="tf-step"><button class="pm" data-b="-1" aria-label="${X.fewerBags}">−</button><b id="bagN">${S.bags}</b><button class="pm" data-b="1" aria-label="${X.moreBags}">+</button></span></div>
      <label class="chk" for="kidT"><input type="checkbox" id="kidT" ${S.child?"checked":""}><span class="box" aria-hidden="true"></span><span>${X.childSeat}</span></label>
      <div class="veh-meta"><span class="cap">${T.labels.vehiclePrefix} · <b id="vn">${cls().name} · ${cls().hero}</b></span><span class="cap"><b id="vs">${T.labels.upToSeats(cls().max)}</b></span></div>
    </div>
    <div class="foot a"><button class="btn" id="next">${T.steps.s3.continueBtn}</button></div>`,
  bind(el){
    const after=before=>{
      el.querySelector("#seats").innerHTML=seats(); el.querySelector("#grp").hidden=S.pax<MAX_PAX; el.querySelector("#bagN").textContent=S.bags;
      if(before!==cls().key){ vehicle(cls().hero,"",false); setCap(`${cls().name} · ${T.labels.upToSeats(cls().max)}`,cls().hero); G&&G.fromTo(el.querySelector("#vn"),{opacity:0,x:-10},{opacity:1,x:0,duration:.5}); }
      el.querySelector("#vn").textContent=`${cls().name} · ${cls().hero}`; el.querySelector("#vs").textContent=T.labels.upToSeats(cls().max);
    };
    el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{
      const d=Number(b.dataset.d),n=Math.min(MAX_PAX,Math.max(1,S.pax+d)); if(n===S.pax){ if(d>0) el.querySelector("#grp").hidden=false; return; }
      const before=cls().key; S.pax=n;
      const N=el.querySelector("#paxN"), sp=document.createElement("span"); sp.textContent=n; N.innerHTML=""; N.appendChild(sp);
      G&&G.fromTo(sp,{yPercent:d>0?100:-100},{yPercent:0,duration:.5,ease:"expo.out"});
      after(before);
    });
    el.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{
      const n=Math.min(MAX_BAGS,Math.max(0,S.bags+Number(b.dataset.b))); if(n===S.bags) return;
      const before=cls().key; S.bags=n; after(before);
    });
    el.querySelector("#kidT").onchange=e=>{S.child=e.target.checked;};
    el.querySelector("#next").onclick=()=>go(1);
  }
};
/* the estimate this trip would have at a given comfort level (shown on the comfort rows) */
const priceAt=k=>{const was=S.comfort; S.comfort=k; const q=quote(); S.comfort=was; return q.price;};
const sComfort={ ok:()=>!!S.comfort, cam:()=>{const c=cls(),car=S.comfort?c.cars[COMFORT.findIndex(x=>x.k===S.comfort)]:c.cars[2];setCap(c.name,car); if(W){const fresh=W.mode()!=="show"; W.toShow("podium",()=>vehicle(car,tierName(S.comfort),fresh));}},
  html:()=>{const c=cls();return `${H(T.steps.s4.title)}
    <p class="sub a">${T.steps.s4.subtitle(S.pax, c.name)}</p>
    ${rowsHTML(COMFORT.map((o,i)=>({k:o.k,n:o.n,d:`${c.cars[i]} · ${o.d}`,e:hasCustom()?"":fmt(priceAt(o.k))})),S.comfort,"c")}`;},
  bind(el){const c=cls();let ht;el.querySelectorAll("[data-c]").forEach(b=>{
    const car=c.cars[COMFORT.findIndex(x=>x.k===b.dataset.c)], tn=tierName(b.dataset.c);
    b.onmouseenter=()=>{clearTimeout(ht);ht=later(()=>{vehicle(car,tn,false);setCap(c.name,car);},140);};
    b.onclick=()=>{S.comfort=b.dataset.c;pick(b);vehicle(car,tn,false);setCap(c.name,car);auto(1400);};});}
};
const sWhen={ ok:()=>!!S.when, cam:()=>{ if(W){const c=cls(),car=c.cars[COMFORT.findIndex(x=>x.k===comfortKey())],fresh=W.mode()!=="show"; W.toShow("car",()=>vehicle(car,oneTier()?"":tierName(S.comfort),fresh));} },
  html:()=>{ const t=isoToday(), r=isTransfer()&&S.ret;
    return `${H(T.steps.s5.title)}
    <p class="sub a">${T.steps.s5.subtitle}</p>
    <div class="tf-dates a">
      <label class="fld" for="dt1"><span>${X.date}</span><input id="dt1" type="date" min="${t}" value="${S.date||""}"></label>
      ${r?`<label class="fld" for="dt2"><span>${X.returnDate}</span><input id="dt2" type="date" min="${S.date||t}" value="${S.date2||""}"></label>`:""}
    </div>
    <div class="foot a"><button class="btn" id="seeP" ${S.date?"":"disabled"}>${X.seePrice}</button></div>
    <p class="cap a tf-or">${X.notFixed}</p>
    ${rowsHTML(WHEN.map(w=>({k:w,n:w})),S.date?null:S.when,"w")}
    <blockquote class="quote a">${T.quote.text}<span class="cap">${T.quote.author}</span></blockquote>`;},
  bind(el){ const d1=el.querySelector("#dt1"), d2=el.querySelector("#dt2"), sp=el.querySelector("#seeP");
    d1.onchange=()=>{ S.date=d1.value||null; S.when=S.date?fmtDate(S.date):null; sp.disabled=!S.date;
      el.querySelectorAll(".row").forEach(r=>{r.classList.remove("sel");r.setAttribute("aria-pressed","false");});
      if(d2){ d2.min=S.date||isoToday(); if(S.date2&&S.date&&S.date2<S.date){S.date2=null;d2.value="";} } };
    if(d2) d2.onchange=()=>{S.date2=d2.value||null;};
    sp.onclick=()=>{ if(S.date) runLoading(); };
    el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{S.date=S.date2=null;d1.value="";if(d2)d2.value="";sp.disabled=true;S.when=b.dataset.w;pick(b);auto(450,runLoading);});}
};

/* ---------- self-drive rental: where + dates, then the car ---------- */
const RPLACES=()=>({RAK:X.rental.marrakech,RAK_ap:X.rental.airport,CMN:CITIES.CMN,AGA:CITIES.AGA,FES:CITIES.FES,ESS:CITIES.ESS,other:X.rental.other});
const rDays=()=>S.rFrom&&S.rTo?Math.round((new Date(S.rTo+"T12:00:00")-new Date(S.rFrom+"T12:00:00"))/864e5):0;
/* delivery is free in Marrakech (airport included), RENTAL_DELIVERY_OUTSIDE_MAD anywhere else */
const rFee=()=>S.rplace&&S.rplace!=="RAK"&&S.rplace!=="RAK_ap"?RENTAL_DELIVERY_OUTSIDE_MAD/EUR_RATE:0;
const addDays=(v,n)=>{const d=new Date(v+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
function rStat(){ const d=rDays();
  if(!d) return `<span class="n">${X.rental.minDays(RENTAL_MIN_DAYS)}</span><span class="d">${X.rental.subtitle}</span>`;
  if(d<RENTAL_MIN_DAYS) return `<span class="n">${X.rental.days(Math.max(0,d))}</span><span class="d tf-err">${X.rental.minDays(RENTAL_MIN_DAYS)}</span>`;
  return `<span class="n">${fmtDate(S.rFrom)} → ${fmtDate(S.rTo)}</span><span class="v">${X.rental.days(d)}</span>`; }
function rentMap(){ if(!W) return; if(!S.rplace||S.rplace==="other"){TYPECAM0.rental();return;}
  const k=S.rplace, fee=rFee(); W.clearArcs(); W.clearCallouts(); W.hot([k.replace("_ap","")]); W.frame([k]);
  W.calloutLater(600,k,RPLACES()[k],"",fee?X.rental.feeNote(fmt(fee)):X.rental.freeNote,isRTL?"l":"r",60); }
const sRentWhere={ ok:()=>!!S.rplace&&rDays()>=RENTAL_MIN_DAYS,
  cam:()=>onMap(rentMap),
  html:()=>{ const t=isoToday();
    return `${H(X.rental.title)}
    <div class="field a"><span class="cap">${X.rental.place}</span>${chips("rplace",RPLACES(),S.rplace)}</div>
    <p class="tf-note a">${X.rental.freeNote} ${X.rental.feeNote(fmt(RENTAL_DELIVERY_OUTSIDE_MAD/EUR_RATE))}</p>
    <div class="tf-dates a">
      <label class="fld" for="rd1"><span>${X.rental.pickup}</span><input id="rd1" type="date" min="${t}" value="${S.rFrom||""}"></label>
      <label class="fld" for="rd2"><span>${X.rental.dropoff}</span><input id="rd2" type="date" min="${S.rFrom?addDays(S.rFrom,1):t}" value="${S.rTo||""}"></label>
    </div>
    <div class="stat a" id="rstat">${rStat()}</div>
    ${contBtn(!sRentWhere.ok())}`;},
  bind(el){ const d1=el.querySelector("#rd1"), d2=el.querySelector("#rd2"), nx=el.querySelector("#next");
    const upd=()=>{ el.querySelector("#rstat").innerHTML=rStat(); nx.disabled=!sRentWhere.ok(); };
    el.querySelectorAll("[data-rplace]").forEach(b=>b.onclick=()=>{ S.rplace=b.dataset.rplace;
      el.querySelectorAll("[data-rplace]").forEach(x=>x.classList.toggle("sel",x===b)); rentMap(); upd(); });
    d1.onchange=()=>{ S.rFrom=d1.value||null; if(S.rFrom){ d2.min=addDays(S.rFrom,1); if(!S.rTo||S.rTo<=S.rFrom){S.rTo=addDays(S.rFrom,RENTAL_MIN_DAYS);d2.value=S.rTo;} } upd(); };
    d2.onchange=()=>{ S.rTo=d2.value||null; upd(); };
    nx.onclick=()=>go(1); }
};
const sRentCar={ ok:()=>!!S.rcar,
  cam:()=>{ const c=rCar()||RMODELS[0]; setCap(X.rental.cats[c.category],c.model); if(W){const fresh=W.mode()!=="show"; W.toShow("car",()=>rentCard(c,fresh));} },
  html:()=>`${H(X.rental.carTitle)}
    <p class="sub a">${X.rental.carSub}</p>
    ${rowsHTML(RMODELS.map(c=>({k:c.id,n:c.model,d:`${X.rental.cats[c.category]} · ${X.rental.seats(c.seats)}`,e:fmt(c.priceEur)+X.perDay})),S.rcar,"rc")}`,
  bind(el){let ht; el.querySelectorAll("[data-rc]").forEach(b=>{ const c=RMODELS.find(x=>x.id===b.dataset.rc);
    b.onmouseenter=()=>{clearTimeout(ht);ht=later(()=>{rentCard(c,false);setCap(X.rental.cats[c.category],c.model);},140);};
    b.onclick=()=>{S.rcar=c.id;pick(b);rentCard(c,false);setCap(X.rental.cats[c.category],c.model);auto(900,runLoading);};});}
};
const DRIVER_FLOW=[sType,sRoute,sPax,sComfort,sWhen], RENT_FLOW=[sType,sRentWhere,sRentCar];
const flow=()=>S.type==="rental"?RENT_FLOW:oneTier()?DRIVER_FLOW.filter(s=>s!==sComfort):DRIVER_FLOW;

function seats(){const c=cls();return Array.from({length:c.max},(_,i)=>`<i class="${i<S.pax?"on":""}"></i>`).join("");}
function pick(b){b.parentElement.querySelectorAll(".row").forEach(r=>{r.classList.remove("sel");r.setAttribute("aria-pressed","false")});b.classList.add("sel");b.setAttribute("aria-pressed","true");}
let autoT; function auto(ms=500,fn){clearTimeout(autoT);autoT=later(fn||(()=>go(1)),reduce?60:ms);}

const ringPct={v:0};
function progress(n){const pct=Math.round(Math.min(1,n/flow().length)*100);
  const upd=()=>{ringV.style.strokeDashoffset=107*(1-ringPct.v/100);count.textContent=Math.round(ringPct.v)+" %";};
  if(G) G.to(ringPct,{v:pct,duration:1,ease:"expo.out",onUpdate:upd}); else {ringPct.v=pct;upd();}}
function enter(el, wait=0){ if(!G) return;
  if(wait){ G.set(el,{opacity:0}); G.to(el,{opacity:1,duration:.01,delay:wait}); }
  G.fromTo(el.querySelectorAll(".wi"),{yPercent:110},{yPercent:0,duration:1.1,ease:"expo.out",stagger:.06,delay:wait});
  G.fromTo(el.querySelectorAll(".a"),{y:24,opacity:0},{y:0,opacity:1,duration:.9,ease:"expo.out",stagger:.08,delay:wait+.2});
  G.fromTo(el.querySelectorAll(".row"),{x:-20,opacity:0},{x:0,opacity:1,duration:.8,ease:"expo.out",stagger:.06,delay:wait+.28});}
function leave(dir){ let had=false;
  stage.querySelectorAll(".step").forEach(o=>{
    if(G){G.killTweensOf(o);G.killTweensOf(o.querySelectorAll("*"));}
    if(o.dataset.leaving==="1"||!G){o.remove();return;}
    had=true; o.dataset.leaving="1"; o.style.pointerEvents="none"; o.setAttribute("aria-hidden","true");
    G.to(o,{opacity:0,x:dir>0?-32:32,duration:.16,ease:"power2.out",onComplete:()=>o.remove()});
  });
  return had;
}
function render(dir=1){
  clearTimeout(autoT); const had=leave(dir), st=flow()[idx];
  const el=document.createElement("section"); el.className="step"; el.innerHTML=st.html();
  stage.appendChild(el); st.bind(el); enter(el, had&&!reduce ? .16 : 0); st.cam();
  back.disabled=idx===0; progress(idx); track("quiz_step_view",{step:idx+1,trip:S.type||""});
}
function refresh(){const el=stage.querySelector(".step:not([data-leaving]):last-child")||stage.querySelector(".step:last-child"); if(!el||el.classList.contains("res")) return; const st=flow()[idx]; el.innerHTML=st.html(); st.bind(el);}
function go(d){ if(d>0&&!flow()[idx].ok())return; if(d>0)track("quiz_answer",{step:idx+1,trip:S.type||""}); idx=Math.max(0,Math.min(flow().length-1,idx+d)); render(d); }
back.onclick=()=>{ if(stage.querySelector(".res")){idx=flow().length-1;back.textContent=T.back;render(-1);return;} go(-1); };
/* the header currency picker: redraw prices in the new currency */
on(window,"pmt_currency_changed",e=>{ const c=e&&e.detail; if(!c||!CURRENCIES[c]||c===CUR) return; CUR=c;
  if(stage.querySelector(".res")&&lastQ) showResult(lastQ,true); else refresh(); });

/* rental estimate: daily price × days + delivery outside Marrakech */
function rentQuote(){ const c=rCar(), days=rDays(), fee=rFee(), place=RPLACES()[S.rplace];
  return {rent:true,c,days,fee,perDay:c.priceEur,price:c.priceEur*days+fee,parts:[[c.priceEur,days],[fee]],car:c.model,cat:X.rental.cats[c.category]||c.category,place,route:place,an:place,bn:c.model,km:0}; }
let lastQ=null;
function runLoading(){
  const rent=S.type==="rental";
  track("quiz_complete",{trip:S.type}); const q=rent?rentQuote():quote(); progress(flow().length); back.disabled=true; leave(1); projClear();
  if(rent) setCap(X.rental.tripName,q.car); else setCap(T.loading.matchingDriver,q.route); if(W) W.travel();
  const odoTo=rent?q.days:(q.km||0), odoUnit=q.request?"":rent?X.rental.days(q.days).replace(String(q.days),"").trim():"KM";
  const lines=rent?X.rental.loading:[T.loading.routeChecked,T.loading.vehicleMatched(q.car),T.loading.priceLocked];
  const L=document.createElement("div"); L.className="load";
  L.innerHTML=`
    <div class="load-mid">
      <div class="bigring"><svg viewBox="0 0 100 100"><circle class="tr" cx="50" cy="50" r="48"/><circle class="vl" id="lv" cx="50" cy="50" r="48"/></svg><span id="lp">0 %</span></div>
      <div class="odo"><div class="n">${q.an} → ${q.bn}</div><div class="v"><span id="odo">0</span> ${odoUnit}</div><div class="d">${rent?X.rental.includes[0]:q.tour?T.loading.roadDesc:T.loading.doorToDoorDesc}</div></div>
    </div>
    <ul class="status">
${lines.map(t=>`      <li><i></i><span>${t}</span><span class="s">…</span></li>`).join("")}</ul>`;
  stage.appendChild(L);
  const lis=L.querySelectorAll(".status li"), o={v:0}, lv=L.querySelector("#lv");
  const set=()=>{const e=o.v;const od=L.querySelector("#odo"); if(od) od.textContent=Math.round(odoTo*e).toLocaleString(LANG);L.querySelector("#lp").textContent=Math.round(e*100)+" %";lv.style.strokeDashoffset=302*(1-e);
    lis.forEach((li,i)=>{const on=e>[.25,.58,.9][i];if(on&&!li.classList.contains("on")){li.classList.add("on");li.lastElementChild.textContent=T.loading.done;}});};
  if(!G){o.v=1;set();later(()=>{L.remove();showResult(q);},400);return;}
  G.timeline().fromTo(L,{opacity:0},{opacity:1,duration:.5})
    .fromTo(L.querySelectorAll(".load-mid,.status"),{y:24,opacity:0},{y:0,opacity:1,stagger:.1,duration:.8,ease:"expo.out"},.1)
    .to(o,{v:1,duration:1.6,ease:"power2.inOut",onUpdate:set},.2)
    .to(L,{opacity:0,y:-20,duration:.5,ease:"power3.in",onComplete:()=>{L.remove();showResult(q);}},"+=.2");
}

function showResult(q,quiet){
  lastQ=q; const rent=!!q.rent;
  stage.querySelectorAll(".step.res").forEach(o=>o.remove());
  back.disabled=false; back.textContent=T.edit;
  if(!quiet){
    if(rent){ if(W){const fresh=W.mode()!=="show"; W.toShow("result",()=>rentCard(q.c,fresh));} setCap(q.cat,q.car); }
    else { if(W){const fresh=W.mode()!=="show"; W.toShow("result",()=>{W.showCar(q.car,carInfo(q.car,q.comfort)); later(()=>{ if(q.request) W.deckInfo({tier:q.comfort,html:`<small>${q.an} → ${q.bn}</small><b>${X.onRequest}</b>`}); else { projTrip(q); W.deckInfo(tripInfo(q)); } },fresh?1100:500);});}
      setCap(`${q.comfort} · ${q.cname}`,q.car); } }
  let msg,title,priceLabel,sub,rows,badges,fine;
  if(rent){
    const dates=`${fmtDate(S.rFrom)} → ${fmtDate(S.rTo)}`;
    msg=X.rental.waMsg({car:q.car,from:fmtDate(S.rFrom),to:fmtDate(S.rTo),days:q.days,place:q.place,total:totalMsg(q.parts)});
    title=X.rental.resultTitle; priceLabel=X.rental.yourPrice; sub=X.rental.resultSub(q.days,fmt(q.perDay));
    rows=[[X.rental.car,`${q.car} · ${q.cat}`],[X.rental.dates,`${dates} · ${X.rental.days(q.days)}`],[X.rental.delivery,`${q.place} · ${q.fee?fmt(q.fee):X.rental.free}`]];
    badges=X.rental.includes; fine=X.rental.fine;
    q.lead={trip:X.rental.tripName,route:q.place,vehicle:q.car,comfort:q.cat,when:`${dates} (${X.rental.days(q.days)})`,priceEUR:Math.round(q.price)}; q.note=""; q.rentalLead=true;
  } else {
    const extra=[];
    if(q.ret) extra.push(`• ${X.returnTrip}${S.date2?": "+fmtDate(S.date2):""}`);
    if(S.stops.length&&isTransfer()) extra.push(`• ${X.stops}: ${S.stops.map(nameOf).join(", ")}`);
    if(S.type==="tour"&&S.tourCustom&&S.note.trim()) extra.push(`• ${X.wishes}: ${S.note.trim().replace(/\s+/g," ")}`);
    extra.push(`• ${X.luggage}: ${S.bags}`); if(S.child) extra.push(`• ${X.childSeat}`);
    let lines=T.waMsg({typeName:TYPES[S.type].n,route:q.route.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"'),pax:S.pax,comfort:q.comfort,car:q.car,when:S.when,price:q.request?"§":totalMsg(q.parts)}).split("\n");
    if(q.request) lines=lines.map(l=>l.includes("§")?X.onRequest:l);
    lines.splice(Math.max(1,lines.length-2),0,...extra); msg=lines.join("\n");
    const mad=(Math.round(q.price*EUR_RATE/10)*10).toLocaleString(LANG);
    title=T.result.title; priceLabel=q.request?"":T.result.yourFixedPrice;
    sub=q.request?X.requestNote:q.ret?X.returnSplit(fmt(q.one),fmt(q.back)):T.result.madSub(mad,q.comfort,q.cname,q.car);
    if(CUR==="MAD"&&!q.ret) sub=sub.replace(`${mad} MAD`,fmtE(q.price));
    if(S.stops.length&&isTransfer()) sub+=` · ${X.stopNote}`;
    rows=[[T.result.trip,q.route],...(S.stops.length&&isTransfer()?[[X.stops,S.stops.map(nameOf).join(", ")]]:[]),...(S.type==="tour"&&S.tourCustom&&S.note.trim()?[[X.wishes,esc(S.note.trim())]]:[]),...(q.request?[]:[[T.result.distance,q.tour?T.tours.sameDriver(S.days):`${q.km} km · ${q.dur}`]]),[T.result.travellers,S.pax],
      [X.luggage,`${S.bags}${S.child?" · "+X.childSeat:""}`],[T.result.when,S.when]];
    if(q.ret) rows.push([X.returnTrip,S.date2?fmtDate(S.date2):"✓"]);
    badges=[T.result.badgeDeposit,T.result.badgeCancel,T.result.badgeIncluded]; fine=T.result.finePrint;
    q.lead={trip:TYPES[S.type].n+(q.ret?` + ${X.returnTrip}`:""),route:q.route,km:q.km,travellers:S.pax,vehicle:q.car,comfort:q.comfort,
      when:S.when+(q.ret&&S.date2?` / ${X.returnDate}: ${fmtDate(S.date2)}`:""),...(q.request?{}:{priceEUR:q.price})};
    q.note=extra.map(x=>x.replace(/^• /,"")).join("\n");
  }
  const url=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  const el=document.createElement("section"); el.className="step res";
  el.innerHTML=`
    ${H(title)}
    <div class="price a"><div class="n">${priceLabel}</div><div class="v${q.request?" req":""}" id="pv">${q.request?X.onRequest:quiet?fmtParts(q.parts):fmt(0)}</div><div class="d">${sub}</div></div>
    <div class="foot a tf-cta">
      <a class="btn cu" id="wa" href="${url}" target="_blank" rel="noopener"><span class="shine"></span>
        <span class="lbl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="#121418"/><path fill="#c9803f" d="M17.2 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3 3 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3z"/></svg>${T.result.waBtn}</span></a>
      <p class="tf-rated"><span class="st" aria-hidden="true">★★★★★</span> ${X.rated}</p>
    </div>
    <dl class="summary a">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <div class="incl a">${badges.map(b=>`<span>${b}</span>`).join("")}</div>
    <div class="chat a">
      <div class="chat-h">
        <span class="av"><svg viewBox="10 30 360 180" aria-hidden="true"><path fill="#c9803f" d="M27 169 113 39h27l29 49 78-49h32l-58 91h-24l29-47-66 44-31-52-58 76z M252 129l29-46h64q13 0 19-12t-10-11h-64l13-21h75q36 0 20 31-14 34-59 34h-40l-16 25z M13 206q143-97 445-64-243-12-364 64z"/></svg></span>
        <span class="who"><b>Private Morocco Transfers</b><span class="num" dir="ltr">+212 760-426269</span></span>
        <span class="on">${T.result.onlineStatus}</span>
      </div>
      <div class="chat-b"><span class="cap">${T.result.msgAlreadyWritten}</span><div class="bubble" id="bub">${msg.replace(/</g,"&lt;")}<time>${new Date().toTimeString().slice(0,5)} ✓✓</time></div></div>
    </div>
    <div class="foot a">
      <details class="tf-mail"><summary><span class="cap">${T.result.preferEmail}</span> <b>${T.result.getQuoteInbox}</b></summary>
      <form class="mail" id="mailF" novalidate>
        <div class="mail-f">
          <label class="fld" for="mName"><span>${T.result.yourName}</span><input id="mName" name="name" autocomplete="name" placeholder="${T.result.namePlaceholder}"></label>
          <label class="fld" for="mEmail"><span>${T.result.email}</span><input id="mEmail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="${T.result.emailPlaceholder}" required></label>
        </div>
        <label class="chk" for="mOk"><input type="checkbox" id="mOk" name="consent"><span class="box" aria-hidden="true"></span><span>${T.result.consentText}</span></label>
        <button class="btn" id="mSend" type="submit">${T.result.emailBtn}</button>
        <p class="mail-msg" id="mMsg" role="status"></p>
      </form>
      </details>
      <p class="fine">${fine}</p>
      <button class="link" id="redo">${T.result.startAgain}</button></div>`;
  stage.appendChild(el); if(!quiet) enter(el);
  const pv=el.querySelector("#pv"), o={v:0};
  if(q.request){ if(G&&!quiet) G.fromTo(el.querySelector(".shine"),{xPercent:-110},{xPercent:110,duration:1,ease:"power2.inOut",delay:1.2}); }
  else if(G&&!quiet){ G.to(o,{v:q.price,duration:1.6,delay:.6,ease:"power3.out",onUpdate:()=>pv.textContent=fmt(o.v),onComplete:()=>pv.textContent=fmtParts(q.parts)});
    G.fromTo(el.querySelector("#bub"),{clipPath:"inset(0 0 100% 0)",y:12},{clipPath:"inset(0 0 0% 0)",y:0,duration:1,ease:"expo.out",delay:1.4});
    G.fromTo(el.querySelector(".shine"),{xPercent:-110},{xPercent:110,duration:1,ease:"power2.inOut",delay:2.2}); }
  else pv.textContent=fmtParts(q.parts);
  el.querySelector("#wa").addEventListener("click",()=>{track("quiz_whatsapp_click",{price:Math.round(q.price),trip:S.type});trackWhatsAppLead({label:"Trip Finder: WhatsApp",route:q.route,value:Math.round(q.price),currency:"EUR"});});
  bindMail(el,q);
  el.querySelector("#redo").onclick=()=>{back.textContent=T.back;idx=0;render(-1);};
}

/* ---------- pin header + trip bar on scroll ---------- */
(()=>{const app=$("#brief"), tb=$(".topbar"), pj=$("#proj"); let pinned=false, raf=0;
  const setH=()=>app.style.setProperty("--tbh",tb.offsetHeight+"px"); setH(); on(window,"resize",setH);
  const check=()=>{raf=0; const stacked=innerWidth<=1023;
    const y=stacked?(scrollY||document.documentElement.scrollTop):stage.scrollTop;
    const want=y>(stacked?innerHeight*.16:16);
    if(want===pinned) return; pinned=want; app.classList.toggle("pinned",pinned);
    if(stacked&&pj.classList.contains("has")&&G) G.fromTo(pj,{opacity:0},{opacity:1,duration:.4,ease:"power2.out"});};
  const req=()=>{if(!raf)raf=requestAnimationFrame(check);};
  on(window,"scroll",req,{passive:true}); on(stage,"scroll",req,{passive:true});
  on(app,"wheel",(e)=>{
    if(innerWidth>1023&&!e.target.closest("#stage")){
      stage.scrollTop+=e.deltaY;
    }
  },{passive:true});
})();

render(1);

return function destroy() {
  dead = true;
  timers.forEach(clearTimeout); timers.clear();
  observers.forEach(o => o.disconnect());
  listeners.forEach(([t, type, fn, o]) => t.removeEventListener(type, fn, o));
  gsap.killTweensOf(root.querySelectorAll("*"));
  if (W) W.dispose();
  stage.innerHTML = ""; PJ.innerHTML = "";
  root.classList.remove("showmode");
};
}

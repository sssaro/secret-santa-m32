const GAGES=["raconter sa pire présentation client","imiter un M32, la classe doit deviner qui","chanter le refrain de son choix","porter un toast en parlant comme une balise title"];
const M=$("#m"),G=Gateau($("#g"),false),CODE=location.hash.slice(1),att=ms=>new Promise(r=>setTimeout(r,ms));let phase="",tour=0,etat=null,vu={},mic=null,surEtat=()=>{};
const bt=(t,c,f,p=$(".actions"))=>{const b=document.createElement("button");b.type="button";b.className=c;b.textContent=t;b.onclick=f;p.append(b);return b};
function ecran(h,cl=""){document.body.className=cl;document.querySelectorAll(".bon,.pluie").forEach(e=>e.remove());$("#sec").innerHTML="";M.innerHTML=h+'<div class="actions"></div>'}
const lit=x=>{const[n,t]=String(x).split("|");return[+n,+t]};
(async function suit(){for(;;){try{const r=await delai(URL_API+"?fred=1&z="+Date.now());if(r.ok&&r.b){etat=r;let d=0;for(const k in r.b){const[n]=lit(r.b[k]);if(vu[k]!=null)d+=n>=vu[k]?n-vu[k]:n;else if(vu.pret)d+=Math.min(n,1);vu[k]=n}vu.pret=1;surEtat(d)}}catch(e){}await att(phase==="classe"?350:1400)}})();
const prets=()=>etat?Object.values(etat.b).filter(x=>etat.t-lit(x)[1]<15*6e4).length:0;
function bonhomme(){const i=new Image;i.src="../vote/img/bonhomme0.webp";i.alt="";i.className="bon";document.body.append(i)}
function cherche(){phase="cherche";ecran('<h1>Fred a disparu</h1><p class="q">C\'est son anniversaire et il s\'est caché dans le village, déguisé en bonhomme de neige. Le premier qui le trouve choisit son gage.</p><img class="qr" src="qr-village.png" alt="QR code du village">',"cherche cache");bonhomme();bt("Passer au gâteau","sec",gateau);
 if(CODE)bt("Recacher Fred","sec",async()=>{try{const r=await envoyer0({a:"cacher",code:CODE});if(r.ok)cherche()}catch(e){}},$("#sec"));let dit="";
 surEtat=()=>{const f=etat.f;if(!f.l.length)return;const c=f.l[0]+f.g;if(c===dit)return;dit=c;ecran(`<h1>${f.l[0]} a trouvé Fred !</h1><p class="q">${f.g>=0?"Le gage de Fred : "+GAGES[f.g]+".":f.l[0]+" est en train de choisir le gage. Courage, Fred."}</p>`,"cherche");bonhomme();bt("Amener le gâteau",f.g>=0?"cta":"sec",gateau)}}
const envoyer0=o=>delai(URL_API,{method:"POST",body:JSON.stringify({fred:1,...o})});
function gateau(){phase="prepare";tour++;G.tout();ecran('<h1>Sortez vos téléphones</h1><p class="q">Scannez, autorisez le micro, et attendez le signal. Chaque bougie soufflée sur un téléphone en éteint une ici.</p><img class="qr" src="qr-bougie.png" alt="QR code des bougies"><p class="q" id="np"></p>');
 const n=()=>{const e=$("#np");if(e)e.textContent=prets()?prets()+(prets()>1?" souffleurs prêts":" souffleur prêt"):""};n();surEtat=n;bt("Lancer le compte à rebours","cta",classe)}
async function ouvreMic(){if(mic)return true;try{mic=await Souffle((v,dt)=>{if(phase!=="fred"){return}G.vent+=(v-G.vent)*.5;if(v){ouvreMic.r=(ouvreMic.r||0)+dt*(.6+v);while(ouvreMic.r>.16){ouvreMic.r-=.16;moins()}}});return true}catch(e){return false}}
let finTour=()=>{};const moins=()=>{G.uneDeMoins();finTour()};
function secours(){const s=$("#sec");s.innerHTML="";bt("Éteindre une bougie","",moins,s);bt("Tout rallumer","",()=>G.tout(),s)}
async function classe(){phase="rebours";const t=++tour;ouvreMic();surEtat=()=>{};for(const n of[3,2,1]){ecran(`<span class="gros">${n}</span>`);await att(1000);if(t!==tour)return}
 phase="classe";ecran('<h1 id="t">Soufflez !</h1><p class="q" id="r"></p>');secours();let file=0,fini=false;
 const maj=()=>{const n=G.nb;$("#r")&&($("#r").textContent=n===1?"Plus qu'une bougie.":"Encore "+n+" bougies.")};maj();
 surEtat=d=>{file+=d};const iv=setInterval(()=>{if(t!==tour)return clearInterval(iv);if(file>0&&G.nb){file--;G.vent=.6;setTimeout(()=>{if(phase==="classe")G.vent=0},160);moins()}},170);
 finTour=async()=>{maj();if(G.nb||fini)return;fini=true;clearInterval(iv);surEtat=()=>{};phase="piege";ecran('<h1>Bravo les M32</h1><p class="q">Toutes les bougies sont éteintes. Du premier coup. Trop facile.</p>',"noir");await att(4200);if(t!==tour)return;G.tout();ecran('<h1>Bien essayé</h1><p class="q">C\'est l\'anniversaire de qui, au juste ? Fred, approche-toi de l\'ordinateur.</p>');bt("Fred est prêt","cta",fred)}}
async function fred(){const t=++tour;const ok=await ouvreMic();G.tout();for(const n of[3,2,1]){ecran(`<span class="gros">${n}</span>`);await att(1000);if(t!==tour)return}
 phase="fred";ecran(`<h1>À toi, Fred</h1><p class="q">${ok?"Souffle tout près de l'ordinateur. Plus fort que ça.":"Le micro est coupé : Fred souffle, et quelqu'un appuie sur la barre d'espace."}</p>`);secours();let fini=false;
 finTour=async()=>{if(G.nb||fini)return;fini=true;phase="fin";G.vent=0;mic?.stop();mic=null;ecran("","noir");await att(1700);if(t===tour)fete()}}
function fete(){G.tout();ecran('<h1>Joyeux anniversaire</h1><span class="gros" style="font-size:clamp(90px,15.5vw,300px);margin:1vh 0 4vh">Fred</span>');bt("Recommencer","",()=>{cherche()},$("#sec"));
 if(!CALME)for(let i=0;i<34;i++){const p=new Image;p.src="../vote/img/cadeau"+i%4+".webp";p.alt="";p.className="pluie";p.style.cssText=`left:${Math.random()*96}vw;--r:${Math.random()*500-250}deg;animation-duration:${3+Math.random()*3}s;animation-delay:${Math.random()*8}s`;document.body.append(p)}}
addEventListener("keydown",e=>{if(e.code==="Space"&&(phase==="fred"||phase==="classe")){e.preventDefault();moins()}});
window.__G=G;window.__p=()=>phase;cherche();

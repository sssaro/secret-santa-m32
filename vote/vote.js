const K="m32vote",M=$("#m");let mem={};
try{mem=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
const garde=()=>{try{localStorage.setItem(K,JSON.stringify(mem))}catch(e){}};
if(!mem.lid){mem.lid=Math.random().toString(36).slice(2)+Date.now().toString(36);garde()}
let etat,qui=mem.qui||"",noel="",grinch="",tic=[];
const ordre=[...NOMS].map(n=>[Math.random(),n]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const TIMO="Timothée";
const DIT={deja:()=>qui+" a déjà voté. Si ce n'est pas toi, préviens Sara.",appareil:()=>"Ce téléphone a déjà servi à voter. Un téléphone, un vote.",saisie:()=>"Il manque un choix. Recommence ta tournée."};
function scene(cl,h,noir){tic.forEach(clearInterval);tic=[];document.body.className=cl+(noir?" noir":"");M.innerHTML=h;const t=M.querySelector("h1");if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
function erreur(t){$("#err")?.remove();const e=document.createElement("p");e.id="err";e.setAttribute("role","alert");e.textContent=t;(M.querySelector(".texte,.feuille")||M).append(e)}
const decor='<img class="deco" src="img/chalet0.webp" alt="" style="left:4%;bottom:17vh;height:11vh"><img class="deco" src="img/pin.webp" alt="" style="left:26%;bottom:20vh;height:14vh"><img class="deco" src="img/chalet3.webp" alt="" style="right:27%;bottom:20vh;height:9vh"><img class="deco" src="img/pin.webp" alt="" style="right:6%;bottom:17vh;height:15vh"><div class="colline"></div>';
const clic=(s,f)=>{M.querySelector(s).onclick=f};

function accueil(){scene("duo",`<div class="texte"><h1>Deux trophées à remettre</h1><p class="q">Ce soir, deux M32 repartent avec un trophée. C'est toi qui choisis, et ça reste secret.</p><button class="cta" type="button">Entrer dans le village</button></div>${decor}<img class="heros g" src="img/bonhomme0.webp" alt=""><img class="heros d" src="img/bonhomme1.webp" alt="">`);clic(".cta",boules)}

function boules(){const B=[["boule0",0],["boule1",1],["boule4",0],["boule2",1]];
 scene("",`<div class="defile"><div class="texte"><h1 class="moyen">Décroche ta boule</h1><p class="q" style="margin-bottom:6px">Une boule par personne, un seul vote.</p></div><ul class="sapin">${NOMS.map((n,i)=>{const b=B[(i*3+(i/3|0))%4],v=etat.votants.includes(n);return `<li><button type="button" class="boule${b[1]?" clair":""}" ${v?"disabled":""} data-n="${n}" style="background-image:url(img/${b[0]}.webp);animation-delay:-${(i*.7)%4}s"><span>${n}${v?"<small>a voté</small>":""}</span></button></li>`}).join("")}</ul></div>`);
 M.querySelectorAll(".boule").forEach(b=>b.onclick=async()=>{qui=b.dataset.n;b.classList.add("prise");await dodo(620);acteNoel()})}

function acteNoel(){scene("acte",`<div class="texte"><h1>Le Père Noël des M32</h1><p class="q">${qui}, pense à la personne qui te sauve la mise : le cours envoyé à minuit, le café quand t'es à sec, le coup de main la veille du rendu.</p><button class="cta" type="button">Commencer ma tournée</button></div>${decor}<img class="heros" src="img/bonhomme0.webp" alt="">`);clic(".cta",()=>rue("noel"))}
function acteGrinch(){scene("acte","");document.body.classList.add("noir");scene("acte",`<div class="texte"><h1>Le Grinch des M32</h1><p class="q">La nuit tombe. Qui râle le plus, mais qu'on adore quand même ? Le rendu, le train, la pluie, le prof : tout y passe.</p><button class="cta" type="button">Aller éteindre une maison</button></div>${decor}<img class="heros" src="img/bonhomme1.webp" alt="">`,1);clic(".cta",()=>rue("grinch"))}

function rue(k){const G=k==="grinch",L0=ordre.filter(n=>n!==qui),L=[...L0.slice(0,3),TIMO,...L0.slice(3)],fl=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
 scene("",`<div class="rueScene"><div class="texte"><h1 class="moyen">${G?"Chez qui tu éteins Noël ?":"Chez qui tu déposes ton cadeau ?"}</h1><p class="q">Glisse de maison en maison.</p></div>
 <div class="route">${G?"":'<img class="don" src="img/cadeau0.webp" alt="">'}<button class="pas av" type="button" aria-label="Maison précédente">${fl("M15 5l-7 7 7 7")}</button><ul class="rue" tabindex="0" aria-label="Les maisons du village">${L.map(n=>`<li class="maison${n===TIMO?" vide":""}" data-n="${n}"><img src="img/${chalet(n)[0]}.webp" alt="Maison de ${n}" draggable="false"></li>`).join("")}</ul><button class="pas ap" type="button" aria-label="Maison suivante">${fl("M9 5l7 7-7 7")}</button></div>
 <div class="sol"><div id="fiche" aria-live="polite"></div><button class="cta" type="button">${G?"J'éteins ici":"Je le dépose ici"}</button><br><button class="lien" type="button">Voir tous les prénoms</button></div></div>`,G);
 const R=$(".rue"),H=[...R.children],don=$(".don");let i=-1,fini=false;
 const milieu=j=>H[j].offsetLeft+H[j].offsetWidth/2-R.clientWidth/2;
 const pose=j=>{if(j===i)return;i=j;const bt=$(".sol .cta");if(bt.dataset.blague){delete bt.dataset.blague;bt.textContent=G?"J'éteins ici":"Je le dépose ici"}H.forEach((h,x)=>h.classList.toggle("ici",x===j));const n=L[j];$("#fiche").innerHTML=`<div class="change"><b>${n}</b><p>${PHRASE[n]}</p></div>`;if(don)don.style.marginLeft=`calc(var(--w)*${chalet(n)[1]-.5})`};
 const va=(j,vite)=>{if(fini)return;j=Math.max(0,Math.min(L.length-1,j));R.scrollTo({left:milieu(j),behavior:vite||CALME?"instant":"smooth"});if(vite)pose(j)};
 R.onscroll=()=>{if(fini)return;let m=0,d=1e9;H.forEach((h,j)=>{const e=Math.abs(milieu(j)-R.scrollLeft);if(e<d){d=e;m=j}});pose(m)};
 H.forEach((h,j)=>h.onclick=()=>va(j));$(".av").onclick=()=>va(i-1);$(".ap").onclick=()=>va(i+1);
 R.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();va(i+d)}};
 const blague=async()=>{fini=true;const b=$(".sol .cta");b.disabled=true;R.style.overflow="hidden";R.scrollLeft=milieu(i);const h=H[i];
  if(G){for(const[c,t]of[[1,110],[0,110],[1,110],[0,200]]){h.classList.toggle("sursaut",!!c);await dodo(t)}}
  else{don.classList.add("renvoi");navigator.vibrate?.([30,60,30]);await dodo(1150);don.classList.remove("renvoi")}
  $("#fiche").innerHTML=`<div class="change"><b>${G?"Déjà éteint":"Retour à l'envoyeur"}</b><p>${G?"Timothée est parti. On l'a remarqué en recevant la facture d'électricité.":"Même le cadeau n'a pas voulu rester chez Timothée."}</p></div>`;
  b.disabled=false;b.textContent="Choisir quelqu'un d'autre";R.style.overflow="";fini=false;b.dataset.blague=1};
 const dep=L.indexOf(G?grinch:noel);va(dep<0?1:dep,1);
 $(".lien").onclick=()=>{const t=document.createElement("div");t.className="tous";t.setAttribute("role","dialog");t.setAttribute("aria-label","Tous les prénoms");t.innerHTML=`<button class="lien" type="button">Revenir à la rue</button><ul>${[...NOMS,TIMO].filter(n=>n!==qui).sort((a,b)=>a.localeCompare(b,"fr")).map(n=>`<li><button type="button">${n}</button></li>`).join("")}</ul>`;document.body.append(t);const f=()=>t.remove();t.onclick=e=>{const b=e.target.closest("button");if(!b)return;f();if(b.closest("li"))va(L.indexOf(b.textContent),1);$(".sol .cta")?.focus({preventScroll:true})};t.onkeydown=e=>e.key==="Escape"&&f();t.querySelector("button").focus({preventScroll:true})};
 $(".sol .cta").onclick=async e=>{if(e.currentTarget.dataset.blague)return va(i+1);if(fini)return;const n=L[i];if(n===TIMO)return blague();fini=true;R.style.overflow="hidden";R.scrollLeft=milieu(i);
  if(G){grinch=n;const h=H[i];for(const[c,t]of[[1,90],[0,120],[1,70],[0,160],[1,900]]){h.classList.toggle("eteint",!!c);await dodo(t)}bulletin()}
  else{noel=n;don.classList.add("tombe");await dodo(560);H[i].classList.add("recu");navigator.vibrate?.(30);await dodo(1000);acteGrinch()}}}

function bulletin(){scene("",`<div class="urne"><div class="feuille"><h1>Bulletin de ${qui}</h1><p>Mon Père Noël</p><b>${noel}</b><p>Mon Grinch</p><b class="gr">${grinch}</b><button class="sceau" type="button" aria-label="Maintenir appuyé pour sceller ton vote"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="61"/><circle class="tour" pathLength="100" cx="66" cy="66" r="61"/></svg></button><p class="aide">Garde le doigt sur le sceau pour voter</p><p class="aide" style="font-weight:500">Une fois scellé, impossible de changer.</p><button class="lien" type="button">Refaire ma tournée</button></div></div>`);
 const s=$(".sceau"),f=$(".feuille");let t,envoi=false;
 const tient=()=>{if(envoi||t)return;s.classList.add("tient");t=setTimeout(scelle,1000)},lache=()=>{if(envoi)return;clearTimeout(t);t=0;s.classList.remove("tient")};
 s.onpointerdown=e=>{s.setPointerCapture?.(e.pointerId);tient()};s.onpointerup=s.onpointercancel=lache;s.oncontextmenu=e=>e.preventDefault();
 s.onkeydown=e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();tient()}};s.onkeyup=s.onblur=lache;
 clic(".lien",()=>{if(!envoi)acteNoel()});
 async function scelle(){envoi=true;navigator.vibrate?.(60);$("#err")?.remove();$(".aide").textContent="Ton bulletin part au village...";$(".lien").hidden=true;
  try{const r=await envoyer({a:"voter",qui,noel,grinch,lid:mem.lid});
   if(r.ok){etat=r;mem.qui=qui;garde();f.classList.add("part");await dodo(950);return fin()}
   if(r.code==="clos")return clos();
   if(r.code==="deja"){try{etat=await lireVote()}catch(x){}boules();return erreur(DIT.deja())}
   erreur((DIT[r.code]||(()=>"Ton vote n'est pas passé. Réessaie."))())}
  catch(x){erreur("La connexion a coupé. Garde le doigt sur le sceau pour réessayer.")}
  envoi=false;lache();$(".aide").textContent="Garde le doigt sur le sceau pour voter";$(".lien").hidden=false}}

function fin(){scene("fin",`<div class="texte"><h1 class="moyen">C'est scellé, ${qui}</h1><p class="q">Ta maison est allumée. Les deux noms tombent ce soir pendant la raclette. D'ici là, tu n'as rien vu.</p><p>Fermeture des votes dans</p><p id="cpt" aria-live="off"></p></div><ul class="hameau"></ul>`,1);
 const dessine=()=>{$(".hameau").innerHTML=NOMS.map(n=>`<li class="${etat.votants.includes(n)?"la":""}"><img src="img/${chalet(n)[0]}.webp" alt="">${n}</li>`).join("")};
 const cpt=()=>{const r=Math.max(0,etat.fin-Date.now())/1e3|0;if(!r)return clos();const p=x=>String(x).padStart(2,"0");$("#cpt").textContent=`${r/3600|0} h ${p((r%3600)/60|0)} min ${p(r%60)}`};
 dessine();cpt();if(document.body.classList.contains("fin"))tic=[setInterval(cpt,1000),setInterval(async()=>{try{const r=await lireVote();if(r.ok&&r.votants&&$(".hameau")){etat=r;r.ouvert?dessine():clos()}}catch(e){}},30000)]}
function clos(){scene("",`<div class="texte"><h1>Les votes sont fermés</h1><p class="q">Les deux noms tombent ce soir, pendant la raclette.</p></div>${decor}`,1)}
async function debut(){try{etat=await lireVote();if(!etat.ok||!etat.votants)throw 0}catch(e){scene("",`<div class="texte"><h1 class="moyen">Le village est coupé du monde</h1><p class="q">Vérifie ta connexion, puis réessaie.</p><button class="cta" type="button">Réessayer</button></div>`);clic(".cta",debut);return}
 if(!etat.ouvert)return clos();if(mem.qui&&!etat.votants.includes(mem.qui)){delete mem.qui;garde();qui=""}mem.qui?fin():accueil()}
["bonhomme0","bonhomme1","chalet0","chalet2","chalet3","cadeau0","sceau"].forEach(n=>{new Image().src="img/"+n+".webp"});new Image().src="img/papier.jpg";
debut();

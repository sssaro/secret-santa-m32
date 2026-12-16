const M=$("#m"),code=location.hash.slice(1);let etat,res,t0;
const dors=ms=>new Promise(r=>setTimeout(r,ms));
function ecran(h,noir){clearInterval(t0);document.body.classList.toggle("noir",!!noir);document.querySelectorAll(".bon,.pluie,#traineau").forEach(e=>e.remove());M.innerHTML=h;scrollTo(0,0)}
const erreur=t=>{let e=$("#err");if(!e){e=document.createElement("p");e.id="err";e.setAttribute("role","alert");M.append(e)}e.textContent=t};
async function agir(o){try{const r=await envoyer({...o,code});if(r.ok){etat=r;return r}erreur(r.code==="refus"?"Le lien n'est pas complet : il manque le code à la fin.":"Ça n'a pas marché. Réessaie.")}catch(e){erreur("Pas de connexion. Réessaie.")}}
function regie(){const n=etat.votants.length,reste=NOMS.filter(x=>!etat.votants.includes(x));
 ecran(`<h1>${etat.ouvert?n+" votes sur "+NOMS.length:"Les votes sont fermés"}</h1><p class="q">${etat.ouvert?"Fermeture à "+heure(etat.fin)+". "+(reste.length?"Il manque "+reste.join(", ")+".":"Tout le monde a voté."):n+" votes sur "+NOMS.length+". Quand tout le monde est prêt, on y va."}</p><div class="actions"></div>`);
 const A=$(".actions"),b=(t,c,f)=>{const x=document.createElement("button");x.type="button";x.className=c;x.textContent=t;x.onclick=async()=>{x.disabled=true;await f();x.disabled=false};A.append(x)};
 const plus=()=>agir({a:"fin",fin:Math.max(Date.now(),etat.fin)+9e5}).then(r=>r&&regie());
 if(etat.ouvert){b("Fermer le vote","cta",()=>agir({a:"fin",fin:Date.now()-1000}).then(r=>r&&regie()));b("Laisser 15 minutes de plus","sec",plus);
  t0=setInterval(async()=>{try{const r=await lireVote();if(r.ok&&r.votants){etat=r;regie()}}catch(e){}},20000)}
 else{if(n)b("Lancer la remise","cta",async()=>{const r=await agir({a:"resultat"});if(r&&r.res){res=r.res;suspense("grinch")}});b("Rouvrir 15 minutes","sec",plus)}}
const T={grinch:{h:"Le Grinch des M32",q:"Dix-huit maisons allumées. À la fin, il n'en reste qu'une.",i:"bonhomme1",s:"On rallume Noël"},noel:{h:"Le Père Noël des M32",q:"Un cadeau, dix-huit cheminées. Une seule est la bonne.",i:"bonhomme0"}};
async function suspense(k){const d=T[k];ecran(`<h1>${d.h}</h1><p class="q">${d.q}</p><div class="actions"><button class="cta" type="button">Et c'est...</button></div>`,k==="grinch");
 $(".cta").onclick=()=>tirage(k)}
/* Grinch : les maisons s'éteignent une à une. Père Noël : le cadeau passe de toit en toit. L'ordre est tiré au hasard, il ne dit rien des votes. */
async function tirage(k){const G=k==="grinch",w=res[k];ecran(`<h1 style="font-size:clamp(24px,3.6vw,58px)">${G?"La dernière maison allumée":"Le cadeau cherche sa cheminée"}</h1><ul class="place">${NOMS.map(n=>`<li data-n="${n}"><img src="img/${chalet(n)[0]}.webp" alt="">${n}</li>`).join("")}</ul>`,1);
 const li=n=>$(`.place li[data-n="${n}"]`),mel=NOMS.filter(n=>n!==w).sort(()=>Math.random()-.5);await dors(1600);
 if(G){for(let i=0;i<mel.length;i++){li(mel[i]).classList.add("off");await dors(i<10?330:i<14?750:1300)}}
 else{const c=new Image;c.src="img/cadeau0.webp";c.alt="";c.id="traineau";document.body.append(c);c.className="pluieX";
  const va=(n,bas)=>{const im=li(n).firstChild.getBoundingClientRect(),l=c.offsetWidth;c.style.transform=`translate(${im.left+im.width*chalet(n)[1]-l/2}px,${im.top-(bas?l*.2:l*1.02)}px) scale(${bas?.1:1})`};
  const tour=[...mel.slice(0,13),w,mel[14],mel[15],w];for(let i=0;i<tour.length;i++){va(tour[i]);await dors(i<9?340:i<14?620:1250)}va(w,1);await dors(320);c.remove();mel.forEach(n=>li(n).classList.add("off"))}
 li(w).classList.add("elu");await dors(1900);gagnant(k)}
function gagnant(k){const d=T[k];ecran(`<h1 style="font-size:clamp(22px,3vw,46px);margin-bottom:18px">${d.h}</h1><p class="nom">${res[k]}</p><div class="actions"></div>`,k==="grinch");
 const im=new Image;im.src="img/"+d.i+".webp";im.alt="";im.className="bon";document.body.append(im);
 if(k==="grinch"){const b=document.createElement("button");b.className="cta";b.type="button";b.textContent=d.s;b.onclick=()=>suspense("noel");$(".actions").append(b)}
 else if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<26;i++){const p=new Image;p.src="img/cadeau"+i%4+".webp";p.alt="";p.className="pluie";p.style.cssText=`left:${Math.random()*96}vw;--r:${Math.random()*500-250}deg;animation-duration:${3+Math.random()*3}s;animation-delay:${Math.random()*5}s`;document.body.append(p)}}
(async()=>{ecran("<h1>La remise des trophées</h1><p class=q>On compte les bulletins.</p>");if(await agir({a:"etat"}))regie()})();

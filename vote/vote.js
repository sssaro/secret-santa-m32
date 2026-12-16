const K="m32vote",M=$("#m");
let mem={};try{mem=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
if(!mem.lid){mem.lid=Math.random().toString(36).slice(2)+Date.now().toString(36);garde()}
function garde(){try{localStorage.setItem(K,JSON.stringify(mem))}catch(e){}}
let etat,qui=mem.qui||"",noel="",grinch="";
const DIT={deja:()=>qui+" a déjà voté. Si ce n'est pas toi, préviens Sara.",appareil:()=>"Ce téléphone a déjà servi à voter pour quelqu'un d'autre. Un téléphone, un vote.",clos:()=>"Trop tard, le vote vient de fermer.",saisie:()=>"Il manque un choix. Recommence depuis le début."};
function ecran(h,noir){document.body.classList.toggle("noir",!!noir);M.innerHTML=h;scrollTo(0,0)}
function erreur(t){let e=$("#err");if(!e){e=document.createElement("p");e.id="err";e.setAttribute("role","alert");M.append(e)}e.textContent=t;e.scrollIntoView({block:"nearest"})}
function liste(L,choisi,f,faits=[]){const u=document.createElement("ul");u.className="noms";L.forEach(n=>{const li=document.createElement("li"),b=document.createElement("button");b.type="button";b.textContent=n;if(n===choisi)b.className="ok";if(faits.includes(n)){b.disabled=true;b.innerHTML=n+" <small>a voté</small>"}b.onclick=()=>f(n);li.append(b);u.append(li)});M.append(u)}
function lien(t,f){const b=document.createElement("button");b.type="button";b.className="retour";b.textContent=t;b.onclick=f;M.append(b)}
function accueil(){ecran(`<h1>Deux trophées à remettre ce soir</h1><p class="q">Tu votes deux fois, ça prend 20 secondes. Vote secret, un seul essai, fermeture à ${heure(etat.fin)}. Tu es qui ?</p>`);
 liste(NOMS,"",n=>{qui=n;pNoel()},etat.votants);if(etat.votants.length)M.insertAdjacentHTML("beforeend",`<p class="q">Ton prénom est déjà pris et ce n'est pas toi ? Préviens Sara.</p>`)}
function pNoel(){ecran(`<h1>Le Père Noël des M32</h1><p class="q">Qui est toujours là pour sauver les autres ? Un cours, un café, un coup de main.</p>`);liste(NOMS.filter(n=>n!==qui),noel,n=>{noel=n;pGrinch()});lien("Je ne suis pas "+qui,accueil)}
function pGrinch(){ecran(`<h1>Le Grinch des M32</h1><p class="q">Qui râle le plus, mais qu'on adore quand même ?</p>`,1);liste(NOMS.filter(n=>n!==qui),grinch,n=>{grinch=n;bilan()});lien("Revenir au Père Noël",pNoel)}
function bilan(){ecran(`<h1>C'est ton dernier mot, ${qui} ?</h1><div class="choix"><p>Ton Père Noël</p><b>${noel}</b><p>Ton Grinch</p><b>${grinch}</b><p>Une fois voté, impossible de changer.</p></div><button class="cta" id="ok" type="button">Je vote</button>`);
 $("#ok").onclick=async e=>{const b=e.target;b.disabled=true;b.textContent="On glisse ton bulletin...";
  try{const r=await envoyer({a:"voter",qui,noel,grinch,lid:mem.lid});if(r.ok){etat=r;mem.qui=qui;garde();return fait()}if(r.code==="clos")return clos();if(r.code==="deja"){try{etat=await lireVote()}catch(x){}accueil();return erreur(DIT.deja())}erreur((DIT[r.code]||(()=>"Ton vote n'est pas passé. Réessaie."))())}catch(x){erreur("Ton vote n'est pas passé, la connexion a coupé. Réessaie.")}
  b.disabled=false;b.textContent="Je vote"};
 M.append(document.createElement("br"));lien("Changer mes choix",pNoel)}
function fait(){ecran(`<h1>A voté !</h1><p class="q">Merci ${qui}. Les deux noms tombent ce soir, pendant la raclette. D'ici là, tu n'as rien vu, tu n'as rien dit.</p>`)}
function clos(){ecran(`<h1>Le vote est fermé</h1><p class="q">Les deux noms tombent ce soir, pendant la raclette.</p>`,1)}
async function debut(){try{etat=await lireVote();if(!etat.ok||!etat.votants)throw 0}catch(e){ecran(`<h1>L'urne est coincée</h1><p class="q">Vérifie ta connexion, puis réessaie.</p>`);lien("Réessayer",debut);return}
 if(!etat.ouvert)return clos();if(mem.qui&&!etat.votants.includes(mem.qui)){delete mem.qui;garde();qui=""}
 mem.qui?fait():accueil()}
debut();

let mem={};try{mem=JSON.parse(localStorage.getItem("m32fred"))||{}}catch(e){}let vote={};try{vote=JSON.parse(localStorage.getItem("m32vote"))||{}}catch(e){}
const iN=NOMS.indexOf(vote.qui);if(mem.s==null)mem.s=iN>=0?iN:20+Math.floor(Math.random()*200);mem.n=mem.n||0;
const garde=()=>{try{localStorage.setItem("m32fred",JSON.stringify(mem))}catch(e){}};garde();
const poste=async o=>{for(let i=0;i<3;i++){try{const r=await delai(URL_API,{method:"POST",body:JSON.stringify({fred:1,...o})});if(r.ok)return r}catch(e){}await dodo(700)}};
const G=Gateau($("#g"),true),dit=(h,q)=>{$("#h").textContent=h;$("#q").textContent=q};let vie=1,pret=false,tap=false,mic;
const APRES=["Elle s'est rallumée. Recommence.","Encore ? Elle est têtue, cette bougie.","Souffle mieux que ça.","Elle te regarde dans les yeux.","Fred ferait mieux."];
function perd(d){if(!pret)return;vie-=d;if(vie<=0)eteinte()}
async function eteinte(){pret=false;vie=1;G.vent=0;G.eteindre(0);document.body.classList.add("noir");navigator.vibrate?.([40,40,90]);mem.n++;garde();poste({a:"souffle",s:mem.s,n:mem.n});dit("Éteinte !","Regarde le grand écran, tu viens d'en faire tomber une.");
 await new Promise(r=>setTimeout(r,2600));G.allumer(0);document.body.classList.remove("noir");dit("Souffle !",APRES[(mem.n-1)%APRES.length]);pret=true}
const modeTap=()=>{tap=true;$("#zone").hidden=false;dit("Tape sur la bougie","Pas de micro, pas grave. Attends le signal sur le grand écran, puis tape le plus vite possible.");pret=true};
$("#zone").onclick=()=>{G.vent=.7;setTimeout(()=>G.vent=0,130);perd(.09)};
$("#go").onclick=async()=>{$("#go").hidden=true;poste({a:"souffle",s:mem.s,n:mem.n});
 try{mic=await Souffle((v,dt)=>{if(!tap)G.vent+=((pret?v:0)-G.vent)*.5;if(v)perd(dt*(.55+v*.9))});dit("Souffle !","Attends le signal sur le grand écran, puis souffle tout près du micro, en bas du téléphone.");pret=true}catch(e){modeTap()}
 try{await navigator.wakeLock?.request("screen")}catch(e){}};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&mic&&!tap){mic.stop();mic=null;pret=false;dit("Te revoilà","Ta bougie t'attendait.");$("#go").textContent="Reprendre";$("#go").hidden=false}});

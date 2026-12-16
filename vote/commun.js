const API="https://script.google.com/macros/s/AKfycbwy9Did1_0j8fOX7aYkMSCwAME8IUDXSZ6BX6zMs0hyPx0mdOw9mHtOo_DZ6EQTUwr1bg/exec";
const URL_API=(["localhost","127.0.0.1"].includes(location.hostname))?"/api":API;
const NOMS=["Achraf","Arthur","Caroline","Cyrielle","Driss","Erick","Fatma","François","Ilian","Jade","Léo","Margot","Mathias","Maxime","Quentin","Romy","Sara","Ulysse"];
const $=s=>document.querySelector(s);
async function delai(u,o){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{...o,signal:c.signal});return await r.json()}finally{clearTimeout(t)}}
const lireVote=()=>delai(URL_API+"?vote=1&z="+Date.now());
const envoyer=o=>delai(URL_API,{method:"POST",body:JSON.stringify({vote:1,...o})});
const heure=t=>{const d=new Date(t),m=d.getMinutes();return d.getHours()+" h"+(m?" "+String(m).padStart(2,"0"):"")};
let neigeForce=1;
(()=>{const c=$("#neige"),x=c.getContext("2d");let W,H,F=[];
 const t=()=>{const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);F=Array.from({length:Math.min(150,W*H/6500)},()=>({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.4,v:.25+Math.random()*.7,p:Math.random()*6}))};
 const d=()=>{x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.75)";F.forEach(f=>{x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill();f.y+=f.v*neigeForce;f.p+=.01;f.x+=Math.sin(f.p)*.3;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}})};
 addEventListener("resize",t);t();d();if(!matchMedia("(prefers-reduced-motion:reduce)").matches)(function b(){d();requestAnimationFrame(b)})()})();
const PHRASE={Achraf:"Il connaît toutes les boissons énergisantes du marché.",Arthur:"Couché à 4 h, debout pour le cours, et 17 au partiel.",Caroline:"Son groupe sanguin : porto.",Cyrielle:"Elle t'a clashé avant que tu aies fini ta phrase.",Driss:"Un problème ? Il code un logiciel. Deux problèmes ? Il achète un gadget.",Erick:"Son petit-déj a trois angles. Un sandwich triangle, à 7 h.",Fatma:"Elle connaît ton avenir. Demande-lui qui va gagner.",François:"Son humour est si noir qu'il faut une lampe torche.",Ilian:"Pour lui, une date de péremption, c'est une promo.",Jade:"Tu lui demandes l'heure, elle te fait une landing page.",Léo:"Chez lui, « fils de pute », c'est une virgule.",Margot:"Sa voix porte tellement que le micro a demandé sa démission.",Mathias:"Il fait des pauses pour se reposer de ses pauses.",Maxime:"Le matin, il soulève de la fonte. Toi, tu soulèves ta couette.",Quentin:"Ses boucles ont une meilleure routine que toi.",Romy:"Tu l'as vue en cours cette semaine ? Non ? Normal.",Sara:"Elle a fixé la fin du vote à 19 h 10. Elle arrivera à 19 h 30.",Ulysse:"Il parle peu, mais il souffle beaucoup. Dans un saxophone."};
const CHALETS=[["chalet0",.57],["chalet2",.69],["chalet3",.57]];
PHRASE["Timothée"]="Maison à louer depuis son départ. Zéro visite.";
const chalet=n=>CHALETS[Math.max(0,NOMS.indexOf(n))%3];
const CALME=matchMedia("(prefers-reduced-motion:reduce)").matches;
const dodo=ms=>new Promise(r=>setTimeout(r,CALME?Math.min(ms,150):ms));

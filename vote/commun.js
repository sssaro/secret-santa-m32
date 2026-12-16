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

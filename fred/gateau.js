/* Gâteau 3D dans le style du village : formes simples, boules de Noël, vraies flammes. */
function Gateau(cv,solo){
 const T=THREE,S=new T.Scene(),cam=new T.PerspectiveCamera(solo?30:32,1,.1,60),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const M=(c,r=.5,o={})=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:r,...o}),G=new T.Group();S.add(G);
 const hemi=new T.HemisphereLight(0xc9c4ff,0x6a5fb0,.75);S.add(hemi);
 const sol=new T.DirectionalLight(0xffffff,.95);sol.position.set(-4,8,6);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-5,right:5,top:5,bottom:-5});sol.shadow.radius=5;S.add(sol);
 const feu=[[0,3.6,1.6],[-1.8,2.6,1.6],[1.8,2.6,1.6]].map(p=>{const l=new T.PointLight(0xffa550,0,9,1.6);l.position.set(...p);G.add(l);return l});
 const pose=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;G.add(o);return o};
 /* un étage : biscuit arrondi + glaçage qui coule */
 function etage(r,h,y,c,gl,seed){const b=.12,P=[[0,0],[r-b,0]];for(let i=0;i<=6;i++)P.push([r-b+Math.sin(i/6*Math.PI/2)*b,b-Math.cos(i/6*Math.PI/2)*b]);P.push([r,h]);P.push([0,h]);pose(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),96),c,0,y);
  const e=.085,Q=[[0,h+e]];for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;Q.push([r-.1+Math.sin(a)*(.1+e),h-.1+Math.cos(a)*(.1+e)])}for(let i=1;i<=10;i++)Q.push([r+e*(i>8?(10.6-i)/2.6:1),h-.1-i*.055]);
  const g=new T.LatheGeometry(Q.map(p=>new T.Vector2(...p)),180),A=g.attributes.position;
  for(let i=0;i<A.count;i++){const py=A.getY(i);if(py<h-.12){const a=Math.atan2(A.getZ(i),A.getX(i)),k=Math.pow(.5+.5*Math.sin(a*9+seed),2)*.75+.3*(.5+.5*Math.sin(a*5+seed*2.3));A.setY(i,h-.12-(h-.12-py)*(.35+k*1.25))}}
  g.computeVertexNormals();gl.side=T.DoubleSide;pose(g,gl,0,y)}
 const rose=M("#f7a9bb",.62),creme=M("#fffaf6",.34),bleu=M("#8f93f2",.6),boules=["#ff3e58","#7672ff","#ffffff","#ff9fd0"].map(c=>M(c,.16)),or=M("#e9b84c",.28,{metalness:.8});
 const B=[];
 const gc=document.createElement("canvas");gc.width=64;gc.height=128;{const x=gc.getContext("2d"),g=x.createRadialGradient(32,88,2,32,78,48);g.addColorStop(0,"#fff");g.addColorStop(.28,"#fff3b8");g.addColorStop(.55,"#ffac38");g.addColorStop(.85,"rgba(255,90,20,.35)");g.addColorStop(1,"rgba(255,60,0,0)");x.fillStyle=g;x.beginPath();x.moveTo(32,2);x.bezierCurveTo(40,40,60,62,56,92);x.bezierCurveTo(53,118,42,126,32,126);x.bezierCurveTo(22,126,11,118,8,92);x.bezierCurveTo(4,62,24,40,32,2);x.fill()}
 const hc=document.createElement("canvas");hc.width=hc.height=128;{const x=hc.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,200,110,.75)");g.addColorStop(.35,"rgba(255,160,70,.22)");g.addColorStop(1,"rgba(255,140,60,0)");x.fillStyle=g;x.fillRect(0,0,128,128)}
 const fc=document.createElement("canvas");fc.width=fc.height=64;{const x=fc.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(225,225,245,.5)");g.addColorStop(1,"rgba(225,225,245,0)");x.fillStyle=g;x.fillRect(0,0,64,64)}
 const tF=new T.CanvasTexture(gc),tH=new T.CanvasTexture(hc),tS=new T.CanvasTexture(fc);
 const raye=c=>{const k=document.createElement("canvas");k.width=64;k.height=64;const x=k.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,64,64);x.strokeStyle=c;x.lineWidth=17;for(let i=-64;i<128;i+=32*2){x.beginPath();x.moveTo(i-32,96);x.lineTo(i+96,-32);x.stroke()}const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,3);t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,roughness:.4})},cires=["#c8102e","#5a55e0","#f0709a"].map(raye);
 function bougie(x,y,z,k,e=1){const h=.62*e;pose(new T.CylinderGeometry(.062*e,.062*e,h,20),cires[k%3],x,y+h/2,z);pose(new T.CylinderGeometry(.009*e,.009*e,.09*e,6),M("#2a2233",.9),x,y+h+.04*e,z);
  const f=new T.Sprite(new T.SpriteMaterial({map:tF,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})),a=new T.Sprite(new T.SpriteMaterial({map:tH,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));
  f.center.set(.5,.08);f.position.set(x,y+h+.05*e,z);a.position.set(x,y+h+.2*e,z);G.add(a,f);B.push({f,a,e,on:true,k:1,p:Math.random()*9,fu:[]})}
 if(solo){pose(new T.CylinderGeometry(1.75,1.75,.09,64),creme,0,-.1);etage(1.35,1.05,0,rose,creme,1);for(let i=0;i<12;i++){const a=i/12*6.283;pose(new T.SphereGeometry(.13,24,18),boules[i%4],Math.cos(a)*1.14,1.22,Math.sin(a)*1.14)}bougie(0,1.12,0,0,1.9)}
 else{pose(new T.CylinderGeometry(3.05,3.05,.1,90),creme,0,-.1);pose(new T.TorusGeometry(3.05,.06,12,90),or,0,-.06).rotation.x=Math.PI/2;etage(2.45,1.35,0,rose,creme,.4);etage(1.45,1.15,1.43,bleu,creme.clone(),2);
  for(let i=0;i<26;i++){const a=i/26*6.283;pose(new T.SphereGeometry(.135,24,18),boules[i%4],Math.cos(a)*2.6,.1,Math.sin(a)*2.6)}
  for(let i=0;i<11;i++){const a=i/11*6.283+Math.PI/2;bougie(Math.cos(a)*1.98,1.42,Math.sin(a)*1.98,i)}for(let i=0;i<7;i++){const a=i/7*6.283+.2;bougie(Math.cos(a)*1.02,2.65,Math.sin(a)*1.02,i+1)}
  const n=document.createElement("canvas");n.width=2048;n.height=256;const x=n.getContext("2d");const ecrit=()=>{x.clearRect(0,0,2048,256);x.font="900 170px Unbounded";x.textAlign="center";x.textBaseline="middle";x.fillStyle="#c8102e";x.fillText("FRED",1024,132);tn.needsUpdate=true},tn=new T.CanvasTexture(n);tn.encoding=T.sRGBEncoding;tn.anisotropy=8;
  const ar=1.2;const c=new T.Mesh(new T.CylinderGeometry(2.57,2.57,.66,80,1,true,-ar,ar*2),new T.MeshStandardMaterial({map:tn,transparent:true,roughness:.5}));c.position.y=.56;G.add(c);(document.fonts?document.fonts.load("900 170px Unbounded"):Promise.resolve()).then(ecrit,ecrit)}
 const g={B,vent:0,get nb(){return B.filter(b=>b.on).length},
  eteindre(i){const b=B[i];if(!b||!b.on)return;b.on=false;for(let j=0;j<5;j++){const s=new T.Sprite(new T.SpriteMaterial({map:tS,transparent:true,depthWrite:false,opacity:0}));s.position.copy(b.a.position);s.userData={v:-j*.22,x:(Math.random()-.5)*.5};G.add(s);b.fu.push(s)}},
  allumer(i){const b=B[i];if(b)b.on=true},
  uneDeMoins(){const L=B.map((b,i)=>b.on?i:-1).filter(i=>i>=0);if(L.length)g.eteindre(L[Math.random()*L.length|0])},
  tout(){B.forEach((b,i)=>setTimeout(()=>g.allumer(i),i*45))}};
 function taille(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const d=solo?Math.max(8.6,6.4/cam.aspect):Math.max(12.6,14.6/cam.aspect);cam.position.set(0,solo?3.4:5.6*d/12.6,d);cam.lookAt(0,solo?1.62:1.5,0);cam.updateProjectionMatrix()}
 addEventListener("resize",taille);taille();let av=performance.now();
 (function boucle(t){requestAnimationFrame(boucle);const s=Math.min(.05,(t-av)/1000||0);av=t;const n=g.nb/B.length;
  G.rotation.y=CALME?0:Math.sin(t/4200)*.16;hemi.intensity+=((.2+.6*n)-hemi.intensity)*s*3;sol.intensity+=((.16+.8*n)-sol.intensity)*s*3;
  feu.forEach((l,i)=>l.intensity=(solo?1:.7)*n*(.88+.12*Math.sin(t/70+i*2)));
  B.forEach(b=>{b.k+=((b.on?1:0)-b.k)*Math.min(1,s*(b.on?7:16));const fl=1+Math.sin(t/55+b.p)*.07+Math.sin(t/23+b.p*3)*.05,v=g.vent;b.f.visible=b.a.visible=b.k>.02;b.f.scale.set(.2*b.e*b.k*(1+v*.5),.44*b.e*b.k*fl*(1-v*.55),1);b.f.material.rotation=-v*(.9+.3*Math.sin(t/30+b.p))+Math.sin(t/300+b.p)*.05;b.a.scale.setScalar(1.5*b.e*b.k*fl*(1-v*.4));
   b.fu=b.fu.filter(m=>{const u=m.userData;u.v+=s;if(u.v<0)return true;m.position.y+=s*.75;m.position.x+=Math.sin(u.v*4+u.x*9)*s*.16;m.scale.setScalar(.14+u.v*.38);m.material.opacity=Math.max(0,.55-u.v*.3);if(u.v>1.8){G.remove(m);m.material.dispose();return false}return true})});
  R.render(S,cam)})(av);
 return g}

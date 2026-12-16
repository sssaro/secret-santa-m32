/* Souffle ou voix ? Un souffle est un bruit « plat », une voix a des harmoniques : on mesure la platitude du spectre. */
async function Souffle(cb){const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 const C=new(window.AudioContext||window.webkitAudioContext)();await C.resume();const an=C.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=0;C.createMediaStreamSource(st).connect(an);
 const T=new Float32Array(2048),F=new Float32Array(1024),pas=C.sampleRate/2048;let fond=.01,pl=0,k=0,av=performance.now(),vif=true;
 const id=setInterval(()=>{const t=performance.now(),dt=Math.min(.2,(t-av)/1000);av=t;an.getFloatTimeDomainData(T);let e=0;for(const x of T)e+=x*x;const rms=Math.sqrt(e/2048);an.getFloatFrequencyData(F);
  let s=0,n=0;for(let i=Math.ceil(90/pas);i+16<2600/pas;i+=16){let a=0,g=0;for(let j=i;j<i+16;j++){const p=Math.pow(10,Math.max(-140,F[j])/10);a+=p;g+=Math.log(p+1e-15)}s+=Math.exp(g/16)/(a/16+1e-15);n++}
  pl+=(s/n-pl)*.22;if(rms<fond*2.2||rms<fond)fond+=(rms-fond)*.04;const ok=rms>Math.max(.03,Math.min(.14,fond*3))&&pl>.5;k=Math.max(0,Math.min(1,k+(ok?dt*6:-dt*4)));cb(k>.5?Math.min(1,.45+rms*2.2):0,dt,{rms,pl,fond})},50);
 return{stop(){if(vif){vif=false;clearInterval(id);st.getTracks().forEach(t=>t.stop());C.close()}}}}

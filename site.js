(()=>{
const $=(q,r=document)=>r.querySelector(q),M=window.MEN,K=window.MOODKEY,shaft=$("#shaft"),dlg=$("#man"),gauge=$(".gauge");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const vial=c=>`<svg viewBox="0 0 30 48" aria-hidden="true"><rect x="10" y="0" width="10" height="8" rx="2" fill="#7a4a22"/><rect x="7" y="6" width="16" height="4" fill="#dca557"/><rect x="5" y="9" width="20" height="37" rx="7" fill="rgba(230,245,255,.22)" stroke="#eef6ff" stroke-opacity=".75" stroke-width="1.4"/>${c?`<rect x="7.500" y="20" width="15" height="23.500" rx="5" fill="${c}"/><rect x="11" y="22" width="3" height="18" rx="1.500" fill="#fff" opacity=".75"/>`:""}</svg>`;
const teeth=(()=>{let d="";const n=36;for(let i=0;i<n;i++){for(const[f,r]of[[-.3,86],[-.17,99],[.17,99],[.3,86]]){const a=(i+f)/n*Math.PI*2;d+=(d?"L":"M")+(100+r*Math.cos(a)).toFixed(1)+" "+(100+r*Math.sin(a)).toFixed(1)}}return`<svg class="cog" viewBox="0 0 200 200" aria-hidden="true"><path d="${d}Z"/></svg>`})();
const rivets=`<span class="rv">${Array.from({length:12},(_,i)=>`<i style="transform:rotate(${i*30}deg) translateY(var(--rr))"></i>`).join("")}</span>`;
// where each vial is hiding on his floor: from the left and the top, in %
const SPOT={nicholas:[80,12],inigo:[7,8],lionel:[84,5],quentin:[8,7],gethin:[7,6],warren:[6,90],emil:[83,8],hollis:[8,7],hector:[84,91],tamas:[8,9]};
let got=new Set,open=false;
try{const s=JSON.parse(localStorage.getItem("sbc-vials")||"{}");got=new Set((s.got||[]).filter(i=>SPOT[i]));open=!!s.open}catch(e){}
const save=()=>{try{localStorage.setItem("sbc-vials",JSON.stringify({got:[...got],open}))}catch(e){}};
const N=Object.keys(SPOT).length;
M.forEach((m,i)=>{
 if(m.id==="tamas"){const c=document.createElement("div");c.className="cloud";c.style.setProperty("--a",M[i-1].bg);c.style.setProperty("--b",m.bg);c.innerHTML="<p>The lift isn’t supposed to go any further than this. There are four miles of smog, and nobody who’s gone down has ever come back up.</p>";shaft.append(c)}
 const s=document.createElement("section");s.className="floor";s.id="at-"+m.id;s.style.cssText=`--a:${m.bg};--b:${m.id==="adrian"||!M[i+1]?(M[i+1]?m.bg:"#3a2a14"):M[i+1].bg};--c:${m.c}`;shaft.append(s);
 if(m.secret&&!open)shut(m,s);else fill(m,s);
 if(SPOT[m.id]&&!got.has(m.id)){const b=document.createElement("button");b.className="vial";b.setAttribute("aria-label",`Pick up the vial on ${m.name.split(" ")[0]}'s floor`);b.innerHTML=vial(m.c);b.style.left=`min(${SPOT[m.id][0]}%,calc(100% - 54px))`;b.style.top=SPOT[m.id][1]+"%";b.onclick=()=>{b.classList.add("got");got.add(m.id);save();const a=$("#at-adrian");if(!open){shut(M.find(x=>x.secret),a);if(got.size===N)setTimeout(()=>unlock(true),900)}setTimeout(()=>b.remove(),750)};s.append(b)}
});
function port(m){return`<div class="port">${teeth}<button class="glass" aria-label="Open ${m.name}'s page"><img src="img/men/${m.id}-face.webp" alt="${m.name}" width="640" height="640" loading="lazy">${rivets}</button></div>`}
function fill(m,s){const v=$(".vial",s);s.classList.remove("door");
 s.innerHTML=`<img class="air" src="img/air/${m.id}.webp" alt="" loading="lazy"><div class="in">${port(m)}<div class="txt"><p class="where">${m.floor}</p><h2 class="gold">${m.name}</h2><p class="as">${m.as}</p><p class="hook">${m.hook}</p><button class="btn">Open his file</button></div></div>`;if(v)s.append(v);
 $(".glass",s).onclick=$(".btn",s).onclick=()=>show(m);size(s)}
function shut(m,s){s.classList.add("door");
 s.innerHTML=`<div class="in"><div class="port">${teeth}<div class="glass"><span class="grate"></span>${rivets}</div></div><div class="txt"><p class="where">The lowest hall</p><h2 class="gold">A small iron door</h2><p class="say ask">\u201cI beg your pardon. I don’t suppose you’d know what time it is?\u201d</p><p>There isn’t a handle. There are ten vials hidden on the way down, one on every man’s floor. You’ve found ${got.size}. Find them all and it’ll open, or you could just answer him.</p><div class="rack">${M.filter(x=>SPOT[x.id]).map(x=>`<i class="${got.has(x.id)?"in2":""}" style="--c:${x.c}">${vial(got.has(x.id)&&x.c)}</i>`).join("")}</div><button class="btn">Tell him the time</button></div></div>`;
 $(".btn",s).onclick=()=>{const t=new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});$(".ask",s).textContent=`\u201c${t}! Is it? How perfectly wonderful. Nobody’s ever told me before.\u201d`;$(".btn",s).remove();setTimeout(()=>unlock(),calm?1500:2800)};size(s)}
function unlock(go){if(open)return;open=true;save();const m=M.find(x=>x.secret),s=$("#at-"+m.id);fill(m,s);if(go)s.scrollIntoView({block:"center"})}
function size(r){const g=$(".glass",r);if(g)g.style.setProperty("--rr",-g.offsetWidth*.4725+"px")}
addEventListener("resize",()=>document.querySelectorAll(".floor").forEach(size));
function show(m){const link=(window.BOT_LINKS||{})[m.id],one=m.name.split(" ")[0],used=[...new Set(m.ch.map(c=>c.split("|")[1]).join(""))];
 dlg.innerHTML=`<div class="x"><b>${m.name}</b><button>Close</button></div><img class="ban" src="img/banners/${m.id}.${calm?"jpg":"webp"}" alt="" width="1000" height="333"><div class="page"><img class="pic" src="img/men/${m.id}.webp" alt="${m.name}" width="800" height="1200"><div><h2 id="mname">${m.name}</h2><p class="as">${m.as}</p><p class="say">\u201c${m.say}\u201d</p><p>${m.hook}</p><p style="margin-top:.7em">${m.tale}</p>${link?`<p style="margin-top:1.3em"><a class="btn" href="${link}">Play ${one}</a></p>`:""}<div class="keep" style="margin-top:1.6em"><h3>${m.secret?"Before you open this one":"What he isn’t telling you"}</h3><p>${m.keep}</p></div><h3>Ten ways to meet him</h3><ol class="ways">${m.ch.map(c=>{const[t,k]=c.split("|");return`<li>${t}<span title="${[...k].map(x=>K[x][1]).join(", ")}">${[...k].map(x=>K[x][0]).join(" ")}</span></li>`}).join("")}</ol><p class="key">${Object.keys(K).filter(k=>used.includes(k)).map(k=>K[k][0]+"\u00a0"+K[k][1]).join(" &nbsp; ")}</p></div></div>`;
 $(".x button",dlg).onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,"","#"+m.id)}
dlg.addEventListener("close",()=>{dlg.innerHTML="";history.replaceState(null,"",location.pathname+location.search)});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
const mo=$(".moods"),pk=$(".picks");
window.MOODS.forEach(([t,ids],i)=>{const b=document.createElement("button");b.textContent=t;b.setAttribute("aria-pressed","false");b.onclick=()=>{mo.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));pk.innerHTML="";ids.forEach(id=>{const m=M.find(x=>x.id===id),c=document.createElement("button");c.innerHTML=`<img src="img/men/${id}-face.webp" alt="" loading="lazy" width="78" height="78"><span><b>${m.name}</b>${m.hook.split(". ").slice(0,2).join(". ").replace(/\.?$/,".")}</span>`;c.onclick=()=>show(m);pk.append(c)})};mo.append(b);if(!i)b.click()});
// the gauge
$(".tk").innerHTML=Array.from({length:11},(_,i)=>`<path d="M50 15v${i%5?5:8}" transform="rotate(${-135+i*27} 50 50)"/>`).join("");
const fl=()=>M.map(m=>{const e=$("#at-"+m.id).getBoundingClientRect();return[e.top+e.height/2,m]});
let now="snow",tick=0;
function level(){tick=0;const y=innerHeight/2,F=fl();let h=F[0][1].h;if(F[0][0]>y)h=27000;for(let i=0;i<F.length;i++){const[a,m]=F[i],n=F[i+1];if(y>=a){now=m.air;h=m.h;if(n){const t=Math.min(1,(y-a)/(n[0]-a));h=m.h+(n[1].h-m.h)*t;if(t>.5)now=n[1].air}}}
 if(y<F[0][0]-innerHeight*.6)now="rain";
 h=Math.round(h/10)*10;gauge.classList.toggle("on",scrollY>innerHeight*.5&&$("#last").getBoundingClientRect().top>innerHeight*.72);$("b",gauge).textContent=h>0?h.toLocaleString("en-US")+" ft":"the ground";$(".nd",gauge).style.transform=`rotate(${-135+h/27000*270}deg)`}
addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(level)},{passive:true});level();
// weather: rain, snow, sparks, embers or ash, whatever's falling on his floor
if(!calm){const c=$("#sky"),x=c.getContext("2d");let W,H,P=[],last=0,mix={};
 const fit=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);const n=Math.round(Math.min(74,W/11));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,z:.4+Math.random()*.6,p:Math.random()*7}))};fit();addEventListener("resize",()=>{if(innerWidth!==W)fit()});
 const T={rain:[0,760,"200,215,235"],snow:[14,48,"232,240,255"],sparks:[10,-44,"255,206,110"],embers:[16,-74,"255,130,50"],ash:[20,34,"205,188,166"]};
 const go=t=>{requestAnimationFrame(go);if(document.hidden||dlg.open){last=t;return}const dt=Math.min(.05,(t-last)/1000);last=t;x.clearRect(0,0,W,H);
  for(const k in T){const want=now===k?1:0;mix[k]=(mix[k]||0)+(want-(mix[k]||0))*Math.min(1,dt*2.5);const a=mix[k];if(a<.02)continue;const[sw,vy,col]=T[k];
   if(k==="rain"){x.strokeStyle=`rgba(${col},${.34*a})`;x.lineWidth=1.1;x.beginPath();for(const p of P){x.moveTo(p.x,p.y);x.lineTo(p.x-3,p.y+22*p.z)}x.stroke()}
   else for(const p of P){x.fillStyle=`rgba(${col},${a*p.z*(k==="snow"?.8:.72)})`;x.beginPath();x.arc(p.x+Math.sin(t/900+p.p)*sw,p.y,(k==="sparks"?1.1:1.7)*p.z+.5,0,7);x.fill()}
   if(want)for(const p of P){p.y+=vy*p.z*dt;if(p.y>H+24){p.y=-24;p.x=Math.random()*W}if(p.y<-26){p.y=H+20;p.x=Math.random()*W}}}};requestAnimationFrame(go)}
function hash(){const m=M.find(x=>x.id===location.hash.slice(1));if(m){if(m.secret)unlock();show(m)}}
addEventListener("hashchange",hash);hash();
})();

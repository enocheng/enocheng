const W="#f4f6ff",R="#1e44d8",N="#0a1640",K="#05070d",L="#7d9bff";
const seed=i=>{let s=i*977+31;return()=>(s=(s*9301+49297)%233280)/233280};
function meteoraArt(u,big){
  const r=seed(7+u);
  const dots=Array.from({length:big?420:160},()=>{const a=r()*6.283,d=(r()**.6)*150+20;return`<circle cx="${(200+Math.cos(a)*d*1.1).toFixed(1)}" cy="${(185+Math.sin(a)*d*.85).toFixed(1)}" r="${(r()*2.2+.3).toFixed(1)}" fill="${r()>.3?R:L}" opacity="${(r()*.6+.25).toFixed(2)}"/>`}).join("");
  const drips=[[96,236,44],[150,262,70],[232,214,38],[286,250,56],[318,226,28]].map(([x,y,h])=>`<path d="M${x} ${y}v${h}" stroke="${W}" stroke-width="3.2" stroke-linecap="round"/><circle cx="${x}" cy="${y+h+3}" r="3.6" fill="${W}"/>`).join("");
  const streak=(x,y,l,w,o)=>`<path d="M${x} ${y}l${-l} ${l*.55}l${l-w*.4} ${-l*.55+w}z" fill="url(#tail${u})" opacity="${o}"/><circle cx="${x}" cy="${y+w/2}" r="${w*.75}" fill="${W}"/><circle cx="${x}" cy="${y+w/2}" r="${w*2.2}" fill="${W}" opacity=".12"/>`;
  return`<svg viewBox="0 0 400 400" aria-hidden="true"><defs>
<linearGradient id="tail${u}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W}"/><stop offset="1" stop-color="${R}" stop-opacity="0"/></linearGradient>
<radialGradient id="halo${u}"><stop offset="0" stop-color="${R}" stop-opacity=".95"/><stop offset=".6" stop-color="${R}" stop-opacity=".45"/><stop offset="1" stop-color="${R}" stop-opacity="0"/></radialGradient>
${big?`<filter id="wall${u}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .9 0 0 0 0 .92 0 0 0 0 1 0 0 0 .09 0"/></filter>`:""}
</defs>
<rect width="400" height="400" fill="${N}"/>${big?`<rect width="400" height="400" filter="url(#wall${u})"/>`:""}
<path d="M0 300h400M0 340h400M0 380h400M120 300v40M300 340v40M60 340v40M220 380v20" stroke="${K}" stroke-opacity=".35" stroke-width="2"/>
<ellipse cx="200" cy="185" rx="165" ry="130" fill="url(#halo${u})"/>${dots}
${streak(350,40,170,16,.95)}${streak(272,92,120,10,.8)}${streak(380,150,90,7,.7)}
<g transform="rotate(-8 200 220)"><text x="200" y="236" text-anchor="middle" font-family="'Permanent Marker',cursive" font-size="74" fill="${K}" opacity=".55" transform="translate(5 6)">Meteora</text><text x="200" y="236" text-anchor="middle" font-family="'Permanent Marker',cursive" font-size="74" fill="${W}" stroke="${R}" stroke-width="2.5" paint-order="stroke">Meteora</text></g>
${drips}
<text x="372" y="384" text-anchor="end" font-family="'Permanent Marker',cursive" font-size="20" fill="${L}" transform="rotate(-6 372 384)">EC</text>
</svg>`;
}
const LP=[
  {t:"Hybrid Theory",y:2000,s:"hatch",lc:"#e9ecf5",k:["Papercut","One Step Closer","In the End"]},
  {t:"Meteora",y:2003,s:"met",lc:R,k:["Somewhere I Belong","Faint","Numb"],fav:1},
  {t:"Minutes to Midnight",y:2007,s:"clock",lc:W,k:["What I've Done","Bleed It Out","Shadow of the Day"]},
  {t:"A Thousand Suns",y:2010,s:"suns",lc:N,k:["The Catalyst","Waiting for the End","Burning in the Skies"]},
  {t:"Living Things",y:2012,s:"rings",lc:R,k:["Burn It Down","Lost in the Echo","Castle of Glass"]},
  {t:"The Hunting Party",y:2014,s:"shards",lc:W,k:["Guilty All the Same","Final Masquerade","Until It's Gone"]},
  {t:"One More Light",y:2017,s:"light",lc:R,k:["Heavy","Talking to Myself","One More Light"]},
  {t:"From Zero",y:2024,s:"zero",lc:K,k:["The Emptiness Machine","Heavy Is the Crown","Over Each Other"]}
];
function cover(a,i){
  if(a.s=="met")return meteoraArt(100+i,false);
  const rnd=seed(i);let bg=W,ink=K,art="";
  if(a.s=="hatch"){art=Array.from({length:34},(_,j)=>`<line x1="${j*6-100}" y1="0" x2="${j*6}" y2="100" stroke="${K}" stroke-width=".5" opacity=".55"/>`).join("")+`<circle cx="62" cy="40" r="20" fill="${R}"/>`}
  if(a.s=="clock"){bg=K;ink=W;art=`<circle cx="50" cy="44" r="30" fill="none" stroke="${W}" stroke-width=".8"/><line x1="50" y1="44" x2="47.3" y2="18" stroke="${R}" stroke-width="1.4"/><line x1="50" y1="44" x2="49.6" y2="27" stroke="${W}" stroke-width="2.2"/>`}
  if(a.s=="suns"){bg=R;ink=W;for(let x=0;x<7;x++)for(let y=0;y<6;y++)art+=`<circle cx="${10+x*13.3}" cy="${9+y*13}" r="${(rnd()*3+1.2).toFixed(1)}" fill="${W}" opacity="${(rnd()*.7+.3).toFixed(2)}"/>`}
  if(a.s=="rings"){ink=N;art=Array.from({length:14},(_,j)=>`<circle cx="${38+j*.8}" cy="${42-j*.4}" r="${4+j*4.2}" fill="none" stroke="${j%4?N:R}" stroke-width="${j%4?.6:1.6}"/>`).join("")}
  if(a.s=="shards"){bg=N;ink=W;art=`<polygon points="8,78 46,8 58,62" fill="${R}"/><polygon points="46,8 92,30 58,62" fill="${W}" opacity=".92"/><polygon points="58,62 92,30 88,80" fill="${K}"/>`}
  if(a.s=="light"){bg=K;ink=W;art=`<defs><radialGradient id="h${i}"><stop offset="0" stop-color="${R}"/><stop offset="1" stop-color="${R}" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="42" r="34" fill="url(#h${i})"/><circle cx="50" cy="42" r="3.2" fill="${W}"/>`}
  if(a.s=="zero"){bg=R;ink=W;art=`<ellipse cx="50" cy="44" rx="22" ry="32" fill="none" stroke="${W}" stroke-width="9"/>`}
  return`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${bg}"/>${art}<text x="7" y="93" fill="${ink}" font-size="6.6" font-weight="700" font-family="Familjen Grotesk,sans-serif">${a.t}</text></svg>`;
}
function wall(el,now){
  const hint=now.innerHTML;
  el.innerHTML=LP.map((a,i)=>`<div class="slot${a.fav?" fav":""}"><button class="rec" data-i="${i}" aria-pressed="false" aria-label="${a.t}, ${a.y}"><span class="disc"><span class="vin" style="--lc:${a.lc}"></span></span><span class="sleeve">${cover(a,i)}</span></button></div>`).join("");
  const close=()=>el.querySelectorAll(".slot.open").forEach(x=>{x.classList.remove("open","left");x.firstChild.setAttribute("aria-pressed","false")});
  el.addEventListener("click",e=>{
    const b=e.target.closest(".rec");if(!b)return;
    const sl=b.parentElement,was=sl.classList.contains("open");close();
    if(was){now.innerHTML=hint;return}
    const r=sl.getBoundingClientRect(),w=el.getBoundingClientRect();
    if(r.right+r.width*.62>w.right)sl.classList.add("left");
    sl.classList.add("open");b.setAttribute("aria-pressed","true");
    const a=LP[b.dataset.i];
    now.innerHTML=`<b>${a.t}</b><span>${a.y}${a.fav?", my favourite":""}</span><span class="tr">Start with ${a.k.join(", ")}</span>`;
  });
}
const ln=`stroke="${W}" stroke-width="1.6" stroke-linejoin="round"`;
const mull=(x,y,w,h,dx,dy)=>{let o="";for(let i=x+dx;i<x+w;i+=dx)o+=`M${i} ${y}v${h}`;for(let j=y+dy;j<y+h;j+=dy)o+=`M${x} ${j}h${w}`;return`<path d="${o}" stroke="${W}" stroke-opacity=".28" stroke-width="1"/>`};
const BLD={
  brookfield:`<svg viewBox="0 0 340 400"><rect x="40" y="70" width="92" height="326" fill="${N}" ${ln}/>${mull(40,70,92,326,11.5,22)}<rect x="58" y="44" width="56" height="26" fill="${R}" ${ln}/><path d="M78 44V18" ${ln}/>
<rect x="208" y="120" width="92" height="276" fill="${N}" ${ln}/>${mull(208,120,92,276,11.5,22)}<rect x="226" y="98" width="56" height="22" fill="${R}" ${ln}/>
<path d="M132 396V300Q170 236 208 300V396z" fill="${R}" fill-opacity=".55" ${ln}/><path d="M132 330Q170 266 208 330M132 362Q170 298 208 362M151 396V280M170 396V268M189 396V280" stroke="${W}" stroke-opacity=".6" fill="none"/>
<path d="M10 396h320" ${ln}/></svg>`,
  weston:`<svg viewBox="0 0 340 400"><rect x="80" y="340" width="180" height="56" fill="${R}" fill-opacity=".55" ${ln}/>${mull(80,340,180,56,20,28)}
<path d="M124 340V64l46-30 46 30v276z" fill="${N}" ${ln}/>${mull(124,64,92,276,11.5,20)}<path d="M124 64l46-30 46 30" fill="${R}" ${ln}/><path d="M170 34V8" ${ln}/><path d="M170 64v276" stroke="${L}" stroke-width="2"/><path d="M10 396h320" ${ln}/></svg>`,
  markham:`<svg viewBox="0 0 340 400"><circle cx="292" cy="330" r="30" fill="${R}" fill-opacity=".5" ${ln}/><path d="M292 360v36" ${ln}/>
<rect x="40" y="226" width="226" height="170" fill="${N}" ${ln}/>${Array.from({length:18},(_,i)=>`<rect x="${56+(i%6)*34}" y="${244+Math.floor(i/6)*40}" width="22" height="24" fill="${R}" fill-opacity="${.4+(i*37%5)/10}" stroke="${W}" stroke-opacity=".5"/>`).join("")}
<rect x="132" y="356" width="42" height="40" fill="${W}" fill-opacity=".2" ${ln}/><path d="M118 356h70" ${ln} stroke-width="4"/><path d="M10 396h320" ${ln}/></svg>`,
  waterloo:`<svg viewBox="0 0 340 400"><rect x="30" y="200" width="150" height="196" fill="${N}" ${ln}/>${mull(30,200,150,196,25,28)}
<path d="M180 396V150l120 40v206z" fill="${R}" fill-opacity=".5" ${ln}/>${mull(180,190,120,206,20,26)}
<path d="M30 200l20-22h110l20 22" fill="${R}" ${ln}/><rect x="86" y="340" width="38" height="56" fill="${W}" fill-opacity=".2" ${ln}/>
<ellipse cx="300" cy="384" rx="18" ry="9" fill="${W}"/><path d="M314 380q10-4 8-20" stroke="${W}" stroke-width="4" fill="none"/><circle cx="321" cy="358" r="5" fill="${K}" stroke="${W}"/><path d="M10 396h320" ${ln}/></svg>`,
  clubs:`<svg viewBox="0 0 340 400"><g transform="rotate(12 120 220)"><path d="M100 330V120q20-70 40 0v210z" fill="${N}" ${ln}/><circle cx="120" cy="170" r="12" fill="${R}" ${ln}/><path d="M100 290l-28 46h28zM140 290l28 46h-28z" fill="${R}" ${ln}/><path d="M108 330q12 50 24 0" fill="${L}" ${ln}/></g>
<circle cx="250" cy="300" r="70" fill="${R}" fill-opacity=".45" ${ln}/><ellipse cx="250" cy="300" rx="30" ry="70" fill="none" ${ln}/><path d="M180 300h140M190 266h120M190 334h120" stroke="${W}" stroke-opacity=".7"/><path d="M222 288l14-8 10 14-6 16-14-4z" fill="${W}"/><path d="M10 396h320" ${ln}/></svg>`,
  hk:`<svg viewBox="0 0 340 400"><path d="M0 330L70 210l60 60 70-110 80 120 60-40v186H0z" fill="${N}" fill-opacity=".8" stroke="${L}" stroke-opacity=".7"/>
${[[30,280,40,116],[80,240,36,156],[124,120,44,276],[176,210,38,186],[222,170,40,226],[270,260,46,136]].map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i%2?R:N}" fill-opacity="${i%2?.6:1}" ${ln}/>${mull(x,y,w,h,w/4,18)}`).join("")}
<path d="M124 120l22-36 22 36" fill="${R}" ${ln}/><path d="M10 396h320" ${ln}/><path d="M10 388q30-6 60 0t60 0 60 0 60 0 60 0" stroke="${L}" fill="none"/></svg>`,
  meteora:"",
  interests:`<svg viewBox="0 0 340 400"><circle cx="250" cy="110" r="36" fill="${R}" fill-opacity=".6" ${ln}/><path d="M0 300l80-130 50 70 50-100 90 160H0z" fill="${N}" ${ln}/><path d="M150 140l30 30M180 140l-10 20" stroke="${W}" stroke-opacity=".6"/>
<path d="M20 396q150-90 300 0z" fill="${R}" fill-opacity=".55" ${ln}/><path d="M180 352V230" ${ln} stroke-width="3"/><path d="M180 230l46 16-46 16z" fill="${W}"/><ellipse cx="180" cy="354" rx="14" ry="4" fill="${K}" stroke="${W}"/><circle cx="214" cy="350" r="5" fill="${W}"/><path d="M10 396h320" ${ln}/></svg>`,
  contact:`<svg viewBox="0 0 340 400"><text x="170" y="300" text-anchor="middle" font-family="'Familjen Grotesk',sans-serif" font-weight="700" font-size="190" fill="${R}" fill-opacity=".35" stroke="${W}" stroke-width="2.5">EC</text><path d="M60 340h220M10 396h320" ${ln}/><path d="M60 340l-50 56M280 340l50 56" ${ln}/></svg>`
};


{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover: hover) and (pointer: fine)").matches;
const easeOut=t=>1-Math.pow(1-t,4);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const onView=(el,fn,opt)=>{if(still||!("IntersectionObserver" in window))return fn(el);const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);fn(e.target)}}),opt||{rootMargin:"0px 0px -10% 0px"});o.observe(el)};

// current page in nav
const here=location.pathname.split("/").pop()||"index.html";
$$(".nav li a").forEach(a=>{if(a.getAttribute("href")==here)a.setAttribute("aria-current","page")});

// drawings
$$("[data-met]").forEach((el,i)=>el.innerHTML=meteoraArt(10+i,true));
$$("[data-bld]").forEach(el=>el.innerHTML=BLD[el.dataset.bld]||"");
if($("#wall"))wall($("#wall"),$("#spin"));

// ---------- intro: five start lights, first home visit only ----------
if(!still&&$(".hero")&&location.hash!="#doom"&&!sessionStorage.getItem("seen")){
  sessionStorage.setItem("seen","1");
  const d=document.createElement("div");d.id="intro";d.setAttribute("aria-hidden","true");
  d.innerHTML='<div class="lights">'+"<i></i>".repeat(5)+"</div>";document.body.append(d);
  d.querySelectorAll("i").forEach((l,i)=>setTimeout(()=>l.classList.add("on"),100+i*120));
  setTimeout(()=>{d.classList.add("bye");setTimeout(()=>d.remove(),750)},100+5*120+160);
}

// ---------- kinetic type ----------
$$("[data-kin]").forEach(h=>{
  const t=h.textContent.trim();h.setAttribute("aria-label",t);h.classList.add("kin");let i=0;
  h.innerHTML=t.split(/\s+/).map(w=>'<span class="wd" aria-hidden="true">'+[...w].map((c,j)=>`<span class="ch" style="--i:${i++};--j:${j}">${c}</span>`).join("")+"</span>").join(" ");
  const delay=$("#intro")&&h.closest(".hero")?900:0;
  onView(h,()=>setTimeout(()=>h.classList.add("go"),delay),{threshold:.2});
});

// ---------- staggered reveals ----------
[".band h2",".kick",".odo-row>div",".doors>a",".flips>button",".club",".two>div",".hk>*",".mus>*",".spot",".wall",".words",".rail-hint"].forEach(sel=>$$(sel).forEach(el=>{
  if(el.closest("#world")||el.classList.contains("rv")||el.closest(".rv"))return;
  const sib=[...el.parentElement.children].filter(c=>c.matches(sel));el.classList.add("rv");el.style.setProperty("--i",Math.min(sib.indexOf(el),6));
  onView(el,e=>e.classList.add("in"));
}));

// ---------- chips pop in ----------
$$(".chips").forEach(c=>{[...c.children].forEach((li,i)=>li.style.setProperty("--i",i));onView(c,e=>e.classList.add("go"))});

// ---------- odometer numbers ----------
$$("[data-odo]").forEach(el=>{
  const v=el.dataset.odo;el.setAttribute("aria-label",v);let n=0;
  el.innerHTML=[...v].map(c=>/\d/.test(c)?`<span class="dg" aria-hidden="true"><span class="strip" style="--d:${c};--i:${n++}">${"01234567890123456789".split("").map(x=>`<span>${x}</span>`).join("")}</span></span>`:`<span aria-hidden="true">${c}</span>`).join("");
  onView(el,e=>requestAnimationFrame(()=>e.classList.add("go")),{threshold:.6});
});

// ---------- line draw ----------
$$(".draw").forEach(w=>{
  w.querySelectorAll("[stroke]").forEach(p=>{let L=400;try{if(p.getTotalLength)L=Math.ceil(p.getTotalLength())}catch(e){}p.style.setProperty("--len",L)});
  onView(w,e=>requestAnimationFrame(()=>e.classList.add("drawn")),{threshold:.3});
});

// ---------- glitch once on view ----------
$$(".glitch").forEach(g=>onView(g,e=>setTimeout(()=>{e.classList.add("g");setTimeout(()=>e.classList.remove("g"),500)},250),{threshold:.8}));

// ---------- 3D tilt ----------
if(fine&&!still)$$("[data-tilt]").forEach(el=>{
  const t=el.firstElementChild||el;t.classList.add("tilt");
  el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(900px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.03)`});
  el.addEventListener("pointerleave",()=>t.style.transform="");
});

// ---------- particle burst ----------
window.burstAt=(cx,cy,o={})=>{
  if(still)return;const n=o.n||70,sp=o.sp||9,dur=o.dur||650;
  const c=document.createElement("canvas");c.id="burst";document.body.append(c);
  const x=c.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.scale(dpr,dpr);
  const cols=["#f4f6ff","#7d9bff","#1e44d8"];
  const P=Array.from({length:n},()=>{const a=Math.random()*6.283,v=sp*(.4+Math.random()*.9);return{x:cx,y:cy,px:cx,py:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1+Math.random()*2.4,c:cols[Math.random()*3|0]}});
  const t0=performance.now();
  (function f(t){const p=Math.min(1,(t-t0)/dur);x.clearRect(0,0,W,H);
    x.strokeStyle=`rgba(244,246,255,${1-p})`;x.lineWidth=2;x.beginPath();x.arc(cx,cy,easeOut(p)*(o.ring||Math.max(W,H)*.3),0,6.283);x.stroke();
    x.globalAlpha=1-p;for(const q of P){q.px=q.x;q.py=q.y;q.x+=q.vx;q.y+=q.vy;q.vx*=.92;q.vy*=.92;
      x.strokeStyle=q.c;x.lineWidth=q.r;x.lineCap="round";x.beginPath();x.moveTo(q.px-(q.vx*2),q.py-(q.vy*2));x.lineTo(q.x,q.y);x.stroke()}
    x.globalAlpha=1;if(p<1)requestAnimationFrame(f);else c.remove()})(t0);
};

// ---------- flip cards ----------
$$(".flip").forEach(b=>b.addEventListener("click",()=>{
  const on=b.getAttribute("aria-pressed")!="true";b.setAttribute("aria-pressed",on);
  const r=b.getBoundingClientRect();if(on)burstAt(r.left+r.width/2,r.top+r.height/2,{n:28,sp:7,dur:500,ring:r.width*.7});
}));

// ---------- carousel: drag with momentum, buttons ----------
$$(".rail").forEach(rail=>{
  let down=false,x0=0,s0=0,v=0,last=0,lt=0;
  if(fine){
    rail.addEventListener("pointerdown",e=>{down=true;x0=e.clientX;s0=rail.scrollLeft;last=e.clientX;lt=performance.now();v=0;rail.classList.add("drag")});
    addEventListener("pointermove",e=>{if(!down)return;const now=performance.now();v=(e.clientX-last)/Math.max(1,now-lt);last=e.clientX;lt=now;rail.scrollLeft=s0-(e.clientX-x0)});
    addEventListener("pointerup",()=>{if(!down)return;down=false;let vel=-v*16;
      (function glide(){rail.scrollLeft+=vel;vel*=.92;if(Math.abs(vel)>.5&&!still)requestAnimationFrame(glide);else rail.classList.remove("drag")})()});
  }
  const hint=rail.nextElementSibling;
  if(hint&&hint.classList.contains("rail-hint"))hint.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const card=rail.firstElementChild.getBoundingClientRect().width+16;rail.scrollBy({left:(b.dataset.dir=="next"?1:-1)*card,behavior:still?"auto":"smooth"})}));
});

// ---------- timeline: scroll-linked line, stops pop on ----------
$$(".path").forEach(p=>{
  const items=[...p.querySelectorAll("li")];const vertical=()=>innerWidth<=760;
  const upd=()=>{const r=p.getBoundingClientRect(),vh=innerHeight;const prog=still?1:clamp((vh*.85-r.top)/(r.height+vh*.35),0,1);
    p.style.setProperty("--p",prog);items.forEach((li,i)=>li.classList.toggle("on",prog>=i/(items.length-1)-.02||prog>=.98))};
  addEventListener("scroll",()=>requestAnimationFrame(upd),{passive:true});addEventListener("resize",upd);upd();
});

// ---------- hero: parallax, spotlight reveal, meteors with trails, cursor trail ----------
const hero=$(".hero");
if(hero){
  const pars=$$("[data-par]");
  addEventListener("scroll",()=>{if(still)return;const y=scrollY;if(y>innerHeight*1.2)return;pars.forEach(el=>el.style.translate=`0 ${y*el.dataset.par}px`)},{passive:true});
  const trail=[];
  if(fine&&!still)hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),ghost=$(".name.ghost"),gr=ghost.getBoundingClientRect();
    ghost.style.setProperty("--mx",e.clientX-gr.left+"px");ghost.style.setProperty("--my",e.clientY-gr.top+"px");trail.push({x:e.clientX-r.left,y:e.clientY-r.top,a:1});if(trail.length>18)trail.shift()});
  hero.addEventListener("pointerleave",()=>{const g=$(".name.ghost");g&&g.style.setProperty("--mx","-999px")});
  if(!still){
    const c=hero.querySelector("canvas"),x=c.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2);let W,H,vis=true,raf=0;
    const P=Array.from({length:44},()=>({x:Math.random(),y:Math.random(),v:.4+Math.random()*1.4,s:Math.random()*1.6+.4}));
    const size=()=>{W=hero.offsetWidth;H=hero.offsetHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};size();addEventListener("resize",size);
    function f(){
      x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.2)";x.fillRect(0,0,W,H);x.globalCompositeOperation="source-over";
      for(const p of P){p.x+=p.v*.0009;p.y+=p.v*.0016;if(p.y>1.05||p.x>1.05){p.x=Math.random()*.9-.2;p.y=-.05}
        x.fillStyle=`rgba(244,246,255,${.25+p.s*.3})`;x.beginPath();x.arc(p.x*W,p.y*H,p.s,0,6.283);x.fill()}
      trail.forEach((t,i)=>{t.a*=.9;x.fillStyle=`rgba(125,155,255,${t.a*.5})`;x.beginPath();x.arc(t.x,t.y,2+i*.35,0,6.283);x.fill()});
      raf=vis&&!document.hidden?requestAnimationFrame(f):0}
    new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!raf)f()}).observe(hero);
    document.addEventListener("visibilitychange",()=>{if(!document.hidden&&vis&&!raf)f()});
  }
}

// ---------- open an accordion or card a link points at ----------
const openHash=()=>{const d=location.hash&&document.getElementById(location.hash.slice(1));if(!d)return;if(d.tagName=="DETAILS")d.open=true};
openHash();addEventListener("hashchange",openHash);

// ---------- 3D world ----------
const plane=$("#plane");
if(plane){
  const g=id=>document.getElementById(id);
  const secs=[...plane.querySelectorAll(".sec")],bg=g("bg"),fx=g("fx"),bx=bg.getContext("2d"),fc=fx.getContext("2d"),stage=$(".stage");
  secs.forEach(s=>{const b=s.querySelector(".bld");if(b&&!b.innerHTML.trim())b.innerHTML=s.dataset.id=="meteora"?meteoraArt(1,true):BLD[s.dataset.id]||""});
  g("side").innerHTML=secs.map((s,i)=>`<button data-i="${i}">${s.dataset.name}</button>`).join("");
  const navs=[...g("side").children];
  let on=false,T=56,k=1,maxS=0,cur=-1,W0=0,H0=0,pos=0,vel=0,sway=0,raf=0,typing=0;
  const dpr=Math.min(devicePixelRatio||1,2);
  const stars=Array.from({length:160},(_,i)=>{const r=seed(i+3);return[r(),r(),r()*1.2+.2]});
  function size(){
    W0=innerWidth;H0=innerHeight;
    for(const c of [bg,fx]){c.width=W0*dpr;c.height=H0*dpr}
    bx.setTransform(dpr,0,0,dpr,0,0);fc.setTransform(dpr,0,0,dpr,0,0);
    T=W0<700?50:56;document.documentElement.style.setProperty("--t",T);
    k=Math.min(1,(W0*.94)/1000);
    const ph=plane.offsetHeight;secs.forEach(s=>s._b=ph-s.offsetTop-s.offsetHeight);
    maxS=secs[secs.length-1]._b-40;g("spacer").style.height=(maxS+H0)+"px";
  }
  function wire(cx,cy,sc,rot,kind){
    bx.beginPath();
    const P=(x,y,z)=>{const c=Math.cos(rot),s=Math.sin(rot),c2=Math.cos(.5),s2=Math.sin(.5);let X=x*c-z*s,Z=x*s+z*c;const Y=y*c2-Z*s2;Z=y*s2+Z*c2;const f=3/(3+Z);return[cx+X*sc*f,cy+Y*sc*f]};
    const seg=pts=>pts.forEach((p,j)=>{const q=P(...p);j?bx.lineTo(...q):bx.moveTo(...q)});
    const tor=(u,v)=>[(1+.38*Math.cos(v))*Math.cos(u),.38*Math.sin(v),(1+.38*Math.cos(v))*Math.sin(u)];
    const sph=(u,v)=>[Math.sin(v)*Math.cos(u),Math.cos(v),Math.sin(v)*Math.sin(u)];
    if(kind=="torus"){for(let i=0;i<24;i++)seg(Array.from({length:17},(_,j)=>tor(i/24*6.283,j/16*6.283)));for(let j=0;j<10;j++)seg(Array.from({length:33},(_,i)=>tor(i/32*6.283,j/10*6.283)))}
    else{for(let i=0;i<12;i++)seg(Array.from({length:25},(_,j)=>sph(i/12*3.1416,j/24*6.283)));for(let j=1;j<8;j++)seg(Array.from({length:33},(_,i)=>sph(i/32*6.283,j/8*3.1416)))}
    bx.stroke();
  }
  function drawBg(s){
    bx.fillStyle="#03050c";bx.fillRect(0,0,W0,H0);
    const gr=bx.createRadialGradient(W0/2,H0*.25,0,W0/2,H0*.25,Math.max(W0,H0)*.7);gr.addColorStop(0,"rgba(30,68,216,.28)");gr.addColorStop(1,"rgba(3,5,12,0)");bx.fillStyle=gr;bx.fillRect(0,0,W0,H0);
    bx.fillStyle="#f4f6ff";const streak=Math.min(40,Math.abs(vel)*.6);
    for(const [x,y,r] of stars){const yy=((y*H0*1.4-s*.06*r)%(H0*1.4)+H0*1.4)%(H0*1.4)-H0*.2;bx.globalAlpha=.25+r*.35;bx.fillRect(x*W0,yy,r,r+streak*r)}
    bx.globalAlpha=1;bx.lineWidth=.7;bx.strokeStyle="rgba(244,246,255,.32)";
    const m=Math.min(W0,H0);
    wire(W0*.9,H0*.62,m*.13,s*.0016,"torus");wire(W0*.08,H0*.28,m*.09,-s*.0012+1,"sphere");
    bx.fillStyle="rgba(244,246,255,.45)";bx.font="11px 'IBM Plex Mono',monospace";bx.fillText(`${(s/1000).toFixed(2)} km flown`,W0-150,H0-16);
  }
  function lines(){
    fc.clearRect(0,0,W0,H0);
    if(W0<900||cur<0)return;
    const sec=secs[cur],a=sec.querySelector(".bld")||sec.querySelector("h1,h2");
    const ar=a.getBoundingClientRect(),cr=g("callout").getBoundingClientRect(),isB=a.classList.contains("bld");
    const ax=isB?ar.left+ar.width*.5:ar.right,ay=isB?ar.top+ar.height*.55:ar.top+ar.height/2;
    fc.strokeStyle="rgba(244,246,255,.75)";fc.lineWidth=1;fc.beginPath();
    const y0=cr.bottom+8;fc.moveTo(cr.right,y0);fc.lineTo(cr.right-Math.min(cr.width,230),y0);fc.lineTo(ax,ay);fc.stroke();
    fc.fillStyle="#f4f6ff";fc.beginPath();fc.arc(ax,ay,3.5,0,6.283);fc.fill();
  }
  function typeTo(el,txt){clearTimeout(typing);if(still){el.textContent=txt;return}let i=0;el.textContent="";(function t(){el.textContent=txt.slice(0,++i);if(i<txt.length)typing=setTimeout(t,22)})()}
  function render(){
    const lean=clamp(vel*.05,-6,6);
    plane.style.transform=`translateX(-50%) scale(${k}) rotateX(${T+lean}deg) translateY(${pos}px)`;
    plane.style.setProperty("--sway",clamp(sway*-.06,-7,7).toFixed(2));
    let a=0;secs.forEach((sec,i)=>{const d=sec._b-pos;sec.classList.toggle("off",d<-1050);if(d<=420)a=i});
    if(a!=cur){cur=a;navs.forEach((n,i)=>n.classList.toggle("on",i==a));g("co-k").textContent=secs[a].dataset.name;typeTo(g("co-t"),secs[a].dataset.label)}
    g("hint").classList.toggle("gone",pos>60);
    drawBg(pos);lines();
  }
  // spring-follow the scroll position so it glides, overshoots a touch and settles
  function loop(){
    if(!on){raf=0;return}
    const target=Math.min(scrollY,maxS);
    if(still){pos=target;vel=0}else{vel=(vel+(target-pos)*.075)*.8;pos+=vel}
    sway+=(vel-sway)*.1;
    render();
    if(Math.abs(target-pos)>.3||Math.abs(vel)>.05||Math.abs(sway)>.05)raf=requestAnimationFrame(loop);else{pos=target;vel=0;sway=0;render();raf=0}
  }
  const kick=()=>{if(on&&!raf)raf=requestAnimationFrame(loop)};
  addEventListener("scroll",kick,{passive:true});
  addEventListener("resize",()=>{if(on){size();kick()}});
  function enter(){on=true;cur=-1;pos=0;vel=0;sway=0;document.body.classList.add("world");scrollTo(0,0);size();render();kick();
    if(!still){stage.classList.remove("shake");void stage.offsetWidth;setTimeout(()=>stage.classList.add("shake"),420)}
    g("exit").focus({preventScroll:true})}
  function exit(){on=false;document.body.classList.remove("world");g("spacer").style.height="0";scrollTo(0,0);
    if(!still){document.body.classList.add("landing");setTimeout(()=>document.body.classList.remove("landing"),520)}
    if(location.hash=="#doom")history.replaceState(null,"",location.pathname)}
  // liquid flood: blobs with a goo filter grow out of the button and swallow the page
  function liquid(cx,cy,done){
    const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.id="liquid";svg.setAttribute("aria-hidden","true");
    svg.innerHTML='<defs><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="16" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11"/></filter></defs><g filter="url(#goo)" fill="#1e44d8"></g>';
    document.body.append(svg);const gg=svg.querySelector("g"),D=Math.hypot(innerWidth,innerHeight);
    const B=Array.from({length:16},(_,i)=>{const c=document.createElementNS(NS,"circle");const a=Math.random()*6.283,d=i?Math.random()*D*.35:0;c.setAttribute("cx",cx+Math.cos(a)*d);c.setAttribute("cy",cy+Math.sin(a)*d);c.setAttribute("r",0);gg.append(c);return{c,delay:i*22,max:i?D*(.25+Math.random()*.35):D*1.1}});
    const t0=performance.now(),dur=620;
    (function f(t){let all=true;for(const b of B){const p=clamp((t-t0-b.delay)/dur,0,1);if(p<1)all=false;b.c.setAttribute("r",b.max*easeOut(p))}
      if(!all)requestAnimationFrame(f);else{done();svg.classList.add("out");setTimeout(()=>svg.remove(),380)}})(t0);
  }
  $$("[data-doom]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();
    const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,B=document.body;
    B.style.setProperty("--zx",cx+"px");B.style.setProperty("--zy",cy+"px");
    if(still){enter();return}
    b.classList.add("g");setTimeout(()=>b.classList.remove("g"),460);
    burstAt(cx,cy);liquid(cx,cy,()=>{B.style.setProperty("--zx","50%");B.style.setProperty("--zy","40%");enter()});
  }));
  g("exit").addEventListener("click",exit);
  addEventListener("keydown",e=>{if(e.key=="Escape"&&on)exit()});
  g("side").addEventListener("click",e=>{const b=e.target.closest("button");if(b)scrollTo({top:secs[b.dataset.i]._b-30,behavior:"auto"})});
  if(location.hash=="#doom")enter();
  document.fonts&&document.fonts.ready.then(()=>{if(on){size();kick()}});
}
}

{
const $=s=>document.querySelector(s);
const app=$("#app");
const KEY="ponimat-ii";
let st={lang:"ru",done:{},ex:{},name:""};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
if(!UI[st.lang])st.lang="ru";
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const T=k=>UI[st.lang][k];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.COURSE_DATA=window.COURSE_DATA||{};
const cOf=id=>CATALOG.find(c=>c.id===id);

/* data loading */
const loading={};
function loadCourse(id){
  const k=id+"."+st.lang;
  if(COURSE_DATA[k])return Promise.resolve(COURSE_DATA[k]);
  if(!loading[k])loading[k]=new Promise((res,rej)=>{const s=document.createElement("script");s.src="data/"+k+".js";s.onload=()=>COURSE_DATA[k]?res(COURSE_DATA[k]):rej();s.onerror=()=>{delete loading[k];rej()};document.body.appendChild(s)});
  return loading[k];
}
const doneIn=id=>{const c=cOf(id);let n=0;for(let i=1;i<=c.n;i++)if(st.done[id+"-"+i])n++;return n};
const qTotal=d=>d.lessons.reduce((s,l)=>s+l.q.length,0);
const need=n=>Math.ceil(n*.8);

/* static texts */
function staticText(){
  document.documentElement.lang=st.lang==="hy"?"hy":st.lang;
  document.querySelectorAll("[data-t]").forEach(el=>{el.textContent=T(el.dataset.t)});
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===st.lang));
  document.title=T("brand");
}
document.querySelector(".lang").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.dataset.l===st.lang)return;st.lang=b.dataset.l;save();staticText();route(true)});

/* hero generation */
let genRun=0;
function runGen(){
  const my=++genRun,steps=T("gen"),gen=$("#gen"),ctx=$("#ctx"),cands=$("#cands");
  if(!gen)return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce){gen.innerHTML=steps.map(s=>s[0]).join(" ").replace(/(\S+)$/,"<i>$1</i>");ctx.textContent=steps.slice(0,-1).map(s=>s[0]).join(" ")+" …";cands.innerHTML=cand(steps[steps.length-1][1]);cands.querySelectorAll(".tr i").forEach((el,i)=>el.style.width=steps[steps.length-1][1][i][1]+"%");return}
  let k=0;gen.innerHTML='<span class="cur"></span>';
  const tick=()=>{
    if(my!==genRun||!document.body.contains(gen))return;
    if(k>=steps.length){setTimeout(()=>{if(my!==genRun)return;k=0;gen.innerHTML='<span class="cur"></span>';tick()},4200);return}
    const w=steps.slice(0,k).map(s=>s[0]);
    ctx.textContent=(w.join(" ")||T("panelStart"))+" …";
    const sk=steps[k][1];cands.innerHTML=cand(sk);
    requestAnimationFrame(()=>requestAnimationFrame(()=>cands.querySelectorAll(".tr i").forEach((el,i)=>el.style.width=sk[i][1]+"%")));
    setTimeout(()=>{if(my!==genRun)return;const ww=steps.slice(0,k+1).map(s=>s[0]);gen.innerHTML=ww.map((x,i)=>i===ww.length-1?`<i>${x}</i>`:x).join(" ")+'<span class="cur"></span>';k++;setTimeout(tick,850)},1150);
  };
  tick();
}
const cand=list=>list.map((c,i)=>`<div class="cand${i===0?" pk":""}"><b>${c[0]}</b><div class="tr"><i></i></div><span>${c[1]} %</span></div>`).join("");

/* views */
const RINGS=`<svg viewBox="0 0 820 168" preserveAspectRatio="xMaxYMid slice" fill="none" aria-hidden="true"><g stroke="#f5c518" stroke-width="2.5"><path d="M640 190C590 150 520 144 440 158" stroke-opacity="1"/><path d="M640 190C690 150 760 144 840 158" stroke-opacity="1"/><path d="M640 174C590 134 520 128 440 142" stroke-opacity="0.55"/><path d="M640 174C690 134 760 128 840 142" stroke-opacity="0.55"/><path d="M640 158C590 118 520 112 440 126" stroke-opacity="0.3"/><path d="M640 158C690 118 760 112 840 126" stroke-opacity="0.3"/><path d="M640 190V160" stroke-opacity=".6"/></g><g stroke="#f5c518" stroke-width="1.5"><path d="M500 118L640 26" stroke-opacity=".7"/><path d="M540 100L640 26" stroke-opacity=".7"/><path d="M740 100L640 26" stroke-opacity=".7"/><path d="M780 118L640 26" stroke-opacity=".7"/></g><g fill="#f5c518"><circle cx="500" cy="118" r="4"/><circle cx="540" cy="100" r="4"/><circle cx="740" cy="100" r="4"/><circle cx="780" cy="118" r="4"/><circle cx="640" cy="26" r="9"/></g></svg>`;
function obanner(crumbs,title,sub,active,extra){
  const L=st.lang;
  return `<div class="wrap"><nav class="crumbs" aria-label="breadcrumb"><a href="#">⌂</a>${crumbs.map(c=>`<i>/</i>${c[1]?`<a href="${c[1]}">${c[0]}</a>`:`<span>${c[0]}</span>`}`).join("")}</nav></div>
  <section class="oband"><div class="wrap"><h1>${title}</h1>${sub?`<p>${sub}</p>`:""}${extra||""}</div>${RINGS}</section>
  <nav class="otabs"><div class="wrap"><a href="#"${active==="home"?' class="on"':""}>${T("about")}</a>${CATALOG.map(c=>`<a href="#${c.id}"${active===c.id?' class="on"':""}>${c.t[L]}</a>`).join("")}</div></nav>
  ${active==="home"?"":`<div class="msel"><div class="wrap"><label><span>${T("pickCourse")}</span><select onchange="location.hash=this.value"><option value=""${active==="home"?" selected":""}>${T("about")}</option>${CATALOG.map((c,i)=>`<option value="${c.id}"${active===c.id?" selected":""}>${i+1}. ${c.t[L]}</option>`).join("")}</select></label></div></div>`}`;
}
function home(){
  const L=st.lang;
  app.innerHTML=obanner([[T("about")]],T("brand"),T("heroSub"),"home",`<div class="bcta"><a class="btn y" href="#c1">${T("start")} →</a><a class="blink" href="#courses">${T("seeCourses")}</a></div>`)+`<section class="wrap band"><div class="intro">
   <div><h2 class="h2r">${T("introH")}</h2><p class="lead">${T("heroLead")}</p>
   <ul class="pts">${T("introPts").map(x=>`<li>${x}</li>`).join("")}</ul>
   <div class="row"><a class="btn" href="#c1">${T("start")}</a><a class="btn g" href="#courses">${T("seeCourses")}</a></div></div>
   <aside class="progbox"><h3>${T("prog")}</h3>${CATALOG.map((c,i)=>`<a href="#${c.id}"><b>${i+1}</b><span>${c.t[L]}</span><em>${c.n} ${T("lessons")}</em></a>`).join("")}<small>${T("progNote")}</small></aside>
  </div></section>
  <section class="band" id="try"><div class="wrap tryw">
   <div class="sh"><span class="kick">${T("tryKick")}</span><h2>${T("tryH")}</h2><p>${T("tryLead")}</p><a class="btn g" href="#c6">${T("tryMore")}</a></div>
   <div class="demo" data-demo="next"></div>
  </div></section>
  <section class="band alt" id="courses"><div class="wrap">
   <div class="sh"><h2>${T("catTitle")}</h2><p>${T("catLead")}</p></div>
   <div class="cat">${CATALOG.map((c,i)=>{const d=doneIn(c.id),ex=st.ex[c.id],passed=ex&&ex.date;
     return `<${c.ready?"a":"div"} class="cc${c.ready?" ready":" soon"}${c.fin?" fin":""}" ${c.ready?`href="#${c.id}"`:""}>
     <span class="num">${T("course")} ${i+1}</span><h3>${c.t[L]}</h3><p>${c.s[L]}</p>
     ${c.ready&&d?`<div class="bar"><i style="width:${d/c.n*100}%"></i></div>`:""}
     <div class="ft"><span>${c.n} ${T("lessons")}</span><span class="pill">${passed?T("passedC"):c.ready?T("ready"):T("soon")}</span></div></${c.ready?"a":"div"}>`}).join("")}</div>
  </div></section>
  <section class="band" id="cert-show"><div class="wrap certshow"><div><h2 style="font-size:clamp(32px,4.4vw,56px)">${T("certShowTitle")}</h2><p class="lead">${T("certShowLead")}</p></div>${certHTML({course:CATALOG[0].t[L],name:T("sampleName"),score:"31 / 33",date:"04.12.2026",cid:"UAI-C1-7K2QX",lessons:11,sample:1})}</div></section>
  <section class="band alt" id="how"><div class="wrap">
   <div class="sh"><h2>${T("howTitle")}</h2><p>${T("howLead")}</p></div>
   <ol class="steps">${T("steps").map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>
  </div></section>`;
  if(window.DEMOS)app.querySelectorAll(".demo").forEach(el=>{const f=DEMOS[el.dataset.demo];if(f)try{f(el,st.lang)}catch(e){console.error(e)}});
  scrollTo(0,0);
}

function notReady(){app.innerHTML=`<section class="wrap band"><a class="crumb" href="#">${T("allCourses")}</a><h1 style="font-size:clamp(36px,5vw,60px);margin-top:20px">${T("notReady")}</h1></section>`}
function failLoad(){app.innerHTML=`<section class="wrap band"><a class="crumb" href="#">${T("allCourses")}</a><p class="lead">${T("loadErr")}</p></section>`}

async function course(id,toExam){
  const c=cOf(id);if(!c.ready)return notReady();
  let d;try{d=await loadCourse(id)}catch(e){return failLoad()}
  const L=st.lang,dn=doneIn(id),n=qTotal(d),idx=CATALOG.indexOf(c);
  app.innerHTML=obanner([[T("navCourses"),"#courses"],[c.t[L]]],c.t[L],c.s[L],id)+`<section class="wrap band">
  <div class="chead"><div><h2 class="h2r">${T("course")} ${idx+1} · ${c.n} ${T("lessons")}</h2>
  <div class="list" style="border-top:0">${d.lessons.map((l,i)=>{const done=st.done[id+"-"+(i+1)];return `<a class="cell${done?" done":""}" href="#${id}-${i+1}"><span class="n">${i+1}</span><span><b>${l.t}</b><small>${l.min} ${T("min")}</small></span><span class="st">✓</span></a>`}).join("")}</div></div>
  <aside class="stat"><div class="big">${dn}<span> / ${c.n}</span></div><div class="pbar"><i style="width:${dn/c.n*100}%"></i></div><span class="mut">${T("progress")}</span>
  <div style="margin-top:22px"><a class="btn" href="#${id}-${Math.min(dn+1,c.n)}">${dn?T("next"):T("lessonN")+" 1"} →</a></div></aside></div>
  <div class="blk" id="exWrap"><h2>${T("exam")}</h2><p class="lead">${T("examLead")(n,need(n))}</p><div id="exBox"><button class="btn" id="exStart" type="button">${T("startExam")}</button></div></div>
  <div class="blk" id="certWrap"></div>
  ${c.link?`<div class="blk"><h2>${T("official")}</h2><p class="lead">${c.p[L]} ${T("officialNote")}</p><a class="btn g" href="${c.link}" target="_blank" rel="noopener">${c.linkT} ↗</a></div>`:c.p?`<div class="blk"><p class="lead">${c.p[L]}</p></div>`:""}
  </section>`;
  $("#exStart").addEventListener("click",()=>startExam(id,d));
  cert(id,d);
  if(toExam)$("#exWrap").scrollIntoView();else scrollTo(0,0);
}

function blocks(b){return b.map(([k,v,w])=>k==="h"?`<h3>${v}</h3>`:k==="p"?`<p>${v}</p>`:k==="ul"?`<ul>${v.map(x=>`<li>${x}</li>`).join("")}</ul>`:k==="tip"?`<p class="tip">${v}</p>`:k==="ex"?`<div class="ex"><b>${v}</b>${w}</div>`:k==="demo"?`<div class="demo" data-demo="${v}"></div>`:"").join("")}

async function lesson(id,num){
  const c=cOf(id);if(!c.ready)return notReady();
  let d;try{d=await loadCourse(id)}catch(e){return failLoad()}
  const i=num-1,l=d.lessons[i];if(!l)return course(id);
  const lid=id+"-"+num,L=st.lang;
  app.innerHTML=obanner([[T("navCourses"),"#courses"],[c.t[L],"#"+id],[T("lessonN")+" "+num]],l.t,`${T("lessonN")} ${num} / ${d.lessons.length} · ${l.min} ${T("min")}`,id)+`<section class="wrap band lgrid"><article class="read">
  <div class="key"><small>${T("keyIdea")}</small>${l.key}</div>
  <div class="txt">${blocks(l.body)}</div>
  <div class="task"><h2>${T("task")}</h2><p>${l.task}</p><p class="mut" style="font-size:15px">${T("taskHint")}</p><button class="btn g" id="ansBtn" type="button">${T("showAns")}</button><div class="ans" id="ans" hidden><b>${T("sample")}</b>${l.ans}</div></div>
  <div class="quiz"><div><h2>${T("quiz")}</h2><p class="mut" id="qState" style="margin:0">${st.done[lid]?`<span class="done-msg"><i>✓</i>${T("lessonDone")}</span>`:T("quizHint")}</p></div>
  ${l.q.map((q,qi)=>{const o=shuffle([0,1,2,3]);return `<div class="q" data-q="${qi}"><p>${qi+1}. ${q[0]}</p><div class="opts">${o.map(x=>`<button type="button" class="opt" data-ok="${x===0?1:0}">${q[x+1]}</button>`).join("")}</div><div class="why" hidden></div></div>`}).join("")}</div>
  <div class="nav2"><a class="btn g" href="#${i>0?id+"-"+i:id}">${i>0?"← "+T("prev"):T("toCourse")}</a><a class="btn" href="#${i<d.lessons.length-1?id+"-"+(num+1):id+"-exam"}">${i<d.lessons.length-1?T("next")+" →":T("toExam")+" →"}</a></div>
  </article>
  <aside class="lside"><div class="ls-in"><small>${T("courseLessons")}</small><b class="ls-t">${c.t[L]}</b>
   <div class="bar"><i style="width:${doneIn(id)/d.lessons.length*100}%"></i></div>
   <ol>${d.lessons.map((x,j)=>`<li class="${j===i?"on":""}${st.done[id+"-"+(j+1)]?" ok":""}"><a href="#${id}-${j+1}"><em>${st.done[id+"-"+(j+1)]?"✓":j+1}</em><span>${x.t}</span></a></li>`).join("")}</ol>
   <a class="btn g" href="#${id}-exam">${T("toExam")} →</a></div></aside></section>`;
  if(window.DEMOS)app.querySelectorAll(".demo").forEach(el=>{const f=DEMOS[el.dataset.demo];if(f)try{f(el,st.lang)}catch(e){console.error(e)}});
  $("#ansBtn").addEventListener("click",e=>{const a=$("#ans");a.hidden=!a.hidden;e.currentTarget.textContent=a.hidden?T("showAns"):T("hideAns")});
  const right=new Set();
  app.querySelectorAll(".q").forEach(q=>q.addEventListener("click",e=>{
    const b=e.target.closest(".opt");if(!b)return;const qq=l.q[+q.dataset.q],w=q.querySelector(".why");
    q.querySelectorAll(".opt").forEach(o=>o.classList.remove("r","w"));w.hidden=false;
    if(b.dataset.ok==="1"){b.classList.add("r");right.add(q.dataset.q);w.className="why okk";w.textContent=T("right")+" "+qq[5]}
    else{b.classList.add("w");right.delete(q.dataset.q);w.className="why";w.textContent=T("wrong")}
    if(right.size===l.q.length&&!st.done[lid]){st.done[lid]=1;save();$("#qState").innerHTML=`<span class="done-msg"><i>✓</i>${T("lessonDone")}</span>`}
  }));
  scrollTo(0,0);
}

let exQ=[];
function startExam(id,d){
  exQ=shuffle(d.lessons.flatMap(l=>l.q)).map(q=>({q,o:shuffle([0,1,2,3]),pick:-1}));
  const box=$("#exBox");
  box.innerHTML=`<div class="quiz" style="margin-top:24px">${exQ.map((x,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${x.q[0]}</p><div class="opts">${x.o.map(o=>`<button type="button" class="opt" data-o="${o}">${x.q[o+1]}</button>`).join("")}</div></div>`).join("")}</div>
  <div class="nav2" style="justify-content:flex-start;align-items:center"><button class="btn" id="exEnd" type="button">${T("finish")}</button><span class="mut" id="exLeft"></span></div>`;
  const left=()=>{$("#exLeft").textContent=T("answered")+": "+exQ.filter(x=>x.pick>=0).length+" / "+exQ.length};left();
  box.querySelectorAll(".q").forEach(q=>q.addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b)return;q.querySelectorAll(".opt").forEach(o=>o.classList.remove("sel"));b.classList.add("sel");exQ[+q.dataset.i].pick=+b.dataset.o;left()}));
  $("#exEnd").addEventListener("click",()=>endExam(id,d));
  $("#exWrap").scrollIntoView();
}
function endExam(id,d){
  const n=exQ.length,ok=exQ.filter(x=>x.pick===0).length,k=need(n),pass=ok>=k;
  $("#exBox").querySelectorAll(".q").forEach(q=>{const x=exQ[+q.dataset.i];q.querySelectorAll(".opt").forEach(b=>{b.classList.remove("sel");const o=+b.dataset.o;if(o===0)b.classList.add("r");else if(o===x.pick)b.classList.add("w")});q.insertAdjacentHTML("beforeend",`<div class="why${x.pick===0?" okk":""}">${x.pick===0?T("right"):x.pick<0?T("noAns"):T("err")} ${x.q[5]}</div>`)});
  const e=st.ex[id]||{best:0};if(ok>e.best)e.best=ok;e.n=n;
  if(pass&&!e.date){const dt=new Date();e.date=dt.getDate().toString().padStart(2,"0")+"."+String(dt.getMonth()+1).padStart(2,"0")+"."+dt.getFullYear();e.cid="UAI-"+id.toUpperCase()+"-"+Math.random().toString(36).slice(2,7).toUpperCase()}
  st.ex[id]=e;save();
  $("#exEnd").closest(".nav2").outerHTML=`<div style="margin-top:40px"><div class="result">${ok}<span> / ${n}</span></div><p class="lead" style="margin-top:0">${pass?T("pass"):T("fail")(k)}</p><button class="btn ${pass?"g":""}" type="button" id="exAgain">${T("again")}</button></div>`;
  $("#exAgain").addEventListener("click",()=>startExam(id,d));
  cert(id,d);
}

const EMBLEM=`<svg class="emb" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#002147"/><rect x="3.5" y="3.5" width="57" height="57" fill="none" stroke="#f5c518" stroke-width=".8" opacity=".55"/><g fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"><path d="M32 47C26 43.2 18.5 42.6 11 44.6V22.6C18.5 20.6 26 21.2 32 25ZM32 47C38 43.2 45.5 42.6 53 44.6V22.6C45.5 20.6 38 21.2 32 25Z"/></g><g stroke="#f5c518" stroke-width=".9" stroke-linecap="round"><path d="M17 29.5L32 12.5M17 35.5L32 12.5M47 29.5L32 12.5M47 35.5L32 12.5"/></g><g fill="#f5c518"><circle cx="32" cy="12.5" r="2.8"/><circle cx="17" cy="29.5" r="1.4"/><circle cx="17" cy="35.5" r="1.4"/><circle cx="47" cy="29.5" r="1.4"/><circle cx="47" cy="35.5" r="1.4"/></g></svg>`;
/* guilloche: banknote-style fine line work, generated once */
let GUIL="";
function guilloche(){
  if(GUIL)return GUIL;
  const W=1414,H=1000,f=n=>n.toFixed(1);
  const band=(x0,y0,x1,y1,amp,waves,k)=>{let d="";const L=Math.hypot(x1-x0,y1-y0),nx=-(y1-y0)/L,ny=(x1-x0)/L,N=Math.round(L/3);
    for(let w=0;w<waves;w++){let p="";for(let i=0;i<=N;i++){const t=i/N,ph=w/waves*Math.PI*2,o=amp*Math.sin(t*L/k+ph)*Math.cos(t*L/(k*7.3)+ph*.5);p+=(i?"L":"M")+f(x0+(x1-x0)*t+nx*o)+","+f(y0+(y1-y0)*t+ny*o)}d+=`<path d="${p}"/>`}return d};
  const m=46,b=26;
  let s=`<g fill="none" stroke="#002147" stroke-width=".55" opacity=".5">`;
  s+=band(m+b,m,W-m-b,m,9,7,11)+band(m+b,H-m,W-m-b,H-m,9,7,11)+band(m,m+b,m,H-m-b,9,7,11)+band(W-m,m+b,W-m,H-m-b,9,7,11);
  s+=`</g>`;
  const ros=(cx,cy,R,r,d,n,col,op,sw)=>{let p="";const k=(R-r)/r;for(let i=0;i<=n;i++){const t=i/n*Math.PI*2*r/ gcd(R,r);p+=(i?"L":"M")+f(cx+(R-r)*Math.cos(t)+d*Math.cos(k*t))+","+f(cy+(R-r)*Math.sin(t)-d*Math.sin(k*t))}return `<path d="${p}" fill="none" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`};
  function gcd(a,b){return b?gcd(b,a%b):a}
  [[m,m],[W-m,m],[m,H-m],[W-m,H-m]].forEach(([x,y])=>{s+=ros(x,y,26,6,15,900,"#b8860b",.9,.7)+ros(x,y,20,4,10,700,"#002147",.6,.5)});
  for(let i=0;i<5;i++)s+=ros(W/2,H/2+20,300-i*28,23+i*2,120-i*14,2400,"#b8860b",.07,.8);
  s+=`<rect x="${m-12}" y="${m-12}" width="${W-2*m+24}" height="${H-2*m+24}" fill="none" stroke="#002147" stroke-width="1.2"/><rect x="${m+16}" y="${m+16}" width="${W-2*m-32}" height="${H-2*m-32}" fill="none" stroke="#b8860b" stroke-width=".8"/>`;
  return GUIL=`<svg class="gl" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}
function seal(){
  const txt=esc((T("certSeal")+" ").repeat(2)),pts=[];
  for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%2?92:100;pts.push((100+r*Math.cos(a)).toFixed(1)+","+(100+r*Math.sin(a)).toFixed(1))}
  return `<svg class="seal" viewBox="0 0 200 250" aria-hidden="true"><defs>
  <linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6400"/><stop offset=".28" stop-color="#f3d77a"/><stop offset=".5" stop-color="#b8860b"/><stop offset=".72" stop-color="#f8e39a"/><stop offset="1" stop-color="#7a5600"/></linearGradient>
  <radialGradient id="gi" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f6dd86"/><stop offset=".6" stop-color="#c99a1e"/><stop offset="1" stop-color="#8a6400"/></radialGradient>
  <path id="sp" d="M100,100 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0"/></defs>
  <path d="M70 170 L52 246 L74 232 L88 250 L100 178Z" fill="#002147"/><path d="M130 170 L148 246 L126 232 L112 250 L100 178Z" fill="#0b3366"/>
  <polygon points="${pts.join(" ")}" fill="url(#gf)"/>
  <circle cx="100" cy="100" r="82" fill="url(#gi)" stroke="#7a5600" stroke-width="1"/>
  <circle cx="100" cy="100" r="77" fill="none" stroke="#fff3c4" stroke-width=".8" opacity=".8"/>
  <circle cx="100" cy="100" r="54" fill="none" stroke="#7a5600" stroke-width="1"/>
  <g class="rot"><text font-family="'Source Serif 4','Noto Serif Armenian',serif" font-size="12" font-weight="600" fill="#5a3f00" letter-spacing="2"><textPath href="#sp" textLength="410">${txt}</textPath></text></g>
  <g transform="translate(100 102) scale(1.45) translate(-32 -30)"><g fill="none" stroke="#5a3f00" stroke-width="1.9" stroke-linejoin="round"><path d="M32 47C26 43.2 18.5 42.6 11 44.6V22.6C18.5 20.6 26 21.2 32 25ZM32 47C38 43.2 45.5 42.6 53 44.6V22.6C45.5 20.6 38 21.2 32 25Z"/></g><g stroke="#5a3f00" stroke-width="1.1"><path d="M17 29.5L32 12.5M47 29.5L32 12.5"/></g><circle cx="32" cy="12.5" r="3" fill="#5a3f00"/></g></svg>`;
}
function signature(){
  const nm=st.lang==="ru"?"С. Давыдов":"S. Davydov";
  return `<div class="sg"><svg viewBox="0 0 420 130" aria-label="${nm}" role="img">
  <text class="sgt" x="22" y="78" transform="rotate(-5 210 70)">${nm}</text>
  <path class="sgf" d="M326 66C366 50 414 56 402 78C390 98 300 104 200 103C130 102 60 100 8 108"/>
  <path class="sgd" d="M70 92C130 86 200 85 246 89"/></svg></div>`;
}
function certHTML(o){
  return `<div class="cert">${guilloche()}${o.sample?`<div class="smp">${T("sample")}</div>`:""}
  <div class="in">
   <div class="hd">${EMBLEM}<span>${T("brand")}</span></div>
   <div class="kd">${T("certKind")}</div>
   <div class="lb">${T("issued")}</div>
   <div class="nm" ${o.sample?"":'id="nmOut"'}>${esc(o.name)}</div>
   <div class="orn"><i></i><b></b><i></i></div>
   <div class="ln">${T("certLine")(o.lessons)}</div>
   <div class="ct">${o.course}</div>
   <div class="bt">
    <div class="col"><b>${o.date}</b><span>${T("cDate")}</span></div>
    ${seal()}
    <div class="col">${signature()}<span>${T("cSign")}</span></div>
   </div>
   <div class="ft">${T("cNum")} ${o.cid} · ${T("cScore")} ${o.score} · ${T("cLessons")} ${o.lessons}</div>
  </div></div><p class="czh">${T("tapZoom")}</p>`;
}
function cert(id,d){
  const c=cOf(id),e=st.ex[id],n=qTotal(d),k=need(n),open=e&&e.best>=k,L=st.lang;
  const w=$("#certWrap");
  w.innerHTML=`<h2>${T("cert")}</h2>`+(open?`<p class="lead">${T("certLead")}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><input type="text" id="nmIn" placeholder="${esc(T("namePh"))}" aria-label="${esc(T("namePh"))}" autocomplete="name"><button class="btn" id="prBtn" type="button">${T("savePdf")}</button></div><p class="pdfnote">${T("pdfNote")}</p>
  ${certHTML({course:c.t[L],name:st.name||T("namePh"),score:e.best+" / "+e.n,date:e.date,cid:e.cid,lessons:d.lessons.length})}`
  :`<p class="lead">${T("certLock")(k,n)}</p>${certHTML({course:c.t[L],name:T("sampleName"),score:k+" / "+n,date:"—",cid:"UAI-"+id.toUpperCase()+"-00000",lessons:d.lessons.length,sample:1})}`);
  if(!open)return;
  const inp=$("#nmIn"),out=$("#nmOut");inp.value=st.name||"";out.textContent=st.name||T("namePh");
  inp.addEventListener("input",()=>{st.name=inp.value.trim();out.textContent=st.name||T("namePh");save()});
  $("#prBtn").addEventListener("click",()=>{document.body.classList.add("printing");try{window.print()}catch(err){}setTimeout(()=>document.body.classList.remove("printing"),600)});
}

/* reading progress */
addEventListener("scroll",()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);$("#rprog").style.width=(app.querySelector(".read")?p*100:0)+"%"},{passive:true});

/* router */
function route(keep){
  const h=location.hash.slice(1);let m;
  genRun++;
  if((m=h.match(/^(c\d)-(\d+)$/))&&cOf(m[1]))lesson(m[1],+m[2]);
  else if((m=h.match(/^(c\d)-exam$/))&&cOf(m[1]))course(m[1],true);
  else if(cOf(h))course(h);
  else if(/^certificate-(ru|en|hy)(-c[1-6])?$/.test(h)){const m=h.match(/^certificate-(ru|en|hy)(?:-c([1-6]))?$/),i=(+m[2]||1)-1,S=[[11,31,33,"7K2QX"],[8,23,24,"4M9TB"],[8,22,24,"9R3LD"],[9,26,27,"2H8WF"],[6,17,18,"6P1ZC"],[10,29,30,"3N5VY"]][i];st.lang=m[1];staticText();document.body.classList.add("solo");app.innerHTML=certHTML({course:CATALOG[i].t[st.lang],name:T("sampleName"),score:S[1]+" / "+S[2],date:"04.12.2026",cid:"UAI-C"+(i+1)+"-"+S[3],lessons:S[0]})}
  else if(h==="certificate"){app.innerHTML=`<section class="wrap band"><a class="crumb" href="#">${T("allCourses")}</a><h1 style="font-size:clamp(36px,5vw,60px);margin:18px 0 8px">${T("certShowTitle")}</h1><p class="lead">${T("certShowLead")}</p>${certHTML({course:CATALOG[0].t[st.lang],name:T("sampleName"),score:"31 / 33",date:"04.12.2026",cid:"UAI-C1-7K2QX",lessons:11,sample:1})}</section>`;scrollTo(0,0)}
  else{home();if(h==="courses"||h==="how")document.getElementById(h).scrollIntoView();else if(!keep)scrollTo(0,0)}
}
addEventListener("hashchange",()=>route());
staticText();route();
/* signature draws itself when the certificate scrolls into view */
const sgIO="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("go");sgIO.unobserve(e.target)}}),{threshold:.4}):null;
new MutationObserver(()=>document.querySelectorAll(".cert .sg:not(.go):not([data-o])").forEach(el=>{el.dataset.o=1;sgIO?sgIO.observe(el):el.classList.add("go")})).observe(document.body,{childList:true,subtree:true});
/* phone: tap the certificate to see it full screen, turned sideways */
const czMQ=matchMedia("(max-width:700px)");
function czClose(){const o=document.querySelector(".cz");if(o){o.remove();document.documentElement.style.overflow=""}}
document.addEventListener("click",e=>{
  if(document.querySelector(".cz")){czClose();return}
  const c=e.target.closest(".cert");if(!c||!czMQ.matches||e.target.closest("input,button,a"))return;
  const o=document.createElement("div");o.className="cz";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
  o.innerHTML=`<button type="button" class="czx" aria-label="${T("close")}">×</button>`;
  const k=c.cloneNode(true);k.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));
  const w=document.createElement("div");w.className="czin";w.appendChild(k);o.appendChild(w);
  o.insertAdjacentHTML("beforeend",`<p class="czp">${T("panHint")}</p>`);
  document.body.appendChild(o);document.documentElement.style.overflow="hidden";
  o.scrollLeft=(o.scrollWidth-o.clientWidth)/2;o.scrollTop=(o.scrollHeight-o.clientHeight)/2;
});
addEventListener("keydown",e=>{if(e.key==="Escape")czClose()});

}

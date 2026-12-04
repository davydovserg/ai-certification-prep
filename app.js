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
function home(){
  const L=st.lang;
  app.innerHTML=`<section class="wrap hero">
  <div class="hgrid">
   <div><h1 class="gen" id="gen" aria-label="${esc(T("gen").map(s=>s[0]).join(" "))}"></h1><p class="lead">${T("heroLead")}</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#c1">${T("start")}</a><a class="btn g" href="#courses">${T("seeCourses")}</a></div></div>
   <div class="panel" aria-hidden="true"><h4>${T("panelTitle")}</h4><div class="ctx" id="ctx"></div><div id="cands"></div><small>${T("panelNote")}</small></div>
  </div>
  <div class="facts">${T("facts").map(f=>`<span>${f}</span>`).join("")}</div>
  </section>
  <section class="band" id="courses"><div class="wrap">
   <div class="sh"><h2>${T("catTitle")}</h2><p>${T("catLead")}</p></div>
   <div class="cat">${CATALOG.map((c,i)=>{const d=doneIn(c.id),ex=st.ex[c.id],passed=ex&&ex.date;
     return `<${c.ready?"a":"div"} class="cc${c.ready?" ready":" soon"}${c.fin?" fin":""}" ${c.ready?`href="#${c.id}"`:""}>
     <span class="num">${String(i+1).padStart(2,"0")}</span><h3>${c.t[L]}</h3><p>${c.s[L]}</p>
     ${c.ready&&d?`<div class="bar"><i style="width:${d/c.n*100}%"></i></div>`:""}
     <div class="ft"><span>${c.n} ${T("lessons")}</span><span class="pill">${passed?T("passedC"):c.ready?T("ready"):T("soon")}</span></div></${c.ready?"a":"div"}>`}).join("")}</div>
  </div></section>
  <section class="band" id="cert-show"><div class="wrap certshow"><div><h2 style="font-size:clamp(32px,4.4vw,56px)">${T("certShowTitle")}</h2><p class="lead">${T("certShowLead")}</p></div>${certHTML({course:CATALOG[0].t[L],name:T("sampleName"),score:"31 / 33",date:"04.12.2026",cid:"UAI-C1-7K2QX",lessons:11,sample:1})}</div></section>
  <section class="band" id="how"><div class="wrap">
   <div class="sh"><h2>${T("howTitle")}</h2><p>${T("howLead")}</p></div>
   <ol class="steps">${T("steps").map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>
  </div></section>`;
  runGen();
}

function notReady(){app.innerHTML=`<section class="wrap band"><a class="crumb" href="#">${T("allCourses")}</a><h1 style="font-size:clamp(36px,5vw,60px);margin-top:20px">${T("notReady")}</h1></section>`}
function failLoad(){app.innerHTML=`<section class="wrap band"><a class="crumb" href="#">${T("allCourses")}</a><p class="lead">${T("loadErr")}</p></section>`}

async function course(id,toExam){
  const c=cOf(id);if(!c.ready)return notReady();
  let d;try{d=await loadCourse(id)}catch(e){return failLoad()}
  const L=st.lang,dn=doneIn(id),n=qTotal(d),idx=CATALOG.indexOf(c);
  app.innerHTML=`<section class="wrap band">
  <div class="chead"><div><a class="crumb" href="#">${T("allCourses")}</a><h1>${c.t[L]}</h1><p class="lead" style="margin-bottom:0">${c.s[L]}</p></div>
  <div class="stat"><div class="big">${dn}<span> / ${c.n}</span></div><div class="pbar"><i style="width:${dn/c.n*100}%"></i></div><span class="mut">${T("progress")}</span>
  <div style="margin-top:18px"><a class="btn" href="#${id}-${Math.min(dn+1,c.n)}">${dn?T("next"):T("start")}</a></div></div></div>
  <div class="list">${d.lessons.map((l,i)=>{const done=st.done[id+"-"+(i+1)];return `<a class="cell${done?" done":""}" href="#${id}-${i+1}"><span class="n">${String(i+1).padStart(2,"0")}</span><span><b>${l.t}</b><small>${l.min} ${T("min")}</small></span><span class="st">✓</span></a>`}).join("")}</div>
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
  app.innerHTML=`<section class="wrap band"><article class="read">
  <a class="crumb" href="#${id}">← ${c.t[L]}</a>
  <div class="meta"><span>${T("lessonN")} ${num} / ${d.lessons.length}</span><span>${l.min} ${T("min")}</span></div>
  <h1>${l.t}</h1>
  <div class="key"><small>${T("keyIdea")}</small>${l.key}</div>
  <div class="txt">${blocks(l.body)}</div>
  <div class="task"><h2>${T("task")}</h2><p>${l.task}</p><p class="mut" style="font-size:15px">${T("taskHint")}</p><button class="btn g" id="ansBtn" type="button">${T("showAns")}</button><div class="ans" id="ans" hidden><b>${T("sample")}</b>${l.ans}</div></div>
  <div class="quiz"><div><h2>${T("quiz")}</h2><p class="mut" id="qState" style="margin:0">${st.done[lid]?`<span class="done-msg"><i>✓</i>${T("lessonDone")}</span>`:T("quizHint")}</p></div>
  ${l.q.map((q,qi)=>{const o=shuffle([0,1,2,3]);return `<div class="q" data-q="${qi}"><p>${qi+1}. ${q[0]}</p><div class="opts">${o.map(x=>`<button type="button" class="opt" data-ok="${x===0?1:0}">${q[x+1]}</button>`).join("")}</div><div class="why" hidden></div></div>`}).join("")}</div>
  <div class="nav2"><a class="btn g" href="#${i>0?id+"-"+i:id}">${i>0?"← "+T("prev"):T("toCourse")}</a><a class="btn" href="#${i<d.lessons.length-1?id+"-"+(num+1):id+"-exam"}">${i<d.lessons.length-1?T("next")+" →":T("toExam")+" →"}</a></div>
  </article></section>`;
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

function rng(seed){let s=2166136261;for(const ch of seed)s=Math.imul(s^ch.charCodeAt(0),16777619)>>>0;return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296}
function net(seed){
  const r=rng(seed),layers=[4,6,7,6,3],W=460,H=620,nodes=[];
  layers.forEach((n,li)=>{for(let i=0;i<n;i++){nodes.push({x:40+li*(W-80)/(layers.length-1)+(r()-.5)*18,y:60+(i+.5)*(H-120)/n+(r()-.5)*22,l:li,hot:r()>.72})}});
  let e="";
  for(const a of nodes)for(const b of nodes){if(b.l!==a.l+1)continue;const v=r();if(v<.45)continue;const hot=a.hot&&b.hot;e+=`<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${hot?"#c6ff3d":"#2b3036"}" stroke-width="${hot?1.6:.8}" opacity="${hot?.9:.8}"/>`}
  const c=nodes.map(n=>`<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.hot?7:4}" fill="${n.hot?"#c6ff3d":"#111418"}" stroke="${n.hot?"#c6ff3d":"#3a3f47"}" stroke-width="1.5"/>${n.hot?`<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="16" fill="#c6ff3d" opacity=".12"/>`:""}`).join("");
  return `<svg class="net" viewBox="0 0 ${W} ${H}" aria-hidden="true">${e}${c}</svg>`;
}
function seal(){
  const txt=esc(T("certSeal").repeat(2));
  return `<svg class="seal" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="sp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs>
  <circle cx="100" cy="100" r="96" fill="none" stroke="#c6ff3d" stroke-width="1.5"/><circle cx="100" cy="100" r="62" fill="#c6ff3d"/>
  <g class="rot"><text font-family="Inter,'Noto Sans Armenian',sans-serif" font-size="11.5" font-weight="700" fill="#c6ff3d" letter-spacing="1.2"><textPath href="#sp" textLength="480">${txt}</textPath></text></g>
  <path d="M74 101 l17 17 l36 -38" fill="none" stroke="#07080a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function certHTML(o){
  return `<div class="cert">${net(o.cid)}<div class="fr"></div>${o.sample?`<div class="smp">${T("sample")}</div>`:""}
  <div class="in">
   <div class="tp"><span class="lg"><i></i>${T("brand")}</span><span>${T("cNum")} ${o.cid}</span></div>
   <div class="md"><div class="kd">${T("certKind")}</div><div class="ct">${o.course}</div><div class="lb">${T("issued")}</div><div class="nm" ${o.sample?"":'id="nmOut"'}>${esc(o.name)}</div><div class="ln">${T("certLine")(o.lessons)}</div></div>
   <div class="bt"><div><span>${T("cScore")}</span><b>${o.score}</b></div><div><span>${T("cDate")}</span><b>${o.date}</b></div><div><span>${T("cLessons")}</span><b>${o.lessons}</b></div><div><div class="sg">Sergey Davydov</div></div></div>
  </div>${seal()}</div>`;
}
function cert(id,d){
  const c=cOf(id),e=st.ex[id],n=qTotal(d),k=need(n),open=e&&e.best>=k,L=st.lang;
  const w=$("#certWrap");
  w.innerHTML=`<h2>${T("cert")}</h2>`+(open?`<p class="lead">${T("certLead")}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><input type="text" id="nmIn" placeholder="${esc(T("namePh"))}" aria-label="${esc(T("namePh"))}" autocomplete="name"><button class="btn g" id="prBtn" type="button">${T("savePdf")}</button></div>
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
}

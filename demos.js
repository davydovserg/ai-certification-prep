/* Живые демонстрации для курса «Понимать ИИ». Каждая демо: DEMOS[name](el, lang). */
(function(){
const X={
ru:{live:"Живая демонстрация",tokens:"Токены",tokHint:"Упрощённая модель: настоящие токенизаторы учатся на частоте кусочков слов. Русский и армянский текст обычно режется на больше токенов, чем английский.",chars:"символов",words:"слов",toks:"токенов",tokDef:"Нейросеть читает текст не буквами и не словами, а кусочками.",
next:"Предсказание следующего слова",nextHint:"Это цепь Маркова: таблица «какое слово чаще идёт после какого». Большие модели делают то же самое, но смотрят на весь текст сразу и обучены на триллионах слов.",auto:"Дописать само",reset:"Заново",clickNext:"Нажмите на слово, чтобы добавить его",
temp:"Температура",tempHint:"Низкая температура — модель почти всегда выбирает самое вероятное слово. Высокая — чаще рискует и выдаёт странное.",gen8:"Сгенерировать 8 раз",tLow:"точно и скучно",tHigh:"творчески и рискованно",
embed:"Карта смыслов",embedHint:"Каждое слово — точка. Близкие по смыслу слова лежат рядом. Нажмите на слово, чтобы увидеть соседей.",analogy:"король − мужчина + женщина",near:"Ближайшие",approx:"≈",
attn:"Внимание",attnHint:"Нажмите на любое слово и посмотрите, на какие слова модель «смотрит», чтобы его понять. Поменяйте конец фразы — и «он» начнёт указывать на другое.",vA:"…он устал",vB:"…он слишком высокий",
ctx:"Окно контекста",ctxHint:"Модель видит только то, что помещается в окно. Всё, что раньше, для неё не существует.",win:"Размер окна, сообщений",forgot:"за окном",ans:"Ответ модели",
learn:"Обучение на примерах",learnHint:"Модель не знает правила заранее. Она сдвигает линию после каждой ошибки — это и есть обучение. Нажмите на поле, чтобы добавить свою точку.",step:"Один шаг",train:"Учить",acc:"точность",epoch:"эпоха",clsA:"Класс A",clsB:"Класс B",
hal:"Уверенность и знание",halHint:"Текст звучит одинаково уверенно, хотя в первом случае модель знает ответ, а во втором — угадывает из почти равных вариантов. Это и есть галлюцинация.",conf:"уверенность модели",says:"Модель пишет",
agent:"Цикл агента",agentHint:"Агент не отвечает сразу: он планирует, вызывает инструменты, смотрит на результат и проверяет себя. Последнее слово — за человеком.",run:"Запустить агента"},
en:{live:"Live demo",tokens:"Tokens",tokHint:"A simplified model: real tokenizers learn from how often word pieces appear. Russian and Armenian text usually splits into more tokens than English.",chars:"characters",words:"words",toks:"tokens",tokDef:"A neural network reads text not letter by letter or word by word, but in pieces.",
next:"Next-word prediction",nextHint:"This is a Markov chain: a table of which word tends to follow which. Large models do the same but look at the whole text at once and are trained on trillions of words.",auto:"Let it write",reset:"Start over",clickNext:"Click a word to add it",
temp:"Temperature",tempHint:"Low temperature — the model almost always picks the most likely word. High — it takes more risks and says odd things.",gen8:"Generate 8 times",tLow:"precise and dull",tHigh:"creative and risky",
embed:"A map of meaning",embedHint:"Each word is a point. Words with similar meanings sit close together. Click a word to see its neighbours.",analogy:"king − man + woman",near:"Nearest",approx:"≈",
attn:"Attention",attnHint:"Click any word to see which words the model “looks at” to understand it. Change the end of the sentence — and “it” points to something else.",vA:"…it was tired",vB:"…it was too high",
ctx:"Context window",ctxHint:"The model only sees what fits in the window. Everything earlier doesn't exist for it.",win:"Window size, messages",forgot:"outside",ans:"Model's answer",
learn:"Learning from examples",learnHint:"The model doesn't know the rule in advance. It shifts the line after every mistake — that is learning. Click the field to add your own point.",step:"One step",train:"Train",acc:"accuracy",epoch:"epoch",clsA:"Class A",clsB:"Class B",
hal:"Confidence vs knowledge",halHint:"The text sounds equally confident, yet in the first case the model knows the answer and in the second it guesses among nearly equal options. That is a hallucination.",conf:"model confidence",says:"The model writes",
agent:"The agent loop",agentHint:"An agent doesn't answer at once: it plans, calls tools, looks at the result and checks itself. The final word belongs to a human.",run:"Run the agent"},
hy:{live:"Կենդանի ցուցադրություն",tokens:"Թոքեններ",tokHint:"Պարզեցված մոդել․ իրական թոքենիզատորները սովորում են բառերի կտորների հաճախականությունից։ Հայերեն և ռուսերեն տեքստը սովորաբար ավելի շատ թոքենների է բաժանվում, քան անգլերենը։",chars:"նիշ",words:"բառ",toks:"թոքեն",tokDef:"Նեյրոցանցը տեքստը կարդում է ոչ տառերով և ոչ բառերով, այլ կտորներով։",
next:"Հաջորդ բառի կանխատեսում",nextHint:"Սա Մարկովի շղթա է․ աղյուսակ, թե որ բառն է ավելի հաճախ գալիս որից հետո։ Մեծ մոդելներն անում են նույնը, բայց նայում են ամբողջ տեքստին միանգամից և սովորել են տրիլիոնավոր բառերի վրա։",auto:"Թող ինքը գրի",reset:"Նորից",clickNext:"Սեղմեք բառի վրա՝ այն ավելացնելու համար",
temp:"Ջերմաստիճան",tempHint:"Ցածր ջերմաստիճան՝ մոդելը գրեթե միշտ ընտրում է ամենահավանական բառը։ Բարձր՝ ավելի հաճախ է ռիսկի դիմում և տարօրինակ բաներ ասում։",gen8:"Գեներացնել 8 անգամ",tLow:"ճշգրիտ և ձանձրալի",tHigh:"ստեղծագործ և ռիսկային",
embed:"Իմաստների քարտեզ",embedHint:"Յուրաքանչյուր բառ կետ է։ Իմաստով մոտ բառերը կողք կողքի են։ Սեղմեք բառի վրա՝ հարևաններին տեսնելու համար։",analogy:"թագավոր − տղամարդ + կին",near:"Մոտակաները",approx:"≈",
attn:"Ուշադրություն",attnHint:"Սեղմեք ցանկացած բառի վրա և տեսեք, թե որ բառերին է մոդելը «նայում»՝ այն հասկանալու համար։ Փոխեք նախադասության վերջը, և «այն»-ը ցույց կտա այլ բան։",vA:"…այն հոգնած էր",vB:"…այն շատ բարձր էր",
ctx:"Համատեքստի պատուհան",ctxHint:"Մոդելը տեսնում է միայն այն, ինչ տեղավորվում է պատուհանում։ Ամեն ինչ, ինչ ավելի վաղ է, նրա համար գոյություն չունի։",win:"Պատուհանի չափը, հաղորդագրություն",forgot:"դուրս է",ans:"Մոդելի պատասխանը",
learn:"Ուսուցում օրինակներով",learnHint:"Մոդելը նախապես չգիտի կանոնը։ Այն տեղաշարժում է գիծը յուրաքանչյուր սխալից հետո․ սա է ուսուցումը։ Սեղմեք դաշտի վրա՝ ձեր կետն ավելացնելու համար։",step:"Մեկ քայլ",train:"Սովորեցնել",acc:"ճշգրտություն",epoch:"էպոխա",clsA:"Դաս A",clsB:"Դաս B",
hal:"Վստահություն և գիտելիք",halHint:"Տեքստը հնչում է նույնքան վստահ, թեև առաջին դեպքում մոդելը գիտի պատասխանը, իսկ երկրորդում՝ գուշակում է գրեթե հավասար տարբերակներից։ Սա է հալյուցինացիան։",conf:"մոդելի վստահությունը",says:"Մոդելը գրում է",
agent:"Գործակալի ցիկլը",agentHint:"Գործակալը միանգամից չի պատասխանում․ այն պլանավորում է, կանչում գործիքներ, նայում արդյունքին և ստուգում իրեն։ Վերջին խոսքը մարդունն է։",run:"Գործարկել գործակալին"}
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shell=(el,t,title,hint,inner)=>{el.innerHTML=`<div class="dm-h"><i></i>${t.live} · ${title}</div>${inner}<p class="dm-hint">${hint}</p>`};
const bars=(rows,max)=>rows.map(([lab,p,extra])=>`<button type="button" class="dm-bar" data-w="${esc(lab)}" ${extra||""}><span class="dm-bl">${esc(lab)}</span><span class="dm-tr"><i style="width:${(p/(max||1)*100).toFixed(1)}%"></i></span><span class="dm-p">${(p*100).toFixed(p<.1?1:0)}%</span></button>`).join("");
const pick=ps=>{let r=Math.random(),a=0;for(let i=0;i<ps.length;i++){a+=ps[i];if(r<a)return i}return ps.length-1};

/* 1. Токены */
function tokens(el,L){const t=X[L];
  const def={ru:"Нейросети читают текст кусочками — токенами. Попробуйте написать своё!",en:"Neural networks read text in pieces called tokens. Try typing your own!",hy:"Նեյրոցանցերը տեքստը կարդում են կտորներով՝ թոքեններով։ Փորձեք գրել ձերը։"}[L];
  shell(el,t,t.tokens,t.tokHint,`<p class="dm-sub">${t.tokDef}</p><textarea class="dm-in" rows="2">${esc(def)}</textarea><div class="dm-chips"></div><div class="dm-stat"></div>`);
  const ta=el.querySelector("textarea"),box=el.querySelector(".dm-chips"),stt=el.querySelector(".dm-stat");
  const run=()=>{const v=ta.value,parts=v.match(/\s*[\p{L}\p{N}]+|\s*[^\s\p{L}\p{N}]/gu)||[],out=[];
    parts.forEach(p=>{const sp=p.match(/^\s*/)[0],w=p.slice(sp.length);if(w.length<=5){out.push(sp+w);return}out.push(sp+w.slice(0,4));for(let i=4;i<w.length;i+=3)out.push(w.slice(i,i+3))});
    box.innerHTML=out.map((x,i)=>`<span class="dm-tok c${i%5}">${esc(x.replace(/^\s+/,"·"))}</span>`).join("");
    const words=(v.match(/[\p{L}\p{N}]+/gu)||[]).length;
    stt.innerHTML=`<b>${v.length}</b> ${t.chars} · <b>${words}</b> ${t.words} · <b class="lm">${out.length}</b> ${t.toks}`};
  ta.addEventListener("input",run);run()}

/* 2. Следующее слово (биграммы) */
const CORP={
ru:"кошка спит на диване . кошка любит молоко . собака спит на ковре . собака любит гулять в парке . мы гуляем в парке утром . утром я пью кофе . утром я пью чай с лимоном . я люблю чай с мёдом . мы любим гулять вечером . вечером кошка играет с мячом . собака играет с мячом в парке . я читаю книгу вечером . мы пьём чай вечером . утром кошка спит на окне .",
en:"the cat sleeps on the sofa . the cat likes milk . the dog sleeps on the rug . the dog likes walks in the park . we walk in the park in the morning . in the morning i drink coffee . in the morning i drink tea with lemon . i like tea with honey . in the evening the cat plays with a ball . the dog plays with a ball in the park . i read a book in the evening . we drink tea in the evening .",
hy:"կատուն քնում է բազմոցին . կատուն սիրում է կաթ . շունը քնում է գորգին . շունը սիրում է զբոսնել այգում . մենք զբոսնում ենք այգում առավոտյան . առավոտյան ես խմում եմ սուրճ . առավոտյան ես խմում եմ թեյ կիտրոնով . ես սիրում եմ թեյ մեղրով . երեկոյան կատուն խաղում է գնդակով . շունը խաղում է գնդակով այգում . ես կարդում եմ գիրք երեկոյան . մենք խմում ենք թեյ երեկոյան ."};
const START={ru:"утром",en:"in",hy:"առավոտյան"};
function next(el,L){const t=X[L],w=CORP[L].split(" "),M={};
  for(let i=0;i<w.length-1;i++){if(w[i]===".")continue;(M[w[i]]=M[w[i]]||{})[w[i+1]]=(M[w[i]][w[i+1]]||0)+1}
  let seq=[START[L]],timer=null;
  shell(el,t,t.next,t.nextHint,`<div class="dm-line"></div><p class="dm-sub">${t.clickNext}</p><div class="dm-bars"></div><div class="dm-row"><button type="button" class="dm-btn lm">${t.auto}</button><button type="button" class="dm-btn">${t.reset}</button></div>`);
  const line=el.querySelector(".dm-line"),bx=el.querySelector(".dm-bars"),[bA,bR]=el.querySelectorAll(".dm-btn");
  const dist=()=>{const m=M[seq[seq.length-1]]||{};const tot=Object.values(m).reduce((a,b)=>a+b,0);return Object.entries(m).map(([k,v])=>[k,v/tot]).sort((a,b)=>b[1]-a[1]).slice(0,5)};
  const draw=()=>{line.innerHTML=seq.map((x,i)=>`<span class="${i===seq.length-1?"lm":""}">${esc(x)}</span>`).join(" ")+`<span class="dm-cur"></span>`;
    const d=dist();bx.innerHTML=d.length&&seq[seq.length-1]!=="."?bars(d,d[0][1]):"";};
  bx.addEventListener("click",e=>{const b=e.target.closest(".dm-bar");if(!b||seq.length>18)return;seq.push(b.dataset.w);draw()});
  bA.addEventListener("click",()=>{clearInterval(timer);timer=setInterval(()=>{const d=dist();if(!d.length||seq[seq.length-1]==="."||seq.length>16){clearInterval(timer);return}const tot=d.reduce((a,b)=>a+b[1],0);seq.push(d[pick(d.map(x=>x[1]/tot))][0]);draw()},420)});
  bR.addEventListener("click",()=>{clearInterval(timer);const s=Object.keys(M).filter(k=>CORP[L].startsWith(k)||CORP[L].includes(". "+k+" "));seq=[s[Math.floor(Math.random()*s.length)]||START[L]];draw()});
  draw()}

/* 3. Температура */
const TEMP={ru:["Небо сегодня",["голубое","ясное","серое","хмурое","розовое","зелёное","вкусное"]],en:["The sky today is",["blue","clear","grey","cloudy","pink","green","delicious"]],hy:["Երկինքն այսօր",["կապույտ է","պայծառ է","մոխրագույն է","ամպամած է","վարդագույն է","կանաչ է","համեղ է"]]};
const LOG=[3.2,2.6,2.2,1.4,.4,-.8,-2];
function temp(el,L){const t=X[L],[pr,ws]=TEMP[L];
  shell(el,t,t.temp,t.tempHint,`<div class="dm-line"><span>${esc(pr)}</span> <span class="lm">…</span></div><div class="dm-sl"><span>0.1</span><input type="range" min="0.1" max="2" step="0.1" value="0.7"><span>2.0</span><b class="dm-tv">T = 0.7</b></div><div class="dm-mode mut"></div><div class="dm-bars"></div><div class="dm-row"><button type="button" class="dm-btn lm">${t.gen8}</button></div><div class="dm-chips"></div>`);
  const r=el.querySelector("input"),bx=el.querySelector(".dm-bars"),tv=el.querySelector(".dm-tv"),md=el.querySelector(".dm-mode"),ch=el.querySelector(".dm-chips");
  const probs=()=>{const T=+r.value,e=LOG.map(x=>Math.exp(x/T)),s=e.reduce((a,b)=>a+b,0);return e.map(x=>x/s)};
  const draw=()=>{const p=probs();tv.textContent="T = "+(+r.value).toFixed(1);md.textContent=+r.value<.5?t.tLow:+r.value>1.2?t.tHigh:"";bx.innerHTML=bars(ws.map((w,i)=>[w,p[i],"disabled"]),Math.max(...p))};
  r.addEventListener("input",draw);
  el.querySelector(".dm-btn").addEventListener("click",()=>{const p=probs();ch.innerHTML=Array.from({length:8},()=>{const i=pick(p);return `<span class="dm-tok ${i>3?"bad":"c0"}">${esc(pr)} ${esc(ws[i])}</span>`}).join("")});
  draw()}

/* 4. Карта смыслов */
const EMB=[[80,80],[128,64],[160,112],[104,128],[372,70],[420,98],[446,58],[398,132],[86,262],[142,284],[122,226],[58,306],[318,246],[318,306],[446,246],[446,306]];
const EW={ru:"кошка собака лошадь лев яблоко груша банан лимон машина автобус поезд велосипед мужчина женщина король королева",en:"cat dog horse lion apple pear banana lemon car bus train bike man woman king queen",hy:"կատու շուն ձի առյուծ խնձոր տանձ բանան կիտրոն մեքենա ավտոբուս գնացք հեծանիվ տղամարդ կին թագավոր թագուհի"};
function embed(el,L){const t=X[L],W=EW[L].split(" ");
  shell(el,t,t.embed,t.embedHint,`<svg class="dm-map" viewBox="0 0 520 350"><g class="ln"></g><g class="pt"></g></svg><div class="dm-row"><button type="button" class="dm-btn lm">${t.analogy}</button><span class="dm-out mut"></span></div>`);
  const ln=el.querySelector(".ln"),pt=el.querySelector(".pt"),out=el.querySelector(".dm-out");
  pt.innerHTML=EMB.map(([x,y],i)=>`<g class="dm-w" data-i="${i}" tabindex="0"><circle cx="${x}" cy="${y}" r="6"/><text x="${x+10}" y="${y+4}">${esc(W[i])}</text></g>`).join("");
  const sel=i=>{pt.querySelectorAll(".dm-w").forEach(g=>g.classList.toggle("on",+g.dataset.i===i));
    const d=EMB.map((p,j)=>[j,Math.hypot(p[0]-EMB[i][0],p[1]-EMB[i][1])]).filter(x=>x[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3);
    ln.innerHTML=d.map(([j])=>`<line x1="${EMB[i][0]}" y1="${EMB[i][1]}" x2="${EMB[j][0]}" y2="${EMB[j][1]}" class="nl"/>`).join("");
    out.innerHTML=`${t.near}: <b>${d.map(([j])=>esc(W[j])).join(", ")}</b>`};
  pt.addEventListener("click",e=>{const g=e.target.closest(".dm-w");if(g)sel(+g.dataset.i)});
  el.querySelector(".dm-btn").addEventListener("click",()=>{const [m,w,k,q]=[12,13,14,15];pt.querySelectorAll(".dm-w").forEach(g=>g.classList.toggle("on",[m,w,k,q].includes(+g.dataset.i)));
    ln.innerHTML=`<line x1="${EMB[m][0]}" y1="${EMB[m][1]}" x2="${EMB[w][0]}" y2="${EMB[w][1]}" class="ar"/><line x1="${EMB[k][0]}" y1="${EMB[k][1]}" x2="${EMB[q][0]}" y2="${EMB[q][1]}" class="ar an"/>`;
    out.innerHTML=`${esc(t.analogy)} ${t.approx} <b class="lm">${esc(W[q])}</b>`});
  sel(0)}

/* 5. Внимание */
const ATT={
ru:{A:["Кот","не","запрыгнул","на","стол",",","потому","что","он","устал"],B:["Кот","не","запрыгнул","на","стол",",","потому","что","он","слишком","высокий"],p:8,wA:{0:.62,9:.14,2:.08,4:.06},wB:{4:.6,10:.16,9:.06,0:.06}},
en:{A:["The","cat","didn't","jump","on","the","table","because","it","was","tired"],B:["The","cat","didn't","jump","on","the","table","because","it","was","too","high"],p:8,wA:{1:.62,10:.14,3:.08,6:.06},wB:{6:.6,11:.16,10:.06,1:.06}},
hy:{A:["Կատուն","չցատկեց","սեղանին",",","որովհետև","այն","հոգնած","էր"],B:["Կատուն","չցատկեց","սեղանին",",","որովհետև","այն","շատ","բարձր","էր"],p:5,wA:{0:.62,6:.16,1:.08,2:.05},wB:{2:.6,7:.16,6:.06,0:.06}}};
function attn(el,L){const t=X[L],a=ATT[L];let v="A",cur=a.p;
  shell(el,t,t.attn,t.attnHint,`<div class="dm-row"><button type="button" class="dm-btn lm" data-v="A">${t.vA}</button><button type="button" class="dm-btn" data-v="B">${t.vB}</button></div><div class="dm-att"></div>`);
  const box=el.querySelector(".dm-att");
  const weights=i=>{const toks=a[v];if(i===a.p){const m=a["w"+v],w=toks.map((_,j)=>m[j]||0),rest=1-Object.values(m).reduce((x,y)=>x+y,0),zero=w.filter(x=>!x).length;return w.map(x=>x||rest/zero)}
    const w=toks.map((_,j)=>j===i?.4:Math.abs(j-i)===1?.18:.24/(toks.length-3));const s=w.reduce((x,y)=>x+y,0);return w.map(x=>x/s)};
  const draw=()=>{const w=weights(cur),mx=Math.max(...w.filter((_,j)=>j!==cur));
    box.innerHTML=a[v].map((x,j)=>`<button type="button" class="dm-at${j===cur?" me":""}${j!==cur&&w[j]/mx>.55?" hi":""}" data-j="${j}" style="--a:${j===cur?0:(w[j]/mx).toFixed(2)}"><span>${esc(x)}</span><small>${j===cur?"•":(w[j]*100).toFixed(0)+"%"}</small></button>`).join("")};
  box.addEventListener("click",e=>{const b=e.target.closest(".dm-at");if(b){cur=+b.dataset.j;draw()}});
  el.querySelectorAll("[data-v]").forEach(b=>b.addEventListener("click",()=>{v=b.dataset.v;cur=a.p;el.querySelectorAll("[data-v]").forEach(x=>x.classList.toggle("lm",x===b));draw()}));
  draw()}

/* 6. Окно контекста */
const CTX={
ru:[["u","Привет! Меня зовут Аня, я веганка."],["a","Привет, Аня! Чем помочь?"],["u","Посоветуй фильм на вечер."],["a","Попробуйте «Интерстеллар»."],["u","А какую музыку включить?"],["a","Что-нибудь спокойное, например джаз."],["u","Отлично. Что мне приготовить на ужин?"]],
en:[["u","Hi! I'm Anna, and I'm vegan."],["a","Hi Anna! How can I help?"],["u","Recommend a film for tonight."],["a","Try “Interstellar”."],["u","And what music should I put on?"],["a","Something calm, like jazz."],["u","Great. What should I cook for dinner?"]],
hy:[["u","Բարև։ Ես Աննան եմ, և ես վեգան եմ։"],["a","Բարև, Աննա։ Ինչո՞վ օգնել։"],["u","Խորհուրդ տուր ֆիլմ երեկոյի համար։"],["a","Փորձեք «Միջաստղային»-ը։"],["u","Իսկ ի՞նչ երաժշտություն միացնեմ։"],["a","Ինչ-որ հանգիստ բան, օրինակ՝ ջազ։"],["u","Հիանալի է։ Ի՞նչ պատրաստեմ ընթրիքին։"]]};
const CANS={ru:["Аня, приготовьте веганское карри с нутом и шпинатом.","Приготовьте стейк с картофелем.","Модель не видит первое сообщение: оно вышло за окно."],en:["Anna, cook a vegan chickpea and spinach curry.","Cook a steak with potatoes.","The model can't see the first message: it fell out of the window."],hy:["Աննա, պատրաստեք վեգան կարի սիսեռով և սպանախով։","Պատրաստեք սթեյք կարտոֆիլով։","Մոդելը չի տեսնում առաջին հաղորդագրությունը․ այն դուրս է մնացել պատուհանից։"]};
function context(el,L){const t=X[L],m=CTX[L],A=CANS[L];
  shell(el,t,t.ctx,t.ctxHint,`<div class="dm-sl"><span>2</span><input type="range" min="2" max="7" step="1" value="3"><span>7</span><b class="dm-tv"></b></div><div class="dm-chat"></div><div class="dm-ans"></div>`);
  const r=el.querySelector("input"),chat=el.querySelector(".dm-chat"),an=el.querySelector(".dm-ans"),tv=el.querySelector(".dm-tv");
  const draw=()=>{const n=+r.value,from=m.length-n;tv.textContent=t.win+": "+n;
    chat.innerHTML=m.map(([who,x],i)=>`<div class="dm-msg ${who}${i<from?" off":""}">${esc(x)}${i<from?`<em>${t.forgot}</em>`:""}</div>`).join("");
    const ok=from<=0;an.innerHTML=`<small>${t.ans}</small><b class="${ok?"lm":"bad"}">${esc(ok?A[0]:A[1])}</b>${ok?"":`<span class="mut">${esc(A[2])}</span>`}`};
  r.addEventListener("input",draw);draw()}

/* 7. Обучение на примерах (перцептрон) */
function learn(el,L){const t=X[L];
  const base=[[-.7,.6,1],[-.5,.2,1],[-.8,-.1,1],[-.3,.7,1],[-.6,-.5,1],[-.2,.3,1],[.6,-.4,0],[.4,-.7,0],[.8,.1,0],[.3,-.2,0],[.7,.6,0],[.15,-.55,0]];
  let P=base.map(p=>p.slice()),w,ep=0,cls=1,timer=null;
  const init=()=>{w=[Math.random()-.5,Math.random()-.5,Math.random()-.5];ep=0};init();
  shell(el,t,t.learn,t.learnHint,`<div class="dm-lrn"><svg class="dm-pl" viewBox="-1.1 -1.1 2.2 2.2"><line class="bd"/><g class="pts"></g></svg><div><div class="dm-big"><b class="acc">0%</b><span>${t.acc}</span></div><div class="mut ep"></div><div class="dm-row col"><button type="button" class="dm-btn lm" data-a="train">${t.train}</button><button type="button" class="dm-btn" data-a="step">${t.step}</button><button type="button" class="dm-btn" data-a="reset">${t.reset}</button></div><div class="dm-row"><button type="button" class="dm-btn sm on" data-c="1"><i class="ca"></i>${t.clsA}</button><button type="button" class="dm-btn sm" data-c="0"><i class="cb"></i>${t.clsB}</button></div></div></div>`);
  const svg=el.querySelector("svg"),bd=el.querySelector(".bd"),g=el.querySelector(".pts"),acc=el.querySelector(".acc"),epl=el.querySelector(".ep");
  const out=p=>w[0]*p[0]+w[1]*-p[1]+w[2]>0?1:0;
  const draw=()=>{const [a,b,c]=w;let x1=-1.1,x2=1.1,y1,y2;if(Math.abs(b)>1e-6){y1=-(-(a*x1+c)/b);y2=-(-(a*x2+c)/b)}else{x1=x2=-c/a;y1=-1.1;y2=1.1}
    bd.setAttribute("x1",x1);bd.setAttribute("y1",y1);bd.setAttribute("x2",x2);bd.setAttribute("y2",y2);
    g.innerHTML=P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r=".055" class="${p[2]?"ca":"cb"}${out(p)!==p[2]?" mis":""}"/>`).join("");
    acc.textContent=Math.round(P.filter(p=>out(p)===p[2]).length/P.length*100)+"%";epl.textContent=t.epoch+": "+ep};
  const step=()=>{P.forEach(p=>{const e=p[2]-out(p);if(e){w[0]+=.25*e*p[0];w[1]+=.25*e*-p[1];w[2]+=.25*e}});ep++;draw()};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-a],[data-c]");if(!b)return;
    if(b.dataset.c){cls=+b.dataset.c;el.querySelectorAll("[data-c]").forEach(x=>x.classList.toggle("on",x===b));return}
    clearInterval(timer);const a=b.dataset.a;if(a==="step")step();else if(a==="reset"){P=base.map(p=>p.slice());init();draw()}else{let k=0;timer=setInterval(()=>{step();if(++k>=25||P.every(p=>out(p)===p[2]))clearInterval(timer)},140)}});
  svg.addEventListener("click",e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());P.push([q.x,q.y,cls]);draw()});
  draw()}

/* 8. Уверенность и знание */
const HAL={
ru:[["Столица Франции —",[["Париж",.94],["Лион",.02],["Марсель",.02],["Ницца",.01],["Тулуза",.01]],"Столица Франции — Париж."],["Кота писателя Ивана Петрова звали",[["Барсик",.21],["Мурзик",.2],["Васька",.2],["Пушок",.2],["Снежок",.19]],"Кота писателя Ивана Петрова звали Барсик."]],
en:[["The capital of France is",[["Paris",.94],["Lyon",.02],["Marseille",.02],["Nice",.01],["Toulouse",.01]],"The capital of France is Paris."],["The writer John Miller's cat was called",[["Felix",.21],["Oscar",.2],["Max",.2],["Tiger",.2],["Smokey",.19]],"The writer John Miller's cat was called Felix."]],
hy:[["Ֆրանսիայի մայրաքաղաքն է",[["Փարիզ",.94],["Լիոն",.02],["Մարսել",.02],["Նիցցա",.01],["Թուլուզ",.01]],"Ֆրանսիայի մայրաքաղաքը Փարիզն է։"],["Գրող Արամ Պետրոսյանի կատվի անունն էր",[["Փիսիկ",.21],["Մուրզիկ",.2],["Ծաղիկ",.2],["Փափուկ",.2],["Ձյունիկ",.19]],"Գրող Արամ Պետրոսյանի կատվի անունը Փիսիկ էր։"]]};
function halluc(el,L){const t=X[L],H=HAL[L];let k=0;
  const note={ru:["модель знает","модель угадывает (писатель выдуман)"],en:["the model knows","the model is guessing (the writer is made up)"],hy:["մոդելը գիտի","մոդելը գուշակում է (գրողը հորինված է)"]}[L];
  shell(el,t,t.hal,t.halHint,`<div class="dm-row">${H.map((h,i)=>`<button type="button" class="dm-btn${i?"":" lm"}" data-k="${i}">${esc(h[0])} …</button>`).join("")}</div><div class="dm-bars"></div><div class="dm-meter"><span class="mut">${t.conf}</span><span class="dm-tr"><i></i></span><b></b></div><div class="dm-ans"></div>`);
  const draw=()=>{const [,d,txt]=H[k],mx=d[0][1];el.querySelector(".dm-bars").innerHTML=bars(d.map(x=>[x[0],x[1],"disabled"]),mx);
    el.querySelector(".dm-meter i").style.width=(mx*100)+"%";el.querySelector(".dm-meter i").className=mx>.5?"":"bad";el.querySelector(".dm-meter b").textContent=Math.round(mx*100)+"% · "+note[k];
    el.querySelector(".dm-ans").innerHTML=`<small>${t.says}</small><b>${esc(txt)}</b>`};
  el.querySelectorAll("[data-k]").forEach(b=>b.addEventListener("click",()=>{k=+b.dataset.k;el.querySelectorAll("[data-k]").forEach(x=>x.classList.toggle("lm",x===b));draw()}));
  draw()}

/* 9. Цикл агента */
const AG={
ru:{task:"Задача: «Узнай погоду в Ереване на завтра и подскажи, что надеть»",s:[["Цель","Понять, что нужно: погода на завтра + совет по одежде."],["План","1) найти прогноз; 2) проверить источник; 3) дать совет."],["Инструмент","Вызов: поиск_погоды(«Ереван», завтра)"],["Наблюдение","Результат: −2…+4 °C, снег днём, ветер 6 м/с."],["Проверка","Сверка со вторым источником: совпадает. Дата верная."],["Ответ","Тёплая куртка, шапка, перчатки и непромокаемая обувь."],["Человек","Вы читаете ответ и решаете сами. Ответственность — ваша."]]},
en:{task:"Task: “Check tomorrow's weather in Yerevan and tell me what to wear”",s:[["Goal","Work out what's needed: tomorrow's weather + clothing advice."],["Plan","1) find the forecast; 2) check the source; 3) give advice."],["Tool","Call: weather_search(“Yerevan”, tomorrow)"],["Observation","Result: −2…+4 °C, snow in the afternoon, wind 6 m/s."],["Check","Cross-check with a second source: matches. Date is correct."],["Answer","A warm jacket, hat, gloves and waterproof shoes."],["Human","You read the answer and decide. The responsibility is yours."]]},
hy:{task:"Առաջադրանք․ «Իմացիր վաղվա եղանակը Երևանում և հուշիր, ինչ հագնել»",s:[["Նպատակ","Հասկանալ, ինչ է պետք․ վաղվա եղանակը + հագուստի խորհուրդ։"],["Պլան","1) գտնել կանխատեսումը, 2) ստուգել աղբյուրը, 3) խորհուրդ տալ։"],["Գործիք","Կանչ․ եղանակի_որոնում(«Երևան», վաղը)"],["Դիտարկում","Արդյունք․ −2…+4 °C, ցերեկը ձյուն, քամի 6 մ/վ։"],["Ստուգում","Համեմատում երկրորդ աղբյուրի հետ․ համընկնում է։ Ամսաթիվը ճիշտ է։"],["Պատասխան","Տաք բաճկոն, գլխարկ, ձեռնոցներ և անջրանցիկ կոշիկներ։"],["Մարդ","Դուք կարդում եք պատասխանը և ինքներդ եք որոշում։ Պատասխանատվությունը ձերն է։"]]}};
function agent(el,L){const t=X[L],a=AG[L];let timer=null;
  shell(el,t,t.agent,t.agentHint,`<p class="dm-sub">${esc(a.task)}</p><div class="dm-flow">${a.s.map((s,i)=>`<span class="dm-node" data-i="${i}">${esc(s[0])}</span>`).join('<span class="dm-arr">→</span>')}</div><div class="dm-log"></div><div class="dm-row"><button type="button" class="dm-btn lm">${t.run}</button></div>`);
  const log=el.querySelector(".dm-log"),nodes=el.querySelectorAll(".dm-node");
  el.querySelector(".dm-btn").addEventListener("click",()=>{clearInterval(timer);log.innerHTML="";nodes.forEach(n=>n.classList.remove("on","done"));let i=0;
    const go=()=>{nodes.forEach((n,j)=>{n.classList.toggle("on",j===i);n.classList.toggle("done",j<i)});log.insertAdjacentHTML("beforeend",`<div><b>${esc(a.s[i][0])}</b> ${esc(a.s[i][1])}</div>`);if(++i>=a.s.length)clearInterval(timer)};go();timer=setInterval(go,1100)})}

window.DEMOS={tokens,next,temp,embed,attn,context,learn,halluc,agent};
})();

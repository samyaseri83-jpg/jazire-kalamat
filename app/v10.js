// ورژن ۱۰: انتخاب درس، دفتر جادویی، جادوی نصف، بازی‌های تازه، نقشه‌ی گنج، دونفره، گزارش
const NAMES10={'علوم':'زنگ علوم,مخلوط‌ها,انرژی,انرژی الکتریکی,گرما و ماده,سنگ‌ها,آهنربا,آسمان شب,بدن ما ۱,بدن ما ۲,بی‌مهره‌ها,گیاهان,زیستگاه'.split(','),
'اجتماعی':'همسایه‌ی ما,محله‌ی ما,خرید و فروش,نقشه‌ی محله,شهر و روستا,جهت‌ها,جغرافی‌دان,نخستین روستاها,نخستین شهرها,مورخان,همدان,تخت‌جمشید ۱,تخت‌جمشید ۲,کرمانشاه,کوه‌ها و دشت‌ها,آب و هوا,ناحیه‌های آب و هوایی,گیاهان و جانوران,محیط زیست,نشانه‌های ملی,تقویم,روزهای مهم'.split(',')};
const lessonName=(s,d)=>(NAMES10[s]&&NAMES10[s][num(d)-1])||(TOPIC[s]&&TOPIC[s][d])||'';
const WHY={'در تابستان کدام رنگ لباس بهتر است؟':'رنگ سفید کمتر از سیاه گرم می‌شود.','در آزمایش دو لیوان، آبِ کدام لیوان در آفتاب گرم‌تر شد؟':'رنگ تیره گرمای بیشتری می‌گیرد.',
'پس از پیش‌بینی چه کار می‌کنیم؟':'با آزمایش می‌فهمیم پیش‌بینی درست بوده یا نه.','چرا دوغ محلول نیست؟':'محلول شفاف است و ته‌نشین نمی‌شود.','کدام مخلوط شفاف است؟':'نمک در آب حل می‌شود و دیده نمی‌شود.',
'با کدام روش نمک را از آب جدا می‌کنیم؟':'آب بخار می‌شود و نمک باقی می‌ماند.','برای جدا کردن ماسه از آب‌نمک از چه استفاده می‌کنیم؟':'ماسه حل نمی‌شود و روی صافی می‌ماند.','شکر در کدام آب سریع‌تر حل می‌شود؟':'آب داغ حل شدن را سریع‌تر می‌کند.',
'دوغ پس از مدتی چه می‌شود؟':'دوغ محلول نیست و بخشی از آن پایین می‌رود.','کدام کار خطرناک است؟':'بعضی شوینده‌ها با هم گاز خطرناک می‌سازند.'};
P.nb=P.nb||{};P.stat=P.stat||{};P.miss=P.miss||{};P.map=P.map||{};P.best=P.best||{};save();
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);
const qid=it=>it.k+'|'+it.q+'|'+it.a;
function record(it,ok,sub){
 const s=P.stat[sub+'|'+it.d]=P.stat[sub+'|'+it.d]||[0,0];s[0]+=ok?1:0;s[1]++;
 if(!ok){const m=P.miss[qid(it)]=P.miss[qid(it)]||[0,it.q,it.a];m[0]++;P.nb[qid(it)]={it,sub,s:0,due:today()+1}}
 save();
}
const choices=it=>{if(it.w)return mix([it.a,...it.w]);const pool=it.k=='syn'?syn:it.k=='ant'?ant:fam;
 const good=new Set(pool.filter(p=>p.q==it.q).map(p=>p.a));return mix([it.a,...mix([...new Set(pool.map(p=>p.a))].filter(a=>a!=it.a&&a!=it.q&&!good.has(a))).slice(0,3)])};
const askText=it=>it.k=='syn'?'هم‌معنیِ «'+it.q+'»':it.k=='ant'?'مخالفِ «'+it.q+'»':it.k=='fam'?'هم‌خانواده‌ی «'+it.q+'»':it.q;
function screen10(title,body,back){
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home10">برگشت</button>${coinBar()}</div><h2 class="title">${title}</h2>${body}</div>`;
 document.getElementById('home10').onclick=back||home;scrollTo(0,0);
}
const $$=s=>[...app.querySelectorAll(s)];

/* انتخاب درس */
function lessonList(){
 choose(subject);const ds=[...new Set(LEVELS.map(l=>l[0].d))];
 screen10('انتخاب درس',`<div class="list10">${ds.map(d=>{const ids=LEVELS.map((l,i)=>l[0].d==d?i:-1).filter(i=>i>=0);
  return `<button data-d="${d}"><b>درس ${d}</b> ${lessonName(subject,d)}<small>⭐ ${fa(ids.reduce((t,i)=>t+stars[i],0))} از ${fa(ids.length*3)}</small></button>`}).join('')}</div>`,map);
 $$('[data-d]').forEach(b=>b.onclick=()=>lessonPage(b.dataset.d));
}
function lessonPage(d){
 choose(subject);const ids=LEVELS.map((l,i)=>l[0].d==d?i:-1).filter(i=>i>=0);
 screen10('درس '+d+': '+lessonName(subject,d),`<div class="guide">${hero('idle',130)}</div><div class="list10">${ids.map((i,k)=>{const open=!k||stars[ids[k-1]]||stars[i];
  return `<button data-i="${i}" ${open?'':'disabled'}>${k==ids.length-1?'🐙 نبرد با غول':'مرحله‌ی '+fa(k+1)} <small>${open?'⭐'.repeat(stars[i]):'🔒'}</small></button>`}).join('')}</div>`,lessonList);
 $$('[data-i]').forEach(b=>b.onclick=()=>play(+b.dataset.i));
}

/* نقشه‌ی گنج */
const BOOKS=['علوم','اجتماعی'];
function giftWear(){if(P.own.includes('gcrown'))WEAR.gcrown={name:'تاج گنج',c:0,slot:'head',svg:'<path d="M42 20l-4-18 12 9 10-14 10 14 12-9-4 18Z" fill="#ffd23f" stroke="#14365c" stroke-width="2.5"/><circle cx="60" cy="11" r="4" fill="#ff4d8d"/>'}}
giftWear();
function bossWon(d){
 if(!BOOKS.includes(subject))return '';
 const m=P.map[subject]=P.map[subject]||[];if(m.includes(d))return '';m.push(d);
 let msg='🗺️ یک تکه‌ی نقشه‌ی گنج گرفتی!';
 if(m.length==NAMES10[subject].length){earn(300);if(!P.own.includes('gcrown'))P.own.push('gcrown');giftWear();msg='👑 نقشه کامل شد! تاج گنج و ۳۰۰ سکه مال توست.'}
 save();return msg;
}
function treasure(){
 screen10('نقشه‌ی گنج',BOOKS.map(s=>{const m=P.map[s]||[];return `<p class="hint">${s}: ${fa(m.length)} از ${fa(NAMES10[s].length)} تکه</p><div class="pieces">${NAMES10[s].map((_,i)=>`<i class="${m.includes(fa(i+1))?'on':''}">${m.includes(fa(i+1))?'🗺️':fa(i+1)}</i>`).join('')}</div>`}).join('')+'<p class="hint">هر غولِ درس را شکست بدهی، یک تکه می‌گیری.<br>نقشه‌ی کامل: 👑 تاج گنج</p>');
}

/* دفتر جادویی */
function notebook(){
 const all=Object.values(P.nb),due=all.filter(x=>x.due<=today());
 screen10('دفتر جادویی ✨',`<div class="guide">${hero('idle',130)}</div><p class="hint">${all.length?`${fa(all.length)} سؤال در دفتر است.<br>امروز نوبتِ ${fa(due.length)} تاست.`:'دفتر خالی است. سؤال‌هایی که غلط بزنی اینجا می‌آیند.'}</p><div class="list10">${due.length?'<button id="rv">مرور امروز</button>':''}${all.length?'<button id="pr">تمرین آزاد (بدون جابه‌جایی)</button>':''}</div>`);
 const go=(list,real)=>{let i=0,right=0;const next=()=>{
   if(i>=list.length){party();sfx('win');screen10('آفرین!',`<p class="hint">${fa(right)} از ${fa(list.length)} درست</p>`,notebook);return}
   const e=list[i],it=e.it;
   screen10('دفتر جادویی',`<div class="sign"><div class="word ask">${askText(it)}</div></div><div class="opts">${choices(it).map(o=>`<button>${o}</button>`).join('')}</div>`,notebook);
   $$('.opts button').forEach(b=>b.onclick=()=>{$$('.opts button').forEach(x=>{x.disabled=true;if(x.textContent==it.a)x.classList.add('ok')});
    const ok=b.textContent==it.a;if(ok){right++;earn(10);sfx('ok')}else{b.classList.add('no');sfx('bad')}
    let note='';if(real){if(ok){e.s++;if(e.s>=3){delete P.nb[qid(it)];note='یاد گرفتم ✨'}else e.due=today()+[3,7][e.s-1]}else{e.s=0;e.due=today()+1}save()}
    app.querySelector('.play').insertAdjacentHTML('beforeend',`<p class="hint">${note} ${WHY[it.q]||''}</p><button class="big" id="nx">فهمیدم</button>`);
    document.getElementById('nx').onclick=()=>{i++;next()}});
  };next()};
 const r=document.getElementById('rv'),p=document.getElementById('pr');
 if(r)r.onclick=()=>go(mix(due).slice(0,8),true);if(p)p.onclick=()=>go(mix(all).slice(0,8),false);
}

/* وصل کردن */
function matchGame(sub){
 const src=sub=='فارسی'?mix([...syn,...ant]):sub=='اجتماعی'?mix(QS.filter(x=>x.b==sub&&num(x.d)>=8&&num(x.d)<=14)):mix(QS.filter(x=>x.b==sub));
 let round=0;const next=()=>{
  if(round==3){party();sfx('win');screen10('آفرین!','<p class="hint">هر سه تخته را وصل کردی.</p>',map);return}
  const set=[],seen=new Set();for(const x of src.splice(0)){if(set.length<4&&!seen.has(x.a)&&!seen.has(x.q)&&x.q.length<60){set.push(x);seen.add(x.a);seen.add(x.q)}else src.push(x)}
  screen10('وصل کن '+fa(round+1)+' از ۳',`<div class="match"><div>${mix(set).map(x=>`<button data-l="${set.indexOf(x)}">${x.k=='quiz'?x.q:askText(x)}</button>`).join('')}</div><div>${mix(set).map(x=>`<button data-r="${set.indexOf(x)}">${x.a}</button>`).join('')}</div></div>`,map);
  let sel=null,left=set.length;
  $$('[data-l]').forEach(b=>b.onclick=()=>{$$('[data-l]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b});
  $$('[data-r]').forEach(b=>b.onclick=()=>{if(!sel)return;const it=set[sel.dataset.l];
   if(b.dataset.r==sel.dataset.l){b.classList.add('ok');sel.classList.add('ok');b.disabled=sel.disabled=true;sel=null;earn(5);sfx('ok');if(!--left){round++;setTimeout(next,900)}}
   else{sfx('bad');record(it,false,sub);b.classList.add('no');setTimeout(()=>b.classList.remove('no'),600)}});
 };next();
}

/* درست یا نادرستِ تند */
let timer10;
function speed(sub){
 const src=mix(QS.filter(x=>x.b==sub));let i=0,score=0,left=60,lock=false;
 screen10('درست یا نادرست؟',`<p class="hint"><span id="tm">۶۰</span> ثانیه | امتیاز: <span id="sc">۰</span> | رکورد: ${fa(P.best[sub]||0)}</p><div class="sign"><div class="word ask" id="qq"></div></div><p class="ans10" id="an"></p><div class="opts"><button data-v="1">✅ درست</button><button data-v="0">❌ نادرست</button></div>`,()=>{clearInterval(timer10);map()});
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};let it,truth;
 const next=()=>{it=src[i++%src.length];truth=Math.random()<.5;set('qq',it.q);set('an','جواب: '+(truth?it.a:mix(it.w)[0]));lock=false};
 $$('[data-v]').forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const ok=(b.dataset.v=='1')==truth;
  if(ok){score++;sfx('ok')}else{sfx('bad');record(it,false,sub);set('an','نه! جواب درست: '+it.a)}set('sc',fa(score));setTimeout(next,ok?250:1400)});
 clearInterval(timer10);timer10=setInterval(()=>{if(!document.getElementById('tm')){clearInterval(timer10);return}set('tm',fa(--left));
  if(left<=0){clearInterval(timer10);const rec=score>(P.best[sub]||0);if(rec)P.best[sub]=score;earn(score*3);party();sfx('win');screen10(rec?'رکورد تازه! 🏆':'وقت تمام!',`<p class="hint">امتیاز: ${fa(score)}</p>`,map)}},1000);
 next();
}

/* مأموریت دونفره */
function duo(){
 const src=mix(QS.filter(x=>BOOKS.includes(x.b)));let i=0,hp=10,lives=5,turn=0;const who=['لیا','مامان یا بابا'];
 const next=()=>{
  if(!hp||!lives){if(!hp){party();sfx('win');earn(100)}screen10(!hp?'با هم غول را شکست دادید! 🎉':'غول ماند. دوباره با هم!',`<div class="guide">${octopus(!hp?'hit':'idle',150)}</div>`);return}
  const it=src[i++];
  screen10('نوبتِ '+who[turn],`<p class="hint">غول: ${'💜'.repeat(hp)}<br>تیم شما: ${'❤️'.repeat(lives)}</p><div class="foe">${octopus('idle',100)}</div><div class="sign"><div class="word ask">${it.q}</div></div><div class="opts">${choices(it).map(o=>`<button>${o}</button>`).join('')}</div>`);
  $$('.opts button').forEach(b=>b.onclick=()=>{$$('.opts button').forEach(x=>{x.disabled=true;if(x.textContent==it.a)x.classList.add('ok')});
   if(b.textContent==it.a){hp--;sfx('hit')}else{b.classList.add('no');lives--;sfx('bad')}turn=1-turn;setTimeout(()=>{if(document.querySelector('.foe'))next()},1600)});
 };next();
}

/* گزارش */
function report(){
 const rows=Object.entries(P.stat).map(([k,[ok,all]])=>{const[s,d]=k.split('|');return{s,d,all,p:Math.round(ok*100/all)}}).sort((a,b)=>a.p-b.p);
 const miss=Object.values(P.miss).sort((a,b)=>b[0]-a[0]).slice(0,10);
 screen10('گزارش برای پدر و مادر',`<div class="rep"><h3>درس‌ها (ضعیف‌تر بالاتر)</h3>${rows.map(r=>`<p>${r.s}، ${r.d} ${lessonName(r.s,r.d)}: <b>${fa(r.p)}٪</b> از ${fa(r.all)}</p>`).join('')||'<p>هنوز بازی نشده.</p>'}<h3>بیشتر غلط شده</h3>${miss.map(m=>`<p>${m[1]}<br><b>${m[2]}</b> (${fa(m[0])} بار)</p>`).join('')||'<p>هیچ!</p>'}</div>`);
}

/* دکمه‌ها */
const home9=home,map9=map;
home=function(){
 clearInterval(timer10);home9();
 app.querySelector('.play').insertAdjacentHTML('beforeend',`<div class="opts more10"><button id="nb">📒 دفتر جادویی</button><button id="tr">🗺️ نقشه‌ی گنج</button><button id="duo">👨‍👧 دونفره</button><button id="rp">📊 والدین (نگه دار)</button></div>`);
 const on=(id,f)=>document.getElementById(id).onclick=f;on('nb',notebook);on('tr',treasure);on('duo',duo);
 let t;const r=document.getElementById('rp');r.onpointerdown=()=>t=setTimeout(report,1500);r.onpointerup=r.onpointerleave=r.onpointercancel=()=>clearTimeout(t);r.oncontextmenu=e=>e.preventDefault();
};
map=function(){
 map9();app.querySelectorAll('.isle').forEach(g=>{const l=LEVELS[+g.dataset.i],t=g.querySelector('text[font-size="15"]');if(l&&t&&NAMES10[subject]){t.textContent=l[0].d+'. '+lessonName(subject,l[0].d);t.setAttribute('font-size','12')}});const b=[];
 if(subject!='فارسی')b.push(['ls','📚 انتخاب درس']);
 if(['فارسی','علوم','اجتماعی'].includes(subject))b.push(['mt','🔗 وصل کن']);
 if(BOOKS.includes(subject))b.push(['sp','⚡ مسابقه‌ی تند']);
 app.querySelector('.hero').insertAdjacentHTML('beforeend',`<div class="bar10">${b.map(([i,t])=>`<button class="pill" id="${i}">${t}</button>`).join('')}</div>`);
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};on('ls',lessonList);on('mt',()=>matchGame(subject));on('sp',()=>speed(subject));
};
home();

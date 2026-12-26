const ALL=WORDS.trim().split('\n').map(l=>{const[d,t,q,a]=l.split('|').map(x=>x.trim());return{d,q,a,k:t=='متضاد'?'ant':t=='هم‌خانواده'?'fam':'syn'}});
const syn=ALL.filter(x=>x.k=='syn'),ant=ALL.filter(x=>x.k=='ant'),fam=ALL.filter(x=>x.k=='fam');
// مرحله‌ها به ترتیب درس‌ها؛ هر درس، اول مترادف و بعد متضاد
const num=d=>+d.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c));
const words=s=>s.split(/[،\s]+/).filter(w=>w.length>2);
const QS=QUIZ.trim().split('\n').map(l=>{const[b,d,q,a,...w]=l.split('|');return{b,d,q,a,w,k:'quiz'}});
const SUBJECTS=['فارسی','دستور','شعر','علوم','ریاضی','اجتماعی'];
const TOPIC={'دستور':{'۱':'فعل','۲':'نهاد','۳':'مفعول','۴':'صفت','۵':'نشانه‌ها','۶':'جمله‌ها'},'شعر':{'۱':'خرد','۲':'باز باران','۳':'روباه و زاغ','۴':'سعدی و فردوسی'}};
function levelsOf(sub){
 const out=[],src=sub=='فارسی'?ALL:QS.filter(x=>x.b==sub);
 [...new Set(src.map(x=>x.d))].sort((a,b)=>num(a)-num(b)).forEach(d=>['syn','ant','fam','quiz'].forEach(k=>{
  const l=src.filter(x=>x.d==d&&x.k==k),parts=Math.ceil(l.length/8);
  for(let i=0;i<parts;i++)out.push(l.slice(Math.floor(i*l.length/parts),Math.floor((i+1)*l.length/parts)));
 }));
 return out;
}
let subject=SUBJECTS[0],LEVELS,stars;
const key=l=>l[0].d+l[0].k+l[0].q;
let saved={};try{saved=JSON.parse(localStorage.getItem('vazhe2')||'{}')}catch(e){}
function choose(sub){subject=sub;LEVELS=levelsOf(sub);stars=LEVELS.map(l=>saved[key(l)]||0)}
choose(subject);
const app=document.getElementById('app'),mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
function party(){for(let i=0;i<70;i++){const c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=`hsl(${Math.random()*360},90%,60%)`;c.style.animationDelay=Math.random()+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}}
const fa=n=>n.toLocaleString('fa-IR');
const ICON={'دستور':'✏️','شعر':'🪶','فارسی':'📖','علوم':'🔬','ریاضی':'🔢','اجتماعی':'🤝'};
function home(){
 app.innerHTML=`<div class="play"><div class="top"><span></span>${coinBar()}</div><h1 class="logo">جزیره‌ی دانایی</h1><div class="guide">${hero('idle',160)}</div><p class="hint">امروز کدام جزیره؟</p><div class="opts">${SUBJECTS.map(s=>{const l=levelsOf(s),got=l.reduce((t,x)=>t+(saved[key(x)]||0),0);return `<button data-s="${s}"><b>${ICON[s]}</b>${s}<small>⭐ ${fa(got)} از ${fa(l.length*3)}</small></button>`}).join('')}</div><div class="opts menu"><button id="shop">👒 فروشگاه لباس</button><button id="isle">🏝️ جزیره‌ی من</button><button id="pick">🦄 انتخاب دوست</button><button id="tales">🎬 داستان‌ها</button></div></div>`;
 app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{choose(b.dataset.s);map()});
 document.getElementById('pick').onclick=()=>pickHero(home);document.getElementById('tales').onclick=()=>tales(home);muteBtn();
 document.getElementById('shop').onclick=()=>shop(home);
 document.getElementById('isle').onclick=()=>island(home);
 scrollTo(0,0);
}
let flown=null;
function map(){
 choose(subject);
 app.innerHTML=`<header class="hero"><div class="top"><button class="pill" id="home">خانه</button>${coinBar()}</div><h1>${subject}</h1></header><div class="map">${worldMap(LEVELS,stars,fa)}</div>`;
 document.getElementById('home').onclick=home;
 app.querySelectorAll('.isle:not(.lock)').forEach(b=>b.onclick=()=>+b.dataset.i<LEVELS.length?play(+b.dataset.i):prize());
 scrollTo(0,0);const now=app.querySelector('.isle.now');if(now&&stars[0])now.scrollIntoView({block:'center'});
 app.insertAdjacentHTML('beforeend','<span class="fish">🐠</span>');
 if(flown!=null&&now){sfx('fly');fly(app.querySelector(`.isle[data-i="${flown}"]`),now,P.hero=='uni'?unicorn('happy',80):hoopoe('happy',80),'trip');flown=null}
}
function play(n){
 const list=mix(LEVELS[n]),kind=list[0].k,pool=kind=='syn'?syn:kind=='ant'?ant:kind=='fam'?fam:[];
 let i=0,lives=3,wrong=0,streak=0,miss2=0;
 // آخرین مرحله‌ی هر درس، نبرد با غول است
 const boss=!LEVELS[n+1]||LEVELS[n+1][0].d!=LEVELS[n][0].d;if(boss)sfx('roar');
 function ask(){
  const it=list[i];
  // گزینه‌ی غلط نباید خودش جواب درست دیگری باشد
  const good=new Set([it.a,it.q,...pool.filter(p=>p.q==it.q).map(p=>p.a),...pool.filter(p=>p.a==it.a).map(p=>p.q)]);
  if(it.a=='سخت'||it.a=='آسان')good.add('سختی');
  if(['خوشحال','شادی‌آور'].includes(it.a))['شاد','خوشحال','شادی‌آور'].forEach(w=>good.add(w));
  const others=it.w?it.w:mix([...new Set(pool.map(p=>p.a))].filter(a=>!good.has(a)&&!words(a).some(w=>[...good].some(x=>words(x).includes(w))))).slice(0,3);
  app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="back">نقشه</button><span class="pill coins">🪙 ${fn(P.coins)}</span><div class="lives" aria-label="جان">${[0,1,2].map(k=>HEART(k<lives)).join('')}</div></div><div class="dots">${list.slice(0,LEVELS[n].length).map((_,k)=>`<i class="${k<i?'on':''}"></i>`).join('')}</div>${boss?`<div class="foe">${octopus('idle',110)}<div class="hp"><i style="width:${100-i/list.length*100}%"></i></div></div>`:''}<div class="sign"><span class="${kind=='ant'?'ant':''}">${kind=='syn'?'هم‌معنیِ':kind=='ant'?'مخالفِ':kind=='fam'?'هم‌خانواده‌ی':TOPIC[subject]?TOPIC[subject][it.d]:subject+(subject=='ریاضی'?'، فصل ':'، درس ')+it.d}</span><div class="word ${kind=='quiz'?'ask':''}">${it.q}</div></div><div class="guide">${hero('idle',boss?90:130)}</div><div class="opts">${mix([it.a,...others]).map(o=>`<button>${o}</button>`).join('')}</div></div>`;
  scrollTo(0,0);
  document.getElementById('back').onclick=()=>{n=-1;map()};
  const bs=[...app.querySelectorAll('.opts button')];
  // جادوی نصف: دو گزینه‌ی غلط کم می‌شود؛ بعد از دو غلط پشت سر هم رایگان است
  const free=miss2>=2;app.querySelector('.play').insertAdjacentHTML('beforeend',`<button class="pill half10">🪄 جادوی نصف ${free?'(رایگان)':'(۳۰ سکه)'}</button>`);
  const half=app.querySelector('.half10');half.onclick=()=>{if(!free){if(P.coins<30){half.textContent='سکه کم است';return}P.coins-=30;save()}miss2=0;mix(bs.filter(x=>x.textContent!=it.a)).slice(0,2).forEach(x=>x.style.visibility='hidden');app.querySelector('.coins').textContent='🪙 '+fn(P.coins);half.remove();sfx('buy')};
  bs.forEach(b=>b.onclick=()=>{
   bs.forEach(x=>x.disabled=true);half.remove();
   const ok=b.textContent==it.a;const guide=app.querySelector('.guide'),foe=app.querySelector('.foe');
   record(it,ok,subject);miss2=ok?0:miss2+1;
   b.classList.add(ok?'ok':'no');app.querySelector('.guide').innerHTML=hero(ok?'happy':'sad',130);
   if(ok){i++;streak++;const combo=streak>=3;earn(combo?20:10);sfx(combo&&streak%3==0?'combo':'ok');sfx('coin');
    if(combo){app.querySelector('.play').classList.add('combo');if(streak%3==0)app.insertAdjacentHTML('beforeend','<div class="banner">آتش! سکه دوبرابر</div>')}
    const bar=app.querySelector('.coins');bar.textContent='🪙 '+fn(P.coins);fly(b,bar,'🪙');
    if(foe){fly(guide,foe,P.hero=='uni'?'🌟':'✨');setTimeout(()=>{sfx('hit');foe.firstElementChild.outerHTML=octopus('hit',110);foe.querySelector('.hp i').style.width=100-i/list.length*100+'%'},500)}
   }else{sfx('bad');streak=0;app.querySelector('.play').classList.remove('combo');lives--;wrong++;bs.find(x=>x.textContent==it.a).classList.add('ok');list.push(list.splice(i,1)[0])}
   const go=()=>{if(n<0)return;if(!lives)end(false);else if(i>=list.length)end(true);else ask()};
   if(ok)setTimeout(go,foe?1200:800);
   else{app.querySelector('.play').insertAdjacentHTML('beforeend',`<p class="hint">${WHY[it.q]||''}</p><button class="big" id="got">فهمیدم</button>`);const g=document.getElementById('got');g.onclick=go;g.scrollIntoView({block:'nearest'})}
  });
 }
 function end(win){
  const s=win?Math.max(1,3-wrong):0;
  if(win){stars[n]=Math.max(s,stars[n]||0);try{saved[key(LEVELS[n])]=stars[n];localStorage.setItem('vazhe2',JSON.stringify(saved))}catch(e){}if(!wrong)earn(50);for(const[k,d]of Object.entries(DECO))if(d.gift==subject&&LEVELS.every((_,j)=>stars[j])&&!P.own.includes(k)){P.own.push(k);save()}flown=n;party();sfx('win')}
  const piece=win&&boss?bossWon(LEVELS[n][0].d):'';
  app.innerHTML=`<div class="end">${hero(win?'happy':'sad',170)}<h2>${win?(boss?'غول فرار کرد! آفرین':'آفرین! به ساحل رسیدی'):'دوباره امتحان کن، می‌توانی!'}</h2><div class="stars">${[0,1,2].map(k=>STAR(k<s)).join('')}</div>${win&&!wrong?'<p>🪙 '+fn(50)+' سکه‌ی جایزه برای بازیِ بی‌اشتباه!</p>':''}${piece?'<p class="hint">'+piece+'</p>':''}<button class="big" id="go">${win?'برو به نقشه':'از اول'}</button></div>`;
  document.getElementById('go').onclick=()=>win?map():play(n);
 }
 ask();
}
function prize(){sfx('drum');setTimeout(()=>{sfx('win');party()},900);scrollTo(0,0);app.innerHTML=`<div class="end"><div class="chest">${CHEST}</div><h2>گنج واژه‌ها مال توست!</h2>${hero('happy',110)}<p>همه‌ی جزیره‌ها را فتح کردی</p><button class="big" id="go">برگشت به نقشه</button></div>`;document.getElementById('go').onclick=map}
muteBtn();home();

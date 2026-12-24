const ALL=WORDS.trim().split('\n').map(l=>{const[d,t,q,a]=l.split('|').map(x=>x.trim());return{d,q,a,k:t=='متضاد'?'ant':'syn'}});
const syn=ALL.filter(x=>x.k=='syn'),ant=ALL.filter(x=>x.k=='ant');
// مرحله‌ها به ترتیب درس‌ها؛ هر درس، اول مترادف و بعد متضاد
const num=d=>+d.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c));
const LEVELS=[];
[...new Set(ALL.map(x=>x.d))].sort((a,b)=>num(a)-num(b)).forEach(d=>['syn','ant'].forEach(k=>{
 const l=ALL.filter(x=>x.d==d&&x.k==k),parts=Math.ceil(l.length/8);
 for(let i=0;i<parts;i++)LEVELS.push(l.slice(Math.floor(i*l.length/parts),Math.floor((i+1)*l.length/parts)));
}));
const key=l=>l[0].d+l[0].k+l[0].q;
let saved={};try{saved=JSON.parse(localStorage.getItem('vazhe2')||'{}')}catch(e){}
const stars=LEVELS.map(l=>saved[key(l)]||0);
const app=document.getElementById('app'),mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
let ac;
function beep(notes){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
function party(){for(let i=0;i<70;i++){const c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=`hsl(${Math.random()*360},90%,60%)`;c.style.animationDelay=Math.random()+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}}
const fa=n=>n.toLocaleString('fa-IR');
function home(){
 const total=stars.reduce((s,x)=>s+(x||0),0);
 app.innerHTML=`<header class="hero"><h1>جزیره‌ی واژه‌ها</h1><div class="row">${hoopoe('idle',130)}<div class="bubble">سلام! من هدهدم.<br>برویم گنج را پیدا کنیم؟<br>ستاره‌ها: ${fa(total)} از ${fa(LEVELS.length*3)}</div></div></header><div class="map">${worldMap(LEVELS,stars,fa)}</div>`;
 app.querySelectorAll('.isle:not(.lock)').forEach(b=>b.onclick=()=>+b.dataset.i<LEVELS.length?play(+b.dataset.i):prize());
 const now=app.querySelector('.isle.now');if(now&&total)now.scrollIntoView({block:'center'});else scrollTo(0,0);
}
function play(n){
 const list=mix(LEVELS[n]),kind=list[0].k,pool=kind=='syn'?syn:ant;
 let i=0,lives=3,wrong=0;
 function ask(){
  const it=list[i];
  // گزینه‌ی غلط نباید خودش جواب درست دیگری باشد
  const good=new Set([it.a,it.q,...pool.filter(p=>p.q==it.q).map(p=>p.a),...pool.filter(p=>p.a==it.a).map(p=>p.q)]);
  if(it.a=='سخت'||it.a=='آسان')good.add('سختی');
  if(['خوشحال','شادی‌آور'].includes(it.a))['شاد','خوشحال','شادی‌آور'].forEach(w=>good.add(w));
  const others=mix([...new Set(pool.map(p=>p.a))].filter(a=>!good.has(a))).slice(0,3);
  app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="back">نقشه</button><div class="lives" aria-label="جان">${[0,1,2].map(k=>HEART(k<lives)).join('')}</div></div><div class="dots">${list.slice(0,LEVELS[n].length).map((_,k)=>`<i class="${k<i?'on':''}"></i>`).join('')}</div><div class="sign"><span class="${kind=='ant'?'ant':''}">${kind=='syn'?'هم‌معنیِ':'مخالفِ'}</span><div class="word">${it.q}</div></div><div class="guide">${hoopoe('idle',130)}</div><div class="opts">${mix([it.a,...others]).map(o=>`<button>${o}</button>`).join('')}</div></div>`;
  scrollTo(0,0);
  document.getElementById('back').onclick=()=>{n=-1;home()};
  const bs=[...app.querySelectorAll('.opts button')];
  bs.forEach(b=>b.onclick=()=>{
   bs.forEach(x=>x.disabled=true);
   const ok=b.textContent==it.a;
   b.classList.add(ok?'ok':'no');app.querySelector('.guide').innerHTML=hoopoe(ok?'happy':'sad',130);
   if(ok){beep([660,880]);i++}else{beep([200,150]);lives--;wrong++;bs.find(x=>x.textContent==it.a).classList.add('ok');list.push(list.splice(i,1)[0])}
   setTimeout(()=>{if(n<0)return;if(!lives)end(false);else if(i>=list.length)end(true);else ask()},ok?700:1600);
  });
 }
 function end(win){
  const s=win?Math.max(1,3-wrong):0;
  if(win){stars[n]=Math.max(s,stars[n]||0);try{saved[key(LEVELS[n])]=stars[n];localStorage.setItem('vazhe2',JSON.stringify(saved))}catch(e){}party();beep([523,659,784,1046])}
  app.innerHTML=`<div class="end">${hoopoe(win?'happy':'sad',170)}<h2>${win?'آفرین! به ساحل رسیدی':'دوباره امتحان کن، می‌توانی!'}</h2><div class="stars">${[0,1,2].map(k=>STAR(k<s)).join('')}</div><button class="big" id="go">${win?'برو به نقشه':'از اول'}</button></div>`;
  document.getElementById('go').onclick=()=>win?home():play(n);
 }
 ask();
}
function prize(){party();beep([523,659,784,1046,784,1046]);scrollTo(0,0);app.innerHTML=`<div class="end">${CHEST}<h2>گنج واژه‌ها مال توست!</h2>${hoopoe('happy',110)}<p>همه‌ی جزیره‌ها را فتح کردی</p><button class="big" id="go">برگشت به نقشه</button></div>`;document.getElementById('go').onclick=home}
home();

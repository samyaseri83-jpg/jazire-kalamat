const parse=(t,k)=>t.trim().split('\n').map(l=>{const[q,a]=l.split('|');return{q:q.trim(),a:a.trim(),k}});
const syn=parse(SYN,'syn'),ant=parse(ANT,'ant');
const chunk=a=>Array.from({length:Math.ceil(a.length/8)},(_,i)=>a.slice(i*8,i*8+8));
const S=chunk(syn),A=chunk(ant),LEVELS=[];
for(let i=0;i<Math.max(S.length,A.length);i++){if(S[i])LEVELS.push(S[i]);if(A[i])LEVELS.push(A[i]);}
let stars=[];try{stars=JSON.parse(localStorage.getItem('vazhe')||'[]')}catch(e){}
const app=document.getElementById('app'),mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
let ac;
function beep(notes){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
function party(){for(let i=0;i<70;i++){const c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=`hsl(${Math.random()*360},90%,60%)`;c.style.animationDelay=Math.random()+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}}
const fa=n=>n.toLocaleString('fa-IR');
function home(){
 const total=stars.reduce((s,x)=>s+(x||0),0),done=LEVELS.every((_,i)=>stars[i]);
 app.innerHTML=`<h1>جزیره‌ی واژه‌ها</h1><div class="mascot">🦊</div><div class="card">⭐ ${fa(total)} از ${fa(LEVELS.length*3)}</div><div class="map">${LEVELS.map((l,i)=>{const open=i==0||stars[i-1];return `<button class="node ${open?'':'lock'}" data-i="${i}" ${open?'':'disabled'}>${open?fa(i+1):'🔒'}<small>${stars[i]?'⭐'.repeat(stars[i]):(l[0].k=='syn'?'مترادف':'متضاد')}</small></button>`}).join('')}<button class="node ${done?'':'lock'}" id="prize" ${done?'':'disabled'}>🏆<small>جایزه</small></button></div>`;
 app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>play(+b.dataset.i));
 document.getElementById('prize').onclick=prize;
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
  app.innerHTML=`<div class="top"><button id="back">↩ نقشه</button><span>${'❤️'.repeat(lives)}</span></div><div class="bar"><i style="width:${i/list.length*100}%"></i></div><div class="card"><span class="tag ${kind=='ant'?'ant':''}">${kind=='syn'?'هم‌معنیِ':'مخالفِ'}</span><div class="word">${it.q}</div>چیست؟</div><div class="opts">${mix([it.a,...others]).map(o=>`<button>${o}</button>`).join('')}</div>`;
  document.getElementById('back').onclick=()=>{n=-1;home()};
  const bs=[...app.querySelectorAll('.opts button')];
  bs.forEach(b=>b.onclick=()=>{
   bs.forEach(x=>x.disabled=true);
   const ok=b.textContent==it.a;
   b.classList.add(ok?'ok':'no');
   if(ok){beep([660,880]);i++}else{beep([200,150]);lives--;wrong++;bs.find(x=>x.textContent==it.a).classList.add('ok');list.push(list.splice(i,1)[0])}
   setTimeout(()=>{if(n<0)return;if(!lives)end(false);else if(i>=list.length)end(true);else ask()},ok?700:1600);
  });
 }
 function end(win){
  const s=win?Math.max(1,3-wrong):0;
  if(win){stars[n]=Math.max(s,stars[n]||0);try{localStorage.setItem('vazhe',JSON.stringify(stars))}catch(e){}party();beep([523,659,784,1046])}
  app.innerHTML=`<div class="card"><div class="mascot">${win?'🎉':'🌱'}</div><h2>${win?'آفرین! مرحله را بردی':'دوباره امتحان کن، می‌توانی!'}</h2><div class="word">${'⭐'.repeat(s)}</div><button id="go">${win?'برو به نقشه':'از اول'}</button></div>`;
  document.getElementById('go').onclick=()=>win?home():play(n);
 }
 ask();
}
function prize(){party();beep([523,659,784,1046,784,1046]);app.innerHTML=`<div class="card"><div class="mascot">🏆</div><h2>تو قهرمان واژه‌ها شدی!</h2><p>👑 همه‌ی مرحله‌ها را تمام کردی</p><br><button id="go">برگشت</button></div>`;document.getElementById('go').onclick=home}
['☁️','☁️','🎈','🦋'].forEach((e,i)=>{const s=document.createElement('span');s.textContent=e;s.style.top=(5+i*22)+'%';s.style.animationDuration=(28+i*9)+'s';s.style.animationDelay=-i*11+'s';document.querySelector('.sky').appendChild(s)});
home();

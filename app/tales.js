// داستان‌های متحرک داخل بازی
let talk,run=0;
function stopTale(){run++;talk&&talk.pause()}
function tales(back){
 stopTale();
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home">خانه</button>${coinBar()}</div><h2 class="title">داستان‌ها</h2><div class="opts"><button data-s="1"><b>🧪</b>غول قاطی‌کن<small>علوم</small></button>${STORIES.map(s=>`<button data-s="${s.id}"><b>${s.icon}</b>${s.name}<small>${s.sub}</small></button>`).join('')}</div></div>`;
 document.getElementById('home').onclick=back;
 app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(b.dataset.s=='1')location.href='dastan-1.html';else tale(STORIES.find(s=>s.id==b.dataset.s),back)});
}
function tale(st,back){
 stopTale();const me=run;
 const NAMES={h:'هدهد',u:'یونیکورن',o:'غول'};
 app.innerHTML=`<div class="play tale"><div class="top"><button class="pill" id="home">داستان‌ها</button>${coinBar()}</div><h2 class="title">${st.name}</h2><div class="scene"></div><div class="cast"><div data-w="u">${unicorn('idle',130)}</div><div data-w="o">${octopus('idle',100)}</div><div data-w="h">${hoopoe('idle',115)}</div></div><div class="say"></div><div class="opts"></div></div>`;
 document.getElementById('home').onclick=()=>tales(back);
 const $=q=>app.querySelector(q),scene=$('.scene'),say=$('.say'),opts=$('.opts');
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function line(l){
  const [who,prop,text,id]=l;scene.innerHTML=`<span>${prop}</span>`;say.innerHTML=`<b>${NAMES[who]}</b>${text}`;say.className='say '+who;
  const el=$(`[data-w="${who}"]`);el.classList.add('talk');talk&&talk.pause();
  await new Promise(done=>{const a=new Audio('voices/'+id+'.mp3');talk=a;let over=false;const end=()=>{if(!over){over=true;done()}};
   a.onended=()=>setTimeout(end,350);const slow=()=>setTimeout(end,1500+text.length*75);a.onerror=slow;
   if(P.mute)slow();else a.play().catch(slow);setTimeout(end,12000)});
  el.classList.remove('talk');
 }
 function ask(q){return new Promise(done=>{const [,question,...o]=q;say.innerHTML=`<b>حالا تو بگو</b>${question}`;say.className='say';
  opts.innerHTML=o.map((t,i)=>`<button data-ok="${i?'':1}">${t}</button>`).sort(()=>Math.random()-.5).join('');
  opts.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.ok){b.className='ok';sfx('ok');earn(10);$('.coins,.top span').textContent='🪙 '+fn(P.coins);setTimeout(()=>{opts.innerHTML='';done()},900)}else{b.className='no';b.disabled=true;sfx('bad')}})})}
 (async()=>{for(const l of st.lines){if(me!=run)return;if(l[0]=='?')await ask(l);else await line(l)}
  if(me!=run)return;sfx('win');party();say.innerHTML='<b>پایان</b>⭐⭐⭐ آفرین!';opts.innerHTML='<button id="again">دوباره ببین</button>';$('#again').onclick=()=>tale(st,back)})();
}

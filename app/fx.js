// ورژن ۵: انتخاب شخصیت، صدا و انیمیشن
const UNI={white:['#ffffff','سفید'],pink:['#ffc4e1','صورتی'],purple:['#d9c2ff','بنفش']};
const hero=(mood,w)=>`<div class="hero-c ${mood}">${P.hero=='uni'?unicorn(mood,w):hoopoe(mood,w)}</div>`;
const heroName=()=>P.hero=='uni'?'یونیکورن':'هدهد';
function octopus(mood,w){return `<svg class="boss ${mood}" width="${w}" viewBox="0 0 120 100" stroke="#14365c" stroke-width="3" stroke-linecap="round">
 <g fill="none" stroke="#7b3fc4" stroke-width="10">${[14,34,54,70,90,108].map((x,i)=>`<path class="leg" d="M${36+i*10} 66Q${x} 74 ${x+(i<3?-6:6)} 94"/>`).join('')}</g>
 <path d="M28 70Q16 6 60 6T92 70Q60 84 28 70Z" fill="#9b59d9"/><circle cx="46" cy="42" r="10" fill="#fff"/><circle cx="74" cy="42" r="10" fill="#fff"/><circle cx="48" cy="44" r="4" fill="#14365c"/><circle cx="72" cy="44" r="4" fill="#14365c"/>
 <path d="${mood=='hit'?'M50 66q10-10 20 0':'M48 60q12 10 24 0'}" fill="none"/><path d="M36 28l18 7M84 28l-18 7" fill="none"/></svg>`}
// صداها را خود برنامه می‌سازد
let ac;
function tone(f,t,d,type,vol,to){const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(vol||.15,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d)}
const SFX={
 ok:()=>[784,988,1319].forEach((f,i)=>tone(f,i*.08,.25,'triangle')),
 bad:()=>{tone(300,0,.35,'sine',.18,90);tone(200,.12,.3,'sine',.1,400)},
 coin:()=>{tone(1568,.25,.08,'square',.06);tone(2093,.33,.2,'square',.06)},
 combo:()=>[523,659,784,1046,784,1046].forEach((f,i)=>tone(f,i*.09,.18,'square',.07)),
 hit:()=>{tone(900,0,.25,'sawtooth',.08,150);tone(90,.25,.3,'square',.15,50)},
 roar:()=>{tone(120,0,.6,'sawtooth',.14,60);tone(180,.1,.5,'sawtooth',.08,70)},
 fly:()=>[660,880,1100,1320,1760].forEach((f,i)=>tone(f,i*.12,.3,'sine',.08)),
 win:()=>[523,659,784,1046,0,784,1046].forEach((f,i)=>f&&tone(f,i*.13,.3,'triangle')),
 buy:()=>[660,880,1100].forEach((f,i)=>tone(f,i*.1,.2,'triangle')),
 drum:()=>[0,.15,.3,.4,.5,.56,.62,.68].forEach(t=>tone(110,t,.1,'square',.12,60)),
};
function sfx(n){if(P.mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!='running')ac.resume();SFX[n]()}catch(e){}}
// موسیقی هیجانی: طبل، باس و ملودی شاد؛ هنگام داستان خاموش است
let beat=0;
const MEL=[659,0,784,880,988,0,880,784,659,784,880,0,1175,988,880,0,523,659,784,0,1046,988,784,0,587,740,880,988,1175,0,1319,0],BASS=[165,165,220,220,131,131,147,147];
let noiseBuf;
function hiss(d,vol,freq){if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const a=noiseBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const s=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=noiseBuf;h.type='highpass';h.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(h);h.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+d)}
setInterval(()=>{if(P.mute||!ac||document.hidden||!document.querySelector('#app .play,#app .map')||document.querySelector('.tale,.tiles'))return;
 const i=beat++%32,q=!document.querySelector('.map')&&document.querySelector('.lives'),v=q?.45:1,boss=document.querySelector('.foe');
 if(i%4==0)tone(150,0,.16,'sine',.2*v,45);
 if(i%8==4)hiss(.12,.07*v,1500);
 hiss(.03,(i%2?.035:.018)*v,7000);
 if(i%2==0)tone(BASS[(i>>2)%8]*(i%4?2:1)*(boss?.75:1),0,.16,'triangle',.09*v);
 if(MEL[i])tone(MEL[i]*(boss?.75:1),0,.17,'square',.028*v);
},214);
document.addEventListener('pointerdown',()=>{if(!P.mute){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!='running')ac.resume()}});
function muteBtn(){let b=document.getElementById('mute');if(!b){b=document.createElement('button');b.id='mute';b.setAttribute('aria-label','صدا');document.body.appendChild(b);b.onclick=()=>{P.mute=!P.mute;save();muteBtn()}}b.textContent=P.mute?'🔇':'🔊'}
function fly(from,to,txt,cls){if(!from||!to)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),e=document.createElement('i');e.className='fly '+(cls||'');e.innerHTML=txt;document.body.appendChild(e);
 const x=a.left+a.width/2-20,y=a.top+a.height/2-20,dx=b.left+b.width/2-20-x,dy=b.top+b.height/2-20-y;e.style.left=x+'px';e.style.top=y+'px';
 if(e.animate)e.animate([{transform:'translate(0,0) scale(.6)'},{transform:`translate(${dx/2}px,${dy/2-90}px) scale(1.5) rotate(180deg)`},{transform:`translate(${dx}px,${dy}px) scale(.8) rotate(360deg)`}],{duration:cls=='trip'?1400:550,easing:'ease-in-out',fill:'forwards'});
 setTimeout(()=>e.remove(),cls=='trip'?1500:600)}
function pickHero(back){
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home">خانه</button></div><h2 class="title">دوستت را انتخاب کن</h2><div class="opts"><button data-h="hud" class="${P.hero!='uni'?'ok':''}">${hoopoe('idle',130)}هدهد</button><button data-h="uni" class="${P.hero=='uni'?'ok':''}">${unicorn('idle',130)}یونیکورن</button></div>${P.hero=='uni'?`<p class="hint">رنگ یونیکورن</p><div class="colors">${Object.entries(UNI).map(([k,v])=>`<button data-c="${k}" style="background:${v[0]}" class="${(P.color||'white')==k?'on':''}">${v[1]}</button>`).join('')}</div>`:''}</div>`;
 document.getElementById('home').onclick=back;
 app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{P.hero=b.dataset.h;save();sfx('fly');pickHero(back)});
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{P.color=b.dataset.c;save();sfx('buy');pickHero(back)});
}

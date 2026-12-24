// ورژن ۵: انتخاب شخصیت، صدا و انیمیشن
const UNI={white:['#ffffff','سفید'],pink:['#ffc4e1','صورتی'],purple:['#d9c2ff','بنفش']};
function unicorn(mood,w){const c=(UNI[P.color]||UNI.white)[0],sad=mood=='sad';
 const mane=['#ff5d73','#ffb13d','#ffe14d','#59d98e','#4cc3ff','#9d7bff'];
 return `<svg width="${w}" viewBox="0 0 140 140" stroke="#14365c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <g class="tail">${mane.slice(0,4).map((m,i)=>`<path d="M42 ${96+i*5}Q${8+i*4} ${86+i*8} ${14+i*6} ${124+i*3}" fill="none" stroke="${m}" stroke-width="7"/>`).join('')}</g>
 <path d="M52 112v20h12v-16M80 116v16h12v-20" fill="${c}"/><ellipse cx="70" cy="100" rx="32" ry="25" fill="${c}"/>
 <path d="M66 36L80 0l8 36Z" fill="#ffd23f"/><path d="M72 26l12-4M75 16l8-3" stroke-width="2"/>
 <path d="M52 42L46 18l20 16Z" fill="${c}"/>
 <circle cx="74" cy="60" r="27" fill="${c}"/><ellipse cx="100" cy="73" rx="20" ry="${sad?13:15}" fill="${c}"/><circle cx="108" cy="70" r="2.5" fill="#14365c" stroke="none"/><path d="${sad?'M98 83q7-6 14 0':'M96 79q8 8 16-1'}" fill="none"/>
 <g class="mane">${mane.map((m,i)=>`<circle cx="${62-i*4-(i>2?3:0)}" cy="${36+i*12}" r="${12-i*.8}" fill="${m}"/>`).join('')}</g>
 ${mood=='happy'?'<path d="M66 56q6-9 12 0M86 55q5-8 10 0" fill="none"/>':'<g class="eye"><circle cx="74" cy="55" r="7" fill="#14365c"/><circle cx="76" cy="52" r="2.5" fill="#fff" stroke="none"/><circle cx="92" cy="54" r="5" fill="#14365c"/></g>'}
 <circle cx="76" cy="72" r="5" fill="#ff7fa0" stroke="none" opacity=".6"/>${outfit()}</svg>`}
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
// موسیقی آرام نقشه
let note=0;setInterval(()=>{if(!P.mute&&ac&&!document.hidden&&document.querySelector('.map'))tone([392,440,523,587,659,587,523,440][note++%8],0,.5,'sine',.035)},480);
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

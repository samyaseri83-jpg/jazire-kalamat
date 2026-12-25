// داستان ۱: غول قاطی‌کن
const $=s=>document.querySelector(s);
document.body.insertAdjacentHTML('beforeend',`<div id="stage">
<h1 id="tt">غول قاطی‌کن</h1>
<div id="oct" class="who">${octopus('idle',150)}</div>
<svg id="lab" viewBox="0 0 360 250" width="360" height="250">
 <ellipse cx="180" cy="232" rx="165" ry="14" fill="rgba(40,10,70,.3)"/><rect x="25" y="196" width="310" height="22" rx="8" fill="#c07536"/><path d="M45 218v26h16v-26M299 218v26h16v-26" fill="#8a5a2b"/>
 <g id="flame"><path d="M150 196q-12-22 6-40q2 16 12 16q-4-24 16-36q-2 22 14 30q8 6 4-14q22 26 4 44Z" fill="#ff8a2a"/><path d="M165 196q-8-14 6-28q4 14 14 10q8-4 6-14q16 20 0 32Z" fill="#ffe14d"/></g>
 <path id="water" d="M128 130h104v52q0 12-12 12h-80q-12 0-12-12Z" fill="rgba(90,200,255,.55)"/>
 <g id="bits"></g>
 <path d="M122 80v104q0 16 16 16h84q16 0 16-16V80" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M134 96v70" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
 <g id="magnet"><path d="M-30 0v-24a30 30 0 0 1 60 0V0H14v-24a14 14 0 0 0-28 0V0Z" fill="#e5484d"/><path d="M-30 0h16v14h-16ZM14 0h16v14H14Z" fill="#dfe6ee"/></g>
 <g id="filter"><path d="M10 120h90L66 160v30H44v-30Z" fill="#f3e2b8"/></g>
 <g id="steam" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M150 72q-14-18 0-34t0-30"/><path d="M182 70q-14-18 0-34t0-30"/><path d="M214 72q-14-18 0-34t0-30"/></g>
</svg>
<div id="uni" class="who">${unicorn('idle',150)}</div><div id="hud" class="who">${hoopoe('idle',130)}</div>
<div id="sub"><b></b><span></span></div><div id="ask"></div>
<button id="go" class="big">▶ شروع داستان</button></div>`);
// دانه‌ها: آهن، نمک، شن
let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
const KIND={iron:['#3d4352',5],salt:['#ffffff',4.5],sand:['#e3a84f',5]};
const bits=[];
for(const k in KIND)for(let i=0;i<22;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
 c.setAttribute('r',KIND[k][1]);c.setAttribute('fill',KIND[k][0]);$('#bits').appendChild(c);const b={c,k,x:136+rnd()*88,y:146+rnd()*46};bits.push(b);put(b,b.x,b.y)}
function put(b,x,y,o){b.c.style.transform=`translate(${x}px,${y}px)`;b.c.style.opacity=o??1}
const each=(k,f)=>bits.filter(b=>b.k==k).forEach((b,i)=>f(b,i));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
window.LOG=[];const T0={v:0};
const mark=id=>LOG.push([id,performance.now()-T0.v]);
const NAME={h:'هدهد',u:'یونیکورن',o:'غول'},EL={h:'#hud',u:'#uni',o:'#oct'};
let now;
async function say(id){const [who,text,dur]=LINES[id];
 $('#sub').className='on '+who;$('#sub b').textContent=NAME[who];$('#sub span').textContent=text;$(EL[who]).classList.add('talk');
 mark(id);now&&now.pause();now=new Audio(VOICE[id]);now.play().catch(()=>{});
 await wait(dur*1000+350);$(EL[who]).classList.remove('talk');}
function ask(q,opts){return new Promise(done=>{$('#sub').className='';const box=$('#ask');
 box.innerHTML=`<p>${q}</p>`+opts.map((o,i)=>`<button data-ok="${i==0?1:''}">${o}</button>`).sort(()=>rnd()-.5).join('');box.className='on';let busy=false;
 box.querySelectorAll('button').forEach(b=>b.onclick=async()=>{if(busy)return;busy=true;
  if(b.dataset.ok){b.className='ok';mark('ding');sfx('ok');await wait(900);box.className='';done()}
  else{b.className='no';sfx('bad');box.className='';await say('13');box.className='on';busy=false}});
 if(window.AUTO)setTimeout(()=>box.querySelector('[data-ok="1"]').click(),2600)})}
const show=(s,on=true)=>$(s).classList.toggle('show',on);
async function play(){
 T0.v=performance.now();$('#go').remove();$('#tt').classList.add('small');
 show('#hud');await say('01');
 show('#oct');sfx('roar');await say('02');
 show('#uni');await say('03');
 await ask('آهن را با چه جدا کنیم؟',['آهنربا','صافی','قاشق']);
 show('#magnet');await wait(800);sfx('fly');each('iron',(b,i)=>put(b,152+(i%11)*5.6,72+Math.floor(i/11)*7));await wait(1100);
 await say('04');
 $('#magnet').classList.add('away');each('iron',(b,i)=>put(b,330+(i%11)*5.6,-60,0));await wait(600);
 await say('05');await say('06');
 await ask('اگر آب بریزیم چه می‌شود؟',['نمک حل می‌شود و شن ته‌نشین می‌شود','هر دو حل می‌شوند','فقط شن حل می‌شود']);
 show('#water');await wait(1000);each('salt',b=>put(b,b.x,b.y-14,0));each('sand',(b,i)=>put(b,136+(i%11)*8.8,184+Math.floor(i/11)*8));await wait(1700);
 show('#filter');await say('07');each('sand',(b,i)=>put(b,33+(i%8)*6.4,117-Math.floor(i/8)*7));await wait(1300);
 await say('08');await say('09');
 await ask('نمک را چطور پس بگیریم؟',['آب را بخار کنیم','آهنربا بزنیم','دوباره صافش کنیم']);
 show('#flame');show('#steam');await wait(1200);$('#water').classList.add('boil');await wait(2600);
 show('#flame',false);show('#steam',false);each('salt',(b,i)=>put(b,142+(i%11)*7.6,186+Math.floor(i/11)*7));sfx('coin');await wait(700);
 party();await say('10');
 $('#oct').classList.add('shrink');await say('11');
 $('#uni').classList.add('jumpy');sfx('win');party();await say('12');
 $('#sub').className='';$('#ask').innerHTML='<p>⭐⭐⭐ آفرین!</p><button id="again">دوباره ببین</button><small>گرم کردن آب فقط همراه بزرگ‌تر</small>';$('#ask').className='on';mark('end');
 $('#again').onclick=()=>location.reload();
}
function party(){for(let i=0;i<40;i++){const c=document.createElement('i');c.className='confetti';c.style.cssText=`left:${rnd()*100}vw;background:${['#ff6f9c','#ffdc45','#55dd9a','#49bfff'][i%4]};animation-delay:${rnd()*.8}s`;document.body.appendChild(c);setTimeout(()=>c.remove(),4000)}}
$('#go').onclick=play;
function fit(){const k=Math.min(innerWidth/360,innerHeight/640);$('#stage').style.transform=`translate(-50%,-50%) scale(${k})`}
onresize=fit;fit();

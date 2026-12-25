// سکه، فروشگاه ${heroName()} و جزیره‌ی من
const fn=n=>n.toLocaleString('fa-IR');
let P={coins:0,own:[],wear:{},pos:{}};
try{P=Object.assign(P,JSON.parse(localStorage.getItem('vazhe-p')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('vazhe-p',JSON.stringify(P))}catch(e){}};
function earn(n){P.coins+=n;save()}
const S_='stroke="#14365c" stroke-width="3" stroke-linejoin="round"';
const WEAR={
 crown:{n:'تاج طلایی',c:200,slot:'head',svg:`<path d="M52 36L48 8l14 13 10-18 10 18 14-13-4 28Z" fill="#ffc52e" ${S_}/>`},
 pirate:{n:'کلاه دزد دریایی',c:120,slot:'head',svg:`<path d="M40 38Q72-12 106 38Q74 26 40 38Z" fill="#2b2b3a" ${S_}/><circle cx="73" cy="20" r="6" fill="#fff"/>`},
 wizard:{n:'کلاه جادوگر',c:150,slot:'head',svg:`<path d="M46 38L76-2l24 40Q72 26 46 38Z" fill="#7b4fd0" ${S_}/><circle cx="74" cy="20" r="4" fill="#ffe066"/>`},
 glasses:{n:'عینک',c:60,slot:'eyes',svg:`<g fill="none" ${S_}><circle cx="68" cy="54" r="11"/><circle cx="91" cy="54" r="10"/><path d="M79 53h2M57 52L46 49"/></g>`},
 scarf:{n:'شال قرمز',c:80,slot:'neck',svg:`<path d="M46 77Q70 92 98 76l2 10Q72 102 45 88Z" fill="#e5484d" ${S_}/><path d="M50 87l-8 26 14 2 6-24Z" fill="#e5484d" ${S_}/>`},
};
const outfit=()=>Object.values(P.wear).map(k=>WEAR[k]?WEAR[k].svg:'').join('');
const g_=b=>`<g ${S_}>${b}</g>`;
const DECO={
 hut:{n:'کلبه',c:100,s:g_('<ellipse cx="6" rx="40" ry="7" fill="rgba(30,10,50,.25)" stroke="none"/><path d="M24 0l14-9v-20l-14 7Z" fill="#8f5f2c"/><path d="M0-46l16-7 30 24-14 9Z" fill="#b98325"/><path d="M-24 0v-22h48V0Z" fill="#c98f4b"/><path d="M-32-20L0-46l32 26Z" fill="#e2b04a"/><path d="M-7 0v-14H7V0Z" fill="#6b3f1d"/>')},
 house:{n:'خانه',c:300,need:'hut',s:g_('<ellipse cx="8" rx="52" ry="8" fill="rgba(30,10,50,.25)" stroke="none"/><path d="M32 0l16-10v-31l-16 7Z" fill="#d9b98a"/><path d="M0-62l18-8 38 29-16 9Z" fill="#a82d32"/><path d="M-32 0v-34h64V0Z" fill="#fff0d4"/><path d="M-40-32L0-62l40 30Z" fill="#e5484d"/><path d="M-8 0v-18H8V0Z" fill="#8a5a2b"/><path d="M-26-26h13v12h-13ZM13-26h13v12H13Z" fill="#8fdcff"/>')},
 palace:{n:'قصر',c:800,need:'house',s:g_('<ellipse cx="6" rx="56" ry="8" fill="rgba(30,10,50,.25)" stroke="none"/><path d="M44 0l10-7v-46l-10 5ZM-26 0v-36h52V0Z" fill="#d9ad62"/><path d="M-44 0v-48h18V0ZM26 0v-48h18V0ZM-26 0v-36h52V0Z" fill="#ffe3a3"/><path d="M-48-48l13-24 13 24ZM22-48l13-24 13 24Z" fill="#7b4fd0"/><path d="M-20-36Q0-72 20-36Z" fill="#1fb5c4"/><path d="M-9 0v-16q9-12 18 0V0Z" fill="#8a5a2b"/>')},
 tree:{n:'درخت نخل',c:50,s:palm(0,0,1)},
 pond:{n:'حوض',c:120,s:g_('<ellipse cy="-6" rx="30" ry="13" fill="#46d3e0"/><path d="M0-8v-22m0 0q-14 2-14 14m14-14q14 2 14 14" fill="none"/>')},
 swing:{n:'تاب',c:150,s:g_('<path d="M-24 0L-14-48h28L24 0M-6-48v28M6-48v28" fill="none"/><path d="M-10-20h20v5h-20Z" fill="#e5484d"/>')},
 flag:{n:'پرچم',c:40,s:g_('<path d="M0 0v-50" fill="none"/><path d="M0-50h30l-8 10 8 10H0Z" fill="#35a85a"/>')},
 // جایزه‌ی درس‌ها: خریدنی نیستند
 telescope:{n:'تلسکوپ',gift:'علوم',s:g_('<path d="M-22-36l40-16 6 13-40 16Z" fill="#7b4fd0"/><path d="M-4-30L-16 0M-4-30L12 0" fill="none"/>')},
 abacus:{n:'چرتکه',gift:'ریاضی',s:g_('<path d="M-24 0v-38h48V0Z" fill="#c98f4b"/><path d="M-24-26h48M-24-13h48" fill="none"/><g fill="#e5484d"><circle cx="-12" cy="-26" r="5"/><circle cx="-1" cy="-26" r="5"/><circle cx="9" cy="-13" r="5"/></g>')},
 mailbox:{n:'صندوق پست',gift:'اجتماعی',s:g_('<path d="M0 0v-20" fill="none"/><path d="M-18-20v-14q0-12 18-12t18 12v14Z" fill="#ffc52e"/><path d="M-8-32H8" fill="none"/>')},
 book:{n:'کتاب بزرگ',gift:'فارسی',s:g_('<path d="M0-6Q-16-18-30-10v-28q14-8 30 4q16-12 30-4v28Q16-18 0-6Z" fill="#fff"/><path d="M0-34V-6" fill="none"/>')},
};
const SPOTS={hut:[100,190],house:[190,180],palace:[190,180],tree:[60,240],pond:[260,250],swing:[130,270],flag:[300,200],telescope:[210,290],abacus:[90,300],mailbox:[280,300],book:[160,230]};
const coinBar=()=>`<span class="pill">🪙 ${fn(P.coins)}</span>`;
function shop(back){
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home">خانه</button>${coinBar()}</div><h2 class="title">فروشگاه ${heroName()}</h2><div class="guide">${hero('idle',170)}</div><div class="opts">${Object.entries(WEAR).map(([k,w])=>{const own=P.own.includes(k),on=P.wear[w.slot]==k;return `<button data-k="${k}" class="${on?'ok':''}" ${!own&&P.coins<w.c?'disabled':''}><svg width="60" viewBox="30 -8 90 125">${w.svg}</svg>${w.n}<small>${on?'پوشیده':own?'بپوش':'🪙 '+fn(w.c)}</small></button>`}).join('')}</div></div>`;
 document.getElementById('home').onclick=back;
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,w=WEAR[k];
  if(!P.own.includes(k)){P.coins-=w.c;P.own.push(k);P.wear[w.slot]=k;sfx('buy')}else if(P.wear[w.slot]==k)delete P.wear[w.slot];else P.wear[w.slot]=k;
  save();shop(back)});
}
let moving=null;
function island(back){
 const has=k=>P.own.includes(k),top=has('palace')?'palace':has('house')?'house':'hut';
 const shown=Object.keys(DECO).filter(k=>has(k)&&(!['hut','house','palace'].includes(k)||k==top)).map(k=>[k,P.pos[k]||SPOTS[k]]).sort((a,b)=>a[1][1]-b[1][1]);
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home">خانه</button>${coinBar()}</div><h2 class="title">جزیره‌ی من</h2><p class="hint">${moving?'حالا روی جزیره بزن تا «'+DECO[moving].n+'» آنجا برود':'برای جابه‌جایی، روی یک وسیله بزن'}</p>
 <svg id="land" width="100%" viewBox="0 0 360 340"><ellipse cx="180" cy="335" rx="130" ry="14" fill="rgba(30,10,70,.3)"/><path d="M20 232Q50 330 180 338Q310 330 340 232Z" fill="#9a5f3c"/><ellipse cx="180" cy="232" rx="160" ry="98" fill="#ffe3a3" stroke="#14365c" stroke-width="4"/><ellipse cx="180" cy="220" rx="138" ry="80" fill="#56c46a" stroke="#14365c" stroke-width="3"/>${shown.map(([k,[x,y]])=>`<g data-m="${k}" transform="translate(${x} ${y})"><rect x="-30" y="-55" width="60" height="55" fill="transparent" stroke="none"/>${DECO[k].s}</g>`).join('')}</svg>
 <div class="opts">${Object.entries(DECO).map(([k,d])=>{const own=has(k),locked=!own&&(d.gift||P.coins<d.c||(d.need&&!has(d.need)));return `<button data-k="${k}" class="${own?'ok':''}" ${locked||own?'disabled':''}><svg width="70" viewBox="-50 -76 100 82">${d.s}</svg>${d.n}<small>${own?'داری':d.gift?'جایزه‌ی '+d.gift:(d.need&&!has(d.need)?'اول '+DECO[d.need].n:'🪙 '+fn(d.c))}</small></button>`}).join('')}</div></div>`;
 document.getElementById('home').onclick=()=>{moving=null;back()};
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;P.coins-=DECO[k].c;P.own.push(k);save();sfx('buy');island(back)});
 const land=document.getElementById('land');
 land.onclick=e=>{const g=e.target.closest('[data-m]');
  if(moving){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(land.getScreenCTM().inverse());
   // فقط روی چمن
   let dx=(p.x-180)/130,dy=(p.y-220)/74,l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
   P.pos[moving]=[Math.round(180+dx*130),Math.round(220+dy*74)];moving=null;save();island(back)}
  else if(g){moving=g.dataset.m;island(back)}};
}

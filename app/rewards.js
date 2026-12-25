// ورژن ۸: لباس‌های فانتزی، وسایل تازه‌ی جزیره و داخل خانه
const W=(n,c,slot,svg)=>({n,c,slot,svg:`<g stroke="#14365c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${svg}</g>`});
const many=(list,f)=>list.map(f).join('');
const heart=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-14-3-5-13 0-5C5-13 14-3 0 8Z" fill="${c}"/>`;
const spark=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10Q2-2 10 0Q2 2 0 10Q-2 2-10 0Q-2-2 0-10Z" fill="${c}" stroke="none"/>`;
const flower=(x,y,c)=>many([[0,-5],[5,-1],[3,5],[-3,5],[-5,-1]],([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="4" fill="${c}" stroke="none"/>`)+`<circle cx="${x}" cy="${y}" r="3" fill="#ffe14d" stroke="none"/>`;
Object.assign(WEAR,{
 tiara:W('تاج پرنسسی',250,'head','<path d="M50 36L54 20l10 8 9-18 9 18 10-8 4 16Q73 28 50 36Z" fill="#ff8fd0"/><circle cx="73" cy="22" r="4" fill="#7ee8ff"/>'),
 flowers:W('تاج شکوفه',90,'head','<path d="M46 40Q73 14 100 40" fill="none" stroke="#35a85a"/>'+flower(50,36,'#ff7fbf')+flower(64,28,'#b58cff')+flower(79,27,'#ff9a4d')+flower(94,35,'#ff6f7a')),
 bunny:W('گوش خرگوشی',100,'head','<path d="M62 36Q44-4 58-8Q72 4 70 32ZM82 33Q84-6 98-6Q108 6 92 37Z" fill="#fff"/><path d="M62 28Q53 6 59 1M87 27Q90 4 96 2" stroke="#ff9ec4" stroke-width="5" fill="none"/>'),
 cat:W('گوش گربه‌ای',90,'head','<path d="M48 44L48 14l22 18ZM78 31l22-16v30Z" fill="#8d5bd6"/>'),
 halo:W('حلقه‌ی نور',220,'head','<ellipse cx="73" cy="17" rx="24" ry="7" fill="none" stroke="#ffd23f" stroke-width="6"/>'),
 party:W('کلاه جشن',70,'head','<path d="M54 36L73-4l19 40Q73 28 54 36Z" fill="#35c8e0"/><path d="M62 20l22 8M68 8l10 4" stroke="#ff6f9c" stroke-width="4"/><circle cx="73" cy="-4" r="6" fill="#ffe14d"/>'),
 ribbon:W('پاپیون صورتی',60,'head','<path d="M73 29L52 16v24ZM73 29l21-13v24Z" fill="#ff5fa2"/><circle cx="73" cy="29" r="6" fill="#ff8fc0"/>'),
 heartg:W('عینک قلبی',110,'eyes',heart(67,53,1.3,'#ff4f8b88')+heart(91,53,1.15,'#ff4f8b88')),
 starg:W('عینک ستاره‌ای',130,'eyes','<g fill="#ffd23f99"><path d="M68 40l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1ZM92 41l3 8 9 1-7 6 2 9-7-4-8 4 2-9-7-6 9-1Z"/></g>'),
 pearls:W('گردنبند مروارید',140,'neck',many([0,1,2,3,4,5,6],i=>`<circle cx="${50+i*8}" cy="${80+Math.sin(i/6*Math.PI)*10}" r="4.5" fill="#fff"/>`)),
 medal:W('مدال دانایی',180,'neck','<path d="M58 78l15 22 15-22" fill="none" stroke="#e5484d" stroke-width="5"/><circle cx="73" cy="104" r="11" fill="#ffc52e"/>'+spark(73,104,.7,'#fff')),
 bowtie:W('پاپیون قرمز',60,'neck','<path d="M73 86L56 76v20ZM73 86l17-10v20Z" fill="#e5484d"/><circle cx="73" cy="86" r="4" fill="#ffc52e"/>'),
 fairy:W('بال پری',300,'back','<g fill="#a8f0ffcc"><path d="M55 90Q0 30 14 78Q18 100 55 98ZM55 100Q10 110 26 130Q46 134 60 106ZM88 90Q140 30 130 78Q124 100 88 98ZM86 102Q132 110 118 130Q98 134 82 108Z"/></g>'),
 angel:W('بال فرشته',350,'back','<g fill="#fff"><path d="M52 90Q10 40 4 62Q12 68 8 76Q20 78 14 90Q28 88 26 102Q40 94 52 104ZM90 90Q132 40 138 62Q130 68 134 76Q122 78 128 90Q114 88 116 102Q102 94 90 104Z"/></g>'),
 butterfly:W('بال پروانه',320,'back','<g fill="#ff8a3d"><path d="M55 94Q0 34 6 82Q10 104 55 100ZM87 94Q142 34 136 82Q132 104 87 100Z"/></g><g fill="#c56bff"><path d="M55 102Q8 104 20 130Q40 142 62 108ZM85 102Q134 104 122 130Q102 142 80 108Z"/></g><circle cx="24" cy="74" r="6" fill="#ffe14d"/><circle cx="118" cy="74" r="6" fill="#ffe14d"/>'),
 cape:W('شنل قهرمانی',200,'back','<path d="M52 76L14 132Q44 122 62 136Q84 124 108 136L92 78Z" fill="#e5484d"/>'+spark(34,116,.8,'#ffe14d')),
 jetpack:W('موشک پشتی',280,'back','<g fill="#cfd8e6"><rect x="22" y="72" width="18" height="42" rx="9"/><rect x="102" y="72" width="18" height="42" rx="9"/></g><path d="M24 114l7 22 7-22ZM104 114l7 22 7-22Z" fill="#ffb627"/>'),
 balloons:W('بادکنک‌ها',120,'back','<path d="M40 96L18 40M44 96L34 24" fill="none"/><ellipse cx="17" cy="28" rx="13" ry="16" fill="#ff5f6d"/><ellipse cx="35" cy="12" rx="12" ry="15" fill="#49bfff"/>'),
 tutu:W('دامن پفی',160,'body','<path d="M38 100Q70 112 102 100l18 22q-8-4-12 4q-8-6-12 3q-8-7-13 2q-8-8-13 1q-8-8-13-1q-8-9-13-2q-6-8-14-3q-4-6-12-4Z" fill="#ff9ed2"/>'),
 rainbow:W('دامن رنگین‌کمان',260,'body',many(['#ff5d73','#ffb13d','#ffe14d','#59d98e','#4cc3ff'],(c,i)=>`<path d="M${38-i*4} ${99+i*6}Q70 ${112+i*6} ${102+i*4} ${99+i*6}l4 6Q70 ${119+i*6} ${34-i*4} ${105+i*6}Z" fill="${c}"/>`)),
 wand:W('عصای جادو',190,'hand','<path d="M104 118L124 84" stroke="#7b4fd0" stroke-width="5"/>'+spark(126,79,1.7,'#ffe14d')),
 icecream:W('بستنی',70,'hand','<path d="M108 100l10 26 10-26Z" fill="#d99a4e"/><circle cx="118" cy="95" r="11" fill="#ff9ec4"/><circle cx="118" cy="82" r="8" fill="#a8f0c0"/>'),
 lolly:W('آب‌نبات چوبی',60,'hand','<path d="M110 124l8-26" stroke="#fff" stroke-width="4"/><circle cx="120" cy="88" r="13" fill="#ff6f9c"/><path d="M120 79a9 9 0 1 1-9 9a5 5 0 1 0 9-4" fill="none" stroke="#fff"/>'),
 glitter:W('هاله‌ی ستاره‌ای',400,'aura',many([[16,40],[126,30],[10,96],[132,100],[40,6],[108,134]],([x,y],i)=>spark(x,y,.9,['#ffe14d','#fff','#8ff3ff'][i%3]))),
 hearts:W('هاله‌ی قلب',300,'aura',many([[14,50],[128,42],[18,112],[126,116],[106,4]],([x,y],i)=>heart(x,y,.9,['#ff5f8f','#ff9ec4','#ff7fdc'][i%3]))),
 bubbles:W('حباب‌ها',150,'aura',many([[16,44,9],[128,56,7],[20,108,6],[124,108,10],[106,10,7]],([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff55" stroke="#fff"/>`)),
});
const SLOTS={head:'کلاه و تاج',eyes:'عینک',neck:'گردن',back:'بال و شنل',body:'دامن',hand:'دستی',aura:'جادو'};
outfit=group=>Object.entries(P.wear).filter(([s])=>group=='back'?s=='back':group=='head'?['head','eyes','neck'].includes(s):group=='body'?['body','hand','aura'].includes(s):s!='back')
 .map(([s,k])=>WEAR[k]?(s=='aura'?`<g class="aura">${WEAR[k].svg}</g>`:WEAR[k].svg):'').join('');
let cat='head';
shop=function(back){
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home">خانه</button>${coinBar()}</div><h2 class="title">فروشگاه ${heroName()}</h2><div class="guide">${hero('idle',170)}</div><div class="cats">${Object.entries(SLOTS).map(([k,n])=>`<button data-c="${k}" class="${k==cat?'on':''}">${n}</button>`).join('')}</div><div class="opts">${Object.entries(WEAR).filter(([k,w])=>w.slot==cat).map(([k,w])=>{const own=P.own.includes(k),on=P.wear[w.slot]==k;return `<button data-k="${k}" class="${on?'ok':''}" ${!own&&P.coins<w.c?'disabled':''}><svg width="70" viewBox="0 -12 140 156">${w.svg}</svg>${w.n}<small>${on?'پوشیده':own?'بپوش':'🪙 '+fn(w.c)}</small></button>`}).join('')}</div></div>`;
 document.getElementById('home').onclick=back;
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;shop(back)});
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,w=WEAR[k];
  if(!P.own.includes(k)){P.coins-=w.c;P.own.push(k);P.wear[w.slot]=k;sfx('buy')}else if(P.wear[w.slot]==k)delete P.wear[w.slot];else P.wear[w.slot]=k;
  save();shop(back)});
};
// وسایل تازه‌ی جزیره
const D=(n,c,s,x,y)=>({n,c,s:g_(s),spot:[x,y]});
const extra={
 flowers:D('باغ گل',60,many([[-18,-10,'#ff6f9c'],[0,-18,'#ffd23f'],[18,-8,'#a883ff'],[-6,-4,'#ff9a4d']],([x,y,c])=>`<path d="M${x} ${y}V0" stroke="#2e8b4f"/>`+flower(x,y,c)),90,215),
 fire:D('آتش اردو',80,'<path d="M-18 0l36-8M-18-8l36 8" stroke="#8a5a2b" stroke-width="6"/><path d="M-12-6q-6-18 8-32q0 12 8 10q-2-10 6-18q14 26 4 40Z" fill="#ff8a2a"/>',240,205),
 fountain:D('فواره',220,'<ellipse cy="-4" rx="30" ry="10" fill="#cfd8e6"/><path d="M-6-6v-20h12v20Z" fill="#cfd8e6"/><path d="M0-28q-20-26-24 6M0-28q20-26 24 6M0-28v-22" fill="none" stroke="#49bfff" stroke-width="4"/>',185,245),
 mushroom:D('خانه‌ی قارچی',250,'<path d="M-16 0v-28h32V0Z" fill="#fff0d4"/><path d="M-36-24q36-50 72 0Z" fill="#e5484d"/><circle cx="-10" cy="-36" r="5" fill="#fff"/><circle cx="14" cy="-32" r="4" fill="#fff"/><path d="M-6 0v-14q6-8 12 0V0Z" fill="#8a5a2b"/>',75,170),
 slide:D('سرسره',180,'<path d="M-22 0v-42h12V0" fill="none"/><path d="M-10-42Q6-40 12-20T32 0H20Q4-4 0-20T-10-34Z" fill="#ff6f9c"/>',290,255),
 stand:D('دکه‌ی بستنی',200,'<path d="M-24 0v-24h48V0Z" fill="#a8e8ff"/><path d="M-22-24v-18M22-24v-18" fill="none"/><path d="M-30-42q30-22 60 0q-8 8-15 0q-8 8-15 0q-8 8-15 0q-8 8-15 0Z" fill="#ff7fbf"/>',120,235),
 carousel:D('چرخ‌فلکِ اسبی',600,'<path d="M-36 0h72v-8h-72Z" fill="#ffc52e"/><path d="M-24-8v-36M0-8v-36M24-8v-36" fill="none" stroke="#ffc52e"/><path d="M-42-44L0-72l42 28Z" fill="#b06bff"/><g fill="#fff"><circle cx="-24" cy="-24" r="8"/><circle cx="24" cy="-18" r="8"/></g>',270,165),
 ferris:D('چرخ‌وفلک',900,'<path d="M-20 0L0-44l20 44" fill="none" stroke-width="4"/><circle cy="-44" r="34" fill="none" stroke="#7b4fd0" stroke-width="4"/><path d="M-34-44h68M0-78v68M-24-68l48 48M24-68l-48 48" fill="none"/>'+many([[0,-78,'#ff5f6d'],[34,-44,'#ffd23f'],[0,-10,'#49bfff'],[-34,-44,'#59d98e'],[24,-68,'#ff9ec4'],[-24,-20,'#ff9a4d']],([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`),60,160),
 lighthouse:D('فانوس دریایی',350,'<path d="M-16 0l5-58h22l5 58Z" fill="#fff"/><path d="M-13-20h26l1 12h-28ZM-11-46h22l1 12h-24Z" fill="#e5484d"/><path d="M-10-58h20v-12h-20Z" fill="#ffe14d"/><path d="M-14-70L0-82l14 12Z" fill="#e5484d"/>',315,190),
 rocket:D('موشک',500,'<path d="M0-72q20 20 12 56h-24q-8-36 12-56Z" fill="#fff"/><circle cy="-44" r="8" fill="#49bfff"/><path d="M-12-30L-24-8l14-6M12-30l12 22-14-6" fill="#e5484d"/><path d="M-8-14L0 4l8-18Z" fill="#ff8a2a"/>',140,170),
 boat:D('قایق بادبانی',300,'<path d="M-30-12h60L18 2h-36Z" fill="#a8612c"/><path d="M0-12v-46" fill="none"/><path d="M2-56l28 40H2Z" fill="#fff"/><path d="M-2-48l-20 32h20Z" fill="#ff9ec4"/>',45,320),
 balloon:D('بالون',450,'<path d="M0-92c36 0 36 44 0 60c-36-16-36-60 0-60Z" fill="#ff6f9c"/><path d="M0-92q-16 28 0 60q16-32 0-60Z" fill="#ffd23f"/><path d="M-8-32l3 14M8-32l-3 14" fill="none"/><path d="M-9-18h18v12H-9Z" fill="#c98f4b"/>',320,110),
 arc:D('رنگین‌کمان',700,many(['#ff5d73','#ffb13d','#ffe14d','#59d98e','#4cc3ff','#9d7bff'],(c,i)=>`<path d="M${-86+i*7} 0a${86-i*7} ${86-i*7} 0 0 1 ${172-i*14} 0" fill="none" stroke="${c}" stroke-width="7"/>`),180,135),
};
Object.entries(extra).forEach(([k,d])=>{DECO[k]=d;SPOTS[k]=d.spot});
// داخل خانه
const F=(n,c,s,x,y,wall)=>({n,c,s:`<g stroke="#14365c" stroke-width="2.5" stroke-linejoin="round">${s}</g>`,spot:[x,y],wall});
const emo=(e,s)=>`<text text-anchor="middle" y="-4" font-size="${s}" stroke="none">${e}</text>`;
const ROOM={
 rug:F('فرش',80,'<ellipse cy="-12" rx="70" ry="22" fill="#e5484d"/><ellipse cy="-12" rx="50" ry="15" fill="#ffc52e"/><ellipse cy="-12" rx="28" ry="8" fill="#7b4fd0"/>',180,290),
 bed:F('تخت خواب',200,'<path d="M-46 0v-56h10V0Z" fill="#a8612c"/><path d="M-40-30h84v22h-84Z" fill="#fff"/><path d="M-12-34h56v26h-56Z" fill="#ff8fc0"/><ellipse cx="-26" cy="-36" rx="14" ry="8" fill="#fff"/><path d="M-36-8V0M40-8V0" stroke-width="6"/>',80,240),
 sofa:F('مبل',180,'<path d="M-40-20v-22q40-14 80 0v22Z" fill="#8d5bd6"/><rect x="-46" y="-26" width="92" height="20" rx="8" fill="#a77be8"/><path d="M-36-6V0M36-6V0" stroke-width="5"/>',260,235),
 table:F('میز و صندلی',100,'<ellipse cy="-30" rx="32" ry="9" fill="#c98f4b"/><path d="M-18-26L-22 0M18-26L22 0" stroke-width="5"/>',180,260),
 lamp:F('چراغ',70,'<path d="M0 0v-52" stroke-width="5"/><ellipse rx="14" ry="4" fill="#7b4fd0"/><path d="M-18-48l8-24h20l8 24Z" fill="#ffe14d"/>',318,235),
 shelf:F('کتابخانه',150,'<rect x="-30" y="-74" width="60" height="74" fill="#a8612c"/>'+many([0,1,2],r=>many([0,1,2,3,4],i=>`<rect x="${-25+i*10}" y="${-68+r*23}" width="8" height="18" fill="${['#e5484d','#49bfff','#ffd23f','#59d98e','#b06bff'][(i+r)%5]}"/>`)),40,215),
 fish:F('آکواریوم',220,'<rect x="-32" y="-50" width="64" height="36" rx="6" fill="#8fe3ff"/>'+emo('🐠',22).replace('y="-4"','y="-25"')+'<path d="M-28-14v14M28-14v14" stroke-width="5"/>',290,285),
 piano:F('پیانو',320,'<rect x="-40" y="-52" width="80" height="34" fill="#2b2b3a"/><rect x="-44" y="-24" width="88" height="10" fill="#fff"/>'+many([0,1,2,3,4,5,6],i=>`<path d="M${-35+i*11} -24v6" stroke-width="5"/>`)+'<path d="M-36-14V0M36-14V0" stroke-width="6"/>',120,295),
 teddy:F('خرس عروسکی',90,emo('🧸',46),225,295),
 cake:F('کیک تولد',80,emo('🎂',34),180,232),
 plant:F('گلدان',50,emo('🪴',44),335,300),
 toys:F('جعبه‌ی اسباب‌بازی',130,'<path d="M-26 0v-26h52V0Z" fill="#49bfff"/>'+emo('🎈🚂',20).replace('y="-4"','y="-28"'),40,300),
 tv:F('تلویزیون',240,emo('📺',54),230,215),
 paint:F('تابلو',60,'<rect x="-28" y="-44" width="56" height="42" fill="#ffc52e"/><rect x="-22" y="-38" width="44" height="30" fill="#bfe8ff"/><path d="M-22-8l16-20 10 12 8-8 10 16Z" fill="#59d98e"/>',95,110,1),
 clock:F('ساعت',60,'<circle cy="-22" r="22" fill="#fff"/><path d="M0-22v-14M0-22l10 6" stroke-width="3"/>',180,95,1),
 window:F('پنجره',120,'<rect x="-32" y="-60" width="64" height="60" rx="26" fill="#8fd4ff"/><path d="M0-60V0M-32-28h64" stroke="#fff" stroke-width="5"/>',270,130,1),
 garland:F('ریسه‌ی نور',100,'<path d="M-70-20q70 34 140 0" fill="none"/>'+many([0,1,2,3,4,5,6],i=>`<circle cx="${-60+i*20}" cy="${-13+Math.sin(i/6*Math.PI)*14}" r="5" fill="${['#ff5f6d','#ffe14d','#59d98e','#49bfff'][i%4]}"/>`),180,75,1),
 chandelier:F('لوستر',350,'<path d="M0-56v18M-30-22q30 16 60 0M0-38v24" fill="none" stroke="#ffc52e" stroke-width="4"/>'+many([-30,0,30],x=>`<ellipse cx="${x}" cy="-30" rx="6" ry="9" fill="#fff3a0"/>`),180,60,1),
};
const HOUSES={hut:['کلبه','#d9a15c','#8a5a2b'],house:['خانه','#ffd9ec','#c98f4b'],palace:['قصر','#cdb6ff','#7a4a9a']};
function room(back){
 const h=P.own.includes('palace')?'palace':P.own.includes('house')?'house':'hut',[hn,wall,floor]=HOUSES[h];
 const has=k=>P.own.includes('r_'+k);
 const shown=Object.keys(ROOM).filter(has).map(k=>[k,P.pos['r_'+k]||ROOM[k].spot]).sort((a,b)=>(a[0]=='rug'?0:a[1][1])-(b[0]=='rug'?0:b[1][1]));
 app.innerHTML=`<div class="play"><div class="top"><button class="pill" id="home">جزیره</button>${coinBar()}</div><h2 class="title">داخل ${hn}</h2><p class="hint">${moving?'حالا بزن جایی که «'+ROOM[moving].n+'» برود':'برای جابه‌جایی، روی یک وسیله بزن'}</p>
 <div class="room"><svg id="land" width="100%" viewBox="0 0 360 320"><rect width="360" height="200" rx="16" fill="${wall}"/>${many([1,2,3,4,5,6,7],i=>`<path d="M${i*45} 0v196" stroke="#ffffff" stroke-width="10" opacity=".18"/>`)}<path d="M0 196h360v124H0Z" fill="${floor}"/>${many([0,1,2,3],i=>`<path d="M0 ${222+i*30}h360" stroke="#00000022" stroke-width="3"/>`)}<path d="M0 196h360" stroke="#fff" stroke-width="7"/>${h=='palace'?spark(30,30,1.4,'#ffd23f')+spark(330,30,1.4,'#ffd23f')+'<path d="M0 0h50q-10 90-50 150ZM360 0h-50q10 90 50 150Z" fill="#c2355f"/>':''}${shown.map(([k,[x,y]])=>`<g data-m="${k}" transform="translate(${x} ${y})"><rect x="-32" y="-56" width="64" height="56" fill="transparent" stroke="none"/>${ROOM[k].s}</g>`).join('')}</svg><div class="pal">${hero('idle',86)}</div></div>
 <div class="opts">${Object.entries(ROOM).map(([k,d])=>`<button data-k="${k}" class="${has(k)?'ok':''}" ${has(k)||P.coins<d.c?'disabled':''}><svg width="70" viewBox="-75 -80 150 86">${d.s}</svg>${d.n}<small>${has(k)?'داری':'🪙 '+fn(d.c)}</small></button>`).join('')}</div></div>`;
 document.getElementById('home').onclick=()=>{moving=null;island(back)};
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;P.coins-=ROOM[k].c;P.own.push('r_'+k);save();sfx('buy');room(back)});
 const land=document.getElementById('land');
 land.onclick=e=>{const g=e.target.closest('[data-m]');
  if(moving){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(land.getScreenCTM().inverse()),w=ROOM[moving].wall;
   P.pos['r_'+moving]=[Math.round(Math.max(35,Math.min(325,p.x))),Math.round(w?Math.max(60,Math.min(180,p.y)):Math.max(212,Math.min(312,p.y)))];moving=null;save();room(back)}
  else if(g){moving=g.dataset.m;room(back)}};
}
const island0=island;
island=function(back){
 island0(back);
 const has=P.own.some(k=>HOUSES[k]);
 document.getElementById('land').insertAdjacentHTML('beforebegin',`<button class="big" id="inside" ${has?'':'disabled'}>🚪 ${has?'برو داخل خانه':'اول کلبه بخر'}</button>`);
 document.getElementById('inside').onclick=()=>{moving=null;room(back)};
};

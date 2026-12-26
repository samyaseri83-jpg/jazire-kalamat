// ورژن ۱۱: املا. کلمه‌ها هنوز با کتاب فارسی چهارم تطبیق داده نشده‌اند
const SPELL=[["ز ذ ض ظ", "زذضظ", [["اجازه", 3, "با اجازه‌ی معلم وارد شدم.", "e1"], ["زمستان", 0, "زمستان هوا سرد است.", "e2"], ["گذشته", 1, "هفته‌ی گذشته باران آمد.", "e3"], ["لذت", 1, "از خواندن کتاب لذت بردم.", "e4"], ["غذا", 1, "مادر غذا پخت.", "e5"], ["ضرر", 0, "دود به بدن ضرر دارد.", "e6"], ["حاضر", 2, "صبحانه حاضر است.", "e7"], ["حضور", 1, "معلم حضور و غیاب کرد.", "e8"], ["ظهر", 0, "ظهر ناهار می‌خوریم.", "e9"], ["نظم", 1, "نظم کلاس مهم است.", "e10"], ["منتظر", 3, "منتظر اتوبوس هستم.", "e11"]]], ["س ث ص", "سثص", [["صبح", 0, "صبح زود بیدار شدم.", "e12"], ["صندلی", 0, "روی صندلی نشستم.", "e13"], ["فصل", 1, "بهار فصل زیبایی است.", "e14"], ["صابون", 0, "دست را با صابون بشوی.", "e15"], ["مثال", 1, "معلم یک مثال زد.", "e16"], ["ثانیه", 0, "هر دقیقه شصت ثانیه است.", "e17"], ["اثر", 1, "این اثر تاریخی است.", "e18"], ["ستاره", 0, "شب ستاره‌ها می‌درخشند.", "e19"], ["درس", 2, "امروز درس تازه داریم.", "e20"]]], ["ت ط", "تط", [["طلا", 0, "گوشواره از طلا است.", "e21"], ["طوطی", 0, "طوطی حرف می‌زند.", "e22"], ["خطر", 1, "آتش خطر دارد.", "e23"], ["طبیعت", 0, "طبیعت را پاک نگه داریم.", "e24"], ["طناب", 0, "با طناب بازی کردیم.", "e25"], ["تابستان", 0, "تابستان مدرسه تعطیل است.", "e26"], ["دفتر", 2, "در دفتر می‌نویسم.", "e27"], ["توپ", 0, "توپ در حیاط است.", "e28"]]], ["ح ه", "حه", [["حیاط", 0, "در حیاط بازی کردیم.", "e29"], ["حیوان", 0, "اسب حیوان مفیدی است.", "e30"], ["حلوا", 0, "مادربزرگ حلوا پخت.", "e31"], ["صبحانه", 2, "صبحانه خیلی مهم است.", "e32"], ["هوا", 0, "هوای امروز خوب است.", "e33"], ["شهر", 1, "شهر ما بزرگ است.", "e34"], ["بهار", 1, "در بهار گل‌ها باز می‌شوند.", "e35"], ["ماه", 2, "ماه در آسمان است.", "e36"]]], ["غ ق", "غق", [["قاشق", 0, "سوپ را با قاشق می‌خورم.", "e37"], ["قلم", 0, "با قلم می‌نویسم.", "e38"], ["قورباغه", 0, "قورباغه در برکه است.", "e39"], ["اتاق", 3, "اتاقم را مرتب کردم.", "e40"], ["باغ", 2, "در باغ سیب چیدیم.", "e41"], ["مرغ", 2, "مرغ تخم گذاشت.", "e42"], ["چراغ", 3, "چراغ را خاموش کن.", "e43"], ["غروب", 0, "غروب آسمان سرخ شد.", "e44"]]], ["ع ا ء", "عاء", [["علم", 0, "علم مانند چراغ است.", "e45"], ["عینک", 0, "پدربزرگ عینک می‌زند.", "e46"], ["ساعت", 2, "ساعت هشت است.", "e47"], ["جمعه", 2, "جمعه تعطیل است.", "e48"], ["تعطیل", 1, "فردا مدرسه تعطیل است.", "e49"], ["عسل", 0, "عسل شیرین است.", "e50"], ["انار", 0, "انار میوه‌ی پاییز است.", "e51"], ["مسئله", 2, "مسئله‌ی ریاضی را حل کردم.", "e52"]]], ["واوِ خوانده‌نشده", "واه", [["خواهر", 1, "خواهرم نقاشی می‌کشد.", "e53"], ["خواب", 1, "شب زود خواب رفتم.", "e54"], ["خواندن", 1, "خواندن کتاب شیرین است.", "e55"], ["خواهش", 1, "خواهش می‌کنم بفرمایید.", "e56"], ["استخوان", 4, "شیر برای استخوان خوب است.", "e57"], ["خواستم", 1, "از مادر آب خواستم.", "e58"]]]];

const gap=(w,i)=>w.slice(0,i)+'ـــ'+w.slice(i+1);
function spellMenu(){
 screen10('املا ✍️',`<div class="guide">${hero('idle',130)}</div><p class="hint">کدام حرف‌ها را تمرین کنیم؟</p><div class="list10">${SPELL.map((g,i)=>`<button data-g="${i}">${g[0]}</button>`).join('')}</div>`,map);
 $$('[data-g]').forEach(b=>b.onclick=()=>spellRound(+b.dataset.g));
}
function spellRound(g){
 const[name,letters,items]=SPELL[g],list=mix(items).slice(0,8);let i=0,right=0,player;
 const next=()=>{
  if(i>=list.length){party();sfx('win');screen10('آفرین!',`<div class="guide">${hero('happy',150)}</div><p class="hint">${fa(right)} از ${fa(list.length)} درست</p>`,spellMenu);return}
  const[w,p,s,v]=list[i],build=i%2==1,blank=s.split(w).join('ـــــ');
  const it={k:'spell',d:name,q:gap(w,p)+' ('+blank+')',a:w[p],w:[...letters].filter(c=>c!=w[p])};
  const play=(force)=>{if(P.mute&&force!==true)return;player&&player.pause();player=new Audio('voices/'+v+'.mp3');player.play().catch(()=>{})};
  const done=ok=>{record(it,ok,'املا');if(ok){right++;earn(10);sfx('ok')}else sfx('bad');
   app.querySelector('.play').insertAdjacentHTML('beforeend',`<div class="ans10 big10">${ok?'✅':'شکل درست:'} ${w}<br><small>${s}</small></div><button class="big" id="nx">فهمیدم</button>`);
   const n=document.getElementById('nx');n.onclick=()=>{player&&player.pause();i++;next()};n.scrollIntoView({block:'nearest'})};
  const head=fa(i+1)+' از '+fa(list.length);
  if(!build){
   screen10('حرف گمشده '+head,`<div class="sign"><div class="word">${gap(w,p)}</div></div><p class="ans10">${blank}</p><div class="opts">${mix([...letters]).map(c=>`<button>${c}</button>`).join('')}</div>`,spellMenu);
   $$('.opts button').forEach(b=>b.onclick=()=>{$$('.opts button').forEach(x=>{x.disabled=true;if(x.textContent==w[p])x.classList.add('ok')});const ok=b.textContent==w[p];if(!ok)b.classList.add('no');done(ok)});
  }else{
   screen10('دیکته‌ی جادویی '+head,`<div class="bar10"><button class="pill" id="hear">🔊 بشنو</button><button class="pill" id="peek">👀 یک لحظه ببین</button></div><p class="ans10">${blank}</p><div class="ans10 big10" id="built">&nbsp;</div><div class="tiles">${mix([...w,...mix([...letters].filter(c=>!w.includes(c))).slice(0,2)]).map(c=>`<button>${c}</button>`).join('')}</div><div class="bar10"><button class="pill" id="del">⌫ پاک کن</button><button class="pill" id="chk">✔ تمام</button></div>`,spellMenu);
   const stack=[],el=document.getElementById('built'),show=()=>el.textContent=stack.map(b=>b.textContent).join('')||'\u00a0';
   $$('.tiles button').forEach(b=>b.onclick=()=>{b.disabled=true;stack.push(b);show()});
   document.getElementById('del').onclick=()=>{const b=stack.pop();if(b)b.disabled=false;show()};
   document.getElementById('hear').onclick=()=>play(true);
   document.getElementById('peek').onclick=()=>{el.textContent=w;setTimeout(show,1500)};
   document.getElementById('chk').onclick=()=>{if(!stack.length)return;const ok=el.textContent==w;$$('.tiles button,#del,#chk,#peek').forEach(x=>x.disabled=true);done(ok)};
   play();
  }
 };next();
}
const map10=map;
map=function(){map10();if(subject=='فارسی'){const bar=app.querySelector('.bar10');bar.insertAdjacentHTML('beforeend','<button class="pill" id="sl">✍️ املا</button>');document.getElementById('sl').onclick=spellMenu}};

// همه‌ی نقاشی‌های بازی (کار دست خودمان، با SVG)
const INK='#14365c';
function hoopoe(mood,w){const sad=mood=='sad';
 return `<svg width="${w}" viewBox="0 0 140 140" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 ${typeof outfit=="function"?outfit("back"):""}
 <g fill="#f29a3f">${[-62,-36,-10,16,42].map(a=>`<g transform="rotate(${sad?a*.4-25:a} 70 46)"><path d="M70 46C58 32 60 14 70 4C80 14 82 32 70 46Z"/><circle cx="70" cy="10" r="5" fill="${INK}"/></g>`).join('')}</g>
 <path d="M42 108L14 128L46 126Z" fill="#14365c"/><path d="M58 124v12m-8 0h16M84 124v12m-8 0h16" fill="none"/>
 <ellipse cx="70" cy="96" rx="34" ry="32" fill="#f7ad55"/><ellipse cx="76" cy="106" rx="20" ry="20" fill="#fff0d4" stroke="none"/>
 <path d="M38 84C20 96 26 118 46 118C58 108 58 92 38 84Z" fill="#fffaf0"/><path d="M31 97L52 92M31 107L53 103" stroke-width="6"/>
 <circle cx="72" cy="58" r="27" fill="#f7ad55"/>
 <path d="M94 62Q120 66 134 ${sad?86:78}Q112 76 92 72Z" fill="#6b5a52"/>
 ${mood=='happy'?`<path d="M62 54q6-9 12 0M82 54q6-9 12 0" fill="none"/>`:`<circle cx="68" cy="53" r="7" fill="#fff"/><circle cx="87" cy="53" r="7" fill="#fff"/><circle cx="70" cy="54" r="3.5" fill="${INK}"/><circle cx="88" cy="54" r="3.5" fill="${INK}"/>`}
 <circle cx="60" cy="68" r="5" fill="#ff7f6e" stroke="none" opacity=".7"/>${typeof outfit=="function"?outfit():""}</svg>`}
const STAR=on=>`<svg viewBox="0 0 40 38"><path d="M20 2l5.4 11 12 1.700-8.700 8.500 2 12L20 29.500 9.300 35l2-12L2.600 14.700l12-1.700Z" fill="${on?'#ffc52e':'#d5d0c4'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const HEART=on=>`<svg viewBox="0 0 36 33"><path d="M18 30C-12 12 8-7 18 9C28-7 48 12 18 30Z" fill="${on?'#ff5a5f':'#0005'}" stroke="${INK}" stroke-width="3"/></svg>`;
const CHEST=`<svg width="210" viewBox="0 0 200 170" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M30 68L42 18Q100-4 158 18L170 68Z" fill="#a8612c"/><g fill="#ffc52e"><circle cx="62" cy="72" r="17"/><circle cx="96" cy="62" r="20"/><circle cx="134" cy="70" r="18"/><circle cx="112" cy="80" r="15"/><path d="M76 44l8-16 8 16-8 12Z" fill="#46d3e0"/><path d="M122 46l9-12 9 12-9 13Z" fill="#ff6b9a"/></g><rect x="26" y="76" width="148" height="82" rx="10" fill="#c07536"/><path d="M26 96h148M58 76v82M142 76v82" stroke="#ffc52e" stroke-width="9"/><rect x="84" y="86" width="32" height="34" rx="7" fill="#ffc52e"/><circle cx="100" cy="102" r="5" fill="${INK}"/></svg>`;
function palm(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M-4 0Q4-28-2-52L8-54Q15-26 7 0Z" fill="#a8703a"/><g fill="#35a85a"><path d="M3-53Q-20-74-40-52Q-18-58 3-50Z"/><path d="M3-53Q26-76 46-52Q24-58 3-50Z"/><path d="M3-52Q-8-86-30-80Q-10-72 2-50Z"/><path d="M3-52Q18-88 38-80Q18-72 5-50Z"/></g></g>`}
function worldMap(levels,stars,fa){
 const n=levels.length+1,gap=160,H=n*gap+40,pos=i=>[[280,200,110,200][i%4],90+i*gap];
 let s=`<svg viewBox="0 0 390 ${H}">`;
 for(let y=40;y<H;y+=90)for(const x of [(y*7)%300+10,(y*13)%280+60])s+=`<path class="wave" d="M${x} ${y}q9-9 18 0t18 0" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>`;
 s+=`<path d="M${levels.concat(0).map((_,i)=>pos(i).join(' ')).join(' L')}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="2 18" stroke-linecap="round"/>`;
 for(let i=0;i<n;i++){
  const [x,y]=pos(i),last=i==levels.length,open=last?levels.every((_,j)=>stars[j]):i==0||!!stars[i-1],now=open&&!stars[i];
  s+=`<g class="isle ${open?'':'lock'} ${now?'now':''}" data-i="${i}" role="button" transform="translate(${x} ${y})">
  <ellipse cy="50" rx="62" ry="14" fill="rgba(30,10,70,.28)"/><path d="M-66 16Q-44 58 0 62Q44 58 66 16Z" fill="#9a5f3c"/><ellipse cy="14" rx="66" ry="30" fill="#ffe3a3" stroke="${INK}" stroke-width="3"/><ellipse cy="7" rx="48" ry="20" fill="#56c46a" stroke="${INK}" stroke-width="2.5"/>${palm(i%2?40:-40,10,.8)}
  <g class="flag"><circle cy="-8" r="29" fill="${last?'#ff6b57':'#ffc52e'}" stroke="${INK}" stroke-width="4"/><text y="3" text-anchor="middle" font-size="30" font-weight="bold" fill="${INK}">${last?'🏆':open?fa(i+1):'🔒'}</text></g>
  <rect x="-62" y="26" width="124" height="25" rx="12" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/><text y="44" text-anchor="middle" font-size="15" font-weight="bold" fill="${INK}" direction="rtl">${last?'گنج':(typeof TOPIC!='undefined'&&TOPIC[levels[i][0].b])?TOPIC[levels[i][0].b][levels[i][0].d]:(levels[i][0].d=='۰'?'':(levels[i][0].b=='ریاضی'?'فصل ':'درس ')+levels[i][0].d+' ')+({syn:'مترادف',ant:'متضاد',fam:'هم‌خانواده',quiz:''})[levels[i][0].k]}</text>
  ${stars[i]?[0,1,2].map(k=>`<g transform="translate(${-33+k*23} -62) scale(.55)">${STAR(k<stars[i]).replace('<svg viewBox="0 0 40 38">','').replace('</svg>','')}</g>`).join(''):''}</g>`;
 }
 return s+'</svg>';
}

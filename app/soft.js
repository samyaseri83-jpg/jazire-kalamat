// ورژن ۷: ظاهر نیمه‌سه‌بعدی برای همه‌ی نقاشی‌ها
const NS='http://www.w3.org/2000/svg';
const defsBox=document.createElementNS(NS,'svg');
defsBox.setAttribute('width','0');defsBox.setAttribute('height','0');defsBox.setAttribute('aria-hidden','true');defsBox.style.position='absolute';
document.body.appendChild(defsBox);
const made=new Set();
function radial(id,a,b,c,cx,cy){if(made.has(id))return;made.add(id);const g=document.createElementNS(NS,'radialGradient');
 g.id=id;g.setAttribute('cx',cx||.35);g.setAttribute('cy',cy||.28);g.setAttribute('r',.85);
 [a,b,c].forEach((col,i)=>{const s=document.createElementNS(NS,'stop');s.setAttribute('offset',[0,.55,1][i]);s.setAttribute('stop-color',col);g.appendChild(s)});defsBox.appendChild(g)}
function mixc(hex,to,t){return '#'+[0,2,4].map(i=>{const v=parseInt(hex.substr(i,2),16),w=parseInt(to.substr(i,2),16);return Math.round(v+(w-v)*t).toString(16).padStart(2,'0')}).join('')}
function shade(el){
 const f=el.getAttribute('fill');
 if(f&&/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(f)&&el.tagName!='text'){
  let h=f.slice(1).toLowerCase();if(h.length==3)h=h.replace(/./g,'$&$&');
  radial('s-'+h,mixc(h,'ffffff',.55),'#'+h,mixc(h,'2a0f4a',.38));el.setAttribute('fill',`url(#s-${h})`)}
 if(el.getAttribute('stroke')=='#14365c'){el.setAttribute('stroke','#5a3566');
  const w=+el.getAttribute('stroke-width');if(w>=2.5)el.setAttribute('stroke-width',w*.6)}
}
function shadeAll(n){if(n.nodeType!=1||n==defsBox||!(n instanceof SVGElement||n.querySelector('svg')))return;if(n instanceof SVGElement)shade(n);n.querySelectorAll('svg,svg *').forEach(shade)}
new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(shadeAll))).observe(document.body,{childList:true,subtree:true});
// یونیکورن تازه
[['white','#ffffff','#eef0ff','#a9a6d8'],['pink','#ffffff','#ffd3ea','#d77fc0'],['purple','#fbf7ff','#d9c2ff','#8a68c8']].forEach(([k,a,b,c])=>radial('u-'+k,a,b,c));
radial('u-muz','#ffffff','#ffe3f0','#e593bd');radial('u-horn','#fffbe0','#ffd23f','#d98200');radial('u-eye','#8b6bff','#35207a','#120a33',.5,.75);
const MANE=[['#ff6f9c','#b81f5c'],['#ffa24a','#c25a00'],['#ffdc45','#c79000'],['#55dd9a','#14855a'],['#49bfff','#1565b5'],['#a883ff','#5a32b0']];
MANE.forEach(([a,b],i)=>radial('u-m'+i,'#ffffff',a,b));
function unicorn(mood,w){
 const c=`url(#u-${P.color||'white'})`,sad=mood=='sad',happy=mood=='happy';
 const lock=([x,y,r],n)=>`<path class="hair" style="animation-delay:${n*.12}s" d="M${x} ${y-r}C${x+r*1.3} ${y-r} ${x+r*1.2} ${y+r} ${x} ${y+r*1.3}C${x-r*.2} ${y+r*2} ${x-r*1.3} ${y+r*1.9} ${x-r*1.7} ${y+r*1.1}C${x-r*.8} ${y+r*1.1} ${x-r*.9} ${y+r*.5} ${x-r} ${y}C${x-r} ${y-r*.7} ${x-r*.6} ${y-r} ${x} ${y-r}Z" fill="url(#u-m${n})"/>`;
 const mane=[[150,88,27],[126,108,27],[110,136,26],[102,167,24],[100,198,21],[103,226,17]].map(lock).join('');
 const tail=MANE.map((_,n)=>`<path d="M108 ${262+n*3}C${40-n*4} ${222+n*14} ${14+n*9} ${292+n*4} ${52+n*10} ${338-n*3}C${46+n*9} 300 ${70+n*5} ${272+n*4} 116 ${280+n*3}Z" fill="url(#u-m${n})"/>`).join('');
 const leg=(x,f,h)=>`<path d="M${x} 275q-4 ${h*.6} 2 ${h}h30q6-${h*.4} 2-${h}Z" fill="${f}"/><path d="M${x+1} ${269+h}h31l3 14q-18 8-37 0Z" fill="url(#u-horn)"/>`;
 const eye=(x,y,rx,ry)=>happy?`<path d="M${x-rx} ${y+4}Q${x} ${y-ry} ${x+rx} ${y+4}" fill="none" stroke="#3b1647" stroke-width="7" stroke-linecap="round"/>`
  :`<g class="eye"><ellipse cx="${x}" cy="${y}" rx="${rx+3}" ry="${ry+3}" fill="#fff"/><ellipse cx="${x+2}" cy="${y+1}" rx="${rx}" ry="${ry}" fill="url(#u-eye)"/><circle cx="${x+rx*.4}" cy="${y-ry*.42}" r="${rx*.42}" fill="#ffffff"/><circle cx="${x-rx*.35}" cy="${y+ry*.4}" r="${rx*.2}" fill="#ffffff"/><path d="M${x-rx-6} ${y-ry*.45}Q${x} ${y-ry-13} ${x+rx+5} ${y-ry*.45}" fill="none" stroke="#3b1647" stroke-width="6" stroke-linecap="round"/></g>`;
 return `<svg width="${w}" viewBox="0 -55 345 420">
 <ellipse cx="170" cy="348" rx="95" ry="14" fill="rgba(40,10,70,.22)"/>
 <g transform="translate(18 49) scale(2.2)">${outfit('back')}</g><g class="tail">${tail}</g>${leg(128,c,52)}${leg(214,c,52)}<ellipse cx="172" cy="260" rx="78" ry="58" fill="${c}"/>${leg(108,c,60)}${leg(190,c,60)}
 <g class="head"><path d="M150 100L138 38l56 40Z" fill="${c}"/><path d="M153 87l-7-33 30 24Z" fill="url(#u-m0)"/>
 <path d="M188 86L218 4l20 88Z" fill="url(#u-horn)"/><path d="M199 67l33-6M205 48l23-5M211 30l13-3" stroke="#c77a00" stroke-width="4" stroke-linecap="round"/>
 <circle cx="194" cy="152" r="86" fill="${c}"/><ellipse cx="262" cy="190" rx="54" ry="42" fill="url(#u-muz)"/><ellipse cx="292" cy="178" rx="5" ry="8" fill="rgb(184,87,143)"/>
 <path d="${sad?'M250 218q22-16 44-2':'M250 208q22 18 44-2'}" fill="none" stroke="#8f2f66" stroke-width="5" stroke-linecap="round"/>
 ${eye(196,142,20,27)}${eye(253,136,13,22)}<ellipse cx="190" cy="193" rx="19" ry="11" fill="rgba(255,95,149,.45)"/>${mane}
 <g transform="translate(-38.5 -36) scale(3.185)">${outfit('head')}</g></g><g transform="translate(18 49) scale(2.2)">${outfit('body')}</g></svg>`}
// ابر، خورشید و تپه‌های پس‌زمینه
document.body.insertAdjacentHTML('afterbegin',`<div id="sky" aria-hidden="true"><i class="sun"></i><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i>
<svg viewBox="0 0 400 140" preserveAspectRatio="none"><path d="M0 80Q70 20 150 70T300 60T400 50V140H0Z" fill="#8d6cc0"/><path d="M0 105Q90 60 190 100T400 90V140H0Z" fill="#4f9fc4"/><path d="M0 122Q100 100 200 122T400 115V140H0Z" fill="#2b79a8"/></svg></div>`);
shadeAll(document.body);

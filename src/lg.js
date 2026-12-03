/* ---------- AI logo ideas: one quick call returns 3 tiny design specs, drawn on the device ---------- */
const LGIC={
  ball:'<circle cx="50" cy="56" r="17" fill="#fff" stroke="#111" stroke-width="2.5"/><path d="M50 47l7 5-3 8h-8l-3-8z" fill="#111"/>',
  star:'<path d="M50 36l5.9 12 13.1 1.9-9.5 9.3 2.2 13.1L50 66.1l-11.7 6.2 2.2-13.1-9.5-9.3 13.1-1.9z" fill="var(--a)"/>',
  crown:'<path d="M31 66l-3-22 11 9 11-15 11 15 11-9-3 22z" fill="var(--a)" stroke="#111" stroke-width="2"/>',
  bolt:'<path d="M55 34L36 60h12l-4 20 20-28H52z" fill="var(--a)" stroke="#111" stroke-width="2"/>',
  padi:'<path d="M50 78V42M50 50c-7-2-10-8-10-12 6 1 10 6 10 12zm0 8c7-2 10-8 10-12-6 1-10 6-10 12zm0 8c-7-2-10-8-10-12 6 1 10 6 10 12z" fill="var(--a)" stroke="var(--a)" stroke-width="2.5"/>',
  mountain:'<path d="M26 74l16-26 9 13 7-10 16 23z" fill="var(--a)" stroke="#111" stroke-width="2"/>',
  wave:'<path d="M26 58c6-6 12-6 18 0s12 6 18 0 12-6 12-6M26 68c6-6 12-6 18 0s12 6 18 0 12-6 12-6" fill="none" stroke="var(--a)" stroke-width="5" stroke-linecap="round"/>',
  tiger:'<path d="M34 46l6-8 5 7h10l5-7 6 8v14c0 10-8 16-16 16s-16-6-16-16z" fill="var(--a)" stroke="#111" stroke-width="2"/><path d="M42 56h4M54 56h4M46 66h8" stroke="#111" stroke-width="3"/>',
  eagle:'<path d="M50 44l-6 6-18-6 12 14-6 4 14 2 4 12 4-12 14-2-6-4 12-14-18 6z" fill="var(--a)" stroke="#111" stroke-width="1.6"/>',
  none:''};
const LGSH=['M50 4L94 16V50C94 80 74 98 50 110C26 98 6 80 6 50V16Z','M10 6H90V60C90 88 70 102 50 110C30 102 10 88 10 60Z','M50 4C76 4 96 26 96 56S76 108 50 108 4 86 4 56 24 4 50 4Z','M50 4L96 30V82L50 108L4 82V30Z'];
const LGPT=['','<path d="M50 0H100V115H50Z" fill="var(--b)"/>','<rect y="40" width="100" height="26" fill="var(--b)"/>','<path d="M16 0h12v115H16zM44 0h12v115H44zM72 0h12v115H72z" fill="var(--b)"/>','<path d="M0 74L100 18V44L0 100Z" fill="var(--b)"/>','<path d="M0 0H100V34H0Z" fill="var(--b)"/>'];
function lgSVG(s){const hx=v=>/^#[0-9a-f]{6}$/i.test(v||'')?v:null;const c=(s.c||[]).map(hx);const m=c[0]||'#0f7a3a',b=c[1]||'#f5c400',a=c[2]||'#ffffff';
  const sh=LGSH[(+s.sh|0)%LGSH.length],pt=LGPT[(+s.pt|0)%LGPT.length],ic=LGIC[s.ic]!=null?LGIC[s.ic]:LGIC.ball,tx=String(s.tx||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase().slice(0,3);
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 115" width="200" height="230" style="--a:${a};--b:${b}"><defs><clipPath id="k"><path d="${sh}"/></clipPath></defs><g clip-path="url(#k)"><rect width="100" height="115" fill="${m}"/>${pt}</g>${ic.replace(/var\(--a\)/g,a)}${tx?`<text x="50" y="${ic?98:70}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${tx.length>2?17:20}" fill="#fff" stroke="#111" stroke-width="3" paint-order="stroke">${tx}</text>`:''}<path d="${sh}" fill="none" stroke="#111" stroke-width="3"/></svg>`.replace(/var\(--b\)/g,b)}
const lgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(lgSVG(s));
async function lgIdeas(name,short,cols){const p=`Football club "${name}"${short?` (${short})`:''}, Kedah, Malaysia${cols?`, colours ${cols}`:''}. 3 badge ideas. JSON array only:[{"sh":0-3,"pt":0-5,"ic":"ball|star|crown|bolt|padi|mountain|wave|tiger|eagle|none","c":["#main","#second","#icon"],"tx":"≤3 letters"}]`;
  const r=await SAMPLE.json(p,{modelTier:'quick'});return(Array.isArray(r)?r:Array.isArray(r&&r.ideas)?r.ideas:[]).filter(x=>x&&typeof x==='object').slice(0,3)}
function lgAiBind(state){const btn=$('lg_btn');if(!btn||!SAMPLE||$('lg_ai'))return;
  const ai=document.createElement('button');ai.type='button';ai.className='btn sm';ai.id='lg_ai';ai.textContent='AI ideas';btn.after(ai);
  const box=document.createElement('div');box.id='lg_aibox';box.className='lg-ai';ai.closest('.fld').appendChild(box);
  ai.onclick=async()=>{if(!admin()&&!isTop()){payModal();return}
    const f=ai.closest('form'),nm=(f&&[...f.querySelectorAll('input[type=text],input:not([type])')].find(i=>i.value.trim())||{}).value||'My club';
    const sh=(f&&f.querySelector('[id$=short],[id$=_s]')||{}).value||'',cols=f?[...f.querySelectorAll('input[type=color]')].map(i=>i.value).join(' '):'';
    ai.disabled=true;box.innerHTML='<span class="mute">Designing 3 ideas…</span>';
    try{const L=await lgIdeas(nm.trim(),sh.trim(),cols);if(!L.length)throw{code:'empty'};
      box.innerHTML=`<p class="mute" style="margin:6px 0">Tap one to use it.</p><div class="lg-ai-row">${L.map((s,i)=>`<button type="button" data-lgi="${i}" aria-label="Logo idea ${i+1}"><img src="${lgURL(s)}" width="64" height="74" alt=""></button>`).join('')}</div>`;
      box.querySelectorAll('[data-lgi]').forEach(b=>b.onclick=async()=>{try{state.logo=await drawLogo(lgURL(L[+b.dataset.lgi]));$('lg_prev').innerHTML=`<img class="bdg logo" src="${state.logo}" width="48" height="55" alt="">`;box.querySelectorAll('[data-lgi]').forEach(x=>x.classList.toggle('on',x===b))}catch(e){toast('Could not use that design.')}})}
    catch(e){box.innerHTML=`<span class="err">${e&&e.code==='rate_limited'?'Too many tries. Wait a minute and try again.':e&&e.code==='not_granted'?'Allow the app to use Claude to get ideas.':'No ideas this time. Try again.'}</span>`}
    ai.disabled=false;ai.textContent='More ideas'}}
{const _bl=bindLogo;bindLogo=function(st){_bl(st);try{lgAiBind(st)}catch(e){}}}
(()=>{const st=document.createElement('style');st.textContent='.lg-ai-row{display:flex;gap:8px;flex-wrap:wrap}.lg-ai-row button{padding:4px;background:var(--p2,#262a33);border:2px solid transparent;border-radius:6px;min-height:0}.lg-ai-row button.on{border-color:var(--c2,#f5c400)}';document.head.appendChild(st)})();

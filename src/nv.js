/* ---------- Phone header and slide-in menu (Real Betis style) ---------- */
function nvLum(h){const m=String(h||'').replace('#','');if(!/^[0-9a-f]{6}$/i.test(m))return 0;const n=[0,2,4].map(i=>parseInt(m.substr(i,2),16)/255);return .2126*n[0]+.7152*n[1]+.0722*n[2]}
function nvClose(){const d=document.getElementById('nvdrawer');if(!d)return;d.classList.remove('open');setTimeout(()=>{if(!d.classList.contains('open'))d.hidden=true},220)}
function nvOpen(){let d=document.getElementById('nvdrawer');if(!d){d=document.createElement('div');d.id='nvdrawer';d.hidden=true;document.body.appendChild(d)}
  const hd=admin()||!isTop()?us():fanTeam(),c1=getComputedStyle(document.documentElement).getPropertyValue('--c1').trim()||'#0b7a3b',c2=getComputedStyle(document.documentElement).getPropertyValue('--c2').trim()||'#f2d31b';
  const L=pagesNow();
  d.innerHTML=`<div class="nvpanel" role="dialog" aria-label="Menu"><div class="nvtop" style="background:${esc(c1)};color:${nvLum(c1)>.6?'#111':'#fff'}"><span class="nvav">${badge(hd,44)}</span><b>${esc(hd.name)}</b><button class="nvx" data-nvclose aria-label="Close menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <nav class="nvlist">${L.map(([k,l])=>`<button data-nvgo="${k}" class="${page===k?'on':''}" ${page===k?`style="--nvon:${esc(c2)};--nvont:${nvLum(c2)>.55?'#1a1a1a':'#fff'}"`:''}><span class="nvi" style="color:${esc(page===k?(nvLum(c2)>.55?'#1a1a1a':'#fff'):(nvLum(c1)>.7?'#333':c1))}">${ico(k)}</span><span>${esc(l)}</span></button>`).join('')}${canAdmin?`<button class="nvrole" data-nvrole>${asFan?'Switch to admin view':'View as fan'}</button>`:''}${typeof KC_WEB!=='undefined'&&KC_WEB?(myId?`<button class="nvrole nvout" data-kcout>Sign out</button>`:`<button class="nvrole" data-kcmode="in">Log in</button>`):''}</nav></div><div class="nvshade" data-nvclose></div>`;
  d.hidden=false;requestAnimationFrame(()=>d.classList.add('open'))}
function nvSheen(h){const lg=h.querySelector('.tclub>img,.tclub>svg');if(!lg||lg.parentNode.classList.contains('nvlg'))return;
  let src;try{src=lg.tagName==='IMG'?lg.src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(lg))}catch(e){return}
  const w=document.createElement('span');w.className='nvlg';lg.parentNode.insertBefore(w,lg);w.appendChild(lg);const sh=document.createElement('i');sh.className='nvsheen';sh.setAttribute('aria-hidden','true');const u=`url("${src.replace(/"/g,'%22')}")`;sh.style.webkitMaskImage=u;sh.style.maskImage=u;w.appendChild(sh)}
function nvHead(){const h=document.querySelector('header.top');if(h)nvSheen(h);if(!h||h.querySelector('[data-nvopen]'))return;
  h.insertAdjacentHTML('afterbegin','<button class="nvburger" data-nvopen aria-label="Open menu"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>');
  const c1=getComputedStyle(document.documentElement).getPropertyValue('--c1').trim();h.querySelector('.nvburger').style.color=nvLum(c1)>.6?'#111':'#fff'}
const _nvRender=render;render=function(){_nvRender.apply(this,arguments);nvHead();nvMini()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-nvopen],[data-nvclose],[data-nvgo],[data-nvrole]');if(!b)return;e.stopPropagation();
  if(b.dataset.nvrole!==undefined){asFan=!asFan;selSlot=null;nvClose();render();toast(asFan?'Showing what fans see':'Admin controls on');return}
  if(b.dataset.nvopen!==undefined){nvOpen();return}
  if(b.dataset.nvgo){closeModal();page=b.dataset.nvgo;nvClose();render();const m=$('main');if(m)m.scrollTop=0;window.scrollTo&&window.scrollTo(0,0);return}
  nvClose()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')nvClose()});
function nvMini(){const h=document.querySelector('header.top');if(!h)return;const m=document.getElementById('main');const y=Math.max(m?m.scrollTop:0,window.scrollY||0);h.classList.toggle('nvmini',y>8)}
document.addEventListener('scroll',nvMini,{capture:true,passive:true});
(()=>{const st=document.createElement('style');st.textContent=`.nvburger{display:none}
.nvlg{position:relative;display:inline-block;line-height:0;flex:none}
.nvsheen{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;background:radial-gradient(ellipse 42% 30% at 50% 48%,rgba(0,0,0,.10),transparent 70%),linear-gradient(105deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.05) 38%,rgba(255,255,255,0) 55%,rgba(0,0,0,.07) 100%)}
#nvdrawer{position:fixed;inset:0;z-index:90;display:flex}
#nvdrawer[hidden]{display:none}
.nvpanel{width:min(82vw,360px);height:100%;background:#fff;color:#1d1d1d;display:flex;flex-direction:column;overflow-y:auto;transform:translateX(-100%);transition:transform .22s ease;box-shadow:4px 0 24px rgba(0,0,0,.35)}
.nvshade{flex:1;background:rgba(0,0,0,.5);opacity:0;transition:opacity .22s}
#nvdrawer.open .nvpanel{transform:none}#nvdrawer.open .nvshade{opacity:1}
.nvtop{display:flex;align-items:center;gap:14px;padding:22px 16px;min-height:104px}
.nvav{flex:none;width:64px;height:64px;border-radius:50%;background:#fff;border:3px solid currentColor;display:flex;align-items:center;justify-content:center;overflow:hidden}
.nvtop b{flex:1;min-width:0;font:500 19px/1.1 'Barlow Semi Condensed',Barlow,sans-serif;text-transform:uppercase;letter-spacing:.02em;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.nvx{flex:none;background:none;border:0;color:inherit;padding:6px;min-height:0}
.nvlist{display:flex;flex-direction:column;padding:12px 0 24px}
.nvlist button{display:flex;align-items:center;gap:18px;width:100%;min-height:48px;padding:0 18px;background:none;border:0;border-radius:0;color:#2b2b2b;font:500 17px 'Barlow Semi Condensed',Barlow,sans-serif;text-transform:uppercase;letter-spacing:.02em;text-align:left;position:relative}
.nvlist button.on{background:var(--nvon);color:var(--nvont);margin-left:12px;width:calc(100% - 12px)}
.nvlist button.on::before{content:'';position:absolute;left:-12px;top:0;bottom:0;width:7px;background:var(--nvon)}
.nvlist button.nvrole{margin:14px 18px 0;width:calc(100% - 36px);min-height:44px;justify-content:center;border:1px solid #cfcfcf;border-radius:6px;font-size:15px;color:#444}
.nvlist button.nvout{color:#c62828;border-color:#e5b3b3;margin-top:8px}
.siderole{margin-top:auto!important;font-size:12px!important;opacity:.75}
.nvi{flex:none;width:34px;height:34px;display:flex;align-items:center;justify-content:center}
.nvi svg{width:24px;height:24px}
@media(prefers-reduced-motion:reduce){.nvpanel,.nvshade,header.top .tclub,header.top .tclub svg,header.top .tclub img{transition:none!important}}
@media(max-width:760px){
 #app{grid-template-rows:62px minmax(0,1fr)!important}
 .side{display:none!important}
 header.top{position:relative;justify-content:flex-end;height:62px;background:var(--c1)!important;border-bottom:0!important;box-shadow:0 2px 8px rgba(0,0,0,.35);padding:0 10px!important}
 .nvburger{display:flex;align-items:center;justify-content:center;position:absolute;left:6px;top:50%;transform:translateY(-50%);width:48px;height:48px;background:none;border:0;color:#fff;padding:0;min-height:0;z-index:2}
 header.top{overflow:visible!important;z-index:20}
 header.top .tclub{position:absolute;left:50%;top:10px;transform:translateX(-50%);overflow:visible;z-index:3}
 header.top .tclub>div{display:none}
 header.top .tclub svg,header.top .tclub img{width:86px!important;height:86px!important;max-width:none;transition:width .2s ease,height .2s ease}
 header.top .tclub{transition:top .2s ease}
 header.top.nvmini .tclub{top:9px}
 header.top.nvmini .tclub svg,header.top.nvmini .tclub img{width:44px!important;height:44px!important}
 header.top .row{position:relative;z-index:2}
 main .ph{padding-top:50px!important}
 main>.banner{padding-top:42px!important}
 main:has(>.banner) .ph{padding-top:14px!important}
 header.top .rolebtn{max-width:30vw;min-height:32px;padding:0 10px;font-size:12px}
}`;document.head.appendChild(st)})();

/* pull down to refresh (website only: the page scrolls inside the app, so the browser's own pull-to-refresh can't fire) */
(()=>{if(typeof KC_WEB==='undefined'||!KC_WEB)return;let y0=null,dy=0,el=null;const TH=80;
  const ind=()=>{if(!el){el=document.createElement('div');el.id='ptr';el.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/></svg>';document.body.appendChild(el)}return el};
  document.addEventListener('touchstart',e=>{const m=e.target.closest&&e.target.closest('main');if(!m||m.scrollTop>0||document.getElementById('modal')?.classList.contains('open')||document.querySelector('#nvdrawer.open')){y0=null;return}y0=e.touches[0].clientY;dy=0},{passive:true});
  document.addEventListener('touchmove',e=>{if(y0==null)return;const m=document.getElementById('main');if(m&&m.scrollTop>0){y0=null;return}dy=Math.max(0,e.touches[0].clientY-y0);if(dy<6)return;const i=ind(),p=Math.min(dy,TH*1.6);i.style.opacity=Math.min(1,dy/TH);i.style.transform=`translate(-50%,${p*.6}px) rotate(${p*3}deg)`;i.classList.toggle('go',dy>=TH)},{passive:true});
  document.addEventListener('touchend',()=>{if(y0==null)return;y0=null;const i=el;if(!i)return;if(dy>=TH){i.classList.add('spin');i.style.transform='translate(-50%,50px)';setTimeout(()=>location.reload(),250)}else{i.style.opacity=0;i.style.transform='translate(-50%,0)'}dy=0},{passive:true});
  const st=document.createElement('style');st.textContent=`#ptr{position:fixed;left:50%;top:70px;z-index:60;width:40px;height:40px;border-radius:50%;background:#fff;color:#0b7a3b;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(0,0,0,.35);opacity:0;transform:translate(-50%,0);pointer-events:none;transition:opacity .15s}#ptr.go{color:var(--c1,#0b7a3b)}#ptr.spin svg{animation:ptrspin .7s linear infinite}@keyframes ptrspin{to{transform:rotate(360deg)}}`;document.head.appendChild(st)})();
document.addEventListener('click',e=>{const b=e.target.closest('[data-kcout]');if(!b)return;nvClose();setTimeout(()=>{try{toast('Signed out')}catch(x){}location.reload()},900)});

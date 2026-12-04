/* ---------- Home: sports-site front page ---------- */
let HMI=0,HMT=null,HMC=null;const PIMG={},PIMGL={};
const hmPosts=()=>(D.posts||[]).slice().sort((a,b)=>b.at.localeCompare(a.at));
function hmImg(id){if(id in PIMG)return PIMG[id];if(PIMGL[id])return null;PIMGL[id]=1;
  if(mode==='online'&&db){db.doc('club/pi_'+id).get().then(s=>{PIMG[id]=s.exists&&okLogo((s.data()||{}).src)?s.data().src:'';if(PIMG[id]&&page==='home')hmPaint()}).catch(()=>{PIMG[id]=''})}
  else{try{PIMG[id]=localStorage.getItem('kc_pi_'+id)||''}catch(e){PIMG[id]=''}}return PIMG[id]||null}
function hmPaint(){const m=$('main');if(!m||page!=='home')return;const st=m.scrollTop;m.innerHTML=(mode==='local'?m.querySelector('.banner')?.outerHTML||'':'')+VIEWS.home();m.scrollTop=st;hmStart()}
const hmWhen=f=>{if(!f.date)return'Date to be set';const t=f.time?new Date(f.date+'T'+f.time):null;return fmtD(f.date,{weekday:'short',day:'numeric',month:'short',year:'numeric'})+(t&&!isNaN(t)?' · '+t.toLocaleTimeString('en-GB',{hour:'numeric',minute:'2-digit',hour12:true}).toUpperCase():'')};
const hmTs=f=>{if(!f.date)return null;const t=new Date(f.date+'T'+(f.time||'20:00'));return isNaN(t)?null:t.getTime()};
const hmSide=f=>{const o=opp(f),u=us();return f.ha==='A'?{h:o,a:u,hs:f.ga,as:f.gf}:{h:u,a:o,hs:f.gf,as:f.ga}};
function hmView(){const u=us(),ps=hmPosts(),A=(typeof cmAll==='function')?cmAll():null,up=upcoming(),pl=played().slice().reverse(),st=pstats(),adm=admin();
  /* hero */
  let sl=ps.slice(0,4).map(p=>({id:p.id,label:p.type==='ann'?'Announcement':'Club news',title:p.title,text:p.body||'',img:hmImg(p.id),post:p.id}));
  if(!sl.length)sl=[{label:'Welcome',title:D.name,text:adm?'Post news with New post. It shows here as a big story with a photo.':'News from the club appears here.',img:null}];
  if(HMI>=sl.length)HMI=0;
  const hero=`<section class="hm-hero" data-hmhero>${sl.map((s,i)=>`<article class="hm-slide${i===HMI?' on':''}" style="--kc:${hex(u.c1)}">${s.img?`<div class="hm-bg" style="background-image:url(${s.img})"></div>`:`<div class="hm-mark">${badge(u,300)}</div>`}
    <div class="hm-in"><span class="hm-label">${esc(s.label)}</span><h2 class="hm-title">${esc(s.title)}</h2>${s.text?`<p class="hm-text">${esc(s.text.length>160?s.text.slice(0,157)+'…':s.text)}</p>`:''}
    <div class="hm-row">${s.post?`<button class="hm-btn" data-hmpost="${esc(s.post)}">Read</button>`:adm?'<button class="hm-btn" data-newpost>New post</button>':''}${adm&&s.post?`<button class="hm-btn ghost" data-hmimg="${esc(s.post)}">${s.img?'Change photo':'Add photo'}</button>`:''}</div></div></article>`).join('')}
    ${sl.length>1?`<div class="hm-tabs">${sl.map((s,i)=>`<button data-hmslide="${i}" class="${i===HMI?'on':''}"><span class="hm-tl">${esc(s.label)}</span><span class="hm-tt">${esc(s.title)}</span><i></i></button>`).join('')}</div>`:''}</section>`;
  /* next match */
  const n=up[0];let next='';
  if(n){const s=hmSide(n),ts=hmTs(n),live=ts&&ts<=Date.now();
    next=`<section class="hm-next"><div class="hm-nh"><span class="hm-label">Next match</span><span class="hm-meta">${esc(n.comp)}${n.venue?' · '+esc(n.venue):''}</span></div>
    <div class="hm-vs"><div class="hm-team">${badge(s.h,64)}<b>${esc(s.h.name)}</b></div><div class="hm-mid"><div class="hm-when">${hmWhen(n)}</div>
    ${ts&&!live?`<div class="hm-count" data-hmcount="${ts}">${['Days','Hrs','Mins','Secs'].map((l,i)=>`<span><b data-u="${i}">0</b>${l}</span>`).join('')}</div>`:live?'<div class="hm-live">Match day</div>':'<div class="hm-vst">VS</div>'}</div>
    <div class="hm-team">${badge(s.a,64)}<b>${esc(s.a.name)}</b></div></div>
    <div class="hm-acts"><button class="hm-btn" data-hmgo="fixtures">Match centre</button>${canEditL()?`<button class="hm-btn ghost" data-editfx="${esc(n.id)}">Enter result</button>`:''}</div></section>`}
  else if(canEditL())next=`<section class="hm-next"><div class="hm-nh"><span class="hm-label">Next match</span></div><p class="hm-empty">No upcoming match yet.</p><div class="hm-acts"><button class="hm-btn" data-addfx>Add match</button></div></section>`;
  /* fixtures & results */
  const form=pl.slice(0,5).map(res);
  const fxCard=f=>{const s=hmSide(f),r=f.done?res(f):'';return`<div class="hm-fx${f.done?' done':''}" data-hmgo="fixtures"><div class="hm-fxm"><span>${esc(f.comp)} · ${f.date?fmtD(f.date,{day:'numeric',month:'short'}):'TBC'}</span>${r?rchip(r):''}</div>
    <div class="hm-fxr">${badge(s.h,24)}<span>${esc(s.h.name)}</span>${f.done?`<b>${s.hs}</b>`:''}</div><div class="hm-fxr">${badge(s.a,24)}<span>${esc(s.a.name)}</span>${f.done?`<b>${s.as}</b>`:''}</div>
    ${f.done&&(f.scorers||[]).length?`<div class="hm-fxs">⚽ ${scorerText(f)}</div>`:!f.done?`<div class="hm-fxs">${esc(f.time||'Upcoming')}</div>`:''}</div>`};
  const strip=[...up.slice(1,3),...pl.slice(0,6)];
  const fx=strip.length?`<section class="hm-sec"><div class="hm-h"><h2>Fixtures &amp; results</h2><div class="hm-hr">${form.length?`<span class="hm-form">${form.map(rchip).join('')}</span>`:''}<button class="hm-more" data-hmgo="fixtures">All fixtures</button></div></div><div class="hm-strip">${strip.map(fxCard).join('')}</div></section>`:'';
  /* players */
  const top=D.players.map(p=>[p,st[p.id]||{apps:0,gl:0,as:0}]).sort((a,b)=>b[1].gl-a[1].gl||b[1].apps-a[1].apps||(a[0].num||99)-(b[0].num||99)).slice(0,4);
  const pls=top.length?`<section class="hm-sec"><div class="hm-h"><h2>Featured players</h2><button class="hm-more" data-go="squad">Full squad</button></div><div class="hm-players">${top.map(([p,s])=>`<div class="hm-player" data-p="${esc(p.id)}" style="--kc:${hex(u.c1)}"><span class="hm-num">${p.num??''}</span><span class="hm-pb">${badge(u,40)}</span><span class="hm-pi"><span class="hm-label">${esc(POSN[p.pos]||p.pos||'')}</span><b class="hm-pn">${esc(p.name)}</b><span class="hm-ps">${s.gl} goal${s.gl===1?'':'s'} · ${s.apps} app${s.apps===1?'':'s'}</span></span></div>`).join('')}</div></section>`:'';
  /* stories */
  const rest=ps.slice(sl[0].post?sl.length:0,(sl[0].post?sl.length:0)+6);
  const stories=rest.length||adm?`<section class="hm-sec"><div class="hm-h"><h2>Latest stories</h2><div class="hm-hr">${adm?'<button class="hm-more" data-newpost>New post</button>':''}${ps.length?`<button class="hm-more" data-hmgo="news">View all</button>`:''}</div></div>${rest.length?`<div class="hm-grid">${rest.map(p=>{const im=hmImg(p.id);return`<article class="hm-card" data-hmpost="${esc(p.id)}"><div class="hm-img">${im?`<img src="${im}" alt="">`:`<span class="hm-noimg">${badge(u,60)}</span>`}</div><div class="hm-cb"><div class="hm-cm"><span class="hm-label">${p.type==='ann'?'Announcement':'Club news'}</span><span>${postWhen(p.at)}</span></div><h3>${esc(p.title)}</h3><span class="hm-read">Read</span></div></article>`}).join('')}</div>`:`<p class="hm-empty">${ps.length?'Older stories will show here.':'No stories yet. Use New post.'}</p>`}</section>`:'';
  /* community + membership */
  const cm=A?`<section class="hm-band hm-comm"><div><span class="hm-label">Community</span><h2>Your team. Your league.</h2><p>Register your amateur club, pick your players, and run leagues, cups and World Cup-style tournaments with fixtures made for you.</p><button class="hm-btn" data-go="comm">Join the Community</button></div>
    <div class="hm-stats">${[[A.clubs.length,'Clubs'],[A.players.length,'Players'],[A.comps.length,'Competitions']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div></section>`:'';
  const join=!adm&&!isTop()?`<section class="hm-band hm-join"><div><h2>Become a member</h2><p>Build your own squad, sign players, vote in the club vote and play in the Community.</p></div><button class="hm-btn dark" data-go="membership">Join now</button></section>`:'';
  return`<div class="hm">${hero}${next}${fx}${pls}${stories}${cm}${join}</div>`}
function hmStart(){clearInterval(HMT);clearInterval(HMC);const hero=document.querySelector('[data-hmhero]');
  if(hero){const n=hero.querySelectorAll('.hm-slide').length;if(n>1&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))HMT=setInterval(()=>{if(!document.body.contains(hero)){clearInterval(HMT);return}if(!hero.matches(':hover'))hmShow((HMI+1)%n)},7000)}
  const c=document.querySelector('[data-hmcount]');if(c){const end=+c.dataset.hmcount,u=[...c.querySelectorAll('[data-u]')];const tick=()=>{if(!document.body.contains(c)){clearInterval(HMC);return}let s=Math.max(0,Math.floor((end-Date.now())/1000));u[0].textContent=Math.floor(s/86400);u[1].textContent=String(Math.floor(s%86400/3600)).padStart(2,'0');u[2].textContent=String(Math.floor(s%3600/60)).padStart(2,'0');u[3].textContent=String(s%60).padStart(2,'0')};tick();HMC=setInterval(tick,1000)}}
function hmShow(i){HMI=i;document.querySelectorAll('.hm-slide').forEach((s,k)=>s.classList.toggle('on',k===i));document.querySelectorAll('[data-hmslide]').forEach((b,k)=>{b.classList.remove('on');if(k===i){void b.offsetWidth;b.classList.add('on')}})}
function hmPostModal(id){const p=(D.posts||[]).find(x=>x.id===id);if(!p)return;const im=hmImg(p.id);
  openModal(p.title,`${im?`<img src="${im}" alt="" style="display:block;width:100%;max-height:360px;object-fit:cover">`:''}<div class="pad"><p class="mute" style="margin:0 0 10px">${p.type==='ann'?'Announcement · ':''}${postWhen(p.at)}${p.edited?' · edited':''}</p>${p.body?`<p class="pbody" style="white-space:pre-wrap;margin:0">${esc(p.body)}</p>`:''}</div>${admin()?`<div class="pad row"><button class="btn" data-editpost="${esc(p.id)}">Edit</button><button class="btn" data-hmimg="${esc(p.id)}">${im?'Change photo':'Add photo'}</button>${im?`<button class="btn" data-hmimgrm="${esc(p.id)}">Remove photo</button>`:''}</div>`:''}`,p.type==='ann'?'Announcement':'Club news')}
function hmPick(id){const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const W=1280,H=720,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const s=Math.max(W/img.width,H/img.height),w=img.width*s,h=img.height*s;x.drawImage(img,(W-w)/2,(H-h)/2,w,h);let q=.8,out=c.toDataURL('image/jpeg',q);while(out.length>300000&&q>.4){q-=.1;out=c.toDataURL('image/jpeg',q)}hmSaveImg(id,out)};img.onerror=()=>toast('That file is not an image.');img.src=r.result};r.readAsDataURL(f)};inp.click()}
function hmSaveImg(id,src){PIMG[id]=src||'';if(mode==='online'&&db){const ref=db.doc('club/pi_'+id);(src?ref.set({src,at:new Date().toISOString()}):ref.delete()).then(()=>toast(src?'Photo saved':'Photo removed')).catch(()=>toast('Could not save the photo.'))}else{try{src?localStorage.setItem('kc_pi_'+id,src):localStorage.removeItem('kc_pi_'+id)}catch(e){}toast(src?'Photo saved on this device':'Photo removed')}
  if($('modal').classList.contains('open'))hmPostModal(id);hmPaint()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-hmslide],[data-hmgo],[data-hmpost],[data-hmimg],[data-hmimgrm],#modal [data-editpost]');if(!b)return;const d=b.dataset;e.stopPropagation();
  if(d.editpost){closeModal();postForm(d.editpost);return}
  if(d.hmslide){hmShow(+d.hmslide);hmStart();return}
  if(d.hmgo){page=d.hmgo;render();$('main').scrollTop=0;return}
  if(d.hmimg){if(admin())hmPick(d.hmimg);return}
  if(d.hmimgrm){if(admin())hmSaveImg(d.hmimgrm,'');return}
  if(d.hmpost){hmPostModal(d.hmpost);return}},true);
(()=>{let x0=null;document.addEventListener('touchstart',e=>{x0=e.target.closest('[data-hmhero]')?e.touches[0].clientX:null},{passive:true});document.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;const n=document.querySelectorAll('.hm-slide').length;if(Math.abs(dx)>40&&n>1){hmShow((HMI+(dx<0?1:n-1))%n);hmStart()}},{passive:true})})();
const HMOLD=VIEWS.home;VIEWS.news=function(){return HMOLD()};VIEWS.home=function(){setTimeout(hmStart,0);return hmView()};
(()=>{const st=document.createElement('style');st.textContent=`
.hm{--hy:#f5c400;background:#0b0c0f;min-height:100%;color:#fff}
.hm-label{display:inline-block;font:700 12px/1 "Barlow Semi Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--hy)}
.hm-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 22px;background:var(--hy);color:#111;font:700 14px/1 "Barlow Semi Condensed",sans-serif;letter-spacing:.1em;text-transform:uppercase;border:2px solid var(--hy);border-radius:0;cursor:pointer}
.hm-btn:hover{background:transparent;color:var(--hy)}
.hm-btn.ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.55)}.hm-btn.ghost:hover{background:#fff;color:#000;border-color:#fff}
.hm-btn.dark{background:#000;border-color:#000;color:#fff}.hm-btn.dark:hover{background:transparent;color:#000}
.hm-row,.hm-acts{display:flex;gap:10px;flex-wrap:wrap}
.hm-hero{position:relative;height:min(64vh,580px);min-height:420px;overflow:hidden;background:#000}
.hm-slide{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .7s,visibility .7s;background:radial-gradient(120% 120% at 85% 10%,color-mix(in srgb,var(--kc) 75%,#000) 0%,#050608 70%)}
.hm-slide.on{opacity:1;visibility:visible}
.hm-bg{position:absolute;inset:0;background:center/cover no-repeat}
.hm-slide.on .hm-bg{animation:hmzoom 9s ease-out both}@keyframes hmzoom{from{transform:scale(1.08)}to{transform:scale(1)}}
.hm-slide::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(0,0,0,.85),rgba(0,0,0,.4) 50%,rgba(0,0,0,0) 80%),linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,0) 50%)}
.hm-mark{position:absolute;right:5%;top:50%;transform:translateY(-50%) rotate(-8deg);opacity:.16}
.hm-in{position:absolute;left:0;right:0;bottom:104px;z-index:2;padding:0 28px;max-width:900px}
.hm-title{margin:10px 0 10px;font:700 clamp(30px,5vw,60px)/.95 "Barlow Semi Condensed",sans-serif;text-transform:uppercase;color:#fff}
.hm-text{margin:0 0 18px;color:#d5d9e0;font-size:17px;max-width:560px}
.hm-tabs{position:absolute;left:0;right:0;bottom:0;z-index:3;display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:2px;padding:0 28px}
.hm-tabs button{position:relative;text-align:left;background:rgba(0,0,0,.55);backdrop-filter:blur(6px);border:0;border-top:3px solid rgba(255,255,255,.2);border-radius:0;color:#bfc5cf;padding:12px 14px 14px;min-height:78px;cursor:pointer}
.hm-tabs button.on,.hm-tabs button:hover{color:#fff;background:rgba(0,0,0,.78)}
.hm-tl{display:block;font:700 11px/1 "Barlow Semi Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--hy);margin-bottom:6px}
.hm-tt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:600 14px/1.25 Barlow,sans-serif}
.hm-tabs i{position:absolute;left:0;top:-3px;height:3px;width:0;background:var(--hy)}
.hm-tabs button.on i{animation:hmbar 7s linear forwards}.hm-hero:hover .hm-tabs button.on i{animation-play-state:paused}@keyframes hmbar{to{width:100%}}
.hm-next{padding:28px 24px 30px;background:linear-gradient(180deg,#121419,#0b0c0f);border-bottom:1px solid #22262e;text-align:center}
.hm-nh{display:flex;gap:14px;justify-content:center;align-items:baseline;flex-wrap:wrap;margin-bottom:16px}
.hm-meta{color:#9aa2b0;font-weight:600;text-transform:uppercase;letter-spacing:.08em;font-size:13px}
.hm-vs{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:16px;max-width:820px;margin:0 auto}
.hm-team{display:flex;flex-direction:column;align-items:center;gap:8px}.hm-team b{font:700 clamp(15px,2.4vw,26px)/1.05 "Barlow Semi Condensed",sans-serif;text-transform:uppercase;overflow-wrap:break-word;max-width:100%}
.hm-when{font:600 14px Barlow,sans-serif;color:#cfd5de;margin-bottom:10px;text-transform:uppercase;letter-spacing:.06em}
.hm-count{display:flex;gap:6px;justify-content:center}.hm-count span{display:flex;flex-direction:column;align-items:center;min-width:58px;padding:8px 4px;background:#1a1d24;border-top:3px solid var(--hy);font:600 10px "Barlow Semi Condensed",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#9aa2b0}
.hm-count b{font:700 30px/1 "Barlow Semi Condensed",sans-serif;color:#fff;margin-bottom:4px}
.hm-vst{font:700 40px/1 "Barlow Semi Condensed",sans-serif;color:var(--hy)}
.hm-live{display:inline-block;background:#e5484d;color:#fff;font:700 13px "Barlow Semi Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:8px 14px}
.hm-acts{justify-content:center;margin-top:20px}
.hm-empty{color:#9aa2b0;margin:0}
.hm-sec{padding:30px 24px 10px}
.hm-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.hm-h h2{margin:0;font:700 clamp(22px,3vw,34px)/1 "Barlow Semi Condensed",sans-serif;text-transform:uppercase;padding-left:12px;border-left:6px solid var(--hy);color:#fff}
.hm-hr{display:flex;gap:12px;align-items:center}
.hm-more{background:none;border:0;border-bottom:2px solid var(--hy);border-radius:0;padding:0 0 3px;color:#fff;font:700 13px "Barlow Semi Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;min-height:0}
.hm-more:hover{color:var(--hy);background:none}
.hm-form{display:flex;gap:3px}
.hm-strip{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,1fr);gap:10px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}
.hm-fx{scroll-snap-align:start;background:#14161b;border:1px solid #22262e;border-top:3px solid #3a404c;padding:12px 14px;display:grid;gap:8px;cursor:pointer}.hm-fx.done{border-top-color:var(--hy)}.hm-fx:hover{background:#1a1d24}
.hm-fxm{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#9aa2b0;font:600 12px "Barlow Semi Condensed",sans-serif;letter-spacing:.1em;text-transform:uppercase}
.hm-fxr{display:flex;align-items:center;gap:10px;font-weight:600}.hm-fxr span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hm-fxr b{font:700 22px/1 "Barlow Semi Condensed",sans-serif}
.hm-fxs{color:#9aa2b0;font-size:13px}
.hm-players{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.hm-player{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:260px;padding:16px;overflow:hidden;cursor:pointer;background:linear-gradient(160deg,color-mix(in srgb,var(--kc) 80%,#000),#0b0c0f 75%);border:1px solid #22262e;transition:transform .2s}
.hm-player:hover{transform:translateY(-4px)}
.hm-num{position:absolute;right:8px;top:-6px;font:700 150px/1 "Barlow Semi Condensed",sans-serif;color:rgba(255,255,255,.12)}
.hm-pb{position:absolute;left:16px;top:16px}.hm-pi{position:relative;display:grid;gap:4px}
.hm-pn{font:700 24px/1 "Barlow Semi Condensed",sans-serif;text-transform:uppercase}.hm-ps{color:#cfd5de;font-size:14px}
.hm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.hm-card{display:flex;flex-direction:column;background:#14161b;border:1px solid #22262e;cursor:pointer}
.hm-img{aspect-ratio:16/9;overflow:hidden;background:#1a1d24}.hm-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}.hm-card:hover .hm-img img{transform:scale(1.05)}
.hm-noimg{display:grid;place-items:center;height:100%;background:linear-gradient(135deg,#0f3d1f,#0b0c0f)}
.hm-cb{padding:14px 16px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.hm-cm{display:flex;gap:10px;align-items:center;color:#9aa2b0;font-size:13px}
.hm-card h3{margin:0;font:700 21px/1.12 "Barlow Semi Condensed",sans-serif;text-transform:uppercase;color:#fff}.hm-card:hover h3{color:var(--hy)}
.hm-read{margin-top:auto;align-self:flex-start;color:#fff;font:700 13px "Barlow Semi Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;border-bottom:2px solid var(--hy);padding-bottom:2px}
.hm-band{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;padding:40px 24px;margin-top:26px}
.hm-band h2{margin:8px 0 10px;font:700 clamp(28px,4vw,48px)/.95 "Barlow Semi Condensed",sans-serif;text-transform:uppercase}
.hm-band p{max-width:540px;margin:0 0 18px;font-size:16px}
.hm-comm{background:linear-gradient(120deg,#0f3d1f,#0b0c0f 70%)}.hm-comm p{color:#cfd5de}
.hm-stats{display:flex;gap:10px}.hm-stats div{min-width:110px;padding:16px 14px;background:rgba(0,0,0,.4);border-top:3px solid var(--hy);text-align:center}
.hm-stats b{display:block;font:700 42px/1 "Barlow Semi Condensed",sans-serif}.hm-stats span{font:600 11px "Barlow Semi Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9aa2b0}
.hm-join{background:var(--hy);color:#111;margin-top:0}.hm-join p{margin:0}
@media(max-width:1100px){.hm-players{grid-template-columns:repeat(2,1fr)}.hm-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.hm-hero{height:70vh;min-height:460px}.hm-in{bottom:40px;padding:0 16px}.hm-text{font-size:15px}
 .hm-tabs{padding:0;grid-template-columns:repeat(auto-fit,minmax(0,1fr))}.hm-tabs button{min-height:0;height:14px;padding:0;background:rgba(0,0,0,.3)}.hm-tl,.hm-tt{display:none}
 .hm-next{padding:22px 12px}.hm-vs{gap:6px}.hm-team b{font-size:13px}.hm-team .bdg{width:46px;height:53px}.hm-when{font-size:12px}
 .hm-count{gap:4px}.hm-count span{min-width:40px;padding:6px 2px;font-size:9px;letter-spacing:.06em}.hm-count b{font-size:20px}
 .hm-sec{padding:24px 14px 6px}.hm-grid{grid-template-columns:1fr}.hm-players{gap:8px}.hm-player{min-height:200px;padding:12px}.hm-pn{font-size:18px}.hm-num{font-size:110px}
 .hm-band{padding:30px 14px}.hm-stats{width:100%}.hm-stats div{flex:1;min-width:0}}
@media(prefers-reduced-motion:reduce){.hm-slide,.hm-bg,.hm-img img,.hm-player{transition:none;animation:none!important}}`;document.head.appendChild(st)})();
/* ---------- remove players from squad (My team list and player profile) ---------- */
function sqRemove(id){const T=team(),p=T.players.find(x=>x.id===id);if(!p)return;
  if(T.fan){F.squad=F.squad.filter(x=>x.id!==id);if(F.xi)F.xi=F.xi.map(x=>x===id?null:x);try{const L=LT();if(L&&L.xi)L.xi=L.xi.map(x=>x===id?null:x)}catch(e){}saveFan()}
  else{if(p.srcKey){const r=(D.dbPlayers||[]).find(x=>x.key===p.srcKey);if(r)r.club=FA_ID();else setClubEdit(p.srcKey,FA_ID())}D.players=D.players.filter(x=>x.id!==id);D.xi=(D.xi||[]).map(x=>x===id?null:x);persist()}
  if(selSlot!=null)selSlot=null;closeModal();render();toast(`${p.name} removed from the squad${T.fan?'':'. He is now a free agent'}.`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sqrm],[data-sqrmk]');if(!b)return;e.stopPropagation();e.preventDefault();if(!canEditL()&&!fanMode())return;
  if(!b.dataset.sure){b.dataset.sure='1';b.textContent=b.dataset.sqrm?'Remove?':'Tap again to remove';b.classList.add('sure');return}
  let id=b.dataset.sqrm;if(!id){const p=team().players.find(x=>x.srcKey===b.dataset.sqrmk);id=p&&p.id}if(id)sqRemove(id)},true);
(()=>{const st=document.createElement('style');st.textContent='.sqx{background:none;border:0;color:var(--mute);font-size:18px;line-height:1;padding:2px 8px;min-height:0;border-radius:4px;cursor:pointer}.sqx:hover{color:#fff;background:#5a1d1d}.sqx.sure{font-size:12px;color:#fff;background:#b42318;font-weight:700}@media(max-width:640px){.tbl .xs{display:none}}';document.head.appendChild(st)})();

if(typeof KC_WEB!=='undefined'&&KC_WEB)KC_WEB.ui={openModal,closeModal,toast,$};
/* ---------- phone tab bar: 4 tabs + More ---------- */
ICONS.more='M4 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M16 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0';
document.addEventListener('click',e=>{const b=e.target.closest('[data-navmore],.navsheet [data-go]');if(!b)return;e.stopPropagation();
  if(b.dataset.navmore!==undefined){const L=pagesNow().filter(x=>x[0]!=='lineup').slice(4);openModal('More',`<div class="navsheet">${L.map(([k,l])=>`<button data-go="${k}" class="${page===k?'on':''}">${ico(k)}<span>${l}</span></button>`).join('')}</div>`,'Menu');return}
  closeModal();page=b.dataset.go;render();const m=$('main');if(m)m.scrollTop=0},true);
(()=>{const st=document.createElement('style');st.textContent=`.side .navmore{display:none}
.navsheet{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:14px}
.navsheet button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 6px;background:var(--p2);border:1px solid var(--line);border-radius:8px;color:var(--ink);font-weight:600;font-size:13px;min-height:0}
.navsheet button.on{border-color:var(--c1);box-shadow:inset 0 -3px 0 var(--c1)}
@media(max-width:760px){
 #app{grid-template-rows:58px auto minmax(0,1fr)!important}
 .side{position:static;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));overflow:visible!important;padding:0!important;border:0!important;border-bottom:1px solid var(--line)!important;background:#121419}
 .side .xtra{display:none!important}
 .side button,.side .navmore{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:auto!important;height:56px!important;padding:4px 2px!important;font-size:11px!important;min-width:0}
 .side button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .side button.on{box-shadow:inset 0 -3px 0 var(--c1)!important;background:transparent!important;color:var(--ink)}
}`;document.head.appendChild(st)})();
/* ---------- tap the club logo/name at the top to go Home ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('header.top .tclub');if(!t)return;e.stopPropagation();closeModal();page=pagesNow()[0][0];render();const m=$('main');if(m)m.scrollTop=0},true);
(()=>{const st=document.createElement('style');st.textContent='header.top .tclub{cursor:pointer}';document.head.appendChild(st)})();

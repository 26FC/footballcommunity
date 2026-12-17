/* ---------- Web version: shared data and logins through Supabase (only when not running inside Claude) ---------- */
const KC_SUPA={url:'https://ysshkejusoigdqkzlcrt.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlzc2hrZWp1c29pZ2Rxa3psY3J0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMDMzOTEsImV4cCI6MjExMTg3OTM5MX0.qE7sSASQq3mLkgjZI2hV_HsDU48cpBLFFtqdGePL8XY',hosts:['26fc.github.io']};
const KC_WEB=(()=>{
  const onWeb=!window.claude&&(/^https?:$/.test(location.protocol)||/[?&]web=1\b/.test(location.search));
  if(!onWeb||!/^ey/.test(KC_SUPA.key))return null;
  let sb=null,user=null,admin=false,ready=null;const subs=new Map();let ch=null;
  const load=()=>ready||(ready=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';s.onload=async()=>{try{
      sb=window.supabase.createClient(KC_SUPA.url,KC_SUPA.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      const {data}=await sb.auth.getSession();user=data&&data.session?data.session.user:null;
      if(user){const r=await sb.from('kc_admins').select('user_id').eq('user_id',user.id).maybeSingle();admin=!!(r.data)}
      sb.auth.onAuthStateChange((ev,s)=>{const nu=s?s.user:null;if((nu&&nu.id)!==(user&&user.id))location.reload()});
      ok(sb)}catch(e){no(e)}};s.onerror=()=>no(new Error('Could not load the login service'));document.head.appendChild(s)}));
  const seg=p=>String(p).split('/');
  const row=p=>{const s=seg(p);return{path:p,coll:s[0],docid:s[1]||'',depth:s.length}};
  const docSnap=(p,r)=>({id:seg(p).pop(),exists:!!r,data:()=>r?JSON.parse(JSON.stringify(r.data)):undefined,metadata:{fromCache:false}});
  const collSnap=rows=>{const docs=rows.map(r=>({id:r.docid,exists:true,data:()=>JSON.parse(JSON.stringify(r.data))}));return{docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}};
  const err=e=>{const x=new Error(e&&e.message||'Request failed');x.code=e&&e.code==='42501'?'permission_denied':'failed';return x};
  async function getDoc(p){const {data,error}=await sb.from('kc_docs').select('data').eq('path',p).maybeSingle();if(error)throw err(error);return data}
  async function getColl(c){const {data,error}=await sb.from('kc_docs').select('docid,data').eq('coll',c).eq('depth',2);if(error)throw err(error);return data||[]}
  async function refresh(key){const s=subs.get(key);if(!s||!s.cbs.length)return;try{const snap=s.type==='doc'?docSnap(s.path,await getDoc(s.path)):collSnap(await getColl(s.path));s.last=snap;s.cbs.forEach(o=>{try{o.cb(snap)}catch(e){console.error(e)}})}catch(e){s.cbs.forEach(o=>o.err&&o.err(e))}}
  function live(){if(ch)return;ch=sb.channel('kc_docs').on('postgres_changes',{event:'*',schema:'public',table:'kc_docs'},pl=>{const p=(pl.new&&pl.new.path)||(pl.old&&pl.old.path)||'';const c=seg(p)[0];
      for(const [k,s] of subs){if((s.type==='doc'&&s.path===p)||(s.type==='coll'&&s.path===c))refresh(k)}}).subscribe()}
  setInterval(()=>{if(!document.hidden)for(const k of subs.keys())refresh(k)},60000);
  function sub(type,path,cb,er){const k=type+':'+path;let s=subs.get(k);if(!s){s={type,path,cbs:[],last:null};subs.set(k,s)}const o={cb,err:er};s.cbs.push(o);
    load().then(()=>{live();if(s.last)setTimeout(()=>o.cb(s.last));else refresh(k)}).catch(e=>er&&er(e));return()=>{s.cbs=s.cbs.filter(x=>x!==o)}}
  const doc=p=>({id:seg(p).pop(),path:p,
    get:async()=>{await load();return docSnap(p,await getDoc(p))},
    set:async d=>{await load();if(!user)throw Object.assign(new Error('Log in first'),{code:'unauthenticated'});const {error}=await sb.from('kc_docs').upsert({...row(p),data:JSON.parse(JSON.stringify(d)),updated_at:new Date().toISOString()});if(error)throw err(error);refresh('doc:'+p);refresh('coll:'+seg(p)[0])},
    delete:async()=>{await load();const {error}=await sb.from('kc_docs').delete().eq('path',p);if(error)throw err(error);refresh('doc:'+p);refresh('coll:'+seg(p)[0])},
    onSnapshot:(cb,er)=>sub('doc',p,cb,er)});
  const db={doc,collection:c=>({id:c,path:c,doc:id=>doc(c+'/'+id),onSnapshot:(cb,er)=>sub('coll',c,cb,er),get:async()=>{await load();return collSnap(await getColl(c))}})};
  const usr={id:async()=>{await load();return user?user.id:null},canEdit:async()=>{await load();return admin},
    profiles:async ids=>{await load();const {data}=await sb.rpc('kc_names',{ids:ids.filter(x=>/^[0-9a-f-]{36}$/.test(x))});const o={};for(const r of data||[])o[r.id]={name:r.name};return o}};
  window.claude={use:n=>n==='db'?load().then(()=>db):n==='user'?load().then(()=>usr):Promise.resolve(null)};
  /* account button + login form */
  const api={on:true,ui:null};const E=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function acctBtn(){return user?`<button class="rolebtn" data-kcacct>${E((user.user_metadata&&user.user_metadata.name)||user.email||'Account')}</button>`:'<button class="rolebtn adm" data-kcacct>Log in</button>'}
  function form(mode){const {openModal,$}=api.ui;const reg=mode==='up';openModal(reg?'Create account':'Log in',`<form id="kcauth" class="frm pad">
    ${reg?'<label class="fld full"><span>Your name</span><input name="name" maxlength="40" required autocomplete="name"></label>':''}
    <label class="fld full"><span>${reg?'Email':'Email or username'}</span><input name="email" type="${reg?'email':'text'}" required autocomplete="${reg?'email':'username'}" autocapitalize="none"></label>
    <label class="fld full"><span>Password</span><span class="pwwrap"><input name="pw" type="password" minlength="6" required autocomplete="${reg?'new-password':'current-password'}"><button type="button" class="pweye" data-pweye aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label>
    ${reg?`<label class="fld full pdpa"><input type="checkbox" name="pdpa" required><span>I agree to the <button type="button" class="lnk" data-legal="terms">Terms</button> and <button type="button" class="lnk" data-legal="privacy">Privacy Policy</button>, and I consent to KDH FC processing my personal data under the Personal Data Protection Act 2010 (PDPA).</span></label>`:''}
    <p class="err full" id="kcerr" style="margin:0"></p>
    <div class="row full"><button class="btn pri" type="submit">${reg?'Create account':'Log in'}</button><button class="btn" type="button" data-kcmode="${reg?'in':'up'}">${reg?'I have an account':'Create account'}</button>${reg?'':'<button class="btn" type="button" data-kcforgot>Forgot password</button>'}</div></form>`,KC_SUPA.site||document.title);
    $('kcauth').onsubmit=async e=>{e.preventDefault();const {closeModal,toast}=api.ui;const v=Object.fromEntries(new FormData(e.target));$('kcerr').textContent='';try{await load();
      if(reg){if(!v.pdpa){$('kcerr').textContent='Please tick the consent box to create an account.';return}const {data,error}=await sb.auth.signUp({email:v.email,password:v.pw,options:{data:{name:v.name,pdpa_consent:new Date().toISOString(),pdpa_version:'2026-12-15'},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;if(!data.session){closeModal();toast('Check your email to confirm your account, then log in.')}}
      else{const em=String(v.email||'').trim(),login=em.includes('@')?em:em+'@members.kdhfc.my';const {error}=await sb.auth.signInWithPassword({email:login,password:v.pw});if(error)throw error}}catch(x){$('kcerr').textContent=x.message||'Something went wrong.'}}}
  document.addEventListener('click',async e=>{const b=e.target.closest('[data-kcacct],[data-kcmode],[data-kcforgot],[data-kcout]');if(!b||!api.ui)return;e.stopPropagation();e.preventDefault();const {openModal,toast,$}=api.ui;
    if(b.dataset.kcmode){form(b.dataset.kcmode);return}
    if(b.dataset.kcforgot!==undefined){const em=document.querySelector('#kcauth [name=email]').value;if(!em){$('kcerr').textContent='Type your email first.';return}await load();await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});toast('Password reset email sent.');return}
    if(b.dataset.kcout!==undefined){await load();await sb.auth.signOut();return}
    if(!user){form('in');return}
    openModal('Your account',`<div class="kv pad"><span>Name</span><b>${E((user.user_metadata&&user.user_metadata.name)||'–')}</b><span>Email</span><b>${E(user.email||'')}</b><span>Role</span><b>${admin?'Club admin':'Fan'}</b></div><div class="pad row"><button class="btn" data-kcout>Log out</button></div>`,'Account')},true);
  api.acctBtn=acctBtn;api.userName=()=>user?String((user.user_metadata&&user.user_metadata.name)||(user.email||'').split('@')[0]||''):'';return api})();
document.addEventListener('click',e=>{const b=e.target.closest('[data-pweye]');if(!b)return;e.preventDefault();e.stopPropagation();const i=b.parentNode.querySelector('input');if(!i)return;const show=i.type==='password';i.type=show?'text':'password';b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',show?'Hide password':'Show password');b.classList.toggle('on',show);i.focus()},true);
(()=>{const st=document.createElement('style');st.textContent='.pwwrap{position:relative;display:block}.pwwrap input{width:100%;padding-right:46px!important}.pweye{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:40px;height:40px;min-height:0;display:flex;align-items:center;justify-content:center;background:none!important;border:0!important;color:var(--mute);padding:0}.pweye.on{color:var(--ink)}.pweye.on svg path{stroke-dasharray:none}.pweye.on::after{content:"";position:absolute;width:24px;height:2px;background:currentColor;transform:rotate(-45deg)}';document.head.appendChild(st)})();

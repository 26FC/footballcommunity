/* ---------- Community: amateur clubs, players, results, competitions ---------- */
let CM={},CMDB=null,cmTab='rank',cmQ='',cmPg=0,CMC=null,cmModal=null;
const CMKEY='kedah_cm_local';
const cmMe=()=>myId||(mode==='local'?'me':null);
const cmMine=()=>{const id=cmMe();const d=id&&CM[id]||{};return{clubs:[],results:[],comps:[],...clone(d)}};
const cmPaid=()=>admin()||isTop();const CMMAX=3;
function cmLoadLocal(){if(db)return;try{const j=localStorage.getItem(CMKEY);if(j)CM={me:JSON.parse(j)}}catch(e){}}
function cmSave(d,msg){const id=cmMe();if(!id){toast('Sign in to Claude to add to Community.');return false}
  d.updated=Date.now();const s=JSON.stringify(d);if(s.length>900000){toast('Your community data is too large. Remove old items first.');return false}
  CM[id]=JSON.parse(s);CMC=null;
  if(db&&myId){db.doc('community/'+myId).set(CM[id]).then(()=>msg&&toast(msg)).catch(()=>toast('Could not save. Check your connection.'))}
  else{try{localStorage.setItem(CMKEY,s)}catch(e){}if(msg)toast(msg)}
  render();if(cmModal&&$('modal').classList.contains('open'))cmModal();return true}
/* aggregates */
const cmIsAdmId=id=>id==='me'||!!(D&&(D.adminIds||[]).includes(id));
function cmAll(){if(CMC)return CMC;const clubs=[],players=[],res=[],comps=[],OV={};
  for(const [own,d] of Object.entries(CM)){if(!d)continue;
    for(const c of d.clubs||[])clubs.push({...c,own});
    if(d.player&&d.player.name&&(own===cmMe()||validId(own)))players.push({...d.player,clubs0:d.player.clubs||[],id:own,own});
    for(const r of d.results||[])res.push({...r,own});
    for(const c of d.comps||[])comps.push({...clone(c),own});
    for(const [k,o] of Object.entries(d.fxr||{}))(OV[k]=OV[k]||[]).push({...o,own})}
  const cid=new Map(clubs.map(c=>[c.id,c]));const pid=new Map(players.map(p=>[p.id,p]));
  const admDocs=Object.keys(CM).filter(cmIsAdmId);
  for(const c of clubs){const m=c.mgr&&CM[c.mgr];c.asst=[...new Set(m&&m.assts&&m.assts[c.id]||[])].filter(id=>id!==c.mgr&&pid.has(id)).slice(0,3);c.staff=c.mgr?[c.mgr,...c.asst]:[...c.asst];
    const kick={};for(const s of new Set([...c.staff,...admDocs])){const dd=CM[s];for(const o of dd&&dd.sqops&&dd.sqops[c.id]||[])if(!o.a)kick[o.p]=Math.max(kick[o.p]||0,o.at||0)}
    c.sq=players.filter(p=>(p.clubs0||[]).slice(0,CMMAX).includes(c.id)&&!((kick[p.id]||0)>((p.cat||{})[c.id]||0))).map(p=>p.id)}
  CMC={clubs,players,res,comps,matches:[],cid,pid};
    const apply=cc=>{for(const f of cc.fx){const L=(OV[cc.id+'|'+f.id]||[]).filter(o=>cmIsAdmId(o.own)||o.own===cc.own||(cc.co||[]).includes(o.own));if(!L.length||f._ov)continue;f._ov=1;
    const o=L.reduce((a,b)=>(b.at||0)>(a.at||0)?b:a);f.date=o.date||'';f.goals=o.goals||[];if(o.hs==null||o.hs===''){delete f.hs;delete f.as;delete f.pw}else{f.hs=o.hs;f.as=o.as;f.pw=o.pw||null}}};
  for(const cc of comps){cc.champ=null;cc.byes=cc.byes||{};cc.sbye=cc.sbye||{};apply(cc);for(let k=0;k<64;k++){const n=cc.fx.length,ch=cc.champ;try{cmProgress(cc)}catch(e){break}apply(cc);if(cc.fx.length===n&&cc.champ===ch)break}}
  const matches=[],seen=new Set();
  const add=m=>{if(!cid.has(m.home)||!cid.has(m.away)||m.hs==null||m.as==null||m.hs===''||m.as==='')return;const k=[m.home,m.away,m.date||'',m.hs,m.as].join('|');if(seen.has(k))return;seen.add(k);matches.push(m)};
  for(const r of res)add({...r,comp:'Friendly'});
  for(const c of comps)for(const f of c.fx||[])add({...f,comp:c.name,cid:c.id,own:c.own});
  matches.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  for(const p of players){p.clubs=clubs.filter(c=>c.sq.includes(p.id)).map(c=>c.id);p.mgrOf=clubs.filter(c=>c.mgr===p.id).map(c=>c.id);p.astOf=clubs.filter(c=>c.asst.includes(p.id)).map(c=>c.id)}
  CMC.matches=matches;cmPerf(CMC);return CMC}
function cmMatchRating(p,m,side){const us=side==='h'?+m.hs:+m.as,them=side==='h'?+m.as:+m.hs,pos=(p.pos||'MF')[0];let r=6.0;
  r+=us>them?0.6:us<them?-0.6:0;r+=Math.max(-0.6,Math.min(0.6,(us-them)*0.12));
  if(pos==='G'){r+=them===0?1.0:-0.35*them}else if(pos==='D'){r+=them===0?0.6:-0.2*them;r+=0.05*us}else if(pos==='M'){r+=them===0?0.2:-0.08*them;r+=0.1*us}else{r+=us===0?-0.6:0.12*us}
  for(const g of m.goals||[]){if(g.p!==p.id)continue;if(g.og){r-=1.2;continue}if(g.t===side)r+=pos==='F'?1.0:1.3}
  return Math.max(1,Math.min(10,r))}
function cmPerf(A){for(const p of A.players){let n=0,sum=0,goals=0;const cs=new Set(p.clubs);
    for(const m of A.matches){const side=cs.has(m.home)?'h':cs.has(m.away)?'a':null;if(!side)continue;n++;sum+=cmMatchRating(p,m,side);for(const g of m.goals||[])if(g.p===p.id&&!g.og)goals++}
    const rating=n?(sum+5.5*2)/(n+2):null;let value=1;
    if(rating!=null&&rating>=5.5){const b=rating-5.5;value=1+500*b*b*b*(0.4+0.6*Math.min(n,20)/20)+goals*20}
    value=value<100?Math.round(value):value<1000?Math.round(value/10)*10:Math.round(value/100)*100;p.perf={n,goals,rating,value:Math.max(1,value)}}}
const cmRM=v=>'RM'+(v>=1e6?(v/1e6).toFixed(1).replace(/\.0$/,'')+'M':v>=1e4?Math.round(v/1e3)+'k':v.toLocaleString('en-US'));
const cmRt=r=>r==null?'<span class="mute">–</span>':`<b class="cmrt ${r<5.5?'bad':r<6.5?'avg':r<7.5?'good':'top'}">${r.toFixed(1)}</b>`;
const CMPG={GK:'Goalkeepers',DF:'Defenders',MF:'Midfielders',FW:'Forwards'};
const cmClub=id=>cmAll().cid.get(id);
const cmCanEdit=own=>admin()||own===cmMe();
const cmIsStaff=c=>!!c&&(admin()||(c.staff||[]).includes(cmMe()));const cmCanSquad=cmIsStaff,cmCanRun=cmIsStaff;const cmCanAsst=c=>!!c&&(admin()||c.mgr===cmMe());
const cmCanComp=c=>!!c&&(admin()||c.own===cmMe()||(c.co||[]).includes(cmMe()));
const cmMgrName=c=>{const p=c&&c.mgr&&cmAll().pid.get(c.mgr);return p?esc(p.name):'<span class="mute">No manager</span>'};
const cmCol=n=>{let h=0;for(const ch of n)h=(h*31+ch.charCodeAt(0))>>>0;return['#1d3f8f','#c8102e','#00843d','#f58220','#5b2a86','#0e7c86','#a0522d','#222831'][h%8]};
function cmTable(clubIds,ms,o){o=o||{};const t={};for(const id of clubIds){const c=cmClub(id);if(c)t[id]={id,c,P:0,W:0,D:0,L:0,F:0,A:0,Pts:0,form:[]}}
  for(const b of o.byes||[]){const r=t[b];if(r){r.P++;r.W++;r.Pts+=3;r.form.push('B')}}
  for(const m of [...ms].sort((a,b)=>(a.date||'').localeCompare(b.date||''))){const h=t[m.home],a=t[m.away];if(!h||!a)continue;const x=+m.hs,y=+m.as;
    h.P++;a.P++;h.F+=x;h.A+=y;a.F+=y;a.A+=x;
    if(x>y){h.W++;a.L++;h.Pts+=3;h.form.push('W');a.form.push('L')}else if(x<y){a.W++;h.L++;a.Pts+=3;a.form.push('W');h.form.push('L')}else{h.D++;a.D++;h.Pts++;a.Pts++;h.form.push('D');a.form.push('D')}}
  const base=(a,b)=>(b.F-b.A)-(a.F-a.A)||b.F-a.F||a.c.name.localeCompare(b.c.name);let rows=Object.values(t);
  if(!o.h2h)return rows.sort((a,b)=>b.Pts-a.Pts||base(a,b));
  rows.sort((a,b)=>b.Pts-a.Pts);const out=[];for(let k=0;k<rows.length;){let e=k;while(e<rows.length&&rows[e].Pts===rows[k].Pts)e++;const grp=rows.slice(k,e);
    if(grp.length>1){const ids=new Set(grp.map(r=>r.id)),mini={};for(const r of grp)mini[r.id]={p:0,d:0,f:0};
      for(const m of ms){if(!ids.has(m.home)||!ids.has(m.away))continue;const x=+m.hs,y=+m.as,h=mini[m.home],a=mini[m.away];h.f+=x;a.f+=y;h.d+=x-y;a.d+=y-x;if(x>y)h.p+=3;else if(y>x)a.p+=3;else{h.p++;a.p++}}
      grp.sort((a,b)=>mini[b.id].p-mini[a.id].p||mini[b.id].d-mini[a.id].d||mini[b.id].f-mini[a.id].f||base(a,b));for(const r of grp)r.h2h=mini[r.id]}
    out.push(...grp);k=e}
  return out}
/* fixture generation */
function cmShuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const cmAddDays=(d,n)=>{if(!d)return'';const t=new Date(d+'T00:00:00');t.setDate(t.getDate()+n);const z=x=>String(x).padStart(2,'0');return t.getFullYear()+'-'+z(t.getMonth()+1)+'-'+z(t.getDate())};
function cmRoundRobin(teams,double,start,gap){const T=cmShuffle(teams);if(T.length%2)T.push(null);const n=T.length,out=[];let arr=[...T];
  for(let r=0;r<n-1;r++){for(let i=0;i<n/2;i++){let h=arr[i],a=arr[n-1-i];if(!h||!a)continue;if((r+i)%2)[h,a]=[a,h];out.push({id:uid('f'),rd:r+1,home:h,away:a,date:cmAddDays(start,r*gap)})}
    arr=[arr[0],arr[n-1],...arr.slice(1,n-1)]}
  if(double){const k=n-1;for(const f of [...out])out.push({id:uid('f'),rd:f.rd+k,home:f.away,away:f.home,date:cmAddDays(start,(f.rd-1+k)*gap)})}
  return out}
function cmKoRound(teams,rd,date,idp){const T=[...teams];let size=1;while(size<T.length)size*=2;const byes=size-T.length,out=[],adv=[];
  for(let i=0;i<byes;i++)adv.push(T.shift());
  for(let i=0;i<T.length;i+=2)out.push({id:idp?idp+'_'+rd+'_'+i:uid('f'),rd,home:T[i],away:T[i+1],date});
  return{fx:out,byes:adv}}
const cmDone=f=>f.hs!=null&&f.hs!==''&&f.as!=null&&f.as!=='';
const cmIsKo=(c,f)=>c.type==='ko'||!!f.ko;
function cmKoSeeded(L,rd,date,idp){let size=1;while(size<L.length)size*=2;const b=size-L.length,byes=L.slice(0,b),rest=L.slice(b),fx=[];for(let i=0;i<rest.length/2;i++)fx.push({id:idp+'_'+rd+'_'+i,rd,home:rest[i],away:rest[rest.length-1-i],date,ko:true});return{fx,byes}}
function cmByes(c){return Object.values(c.sbye||{}).flat()}
function cmSwissPair(c,rd){const done=c.fx.filter(cmDone);const t=cmTable(c.teams,done,{byes:cmByes(c)});const order=t.map(r=>r.id);const met=new Set(c.fx.map(f=>[f.home,f.away].sort().join('|')));
  let pool=[...order];c.sbye=c.sbye||{};if(pool.length%2){const had=new Set(cmByes(c));let k=pool.length-1;while(k>0&&had.has(pool[k]))k--;c.sbye[rd]=[pool[k]];pool.splice(k,1)}
  const pairs=[];let tries=0;const go=p=>{if(!p.length)return true;if(++tries>20000)return false;const a=p[0];for(let i=1;i<p.length;i++){if(met.has([a,p[i]].sort().join('|')))continue;pairs.push([a,p[i]]);if(go(p.filter((_,j)=>j&&j!==i)))return true;pairs.pop()}return false};
  if(!go(pool)){pairs.length=0;for(let i=0;i<pool.length;i+=2)pairs.push([pool[i],pool[i+1]])}
  const date=cmAddDays(c.start,(rd-1)*(c.gap||7));const idp=cmIdp(c);pairs.forEach(([a,b],i)=>{const hc=c.fx.filter(f=>f.home===a).length,hb=c.fx.filter(f=>f.home===b).length;const id=idp+'_'+rd+'_'+i;c.fx.push(hc<=hb?{id,rd,home:a,away:b,date}:{id,rd,home:b,away:a,date})})}
function cmIdp(c){return c.id+'.'+(c.v||0)}
function cmGroupTables(c){const done=c.fx.filter(f=>!f.ko&&cmDone(f));return c.groups.map((g,i)=>cmTable(g,done.filter(f=>f.g===i),{h2h:true}))}
function cmProgress(c){
  if(c.type==='sw'){const last=Math.max(0,...c.fx.map(f=>f.rd));if(c.fx.filter(f=>f.rd===last).some(f=>!cmDone(f)))return'';if(last>=c.nr){const t=cmTable(c.teams,c.fx.filter(cmDone),{byes:cmByes(c),h2h:true});if(!c.champ&&t[0]){c.champ=t[0].id;return'Swiss finished. '+t[0].c.name+' wins!'}return''}cmSwissPair(c,last+1);return'Round finished. Round '+(last+1)+' paired.'}
  if(c.type==='gk'&&!c.fx.some(f=>f.ko)){if(c.fx.some(f=>!cmDone(f)))return'';const T=cmGroupTables(c),L=[];for(let k=0;k<c.q;k++)for(const t of T)if(t[k])L.push(t[k].id);
    const last=Math.max(...c.fx.map(f=>f.rd));const r=cmKoSeeded(L,last+1,cmAddDays(c.start,last*(c.gap||7)),cmIdp(c));c.fx.push(...r.fx);c.byes={...(c.byes||{}),[last+1]:r.byes};return'Group stage finished. Knockout drawn.'}
  if(c.type==='ko'||c.type==='gk'){const before=c.fx.length,had=c.champ;cmAdvanceKo(c);if(c.fx.length>before)return'Round finished. Next round drawn.';if(c.champ&&!had)return'Final saved. Champion crowned!'}
  return''}
const cmWinner=f=>{if(f.hs==null||f.hs===''||f.as==null||f.as==='')return null;if(+f.hs>+f.as)return f.home;if(+f.as>+f.hs)return f.away;return f.pw||null};
function cmAdvanceKo(c){const kf=c.fx.filter(f=>cmIsKo(c,f));if(!kf.length)return false;const last=Math.max(...kf.map(f=>f.rd));const cur=kf.filter(f=>f.rd===last);if(cur.some(f=>!cmWinner(f)))return false;
  const w=[...(c.byes&&c.byes[last]||[]),...cur.map(cmWinner)];if(w.length<2){c.champ=w[0];return true}
  const r=cmKoRound(w,last+1,cmAddDays(c.start,last*(c.gap||7)),cmIdp(c));r.fx.forEach(f=>f.ko=true);c.fx.push(...r.fx);c.byes={...(c.byes||{}),[last+1]:r.byes};return true}
const cmRoundName=(c,rd)=>{if(c.type==='sw')return'Round '+rd;if(!c.fx.some(f=>f.rd===rd&&cmIsKo(c,f)))return(c.type==='gk'?'Group stage · matchday ':'Matchday ')+rd;const cnt=c.fx.filter(f=>f.rd===rd).length+((c.byes||{})[rd]||[]).length/2;const left=Math.round(cnt*2);if(((c.byes||{})[rd]||[]).length)return'Knockout round '+rd;return left<=2?'Final':left<=4?'Semi-finals':left<=8?'Quarter-finals':'Round of '+left};
/* views */
const cmDT=s=>{if(!s)return'';const [d,t]=String(s).split('T');const x=new Date(d+'T00:00:00');if(isNaN(x))return esc(s);let o=x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});if(t){const [h,m]=t.split(':');const H=+h;o+=', '+((H%12)||12)+':'+m+(H<12?' am':' pm')}return o};
const CMMON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const cmZ=n=>String(n).padStart(2,'0');
function cmCalHTML(v){const d=(v||'').split('T')[0];const m=d?d.slice(0,7):today().slice(0,7);return`<div class="cmcal" data-m="${m}"><input type="hidden" name="date" value="${esc(v||'')}"><div class="cmcal_in">${cmCalInner(v||'',m)}</div></div>`}
function cmCalInner(v,m){const [d,t]=v.split('T');const [Y,M]=m.split('-').map(Number);const first=new Date(Y,M-1,1),days=new Date(Y,M,0).getDate(),off=(first.getDay()+6)%7,td=today();
  let g='';for(let i=0;i<off;i++)g+='<span></span>';for(let k=1;k<=days;k++){const ds=Y+'-'+cmZ(M)+'-'+cmZ(k);g+=`<button type="button" data-calday="${ds}" class="${ds===d?'on':''}${ds===td?' td':''}">${k}</button>`}
  let H='',Mi='',ap='';if(t){const [h,mm]=t.split(':').map(Number);H=String((h%12)||12);Mi=cmZ(mm);ap=h<12?'AM':'PM'}
  const opt=(a,s)=>a.map(x=>`<option value="${x}" ${String(x)===String(s)?'selected':''}>${x}</option>`).join('');
  return`<div class="cmcal_h"><button type="button" data-calnav="-1" aria-label="Previous month">‹</button><b>${CMMON[M-1]} ${Y}</b><button type="button" data-calnav="1" aria-label="Next month">›</button></div>
  <div class="cmcal_g">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<i>${x}</i>`).join('')}${g}</div>
  <div class="cmcal_t"><span class="mute">Time</span><select data-calh><option value="">--</option>${opt([12,1,2,3,4,5,6,7,8,9,10,11],H)}</select>:<select data-calm>${opt(['00','15','30','45'],Mi||'00')}</select><select data-calap>${opt(['AM','PM'],ap||'PM')}</select></div>
  <div class="cmcal_s"><span>${d?cmDT(v):'<span class="mute">No date picked</span>'}</span>${d?'<button type="button" class="btn sm" data-calclr>Clear</button>':''}</div>`}
function cmCalSet(box,v){box.querySelector('input[name=date]').value=v;box.querySelector('.cmcal_in').innerHTML=cmCalInner(v,box.dataset.m)}
function cmCalTime(box){const h=box.querySelector('[data-calh]').value,mi=box.querySelector('[data-calm]').value,ap=box.querySelector('[data-calap]').value;const d=box.querySelector('input[name=date]').value.split('T')[0];if(!d){if(h)toast('Pick a day first.');return}
  if(!h){cmCalSet(box,d);return}let H=+h%12;if(ap==='PM')H+=12;cmCalSet(box,d+'T'+cmZ(H)+':'+mi)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-calnav],[data-calday],[data-calclr]');if(!b)return;const box=b.closest('.cmcal');if(!box)return;e.preventDefault();e.stopPropagation();const v=box.querySelector('input[name=date]').value;
  if(b.dataset.calnav){let [Y,M]=box.dataset.m.split('-').map(Number);M+=+b.dataset.calnav;if(M<1){M=12;Y--}if(M>12){M=1;Y++}box.dataset.m=Y+'-'+cmZ(M);cmCalSet(box,v);return}
  if(b.dataset.calday){const t=v.split('T')[1];cmCalSet(box,b.dataset.calday+(t?'T'+t:''));return}
  if(b.dataset.calclr!==undefined){cmCalSet(box,'')}},true);
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-calh],[data-calm],[data-calap]')){const box=e.target.closest('.cmcal');if(box)cmCalTime(box)}});
const cmScore=m=>m.hs==null||m.hs===''?'<span class="mute">v</span>':`<b>${+m.hs} – ${+m.as}</b>${m.pw?` <small class="mute">(pens)</small>`:''}`;
const cmH=id=>{const c=cmClub(id);return c?`<span class="cmtm r"><span>${esc(c.name)}</span>${cmBadge(c,20)}</span>`:'<span class="mute">Removed club</span>'};
const cmA=id=>{const c=cmClub(id);return c?`<span class="cmtm">${cmBadge(c,20)}<span>${esc(c.name)}</span></span>`:'<span class="mute">Removed club</span>'};
function cmGoalsUI(m){const A=cmAll();
  const row=g=>{const p=g.p&&A.pid.get(g.p);return`<div class="cmg"><select class="cmg_t"><option value="h" ${g.t==='h'?'selected':''}>${esc(cmClub(m.home).short||'H')}</option><option value="a" ${g.t==='a'?'selected':''}>${esc(cmClub(m.away).short||'A')}</option></select><div class="cmg_w"><input class="cmg_n" value="${esc(p?p.name:'')}" data-pid="${p?p.id:''}" placeholder="Type player name" maxlength="50" autocomplete="off"><div class="cmg_s"></div></div><label class="cmg_og" title="Own goal"><input type="checkbox" class="cmg_o" ${g.og?'checked':''}>OG</label><button type="button" class="cmg_x" data-cmgrm aria-label="Remove">×</button></div>`};
  return`<div class="fld full" data-gh="${m.home}" data-ga="${m.away}"><span>Goal scorers</span><div id="cmgl">${(m.goals||[]).filter(g=>g.p&&A.pid.get(g.p)).map(row).join('')}</div><div class="row"><button type="button" class="btn sm" data-cmgadd="h">+ ${esc(cmClub(m.home).name)} goal</button><button type="button" class="btn sm" data-cmgadd="a">+ ${esc(cmClub(m.away).name)} goal</button></div><template id="cmgtpl">${row({t:'h'})}</template></div>`}
function cmGoalSug(inp){const A=cmAll(),r=inp.closest('.cmg'),box=r.querySelector('.cmg_s'),wrap=inp.closest('[data-gh]');const t=r.querySelector('.cmg_t').value,og=r.querySelector('.cmg_o').checked;
  const club=cmClub(wrap.dataset[(t==='h')!==og?'gh':'ga']);const q=nrm(inp.value);inp.dataset.pid='';
  if(!q){box.innerHTML='';return}const sq=new Set(club?club.sq:[]);
  const ps=A.players.filter(p=>nrm(p.name).includes(q)).sort((a,b)=>(sq.has(b.id)-sq.has(a.id))||a.name.localeCompare(b.name)).slice(0,6);
  box.innerHTML=ps.length?ps.map(p=>`<button type="button" data-cmgpick="${p.id}">${esc(p.name)} <small class="mute">${esc(p.pos)}${sq.has(p.id)?' · in squad':''}</small></button>`).join(''):'<p class="mute" style="margin:4px 0;font-size:13px">No player with that name.</p>'}
function cmReadGoals(m){const A=cmAll(),out=[];let bad=false;document.querySelectorAll('#cmgl .cmg').forEach(r=>{const t=r.querySelector('.cmg_t').value,inp=r.querySelector('.cmg_n'),og=r.querySelector('.cmg_o').checked;if(!inp.value.trim())return;
  let p=A.pid.get(inp.dataset.pid);if(!p){const hit=A.players.filter(x=>nrm(x.name)===nrm(inp.value));if(hit.length===1)p=hit[0]}
  if(!p){bad=true;inp.classList.add('bad');return}out.push({t,n:p.name,p:p.id,og:og||undefined})});
  if(bad){toast('Pick each scorer from the player list.');return null}
  const v=Object.fromEntries(new FormData(document.querySelector('#cmgl').closest('form')));const H=out.filter(g=>g.t==='h').length,Aw=out.filter(g=>g.t==='a').length;
  if(H>+v.hs||Aw>+v.as){toast('More scorers than goals. Check the scorers match the score.');return null}return out}
const cmGoalTxt=g=>{const p=g.p&&cmAll().pid.get(g.p);return esc(p?p.name:g.n)+(g.og?' (OG)':'')};
function cmScorers(ms){const t={};const P=cmAll().pid;for(const m of ms)for(const g of m.goals||[]){if(g.og||!g.p)continue;const club=g.t==='h'?m.home:m.away;const k=g.p||('n:'+nrm(g.n)+'|'+club);(t[k]=t[k]||{n:(P.get(g.p)||g).n||(P.get(g.p)||{}).name||g.n,p:g.p,club,g:0}).g++}return Object.values(t).sort((a,b)=>b.g-a.g||a.n.localeCompare(b.n))}
const cmFx=(m,top,attr)=>`<div class="cmfx${attr?' click':''}"${attr||''}>${top?`<div class="cmfxt">${top}</div>`:''}<div class="cmfxh">${cmH(m.home)}</div><div class="cmfxs">${cmScore(m)}</div><div class="cmfxa">${cmA(m.away)}</div>${(m.goals||[]).length?`<div class="cmfxg r">${m.goals.filter(g=>g.t==='h').map(cmGoalTxt).join('<br>')}</div><div class="cmfxg c">⚽</div><div class="cmfxg">${m.goals.filter(g=>g.t==='a').map(cmGoalTxt).join('<br>')}</div>`:''}</div>`;
const cmName=id=>{const c=cmClub(id);return c?esc(c.name):'<span class="mute">Removed club</span>'};
const cmBadge=(c,sz)=>badge({c1:c.c1||cmCol(c.name||''),c2:c.c2||'#ffffff',short:c.short||'',name:c.name,logo:c.logo},sz);
function cmView(){const A=cmAll(),can=!!cmMe(),mine=cmMine();
  const tabs=[['rank','Rankings'],['clubs','Clubs'],['players','Players'],['results','Results'],['comps','Cups & leagues']];
  let h=`<div class="cmh"><h1>Community</h1>${can?'<button class="btn pri" data-cmmenu>+ Add</button>':''}</div><div class="cmtabs">${tabs.map(([k,l])=>`<button data-cmtab="${k}" class="${cmTab===k?'on':''}">${l}</button>`).join('')}</div>`;
  if(!can)h+=`<p class="mute" style="margin:0 0 12px">Sign in to Claude to register a club and add results.</p>`;
  if(cmTab==='rank'){const t=cmTable(A.clubs.map(c=>c.id),A.matches);
    h+=`<div class="cmbox">`+(t.length?`<table class="tbl cmt"><thead><tr><th>#</th><th>Club</th><th class="n">P</th><th class="n x">W</th><th class="n x">D</th><th class="n x">L</th><th class="n x">GF</th><th class="n x">GA</th><th class="n">GD</th><th class="n">Pts</th><th class="x">Form</th></tr></thead><tbody>${t.map((r,i)=>`<tr class="click${r.c.own===cmMe()?' me':''}" data-cmclub="${r.id}"><td>${i+1}</td><td class="nm">${cmBadge(r.c,22)} ${esc(r.c.name)}</td><td class="n">${r.P}</td><td class="n x">${r.W}</td><td class="n x">${r.D}</td><td class="n x">${r.L}</td><td class="n x">${r.F}</td><td class="n x">${r.A}</td><td class="n">${r.F-r.A>0?'+':''}${r.F-r.A}</td><td class="n"><b>${r.Pts}</b></td><td class="x">${r.form.slice(-5).join(' ')}</td></tr>`).join('')}</tbody></table>`:'<p class="pad mute">No clubs yet.</p>')+'</div>'}
  if(cmTab==='clubs'){h+=cmBox(A.clubs.length?`<div class="tw"><table class="tbl cmt"><thead><tr><th>Club</th><th>Manager</th><th class="n">Players</th></tr></thead><tbody>${[...A.clubs].sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<tr class="click${c.own===cmMe()?' me':''}" data-cmclub="${c.id}"><td class="nm">${cmBadge(c,22)} ${esc(c.name)}</td><td>${cmMgrName(c)}</td><td class="n">${c.sq.length}</td></tr>`).join('')}</tbody></table></div>`:'<p class="pad mute">No clubs yet.</p>')}
  if(cmTab==='players'){if(admin()&&D)h+=`<p class="mute" style="margin:0 14px 8px">Main squad: ${proN(D.players)}/${PRO_MAX} pro · ${amN(D.players)}/${AM_MAX} amateur. Tap Call up to bring an amateur player into the main squad.</p>`;h+=cmBox(`<div class="cmsearch"><input id="cmq" placeholder="Search name or club" value="${esc(cmQ)}" autocomplete="off" style="width:100%"></div><div id="cmpl">${cmPlayersHTML()}</div>`)}
  if(cmTab==='results'){const up=A.res.filter(r=>!cmDone(r)&&cmClub(r.home)&&cmClub(r.away)).sort((a,b)=>(a.date||'~').localeCompare(b.date||'~'));
    const row=(m,ed)=>cmFx(m,[cmDT(m.date),esc(m.comp||'Friendly')].filter(Boolean).join(' · ')+(ed?' · <b>Edit</b>':''),ed?` data-cmeditres="${m.id}|${m.own}"`:'');
    h+=(up.length?`<p class="mute" style="margin:0 14px 6px">Upcoming</p>`+cmBox(up.map(m=>row(m,cmCanEdit(m.own))).join('')):'')+(up.length?`<p class="mute" style="margin:0 14px 6px">Played</p>`:'')+cmBox(A.matches.length?A.matches.slice(0,100).map(m=>row(m,!m.cid&&cmCanEdit(m.own))).join(''):'<p class="pad mute">No results yet.</p>')}
  if(cmTab==='comps'){h+=cmBox(A.comps.length?`<div class="tw"><table class="tbl cmt"><thead><tr><th>Name</th><th class="x">Format</th><th class="n x">Teams</th><th class="n">Played</th><th>Leader</th></tr></thead><tbody>${A.comps.map(c=>{const pl=c.fx.filter(f=>f.hs!=null&&f.hs!=='').length;let lead='';if(c.champ)lead='🏆 '+cmA(c.champ);else if(c.type==='ko'||c.type==='gk')lead=pl?'In progress':'–';else{const t=cmTable(c.teams,c.fx.filter(cmDone),{h2h:true,byes:cmByes(c)});lead=t[0]&&pl?cmA(t[0].id):'–'}
    return`<tr class="click" data-cmcomp="${c.id}"><td class="nm">${esc(c.name)}</td><td class="x">${CMFMT[c.type]||'League'}</td><td class="n x">${c.teams.length}</td><td class="n">${pl}/${c.fx.length}</td><td>${lead}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="pad mute">No competitions yet. Create one, pick the teams, and the fixtures are made for you.</p>')}
  return h}
function cmPlayersHTML(){const A=cmAll(),q=nrm(cmQ);const GT={};for(const s of cmScorers(A.matches))if(s.p)GT[s.p]=(GT[s.p]||0)+s.g;let ps=A.players.map(p=>({...p,cn:p.clubs.map(id=>cmClub(id).name).join(', ')}));
  if(q)ps=ps.filter(p=>nrm(p.name).includes(q)||nrm(p.cn).includes(q));ps.sort((a,b)=>'GDMF'.indexOf(a.pos[0])-'GDMF'.indexOf(b.pos[0])||a.name.localeCompare(b.name));
  const pages=Math.max(1,Math.ceil(ps.length/50));if(cmPg>=pages)cmPg=pages-1;const sl=ps.slice(cmPg*50,cmPg*50+50);
  if(!ps.length)return'<p class="pad mute">No players found.</p>';
  return`<div class="tw"><table class="tbl cmt"><thead><tr><th>Pos</th><th>Name</th><th class="n">Gls</th><th class="n">Rating</th><th class="n">Value</th><th>Clubs</th><th class="x">Staff of</th><th></th></tr></thead><tbody>${sl.map(p=>`<tr class="${p.own===cmMe()?'me':''}"><td>${esc(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="n">${GT[p.id]||''}</td><td class="n">${cmRt(p.perf.rating)}</td><td class="n">${cmRM(p.perf.value)}</td><td style="white-space:normal">${p.clubs.length?p.clubs.map(id=>`<a href="#" class="natlk" data-cmclub="${id}">${esc(cmClub(id).name)}</a>`).join(', '):'<span class="mute">Free agent</span>'} <small class="mute">(${p.clubs.length}/${CMMAX})</small></td><td class="x" style="white-space:normal">${[...p.mgrOf.map(id=>[id,'']),...p.astOf.map(id=>[id,' (asst)'])].map(([id,s])=>`<a href="#" class="natlk" data-cmclub="${id}">${esc(cmClub(id).name)}</a>${s}`).join(', ')}</td><td style="white-space:nowrap">${p.own===cmMe()?'<button class="btn sm" data-cmnew="me">Edit</button> ':''}${admin()&&D?(D.players.some(x=>x.cmId===p.id)?'<span class="mute" style="font-size:13px">In main squad</span>':`<button class="btn sm pri" data-cmcall="${p.id}">Call up</button>`):''}</td></tr>`).join('')}</tbody></table></div>${pages>1?`<div class="pager pad row"><button class="btn" data-cmpg="-1" ${cmPg?'':'disabled'}>Prev</button><span class="mute">Page ${cmPg+1} of ${pages}</span><button class="btn" data-cmpg="1" ${cmPg<pages-1?'':'disabled'}>Next</button></div>`:''}`}
const cmBox=b=>`<div class="cmbox">${b}</div>`;
function cmMenu(){cmModal=null;const A=cmAll(),meP=A.pid.get(cmMe());const it=[['me',meP?'My player profile':'Become a player',meP?'Edit your player details':'Name and position'],['club','Register club','Name, logo and manager'],...(admin()||A.clubs.some(cmCanRun)?[['result','Add match','Friendly: set time now, score later']]:[]),['comp','Create competition','League or knockout, fixtures made for you']];
  openModal('Add',`<div class="cmmenu">${it.map(([k,t,s])=>`<button data-cmnew="${k}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>`,'Community')}
(()=>{const st=document.createElement('style');st.textContent=`.cmh{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:12px 0 6px;padding:0 14px}.cmh h1{margin:0;font-size:24px}
.cmtabs{display:flex;gap:18px;overflow-x:auto;border-bottom:1px solid var(--line);margin:0 0 12px;padding:0 14px;scrollbar-width:none}.cmtabs::-webkit-scrollbar{display:none}
.cmtabs button{background:none;border:0;border-bottom:2px solid transparent;padding:8px 0;color:var(--mute);font-weight:600;font-size:15px;white-space:nowrap;border-radius:0;min-height:0}
.cmtabs button.on{color:var(--ink);border-bottom-color:var(--c1)}
.cmbox{margin:0 10px 16px;background:var(--p2);border:1px solid var(--line);border-radius:6px;overflow-x:auto}
.cmt td,.cmt th{padding:10px 8px}.cmt .nm{white-space:nowrap}.cmt .nm img,.cmt .nm svg{vertical-align:middle;margin-right:6px}
.cmchips{display:flex;flex-wrap:wrap;gap:6px;font-weight:400}.cmchip{display:inline-flex;align-items:center;gap:6px;background:var(--p3,#2a2f39);border:1px solid var(--line);border-radius:16px;padding:3px 4px 3px 8px;font-size:14px}.cmchip button{background:none;border:0;color:var(--mute);font-size:18px;line-height:1;padding:0 6px;min-height:0}.cmchip svg,.cmchip img{vertical-align:middle}
.cmsug{display:grid;gap:4px}.cmsug button{text-align:left;background:var(--p2);border:1px solid var(--line);border-radius:4px;padding:8px 10px;color:var(--ink);font-weight:400}.cmsug svg,.cmsug img{vertical-align:middle;margin-right:6px}
.cmfx{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:4px 10px;padding:10px 12px;border-top:1px solid var(--line)}.cmfx.click{cursor:pointer}.cmfx.click:hover{background:var(--p3)}.cmfxt{grid-column:1/-1;font-size:12px;color:var(--mute);text-align:center}.cmfxh{text-align:right;min-width:0}.cmfxa{min-width:0}.cmfxs{text-align:center;min-width:44px}
.cmfxg{font-size:12px;color:var(--mute);line-height:1.5}.cmfxg.r{text-align:right}.cmfxg.c{text-align:center}
.cmg_w{position:relative;min-width:0}.cmg_s{display:grid;gap:3px;margin-top:3px}.cmg_s button{text-align:left;background:var(--p2);border:1px solid var(--line);border-radius:4px;padding:7px 8px;color:var(--ink);font-weight:400}.cmg_n.bad{border-color:#e5484d}
.cmg{display:grid;grid-template-columns:66px minmax(0,1fr) auto auto;align-items:start!important;gap:5px;align-items:center;margin-bottom:6px;font-weight:400}.cmg select,.cmg input{min-width:0;width:100%;padding-left:6px;padding-right:4px}.cmg_m{-moz-appearance:textfield}.cmg_m::-webkit-inner-spin-button{display:none}.cmg_og{display:flex;gap:3px;align-items:center;font-size:12px;font-weight:400}.cmg_x{background:none;border:0;color:var(--mute);font-size:20px;padding:0 4px;min-height:0}
.cmtm{display:inline-flex;align-items:center;gap:6px;max-width:100%}.cmtm>:not(svg):not(img){overflow:hidden;text-overflow:ellipsis}.cmtm.r{justify-content:flex-end}.cmtm svg,.cmtm img{flex:none}
.cmcal{border:1px solid var(--line);border-radius:6px;padding:8px;font-weight:400;max-width:360px}.cmcal_h{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.cmcal_h button{background:none;border:0;color:var(--ink);font-size:22px;padding:2px 12px;min-height:0}
.cmcal_g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}.cmcal_g i{font-style:normal;font-size:12px;color:var(--mute);padding:2px 0}.cmcal_g button{background:none;border:1px solid transparent;border-radius:50%;aspect-ratio:1;color:var(--ink);padding:0;min-height:0;font-size:14px}.cmcal_g button.td{border-color:var(--line)}.cmcal_g button.on{background:var(--c1);color:var(--on1);font-weight:700}
.cmcal_t{display:flex;align-items:center;gap:6px;margin-top:8px}.cmcal_t select{width:auto;min-width:0;padding:4px 6px}.cmcal_s{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;font-size:14px}
.cmrt{display:inline-block;min-width:34px;text-align:center;border-radius:4px;padding:1px 5px;font-size:13px}.cmrt.bad{background:#5a1d1d;color:#ffb4b4}.cmrt.avg{background:#4a3f12;color:#ffe08a}.cmrt.good{background:#163f26;color:#9be3b0}.cmrt.top{background:#0f5132;color:#fff}
.cmsearch{padding:10px}.cmsearch input{width:100%}
.cmmenu{display:grid;gap:8px;padding:12px}.cmmenu button{display:grid;gap:2px;text-align:left;padding:12px 14px;background:var(--p2);border:1px solid var(--line);border-radius:6px;color:var(--ink)}.cmmenu small{color:var(--mute);font-weight:400}
@media(max-width:640px){.cmt .x{display:none}.cmt td,.cmt th{padding:10px 6px}}`;document.head.appendChild(st)})();
/* modals */
function cmClubModal(id){cmModal=()=>cmClubModal(id);const A=cmAll(),c=cmClub(id);if(!c){closeModal();cmModal=null;return}const ed=cmCanEdit(c.own),sqd=cmCanSquad(c),run=cmCanRun(c),am=cmCanAsst(c);
  const ps=c.sq.map(x=>A.pid.get(x)).sort((a,b)=>'GDMF'.indexOf(a.pos[0])-'GDMF'.indexOf(b.pos[0])||a.name.localeCompare(b.name));
  const ms=A.matches.filter(m=>m.home===id||m.away===id);const all=cmTable(A.clubs.map(x=>x.id),A.matches);const t=all.find(r=>r.id===id)||{P:0,W:0,D:0,L:0,Pts:0};
  const rank=all.findIndex(r=>r.id===id)+1;
  openModal(c.name,`<div class="clubc">${cmBadge(c,64)}<div class="pad"><div class="rec r4">${[['Rank','#'+rank],['Played',t.P],['W-D-L',t.W+'-'+t.D+'-'+t.L],['Points',t.Pts]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div><p style="margin:8px 0 0"><span class="mute">Manager:</span> <b>${cmMgrName(c)}</b></p><p style="margin:4px 0 0"><span class="mute">Assistants:</span> ${c.asst.length?c.asst.map(x=>`<b>${esc(A.pid.get(x).name)}</b>${am?` <button class="cmg_x" data-cmastrm="${id}|${x}" aria-label="Remove assistant">×</button>`:''}`).join(', '):'<span class="mute">none</span>'}</p></div></div>
  ${sqd||run||ed||am?`<div class="pad row">${run?`<button class="btn" data-cmnew="result" data-cmfor="${id}">Add match</button>`:''}${am&&c.asst.length<3?`<button class="btn" data-cmpick="${id}" data-cmmode="asst">Add assistant</button>`:''}${ed?`<button class="btn" data-cmeditc="${id}">Edit club</button><button class="btn" data-cmdelc="${id}">Delete club</button>`:''}</div>`:''}
  <h3 class="pad" style="margin:0">Squad (${ps.length})</h3>${ps.length?`<div class="tw"><table class="tbl cmt"><thead><tr><th>Pos</th><th>Name</th><th class="n x">Apps</th><th class="n">Gls</th><th class="n">Rating</th><th class="n">Value</th><th></th></tr></thead><tbody>${['GK','DF','MF','FW'].map(g=>{const L=ps.filter(p=>p.pos===g);return L.length?`<tr><td colspan="7" class="mute" style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;padding-top:12px">${CMPG[g]}</td></tr>`+L.map(p=>`<tr><td>${esc(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="n x">${p.perf.n}</td><td class="n">${p.perf.goals||''}</td><td class="n">${cmRt(p.perf.rating)}</td><td class="n">${cmRM(p.perf.value)}</td><td>${sqd?`<button class="cmg_x" data-cmrm="${id}|${p.id}" aria-label="Remove from squad" title="Remove from squad">×</button>`:''}</td></tr>`).join(''):''}).join('')}</tbody></table></div>`:'<p class="pad mute">No players yet. Players join by choosing this club in their player profile.</p>'}
  <h3 class="pad" style="margin:0">Results</h3>${ms.length?ms.slice(0,30).map(m=>cmFx(m,[cmDT(m.date),esc(m.comp)].filter(Boolean).join(' · '))).join(''):'<p class="pad mute">No results yet.</p>'}`,'Community club',c.c1)}
const cmClubOpts=(sel,onlyMine)=>{const A=cmAll();return[...A.clubs].filter(c=>!onlyMine||cmCanRun(c)).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<option value="${c.id}" ${sel===c.id?'selected':''}>${esc(c.name)}</option>`).join('')};
let cmLogoSt={};
function cmClubForm(id){cmModal=null;const A=cmAll();const c=id?cmClub(id):{name:'',logo:null,mgr:''};cmLogoSt={logo:c.logo||null};
  const mg=[...A.players].sort((a,b)=>a.name.localeCompare(b.name));
  openModal(id?'Edit club':'Register a community club',`<form id="cmf_club" class="frm pad" data-id="${id||''}" data-own="${id?c.own:''}">
  <label class="fld full"><span>Club name</span><input name="name" value="${esc(c.name)}" maxlength="40" required autocomplete="off"></label>
  ${logoField(c.logo)}
  <label class="fld full"><span>Manager</span><select name="mgr" required><option value="">Choose manager…</option>${mg.map(p=>`<option value="${p.id}" ${c.mgr===p.id?'selected':''}>${esc(p.name)}${p.id===cmMe()?' (you)':''}</option>`).join('')}</select></label>
  <p class="mute full" style="margin:0">${mg.length?'Only the manager can add players to the club.':'No community players yet. The manager must tap "Become a player" first.'}</p>
  <div class="row full"><button class="btn pri" type="submit" ${mg.length?'':'disabled'}>${id?'Save':'Register club'}</button><button class="btn" type="button" data-close>Cancel</button></div></form>`,'Community');bindLogo(cmLogoSt);const rm=$('lg_rm');if(rm)rm.onclick=()=>{cmLogoSt.logo=null;$('lg_prev').innerHTML='<span class="mute">No logo uploaded</span>';rm.remove()}}
let cmPcl=[];
function cmPclUI(){const A=cmAll(),q=nrm(($('cmpcq')||{}).value||''),ch=$('cmpcc'),sg=$('cmpcs');if(!ch)return;
  ch.innerHTML=cmPcl.length?cmPcl.map(id=>{const c=cmClub(id);return c?`<span class="cmchip">${cmBadge(c,16)} ${esc(c.name)}<button type="button" data-cmpcrm="${id}" aria-label="Remove">×</button></span>`:''}).join(''):'<span class="cmchip">Free agent</span>';
  const full=cmPcl.length>=CMMAX;$('cmpcq').hidden=full;$('cmpcn').textContent=cmPcl.length+'/'+CMMAX;
  const left=A.clubs.filter(c=>!cmPcl.includes(c.id)&&(!q||nrm(c.name).includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
  sg.innerHTML=!full&&q?(left.length?left.slice(0,8).map(c=>`<button type="button" data-cmpcadd="${c.id}">${cmBadge(c,18)} ${esc(c.name)}</button>`).join(''):'<p class="mute" style="margin:6px 0">No registered club matches.</p>'):''}
async function cmMyName(){let n='';try{if(typeof KC_WEB!=='undefined'&&KC_WEB&&KC_WEB.userName)n=KC_WEB.userName()}catch(e){}if(!n&&myId&&NAMES[myId])n=NAMES[myId];if(!n&&usr&&myId&&usr.profiles){try{const ps=await usr.profiles([myId]);n=(ps&&ps[myId]&&ps[myId].name)||''}catch(e){}}return String(n||'').trim().slice(0,50)||'Player'}
async function cmAutoJoin(){if(!cmPaid()){toast('Only paid members can become a community player.');page='membership';render();return}const d=cmMine();if(d.player&&d.player.name){cmProfileForm();return}
  const name=await cmMyName();openModal('Become a community player',`<div class="pad legal"><p>You will appear in the community Players list as <b>${esc(name)}</b>, a midfielder with no club. Other KDH FC fans will see your name and player profile.</p><p class="mute">We keep this under our <button type="button" class="lnk" data-legal="privacy">Privacy Policy</button> and the Personal Data Protection Act 2010 (PDPA). You can change or remove it any time from My player profile.</p><div class="row"><button class="btn pri" id="cm_ok">I agree, add me</button><button class="btn" data-close>Cancel</button></div></div>`);
  $('cm_ok').onclick=()=>{closeModal();const d2=cmMine();d2.player={name,pos:'MF',clubs:[],cat:{},consentAt:new Date().toISOString()};cmSave(d2,`You're now a community player as ${name}. Tap My player profile to change your name or position.`)}}
function cmProfileForm(){cmModal=null;if(!cmPaid()){toast('Only paid members can become a community player.');page='membership';render();return}
  const p=(CM[cmMe()]||{}).player||{name:'',pos:'MF'};const has=!!p.name;cmPcl=(p.clubs||[]).filter(id=>cmClub(id)).slice(0,CMMAX);
  openModal(has?'My player profile':'Become a community player',`<form id="cmf_me" class="frm pad">
  <label class="fld"><span>Name</span><input name="name" value="${esc(p.name)}" maxlength="50" required autocomplete="off"></label>
  <label class="fld"><span>Position</span><select name="pos">${Object.entries(POSN).map(([k,v])=>`<option value="${k}" ${p.pos===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <div class="fld full"><span>Clubs I play for (<b id="cmpcn"></b>) ${''}<button type="button" class="btn sm" data-cmpcfa>Free agent</button></span><div id="cmpcc" class="cmchips"></div><input id="cmpcq" placeholder="Type a club name to add" autocomplete="off"><div id="cmpcs" class="cmsug"></div></div>
  <p class="mute full" style="margin:0">Pick up to ${CMMAX} clubs, or tap Free agent if you have no club.</p>
  <div class="row full"><button class="btn pri" type="submit">${has?'Save':'Become a player'}</button>${has?'<button class="btn" type="button" data-cmdelme>Delete my profile</button>':''}<button class="btn" type="button" data-close>Cancel</button></div></form>`,'Community');cmPclUI()}
function cmPickForm(clubId,mode){const A=cmAll(),c=cmClub(clubId);const asst=mode==='asst';if(asst?!cmCanAsst(c):!cmCanSquad(c))return;cmModal=()=>cmPickForm(clubId,mode);
  const q=nrm(cmPickQ);const skip=new Set(asst?c.staff:c.sq);const ps=A.players.filter(p=>!skip.has(p.id)&&(!q||nrm(p.name).includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
  openModal((asst?'Add assistant to ':'Add player to ')+c.name,`<div class="pad"><input id="cmpq" placeholder="Type player name" value="${esc(cmPickQ)}" autocomplete="off" style="width:100%"></div>
  <p class="pad mute" style="margin:0">${asst?`Up to 3 assistants (${c.asst.length}/3). Assistants can add players and enter results, like the manager.`:`A player can be in up to ${CMMAX} clubs.`}</p>
  <div id="cmpkl">${ps.length?`<div class="tw"><table class="tbl"><tbody>${ps.slice(0,60).map(p=>{const full=!asst&&p.clubs.length>=CMMAX;return`<tr><td>${esc(p.pos)}</td><td class="nm">${esc(p.name)}</td>${asst?'':`<td class="n mute">${p.clubs.length}/${CMMAX}</td>`}<td>${full?'<span class="mute">Full</span>':`<button class="btn pri" data-${asst?'cmast':'cmadd'}="${clubId}|${p.id}">Add</button>`}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="pad mute">No players found.</p>'}</div>
  <div class="pad row"><button class="btn" data-cmclub="${clubId}">Back to club</button></div>`,'Community',c.c1);const el=$('cmpq');if(el&&cmPickQ){el.focus();el.setSelectionRange(el.value.length,el.value.length)}}
let cmPickQ='';
function cmResultForm(forClub,editId,editOwn){cmModal=null;let r=null;if(editId){r=cmAll().res.find(x=>x.id===editId&&x.own===editOwn);if(!r||!cmCanEdit(r.own))return}
  const mine=cmClubOpts(r?r.home:forClub,true),all=cmClubOpts(r?r.away:'');if(!r&&!mine){toast('Register a club first.');return}if(cmAll().clubs.length<2){toast('At least two clubs must be registered.');return}
  openModal(r?'Edit match':'Add a match',`<form id="cmf_result" class="frm pad" data-id="${r?r.id:''}" data-own="${r?r.own:''}">
  <label class="fld"><span>Home team</span><select name="home" required>${r||admin()?cmClubOpts(r?r.home:forClub):mine}</select></label>
  <label class="fld"><span>Away team</span><select name="away" required><option value="">Choose…</option>${all}</select></label>
  <label class="fld"><span>Home goals</span><input name="hs" type="number" min="0" max="50" inputmode="numeric" value="${r&&cmDone(r)?+r.hs:''}" placeholder="–"></label>
  <label class="fld"><span>Away goals</span><input name="as" type="number" min="0" max="50" inputmode="numeric" value="${r&&cmDone(r)?+r.as:''}" placeholder="–"></label>
  <div class="fld full"><span>Date and time (optional)</span>${cmCalHTML(r&&r.date||'')}</div>
  ${r?cmGoalsUI(r):''}
  <p class="mute full" style="margin:0">Leave the score empty for a match not played yet. You can add or change the date, time, score and goal scorers later.</p>
  <div class="row full"><button class="btn pri" type="submit">Save</button>${r?`<button class="btn" type="button" data-cmdelres="${r.id}|${r.own}">Delete</button>`:''}<button class="btn" type="button" data-close>Cancel</button></div></form>`,'Community')}
let cmSel=[];
function cmTeamUI(){const A=cmAll(),q=nrm(($('cmtq')||{}).value||'');const ch=$('cmtc'),sg=$('cmts');if(!ch)return;
  ch.innerHTML=cmSel.length?cmSel.map(id=>{const c=cmClub(id);return c?`<span class="cmchip">${cmBadge(c,16)} ${esc(c.name)}<button type="button" data-cmtrm="${id}" aria-label="Remove">×</button></span>`:''}).join(''):'<span class="mute">No teams yet. Type a club name below.</span>';
  $('cmtn').textContent=cmSel.length;
  const left=A.clubs.filter(c=>!cmSel.includes(c.id)&&(!q||nrm(c.name).includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
  sg.innerHTML=q?(left.length?left.slice(0,8).map(c=>`<button type="button" data-cmtadd="${c.id}">${cmBadge(c,18)} ${esc(c.name)}</button>`).join(''):'<p class="mute" style="margin:6px 0">No registered club matches.</p>'):''}
function cmCompForm(){cmModal=null;const A=cmAll();if(A.clubs.length<2){toast('At least two clubs must be registered.');return}cmSel=[];
  openModal('Create competition',`<form id="cmf_comp" class="frm pad">
  <label class="fld full"><span>Name</span><input name="name" maxlength="50" required placeholder="e.g. Piala Kampung 2026" autocomplete="off"></label>
  <label class="fld full"><span>Format</span><select name="type"><option value="rr">League (play each team once)</option><option value="rr2">League (home and away)</option><option value="ko">Knockout cup</option><option value="sw">Swiss system</option><option value="gk">Groups + knockout (World Cup style)</option></select></label>
  <label class="fld" data-cmopt="sw" hidden><span>Swiss rounds</span><input name="nr" type="number" min="1" max="20" placeholder="Auto" inputmode="numeric"></label>
  <label class="fld" data-cmopt="gk" hidden><span>Number of groups</span><input name="ng" type="number" min="1" max="16" placeholder="Auto (about 4 per group)" inputmode="numeric"></label>
  <label class="fld" data-cmopt="gk" hidden><span>Teams through per group</span><select name="q"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option></select></label>
  <div class="fld full"><span>Teams (<b id="cmtn">0</b>) <button type="button" class="btn sm" data-cmtall>Add all ${A.clubs.length}</button></span><div id="cmtc" class="cmchips"></div><input id="cmtq" placeholder="Type a club name to add" autocomplete="off"><div id="cmts" class="cmsug"></div></div>
  <p class="mute full" style="margin:0" id="cmfmt"></p>
  <div class="row full"><button class="btn pri" type="submit">Create and make fixtures</button><button class="btn" type="button" data-close>Cancel</button></div></form>`,'Community');
  const TIP={rr:'Every team plays every other team once. Odd number of teams: one team rests each round.',rr2:'Every team plays every other team home and away. Odd number: one team rests each round.',ko:'Random draw. Byes are given if the number of teams needs them. Each round is drawn when the last one finishes.',sw:'Each round pairs teams on similar points who have not met. Odd number: lowest team gets a bye (counts as a win).',gk:'Teams are drawn into groups and play each other once. The top teams in each group go into a seeded knockout.'};
  const sel=$('cmf_comp').querySelector('[name=type]');const up=()=>{document.querySelectorAll('[data-cmopt]').forEach(el=>el.hidden=el.dataset.cmopt!==sel.value);$('cmfmt').textContent='Fixtures are made automatically. '+TIP[sel.value]+(sel.value==='ko'?'':' Teams level on points are split by head-to-head.')+' Set dates, times and scores later on each match.'};sel.onchange=up;up();cmTeamUI()}
function cmCompModal(id){cmModal=()=>cmCompModal(id);const c=cmAll().comps.find(x=>x.id===id);if(!c){closeModal();cmModal=null;return}const ed=cmCanEdit(c.own),anyFx=cmCanComp(c);
  const done=c.fx.filter(f=>f.hs!=null&&f.hs!=='');let h='';
  {const P=cmAll().pid,nm=id=>P.get(id)?esc(P.get(id).name):'<span class="mute">Unknown</span>';const co=(c.co||[]).filter(x=>P.get(x));
   h+=`<p class="pad" style="margin:0"><span class="mute">Organiser:</span> <b>${nm(c.own)}</b><br><span class="mute">Co-admins:</span> ${co.length?co.map(x=>`<b>${nm(x)}</b>${ed?` <button class="cmg_x" data-cmcorm="${c.id}|${x}" aria-label="Remove co-admin">×</button>`:''}`).join(', '):'<span class="mute">none</span>'}${ed&&co.length<3?` <button class="btn sm" data-cmco="${c.id}">Add co-admin</button>`:''}</p>`}
  if(c.champ)h+=`<p class="pad" style="margin:0;font-size:18px">🏆 Champion: <b>${cmA(c.champ)}</b></p>`;
  const tb=(title,t,q)=>`<h3 class="pad" style="margin:0">${title}</h3><div class="tw"><table class="tbl cmt"><thead><tr><th>#</th><th>Club</th><th class="n">P</th><th class="n x">W</th><th class="n x">D</th><th class="n x">L</th><th class="n">GD</th><th class="n">Pts</th></tr></thead><tbody>${t.map((r,i)=>`<tr${q&&i<q?' class="me"':''}><td>${i+1}</td><td class="nm">${cmBadge(r.c,18)} ${esc(r.c.name)}</td><td class="n">${r.P}</td><td class="n x">${r.W}</td><td class="n x">${r.D}</td><td class="n x">${r.L}</td><td class="n">${r.F-r.A}</td><td class="n"><b>${r.Pts}</b></td></tr>`).join('')}</tbody></table></div>`;
  if(c.type==='gk')cmGroupTables(c).forEach((t,i)=>{h+=tb('Group '+GL(i),t,c.q)});
  else if(c.type!=='ko')h+=tb(c.type==='sw'?'Standings · round '+Math.max(0,...c.fx.map(f=>f.rd))+' of '+c.nr:'Table',cmTable(c.teams,done,{h2h:true,byes:cmByes(c)}));
  if(c.type!=='ko')h+=`<p class="pad mute" style="margin:0;font-size:13px">Level on points: head-to-head first, then goal difference, then goals scored.${c.type==='gk'?' Top '+c.q+' of each group go through.':''}${c.type==='sw'?' A bye counts as a win.':''}</p>`;
  const rds=[...new Set(c.fx.map(f=>f.rd))].sort((a,b)=>a-b);
  {const sc=cmScorers(done).slice(0,10);if(sc.length)h+=`<h3 class="pad" style="margin:0">Top scorers</h3><div class="tw"><table class="tbl cmt"><tbody>${sc.map((s,i)=>`<tr><td>${i+1}</td><td class="nm">${esc(s.n)}</td><td>${cmA(s.club)}</td><td class="n"><b>${s.g}</b></td></tr>`).join('')}</tbody></table></div>`}
  h+=`<h3 class="pad" style="margin:0">Fixtures and results</h3><p class="pad mute" style="margin:0">${anyFx?'Tap a match to set the date, time, score and scorers.':'Only the organiser and co-admins enter results.'}</p>`;
  for(const rd of rds){const fs=c.fx.filter(f=>f.rd===rd).sort((a,b)=>(a.g||0)-(b.g||0)||(a.date||'~').localeCompare(b.date||'~')),by=[...((c.byes||{})[rd]||[]),...((c.sbye||{})[rd]||[])];
    h+=`<p class="pad" style="margin:0"><b>${cmRoundName(c,rd)}</b></p><div>${fs.map(f=>cmFx(f,[cmDT(f.date)||(cmCanComp(c)?'Tap to set time':''),c.type==='gk'&&!f.ko?'Group '+GL(f.g):''].filter(Boolean).join(' · '),cmCanComp(c)?` data-cmfxe="${c.id}|${f.id}"`:'')).join('')}${by.map(b=>`<div class="cmfx"><div class="cmfxt">${cmA(b)} · ${c.type==='sw'?'bye (counts as a win)':'bye to next round'}</div></div>`).join('')}</div>`}
  if(ed)h+=`<div class="pad row">${done.length?'':'<button class="btn" data-cmregen="'+c.id+'">Redraw fixtures</button>'}<button class="btn" data-cmdelcomp="${c.id}">Delete competition</button></div>`;
  openModal(c.name,h,(CMFMT[c.type]||'League')+' · '+c.teams.length+' teams · '+done.length+'/'+c.fx.length+' played')}
function cmFxForm(cid,fid){const c=cmAll().comps.find(x=>x.id===cid);if(!c)return;const f=c.fx.find(x=>x.id===fid);if(!f||!cmCanComp(c))return;cmModal=null;const ko=cmIsKo(c,f),sc=cmDone(f);
  openModal(cmClub(f.home).name+' v '+cmClub(f.away).name,`<form id="cmf_fx" class="frm pad" data-c="${cid}" data-f="${fid}">
  <div class="fld full"><span>Date and time</span>${cmCalHTML(f.date||'')}</div>
  <label class="fld"><span>${cmName(f.home)} goals</span><input name="hs" type="number" min="0" max="50" inputmode="numeric" value="${sc?+f.hs:''}" placeholder="–"></label>
  <label class="fld"><span>${cmName(f.away)} goals</span><input name="as" type="number" min="0" max="50" inputmode="numeric" value="${sc?+f.as:''}" placeholder="–"></label>
  ${ko?`<label class="fld full"><span>If a draw: penalty winner</span><select name="pw"><option value="">–</option><option value="${f.home}" ${f.pw===f.home?'selected':''}>${cmName(f.home)}</option><option value="${f.away}" ${f.pw===f.away?'selected':''}>${cmName(f.away)}</option></select></label>`:''}
  ${cmGoalsUI(f)}
  <p class="mute full" style="margin:0">Leave the score empty if the match isn't played yet. </p>
  <div class="row full"><button class="btn pri" type="submit">Save</button><button class="btn" type="button" data-cmcomp="${cid}">Back</button></div></form>`,c.name)}
function cmCoForm(cid){const A=cmAll(),c=A.comps.find(x=>x.id===cid);if(!c||!cmCanEdit(c.own))return;cmModal=()=>cmCoForm(cid);const q=nrm(cmPickQ);const skip=new Set([c.own,...(c.co||[])]);
  const ps=A.players.filter(p=>!skip.has(p.id)&&(!q||nrm(p.name).includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
  openModal('Add co-admin',`<div class="pad"><input id="cmpq" placeholder="Type player name" value="${esc(cmPickQ)}" autocomplete="off" style="width:100%"></div><p class="pad mute" style="margin:0">Up to 3 co-admins (${(c.co||[]).length}/3). Co-admins can enter dates, scores and scorers.</p>
  <div>${ps.length?`<div class="tw"><table class="tbl"><tbody>${ps.slice(0,60).map(p=>`<tr><td>${esc(p.pos)}</td><td class="nm">${esc(p.name)}</td><td><button class="btn pri" data-cmcoadd="${cid}|${p.id}">Add</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="pad mute">No players found.</p>'}</div>
  <div class="pad row"><button class="btn" data-cmcomp="${cid}">Back</button></div>`,c.name);const el=$('cmpq');if(el&&cmPickQ){el.focus();el.setSelectionRange(el.value.length,el.value.length)}}
function cmMakeFx(c){c.champ=null;c.byes={};c.sbye={};
  if(c.type==='ko'){const r=cmKoRound(cmShuffle(c.teams),1,c.start);r.fx.forEach(f=>f.ko=true);c.fx=r.fx;c.byes={1:r.byes};if(!c.fx.length)cmAdvanceKo(c)}
  else if(c.type==='sw'){c.fx=[];c.nr=Math.max(1,Math.min(c.nr||Math.ceil(Math.log2(c.teams.length))+1,c.teams.length-1));cmSwissPair(c,1)}
  else if(c.type==='gk'){const G=Math.max(1,Math.min(c.ng||1,Math.floor(c.teams.length/2)));const S=cmShuffle(c.teams);c.groups=Array.from({length:G},()=>[]);S.forEach((t,i)=>c.groups[i%G].push(t));c.q=Math.max(1,Math.min(c.q||2,Math.min(...c.groups.map(g=>g.length))));c.fx=[];
    c.groups.forEach((g,i)=>{for(const f of cmRoundRobin(g,false,c.start,c.gap)){f.g=i;c.fx.push(f)}})}
  else c.fx=cmRoundRobin(c.teams,c.type==='rr2',c.start,c.gap)}
const CMFMT={rr:'League',rr2:'League (home & away)',ko:'Knockout',sw:'Swiss',gk:'Groups + knockout'};
const GL=i=>String.fromCharCode(65+i);
/* owner doc lookup for edits by admin */
function cmDocOf(own){const d=CM[own];return d?{clubs:[],results:[],comps:[],...clone(d)}:null}
function cmSaveFor(own,d,msg){if(own===cmMe())return cmSave(d,msg);if(!admin()||!db)return false;d.updated=Date.now();CM[own]=clone(d);CMC=null;db.doc('community/'+own).set(CM[own]).then(()=>msg&&toast(msg)).catch(()=>toast('Could not save. Only the owner can change this.'));render();if(cmModal&&$('modal').classList.contains('open'))cmModal();return true}
document.addEventListener('submit',e=>{const f=e.target;if(!f.id||!f.id.startsWith('cmf_'))return;e.preventDefault();e.stopImmediatePropagation();const v=Object.fromEntries(new FormData(f));const A=cmAll();
  if(f.id==='cmf_club'){const id=f.dataset.id,own=f.dataset.own||cmMe();const d=id?cmDocOf(own):cmMine();if(!d)return;const name=v.name.trim();if(!name)return;
    if(A.clubs.some(c=>c.id!==id&&nrm(c.name)===nrm(name))){toast('A club with that name is already registered.');return}
    if(!v.mgr||!A.pid.has(v.mgr)){toast('Choose a manager from the community players.');return}
    const w=name.replace(/[^A-Za-z0-9 ]/g,' ').split(/\s+/).filter(x=>x&&!/^(fc|fa|sc)$/i.test(x));let sh=(w.length>1?w.map(x=>x[0]).join(''):(w[0]||name)).toUpperCase().slice(0,3);if(sh.length<3)sh=(sh+(w[w.length-1]||'').slice(1).toUpperCase()+'XXX').slice(0,3);
    const rec={name,short:sh,logo:okLogo(cmLogoSt.logo)?cmLogoSt.logo:null,mgr:v.mgr};
    if(id){const c=d.clubs.find(x=>x.id===id);if(!c)return;Object.assign(c,rec)}else{if(d.clubs.length>=10){toast('You can register up to 10 clubs.');return}d.clubs.push({id:uid('cc'),...rec,at:Date.now()})}
    closeModal();cmSaveFor(own,d,id?'Club saved':'Club registered');return}
  if(f.id==='cmf_me'){if(!cmPaid()){toast('Only paid members can become a community player.');return}const d=cmMine();const name=v.name.trim();if(!name)return;
    const old=d.player||{},cat={...(old.cat||{})},now=Date.now();for(const id of cmPcl)if(!(old.clubs||[]).includes(id)||!cat[id])cat[id]=now;for(const k of Object.keys(cat))if(!cmPcl.includes(k))delete cat[k];
    d.player={...old,name,pos:v.pos,clubs:cmPcl.slice(0,CMMAX),cat};closeModal();cmSave(d,'Player profile saved');return}
  if(f.id==='cmf_result'){if(!v.away||v.home===v.away){toast('Choose two different teams.');return}if((v.hs==='')!==(v.as==='')){toast('Enter both scores, or leave both empty.');return}
    const id=f.dataset.id,own=f.dataset.own||cmMe();if(!id&&!cmCanRun(cmClub(v.home))){toast('One team must be your club.');return}
    const d=id?cmDocOf(own):cmMine();if(!d)return;const same=id&&v.hs!==''&&(()=>{const o=d.results.find(x=>x.id===id);return o&&o.home===v.home&&o.away===v.away})();const gl=same?cmReadGoals({home:v.home,away:v.away}):[];if(gl===null)return;const rec={goals:gl,home:v.home,away:v.away,hs:v.hs===''?null:+v.hs,as:v.as===''?null:+v.as,date:v.date||''};
    if(id){const r=d.results.find(x=>x.id===id);if(!r)return;Object.assign(r,rec)}else d.results.push({id:uid('r'),...rec});closeModal();cmSaveFor(own,d,'Match saved');return}
  if(f.id==='cmf_fx'){const cid=f.dataset.c,fid=f.dataset.f;const comp=cmAll().comps.find(y=>y.id===cid);const fx=comp&&comp.fx.find(y=>y.id===fid);if(!fx||!cmCanComp(comp)){toast('Only the organiser and co-admins can enter results.');return}
    if((v.hs==='')!==(v.as==='')){toast('Enter both scores, or leave both empty.');return}
    if(v.hs!==''&&cmIsKo(comp,fx)&&+v.hs===+v.as&&!v.pw){toast('Draw in a knockout: choose the penalty winner.');return}
    const gl=v.hs===''?[]:cmReadGoals(fx);if(gl===null)return;
    const x=cmMine();x.fxr=x.fxr||{};x.fxr[cid+'|'+fid]={date:v.date||'',goals:gl,hs:v.hs===''?null:+v.hs,as:v.as===''?null:+v.as,pw:v.hs!==''&&+v.hs===+v.as&&cmIsKo(comp,fx)?v.pw:null,at:Date.now()};
    cmModal=()=>cmCompModal(cid);cmSave(x,'Match saved');cmCompModal(cid);return}
  if(f.id==='cmf_comp'){const teams=[...cmSel];if(teams.length<2){toast('Pick at least two teams.');return}if(teams.length>64){toast('Up to 64 teams.');return}
    const d=cmMine();if(d.comps.length>=20){toast('You can run up to 20 competitions.');return}
    if(v.type==='sw'&&teams.length<3){toast('Swiss needs at least 3 teams.');return}if(v.type==='gk'&&teams.length<4){toast('Groups + knockout needs at least 4 teams.');return}
    const c={id:uid('k'),name:v.name.trim(),type:v.type,start:'',gap:7,teams,at:Date.now()};if(v.type==='sw')c.nr=+v.nr||0;if(v.type==='gk'){c.ng=+v.ng||Math.max(1,Math.round(teams.length/4));c.q=+v.q||2}cmMakeFx(c);d.comps.push(c);
    closeModal();cmSave(d,'Competition created with '+c.fx.length+' fixtures');cmTab='comps';render();setTimeout(()=>cmCompModal(c.id),50);return}
},true);

document.addEventListener('input',e=>{if(e.target.id==='cmpcq'){cmPclUI();return}if(e.target.classList&&e.target.classList.contains('cmg_n')){e.target.classList.remove('bad');cmGoalSug(e.target);return}if(e.target.id==='cmtq'){cmTeamUI();return}if(e.target.id==='cmpq'){cmPickQ=e.target.value;const m=cmModal;clearTimeout(cmPickForm.t);cmPickForm.t=setTimeout(()=>{if(m)m()},200);return}if(e.target.id==='cmq'){cmQ=e.target.value;cmPg=0;const el=$('cmpl');if(el)el.innerHTML=cmPlayersHTML()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cmtab],[data-cmnew],[data-cmclub],[data-cmcomp],[data-cmeditc],[data-cmdelc],[data-cmeditp],[data-cmdelp],[data-cmdelres],[data-cmfx],[data-cmregen],[data-cmdelcomp],[data-cmpg],[data-cmall],[data-cmmenu],[data-cmgadd],[data-cmgrm],[data-cmgpick],[data-cmast],[data-cmastrm],[data-cmcall],[data-cmpcadd],[data-cmpcrm],[data-cmpcfa],[data-cmco],[data-cmcoadd],[data-cmcorm],[data-cmfxe],[data-cmtadd],[data-cmtrm],[data-cmtall],[data-cmeditres],[data-cmpick],[data-cmadd],[data-cmrm],[data-cmdelme]');if(!b)return;const d=b.dataset;e.stopPropagation();
  if(d.cmmenu!==undefined){cmMenu();return}
  if(d.cmgadd){const tp=$('cmgtpl');if(!tp)return;const el=tp.content.firstElementChild.cloneNode(true);el.querySelector('.cmg_t').value=d.cmgadd;$('cmgl').appendChild(el);el.querySelector('.cmg_n').focus();return}
  if(d.cmgpick){const r=b.closest('.cmg'),inp=r.querySelector('.cmg_n'),p=cmAll().pid.get(d.cmgpick);if(p){inp.value=p.name;inp.dataset.pid=p.id;inp.classList.remove('bad')}r.querySelector('.cmg_s').innerHTML='';return}
  if(d.cmgrm!==undefined){b.closest('.cmg').remove();return}
  if(d.cmfxe){const [ci,fi]=d.cmfxe.split('|');cmFxForm(ci,fi);return}
  if(d.cmtadd){if(!cmSel.includes(d.cmtadd))cmSel.push(d.cmtadd);const q=$('cmtq');if(q){q.value='';q.focus()}cmTeamUI();return}
  if(d.cmtrm){cmSel=cmSel.filter(x=>x!==d.cmtrm);cmTeamUI();return}
  if(d.cmtall!==undefined){cmSel=cmAll().clubs.map(c=>c.id);cmTeamUI();return}
  if(d.cmeditres){const [ri,ro]=d.cmeditres.split('|');cmResultForm(null,ri,ro);return}
  if(d.cmtab){cmTab=d.cmtab;render();return}
  if(d.cmpg){cmPg+=+d.cmpg;const el=$('cmpl');if(el)el.innerHTML=cmPlayersHTML();return}
  if(d.cmall!==undefined){const bx=[...document.querySelectorAll('#cmf_comp input[name=t]')];const on=bx.some(x=>!x.checked);bx.forEach(x=>x.checked=on);return}
  if(d.cmnew){if(!cmMe()){toast('Sign in to Claude to add to Community.');return}({club:()=>cmClubForm(),me:()=>cmAutoJoin(),result:()=>cmResultForm(d.cmfor),comp:()=>cmCompForm()})[d.cmnew]();return}
  if(d.cmclub){cmClubModal(d.cmclub);return}
  if(d.cmcomp){cmCompModal(d.cmcomp);return}
  if(d.cmeditc){cmClubForm(d.cmeditc);return}
  if(d.cmclub&&e.target.tagName==='A')e.preventDefault();
  if(d.cmpick){cmPickQ='';cmPickForm(d.cmpick,d.cmmode);return}
  if(d.cmadd||d.cmrm){const [cl,pl]=(d.cmadd||d.cmrm).split('|');if(d.cmrm&&!b.dataset.sure){b.dataset.sure='1';b.textContent='Remove?';b.style.fontSize='13px';return}const c=cmClub(cl);if(!cmCanSquad(c)){toast('Only the manager or assistants can change the squad.');return}const p=cmAll().pid.get(pl);
    if(d.cmadd){if(!p)return;if(p.clubs.length>=CMMAX){toast(p.name+' is already in '+CMMAX+' clubs, the maximum.');return}}
    const x=cmMine();x.sqops=x.sqops||{};const L=(x.sqops[cl]||[]).filter(o=>o.p!==pl);L.push({p:pl,a:d.cmadd?1:0,at:Date.now()});x.sqops[cl]=L;
    cmSave(x,d.cmadd?(p.name+' added to '+c.name):'Player removed from squad');return}
  if(d.cmpcadd){if(cmPcl.length<CMMAX&&!cmPcl.includes(d.cmpcadd))cmPcl.push(d.cmpcadd);const q=$('cmpcq');if(q)q.value='';cmPclUI();return}
  if(d.cmpcrm){cmPcl=cmPcl.filter(x=>x!==d.cmpcrm);cmPclUI();return}
  if(d.cmpcfa!==undefined){cmPcl=[];const q=$('cmpcq');if(q)q.value='';cmPclUI();return}
  if(d.cmcall){if(!admin()||!D)return;const p=cmAll().pid.get(d.cmcall);if(!p)return;if(D.players.some(x=>x.cmId===p.id)){toast(p.name+' is already in the main squad');return}
    if(amN(D.players)>=AM_MAX){toast(`The main squad already has ${AM_MAX} amateur players, the maximum.`);return}
    D.players.push({id:uid('p'),name:p.name,pos:p.pos||'MF',nat:'MAS',num:null,amateur:true,cmId:p.id,from:'Community'});persist();render();toast(`${p.name} called up to the main squad (${amN(D.players)}/${AM_MAX} amateur)`);return}
  if(d.cmco){cmPickQ='';cmCoForm(d.cmco);return}
  if(d.cmcoadd||d.cmcorm){const [ci,pl]=(d.cmcoadd||d.cmcorm).split('|');const comp=cmAll().comps.find(y=>y.id===ci);if(!comp||!cmCanEdit(comp.own))return;if(d.cmcorm&&!b.dataset.sure){b.dataset.sure='1';b.textContent='Remove?';return}
    const x=cmDocOf(comp.own),cc=x&&x.comps.find(y=>y.id===ci);if(!cc)return;let L=(cc.co||[]).filter(y=>y!==pl);if(d.cmcoadd){if(L.length>=3){toast('Up to 3 co-admins.');return}L.push(pl)}cc.co=L;
    cmModal=()=>cmCompModal(ci);cmSaveFor(comp.own,x,d.cmcoadd?'Co-admin added':'Co-admin removed');cmCompModal(ci);return}
  if(d.cmast||d.cmastrm){const [cl,pl]=(d.cmast||d.cmastrm).split('|');const c=cmClub(cl);if(!cmCanAsst(c)){toast('Only the manager can choose assistants.');return}if(d.cmastrm&&!b.dataset.sure){b.dataset.sure='1';b.textContent='Remove?';return}
    const x=c.mgr===cmMe()?cmMine():(cmDocOf(c.mgr)||{clubs:[],results:[],comps:[]});x.assts=x.assts||{};let L=(x.assts[cl]||[]).filter(y=>y!==pl&&c.asst.includes(y));if(d.cmast){if(L.length>=3){toast('A club can have up to 3 assistants.');return}L.push(pl)}x.assts[cl]=L;
    cmModal=()=>cmClubModal(cl);cmSaveFor(c.mgr,x,d.cmast?'Assistant added':'Assistant removed');cmClubModal(cl);return}
  if(d.cmdelc){const c=cmClub(d.cmdelc);if(!c||!cmCanEdit(c.own)||!sure())return;const x=cmDocOf(c.own);x.clubs=x.clubs.filter(y=>y.id!==c.id);closeModal();cmModal=null;cmSaveFor(c.own,x,'Club deleted');return}
  if(d.cmdelme!==undefined){if(!sure())return;const x=cmMine();delete x.player;closeModal();cmSave(x,'Player profile deleted');return}
  if(d.cmdelres){const [id,own]=d.cmdelres.split('|');if(!cmCanEdit(own)||!sure())return;const x=cmDocOf(own);x.results=x.results.filter(r=>r.id!==id);closeModal();cmSaveFor(own,x,'Match deleted');return}
  const [cid,fid]=(d.cmfx||d.cmregen||d.cmdelcomp||'').split('|');const comp=cmAll().comps.find(c=>c.id===cid);if(!comp||!cmCanEdit(comp.own))return;const x=cmDocOf(comp.own),c=x.comps.find(y=>y.id===cid);
  if(d.cmfx){const f=c.fx.find(y=>y.id===fid);if(!f)return;const hs=$('h_'+fid).value,as=$('a_'+fid).value,pw=$('p_'+fid)?$('p_'+fid).value:'';
    if(hs===''&&as===''){delete f.hs;delete f.as;delete f.pw}else{if(hs===''||as===''){toast('Enter both scores.');return}f.hs=+hs;f.as=+as;f.pw=+hs===+as&&cmIsKo(c,f)?pw||null:null;if(cmIsKo(c,f)&&+hs===+as&&!pw){toast('Draw in a knockout: choose the penalty winner.');return}}
    const msg=cmProgress(c)||'Score saved';
    cmSaveFor(comp.own,x,msg);return}
  if(d.cmregen){if(comp.fx.some(cmDone))return;c.v=(c.v||0)+1;cmMakeFx(c);cmSaveFor(comp.own,x,'Fixtures redrawn');return}
  if(d.cmdelcomp){if(!sure())return;x.comps=x.comps.filter(y=>y.id!==cid);closeModal();cmModal=null;cmSaveFor(comp.own,x,'Competition deleted');return}
},true);
VIEWS.comm=function(){return cmView()};
ICONS.comm='M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2 20c0-3 2.2-5 5-5s5 2 5 5 M12 20c0-3 2.2-5 5-5s5 2 5 5';
cmLoadLocal();

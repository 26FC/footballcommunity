/* Kedah Club app. */
{
/* ---------- helpers ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#6b7280';
const lum=c=>{c=hex(c);const v=[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const on=c=>lum(c)>.55?'#111317':'#ffffff';
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const $=id=>document.getElementById(id);
const clone=o=>JSON.parse(JSON.stringify(o));
const KEY='kedah-club-app-v1';
const ME={c1:'#0f7a3a',c2:'#f5c400',pat:1};
const POSN={GK:'Goalkeeper',DF:'Defender',MF:'Midfielder',FW:'Forward'};
const PG={GK:'G',DF:'D',MF:'M',FW:'A'};
const COMPS=['Super League','FA Cup','Malaysia Cup','Friendly'];
const NATN={TUR:'Türkiye',MAR:'Morocco',JAM:'Jamaica',ALG:'Algeria',GPE:'Guadeloupe',ITA:'Italy',URU:'Uruguay',COD:'DR Congo',GUI:'Guinea',MLI:'Mali',ALB:'Albania',STP:'São Tomé and Príncipe',CPV:'Cape Verde',PAR:'Paraguay',MEX:'Mexico',HUN:'Hungary',ANG:'Angola',BEL:'Belgium',RUS:'Russia',MAS:'Malaysia',ESP:'Spain',IRI:'Iran',NED:'Netherlands',BRA:'Brazil',AUS:'Australia',POR:'Portugal',SLO:'Slovenia',AZE:'Azerbaijan',GEQ:'Equatorial Guinea',ARG:'Argentina',COL:'Colombia',GHA:'Ghana',KOS:'Kosovo',FRA:'France',VEN:'Venezuela',SGP:'Singapore',PHI:'Philippines',NAM:'Namibia',CMR:'Cameroon',TLS:'Timor-Leste',BIH:'Bosnia and Herzegovina',NGR:'Nigeria',JPN:'Japan',JOR:'Jordan',GER:'Germany',UKR:'Ukraine',AFG:'Afghanistan',BDI:'Burundi',CUW:'Curaçao',BHR:'Bahrain',SEN:'Senegal',KOR:'South Korea',USA:'United States',MYA:'Myanmar',MTN:'Mauritania',MGL:'Mongolia',ENG:'England',HAI:'Haiti',CRO:'Croatia',NZL:'New Zealand',THA:'Thailand',LBR:'Liberia',CAM:'Cambodia',CIV:'Ivory Coast',MNE:'Montenegro',BRU:'Brunei',SCO:'Scotland',IDN:'Indonesia',GUA:'Guatemala',FIN:'Finland',KSA:'Saudi Arabia',ARM:'Armenia',GAM:'Gambia',SRB:'Serbia',QAT:'Qatar',UAE:'United Arab Emirates',IRQ:'Iraq',UZB:'Uzbekistan',CHN:'China',VIE:'Vietnam',IND:'India',HKG:'Hong Kong',KUW:'Kuwait',OMA:'Oman',TKM:'Turkmenistan',EGY:'Egypt',AUT:'Austria',GRE:'Greece',TUN:'Tunisia',ROU:'Romania',SYR:'Syria',SOM:'Somalia',PLE:'Palestine',LBY:'Libya',CAN:'Canada',SWE:'Sweden',SVK:'Slovakia',LTU:'Lithuania',DEN:'Denmark',LUX:'Luxembourg',GEO:'Georgia',TPE:'Chinese Taipei',IRL:'Republic of Ireland',MLT:'Malta',WAL:'Wales',SSD:'South Sudan',YEM:'Yemen',BFA:'Burkina Faso',BUL:'Bulgaria',ECU:'Ecuador',CHA:'Chad',KEN:'Kenya',TJK:'Tajikistan',GAB:'Gabon',POL:'Poland',NIR:'Northern Ireland',CZE:'Czech Republic',NIG:'Niger',TOG:'Togo',MAD:'Madagascar',SLE:'Sierra Leone',CHI:'Chile',NOR:'Norway',CGO:'Congo',PRK:'North Korea',SUI:'Switzerland',BOL:'Bolivia',BAH:'Bahamas',CRC:'Costa Rica',GBS:'Guinea-Bissau',KGZ:'Kyrgyzstan',LAO:'Laos',MKD:'North Macedonia',NCL:'New Caledonia',SUR:'Suriname',TAN:'Tanzania',UGA:'Uganda',DOM:'Dominican Republic',FIJ:'Fiji',HON:'Honduras',MWI:'Malawi',PAN:'Panama',PER:'Peru',PUR:'Puerto Rico',RSA:'South Africa',SDN:'Sudan',ZAM:'Zambia',ZIM:'Zimbabwe',ISL:'Iceland',COM:'Comoros',BRB:'Barbados'};
const FLIST=['4-3-3','4-2-3-1','4-4-2','4-1-4-1','4-3-2-1','4-1-2-1-2','4-5-1','4-2-2-2','4-4-1-1','4-2-4','4-3-1-2','4-2-1-3','4-1-2-2-1','4-1-3-2','4-1-2-3','3-4-3','3-5-2','3-4-2-1','3-4-1-2','3-5-1-1','3-2-4-1','5-3-2','5-4-1','5-2-3','5-2-2-1'];
function buildForm(code){const L=code.split('-').map(Number),def=L[0],att=L[L.length-1],mids=L.slice(1,-1),k=mids.length,out=[['GK',50,90]];
  const xs=n=>{if(n===1)return[50];const m=n>=5?9:n===4?13:n===3?24:34;return Array.from({length:n},(_,i)=>m+(100-2*m)*i/(n-1))};
  const dl={3:['CB','CB','CB'],4:['LB','CB','CB','RB'],5:['LWB','CB','CB','CB','RWB']}[def];
  xs(def).forEach((x,i)=>out.push([dl[i],x,def===5&&(i===0||i===4)?66:def===4&&(i===0||i===3)?71:76]));
  mids.forEach((n,j)=>{const deep=k>1&&j===0,high=k>1&&j===k-1,y=k===1?48:62-30*(j/(k-1));let lab;
    if(n===1)lab=[deep?'DM':high?'AM':'CM'];
    else if(n===2)lab=deep?['DM','DM']:high?['AM','AM']:['CM','CM'];
    else if(n===3)lab=high?['LW','AM','RW']:['CM','CM','CM'];
    else if(n===4)lab=def===3&&!high?['LWB','CM','CM','RWB']:high&&k>1&&mids[0]<=2&&def===3?['LM','AM','AM','RM']:['LM','CM','CM','RM'];
    else lab=def===3?['LWB','CM','CM','CM','RWB']:['LM','CM','CM','CM','RM'];
    xs(n).forEach((x,i)=>out.push([lab[i],x,y]))});
  const al={1:['ST'],2:['ST','ST'],3:['LW','ST','RW'],4:['LW','ST','ST','RW']}[att];
  xs(att).forEach((x,i)=>out.push([al[i],x,att===1?15:(al[i]==='ST'?17:23)]));
  return out}
const FORMS=Object.fromEntries(FLIST.map(c=>[c,buildForm(c)]));
const zone=y=>y>62?'DF':y>34?'MF':'FW';
const slots=()=>{const L=LT();return L.form==='Free'&&L.fpos&&L.fpos.length===11?L.fpos.map((p,i)=>[i===0?'GK':zone(p[1]),p[0],p[1]]):(FORMS[L.form]||FORMS['4-4-2'])};
const SLOTG={DF:'D',MF:'M',FW:'A',GK:'G',LB:'D',CB:'D',RB:'D',LWB:'D',RWB:'D',DM:'M',CM:'M',LM:'M',RM:'M',AM:'A',LW:'A',RW:'A',ST:'A'};

/* real Super League lists (reference data) */
const ageOf=d=>{const b=new Date(d+'T00:00:00'),n=new Date();let a=n.getFullYear()-b.getFullYear();if(n.getMonth()<b.getMonth()||(n.getMonth()===b.getMonth()&&n.getDate()<b.getDate()))a--;return a};
const MSL=REAL.map((c,i)=>({id:'c'+(i+1),name:c.n,short:c.s,c1:c.c1,c2:c.c2,pat:c.free?0:(i*3)%4,src:c.src,st:c.st||'',free:!!c.free,intl:!!c.intl,players:c.p.split(';').filter(Boolean).map(s=>{const[num,pos,nat,name,age,dob,detail,nat2,since,value]=s.split('|');return{num:+num||null,pos,nat,name,age:dob?ageOf(dob):age?+age:null,dob:dob||null,detail:detail||null,nat2:nat2||null,since:since||null,value:value||null}})}));
{const seen=new Set();for(const c of MSL)c.players=c.players.filter(p=>{const k=p.name+'|'+(c.intl?c.id:'');return!seen.has(k)&&seen.add(k)})}
for(const c of MSL)for(const p of c.players)p.key=c.id+'|'+p.name;
let ACC=null,ACD=null,ACU=null,ACM=null;const allClubs=()=>{if(ACC&&ACD===D&&ACU===(D&&D.updated))return ACC;ACD=D;ACU=D&&D.updated;ACM=null;return ACC=allClubs0()};const allClubs0=()=>{const E={};for(const e of (D&&D.clubEdits)||[])E[e.id]=e;const fx=c=>E[c.id]?{...c,...E[c.id],edited:true}:c;const cc=((D&&D.clubs)||[]).map(c=>({...c,players:[],custom:true,pat:c.pat??1}));const fa=MSL.filter(c=>c.free);return MSL.filter(c=>!c.free).map(fx).concat(cc,fa)};
const club=id=>id==='_us'?(D?{id:'_us',name:D.name,short:D.short||'KDH',...ME,logo:D.logo||null,players:[],own:true}:null):(()=>{const l=allClubs();if(!ACM){ACM=new Map();for(const c of l)ACM.set(c.id,c)}return ACM.get(id)})();
const FA_ID=()=>MSL.find(c=>c.free).id;
let EFF=null,EFFD=null,EFFS='',EFFK=null;
function effList(){const s=(D&&D.updated||'')+'|'+((D&&D.edits)||[]).length+'|'+((D&&D.dbPlayers)||[]).length;if(EFF&&EFFD===D&&EFFS===s)return EFF;EFFD=D;EFFS=s;EFFK=null;return EFF=effList0()}
function effList0(){const E={};for(const e of (D&&D.edits)||[])E[e.key]=e;const out=[],fa=MSL.find(c=>c.free);for(const p of (D&&D.dbPlayers)||[])out.push([club(p.club)||fa,{...p,age:p.dob?ageOf(p.dob):null,custom:true}]);for(const c0 of MSL){const c=club(c0.id)||c0;for(const o of c0.players){const e=E[o.key];if(!e){o.origDob=o.dob;out.push([c,o]);continue}const p={...o,...e,key:o.key,origDob:o.dob};if(e.dob)p.age=ageOf(e.dob);p.edited=true;out.push([e.club&&club(e.club)||c,p])}}return out}
const findKey=k=>{const l=effList();if(!EFFK){EFFK=new Map();for(const x of l)EFFK.set(x[1].key,x)}return EFFK.get(k)};
const inSquad=p=>team().players.some(x=>x.srcKey?x.srcKey===p.key:x.name===p.name);
const fromList=(c,p)=>({srcKey:p.key,name:p.name,num:p.num,pos:p.pos,nat:p.nat||'',nat2:p.nat2||null,detail:p.detail||null,dob:p.dob||null,age0:p.dob?null:p.age,ageSrc:c.free?'Transfermarkt':'FotMob',from:c.free?'Free agent':c.name,value:p.value||null});
const valTxt=v=>!v?'–':String(v).startsWith('~')?'≈ '+String(v).slice(1):String(v);
const kind=n=>n==='MAS'?'loc':n?'for':'unk';
const fitsKind=(n,k)=>{const t=kind(n);return t===k||t==='unk'};
const KINDN={loc:'Malaysian',for:'Foreign'};

/* ---------- state ---------- */
let mslS='',mslSD=1,mslCQ='',mslNQ='',mslK='loc',D=null,db=null,DOC=null,usr=null,canAdmin=false,mode='loading',asFan=false,note='',page='home',selSlot=null,mslClub='all',mslQ='',mslF='All',confirmReset=false,writing=Promise.resolve(),loadTimer=null;
const admin=()=>canAdmin&&!asFan;
let F={tier:null,name:'',squad:[],offers:[]},FDOC=null,fanLocal=true;const FKEY='kedah-club-fan-v1';
try{const j=localStorage.getItem(FKEY);if(j)F={...F,...JSON.parse(j)}}catch(e){}
const fanMode=()=>!admin()&&!!D;
let memQ='',ENTRIES=[],VOTES=[],EDB=null,VDB=null,PICKS=[],PDOC=null,pickSig='',TIERS=[],MEMBERS=[],MDOC=null,TDOC=null,myId=null,NAMES={},memSaved='';
const today=()=>new Date().toISOString().slice(0,10);
const tierOf=id=>{const t=TIERS.find(x=>x.id===id);if(!t||t.tier!=='top')return'basic';return t.until&&t.until<today()?'basic':'top'};
const myTier=()=>{if(!myId)return F.tier||'basic';return tierOf(myId)};
let PAY={price:9.9,days:30,qr:null,info:''},DECIDED={},PAYREQS=[],PRDOC=null,myReq=null;
const myUntil=()=>{const t=TIERS.find(x=>x.id===myId);return t&&t.tier==='top'?t.until||null:null};
const isTop=()=>myTier()==='top';
const validId=id=>id==='admin'||id==='me'&&isTop()||!!(D&&(D.adminIds||[]).includes(id))||tierOf(id)==='top';
const EUR_RM=4.55,BUDG0={basic:15000000,top:30000000};let BUDGETS={...BUDG0};
function saveTiers(){return TDOC?TDOC.set({list:TIERS,budgets:BUDGETS,pay:PAY,decided:DECIDED}):Promise.resolve()}
const myBudget=()=>+BUDGETS.top||BUDG0.top;
const mvRM=v=>{const n=valNum(v);return n?Math.round(n*EUR_RM/1000)*1000:0};
const costOf=p=>{if(p.deal)return+p.deal.fee||0;let v=p.value;if(!v&&p.srcKey){const f=findKey(p.srcKey);if(f)v=f[1].value}return mvRM(v)};
const spentNow=()=>F.squad.reduce((s,p)=>s+costOf(p),0);
const budgetLeft=()=>myBudget()-spentNow();
const fanTeam=()=>({name:F.name||'My team',short:F.short||(F.name||'MT').split(/\s+/).map(w=>w[0]).join('').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'MT',c1:F.c1||'#334155',c2:F.c2||'#f5c400',pat:1,logo:F.logo||null});
function saveMember(){if(!MDOC)return;const ft=fanTeam(),m={teamName:F.name||'',short:ft.short,c1:ft.c1,c2:ft.c2,logo:okLogo(ft.logo)?ft.logo:null,players:F.squad.length,spent:spentNow(),updated:new Date().toISOString().slice(0,10)};const sig=JSON.stringify([m.teamName,m.short,m.players,m.spent,m.c1,m.c2,(m.logo||'').length,(m.logo||'').slice(-40)]);if(sig===memSaved)return;memSaved=sig;MDOC.set(m).catch(()=>{})}
const canOffer=()=>admin()||(fanMode()&&isTop());
const team=()=>admin()?{players:D.players,offers:(D.offers=D.offers||[]),name:D.name,fan:false}:{players:F.squad,offers:F.offers,name:F.name||'My team',fan:true};
function savePicks(){if(!PDOC||(fanMode()&&!isTop()))return;const pl=F.squad.filter(p=>p.srcKey).map(p=>({k:p.srcKey,n:p.name}));const sig=JSON.stringify(pl);if(sig===pickSig)return;pickSig=sig;PDOC.set({players:pl,updated:new Date().toISOString().slice(0,10)}).catch(()=>{})}
function saveFan(){saveMember();savePicks();const body=clone(F);try{localStorage.setItem(FKEY,JSON.stringify(body))}catch(x){}if(FDOC&&!fanLocal)FDOC.set(body).catch(e=>{fanLocal=true;toast('Your team is saved on this device only.');render()})}
function saveTeam(){if(admin())persist();else saveFan()}
const LT=()=>{if(admin())return D;if(!F.xi)F.xi=Array(11).fill(null);if(!F.form)F.form='4-4-2';return F};
const LP=id=>team().players.find(p=>p.id===id);
const canEditL=()=>admin()||(fanMode()&&isTop());
const P=id=>(D&&D.players||[]).find(p=>p.id===id);
const opp=f=>f.oppId?club(f.oppId)||{name:f.oppName||'Opponent',short:'OPP',c1:'#4b5563',c2:'#9ca3af',pat:0}:{name:f.oppName||'Opponent',short:(f.oppName||'OPP').replace(/[^A-Za-z ]/g,'').split(/\s+/).filter(Boolean).map(w=>w[0]).join('').slice(0,3).toUpperCase()||'OPP',c1:'#4b5563',c2:'#9ca3af',pat:0};
const TLC={};
function textLogo(t,c1,c2){t=String(t||'').trim().toUpperCase();if(!t)return null;const k=t+'|'+c1+'|'+c2;if(TLC[k])return TLC[k];try{
  const W=240,H=276,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.save();x.scale(W/40,W/40);const p=new Path2D('M20 1L38 6V22C38 34 30 41 20 45C10 41 2 34 2 22V6Z');x.fillStyle=c1;x.fill(p);x.lineWidth=1.6;x.strokeStyle=c2;x.stroke(p);x.restore();
  const w=t.split(/\s+/),l2=w.length>1?w.pop():'',l1=w.join(' ');x.textAlign='center';x.textBaseline='middle';
  const fit=(s,px,y,col)=>{let f=px;x.font=`900 ${f}px Arial, Helvetica, sans-serif`;while(x.measureText(s).width>W*.74&&f>20){f-=2;x.font=`900 ${f}px Arial, Helvetica, sans-serif`}x.fillStyle=col;x.fillText(s,W/2,y)};
  if(l2){fit(l1,58,H*.40,c2);fit(l2,70,H*.64,'#ffffff')}else fit(l1,64,H*.5,c2);
  const o=document.createElement('canvas');o.width=80;o.height=92;o.getContext('2d').drawImage(cv,0,0,80,92);let u=o.toDataURL('image/webp',.9);if(!u.startsWith('data:image/webp'))u=o.toDataURL('image/png');return TLC[k]=u}catch(e){return null}}
const us=()=>({name:D.name,short:D.short||'KDH',...ME,logo:D.logo||(D.logoText?textLogo(D.logoText,ME.c1,ME.c2):null)});
function regAdmin(){if(canAdmin&&myId&&D&&!(D.adminIds||[]).includes(myId)){D.adminIds=[...(D.adminIds||[]),myId];persist()}}
function persist(){if(!D)return;D.updated=new Date().toISOString();const body=clone(D);if(JSON.stringify(body).length>240000){toast('Too much data to save. Remove a club logo or two.');return}
  if(mode==='online'){writing=writing.then(()=>DOC.set(body)).catch(e=>{toast(e&&e.code==='invalid_argument'?'You do not have permission to change this.':'Could not save. Check your connection.');if(e&&e.code==='invalid_argument'){canAdmin=false;render()}});}
  else{try{localStorage.setItem(KEY,JSON.stringify(body))}catch(e){}}}
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2800)}

/* ---------- derived stats ---------- */
const played=()=>(D.fixtures||[]).filter(f=>f.done).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
const upcoming=()=>(D.fixtures||[]).filter(f=>!f.done).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
const res=f=>f.gf>f.ga?'W':f.gf<f.ga?'L':'D';
function record(list){const r={p:0,w:0,d:0,l:0,gf:0,ga:0};for(const f of list){r.p++;r.gf+=f.gf;r.ga+=f.ga;r[res(f).toLowerCase()]++}r.pts=r.w*3+r.d;return r}
function pstats(){const s={};const g=id=>s[id]||(s[id]={apps:0,gl:0,as:0,matches:[]});
  for(const f of played()){for(const id of f.lineup||[])g(id).apps++,g(id).matches.push(f.id);for(const sc of f.scorers||[]){if(sc.pid&&!sc.og)g(sc.pid).gl++;if(sc.aid)g(sc.aid).as++}}return s}
const age=p=>p.dob?ageOf(p.dob):p.age0!=null?p.age0:p.born?new Date().getFullYear()-p.born:null;
const dobTxt=p=>p.dob?new Date(p.dob+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):null;
const fmtD=(d,o)=>{if(!d)return'Date to be set';const x=new Date(d+'T00:00:00');return isNaN(x)?esc(d):x.toLocaleDateString('en-GB',o||{weekday:'short',day:'numeric',month:'short',year:'numeric'})};

/* ---------- UI bits ---------- */
let bid=0;
const okLogo=l=>typeof l==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(l);
function badge(t,sz){sz=sz||28;if(t&&okLogo(t.logo))return`<img class="bdg logo" src="${t.logo}" width="${sz}" height="${Math.round(sz*1.15)}" alt="">`;const id='bg'+(bid++),c1=hex(t.c1),c2=hex(t.c2),sh='M20 1L38 6V22C38 34 30 41 20 45C10 41 2 34 2 22V6Z';
  const pat=[`<path d="M20 0H40V46H20Z" fill="${c2}"/>`,`<rect y="15" width="40" height="12" fill="${c2}"/>`,`<path d="M8 0h6v46H8zM20 0h6v46h-6zM32 0h6v46h-6z" fill="${c2}"/>`,`<path d="M0 30L40 4V18L0 44Z" fill="${c2}"/>`][(t.pat||0)%4];
  return`<svg class="bdg" width="${sz}" height="${Math.round(sz*1.15)}" viewBox="0 0 40 46" aria-hidden="true"><defs><clipPath id="${id}"><path d="${sh}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="46" fill="${c1}"/>${pat}</g><path d="${sh}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1.6"/><text x="20" y="28" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Barlow Semi Condensed,sans-serif" fill="#fff" stroke="#000" stroke-width="2.4" paint-order="stroke">${esc(String(t.short||'').slice(0,3))}</text></svg>`}
const ICONS={membership:'M3 7h18v11H3z M3 11h18 M7 15h4',vote:'M4 13h16v8H4z M8 13l2-9h4l2 9 M9.5 9l2 2 3-4',board:'M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0z M7 6H4a3 3 0 0 0 3 4 M17 6h3a3 3 0 0 1-3 4',members:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6 M17 8v6 M14 11h6',fclub:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',myteam:'M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z',home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',squad:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6 M16 11a2.5 2.5 0 1 0 0-5 M17 14c2.4.4 4 2.6 4 6',lineup:'M4 3h16v18H4z M4 12h16 M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',fixtures:'M4 5h16v15H4z M4 9h16 M8 3v4 M16 3v4',stats:'M5 20V10 M12 20V4 M19 20v-7',msl:'M4 5h16 M4 10h16 M4 15h16 M4 20h16',club:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'};
const ico=n=>`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
const PAGES0=[['home','Home'],['vote','Club vote'],['squad','Squad'],['lineup','Line-up'],['msl','Player list'],['board','Leaderboard'],['comm','Community'],['club','Club Info'],['members','Members']];
const pagesNow=()=>admin()?PAGES0:[['home','Home'],['vote','Club vote'],['myteam','My team'],['lineup','My line-up'],['msl','Player list'],['board','Leaderboard'],['comm','Community'],['fclub','Club Info'],['membership','Membership']];
const rchip=r=>`<span class="res ${r}">${r}</span>`;
const head=(t,sub,right)=>`<div class="ph"><div><h1>${t}</h1>${sub?`<p>${sub}</p>`:''}</div>${right||''}</div>`;
const card=(t,body,extra)=>`<section class="card ${extra||''}"><h3>${t}</h3>${body}</section>`;
const posTag=pos=>`<span class="pos ${PG[pos]||'M'}">${esc(pos)}</span>`;
const scoreLine=f=>f.ha==='A'?`${f.ga}–${f.gf}`:`${f.gf}–${f.ga}`;
const sides=f=>f.ha==='A'?[opp(f),us()]:[us(),opp(f)];

/* ---------- render ---------- */

const overviewHTML=()=>VIEWS.overview0();
const postWhen=t=>{const x=new Date(t);return isNaN(x)?'':x.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+' · '+x.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})};
let postsMore=false;
function postItem(p){const ed=admin()?`<div class="row pact"><button class="btn sm" data-editpost="${esc(p.id)}">Edit</button><button class="btn sm" data-delpost="${esc(p.id)}">Delete</button></div>`:'';
  return`<article class="post ${p.type==='ann'?'ann':''}">${p.type==='ann'?'<span class="ptag">Announcement</span>':''}<h4>${esc(p.title)}</h4><small class="mute">${postWhen(p.at)}${p.edited?' · edited':''}</small>${p.body?`<p class="pbody">${esc(p.body)}</p>`:''}${ed}</article>`}
function postsHTML(){const ps=(D.posts||[]).slice().sort((a,b)=>b.at.localeCompare(a.at)),ann=ps.filter(p=>p.type==='ann'),news=ps.filter(p=>p.type!=='ann'),shown=postsMore?news:news.slice(0,10);
  const empty=admin()?'Nothing posted yet. Use New post to share news with fans.':'No news from the club yet. Check back soon.';
  return`<div class="grid">${card('Announcements',ann.length?ann.map(postItem).join(''):`<p class="pad mute">${ps.length?'No announcements right now.':empty}</p>`,'wide')}${card('Latest posts',news.length?shown.map(postItem).join('')+(news.length>10&&!postsMore?'<div class="pad"><button class="btn" data-postsmore>Show older posts</button></div>':''):`<p class="pad mute">${ps.length?'No posts yet.':empty}</p>`,'wide')}</div>`}
function postForm(id){if(!admin())return;const p=id?(D.posts||[]).find(x=>x.id===id):{type:'post',title:'',body:''};if(!p)return;
  openModal(id?'Edit post':'New post',`<form id="pof" class="frm"><div class="fld full"><span>Type</span><div class="seg"><button type="button" data-ptyp="ann" class="${p.type==='ann'?'on':''}">Announcement</button><button type="button" data-ptyp="post" class="${p.type!=='ann'?'on':''}">Post</button></div></div><label class="fld full"><span>Title</span><input id="po_t" maxlength="120" required value="${esc(p.title)}" placeholder="e.g. Training resumes on Monday"></label><label class="fld full"><span>Message</span><textarea id="po_b" rows="6" maxlength="2000" placeholder="Write your message">${esc(p.body||'')}</textarea></label><p class="mute full" style="margin:0">Announcements stay at the top of Home until you delete them. Posts appear under Latest posts, newest first.</p><div class="row full"><button class="btn pri" type="submit">${id?'Save':'Publish'}</button><button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="poerr"></p></form>`,'Home',ME.c1);
  let typ=p.type==='ann'?'ann':'post';$('pof').querySelectorAll('[data-ptyp]').forEach(b=>b.onclick=()=>{typ=b.dataset.ptyp;$('pof').querySelectorAll('[data-ptyp]').forEach(x=>x.classList.toggle('on',x===b))});
  $('pof').onsubmit=e=>{e.preventDefault();const t=$('po_t').value.trim(),bd=$('po_b').value.trim();if(!t){$('poerr').textContent='Enter a title.';return}
    D.posts=D.posts||[];if(id){Object.assign(p,{type:typ,title:t,body:bd,edited:true})}else{D.posts.push({id:uid('n'),type:typ,title:t,body:bd,at:new Date().toISOString()});const n=D.posts.filter(x=>x.type!=='ann');if(n.length>60){const old=n.sort((a,b)=>a.at.localeCompare(b.at))[0];D.posts=D.posts.filter(x=>x!==old)}}
    persist();closeModal();render();toast(id?'Post updated':'Posted to Home')}}

const PGN={GK:['Goalkeepers','goalkeepers'],DF:['Defenders','defenders'],MF:['Midfielders','midfielders'],FW:['Forwards','forwards']};
function qState(ps){const c={GK:0,DF:0,MF:0,FW:0,open:0,asean:0,afc:0};for(const p of ps){if(c[p.pos]!=null)c[p.pos]++;const q=qcat(p);if(c[q]!=null)c[q]++}return c}
function qChips(ps){const c=qState(ps),ch=(k,v,ok)=>`<span class="qc ${ok?'':'bad'}">${k} <b>${v}</b></span>`;const bl=budgetLeft();return`<div class="qchips"><span class="qc bud ${bl<0?'bad':''}">Budget left <b>${rm(Math.max(0,bl))}</b> of ${rm(myBudget())}</span>${ch('GK',c.GK+'/'+CAP.GK,c.GK<=CAP.GK)}${ch('DF',c.DF+'/'+CAP.DF,c.DF<=CAP.DF)}${ch('MF',c.MF+'/'+CAP.MF,c.MF<=CAP.MF)}${ch('FW',c.FW+'/'+CAP.FW,c.FW<=CAP.FW)}${ch('Open passport',c.open+'/'+OPENMAX,c.open<=OPENMAX)}${ch('ASEAN',c.asean,c.asean>=1)}${ch('AFC',c.afc,c.afc>=1)}</div>`}
function qErr(p){if(admin())return'';const ps=F.squad,c=qState(ps);
  if(ps.length>=SQ30)return`Your team is full (${SQ30} players).`;
  if(CAP[p.pos]!=null&&c[p.pos]>=CAP[p.pos])return`Your team already has ${CAP[p.pos]} ${PGN[p.pos][1]}, the most allowed. Release one first.`;
  const q=qcat(p);if(q==='open'&&c.open>=OPENMAX)return`Your team already has ${OPENMAX} open passport players, the most allowed. Release one first.`;
  const left=SQ30-ps.length-1,need=(c.asean||q==='asean'?0:1)+(c.afc||q==='afc'?0:1);
  if(need>left)return`Keep a place for ${!c.asean&&q!=='asean'?'an ASEAN player':''}${need>1?' and ':''}${!c.afc&&q!=='afc'?'an AFC player':''}. Your team needs at least one of each.`;
  const cost=arguments.length>1?arguments[1]:mvRM(p.value);if(cost>budgetLeft())return`Not enough budget. ${p.name} costs ${rm(cost)} and you have ${rm(Math.max(0,budgetLeft()))} left. Release a player to free up budget.`;
  return''}

/* ---------- club name & logo vote ---------- */
const CT=()=>D&&D.contest||null;
const meId=()=>myId||(admin()?'admin':'me');
const ctEntries=()=>{const c=CT();if(!c)return[];return ENTRIES.filter(e=>e.cid===c.id&&okLogo(e.logo)&&validId(e.id)).map(e=>{let pts=0,n=0;for(const v of VOTES){if(v.cid!==c.id||!v.s||!validId(v.id))continue;const x=+v.s[e.id];if(x>=1&&x<=5){pts+=x;n++}}return{...e,pts,n}}).sort((x,y)=>y.pts-x.pts||(y.n?y.pts/y.n:0)-(x.n?x.pts/x.n:0)||String(x.at).localeCompare(String(y.at)))};
const myVotes=()=>{const c=CT(),v=VOTES.find(x=>x.id===meId()&&c&&x.cid===c.id);return v&&v.s||{}};
function saveEntry(e){if(!admin()&&!isTop()){payModal();return}e={...e,cid:CT().id,at:new Date().toISOString()};const i=ENTRIES.findIndex(x=>x.id===meId());const row={id:meId(),...e};if(i>=0)ENTRIES[i]=row;else ENTRIES.push(row);if(EDB&&myId)EDB.doc(myId).set(e).catch(()=>toast('Could not save your entry. You need Contributor access.'));render()}
function delEntry(id){ENTRIES=ENTRIES.filter(x=>x.id!==id);if(EDB&&id!=='me')EDB.doc(id).delete().catch(()=>toast('Could not remove the entry.'));render()}
function castVote(eid,pts){if(!admin()&&!isTop()){payModal();return}const c=CT();if(!c||!c.open)return;if(!admin()&&!isTop()){payModal();return}const s={...myVotes(),[eid]:pts};const i=VOTES.findIndex(x=>x.id===meId());const row={id:meId(),cid:c.id,s};if(i>=0)VOTES[i]=row;else VOTES.push(row);if(VDB&&myId)VDB.doc(myId).set({cid:c.id,s}).catch(()=>toast('Could not save your vote. You need Contributor access.'));render()}
function voteView(){const c=CT();
  if(!c){return head('Club vote','Fans choose the club name and logo')+(admin()?`<div class="grid">${card('Start a vote',`<form id="ctf" class="frm pad"><label class="fld full"><span>Title</span><input id="ct_t" maxlength="80" value="Choose our club name and logo"></label><label class="fld full"><span>Message to fans</span><textarea id="ct_m" rows="4" maxlength="800">Set your club name and upload your logo in Club Info, then submit it on the Club vote page. Everyone can give each entry 1 to 5 points. The entry with the most points wins.</textarea></label><label class="chk full"><input type="checkbox" id="ct_a" checked> Post this as an announcement on Home</label><div class="row full"><button class="btn pri" type="submit">Start the vote</button></div></form>`,'wide')}</div>`:`<div class="grid">${card('No vote running',`<p class="pad mute">There is no club vote at the moment. Check Home for news.</p>`,'wide')}</div>`)}
  const es=ctEntries(),mv=myVotes(),mine=es.find(e=>e.id===meId())||ENTRIES.find(e=>e.id===meId()&&e.cid===c.id),t=fanTeam(),win=!c.open&&es[0];
  const top=admin()?`<div class="row">${c.open?'<button class="btn" data-ctclose>Close the vote</button>':'<button class="btn" data-ctopen>Reopen</button><button class="btn" data-ctnew>New vote</button>'}</div>`:'';
  let h=head(esc(c.title),c.open?`Open · ${es.length} entr${es.length===1?'y':'ies'} · give each entry 1 to 5 points`:`Closed · ${es.length} entr${es.length===1?'y':'ies'}`,top)+'<div class="grid">';
  if(c.msg)h+=card('About this vote',`<p class="pad pbody" style="margin:0">${esc(c.msg)}</p>`,'wide');
  if(win)h+=card('Winner',`<div class="clubc">${badge(win,96)}<div class="kv"><span>Name</span><b>${esc(win.name)}</b><span>Points</span><b>${win.pts} from ${win.n} vote${win.n===1?'':'s'}</b></div>${admin()?`<div class="pad"><button class="btn pri" data-ctapply="${esc(win.id)}">Use as the official club name and logo</button></div>`:''}</div>`,'wide');
  if(c.open&&!admin()&&!isTop())h+=card('Members only',`<p class="pad" style="margin:0">Only members can enter and vote. You can still follow the ranking.</p><div class="pad"><button class="btn pri" data-paywall>Become a member · ${payPrice()}</button></div>`,'wide');
  if(c.open&&!admin()&&isTop()){const ok=okLogo(t.logo)&&F.name;
    h+=card('Your entry',`<div class="clubc">${badge(t,72)}<div class="pad"><p style="margin:0 0 8px"><b>${esc(t.name)}</b> <span class="mute">(${esc(t.short)})</span></p>${mine?'<p class="mute" style="margin:0 0 8px">Entered. If you change your name or logo in Club Info, update your entry.</p>':''}${ok?`<div class="row"><button class="btn pri" data-ctenter>${mine?'Update my entry':'Submit my name and logo'}</button>${mine?'<button class="btn" data-ctwithdraw>Withdraw</button>':''}<button class="btn" data-go="fclub">Edit in Club Info</button></div>`:`<p class="mute" style="margin:0 0 8px">Set your club name and upload a logo in Club Info first.</p><button class="btn" data-go="fclub">Go to Club Info</button>`}</div></div>`,'wide')}
  h+=card(c.open?'Entries · current ranking':'Final ranking',es.length?`<div class="entries">${es.map((e,i)=>{const own=e.id===meId()&&!admin(),my=+mv[e.id]||0;return`<div class="ent ${!c.open&&i===0?'win':''}"><div class="erank">${i+1}</div>${badge(e,64)}<div class="einfo"><b>${esc(e.name)}</b><small class="mute">${esc(e.short||'')}</small><div class="epts"><b>${e.pts}</b> pts · ${e.n} vote${e.n===1?'':'s'}</div>${c.open&&(admin()||isTop())?(own?'<small class="mute">Your entry</small>':`<div class="stars" role="group" aria-label="Points for ${esc(e.name)}">${[1,2,3,4,5].map(n=>`<button data-vote="${esc(e.id)}" data-pts="${n}" class="${my===n?'on':''}" aria-label="${n} point${n>1?'s':''}">${n}</button>`).join('')}</div>`):''}${admin()&&c.open?`<button class="btn sm" data-ctdel="${esc(e.id)}">Remove</button>`:''}</div></div>`}).join('')}</div>`:`<p class="pad mute">No entries yet.${admin()?' Fans submit their club name and logo from this page.':''}</p>`,'wide');
  return h+'</div>'}


const okImg=u=>typeof u==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
function shrinkImg(src,maxPx,png){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const r=Math.min(1,maxPx/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*r));cv.height=Math.max(1,Math.round(im.height*r));const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.imageSmoothingEnabled=!png;x.drawImage(im,0,0,cv.width,cv.height);
  if(png){const u=cv.toDataURL('image/png');if(u.length<150000){ok(u);return}}let q=.75,u=cv.toDataURL('image/jpeg',q);while(u.length>180000&&q>.3){q-=.1;u=cv.toDataURL('image/jpeg',q)}if(u.length>180000){no('That image is too large. Try a smaller screenshot.');return}ok(u)};im.onerror=()=>no('That image could not be read. Try a PNG or JPG.');im.src=src})}
const imgField=(id,label,cur,ph)=>`<div class="fld full"><span>${label}</span><div class="logoed"><span id="${id}_prev">${okImg(cur)?`<img class="imgprev" src="${cur}" alt="">`:'<span class="mute">No image yet</span>'}</span><button type="button" class="btn sm" id="${id}_btn">Upload image</button><input type="file" id="${id}_file" accept="image/*" class="vh" tabindex="-1" aria-hidden="true"></div><div id="${id}_paste" class="pastebox" contenteditable="true" role="textbox" aria-label="Paste an image here" data-ph="${ph||'Or long-press here and Paste a copied image'}"></div></div>`;
function bindImg(id,st,key,maxPx,png){const pv=$(id+'_prev'),fi=$(id+'_file'),pb=$(id+'_paste');const show=u=>{pv.innerHTML=`<img class="imgprev" src="${u}" alt="">`};const err=e=>{pv.innerHTML=`<span class="err">${esc(String(e))}</span>`};
  const take=f=>{if(!f)return;if(f.type&&!/^image\//.test(f.type)){err('Choose an image file.');return}pv.innerHTML='<span class="mute">Loading…</span>';const fr=new FileReader();fr.onload=()=>shrinkImg(fr.result,maxPx,png).then(u=>{st[key]=u;show(u)},err);fr.onerror=()=>err('That file could not be read.');fr.readAsDataURL(f)};
  $(id+'_btn').onclick=()=>fi.click();fi.onchange=()=>take(fi.files[0]);
  pb.onpaste=e=>{const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>i.type.startsWith('image/'));if(it){e.preventDefault();take(it.getAsFile())}};
  pb.oninput=()=>{const im=pb.querySelector('img');pb.innerHTML='';if(im&&/^data:image\//.test(im.src))shrinkImg(im.src,maxPx,png).then(u=>{st[key]=u;show(u)},err);else if(im)err('That pasted image can\'t be used. Copy the image itself, not a link.')};
  pb.ondragover=e=>e.preventDefault();pb.ondrop=e=>{e.preventDefault();take(e.dataTransfer.files[0])}}
/* ---------- paywall: Top tier subscription ---------- */
const payPrice=()=>'RM '+(+PAY.price||0).toFixed(2);
const reqState=()=>{const d=myId&&DECIDED[myId];if(myReq&&(!d||d.at<myReq.at))return'pending';return d?d.status:null};
function planHTML(){const top=isTop(),u=myUntil(),st=reqState();
  return`<div class="pad"><span class="vd ${top?'ok':''}">${top?'Member':'Not a member'}</span>${top&&u?` <span class="mute small">until ${fmtD(u,{day:'numeric',month:'short',year:'numeric'})}</span>`:''}</div><p class="pad mute" style="margin:0">${top?'You can build your squad, sign free agents, make transfer offers and vote.':'You can view the club, player list and leaderboard. Become a member to build your own squad, sign players and vote.'}</p><div class="pad">${st==='pending'?'<p class="mute" style="margin:0 0 8px">Payment sent. Waiting for the club to confirm.</p>':''}<button class="btn ${top?'':'pri'}" data-paywall>${top?'Renew membership':'Become a member'} · ${payPrice()}</button></div>`}
function payModal(){if(admin())return;closeModal();page='membership';render();const m=$('main');if(m)m.scrollTop=0;window.scrollTo&&window.scrollTo(0,0)}
function membershipView(){const top=isTop(),u=myUntil(),st=reqState(),d=myId&&DECIDED[myId];
  const status=top?`<span class="vd ok">Member</span> ${u?`<span class="mute">until ${fmtD(u,{day:'numeric',month:'short',year:'numeric'})}</span>`:''}`:'<span class="vd">Not a member</span> <span class="mute">view only</span>';
  return head('Membership',top?'Thanks for being a member':'Join to build your squad and vote')+`<div class="grid">
  ${card('Your membership',`<div class="pad">${status}</div>${st==='pending'?'<p class="pad budline" style="margin:0">Your receipt has been sent. The club admin will approve it soon.</p>':''}${st==='rejected'&&d?'<p class="pad err" style="margin:0">Your last payment could not be confirmed. Check the receipt and send it again, or contact the club.</p>':''}`)}
  ${window.KC_WP&&!top?card('Pay online',KC_WP.loggedIn?(KC_WP.wcUrl?`<p class="pad" style="margin:0">Pay by card or online banking. Your membership starts as soon as the payment goes through.</p><div class="pad kc-wcpay"><a class="btn pri" href="${esc(KC_WP.wcUrl)}">Pay online · ${payPrice()}</a></div>`:'<p class="pad mute" style="margin:0">Send your payment receipt below and the club admin will approve it.</p>'):`<p class="pad" style="margin:0">Log in or create an account first, then come back here to pay.</p><div class="pad kc-wcpay"><a class="btn pri" href="${esc(KC_WP.loginUrl)}">Log in</a>${KC_WP.registerUrl?`<a class="btn" href="${esc(KC_WP.registerUrl)}">Create account</a>`:''}</div>`):''}${card('What members get',`<ul class="pben pad" style="margin:0;padding-left:34px"><li>Build your own squad of 30 and set your line-up</li><li>Sign free agents, make transfer offers and use Auto pick</li><li>A transfer budget of ${rm(myBudget())}</li><li>Enter and vote in the club vote, and count on the leaderboard</li></ul><p class="pad pprice" style="margin:0"><b>${payPrice()}</b> <span class="mute">for ${+PAY.days||30} days</span></p>`)}
  ${card(top?'Renew: 1. Scan the QR code and pay':'1. Scan the QR code and pay',`<div class="pad paywall">${okImg(PAY.qr)?`<div class="qrbox"><img src="${PAY.qr}" alt="Payment QR code"></div><p class="mute small">Open your banking or e-wallet app, choose DuitNow QR (or Scan & Pay) and scan this code. On a phone, take a screenshot and scan it from your gallery.</p>`:'<p class="mute">The club has not added a payment QR code yet. Check back soon.</p>'}${PAY.info?`<p class="pbody">${esc(PAY.info)}</p>`:''}${top&&u?`<p class="mute small">Paying now adds ${+PAY.days||30} days after ${fmtD(u,{day:'numeric',month:'short'})}.</p>`:''}</div>`)}
  ${card('2. Upload your payment receipt',`<form id="payf" class="frm pad">${imgField('rc','Receipt screenshot',null,'Or long-press here and Paste your receipt screenshot')}<label class="fld full"><span>Reference number (optional)</span><input id="p_ref" maxlength="60" placeholder="From your receipt"></label><div class="row full"><button class="btn pri" type="submit">Send receipt</button></div><p class="err full" id="perr" style="margin:0"></p><p class="mute small full" style="margin:0">The club admin checks each receipt and approves it by hand, usually within a day.</p></form>`)}
  </div>`}
function bindPay(){const f=$('payf');if(!f)return;const st2={receipt:null};bindImg('rc',st2,'receipt',1000,false);
  f.onsubmit=e=>{e.preventDefault();if(!okImg(st2.receipt)){$('perr').textContent='Upload a screenshot of your payment receipt.';return}
    const r={receipt:st2.receipt,ref:$('p_ref').value.trim(),amount:+PAY.price||0,team:F.name||'',at:new Date().toISOString()};myReq=r;if(PRDOC)PRDOC.set(r).catch(()=>toast('Could not send. You need Contributor access.'));else PAYREQS=[...PAYREQS.filter(x=>x.id!=='me'),{id:'me',...r}];render();toast('Receipt sent. The club will approve it soon.')}}
function decidePay(id,ok){const r=PAYREQS.find(x=>x.id===id);if(!r)return;DECIDED={...DECIDED,[id]:{ref:r.ref,status:ok?'approved':'rejected',at:new Date().toISOString()}};
  if(ok){const cur=TIERS.find(t=>t.id===id),base=cur&&cur.tier==='top'&&cur.until&&cur.until>today()?cur.until:today(),u=new Date(base+'T00:00:00');u.setDate(u.getDate()+(+PAY.days||30));TIERS=TIERS.filter(t=>t.id!==id);TIERS.push({id,tier:'top',until:u.toISOString().slice(0,10)})}
  saveTiers().catch(()=>toast('Could not save.'));render();toast(ok?'Approved. Membership is on.':'Payment rejected')}
function payAdminHTML(){const pend=PAYREQS.filter(r=>{const d=DECIDED[r.id];return!d||d.at<r.at});
  return`<section class="card"><h3>Membership</h3><form id="payset" class="frm pad"><label class="fld"><span>Price (RM)</span><input id="ps_price" type="number" min="0" step="0.1" value="${+PAY.price||0}"></label><label class="fld"><span>Days per payment</span><input id="ps_days" type="number" min="1" step="1" value="${+PAY.days||30}"></label>${imgField('qr','Payment QR code (e.g. your DuitNow QR)',PAY.qr,'Or long-press here and Paste your QR image')}<label class="fld full"><span>Payment instructions</span><textarea id="ps_info" rows="3" maxlength="600" placeholder="e.g. Pay to Hang FC. Put your team name in the payment details.">${esc(PAY.info||'')}</textarea></label><div class="row full"><button class="btn pri" type="submit">Save</button></div></form></section>
  <section class="card"><h3>Payments to confirm${pend.length?` (${pend.length})`:''}</h3>${pend.length?`<div class="scroll"><table class="tbl big"><thead><tr><th>Fan</th><th>Team</th><th>Receipt</th><th>Reference</th><th class="n">Amount</th><th>Sent</th><th></th></tr></thead>${pend.map(r=>`<tr><td class="nm">${esc(NAMES[r.id]||'Fan')}</td><td>${esc(r.team||'–')}</td><td>${okImg(r.receipt)?`<button class="rcthumb" data-receipt="${esc(r.id)}" aria-label="View receipt"><img src="${r.receipt}" alt=""></button>`:'<span class="mute">–</span>'}</td><td>${esc(r.ref||'–')}</td><td class="n">RM ${(+r.amount||0).toFixed(2)}</td><td class="mute">${fmtD(String(r.at).slice(0,10),{day:'numeric',month:'short'})}</td><td><div class="row"><button class="btn sm pri" data-payok="${esc(r.id)}">Approve</button><button class="btn sm" data-payno="${esc(r.id)}">Reject</button></div></td></tr>`).join('')}</table></div>`:'<p class="pad mute">No receipts waiting. Check each payment in your bank or e-wallet account before approving it.</p>'}</section>`}
function lockedView(t,sub){return head(t,sub)+`<div class="grid">${card('Members only',`<div class="pad"><p style="margin:0 0 6px">Become a member to build your own squad, set your line-up, sign players within your ${rm(myBudget())} budget and vote in the club vote.</p><p class="mute" style="margin:0">Without membership you can still read club news and browse the player list and leaderboard.</p></div><div class="pad">${reqState()==='pending'?'<p class="mute" style="margin:0 0 8px">Your receipt has been sent. Waiting for the club to approve it.</p>':''}<button class="btn pri" data-paywall>Become a member · ${payPrice()}</button></div>`,'wide')}</div>`}
function fanClubModal(id){const m=MEMBERS.find(x=>x.id===id);if(!m)return;const t={name:m.teamName||'No club name yet',short:m.short||'FC',c1:m.c1||'#334155',c2:m.c2||'#f5c400',pat:1,logo:okLogo(m.logo)?m.logo:null},pk=PICKS.find(x=>x.id===id),ps=(pk&&pk.players||[]).map(x=>{const f=findKey(x.k);return f?{...f[1],club:f[0]}:{name:x.n,pos:'',nat:'',club:null}}).sort((a,b)=>'GDMF'.indexOf((a.pos||'M')[0])-'GDMF'.indexOf((b.pos||'M')[0])),tr=TIERS.find(x=>x.id===id);
  openModal(t.name,`<div class="clubc">${badge(t,80)}<div class="kv"><span>Fan</span><b>${esc(NAMES[id]||'Fan')}</b><span>Short name</span><b>${esc(t.short)}</b><span>Membership</span><b>${tierOf(id)==='top'?'Member'+(tr&&tr.until?' until '+fmtD(tr.until,{day:'numeric',month:'short',year:'numeric'}):''):'Viewer'}</b><span>Players</span><b>${Number(m.players)||0} of ${SQ30}</b><span>Spent</span><b>${m.spent!=null?rm(m.spent):'–'} of ${rm(myBudget())}</b><span>Last active</span><b>${m.updated?fmtD(String(m.updated),{day:'numeric',month:'short',year:'numeric'}):'–'}</b></div></div>
  <h4 class="sub">Squad</h4>${ps.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Pos</th><th>Name</th><th>Nat</th><th>Signed from</th></tr></thead>${ps.map(p=>`<tr><td>${p.pos?posTag(p.pos):''}</td><td class="nm">${esc(p.name)}</td><td class="mute">${esc(p.nat||'–')}</td><td>${p.club?esc(p.club.free?'Free agent':p.club.name):'–'}</td></tr>`).join('')}</table></div>`:'<p class="mute">No players yet.</p>'}`,'Fan club',t.c1)}

/* ---------- auto pick: the agent fills the fan's squad within budget and quota ---------- */
const STYLES={balanced:['Balanced','A balanced squad: a strong first XI plus sensible, cheaper squad players.'],strong:['Strongest first XI','Spend most of the budget on the best possible starting XI, cheaper players for the bench.'],young:['Young and good value','Prefer younger players and good value for money.'],local:['Malaysian core','Mostly Malaysian players, with the best foreign signings the budget allows.']};
let AP={n:0,style:'balanced',res:null,busy:false};
const pickCost=(c,p)=>Math.max(20000,mvRM(p.value));
function apNeeds(n){const c=qState(F.squad),room={};let tot=0;for(const g of ['GK','DF','MF','FW']){room[g]=Math.max(0,CAP[g]-c[g]);tot+=room[g]}
  n=Math.min(n,tot,SQ30-F.squad.length);const need={GK:0,DF:0,MF:0,FW:0};if(n<=0)return need;
  const order=['GK','DF','MF','FW'];let left=n;
  for(const g of order){need[g]=Math.floor(room[g]*n/tot);left-=need[g]}
  while(left>0){let best=null;for(const g of order)if(need[g]<room[g]&&(!best||room[g]-need[g]>room[best]-need[best]))best=g;if(!best)break;need[best]++;left--}
  if(F.squad.filter(p=>p.pos==='GK').length===0&&need.GK===0&&room.GK>0){const g=order.slice(1).sort((a,b)=>need[b]-need[a])[0];if(need[g]>0){need[g]--;need.GK++}}
  return need}
function apPool(){const have=new Set(F.squad.map(p=>p.srcKey).filter(Boolean)),names=new Set(F.squad.map(p=>p.name)),bl=budgetLeft();
  return effList().filter(([c,p])=>c.id!=='_us'&&!c.own&&!have.has(p.key)&&!names.has(p.name)&&['GK','DF','MF','FW'].includes(p.pos)).map(([c,p])=>({c,p,id:p.key,cost:pickCost(c,p),cat:qcat(p)})).filter(x=>x.cost<=bl)}
function apShort(pool,need,style){const out=[],seen=new Set(),add=x=>{if(x&&!seen.has(x.id)){seen.add(x.id);out.push(x)}};
  const sc=x=>style==='young'?(x.cost/((x.p.age||27)>=30?3:1)/((x.p.age||27)<=23?.6:1)):x.cost;
  for(const g of ['GK','DF','MF','FW']){if(!need[g])continue;const ps=pool.filter(x=>x.p.pos===g);
    const per=Math.max(1,need[g]);ps.slice().sort((a,b)=>sc(b)-sc(a)).slice(0,10+per*3).forEach(add);
    ps.filter(x=>x.cat==='loc').sort((a,b)=>b.cost-a.cost).slice(0,style==='local'?per*4:per*2).forEach(add);
    ps.slice().sort((a,b)=>a.cost-b.cost).slice(0,per*2).forEach(add)}
  for(const k of ['asean','afc'])pool.filter(x=>x.cat===k&&need[x.p.pos]).sort((a,b)=>b.cost-a.cost).slice(0,8).forEach(add);
  return out.slice(0,260)}
function apValidate(list,pool,need,style){const byId=new Map(pool.map(x=>[x.id,x])),c=qState(F.squad),rem={...need},picked=[],ids=new Set();let bl=budgetLeft(),open=c.open,asean=c.asean,afc=c.afc;
  const slotsLeft=()=>rem.GK+rem.DF+rem.MF+rem.FW,cheap={};for(const g of ['GK','DF','MF','FW']){const cs=pool.filter(x=>x.p.pos===g).map(x=>x.cost).sort((p,q)=>p-q);cheap[g]=cs[Math.min(cs.length-1,Math.max(0,need[g]))]||20000}
  const floorAfter=x=>{let s=0;for(const g of ['GK','DF','MF','FW'])s+=(rem[g]-(x.p.pos===g?1:0))*cheap[g];return s};
  const ok=x=>x&&!ids.has(x.id)&&rem[x.p.pos]>0&&(x.cat!=='open'||open<OPENMAX)&&x.cost<=bl-floorAfter(x);
  const take=(x,why)=>{picked.push({...x,why:why||''});ids.add(x.id);rem[x.p.pos]--;bl-=x.cost;if(x.cat==='open')open++;if(x.cat==='asean')asean++;if(x.cat==='afc')afc++};
  const reserve=()=>(asean?0:1)+(afc?0:1);
  for(const r of list||[]){const x=byId.get(String(r.id));if(!ok(x))continue;if(x.cat!=='asean'&&x.cat!=='afc'&&slotsLeft()-1<reserve())continue;take(x,r.why)}
  for(const k of ['asean','afc']){if((k==='asean'?asean:afc)>0)continue;const cs=pool.filter(y=>y.cat===k&&ok(y)),cap=bl/Math.max(1,slotsLeft())*(style==='strong'?2.5:1.5),u=cs.filter(y=>y.cost<=cap);const x=(u.length?u.sort((a,b)=>b.cost-a.cost):cs.sort((a,b)=>a.cost-b.cost))[0];if(x)take(x,'Fills the '+(k==='asean'?'ASEAN':'AFC')+' quota')}
  const sc=x=>style==='young'?x.cost*((x.p.age||27)<=23?1.6:(x.p.age||27)>=30?.4:1):style==='local'&&x.cat==='loc'?x.cost*2.5:x.cost;
  while(slotsLeft()>0){const per=bl/slotsLeft(),cap=style==='strong'?per*3:per*1.6;const cands=pool.filter(x=>ok(x)&&(x.cat==='asean'||x.cat==='afc'||slotsLeft()-1>=reserve()));if(!cands.length)break;
    const under=cands.filter(x=>x.cost<=cap);const x=(under.length?under:cands.sort((a,b)=>a.cost-b.cost).slice(0,1)).sort((a,b)=>sc(b)-sc(a))[0];take(x,'Added to fill the squad within budget')}
  return picked}
function apPrompt(cands,need,style){const c=qState(F.squad);
  return `You are the recruitment agent for a fan's team in a Football Manager style game based on the real Malaysia Super League, the AFC Champions League and a few other clubs. Pick players to add to the fan's squad.

STYLE: ${STYLES[style][0]} - ${STYLES[style][1]}
PLAYERS NEEDED, exactly this many per position: GK ${need.GK}, DF ${need.DF}, MF ${need.MF}, FW ${need.FW}.
BUDGET: the total cost of all picks must not exceed RM ${budgetLeft()}. Leave a little room if you can.
QUOTAS for the whole squad after signing: at most ${OPENMAX} open-passport players (cat "open"); the squad already has ${c.open}. At least 1 ASEAN player (cat "asean"); the squad has ${c.asean}. At least 1 AFC player (cat "afc"); the squad has ${c.afc}. Malaysian players (cat "loc") have no limit.
CURRENT SQUAD (${F.squad.length}): ${F.squad.map(p=>p.name+' '+p.pos+' '+(p.nat||'?')).join('; ')||'empty'}

CANDIDATES (id | name | pos | nationality | cat | age | club | cost RM). Cost is the player's estimated market value; cost is what the fan pays. Only pick from this list and use the exact id.
${cands.map(x=>[x.id,x.p.name,x.p.pos,x.p.nat||'?',x.cat,x.p.age??'?',x.c.free?'Free agent':x.c.name,x.cost].join(' | ')).join('\n')}

Use your football knowledge of these real players: pick the best squad you can for the style, not simply the most expensive names. Make sure there is a real starting goalkeeper if the squad has none.
Return JSON only: {"picks":[{"id":"exact id","why":"one short reason, max 12 words"}],"summary":"one or two sentences about the squad you built"}`}
function autoPickModal(){if(!fanMode()||!isTop()){payModal();return}const room=SQ30-F.squad.length;
  if(room<=0){toast('Your team is full. Release players to auto pick more.');return}
  if(!AP.n||AP.n>room)AP.n=room;AP.res=null;AP.busy=false;apRender()}
function apRender(){const room=SQ30-F.squad.length,need=apNeeds(AP.n);let body;
  if(AP.res){const r=AP.res,tot=r.picks.reduce((s,x)=>s+x.cost,0);
    body=`${r.note?`<p class="mute small">${esc(r.note)}</p>`:''}${r.summary?`<p class="pbody" style="margin:0 0 10px">${esc(r.summary)}</p>`:''}${r.picks.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Pos</th><th>Name</th><th>Nat</th><th>From</th><th class="n">Cost</th></tr></thead>${r.picks.map(x=>`<tr><td>${posTag(x.p.pos)}</td><td class="nm">${esc(x.p.name)}${x.why?`<br><small class="mute">${esc(x.why)}</small>`:''}</td><td class="mute">${esc(x.p.nat||'?')}${x.cat!=='loc'?` <span class="qt">${x.cat==='open'?'OP':x.cat.toUpperCase()}</span>`:''}</td><td>${esc(x.c.free?'Free agent':x.c.name)}</td><td class="n">${rm(x.cost)}</td></tr>`).join('')}</table></div>
    <div class="kv" style="margin-top:10px"><span>Players</span><b>${r.picks.length}</b><span>Total cost</span><b>${rm(tot)}</b><span>Budget left after</span><b>${rm(budgetLeft()-tot)}</b></div>
    <div class="row"><button class="btn pri" data-apsign>Sign all ${r.picks.length}</button><button class="btn" data-apgo>Try again</button><button class="btn" data-close>Cancel</button></div>`:`<p class="mute">No players fit your budget and quotas. Release a player or lower the number to add.</p><div class="row"><button class="btn" data-close>Close</button></div>`}`}
  else if(AP.busy)body=`<div class="agent"><span class="spin"></span><div><b>The agent is building your squad…</b><small class="mute">Checking budget, positions and quotas. This can take up to a minute.</small></div></div>`;
  else body=`<p style="margin:0 0 10px">The agent picks players for you. Your budget and squad quotas still apply. Players from clubs are bought at their market value, and free agents cost their market value too.</p>
    <div class="kv"><span>Budget left</span><b>${rm(Math.max(0,budgetLeft()))}</b><span>Places left</span><b>${room} of ${SQ30}</b></div>
    <form id="apf" class="frm"><label class="fld"><span>Players to add</span><input id="ap_n" type="number" min="1" max="${room}" value="${AP.n}"></label><label class="fld"><span>Style</span><select id="ap_s">${Object.entries(STYLES).map(([k,[l]])=>`<option value="${k}" ${AP.style===k?'selected':''}>${l}</option>`).join('')}</select></label>
    <p class="mute small full" id="ap_need" style="margin:0">Will add: GK ${need.GK} · DF ${need.DF} · MF ${need.MF} · FW ${need.FW}</p><div class="row full"><button class="btn pri" type="submit">Pick players</button><button class="btn" type="button" data-close>Cancel</button></div></form>`;
  openModal('Auto pick',body,'The agent picks on your behalf',ME.c1);
  const f=$('apf');if(f){const upd=()=>{AP.n=Math.max(1,Math.min(room,Math.round(+$('ap_n').value||1)));AP.style=$('ap_s').value;const nd=apNeeds(AP.n);$('ap_need').textContent=`Will add: GK ${nd.GK} · DF ${nd.DF} · MF ${nd.MF} · FW ${nd.FW}`};$('ap_n').oninput=upd;$('ap_s').onchange=upd;f.onsubmit=e=>{e.preventDefault();upd();apRun()}}}
async function apRun(){const need=apNeeds(AP.n),pool=apPool(),cands=apShort(pool,need,AP.style);AP.busy=true;apRender();let list=null,summary='',note='';
  if(SAMPLE){try{const r=await SAMPLE.json(apPrompt(cands,need,AP.style),{modelTier:'complex',cache:false});list=Array.isArray(r&&r.picks)?r.picks:null;summary=String(r&&r.summary||'')}catch(e){note='The agent could not answer, so the app picked by market value instead.'}}
  else note='The AI agent is not set up on this site, so the app picked by market value instead.';
  const picks=apValidate(list,pool,need,AP.style);if(list&&picks.length&&picks.some(x=>!list.some(r=>String(r.id)===x.id)))note=(note?note+' ':'')+'Some picks were changed so the squad fits your budget and quotas.';
  AP.busy=false;AP.res={picks,summary,note};if($('modal').classList.contains('open'))apRender()}
function apSign(){const r=AP.res;if(!r)return;let n=0;const order=r.picks.slice().sort((x,y)=>(y.cat==='asean'||y.cat==='afc')-(x.cat==='asean'||x.cat==='afc'));for(const x of order){if(F.squad.length>=SQ30)break;const q=qErr(x.p,x.cost);if(q)continue;const e={id:uid('p'),...fromList(x.c,x.p)};if(!x.c.free)e.deal={type:'perm',fee:x.cost,wage:0,years:2,date:today(),auto:true};F.squad.push(e);n++}
  saveFan();closeModal();render();toast(n?`${n} player${n===1?'':'s'} signed by the agent`:'No players could be signed')}
function render(){try{regAdmin()}catch(e){}const app=$('app');document.documentElement.style.setProperty('--c1',ME.c1);document.documentElement.style.setProperty('--c2',ME.c2);document.documentElement.style.setProperty('--on1',on(ME.c1));
  if(mode==='loading'){app.className='new';app.innerHTML=`<div class="nw"><div class="nwh"><h1>Loading club data…</h1><p>${esc(note||'Connecting to the shared club records.')}</p></div></div>`;return}
  if(!D){app.className='new';app.innerHTML=canAdmin?setupView():`<div class="nw"><div class="nwh"><h1>Club not set up yet</h1><p>The club admin hasn't published the club details yet. Check back soon.</p></div></div>`;bindSetup();return}
  app.className='';if(!pagesNow().some(x=>x[0]===page)&&!['fixtures','news'].includes(page))page=pagesNow()[0][0];
  const role=canAdmin?`<button class="rolebtn ${asFan?'':'adm'}" id="role">${asFan?'Fan view · switch to admin':'Admin · view as fan'}</button>`:(window.KC_WP?(KC_WP.loggedIn?`<a class="rolebtn kc-acct" href="${esc(KC_WP.accountUrl)}" title="My account">${esc(KC_WP.userName||'My account')}</a>`:`<a class="rolebtn kc-acct" href="${esc(KC_WP.loginUrl)}">Log in</a>${KC_WP.registerUrl?` <a class="rolebtn kc-acct" href="${esc(KC_WP.registerUrl)}">Join</a>`:''}`):`<span class="rolebtn">Fan view</span>`);
  const hd=admin()||!isTop()?us():fanTeam();app.innerHTML=`<header class="top"><div class="tclub">${badge(hd,30)}<div><b>${esc(hd.name)}</b><small>Super League 27/28</small></div></div><div class="row">${role}</div></header>
  <nav class="side">${pagesNow().filter(x=>x[0]!=='lineup').map(([k,l])=>`<button data-go="${k}" class="${page===k?'on':''}">${ico(k)}<span>${l}</span></button>`).join('')}</nav>
  <main id="main">${mode==='local'?`<p class="banner">Not connected to the shared club records${note?': '+esc(note):''}. Changes are saved on this device only.</p>`:''}${VIEWS[page]()}</main>`;
  bindMain();bindPay();const ctf=$('ctf');if(ctf)ctf.onsubmit=e=>{e.preventDefault();if(!admin())return;const t=$('ct_t').value.trim()||'Choose our club name and logo',m=$('ct_m').value.trim();D.contest={id:uid('ct'),title:t,msg:m,open:true,started:new Date().toISOString()};if($('ct_a').checked){D.posts=D.posts||[];D.posts.push({id:uid('n'),type:'ann',title:t,body:(m?m+'\n\n':'')+'Go to Club vote in the menu to take part.',at:new Date().toISOString()})}persist();render();toast('Vote started')};const mq=$('memq');if(mq){mq.oninput=()=>{memQ=mq.value;const pos=mq.selectionStart;render();const n=$('memq');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}}}const psf=$('payset');const qst={qr:PAY.qr};if(psf)bindImg('qr',qst,'qr',600,true);if(psf)psf.onsubmit=e=>{e.preventDefault();if(!admin())return;PAY={price:Math.max(0,+$('ps_price').value||0),days:Math.max(1,Math.round(+$('ps_days').value||30)),qr:okImg(qst.qr)?qst.qr:null,info:$('ps_info').value.trim()};saveTiers().catch(()=>toast('Could not save.'));render();toast('Subscription settings saved')};const bf=$('budf');if(bf)bf.onsubmit=e=>{e.preventDefault();if(!admin())return;{const v=Math.max(0,Math.round(+$('b_top').value||0));BUDGETS={basic:v,top:v}};if(TDOC)saveTiers().catch(()=>toast('Could not save the budgets.'));render();toast('Budget saved')}}

function setupView(){return`<div class="nw"><div class="nwh"><h1>Set up your club</h1><p>You're the admin. The club is based in Kedah. Fans will see what you publish here.</p></div>
  <form class="card nwf" id="setup" style="max-width:640px"><h3>Club details</h3><div class="pad fg"><label class="fld"><span>Club name</span><input id="s_name" maxlength="40" required placeholder="Type your club name" autocomplete="off"></label><label class="fld"><span>Short name (3 letters)</span><input id="s_short" maxlength="3" placeholder="e.g. KDH" autocomplete="off"></label><label class="fld"><span>Manager</span><input id="s_mgr" maxlength="40" placeholder="Manager name" autocomplete="off"></label><label class="fld"><span>Home stadium</span><input id="s_std" maxlength="50" value="Stadium Kedah" autocomplete="off"></label></div>
  <div class="pad"><button class="btn pri big" type="submit">Publish club</button><p class="err" id="serr"></p></div></form></div>`}
function bindSetup(){const f=$('setup');if(!f)return;f.onsubmit=e=>{e.preventDefault();const n=$('s_name').value.trim();if(!n){$('serr').textContent='Enter a club name.';return}
  const short=($('s_short').value.trim()||n.split(/\s+/).map(w=>w[0]).join('')).replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'KDH';
  D={v:1,name:n,short,mgr:$('s_mgr').value.trim(),stadium:$('s_std').value.trim()||'Stadium Kedah',players:[],fixtures:[],form:'4-4-2',xi:Array(11).fill(null)};persist();render()}}

const FRk=()=>mslK==='free'?'value':'name';
const valNum=v=>{if(!v)return null;const m=String(v).match(/([\d.]+)\s*([mk])?/i);if(!m)return null;return parseFloat(m[1])*(/m/i.test(m[2]||'')?1e6:/k/i.test(m[2]||'')?1e3:1)};

const CONFS=['AFC','UEFA','CONMEBOL','CAF','CONCACAF','OFC'];
const CONF_M={CONMEBOL:'ARG BRA URU PAR COL VEN ECU CHI PER BOL',CONCACAF:'USA MEX CAN JAM HAI CUW GUA GPE CRC HON PAN SLV TRI SUR BAH DOM PUR BRB',CAF:'MAR ALG TUN EGY LBY SEN MLI GHA CIV NGR CMR COD GUI GAB GEQ BFA NIG TOG MAD SOM SSD KEN CHA CPV STP ANG NAM BDI GAM LBR GBS TAN UGA SDN MWI COM MTN RSA ZAM ZIM SLE BEN CGO',OFC:'NZL FIJ PNG SOL VAN TAH NCL'};
const confOf=n=>{if(!n)return null;if(n==='MAS'||ASEAN.has(n)||AFC.has(n))return'AFC';for(const k in CONF_M)if(CONF_M[k].split(' ').includes(n))return k;return'UEFA'};
const SORTS={pos:['Position',r=>'GDMA'.indexOf(PG[r[1].pos])+'|'+(r[1].detail||'').toLowerCase()],name:['Name',r=>r[1].name.toLowerCase()],age:['Age',r=>r[1].age??null],nat:['Nationality',r=>r[1].nat?(NATN[r[1].nat]||r[1].nat).toLowerCase():null],conf:['Confederation',r=>{const c=confOf(r[1].nat);return c?CONFS.indexOf(c)+'|'+(NATN[r[1].nat]||r[1].nat).toLowerCase():null}],num:['Shirt number',r=>r[1].num??null],club:['Club',r=>r[0].name.toLowerCase()],value:['Market value',r=>valNum(r[1].value)],since:['Free agent since',r=>r[1].since||null]};
const ASEAN=new Set(['SGP','PHI','THA','IDN','BRU','MYA','CAM','VIE','LAO','TLS']);
const AFC=new Set(['AUS','JPN','KOR','PRK','CHN','IRI','IRQ','JOR','KSA','QAT','UAE','BHR','KUW','OMA','SYR','LBN','PLE','YEM','UZB','TJK','KGZ','TKM','IND','BAN','SRI','NEP','MDV','BHU','PAK','AFG','MGL','HKG','MAC','TPE','GUM']);
const qcat=p=>p.nat==='MAS'?'loc':ASEAN.has(p.nat)?'asean':AFC.has(p.nat)?'afc':'open';
const QN={loc:'Local',asean:'ASEAN',afc:'AFC',open:'Open passport'};
const CAP={GK:3,DF:10,MF:10,FW:7},OPENMAX=7,SQ30=30;
let lbTab='top',confirmApply=false;
function pickCounts(){const src=PDOC||PICKS.length?PICKS.filter(d=>validId(d.id)):[{players:F.squad.filter(p=>p.srcKey).map(p=>({k:p.srcKey,n:p.name}))}];const teams=src.filter(d=>(d.players||[]).length).length,cnt={};
  for(const d of src){const seen=new Set();for(const x of d.players||[]){const k=String(x.k||x.n||'');if(!k||seen.has(k))continue;seen.add(k);(cnt[k]=cnt[k]||{k,n:String(x.n||''),c:0}).c++}}
  return{teams,rows:Object.values(cnt).sort((a,b)=>b.c-a.c||a.n.localeCompare(b.n))}}
function lbTabs(){return`<div class="tabs">${[['top','Top 50'],['squad','Fans\' squad (30)']].map(([k,l])=>`<button data-lbt="${k}" class="${lbTab===k?'on':''}">${l}</button>`).join('')}</div>`}
function fansSquadView(){const{chosen,checks,skipped}=fansSquad(),ok=checks.every(c=>c[3]);let grp='';
  return head('Leaderboard','The 30 most-picked players that fit the squad quotas',lbTabs())+`<div class="pad0">
  <section class="card"><h3>Quota check</h3><div class="quota">${checks.map(([l,v,r,pass])=>`<div class="${pass?'ok':'no'}"><b>${pass?'✓':'✗'} ${v}</b><span>${l}</span><small>${r}</small></div>`).join('')}</div>
  <p class="pad mute small">${ok?'All quotas are met.':'Some quotas are not met yet. More fan picks are needed.'}${skipped?` ${skipped} more-picked player${skipped>1?'s were':' was'} left out because a position or open-passport limit was full.`:''}</p>
  ${admin()&&chosen.length?`<div class="pad row">${confirmApply?'<button class="btn danger" data-applyyes>Yes, replace the club squad</button><button class="btn" data-applyno>Cancel</button>':'<button class="btn pri" data-apply>Make this the club squad</button>'}</div>`:''}</section>
  <section class="card">${chosen.length?`<div class="scroll"><table class="tbl big"><thead><tr><th class="n">Rank</th><th>Player</th><th>Quota</th><th>Club</th></tr></thead><tbody>${chosen.map(x=>{const h=PG[x.p.pos]!==grp?`<tr class="grp"><td colspan="4">${POSN[x.p.pos]}s</td></tr>`:'';grp=PG[x.p.pos];return h+`<tr class="click" data-mp="${esc(x.r.k)}"><td class="n">${x.rank}</td><td class="nm">${posTag(x.p.pos)} ${esc(x.p.name)}${x.p.nat&&x.p.nat!=='MAS'?` <small class="mute">${esc(x.p.nat)}</small>`:''}</td><td><span class="qt ${x.cat}">${QN[x.cat]}</span></td><td class="tm">${x.c.free?'<span class="tag free">Free agent</span>':badge(x.c,16)+esc(x.c.short||'')}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="pad mute">No picks yet.</p>'}</section></div>`}
function fansSquad(){const{rows}=pickCounts(),cand=rows.map((r,i)=>{const f=findKey(r.k);return f?{r,rank:i+1,c:f[0],p:f[1],cat:qcat(f[1])}:null}).filter(Boolean);
  const pos={GK:0,DF:0,MF:0,FW:0},chosen=[],used=new Set();let open=0;
  const fits=x=>pos[x.p.pos]<CAP[x.p.pos]&&(x.cat!=='open'||open<OPENMAX);
  const take=x=>{chosen.push(x);used.add(x.r.k);pos[x.p.pos]++;if(x.cat==='open')open++};
  for(const need of ['asean','afc']){const x=cand.find(x=>x.cat===need&&!used.has(x.r.k)&&fits(x));if(x)take(x)}
  const skipped=[];for(const x of cand){if(chosen.length>=SQ30)break;if(used.has(x.r.k))continue;if(fits(x))take(x);else skipped.push(x)}
  chosen.sort((a,b)=>'GDMA'.indexOf(PG[a.p.pos])-'GDMA'.indexOf(PG[b.p.pos])||a.rank-b.rank);
  const n=k=>chosen.filter(x=>x.cat===k).length;
  const checks=[['ASEAN players',n('asean'),'at least 1',n('asean')>=1],['AFC players',n('afc'),'at least 1',n('afc')>=1],['Open passport',open,`max ${OPENMAX}`,open<=OPENMAX],['Goalkeepers',pos.GK,`max ${CAP.GK}`,pos.GK<=CAP.GK],['Defenders',pos.DF,`max ${CAP.DF}`,pos.DF<=CAP.DF],['Midfielders',pos.MF,`max ${CAP.MF}`,pos.MF<=CAP.MF],['Strikers',pos.FW,`max ${CAP.FW}`,pos.FW<=CAP.FW],['Squad size',chosen.length,`${SQ30} players`,chosen.length===SQ30]];
  return{chosen,checks,skipped:skipped.length,open}}
const VIEWS={membership(){return membershipView()},vote(){return voteView()},
board(){if(lbTab==='squad')return fansSquadView();const src=PDOC||PICKS.length?PICKS.filter(d=>validId(d.id)):[{players:F.squad.filter(p=>p.srcKey).map(p=>({k:p.srcKey,n:p.name}))}];const teams=src.filter(d=>(d.players||[]).length).length;const cnt={};
  for(const d of src){const seen=new Set();for(const x of d.players||[]){const k=String(x.k||x.n||'');if(!k||seen.has(k))continue;seen.add(k);(cnt[k]=cnt[k]||{k,n:String(x.n||''),c:0}).c++}}
  const rows=Object.values(cnt).sort((a,b)=>b.c-a.c||a.n.localeCompare(b.n)).slice(0,50);let rank=0,prev=-1;
  return head('Leaderboard',`The 50 players picked most by fans · ${teams} fan team${teams===1?'':'s'}`,lbTabs())+`<div class="pad0">${mode!=='online'?'<section class="card"><p class="pad mute">Showing your own picks only. Log in to see the full leaderboard.</p></section>':''}
  <section class="card">${rows.length?`<div class="scroll"><table class="tbl big lb"><thead><tr><th class="n">#</th><th>Player</th><th>Club</th><th class="n">Picked by</th><th></th></tr></thead><tbody>${rows.map((r,i)=>{if(r.c!==prev){rank=i+1;prev=r.c}const f=findKey(r.k),c=f&&f[0],p=f&&f[1],pct=teams?Math.round(r.c/teams*100):0;
    return`<tr class="${f?'click':''} ${rank<=3?'top'+rank:''}" ${f?`data-mp="${esc(r.k)}"`:''}><td class="n"><b>${rank}</b></td><td class="nm">${p?posTag(p.pos)+' ':''}${esc(p?p.name:r.n)}${p&&p.nat&&p.nat!=='MAS'?` <small class="mute">${esc(p.nat)}</small>`:''}</td><td class="tm">${c?(c.free?'<span class="tag free">Free agent</span>':badge(c,16)+esc(c.short||'')):'–'}</td><td class="n">${r.c} <small class="mute">(${pct}%)</small></td><td class="barc"><i style="width:${pct}%"></i></td></tr>`}).join('')}</tbody></table></div>`:'<p class="pad mute">No picks yet. Players appear here once fans sign them for their teams.</p>'}</section></div>`},
fclub(){const t=fanTeam();return head('Club Info','Your team\'s name and logo')+`<div class="grid">${card('Your club',`<div class="clubc">${badge(t,96)}<div class="kv"><span>Name</span><b>${esc(t.name)}</b><span>Short name</span><b>${esc(t.short)}</b><span>Players</span><b>${F.squad.length}</b><span>Membership</span><b>${isTop()?'Member':'Not a member'}</b></div></div>
  <form id="fcf" class="frm pad"><label class="fld"><span>Club name</span><input id="fc_name" value="${esc(F.name||'')}" maxlength="40" placeholder="Name your club" autocomplete="off"></label><label class="fld"><span>Short name (3 letters)</span><input id="fc_short" value="${esc(F.short||'')}" maxlength="3" autocomplete="off"></label><label class="fld"><span>Main colour</span><input id="fc_c1" type="color" value="${hex(t.c1)}"></label><label class="fld"><span>Second colour</span><input id="fc_c2" type="color" value="${hex(t.c2)}"></label>${logoField(F.logo||null)}<div class="row full"><button class="btn pri" type="submit">Save</button></div></form>`,'wide')}</div>`},
members(){const ids=MEMBERS.map(m=>m.id);if(ids.length&&usr&&ids.some(id=>!(id in NAMES))){usr.profiles(ids).then(ps=>{let ch=false;for(const id of ids){const n=(ps&&ps[id]&&ps[id].name)||'';if(NAMES[id]!==n){NAMES[id]=n;ch=true}}if(ch&&page==='members')render()}).catch(()=>{});for(const id of ids)if(!(id in NAMES))NAMES[id]=null}
  const tier=id=>tierOf(id),q=memQ.trim().toLowerCase(),nm=m=>NAMES[m.id]||'Fan',paid=MEMBERS.filter(m=>tier(m.id)==='top').length;
  const list=MEMBERS.filter(m=>!q||nm(m).toLowerCase().includes(q)||String(m.teamName||'').toLowerCase().includes(q)).sort((a,b)=>String(b.updated||'').localeCompare(String(a.updated||'')));
  const clubOf=m=>({name:m.teamName||'No club name yet',short:m.short||'FC',c1:m.c1||'#334155',c2:m.c2||'#f5c400',pat:1,logo:okLogo(m.logo)?m.logo:null});
  return head('Members',`${MEMBERS.length} fan${MEMBERS.length===1?'':'s'} · ${paid} paying member${paid===1?'':'s'}`)+`<div class="pad0">${mode!=='online'?'<section class="card"><p class="pad mute">Fans and their clubs appear here once people log in.</p></section>':''}
  <section class="card"><h3>Fans and their clubs</h3><div class="pad"><input id="memq" type="search" placeholder="Search fan or club name" value="${esc(memQ)}" aria-label="Search fans and clubs"></div>${list.length?`<div class="scroll"><table class="tbl big"><thead><tr><th>Club</th><th>Fan</th><th class="n">Players</th><th class="n">Spent</th><th>Active</th><th>Membership</th></tr></thead>${list.map(m=>`<tr class="click" data-fanclub="${esc(m.id)}"><td><div class="fcl">${badge(clubOf(m),26)}<b>${esc(m.teamName||'–')}</b></div></td><td>${esc(nm(m))}</td><td class="n">${Number(m.players)||0}</td><td class="n">${m.spent!=null?rm(m.spent):'–'}</td><td class="mute">${m.updated?fmtD(String(m.updated),{day:'numeric',month:'short'}):'–'}</td><td><div class="seg tiers"><button data-tier="basic" data-uid="${esc(m.id)}" class="${tier(m.id)==='basic'?'on':''}">Viewer</button><button data-tier="top" data-uid="${esc(m.id)}" class="${tier(m.id)==='top'?'on':''}">Member</button></div>${(()=>{const t=TIERS.find(x=>x.id===m.id);return t&&t.tier==='top'&&t.until?`<small class="mute">until ${fmtD(t.until,{day:'numeric',month:'short'})}</small>`:''})()}</td></tr>`).join('')}</table></div>`:`<p class="pad mute">${MEMBERS.length?'No fan or club matches that search.':'No fans have opened the app yet. Fans show up here after they log in and open the app.'}</p>`}</section>
  ${payAdminHTML()}<section class="card"><h3>Transfer budget per member</h3><form id="budf" class="frm pad"><label class="fld"><span>Budget (RM)</span><input id="b_top" type="number" min="0" step="500000" value="${+BUDGETS.top||0}"></label><div class="row full"><button class="btn pri" type="submit">Save budget</button></div><p class="mute full" style="margin:0">Free agents cost their market value (€1 = RM ${EUR_RM}). Club players cost the fee agreed. Releasing a player frees his cost.</p></form></section></div>`},
myteam(){const T=team(),pend=F.offers.filter(o=>o.status==='accepted'||o.status==='counter');
  return head('My team',`Your own squad, separate from the club's${fanLocal?' · saved on this device':''}`,'<div class="row">'+(F.squad.length?'<button class="btn" data-clearsq>Clear squad</button>':'')+'<button class="btn" data-autopick>Auto pick</button><button class="btn pri" data-go="lineup">My line-up</button></div>')+`<div class="grid">

  ${card(esc(fanTeam().name),`<div class="clubc">${badge(fanTeam(),64)}<div class="pad"><button class="btn" data-go="fclub">Edit name and logo</button></div></div>`)}
  ${pend.length?card('Waiting for you',`<p class="pad">${pend.map(o=>`<a class="plk" data-showoffer="${esc(o.id)}">${esc(o.name)} (${VERD[o.status][0].toLowerCase()})</a>`).join(', ')}</p>`):''}
  ${card(`Squad (${T.players.length}/${SQ30})`,qChips(T.players)+(T.players.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Pos</th><th>Name</th><th>Nat</th><th class="xs">From</th><th class="xs">Deal</th><th></th></tr></thead>${['GK','DF','MF','FW'].map(g=>{const gp=T.players.filter(p=>p.pos===g);return`<tbody><tr class="grp"><td colspan="6">${PGN[g][0]} <span class="mute">${gp.length}/${CAP[g]}</span></td></tr>${gp.length?gp.map(p=>`<tr class="click" data-fp="${esc(p.id)}"><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="mute">${esc(p.nat||'?')}${qcat(p)==='open'?' <span class="qt">OP</span>':qcat(p)==='asean'?' <span class="qt">ASEAN</span>':qcat(p)==='afc'?' <span class="qt">AFC</span>':''}</td><td class="xs">${esc(p.from||'')}</td><td class="xs">${p.deal?(p.deal.type==='loan'?'Loan':rm(p.deal.fee)):'Free'}</td><td class="n"><button class="btn sm danger" data-frel="${esc(p.id)}">Remove</button></td></tr>`).join(''):`<tr><td colspan="6" class="mute">No ${PGN[g][1]} yet.</td></tr>`}</tbody>`}).join('')}</table></div>`:'<p class="pad mute">No players yet. Sign free agents from the Player list.</p>'),'wide')}</div>`},
home(){const posts=postsHTML();if(!admin())return head(esc(D.name),'Announcements and latest news from the club')+posts;
  return head('Home',`${D.mgr?'Manager '+esc(D.mgr)+' · ':''}${esc(D.stadium)}`,'<button class="btn pri" data-newpost>New post</button>')+posts},
overview0(){const ps=D.players,loc=ps.filter(p=>kind(p.nat)==='loc').length,frn=ps.filter(p=>kind(p.nat)==='for').length,xi=D.xi.filter(Boolean).length;
  const recent=(D.offers||[]).filter(o=>o.status==='completed').slice(-5).reverse(),free=ps.filter(p=>p.from==='Free agent').slice(-5).reverse();
  return `<div class="grid">
  ${card('Squad',`<div class="rec r4">${[['Players',ps.length],['Malaysian',loc],['Foreign',frn],['In XI',xi]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div><div class="pad row"><button class="btn" data-go="squad">View squad</button><button class="btn" data-go="lineup">Line-up (${esc(D.form==='Free'?'Free':D.form)})</button></div>`,'wide')}
  ${card('Latest signings',recent.length||free.length?`<table class="tbl">${recent.map(o=>`<tr><td class="nm">${esc(o.name)}</td><td>${esc(o.club)}</td><td class="n">${o.final&&o.final.type==='loan'?'Loan':rm(o.final?o.final.fee:0)}</td></tr>`).join('')}${free.map(p=>`<tr class="click" data-p="${esc(p.id)}"><td class="nm">${esc(p.name)}</td><td>Free agent</td><td class="n">Free</td></tr>`).join('')}</table>`:'<p class="pad mute">No signings yet.</p>')}
  ${card('Player list',`<p class="pad mute">Browse ${effList().length} players by club or country.</p><div class="pad"><button class="btn" data-go="msl">Open player list</button></div>`)}</div>`},
squad(){const st=pstats(),ps=D.players.slice().sort((a,b)=>'GDMA'.indexOf(PG[a.pos])-'GDMA'.indexOf(PG[b.pos])||(a.num||99)-(b.num||99));
  return head('Squad',`${proN(ps)}/${PRO_MAX} pro · ${amN(ps)}/${AM_MAX} amateur call-ups`,admin()?`<div class="row"><button class="btn pri" data-addp>Add player</button><button class="btn" data-go="msl">Add from player list</button><button class="btn" data-go="lineup">Line-up</button></div>`:'<button class="btn" data-go="lineup">Line-up</button>')+
  `<div class="pad0">${ps.length?[['loc','Malaysian players'],['for','Foreign players'],['unk','Nationality not set'],['am','Community call-ups']].map(([k,t])=>{const l=k==='am'?ps.filter(p=>p.amateur):ps.filter(p=>!p.amateur&&kind(p.nat)===k);if(k==='am'&&!l.length)return card(`${t} (0/${AM_MAX})`,`<p class="pad mute">${admin()?'Call up up to '+AM_MAX+' amateur players from Community → Players.':'No amateur players called up yet.'}</p>`);return!l.length&&k==='unk'?'':card(`${t} (${l.length})`,l.length?`<div class="scroll"><table class="tbl big"><thead><tr><th class="n">No.</th><th>Pos</th><th>Name</th><th>Nat</th><th class="n">Age</th></tr></thead><tbody>${l.map(p=>{const s=st[p.id]||{apps:0,gl:0,as:0};return`<tr class="click" data-p="${esc(p.id)}"><td class="n mute">${p.num??'–'}</td><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}${D.xi.includes(p.id)?' <i class="dot" title="In the starting XI"></i>':''}</td><td class="mute">${esc(p.nat||'')}</td><td class="n">${age(p)??'–'}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="pad mute">None yet.</p>')}).join(''):`<section class="card"><p class="pad mute">No players in the squad yet.${admin()?' Add players yourself or pick them from the player list.':''}</p></section>`}</div>`},
lineup(){const L=LT(),sl=slots();if(L.xi.length!==sl.length)L.xi=Array(sl.length).fill(null).map((x,i)=>L.xi[i]??null);
  const chips=sl.map(([s,x,y],i)=>{const p=LP(L.xi[i]);return`<button class="chip ${selSlot===i?'sel':''}" ${canEditL()?`data-slot="${i}"`:(p?`data-p="${esc(p.id)}"`:'')} style="left:${x}%;top:${y}%"><span class="cp">${p&&p.num!=null?p.num:s}</span><b>${p?esc(p.name.split(' ').slice(-1)[0]):s}</b></button>`}).join('');
  const s0=selSlot!==null?sl[selSlot][0]:null,inXI=new Set(L.xi.filter(Boolean));
  const list=team().players.slice().sort((a,b)=>(s0?(PG[b.pos]===SLOTG[s0])-(PG[a.pos]===SLOTG[s0]):0)||(inXI.has(b.id)-inXI.has(a.id))||(a.num||99)-(b.num||99));
  const bench=team().players.filter(p=>!inXI.has(p.id));
  return head(admin()?'Line-up':'My line-up',`${L.form==='Free'?'Free formation':esc(L.form)}${canEditL()?(L.form==='Free'?' · drag players anywhere, tap one to choose who plays':' · tap a position to choose who plays'):''}`,canEditL()?`<label class="fsel"><span>Formation</span><select id="formsel" aria-label="Formation">${FLIST.map(f=>`<option value="${f}" ${L.form===f?'selected':''}>${f}</option>`).join('')}<option value="Free" ${L.form==='Free'?'selected':''}>Free formation (drag players)</option></select></label>`:'')+
  `<div class="tac"><div class="pitchw"><div class="pitch ${canEditL()&&L.form==='Free'?'free':''}" id="pitch"><i class="pl hl"></i><i class="pl cc1"></i><i class="pl box1"></i><i class="pl box2"></i>${chips}</div></div><div class="tside">
  ${canEditL()?card(s0?`Pick a player for ${s0}`:'Players',`<div class="scroll"><table class="tbl">${list.map(p=>{const i=L.xi.indexOf(p.id);return`<tr class="click ${i>=0?'inxi':''}" data-pick="${esc(p.id)}"><td class="n mute">${p.num??''}</td><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td>${i>=0?`<span class="tag">${sl[i][0]}</span>`:''}</td><td class="n"><button class="sqx" data-sqrm="${esc(p.id)}" title="Remove from squad" aria-label="Remove ${esc(p.name)} from squad">×</button></td></tr>`}).join('')||'<tr><td class="mute">Add players to the squad first.</td></tr>'}</table></div>`)
  :card('Substitutes and reserves',bench.length?`<table class="tbl">${bench.map(p=>`<tr class="click" data-p="${esc(p.id)}"><td class="n mute">${p.num??''}</td><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td></tr>`).join('')}</table>`:'<p class="pad mute">None listed.</p>')}</div></div>`},
fixtures(){const up=upcoming(),pl=played().reverse();
  const row=f=>{const o=opp(f);return`<li><div class="fd"><b>${fmtD(f.date,{day:'numeric',month:'short'})}</b><small>${esc(f.time||'')}</small></div><span class="ha">${f.ha==='N'?'N':f.ha}</span><div class="fo">${badge(o,22)}<div><b>${esc(o.name)}</b><small>${esc(f.comp)}${f.venue?' · '+esc(f.venue):''}</small>${f.done&&(f.scorers||[]).length?`<small>${scorerText(f)}</small>`:''}</div></div><div class="fr">${f.done?`${rchip(res(f))}<b>${scoreLine(f)}</b>`:''}${canEditL()?`<button class="btn sm" data-editfx="${esc(f.id)}">${f.done?'Edit':'Result'}</button>`:''}</div></li>`};
  return head('Fixtures and results',`${up.length} upcoming · ${pl.length} played`,canEditL()?'<button class="btn pri" data-addfx>Add match</button>':'')+
  `<div class="pad0">${card('Upcoming',up.length?`<ul class="fx">${up.map(row).join('')}</ul>`:'<p class="pad mute">No upcoming matches.</p>')}${card('Results',pl.length?`<ul class="fx">${pl.map(row).join('')}</ul>`:'<p class="pad mute">No results yet.</p>')}</div>`},
stats(){const pl=played(),st=pstats(),r=record(pl),byC={};for(const f of pl)(byC[f.comp]=byC[f.comp]||[]).push(f);
  const ps=team().players.map(p=>[p,st[p.id]||{apps:0,gl:0,as:0}]).sort((a,b)=>b[1].gl-a[1].gl||b[1].as-a[1].as||b[1].apps-a[1].apps);
  return head('Stats',`From ${pl.length} real results entered by the club`)+`<div class="grid">
  ${card('By competition',`<table class="tbl"><thead><tr><th>Competition</th><th class="n">P</th><th class="n">W</th><th class="n">D</th><th class="n">L</th><th class="n">GF</th><th class="n">GA</th></tr></thead>${Object.entries(byC).map(([c,l])=>{const x=record(l);return`<tr><td>${esc(c)}</td><td class="n">${x.p}</td><td class="n">${x.w}</td><td class="n">${x.d}</td><td class="n">${x.l}</td><td class="n">${x.gf}</td><td class="n">${x.ga}</td></tr>`}).join('')}<tr class="me"><td><b>All</b></td><td class="n">${r.p}</td><td class="n">${r.w}</td><td class="n">${r.d}</td><td class="n">${r.l}</td><td class="n">${r.gf}</td><td class="n">${r.ga}</td></tr></table>`)}
  ${card('Players',`<div class="scroll"><table class="tbl"><thead><tr><th>Name</th><th class="n">Apps</th><th class="n">Goals</th><th class="n">Assists</th></tr></thead>${ps.map(([p,s])=>`<tr class="click" data-p="${esc(p.id)}"><td class="nm">${esc(p.name)}</td><td class="n">${s.apps}</td><td class="n">${s.gl}</td><td class="n">${s.as}</td></tr>`).join('')}</table></div>`,'wide')}</div>`},
msl(){const q=mslQ.toLowerCase(),g={All:null,GK:'GK',DEF:'DF',MID:'MF',ATT:'FW'}[mslF],FR=mslK==='free',showNat=mslK!=='loc';
  const cq=mslCQ.trim().toLowerCase(),nq=mslNQ.trim().toLowerCase(),cm=c=>FR?c.free:!c.free&&(!cq||c.name.toLowerCase().includes(cq)||(c.short||'').toLowerCase()===cq),nm=p=>!showNat||!nq||[p.nat].some(n=>n&&(n.toLowerCase()===nq||(NATN[n]||'').toLowerCase().includes(nq)));
  effList();const ckey=[EFFS,EFFD&&EFFD.updated,mslQ,mslCQ,mslNQ,mslF,mslK,mslS,mslSD].join('\u0001');let rows,S,dir;
  if(MSLC&&MSLC.k===ckey&&MSLC.e===EFF){({rows,S,dir}=MSLC)}else{
  rows=effList().filter(([c,p])=>cm(c)&&(FR||fitsKind(p.nat,mslK))&&(!g||p.pos===g)&&nm(p)&&(!q||(p._lc||(p._lc=p.name.toLowerCase())).includes(q)));
  S=mslS||(FR?'value':new Set(rows.map(r=>r[0].id)).size===1?'num':'');dir=mslS?mslSD:(S==='value'?-1:1);
  if(S){const kf=SORTS[S][1],ks=new Map();for(const r of rows)ks.set(r,kf(r));rows.sort((a,b)=>{const x=ks.get(a),y=ks.get(b);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return-1;return(x<y?-1:x>y?1:0)*dir})}
    MSLC={k:ckey,e:EFF,rows,S,dir}}
  const th=(k,l,cls)=>`<th class="${cls||''} sort ${S===k?'on':''}" data-ms="${k}">${l}${S===k?(dir>0?' ▲':' ▼'):''}</th>`;
  const act=admin()||fanMode();const sortOpts=Object.entries(SORTS).filter(([k])=>(k!=='club'||!FR)&&(k!=='conf'||showNat)&&(k!=='since'||FR)&&(k!=='num'||!FR));
  return head('Player list',`${effList().length} players${admin()?' · ':''}${admin()?'<button class="btn sm" data-newlp>Add player</button> ':''}<button class="btn sm" data-clubs>Clubs</button>`,`<div class="tabs">${[['loc','Malaysian players'],['for','Foreign players'],['free','Free agents']].map(([k,l])=>`<button data-mk="${k}" class="${mslK===k?'on':''}">${l}</button>`).join('')}</div>`)+`<div class="pad0">
  <section class="card"><div class="pad filt"><div class="tabs">${['All','GK','DEF','MID','ATT'].map(f=>`<button data-mf="${f}" class="${mslF===f?'on':''}">${f}</button>`).join('')}</div><div class="srch3 ${showNat&&!FR?'':'two'}"><input id="mq" type="search" placeholder="Search player" value="${esc(mslQ)}" aria-label="Search player">${FR?'':`<input id="mcq" type="search" placeholder="Search club" value="${esc(mslCQ)}" aria-label="Search club">`}${showNat?`<input id="mnq" type="search" placeholder="Search country" value="${esc(mslNQ)}" aria-label="Search country">`:''}</div><span class="mute">${rows.length} player${rows.length===1?'':'s'}${FR?' without a club':''}</span></div>
  <div class="scroll"><table class="tbl big"><thead><tr>${FR?'':th('num','No.','n')}${th('pos','Pos')}${th('name','Name')}${th('nat','Nat')}${showNat?th('conf','Conf'):''}${th('age','Age','n')}${FR?`<th>Position</th>${th('since','Free since')}${th('value','Value','n')}`:th('club','Club')+th('value','Value','n')}${act?'<th></th>':''}</tr></thead><tbody>${rows.slice(Math.min(mslPg,Math.max(0,Math.ceil(rows.length/50)-1))*50,Math.min(mslPg,Math.max(0,Math.ceil(rows.length/50)-1))*50+50).map(([c,p])=>`<tr class="click" data-mp="${esc(p.key)}">${FR?'':`<td class="n mute">${p.num??'–'}</td>`}<td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="mute">${showNat?(p.nat?natLink(p.nat):'?'):natLink('MAS')}</td>${showNat?`<td class="mute">${p.nat?confOf(p.nat):'–'}</td>`:''}<td class="n">${p.age??'–'}</td>${FR?`<td>${esc(p.detail||POSN[p.pos])}</td><td class="mute">${p.since?fmtD(p.since,{day:'numeric',month:'short',year:'numeric'}):'–'}</td><td class="n">${esc(valTxt(p.value))}</td>`:`<td class="tm">${badge(c,16)}${esc(c.short)}</td><td class="n">${esc(valTxt(p.value))}</td>`}${act?`<td>${actBtn(c,p,true)}</td>`:''}</tr>`).join('')||`<tr><td class="mute" colspan="8">No players match.</td></tr>`}</tbody></table></div>${rows.length>50?(()=>{const np=Math.ceil(rows.length/50),p=Math.min(mslPg,np-1);return`<div class="pad row pager"><button class="btn sm" data-mslpg="${p-1}" ${p<=0?'disabled':''}>‹ Prev</button><span class="mute">Page ${p+1} of ${np} · ${p*50+1}–${Math.min(rows.length,p*50+50)} of ${rows.length}</span><button class="btn sm" data-mslpg="${p+1}" ${p>=np-1?'disabled':''}>Next ›</button></div>`})():''}</section></div>`},
club(){const r=record(played());return head('Club Info','Based in Kedah')+`<div class="grid">
  ${card('Club',`<div class="clubc">${badge(us(),96)}<div class="kv"><span>Name</span><b>${esc(D.name)}</b><span>Short name</span><b>${esc(D.short)}</b><span>Home town</span><b>Kedah</b><span>Stadium</span><b>${esc(D.stadium)}</b><span>Manager</span><b>${esc(D.mgr||'–')}</b></div></div>${admin()?'<div class="pad"><button class="btn" data-editclub>Edit club details</button></div>':''}`)}
  ${card('Transfers',transfersCard(),'wide')}
  ${admin()?card('Admin',`<p class="pad mute">You're signed in as an admin of this page, so you can change the squad, line-up, players and clubs. Everyone else sees the fan view. ${mode==='online'?'Changes are shared online instantly.':'Changes are saved on this device only.'}</p><div class="pad row">${confirmReset?'<button class="btn danger" data-resetyes>Yes, delete all club data</button><button class="btn" data-resetno>Cancel</button>':'<button class="btn danger" data-reset>Reset all club data</button>'}</div>`):''}</div>`}
};
function transfersCard(){const done=(D.offers||[]).filter(o=>o.status==='completed').slice().reverse(),free=D.players.filter(p=>p.from==='Free agent');
  const rows=done.map(o=>`<tr><td class="mute">${fmtD(o.date,{day:'numeric',month:'short'})}</td><td class="nm">${esc(o.name)}</td><td>${esc(o.club)}</td><td>${o.final.type==='loan'?'Loan':rm(o.final.fee)}</td></tr>`).join('');
  const pend=admin()?(D.offers||[]).filter(o=>o.status==='accepted'||o.status==='counter'):[];
  return`${pend.length?`<p class="pad">Waiting for you: ${pend.map(o=>`<a class="plk" data-showoffer="${esc(o.id)}">${esc(o.name)} (${VERD[o.status][0].toLowerCase()})</a>`).join(', ')}</p>`:''}${rows?`<table class="tbl"><thead><tr><th>Date</th><th>Player</th><th>From</th><th>Fee</th></tr></thead>${rows}</table>`:'<p class="pad mute">No completed transfers yet.</p>'}${free.length?`<p class="pad mute">Free signings: ${free.map(p=>esc(p.name)).join(', ')}</p>`:''}`}
function scorerText(f){return(f.scorers||[]).map(s=>{const p=P(s.pid);const n=s.og?'Own goal':p?p.name.split(' ').slice(-1)[0]:'Unknown';return`${s.pid&&p&&!s.og?`<a class="plk" data-p="${esc(s.pid)}">${esc(n)}</a>`:esc(n)}${s.min?' '+esc(s.min)+"'":''}`}).join(', ')}

/* ---------- modals ---------- */
function openModal(title,body,sub,tc){$('modal').innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh" style="--tc:${hex(tc||'#2b313c')};--tn:${on(tc||'#2b313c')}"><div><h2>${esc(title)}</h2>${sub?`<p>${sub}</p>`:''}</div><button class="x" data-close aria-label="Close">×</button></div><div class="mbody">${body}</div></div>`;$('modal').classList.add('open')}
function closeModal(){$('modal').classList.remove('open');$('modal').innerHTML=''}
function playerModal(id){const p=P(id);if(!p)return;const s=pstats()[id]||{apps:0,gl:0,as:0,matches:[]};
  const recent=played().filter(f=>(f.lineup||[]).includes(id)||(f.scorers||[]).some(x=>x.pid===id||x.aid===id)).slice(-6).reverse();
  openModal(p.name,`<div class="kv"><span>Shirt number</span><b>${p.num??'–'}</b><span>Position</span><b>${esc(p.detail||POSN[p.pos]||p.pos)}</b><span>Nationality</span><b>${p.nat?natLink(p.nat,NATN[p.nat]||p.nat):'–'}</b><span>Date of birth</span><b>${dobTxt(p)?`${dobTxt(p)}`:'Not listed'}</b><span>Age</span><b>${age(p)??'Not listed'}</b>${p.from?`<span>Previous club</span><b>${(()=>{const pc=allClubs().find(k=>k.name===p.from||(k.free&&p.from==='Free agent'));return pc?`<a class="plk" data-viewclub="${esc(pc.id)}">${esc(p.from)}</a>`:esc(p.from)})()}</b>`:''}</div>
  
  ${admin()?`<div class="row"><button class="btn" data-editp="${esc(id)}">Edit player</button><button class="btn danger" data-delp="${esc(id)}">Remove from squad</button></div>`:''}`,`${esc(p.pos)} · ${esc(D.name)}`,ME.c1)}
function mslModal(key){const f=findKey(key);if(!f)return;const[c,p]=f,inSq=inSquad(p);
  openModal(p.name,`<div class="kv"><span>Club</span><b><a class="plk" data-viewclub="${esc(c.id)}">${c.free?'Free agent (no club)':esc(c.name)}</a></b>${c.free?'':`<span>Shirt number</span><b>${p.num??'–'}</b>`}<span>Position</span><b>${esc(p.detail||POSN[p.pos])}</b><span>Nationality</span><b>${p.nat?natLink(p.nat,NATN[p.nat]||p.nat):'Not listed'}</b>${p.since?`<span>Free agent since</span><b>${fmtD(p.since,{day:'numeric',month:'short',year:'numeric'})}</b>`:''}${p.value?`<span>Market value</span><b>${esc(valTxt(p.value))}${String(p.value).startsWith('~')?' <small class="mute">estimate</small>':''}</b>`:''}<span>Date of birth</span><b>${p.dob?dobTxt(p):'Not listed'}</b><span>Age</span><b>${p.age??'Not listed'}</b></div>${admin()||fanMode()?`<div class="row">${actBtn(c,p,false)}${inSq?`<button class="btn danger" data-sqrmk="${esc(key)}">Remove from squad</button>`:''}${admin()?`<button class="btn" data-editmsl="${esc(key)}">Edit player</button>`:''}</div>${!c.free&&!c.own&&canOffer()?offerHistory(key):''}`:''}`,`${esc(p.detail||p.pos)} · ${c.free?'Free agent':esc(c.name)}`,c.c1)}
function pfRead(){const name=$('f_name').value.trim();if(!name){$('pferr').textContent='Enter a name.';return null}const intl=$('f_natw')&&!$('f_natw').hidden,nat=intl?$('f_nat').value:'MAS';if(intl&&!nat){$('pferr').textContent='Choose the player\'s country.';return null}return{name,pos:$('f_pos').value,nat}}
function pfHTML(p,btn){return`<form id="pf" class="frm"><label class="fld"><span>Name</span><input id="f_name" value="${esc(p.name)}" maxlength="50" required autocomplete="off"></label>
  <label class="fld"><span>Position</span><select id="f_pos">${Object.entries(POSN).map(([k,v])=>`<option value="${k}" ${p.pos===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <div class="fld full"><span>Player type</span><div class="seg"><button type="button" data-ptype="loc" class="${p.nat!=='MAS'&&p.nat?'':'on'}">Local (Malaysian)</button><button type="button" data-ptype="for" class="${p.nat!=='MAS'&&p.nat?'on':''}">International</button></div></div>
  <label class="fld" id="f_natw" ${p.nat!=='MAS'&&p.nat?'':'hidden'}><span>Nationality</span><select id="f_nat"><option value="">Choose country…</option>${Object.entries(NATN).filter(([k])=>k!=='MAS').sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>`<option value="${k}" ${p.nat===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <div class="row full"><button class="btn pri" type="submit">${btn}</button></div><p class="err full" id="pferr"></p></form>`}
const natOpts=(sel,blank)=>`<option value="">${blank}</option>${Object.entries(NATN).filter(([k])=>k!=='MAS').sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>`<option value="${k}" ${sel===k?'selected':''}>${esc(v)}</option>`).join('')}`;
function editHTML(p,clubSel){const intl=p.nat&&p.nat!=='MAS';return`<form id="ef" class="frm">
  <label class="fld"><span>Name</span><input id="f_name" value="${esc(p.name)}" maxlength="50" required autocomplete="off"></label>
  <label class="fld"><span>Shirt number</span><input id="e_num" type="number" min="0" max="99" inputmode="numeric" value="${p.num??''}" placeholder="None"></label>
  <label class="fld"><span>Position</span><select id="f_pos">${Object.entries(POSN).map(([k,v])=>`<option value="${k}" ${p.pos===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <label class="fld"><span>Detailed position</span><input id="e_det" value="${esc(p.detail||'')}" maxlength="30" placeholder="e.g. Left Winger" autocomplete="off"></label>
  <div class="fld full"><span>Player type</span><div class="seg"><button type="button" data-ptype="loc" class="${intl?'':'on'}">Local (Malaysian)</button><button type="button" data-ptype="for" class="${intl?'on':''}">International</button></div></div>
  <label class="fld" id="f_natw" ${intl?'':'hidden'}><span>Nationality</span><select id="f_nat">${natOpts(p.nat,'Choose country…')}</select></label>
  <label class="fld"><span>Second nationality</span><select id="e_nat2">${natOpts(p.nat2,'None').replace('</option>',`</option><option value="MAS" ${p.nat2==='MAS'?'selected':''}>Malaysia</option>`)}</select></label>
  <label class="fld"><span>Date of birth</span><input id="e_dob" type="date" value="${esc(p.dob||'')}"></label>
  <label class="fld"><span>Market value (€)</span><input id="e_val" value="${esc(String(p.value||'').replace(/^[~€]+/,'').replace('€',''))}" maxlength="12" placeholder="e.g. 150k or 1.2M" autocomplete="off"></label>
  ${clubSel?`<label class="fld"><span>Club</span><select id="e_club">${allClubs().slice().sort((x,y)=>x.free?1:y.free?-1:String(x.name).localeCompare(String(y.name))).map(c=>`<option value="${c.id}" ${clubSel===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>`:''}
  <div class="row full"><button class="btn pri" type="submit">Save changes</button><button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="pferr"></p></form>`}
function editRead(){const name=$('f_name').value.trim();if(!name){$('pferr').textContent='Enter a name.';return null}const intl=!$('f_natw').hidden,nat=intl?$('f_nat').value:'MAS';if(intl&&!nat){$('pferr').textContent='Choose the player\'s country.';return null}
  return{name,num:$('e_num').value===''?null:+$('e_num').value,pos:$('f_pos').value,detail:$('e_det').value.trim()||null,nat,nat2:$('e_nat2').value||null,dob:$('e_dob').value||null,...(()=>{const r=$('e_val')&&$('e_val').value.trim().replace(/[€\s,]/g,'');if(!r)return{};const m=r.match(/^(\d+(?:\.\d+)?)([kKmM]?)$/);if(!m)return{};return{value:'€'+m[1]+(m[2]||'k').toLowerCase().replace('m','M')}})()}}
function newListPlayer(cid){const cl=allClubs().filter(c=>!c.free);
  openModal('Add player to list',editHTML({name:'',num:null,pos:'MF',nat:'MAS'},cid||(cl[cl.length-1]||{}).id||'c1').replace('Save changes','Add to player list'),'Player list',ME.c1);
  $('ef').onsubmit=e=>{e.preventDefault();const v=editRead();if(!v)return;D.dbPlayers=D.dbPlayers||[];const key='x'+uid('');D.dbPlayers.push({key,...v,club:$('e_club').value});persist();closeModal();render();toast(`${v.name} added to the player list`);if(cid)clubView(cid)}}
function drawLogo(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const s=80,cv=document.createElement('canvas');cv.width=s;cv.height=Math.round(s*1.15);const x=cv.getContext('2d'),r=Math.min(cv.width/im.width,cv.height/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,(cv.width-w)/2,(cv.height-h)/2,w,h);let u=cv.toDataURL('image/webp',.85);if(!u.startsWith('data:image/webp'))u=cv.toDataURL('image/png');ok(u)};im.onerror=()=>no('That image could not be read. Try a PNG or JPG.');im.src=src})}
function readLogo(file){return new Promise((ok,no)=>{if(!file){no('No file chosen.');return}if(file.type&&!/^image\//.test(file.type)){no('Choose an image file.');return}const fr=new FileReader();fr.onload=()=>drawLogo(fr.result).then(ok,no);fr.onerror=()=>no('That file could not be read.');fr.readAsDataURL(file)})}
const logoField=(cur0)=>{const cur=okLogo(cur0)?cur0:null;return`<div class="fld full"><span>Logo</span><div class="logoed"><span id="lg_prev">${cur?`<img class="bdg logo" src="${cur}" width="48" height="55" alt="">`:'<span class="mute">No logo uploaded</span>'}</span><button type="button" class="btn sm" id="lg_btn">Upload image</button><input type="file" id="lg_file" accept="image/*" class="vh" tabindex="-1" aria-hidden="true"></div><div id="lg_paste" class="pastebox" contenteditable="true" role="textbox" aria-label="Paste a logo image here" data-ph="Or long-press here and Paste a copied image"></div><div>${cur?'<button type="button" class="btn sm" id="lg_rm">Remove</button>':''}</div></div>`};
function bindLogo(state){const pb=$('lg_paste');const take=async file=>{$('lg_prev').innerHTML='<span class="mute">Loading…</span>';try{state.logo=await readLogo(file);$('lg_prev').innerHTML=`<img class="bdg logo" src="${state.logo}" width="48" height="55" alt="">`}catch(e){$('lg_prev').innerHTML=`<span class="err">${esc(String(e))}</span>`}};
  if(pb){pb.onpaste=e=>{e.preventDefault();const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>i.type.startsWith('image/'));if(it)take(it.getAsFile());else $('lg_prev').innerHTML='<span class="err">No image in the clipboard. Copy an image first.</span>';pb.innerHTML=''};
    pb.oninput=()=>{const im=pb.querySelector('img');pb.innerHTML='';if(im&&/^data:image\//.test(im.src)){drawLogo(im.src).then(u=>{state.logo=u;$('lg_prev').innerHTML=`<img class="bdg logo" src="${u}" width="48" height="55" alt="">`},e=>{$('lg_prev').innerHTML=`<span class="err">${esc(String(e))}</span>`})}else if(im)$('lg_prev').innerHTML='<span class="err">That pasted image can\'t be used. Copy the image itself, not a link.</span>'};
    pb.ondragover=e=>e.preventDefault();pb.ondrop=e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f)take(f)}}
const f=$('lg_file'),bt=$('lg_btn');if(bt&&f)bt.onclick=e=>{e.preventDefault();e.stopPropagation();f.value='';f.click()};if(f)f.onchange=async()=>{if(!f.files||!f.files[0])return;$('lg_prev').innerHTML='<span class="mute">Loading…</span>';try{state.logo=await readLogo(f.files[0]);$('lg_prev').innerHTML=`<img class="bdg logo" src="${state.logo}" width="48" height="55" alt="">`}catch(e){$('lg_prev').innerHTML=`<span class="err">${esc(String(e))}</span>`}};const r=$('lg_rm');if(r)r.onclick=()=>{state.logo=null;$('lg_prev').innerHTML='<span class="mute">No logo uploaded</span>';r.remove()}}
function clubForm2(id){const custom=!id||(D.clubs||[]).some(x=>x.id===id),c=!id?{name:'',short:'',c1:'#1d4ed8',c2:'#ffffff'}:club(id);if(!c)return;const st={logo:c.logo||null};
  const n=id?effList().filter(([k])=>k.id===id).length:0;
  openModal(id?'Edit club':'Add club',`<form id="kf" class="frm"><label class="fld"><span>Club name</span><input id="k_name" value="${esc(c.name)}" maxlength="40" required autocomplete="off"></label><label class="fld"><span>Short name (3 letters)</span><input id="k_short" value="${esc(c.short)}" maxlength="3" autocomplete="off"></label><label class="fld"><span>Main colour</span><input id="k_c1" type="color" value="${hex(c.c1)}"></label><label class="fld"><span>Second colour</span><input id="k_c2" type="color" value="${hex(c.c2)}"></label>${logoField(st.logo)}
  <div class="row full"><button class="btn pri" type="submit">${id?'Save club':'Add club'}</button>${id&&custom?`<button class="btn danger" type="button" data-delclub="${esc(id)}">Delete club</button>`:''}${id&&!custom&&c.edited?`<button class="btn" type="button" data-resetclub="${esc(id)}">Undo my changes</button>`:''}<button class="btn" type="button" data-close>Cancel</button></div>${id&&n&&custom?`<p class="mute small full">Deleting moves its ${n} player${n>1?'s':''} to Free agents.</p>`:''}<p class="err full" id="kerr"></p></form>`,'Clubs',ME.c1);bindLogo(st);
  $('kf').onsubmit=e=>{e.preventDefault();const name=$('k_name').value.trim();if(!name){$('kerr').textContent='Enter a club name.';return}
    const short=($('k_short').value||name.split(/\s+/).map(w=>w[0]).join('')).replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'CLB';
    const v={name,short,c1:$('k_c1').value,c2:$('k_c2').value,logo:st.logo};D.clubs=D.clubs||[];if(!id)D.clubs.push({id:uid('k'),...v});else if(custom)Object.assign(D.clubs.find(x=>x.id===id),v);else{D.clubEdits=(D.clubEdits||[]).filter(x=>x.id!==id);D.clubEdits.push({id,...v})}persist();closeModal();render();toast(id?'Club updated':`${name} added`)}}
function clubsModal(q0){const q=(q0||'').trim().toLowerCase(),L=effList();
  const hits=q?allClubs().filter(c=>c.name.toLowerCase().includes(q)||(c.short||'').toLowerCase().includes(q)||(c.free&&'free agents'.includes(q))):[];
  openModal('Clubs',`<input id="cl_q" type="search" placeholder="Type a club name" value="${esc(q0||'')}" aria-label="Type a club name" autocomplete="off">
  <div id="cl_res">${q?(hits.length?`<table class="tbl">${hits.map(c=>`<tr class="click" data-viewclub="${esc(c.id)}"><td class="tm">${c.free?'':badge(c,22)}${esc(c.name)}</td><td class="n">${L.filter(([k])=>k.id===c.id).length} players</td></tr>`).join('')}</table>`:'<p class="mute">No club matches.</p>'):'<p class="mute small">Start typing to find a club.</p>'}</div>
  <div class="row">${admin()?'<button class="btn pri" data-addclub>Add club</button>':''}<button class="btn" data-close>Close</button></div>`,'Player list',ME.c1);
  const el=$('cl_q');el.focus();el.oninput=()=>{const pos=el.selectionStart;clubsModal(el.value);const n=$('cl_q');n.setSelectionRange(pos,pos)}}
let CVS={k:'pos',d:1};
function clubView(id,sk){if(sk){if(CVS.k===sk)CVS.d=-CVS.d;else{CVS.k=sk;CVS.d=sk==='value'||sk==='age'?-1:1}}else CVS={k:'pos',d:1};const c=club(id);if(!c)return;const pos=x=>'GDMA'.indexOf(PG[x.pos]),vn=x=>valNum(x.value)||0;let ps=effList().filter(([k])=>k.id===id).map(x=>x[1]).sort((a,b)=>pos(a)-pos(b)||(a.num||99)-(b.num||99));
  const SK={num:x=>x.num??999,pos,name:x=>x.name.toLowerCase(),nat:x=>(NATN[x.nat]||x.nat||'~').toLowerCase(),age:x=>x.age??-1,value:vn};if(CVS.k!=='pos'){const f=SK[CVS.k];ps=ps.slice().sort((a,b)=>{const x=f(a),y=f(b);return(x<y?-1:x>y?1:0)*CVS.d})}else if(CVS.d<0)ps=ps.slice().reverse();
  const tot=ps.reduce((s,p)=>s+vn(p),0),ages=ps.filter(p=>p.age!=null),avg=ages.length?(ages.reduce((s,p)=>s+p.age,0)/ages.length).toFixed(1):null,eur=v=>v>=1e6?'€'+(v/1e6).toFixed(2)+'M':'€'+Math.round(v/1e3)+'k',grp=CVS.k==='pos';
  const th=(k,l,cl)=>`<th class="${cl||''} srt${CVS.k===k?' on':''}" data-cvs="${k}" data-cvid="${esc(id)}">${l}${CVS.k===k?(CVS.d>0?' ▲':' ▼'):''}</th>`;
  openModal(c.name,`<div class="clubhd">${c.free?'':badge(c,72)}<div class="kv kv0c"><span>Club</span><b>${esc(c.name)}${c.short&&!c.free?` (${esc(c.short)})`:''}</b>${c.st?`<span>Stadium</span><b>${esc(c.st)}</b>`:''}<span>Players</span><b>${ps.length}</b>${tot?`<span>Squad value</span><b>${tot?'≈ '+eur(tot):'–'}</b>`:''}${avg?`<span>Average age</span><b>${avg}</b>`:''}<span>Malaysian</span><b>${ps.filter(p=>kind(p.nat)==='loc').length}</b><span>Foreign</span><b>${ps.filter(p=>kind(p.nat)==='for').length}</b>${ps.some(p=>kind(p.nat)==='unk')?`<span>Nationality not set</span><b>${ps.filter(p=>kind(p.nat)==='unk').length}</b>`:''}${c.free?'':`<span>Colours</span><b><i class="sw2" style="background:${hex(c.c1)}"></i><i class="sw2" style="background:${hex(c.c2)}"></i></b>`}</div></div><h4 class="sub">Player list</h4>
  <div class="scroll"><table class="tbl"><thead><tr>${th('num','No.','n')}${th('pos','Pos')}${th('name','Name')}${th('nat','Nat')}${th('age','Age','n')}${th('value','Value','n')}</tr></thead><tbody>${ps.map((p,i)=>{const hd=grp&&(i===0||PG[ps[i-1].pos]!==PG[p.pos])?`<tr class="grp"><td colspan="6">${POSN[p.pos]}s</td></tr>`:'';return hd+`<tr class="click" data-mp="${esc(p.key)}"><td class="n mute">${p.num??''}</td><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="mute">${p.nat?natLink(p.nat):'?'}</td><td class="n">${p.age??'–'}</td><td class="n">${esc(valTxt(p.value))}</td></tr>`}).join('')||'<tr><td class="mute" colspan="6">No players.</td></tr>'}</tbody></table></div>
  <div class="row">${admin()?`<button class="btn pri" data-addpl="${esc(id)}">Add player</button>`:''}${admin()&&!c.free?`<button class="btn" data-editclub2="${esc(id)}">Edit club and logo</button>`:''}<button class="btn" data-clubs2>All clubs</button><button class="btn" data-close>Close</button></div>`,c.free?'Players without a club':'Club profile',c.c1)}
const nrm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[.'’\-]/g,' ').replace(/\s+/g,' ').trim();
let NTS={k:'pos',d:1};
function ntMatch(code){const all=effList().filter(([c,p])=>p.nat===code),by={},last={};for(const r of all){const n=nrm(r[1].name);(by[n]=by[n]||[]).push(r);const t=n.split(' ');(last[t[t.length-1]]=last[t[t.length-1]]||[]).push(r)}
  const nt=(typeof NT!=='undefined'&&NT[code])||null,used=new Set(),call=[];
  if(nt)for(const s of nt.p.split(';')){const[pos,name,cl]=s.split('|');const n=nrm(name),t=n.split(' ');let r=(by[n]||[]).find(x=>!used.has(x[1].key));
    if(!r)r=(last[t[t.length-1]]||[]).find(x=>!used.has(x[1].key)&&nrm(x[1].name).split(' ')[0][0]===t[0][0]&&(nrm(x[0].name).includes(nrm(cl).split(' ')[0])||nrm(cl).includes(nrm(x[0].name).split(' ')[0])));
    if(r)used.add(r[1].key);call.push({pos,name,cl,r})}
  return{all,nt,call,rest:all.filter(r=>!used.has(r[1].key))}}
function natView(code,sk){if(sk){if(NTS.k===sk)NTS.d=-NTS.d;else{NTS.k=sk;NTS.d=sk==='value'||sk==='age'?-1:1}}else NTS={k:'pos',d:1};
  const{all,nt,call,rest}=ntMatch(code),nm=NATN[code]||code,cf=confOf(code),vn=x=>valNum(x.value)||0,pos=x=>'GDMA'.indexOf(PG[x]);
  const SK={pos:x=>pos(x.pos),name:x=>nrm(x.name),club:x=>nrm(x.r?x.r[0].name:x.cl),age:x=>x.r?x.r[1].age??-1:-1,value:x=>x.r?vn(x.r[1]):0};
  let cs=call.slice().sort((a,b)=>pos(a.pos)-pos(b.pos));if(NTS.k!=='pos'){const f=SK[NTS.k];cs.sort((a,b)=>{const x=f(a),y=f(b);return(x<y?-1:x>y?1:0)*NTS.d})}else if(NTS.d<0)cs.reverse();
  const th=(k,l,cl)=>`<th class="${cl||''} srt${NTS.k===k?' on':''}" data-nts="${k}" data-ntc="${code}">${l}${NTS.k===k?(NTS.d>0?' ▲':' ▼'):''}</th>`,grp=NTS.k==='pos';
  const row=(x,i)=>{const hd=grp&&(i===0||PG[cs[i-1].pos]!==PG[x.pos])?`<tr class="grp"><td colspan="5">${POSN[x.pos]||x.pos}s</td></tr>`:'';const p=x.r&&x.r[1],c=x.r&&x.r[0];
    return hd+`<tr class="${p?'click':''}" ${p?`data-mp="${esc(p.key)}"`:''}><td>${posTag(x.pos)}</td><td class="nm">${esc(p?p.name:x.name)}</td><td class="tm">${c&&!c.free?badge(c,16)+esc(c.short):''} <span class="mute">${esc(c&&!c.free?c.name:x.cl||'–')}</span></td><td class="n">${p?p.age??'–':'–'}</td><td class="n">${p?esc(valTxt(p.value)):'–'}</td></tr>`};
  const tot=call.reduce((s,x)=>s+(x.r?vn(x.r[1]):0),0),eur=v=>v>=1e6?'€'+(v/1e6).toFixed(1)+'M':'€'+Math.round(v/1e3)+'k';
  const rs=rest.slice().sort((a,b)=>vn(b[1])-vn(a[1])),lim=60;
  openModal(nm,`<div class="kv kv0c"><span>Country</span><b>${esc(nm)} (${code})</b><span>Confederation</span><b>${cf||'–'}</b><span>Players in the app</span><b>${all.length}</b>${nt?`<span>Latest call-up</span><b>${esc(nt.ev)}</b>${tot?`<span>Call-up value</span><b>≈ ${eur(tot)}</b>`:''}`:''}</div>
  <h4 class="sub">${nt?`Latest call-up (${call.length} players)`:'Latest call-up'}</h4>${nt?`<div class="scroll"><table class="tbl"><thead><tr>${th('pos','Pos')}${th('name','Name')}${th('club','Club')}${th('age','Age','n')}${th('value','Value','n')}</tr></thead><tbody>${cs.map(row).join('')}</tbody></table></div>`:'<p class="mute">No call-up listed for this country yet.</p>'}
  ${rs.length?`<h4 class="sub">Other ${esc(nm)} players in the app (${rs.length})</h4><div class="scroll"><table class="tbl"><thead><tr><th>Pos</th><th>Name</th><th>Club</th><th class="n">Age</th><th class="n">Value</th></tr></thead><tbody>${rs.slice(0,lim).map(([c,p])=>`<tr class="click" data-mp="${esc(p.key)}"><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="tm">${c.free?'<span class="mute">Free agent</span>':badge(c,16)+esc(c.short)}</td><td class="n">${p.age??'–'}</td><td class="n">${esc(valTxt(p.value))}</td></tr>`).join('')}</tbody></table></div>${rs.length>lim?`<p class="mute small">Showing the ${lim} most valuable. Search “${esc(nm)}” in the Player list to see all.</p>`:''}`:''}
  <div class="row"><button class="btn" data-close>Close</button></div>`,'National team')}
const natLink=(code,txt)=>code?`<a class="natlk" data-nat="${esc(code)}" title="${esc(NATN[code]||code)} national team">${esc(txt||code)}</a>`:'?';
function mslEditForm(key){const f=findKey(key);if(!f)return;const[c,p]=f,hasEdit=(D.edits||[]).some(e=>e.key===key);
  openModal('Edit player',editHTML(p,c.id)+(p.custom?'<div class="row"><button class="btn danger" data-delmsl="'+esc(key)+'">Delete from player list</button></div>':'')+(hasEdit?'<div class="row"><button class="btn" data-resetmsl="'+esc(key)+'">Undo all my edits to this player</button></div>':'')+'<p class="mute small">Changes apply to the player list for everyone.</p>','Player list',c.c1);
  $('ef').onsubmit=e=>{e.preventDefault();const v=editRead();if(!v)return;const nc=$('e_club').value;if(p.custom){Object.assign(D.dbPlayers.find(x=>x.key===key),v,{club:nc});persist();closeModal();render();toast('Player updated');return}const orig=MSL.find(x=>x.players.some(y=>y.key===key));
    D.edits=(D.edits||[]).filter(x=>x.key!==key);D.edits.push({key,...v,club:nc!==orig.id?nc:null});persist();closeModal();render();toast('Player updated')}}
function playerForm(id){const p=id?P(id):{name:'',num:'',pos:'MF',nat:'MAS',born:''};
  if(!id&&proN(D.players)>=PRO_MAX){toast(admin()?`The squad has ${PRO_MAX} pro players, the maximum.`:`The squad is full (${SQUAD_MAX} players).`);return}
  if(id){openModal('Edit player',editHTML(p,null),'Squad',ME.c1);$('ef').onsubmit=e=>{e.preventDefault();const v=editRead();if(!v)return;if(v.dob!==p.dob){p.age0=null;v.dobAdmin=true}Object.assign(P(id),v);persist();closeModal();render();toast('Player updated')};return}
  openModal('Add player',pfHTML(p,'Add to squad')+'<div class="row"><button class="btn" type="button" data-close>Cancel</button></div>','Squad',ME.c1);
  $('pf').onsubmit=e=>{e.preventDefault();const v=pfRead();if(!v)return;
    if(id)Object.assign(P(id),v);else D.players.push({id:uid('p'),...v,num:null,from:null});persist();closeModal();render();toast(id?'Player updated':'Player added')}}
function clubForm(){openModal('Edit club details',`<form id="cf" class="frm"><label class="fld"><span>Club name</span><input id="c_name" value="${esc(D.name)}" maxlength="40" required></label><label class="fld"><span>Short name</span><input id="c_short" value="${esc(D.short)}" maxlength="3"></label><label class="fld"><span>Manager</span><input id="c_mgr" value="${esc(D.mgr||'')}" maxlength="40"></label><label class="fld"><span>Stadium</span><input id="c_std" value="${esc(D.stadium)}" maxlength="50"></label>${logoField(D.logo||null)}<label class="fld full"><span>Or use a text logo (leave empty to use the image)</span><input id="c_ltxt" maxlength="16" placeholder="e.g. KEDAH FC" value="${esc(D.logoText||'')}"></label><div class="row full"><button class="btn pri" type="submit">Save</button><button class="btn" type="button" data-close>Cancel</button></div></form>`,'Club',ME.c1);const st={logo:D.logo||null};bindLogo(st);
  $('cf').onsubmit=e=>{e.preventDefault();const n=$('c_name').value.trim();if(!n)return;{const lt=$('c_ltxt').value.trim();D.logoText=lt;D.logo=lt?null:st.logo}D.name=n;D.short=($('c_short').value.replace(/[^A-Za-z]/g,'').toUpperCase()||D.short).slice(0,3);D.mgr=$('c_mgr').value.trim();D.stadium=$('c_std').value.trim()||D.stadium;persist();closeModal();render()}}
function fixtureForm(id){const f=id?clone((D.fixtures||[]).find(x=>x.id===id)):{id:uid('f'),oppId:'',oppName:'',date:'',time:'',ha:'H',comp:'Super League',venue:'',done:false,gf:0,ga:0,scorers:[],lineup:D.xi.filter(Boolean)};
  if(!f)return;const sq=D.players.slice().sort((a,b)=>(a.num||99)-(b.num||99));
  const opts=(sel,blank)=>`${blank?`<option value="">${blank}</option>`:''}${sq.map(p=>`<option value="${esc(p.id)}" ${sel===p.id?'selected':''}>${p.num!=null?p.num+' · ':''}${esc(p.name)}</option>`).join('')}`;
  const scRow=(s,i)=>`<div class="scr" data-i="${i}"><select class="sc_p" aria-label="Scorer"><option value="og" ${s.og?'selected':''}>Own goal (opponent)</option>${opts(s.og?'':s.pid,'Scorer…')}</select><input class="sc_m" type="number" min="1" max="130" inputmode="numeric" placeholder="Min" value="${esc(s.min||'')}" aria-label="Minute"><select class="sc_a" aria-label="Assist">${opts(s.aid,'No assist')}</select><button type="button" class="x2" data-rmsc="${i}" aria-label="Remove goal">×</button></div>`;
  const draw=()=>{openModal(id?'Edit match':'Add match',`<form id="ff" class="frm">
  <label class="fld"><span>Opponent</span><select id="x_opp"><option value="">Other team…</option>${allClubs().filter(c=>!c.free).map(c=>`<option value="${c.id}" ${f.oppId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
  <label class="fld" id="x_othw" ${f.oppId?'hidden':''}><span>Opponent name</span><input id="x_oth" value="${esc(f.oppName)}" maxlength="50" autocomplete="off"></label>
  <label class="fld"><span>Competition</span><input id="x_comp" list="comps" value="${esc(f.comp)}" maxlength="40"><datalist id="comps">${COMPS.map(c=>`<option value="${c}">`).join('')}</datalist></label>
  <label class="fld"><span>Date</span><input id="x_date" type="date" value="${esc(f.date)}"></label>
  <label class="fld"><span>Kick-off</span><input id="x_time" type="time" value="${esc(f.time)}"></label>
  <div class="fld"><span>Venue</span><div class="seg">${[['H','Home'],['A','Away'],['N','Neutral']].map(([k,l])=>`<button type="button" data-ha="${k}" class="${f.ha===k?'on':''}">${l}</button>`).join('')}</div></div>
  <label class="fld full"><span>Stadium</span><input id="x_venue" value="${esc(f.venue||(f.ha==='H'?D.stadium:''))}" maxlength="60"></label>
  <label class="ck full"><input type="checkbox" id="x_done" ${f.done?'checked':''}> Match played: enter the real result</label>
  ${f.done?`<div class="full res2"><label class="fld"><span>${esc(D.name)}</span><input id="x_gf" type="number" min="0" max="30" inputmode="numeric" value="${f.gf}"></label><label class="fld"><span>${esc(opp(f).name)}</span><input id="x_ga" type="number" min="0" max="30" inputmode="numeric" value="${f.ga}"></label></div>
  <div class="full"><h4 class="sub">Our goals</h4>${f.scorers.map(scRow).join('')}<button type="button" class="btn sm" data-addsc>Add goal</button></div>
  <div class="full"><h4 class="sub">Who played (${f.lineup.length})</h4><div class="lu">${sq.map(p=>`<label class="ck"><input type="checkbox" class="lu_c" value="${esc(p.id)}" ${f.lineup.includes(p.id)?'checked':''}> ${p.num!=null?p.num+' ':''}${esc(p.name)}</label>`).join('')||'<span class="mute">No squad players yet.</span>'}</div></div>`:''}
  <div class="row full"><button class="btn pri" type="submit">Save match</button>${id?'<button class="btn danger" type="button" data-delfx>Delete match</button>':''}<button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="fferr"></p></form>`,'Fixtures',ME.c1);bindF()};
  const read=()=>{f.oppId=$('x_opp').value;f.oppName=$('x_oth')?$('x_oth').value.trim():'';f.comp=$('x_comp').value.trim()||'Friendly';f.date=$('x_date').value;f.time=$('x_time').value;f.venue=$('x_venue').value.trim();f.done=$('x_done').checked;
    if($('x_gf')){f.gf=Math.max(0,+$('x_gf').value||0);f.ga=Math.max(0,+$('x_ga').value||0);
      f.scorers=[...document.querySelectorAll('.scr')].map(r=>{const v=r.querySelector('.sc_p').value;return{pid:v==='og'?null:v||null,og:v==='og',min:r.querySelector('.sc_m').value,aid:r.querySelector('.sc_a').value||null}});
      f.lineup=[...document.querySelectorAll('.lu_c')].filter(c=>c.checked).map(c=>c.value)}};
  const bindF=()=>{const fm=$('ff');
    $('x_opp').onchange=()=>{$('x_othw').hidden=!!$('x_opp').value};
    $('x_done').onchange=()=>{read();draw()};
    fm.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
      if(d.ha){read();f.ha=d.ha;if(f.ha==='H'&&!f.venue)f.venue=D.stadium;draw();return}
      if(d.addsc!==undefined){read();f.scorers.push({pid:null,og:false,min:'',aid:null});draw();return}
      if(d.rmsc!==undefined){read();f.scorers.splice(+d.rmsc,1);draw();return}
      if(d.delfx!==undefined){if(b.dataset.sure){D.fixtures=D.fixtures.filter(x=>x.id!==id);persist();closeModal();render();toast('Match deleted')}else{b.dataset.sure='1';b.textContent='Tap again to delete'}}};
    fm.onsubmit=e=>{e.preventDefault();read();if(!f.oppId&&!f.oppName){$('fferr').textContent='Choose an opponent or type its name.';return}
      if(f.done){f.scorers=f.scorers.filter(s=>s.og||s.pid);if(f.scorers.length>f.gf){$('fferr').textContent=`You listed ${f.scorers.length} goals but the score says ${f.gf}.`;return}}
      if(!f.oppId)f.oppId='';D.fixtures=D.fixtures||[];const i=D.fixtures.findIndex(x=>x.id===f.id);if(i>=0)D.fixtures[i]=f;else D.fixtures.push(f);persist();closeModal();render();toast(f.done?'Result saved':'Match saved')}};
  draw()}

/* ---------- events ---------- */
function bindMain(){const app=$('app');app.onclick=e=>{const b=e.target.closest('button,[data-nat],[data-fanclub],[data-p],[data-mp],[data-pick],[data-showoffer],[data-fp],[data-ms]');if(!b)return;const d=b.dataset;
  if(b.id==='role'){asFan=!asFan;selSlot=null;render();toast(asFan?'Showing what fans see':'Admin controls on');return}
  if(d.go){page=VIEWS[d.go]&&pagesNow().some(x=>x[0]===d.go)?d.go:pagesNow()[0][0];selSlot=null;confirmReset=false;render();$('main').scrollTop=0;return}
  if(d.vote&&d.pts){castVote(d.vote,+d.pts);return}
  if('ctenter' in d){if(!admin()&&!isTop()){payModal();return}const t=fanTeam();if(!okLogo(t.logo)||!F.name){toast('Set your club name and logo in Club Info first.');return}saveEntry({name:t.name,short:t.short,c1:t.c1,c2:t.c2,logo:t.logo});toast('Your entry is in the vote');return}
  if('ctwithdraw' in d){if(b.dataset.sure){delEntry(meId());toast('Entry withdrawn')}else{b.dataset.sure='1';b.textContent='Tap again to withdraw'}return}
  if(d.ctdel&&admin()){if(b.dataset.sure){delEntry(d.ctdel);toast('Entry removed')}else{b.dataset.sure='1';b.textContent='Tap again'}return}
  if('ctclose' in d&&admin()){if(b.dataset.sure){D.contest.open=false;D.contest.closed=new Date().toISOString();persist();render();toast('Vote closed')}else{b.dataset.sure='1';b.textContent='Tap again to close'}return}
  if('ctopen' in d&&admin()){D.contest.open=true;persist();render();toast('Vote reopened');return}
  if('ctnew' in d&&admin()){if(b.dataset.sure){D.contest=null;persist();render()}else{b.dataset.sure='1';b.textContent='Tap again for a new vote'}return}
  if(d.ctapply&&admin()){const e=ctEntries().find(x=>x.id===d.ctapply);if(!e)return;D.name=e.name;D.short=(e.short||D.short).slice(0,3);D.logo=e.logo;D.logoText='';persist();render();toast(`${e.name} is now the official club name and logo`);return}
  if(d.fanclub&&admin()&&!e.target.closest('[data-tier]')){fanClubModal(d.fanclub);return}
  if('clearsq' in d&&fanMode()&&isTop()){if(b.dataset.sure){const n=F.squad.length;F.squad=[];if(F.xi)F.xi=F.xi.map(()=>null);saveFan();render();toast(`${n} player${n===1?'':'s'} released. Your budget is back to ${rm(myBudget())}.`)}else{b.dataset.sure='1';b.textContent=`Tap again to release all ${F.squad.length}`;setTimeout(()=>{if(b.isConnected&&b.dataset.sure){delete b.dataset.sure;b.textContent='Clear squad'}},4000)}return}
  if('autopick' in d){autoPickModal();return}
  if('paywall' in d){payModal();return}
  if(d.receipt&&admin()){const r=PAYREQS.find(x=>x.id===d.receipt);if(r&&okImg(r.receipt))openModal('Payment receipt',`<div class="rcbig"><img src="${r.receipt}" alt="Payment receipt"></div><div class="kv"><span>Team</span><b>${esc(r.team||'–')}</b><span>Amount due</span><b>RM ${(+r.amount||0).toFixed(2)}</b><span>Reference</span><b>${esc(r.ref||'–')}</b></div><div class="row"><button class="btn pri" data-payok="${esc(r.id)}">Approve</button><button class="btn" data-close>Close</button></div>`,'Check it against your account',ME.c1);return}
  if(d.payok&&admin()){decidePay(d.payok,true);return}
  if(d.payno&&admin()){if(b.dataset.sure){decidePay(d.payno,false)}else{b.dataset.sure='1';b.textContent='Tap again'}return}
  if('newpost' in d){postForm();return}
  if(d.editpost){postForm(d.editpost);return}
  if('postsmore' in d){postsMore=true;render();return}
  if(d.delpost&&admin()){if(b.dataset.sure){D.posts=(D.posts||[]).filter(x=>x.id!==d.delpost);persist();render();toast('Post deleted')}else{b.dataset.sure='1';b.textContent='Tap again to delete'}return}
  if(d.addmsl){addMsl(d.addmsl);return}
  if(d.p){playerModal(d.p);return}
  if(d.fp){const x=F.squad.find(q=>q.id===d.fp);if(x&&x.srcKey&&findKey(x.srcKey))mslModal(x.srcKey);return}
  if(d.nat){natView(d.nat);return}
  if(d.mp){mslModal(d.mp);return}
  if(d.mc){mslClub=d.mc;render();return}
  if(d.mf){mslF=d.mf;mslPg=0;render();return}
  if(d.clubs!==undefined){clubsModal();return}
  if(d.lbt){lbTab=d.lbt;confirmApply=false;render();return}
  if(d.mk){mslK=d.mk;mslS='';mslPg=0;render();return}
  if(d.ms){mslPg=0;if(mslS===d.ms)mslSD=-mslSD;else{mslS=d.ms;mslSD=d.ms==='value'?-1:1}render();return}
  if(b.id==='msdir'){if(!mslS){mslS=SORTS[FRk()]?FRk():'name'}mslSD=-mslSD;render();return}
  if(d.tier&&d.uid&&admin()){TIERS=TIERS.filter(t=>t.id!==d.uid);TIERS.push({id:d.uid,tier:d.tier});if(TDOC)saveTiers().catch(()=>toast('Could not save the tier.'));render();toast(d.tier==='top'?'Membership given':'Membership removed');return}
  if(d.offer){offerForm(d.offer);return}
  if(d.showoffer){const o=team().offers.find(x=>x.id===d.showoffer);if(o)showVerdict(o);return}
  if(d.needtop!==undefined){payModal();return}
  if(d.slot!==undefined&&canEditL()){if(Date.now()-dragEnd<350)return;slotModal(+d.slot,'squad');return}
  if(d.pick&&canEditL()){if(admin())playerModal(d.pick);else{const x=LP(d.pick);if(x&&x.srcKey&&findKey(x.srcKey))mslModal(x.srcKey)}return}
  if(d.frel){if(b.dataset.sure){sqRemove(d.frel)}else{b.dataset.sure='1';b.textContent='Tap again'}return}
  if(!admin())return;
  if(d.newlp!==undefined){newListPlayer();return}
  if(d.apply!==undefined){confirmApply=true;render();return}
  if(d.applyno!==undefined){confirmApply=false;render();return}
  if(d.applyyes!==undefined){const{chosen}=fansSquad();D.players=chosen.map(x=>({id:uid('p'),...fromList(x.c,x.p),from:x.c.free?'Free agent':x.c.name}));D.xi=Array(11).fill(null);if(D.fpos)D.fpos=D.fpos;confirmApply=false;persist();page='squad';render();toast(`The club squad is now the fans' 30`);return}
  if(d.addfx!==undefined){fixtureForm();return}
  if(d.editfx){fixtureForm(d.editfx);return}
  if(d.addp!==undefined){playerForm();return}
  if(d.editclub!==undefined){clubForm();return}
  
  if(d.reset!==undefined){confirmReset=true;render();return}
  if(d.resetno!==undefined){confirmReset=false;render();return}
  if(d.resetyes!==undefined){confirmReset=false;D=null;if(mode==='online'){writing=writing.then(()=>DOC.delete()).catch(()=>toast('Could not reset.'))}else{try{localStorage.removeItem(KEY)}catch(e){}}page='home';render();return}};
  const fcf=$('fcf');if(fcf){const st={logo:F.logo||null};bindLogo(st);fcf.onsubmit=e=>{e.preventDefault();F.name=$('fc_name').value.trim();F.short=$('fc_short').value.replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase();F.c1=$('fc_c1').value;F.c2=$('fc_c2').value;F.logo=st.logo;saveFan();render();toast('Club saved')}}
  const so=$('msort');if(so)so.onchange=()=>{mslS=so.value;mslSD=so.value==='value'?-1:1;render()};
  const fs=$('formsel');if(fs)fs.onchange=()=>{const L=LT(),prev=slots();L.form=fs.value;if(L.form==='Free'&&(!L.fpos||L.fpos.length!==11))L.fpos=prev.map(s=>[Math.round(s[1]),Math.round(s[2])]);selSlot=null;saveTeam();render()};
  const pt=$('pitch');if(pt&&canEditL()&&LT().form==='Free')bindDrag(pt);
    for(const [id,set] of [['mq',v=>mslQ=v],['mcq',v=>mslCQ=v],['mnq',v=>mslNQ=v]]){const el=$(id);if(el)el.oninput=()=>{set(el.value);mslPg=0;clearTimeout(mslT);mslT=setTimeout(()=>{const pos=el.selectionStart;render();const n=$(id);if(n){n.focus();n.setSelectionRange(pos,pos)}},150)}}
    document.querySelectorAll('[data-mslpg]').forEach(b=>b.onclick=e=>{e.stopPropagation();mslPg=Math.max(0,+b.dataset.mslpg);render();const t=document.querySelector('.tbl.big');if(t)t.scrollIntoView({block:'start'})})}
let mslPg=0,mslT=0,MSLC=null;
const SQUAD_MAX=30,PRO_MAX=25,AM_MAX=10;
const proN=l=>l.filter(p=>!p.amateur).length,amN=l=>l.filter(p=>p.amateur).length;
const sqFullT=t=>t&&t.fan?t.players.length>=SQUAD_MAX:proN(t.players)>=PRO_MAX;
const sqCap=t=>t&&t.fan?`${t.players.length}/${SQUAD_MAX}`:`${proN(t.players)}/${PRO_MAX} pro · ${amN(t.players)}/${AM_MAX} amateur`;
let SM={i:0,tab:'squad',q:''};
function placeAt(i,pid){const L=LT();const j=L.xi.indexOf(pid);if(j>=0&&j!==i)L.xi[j]=L.xi[i];L.xi[i]=pid}
function slotModal(i,tab,qq){SM={i,tab:tab||SM.tab,q:qq??''};const s=slots()[i],lab=s[0],g=SLOTG[lab],full=sqFullT(team()),cur=LP(LT().xi[i]);
  const tabs=`<div class="seg mtabs">${[['squad',`Squad (${team().players.length})`],['loc','Malaysian'],['for','Foreign'],...(admin()?[['new','New player']]:[])].map(([k,l])=>`<button type="button" data-st="${k}" class="${SM.tab===k?'on':''}">${l}</button>`).join('')}</div>`;
  const qv=SM.q.toLowerCase();let body='';
  if(SM.tab==='squad'){const ko={loc:0,for:1,unk:2},ps=team().players.filter(p=>!qv||p.name.toLowerCase().includes(qv)).sort((a,b)=>ko[kind(a.nat)]-ko[kind(b.nat)]||((PG[b.pos]===g)-(PG[a.pos]===g))||(a.num||99)-(b.num||99));
    body=`<input id="sm_q" type="search" placeholder="Search your squad" value="${esc(SM.q)}" aria-label="Search your squad">${ps.length?`<table class="tbl">${ps.map((p,ix)=>{const k=LT().xi.indexOf(p.id);const hd=ix===0||kind(ps[ix-1].nat)!==kind(p.nat)?`<tr class="grp"><td colspan="4">${{loc:'Malaysian',for:'Foreign',unk:'Nationality not set'}[kind(p.nat)]}</td></tr>`:'';return hd+`<tr class="click ${k===i?'inxi':''}" data-put="${esc(p.id)}"><td class="n mute">${p.num??''}</td><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td>${k===i?'<span class="tag">Here now</span>':k>=0?`<span class="tag">Plays ${esc(slots()[k][0])}</span>`:''}</td></tr>`}).join('')}</table>`:`<p class="mute">${team().players.length?'No match.':'Your squad is empty. Add someone from the Super League list or create a new player.'}</p>`}`}
  else if(full)body=`<p class="mute">The squad is full (${sqCap(team())}). Remove someone on the Squad page to add more.</p>`;
  else if(SM.tab==='loc'||SM.tab==='for'){const gp={G:'GK',D:'DF',M:'MF',A:'FW'}[g];const rows=effList().filter(([c,p])=>!inSquad(p)&&fitsKind(p.nat,SM.tab)&&(qv?p.name.toLowerCase().includes(qv)||c.name.toLowerCase().includes(qv):p.pos===gp));
    body=`<input id="sm_q" type="search" placeholder="Search name or club" value="${esc(SM.q)}" aria-label="Search Super League players"><p class="mute small">${KINDN[SM.tab]} players${qv?'':` · showing ${esc((POSN[gp]||'').toLowerCase())}s, search to see everyone`} · ${sqCap(team())} in squad${team().players.some(p=>1)?` (${team().players.filter(p=>kind(p.nat)==='loc').length} Malaysian, ${team().players.filter(p=>kind(p.nat)==='for').length} foreign)`:''}.</p><table class="tbl">${rows.slice(0,80).map(([c,p])=>`<tr class="click" data-putmsl="${esc(p.key)}"><td class="n mute">${p.num??''}</td><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}${p.nat?'':' <small class="mute">(nationality not listed)</small>'}</td><td class="tm">${c.free?'<span class="tag free">Free</span>':badge(c,16)+esc(c.short)}</td><td class="n">${p.age??''}</td></tr>`).join('')||'<tr><td class="mute">No players found.</td></tr>'}</table>`}
  else body=pfHTML({name:'',num:'',pos:{G:'GK',D:'DF',M:'MF',A:'FW'}[g]||'MF',nat:'MAS',born:''},'Add and play here');
  openModal(`Who plays ${lab}?`,`${cur?`<p class="mute">Now: <b>${esc(cur.name)}</b></p>`:''}${tabs}<div class="smb">${body}</div><div class="row">${cur?'<button type="button" class="btn" data-empty>Leave empty</button>':''}<button type="button" class="btn" data-close>Cancel</button></div>`,'Line-up',ME.c1);
  const q=$('sm_q');if(q){q.oninput=()=>{const pos=q.selectionStart;slotModal(SM.i,SM.tab,q.value);const n=$('sm_q');n.focus();n.setSelectionRange(pos,pos)}}
  const f=$('pf');if(f)f.onsubmit=e=>{e.preventDefault();const v=pfRead();if(!v)return;const id=uid('p');team().players.push({id,...v,num:null,from:null});placeAt(SM.i,id);persist();closeModal();render();toast(`${v.name} added and placed at ${lab}`)}}
let dragEnd=0;
function bindDrag(pt){let cur=null;
  pt.onpointerdown=e=>{const c=e.target.closest('.chip');if(!c)return;cur={c,i:+c.dataset.slot,x:e.clientX,y:e.clientY,moved:false};c.setPointerCapture(e.pointerId)};
  pt.onpointermove=e=>{if(!cur)return;if(!cur.moved&&Math.hypot(e.clientX-cur.x,e.clientY-cur.y)<6)return;cur.moved=true;const r=pt.getBoundingClientRect();
    const x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100)),y=Math.max(4,Math.min(96,(e.clientY-r.top)/r.height*100));cur.c.style.left=x+'%';cur.c.style.top=y+'%';cur.nx=x;cur.ny=y;cur.c.classList.add('drag')};
  const up=()=>{if(!cur)return;if(cur.moved&&cur.nx!=null){LT().fpos[cur.i]=[Math.round(cur.nx),Math.round(cur.ny)];dragEnd=Date.now();saveTeam();render()}cur=null};
  pt.onpointerup=up;pt.onpointercancel=up}
function actBtn(c,p,sm){const s=sm?'btn sm':'btn pri';if(inSquad(p))return`<span class="tag">${admin()?'Our player':'In my team'}</span>`;if(admin()&&c.own)return'<span class="tag">Our player</span>';
  if(fanMode()&&!isTop())return`<button class="${s} lock" data-needtop>${sm?'Members only':'Become a member to sign players'}</button>`;
  if(c.free)return`<button class="${s}" data-addmsl="${esc(p.key)}">${sm?'Sign':'Sign free agent'}</button>`;
  if(canOffer())return`<button class="${s}" data-offer="${esc(p.key)}">${sm?'Make offer':'Make transfer offer'}</button>`;
  return`<button class="${s} lock" data-needtop>${sm?'Members only':'Become a member to make offers'}</button>`}
function setClubEdit(key,clubId){D.edits=D.edits||[];const e=D.edits.find(x=>x.key===key);if(e)e.club=clubId;else D.edits.push({key,club:clubId})}
let SAMPLE=null,offerCtl=null;
const MAXTRY=3;
const offersFor=key=>(team().offers||[]).filter(o=>o.key===key&&o.season===season());
const season=()=>'2026-27';
const rm=n=>'RM\u00a0'+Number(n||0).toLocaleString('en-MY');
const VERD={accepted:['Accepted','ok'],counter:['Counter-offer','warn'],rejected:['Rejected','bad'],completed:['Completed','ok'],withdrawn:['Withdrawn','']};
function offerHistory(key){const os=offersFor(key);if(!os.length)return'';return`<h4 class="sub">Offers this season</h4><table class="tbl">${os.slice().reverse().map(o=>`<tr><td class="mute">${fmtD(o.date,{day:'numeric',month:'short'})}</td><td>${o.terms.type==='loan'?'Loan':rm(o.terms.fee)}</td><td>${rm(o.terms.wage)}/mo</td><td><span class="vd ${VERD[o.status][1]}">${VERD[o.status][0]}</span></td></tr>`).join('')}</table>`}
function squadContext(pos){const ps=team().players,cnt=g=>ps.filter(p=>p.pos===g).length;return`Squad size ${sqCap(team())}: ${ps.filter(p=>kind(p.nat)==='loc').length} Malaysian, ${ps.filter(p=>kind(p.nat)==='for').length} foreign. By position: ${cnt('GK')} GK, ${cnt('DF')} DF, ${cnt('MF')} MF, ${cnt('FW')} FW (${cnt(pos)} in this player's position).`}
function buildPrompt(c,p,t){const r=record(played()),sell=effList().filter(([k])=>k.id===c.id).map(x=>x[1]),same=sell.filter(x=>x.pos===p.pos).length,prev=offersFor(p.key).filter(o=>o.status!=='withdrawn');
  return`You are the transfer agent in a football club management app set in the Malaysia Super League, 2026-27 season. A club has made an offer for a player. Take a deep, careful look from BOTH sides — the selling club's board and the player (with his agent) — then decide whether the deal can happen. Be realistic and fairly strict: clubs rarely sell important players cheaply in mid-season, strong clubs are reluctant to strengthen a rival, and players want a sensible role, wage, contract and project. A deal is "accepted" only if BOTH the club and the player would say yes. Use "counter" when the deal is close and give the terms that would be agreed. Use "rejected" when it is not close or one side refuses outright. Use your own knowledge of the clubs and player if you have it, but do not invent facts; if you are unsure, reason from the data below.

BUYING CLUB: ${team().name}, ${team().fan?'a team run by a fan of a Kedah club, competing in the same league world':'a club based in Kedah, Malaysia, building its squad in the Super League'}.  ${squadContext(p.pos)}

SELLING CLUB: ${c.name}. Their listed squad has ${sell.length} players, ${same} of them in this player's position.

PLAYER: ${p.name}. Position: ${p.detail||POSN[p.pos]}. Nationality: ${NATN[p.nat]||p.nat||'not listed'}${p.nat2?' (also '+(NATN[p.nat2]||p.nat2)+')':''}. Age: ${p.age??'not listed'}. Shirt number at his club: ${p.num??'not listed'} (low numbers often belong to first-choice players).
Previous offers from ${team().name} for him this season: ${prev.length?prev.map(o=>`${o.terms.type}, fee ${o.terms.fee}, wage ${o.terms.wage}/month, ${o.terms.years} yr, ${o.status}`).join('; '):'none'}. Repeated low offers annoy clubs. After ${MAXTRY} rejections talks end for the season (this is offer ${prev.filter(o=>o.status==='rejected').length+1}).

OFFER (Malaysian ringgit): ${t.type==='loan'?`Loan until the end of the season, loan fee RM ${t.fee}`:`Permanent transfer, fee RM ${t.fee}`}. Wage RM ${t.wage} per month. Contract ${t.years} year(s). Promised role: ${t.role}.${t.msg?` Message from the manager to the player: "${t.msg.slice(0,500)}"`:''}

Reply with ONLY a JSON object, no other text:
{"verdict":"accepted"|"counter"|"rejected","summary":"one sentence","club_view":"2-3 sentences from the selling club's side","player_view":"2-3 sentences from the player's side","key_factors":["3 to 5 short points"],"counter_offer":{"fee":number,"wage":number,"years":number} or null}
counter_offer is required when verdict is "counter" and null otherwise. Fees and wages are whole ringgit amounts.`}
function recPrompt(c,p,type){const r=record(played()),prev=offersFor(p.key).filter(o=>o.status!=='withdrawn');
  return`You advise the manager of ${team().name}, ${team().fan?'a fan-run team':'a club based in Kedah, Malaysia'}, in the Malaysia Super League 2026-27 season. Suggest a REALISTIC transfer offer for this player that has a fair chance of being accepted by both his club and the player, without overpaying. Use your own knowledge of the player, his club and typical fees and wages for players like him if you have it; otherwise reason from the data. All amounts in Malaysian ringgit; wage is per month.

Our club: ${squadContext(p.pos)}
Player: ${p.name}, ${p.detail||POSN[p.pos]}, nationality ${NATN[p.nat]||p.nat||'not listed'}${p.nat2?' / '+(NATN[p.nat2]||p.nat2):''}, age ${p.age??'not listed'}, shirt number ${p.num??'not listed'} at ${c.name}.
Previous offers this season: ${prev.length?prev.map(o=>`${o.terms.type} fee ${o.terms.fee}, wage ${o.terms.wage}, ${o.terms.years} yr: ${o.status}`).join('; '):'none'}.
The manager wants a ${type==='loan'?'LOAN until the end of the season, so suggest a loan fee':'PERMANENT transfer, so suggest a transfer fee'}. Keep that deal type. The player is under contract at ${c.name}, so the fee must be a realistic positive amount the club would accept, never 0.

Reply with ONLY a JSON object:
{"type":"${type==="loan"?"loan":"perm"}","fee":number (the ${type==="loan"?"loan":"transfer"} fee in ringgit, greater than 0),"wage":number,"years":1-5,"role":"Key player"|"First-team player"|"Rotation player"|"Squad player"|"Prospect for the future","message":"one or two persuasive sentences from the manager to the player","reasoning":"two sentences on why these terms are realistic","chance":"high"|"medium"|"low"}`}
function offerForm(key,slot){if(!canOffer()){if(fanMode())payModal();else toast('Not allowed');return}const f=findKey(key);if(!f)return;const[c,p]=f;
  if(inSquad(p)){toast('He is already in the squad');return}if(sqFullT(team())){toast(admin()?`The squad has ${PRO_MAX} pro players, the maximum.`:`The squad is full (${SQUAD_MAX} players).`);return}{const q=qErr(p,0);if(q){toast(q);return}}
  const rej=offersFor(key).filter(o=>o.status==='rejected').length,last=offersFor(key).slice(-1)[0];
  if(rej>=MAXTRY){openModal(p.name,`<p>${esc(c.name)} and ${esc(p.name)} have rejected ${MAXTRY} offers this season. Talks are over until next season.</p>${offerHistory(key)}<div class="row"><button class="btn" data-close>Close</button></div>`,'Transfer',c.c1);return}
  const t=last&&last.status!=='completed'?last.counter?{...last.terms,...last.counter}:last.terms:{type:'perm',fee:'',wage:'',years:2,role:'First-team player',msg:''};
  openModal(`Offer for ${p.name}`,`<p class="mute small">${esc(p.detail||POSN[p.pos])} · ${esc(c.name)} · age ${p.age??'?'}. The transfer agent will review the offer from both sides before anything happens.${rej?` ${MAXTRY-rej} attempt${MAXTRY-rej>1?'s':''} left this season.`:''}</p>
  ${admin()?'':`<p class="budline">Your budget left: <b>${rm(Math.max(0,budgetLeft()))}</b> of ${rm(myBudget())}</p>`}<div class="recbox"><button type="button" class="btn" id="o_rec">Suggest a realistic offer</button><div id="o_recout" class="mute small"></div></div>
  <form id="of" class="frm"><div class="fld full"><span>Deal type</span><div class="seg"><button type="button" data-otype="perm" class="${t.type!=='loan'?'on':''}">Permanent</button><button type="button" data-otype="loan" class="${t.type==='loan'?'on':''}">Loan (rest of season)</button></div></div>
  <label class="fld"><span id="o_feel">${t.type==='loan'?'Loan fee':'Transfer fee'} (RM)</span><input id="o_fee" type="number" min="0" step="1000" inputmode="numeric" value="${esc(t.fee)}" required></label>
  <label class="fld"><span>Wage (RM per month)</span><input id="o_wage" type="number" min="0" step="500" inputmode="numeric" value="${esc(t.wage)}" required></label>
  <label class="fld"><span>Contract (years)</span><select id="o_years">${[1,2,3,4,5].map(y=>`<option ${+t.years===y?'selected':''}>${y}</option>`).join('')}</select></label>
  <label class="fld"><span>Promised role</span><select id="o_role">${['Key player','First-team player','Rotation player','Squad player','Prospect for the future'].map(r=>`<option ${t.role===r?'selected':''}>${r}</option>`).join('')}</select></label>
  <label class="fld full"><span>Message to the player (optional)</span><textarea id="o_msg" maxlength="500" rows="3" placeholder="Why should he join us?">${esc(t.msg||'')}</textarea></label>
  <div class="row full"><button class="btn pri" type="submit" id="o_go">Send offer</button><button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="oerr"></p></form>
  <div id="o_out"></div>${offerHistory(key)}`,'Transfer',c.c1);
  const fm=$('of');let type=t.type==='loan'?'loan':'perm';
  fm.onclick=e=>{const b=e.target.closest('[data-otype]');if(!b)return;type=b.dataset.otype;fm.querySelectorAll('[data-otype]').forEach(x=>x.classList.toggle('on',x===b));$('o_feel').textContent=(type==='loan'?'Loan fee':'Transfer fee')+' (RM)'};
  $('o_rec').onclick=async()=>{if(!SAMPLE){$('o_recout').textContent='The transfer agent is not set up on this site.';return}const bt=$('o_rec');bt.disabled=true;$('o_recout').innerHTML='<span class="spin sm"></span> The agent is working out a realistic offer…';
    try{const r=await SAMPLE.json(recPrompt(c,p,type),{modelTier:'complex',cache:false});
      const tp=type;fm.querySelectorAll('[data-otype]').forEach(x=>x.classList.toggle('on',x.dataset.otype===tp));$('o_feel').textContent=(tp==='loan'?'Loan fee':'Transfer fee')+' (RM)';
      const fee=Math.max(0,Math.round(+r.fee||0));$('o_fee').value=fee||'';$('o_wage').value=Math.max(0,Math.round(+r.wage||0));const y=Math.min(5,Math.max(1,Math.round(+r.years||2)));$('o_years').value=String(y);
      const roles=[...$('o_role').options].map(o=>o.value);if(roles.includes(r.role))$('o_role').value=r.role;if(r.message&&!$('o_msg').value)$('o_msg').value=String(r.message).slice(0,500);
      $('o_recout').innerHTML=`<div class="sugg"><div><small>${tp==='loan'?'Loan fee':'Transfer fee'}</small><b>${fee?rm(fee):'Not given'}</b></div><div><small>Wage per month</small><b>${rm(Math.round(+r.wage||0))}</b></div><div><small>Contract</small><b>${y} year${y>1?'s':''}</b></div></div>${fee?'':'<span class="err">The agent gave no fee. Tap Suggest again or enter one yourself.</span><br>'}${esc(String(r.reasoning||'').slice(0,400))}${r.chance?` <span class="vd ${r.chance==='high'?'ok':r.chance==='low'?'bad':'warn'}">Chance: ${esc(String(r.chance))}</span>`:''}<br>Check the terms below, change anything you like, then send.`}
    catch(err){$('o_recout').textContent=err&&err.code==='not_granted'?'The AI agent is not set up on this site.':'Could not get a suggestion right now. Try again.'}
    finally{bt.disabled=false}};
  fm.onsubmit=async e=>{e.preventDefault();const terms={type,fee:Math.max(0,Math.round(+$('o_fee').value||0)),wage:Math.max(0,Math.round(+$('o_wage').value||0)),years:+$('o_years').value,role:$('o_role').value,msg:$('o_msg').value.trim()};
    if(!terms.wage){$('oerr').textContent='Enter the monthly wage you are offering.';return}
    if(!admin()&&terms.fee>budgetLeft()){$('oerr').textContent=`This fee is more than your budget left (${rm(Math.max(0,budgetLeft()))}). Lower the fee or release a player to free up budget.`;return}
    if(!SAMPLE){$('oerr').textContent='The transfer agent is not set up on this site.';return}
    $('oerr').textContent='';const go=$('o_go');go.disabled=true;fm.querySelectorAll('input,select,textarea,button').forEach(x=>x.disabled=true);
    $('o_out').innerHTML='<div class="agent"><span class="spin"></span><div><b>Transfer agent is reviewing the offer…</b><small class="mute">Talking to the club and the player. This can take up to a minute.</small></div></div>';
    let res;try{offerCtl=new AbortController();res=await SAMPLE.json(buildPrompt(c,p,terms),{modelTier:'complex',cache:false,signal:offerCtl.signal})}
    catch(err){const m={not_granted:'The AI agent is not set up on this site. Ask the club admin.',rate_limited:'Too many requests right now. Try again in a little while.',refused:'The agent could not review this offer. Try changing the message.',invalid_json:'The agent gave an unclear answer. Try sending the offer again.',cancelled:'Offer cancelled.'}[err&&err.code]||'The transfer agent could not be reached. Try again.';
      $('o_out').innerHTML=`<p class="err">${esc(m)}</p>`;fm.querySelectorAll('input,select,textarea,button').forEach(x=>x.disabled=false);return}
    const v=['accepted','counter','rejected'].includes(res&&res.verdict)?res.verdict:'rejected';
    const ctr=v==='counter'&&res.counter_offer?{fee:Math.max(0,Math.round(+res.counter_offer.fee||0)),wage:Math.max(0,Math.round(+res.counter_offer.wage||0)),years:Math.min(5,Math.max(1,Math.round(+res.counter_offer.years||terms.years)))}:null;
    const o={id:uid('o'),key,name:p.name,clubId:c.id,club:c.name,season:season(),date:new Date().toISOString().slice(0,10),terms,status:v==='counter'&&!ctr?'rejected':v,summary:String(res.summary||'').slice(0,300),club_view:String(res.club_view||'').slice(0,600),player_view:String(res.player_view||'').slice(0,600),factors:(Array.isArray(res.key_factors)?res.key_factors:[]).slice(0,6).map(x=>String(x).slice(0,160)),counter:ctr,slot:slot??null};
    team().offers.push(o);saveTeam();showVerdict(o)}}
function showVerdict(o){const f=findKey(o.key);const c=f?f[0]:{name:o.club,c1:'#2b313c'};const left=MAXTRY-offersFor(o.key).filter(x=>x.status==='rejected').length;
  openModal(`${o.name}: ${VERD[o.status][0]}`,`<div class="verdict ${VERD[o.status][1]}"><b>${esc(o.summary)}</b></div>
  <div class="kv"><span>${esc(o.club)}</span><b class="nb">${esc(o.club_view)}</b><span>The player</span><b class="nb">${esc(o.player_view)}</b></div>
  ${o.factors.length?`<h4 class="sub">Key factors</h4><ul class="fac">${o.factors.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  ${o.counter?`<h4 class="sub">They would agree to</h4><div class="kv"><span>${o.terms.type==='loan'?'Loan fee':'Fee'}</span><b>${rm(o.counter.fee)}</b><span>Wage</span><b>${rm(o.counter.wage)} per month</b><span>Contract</span><b>${o.counter.years} year(s)</b></div>`:''}
  <div class="row">${o.status==='accepted'?`<button class="btn pri" data-complete="${esc(o.id)}">Complete transfer</button>`:''}${o.status==='counter'?`<button class="btn pri" data-complete="${esc(o.id)}">Accept their terms</button><button class="btn" data-offer="${esc(o.key)}">Make a new offer</button>`:''}${o.status==='rejected'?(left>0?`<button class="btn" data-offer="${esc(o.key)}">Try again (${left} left)</button>`:'<span class="tag">Talks are over this season</span>'):''}${o.status==='accepted'||o.status==='counter'?`<button class="btn" data-withdraw="${esc(o.id)}">Walk away</button>`:''}<button class="btn" data-close>Close</button></div>`,`Transfer · ${esc(o.club)}`,c.c1)}
function completeTransfer(id){const T=team(),o=T.offers.find(x=>x.id===id);if(!o||!['accepted','counter'].includes(o.status))return;const f=findKey(o.key);if(!f){toast('That player is no longer in the list.');return}const[c,p]=f;
  if(sqFullT(T)){toast('The squad is full.');return}const deal=o.counter?{...o.terms,...o.counter}:o.terms;if(T.fan){const q=qErr(p,+deal.fee||0);if(q){toast(q);return}}const pid=uid('p');
  if(T.fan){if(o.slot!=null&&o.slot<11){setTimeout(()=>{},0)}F.squad.push({id:pid,...fromList(c,p),from:c.name,deal:{type:deal.type,fee:deal.fee,wage:deal.wage,years:deal.years,date:new Date().toISOString().slice(0,10)}});if(o.slot!=null&&o.slot<11)placeAt(o.slot,pid);o.status='completed';o.final=deal;saveFan();closeModal();render();toast(`${p.name} has joined your team from ${c.name}!`);return}
  D.players.push({id:pid,...fromList(c,p),from:c.name,deal:{type:deal.type,fee:deal.fee,wage:deal.wage,years:deal.years,date:new Date().toISOString().slice(0,10)}});
  if(p.custom){const r=(D.dbPlayers||[]).find(x=>x.key===o.key);if(r)r.club='_us'}else setClubEdit(o.key,'_us');
  if(o.slot!=null&&o.slot<11)placeAt(o.slot,pid);o.status='completed';o.final=deal;persist();closeModal();render();toast(`${p.name} has joined from ${c.name}!`)}
function addMsl(key){if(!admin()&&!fanMode())return;if(fanMode()&&!isTop()){payModal();return}const f=findKey(key);if(!f)return;const[c,p]=f;if(!c.free){offerForm(key);return}
  if(!admin()){if(inSquad(p)){toast('Already in your team');return}if(F.squad.length>=SQUAD_MAX){toast('Your team is full.');return}{const q=qErr(p);if(q){toast(q);return}}F.squad.push({id:uid('p'),...fromList(c,p)});saveFan();closeModal();render();toast(`${p.name} signed for ${F.name||'your team'}`);return}
  if(inSquad(p)){toast('Already in your squad');return}if(proN(D.players)>=PRO_MAX){toast(admin()?`The squad has ${PRO_MAX} pro players, the maximum.`:`The squad is full (${SQUAD_MAX} players).`);return}
  D.players.push({id:uid('p'),...fromList(c,p)});if(!p.custom)setClubEdit(key,'_us');else{const r=(D.dbPlayers||[]).find(x=>x.key===key);if(r)r.club='_us'}persist();closeModal();render();toast(`${p.name} signed on a free transfer`)}
$('modal').addEventListener('click',e=>{if(e.target.id==='modal'||e.target.closest('[data-close]')){closeModal();return}
  const b=e.target.closest('[data-addpl],[data-nat],[data-nts],[data-cvs],[data-apsign],[data-apgo],[data-payok],[data-editp],[data-delp],[data-addmsl],[data-p],[data-st],[data-put],[data-putmsl],[data-empty],[data-ptype],[data-editmsl],[data-resetmsl],[data-delmsl],[data-addclub],[data-editclub2],[data-delclub],[data-viewclub],[data-clubs2],[data-resetclub],[data-mp],[data-offer],[data-complete],[data-withdraw],[data-needtop]');if(!b)return;const d=b.dataset;
  if(d.ptype){b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('f_natw').hidden=d.ptype==='loc';return}
  if(d.p){playerModal(d.p);return}
  if(d.viewclub){clubView(d.viewclub);return}
  if(d.clubs2!==undefined){clubsModal();return}
  if(d.nat){natView(d.nat);return}
  if(d.mp){mslModal(d.mp);return}
  if(d.needtop!==undefined){payModal();return}
  if(d.addpl){newListPlayer(d.addpl);return}
  if(d.nts){natView(d.ntc,d.nts);return}
  if(d.cvs){const sc=$('modal').querySelector('.mbody,.mb')||null;clubView(d.cvid,d.cvs);return}
  if('apsign' in d){apSign();return}
  if('apgo' in d){apRun();return}
  if(d.addmsl&&!admin()){addMsl(d.addmsl);return}
  if(d.offer){offerForm(d.offer);return}
  if(d.complete){completeTransfer(d.complete);return}
  if(d.st&&canEditL()){slotModal(SM.i,d.st,'');return}
  if(d.put&&canEditL()){placeAt(SM.i,d.put);saveTeam();closeModal();render();return}
  if(d.empty!==undefined&&canEditL()){LT().xi[SM.i]=null;saveTeam();closeModal();render();return}
  if(d.putmsl&&!admin()&&fanMode()){if(!isTop()){payModal();return}const f=findKey(d.putmsl);if(!f)return;const[c,p]=f;if(!c.free){offerForm(d.putmsl,SM.i);return}if(F.squad.length>=SQUAD_MAX){toast('Your team is full.');return}{const q=qErr(p);if(q){toast(q);return}}const id=uid('p');F.squad.push({id,...fromList(c,p)});placeAt(SM.i,id);saveFan();closeModal();render();toast(`${p.name} signed and plays ${slots()[SM.i][0]}`);return}
  if(d.withdraw){const o=team().offers.find(x=>x.id===d.withdraw);if(o){o.status='withdrawn';saveTeam()}closeModal();render();toast('You walked away from the deal');return}
  if(!admin())return;
  if(d.resetclub){D.clubEdits=(D.clubEdits||[]).filter(x=>x.id!==d.resetclub);persist();closeModal();render();toast('Club back to original');return}
  if(d.payok){closeModal();decidePay(d.payok,true);return}
  if(d.editmsl){mslEditForm(d.editmsl);return}
  if(d.addclub!==undefined){clubForm2();return}
  if(d.editclub2){clubForm2(d.editclub2);return}
  if(d.delclub){if(!b.dataset.sure){b.dataset.sure='1';b.textContent='Tap again to delete';return}const fa=MSL.find(c=>c.free).id;D.clubs=(D.clubs||[]).filter(c=>c.id!==d.delclub);for(const p of D.dbPlayers||[])if(p.club===d.delclub)p.club=fa;
    D.edits=D.edits||[];for(const [k,p] of effList())if(p.club===d.delclub&&!p.custom){const e=D.edits.find(x=>x.key===p.key);if(e)e.club=fa}persist();closeModal();render();toast('Club deleted');return}
  if(d.delmsl){if(!b.dataset.sure){b.dataset.sure='1';b.textContent='Tap again to delete';return}D.dbPlayers=(D.dbPlayers||[]).filter(p=>p.key!==d.delmsl);persist();closeModal();render();toast('Player deleted from the list');return}
  if(d.resetmsl){D.edits=(D.edits||[]).filter(x=>x.key!==d.resetmsl);persist();closeModal();render();toast('Back to the original details');return}
  if(d.putmsl){if(proN(D.players)>=PRO_MAX){toast('The squad is full.');return}const f=findKey(d.putmsl);if(!f)return;const[c,p]=f;if(!c.free){offerForm(d.putmsl,SM.i);return}const id=uid('p');
    D.players.push({id,...fromList(c,p)});if(!p.custom)setClubEdit(p.key,'_us');else{const r=(D.dbPlayers||[]).find(x=>x.key===p.key);if(r)r.club='_us'}placeAt(SM.i,id);persist();closeModal();render();toast(`${p.name} joined the squad and plays ${slots()[SM.i][0]}`);return}
  if(d.addmsl){addMsl(d.addmsl);return}
  if(d.editp){playerForm(d.editp);return}
  if(d.delp){if(b.dataset.sure){const rp=P(d.delp);if(rp&&rp.srcKey){const r=(D.dbPlayers||[]).find(x=>x.key===rp.srcKey);if(r)r.club=FA_ID();else setClubEdit(rp.srcKey,FA_ID())}D.players=D.players.filter(p=>p.id!==d.delp);D.xi=D.xi.map(x=>x===d.delp?null:x);persist();closeModal();render();toast('Player released. He is now a free agent.')}else{b.dataset.sure='1';b.textContent='Tap again to release'}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

for(const [k,t,s] of [['myteam','My team','Your own squad'],['fclub','Club Info','Your team\'s name and logo'],['lineup','My line-up','Your starting XI']]){const f=VIEWS[k];VIEWS[k]=function(){return fanMode()&&!isTop()?lockedView(t,s):f.call(this)}}
/* ---------- Community: amateur clubs, players, results, competitions ---------- */
let CM={},CMDB=null,cmTab='rank',cmQ='',cmPg=0,CMC=null,cmModal=null;
const CMKEY='kedah_cm_local';
const cmMe=()=>myId||(mode==='local'?'me':null);
const cmMine=()=>{const id=cmMe();const d=id&&CM[id]||{};return{clubs:[],results:[],comps:[],...clone(d)}};
const cmPaid=()=>admin()||isTop();const CMMAX=3;
function cmLoadLocal(){if(db)return;try{const j=localStorage.getItem(CMKEY);if(j)CM={me:JSON.parse(j)}}catch(e){}}
function cmSave(d,msg){const id=cmMe();if(!id){toast('Log in to add to Community.');return false}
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
  if(!can)h+=`<p class="mute" style="margin:0 0 12px">Log in to register a club and add results.</p>`;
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
  if(d.cmnew){if(!cmMe()){toast('Log in to add to Community.');return}({club:()=>cmClubForm(),me:()=>cmProfileForm(),result:()=>cmResultForm(d.cmfor),comp:()=>cmCompForm()})[d.cmnew]();return}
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

/* ---------- boot: shared online data when available ---------- */
function goLocal(why){mode='local';note=why||'';canAdmin=true;try{const j=localStorage.getItem(KEY);D=j?JSON.parse(j):null}catch(e){D=null}render()}
render();
(async()=>{const cl=window.claude;if(!cl||!cl.use){goLocal('the club server could not be reached');return}
  loadTimer=setTimeout(()=>{if(mode==='loading'){note='Still trying to reach the shared club records…';render()}},10000);
  try{[db,usr]=await Promise.all([cl.use('db'),cl.use('user')])}catch(e){db=null}
  try{SAMPLE=await cl.use('sample')}catch(e){SAMPLE=null}
  if(!db){clearTimeout(loadTimer);goLocal('the club server could not be reached');return}
  try{canAdmin=usr?!!(await usr.canEdit()):false}catch(e){canAdmin=false}
  try{myId=usr?await usr.id():null;if(myId){MDOC=db.doc('members/'+myId);PDOC=db.doc('picks/'+myId);FDOC=db.doc('data/users/'+myId+'/fan');FDOC.get().then(s=>{fanLocal=false;if(s.exists){F={tier:null,name:'',squad:[],offers:[],...clone(s.data())};try{localStorage.setItem(FKEY,JSON.stringify(F))}catch(e){}}render()}).catch(()=>{})}}catch(e){}
  try{TDOC=db.doc('tiers/main');TDOC.onSnapshot(s=>{TIERS=s.exists&&Array.isArray(s.data().list)?clone(s.data().list):[];BUDGETS={...BUDG0,...(s.exists&&s.data().budgets||{})};PAY={...PAY,...(s.exists&&s.data().pay||{})};DECIDED=s.exists&&s.data().decided||{};render()},()=>{})}catch(e){}
  try{EDB=db.collection('entries');EDB.onSnapshot(q=>{ENTRIES=q.docs.map(x=>({id:x.id,...x.data()}));if(page==='vote')render()},()=>{})}catch(e){}
  try{VDB=db.collection('votes');VDB.onSnapshot(q=>{VOTES=q.docs.map(x=>({id:x.id,...x.data()}));if(page==='vote')render()},()=>{})}catch(e){}
  try{CMDB=db.collection('community');CMDB.onSnapshot(q=>{CM={};q.docs.forEach(x=>{CM[x.id]=x.data()});CMC=null;if(page==='comm'&&!$('modal').classList.contains('open'))render()},()=>{})}catch(e){}
  try{db.collection('picks').onSnapshot(q=>{PICKS=q.docs.map(x=>({id:x.id,...x.data()}));if(page==='board')render()},()=>{})}catch(e){}
  try{if(myId){PRDOC=db.doc('payreq/'+myId);PRDOC.onSnapshot(s=>{myReq=s.exists?s.data():null;render()},()=>{})}}catch(e){}
  if(canAdmin){try{db.collection('payreq').onSnapshot(q=>{PAYREQS=q.docs.map(x=>({id:x.id,...x.data()}));if(page==='members')render()},()=>{})}catch(e){}}
  if(canAdmin){try{db.collection('members').onSnapshot(q=>{MEMBERS=q.docs.map(x=>({id:x.id,...x.data()}));if(page==='members')render()},()=>{})}catch(e){}}
  if(myId){setTimeout(()=>{if(!canAdmin)saveMember();savePicks()},1500)}
  DOC=db.doc('club/main');
  DOC.onSnapshot(s=>{if(!s.metadata.fromCache)clearTimeout(loadTimer);mode='online';D=s.exists?clone(s.data()):null;if(D){D.players=D.players||[];D.fixtures=D.fixtures||[];D.xi=D.xi||Array(11).fill(null)}
      const m=$('modal');if(!m.classList.contains('open'))render();else{const keep=page;render();page=keep}},
    err=>{clearTimeout(loadTimer);if(mode==='loading'){note='The shared records could not be loaded';goLocal(note)}else toast('Lost connection to the shared records.')});
})();
}
;(window.requestIdleCallback||setTimeout)(()=>{try{effList()}catch(e){}},{timeout:800});


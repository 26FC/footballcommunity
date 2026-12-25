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
const club=id=>id==='_us'?(D?{id:'_us',name:D.name,short:clubShort(),...ME,logo:D.logo||null,players:[],own:true}:null):(()=>{const l=allClubs();if(!ACM){ACM=new Map();for(const c of l)ACM.set(c.id,c)}return ACM.get(id)})();
const FA_ID=()=>MSL.find(c=>c.free).id;
let EFF=null,EFFD=null,EFFS='',EFFK=null;
function effList(){const s=(D&&D.updated||'')+'|'+((D&&D.edits)||[]).length+'|'+((D&&D.dbPlayers)||[]).length;if(EFF&&EFFD===D&&EFFS===s)return EFF;EFFD=D;EFFS=s;EFFK=null;return EFF=effList0()}
function effList0(){const E={};for(const e of (D&&D.edits)||[])E[e.key]=e;const out=[],fa=MSL.find(c=>c.free);for(const p of (D&&D.dbPlayers)||[])out.push([club(p.club)||fa,{...p,age:p.dob?ageOf(p.dob):null,custom:true}]);for(const c0 of MSL){const c=club(c0.id)||c0;for(const o of c0.players){const e=E[o.key];if(!e){o.origDob=o.dob;out.push([c,o]);continue}const p={...o,...e,key:o.key,origDob:o.dob};if(e.dob)p.age=ageOf(e.dob);p.edited=true;out.push([e.club&&club(e.club)||c,p])}}return out}
const findKey=k=>{const l=effList();if(!EFFK){EFFK=new Map();for(const x of l)EFFK.set(x[1].key,x)}return EFFK.get(k)};
const inSquad=p=>team().players.some(x=>x.srcKey?x.srcKey===p.key:x.name===p.name);
const fromList=(c,p)=>({srcKey:p.key,name:p.name,num:p.num,pos:p.pos,nat:p.nat||'',detail:p.detail||null,dob:p.dob||null,age0:p.dob?null:p.age,ageSrc:c.free?'Transfermarkt':'FotMob',from:c.free?'Free agent':c.name,value:p.value||null});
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
let PAY={price:9.9,days:30,qr:null,info:'',priceY:100,daysY:365},DECIDED={},PAYREQS=[],PRDOC=null,myReq=null;
const myUntil=()=>{const t=TIERS.find(x=>x.id===myId);return t&&t.tier==='top'?t.until||null:null};
const isTop=()=>myTier()==='top';
const needAcct=()=>fanMode()&&typeof KC_WEB!=='undefined'&&!!KC_WEB&&!myId;
const canPlay=()=>fanMode()&&!needAcct();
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
const canOffer=()=>admin()||canPlay();
const team=()=>admin()?{players:D.players,offers:(D.offers=D.offers||[]),name:D.name,fan:false}:{players:F.squad,offers:F.offers,name:F.name||'My team',fan:true};
function savePicks(){if(!PDOC||(fanMode()&&!canPlay()))return;const pl=F.squad.filter(p=>p.srcKey).map(p=>({k:p.srcKey,n:p.name}));const sig=JSON.stringify(pl);if(sig===pickSig)return;pickSig=sig;PDOC.set({players:pl,updated:new Date().toISOString().slice(0,10)}).catch(()=>{})}
function saveFan(){saveMember();savePicks();const body=clone(F);try{localStorage.setItem(FKEY,JSON.stringify(body))}catch(x){}if(FDOC&&!fanLocal)FDOC.set(body).catch(e=>{fanLocal=true;toast('Your team is saved on this device only.');render()})}
function saveTeam(){if(admin())persist();else saveFan()}
const LT=()=>{if(admin())return D;if(!F.xi)F.xi=Array(11).fill(null);if(!F.form)F.form='4-4-2';return F};
const LP=id=>team().players.find(p=>p.id===id);
const canEditL=()=>admin()||canPlay();
const P=id=>(D&&D.players||[]).find(p=>p.id===id);
const opp=f=>f.oppId?club(f.oppId)||{name:f.oppName||'Opponent',short:'OPP',c1:'#4b5563',c2:'#9ca3af',pat:0}:{name:f.oppName||'Opponent',short:(f.oppName||'OPP').replace(/[^A-Za-z ]/g,'').split(/\s+/).filter(Boolean).map(w=>w[0]).join('').slice(0,3).toUpperCase()||'OPP',c1:'#4b5563',c2:'#9ca3af',pat:0};
const TLC={};
function textLogo(t,c1,c2){t=String(t||'').trim().toUpperCase();if(!t)return null;const k=t+'|'+c1+'|'+c2;if(TLC[k])return TLC[k];try{
  const W=240,H=276,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.save();x.scale(W/40,W/40);const p=new Path2D('M20 1L38 6V22C38 34 30 41 20 45C10 41 2 34 2 22V6Z');x.fillStyle=c1;x.fill(p);x.lineWidth=1.6;x.strokeStyle=c2;x.stroke(p);x.restore();
  const w=t.split(/\s+/),l2=w.length>1?w.pop():'',l1=w.join(' ');x.textAlign='center';x.textBaseline='middle';
  const fit=(s,px,y,col)=>{let f=px;x.font=`900 ${f}px Arial, Helvetica, sans-serif`;while(x.measureText(s).width>W*.74&&f>20){f-=2;x.font=`900 ${f}px Arial, Helvetica, sans-serif`}x.fillStyle=col;x.fillText(s,W/2,y)};
  if(l2){fit(l1,58,H*.40,c2);fit(l2,70,H*.64,'#ffffff')}else fit(l1,64,H*.5,c2);
  const o=document.createElement('canvas');o.width=240;o.height=276;o.getContext('2d').drawImage(cv,0,0,240,276);let u=o.toDataURL('image/webp',.9);if(!u.startsWith('data:image/webp'))u=o.toDataURL('image/png');return TLC[k]=u}catch(e){return null}}
const clubShort=()=>!D.short||D.short==='KFC'?'KDHFC':D.short;
const us=()=>({name:D.name,short:clubShort(),...ME,logo:D.logo||(D.logoText?textLogo(/^kfc$/i.test(D.logoText.trim())?'KDHFC':D.logoText,ME.c1,ME.c2):null)});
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
  return`<svg class="bdg" width="${sz}" height="${Math.round(sz*1.15)}" viewBox="0 0 40 46" aria-hidden="true"><defs><clipPath id="${id}"><path d="${sh}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="46" fill="${c1}"/>${pat}</g><path d="${sh}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1.6"/><text x="20" y="28" text-anchor="middle" font-size="${[10.5,10.5,10.5,10.5,8.4,6.8][Math.min(5,String(t.short||'').slice(0,5).length)]}" font-weight="700" font-family="Barlow Semi Condensed,sans-serif" fill="#fff" stroke="#000" stroke-width="${String(t.short||'').length>3?1.9:2.4}" paint-order="stroke">${esc(String(t.short||'').slice(0,5))}</text></svg>`}
const ICONS={join:'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',membership:'M3 7h18v11H3z M3 11h18 M7 15h4',vote:'M4 13h16v8H4z M8 13l2-9h4l2 9 M9.5 9l2 2 3-4',board:'M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0z M7 6H4a3 3 0 0 0 3 4 M17 6h3a3 3 0 0 1-3 4',members:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6 M17 8v6 M14 11h6',fclub:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',myteam:'M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z',home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',squad:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6 M16 11a2.5 2.5 0 1 0 0-5 M17 14c2.4.4 4 2.6 4 6',lineup:'M4 3h16v18H4z M4 12h16 M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',fixtures:'M4 5h16v15H4z M4 9h16 M8 3v4 M16 3v4',stats:'M5 20V10 M12 20V4 M19 20v-7',msl:'M4 5h16 M4 10h16 M4 15h16 M4 20h16',club:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'};
const ico=n=>`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
const PAGES0=[['home','Home'],['vote','Club vote'],['squad','Squad'],['lineup','Line-up'],['msl','Player list'],['board','Leaderboard'],['comm','Community'],['prolic','Pro Licence'],['struct','Club structure'],['club','Club Info'],['members','Members'],['adsm','Ads']];
const pagesNow=()=>admin()?[...PAGES0,['join','Join now']]:[['home','Home'],...(isTop()?[]:[['join','Join now']]),['vote','Club vote'],['myteam','My team'],['lineup','My line-up'],['msl','Player list'],['board','Leaderboard'],['comm','Community'],['prolic','Pro Licence'],['struct','Club structure'],['fclub','Club Info'],['membership','Membership']];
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
  if(c.open&&!admin()&&!isTop())h+=card('★ Member extra',`<p class="pad" style="margin:0">Entering and voting in club votes is a member extra. You can still follow the ranking.</p><div class="pad"><button class="btn pri" data-paywall>Become a member · ${payPrice()}</button></div>`,'wide');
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
const PERKS=[['stats','Scout reports','Your scout watches any player and writes a Football Manager-style report.'],['msl','Offer helper','Get a realistic offer suggested before you bid for a player.'],['myteam','Auto pick','Fill your squad in one tap with a balanced, rules-checked team.'],['fclub','Custom club logo','Upload your own crest for your team.'],['vote','Club votes','Enter your club and vote in community votes, like choosing the logo.'],['membership','★ Member badge','A ★ on your club and the warm feeling of supporting KDH FC.']];
const FREE=['Build a squad of 30 real Super League players','Set your line-up and formation','Negotiate transfers and sign free agents','Climb the leaderboard','Read club news and join the community'];
/* ---------- paywall: Top tier subscription ---------- */
const payPrice=()=>'RM '+(+PAY.price||0).toFixed(2);
const reqState=()=>{const d=myId&&DECIDED[myId];if(myReq&&(!d||d.at<myReq.at))return'pending';return d?d.status:null};
function planHTML(){const top=isTop(),u=myUntil(),st=reqState();
  return`<div class="pad"><span class="vd ${top?'ok':''}">${top?'Member':'Not a member'}</span>${top&&u?` <span class="mute small">until ${fmtD(u,{day:'numeric',month:'short',year:'numeric'})}</span>`:''}</div><p class="pad mute" style="margin:0">${top?'You have every member extra: scout reports, offer helper, Auto pick, custom logo and club votes.':'The game is free. Members also get scout reports, the offer helper, Auto pick, a custom logo and club votes.'}</p><div class="pad">${st==='pending'?'<p class="mute" style="margin:0 0 8px">Payment sent. Waiting for the club to confirm.</p>':''}<button class="btn ${top?'':'pri'}" data-paywall>${top?'Renew membership':'Become a member'} · ${payPrice()}</button></div>`}
function payModal(){if(admin())return;closeModal();page='membership';render();const m=$('main');if(m)m.scrollTop=0;window.scrollTo&&window.scrollTo(0,0)}
function membershipView(){const top=isTop(),u=myUntil(),st=reqState(),d=myId&&DECIDED[myId];
  const status=top?`<span class="vd ok">Member</span> ${u?`<span class="mute">until ${fmtD(u,{day:'numeric',month:'short',year:'numeric'})}</span>`:''}`:'<span class="vd">Free player</span> <span class="mute">the full game, no extras</span>';
  return head('Membership',top?'Thanks for supporting KDH FC':'The game is free. Members get extras')+`<div class="grid">
  ${card('Your membership',`<div class="pad">${status}</div>${st==='pending'?'<p class="pad budline" style="margin:0">Your receipt has been sent. The club admin will approve it soon.</p>':''}${st==='rejected'&&d?'<p class="pad err" style="margin:0">Your last payment could not be confirmed. Check the receipt and send it again, or contact the club.</p>':''}`)}
  ${card('Free for everyone',`<ul class="pben pad" style="margin:0;padding-left:34px">${FREE.map(x=>`<li>${x}</li>`).join('')}</ul>`)}
  ${card('★ Member extras',`<ul class="pben pad" style="margin:0;padding-left:34px">${PERKS.map(([,t,d])=>`<li><b>${t}</b> · <span class="mute">${d}</span></li>`).join('')}</ul><p class="pad pprice" style="margin:0"><b>${payPrice()}</b> <span class="mute">a month</span>${(+PAY.priceY||0)>0?` <span class="mute">· or</span> <b>${payPriceY()}</b> <span class="mute">for 12 months</span>`:''}</p>`)}
  ${isWeb()&&!myId?card('Join in 2 steps',`<div class="pad"><p style="margin:0 0 12px">First create a free account (or log in) and start playing. Upgrade any time for ${payPrice()} by card, FPX or e-wallet.</p><div class="jn-cta" style="margin:0;max-width:none"><button class="btn pri jn-btn" data-kcmode="up">Create account</button><button class="btn jn-btn2" data-kcmode="in">I already have an account · Log in</button></div></div>`):''}
  ${stripeOK()?card(top?'Renew online':'Pay online',`<div class="pad"><p style="margin:0 0 12px">Pay by card, FPX online banking or e-wallet. Your membership turns on automatically within a minute.</p><div class="jn-cta" style="margin:0;max-width:none">${planBtns('jn-btn')}</div><p class="mute small" style="margin:10px 0 0">Secure payment by Stripe.</p></div>`):''}
  ${!stripeOK()&&!(isWeb()&&!myId)?card(top?'Renew your membership':'How to join',`<div class="pad"><p style="margin:0 0 12px">${isWeb()?'Online payment is being set up. Please check back soon.':'Membership is paid on our website. Open kdhfc.my, log in or create an account, and pay by card, FPX or e-wallet.'}</p>${isWeb()?'':'<a class="btn pri jn-btn" href="https://kdhfc.my/?go=join" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Open kdhfc.my</a>'}</div>`):''}
  </div>`}
function bindPay(){const f=$('payf');if(!f)return;const st2={receipt:null};bindImg('rc',st2,'receipt',1000,false);
  f.onsubmit=e=>{e.preventDefault();if(isWeb()&&!myId){$('perr').textContent='Log in or create an account first, so the club knows who paid.';return}if(!okImg(st2.receipt)){$('perr').textContent='Upload a screenshot of your payment receipt.';return}
    const r={receipt:st2.receipt,ref:$('p_ref').value.trim(),amount:+PAY.price||0,team:F.name||'',at:new Date().toISOString()};myReq=r;if(PRDOC)PRDOC.set(r).catch(()=>toast('Could not send. You need Contributor access.'));else PAYREQS=[...PAYREQS.filter(x=>x.id!=='me'),{id:'me',...r}];render();toast('Receipt sent. The club will approve it soon.')}}
function decidePay(id,ok){const r=PAYREQS.find(x=>x.id===id);if(!r)return;DECIDED={...DECIDED,[id]:{ref:r.ref,status:ok?'approved':'rejected',at:new Date().toISOString()}};
  if(ok){const cur=TIERS.find(t=>t.id===id),base=cur&&cur.tier==='top'&&cur.until&&cur.until>today()?cur.until:today(),u=new Date(base+'T00:00:00');u.setDate(u.getDate()+(+PAY.days||30));TIERS=TIERS.filter(t=>t.id!==id);TIERS.push({id,tier:'top',until:u.toISOString().slice(0,10)})}
  saveTiers().catch(()=>toast('Could not save.'));render();toast(ok?'Approved. Membership is on.':'Payment rejected')}
let memTab='members';
let memDetail=null;
const payPend=id=>{const r=PAYREQS.find(x=>x.id===id);if(!r)return 0;const d=DECIDED[id];return!d||d.at<r.at?1:0};
function memDetailHTML(id){const m=MEMBERS.find(x=>x.id===id),r=PAYREQS.find(x=>x.id===id),d=DECIDED[id],pend=payPend(id),t=TIERS.find(x=>x.id===id),name=NAMES[id]||'Unnamed';
  const ct={name:m.teamName||'No team name yet',short:m.short||'FC',c1:m.c1||'#334155',c2:m.c2||'#f5c400',pat:1,logo:okLogo(m.logo)?m.logo:null};
  const st=!r?null:pend?'Waiting':d.status==='approved'?'Approved':'Rejected',stc=st==='Approved'?'var(--good)':st==='Rejected'?'var(--bad)':'var(--mute)';
  const rc=r?`<div class="mdrc">${okImg(r.receipt)?`<button class="rcthumb big" data-receipt="${esc(id)}" aria-label="View receipt full size"><img src="${r.receipt}" alt=""></button>`:'<span class="mute">No image</span>'}<div class="kv"><span>Status</span><b style="color:${stc}">${st}</b><span>Amount</span><b>RM ${(+r.amount||0).toFixed(2)}</b><span>Reference</span><b>${esc(r.ref||'–')}</b><span>Sent</span><b>${fmtD(String(r.at).slice(0,10),{day:'numeric',month:'short',year:'numeric'})}</b>${!pend&&d&&d.at?`<span>${st}</span><b>${fmtD(String(d.at).slice(0,10),{day:'numeric',month:'short',year:'numeric'})}</b>`:''}</div></div>`:'';
  return head(esc(name),esc(ct.name))+`<div class="pad0"><button class="btn mdback" data-memback>‹ All members</button>
  <section class="card"><div class="mdtop">${badge(ct,64)}<div class="kv"><span>Manager</span><b>${esc(name)}</b><span>Team</span><b>${esc(ct.name)}</b><span>Players</span><b>${Number(m.players)||0}</b><span>Spent</span><b>${m.spent!=null?rm(m.spent):'–'}</b><span>Last active</span><b>${m.updated?fmtD(String(m.updated),{day:'numeric',month:'short'}):'–'}</b></div></div><div class="pad" style="padding-top:0"><button class="btn" data-fanclub="${esc(id)}">View team</button></div></section>
  ${pend?`<section class="card"><h3>Payment to confirm</h3><div class="pad">${rc}<p class="mute" style="margin:12px 0">Check this payment in your bank or e-wallet account before approving it.</p><div class="row mdact"><button class="btn pri" data-payok="${esc(id)}">Approve</button><button class="btn" data-payno="${esc(id)}">Reject</button></div></div></section>`:''}
  <section class="card"><h3>Membership type</h3><div class="pad"><div class="seg tiers mdseg"><button data-tier="basic" data-uid="${esc(id)}" class="${tierOf(id)==='basic'?'on':''}">Free</button><button data-tier="top" data-uid="${esc(id)}" class="${tierOf(id)==='top'?'on':''}">Member</button></div><p class="mute" style="margin:10px 0 0">${tierOf(id)==='top'?(t&&t.until?`Member until ${fmtD(t.until,{day:'numeric',month:'short',year:'numeric'})}.`:'Member with no end date.'):'Free: plays the full game without member extras.'}</p></div></section>
  <section class="card"><h3>Proof of payment</h3><div class="pad">${r&&!pend?rc:r?'<p class="mute" style="margin:0">The latest receipt is waiting above.</p>':'<p class="mute" style="margin:0">This member has not sent a receipt yet.</p>'}</div></section></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-memd],[data-memback]');if(!b||!admin())return;e.stopPropagation();memDetail=b.dataset.memd||null;render();const mn=$('main');if(mn)mn.scrollTop=0},true);

function budHTML(){return`<section class="card"><h3>Transfer budget per member</h3><form id="budf" class="frm pad"><label class="fld"><span>Budget (RM)</span><input id="b_top" type="number" min="0" step="500000" value="${+BUDGETS.top||0}"></label><div class="row full"><button class="btn pri" type="submit">Save budget</button></div><p class="mute full" style="margin:0">Free agents cost their market value (€1 = RM ${EUR_RM}). Club players cost the fee agreed. Releasing a player frees his cost.</p></form></section>`}
function payAdminHTML(part){const h=payAdminAll(),k=h.indexOf('<section class="card"><h3>Payments to confirm');return part==='set'?h.slice(0,k):h.slice(k)}
function payAdminAll(){const pend=PAYREQS.filter(r=>{const d=DECIDED[r.id];return!d||d.at<r.at});
  return`<section class="card"><h3>Membership</h3><form id="payset" class="frm pad"><label class="fld"><span>Price (RM)</span><input id="ps_price" type="number" min="0" step="0.1" value="${+PAY.price||0}"></label><label class="fld"><span>Days per payment</span><input id="ps_days" type="number" min="1" step="1" value="${+PAY.days||30}"></label><label class="fld"><span>12-month price (RM)</span><input id="ps_priceY" type="number" min="0" step="0.1" value="${+PAY.priceY||100}"></label><label class="fld"><span>12-month plan days</span><input id="ps_daysY" type="number" min="1" step="1" value="${+PAY.daysY||365}"></label><label class="fld full"><span>Stripe payment link (website only, optional)</span><input id="ps_stripe" type="url" inputmode="url" placeholder="https://buy.stripe.com/..." value="${esc(stripeLink('m'))}"><small class="mute">1-month plan. When set, members on the website can pay by card, FPX or e-wallet and their membership turns on automatically.</small></label><label class="fld full"><span>Stripe payment link, 12 months (optional)</span><input id="ps_stripeY" type="url" inputmode="url" placeholder="https://buy.stripe.com/..." value="${esc(stripeLink('y'))}"></label><label class="fld full"><span>Contact email</span><input id="ps_contact" type="email" inputmode="email" placeholder="you@example.com" value="${esc(PAY.contact||'')}"><small class="mute">Shown on the Removal request, Terms and Privacy pages.</small></label><div class="row full"><button class="btn pri" type="submit">Save</button></div></form></section>
  <section class="card"><h3>Payments to confirm${pend.length?` (${pend.length})`:''}</h3>${pend.length?`<div class="scroll"><table class="tbl big paytbl"><thead><tr><th>Member</th><th>Team</th><th>Receipt</th><th>Reference</th><th class="n">Amount</th><th>Sent</th><th></th></tr></thead>${pend.map(r=>`<tr><td class="nm">${esc(NAMES[r.id]||'Member')}</td><td class="tm">${esc(r.team||'–')}</td><td class="rc">${okImg(r.receipt)?`<button class="rcthumb" data-receipt="${esc(r.id)}" aria-label="View receipt"><img src="${r.receipt}" alt=""></button>`:'<span class="mute">–</span>'}</td><td class="ref">${esc(r.ref||'–')}</td><td class="n amt">RM ${(+r.amount||0).toFixed(2)}</td><td class="mute dt">${fmtD(String(r.at).slice(0,10),{day:'numeric',month:'short'})}</td><td class="act"><div class="row"><button class="btn sm pri" data-payok="${esc(r.id)}">Approve</button><button class="btn sm" data-payno="${esc(r.id)}">Reject</button></div></td></tr>`).join('')}</table></div>`:'<p class="pad mute">No receipts waiting. Check each payment in your bank or e-wallet account before approving it.</p>'}</section>
  <section class="card"><h3>Proof of payment${PAYREQS.length?` (${PAYREQS.length})`:''}</h3>${PAYREQS.length?`<div class="scroll"><table class="tbl big paytbl"><thead><tr><th>Member</th><th>Receipt</th><th>Status</th><th>Reference</th><th class="n">Amount</th><th>Sent</th></tr></thead>${PAYREQS.slice().sort((a,b)=>String(b.at).localeCompare(String(a.at))).map(r=>{const d=DECIDED[r.id],st=!d||d.at<r.at?'Waiting':d.status==='approved'?'Approved':'Rejected',t=TIERS.find(x=>x.id===r.id);
    return`<tr><td class="nm">${esc(NAMES[r.id]||'Member')}<div class="mute" style="font-size:12px">${esc(r.team||'')}</div></td><td class="rc">${okImg(r.receipt)?`<button class="rcthumb" data-receipt="${esc(r.id)}" aria-label="View receipt"><img src="${r.receipt}" alt=""></button>`:'<span class="mute">–</span>'}</td><td class="st"><span style="color:${st==="Approved"?"var(--good)":st==="Rejected"?"var(--bad)":"var(--mute)"};font-weight:600">${st}</span>${st==='Approved'&&t&&t.until?`<div class="mute" style="font-size:12px">until ${fmtD(t.until,{day:'numeric',month:'short',year:'numeric'})}</div>`:''}</td><td class="ref">${esc(r.ref||'–')}</td><td class="n amt">RM ${(+r.amount||0).toFixed(2)}</td><td class="mute dt">${fmtD(String(r.at).slice(0,10),{day:'numeric',month:'short'})}</td></tr>`}).join('')}</table></div><p class="pad mute" style="margin:0">Tap a receipt to see it full size. Each member's latest receipt is kept here.</p>`:'<p class="pad mute">No members have sent a receipt yet.</p>'}</section>`}
function lockedView(t,sub){return head(t,sub)+`<div class="grid">${card('Free to play',`<div class="pad"><p style="margin:0 0 6px">Create a free account to build your own squad, set your line-up and sign players within your ${rm(myBudget())} budget.</p><p class="mute" style="margin:0">It takes a few seconds and costs nothing.</p></div><div class="pad jn-cta" style="margin:0;max-width:none"><button class="btn pri jn-btn" data-kcmode="up">Create free account</button><button class="btn jn-btn2" data-kcmode="in">I already have an account · Log in</button></div>`,'wide')}</div>`}
function acctPrompt(){toast('Create a free account to sign players.');try{const b=document.createElement('button');b.dataset.kcmode='up';b.hidden=true;document.body.appendChild(b);b.click();b.remove()}catch(e){}}
function fanClubModal(id){const m=MEMBERS.find(x=>x.id===id);if(!m)return;const t={name:m.teamName||'No club name yet',short:m.short||'FC',c1:m.c1||'#334155',c2:m.c2||'#f5c400',pat:1,logo:okLogo(m.logo)?m.logo:null},pk=PICKS.find(x=>x.id===id),ps=(pk&&pk.players||[]).map(x=>{const f=findKey(x.k);return f?{...f[1],club:f[0]}:{name:x.n,pos:'',nat:'',club:null}}).sort((a,b)=>'GDMF'.indexOf((a.pos||'M')[0])-'GDMF'.indexOf((b.pos||'M')[0])),tr=TIERS.find(x=>x.id===id);
  openModal(t.name,`<div class="clubc">${badge(t,80)}<div class="kv"><span>Fan</span><b>${esc(NAMES[id]||'Fan')}</b><span>Short name</span><b>${esc(t.short)}</b><span>Membership</span><b>${tierOf(id)==='top'?'Member'+(tr&&tr.until?' until '+fmtD(tr.until,{day:'numeric',month:'short',year:'numeric'}):''):'Free'}</b><span>Players</span><b>${Number(m.players)||0} of ${SQ30}</b><span>Spent</span><b>${m.spent!=null?rm(m.spent):'–'} of ${rm(myBudget())}</b><span>Last active</span><b>${m.updated?fmtD(String(m.updated),{day:'numeric',month:'short',year:'numeric'}):'–'}</b></div></div>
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
    body=`${r.note?`<p class="mute small">${esc(r.note)}</p>`:''}${r.summary?`<p class="pbody" style="margin:0 0 10px">${esc(r.summary)}</p>`:''}${r.picks.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Pos</th><th>Name</th><th>Nat</th><th>From</th><th class="n">Value</th><th></th></tr></thead>${r.picks.map(x=>`<tr><td>${posTag(x.p.pos)}</td><td class="nm">${esc(x.p.name)}${x.why?`<br><small class="mute">${esc(x.why)}</small>`:''}</td><td class="mute">${esc(x.p.nat||'?')}${x.cat!=='loc'?` <span class="qt">${x.cat==='open'?'OP':x.cat.toUpperCase()}</span>`:''}</td><td>${esc(x.c.free?'Free agent':x.c.name)}${isTopClub(x.c)?' <span class="qt">TOP</span>':''}</td><td class="n">${rm(x.cost)}</td><td><button class="btn sm" data-offer="${esc(x.p.key)}" data-ofee="${x.c.free?0:x.cost}">Make offer</button></td></tr>`).join('')}</table></div>
    <div class="kv" style="margin-top:10px"><span>Players</span><b>${r.picks.length}</b><span>Total cost</span><b>${rm(tot)}</b><span>Budget left after</span><b>${rm(budgetLeft()-tot)}</b></div>
    <div class="row"><button class="btn pri" data-apsign>Save shortlist</button><button class="btn" data-apgo>Try again</button><button class="btn" data-close>Cancel</button></div>`:`<p class="mute">No players fit your budget and quotas. Release a player or lower the number to add.</p><div class="row"><button class="btn" data-close>Close</button></div>`}`}
  else if(AP.busy)body=`<div class="agent"><span class="spin"></span><div><b>The agent is building your squad…</b><small class="mute">Checking budget, positions and quotas. This can take up to a minute.</small></div></div>`;
  else body=`<p style="margin:0 0 10px">The agent picks players for you. Your budget and squad quotas still apply. The agent only suggests players. You still make an offer to each one and agree terms, the same as signing a player yourself.</p>
    <div class="kv"><span>Budget left</span><b>${rm(Math.max(0,budgetLeft()))}</b><span>Places left</span><b>${room} of ${SQ30}</b></div>
    <form id="apf" class="frm"><label class="fld"><span>Players to add</span><input id="ap_n" type="number" min="1" max="${room}" value="${AP.n}"></label><label class="fld"><span>Style</span><select id="ap_s">${Object.entries(STYLES).map(([k,[l]])=>`<option value="${k}" ${AP.style===k?'selected':''}>${l}</option>`).join('')}</select></label>
    <p class="mute small full" id="ap_need" style="margin:0">Will add: GK ${need.GK} · DF ${need.DF} · MF ${need.MF} · FW ${need.FW}</p><div class="row full"><button class="btn pri" type="submit">Pick players</button><button class="btn" type="button" data-close>Cancel</button></div></form>`;
  openModal('Auto pick',body,'The agent picks on your behalf',ME.c1);
  const f=$('apf');if(f){const upd=()=>{AP.n=Math.max(1,Math.min(room,Math.round(+$('ap_n').value||1)));AP.style=$('ap_s').value;const nd=apNeeds(AP.n);$('ap_need').textContent=`Will add: GK ${nd.GK} · DF ${nd.DF} · MF ${nd.MF} · FW ${nd.FW}`};$('ap_n').oninput=upd;$('ap_s').onchange=upd;f.onsubmit=e=>{e.preventDefault();upd();apRun()}}}
async function apRun(){const need=apNeeds(AP.n),pool=apPool(),cands=apShort(pool,need,AP.style);AP.busy=true;apRender();let list=null,summary='',note='';
  if(SAMPLE){try{const r=await SAMPLE.json(apPrompt(cands,need,AP.style),{modelTier:'complex',cache:false});list=Array.isArray(r&&r.picks)?r.picks:null;summary=String(r&&r.summary||'')}catch(e){note='The agent could not answer, so the app picked by market value instead.'}}
  else note='The agent is only available inside Claude, so the app picked by market value instead.';
  const picks=apValidate(list,pool,need,AP.style);if(list&&picks.length&&picks.some(x=>!list.some(r=>String(r.id)===x.id)))note=(note?note+' ':'')+'Some picks were changed so the squad fits your budget and quotas.';
  AP.busy=false;AP.res={picks,summary,note};apSave(picks);if($('modal').classList.contains('open'))apRender()}
function apSave(picks){const old=(F.shortlist||[]).filter(x=>!picks.some(y=>y.p.key===x.k));F.shortlist=[...picks.map(x=>({k:x.p.key,fee:x.c.free?0:x.cost})),...old].slice(0,40);saveFan()}
function apSign(){closeModal();render();toast('Shortlist saved on My team. Make an offer to each player to sign him.')}
function render(){try{regAdmin()}catch(e){}const app=$('app');document.documentElement.style.setProperty('--c1',ME.c1);document.documentElement.style.setProperty('--c2',ME.c2);document.documentElement.style.setProperty('--on1',on(ME.c1));
  if(mode==='loading'){app.className='new';app.innerHTML=note?`<div class="nw"><div class="nwh"><p>${esc(note)}</p></div></div>`:'';return}
  if(!D){app.className='new';app.innerHTML=canAdmin?setupView():`<div class="nw"><div class="nwh"><h1>Club not set up yet</h1><p>The club admin hasn't published the club details yet. Check back soon.</p>${typeof KC_WEB!=='undefined'&&KC_WEB?'<p>'+KC_WEB.acctBtn()+'</p>':''}</div></div>`;bindSetup();return}
  app.className='';if(!pagesNow().some(x=>x[0]===page)&&!['fixtures','news','legal'].includes(page))page=pagesNow()[0][0];
  const role='';const role2=typeof KC_WEB!=='undefined'&&KC_WEB?KC_WEB.acctBtn():'';
  const hd=admin()||!canPlay()?us():fanTeam();app.innerHTML=`<header class="top"><div class="tclub">${badge(hd,30)}<div><b>${esc(hd.name)}</b><small>${!admin()&&isTop()?'★ Member · ':''}Super League 27/28</small></div></div><div class="row">${role}${role2}</div></header>
  <nav class="side">${(()=>{const L=pagesNow().filter(x=>x[0]!=='lineup');const ex=L.slice(4).some(x=>x[0]===page);return L.map(([k,l],i)=>`<button data-go="${k}" class="${page===k?'on':''}${i>=4?' xtra':''}">${ico(k)}<span>${l}</span></button>`).join('')+(L.length>5?`<button class="navmore${ex?' on':''}" data-navmore>${ico('more')}<span>More</span></button>`:'')+(canAdmin?`<button id="role" class="siderole">${asFan?'Switch to admin':'View as fan'}</button>`:'')+(typeof KC_WEB!=='undefined'&&KC_WEB&&myId?`<button class="siderole sideout" data-kcout>Sign out</button>`:'')})()}</nav>
  <main id="main">${mode==='local'?`<p class="banner">Not connected to the shared club records${note?': '+esc(note):''}. Changes are saved on this device only.</p>`:''}${VIEWS[page]()}${legalFoot()}</main>`;
  bindMain();bindPay();const ctf=$('ctf');if(ctf)ctf.onsubmit=e=>{e.preventDefault();if(!admin())return;const t=$('ct_t').value.trim()||'Choose our club name and logo',m=$('ct_m').value.trim();D.contest={id:uid('ct'),title:t,msg:m,open:true,started:new Date().toISOString()};if($('ct_a').checked){D.posts=D.posts||[];D.posts.push({id:uid('n'),type:'ann',title:t,body:(m?m+'\n\n':'')+'Go to Club vote in the menu to take part.',at:new Date().toISOString()})}persist();render();toast('Vote started')};const mq=$('memq');if(mq){mq.oninput=()=>{memQ=mq.value;const pos=mq.selectionStart;render();const n=$('memq');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}}}const psf=$('payset');const qst={qr:PAY.qr};if(psf)psf.onsubmit=e=>{e.preventDefault();if(!admin())return;PAY={price:Math.max(0,+$('ps_price').value||0),days:Math.max(1,Math.round(+$('ps_days').value||30)),qr:okImg(qst.qr)?qst.qr:null,info:PAY.info||'',stripe:/^https:\/\/(buy|checkout)\.stripe\.com\//.test($('ps_stripe').value.trim())?$('ps_stripe').value.trim():'',stripeY:/^https:\/\/(buy|checkout)\.stripe\.com\//.test($('ps_stripeY').value.trim())?$('ps_stripeY').value.trim():'',priceY:Math.max(0,+$('ps_priceY').value||0),daysY:Math.max(1,Math.round(+$('ps_daysY').value||365)),contact:$('ps_contact').value.trim()};saveTiers().catch(()=>toast('Could not save.'));render();toast('Subscription settings saved')};const bf=$('budf');if(bf)bf.onsubmit=e=>{e.preventDefault();if(!admin())return;{const v=Math.max(0,Math.round(+$('b_top').value||0));BUDGETS={basic:v,top:v}};if(TDOC)saveTiers().catch(()=>toast('Could not save the budgets.'));render();toast('Budget saved')}}

function setupView(){return`<div class="nw"><div class="nwh"><h1>Set up your club</h1><p>You're the admin. The club is based in Kedah. Fans will see what you publish here.</p></div>
  <form class="card nwf" id="setup" style="max-width:640px"><h3>Club details</h3><div class="pad fg"><label class="fld"><span>Club name</span><input id="s_name" maxlength="40" required placeholder="Type your club name" autocomplete="off"></label><label class="fld"><span>Short name (3 letters)</span><input id="s_short" maxlength="3" placeholder="e.g. KDH" autocomplete="off"></label><label class="fld"><span>Manager</span><input id="s_mgr" maxlength="40" placeholder="Manager name" autocomplete="off"></label></div>
  <div class="pad"><button class="btn pri big" type="submit">Publish club</button><p class="err" id="serr"></p></div></form></div>`}
function bindSetup(){const f=$('setup');if(!f)return;f.onsubmit=e=>{e.preventDefault();const n=$('s_name').value.trim();if(!n){$('serr').textContent='Enter a club name.';return}
  const short=($('s_short').value.trim()||n.split(/\s+/).map(w=>w[0]).join('')).replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'KDH';
  D={v:1,name:n,short,mgr:$('s_mgr').value.trim(),stadium:'',players:[],fixtures:[],form:'4-4-2',xi:Array(11).fill(null)};persist();render()}}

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
function pickCounts(){const src=PDOC||PICKS.length?PICKS:[{players:F.squad.filter(p=>p.srcKey).map(p=>({k:p.srcKey,n:p.name}))}];const teams=src.filter(d=>(d.players||[]).length).length,cnt={};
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
board(){if(lbTab==='squad')return fansSquadView();const src=PDOC||PICKS.length?PICKS:[{players:F.squad.filter(p=>p.srcKey).map(p=>({k:p.srcKey,n:p.name}))}];const teams=src.filter(d=>(d.players||[]).length).length;const cnt={};
  for(const d of src){const seen=new Set();for(const x of d.players||[]){const k=String(x.k||x.n||'');if(!k||seen.has(k))continue;seen.add(k);(cnt[k]=cnt[k]||{k,n:String(x.n||''),c:0}).c++}}
  const rows=Object.values(cnt).sort((a,b)=>b.c-a.c||a.n.localeCompare(b.n)).slice(0,50);let rank=0,prev=-1;
  return head('Leaderboard',`The 50 players picked most by fans · ${teams} fan team${teams===1?'':'s'}`,lbTabs())+`<div class="pad0">${mode!=='online'?'<section class="card"><p class="pad mute">Showing your own picks only. The full leaderboard appears when the app is open inside Claude.</p></section>':''}
  <section class="card">${rows.length?`<div class="scroll"><table class="tbl big lb"><thead><tr><th class="n">#</th><th>Player</th><th>Club</th><th class="n">Picked by</th><th></th></tr></thead><tbody>${rows.map((r,i)=>{if(r.c!==prev){rank=i+1;prev=r.c}const f=findKey(r.k),c=f&&f[0],p=f&&f[1],pct=teams?Math.round(r.c/teams*100):0;
    return`<tr class="${f?'click':''} ${rank<=3?'top'+rank:''}" ${f?`data-mp="${esc(r.k)}"`:''}><td class="n"><b>${rank}</b></td><td class="nm">${p?posTag(p.pos)+' ':''}${esc(p?p.name:r.n)}${p&&p.nat&&p.nat!=='MAS'?` <small class="mute">${esc(p.nat)}</small>`:''}</td><td class="tm">${c?(c.free?'<span class="tag free">Free agent</span>':badge(c,16)+esc(c.short||'')):'–'}</td><td class="n">${r.c} <small class="mute">(${pct}%)</small></td><td class="barc"><i style="width:${pct}%"></i></td></tr>`}).join('')}</tbody></table></div>`:'<p class="pad mute">No picks yet. Players appear here once fans sign them for their teams.</p>'}</section></div>`},
fclub(){const t=fanTeam();return head('Club Info','Your team\'s name and logo')+`<div class="grid">${card('Your club',`<div class="clubc">${badge(t,96)}<div class="kv"><span>Name</span><b>${esc(t.name)}</b><span>Short name</span><b>${esc(t.short)}</b><span>Players</span><b>${F.squad.length}</b><span>Plan</span><b>${isTop()?'★ Member':'Free'}</b></div></div>
  <form id="fcf" class="frm pad"><label class="fld"><span>Club name</span><input id="fc_name" value="${esc(F.name||'')}" maxlength="40" placeholder="Name your club" autocomplete="off"></label><label class="fld"><span>Short name (3 letters)</span><input id="fc_short" value="${esc(F.short||'')}" maxlength="3" autocomplete="off"></label><label class="fld"><span>Main colour</span><input id="fc_c1" type="color" value="${hex(t.c1)}"></label><label class="fld"><span>Second colour</span><input id="fc_c2" type="color" value="${hex(t.c2)}"></label>${isTop()?logoField(F.logo||null):`<div class="fld full"><span>Club logo</span><p class="mute" style="margin:4px 0 8px">Upload your own club logo with membership. Free teams use a crest in their colours.</p><button type="button" class="btn" data-paywall>★ Unlock custom logo · ${payPrice()}</button></div>`}<div class="row full"><button class="btn pri" type="submit">Save</button></div></form>`,'wide')}</div>`},
members(){if(memDetail&&MEMBERS.some(m=>m.id===memDetail))return memDetailHTML(memDetail);memDetail=null;const ids=MEMBERS.map(m=>m.id);if(ids.length&&usr&&ids.some(id=>!(id in NAMES))){usr.profiles(ids).then(ps=>{let ch=false;for(const id of ids){const n=(ps&&ps[id]&&ps[id].name)||'';if(NAMES[id]!==n){NAMES[id]=n;ch=true}}if(ch&&page==='members')render()}).catch(()=>{});for(const id of ids)if(!(id in NAMES))NAMES[id]=null}
  const tier=id=>tierOf(id),q=memQ.trim().toLowerCase(),nm=m=>NAMES[m.id]||'Unnamed',paid=MEMBERS.filter(m=>tier(m.id)==='top').length;
  const list=MEMBERS.filter(m=>!q||nm(m).toLowerCase().includes(q)||String(m.teamName||'').toLowerCase().includes(q)).sort((a,b)=>String(b.updated||'').localeCompare(String(a.updated||'')));
  const clubOf=m=>({name:m.teamName||'No club name yet',short:m.short||'FC',c1:m.c1||'#334155',c2:m.c2||'#f5c400',pat:1,logo:okLogo(m.logo)?m.logo:null});
  return head('Members',`${MEMBERS.length} member${MEMBERS.length===1?'':'s'} · ${paid} paying member${paid===1?'':'s'}`)+`<div class="pad0"><div class="tabs memtabs">${[['members','Members'],['membership','Membership']].map(([k,l])=>`<button data-memtab="${k}" class="${memTab===k?'on':''}">${l}</button>`).join('')}</div>${memTab==='membership'?payAdminHTML('set')+budHTML()+'</div>':`${mode!=='online'?'<section class="card"><p class="pad mute">Members and their teams appear here when the app is open inside Claude with the shared records connected.</p></section>':''}
  <section class="card"><h3>Members and their teams</h3><div class="pad"><input id="memq" type="search" placeholder="Search member or team name" value="${esc(memQ)}" aria-label="Search members and teams"></div>${list.length?`<div class="scroll"><table class="tbl big fantbl"><thead><tr><th>Team</th><th>Manager</th><th></th></tr></thead>${list.slice().sort((x,y)=>payPend(y.id)-payPend(x.id)).map(m=>`<tr class="click" data-memd="${esc(m.id)}"><td class="ftm"><div class="fcl">${badge(clubOf(m),26)}<b>${esc(m.teamName||'–')}</b>${m.sample?' <span class="qt">SAMPLE</span>':''}</div></td><td class="ffn">${esc(nm(m))}</td><td class="fmb">${payPend(m.id)?'<span class="pendpill">Payment to confirm</span>':''}<span class="chev" aria-hidden="true">›</span></td></tr>`).join('')}</table></div>`:`<p class="pad mute">${MEMBERS.length?'No member or team matches that search.':'No members have opened the app yet. Members show up here after they open it while signed in to Claude.'}</p>`}</section>
  </div>`}`},
myteam(){const T=team(),pend=F.offers.filter(o=>o.status==='accepted'||o.status==='counter');
  return head('My team',`Your own squad, separate from the club's${fanLocal?' · saved on this device':''}`,'<div class="row">'+(F.squad.length?'<button class="btn" data-clearsq>Clear squad</button>':'')+'<button class="btn" data-autopick>Auto pick</button><button class="btn pri" data-go="lineup">My line-up</button></div>')+`<div class="grid">

  ${card(esc(fanTeam().name),`<div class="clubc">${badge(fanTeam(),64)}<div class="pad"><button class="btn" data-go="fclub">Edit name and logo</button></div></div>`)}
  ${(()=>{const L=(F.shortlist||[]).map(x=>({...x,f:findKey(x.k)})).filter(x=>x.f&&!inSquad(x.f[1]));return L.length?card(`Agent shortlist (${L.length})`,`<div class="slist">${L.map(x=>{const[c,p]=x.f,o=offersFor(x.k).slice(-1)[0];return`<div class="slr">${posTag(p.pos)}<div class="sln"><b>${esc(p.name)}</b><small class="mute">${esc(c.free?'Free agent':c.name)}${isTopClub(c)?' · top club':''} · ${x.fee?rm(x.fee):'free'}${o?' · '+VERD[o.status][0]:''}</small></div><button class="btn sm pri" data-offer="${esc(x.k)}" data-ofee="${x.fee||0}">Offer</button><button class="btn sm slx" data-slrm="${esc(x.k)}" aria-label="Remove ${esc(p.name)} from shortlist">×</button></div>`}).join('')}</div>`):''})()}
  ${pend.length?card('Waiting for you',`<p class="pad">${pend.map(o=>`<a class="plk" data-showoffer="${esc(o.id)}">${esc(o.name)} (${VERD[o.status][0].toLowerCase()})</a>`).join(', ')}</p>`):''}
  ${card(`Squad (${T.players.length}/${SQ30})`,qChips(T.players)+(T.players.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Pos</th><th>Name</th><th>Nat</th><th class="xs">From</th><th class="xs">Deal</th><th></th></tr></thead>${['GK','DF','MF','FW'].map(g=>{const gp=T.players.filter(p=>p.pos===g);return`<tbody><tr class="grp"><td colspan="6">${PGN[g][0]} <span class="mute">${gp.length}/${CAP[g]}</span></td></tr>${gp.length?gp.map(p=>`<tr class="click" data-fp="${esc(p.id)}"><td>${posTag(p.pos)}</td><td class="nm">${esc(p.name)}</td><td class="mute">${esc(p.nat||'?')}${qcat(p)==='open'?' <span class="qt">OP</span>':qcat(p)==='asean'?' <span class="qt">ASEAN</span>':qcat(p)==='afc'?' <span class="qt">AFC</span>':''}</td><td class="xs">${esc(p.from||'')}</td><td class="xs">${p.deal?(p.deal.type==='loan'?'Loan':rm(p.deal.fee)):'Free'}</td><td class="n"><button class="btn sm danger" data-frel="${esc(p.id)}">Remove</button></td></tr>`).join(''):`<tr><td colspan="6" class="mute">No ${PGN[g][1]} yet.</td></tr>`}</tbody>`}).join('')}</table></div>`:'<p class="pad mute">No players yet. Sign free agents from the Player list.</p>'),'wide')}</div>`},
home(){const posts=postsHTML();if(!admin())return head(esc(D.name),'Announcements and latest news from the club')+posts;
  return head('Home',`${D.mgr?'Manager '+esc(D.mgr):''}`,'<button class="btn pri" data-newpost>New post</button>')+posts},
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
  ${card('Club',`<div class="clubc">${badge(us(),96)}<div class="kv"><span>Name</span><b>${esc(D.name)}</b><span>Short name</span><b>${esc(clubShort())}</b><span>Home town</span><b>Kedah</b><span>Manager</span><b>${esc(D.mgr||'–')}</b></div></div>${admin()?'<div class="pad"><button class="btn" data-editclub>Edit club details</button></div>':''}`)}
  ${card('Transfers',transfersCard(),'wide')}
  ${admin()?card('Admin',`<p class="pad mute">You're signed in as an admin of this page, so you can change the squad, line-up, players and clubs. Everyone else sees the fan view. ${mode==='online'?'Changes are shared online instantly.':'Changes are saved on this device only.'}</p><div class="pad row">${confirmReset?'<button class="btn danger" data-resetyes>Yes, delete all club data</button><button class="btn" data-resetno>Cancel</button>':'<button class="btn danger" data-reset>Reset all club data</button>'}</div><div class="pad" style="border-top:1px solid var(--line)"><b>Move club data between the Claude app and the website</b><p class="mute" style="margin:6px 0 10px">Copy the club details here, then paste them into Club Info on the other version. This moves the club name, logo, squad, line-up, fixtures, news and club vote. Members&#39; own teams and payments are not moved.</p><div class="row"><button class="btn" data-syncout>Copy club data</button><button class="btn" data-syncin>Paste club data</button></div></div>`):''}</div>`}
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
  openModal(p.name,`<div class="kv"><span>Club</span><b><a class="plk" data-viewclub="${esc(c.id)}">${c.free?'Free agent (no club)':esc(c.name)}</a></b>${c.free?'':`<span>Shirt number</span><b>${p.num??'–'}</b>`}<span>Position</span><b>${esc(p.detail||POSN[p.pos])}</b><span>Nationality</span><b>${p.nat?natLink(p.nat,NATN[p.nat]||p.nat):'Not listed'}</b>${p.since?`<span>Free agent since</span><b>${fmtD(p.since,{day:'numeric',month:'short',year:'numeric'})}</b>`:''}${p.value?`<span>Market value</span><b>${esc(valTxt(p.value))}${String(p.value).startsWith('~')?' <small class="mute">estimate</small>':''}</b>`:''}<span>Date of birth</span><b>${p.dob?dobTxt(p):'Not listed'}</b><span>Age</span><b>${p.age??'Not listed'}</b></div>${admin()||fanMode()?`<div class="row">${actBtn(c,p,false)}${inSq?`<button class="btn danger" data-sqrmk="${esc(key)}">Remove from squad</button>`:''}${admin()?`<button class="btn" data-editmsl="${esc(key)}">Edit player</button>`:''}<button class="btn" data-scout="${esc(key)}">Scout</button></div><div id="scout_out">${scoutCached(key)?scoutHTML(scoutCached(key)):''}</div>${!c.free&&!c.own&&canOffer()?offerHistory(key):''}`:''}`,`${esc(p.detail||p.pos)} · ${c.free?'Free agent':esc(c.name)}`,c.c1)}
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
  <label class="fld"><span>Date of birth</span><input id="e_dob" type="date" value="${esc(p.dob||'')}"></label>
  <label class="fld"><span>Market value (€)</span><input id="e_val" value="${esc(String(p.value||'').replace(/^[~€]+/,'').replace('€',''))}" maxlength="12" placeholder="e.g. 150k or 1.2M" autocomplete="off"></label>
  ${clubSel?`<label class="fld"><span>Club</span><select id="e_club">${allClubs().slice().sort((x,y)=>x.free?1:y.free?-1:String(x.name).localeCompare(String(y.name))).map(c=>`<option value="${c.id}" ${clubSel===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>`:''}
  <div class="row full"><button class="btn pri" type="submit">Save changes</button><button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="pferr"></p></form>`}
function editRead(){const name=$('f_name').value.trim();if(!name){$('pferr').textContent='Enter a name.';return null}const intl=!$('f_natw').hidden,nat=intl?$('f_nat').value:'MAS';if(intl&&!nat){$('pferr').textContent='Choose the player\'s country.';return null}
  return{name,num:$('e_num').value===''?null:+$('e_num').value,pos:$('f_pos').value,detail:$('e_det').value.trim()||null,nat,nat2:null,dob:$('e_dob').value||null,...(()=>{const r=$('e_val')&&$('e_val').value.trim().replace(/[€\s,]/g,'');if(!r)return{};const m=r.match(/^(\d+(?:\.\d+)?)([kKmM]?)$/);if(!m)return{};return{value:'€'+m[1]+(m[2]||'k').toLowerCase().replace('m','M')}})()}}
function newListPlayer(cid){const cl=allClubs().filter(c=>!c.free);
  openModal('Add player to list',editHTML({name:'',num:null,pos:'MF',nat:'MAS'},cid||(cl[cl.length-1]||{}).id||'c1').replace('Save changes','Add to player list'),'Player list',ME.c1);
  $('ef').onsubmit=e=>{e.preventDefault();const v=editRead();if(!v)return;D.dbPlayers=D.dbPlayers||[];const key='x'+uid('');D.dbPlayers.push({key,...v,club:$('e_club').value});persist();closeModal();render();toast(`${v.name} added to the player list`);if(cid)clubView(cid)}}
function drawLogo(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const s=240,cv=document.createElement('canvas');cv.width=s;cv.height=Math.round(s*1.15);const x=cv.getContext('2d'),r=Math.min(cv.width/im.width,cv.height/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,(cv.width-w)/2,(cv.height-h)/2,w,h);let u=cv.toDataURL('image/webp',.85);if(!u.startsWith('data:image/webp'))u=cv.toDataURL('image/png');ok(u)};im.onerror=()=>no('That image could not be read. Try a PNG or JPG.');im.src=src})}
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
let CVT='squad';
function clubView(id,tab){if(tab)CVT=tab;else CVT='squad';const c=club(id);if(!c)return;const pos=x=>'GDMA'.indexOf(PG[x.pos]),vn=x=>valNum(x.value)||0;
  const ps=effList().filter(([k])=>k.id===id).map(x=>x[1]).sort((a,b)=>pos(a)-pos(b)||(a.num||99)-(b.num||99));
  const tot=ps.reduce((s,p)=>s+vn(p),0),ages=ps.filter(p=>p.age!=null),avg=ages.length?(ages.reduce((s,p)=>s+p.age,0)/ages.length).toFixed(1):null,eur=v=>v>=1e6?'€'+(v/1e6).toFixed(2)+'M':'€'+Math.round(v/1e3)+'k';
  const c1=hex(c.free?'#2b313c':c.c1),tn=on(c1),sub=c.free?'Players without a club':c.intl?'International club':'Malaysia · Super League';
  const ini=n=>String(n).split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
  const G=[['G','Keepers'],['D','Defenders'],['M','Midfielders'],['A','Attackers']];
  const squad=G.map(([g,l])=>{const L=ps.filter(p=>PG[p.pos]===g);return L.length?`<section class="cvg"><div class="cvgh"><b>${l}</b><span>Age</span></div>${L.map(p=>`<button class="cvr" data-mp="${esc(p.key)}"><span class="cvav" style="background:${c1};color:${tn}">${p.num??ini(p.name)}</span><span class="cvn"><b>${p.num!=null?`<i>${p.num}</i> `:''}${esc(p.name)}</b><small>${p.nat?esc(NATN[p.nat]||p.nat):'Nationality not set'}${p.value?` · ${esc(valTxt(p.value))}`:''}</small></span><span class="cvage">${p.age??'–'}</span></button>`).join('')}</section>`:''}).join('')||'<p class="mute pad">No players.</p>';
  const info=`<section class="cvg"><div class="kv kv0c" style="padding:14px 16px">${c.st?`<span>Stadium</span><b>${esc(c.st)}</b>`:''}<span>Players</span><b>${ps.length}</b>${tot?`<span>Squad value</span><b>≈ ${eur(tot)}</b>`:''}${avg?`<span>Average age</span><b>${avg}</b>`:''}<span>Malaysian</span><b>${ps.filter(p=>kind(p.nat)==='loc').length}</b><span>Foreign</span><b>${ps.filter(p=>kind(p.nat)==='for').length}</b>${c.free?'':`<span>Colours</span><b><i class="sw2" style="background:${hex(c.c1)}"></i><i class="sw2" style="background:${hex(c.c2)}"></i></b>`}</div></section>`;
  openModal(c.name,`<div class="cvhero" style="background:${c1};color:${tn}">${c.free?'':`<span class="cvbadge">${badge(c,72)}</span>`}<div><h3>${esc(c.name)}</h3><p>${sub}</p></div></div>
  <div class="cvtabs" style="background:${c1};--tn:${tn}">${[['squad','Squad'],['info','Info']].map(([k,l])=>`<button data-cvtab="${k}" data-cvid="${esc(id)}" class="${CVT===k?'on':''}">${l}</button>`).join('')}</div>
  <div class="cvbody">${CVT==='info'?info:squad}</div>
  <div class="row cvfoot">${admin()?`<button class="btn pri" data-addpl="${esc(id)}">Add player</button>`:''}${admin()&&!c.free?`<button class="btn" data-editclub2="${esc(id)}">Edit club and logo</button>`:''}<button class="btn" data-clubs2>All clubs</button></div>`,'',c.free?'#2b313c':c.c1);
  const mb=document.querySelector('#modal .mbox');if(mb)mb.classList.add('cvp')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cvtab]');if(!b)return;e.stopPropagation();clubView(b.dataset.cvid,b.dataset.cvtab)},true);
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
function clubForm(){openModal('Edit club details',`<form id="cf" class="frm"><label class="fld"><span>Club name</span><input id="c_name" value="${esc(D.name)}" maxlength="40" required></label><label class="fld"><span>Short name (up to 5 letters)</span><input id="c_short" value="${esc(clubShort())}" maxlength="5"></label><label class="fld"><span>Manager</span><input id="c_mgr" value="${esc(D.mgr||'')}" maxlength="40"></label>${logoField(D.logo||null)}<label class="fld full"><span>Or use a text logo (leave empty to use the image)</span><input id="c_ltxt" maxlength="16" placeholder="e.g. KEDAH FC" value="${esc(D.logoText||'')}"></label><div class="row full"><button class="btn pri" type="submit">Save</button><button class="btn" type="button" data-close>Cancel</button></div></form>`,'Club',ME.c1);const st={logo:D.logo||null};bindLogo(st);
  $('cf').onsubmit=e=>{e.preventDefault();const n=$('c_name').value.trim();if(!n)return;{const lt=$('c_ltxt').value.trim();D.logoText=lt;D.logo=lt?null:st.logo}D.name=n;D.short=($('c_short').value.replace(/[^A-Za-z]/g,'').toUpperCase()||clubShort()).slice(0,5);D.mgr=$('c_mgr').value.trim();persist();closeModal();render()}}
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
  
  <label class="ck full"><input type="checkbox" id="x_done" ${f.done?'checked':''}> Match played: enter the real result</label>
  ${f.done?`<div class="full res2"><label class="fld"><span>${esc(D.name)}</span><input id="x_gf" type="number" min="0" max="30" inputmode="numeric" value="${f.gf}"></label><label class="fld"><span>${esc(opp(f).name)}</span><input id="x_ga" type="number" min="0" max="30" inputmode="numeric" value="${f.ga}"></label></div>
  <div class="full"><h4 class="sub">Our goals</h4>${f.scorers.map(scRow).join('')}<button type="button" class="btn sm" data-addsc>Add goal</button></div>
  <div class="full"><h4 class="sub">Who played (${f.lineup.length})</h4><div class="lu">${sq.map(p=>`<label class="ck"><input type="checkbox" class="lu_c" value="${esc(p.id)}" ${f.lineup.includes(p.id)?'checked':''}> ${p.num!=null?p.num+' ':''}${esc(p.name)}</label>`).join('')||'<span class="mute">No squad players yet.</span>'}</div></div>`:''}
  <div class="row full"><button class="btn pri" type="submit">Save match</button>${id?'<button class="btn danger" type="button" data-delfx>Delete match</button>':''}<button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="fferr"></p></form>`,'Fixtures',ME.c1);bindF()};
  const read=()=>{f.oppId=$('x_opp').value;f.oppName=$('x_oth')?$('x_oth').value.trim():'';f.comp=$('x_comp').value.trim()||'Friendly';f.date=$('x_date').value;f.time=$('x_time').value;f.done=$('x_done').checked;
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
  if('clearsq' in d&&canPlay()){if(b.dataset.sure){const n=F.squad.length;F.squad=[];if(F.xi)F.xi=F.xi.map(()=>null);saveFan();render();toast(`${n} player${n===1?'':'s'} released. Your budget is back to ${rm(myBudget())}.`)}else{b.dataset.sure='1';b.textContent=`Tap again to release all ${F.squad.length}`;setTimeout(()=>{if(b.isConnected&&b.dataset.sure){delete b.dataset.sure;b.textContent='Clear squad'}},4000)}return}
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
  if(d.offer){offerForm(d.offer,undefined,d.ofee);return}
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
  const fcf=$('fcf');if(fcf){const st={logo:F.logo||null};if(isTop())bindLogo(st);fcf.onsubmit=e=>{e.preventDefault();F.name=$('fc_name').value.trim();F.short=$('fc_short').value.replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase();F.c1=$('fc_c1').value;F.c2=$('fc_c2').value;F.logo=st.logo;saveFan();render();toast('Club saved')}}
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
  if(needAcct())return`<button class="${s}" data-kcmode="up">${sm?'Sign':'Create a free account to sign'}</button>`;
  if(c.free)return`<button class="${s}" data-addmsl="${esc(p.key)}">${sm?'Sign':'Sign free agent'}</button>`;
  if(canOffer())return`<button class="${s}" data-offer="${esc(p.key)}">${sm?'Make offer':'Make transfer offer'}</button>`;
  return`<button class="${s}" data-kcmode="up">${sm?'Make offer':'Create a free account to make offers'}</button>`}
function setClubEdit(key,clubId){D.edits=D.edits||[];const e=D.edits.find(x=>x.key===key);if(e)e.club=clubId;else D.edits.push({key,club:clubId})}
let SAMPLE=null,offerCtl=null;
const MAXTRY=3;
const offersFor=key=>(team().offers||[]).filter(o=>o.key===key&&o.season===season());
const season=()=>'2026-27';
const rm=n=>'RM\u00a0'+Number(n||0).toLocaleString('en-MY');
const VERD={accepted:['Accepted','ok'],counter:['Counter-offer','warn'],rejected:['Rejected','bad'],completed:['Completed','ok'],withdrawn:['Withdrawn','']};
function offerHistory(key){const os=offersFor(key);if(!os.length)return'';return`<h4 class="sub">Offers this season</h4><table class="tbl">${os.slice().reverse().map(o=>`<tr><td class="mute">${fmtD(o.date,{day:'numeric',month:'short'})}</td><td>${o.terms.type==='loan'?'Loan':rm(o.terms.fee)}</td><td>${rm(o.terms.wage)}/mo</td><td><span class="vd ${VERD[o.status][1]}">${VERD[o.status][0]}</span></td></tr>`).join('')}</table>`}
function squadContext(pos){const ps=team().players,cnt=g=>ps.filter(p=>p.pos===g).length;return`Squad size ${sqCap(team())}: ${ps.filter(p=>kind(p.nat)==='loc').length} Malaysian, ${ps.filter(p=>kind(p.nat)==='for').length} foreign. By position: ${cnt('GK')} GK, ${cnt('DF')} DF, ${cnt('MF')} MF, ${cnt('FW')} FW (${cnt(pos)} in this player's position).`}
const isTopClub=c=>!!c&&!c.free&&!c.intl&&/johor darul|\bjdt\b|selangor/i.test(c.name||'');
function negGuide(c){if(c.free)return`DIFFICULTY: EASY. This player is a FREE AGENT with no club, so there is no selling club and no transfer fee is needed (any fee offered is a signing-on bonus). Only the player and his agent decide. Be easy-going: he has no club and wants to play. Say "accepted" to any fair offer with a sensible wage and role. Use "counter" only if the wage is clearly too low for a player like him. Use "rejected" only if the offer is insulting.`;
  if(isTopClub(c))return`DIFFICULTY: HARD. ${c.name} is one of the two biggest clubs in Malaysia (with ${/selangor/i.test(c.name)?"Johor Darul Ta'zim":'Selangor'}). They rarely sell, never cheaply, and dislike strengthening a rival. Their players are well paid, win trophies and rarely want to leave. Only accept an offer well above market value, with a top wage and a key role. Most offers should be "rejected" or, if very strong, "counter" with demanding terms.`;
  if(!c.intl)return`DIFFICULTY: FAIR. ${c.name} is an ordinary Malaysia Super League club, not one of the two giants (JDT and Selangor). Be reasonably flexible: they will usually sell for a fair fee close to market value, and the player is open to a move if the wage and role are sensible. Say "accepted" to fair offers, "counter" when the offer is a little low, and "rejected" only when it is clearly too low.`;
  return`DIFFICULTY: STRICT. ${c.name} is a club outside Malaysia. Be realistic and fairly strict: a move to the Malaysia Super League must make sense for the club and the player.`}
function buildPrompt(c,p,t){const r=record(played()),sell=effList().filter(([k])=>k.id===c.id).map(x=>x[1]),same=sell.filter(x=>x.pos===p.pos).length,prev=offersFor(p.key).filter(o=>o.status!=='withdrawn');
  return`You are the transfer agent in a football club management app set in the Malaysia Super League, 2026-27 season. A club has made an offer for a player. Take a deep, careful look from BOTH sides — the selling club's board and the player (with his agent) — then decide whether the deal can happen. Follow the DIFFICULTY guide below. Players want a sensible role, wage, contract and project. A deal is "accepted" only if BOTH the club and the player would say yes. Use "counter" when the deal is close and give the terms that would be agreed. Use "rejected" when it is not close or one side refuses outright. Use your own knowledge of the clubs and player if you have it, but do not invent facts; if you are unsure, reason from the data below.

BUYING CLUB: ${team().name}, ${team().fan?'a team run by a fan of a Kedah club, competing in the same league world':'a club based in Kedah, Malaysia, building its squad in the Super League'}.  ${squadContext(p.pos)}

${negGuide(c)}

${c.free?'SELLING CLUB: none (free agent).':`SELLING CLUB: ${c.name}. Their listed squad has ${sell.length} players, ${same} of them in this player's position.`}

PLAYER: ${p.name}. Position: ${p.detail||POSN[p.pos]}. Nationality: ${NATN[p.nat]||p.nat||'not listed'}. Age: ${p.age??'not listed'}. Shirt number at his club: ${p.num??'not listed'} (low numbers often belong to first-choice players).
Previous offers from ${team().name} for him this season: ${prev.length?prev.map(o=>`${o.terms.type}, fee ${o.terms.fee}, wage ${o.terms.wage}/month, ${o.terms.years} yr, ${o.status}`).join('; '):'none'}. Repeated low offers annoy clubs. After ${MAXTRY} rejections talks end for the season (this is offer ${prev.filter(o=>o.status==='rejected').length+1}).

OFFER (Malaysian ringgit): ${t.type==='loan'?`Loan until the end of the season, loan fee RM ${t.fee}`:`Permanent transfer, fee RM ${t.fee}`}. Wage RM ${t.wage} per month. Contract ${t.years} year(s). Promised role: ${t.role}.${t.msg?` Message from the manager to the player: "${t.msg.slice(0,500)}"`:''}

Reply with ONLY a JSON object, no other text:
{"verdict":"accepted"|"counter"|"rejected","summary":"one sentence","club_view":"2-3 sentences from the selling club's side","player_view":"2-3 sentences from the player's side","key_factors":["3 to 5 short points"],"counter_offer":{"fee":number,"wage":number,"years":number} or null}
counter_offer is required when verdict is "counter" and null otherwise. Fees and wages are whole ringgit amounts.`}
function recPrompt(c,p,type){const r=record(played()),prev=offersFor(p.key).filter(o=>o.status!=='withdrawn');
  return`You advise the manager of ${team().name}, ${team().fan?'a fan-run team':'a club based in Kedah, Malaysia'}, in the Malaysia Super League 2026-27 season. Suggest a REALISTIC transfer offer for this player that has a fair chance of being accepted by both his club and the player, without overpaying. Use your own knowledge of the player, his club and typical fees and wages for players like him if you have it; otherwise reason from the data. All amounts in Malaysian ringgit; wage is per month.

Our club: ${squadContext(p.pos)}
Player: ${p.name}, ${p.detail||POSN[p.pos]}, nationality ${NATN[p.nat]||p.nat||'not listed'}, age ${p.age??'not listed'}, shirt number ${p.num??'not listed'} at ${c.name}.
Previous offers this season: ${prev.length?prev.map(o=>`${o.terms.type} fee ${o.terms.fee}, wage ${o.terms.wage}, ${o.terms.years} yr: ${o.status}`).join('; '):'none'}.
The manager wants a ${type==='loan'?'LOAN until the end of the season, so suggest a loan fee':'PERMANENT transfer, so suggest a transfer fee'}. Keep that deal type. ${c.free?'He is a free agent with no club, so the fee is an optional signing-on bonus and can be 0. Free agents are easy to sign: suggest a fair wage, not an inflated one.':`The player is under contract at ${c.name}, so the fee must be a realistic positive amount the club would accept, never 0.${isTopClub(c)?' This is one of the two biggest clubs in Malaysia, so expect to pay well above market value.':!c.intl?' This is an ordinary Super League club, so a fee close to market value usually works.':''}`}

Reply with ONLY a JSON object:
{"type":"${type==="loan"?"loan":"perm"}","fee":number (${c.free?"signing-on bonus in ringgit, 0 or more":`the ${type==="loan"?"loan":"transfer"} fee in ringgit, greater than 0`}),"wage":number,"years":1-5,"role":"Key player"|"First-team player"|"Rotation player"|"Squad player"|"Prospect for the future","message":"one or two persuasive sentences from the manager to the player","reasoning":"two sentences on why these terms are realistic","chance":"high"|"medium"|"low"}`}
function offerForm(key,slot,pre){if(!canOffer()){if(fanMode())payModal();else toast('Not allowed');return}const f=findKey(key);if(!f)return;const[c,p]=f;
  if(inSquad(p)){toast('He is already in the squad');return}if(sqFullT(team())){toast(admin()?`The squad has ${PRO_MAX} pro players, the maximum.`:`The squad is full (${SQUAD_MAX} players).`);return}{const q=qErr(p,0);if(q){toast(q);return}}
  const rej=offersFor(key).filter(o=>o.status==='rejected').length,last=offersFor(key).slice(-1)[0];
  if(rej>=MAXTRY){openModal(p.name,`<p>${esc(c.name)} and ${esc(p.name)} have rejected ${MAXTRY} offers this season. Talks are over until next season.</p>${offerHistory(key)}<div class="row"><button class="btn" data-close>Close</button></div>`,'Transfer',c.c1);return}
  const t=last&&last.status!=='completed'?last.counter?{...last.terms,...last.counter}:last.terms:{type:'perm',fee:c.free?0:(pre?Math.round(+pre)||'':''),wage:'',years:2,role:'First-team player',msg:''};
  openModal(`Offer for ${p.name}`,`<p class="mute small">${esc(p.detail||POSN[p.pos])} · ${esc(c.name)} · age ${p.age??'?'}. The transfer agent will review the offer from both sides before anything happens.${rej?` ${MAXTRY-rej} attempt${MAXTRY-rej>1?'s':''} left this season.`:''}</p>
  ${admin()?'':`<p class="budline">Your budget left: <b>${rm(Math.max(0,budgetLeft()))}</b> of ${rm(myBudget())}</p>`}<div class="recbox">${!admin()&&!isTop()?'<button type="button" class="btn" data-paywall>★ Suggest a realistic offer · members</button>':''}<button type="button" class="btn" id="o_rec" ${!admin()&&!isTop()?'hidden':''}>Suggest a realistic offer</button><div id="o_recout" class="mute small"></div></div>
  <form id="of" class="frm"><div class="fld full"${c.free?' hidden':''}><span>Deal type</span><div class="seg"><button type="button" data-otype="perm" class="${t.type!=='loan'?'on':''}">Permanent</button><button type="button" data-otype="loan" class="${t.type==='loan'?'on':''}">Loan (rest of season)</button></div></div>
  <label class="fld"><span id="o_feel">${c.free?'Signing-on bonus (optional)':t.type==='loan'?'Loan fee':'Transfer fee'} (RM)</span><input id="o_fee" type="number" min="0" step="1000" inputmode="numeric" value="${esc(t.fee)}" ${c.free?'':'required'}></label>
  <label class="fld"><span>Wage (RM per month)</span><input id="o_wage" type="number" min="0" step="500" inputmode="numeric" value="${esc(t.wage)}" required></label>
  <label class="fld"><span>Contract (years)</span><select id="o_years">${[1,2,3,4,5].map(y=>`<option ${+t.years===y?'selected':''}>${y}</option>`).join('')}</select></label>
  <label class="fld"><span>Promised role</span><select id="o_role">${['Key player','First-team player','Rotation player','Squad player','Prospect for the future'].map(r=>`<option ${t.role===r?'selected':''}>${r}</option>`).join('')}</select></label>
  <label class="fld full"><span>Message to the player (optional)</span><textarea id="o_msg" maxlength="500" rows="3" placeholder="Why should he join us?">${esc(t.msg||'')}</textarea></label>
  <div class="row full"><button class="btn pri" type="submit" id="o_go">Send offer</button><button class="btn" type="button" data-close>Cancel</button></div><p class="err full" id="oerr"></p></form>
  <div id="o_out"></div>${offerHistory(key)}`,'Transfer',c.c1);
  const fm=$('of');let type=t.type==='loan'?'loan':'perm';
  fm.onclick=e=>{const b=e.target.closest('[data-otype]');if(!b)return;type=b.dataset.otype;fm.querySelectorAll('[data-otype]').forEach(x=>x.classList.toggle('on',x===b));$('o_feel').textContent=(type==='loan'?'Loan fee':'Transfer fee')+' (RM)'};
  $('o_rec').onclick=async()=>{if(!admin()&&!isTop()){payModal();return}const bt=$('o_rec');bt.disabled=true;$('o_recout').innerHTML='<span class="spin sm"></span> The agent is working out a realistic offer…';
    try{const r=SAMPLE?await SAMPLE.json(recPrompt(c,p,type),{modelTier:'complex',cache:false}):(await new Promise(z=>setTimeout(z,700)),rbSuggest(c,p,type));
      const tp=type;fm.querySelectorAll('[data-otype]').forEach(x=>x.classList.toggle('on',x.dataset.otype===tp));$('o_feel').textContent=(tp==='loan'?'Loan fee':'Transfer fee')+' (RM)';
      const fee=Math.max(0,Math.round(+r.fee||0));$('o_fee').value=fee||'';$('o_wage').value=Math.max(0,Math.round(+r.wage||0));const y=Math.min(5,Math.max(1,Math.round(+r.years||2)));$('o_years').value=String(y);
      const roles=[...$('o_role').options].map(o=>o.value);if(roles.includes(r.role))$('o_role').value=r.role;if(r.message&&!$('o_msg').value)$('o_msg').value=String(r.message).slice(0,500);
      $('o_recout').innerHTML=`<div class="sugg"><div><small>${c.free?'Signing-on bonus':tp==='loan'?'Loan fee':'Transfer fee'}</small><b>${fee?rm(fee):c.free?'None needed':'Not given'}</b></div><div><small>Wage per month</small><b>${rm(Math.round(+r.wage||0))}</b></div><div><small>Contract</small><b>${y} year${y>1?'s':''}</b></div></div>${fee||c.free?'':'<span class="err">The agent gave no fee. Tap Suggest again or enter one yourself.</span><br>'}${esc(String(r.reasoning||'').slice(0,400))}${r.chance?` <span class="vd ${r.chance==='high'?'ok':r.chance==='low'?'bad':'warn'}">Chance: ${esc(String(r.chance))}</span>`:''}<br>Check the terms below, change anything you like, then send.`}
    catch(err){$('o_recout').textContent=err&&err.code==='not_granted'?'Allow this app to use Claude to get suggestions.':'Could not get a suggestion right now. Try again.'}
    finally{bt.disabled=false}};
  fm.onsubmit=async e=>{e.preventDefault();const terms={type,fee:Math.max(0,Math.round(+$('o_fee').value||0)),wage:Math.max(0,Math.round(+$('o_wage').value||0)),years:+$('o_years').value,role:$('o_role').value,msg:$('o_msg').value.trim()};
    if(!terms.wage){$('oerr').textContent='Enter the monthly wage you are offering.';return}
    if(!admin()&&terms.fee>budgetLeft()){$('oerr').textContent=`This fee is more than your budget left (${rm(Math.max(0,budgetLeft()))}). Lower the fee or release a player to free up budget.`;return}
        $('oerr').textContent='';const go=$('o_go');go.disabled=true;fm.querySelectorAll('input,select,textarea,button').forEach(x=>x.disabled=true);
    $('o_out').innerHTML='<div class="agent"><span class="spin"></span><div><b>Transfer agent is reviewing the offer…</b><small class="mute">Talking to the club and the player. This can take up to a minute.</small></div></div>';
    let res;try{if(!SAMPLE){await new Promise(z=>setTimeout(z,1400));res=rbVerdict(c,p,terms)}else{offerCtl=new AbortController();res=await SAMPLE.json(buildPrompt(c,p,terms),{modelTier:'complex',cache:false,signal:offerCtl.signal})}}
    catch(err){const m={not_granted:'You need to allow this app to use Claude to run the transfer agent.',rate_limited:'Too many requests right now. Try again in a little while.',refused:'The agent could not review this offer. Try changing the message.',invalid_json:'The agent gave an unclear answer. Try sending the offer again.',cancelled:'Offer cancelled.'}[err&&err.code]||'The transfer agent could not be reached. Try again.';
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
function addMsl(key){if(!admin()&&!fanMode())return;if(needAcct()){acctPrompt();return}const f=findKey(key);if(!f)return;const[c,p]=f;if(!c.free||!admin()){offerForm(key);return}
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
  if(d.offer){offerForm(d.offer,undefined,d.ofee);return}
  if(d.complete){completeTransfer(d.complete);return}
  if(d.st&&canEditL()){slotModal(SM.i,d.st,'');return}
  if(d.put&&canEditL()){placeAt(SM.i,d.put);saveTeam();closeModal();render();return}
  if(d.empty!==undefined&&canEditL()){LT().xi[SM.i]=null;saveTeam();closeModal();render();return}
  if(d.putmsl&&!admin()&&fanMode()){if(needAcct()){acctPrompt();return}const f=findKey(d.putmsl);if(!f)return;const[c,p]=f;{offerForm(d.putmsl,SM.i);return}if(F.squad.length>=SQUAD_MAX){toast('Your team is full.');return}{const q=qErr(p);if(q){toast(q);return}}const id=uid('p');F.squad.push({id,...fromList(c,p)});placeAt(SM.i,id);saveFan();closeModal();render();toast(`${p.name} signed and plays ${slots()[SM.i][0]}`);return}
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

for(const [k,t,s] of [['myteam','My team','Your own squad'],['fclub','Club Info','Your team\'s name and logo'],['lineup','My line-up','Your starting XI']]){const f=VIEWS[k];VIEWS[k]=function(){return needAcct()?lockedView(t,s):f.call(this)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-memtab]');if(!b)return;e.stopPropagation();memTab=b.dataset.memtab;memDetail=null;render()},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-slrm]');if(!b)return;e.stopPropagation();F.shortlist=(F.shortlist||[]).filter(x=>x.k!==b.dataset.slrm);saveFan();render()},true);
/* ---------- Scout report (Football Manager style, one short quick call per player, cached 14 days) ---------- */
const SCK='kc-scout-v1';let SCOUT=null;
function scoutStore(){if(!SCOUT){try{SCOUT=JSON.parse(localStorage.getItem(SCK)||'{}')}catch(e){SCOUT={}}}return SCOUT}
function scoutCached(k){const r=scoutStore()[k];return r&&Date.now()-r.at<14*864e5?r.r:null}
function scoutSave(k,r){const S=scoutStore();S[k]={r,at:Date.now()};const ks=Object.keys(S);if(ks.length>150)ks.sort((a,b)=>S[a].at-S[b].at).slice(0,ks.length-150).forEach(x=>delete S[x]);try{localStorage.setItem(SCK,JSON.stringify(S))}catch(e){}}
const scStars=n=>{n=Math.max(0,Math.min(5,Math.round((+n||0)*2)/2));return`<span class="scst" aria-label="${n} out of 5 stars">${[1,2,3,4,5].map(i=>`<i class="${n>=i?'f':n>=i-.5?'h':''}"></i>`).join('')}</span>`};
function scoutHTML(r){const rec=['Sign','Consider','Avoid'].includes(r.rec)?r.rec:'Consider',L=a=>(Array.isArray(a)?a:[]).slice(0,3).map(x=>`<li>${esc(String(x).slice(0,90))}</li>`).join('');
  return`<div class="scout"><div class="schd"><b>Scout report</b><span class="screc ${rec.toLowerCase()}">${rec}</span></div>
  <div class="scab"><div><small>Current ability</small>${scStars(r.cur)}</div><div><small>Potential</small>${scStars(r.pot)}</div></div>
  ${L(r.str)?`<div class="scl good"><small>Strengths</small><ul>${L(r.str)}</ul></div>`:''}${L(r.weak)?`<div class="scl bad"><small>Weaknesses</small><ul>${L(r.weak)}</ul></div>`:''}
  ${r.fit?`<p class="scp"><small>Fit for your team</small>${esc(String(r.fit).slice(0,200))}</p>`:''}${r.fee?`<p class="scp"><small>Expected cost</small>${esc(String(r.fee).slice(0,60))}</p>`:''}</div>`}
async function scoutRun(k,btn){const f=findKey(k);if(!f)return;const[c,p]=f,out=$('scout_out');if(!out)return;
  const cached=scoutCached(k);if(cached){out.innerHTML=scoutHTML(cached);return}
  if(!SAMPLE){btn.disabled=true;out.innerHTML='<div class="agent"><span class="spin"></span><div><b>Your scout is watching him…</b></div></div>';setTimeout(()=>{const r=rbScout(c,p);scoutSave(k,r);const o=$('scout_out');if(o)o.innerHTML=scoutHTML(r);btn.disabled=false},900);return}
  btn.disabled=true;out.innerHTML='<div class="agent"><span class="spin"></span><div><b>Your scout is watching him…</b></div></div>';
  const T=team(),same=T.players.filter(x=>x.pos===p.pos).length,club=c.free?'free agent (no club)':c.name+(isTopClub(c)?' (top Malaysian club)':c.intl?' (foreign club)':'');
  const prompt=`Football Manager style scout report. Malaysia Super League 2026-27. Our team ${T.name} has ${same} ${POSN[p.pos]||p.pos}s.
Player: ${p.name}, ${p.detail||POSN[p.pos]||p.pos}, age ${p.age??'?'}, ${NATN[p.nat]||p.nat||'?'}, ${club}${p.value?', value '+valTxt(p.value):''}.
Use real knowledge only if sure; otherwise judge from the data. No made-up stats. Ratings are for this league level.
JSON only, each text under 12 words: {"cur":0-5 (halves ok),"pot":0-5,"str":[2-3 strengths],"weak":[1-3 weaknesses],"fit":"fit for our squad","rec":"Sign"|"Consider"|"Avoid","fee":"cost range in RM"}`;
  try{const r=await SAMPLE.json(prompt,{modelTier:'quick'});if(!r||typeof r!=='object')throw 0;scoutSave(k,r);const o=$('scout_out');if(o)o.innerHTML=scoutHTML(r)}
  catch(e){const o=$('scout_out');if(o)o.innerHTML=`<p class="err">${e&&e.code==='not_granted'?'Allow this app to use Claude to get scout reports.':'The scout could not report right now. Try again.'}</p>`}
  finally{btn.disabled=false}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-scout]');if(!b)return;e.stopPropagation();if(fanMode()&&!isTop()){payModal();return}scoutRun(b.dataset.scout,b)},true);
/* ---------- Move club data between the Claude app and the website (admin, copy and paste) ---------- */
function syncOut(){const x=clone(D);delete x.adminIds;const txt='KFCDATA1:'+JSON.stringify(x);
  const show=()=>openModal('Copy club data',`<p class="mute">Copy all of this text, then open Club Info on the other version and tap Paste club data.</p><textarea id="sy_out" rows="8" style="width:100%;font-size:12px" readonly>${esc(txt)}</textarea><div class="row"><button class="btn pri" data-close>Done</button></div>`,'Admin');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(()=>toast('Club data copied. Now paste it into Club Info on the other version.'),()=>{show();const t=$('sy_out');if(t){t.focus();t.select()}});else{show();const t=$('sy_out');if(t){t.focus();t.select()}}}
function syncIn(){openModal('Paste club data',`<p class="mute">Paste the text you copied from the other version. It will replace this version's club name, logo, squad, line-up, fixtures, news and club vote.</p><textarea id="sy_in" rows="8" style="width:100%;font-size:12px" placeholder="KFCDATA1:…"></textarea><p class="err" id="sy_err"></p><div class="row"><button class="btn pri" id="sy_go">Replace club data</button><button class="btn" data-close>Cancel</button></div>`,'Admin');
  $('sy_go').onclick=()=>{const t=($('sy_in').value||'').trim();if(!t.startsWith('KFCDATA1:')){$('sy_err').textContent='That is not club data. Copy it again with "Copy club data".';return}
    let x;try{x=JSON.parse(t.slice(9))}catch(e){$('sy_err').textContent='The text is incomplete. Copy all of it and try again.';return}
    if(!x||typeof x!=='object'||!x.name){$('sy_err').textContent='The text is incomplete. Copy all of it and try again.';return}
    const keep=D.adminIds||[];D={...x,adminIds:keep};D.players=D.players||[];D.fixtures=D.fixtures||[];D.xi=D.xi||Array(11).fill(null);persist();closeModal();render();toast('Club data replaced.')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-syncout],[data-syncin]');if(!b||!admin())return;e.stopPropagation();b.dataset.syncout!==undefined?syncOut():syncIn()},true);
/* ---------- Stripe online payment (website only: the Stripe webhook updates the website's database) ---------- */
const STRIPE_LINK0='https://buy.stripe.com/test_fZudR99jl8WD5c6emn6g803',STRIPE_OLD=['https://buy.stripe.com/test_bJedR99jl4GnbAufqr6g800','https://buy.stripe.com/test_5kQ9AT2UXdcTgUO5PR6g801','https://buy.stripe.com/test_5kQcN5eDF6Ov7ke4LN6g802'],STRIPE_LINKY='https://buy.stripe.com/test_7sY4gzfHJa0HeMGdij6g804',stripeLink=pl=>pl==='y'?(PAY.stripeY&&!STRIPE_OLD.includes(PAY.stripeY)?PAY.stripeY:STRIPE_LINKY):(PAY.stripe&&!STRIPE_OLD.includes(PAY.stripe)?PAY.stripe:STRIPE_LINK0);
const payPriceY=()=>'RM '+(+PAY.priceY||100).toFixed(2),saveY=()=>Math.max(0,Math.round(((+PAY.price||0)*12-(+PAY.priceY||100))*100)/100);
const planBtns=(cls)=>`<button class="btn pri ${cls}" data-stripepay="m">${payPrice()} · 1 month</button>${stripeLink('y')?`<button class="btn pri ${cls} jn-y" data-stripepay="y">${payPriceY()} · 12 months</button>`:''}`;
const stripeOK=()=>!!(stripeLink()&&typeof KC_WEB!=='undefined'&&KC_WEB&&myId);
document.addEventListener('click',e=>{const b=e.target.closest('[data-stripepay]');if(!b)return;e.stopPropagation();if(!stripeOK())return;
  const u=new URL(stripeLink(b.dataset.stripepay||'m'));u.searchParams.set('client_reference_id',String(myId).replace(/[^A-Za-z0-9_-]/g,''));location.href=u.toString()},true);
(()=>{try{const q=new URLSearchParams(location.search);if(q.get('go')==='join'){page='join';history.replaceState(null,'',location.pathname)}if(q.get('paid')==='1'){setTimeout(()=>toast('Payment received. Your membership turns on within a minute.'),1200);history.replaceState(null,'',location.pathname)}}catch(e){}})();
/* ---------- Join now page ---------- */
const isWeb=()=>typeof KC_WEB!=='undefined'&&!!KC_WEB;
VIEWS.join=function(){const top=isTop(),u=myUntil(),signed=!!myId,club=us();
  const cta=top?`<p class="jn-ok">You're a member${u?` until <b>${fmtD(u,{day:'numeric',month:'short',year:'numeric'})}</b>`:''}. Thank you!</p><button class="btn pri jn-btn" data-go="myteam">Go to My team</button>`
    :isWeb()&&!signed?`<button class="btn pri jn-btn" data-kcmode="up">Create free account</button><button class="btn jn-btn2" data-kcmode="in">I already have an account · Log in</button>`
    :stripeOK()?`${planBtns('jn-btn')}`
    :isWeb()?`<p class="mute">Online payment is being set up. Please check back soon.</p>`:`<a class="btn pri jn-btn" href="https://kdhfc.my/?go=join" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Get membership on kdhfc.my</a>`;
  return`<div class="jn-hero"><div class="jn-badge">${badge(club,88)}</div><span class="jn-kick">KDH FC · Fan manager game</span><h1>${isWeb()&&!signed?'Play free':'Go ★ Member'}</h1><p>${isWeb()&&!signed?'Build your own team of real Malaysia Super League players. Free to play. Members get extras.':'The game stays free. Membership unlocks extras and keeps KDH FC running.'}</p>
  <div class="jn-price"><b>${payPrice()}</b><span>a month</span></div>${(+PAY.priceY||0)>0?`<p class="jn-alt">or <b>${payPriceY()}</b> for 12 months${saveY()>0?` · save RM ${saveY().toFixed(2)}`:''}</p>`:''}<div class="jn-cta">${cta}</div></div>
  <div class="jn-body"><h2>Free for everyone</h2><ul class="pben" style="padding-left:22px;margin:0 0 8px">${FREE.map(x=>`<li>${x}</li>`).join('')}</ul>
  <h2>★ Member extras</h2><div class="jn-grid">${PERKS.map(([i,t,d])=>`<div class="jn-card"><span class="jn-ic">${ico(i)}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div>
  <h2>How it works</h2><ol class="jn-steps"><li><b>Create a free account</b><span>Sign up on kdhfc.my in a few seconds and start playing.</span></li><li><b>Upgrade when you want</b><span>Pay ${payPrice()} by card, FPX online banking or e-wallet. Extras turn on automatically.</span></li><li><b>Cancel any time</b><span>Each payment is one-off. Nothing renews unless you pay again.</span></li></ol>
  ${top?'':`<div class="jn-cta jn-end">${cta}</div>`}</div>`};
/* ---------- legal: disclaimer, terms, privacy, removal ---------- */
let legalTab='about';
const contactMail=()=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(PAY.contact||'')?PAY.contact:'';
const DISC='KDH FC is an unofficial fan game. It is not affiliated with, endorsed by or connected to the Malaysian Football League (MFL), the Football Association of Malaysia (FAM), Kedah Darul Aman FC or any other club or player.';
function mailLink(subj,label){const m=contactMail();return m?`<a class="btn pri" href="mailto:${esc(m)}?subject=${encodeURIComponent(subj)}">${label}</a>`:`<p class="mute" style="margin:0">${admin()?'<b>Admin:</b> add a contact email under Members → Membership settings so visitors can reach you.':'Message us on the Community page.'}</p>`}
VIEWS.legal=function(){const T=[['about','Disclaimer'],['remove','Removal request'],['terms','Terms'],['privacy','Privacy']],upd='15 December 2026',m=contactMail();
  const tabs=`<div class="seg" style="flex-wrap:wrap">${T.map(([k,l])=>`<button data-legal="${k}" class="${legalTab===k?'on':''}">${l}</button>`).join('')}</div>`;
  const P=x=>`<div class="pad legal">${x}</div>`;let body='';
  if(legalTab==='about')body=card('Unofficial fan game',P(`<p>${DISC}</p><p>Player names, clubs, positions and match results are public facts used to describe the real league. Club names are used only to identify the real teams.</p><p>Player ratings, transfer prices and scout reports are made by KDH FC's own game engine. They are not real valuations and not the opinion of any club, player or data company.</p><p>We do not use photos of players or official club badges.</p>`));
  if(legalTab==='remove')body=card('Ask us to remove something',P(`<p>If you are a player, a club, a league or act for one, and you want your name, details or anything else taken out of KDH FC, tell us. We will act on it within 7 days and reply to you.</p><p>Please include who you are, what you want removed, and how we can confirm you represent that person or club.</p>${mailLink('KDH FC removal request','Email a removal request')}`));
  if(legalTab==='terms')body=card('Terms of use',P(`<p class="mute">Last updated ${upd}</p><ol>
<li><b>The game.</b> ${DISC} Playing is free.</li>
<li><b>Your account.</b> Keep your password safe. One account per person. We may suspend accounts that cheat, abuse others or misuse the site.</li>
<li><b>Membership.</b> Membership is optional and gives extras only (scout reports, offer helper, Auto pick, custom logo, club votes, member badge). Each payment covers the period shown when you pay and does not renew automatically. Payments are handled by Stripe.</li>
<li><b>Refunds.</b> If something goes wrong with a payment, contact us within 14 days and we will sort it out fairly.</li>
<li><b>No prizes or betting.</b> KDH FC has no paid entry and no cash prizes. Nothing on the site is betting or gambling.</li>
<li><b>Your content.</b> Club names, logos and posts you add must be your own and must not break anyone's rights or be offensive. We may remove anything that does.</li>
<li><b>Game data.</b> Ratings, prices and reports are for fun and may be wrong. Real squads are updated by hand and may be out of date.</li>
<li><b>Changes.</b> We may change the game, prices or these terms. We will post changes on this page.</li>
<li><b>Law.</b> These terms follow the laws of Malaysia.</li></ol>${m?`<p>Questions: <a href="mailto:${esc(m)}">${esc(m)}</a></p>`:''}`));
  if(legalTab==='privacy')body=card('Privacy policy',P(`<p class="mute">Last updated ${upd}</p><p>We follow Malaysia's Personal Data Protection Act 2010 (PDPA).</p><ul>
<li><b>What we keep:</b> your email or username, display name, your team (name, colours, logo, squad, line-up), your votes and posts, and your membership dates.</li>
<li><b>Payments:</b> Stripe handles card, FPX and e-wallet details. We never see or store them. We only receive the payment amount and confirmation.</li>
<li><b>Where it is stored:</b> with our database provider, Supabase.</li>
<li><b>Why:</b> to run your account, show your team, count the leaderboard and turn on membership extras.</li>
<li><b>Sharing:</b> we do not sell your data. Other fans can see your team name, logo and picks.</li>
<li><b>Your rights:</b> you can ask to see, correct or delete your data at any time.</li></ul>${mailLink('KDH FC privacy request','Email a privacy request')}`));
  return head('About & legal','Disclaimer, terms and privacy',tabs)+`<div class="grid">${body}</div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-legal]');if(!b)return;e.stopPropagation();e.preventDefault();try{if($('modal').classList.contains('open'))closeModal()}catch(x){}legalTab=b.dataset.legal;if(page!=='legal'){page='legal';try{nvClose()}catch(x){}}render();window.scrollTo&&window.scrollTo(0,0)},true);
const legalFoot=()=>`<footer class="lgft"><p>${DISC}</p><p><button data-legal="about">Disclaimer</button> · <button data-legal="remove">Removal request</button> · <button data-legal="terms">Terms</button> · <button data-legal="privacy">Privacy</button></p></footer>`;
/* ---------- boot: shared online data when available ---------- */
function goLocal(why){mode='local';note=why||'';canAdmin=true;try{const j=localStorage.getItem(KEY);D=j?JSON.parse(j):null}catch(e){D=null}render()}
render();
(async()=>{const cl=window.claude;if(!cl||!cl.use){goLocal('the online database is not set up for this website yet');return}
  loadTimer=setTimeout(()=>{if(mode==='loading'){note='Still trying to reach the shared club records…';render()}},10000);
  try{[db,usr]=await Promise.all([cl.use('db'),cl.use('user')])}catch(e){db=null}
  try{SAMPLE=await cl.use('sample')}catch(e){SAMPLE=null}
  if(!db){clearTimeout(loadTimer);goLocal('sign in to Claude to see the shared club records');return}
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

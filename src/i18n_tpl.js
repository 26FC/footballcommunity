/* ---------- Bahasa Melayu: dictionary + pattern translation over the rendered page ---------- */
const I18N_MS=__DICT__;
const I18N_MON={Jan:'Jan',Feb:'Feb',Mar:'Mac',Apr:'Apr',May:'Mei',Jun:'Jun',Jul:'Jul',Aug:'Ogo',Sep:'Sep',Oct:'Okt',Nov:'Nov',Dec:'Dis',January:'Januari',February:'Februari',March:'Mac',April:'April',June:'Jun',July:'Julai',August:'Ogos',September:'September',October:'Oktober',November:'November',December:'Disember',Mon:'Isn',Tue:'Sel',Wed:'Rab',Thu:'Kha',Fri:'Jum',Sat:'Sab',Sun:'Ahd'};
let LANG=(()=>{try{return localStorage.getItem('kdh-lang')||'en'}catch(e){return'en'}})();
const lt=s=>I18N_MS[s]||s;
const I18N_RX=[
 [/^(.+) presented by$/,(m,a)=>`${lt(a)} dibawakan oleh`],
 [/^(Top banner|Bottom banner|In-page banner|Menu sponsor|Page sponsor) · (.+)$/,(m,a,b)=>`${lt(a)} · ${lt(b)}`],
 [/^(\d+) days? left$/,(m,a)=>`${a} hari lagi`],
 [/^\((\d+) days from today\)\.?$/,(m,a)=>`(${a} hari dari hari ini).`],
 [/^(\d+) goals? · (\d+) apps?$/,(m,a,b)=>`${a} gol · ${b} penampilan`],
 [/^(\d+) of (\d+) criteria met$/,(m,a,b)=>`${a} daripada ${b} kriteria dipenuhi`],
 [/^(\d+)\/(\d+) met$/,(m,a,b)=>`${a}/${b} dipenuhi`],
 [/^Must-have \(A\) criteria: (\d+) of (\d+) met(.*)$/,(m,a,b,c)=>`Kriteria wajib (A): ${a} daripada ${b} dipenuhi${c.replace(/(\d+) in progress/,'$1 dalam proses')}`],
 [/^([A-Z]\.\d+) · AFC grade (.)$/,(m,a,b)=>`${a} · Gred AFC ${b}`],
 [/^([A-Z]\.\d+) · must be full-time$/,(m,a)=>`${a} · mesti sepenuh masa`],
 [/^Needs: (.+)$/,(m,a)=>`Keperluan: ${lt(a)}`],
 [/^Page (\d+) of (\d+) · (.+) of (\d+)$/,(m,a,b,c,d)=>`Halaman ${a} daripada ${b} · ${c} daripada ${d}`],
 [/^(\d+) players( ·)?$/,(m,a,b)=>`${a} pemain${b||''}`],
 [/^(\d+) criteria$/,(m,a)=>`${a} kriteria`],
 [/^Squad \((\d+\/\d+)\)$/,(m,a)=>`Skuad (${a})`],
 [/^Remove (.+) from squad$/,(m,a)=>`Keluarkan ${a} dari skuad`],
 [/^Offer for (.+)$/,(m,a)=>`Tawaran untuk ${a}`],
 [/^(\d+) members · (\d+) paying members$/,(m,a,b)=>`${a} ahli · ${b} ahli berbayar`],
 [/^The 50 players picked most by fans · (\d+) fan teams?$/,(m,a)=>`50 pemain paling banyak dipilih peminat · ${a} pasukan peminat`],
 [/^([\d-]+) · tap a position to choose who plays$/,(m,a)=>`${a} · ketik posisi untuk memilih pemain`],
 [/^(\d+\/\d+) pro · (\d+\/\d+) amateur call-ups$/,(m,a,b)=>`${a} pro · ${b} panggilan amatur`],
 [/^Main squad: (\d+\/\d+) pro · (\d+\/\d+) amateur\. Tap Call up to bring an amateur player into the main squad\.$/,(m,a,b)=>`Skuad utama: ${a} pro · ${b} amatur. Ketik Panggil untuk membawa pemain amatur ke skuad utama.`],
 [/^Call up up to 10 amateur players from Community → Players\.$/,()=>'Panggil sehingga 10 pemain amatur dari Komuniti → Pemain.'],
 [/^Community call-ups \((.+)\)$/,(m,a)=>`Panggilan komuniti (${a})`],
 [/^(Malaysian players|Foreign players|Fans' squad|Squad|Players|Clubs|Members) \((.+)\)$/,(m,a,b)=>`${a==="Fans' squad"?'Skuad peminat':lt(a)} (${b})`],
 [/^You're now a community player as (.+)\. Tap My player profile to change your name or position\.$/,(m,a)=>`Anda kini pemain komuniti sebagai ${a}. Ketik Profil pemain saya untuk menukar nama atau posisi.`],
 [/^You will appear in the community Players list as$/,()=>'Anda akan dipaparkan dalam senarai Pemain komuniti sebagai'],
 [/^(.+) · age (\d+)\. The transfer agent will review the offer from both sides before anything happens\.$/,(m,a,b)=>`${a} · umur ${b}. Ejen pemindahan akan menilai tawaran dari kedua-dua pihak sebelum apa-apa berlaku.`],
 [/^of (RM [\d,]+)$/,(m,a)=>`daripada ${a}`],
 [/^Super League · (.+)$/,(m,a)=>`Liga Super · ${i18nDate(a)}`],
 [/^Pay (RM [\d.,]+) by card, FPX online banking or e-wallet\. Extras turn on automatically\.$/,(m,a)=>`Bayar ${a} dengan kad, perbankan dalam talian FPX atau e-dompet. Ciri tambahan diaktifkan secara automatik.`],
 [/^The notice of intent \(11 Sep\), the application \(17 Sep\) and the fee \(24 Sep\) were not submitted(.*)$/,(m,a)=>`Notis hasrat (11 Sep), permohonan (17 Sep) dan yuran (24 Sep) tidak dihantar${a.replace(/, and (\d+) document deadlines? (?:have|has) also passed/,', dan $1 tarikh akhir dokumen juga telah berlalu')}`],
 [/^for 12 months · save (RM [\d.,]+)$/,(m,a)=>`untuk 12 bulan · jimat ${a}`],
 [/^(.+) · saved on this device$/,(m,a)=>`${lt(a)} · disimpan pada peranti ini`],
 [/^Ad · (.+)$/,(m,a)=>`Iklan · ${a}`],
 [/^Your ads \((\d+)\)$/,(m,a)=>`Iklan anda (${a})`],
 [/^Showing until (.+)$/,(m,a)=>`Dipaparkan sehingga ${i18nDate(a)}`],
 [/^Ended (.+)$/,(m,a)=>`Tamat ${i18nDate(a)}`],
 [/^(Top banner|Bottom banner|In-page banner|Menu sponsor|Page sponsor) · (ad|All pages|.+)$/,(m,a,b)=>`${lt(a)} · ${b==='ad'?'iklan':lt(b)}`],
 [/^Saved$/,()=>'Disimpan'],[/^KDH FC status saved$/,()=>'Status KDH FC disimpan'],
];
function i18nDate(s){return s.replace(/\b(January|February|March|April|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g,w=>I18N_MON[w]||w).replace(/\bPM\b/,'ptg').replace(/\bAM\b/,'pg')}
function i18nStr(raw){if(LANG!=='ms'||!raw)return raw;const lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0],s=raw.trim().replace(/\s+/g,' ');if(!s)return raw;
  let r=I18N_MS[s];
  if(!r){for(const [rx,fn] of I18N_RX){const m=s.match(rx);if(m){r=fn(...m);break}}}
  if(!r&&/\d/.test(s)&&/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|June|July|August|September|October|November|December)\b/.test(s)&&s.length<40)r=i18nDate(s);
  return r?lead+r+trail:raw}
const I18N_SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT']);
function i18nNode(root){if(LANG!=='ms'||!root)return;
  if(root.nodeType===3){const p=root.parentElement;if(p&&!I18N_SKIP.has(p.tagName)&&!p.closest('[contenteditable],[data-noi18n]')){const t=i18nStr(root.nodeValue);if(t!==root.nodeValue)root.nodeValue=t}return}
  if(root.nodeType!==1)return;if(root.closest&&root.closest('[data-noi18n]'))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const list=[];while(n=w.nextNode())list.push(n);list.forEach(i18nNode);
  [root,...root.querySelectorAll('[placeholder],[title],[aria-label]')].forEach(e=>{if(!e.getAttribute)return;['placeholder','title','aria-label'].forEach(a=>{const v=e.getAttribute(a);if(v){const t=i18nStr(v);if(t!==v)e.setAttribute(a,t)}})})}
const i18nObs=new MutationObserver(ms=>{if(LANG!=='ms')return;for(const m of ms){if(m.type==='characterData')i18nNode(m.target);else m.addedNodes.forEach(i18nNode)}});
function i18nStart(){i18nObs.observe(document.body,{childList:true,subtree:true,characterData:true});document.documentElement.lang=LANG==='ms'?'ms':'en';if(LANG==='ms')i18nNode(document.body)}
function setLang(l){LANG=l;try{localStorage.setItem('kdh-lang',l)}catch(e){}document.documentElement.lang=l==='ms'?'ms':'en';try{nvClose()}catch(e){}try{closeModal()}catch(e){}render();if(l==='ms')i18nNode(document.body);toast(l==='ms'?'Bahasa Melayu dipilih':'English selected')}
const i18nPill=()=>`<div class="langsw" data-noi18n role="group" aria-label="Language / Bahasa"><button data-lang="ms" class="${LANG==='ms'?'on':''}">BM</button><button data-lang="en" class="${LANG==='en'?'on':''}">EN</button></div>`;
const _i18nRender=render;render=function(){_i18nRender.apply(this,arguments);try{const h=document.querySelector('header.top');if(h&&!h.querySelector('.langsw'))h.insertAdjacentHTML('beforeend',i18nPill())}catch(e){}};
const _i18nNv=nvOpen;nvOpen=function(){_i18nNv.apply(this,arguments);try{const p=document.querySelector('#nvdrawer .nvlist');if(p&&!document.querySelector('#nvdrawer .nvlang'))p.insertAdjacentHTML('afterend',`<div class="nvlang" data-noi18n><span>${LANG==='ms'?'Bahasa':'Language'}</span>${i18nPill()}</div>`)}catch(e){}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b)return;e.preventDefault();e.stopPropagation();if(b.dataset.lang!==LANG)setLang(b.dataset.lang)},true);
(()=>{const st=document.createElement('style');st.textContent=`.langsw{display:inline-flex;border:1px solid rgba(255,255,255,.55);border-radius:999px;overflow:hidden;background:rgba(0,0,0,.18)}.langsw button{background:none;border:0;min-height:0;padding:5px 10px;font-size:12px;font-weight:800;letter-spacing:.04em;color:#fff;cursor:pointer}.langsw button.on{background:#f1c40f;color:#1a1a1a}
header.top{position:relative}header.top>.langsw{position:absolute;right:12px;top:50%;transform:translateY(-50%);z-index:3}
.nvlang{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 20px;border-top:1px solid #e5e5e5;font-size:14px;font-weight:700;color:#1a1a1a;text-transform:uppercase;letter-spacing:.04em}.nvlang .langsw{border-color:#bbb;background:#f3f3f3}.nvlang .langsw button{color:#1a1a1a}.nvlang .langsw button.on{background:#f1c40f}`;document.head.appendChild(st)})();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',i18nStart);else i18nStart();

"use strict";
(function(){
/* ---------- утилиты ---------- */
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const el=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n;};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const GS='\u001d',clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const nf=new Intl.NumberFormat('ru-RU');
const fmtT=ts=>{const d=new Date(ts);return d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});};
const debounce=(f,ms)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>f(...a),ms);};};
function toast(msg,kind,act){const t=el('div','toast'+(kind?' '+kind:''));t.appendChild(el('s'));t.appendChild(el('span',null,esc(msg)));t.appendChild(el('span','sp'));
 let kill; if(act){const b=el('button','btn sm gh',esc(act.label));b.onclick=()=>{act.fn();kill();};t.appendChild(b);}
 $('#toasts').appendChild(t);kill=()=>{if(!t.parentNode)return;t.classList.add('out');setTimeout(()=>t.remove(),260);};setTimeout(kill,act?8200:3200);}
async function copy(txt){try{await navigator.clipboard.writeText(txt);toast('Скопировано','ok');}catch(e){const ta=el('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Скопировано','ok');}catch(_){toast('Не скопировалось','err');}ta.remove();}}
function download(name,data,mime){const b=new Blob([data],{type:mime||'application/octet-stream'}),u=URL.createObjectURL(b),a=el('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);}
/* ---------- гильош ---------- */
function rosette(R,r,k,st){let d='';for(let i=0;i<=st;i++){const t=i/st*Math.PI*2*k,x=200+(R-r)*Math.cos(t)+r*Math.cos(t*(R-r)/r),y=200+(R-r)*Math.sin(t)-r*Math.sin(t*(R-r)/r);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);}return d+'Z';}
(function(){const NS='http://www.w3.org/2000/svg',m=$('#mark'),g=document.createElementNS(NS,'g');g.setAttribute('transform','scale(0.26)');
 [[150,44,7,'#9A7BE8',.95],[128,37,9,'#A8E05F',.75],[106,30,11,'#F0B429',.6]].forEach(([R,r,k,c,o])=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',rosette(R,r,k,420));p.setAttribute('fill','none');p.setAttribute('stroke',c);p.setAttribute('stroke-width','3.4');p.setAttribute('opacity',o);g.appendChild(p);});
 m.appendChild(g);const hr=$('#rosette');
 [['#C6ADFF',170,52,9,.5],['#A8E05F',140,40,11,.4],['#F0B429',110,30,13,.35]].forEach(([c,R,r,k,o])=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',rosette(R,r,k,700));p.setAttribute('fill','none');p.setAttribute('stroke',c);p.setAttribute('stroke-width','1.1');p.setAttribute('opacity',o);hr.appendChild(p);});})();
/* ---------- звук ---------- */
const Snd=(()=>{let ctx=null,on=true;
 const ac=()=>{if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx;};
 const tone=(f,d,ty,v,dl)=>{const c=ac();if(!c||!on)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(dl||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.12,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.03);};
 return{set(v){on=v;},get(){return on;},decode(){tone(1180,.09);},good(){tone(880,.08);tone(1320,.12,'sine',.11,.07);},bad(){tone(190,.16,'sawtooth',.09);tone(140,.2,'sawtooth',.08,.09);},tick(){tone(660,.04,'triangle',.05);}};})();
/* ---------- сид ---------- */
const SEED=[
 {id:'83602304',date:'17.12.2026 00:00',supplier:'ООО "НОВЫЕ НАПИТКИ" (4705102496 / 470501001)',status:'Принято полностью',invoiceNumber:'6032',items:[
  {name:'Сидр фруктовый газированный непастеризованный полусладкий нефильтрованный неосветленный "Фруктовый 8" ж/б 0,45 л. (Tsiteli),шт (04610359543682)',unit:'шт',qtyActual:'36',price:'190.00'},
  {name:'Пивной напиток непастеризованный нефильтрованный неосветленный "Парадокс Фруктовый Эль 11" ж/б 0,45 л. (Kliavi/Клиави),шт (04610359541602)',unit:'шт',qtyActual:'24',price:'197.00'}]},
 {id:'83604060',date:'17.12.2026 00:00',supplier:'ООО "НОВЫЕ НАПИТКИ" (4705102496 / 470501001)',status:'Принято полностью',invoiceNumber:'6032',items:[
  {name:'i Сидр фруктовый газированный непастеризованный полусладкий нефильтрованный неосветленный «Фруктовый 8»,бут (0.45 л) (0300007899690000275)',unit:'бут (0.45 л)',qtyActual:'36',price:'190.00'},
  {name:'i Пивной напиток непастеризованный нефильтрованный неосветленный "Парадокс Фруктовый Эль 11",бут (0.45 л) (0300007899690000190)',unit:'бут (0.45 л)',qtyActual:'24',price:'197.00'}]},
 {id:'83716705',date:'19.12.2026 00:00',supplier:'ООО "ЛУДИНГ-СПб" (7810027596 / 782045002)',status:'Принято полностью',invoiceNumber:'4/00093784',items:[
  {name:'i Вино ординарное полусладкое красное "Саперави" ШАТО БЕЛЬБЕК,бут (0.75 л) (0100607027400000095)',unit:'бут (0.75 л)',qtyActual:'36',price:'287.24'}]},
 {id:'83737723',date:'19.12.2026 00:00',supplier:'ООО "ФЁСТ" (7816260581 / 780645001)',status:'Принято полностью',invoiceNumber:'121900037',items:[
  {name:'i Пиво светлое непастеризованное нефильтрованное неосветленное «Тхили. Джерджиан нут эль»,бут (0.5 л) (0300002986340000020)',unit:'бут (0.5 л)',qtyActual:'36',price:'219.00'}]},
 {id:'83733459',date:'19.12.2026 00:00',supplier:'ООО "ФЁСТ" (7816260581 / 780645001)',status:'Принято полностью',invoiceNumber:'121900037/1',items:[
  {name:'Пиво светлое непастеризованное нефильтрованное неосветленное «Тхили. Джерджиан нут эль» Бутылки, 12/0,5 бут.,шт. (УТ-0000005607)',unit:'шт.',qtyActual:'36',price:'219.00'}]},
 {id:'83716783',date:'18.12.2026 00:00',supplier:'АО "Л Дистрибьюшен" (7810558903 / 781001001)',status:'Принято полностью',invoiceNumber:'ЛРнК-120870',items:[
  {name:'i Вино ординарное сортовое " Мукузани " красное сухое,бут (0.75 л) (0100540025230000617)',unit:'бут (0.75 л)',qtyActual:'6',price:'580.00'},
  {name:'i Ликер крепкий "ФРУКО ШУЛЬЦ ТРИПЛ СЕК",бут (0.7 л) (0100540025230003252)',unit:'бут (0.7 л)',qtyActual:'6',price:'981.24'},
  {name:'i Настойка сладкая «ЦАРСКАЯ СЕВЕРНАЯ ЯГОДА»,бут (0.5 л) (0100540025230003513)',unit:'бут (0.5 л)',qtyActual:'6',price:'403.15'}]},
 {id:'83678127',date:'17.12.2026 00:00',supplier:'ООО "ЭКОВАЙН" (4703147438 / 781745001)',status:'Принято полностью',invoiceNumber:'111839',items:[
  {name:'Вино сортовое ординарное белое полусухое "ПАЛМБЕРГ РИСЛИНГ ТРОКЕН" ("PALMBERG RIESLING TROCKEN"), г/у 2024, 12.5%, 0.75л (260929/67/25303),бут (Ч0092612)',unit:'бут',qtyActual:'5',price:'1147.50'},
  {name:'Виски ирландский купажированный "Джемесон" 40% 1,0 ф-12 (261010/67/25362),бут (Ч0078065)',unit:'бут',qtyActual:'1',price:'2644.77'},
  {name:'Спиртной напиток на основе рома "Легендарио Ронсэ" ("Legendario Ronsse"), 32.0%, 0.7л (240712/32/21464),бут (Ч0066339)',unit:'бут',qtyActual:'1',price:'2159.85'}]},
 {id:'83761824',date:'20.12.2026 10:09',supplier:'ООО "ФРУТБОКС" (7814848177 / 781401001)',status:'Ожидает приёмки',invoiceNumber:'45031',items:[
  {name:'Апельсин, кг (1кг),кг (00-00000085)',unit:'кг',qtyActual:'2.5',price:'108.00'},
  {name:'Грибы Свежие Шампиньоны 2 Сорт, кг (1кг),кг (00-00000079)',unit:'кг',qtyActual:'3',price:'126.00'},
  {name:'Лимон, кг (1кг),кг (00-00000081)',unit:'кг',qtyActual:'1.7',price:'198.00'},
  {name:'Авокадо Хасс, (вес),кг (УТ-00002015)',unit:'кг',qtyActual:'0.95',price:'600.00'}]},
 {id:'83727800',date:'19.12.2026 12:00',supplier:'ИП Какутия Георгий Малхазович (781444264550)',status:'Принято полностью',invoiceNumber:'3491',items:[
  {name:'Сыр "Сулугуни",кг (00-00000007)',unit:'кг',qtyActual:'10',price:'470.00'},
  {name:'Сыр "Сулугуни"копченый,кг (00-00000008)',unit:'кг',qtyActual:'2.1',price:'700.00'}]}
];
const T0=Date.now();
const SEED_SCANS=[
 {id:uid(),ts:T0-2520000,raw:'010060702740000009532515148374000750',format:'PDF_417',source:'demo',invoiceId:'83716705',note:'Демо-строка: структура условная, уточним на живой бутылке.'},
 {id:uid(),ts:T0-2400000,raw:'010060702740000009532515148391000750',format:'PDF_417',source:'demo',invoiceId:'83716705',note:'Демо: вторая бутылка того же Саперави.'},
 {id:uid(),ts:T0-2280000,raw:'010060702740000009532515148374000750',format:'PDF_417',source:'demo',invoiceId:'83716705',note:'Демо: повторное сканирование той же марки.'},
 {id:uid(),ts:T0-1860000,raw:'01005400252300006174112233445000750',format:'PDF_417',source:'demo',invoiceId:'83716705',note:'Демо: марка от Мукузани в накладной Саперави.'},
 {id:uid(),ts:T0-1080000,raw:'0104610359543682215K!qzA'+GS+'91EE06'+GS+'92dGVzdA==',format:'DATA_MATRIX',source:'demo',invoiceId:'83602304',note:'Демо: КИЗ ЧЗ на банку сидра.'}
];
/* ---------- стор ---------- */
const KEY='markalab:v2';
let S={invoices:SEED.slice(),active:'83602304',scans:SEED_SCANS.slice(),views:[],expected:{},
 set:{sound:true,theme:'dark',sort:'manual',q:'',f:'',i:''},
 ctl:{rot:0,zoom:1,con:100,bri:100,thr:0,res:1400,inv:false,sharp:false,roi:false,auto:true,fmt:['pdf417','data_matrix','ean_13','ean_8','qr_code','code_128','itf','upc_a']}};
try{const raw=localStorage.getItem(KEY);if(raw){const p=JSON.parse(raw);if(p&&typeof p==='object'){
 S.invoices=Array.isArray(p.invoices)&&p.invoices.length?p.invoices:S.invoices;
 S.scans=Array.isArray(p.scans)?p.scans:S.scans;S.views=Array.isArray(p.views)?p.views:[];
 S.expected=p.expected&&typeof p.expected==='object'?p.expected:{};S.active=p.active||S.active;
 Object.assign(S.set,p.set||{});Object.assign(S.ctl,p.ctl||{});}}}catch(e){}
const save=debounce(()=>{try{localStorage.setItem(KEY,JSON.stringify({invoices:S.invoices,active:S.active,scans:S.scans,views:S.views,expected:S.expected,set:S.set,ctl:S.ctl}));}catch(e){}},260);
const invById=id=>S.invoices.find(x=>String(x.id)===String(id))||null;
const activeInv=()=>invById(S.active)||S.invoices[0]||null;
/* ---------- EAN-13 тест ---------- */
const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const G=['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const R=['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
const PAR=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
function eanBits(d){let b='101';const p=PAR[+d[0]];for(let i=0;i<6;i++)b+=(p[i]==='L'?L:G)[+d[i+1]];b+='01010';for(let i=7;i<13;i++)b+=R[+d[i]];return b+'101';}
function makeTestLabel(){const d='4610359543682',bits=eanBits(d),m=4,pad=42,W=bits.length*m+pad*2,H=290;
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#F7F1E6');g.addColorStop(1,'#E8DFD0');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#2A1420';x.font='700 19px Manrope,sans-serif';x.textAlign='center';x.fillText('ФРУКТОВЫЙ 8 · ж/б 0,45 л · Tsiteli',W/2,34);
 x.fillStyle='#7A2246';x.font='600 12px Manrope,sans-serif';x.fillText('ООО «НОВЫЕ НАПИТКИ» · накладная 6032 · тест-этикетка',W/2,54);
 const top=74,bh=130;x.fillStyle='#fff';x.fillRect(pad-14,top-10,bits.length*m+28,bh+50);x.fillStyle='#140A12';
 for(let i=0;i<bits.length;i++)if(bits[i]==='1')x.fillRect(pad+i*m,top,m,bh);
 x.fillStyle='#2A1420';x.font='600 21px "JetBrains Mono",monospace';x.fillText(d.split('').join(' '),W/2,top+bh+31);
 x.fillStyle='#5C7C3C';x.font='600 11px Manrope,sans-serif';x.fillText('EAN-13 · GTIN-14 04610359543682 · артикул поставщика',W/2,H-13);
 return c;}
/* ---------- декодеры ---------- */
const FN=['pdf417','data_matrix','ean_13','ean_8','qr_code','code_128','itf','upc_a'];
const FL={pdf417:'PDF417',data_matrix:'DataMatrix',ean_13:'EAN-13',ean_8:'EAN-8',qr_code:'QR',code_128:'Code128',itf:'ITF',upc_a:'UPC-A'};
let nativeDet=null,nativeOK=false,zxOK=false,engine='—';
function zxFormats(){if(!window.ZXing)return[];const B=window.ZXing.BarcodeFormat,M={pdf417:'PDF_417',data_matrix:'DATA_MATRIX',ean_13:'EAN_13',ean_8:'EAN_8',qr_code:'QR_CODE',code_128:'CODE_128',itf:'ITF',upc_a:'UPC_A'};return S.ctl.fmt.map(f=>B[M[f]]).filter(v=>v!==undefined);}
function zxDecode(cv){const Z=window.ZXing;if(!Z)throw 0;const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data;
 const lum=new Uint8ClampedArray(w*h);for(let i=0,p=0;i<d.length;i+=4,p++)lum[p]=(d[i]*.299+d[i+1]*.587+d[i+2]*.114)|0;
 const bmp=new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(lum,w,h)));
 const rd=new Z.MultiFormatReader(),hints=new Map();hints.set(Z.DecodeHintType.TRY_HARDER,true);
 const fs=zxFormats();if(fs.length)hints.set(Z.DecodeHintType.POSSIBLE_FORMATS,fs);rd.setHints(hints);
 const r=rd.decode(bmp),name=Z.BarcodeFormat[r.getBarcodeFormat()]||'';
 const back={PDF_417:'pdf417',DATA_MATRIX:'data_matrix',EAN_13:'ean_13',EAN_8:'ean_8',QR_CODE:'qr_code',CODE_128:'code_128',ITF:'itf',UPC_A:'upc_a'};
 return{raw:r.getText(),format:back[name]||(name.toLowerCase()),engine:'ZXing'};}
async function decodeCanvas(cv){if(nativeOK){try{const c=await nativeDet.detect(cv);if(c&&c.length)return{raw:c[0].rawValue,format:c[0].format,engine:'Detector'};}catch(e){}}
 if(zxOK){try{return zxDecode(cv);}catch(e){}}return null;}
async function initEngines(){zxOK=!!(window.ZXing&&window.ZXing.MultiFormatReader);
 if(!zxOK&&!window.__zxFail){await new Promise(res=>{const s=document.createElement('script');s.src='https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js';s.onload=()=>{zxOK=!!(window.ZXing&&window.ZXing.MultiFormatReader);res();};s.onerror=()=>res();document.head.appendChild(s);setTimeout(res,6000);});}
 if('BarcodeDetector' in window){try{const sup=await window.BarcodeDetector.getSupportedFormats();const use=S.ctl.fmt.filter(f=>sup.includes(f));if(use.length){nativeDet=new window.BarcodeDetector({formats:use});nativeOK=true;}}catch(e){}}
 setEngine();
 if(!nativeOK&&!zxOK)$('#decWarn').innerHTML='<div class="warnbar err"><span>⚠</span><div><b>Декодер не загрузился</b>CDN недоступен. Остальное работает: вкладка «Строка», анатомия, сверка, журнал, инспектор.</div></div>';}
async function rebuildNative(){if(!('BarcodeDetector' in window))return;try{const sup=await window.BarcodeDetector.getSupportedFormats();const use=S.ctl.fmt.filter(f=>sup.includes(f));nativeDet=use.length?new window.BarcodeDetector({formats:use}):null;nativeOK=!!nativeDet;setEngine();}catch(e){}}
function setEngine(){engine=nativeOK&&zxOK?'Detector + ZXing':nativeOK?'BarcodeDetector':zxOK?'ZXing':'нет';$('#engineTag').textContent=engine;$('#engFoot').textContent=engine;}
/* ---------- разбор ---------- */
const AIF={'00':18,'01':14,'02':14,'11':6,'12':6,'13':6,'15':6,'16':6,'17':6,'20':2};
const AIV=['240','241','250','251','253','254','255','400','401','402','403','410','411','412','413','414','415','420','421','422','423','424','425','426','7003','10','21','22','30','37','91','92','93','94','95','96','97','98','99'];
const AIN={'01':'GTIN','21':'Серийный номер','10':'Партия','17':'Годен до','91':'Ключ проверки ЧЗ','92':'Криптоподпись ЧЗ','93':'Криптохвост','37':'Кол-во','00':'SSCC'};
const gs1ok=s=>/^(01|00|\]d2|\]C1|\]Q3)/.test(s)||(s.includes(GS)&&/01\d{14}/.test(s));
function parseGS1(s){let str=s.replace(/^\]d2|^\]C1|^\]Q3/,''),i=0,out=[],g=0;
 while(i<str.length&&g++<40){if(str[i]===GS){i++;continue;}
  const t2=str.substr(i,2),t3=str.substr(i,3);
  if(AIF[t2]){const st=i+2,v=str.substr(st,AIF[t2]);out.push({ai:t2,val:v,start:i,end:st+v.length});i=st+v.length;}
  else if(/^3[1-6]\d$/.test(t3)){const st=i+3,v=str.substr(st,6);out.push({ai:t3,val:v,start:i,end:st+v.length});i=st+v.length;}
  else{const c=AIV.filter(a=>str.startsWith(a,i)).sort((a,b)=>b.length-a.length)[0];
   if(!c){out.push({ai:'?',val:str.slice(i),start:i,end:str.length});break;}
   const st=i+c.length;let e=str.indexOf(GS,st);if(e<0)e=str.length;out.push({ai:c,val:str.slice(st,e),start:i,end:e});i=e;}}
 return out;}
function gtinCheck(d){if(!/^\d{8}$|^\d{13}$|^\d{14}$/.test(d))return false;let s=0;const r=d.slice(0,-1).split('').reverse();
 for(let i=0;i<r.length;i++)s+=(+r[i])*(i%2===0?3:1);return((10-s%10)%10)===+d[d.length-1];}
const normGtin=g=>{const s=String(g).replace(/\D/g,'');return s.replace(/^0+/,'')||s;};
function analyze(raw){const s=String(raw==null?'':raw);
 const A={raw:s,len:s.length,fields:[],regions:[],alko:[],gtin:[],marka:[],spravka:[],serial:null,gs1:null,key:null,seg:[]};
 if(!s)return A;
 const push=(l,v,k,c,n,st,en)=>{A.fields.push({label:l,value:v,kind:k,conf:c,note:n||''});if(st!=null&&en>st)A.regions.push({start:st,end:en,kind:k,label:l});};
 if(gs1ok(s)){A.gs1=parseGS1(s);
  A.gs1.forEach(p=>{let c='hi',n='GS1 · поз. '+p.start;
   if(p.ai==='?'){c='lo';n='нераспознанный AI';}
   if(p.ai==='01'){c=gtinCheck(p.val)?'hi':'mid';n=c==='hi'?'GS1 · контрольная сумма верна':'GS1 · сумма НЕ сходится';A.gtin.push({value:p.val,start:p.start,end:p.end});}
   if(p.ai==='21')A.serial=p.val;
   push(AIN[p.ai]||('AI '+p.ai),p.val,p.ai==='01'?'gtin':p.ai==='21'?'serial':/^(91|92|93)$/.test(p.ai)?'crypto':'gs1',c,n,p.start,p.end);});}
 [...s.matchAll(/\d{6,}/g)].forEach(m=>{const run=m[0],b=m.index;
  for(let i=0;i+19<=run.length;i++){const v=run.substr(i,19);if(!/^(01|03)/.test(v)||A.alko.some(x=>x.value===v))continue;A.alko.push({value:v,start:b+i,end:b+i+19});}});
 A.alko.slice(0,4).forEach(a=>push('Алкокод ЕГАИС',a.value,'alko','hi','19 цифр, префикс 01/03 · поз. '+a.start,a.start,a.end));
 if(!A.gs1)[...s.matchAll(/\d{8,14}/g)].forEach(m=>{const run=m[0],b=m.index;
  [14,13,8].forEach(n=>{for(let i=0;i+n<=run.length;i++){const v=run.substr(i,n);if(n===14&&!/^0/.test(v)||!gtinCheck(v)||A.gtin.some(x=>x.value===v))continue;A.gtin.push({value:v,start:b+i,end:b+i+n});}});});
 A.gtin.slice(0,4).forEach(g=>push(g.value.length===8?'EAN-8':g.value.length===14?'GTIN-14':'EAN-13',g.value,'gtin','hi','контрольная сумма верна · поз. '+g.start,g.start,g.end));
 [...s.matchAll(/\d{10,}/g)].forEach(m=>{const run=m[0],b=m.index;
  const cands=run.length===10?[{v:run,o:0}]:Array.from({length:Math.max(0,run.length-19)},(_,i)=>({v:run.substr(i+19,10),o:i+19})).filter(x=>x.v.length===10);
  cands.forEach(c=>{if(A.marka.some(x=>x.value===c.v))return;A.marka.push({value:c.v,start:b+c.o,end:b+c.o+10});});});
 A.marka.slice(0,3).forEach(k=>push('Серия + номер марки',k.value.slice(0,3)+' '+k.value.slice(3),'marka','mid','предположительно ФСМ · поз. '+k.start,k.start,k.end));
 [...s.matchAll(/\d{6}\/\d{2}\/\d{5}/g)].forEach(m=>{A.spravka.push(m[0]);push('Справка Б',m[0],'spravka','hi','ДДММГГ/регион/номер',m.index,m.index+m[0].length);});
 A.key=A.serial||A.marka[0]?.value||A.alko[0]?.value||normGtin(A.gtin[0]?.value||'')||s.replace(/[\u001d\u001e]/g,'');
 A.regions.sort((a,b)=>a.start-b.start||b.end-a.end);
 const mg=[];let cur=0;A.regions.forEach(r=>{if(r.start<cur)return;mg.push(r);cur=r.end;});
 let p=0;mg.forEach(r=>{if(r.start>p)A.seg.push({start:p,end:r.start,kind:'gap',label:'—'});A.seg.push(r);p=r.end;});
 if(p<s.length)A.seg.push({start:p,end:s.length,kind:'gap',label:'—'});
 return A;}
const KC={alko:'#9A7BE8',gtin:'#A8E05F',serial:'#F0B429',crypto:'#4C8FE0',marka:'#C6ADFF',spravka:'#7FA05B',gs1:'#D9CEC2',gap:'#4A3350'};
const KN={alko:'Алкокод ЕГАИС',gtin:'GTIN / EAN',serial:'Серийник',crypto:'Криптохвост ЧЗ',marka:'Серия+номер ФСМ',spravka:'Справка Б',gs1:'Прочие AI GS1',gap:'Не разобрано'};
const vis=s=>esc(s).replace(/\u001d/g,'<span class="gs">GS</span>').replace(/\u001e/g,'<span class="gs">RS</span>');
function hexDump(s){const b=new TextEncoder().encode(s).slice(0,128);let o='';
 for(let i=0;i<b.length;i+=16){const c=Array.from(b.slice(i,i+16));
  o+='<b>'+i.toString(16).padStart(4,'0')+'</b>  '+c.map(x=>x===0x1d?'<u>1D</u>':x.toString(16).toUpperCase().padStart(2,'0')).join(' ').padEnd(47)+'  '+c.map(x=>x>=32&&x<127?esc(String.fromCharCode(x)):'<i>·</i>').join('')+'\n';}
 return o||'<i>пусто</i>';}
/* ---------- сверка ---------- */
function itemIds(it){const n=String(it.name||'');
 return{alko:[...n.matchAll(/\((\d{19})\)/g)].map(m=>m[1]),
  gtin:[...n.matchAll(/\((0?\d{13})\)/g)].map(m=>m[1]).filter(gtinCheck),
  spravka:[...n.matchAll(/(\d{6}\/\d{2}\/\d{5})/g)].map(m=>m[1])};}
const expList=id=>{const e=S.expected[String(id)];return Array.isArray(e)?e:[];};
function matchScan(A,invId,selfId){
 const inv=invById(invId);
 const res={verdict:'unknown',title:'Не распознано',text:'В строке нет опознаваемого идентификатора.',why:'нет алкокода / GTIN / серийника',item:null,layer:'—'};
 if(!A||!A.raw)return res;
 const norm=v=>String(v).replace(/[\u001d\u001e\s]/g,''),exp=expList(invId);
 if(exp.length){res.layer='список ожидаемых ('+exp.length+')';
  const hit=exp.some(e=>norm(e)===norm(A.raw)||(A.key&&norm(e).includes(norm(A.key)))||(A.serial&&norm(e).includes(norm(A.serial))));
  if(!hit)return Object.assign(res,{verdict:'foreign',title:'Чужая марка',text:'Марки нет в списке ожидаемых по этой накладной. Такую бутылку принимать нельзя.',why:'нет в expected-наборе'});
  res.why='найдена в expected-наборе';}
 if(inv){let found=null,how='';
  for(const it of inv.items||[]){const ids=itemIds(it);
   const ak=A.alko.find(a=>ids.alko.includes(a.value));if(ak){found=it;how='алкокод '+ak.value;break;}
   const gt=A.gtin.find(g=>ids.gtin.some(x=>normGtin(x)===normGtin(g.value)));if(gt){found=it;how='GTIN '+gt.value;break;}
   const sp=A.spravka.find(v=>ids.spravka.includes(v));if(sp){found=it;how='справка Б';break;}}
  if(found){res.item=found;if(res.layer==='—')res.layer='продукт: '+how;else res.layer+=' + '+how;res.why=how;}
  else if(!exp.length&&(A.alko.length||A.gtin.length))return Object.assign(res,{verdict:'foreign',title:'Чужой продукт',text:'Алкокод/GTIN не найден ни в одной позиции этой накладной.',why:'нет совпадения по позициям',layer:'продукт по алкокоду/GTIN'});}
 if(S.scans.some(x=>x.id!==selfId&&x.invoiceId===String(invId)&&x.raw===A.raw))return Object.assign(res,{verdict:'dup',title:'Дубль в накладной',text:'Эта же строка уже сканировалась по этой накладной.',why:'повтор внутри накладной'});
 const o=S.scans.find(x=>x.id!==selfId&&x.raw===A.raw&&x.invoiceId!==String(invId));
 if(o){const oi=invById(o.invoiceId);return Object.assign(res,{verdict:'dupx',title:'Дубль из другой накладной',text:'Марка уже была принята '+(oi?'по № '+oi.invoiceNumber+' · '+oi.supplier.split('(')[0].trim():'ранее')+'. Приложение DocsInBox такое не ловит.',why:'межнакладочный повтор'});}
 if(res.item||exp.length)return Object.assign(res,{verdict:'ok',title:'Совпало',text:res.item?'Продукт опознан: '+String(res.item.name).replace(/^i\s+/,'').slice(0,80):'Марка есть в списке ожидаемых.',why:res.why});
 if(A.alko.length||A.gtin.length||A.marka.length)return Object.assign(res,{verdict:'unknown',title:'Код прочитан, сверить не с чем',text:'Идентификатор есть, но в накладной нет алкокода/GTIN для сравнения (товарная без ЕГАИС-пары).',why:'нечего сравнивать'});
 return res;}
const VM={ok:{c:'var(--ok)',i:'✅'},foreign:{c:'var(--red)',i:'🚨'},dup:{c:'var(--warn)',i:'⚠️'},dupx:{c:'var(--red)',i:'🚨'},unknown:{c:'var(--p3)',i:'❔'}};
const VL={ok:'Совпало',foreign:'Чужая',dup:'Дубль',dupx:'Дубль ×',unknown:'Не распознано'};
function recomputeAll(){S.scans.forEach(r=>{const m=matchScan(analyze(r.raw),r.invoiceId,r.id);r.verdict=m.verdict;r.itemName=m.item?m.item.name:'';});}
/* ---------- сканер: состояние ---------- */
let srcMode='test',srcImg=null,testCv=null,current=null,camStream=null,camRAF=0,camBusy=false,roiDrag=null,roiRect={x:.2,y:.2,w:.6,h:.6};
const cv=$('#cv'),ctx=cv.getContext('2d',{willReadFrequently:true});
function ctlRead(){S.ctl.rot=+$('#cRot').value;S.ctl.zoom=+$('#cZoom').value;S.ctl.con=+$('#cCon').value;S.ctl.bri=+$('#cBri').value;
 S.ctl.thr=+$('#cThr').value;S.ctl.res=+$('#cRes').value;S.ctl.inv=$('#cInv').checked;S.ctl.sharp=$('#cSharp').checked;S.ctl.roi=$('#cRoi').checked;S.ctl.auto=$('#cAuto').checked;
 $('#vRot').textContent=S.ctl.rot+'°';$('#vZoom').textContent=S.ctl.zoom.toFixed(2)+'×';$('#vCon').textContent=S.ctl.con+'%';$('#vBri').textContent=S.ctl.bri+'%';
 $('#vThr').textContent=S.ctl.thr?'ур. '+S.ctl.thr:'выкл';$('#vRes').textContent=S.ctl.res;
 $('#roi').hidden=!S.ctl.roi||srcMode==='raw'||srcMode==='cam';save();}
function ctlWrite(){$('#cRot').value=S.ctl.rot;$('#cZoom').value=S.ctl.zoom;$('#cCon').value=S.ctl.con;$('#cBri').value=S.ctl.bri;$('#cThr').value=S.ctl.thr;$('#cRes').value=S.ctl.res;
 $('#cInv').checked=S.ctl.inv;$('#cSharp').checked=S.ctl.sharp;$('#cRoi').checked=S.ctl.roi;$('#cAuto').checked=S.ctl.auto;ctlRead();}
function drawRoi(){const b=$('#roiBox');if(!S.ctl.roi){b.hidden=true;return;}b.hidden=false;
 b.style.left=roiRect.x*100+'%';b.style.top=roiRect.y*100+'%';b.style.width=roiRect.w*100+'%';b.style.height=roiRect.h*100+'%';}
function process(){const src=srcMode==='test'?testCv:srcMode==='cam'?$('#vid'):srcImg;
 if(!src||(srcMode==='cam'&&$('#vid').readyState<2)){cv.hidden=true;$('#stageEmpty').hidden=false;return false;}
 const sw=src.videoWidth||src.naturalWidth||src.width,sh=src.videoHeight||src.naturalHeight||src.height;
 if(!sw||!sh){cv.hidden=true;$('#stageEmpty').hidden=false;return false;}
 let sx=0,sy=0,cw=sw,ch=sh;
 if(S.ctl.roi){sx=Math.round(roiRect.x*sw);sy=Math.round(roiRect.y*sh);cw=Math.max(8,Math.round(roiRect.w*sw));ch=Math.max(8,Math.round(roiRect.h*sh));}
 const sc=Math.min(1,S.ctl.res/Math.max(cw,ch))*S.ctl.zoom,dw=Math.max(8,Math.round(cw*sc)),dh=Math.max(8,Math.round(ch*sc));
 const rad=S.ctl.rot*Math.PI/180,co=Math.abs(Math.cos(rad)),si=Math.abs(Math.sin(rad));
 const ow=Math.max(8,Math.round(dw*co+dh*si)),oh=Math.max(8,Math.round(dw*si+dh*co));
 cv.width=ow;cv.height=oh;cv.hidden=true===false;$('#stageEmpty').hidden=true;
 ctx.save();ctx.fillStyle='#1D1120';ctx.fillRect(0,0,ow,oh);ctx.translate(ow/2,oh/2);ctx.rotate(rad);
 try{ctx.drawImage(src,sx,sy,cw,ch,-dw/2,-dh/2,dw,dh);}catch(e){ctx.restore();return false;}
 ctx.restore();
 let im;try{im=ctx.getImageData(0,0,ow,oh);}catch(e){return true;}
 const d=im.data,con=S.ctl.con/100,bri=S.ctl.bri/100,thr=S.ctl.thr,inv=S.ctl.inv,g=new Uint8ClampedArray(ow*oh);
 for(let i=0,p=0;i<d.length;i+=4,p++){let v=(( (d[i]*.299+d[i+1]*.587+d[i+2]*.114)-128)*con+128)*bri;if(inv)v=255-v;v=clamp(v,0,255);if(thr>0)v=v>=thr?255:0;g[p]=v;}
 if(S.ctl.sharp){const o2=new Uint8ClampedArray(g.length),k=[0,-1,0,-1,5,-1,0,-1,0];
  for(let y=1;y<oh-1;y++)for(let x=1;x<ow-1;x++){let v=0,ki=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)v+=g[(y+dy)*ow+(x+dx)]*k[ki++];o2[y*ow+x]=clamp(v,0,255);}
  for(let y=1;y<oh-1;y++)for(let x=1;x<ow-1;x++)g[y*ow+x]=o2[y*ow+x];}
 for(let i=0,p=0;i<d.length;i+=4,p++){d[i]=d[i+1]=d[i+2]=g[p];d[i+3]=255;}
 ctx.putImageData(im,0,0);$('#pMeta').textContent=ow+'×'+oh;return true;}
const autoDec=debounce(()=>{if(S.ctl.auto&&srcMode!=='raw'&&srcMode!=='cam')runDecode(false);},220);
function refresh(){if(process())autoDec();}
async function runDecode(manual){if(srcMode==='raw'){toast('Вкладка «Строка»: нажми «Разобрать»');return;}
 if(!process()){if(manual)toast('Нет изображения','err');return;}
 $('#decState').innerHTML='<span class="spin"></span> декодирую…';await new Promise(r=>setTimeout(r,10));
 let r=null;try{r=await decodeCanvas(cv);}catch(e){}
 if(r&&r.raw){$('#decState').textContent='успех · '+r.engine;setResult(r.raw,r.format,r.engine,srcMode);
  if(manual||srcMode!=='cam'){Snd.decode();flash();}}
 else{$('#decState').textContent='не найдено';
  if(manual){Snd.bad();$('#decWarn').innerHTML='<div class="warnbar"><span>🔍</span><div><b>Код не прочитан</b>Поверни фото, подними контраст, включи порог, вырежь ROI по коду или подними разрешение. Для бликов — пресет «Блик».</div></div>';}}}
function flash(){const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');}
function setResult(raw,format,engine,source){current={raw,format,engine,source};
 $('#res').hidden=false;$('#resFmt').textContent=FL[format]||format||'RAW';
 $('#resLen').textContent=raw.length+' симв · '+new TextEncoder().encode(raw).length+' байт'+(engine?' · '+engine:'');
 $('#resRaw').innerHTML=vis(raw)||'<i>пусто</i>';$('#decWarn').innerHTML='';renderAnatomy();renderMatch();}
function setSrc(m){srcMode=m;$$('#srcTabs .tab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.src===m)));
 $('#srcPhoto').hidden=m!=='photo';$('#srcRaw').hidden=m!=='raw';$('#vid').hidden=m!=='cam';
 cv.hidden=m==='cam'||m==='raw';$('#stageEmpty').hidden=!(m==='raw'||(m==='photo'&&!srcImg));
 $('#sweep').hidden=m!=='cam';$('#stopCam').hidden=m!=='cam';$('#decBtn').hidden=m==='raw';
 $('#roi').hidden=!S.ctl.roi||m==='raw'||m==='cam';
 if(m==='cam')startCam();else stopCam();
 if(m==='test'){if(!testCv)testCv=makeTestLabel();refresh();runDecode(false);}
 else if(m==='photo'){if(srcImg)refresh();else{cv.hidden=true;$('#stageEmpty').hidden=false;}}
 $('#camHint').textContent=m==='cam'?'Наведи на код — декод идёт сам':'';}
async function startCam(){if(camStream)return;
 if(!navigator.mediaDevices?.getUserMedia){$('#camHint').textContent='Камера недоступна — используй «Фото».';return;}
 try{camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920}},audio:false});
  const v=$('#vid');v.srcObject=camStream;v.hidden=false;await v.play();$('#sweep').hidden=false;$('#stopCam').hidden=false;
  let caps={};try{caps=v.srcObject.getVideoTracks()[0].getCapabilities()||{};}catch(e){}
  $('#torchBtn').hidden=!caps.torch;camLoop();}
 catch(e){$('#camHint').textContent='Доступ к камере не дан. Открой «Фото».';toast('Камера: '+(e.name||'ошибка'),'err');}}
function stopCam(){if(camRAF){cancelAnimationFrame(camRAF);camRAF=0;}if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null;}
 $('#vid').srcObject=null;$('#torchBtn').hidden=true;$('#sweep').hidden=true;camBusy=false;}
let lastCam=0;
function camLoop(){if(!camStream)return;camRAF=requestAnimationFrame(camLoop);
 const t=performance.now();if(t-lastCam<170||camBusy)return;lastCam=t;
 const v=$('#vid');if(v.readyState<2)return;
 const sc=Math.min(1,900/Math.max(v.videoWidth,v.videoHeight)),w=Math.round(v.videoWidth*sc),h=Math.round(v.videoHeight*sc);
 if(!w||!h)return;const off=document.createElement('canvas');off.width=w;off.height=h;off.getContext('2d').drawImage(v,0,0,w,h);
 camBusy=true;decodeCanvas(off).then(r=>{camBusy=false;
  if(r&&r.raw&&(!current||current.raw!==r.raw)){setResult(r.raw,r.format,r.engine,'cam');Snd.decode();flash();
   const m=matchScan(analyze(r.raw),S.active);addScan(r.raw,r.format,'cam',true);
   if(m.verdict==='ok')Snd.good();else if(m.verdict==='foreign'||m.verdict==='dupx')Snd.bad();}}).catch(()=>{camBusy=false;});}
function loadFile(f){if(!f||!/^image\//.test(f.type)){toast('Нужно изображение','err');return;}
 const u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{srcImg=im;setSrc('photo');$('#stageEmpty').hidden=true;refresh();runDecode(true);URL.revokeObjectURL(u);};
 im.onerror=()=>{toast('Не открылось изображение','err');URL.revokeObjectURL(u);};im.src=u;}
/* ---------- журнал ---------- */
function addScan(raw,format,source,silent){const m=matchScan(analyze(raw),S.active);
 const rec={id:uid(),ts:Date.now(),raw,format:format||'RAW',source:source||'manual',invoiceId:String(S.active),note:'',verdict:m.verdict,itemName:m.item?m.item.name:''};
 S.scans.unshift(rec);save();renderJournal();renderMatch();
 if(!silent){if(m.verdict==='ok')Snd.good();else if(m.verdict==='foreign'||m.verdict==='dupx')Snd.bad();else Snd.tick();
  toast('В журнале: '+VL[m.verdict],m.verdict==='ok'?'ok':(m.verdict==='foreign'||m.verdict==='dupx')?'err':'');}
 return rec;}
let selection=new Set(),dragId=null,activeView='',undoBuf=null;
function jView(){let a=S.scans.slice();const q=S.set.q.trim().toLowerCase();
 if(q)a=a.filter(x=>(x.raw||'').toLowerCase().includes(q)||(x.itemName||'').toLowerCase().includes(q)||(x.note||'').toLowerCase().includes(q)||(x.format||'').toLowerCase().includes(q));
 if(S.set.f)a=a.filter(x=>x.verdict===S.set.f);
 if(S.set.i)a=a.filter(x=>String(x.invoiceId)===String(S.set.i));
 const ord={foreign:0,dupx:1,dup:2,unknown:3,ok:4};
 if(S.set.sort==='new')a.sort((x,y)=>y.ts-x.ts);else if(S.set.sort==='old')a.sort((x,y)=>x.ts-y.ts);
 else if(S.set.sort==='verdict')a.sort((x,y)=>(ord[x.verdict]??9)-(ord[y.verdict]??9)||y.ts-x.ts);
 else if(S.set.sort==='name')a.sort((x,y)=>(x.itemName||'я').localeCompare(y.itemName||'я','ru'));
 return a;}
function renderViews(){const b=$('#views');b.innerHTML='<span class="hint" style="margin-right:4px">Виды:</span>';
 const mk=(l,on,fn,del)=>{const v=el('span','view'+(on?' on':''),esc(l));v.onclick=fn;
  if(del){const x=el('button',null,'✕');x.title='Удалить вид';x.onclick=e=>{e.stopPropagation();del();};v.appendChild(x);}b.appendChild(v);};
 mk('Все',!activeView,()=>{activeView='';S.set.q=S.set.f=S.set.i='';syncTb();renderJournal();renderViews();});
 mk('Только чужие',activeView==='__bad',()=>{activeView='__bad';S.set.f='foreign';S.set.q=S.set.i='';syncTb();renderJournal();renderViews();});
 S.views.forEach(v=>mk(v.name,activeView===v.id,()=>{activeView=v.id;Object.assign(S.set,v.set);syncTb();renderJournal();renderViews();},
  ()=>{S.views=S.views.filter(x=>x.id!==v.id);if(activeView===v.id)activeView='';save();renderViews();toast('Вид удалён');}));
 const inp=el('input');inp.placeholder='имя вида';inp.style.cssText='width:104px;padding:4px 9px;font:600 11.5px var(--ui);border-radius:99px';
 const btn=el('button','btn sm gh','Сохранить');
 btn.onclick=()=>{const n=inp.value.trim();if(!n){toast('Введи имя','err');return;}
  S.views.push({id:uid(),name:n,set:{q:S.set.q,f:S.set.f,i:S.set.i,sort:S.set.sort}});activeView=S.views[S.views.length-1].id;inp.value='';save();renderViews();toast('Вид сохранён','ok');};
 b.appendChild(inp);b.appendChild(btn);}
function syncTb(){$('#jq').value=S.set.q;$('#jf').value=S.set.f;$('#ji').value=S.set.i;$('#js').value=S.set.sort;}
function renderJournal(){const list=$('#jlist'),arr=jView();list.innerHTML='';
 $('#bulk').hidden=!selection.size;$('#bulkN').textContent=selection.size+' выбрано';
 if(!arr.length){list.appendChild(el('div','empty','<b>Пусто</b>Отсканируй код или ослабь фильтры.'));renderCounts();return;}
 arr.forEach(r=>{const inv=invById(r.invoiceId);
  const row=el('div','jrow'+(selection.has(r.id)?' sel':''));row.draggable=true;row.dataset.id=r.id;
  const cb=el('input');cb.type='checkbox';cb.checked=selection.has(r.id);cb.setAttribute('aria-label','Выбрать');
  cb.onclick=e=>{e.stopPropagation();cb.checked?selection.add(r.id):selection.delete(r.id);renderJournal();};
  const gr=el('div','grip','⠿');gr.title='Перетащи для порядка';
  const ttl=el('div','ttl');
  ttl.appendChild(el('b',null,esc((r.itemName?String(r.itemName).replace(/^i\s+/,''):(inv?'№ '+inv.invoiceNumber+' · '+inv.supplier.split('(')[0].trim():'Без накладной')).slice(0,80))));
  ttl.appendChild(el('small',null,esc((FL[r.format]||r.format)+' · '+r.raw.replace(/\u001d/g,'␝').slice(0,60))+(r.source==='demo'?' · демо':'')));
  const bd=el('span','badge '+r.verdict,VM[r.verdict].i+' '+VL[r.verdict]);
  const tm=el('div','tm',fmtT(r.ts));
  const acts=el('div','acts');
  const b1=el('button','mini','⧉');b1.title='Копировать';b1.onclick=e=>{e.stopPropagation();copy(r.raw);};
  const b2=el('button','mini d','✕');b2.title='Удалить';b2.onclick=e=>{e.stopPropagation();delScans([r.id]);};
  acts.append(b1,b2);row.append(cb,gr,ttl,bd,tm,acts);
  row.onclick=()=>openDrawer(r.id);
  row.addEventListener('dragstart',e=>{dragId=r.id;row.classList.add('drag');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',r.id);}catch(_){}});
  row.addEventListener('dragend',()=>{dragId=null;row.classList.remove('drag');$$('.jrow').forEach(x=>x.classList.remove('over'));});
  row.addEventListener('dragover',e=>{e.preventDefault();if(dragId&&dragId!==r.id)row.classList.add('over');});
  row.addEventListener('dragleave',()=>row.classList.remove('over'));
  row.addEventListener('drop',e=>{e.preventDefault();row.classList.remove('over');if(!dragId||dragId===r.id)return;
   const f=S.scans.findIndex(x=>x.id===dragId),t=S.scans.findIndex(x=>x.id===r.id);if(f<0||t<0)return;
   const[m]=S.scans.splice(f,1);S.scans.splice(t,0,m);S.set.sort='manual';syncTb();save();renderJournal();toast('Порядок изменён');});
  list.appendChild(row);});
 renderCounts();}
function delScans(ids){const rem=S.scans.filter(x=>ids.includes(x.id));if(!rem.length)return;
 undoBuf=rem.map(r=>({r,i:S.scans.indexOf(r)}));S.scans=S.scans.filter(x=>!ids.includes(x.id));ids.forEach(i=>selection.delete(i));
 save();renderJournal();renderMatch();Snd.tick();
 toast(rem.length===1?'Скан удалён':'Удалено: '+rem.length,'',{label:'Вернуть',fn:()=>{if(!undoBuf)return;
  undoBuf.sort((a,b)=>a.i-b.i).forEach(({r,i})=>S.scans.splice(Math.min(i,S.scans.length),0,r));undoBuf=null;save();renderJournal();renderMatch();toast('Возвращено','ok');}});}
function renderCounts(){$('#scanCount').textContent=S.scans.length;$('#footN').textContent=S.scans.length;$('#invCount').textContent=S.invoices.length;}
/* ---------- drawer ---------- */
let drawerId=null;
function openDrawer(id){const r=S.scans.find(x=>x.id===id);if(!r)return;drawerId=id;
 const A=analyze(r.raw),m=matchScan(A,r.invoiceId,r.id),inv=invById(r.invoiceId);
 $('#dTitle').textContent=(FL[r.format]||r.format)+' · '+fmtT(r.ts);
 const b=$('#dBody');b.innerHTML='';
 const v=el('div','verdict');v.style.setProperty('--vc',VM[m.verdict].c);
 v.innerHTML='<div class="ico">'+VM[m.verdict].i+'</div><div><b>'+esc(m.title)+'</b><p>'+esc(m.text)+'</p></div>';b.appendChild(v);
 const dl=el('dl','kv');
 [['Накладная',inv?'№ '+inv.invoiceNumber+' · '+inv.date:'—'],['Поставщик',inv?inv.supplier:'—'],['Слой',m.layer],['Основание',m.why],
  ['Источник',r.source==='demo'?'демо-запись':r.source],['Символов',String(A.len)],['Байт',String(new TextEncoder().encode(A.raw).length)]]
  .forEach(([k,val])=>{dl.appendChild(el('dt',null,esc(k)));dl.appendChild(el('dd',null,esc(val)));});
 b.appendChild(dl);
 const ib=el('div');ib.innerHTML='<div class="ch" style="margin-bottom:6px">Привязка к накладной</div>';
 const sel=el('select');S.invoices.forEach(iv=>{const o=el('option',null,esc((iv.invoiceNumber||iv.id)+' · '+iv.supplier.split('(')[0].trim().slice(0,24)));o.value=iv.id;sel.appendChild(o);});
 sel.value=r.invoiceId;sel.onchange=()=>{r.invoiceId=String(sel.value);const mm=matchScan(analyze(r.raw),r.invoiceId,r.id);r.verdict=mm.verdict;r.itemName=mm.item?mm.item.name:'';save();renderJournal();renderMatch();openDrawer(r.id);toast('Привязано','ok');};
 ib.appendChild(sel);b.appendChild(ib);
 const rb=el('div');rb.innerHTML='<div class="ch" style="margin-bottom:6px">Строка</div><div class="resb" style="background:var(--ink2);border:1px solid var(--ln);border-radius:11px">'+vis(A.raw)+'</div>';b.appendChild(rb);
 if(A.fields.length){const t=el('table','ft');
  A.fields.forEach(f=>{const tr=el('tr');tr.appendChild(el('td','k',esc(f.label)));tr.appendChild(el('td','v',esc(f.value)));
   tr.appendChild(el('td',null,'<span class="conf '+f.conf+'">'+(f.conf==='hi'?'точно':f.conf==='mid'?'вероятно':'слабо')+'</span>'));t.appendChild(tr);});
  const w=el('div');w.innerHTML='<div class="ch" style="margin-bottom:6px">Поля</div>';w.appendChild(t);b.appendChild(w);}
 const nb=el('div');nb.innerHTML='<div class="ch" style="margin-bottom:6px">Заметка</div>';
 const ta=el('textarea');ta.rows=3;ta.value=r.note||'';ta.placeholder='Отказ, бой, пересорт…';
 ta.oninput=()=>{r.note=ta.value;save();renderJournal();};nb.appendChild(ta);b.appendChild(nb);
 $('#scrim').classList.add('on');$('#drawer').classList.add('on');setTimeout(()=>$('#dClose').focus(),80);}
function closeDrawer(){$('#scrim').classList.remove('on');$('#drawer').classList.remove('on');drawerId=null;}
/* ---------- рендеры ---------- */
function renderAnatomy(){const A=current?analyze(current.raw):analyze(S.scans[0]?S.scans[0].raw:'');
 const bar=$('#segbar'),lg=$('#legend');bar.innerHTML='';lg.innerHTML='';
 $('#anaMeta').textContent=A.len?A.len+' симв · '+A.fields.length+' полей':'нет данных';
 if(!A.len){const d=el('div','seg','<span>нет строки</span>');d.style.cssText='flex:1;background:var(--s3);color:var(--p3)';bar.appendChild(d);}
 else{A.seg.forEach(s=>{const w=(s.end-s.start)/A.len*100,d=el('div','seg','<span>'+esc(s.label)+'</span>');
   d.style.cssText='flex:0 0 '+w+'%;background:'+(KC[s.kind]||'#4A3350')+';'+(s.kind==='gap'?'color:var(--p3);':'');
   d.title=(KN[s.kind]||s.kind)+' · '+A.raw.slice(s.start,s.end).replace(/\u001d/g,'␝')+' ['+s.start+'…'+s.end+']';bar.appendChild(d);});
  [...new Set(A.seg.map(s=>s.kind))].forEach(k=>{const l=el('span','lg');l.appendChild(el('s'));l.firstChild.style.background=KC[k]||'#4A3350';l.appendChild(document.createTextNode(KN[k]||k));lg.appendChild(l);});}
 const tb=$('#fields');tb.innerHTML='';
 if(!A.fields.length)tb.innerHTML='<tr><td class="k">—</td><td class="v">Ни алкокода, ни GTIN, ни серийника. Другой пресет или вкладка «Строка».</td><td></td></tr>';
 else A.fields.forEach(f=>{const tr=el('tr');tr.appendChild(el('td','k',esc(f.label)));
  tr.appendChild(el('td','v',esc(f.value)+'<div style="color:var(--p3);font-size:10.5px;margin-top:3px">'+esc(f.note)+'</div>'));
  tr.appendChild(el('td',null,'<span class="conf '+f.conf+'">'+(f.conf==='hi'?'точно':f.conf==='mid'?'вероятно':'слабо')+'</span>'));tb.appendChild(tr);});
 $('#hex').innerHTML=hexDump(A.raw);}
function renderMatch(){const inv=activeInv(),A=current?analyze(current.raw):analyze(''),m=matchScan(A,S.active);
 const v=$('#verdict');v.style.setProperty('--vc',VM[m.verdict].c);
 v.innerHTML='<div class="ico">'+VM[m.verdict].i+'</div><div><b>'+esc(m.title)+'</b><p>'+esc(m.text)+'</p></div><div class="why">'+esc(m.layer)+'<br>'+esc(m.why)+'</div>';
 $('#invMeta').textContent=inv?(inv.items||[]).length+' поз · '+inv.status:'—';
 const box=$('#items');box.innerHTML='';
 if(!inv)box.appendChild(el('div','empty','<b>Нет накладной</b>Загрузи данные в «Прогон».'));
 else(inv.items||[]).forEach(it=>{const ids=itemIds(it),hit=m.item===it,d=el('div','item'+(hit?' hit':''));
  let nm=esc(String(it.name).replace(/^i\s+/,''));ids.alko.forEach(a=>nm=nm.replace(a,'<u>'+a+'</u>'));ids.gtin.forEach(g=>nm=nm.replace(g,'<u>'+g+'</u>'));
  d.appendChild(el('div','nm','<b>'+nm+'</b><small>'+esc(it.unit||'')+(ids.alko.length?' · алкокод '+ids.alko.join(', '):'')+(ids.gtin.length?' · GTIN '+ids.gtin.join(', '):'')+(ids.spravka.length?' · справка Б '+ids.spravka.join(', '):'')+'</small>'));
  d.appendChild(el('div','qt','<b>'+esc(it.qtyActual||'—')+'</b>'+esc(it.price||'')+' ₽'));box.appendChild(d);});
 const mine=S.scans.filter(x=>String(x.invoiceId)===String(S.active));
 const okN=mine.filter(x=>x.verdict==='ok').length,badN=mine.filter(x=>x.verdict==='foreign'||x.verdict==='dupx').length,dupN=mine.filter(x=>x.verdict==='dup').length;
 const docN=(inv?inv.items||[]:[]).reduce((a,b)=>a+(parseFloat(String(b.qtyActual||'0').replace(',','.'))||0),0);
 const sg=$('#sumgrid');sg.innerHTML='';
 [['ok',okN,'принято сканом'],['in',docN,'по документу'],['bad',badN,'отказ / чужие'],['wr',dupN,'дубли']].forEach(([c,n,l])=>sg.appendChild(el('div','stat '+c,'<b>'+nf.format(n)+'</b><small>'+l+'</small>')));
 const rej=mine.filter(x=>x.verdict==='foreign'||x.verdict==='dupx'),rl=$('#rejList');rl.innerHTML='';
 if(rej.length)rl.appendChild(el('div','warnbar err','<span>🚨</span><div><b>К отказу: '+rej.length+'</b>'+rej.slice(0,4).map(r=>esc(r.raw.replace(/\u001d/g,'␝').slice(0,40))).join('<br>')+(rej.length>4?'<br>…ещё '+(rej.length-4):'')+'</div>'));
 else if(mine.length)rl.appendChild(el('div','warnbar ok','<span>✅</span><div><b>Расхождений нет</b>Все сканы накладной опознаны и уникальны.</div>'));
 else rl.appendChild(el('div','hint','По накладной ещё нет сканов. Отсканируй и нажми «В журнал».'));
 const exp=expList(S.active),eb=$('#expBox');
 eb.innerHTML=exp.length?'<div class="warnbar ok"><span>🎯</span><div><b>Загружено '+exp.length+' ожидаемых марок</b>Любая марка вне списка = чужая.</div></div><div class="hex" style="margin-top:9px;max-height:140px">'+exp.slice(0,40).map((e,i)=>'<b>'+String(i+1).padStart(2,'0')+'</b>  '+esc(String(e).replace(/\u001d/g,'␝'))).join('\n')+(exp.length>40?'\n<i>…ещё '+(exp.length-40)+'</i>':'')+'</div>'
  :'<div class="hint">Список ожидаемых не загружен: сверка идёт по алкокоду / GTIN. Если инспектор найдёт массив марок в ответе dxbx — одной кнопкой примем сюда.</div>';
 $('#clearExp').disabled=!exp.length;}
function summaryText(){const inv=activeInv();if(!inv)return 'Нет активной накладной';
 const mine=S.scans.filter(x=>String(x.invoiceId)===String(S.active));
 const ok=mine.filter(x=>x.verdict==='ok').length,rej=mine.filter(x=>x.verdict==='foreign'||x.verdict==='dupx'),dup=mine.filter(x=>x.verdict==='dup').length;
 let t='МАРКА·ЛАБ · сверка приёмки\nНакладная № '+inv.invoiceNumber+' от '+inv.date+'\n'+inv.supplier+'\nСтатус DocsInBox: '+inv.status+'\n\n';
 (inv.items||[]).forEach(it=>{t+='• '+String(it.name).replace(/^i\s+/,'')+'\n  по документу: '+(it.qtyActual||'—')+' '+it.unit+'\n';});
 t+='\nОтсканировано уникальных: '+ok+'\nДублей внутри: '+dup+'\nК отказу: '+rej.length+'\n';
 rej.forEach(r=>{t+='  ✕ '+r.raw.replace(/\u001d/g,'<GS>')+'\n';});
 t+='\n→ В DocsInBox «Кол. факт» = '+ok+(rej.length?' и «Принять с расхождением»':' и «Принять полностью»')+'\nЛегальность марок подтверждает приложение DocsInBox (ЕГАИС/ЧЗ).';
 return t;}
function renderInvSel(){const sel=$('#invSel');sel.innerHTML='';
 S.invoices.forEach(iv=>{const alko=(iv.items||[]).some(it=>/\(\d{19}\)/.test(it.name||''));
  const o=el('option',null,(alko?'🍷 ':'📦 ')+(iv.invoiceNumber||iv.id)+' · '+iv.supplier.split('(')[0].trim().slice(0,26)+' · '+iv.date.slice(0,10));o.value=iv.id;sel.appendChild(o);});
 sel.value=S.active;
 const ji=$('#ji');ji.innerHTML='<option value="">Все накладные</option>';
 S.invoices.forEach(iv=>{const o=el('option',null,(iv.invoiceNumber||iv.id)+' · '+iv.supplier.split('(')[0].trim().slice(0,22));o.value=iv.id;ji.appendChild(o);});
 ji.value=S.set.i||'';renderCounts();}
/* ---------- инспектор ---------- */
function deepWalk(node,path,out,depth){if(depth>14)return;
 if(typeof node==='string'){const s=node.trim();
  if((s[0]==='{'||s[0]==='[')&&s.length>2){try{deepWalk(JSON.parse(s),path+'⟨json⟩',out,depth+1);return;}catch(e){}}
  out.push({path,value:node});return;}
 if(Array.isArray(node)){node.forEach((v,i)=>deepWalk(v,path+'['+i+']',out,depth+1));return;}
 if(node&&typeof node==='object'){Object.keys(node).forEach(k=>deepWalk(node[k],path?path+'.'+k:k,out,depth+1));}}
const EXT=[
 {id:'alko',name:'Алкокод ЕГАИС (19 цифр)',hint:'код вида продукции, одинаков у всех бутылок позиции',fn:s=>{const o=[];[...s.matchAll(/\d{19,}/g)].forEach(m=>{const r=m[0];for(let i=0;i+19<=r.length;i++){const v=r.substr(i,19);if(/^(01|03)/.test(v))o.push(v);}});return o;}},
 {id:'kiz',name:'КИЗ / GS1 (01+GTIN+21+серийник)',hint:'похоже на полную марку ЧЗ',fn:s=>[...s.matchAll(/01\d{14}21[^\s]{3,40}/g)].map(m=>m[0])},
 {id:'marka',name:'Серия + номер ФСМ (10 цифр)',hint:'кандидат в уникальный номер акцизной марки',fn:s=>{const o=[];[...s.matchAll(/\d{10,}/g)].forEach(m=>{const r=m[0];if(r.length===10)o.push(r);else for(let i=19;i+10<=r.length;i++)o.push(r.substr(i,10));});return o;}},
 {id:'spravka',name:'Справка Б (ДДММГГ/рег/№)',hint:'связывает товарную накладную с ТТН ЕГАИС',fn:s=>[...s.matchAll(/\d{6}\/\d{2}\/\d{5}/g)].map(m=>m[0])},
 {id:'gtin',name:'GTIN / EAN (13–14 цифр)',hint:'артикул-штрихкод поставщика',fn:s=>[...s.matchAll(/\d{13,14}/g)].map(m=>m[0]).filter(gtinCheck)}
];
function runProbe(){const txt=$('#probeTxt').value.trim(),out=$('#probeOut');out.innerHTML='';
 if(!txt){out.appendChild(el('div','warnbar err','<span>⚠</span><div><b>Пусто</b>Вставь JSON ответа или нажми «Пример».</div>'));return;}
 let root;try{root=JSON.parse(txt);}catch(e){root={text:txt};}
 const flat=[];deepWalk(root,'',flat,0);
 const groups=new Map();
 flat.forEach(({path,value})=>EXT.forEach(p=>{
  const vals=p.fn(value);if(!vals.length)return;
  const base=path.replace(/\[\d+\]/g,'[]'),key=p.id+'|'+base;
  if(!groups.has(key))groups.set(key,{p,base,vals:new Set(),paths:new Set()});
  const g=groups.get(key);vals.forEach(v=>g.vals.add(v));g.paths.add(path);}));
 if(!groups.size){out.appendChild(el('div','warnbar','<span>🔍</span><div><b>Ничего похожего на марки</b>Строк просмотрено: '+flat.length+'. Ищи другой запрос: окно маркировки, «Связанный УПД», WebSocket.</div>'));return;}
 const arr=[...groups.values()].sort((a,b)=>b.vals.size-a.vals.size);
 out.appendChild(el('div','warnbar ok','<span>🎯</span><div><b>Групп: '+arr.length+'</b>Строк просмотрено: '+flat.length+'. Самая большая — кандидат в список ожидаемых марок.</div>'));
 arr.forEach(g=>{const vals=[...g.vals],d=el('div','find');
  d.appendChild(el('div','cnt',String(vals.length)));
  const bd=el('div','bd');bd.appendChild(el('b',null,esc(g.p.name)));bd.appendChild(el('code',null,esc(g.base||'(корень)')));
  bd.appendChild(el('small',null,esc(g.p.hint)+' · пример: '+vals.slice(0,3).join(' · ').slice(0,140)));d.appendChild(bd);
  const acts=el('div');acts.style.cssText='display:flex;flex-direction:column;gap:6px';
  const b1=el('button','btn sm gh','Путь');b1.onclick=()=>copy([...g.paths][0]);
  const b2=el('button','btn ok sm','Принять');b2.title='В ожидаемые марки активной накладной';
  b2.onclick=()=>{S.expected[String(S.active)]=vals.slice();save();renderMatch();Snd.good();toast('Принято '+vals.length+' марок','ok');
   document.getElementById('match').scrollIntoView({behavior:'smooth'});};
  acts.append(b1,b2);d.appendChild(acts);out.appendChild(d);});
 if(arr[0]&&arr[0].vals.size>=5)out.appendChild(el('div','hint','Похоже на массив марок: <code>'+esc(arr[0].base)+'</code> — '+arr[0].vals.size+' уникальных. «Принять» переведёт сверку на полный набор.'));}
const PROBE_SAMPLE=JSON.stringify({url:'https://dxbx.ru/index#app/edit/invoice/83716705',status:200,
 body:JSON.stringify({id:83716705,number:'4/00093784',supplier:{inn:'7810027596',name:'ООО "ЛУДИНГ-СПб"'},
  items:[{code:'0100607027400000095',name:'i Вино … "Саперави" ШАТО БЕЛЬБЕК',qtyDoc:36,qtyFact:36,spravka:'261219/78/00931',
   marks:['010060702740000009532515148374000750','010060702740000009532515148391000750','010060702740000009532515148407000750','010060702740000009532515148414000750','010060702740000009532515148421000750','010060702740000009532515148438000750','010060702740000009532515148445000750','010060702740000009532515148452000750']}]})},null,1);
/* ---------- прогон ---------- */
const STAGES=[['login','Логин в dxbx.ru','#loginForm_login → password → submit'],['list','Список накладных','index#app/list/invoice → #listTable tr[id]'],
 ['open','Открытие накладной','index#app/edit/invoice/<id> прямой ссылкой'],['cols','Колонки по заголовкам','«Номенклатура», «Кол. пост.», «Кол. факт», «Цена»'],
 ['xhr','Перехват ответов','page.on(response) + on(websocket) → debug/xhr-full-<id>.json'],['merge','Слияние и запись','data/deliveries.json, старые вне окна сохраняются']];
let running=false,timers=[];
function renderStages(){const b=$('#stages');b.innerHTML='';
 STAGES.forEach(([id,t,s],i)=>{const d=el('div','stg');d.dataset.id=id;d.innerHTML='<div class="dot">'+(i+1)+'</div><div class="bd"><b>'+esc(t)+'</b><small>'+esc(s)+'</small></div>';b.appendChild(d);});}
function logLine(t,c){const l=$('#runLog');l.innerHTML+='<span class="t">'+new Date().toLocaleTimeString('ru-RU')+'</span>  <span class="'+(c||'')+'">'+t+'</span>\n';l.scrollTop=l.scrollHeight;}
function stopRun(){running=false;timers.forEach(clearTimeout);timers=[];$('#runState').textContent='остановлен';$$('.stg').forEach(s=>s.classList.remove('run','done','fail'));$('#runGo').disabled=false;}
function runPipeline(){if(running)return;running=true;$('#runGo').disabled=true;$('#runLog').innerHTML='';$('#runState').textContent='идёт…';
 $$('.stg').forEach(s=>s.classList.remove('run','done','fail'));
 logLine('▶ старт конвейера (симуляция этапов Playwright)','v');logLine('браузер не логинится в dxbx — это делает GitHub Actions','t');
 let i=0;const step=()=>{if(!running)return;
  if(i>0){const p=$('.stg[data-id="'+STAGES[i-1][0]+'"]');p.classList.remove('run');p.classList.add('done');}
  if(i>=STAGES.length){running=false;$('#runGo').disabled=false;$('#runState').textContent='завершён';
   logLine('✔ готово · накладных: '+S.invoices.length,'g');logLine('далее: инспектор → поиск марок → сверка','v');Snd.good();return;}
  const[id]=STAGES[i];$('.stg[data-id="'+id+'"]').classList.add('run');
  const msgs={login:'🔐 вход под барменским аккаунтом (Secrets)',list:'📋 накладных в наборе: '+S.invoices.length,
   open:'🔍 прямые ссылки, до 60 за 21 день',cols:'🧮 сопоставление заголовков таблицы',
   xhr:'📡 JSON/WS без обрезки для алкогольных ТТН',merge:'💾 слияние с предыдущим снимком'};
  logLine(msgs[id]||id,id==='xhr'?'a':'');
  if(id==='cols'){const ok=$('#rxFix').checked;logLine(ok?'  «Кол. пост.» сопоставлена (фикс включён)':'  ⚠ «Кол. пост.» НЕ сопоставлена — qtyExpected пустой',ok?'g':'r');}
  i++;timers.push(setTimeout(step,600));};step();}
const HEADS=['Номер','Номенклатура','Ед. изм.','Кол. пост.','Кол. факт','Цена','Сумма'];
const RX_OLD=/(кол.*по ст|по документ|отгруз)/i,RX_NEW=/(кол.*пост|по документ|отгруз|постав)/i;
function renderRegex(){const fix=$('#rxFix').checked,b=$('#regex');b.innerHTML='';
 [['Как в скрипте сейчас',RX_OLD],['С фиксом',RX_NEW]].forEach(([t,re],idx)=>{
  const d=el('div','rx');d.appendChild(el('b',null,esc(t)));d.appendChild(el('code',null,esc(re.toString())));
  const hs=el('div','heads');
  HEADS.forEach(h=>{const m=re.test(h),tgt=/пост/i.test(h);hs.appendChild(el('span','hd '+(tgt?(m?'m':'x'):(m?'m':'')),esc(h)+(m?' ✓':'')));});
  d.appendChild(hs);
  const hit=re.test('Кол. пост.');
  d.appendChild(el('div','hint','«Кол. пост.» → <b style="color:'+(hit?'var(--ok)':'var(--red)')+'">'+(hit?'сопоставлено':'пропущено')+'</b>'));
  if(idx===1&&fix)d.style.borderColor='color-mix(in srgb,var(--ok) 45%,transparent)';
  b.appendChild(d);});}
function ingest(arr,label){if(!Array.isArray(arr)||!arr.length){toast('Нет массива накладных','err');return;}
 const cl=arr.filter(x=>x&&x.id).map(x=>({id:String(x.id),date:x.date||'',supplier:x.supplier||'',status:x.status||'',invoiceNumber:x.invoiceNumber||'',items:Array.isArray(x.items)?x.items:[]}));
 if(!cl.length){toast('Нет накладных с id','err');return;}
 S.invoices=cl;if(!invById(S.active))S.active=cl[0].id;
 recomputeAll();save();renderInvSel();renderJournal();renderMatch();logLine('✔ загружено: '+cl.length+' ('+label+')','g');toast('Накладных: '+cl.length,'ok');}
/* ---------- фон / reveals ---------- */
(function(){const aur=$('#aur'),ros=$('#rosette');let tk=false;
 const on=()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=window.scrollY||0;aur.style.transform='translate3d(0,'+(y*-.045).toFixed(1)+'px,0)';if(ros)ros.style.marginTop=(y*.06).toFixed(1)+'px';tk=false;});};
 window.addEventListener('scroll',on,{passive:true});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.06});
 $$('.sec').forEach(s=>io.observe(s));
 const links=$$('.rail a');
 const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.dataset.s===e.target.id));
  const c=getComputedStyle(e.target).getPropertyValue('--sec').trim();if(c)document.documentElement.style.setProperty('--sec',c);}}),{rootMargin:'-25% 0px -60% 0px'});
 $$('.sec').forEach(s=>spy.observe(s));
 setTimeout(()=>$$('.sec').forEach((s,i)=>setTimeout(()=>s.classList.add('in'),i*70)),80);})();
/* ---------- пульт / пресеты ---------- */
const PRESETS={flat:{rot:0,zoom:1,con:110,bri:105,thr:0,res:1400,inv:false,sharp:false},
 curve:{rot:-4,zoom:1.5,con:190,bri:95,thr:150,res:1800,inv:false,sharp:true},
 dark:{rot:0,zoom:1.2,con:150,bri:165,thr:0,res:1600,inv:false,sharp:true},
 tiny:{rot:0,zoom:2.4,con:135,bri:100,thr:0,res:2000,inv:false,sharp:true}};
function buildFmt(){const b=$('#fmts');b.innerHTML='';
 FN.forEach(f=>{const c=el('button','chip',esc(FL[f]));c.setAttribute('aria-pressed',String(S.ctl.fmt.includes(f)));
  c.onclick=()=>{const i=S.ctl.fmt.indexOf(f);
   if(i>=0){if(S.ctl.fmt.length===1){toast('Хотя бы один формат','err');return;}S.ctl.fmt.splice(i,1);}else S.ctl.fmt.push(f);
   c.setAttribute('aria-pressed',String(S.ctl.fmt.includes(f)));save();rebuildNative();refresh();};
  b.appendChild(c);});}
/* ---------- wiring ---------- */
function wire(){
 const applyTheme=()=>{document.documentElement.dataset.theme=S.set.theme;$('#thBtn').setAttribute('aria-pressed',String(S.set.theme==='light'));
  document.querySelector('meta[name=theme-color]').setAttribute('content',S.set.theme==='light'?'#EFE6DA':'#150C13');};
 applyTheme();$('#thBtn').onclick=()=>{S.set.theme=S.set.theme==='light'?'dark':'light';applyTheme();save();Snd.tick();};
 const applySnd=()=>{Snd.set(S.set.sound);$('#sndBtn').setAttribute('aria-pressed',String(S.set.sound));$('#sndBtn').textContent=S.set.sound?'🔊':'🔇';};
 applySnd();$('#sndBtn').onclick=()=>{S.set.sound=!S.set.sound;applySnd();save();if(S.set.sound)Snd.tick();};
 $('#goScan').onclick=()=>{document.getElementById('scan').scrollIntoView({behavior:'smooth'});if(srcMode==='raw')setSrc('test');setTimeout(()=>runDecode(true),320);};
 $('#invSel').onchange=e=>{S.active=e.target.value;save();renderMatch();Snd.tick();};
 $$('#srcTabs .tab').forEach(t=>t.onclick=()=>{setSrc(t.dataset.src);Snd.tick();});
 $('#pickFile').onclick=()=>$('#fileInp').click();
 $('#fileInp').onchange=e=>{if(e.target.files[0])loadFile(e.target.files[0]);e.target.value='';};
 $('#pasteClip').onclick=async()=>{try{if(navigator.clipboard?.read){const its=await navigator.clipboard.read();
   for(const it of its){const t=it.types.find(x=>x.startsWith('image/'));if(t){const b=await it.getType(t);loadFile(new File([b],'clip.png',{type:t}));return;}}
   toast('В буфере нет картинки','err');}else toast('Браузер не читает буфер — Ctrl+V','err');}catch(e){toast('Буфер не дан — Ctrl+V','err');}};
 window.addEventListener('paste',e=>{const its=e.clipboardData?.items;if(!its)return;
  for(const it of its)if(it.type?.startsWith('image/')){const f=it.getAsFile();if(f){loadFile(f);e.preventDefault();return;}}});
 const stage=$('#stage'),drop=$('#drop');
 ['dragenter','dragover'].forEach(ev=>stage.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('on');}));
 ['dragleave','drop'].forEach(ev=>stage.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('on');}));
 stage.addEventListener('drop',e=>{const f=e.dataTransfer.files?.[0];if(f)loadFile(f);});
 $('#decBtn').onclick=()=>runDecode(true);
 $('#stopCam').onclick=()=>{stopCam();setSrc('test');toast('Камера остановлена');};
 $('#torchBtn').onclick=async()=>{if(!camStream)return;const tr=camStream.getVideoTracks()[0];
  const on=$('#torchBtn').getAttribute('aria-pressed')==='true';
  try{await tr.applyConstraints({advanced:[{torch:!on}]});$('#torchBtn').setAttribute('aria-pressed',String(!on));}catch(e){toast('Фонарик не поддерживается','err');}};
 $('#rawGo').onclick=()=>{let v=$('#rawInp').value.replace(/␝/g,GS).replace(/\\u001d/gi,GS).replace(/\\x1d/gi,GS).replace(/<GS>/gi,GS).replace(/␞/g,'\u001e').trim();
  if(!v){toast('Пустая строка','err');return;}setResult(v,'RAW','','manual');Snd.decode();
  const m=matchScan(analyze(v),S.active);if(m.verdict==='ok')Snd.good();else if(m.verdict==='foreign'||m.verdict==='dupx')Snd.bad();};
 $('#rawSample').onclick=()=>{$('#rawInp').value='010060702740000009532515148374000750';$('#rawGo').click();};
 $('#rawSample2').onclick=()=>{$('#rawInp').value='0104610359543682215K!qzA␝91EE06␝92dGVzdA==';$('#rawGo').click();};
 $('#copyRaw').onclick=()=>current&&copy(current.raw);
 $('#addScan').onclick=()=>{if(!current){toast('Нечего добавлять','err');return;}addScan(current.raw,current.format,current.source);};
 ['cRot','cZoom','cCon','cBri','cThr','cRes'].forEach(id=>$('#'+id).addEventListener('input',()=>{ctlRead();refresh();}));
 ['cInv','cSharp','cRoi','cAuto'].forEach(id=>$('#'+id).addEventListener('change',()=>{ctlRead();drawRoi();refresh();}));
 $('#cReset').onclick=()=>{Object.assign(S.ctl,{rot:0,zoom:1,con:100,bri:100,thr:0,res:1400,inv:false,sharp:false,roi:false});roiRect={x:.2,y:.2,w:.6,h:.6};ctlWrite();drawRoi();refresh();toast('Пульт сброшен');};
 $('#cRand').onclick=()=>{Object.assign(S.ctl,{rot:Math.round(Math.random()*40-20),zoom:+(0.8+Math.random()*1.5).toFixed(2),con:Math.round(80+Math.random()*140),bri:Math.round(70+Math.random()*90),thr:Math.random()<.5?0:Math.round(90+Math.random()*110),inv:Math.random()<.2,sharp:Math.random()<.6});ctlWrite();refresh();toast('Случайная обработка');};
 $('#cPng').onclick=()=>{if(cv.hidden||!cv.width){toast('Нет картинки','err');return;}
  cv.toBlob(b=>{if(!b){toast('Не сохранилось','err');return;}const u=URL.createObjectURL(b),a=el('a');a.href=u;a.download='markalab-'+Date.now()+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);toast('PNG сохранён','ok');});};
 $$('[data-preset]').forEach(b=>b.onclick=()=>{Object.assign(S.ctl,PRESETS[b.dataset.preset]);ctlWrite();refresh();Snd.tick();toast('Пресет: '+b.textContent);});
 const roi=$('#roi');
 roi.addEventListener('pointerdown',e=>{if(!S.ctl.roi)return;roi.setPointerCapture(e.pointerId);
  const r=roi.getBoundingClientRect();roiDrag={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};roiRect={x:roiDrag.x,y:roiDrag.y,w:.02,h:.02};drawRoi();});
 roi.addEventListener('pointermove',e=>{if(!roiDrag)return;const r=roi.getBoundingClientRect();
  const x=clamp((e.clientX-r.left)/r.width,0,1),y=clamp((e.clientY-r.top)/r.height,0,1);
  roiRect={x:Math.min(roiDrag.x,x),y:Math.min(roiDrag.y,y),w:Math.abs(x-roiDrag.x),h:Math.abs(y-roiDrag.y)};drawRoi();});
 const endRoi=()=>{if(!roiDrag)return;roiDrag=null;if(roiRect.w<.05||roiRect.h<.05)roiRect={x:.15,y:.15,w:.7,h:.7};drawRoi();refresh();};
 roi.addEventListener('pointerup',endRoi);roi.addEventListener('pointercancel',endRoi);
 $('#jq').addEventListener('input',debounce(e=>{S.set.q=e.target.value;activeView='';save();renderJournal();renderViews();},180));
 $('#jf').onchange=e=>{S.set.f=e.target.value;activeView='';save();renderJournal();renderViews();};
 $('#ji').onchange=e=>{S.set.i=e.target.value;activeView='';save();renderJournal();renderViews();};
 $('#js').onchange=e=>{S.set.sort=e.target.value;save();renderJournal();};
 $('#addManual').onclick=()=>{setSrc('raw');document.getElementById('scan').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#rawInp').focus(),300);};
 $('#rematch').onclick=()=>{recomputeAll();save();renderJournal();renderMatch();toast('Сверка пересчитана','ok');Snd.tick();};
 $('#bulkClr').onclick=()=>{selection.clear();renderJournal();};
 $('#bulkDel').onclick=()=>delScans([...selection]);
 $('#bulkInv').onclick=()=>{const n=selection.size;S.scans.forEach(s=>{if(selection.has(s.id))s.invoiceId=String(S.active);});recomputeAll();save();renderJournal();renderMatch();toast('Привязано: '+n,'ok');};
 $('#expJson').onclick=()=>download('markalab-journal.json',JSON.stringify(jView().map(r=>({id:r.id,time:new Date(r.ts).toISOString(),format:r.format,raw:r.raw,invoiceId:r.invoiceId,verdict:r.verdict,product:r.itemName,note:r.note,fields:analyze(r.raw).fields})),null,1),'application/json');
 $('#expCsv').onclick=()=>{const rows=[['Время','Формат','Вердикт','Накладная','Продукт','Строка','Заметка']];
  jView().forEach(r=>{const iv=invById(r.invoiceId);rows.push([new Date(r.ts).toLocaleString('ru-RU'),FL[r.format]||r.format,VL[r.verdict],iv?iv.invoiceNumber:'',(r.itemName||'').replace(/^i\s+/,''),r.raw.replace(/\u001d/g,'<GS>'),r.note||'']);});
  download('markalab-journal.csv','\uFEFF'+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(';')).join('\r\n'),'text/csv;charset=utf-8');};
 $('#copySum').onclick=()=>copy(summaryText());
 $('#clearExp').onclick=()=>{delete S.expected[String(S.active)];save();renderMatch();toast('Ожидаемые очищены');};
 $('#dClose').onclick=closeDrawer;$('#scrim').onclick=closeDrawer;
 $('#dCopy').onclick=()=>{const r=S.scans.find(x=>x.id===drawerId);if(r)copy(r.raw);};
 $('#dUse').onclick=()=>{const r=S.scans.find(x=>x.id===drawerId);if(!r)return;setSrc('raw');$('#rawInp').value=r.raw.replace(/\u001d/g,'␝');$('#rawGo').click();closeDrawer();document.getElementById('scan').scrollIntoView({behavior:'smooth'});};
 $('#dDel').onclick=()=>{const id=drawerId;closeDrawer();delScans([id]);};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();drop.classList.remove('on');}
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&e.target.id==='rawInp'){e.preventDefault();$('#rawGo').click();}});
 $('#probeGo').onclick=runProbe;
 $('#probeSample').onclick=()=>{$('#probeTxt').value=PROBE_SAMPLE;runProbe();toast('Пример загружен');};
 $('#probeClear').onclick=()=>{$('#probeTxt').value='';$('#probeOut').innerHTML='';};
 $('#probeFile').onclick=()=>$('#probeInp').click();
 $('#probeInp').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>{$('#probeTxt').value=String(fr.result).slice(0,900000);runProbe();};fr.readAsText(f);e.target.value='';};
 $('#runGo').onclick=runPipeline;$('#runStop').onclick=()=>{stopRun();$('#runLog').innerHTML='';toast('Сброшено');};
 $('#rxFix').onchange=()=>{renderRegex();logLine($('#rxFix').checked?'фикс регулярки включён':'фикс выключен — «Кол. пост.» теряется',$('#rxFix').checked?'g':'r');};
 $('#loadUrl').onclick=async()=>{const u=$('#dataUrl').value.trim();if(!u){toast('Пустой URL','err');return;}
  logLine('GET '+esc(u),'v');$('#loadUrl').disabled=true;
  try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);ingest(await r.json(),'URL');}
  catch(e){logLine('✕ '+esc(e.message)+' — остаёмся на демо','r');toast('Не загрузилось: '+e.message,'err');}
  finally{$('#loadUrl').disabled=false;}};
 $('#loadFile').onclick=()=>$('#dataInp').click();
 $('#dataInp').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();
  fr.onload=()=>{try{ingest(JSON.parse(String(fr.result)),'файл');}catch(err){toast('Битый JSON: '+err.message,'err');}};fr.readAsText(f);e.target.value='';};
 $('#loadDemo').onclick=()=>ingest(SEED.slice(),'демо');
 window.addEventListener('beforeunload',stopCam);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&srcMode==='cam')stopCam();});
}
/* ---------- старт ---------- */
async function boot(){buildFmt();ctlWrite();renderStages();renderRegex();renderInvSel();renderViews();syncTb();
 recomputeAll();renderJournal();testCv=makeTestLabel();wire();drawRoi();setSrc('test');renderAnatomy();renderMatch();
 logLine('лаборатория готова · накладных: '+S.invoices.length+' · сканов: '+S.scans.length,'g');
 logLine('тест-этикетка EAN-13 4610359543682 сгенерирована локально','v');
 await initEngines();
 if(srcMode==='test'){refresh();await runDecode(false);}
 if(!current&&S.scans[0])setResult(S.scans[0].raw,S.scans[0].format,'','seed');
 renderAnatomy();renderMatch();renderCounts();}
boot();
})();

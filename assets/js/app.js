/* StyleSeason app
   Single-page app: five views rendered into <main id="app">, state kept in S and persisted to localStorage.
   The AI Stylist uses a live model when the host provides one (window.claude), otherwise the built-in stylist. */
(function () {
'use strict';

/* ---------- Data (recovered from the original StyleSeason app) ---------- */
const SEASONS=[
 {id:'spring',name:'Spring Blossom',short:'Spring',desc:'Light layers, denim, linen and gentle floral notes.',sw:['#E7D7CC','#D7E2D4','#B8C8D6']},
 {id:'summer',name:'Summer Solstice',short:'Summer',desc:'Breathable cotton, linen shirts and sun-warmed neutrals.',sw:['#F2E7CB','#D9A26F','#A9C7D7']},
 {id:'autumn',name:'Autumn Palette',short:'Autumn',desc:'Soft knits, trench layers, boots and earthy tones.',sw:['#A46F4F','#6C594A','#D7C8AE']},
 {id:'winter',name:'Winter Cashmere',short:'Winter',desc:'Wool coats, warm scarves, sturdy boots and rich layers.',sw:['#29384A','#78776F','#E9DDC8']}];
const CATS={casual:'Casual Everyday',formal:'Formal',streetwear:'Modern Streetwear',sport:'Refined Sport',classic:'Timeless Classic',oldMoney:'Old Money Heritage'};
const OUTFITS=[
{id:'01',name:'Cashmere Overcoat & Silk Scarf',cat:'oldMoney',season:'autumn',gender:'women',desc:'A tailored double-faced cashmere overcoat draped gracefully over crisp neutral trousers with a patterned mulberry silk neckerchief.',acc:'Leather top-handle bag and gold signet ring',advice:'Drape the coat over shoulders for an effortless layered silhouette',palette:['#D8CBBF','#1A1A1A','#8C6239']},
{id:'02',name:'Tailored Navy Wool Suit',cat:'formal',season:'winter',gender:'men',trending:true,desc:'Impeccably tailored Super 130s midnight navy two-piece suit crafted from pure virgin wool with structured roped shoulders.',acc:'Mother-of-pearl cufflinks and black oxford shoes',advice:'Pair with a crisp double-cuff shirt and pocket square',palette:['#1B263B','#FFFFFF','#415A77']},
{id:'03',name:'Linen Resort Shirt & Chinos',cat:'casual',season:'summer',gender:'men',desc:'Relaxed breathable ivory linen camp-collar shirt styled with straight-leg ecru cotton chinos for relaxed coastal comfort.',acc:'Braided leather belt and tortoise sunglasses',advice:'Roll cuffs twice above the ankle for casual coastal air',palette:['#E0A96D','#F7F7F7','#778DA9']},
{id:'04',name:'Pleated Silk Slip & Trench',cat:'classic',season:'spring',gender:'women',desc:'Sunray-pleated lilac silk slip dress layered under a timeless water-repellent gabardine raglan-sleeve heritage trench coat.',acc:'Kitten heel mules and structured mini tote',advice:'Belt the trench tightly to accentuate the waistline',palette:['#CDB4DB','#BDE0FE','#EAE2B7']},
{id:'05',name:'Oversized Boxy Blazer & Cargo',cat:'streetwear',season:'autumn',gender:'women',desc:'Structured drop-shoulder wool blend blazer worn over a ribbed mock-neck with wide-leg relaxed technical cargo trousers.',acc:'Chunky platform loafers and silver chain choker',advice:'Leave blazer unbuttoned to balance the wide-leg proportions',palette:['#333333','#8D8741','#D4A373']},
{id:'06',name:'Merino Quarter-Zip & Tech Trouser',cat:'sport',season:'spring',gender:'men',desc:'Fine-gauge merino wool quarter-zip pullover combined with stretch woven water-resistant tapered technical trousers.',acc:'Minimalist white leather court trainers and canvas duffle',advice:'Zip collar midway over a clean white crew-neck tee',palette:['#2B2D42','#8D99AE','#EDF2F4']},
{id:'07',name:'Monochrome Cable-Knit & Slacks',cat:'oldMoney',season:'winter',gender:'men',desc:'Chunky pure wool fisherman cable-knit jumper paired with pleated flannel trousers in rich charcoal melange.',acc:'Vintage brass dress watch and suede Chelsea boots',advice:'Layer with a collared Oxford shirt poking through the neckline',palette:['#FAF0CA','#0D3B66','#F4D35E']},
{id:'08',name:'Ribbed Knit Midi & Leather Boots',cat:'classic',season:'autumn',gender:'women',desc:'Form-skimming long-sleeve ribbed merino knit midi dress in rich toffee with high equestrian pull-on leather boots.',acc:'Croc-embossed saddle bag and gold hoop earrings',advice:'Add a slim tonal leather belt to define the natural waist',palette:['#6F1D1B','#BB9457','#43281C']},
{id:'09',name:'Tailored Linen Suit & Loafers',cat:'formal',season:'summer',gender:'men',desc:'Unstructured sand-colored Irish linen suit jacket with matching drawstring waist tailored trousers.',acc:'Unlined suede penny loafers and woven panama hat',advice:'Wear sockless with loafers to highlight the summery drape',palette:['#E9D8A6','#0A9396','#EE9B00']},
{id:'10',name:'Cropped Tweed Jacket & Denim',cat:'oldMoney',season:'spring',gender:'women',desc:'Bouclé cropped collarless jacket with crest buttons paired with high-waisted raw hem vintage-wash straight jeans.',acc:'Quilted crossbody bag and cap-toe ballet flats',advice:'Push sleeves up slightly and layer delicate gold chain bracelets',palette:['#F4F1DE','#E07A5F','#3D405B']},
{id:'11',name:'Heavyweight Fleece Hoodie & Nylon Track',cat:'streetwear',season:'winter',gender:'men',desc:'500gsm custom-milled loopback cotton hoodie layered under a matte ripstop nylon insulated vest with cuffed joggers.',acc:'Gore-Tex trail runners and ribbed beanie',advice:'Tuck inner shirt and keep cords loose for relaxed street silhouette',palette:['#22223B','#4A4E69','#9A8C98']},
{id:'12',name:'Pleated Tennis Dress & Knit Pullover',cat:'sport',season:'summer',gender:'women',desc:'Performance moisture-wicking A-line tennis dress with contrast collar paired with a soft cotton sweater draped across shoulders.',acc:'Retro visor and classic court canvas sneakers',advice:'Knot the sweater loosely around chest for varsity aesthetic',palette:['#FFFFFF','#1D3557','#A8DADC']}];
const GARMENTS=[
{id:'tee',name:'Cotton crew T-shirt',slot:'top',shape:'tee',desc:'A heavyweight cotton crew with a clean, easy silhouette.',colors:[['Cream','#E9DDC8'],['Black','#242321'],['Navy','#27364B'],['Olive','#68704D'],['Burgundy','#713B45']]},
{id:'linen-shirt',name:'Linen button-up',slot:'top',shape:'shirt',desc:'Airy linen with a relaxed collar and natural texture.',colors:[['Sky Blue','#A9C7D7']]},
{id:'knit',name:'Merino crew sweater',slot:'top',shape:'knit',desc:'Soft oatmeal merino knit for an understated layer.',colors:[['Oatmeal','#C8BBA5']]},
{id:'jeans',name:'Straight denim jeans',slot:'bottom',shape:'pants',desc:'Mid-indigo denim with a timeless straight-leg fit.',colors:[['Indigo','#405570']]},
{id:'chinos',name:'Cotton chinos',slot:'bottom',shape:'pants',desc:'Versatile taupe cotton trousers with a neat finish.',colors:[['Taupe','#A59378']]},
{id:'trench',name:'Cotton trench coat',slot:'outerwear',shape:'coat',desc:'A sand-coloured layer with a softly structured shape.',colors:[['Sand','#C6B092']]},
{id:'sneakers',name:'Leather court sneakers',slot:'shoes',shape:'sneaker',desc:'Minimal white leather trainers, an easy everyday finish.',colors:[['White','#F2F0EA']]},
{id:'boots',name:'Leather Chelsea boots',slot:'shoes',shape:'boot',desc:'Polished brown leather boots for cooler days.',colors:[['Chocolate','#51382F']]},
{id:'tote',name:'Leather tote & belt',slot:'accessories',shape:'bag',desc:'Quietly practical leather accessories in rich brown.',colors:[['Chocolate','#51382F']]},
{id:'scarf',name:'Silk print scarf',slot:'accessories',shape:'scarf',desc:'A small silk accent in a muted burgundy and cream print.',colors:[['Burgundy','#713B45']]},
{id:'watch',name:'Brass watch & leather belt',slot:'accessories',shape:'watch',desc:'Warm metal and leather details for a considered finish.',colors:[['Brass','#A87D45']]}];
const SLOTS=[['top','Top'],['bottom','Bottom'],['outerwear','Outerwear'],['shoes','Shoes'],['accessories','Accessory']];
const NAMED_COLORS={black:'#1a1a1a',white:'#f5f5f5',cream:'#e9ddc8',beige:'#c8bba5',tan:'#c6b092',brown:'#51382f',navy:'#1b263b',blue:'#415a77',red:'#a63f1f',burgundy:'#713b45',green:'#68704d',olive:'#68704d',grey:'#78776f',gray:'#78776f',pink:'#e8b4c0',purple:'#8a6fa8',lilac:'#cdb4db',yellow:'#f4d35e',orange:'#d98a3d',teal:'#0a9396',mustard:'#d9a62e'};

/* ---------- Colour helpers (HSL is cached: it is called many times per render) ---------- */
const HSL_CACHE=new Map();
function hsl(hex){let c=HSL_CACHE.get(hex);if(c)return c;const n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}c={h,s,l};HSL_CACHE.set(hex,c);return c}
const isNeutral=hex=>{const c=hsl(hex);return c.s<.32||c.l<.13||c.l>.9};
const hueDiff=(a,b)=>{const d=Math.abs(hsl(a).h-hsl(b).h);return d>180?360-d:d};
function pairScore(a,b){if(isNeutral(a)||isNeutral(b))return isNeutral(a)&&isNeutral(b)?.9:.8;const d=hueDiff(a,b);if(d<32)return .85;if(d>150)return .8;if(d>100&&d<140)return .62;return .4}
function harmony(cols){if(cols.length<2)return{score:1,label:'Add more pieces to judge the harmony',cls:'mid'};let t=0,n=0;for(let i=0;i<cols.length;i++)for(let j=i+1;j<cols.length;j++){t+=pairScore(cols[i],cols[j]);n++}const s=t/n;return s>=.75?{score:s,label:'Harmonious: these colours sit well together',cls:'good'}:s>=.55?{score:s,label:'Balanced: a confident, workable mix',cls:'good'}:{score:s,label:'Bold clash: add a neutral piece to calm it down',cls:'mid'}}
function hslToHex(h,s,l){const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)}
const safeHex=h=>/^#[0-9a-fA-F]{6}$/.test(h||'')?h:'#999999';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
const seasonName=id=>SEASONS.find(s=>s.id===id)?.short||id;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ---------- Garment art ---------- */
const SHAPES={
 tee:'<path d="M30 20 42 14Q50 22 58 14L70 20 86 34 76 45 68 39V86H32V39L24 45 14 34Z"/>',
 shirt:'<path d="M30 20 42 14 50 26 58 14 70 20 86 34 76 45 68 39V86H32V39L24 45 14 34Z"/><path d="M50 26V86" stroke="rgba(0,0,0,.25)" fill="none"/>',
 knit:'<path d="M30 20 42 14Q50 22 58 14L70 20 86 36 78 46 68 40V86H32V40L22 46 14 36Z"/><path d="M32 78H68M32 82H68" stroke="rgba(0,0,0,.22)" fill="none"/>',
 pants:'<path d="M30 10H70L75 90H55L50 38 45 90H25Z"/>',
 coat:'<path d="M28 12 42 8 50 22 58 8 72 12 90 30 84 94H16L10 30Z"/><path d="M20 58H80M50 22V94" stroke="rgba(0,0,0,.28)" fill="none"/>',
 sneaker:'<path d="M8 58Q30 58 42 44L54 52Q62 56 90 58L93 72Q50 80 7 72Z"/><path d="M8 70Q50 76 93 70" stroke="rgba(0,0,0,.2)" fill="none"/>',
 boot:'<path d="M34 12H58V52L84 62V82H30Z"/>',
 bag:'<path d="M20 38H80L86 90H14Z"/><path d="M34 38C34 14 66 14 66 38" stroke="currentColor" fill="none" stroke-width="4"/>',
 scarf:'<path d="M34 10H66V48L74 90H56L50 54 44 90H26L34 48Z"/>',
 watch:'<path d="M40 6H60L62 30H38ZM38 70H62L60 94H40Z"/><circle cx="50" cy="50" r="20" stroke="rgba(0,0,0,.3)"/>'};
function garmentSVG(shape,color){const c=safeHex(color);return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" style="color:${c}"><g fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="1" stroke-linejoin="round">${SHAPES[shape]||SHAPES.tee}</g></svg>`}
const CAT_SHAPE={formal:'coat',casual:'shirt',streetwear:'tee',sport:'tee',classic:'coat',oldMoney:'knit'};
function outfitSVG(o,id){const [a,b,c]=o.palette.map(safeHex),g='g'+id+o.id;
 return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/><circle cx="320" cy="70" r="46" fill="${c}" opacity=".55"/><g transform="translate(110 30) scale(1.8)" fill="${b}" stroke="rgba(0,0,0,.3)" stroke-width=".8" stroke-linejoin="round"><g>${SHAPES[CAT_SHAPE[o.cat]]}</g></g><g transform="translate(22 214)">${o.palette.map((p,i)=>`<circle cx="${i*30+12}" cy="12" r="12" fill="${safeHex(p)}" stroke="rgba(255,255,255,.85)" stroke-width="2"/>`).join('')}</g></svg>`}

/* ---------- Storage (validated: bad or foreign data never breaks the app) ---------- */
const store={
 get(k,d){try{const v=localStorage.getItem('ss_'+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem('ss_'+k,JSON.stringify(v))}catch(e){/* private mode or full: keep working in memory */}}};
const OUTFIT_IDS=new Set(OUTFITS.map(o=>o.id));
function loadSaved(){const v=store.get('saved',[]);return Array.isArray(v)?[...new Set(v.map(String).filter(id=>OUTFIT_IDS.has(id)))]:[]}
function loadDesigns(){const v=store.get('designs',[]);if(!Array.isArray(v))return[];
 return v.filter(d=>d&&typeof d.id==='string'&&Array.isArray(d.items)).map(d=>({id:d.id,name:String(d.name||'My look').slice(0,40),
  items:d.items.filter(i=>i&&typeof i==='object').map(i=>({shape:SHAPES[i.shape]?i.shape:'tee',name:String(i.name||''),color:safeHex(i.color),cname:String(i.cname||'')}))}))}
function loadSeason(){const v=store.get('season','all');return v==='all'||SEASONS.some(s=>s.id===v)?v:'all'}

/* ---------- State ---------- */
const S={view:'discover',season:loadSeason(),gender:'all',cat:'all',q:'',saved:loadSaved(),designs:loadDesigns(),chat:[],busy:false,
 tee:0,build:{top:'tee:0',bottom:'jeans:0',outerwear:'trench:0',shoes:'sneakers:0',accessories:'watch:0'},sample:null,mode:'checking'};
const toggleSave=id=>{if(!OUTFIT_IDS.has(id))return;S.saved=S.saved.includes(id)?S.saved.filter(x=>x!==id):[...S.saved,id];store.set('saved',S.saved);updCount()};
const updCount=()=>{$('#savedCount').textContent=S.saved.length+S.designs.length};
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},2200)}

/* ---------- Views ---------- */
const VIEWS=['discover','studio','builder','stylist','saved'];
function go(v){S.view=VIEWS.includes(v)?v:'discover';if(location.hash!=='#'+S.view)history.replaceState(null,'','#'+S.view);render();window.scrollTo({top:0})}

/* Re-rendering replaces the view's DOM; remember which control had focus so keyboard users keep their place. */
const FOCUS_KEYS=['season','gender','cat','tee','save'];
function focusSelector(el){const app=$('#app');if(!el||el===app||!app.contains(el))return null;
 if(el.id==='q')return '#q';
 if(el.tagName!=='BUTTON')return null;
 if(el.dataset.slot!==undefined)return `[data-slot="${CSS.escape(el.dataset.slot)}"][data-k="${CSS.escape(el.dataset.k||'')}"]`;
 for(const k of FOCUS_KEYS)if(el.dataset[k]!==undefined)return `[data-${k}="${CSS.escape(el.dataset[k])}"]`;
 return null}
function render(){
 const app=$('#app'),active=document.activeElement,hadFocus=app.contains(active),sel=focusSelector(active);
 document.querySelectorAll('#nav button').forEach(b=>{if(b.dataset.v===S.view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 try{
  app.innerHTML={discover:vDiscover,studio:vStudio,builder:vBuilder,stylist:vStylist,saved:vSaved}[S.view]();
  ({discover:bDiscover,studio:bStudio,builder:bBuilder,stylist:bStylist,saved:bSaved}[S.view])();
 }catch(err){
  console.error(err);
  app.innerHTML='<div class="empty" style="margin-top:24px">Something went wrong showing this page. <button class="btn small" type="button" data-go="discover">Back to Discover</button></div>';
 }
 updCount();
 if(hadFocus){const el=sel&&$(sel,app);(el||app).focus({preventScroll:true})}
}

function card(o){const sv=S.saved.includes(o.id);return `<article class="card"><button type="button" class="art" data-open="${o.id}" aria-label="Open ${esc(o.name)}" style="background:${safeHex(o.palette[0])}">${outfitSVG(o,'c')}<span class="tag">${o.trending?'TRENDING · ':''}${esc(seasonName(o.season)).toUpperCase()}</span></button>
 <button type="button" class="heart" data-save="${o.id}" aria-pressed="${sv}" aria-label="${sv?'Remove from':'Save to'} wardrobe vault: ${esc(o.name)}">${sv?'♥':'♡'}</button>
 <div class="body"><h3>${esc(o.name)}</h3><div class="meta"><span>${CATS[o.cat]}</span><span aria-hidden="true">·</span><span>${o.gender==='women'?'Women':'Men'}</span></div><p class="muted" style="margin:0;font-size:13.5px">${esc(o.advice)}</p></div></article>`}
function filtered(){const q=S.q.trim().toLowerCase();return OUTFITS.filter(o=>(S.season==='all'||o.season===S.season)&&(S.gender==='all'||o.gender===S.gender)&&(S.cat==='all'||o.cat===S.cat)&&(!q||(o.name+' '+o.desc+' '+o.acc+' '+CATS[o.cat]+' '+o.season).toLowerCase().includes(q))).sort((a,b)=>(b.trending?1:0)-(a.trending?1:0))}

function vDiscover(){const cur=SEASONS.find(s=>s.id===S.season);
 return `<section class="hero"><div><span class="eyebrow">Seasonal lookbook</span><h1>Dress for the season you are in.</h1><p>Curated outfits, colour palettes and styling advice for every mood. Not sure where to start? Tell the AI stylist what you need and get a full collection back.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn primary" data-go="stylist">✦ Ask the AI Stylist</button><button type="button" class="btn" data-go="builder">Build an outfit</button></div></div>
 <div class="seasonrow" role="group" aria-label="Season">${SEASONS.map(s=>`<button type="button" class="season" data-season="${s.id}" aria-pressed="${S.season===s.id}"><b>${s.name}</b><span class="sw" aria-hidden="true">${s.sw.map(c=>`<i style="background:${c}"></i>`).join('')}</span><span class="d">${s.desc}</span></button>`).join('')}</div></section>
 <div class="controls"><input class="search" id="q" type="search" placeholder="Search seasonal looks…" value="${esc(S.q)}" aria-label="Search looks" autocomplete="off">
  <div class="chips" role="group" aria-label="Gender">${[['all','All'],['women','Women'],['men','Men']].map(([k,l])=>`<button type="button" class="chip" data-gender="${k}" aria-pressed="${S.gender===k}">${l}</button>`).join('')}</div></div>
 <div class="chips" role="group" aria-label="Category" style="margin-bottom:6px"><button type="button" class="chip" data-cat="all" aria-pressed="${S.cat==='all'}">All styles</button>${Object.entries(CATS).map(([k,l])=>`<button type="button" class="chip" data-cat="${k}" aria-pressed="${S.cat===k}">${l}</button>`).join('')}</div>
 <div class="sechead"><h2>${cur?cur.name:'Recommended for today'}</h2><span class="muted" id="rescount" aria-live="polite"></span></div><div class="grid" id="grid"></div>`}
function fillGrid(){const l=filtered();$('#rescount').textContent=l.length+(l.length===1?' style ready to explore':' styles ready to explore');$('#grid').innerHTML=l.length?l.map(card).join(''):'<div class="empty" style="grid-column:1/-1">No outfits match your criteria. Try another season or clear the search.</div>'}
function bDiscover(){fillGrid();const q=$('#q');q.addEventListener('input',e=>{S.q=e.target.value;fillGrid()});
 /* keep the caret at the end when focus is restored after a re-render */
 q.addEventListener('focus',()=>{try{const n=q.value.length;q.setSelectionRange(n,n)}catch(e){}})}

/* Color Studio */
function vStudio(){const t=GARMENTS[0],col=t.colors[S.tee]||t.colors[0],hex=col[1];
 const pairs=GARMENTS.filter(g=>g.id!=='tee').map(g=>({g,sc:pairScore(hex,g.colors[0][1])})).sort((a,b)=>b.sc-a.sc).slice(0,4);
 const match=OUTFITS.map(o=>({o,sc:Math.max(...o.palette.map(p=>isNeutral(p)||isNeutral(hex)?.55:1-hueDiff(p,hex)/180))})).sort((a,b)=>b.sc-a.sc).slice(0,3);
 return `<div class="sechead"><div><span class="eyebrow">Choose a photographed shade</span><h2>Color Studio</h2></div></div><div class="tool">
 <div class="panel"><div class="stage" id="stage">${garmentSVG('tee',hex)}</div><div class="dots" role="group" aria-label="T-shirt colour">${t.colors.map((c,i)=>`<button type="button" class="dot" data-tee="${i}" aria-pressed="${i===S.tee}" aria-label="${c[0]}" title="${c[0]}" style="background:${c[1]}"></button>`).join('')}</div><h3 style="font-size:22px" aria-live="polite">${col[0]} ${t.name}</h3><p class="muted">${t.desc}</p></div>
 <div class="panel"><h3 style="font-size:20px;margin-bottom:10px">Pairs well with</h3><div class="opts">${pairs.map(p=>`<span class="opt"><span class="s" style="background:${p.g.colors[0][1]}" aria-hidden="true"></span>${p.g.colors[0][0]} · ${p.g.name}</span>`).join('')}</div>
 <h3 style="font-size:20px;margin:20px 0 10px">Looks in a similar palette</h3><div class="minis">${match.map(m=>`<button type="button" class="mini" data-open="${m.o.id}">${outfitSVG(m.o,'s')}<span>${esc(m.o.name)}</span></button>`).join('')}</div>
 <p style="margin:18px 0 0"><button type="button" class="btn small" data-ai="Which colours and outfits go best with a ${col[0].toLowerCase()} t-shirt?">✦ Ask the AI about ${col[0].toLowerCase()}</button></p></div></div>`}
function bStudio(){}

/* Outfit Builder */
const gById=id=>GARMENTS.find(g=>g.id===id);
function pick(key){if(!key)return null;const[id,i]=key.split(':'),g=gById(id);return g?{g,c:g.colors[+i]||g.colors[0],key}:null}
const builtItems=()=>SLOTS.map(([s])=>pick(S.build[s])).filter(Boolean);
function vBuilder(){const items=builtItems(),h=harmony(items.map(i=>i.c[1]));
 return `<div class="sechead"><div><span class="eyebrow">Layer your own flat lay</span><h2>Outfit Builder</h2></div></div><div class="tool">
 <div class="panel">${SLOTS.map(([s,l])=>{const opts=GARMENTS.filter(g=>g.slot===s).flatMap(g=>g.colors.map((c,i)=>({g,c,k:g.id+':'+i})));
  return `<div class="slot" role="group" aria-labelledby="slot-${s}"><h3 id="slot-${s}">${l}</h3><div class="opts">${s==='outerwear'||s==='accessories'?`<button type="button" class="opt" data-slot="${s}" data-k="" aria-pressed="${!S.build[s]}">None</button>`:''}${opts.map(o=>`<button type="button" class="opt" data-slot="${s}" data-k="${o.k}" aria-pressed="${S.build[s]===o.k}"><span class="s" style="background:${o.c[1]}" aria-hidden="true"></span>${o.g.colors.length>1?o.c[0]+' ':''}${o.g.name}</button>`).join('')}</div></div>`}).join('')}</div>
 <div class="panel"><div class="stage"><div class="flat">${items.map(i=>`<div>${garmentSVG(i.g.shape,i.c[1])}${esc(i.c[0])}</div>`).join('')||'Pick a piece to start'}</div></div>
 <div class="dots" style="margin:14px 0 6px" aria-hidden="true">${items.map(i=>`<span class="dot" style="background:${i.c[1]};width:28px;height:28px" title="${esc(i.c[0])}"></span>`).join('')}</div>
 <span class="pill ${h.cls}" role="status">${h.label}</span>
 <form class="nm" id="nmForm"><label class="sr-only" for="nmIn">Look name</label><input id="nmIn" placeholder="Name this look" maxlength="40" autocomplete="off"><button class="btn primary" type="submit">Save look</button></form>
 <p style="margin:14px 0 0"><button type="button" class="btn small" id="aiBuild">✦ Ask the AI to improve this look</button></p></div></div>`}
function bBuilder(){document.querySelectorAll('[data-slot]').forEach(b=>b.addEventListener('click',()=>{S.build[b.dataset.slot]=b.dataset.k;render()}));
 $('#nmForm').addEventListener('submit',e=>{e.preventDefault();const items=builtItems();if(!items.length)return toast('Pick at least one piece first');
  const name=$('#nmIn').value.trim()||'My look '+(S.designs.length+1);S.designs=[{id:'d'+Date.now(),name,items:items.map(i=>({shape:i.g.shape,name:i.g.name,color:i.c[1],cname:i.c[0]}))},...S.designs];store.set('designs',S.designs);updCount();toast('Saved to your wardrobe vault');$('#nmIn').value=''});
 $('#aiBuild').addEventListener('click',()=>{const items=builtItems().map(i=>i.c[0]+' '+i.g.name);askAI('I put together this outfit: '+(items.join(', ')||'nothing yet')+'. Rate it and suggest improvements, colours and accessories.')})}

/* Saved */
function vSaved(){const looks=OUTFITS.filter(o=>S.saved.includes(o.id));
 return `<div class="sechead"><div><span class="eyebrow">Your wardrobe vault</span><h2>Saved looks</h2></div></div>${looks.length?`<div class="grid">${looks.map(card).join('')}</div>`:`<div class="empty"><b style="font-family:var(--display);font-size:20px;color:var(--ink)">Your wardrobe vault is empty</b><p>Looks you bookmark with the heart will be kept here.</p><button type="button" class="btn primary" data-go="discover">Discover looks</button></div>`}
 ${S.designs.length?`<div class="sechead"><h2>Your designs</h2></div><div class="designs">${S.designs.map(d=>`<div class="dcard"><b>${esc(d.name)}</b><div class="flat" aria-hidden="true">${d.items.map(i=>`<div style="padding:2px;background:none">${garmentSVG(i.shape,i.color)}</div>`).join('')}</div><span class="muted" style="font-size:12.5px">${d.items.map(i=>esc(i.cname)).join(' · ')}</span><button type="button" class="btn small" data-deldesign="${esc(d.id)}" aria-label="Delete ${esc(d.name)}">Delete</button></div>`).join('')}</div>`:''}`}
function bSaved(){}

/* ---------- AI Stylist ---------- */
const SUGGEST=['Suggest an autumn office outfit for a man','Build me a capsule collection in earthy colours','What colours go with olive green?','Date night look for spring, women','Old money style on a budget','Plan a winter wedding guest outfit'];
function vStylist(){return `<div class="stylist"><div class="chat"><div class="log" id="log" role="log" aria-live="polite"></div>
 <form class="ask" id="askForm"><label for="askIn" class="sr-only">Ask the stylist</label><textarea id="askIn" rows="1" maxlength="1000" placeholder="Ask for a collection, a style, colours, anything…"></textarea><button class="btn primary" type="submit" id="askBtn"${S.busy?' disabled':''}>Send</button></form></div>
 <aside class="side"><span class="mode" id="modeTag"></span><h3 style="margin-top:12px">Try asking</h3><div class="sugg">${SUGGEST.map(s=>`<button type="button" data-ai="${esc(s)}">${esc(s)}</button>`).join('')}</div>
 <p class="muted" style="font-size:12.5px;margin-top:16px">The stylist knows every look in StyleSeason and can also suggest new palettes, collections and styling ideas of its own.</p></aside></div>`}
function modeText(){return S.mode==='live'?'✦ Live AI':S.mode==='checking'?'Connecting…':'Built-in stylist'}
function bStylist(){drawLog();$('#modeTag').textContent=modeText();
 $('#askForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#askIn').value.trim();if(v&&!S.busy){$('#askIn').value='';askAI(v)}});
 $('#askIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#askForm').requestSubmit?$('#askForm').requestSubmit():$('#askForm').dispatchEvent(new Event('submit',{cancelable:true}))}})}
function drawLog(){const log=$('#log');if(!log)return;
 if(!S.chat.length){log.innerHTML=`<div class="msg ai"><div class="bubble">Hi, I am your StyleSeason stylist. Tell me the occasion, the season or the mood, and I will put together looks, colour palettes and styling tips for you.</div></div>`;return}
 log.innerHTML=S.chat.map(m=>m.role==='user'?`<div class="msg user">${esc(m.text)}</div>`:m.pending?`<div class="msg ai"><div class="bubble"><span class="typing" role="img" aria-label="Stylist is typing"><i></i><i></i><i></i></span></div></div>`:aiHTML(m)).join('');log.scrollTop=log.scrollHeight}
function aiHTML(m){const d=m.data;return `<div class="msg ai"><div class="bubble">${esc(d.reply)}</div>
 ${d.palette?.length?`<div><div class="eyebrow" style="margin-bottom:6px">Suggested palette</div><div class="pal">${d.palette.map(p=>`<button type="button" data-copy="${safeHex(p.hex)}" title="Copy ${safeHex(p.hex)}"><i style="background:${safeHex(p.hex)}" aria-hidden="true"></i>${esc(p.name||safeHex(p.hex))}</button>`).join('')}</div></div>`:''}
 ${d.looks?.length?`<div><div class="eyebrow" style="margin-bottom:6px">Looks for you</div><div class="minis">${d.looks.map(id=>OUTFITS.find(o=>o.id===id)).filter(Boolean).map(o=>`<button type="button" class="mini" data-open="${o.id}">${outfitSVG(o,'a')}<span>${esc(o.name)}</span></button>`).join('')}</div><p style="margin:10px 0 0"><button type="button" class="btn small" data-savecol="${esc(d.looks.join(','))}">Save this collection</button></p></div>`:''}
 ${d.tips?.length?`<ul class="tips">${d.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div>`}

function catalog(){return OUTFITS.map(o=>({id:o.id,name:o.name,style:CATS[o.cat],season:o.season,gender:o.gender,palette:o.palette,accessories:o.acc}))}
async function askAI(text){if(S.view!=='stylist')go('stylist');
 if(S.busy)return;S.busy=true;S.chat.push({role:'user',text});S.chat.push({role:'ai',pending:true});drawLog();const btn=$('#askBtn');if(btn)btn.disabled=true;
 let data=null;
 if(S.sample){try{data=await liveAI(text)}catch(e){if(e&&e.code==='not_granted')S.mode='offline';data=null}}
 if(!data){try{data=offlineAI(text)}catch(e){console.error(e);data={reply:'Sorry, I could not put that together. Please try asking another way.',looks:[],palette:[],tips:[]}}}
 S.chat=S.chat.filter(m=>!m.pending);S.chat.push({role:'ai',data});S.busy=false;if($('#modeTag'))$('#modeTag').textContent=modeText();drawLog();const b=$('#askBtn');if(b)b.disabled=false}
async function liveAI(text){
 const hist=S.chat.filter(m=>!m.pending).slice(0,-1).slice(-8).map(m=>m.role==='user'?{role:'user',content:m.text}:{role:'assistant',content:JSON.stringify(m.data)});
 const sys=`You are the StyleSeason AI stylist, a warm, expert fashion stylist for a seasonal fashion app. Seasons: spring, summer, autumn, winter. Styles: ${Object.values(CATS).join(', ')}.
CATALOG of existing looks (JSON): ${JSON.stringify(catalog())}
Answer the user's request. Reply in the same language the user writes in. Choose 0-4 looks from the catalog by id only when they truly fit (match gender and season if given). Also invent a palette of 3-5 colours with real hex codes and short names that suit the request, plus up to 4 short, specific styling tips (fabrics, fits, accessories, colour pairing). You may suggest items beyond the catalog in the reply and tips.
Respond with ONLY valid JSON, no markdown fences: {"reply":"<=90 words, friendly and concrete","looks":["01"],"palette":[{"hex":"#A46F4F","name":"Terracotta"}],"tips":["..."]}`;
 const msgs=[{role:'user',content:sys+'\n\nConversation starts now.'},{role:'assistant',content:'{"reply":"Ready.","looks":[],"palette":[],"tips":[]}'},...hist,{role:'user',content:text}];
 const r=await S.sample(msgs,{cache:false,modelTier:'default'});
 let t=String(r&&r.text||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();const a=t.indexOf('{'),z=t.lastIndexOf('}');if(a<0||z<0)return{reply:t||'I could not format that answer. Please try again.',looks:[],palette:[],tips:[]};
 let d;try{d=JSON.parse(t.slice(a,z+1))}catch(e){return{reply:t,looks:[],palette:[],tips:[]}}
 return{reply:String(d.reply||''),looks:(Array.isArray(d.looks)?d.looks:[]).map(String).filter(id=>OUTFIT_IDS.has(id)).slice(0,4),palette:(Array.isArray(d.palette)?d.palette:[]).filter(p=>p&&/^#[0-9a-fA-F]{6}$/.test(p.hex)).slice(0,5),tips:(Array.isArray(d.tips)?d.tips:[]).map(String).slice(0,4)}}

/* Built-in stylist (works anywhere, no AI service needed) */
const KW={season:{spring:['spring','blossom','floral','april','may'],summer:['summer','beach','hot','holiday','resort','vacation','coastal','warm weather'],autumn:['autumn','fall','october','november','boots','cosy','cozy'],winter:['winter','cold','snow','coat','wool','december','january']},
 cat:{formal:['formal','office','work','business','suit','interview','wedding','meeting','professional'],casual:['casual','everyday','relaxed','weekend','coffee','chill'],streetwear:['street','streetwear','urban','hoodie','trend','edgy'],sport:['sport','gym','tennis','run','active','athletic','training'],classic:['classic','timeless','elegant','date','dinner','chic'],oldMoney:['old money','heritage','preppy','luxury','quiet luxury','refined','budget']}};
const COLOR_RE=Object.fromEntries(Object.keys(NAMED_COLORS).map(c=>[c,new RegExp('\\b'+c+'\\b')]));
function offlineAI(text){const q=text.toLowerCase();let season=null,cat=null,gender=null;
 for(const[k,w]of Object.entries(KW.season))if(w.some(x=>q.includes(x)))season=k;
 for(const[k,w]of Object.entries(KW.cat))if(w.some(x=>q.includes(x)))cat=k;
 if(/\b(women|woman|she|her|girl|female|lady|dress)\b/.test(q))gender='women';else if(/\b(men|man|he|his|him|boy|male|guy)\b/.test(q))gender='men';
 const named=Object.keys(NAMED_COLORS).filter(c=>COLOR_RE[c].test(q));
 const scored=OUTFITS.map(o=>{let s=0;if(season&&o.season===season)s+=3;if(cat&&o.cat===cat)s+=3;if(gender&&o.gender===gender)s+=2;if(named.length&&named.some(n=>o.palette.some(p=>!isNeutral(p)&&hueDiff(p,NAMED_COLORS[n])<35||isNeutral(NAMED_COLORS[n])&&isNeutral(p))))s+=2;if(o.trending)s+=.2;if(S.saved.includes(o.id))s+=.3;return{o,s}}).sort((a,b)=>b.s-a.s);
 const looks=scored.filter(x=>x.s>=2).slice(0,3).map(x=>x.o);const pickL=looks.length?looks:scored.slice(0,3).map(x=>x.o);
 let pal;if(named.length){const base=NAMED_COLORS[named[0]];const h=hsl(base).h;pal=[{hex:base,name:'Your '+named[0]},{hex:hslToHex((h+180)%360,.35,.45),name:'Complement'},{hex:hslToHex((h+25)%360,.4,.6),name:'Analogous'},{hex:'#E9DDC8',name:'Cream'},{hex:'#242321',name:'Soft black'}]}
 else pal=(pickL[0]?pickL[0].palette.map((p,i)=>({hex:p,name:['Base','Statement','Accent'][i]})):[]).concat(season?[{hex:SEASONS.find(s=>s.id===season).sw[0],name:seasonName(season)+' tone'}]:[]);
 const parts=[];if(season)parts.push(seasonName(season).toLowerCase());if(cat)parts.push(CATS[cat].toLowerCase());if(gender)parts.push(gender==='women'?"women's":"men's");
 const reply=named.length&&!looks.length?`${cap(named[0])} is easiest to wear when you pair it with two neutrals and one accent. I built a palette around it and picked looks that share the same mood.`:`Here ${pickL.length===1?'is a look':'are '+pickL.length+' looks'} ${parts.length?'for '+parts.join(' · ')+' ':''}that match what you asked for. I kept the palette tight so the pieces mix and match easily.`;
 const tips=[];if(cat==='formal')tips.push('Keep the tailoring sharp: the shoulder seam and trouser break matter most.');if(season==='winter'||season==='autumn')tips.push('Layer textures, such as wool over knit, and keep colours within one family.');if(season==='summer'||season==='spring')tips.push('Choose breathable linen or cotton and let one lighter colour lead.');if(named.length)tips.push('Use '+named[0]+' for one statement piece, then keep the rest neutral.');tips.push(pickL[0]?pickL[0].advice+'.':'Start with one hero piece and build around it.');
 return{reply,looks:pickL.map(o=>o.id),palette:pal.slice(0,5),tips:tips.slice(0,4)}}

/* ---------- Details dialog ---------- */
const dlg=$('#dlg');
function openLook(id){const o=OUTFITS.find(x=>x.id===id);if(!o)return;const sv=S.saved.includes(o.id);
 dlg.innerHTML=`<button type="button" class="closeb" data-close aria-label="Close">✕</button><div class="dgrid"><div class="art" style="background:${safeHex(o.palette[0])}">${outfitSVG(o,'d')}</div><div class="dbody"><span class="eyebrow">${CATS[o.cat]} · ${seasonName(o.season)} · ${o.gender==='women'?'Women':'Men'}</span><h2 id="dlgTitle">${esc(o.name)}</h2><p style="margin:0">${esc(o.desc)}</p>
 <div><h4>Colour palette</h4><div class="pal">${o.palette.map(p=>`<button type="button" data-copy="${safeHex(p)}" title="Copy ${safeHex(p)}"><i style="background:${safeHex(p)}" aria-hidden="true"></i>${safeHex(p)}</button>`).join('')}</div></div>
 <div><h4>Matching accessories</h4>${esc(o.acc)}</div><div><h4>Stylist advice</h4>${esc(o.advice)}</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn ${sv?'':'primary'}" data-save="${o.id}" data-dlg="1" aria-pressed="${sv}">${sv?'♥ Saved':'♡ Save look'}</button><button type="button" class="btn" data-ai="Give me more looks similar to “${esc(o.name)}” and a matching palette">✦ More like this</button></div></div></div>`;
 if(!dlg.open){if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','')}}
function closeDlg(){if(!dlg.open)return;if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')}

/* ---------- Events ---------- */
function copyText(v){
 const done=()=>toast('Copied '+v),fallback=()=>{try{const ta=document.createElement('textarea');ta.value=v;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();ok?done():toast(v)}catch(e){toast(v)}};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(v).then(done,fallback);else fallback()}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.go)return go(t.dataset.go);
 if(t.dataset.open)return openLook(t.dataset.open);
 if(t.dataset.close!==undefined)return closeDlg();
 if(t.dataset.save){const inDlg=!!t.dataset.dlg;toggleSave(t.dataset.save);if(inDlg){openLook(t.dataset.save);const b=$('[data-save][data-dlg]',dlg);if(b)b.focus()}if(S.view==='discover'){fillGrid();if(!inDlg){const h=$(`#grid [data-save="${CSS.escape(t.dataset.save)}"]`);if(h)h.focus()}}else if(S.view==='saved'||S.view==='stylist')render();else updCount();return}
 if(t.dataset.season){S.season=S.season===t.dataset.season?'all':t.dataset.season;store.set('season',S.season);return render()}
 if(t.dataset.gender){S.gender=t.dataset.gender;return render()}
 if(t.dataset.cat){S.cat=t.dataset.cat;return render()}
 if(t.dataset.tee){S.tee=+t.dataset.tee;return render()}
 if(t.dataset.deldesign){S.designs=S.designs.filter(d=>d.id!==t.dataset.deldesign);store.set('designs',S.designs);toast('Design deleted');return render()}
 if(t.dataset.savecol){t.dataset.savecol.split(',').forEach(id=>{if(OUTFIT_IDS.has(id)&&!S.saved.includes(id))S.saved.push(id)});store.set('saved',S.saved);updCount();return toast('Collection saved to your vault')}
 if(t.dataset.ai){closeDlg();return askAI(t.dataset.ai)}
 if(t.dataset.copy)return copyText(t.dataset.copy);
});
dlg.addEventListener('click',e=>{if(e.target===e.currentTarget)closeDlg()});
$('#nav').addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b)go(b.dataset.v)});
window.addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(VIEWS.includes(v)&&v!==S.view){S.view=v;render()}});

/* Theme: remembers the choice between visits */
const root=document.documentElement,themeBtn=$('#themeBtn');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const syncThemeBtn=()=>themeBtn.setAttribute('aria-label',isDark()?'Switch to light theme':'Switch to dark theme');
themeBtn.addEventListener('click',()=>{root.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem('ss_theme',root.dataset.theme)}catch(e){}syncThemeBtn()});
syncThemeBtn();

/* Keep saved items in sync across open tabs */
window.addEventListener('storage',e=>{if(e.key==='ss_saved'||e.key==='ss_designs'){S.saved=loadSaved();S.designs=loadDesigns();if(S.view==='saved')render();else if(S.view==='discover')fillGrid();updCount()}});

/* ---------- Boot ---------- */
S.view=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'discover';render();
(async()=>{try{const s=window.claude&&typeof window.claude.use==='function'&&await window.claude.use('sample');if(s){S.sample=s;S.mode='live'}else S.mode='offline'}catch(e){S.mode='offline'}
 const m=$('#modeTag');if(m)m.textContent=modeText()})();
})();

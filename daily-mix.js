/* "Heute üben" (17.12.2026): one mixed round from all areas – vocabulary, listening, reading,
   grammar and mediation. Three lengths: short (6 tasks, about 5 minutes), medium (12, about 10),
   long (24, about 20). Everything is tapped, nothing typed. The same engine runs the picture round
   of a vocabulary list (MixRound.start with own items).
   Item: {area, icon, info, say?, q?, pic?, o:[right, wrong…], pics?, order?:[words], sol?} – o[0] is right. */
const MIX_LENGTHS={short:{label:'Kurz',n:6,min:5},medium:{label:'Mittel',n:12,min:10},long:{label:'Lang',n:24,min:20}};
const MixRound={
 title:'',items:[],n:0,right:0,answered:false,picked:[],back:null,done:false,journal:'',byArea:{},
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 ic(n,c){return typeof lineIcon==='function'?lineIcon(n,c):''},
 start({title,items,back,journal}){this.title=title;this.items=items;this.back=back||null;this.journal=journal||title;this.n=0;this.right=0;this.done=false;this.byArea={};this.render()},
 render(){
  if(this.n>=this.items.length)return this.finish();
  const it=this.items[this.n];this.answered=false;this.picked=[];
  const dots=this.items.map((_,k)=>`<span class="mx-dot${k<this.n?' done':k===this.n?' now':''}"></span>`).join('');
  const listen=it.say?`<div class="controls"><button class="btn secondary" onclick="MixRound.say()">🔊 Listen again</button>${it.hideText?'':''}</div>`:'';
  const prompt=(it.pic?`<div class="ll-pic" aria-hidden="true">${it.pic}</div>`:'')+(it.q?`<div class="sp-text mx-q">${esc(it.q)}</div>`:'');
  let body;
  if(it.order){const mixed=this.mixedOrder(it.order);body=`<div class="ll-line" id="mx-line" aria-live="polite"></div><div class="gc-options" id="mx-bank">${mixed.map(m=>`<button class="gc-card ll-word" data-i="${m.k}" onclick="MixRound.place(this)">${esc(m.x)}</button>`).join('')}</div><div class="controls rp-tools"><button class="btn secondary" id="mx-undo" onclick="MixRound.undo()">↩ Undo</button><button class="btn" id="mx-check" disabled onclick="MixRound.checkOrder()">Check</button></div>`}
  else{const opts=this.shuffle(it.o.map((x,k)=>({x,k})));body=it.pics?`<div class="pq-grid">${opts.map(v=>`<button class="pq-option" data-k="${v.k}" onclick="MixRound.check(this)">${v.x}</button>`).join('')}</div>`:`<div class="gc-options${it.list?' sp-options':''}">${opts.map(v=>`<button class="gc-option" data-k="${v.k}" onclick="MixRound.check(this)">${esc(v.x)}</button>`).join('')}</div>`}
  app.innerHTML=nav(`<span>›</span>${this.back?`<button onclick="${this.back.fn}">${esc(this.back.label)}</button><span>›</span>`:''}<b>${esc(this.title)}</b>`)+`<div class="practice"><div class="status"><span>${this.n+1} / ${this.items.length}</span><span>✓ ${this.right}</span></div><div class="mx-dots" aria-hidden="true">${dots}</div><section class="question"><div class="mx-area">${this.ic(it.icon)}<span>${esc(it.area)}</span></div><div class="small">${esc(it.info)} · +1 Stern</div>${listen}${prompt}${body}<div id="feedback"></div><div class="controls" id="mx-next"></div></section></div>`;
  if(it.say)this.say();
 },
 mixedOrder(words){let m=this.shuffle(words.map((x,k)=>({x,k})));for(let r=0;r<5&&m.every((v,k)=>v.k===k);r++)m=this.shuffle(m);return m},
 say(){const it=this.items[this.n];if(it?.say&&typeof speakText==='function')speakText(encodeURIComponent(it.say))},
 score(ok){const a=this.items[this.n].area;const s=this.byArea[a]||(this.byArea[a]={right:0,all:0});s.all++;if(ok){s.right++;this.right++;reward(10)}else miss()},
 next(ok,solution){
  const it=this.items[this.n];
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht richtig.'}</div>${it.say?`<div class="small">You heard: <b>${esc(it.say)}</b></div>`:''}${ok?'':`<div class="rp-solution"><span class="small">Richtige Lösung</span><b>${solution}</b></div>`}`;
  document.querySelector('#mx-next').innerHTML=`<button class="btn" onclick="MixRound.n++;MixRound.render()">${this.n===this.items.length-1?'Fertig':'Next'}</button>`;
 },
 check(btn){
  if(this.answered)return;this.answered=true;const it=this.items[this.n],ok=btn.dataset.k==='0';
  document.querySelectorAll('[data-k]').forEach(b=>{b.disabled=true;if(b.dataset.k==='0')b.classList.add('ok')});
  if(!ok)btn.classList.add('wrong');this.score(ok);this.next(ok,it.pics?it.o[0]:esc(it.o[0]));
 },
 place(btn){if(this.answered||btn.disabled)return;btn.disabled=true;btn.classList.add('used');this.picked.push(btn);this.paint()},
 undo(){if(this.answered)return;const b=this.picked.pop();if(b){b.disabled=false;b.classList.remove('used')}this.paint()},
 paint(){const w=this.items[this.n].order,line=document.querySelector('#mx-line');if(line)line.innerHTML=this.picked.map(b=>`<span class="ll-chip">${esc(w[Number(b.dataset.i)])}</span>`).join(' ');const c=document.querySelector('#mx-check');if(c)c.disabled=this.picked.length!==w.length},
 checkOrder(){
  const it=this.items[this.n],w=it.order;if(this.answered||this.picked.length!==w.length)return;this.answered=true;
  const ok=this.picked.every((b,k)=>w[Number(b.dataset.i)]===w[k]);
  document.querySelector('#mx-line')?.classList.add(ok?'ok':'wrong');document.querySelector('.question')?.classList.add('rp-done');
  this.score(ok);this.next(ok,esc(it.sol||w.join(' ')));
 },
 finish(){
  if(!this.done){this.done=true;if(typeof PracticeJournal!=='undefined')PracticeJournal.activity(this.journal,this.right,this.items.length)}
  const g=game(),pct=Math.round(this.right/Math.max(1,this.items.length)*100);
  const rows=Object.entries(this.byArea).map(([a,s])=>`<div class="mx-row"><span>${esc(a)}</span><span class="mx-bar"><i style="width:${Math.round(s.right/s.all*100)}%"></i></span><b>${s.right} / ${s.all}</b></div>`).join('');
  const again=this.back?.again||'DailyMix.menu()';
  app.innerHTML=nav()+`<section class="question result"><div class="small">${esc(this.title)}</div><div class="score">${pct}%</div><h2>${pct>=80?'Super gemacht!':pct>=50?'Gut gemacht!':'Weiter üben – du schaffst das!'}</h2><p>${this.right} of ${this.items.length} correct · ⭐ ${g.stars} Sterne gesammelt</p>${rows?`<div class="mx-summary">${rows}</div>`:''}<div class="controls"><button class="btn" onclick="${again}">Noch eine Runde</button><button class="btn secondary" onclick="home()">Zur Startseite</button></div></section>`;
 }
};
const DailyMix={
 pick(a){return a[Math.floor(Math.random()*a.length)]},
 shuffle(a){return MixRound.shuffle(a)},
 lists(){if(typeof VOCAB==='undefined')return [];const all=Object.entries(VOCAB).filter(([id,l])=>!/test|\+/.test(id)&&l.words?.length>=4);const max=Math.max(...all.map(([,l])=>l.unit||0));
  const recent=all.filter(([,l])=>(l.unit||0)>=max-1);return Math.random()<.65&&recent.length?recent:all},
 vocabPictureItem(pool){
  const withPic=pool.filter(w=>vocabPicture(w[0]));if(withPic.length<4)return null;const w=this.pick(withPic),pic=vocabPicture(w[0]);
  const wrong=[...new Set(this.shuffle(withPic.filter(x=>x[0]!==w[0]&&vocabPicture(x[0])!==pic)).map(x=>x[0]))].slice(0,2);if(wrong.length<2)return null;
  return {area:'Wortschatz',icon:'image',info:'Look at the picture. Tap the English word.',pic,o:[w[0],...wrong]};
 },
 vocabMeaningItem(pool){
  const w=this.pick(pool);const wrong=[...new Set(this.shuffle(pool.filter(x=>x[1]!==w[1]&&x[0]!==w[0])).map(x=>x[1]))].slice(0,2);if(wrong.length<2)return null;
  return {area:'Wortschatz',icon:'cards',info:'What does it mean? Tap the German word.',q:w[0],say:w[0],o:[w[1],...wrong]};
 },
 vocab(){const ls=this.lists();if(!ls.length)return null;const [,l]=this.pick(ls);const pool=l.words;return (Math.random()<.5&&this.vocabPictureItem(pool))||this.vocabMeaningItem(pool)},
 grammar(){
  if(typeof GRAMMAR==='undefined'||typeof GrammarChoice==='undefined')return null;
  for(let t=0;t<10;t++){const key=this.pick(Object.keys(GRAMMAR)),task=this.pick(GRAMMAR[key].tasks||[]);if(!task||GrammarChoice.isOrder(task))continue;
   const opts=GrammarChoice.options(key,task),wrong=opts.filter(o=>o!==task.a);if(wrong.length<1)continue;
   return {area:'Grammatik',icon:'blocks',info:'Tap the right answer.',q:task.q,o:[task.a,...wrong]}}
  return null;
 },
 listening(){
  if(typeof LISTENING_LAB==='undefined')return null;const k=this.pick(['gaps','scenes','truefalse','details']),it=this.pick(LISTENING_LAB[k].items),info=LISTENING_LAB[k].info;
  if(k==='gaps')return {area:'Hören',icon:'headphones',info,say:it.say,q:it.say.replace(new RegExp('\\b'+it.gap.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b'),'_____'),o:it.o};
  if(k==='scenes')return {area:'Hören',icon:'headphones',info,say:it.say,q:it.q,o:it.o,pics:true};
  if(k==='truefalse')return {area:'Hören',icon:'headphones',info,say:it.say,pic:it.pic,o:it.t?['✓ True','✗ False']:['✗ False','✓ True']};
  return {area:'Hören',icon:'headphones',info,say:it.say,q:it.q,o:it.o,list:true};
 },
 reading(){
  const r=Math.random();
  if(r<.45&&typeof READING_PUZZLES!=='undefined'){const it=this.pick(READING_PUZZLES.build.items);return {area:'Lesen',icon:'blocks',info:'Read the German sentence. Tap the English words in order.',q:it.de,order:it.en.replace(/[.?!,]/g,'').split(/\s+/),sol:it.en}}
  if(typeof SKILL_PACKS!=='undefined'){const it=this.pick(SKILL_PACKS.reading.items);return {area:'Lesen',icon:'book',info:SKILL_PACKS.reading.info,q:it.q,o:it.o,list:true}}
  return null;
 },
 mediation(){if(typeof SKILL_PACKS==='undefined')return null;const p=SKILL_PACKS.mediation,it=this.pick(p.items);return {area:'Sprachmittlung',icon:'swap',info:p.info,q:it.q,say:it.say,o:it.o,list:true}},
 build(n){
  const plan=['vocab','listening','grammar','reading','vocab','mediation'];const out=[],seen=new Set();
  for(let t=0;out.length<n&&t<n*8;t++){const kind=plan[out.length%plan.length];const it=this[kind]();if(!it)continue;const key=it.q+'|'+it.say+'|'+it.pic;if(seen.has(key))continue;seen.add(key);out.push(it)}
  return out;
 },
 start(len){const L=MIX_LENGTHS[len]||MIX_LENGTHS.short;MixRound.start({title:'Heute üben · '+L.label,items:this.build(L.n),back:{fn:'DailyMix.menu()',label:'Heute üben',again:`DailyMix.start('${len}')`},journal:'Heute üben · '+L.label})},
 card(){return `<section class="mx-card"><div class="mx-card-head">${MixRound.ic('target','mx-card-icon')}<div><h2>Heute üben</h2><p class="small">Eine gemischte Runde: Wörter, Hören, Lesen, Grammatik. Wähle, wie viel Zeit du hast.</p></div></div><div class="mx-lengths">${Object.entries(MIX_LENGTHS).map(([k,L])=>`<button class="mx-length" onclick="DailyMix.start('${k}')"><b>${L.label}</b><span>ca. ${L.min} Min · ${L.n} Aufgaben</span></button>`).join('')}</div></section>`},
 menu(){location.hash='today';app.innerHTML=nav(`<span>›</span><b>Heute üben</b>`)+this.card()}
};
/* Picture round for one vocabulary list: picture → English word, with pictured words of the same unit as extra choices. */
function vocabPictureRound(id){
 const l=VOCAB[id];if(!l)return;const unitWords=Object.values(VOCAB).filter(x=>x.unit===l.unit).flatMap(x=>x.words);
 const own=l.words.filter(w=>vocabPicture(w[0]));const pool=[...own,...unitWords.filter(w=>vocabPicture(w[0])&&!own.some(o=>o[0]===w[0]))];
 const items=[];for(const w of MixRound.shuffle(own).slice(0,12)){const pic=vocabPicture(w[0]);const wrong=[...new Set(MixRound.shuffle(pool.filter(x=>x[0]!==w[0]&&vocabPicture(x[0])!==pic)).map(x=>x[0]))].slice(0,3);if(wrong.length>=2)items.push({area:'Wortschatz',icon:'image',info:'Look at the picture. Tap the English word.',pic,o:[w[0],...wrong],say:undefined})}
 MixRound.start({title:'Picture words',items,back:{fn:`openList('${id}')`,label:'List #'+(l.number||id),again:`vocabPictureRound('${id}')`},journal:'Picture words · '+(l.title||id)});
}
function vocabPictureCount(id){const l=VOCAB[id];return l?l.words.filter(w=>vocabPicture(w[0])).length:0}

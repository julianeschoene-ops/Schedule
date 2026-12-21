/* Directions with a drawn town map (17.12.2026): pupils see the route and complete the
   description with drop-down gaps, or read directions and tap the place they reach.
   No free text, so every correct answer is recognised. */
const TownMap={
 places:[
  {id:'school',name:'School',icon:'🏫',x:8,y:330,w:72,h:62},
  {id:'church',name:'Church',icon:'⛪',x:8,y:128,w:72,h:62},
  {id:'station',name:'Station',icon:'🚉',x:100,y:8,w:140,h:62},
  {id:'cinema',name:'Cinema',icon:'🎬',x:260,y:8,w:140,h:62},
  {id:'market',name:'Market',icon:'🛒',x:420,y:8,w:74,h:62},
  {id:'museum',name:'Museum',icon:'🏛️',x:260,y:92,w:140,h:96,color:'#efe3f7'},
  {id:'park',name:'Park',icon:'🌳',x:100,y:212,w:140,h:96,color:'#dff1dc'},
  {id:'library',name:'Library',icon:'📚',x:260,y:212,w:66,h:96},
  {id:'cafe',name:'Café',icon:'☕',x:334,y:212,w:66,h:96},
  {id:'bank',name:'Bank',icon:'🏦',x:420,y:212,w:74,h:62},
  {id:'pool',name:'Swimming pool',icon:'🏊',x:100,y:332,w:140,h:60,color:'#dcecf8'}
 ],
 // Each gap: a = right answer, o = choices (shuffled when shown).
 routes:[
  {id:'school-museum',from:'school',to:'museum',path:[[90,374],[90,200],[336,200]],parts:[
   'Go ',{a:'straight on',o:['straight on','left','right']},'. Turn ',{a:'right',o:['left','right']},' at the ',{a:'church',o:['church','bank','cinema']},'. Go ',{a:'past',o:['past','into','under']},' the ',{a:'park',o:['park','market','station']},'. The museum is on your ',{a:'left',o:['left','right']},'.']},
  {id:'market-pool',from:'market',to:'pool',path:[[410,26],[410,200],[250,200],[250,362]],parts:[
   'Go ',{a:'straight on',o:['straight on','left','right']},'. Turn ',{a:'right',o:['left','right']},' at the ',{a:'bank',o:['bank','church','school']},'. Go past the ',{a:'café',o:['café','station','cinema']},'. Turn ',{a:'left',o:['left','right']},' at the ',{a:'traffic lights',o:['traffic lights','museum','market']},'. The swimming pool is on your ',{a:'right',o:['left','right']},'.']},
  {id:'station-library',from:'station',to:'library',path:[[104,80],[250,80],[250,262]],parts:[
   'Go ',{a:'straight on',o:['straight on','left','right']},'. Turn ',{a:'right',o:['left','right']},' at the ',{a:'cinema',o:['cinema','bank','park']},'. Go ',{a:'past',o:['past','into','under']},' the ',{a:'museum',o:['museum','school','market']},'. Go straight on at the ',{a:'traffic lights',o:['traffic lights','church','café']},'. The library is on your ',{a:'left',o:['left','right']},'.']},
  {id:'library-market',from:'library',to:'market',path:[[250,262],[250,80],[450,80]],parts:[
   'Go ',{a:'straight on',o:['straight on','left','right']},' past the ',{a:'traffic lights',o:['traffic lights','school','bank']},'. Turn ',{a:'right',o:['left','right']},' at the ',{a:'cinema',o:['cinema','church','pool']},'. Go past the cinema. The market is on your ',{a:'left',o:['left','right']},'.']},
  {id:'pool-church',from:'pool',to:'church',path:[[160,320],[90,320],[90,160]],parts:[
   'Walk along the street to the ',{a:'school',o:['school','bank','cinema']},'. Turn ',{a:'right',o:['left','right']},' at the school. Go ',{a:'past',o:['past','into','under']},' the ',{a:'park',o:['park','market','museum']},'. The church is on your ',{a:'left',o:['left','right']},'.']},
  {id:'cafe-station',from:'cafe',to:'station',path:[[367,200],[250,200],[250,50]],parts:[
   'Go to the ',{a:'traffic lights',o:['traffic lights','church','pool']},'. Turn ',{a:'right',o:['left','right']},'. Go ',{a:'past',o:['past','into','under']},' the ',{a:'museum',o:['museum','school','park']},'. The station is on your ',{a:'left',o:['left','right']},' and the cinema is on your right.']}
 ],
 route:null,mode:'fill',awarded:false,
 place(id){return this.places.find(p=>p.id===id)},
 text(r){return r.parts.map(p=>typeof p==='string'?p:p.a).join('')},
 svg(r,showRoute){
  const streets=[80,200,320].map(y=>`<rect x="0" y="${y-11}" width="500" height="22" fill="#d9d4cc"/>`).join('')+[90,250,410].map(x=>`<rect x="${x-11}" y="0" width="22" height="400" fill="#d9d4cc"/>`).join('');
  const places=this.places.map(p=>`<g class="tm-place" data-place="${p.id}" ${this.mode==='find'?`role="button" tabindex="0" onclick="TownMap.pick('${p.id}')" onkeydown="if(event.key==='Enter')TownMap.pick('${p.id}')"`:''}><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10" fill="${p.color||'#fff7ec'}" stroke="#c9b9a6"/><text x="${p.x+p.w/2}" y="${p.y+p.h/2-2}" text-anchor="middle" font-size="24">${p.icon}</text><text x="${p.x+p.w/2}" y="${p.y+p.h/2+20}" text-anchor="middle" font-size="${p.name.length>8?11:13}" font-weight="600" fill="#4a3b31">${p.name}</text></g>`).join('');
  const lights=`<g aria-label="traffic lights"><rect x="263" y="172" width="13" height="30" rx="4" fill="#333" stroke="#fff" stroke-width="1.5"/><circle cx="269.5" cy="179" r="3.6" fill="#e5534b"/><circle cx="269.5" cy="187" r="3.6" fill="#f2b632"/><circle cx="269.5" cy="195" r="3.6" fill="#4caf50"/></g>`;
  const [sx,sy]=r.path[0],end=r.path[r.path.length-1];
  const line=showRoute?`<polyline points="${r.path.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#d2691e" stroke-width="6" stroke-dasharray="12 8" stroke-linecap="round" stroke-linejoin="round"/><text x="${end[0]-10}" y="${end[1]+8}" font-size="22">🏁</text>`:'';
  return `<svg class="town-map" viewBox="0 0 500 400" role="img" aria-label="Stadtplan">${streets}${places}${lights}${line}<circle cx="${sx}" cy="${sy}" r="11" fill="#2f6fb3" stroke="#fff" stroke-width="3"/></svg><p class="small tm-legend">🔵 You are here${showRoute?' · 🏁 Goal · 🚦 traffic lights':' · 🚦 traffic lights'}</p>`;
 },
 shuffle(a){return [...a].sort(()=>Math.random()-.5)},
 open(mode='fill',routeId){
  this.mode=mode;this.awarded=false;
  const others=this.routes.filter(r=>r!==this.route);this.route=this.routes.find(r=>r.id===routeId)||others[Math.floor(Math.random()*others.length)];
  const r=this.route,from=this.place(r.from),to=this.place(r.to);location.hash='directions';
  const tabs=`<div class="controls"><button class="btn ${mode==='fill'?'':'secondary'}" onclick="TownMap.open('fill')">🗺️ Describe the route</button><button class="btn ${mode==='find'?'':'secondary'}" onclick="TownMap.open('find')">📍 Where do you go?</button></div>`;
  let task;
  if(mode==='fill'){let n=0;task=`<div class="small">Look at the map: from the ${esc(from.name)} ${from.icon} to the ${esc(to.name)} ${to.icon}. Choose the right words.</div><p class="tm-text">${r.parts.map(p=>typeof p==='string'?esc(p):`<select class="tm-gap" data-gap="${n++}" aria-label="Lücke ${n}"><option value="">…</option>${this.shuffle(p.o).map(o=>`<option>${esc(o)}</option>`).join('')}</select>`).join('')}</p><div id="tm-feedback"></div><div class="controls"><button class="btn" onclick="TownMap.check()">Check</button></div>`}
  else task=`<div class="small">You are at the ${esc(from.name)} ${from.icon}. Read the directions and tap the place where you arrive.</div><p class="tm-text"><b>${esc(this.text(r))}</b></p><div id="tm-feedback"></div>`;
  app.innerHTML=nav(`<span>›</span><button onclick="skills()">Skills</button><span>›</span><b>Give directions</b>`)+`<section class="hero"><h1>Give directions</h1><p>Use the map. No typing – choose or tap.</p></section>${tabs}<section class="question tm-layout"><div class="tm-map">${this.svg(r,mode==='fill')}</div><div class="tm-task">${task}</div></section><div class="controls"><button class="btn secondary" onclick="TownMap.open('${mode}')">Next route →</button></div>`;
 },
 check(){
  const gaps=this.route.parts.filter(p=>typeof p!=='string');let right=0;
  document.querySelectorAll('.tm-gap').forEach(sel=>{const ok=sel.value===gaps[Number(sel.dataset.gap)].a;sel.classList.toggle('ok',ok);sel.classList.toggle('wrong',!!sel.value&&!ok);if(ok)right++});
  const f=document.querySelector('#tm-feedback');
  if(right===gaps.length){if(!this.awarded){this.awarded=true;reward(20);if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Directions map',right,gaps.length)}f.innerHTML='<div class="answer">✓ Great! All words are right. +2 Sterne</div>'}
  else{miss();f.innerHTML=`<div class="answer">${right} of ${gaps.length} right.</div><div class="small">Follow the orange line with your finger. Where do you turn – left or right?</div>`}
 },
 pick(id){
  const f=document.querySelector('#tm-feedback'),r=this.route,ok=id===r.to;
  document.querySelectorAll('.tm-place').forEach(g=>g.classList.toggle('picked',g.dataset.place===id));
  if(ok){if(!this.awarded){this.awarded=true;reward(20);if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Directions map – find the place',1,1)}f.innerHTML=`<div class="answer">✓ Yes! You are at the ${esc(this.place(id).name)}. +2 Sterne</div>`;const m=document.querySelector('.town-map');m.nextElementSibling?.classList.contains('tm-legend')&&m.nextElementSibling.remove();m.outerHTML=this.svg(r,true)}
  else{miss();f.innerHTML=`<div class="answer">Not the ${esc(this.place(id).name)}. Try again!</div><div class="small">Start at the blue dot and go step by step.</div>`}
 }
};

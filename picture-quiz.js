/* Picture quiz (17.12.2026): look at a picture and tap the English word, or listen and tap
   the picture. No typing, so every right answer counts. Words grouped by topic so the
   wrong choices come from the same topic. */
const PictureQuiz={
 groups:{
  'Food':[['apple','🍎'],['banana','🍌'],['bread','🍞'],['cheese','🧀'],['egg','🥚'],['milk','🥛'],['pizza','🍕'],['carrot','🥕'],['cake','🍰'],['ice cream','🍦'],['sandwich','🥪'],['strawberry','🍓'],['orange','🍊'],['tomato','🍅'],['chocolate','🍫'],['potato','🥔'],['grapes','🍇']],
  'Animals':[['dog','🐶'],['cat','🐱'],['horse','🐴'],['cow','🐮'],['pig','🐷'],['sheep','🐑'],['rabbit','🐰'],['mouse','🐭'],['bird','🐦'],['fish','🐟'],['snake','🐍'],['elephant','🐘'],['lion','🦁'],['monkey','🐒'],['frog','🐸'],['duck','🦆'],['bear','🐻'],['spider','🕷️'],['turtle','🐢'],['tiger','🐯']],
  'School':[['book','📖'],['pencil','✏️'],['pen','🖊️'],['ruler','📏'],['scissors','✂️'],['schoolbag','🎒'],['computer','💻'],['clock','🕰️'],['teacher','🧑‍🏫'],['school','🏫'],['school bus','🚌'],['paper','📄']],
  'Clothes':[['T-shirt','👕'],['jeans','👖'],['dress','👗'],['trainers','👟'],['cap','🧢'],['socks','🧦'],['scarf','🧣'],['gloves','🧤'],['jacket','🧥'],['glasses','👓']],
  'Weather':[['sunny','☀️'],['rainy','🌧️'],['snowy','❄️'],['cloudy','☁️'],['windy','🌬️'],['rainbow','🌈'],['thunderstorm','⛈️']],
  'At home':[['bed','🛏️'],['chair','🪑'],['door','🚪'],['window','🪟'],['bath','🛁'],['sofa','🛋️'],['key','🔑'],['toilet','🚽'],['TV','📺'],['house','🏠']],
  'Free time':[['football','⚽'],['basketball','🏀'],['guitar','🎸'],['piano','🎹'],['bike','🚲'],['camera','📷'],['drums','🥁'],['kite','🪁'],['video game','🎮'],['swimming','🏊']],
  'Out and about':[['car','🚗'],['train','🚆'],['plane','✈️'],['ship','🚢'],['hospital','🏥'],['church','⛪'],['tree','🌳'],['flower','🌸'],['mountain','⛰️'],['beach','🏖️']],
  'People and body':[['baby','👶'],['grandma','👵'],['grandpa','👴'],['boy','👦'],['girl','👧'],['hand','✋'],['eye','👁️'],['ear','👂'],['nose','👃'],['mouth','👄'],['foot','🦶'],['tooth','🦷']]
 },
 mode:'look',group:null,deck:[],n:0,right:0,done:false,
 all(){return Object.entries(this.groups).flatMap(([g,ws])=>ws.map(([en,pic])=>({en,pic,g})))},
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 options(item){const same=this.groups[item.g].map(([en,pic])=>({en,pic,g:item.g})).filter(x=>x.en!==item.en);return this.shuffle([item,...this.shuffle(same).slice(0,3)])},
 menu(){
  location.hash='pictures';
  app.innerHTML=nav(`<span>›</span><button onclick="skills()">Skills</button><span>›</span><b>Picture quiz</b>`)+`<section class="hero"><h1>Picture quiz</h1><p>Look or listen – then tap. 10 questions · +1 Stern each.</p></section><div class="grid"><button class="mode" onclick="PictureQuiz.start('look')"><span class="icon">${typeof lineIcon==='function'?lineIcon('eye'):''}</span><b>Look and tap</b><span class="small">See a picture, tap the English word.</span></button><button class="mode" onclick="PictureQuiz.start('listen')"><span class="icon">${typeof lineIcon==='function'?lineIcon('headphones'):''}</span><b>Listen and tap</b><span class="small">Hear a word, tap the picture.</span></button></div><h2 class="section-title">Or choose a topic</h2><div class="grid">${Object.keys(this.groups).map(g=>`<button class="card" onclick="PictureQuiz.start('look','${g}')"><h3>${this.groups[g][0][1]} ${esc(g)}</h3><p class="small">${this.groups[g].length} words</p></button>`).join('')}</div>`;
 },
 start(mode,group){this.mode=mode;this.group=group||null;const pool=group?this.all().filter(x=>x.g===group):this.all();this.deck=this.shuffle(pool).slice(0,10);this.n=0;this.right=0;this.done=false;this.render()},
 render(){
  if(this.n>=this.deck.length)return this.finish();
  const item=this.deck[this.n],opts=this.options(item);this.answered=false;
  const head=nav(`<span>›</span><button onclick="PictureQuiz.menu()">Picture quiz</button>`)+`<div class="practice"><div class="status"><span>${this.n+1} / ${this.deck.length}</span><span>✓ ${this.right}</span></div><section class="question">`;
  const body=this.mode==='look'
   ?`<div class="small">What is it? Tap the English word · +1 Stern</div><div class="pq-pic" aria-hidden="true">${item.pic}</div><div class="gc-options">${opts.map(o=>`<button class="gc-option" data-en="${esc(o.en)}" onclick="PictureQuiz.check(this)">${esc(o.en)}</button>`).join('')}</div>`
   :`<div class="small">Listen and tap the right picture · +1 Stern</div><div class="controls"><button class="btn secondary" onclick="speakText('${encodeURIComponent(item.en)}')">🔊 Listen again</button><button class="btn secondary" onclick="this.outerHTML='<b class=&quot;pq-word&quot;>${esc(item.en)}</b>'">Show the word</button></div><div class="pq-grid">${opts.map(o=>`<button class="pq-option" data-en="${esc(o.en)}" aria-label="${esc(o.en)}" onclick="PictureQuiz.check(this)">${o.pic}</button>`).join('')}</div>`;
  app.innerHTML=head+body+`<div id="feedback"></div><div class="controls" id="pq-next"></div></section></div>`;
  if(this.mode==='listen')speakText(encodeURIComponent(item.en));
 },
 check(btn){
  if(this.answered)return;this.answered=true;const item=this.deck[this.n],ok=btn.dataset.en===item.en;
  document.querySelectorAll('[data-en]').forEach(b=>{b.disabled=true;if(b.dataset.en===item.en)b.classList.add('ok')});
  if(ok){this.right++;reward(10)}else{btn.classList.add('wrong');miss()}
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht richtig.'}</div><div class="small">${item.pic} = <b>${esc(item.en)}</b></div>`;
  document.querySelector('#pq-next').innerHTML='<button class="btn" onclick="PictureQuiz.n++;PictureQuiz.render()">Next</button>';
 },
 finish(){
  if(!this.done){this.done=true;if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Picture quiz'+(this.group?' – '+this.group:''),this.right,this.deck.length)}
  const g=game();app.innerHTML=nav()+`<section class="question result"><div class="score">${Math.round(this.right/this.deck.length*100)}%</div><h2>Finished!</h2><p>${this.right} of ${this.deck.length} correct · ⭐ ${g.stars} Sterne gesammelt</p><div class="controls"><button class="btn" onclick="PictureQuiz.start('${this.mode}'${this.group?`,'${this.group}'`:''})">Neue Runde</button><button class="btn secondary" onclick="PictureQuiz.menu()">Back</button></div></section>`;
 }
};

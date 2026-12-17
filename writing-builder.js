/* Writing builder (17.12.2026): pupils build a short text sentence by sentence.
   Blue gaps = your own choice (every choice is right). Orange gaps = grammar (one right answer).
   When all grammar gaps are right, the text is shown and pupils copy it into the Writing Lab.
   Part: 'text' | {c:[free choices]} | {g:'right', o:[other options]} */
const WRITING_BUILDS=[
 {id:'me',title:'About me',icon:'🙋',sentences:[
  ['Hi! My name ',{g:'is',o:['are','am']},' ',{c:['Alex','Sam','Mia','Ben','Lena','Jonas']},'.'],
  ['I ',{g:'am',o:['is','are']},' ',{c:['ten','eleven','twelve','thirteen']},' years old.'],
  ['I live in ',{c:['Schwäbisch Hall','a small village','a big town','a flat in town']},'.'],
  ['I ',{g:'have got',o:['has got','am got']},' ',{c:['a cat','a dog','a rabbit','no pets']},'.'],
  ['My favourite colour ',{g:'is',o:['are','am']},' ',{c:['blue','green','red','purple','yellow']},'.'],
  ['I like ',{c:['football','music','drawing','swimming','computer games']},', but I ',{g:'don’t',o:['doesn’t','not']},' like ',{c:['homework','rain','spiders','fish']},'.']
 ]},
 {id:'family',title:'My family and my home',icon:'🏠',sentences:[
  ['There ',{g:'are',o:['is','am']},' ',{c:['three','four','five','six']},' people in my family.'],
  ['My ',{c:['mum','dad','sister','brother']},' ',{g:'is',o:['are','am']},' very ',{c:['funny','nice','busy','clever']},'.'],
  [{c:['My sister','My brother','My cousin']},' ',{g:'likes',o:['like','liking']},' ',{c:['dancing','football','books','music']},'.'],
  ['We live in a ',{c:['house','flat']},' with a ',{c:['garden','balcony','big kitchen']},'.'],
  ['My room is ',{c:['small','big','tidy','messy']},'. There ',{g:'is',o:['are','am']},' a bed next to the window.'],
  ['My ',{c:['brother’s','sister’s','parents’']},' room is ',{g:'next to',o:['next','to next']},' my room.']
 ]},
 {id:'day',title:'My day and my free time',icon:'⏰',sentences:[
  ['I get up at ',{c:['six o’clock','half past six','seven o’clock','quarter past seven']},' ',{c:['every day','on school days']},'.'],
  ['I ',{g:'have',o:['has','having']},' breakfast with my ',{c:['family','mum','dad','sister']},'.'],
  ['I ',{g:'go',o:['goes','going']},' to school ',{c:['by bus','by bike','on foot','by car']},'.'],
  ['After school I ',{g:'often',o:['oftens','am often']},' ',{c:['play football','meet my friends','read a book','play games']},'.'],
  ['On ',{c:['Mondays','Wednesdays','Fridays','Saturdays']},' my friend ',{g:'plays',o:['play','playing']},' with me.'],
  ['I ',{g:'never',o:['nevers','am never']},' go to bed before ',{c:['eight','nine','ten']},' o’clock.']
 ]},
 {id:'questions',title:'Answer the questions',icon:'❓',sentences:[
  ['What’s your name? – ',{g:'My name is',o:['My name are','I name is']},' ',{c:['Alex','Mia','Sam','Lena']},'.'],
  ['Where are you from? – I’m ',{g:'from',o:['of','to']},' ',{c:['Germany','Turkey','Syria','Ukraine','Italy']},'.'],
  ['Have you got a pet? – ',{g:'Yes, I have.',o:['Yes, I am.','Yes, I do.']},' I’ve got a ',{c:['cat','dog','hamster','fish']},'.'],
  ['Do you like school? – ',{g:'Yes, I do.',o:['Yes, I am.','Yes, I like.']},' My favourite subject is ',{c:['art','English','maths','PE','music']},'.'],
  ['What did you do yesterday? – I ',{g:'played',o:['play','plaied']},' ',{c:['football','with my sister','computer games','in the park']},'.'],
  ['When is your birthday? – It’s ',{g:'in',o:['on','at']},' ',{c:['January','March','May','July','October','December']},'.']
 ]}
];
const WritingBuilder={
 build:null,awarded:false,
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 menu(){return writingLab()},
 cards(){return WRITING_BUILDS.map(b=>`<article class="card" onclick="WritingBuilder.open('${b.id}')"><span class="num">SENTENCE BUILDER · +3 Sterne</span><h3>${b.icon} ${esc(b.title)}</h3><p class="small">Choose your words, check the grammar, then write your text.</p></article>`).join('')},
 open(id){
  const b=this.build=WRITING_BUILDS.find(x=>x.id===id);this.awarded=false;location.hash='build-'+id;let n=0;
  const gap=p=>typeof p==='string'?esc(p):p.c?`<select class="wb-gap wb-free" aria-label="Deine Wahl">${p.c.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:`<select class="wb-gap wb-gram" data-g="${n++}" aria-label="Grammatik"><option value="">…</option>${this.shuffle([p.g,...p.o]).map(x=>`<option>${esc(x)}</option>`).join('')}</select>`;
  app.innerHTML=nav(`<span>›</span><button onclick="writingLab()">Writing</button><span>›</span><b>${esc(b.title)}</b>`)+`<section class="hero"><h1>${b.icon} ${esc(b.title)}</h1><p>Build your text. <span class="wb-key k-free">blue</span> = your choice · <span class="wb-key k-gram">orange</span> = grammar – only one is right.</p></section><section class="question wb-box"><ol class="wb-list">${b.sentences.map(s=>`<li>${s.map(gap).join('')}</li>`).join('')}</ol><div id="wb-feedback"></div><div class="controls"><button class="btn" onclick="WritingBuilder.check()">Check</button></div></section><section id="wb-write"></section>`;
 },
 rightAnswers(){return this.build.sentences.flat().filter(p=>p&&typeof p==='object'&&p.g).map(p=>p.g)},
 text(){const sels=[...document.querySelectorAll('.wb-gap')];let k=0;return this.build.sentences.map(s=>s.map(p=>typeof p==='string'?p:sels[k++].value).join('')).join(' ')},
 check(){
  const right=this.rightAnswers();let ok=0;
  document.querySelectorAll('select.wb-gram').forEach(sel=>{const good=sel.value===right[Number(sel.dataset.g)];sel.classList.toggle('ok',good);sel.classList.toggle('wrong',!!sel.value&&!good);if(good)ok++});
  const f=document.querySelector('#wb-feedback');
  if(ok<right.length){miss();f.innerHTML=`<div class="answer no">${ok} of ${right.length} grammar words are right.</div><div class="small">Look at the orange words again. Who is it? I, he, she, they …?</div>`;return}
  if(!this.awarded){this.awarded=true;reward(30);if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Sentence builder – '+this.build.title,right.length,right.length)}
  f.innerHTML='<div class="answer">✓ Super! Your grammar is right. +3 Sterne</div>';
  const t=this.text();
  document.querySelector('#wb-write').innerHTML=`<section class="question" style="text-align:left"><div class="small"><b>Your text:</b></div><p class="sp-text">${esc(t)}</p><div class="small">Now write it yourself – you can change or add things. Then show it to your teacher.</div><textarea id="wb-own" class="input writing-input" placeholder="Write your text here…"></textarea><div class="controls"><button class="btn secondary" onclick="WritingBuilder.compare()">Compare</button></div><div id="wb-compare" class="small"></div></section>`;
  document.querySelector('#wb-write').scrollIntoView({behavior:'smooth'});
 },
 compare(){
  const own=(document.querySelector('#wb-own').value||'').toLowerCase(),want=this.rightAnswers().map(x=>x.toLowerCase());
  const missing=want.filter(w=>!own.includes(w));
  document.querySelector('#wb-compare').innerHTML=missing.length?`Check these words in your text: <b>${missing.map(esc).join(', ')}</b>`:'✓ All grammar words are in your text. Well done!';
 }
};

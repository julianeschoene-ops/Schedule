/* Reading puzzles (17.12.2026): the sentence puzzle of the Listening Lab, for reading.
   build: read the German sentence, tap the English words in the right order.  {de, en}
   story: read the mixed-up sentences of a short story, tap them in the right order.  {title, s:[sentences in order]}
   No typing – the child taps. 8 tasks (build) or 5 stories per round, +1 Stern each. */
const READING_PUZZLES={
 build:{title:'Build the sentence',icon:'blocks',info:'Read the German sentence. Tap the English words in the right order.',items:[
  {de:'Ich wohne in einer kleinen Stadt.',en:'I live in a small town.'},
  {de:'Mein Bruder ist zwölf Jahre alt.',en:'My brother is twelve years old.'},
  {de:'Wir haben einen schwarzen Hund.',en:'We have got a black dog.'},
  {de:'Sie spielt samstags Tennis.',en:'She plays tennis on Saturdays.'},
  {de:'Darf ich das Fenster öffnen?',en:'Can I open the window?'},
  {de:'Wo ist dein Mäppchen?',en:'Where is your pencil case?'},
  {de:'Er mag keinen Brokkoli.',en:'He doesn’t like broccoli.'},
  {de:'Möchtest du zu meiner Party kommen?',en:'Do you want to come to my party?'},
  {de:'In meinem Zimmer stehen zwei Betten.',en:'There are two beds in my room.'},
  {de:'Meine Mutter arbeitet in einem Krankenhaus.',en:'My mum works in a hospital.'},
  {de:'Wir essen normalerweise um sechs zu Abend.',en:'We usually have dinner at six.'},
  {de:'Was ist deine Lieblingsfarbe?',en:'What’s your favourite colour?'},
  {de:'Ich gehe immer zu Fuß zur Schule.',en:'I always walk to school.'},
  {de:'Sie waren gestern am Strand.',en:'They were at the beach yesterday.'},
  {de:'Bitte schließ die Tür.',en:'Please close the door.'},
  {de:'Ist deine Schwester zu Hause?',en:'Is your sister at home?'},
  {de:'Mein Lieblingsfach ist Kunst.',en:'My favourite subject is art.'},
  {de:'Der Bus kommt um acht Uhr.',en:'The bus comes at eight o’clock.'},
  {de:'Kannst du mir bitte helfen?',en:'Can you help me, please?'},
  {de:'Wir spielen nach der Schule Fußball.',en:'We play football after school.'}
 ]},
 story:{title:'Story puzzle',icon:'story',info:'Read the sentences. Tap them in the right order.',items:[
  {title:'Tom’s morning',pic:'clock',s:['Tom wakes up at seven o’clock.','Then he has a shower.','After that he eats breakfast with his sister.','At half past seven he leaves the house.','He gets to school just in time.']},
  {title:'A cake for Mum',pic:'cake',s:['It’s Mum’s birthday today.','Lisa and Ben want to make a cake.','First they mix flour, eggs and milk.','Then they bake the cake for forty minutes.','In the end Mum is very happy.']},
  {title:'The lost cat',pic:'cat',s:['Mia can’t find her cat Luna.','She looks in the garden, but Luna isn’t there.','Then she asks her neighbour.','The neighbour says, “I saw a cat in my garage.”','Mia finds Luna in the garage, fast asleep.']},
  {title:'A rainy Saturday',pic:'rain',s:['On Saturday morning it is raining.','Sam can’t play football in the park.','So he calls his friend Leo.','Leo comes over and they play a board game.','In the afternoon the sun comes out again.']},
  {title:'At the zoo',pic:'ticket',s:['Class 5b goes to the zoo on Friday.','First they see the lions.','After that they watch the penguins.','At twelve o’clock they have lunch.','On the bus home everybody is tired.']},
  {title:'A new pupil',pic:'people',s:['There is a new girl in our class.','Her name is Aisha and she is from Leeds.','Our teacher says, “Please help Aisha today.”','At break I show her the school.','Now Aisha is my friend.']},
  {title:'Shopping for a party',pic:'bag',s:['Emma wants to have a party on Sunday.','On Saturday she goes shopping with her dad.','They buy crisps, juice and balloons.','At home Emma writes the invitations.','On Sunday all her friends come.']},
  {title:'The school trip',pic:'bus',s:['Yesterday we went to the seaside.','The bus left at eight o’clock.','When we arrived, we played on the beach.','Later we ate fish and chips.','We were home again at six.']}
 ]}
};
const ReadingPuzzle={
 key:null,deck:[],n:0,right:0,done:false,answered:false,picked:[],
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 words(s){return s.replace(/[.?!,]/g,'').split(/\s+/).filter(Boolean)},
 target(){const it=this.deck[this.n];return this.key==='story'?it.s:this.words(it.en)},
 menu(){
  location.hash='reading-puzzle';
  app.innerHTML=nav(`<span>›</span><button onclick="readingCorner()">Reading</button><span>›</span><b>Reading puzzles</b>`)+`<section class="hero"><h1>Reading puzzles</h1><p>Read and tap – no typing. +1 Stern for every puzzle.</p></section><div class="grid">${Object.entries(READING_PUZZLES).map(([k,p])=>`<button class="mode" onclick="ReadingPuzzle.start('${k}')"><span class="icon">${typeof icon==='function'&&ICON_PATHS[p.icon]?icon(p.icon):p.icon}</span><b>${esc(p.title)}</b><span class="small">${esc(p.info)}</span></button>`).join('')}</div>`;
 },
 start(key){if(!READING_PUZZLES[key])return this.menu();this.key=key;this.deck=this.shuffle(READING_PUZZLES[key].items).slice(0,key==='story'?5:8);this.n=0;this.right=0;this.done=false;this.render()},
 render(){
  if(this.n>=this.deck.length)return this.finish();
  const p=READING_PUZZLES[this.key],it=this.deck[this.n],t=this.target();this.answered=false;this.picked=[];
  let mixed=this.shuffle(t.map((x,k)=>({x,k})));for(let r=0;r<5&&mixed.every((m,k)=>m.k===k);r++)mixed=this.shuffle(mixed);
  const story=this.key==='story';
  const pic=typeof icon==='function'?icon(story?it.pic:'swap','ex-icon'):'';const prompt=story?`<div class="ex-head">${pic}<h2>${esc(it.title)}</h2></div>`:`<div class="sp-text ex-row" lang="de">${pic}<span><span class="small">Deutsch</span><br>${esc(it.de)}</span></div>`;
  const bank=mixed.map(m=>`<button class="${story?'gc-option rp-sentence':'gc-card ll-word'}" data-i="${m.k}" onclick="ReadingPuzzle.place(this)">${esc(m.x)}</button>`).join('');
  app.innerHTML=nav(`<span>›</span><button onclick="ReadingPuzzle.menu()">Reading puzzles</button><span>›</span><b>${esc(p.title)}</b>`)+`<div class="practice"><div class="status"><span>${this.n+1} / ${this.deck.length}</span><span>✓ ${this.right}</span></div><section class="question"><div class="small ex-label">${typeof icon==='function'&&ICON_PATHS[p.icon]?icon(p.icon):''}${esc(p.info)} · +1 Stern</div>${prompt}<div class="ll-line${story?' rp-story':''}" id="rp-line" aria-live="polite"></div><div class="gc-options${story?' sp-options':''}" id="rp-bank">${bank}</div><div class="controls rp-tools"><button class="btn secondary" id="rp-undo" onclick="ReadingPuzzle.undo()">↩ Undo</button><button class="btn" id="rp-check" disabled onclick="ReadingPuzzle.check()">Check</button></div><div id="feedback"></div><div class="controls" id="rp-next"></div></section></div>`;
 },
 place(btn){if(this.answered||btn.disabled)return;btn.disabled=true;btn.classList.add('used');this.picked.push(btn);this.paint()},
 undo(){if(this.answered)return;const b=this.picked.pop();if(b){b.disabled=false;b.classList.remove('used')}this.paint()},
 paint(){const t=this.target(),line=document.querySelector('#rp-line');if(line)line.innerHTML=this.picked.map((b,k)=>`<span class="ll-chip">${this.key==='story'?(k+1)+'. ':''}${esc(t[Number(b.dataset.i)])}</span>`).join(' ');const c=document.querySelector('#rp-check');if(c)c.disabled=this.picked.length!==t.length},
 check(){
  const t=this.target();if(this.answered||this.picked.length!==t.length)return;this.answered=true;
  // compare the text, not the position: a word that appears twice may be used in either place
  const ok=this.picked.every((b,k)=>t[Number(b.dataset.i)]===t[k]);
  document.querySelector('#rp-line')?.classList.add(ok?'ok':'wrong');document.querySelector('.question')?.classList.add('rp-done');
  document.querySelectorAll('#rp-bank button,#rp-undo,#rp-check').forEach(b=>b.disabled=true);
  if(ok){this.right++;reward(10)}else miss();
  const solution=this.key==='story'?t.map((s,k)=>`${k+1}. ${esc(s)}`).join('<br>'):esc(this.deck[this.n].en);
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht richtig.'}</div>${ok&&this.key==='story'?'':`<div class="rp-solution">${ok?'':'<span class="small">Richtige Lösung</span>'}<b>${solution}</b></div>`}`;
  document.querySelector('#rp-next').innerHTML='<button class="btn" onclick="ReadingPuzzle.n++;ReadingPuzzle.render()">Next</button>';
 },
 finish(){
  if(!this.done){this.done=true;if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Reading puzzles · '+READING_PUZZLES[this.key].title,this.right,this.deck.length)}
  const g=game();app.innerHTML=nav()+`<section class="question result"><div class="score">${Math.round(this.right/this.deck.length*100)}%</div><h2>Finished!</h2><p>${this.right} of ${this.deck.length} correct · ⭐ ${g.stars} Sterne gesammelt</p><div class="controls"><button class="btn" onclick="ReadingPuzzle.start('${this.key}')">Neue Runde</button><button class="btn secondary" onclick="ReadingPuzzle.menu()">Back</button></div></section>`;
 }
};

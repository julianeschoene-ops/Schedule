/* Listening Lab (17.12.2026): more varied listening practice for grade 5/6.
   No typing anywhere – the child listens and taps.
   gaps:    hear a sentence, tap the missing word.        {say, gap:'word in say', o:[right, wrong, wrong]}
   scenes:  hear a short scene, tap the picture.           {say, q, o:[right emoji, ...]}
   truefalse: see a picture, hear a sentence, true/false.  {pic, say, t:true|false}
   details: hear an announcement, tap the detail.          {say, q (German), o:[right, ...]}
   order:   hear a sentence, tap the words in order.       {say}
   The right option is always o[0] in the data; options are shuffled when shown. */
const LISTENING_LAB={
 gaps:{title:'Gap dictation',icon:'gap',info:'Listen. Tap the missing word.',items:[
  {say:'I go to school by bus.',gap:'by',o:['by','with','on']},
  {say:'My sister is ten years old.',gap:'years',o:['years','yours','ears']},
  {say:'We have English on Monday.',gap:'on',o:['on','in','at']},
  {say:'There is a cat under the table.',gap:'under',o:['under','over','after']},
  {say:'He doesn’t like fish.',gap:'doesn’t',o:['doesn’t','don’t','isn’t']},
  {say:'Can I have a glass of water, please?',gap:'glass',o:['glass','class','grass']},
  {say:'My favourite subject is art.',gap:'subject',o:['subject','project','object']},
  {say:'She always gets up at seven o’clock.',gap:'always',o:['always','also','already']},
  {say:'Our house has got a big garden.',gap:'garden',o:['garden','guard','garage']},
  {say:'Where are my shoes?',gap:'shoes',o:['shoes','shows','choose']},
  {say:'They are playing football in the park.',gap:'playing',o:['playing','praying','paying']},
  {say:'I’m hungry. Let’s have lunch.',gap:'hungry',o:['hungry','angry','funny']},
  {say:'My brother’s bike is blue.',gap:'bike',o:['bike','like','kite']},
  {say:'Yesterday we went to the zoo.',gap:'went',o:['went','want','wind']},
  {say:'Please write the date in your exercise book.',gap:'write',o:['write','read','draw']},
  {say:'The film starts at half past six.',gap:'half',o:['half','have','hall']},
  {say:'What’s the weather like today?',gap:'weather',o:['weather','water','winter']},
  {say:'Tom has got two rabbits.',gap:'rabbits',o:['rabbits','robots','habits']},
  {say:'Excuse me, where is the station?',gap:'station',o:['station','nation','stadium']},
  {say:'I usually walk to school with my friend.',gap:'walk',o:['walk','work','wake']}
 ]},
 scenes:{title:'Listen and point',icon:'image',info:'Listen to the scene. Tap the right picture.',pics:true,items:[
  {say:'What’s the weather like? – Oh no, it’s raining again!',q:'What’s the weather like?',o:['🌧️','☀️','❄️','🌈']},
  {say:'Mum, I’m going to the swimming pool with Ben. – OK, have fun!',q:'Where is the boy going?',o:['🏊','🎬','📚','⚽']},
  {say:'What would you like? – A cheese sandwich, please.',q:'What does the girl want?',o:['🥪','🍕','🍦','🍎']},
  {say:'Let’s play a game! – Good idea. I’ve got my new ball here.',q:'What do they play with?',o:['⚽','🎲','🃏','🪁']},
  {say:'Happy birthday, Lisa! Here’s your present. – Oh, thank you! A puppy!',q:'What is Lisa’s present?',o:['🐶','🐱','🐰','🐟']},
  {say:'How do you get to school? – I always go by bike.',q:'How does he get to school?',o:['🚲','🚌','🚗','🚶']},
  {say:'It’s so cold today. Where’s my hat? – Here it is, on the chair.',q:'What is the girl looking for?',o:['🧢','🧤','🧣','👟']},
  {say:'Can you help me? I can’t find my glasses. – They’re on your head, Grandpa!',q:'What can’t Grandpa find?',o:['👓','🔑','📱','⌚']},
  {say:'Dad, can we have pizza tonight? – Sorry, we’re having fish and chips.',q:'What is for dinner?',o:['🐟','🍕','🍝','🍔']},
  {say:'What’s your hobby? – I play the guitar in a band.',q:'What is her hobby?',o:['🎸','🎹','🥁','🎻']},
  {say:'Where’s the cat? – Look, it’s sleeping on the sofa.',q:'Where is the cat?',o:['🛋️','🛏️','🚪','🪟']},
  {say:'Quick, the bus is here! – Wait, I need my schoolbag!',q:'What does the boy need?',o:['🎒','📱','🧢','☂️']},
  {say:'I’m going shopping. Do we need anything? – Yes, milk and eggs, please.',q:'What do they need?',o:['🥛','🧃','🍞','🧀']},
  {say:'What time is it? – It’s twelve o’clock. Time for lunch!',q:'What time is it?',o:['🕛','🕒','🕖','🕘']},
  {say:'Look at the sky! – Wow, a rainbow!',q:'What can they see?',o:['🌈','🌙','⭐','✈️']},
  {say:'Do you want to watch a film tonight? – Yes, let’s go to the cinema.',q:'Where are they going?',o:['🎬','🏟️','🏫','🏥']}
 ]},
 truefalse:{title:'True or false?',icon:'truefalse',info:'Look at the picture. Listen. True or false?',items:[
  {pic:'🐱',say:'This is a cat.',t:true},
  {pic:'🐶',say:'This is a horse.',t:false},
  {pic:'🍎',say:'It’s a red apple.',t:true},
  {pic:'🍌',say:'It’s a green pear.',t:false},
  {pic:'☀️',say:'It’s sunny today.',t:true},
  {pic:'❄️',say:'It’s very hot today.',t:false},
  {pic:'🚲',say:'This is a bike.',t:true},
  {pic:'🚌',say:'This is a train.',t:false},
  {pic:'🕖',say:'It’s seven o’clock.',t:true},
  {pic:'🕒',say:'It’s nine o’clock.',t:false},
  {pic:'👟',say:'These are shoes.',t:true},
  {pic:'🧤',say:'These are socks.',t:false},
  {pic:'📚',say:'There are some books.',t:true},
  {pic:'🎂',say:'It’s a birthday cake.',t:true},
  {pic:'🏊',say:'The boy is playing football.',t:false},
  {pic:'😴',say:'He is sleeping.',t:true},
  {pic:'🍕',say:'This is a sandwich.',t:false},
  {pic:'🌧️',say:'It’s raining.',t:true},
  {pic:'🐟',say:'This is a bird.',t:false},
  {pic:'🎸',say:'This is a guitar.',t:true}
 ]},
 details:{title:'Listen for details',icon:'search',info:'Listen carefully. Tap the right detail.',items:[
  {say:'The train to London leaves from platform four.',q:'Von welchem Gleis fährt der Zug?',o:['Gleis 4','Gleis 14','Gleis 40']},
  {say:'The museum is open from nine to five.',q:'Wann hat das Museum geöffnet?',o:['9 bis 17 Uhr','5 bis 9 Uhr','9 bis 15 Uhr']},
  {say:'A ticket for children costs three pounds fifty.',q:'Was kostet ein Kinderticket?',o:['£3.50','£3.15','£5.30']},
  {say:'Good morning, everybody. Today the canteen has pizza and salad.',q:'Was gibt es heute in der Mensa?',o:['Pizza und Salat','Nudeln und Salat','Pizza und Suppe']},
  {say:'Attention, please! The school trip on Friday starts at eight o’clock at the main gate.',q:'Wo treffen sich alle?',o:['Am Haupttor','In der Turnhalle','Am Bahnhof']},
  {say:'My phone number is oh one seven five, three two eight.',q:'Welche Nummer hörst du?',o:['0175 328','0157 328','0175 382']},
  {say:'The swimming pool is closed on Mondays.',q:'Wann ist das Schwimmbad geschlossen?',o:['Montags','Mittwochs','Sonntags']},
  {say:'Football practice is on Tuesday and Thursday after school.',q:'Wann ist Fußballtraining?',o:['Dienstag und Donnerstag','Montag und Mittwoch','Nur am Donnerstag']},
  {say:'My birthday is on the twenty-first of June.',q:'Wann ist der Geburtstag?',o:['21. Juni','12. Juni','21. Juli']},
  {say:'There are twenty-eight pupils in my class: fifteen girls and thirteen boys.',q:'Wie viele Mädchen sind in der Klasse?',o:['15','13','28']},
  {say:'The library is on the second floor, next to the computer room.',q:'Wo ist die Bibliothek?',o:['Im 2. Stock neben dem Computerraum','Im 1. Stock neben der Mensa','Im Erdgeschoss neben dem Eingang']},
  {say:'Please bring your PE kit and a bottle of water tomorrow.',q:'Was sollst du morgen mitbringen?',o:['Sportsachen und Wasser','Malsachen und Saft','Sportsachen und Geld']},
  {say:'The bus number thirty-six goes to the city centre.',q:'Welcher Bus fährt in die Stadt?',o:['Linie 36','Linie 63','Linie 26']},
  {say:'It’s cold and windy today, but tomorrow it will be sunny.',q:'Wie wird das Wetter morgen?',o:['Sonnig','Windig','Regnerisch']},
  {say:'Lucy has got two brothers and one sister.',q:'Wie viele Geschwister hat Lucy?',o:['3','2','1']},
  {say:'The film starts at quarter to eight.',q:'Wann beginnt der Film?',o:['19:45 Uhr','20:15 Uhr','19:15 Uhr']}
 ]},
 order:{title:'Sentence puzzle',icon:'order',info:'Listen. Tap the words in the right order.',items:[
  {say:'I live in a small town.'},
  {say:'My brother is twelve years old.'},
  {say:'We have got a black dog.'},
  {say:'She plays tennis on Saturdays.'},
  {say:'Can I open the window?'},
  {say:'Where is your pencil case?'},
  {say:'He doesn’t like broccoli.'},
  {say:'Do you want to come to my party?'},
  {say:'There are two beds in my room.'},
  {say:'My mum works in a hospital.'},
  {say:'We usually have dinner at six.'},
  {say:'What’s your favourite colour?'},
  {say:'I always walk to school.'},
  {say:'They went to the beach yesterday.'},
  {say:'Please close the door.'},
  {say:'Is your sister at home?'}
 ]}
};
const ListeningLab={
 key:null,deck:[],n:0,right:0,done:false,answered:false,picked:[],
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 words(s){return s.replace(/[.?!,]/g,'').split(/\s+/).filter(Boolean)},
 menu(){
  location.hash='listening';
  app.innerHTML=nav(`<span>›</span><button onclick="skills()">Skills</button><span>›</span><b>Listening Lab</b>`)+`<section class="hero"><h1>Listening Lab</h1><p>Listen and tap – no typing. 10 tasks · +1 Stern each. Use headphones if you can.</p></section><div class="grid">${Object.entries(LISTENING_LAB).map(([k,p])=>`<button class="mode" onclick="ListeningLab.start('${k}')"><span class="icon">${typeof icon==='function'&&ICON_PATHS[p.icon]?icon(p.icon):p.icon}</span><b>${esc(p.title)}</b><span class="small">${esc(p.info)}</span></button>`).join('')}</div>`;
 },
 start(key){if(!LISTENING_LAB[key])return this.menu();this.key=key;this.deck=this.shuffle(LISTENING_LAB[key].items).slice(0,10);this.n=0;this.right=0;this.done=false;this.render()},
 say(){speakText(encodeURIComponent(this.deck[this.n].say))},
 render(){
  if(this.n>=this.deck.length)return this.finish();
  const p=LISTENING_LAB[this.key],it=this.deck[this.n];this.answered=false;this.picked=[];
  const listen=`<div class="controls"><button class="btn secondary" onclick="ListeningLab.say()">🔊 Listen again</button>${this.key==='order'?'':'<button class="btn secondary" onclick="ListeningLab.showText(this)">Show the text</button>'}</div>`;
  let body='';
  if(this.key==='gaps'){const gapped=esc(it.say).replace(new RegExp('\\b'+esc(it.gap).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b'),'<span class="ll-gap">_____</span>');body=`<div class="sp-text ll-sentence">${gapped}</div>${this.options(it.o,false)}`}
  else if(this.key==='scenes')body=`<div class="sp-text">${esc(it.q)}</div>${this.options(it.o,true)}`;
  else if(this.key==='truefalse')body=`<div class="ll-pic" aria-hidden="true">${it.pic}</div><div class="gc-options"><button class="gc-option ll-tf" data-k="${it.t?0:1}" onclick="ListeningLab.check(this)">✓ True</button><button class="gc-option ll-tf" data-k="${it.t?1:0}" onclick="ListeningLab.check(this)">✗ False</button></div>`;
  else if(this.key==='details')body=`<div class="sp-text">${esc(it.q)}</div>${this.options(it.o,false,true)}`;
  else if(this.key==='order'){const w=this.words(it.say);let mixed=this.shuffle(w.map((x,k)=>({x,k})));for(let t=0;t<5&&mixed.every((m,k)=>m.x===w[k]);t++)mixed=this.shuffle(mixed);
   body=`<div class="ll-line" id="ll-line" aria-live="polite"></div><div class="gc-options" id="ll-bank">${mixed.map(m=>`<button class="gc-card ll-word" data-w="${esc(m.x)}" onclick="ListeningLab.place(this)">${esc(m.x)}</button>`).join('')}</div><div class="controls rp-tools"><button class="btn secondary" onclick="ListeningLab.undo()">↩ Undo</button><button class="btn" id="ll-check" disabled onclick="ListeningLab.checkOrder()">Check</button></div>`}
  app.innerHTML=nav(`<span>›</span><button onclick="ListeningLab.menu()">Listening Lab</button><span>›</span><b>${esc(p.title)}</b>`)+`<div class="practice"><div class="status"><span>${this.n+1} / ${this.deck.length}</span><span>✓ ${this.right}</span></div><section class="question"><div class="small ex-label">${typeof icon==='function'&&ICON_PATHS[p.icon]?icon(p.icon):''}${esc(p.info)} · +1 Stern</div>${listen}${body}<div id="feedback"></div><div class="controls" id="ll-next"></div></section></div>`;
  this.say();
 },
 options(o,pics,list){const opts=this.shuffle(o.map((x,k)=>({x,k})));return pics?`<div class="pq-grid">${opts.map(v=>`<button class="pq-option" data-k="${v.k}" onclick="ListeningLab.check(this)">${v.x}</button>`).join('')}</div>`:`<div class="gc-options${list?' sp-options':''}">${opts.map(v=>`<button class="gc-option" data-k="${v.k}" onclick="ListeningLab.check(this)">${esc(v.x)}</button>`).join('')}</div>`},
 showText(btn){const b=document.createElement('b');b.className='pq-word';b.textContent=this.deck[this.n].say;btn.replaceWith(b)},
 feedback(ok,solution){
  if(ok){this.right++;reward(10)}else miss();
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht richtig.'}</div><div class="small">You heard: <b>${esc(this.deck[this.n].say)}</b></div>${ok||!solution?'':`<div class="small">Richtige Lösung: <b>${solution}</b></div>`}`;
  document.querySelector('#ll-next').innerHTML='<button class="btn" onclick="ListeningLab.n++;ListeningLab.render()">Next</button>';
 },
 check(btn){
  if(this.answered)return;this.answered=true;const it=this.deck[this.n],ok=btn.dataset.k==='0';
  document.querySelectorAll('[data-k]').forEach(b=>{b.disabled=true;if(b.dataset.k==='0')b.classList.add('ok')});
  if(!ok)btn.classList.add('wrong');
  const solution=this.key==='truefalse'?(it.t?'True':'False'):this.key==='scenes'?it.o[0]:esc(it.o[0]);
  this.feedback(ok,solution);
 },
 place(btn){if(this.answered||btn.disabled)return;btn.disabled=true;btn.classList.add('used');this.picked.push(btn);this.paintLine()},
 undo(){if(this.answered)return;const b=this.picked.pop();if(b){b.disabled=false;b.classList.remove('used')}this.paintLine()},
 paintLine(){const line=document.querySelector('#ll-line');if(line)line.innerHTML=this.picked.map(b=>`<span class="ll-chip">${esc(b.dataset.w)}</span>`).join(' ');const c=document.querySelector('#ll-check');if(c)c.disabled=this.picked.length!==this.words(this.deck[this.n].say).length},
 checkOrder(){
  if(this.answered)return;const target=this.words(this.deck[this.n].say);if(this.picked.length!==target.length)return;this.answered=true;
  const ok=this.picked.every((b,k)=>b.dataset.w===target[k]);
  const line=document.querySelector('#ll-line');if(line)line.classList.add(ok?'ok':'wrong');document.querySelector('.question')?.classList.add('rp-done');
  document.querySelectorAll('#ll-bank button,.controls .btn.secondary').forEach(b=>{if(b.closest('#ll-bank')||/Undo/.test(b.textContent))b.disabled=true});const c=document.querySelector('#ll-check');if(c)c.disabled=true;
  this.feedback(ok,esc(this.deck[this.n].say));
 },
 finish(){
  if(!this.done){this.done=true;if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Listening Lab · '+LISTENING_LAB[this.key].title,this.right,this.deck.length)}
  const g=game();app.innerHTML=nav()+`<section class="question result"><div class="score">${Math.round(this.right/this.deck.length*100)}%</div><h2>Finished!</h2><p>${this.right} of ${this.deck.length} correct · ⭐ ${g.stars} Sterne gesammelt</p><div class="controls"><button class="btn" onclick="ListeningLab.start('${this.key}')">Neue Runde</button><button class="btn secondary" onclick="ListeningLab.menu()">Back</button></div></section>`;
 }
};

/* Skills pack (17.12.2026): one tap exercise for every competency of the English grid that had
   no practice yet. Every task is "tap the answer" – no free text – so every right answer counts.
   Item: {say?:'text spoken aloud', q?:'text shown', pics?:true (options are pictures), o:[options], a:index of right option}
   The right option is always o[0] in the data; options are shuffled when shown. */
const SKILL_PACKS={
 instructions:{title:'Classroom English',area:'Hörverstehen',icon:'headphones',info:'Listen to your teacher. Tap the right picture.',pics:true,items:[
  {say:'Open your book.',o:['📖','🚪','🪟','🎒']},
  {say:'Close the door, please.',o:['🚪','📖','🪟','💡']},
  {say:'Open the window, please.',o:['🪟','🚪','📖','🎒']},
  {say:'Put up your hand.',o:['✋','👂','👀','✏️']},
  {say:'Listen carefully.',o:['👂','✋','✍️','🗣️']},
  {say:'Look at the board.',o:['👀','👂','✍️','🤫']},
  {say:'Be quiet, please.',o:['🤫','🗣️','👂','🎵']},
  {say:'Write your name on the paper.',o:['✍️','👀','👂','✂️']},
  {say:'Work with a partner.',o:['👫','🧍','✍️','📖']},
  {say:'Take out your pencil.',o:['✏️','✂️','📏','🖊️']},
  {say:'Cut out the picture.',o:['✂️','✏️','📏','🖍️']},
  {say:'Turn off the light, please.',o:['💡','🪟','🚪','📺']},
  {say:'Pack your schoolbag.',o:['🎒','📖','🧢','🛏️']},
  {say:'Draw a line with your ruler.',o:['📏','✂️','✏️','🖍️']},
  {say:'Colour the picture.',o:['🖍️','✂️','📏','✍️']},
  {say:'Sing the song together.',o:['🎵','🤫','👂','📖']},
  {say:'Say it out loud.',o:['🗣️','🤫','👀','✍️']},
  {say:'Stand up, please.',o:['🧍','🪑','👫','✋']},
  {say:'Sit down, please.',o:['🪑','🧍','🛏️','🚪']}
 ]},
 numbers:{title:'Numbers, dates & time',area:'Wortschatz',icon:'hash',info:'Listen and tap what you hear.',items:null},
 talk:{title:'Talk time',area:'Sprechen',icon:'chat',info:'Listen to the question. Tap the best answer – then say it out loud.',items:[
  {say:'Hello! What’s your name?',o:['My name is Tom.','I’m eleven.','It’s Monday.']},
  {say:'How old are you?',o:['I’m eleven years old.','I’m fine, thanks.','I’m from Germany.']},
  {say:'How are you today?',o:['I’m fine, thanks. And you?','I’m twelve.','It’s on the table.']},
  {say:'Where are you from?',o:['I’m from Germany.','I’m in Year 6.','It’s sunny.']},
  {say:'What’s your favourite subject?',o:['My favourite subject is art.','My favourite food is pizza.','My birthday is in May.']},
  {say:'Have you got any brothers or sisters?',o:['Yes, I’ve got one sister.','Yes, I’ve got a pencil.','Yes, it’s my school.']},
  {say:'What does your mum do?',o:['She’s a nurse.','She’s ten.','She’s in the kitchen now.']},
  {say:'Where is your room?',o:['It’s next to the bathroom.','It’s at seven o’clock.','It’s my sister.']},
  {say:'What do you do in your free time?',o:['I play football with my friends.','I get up at seven.','I’m from Hamburg.']},
  {say:'When do you get up in the morning?',o:['I get up at half past six.','I get up in the kitchen.','I get up with my dog.']},
  {say:'Excuse me, where is the station?',o:['Go straight on and turn left.','It’s ten o’clock.','Yes, I like trains.']},
  {say:'What did you do at the weekend?',o:['I visited my grandma.','I visit my grandma.','I will visit my grandma.']},
  {say:'Goodbye! See you tomorrow.',o:['Bye! See you.','Hello! Nice to meet you.','Yes, please.']},
  {say:'Can I borrow your ruler, please?',o:['Sure, here you are.','No, I’m eleven.','It’s blue and red.']},
  {say:'What’s the weather like today?',o:['It’s cold and rainy.','It’s Tuesday.','It’s my cat.']},
  {say:'Do you like pizza?',o:['Yes, I do.','Yes, I am.','Yes, it is.']},
  {say:'Is this your bag?',o:['No, it isn’t. It’s Mia’s bag.','No, I don’t.','No, I can’t.']},
  {say:'What time is it?',o:['It’s half past two.','It’s Monday.','It’s in the park.']}
 ]},
 mediation:{title:'Help a friend',area:'Sprachmittlung',icon:'swap',info:'Your friend needs help. Tap the right translation.',items:[
  {q:'Ein Schild im Zoo: „Please do not feed the animals.“ Was bedeutet das?',o:['Bitte die Tiere nicht füttern.','Bitte die Tiere füttern.','Die Tiere sind nicht da.']},
  {q:'An der Tür steht: „Closed on Sundays.“ Was sagst du deiner Oma?',o:['Sonntags ist geschlossen.','Sonntags ist offen.','Es schließt um sieben.']},
  {q:'Die Lehrerin sagt: „Homework for Friday: page 34, exercise 2.“ Dein Freund war krank.',o:['Hausaufgabe bis Freitag: Seite 34, Aufgabe 2.','Hausaufgabe bis Montag: Seite 2, Aufgabe 34.','Am Freitag gibt es keine Hausaufgabe.']},
  {q:'Ein Tourist fragt: „Where can I buy a ticket?“ Was will er wissen?',o:['Wo er eine Fahrkarte kaufen kann.','Wann der Zug fährt.','Wie viel eine Fahrkarte kostet.']},
  {q:'Auf der Packung steht: „Bake for 20 minutes.“ Was sagst du deinem Bruder?',o:['20 Minuten backen.','20 Minuten abkühlen lassen.','Um 20 Uhr backen.']},
  {q:'Deine Mutter fragt: Was heißt „The museum opens at 10 a.m.“?',o:['Das Museum öffnet um 10 Uhr morgens.','Das Museum schließt um 10 Uhr.','Das Museum ist 10 Minuten entfernt.']},
  {q:'Dein kleiner Bruder möchte wissen, was „I’m hungry“ heißt.',o:['Ich habe Hunger.','Ich bin müde.','Ich habe Durst.']},
  {q:'Du willst auf Englisch sagen: „Wo ist die Toilette?“',o:['Where is the toilet?','Where is the kitchen?','Who is in the toilet?']},
  {q:'Du willst auf Englisch sagen: „Ich mag keine Tomaten.“',o:['I don’t like tomatoes.','I like tomatoes.','I don’t have tomatoes.']},
  {q:'Dein Vater möchte im Café fragen: „Kann ich mit Karte zahlen?“',o:['Can I pay by card?','Can I have a card?','Can I play cards?']},
  {q:'Deine Freundin will sagen: „Ich habe meinen Schlüssel verloren.“',o:['I’ve lost my key.','I’ve found my key.','I’ve got your key.']},
  {q:'Der Busfahrer sagt: „This bus doesn’t stop at the station.“ Was sagst du deiner Mutter?',o:['Dieser Bus hält nicht am Bahnhof.','Dieser Bus fährt zum Bahnhof.','Der Bus steht am Bahnhof.']},
  {q:'Deine Gastfamilie sagt: „Dinner is at half past six.“',o:['Abendessen gibt es um halb sieben.','Abendessen gibt es um sechs.','Abendessen gibt es um halb sechs.']},
  {q:'Du willst auf Englisch fragen: „Wie viel kostet das?“',o:['How much is it?','How old is it?','How many are there?']},
  {q:'Ein Schild im Park: „Keep off the grass.“ Was bedeutet das?',o:['Den Rasen nicht betreten.','Den Rasen mähen.','Hier gibt es Gras zu kaufen.']},
  {q:'Deine Oma fragt, was auf der Karte steht: „Happy birthday! Have a great day!“',o:['Alles Gute zum Geburtstag! Hab einen tollen Tag!','Frohe Weihnachten! Schöne Ferien!','Gute Besserung! Bis bald!']}
 ]},
 reading:{title:'Read and find',area:'Leseverstehen',icon:'book',info:'Read the short text. Tap the right answer.',items:[
  {q:'📝 “Mix the flour and the milk. Then add two eggs. Bake the pancakes in a hot pan.”\n\nWhat do you add after the milk?',o:['two eggs','sugar','apples']},
  {q:'📝 “Take the bus number 7 to the station. Get off at the second stop.”\n\nWhere do you get off?',o:['at the second stop','at the seventh stop','at the first stop']},
  {q:'📝 “Turn on the computer. Click on the blue star. Write your name and press ENTER.”\n\nWhat do you click on?',o:['the blue star','the red button','your name']},
  {q:'📝 “Water the plants every morning, but only a little!”\n\nHow often do you water the plants?',o:['every morning','every evening','once a week']},
  {q:'💬 Ben: “Mum, where are my football boots?”\nMum: “Under your bed, as always!”\n\nWhere are the boots?',o:['under Ben’s bed','in the kitchen','at school']},
  {q:'💬 Lily: “Can we go to the park?”\nDad: “Not now. It’s raining. Maybe after lunch.”\n\nWhy can’t they go now?',o:['It’s raining.','Dad is tired.','The park is closed.']},
  {q:'💬 Shop assistant: “That’s £4.50, please.”\nTom: “Here’s five pounds.”\nShop assistant: “And 50p change.”\n\nHow much change does Tom get?',o:['50p','£4.50','£5']},
  {q:'📱 “Hi Sam! Football practice is on Thursday this week, not Wednesday. Bring water! – Coach Lee”\n\nWhen is football practice this week?',o:['on Thursday','on Wednesday','on Friday']},
  {q:'📌 “LOST: small black cat with white paws. Her name is Luna. Please call 0123 456.”\n\nWhat is the text about?',o:['a lost cat','a new cat shop','a cat show']},
  {q:'📌 “School trip to the zoo on 3rd June. Bring a packed lunch and a raincoat.”\n\nWhat must you bring?',o:['lunch and a raincoat','money and a camera','a swimsuit']},
  {q:'📖 “Robin was hungry and cold. He found a small house in the forest. An old woman opened the door and smiled.”\n\nHow did Robin feel?',o:['hungry and cold','happy and warm','angry and tired']},
  {q:'📖 “Mia opened the box. Inside was a tiny puppy! She laughed and hugged her dad.”\n\nWhat was in the box?',o:['a puppy','a cake','a kitten']}
 ]}
};
const SkillPack={
 key:null,deck:[],n:0,right:0,done:false,answered:false,
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 numberWord(n){const ones=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];if(n<20)return ones[n];if(n===100)return 'one hundred';return tens[Math.floor(n/10)]+(n%10?'-'+ones[n%10]:'')},
 ordinal(n){const w={1:'first',2:'second',3:'third',4:'fourth',5:'fifth',6:'sixth',7:'seventh',8:'eighth',9:'ninth',10:'tenth',11:'eleventh',12:'twelfth',13:'thirteenth',14:'fourteenth',15:'fifteenth',16:'sixteenth',17:'seventeenth',18:'eighteenth',19:'nineteenth',20:'twentieth',21:'twenty-first',22:'twenty-second',23:'twenty-third',24:'twenty-fourth',25:'twenty-fifth',26:'twenty-sixth',27:'twenty-seventh',28:'twenty-eighth',29:'twenty-ninth',30:'thirtieth',31:'thirty-first'};return w[n]},
 suffix(n){return n%10===1&&n!==11?'st':n%10===2&&n!==12?'nd':n%10===3&&n!==13?'rd':'th'},
 numberItems(){
  const M=['January','February','March','April','May','June','July','August','September','October','November','December'],r=k=>Math.floor(Math.random()*k),out=[];
  for(let k=0;k<4;k++){const n=21+r(79),swap=Number(String(n).split('').reverse().join(''));const o=[n,swap!==n&&swap>9?swap:n+10,n%10===9?n-1:n+1].map(String);if(new Set(o).size===3)out.push({say:this.numberWord(n),o})}
  for(let k=0;k<3;k++){const d=1+r(28),m=r(12),d2=d<=10?d+10:d-10,m2=(m+2)%12;out.push({say:'the '+this.ordinal(d)+' of '+M[m],o:[d+this.suffix(d)+' '+M[m],d2+this.suffix(d2)+' '+M[m],d+this.suffix(d)+' '+M[m2]]})}
  const times=[[7,30,'half past seven','7:30','6:30','7:15'],[3,15,'quarter past three','3:15','3:45','2:15'],[9,45,'quarter to ten','9:45','10:15','10:45'],[12,0,'twelve o’clock','12:00','2:00','11:00'],[4,20,'twenty past four','4:20','4:40','3:20'],[8,50,'ten to nine','8:50','9:10','8:10']];
  for(const t of this.shuffle(times).slice(0,3))out.push({say:'It’s '+t[2]+'.',o:[t[3],t[4],t[5]]});
  return this.shuffle(out);
 },
 items(key){return key==='numbers'?this.numberItems():SKILL_PACKS[key].items},
 menu(){
  location.hash='skills-pack';
  app.innerHTML=nav(`<span>›</span><button onclick="skills()">Skills</button><span>›</span><b>Everyday English</b>`)+`<section class="hero"><h1>Everyday English</h1><p>Listen, read and tap. 10 questions · +1 Stern each.</p></section><div class="grid">${Object.entries(SKILL_PACKS).map(([k,p])=>`<button class="mode" onclick="SkillPack.start('${k}')"><span class="icon">${typeof icon==='function'&&ICON_PATHS[p.icon]?icon(p.icon):p.icon}</span><b>${esc(p.title)}</b><span class="small">${esc(p.area)} · ${esc(p.info)}</span></button>`).join('')}</div>`;
 },
 start(key){this.key=key;this.deck=this.shuffle(this.items(key)).slice(0,10);this.n=0;this.right=0;this.done=false;this.render()},
 render(){
  if(this.n>=this.deck.length)return this.finish();
  const p=SKILL_PACKS[this.key],it=this.deck[this.n],opts=this.shuffle(it.o.map((x,k)=>({x,k})));this.answered=false;
  const listen=it.say?`<div class="controls"><button class="btn secondary" onclick="speakText('${encodeURIComponent(it.say)}')">🔊 Listen again</button><button class="btn secondary" onclick="SkillPack.showText(this)">Show the text</button></div>`:'';
  const prompt=it.q?`<div class="sp-text">${esc(it.q).replace(/\n/g,'<br>')}</div>`:'';
  const options=p.pics?`<div class="pq-grid">${opts.map(o=>`<button class="pq-option" data-k="${o.k}" onclick="SkillPack.check(this)">${o.x}</button>`).join('')}</div>`:`<div class="gc-options sp-options">${opts.map(o=>`<button class="gc-option" data-k="${o.k}" onclick="SkillPack.check(this)">${esc(o.x)}</button>`).join('')}</div>`;
  app.innerHTML=nav(`<span>›</span><button onclick="SkillPack.menu()">Everyday English</button><span>›</span><b>${esc(p.title)}</b>`)+`<div class="practice"><div class="status"><span>${this.n+1} / ${this.deck.length}</span><span>✓ ${this.right}</span></div><section class="question"><div class="small ex-label">${typeof icon==='function'&&ICON_PATHS[p.icon]?icon(p.icon):''}${esc(p.info)} · +1 Stern</div>${prompt}${listen}${options}<div id="feedback"></div><div class="controls" id="sp-next"></div></section></div>`;
  if(it.say)speakText(encodeURIComponent(it.say));
 },
 showText(btn){const b=document.createElement('b');b.className='pq-word';b.textContent=this.deck[this.n].say;btn.replaceWith(b)},
 check(btn){
  if(this.answered)return;this.answered=true;const it=this.deck[this.n],ok=btn.dataset.k==='0';
  document.querySelectorAll('[data-k]').forEach(b=>{b.disabled=true;if(b.dataset.k==='0')b.classList.add('ok')});
  if(ok){this.right++;reward(10)}else{btn.classList.add('wrong');miss()}
  const sayIt=this.key==='talk'?'<div class="small">🗣️ Now say the answer out loud!</div>':'';
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht richtig.'}</div>${it.say?`<div class="small">You heard: <b>${esc(it.say)}</b></div>`:''}${ok?'':`<div class="small">Richtige Lösung: <b>${SKILL_PACKS[this.key].pics?it.o[0]:esc(it.o[0])}</b></div>`}${sayIt}`;
  document.querySelector('#sp-next').innerHTML='<button class="btn" onclick="SkillPack.n++;SkillPack.render()">Next</button>';
 },
 finish(){
  if(!this.done){this.done=true;if(typeof PracticeJournal!=='undefined')PracticeJournal.activity(SKILL_PACKS[this.key].title,this.right,this.deck.length)}
  const g=game();app.innerHTML=nav()+`<section class="question result"><div class="score">${Math.round(this.right/this.deck.length*100)}%</div><h2>Finished!</h2><p>${this.right} of ${this.deck.length} correct · ⭐ ${g.stars} Sterne gesammelt</p><div class="controls"><button class="btn" onclick="SkillPack.start('${this.key}')">Neue Runde</button><button class="btn secondary" onclick="SkillPack.menu()">Back</button></div></section>`;
 }
};

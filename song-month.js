/* English Practice: Song of the month (19.12.2026).
   One well-known traditional song per month (all old, public-domain songs). The children fill the
   gaps with dropdowns, listen to every line, learn a few words and get a star once a day per song.
   Gaps are written as {right|wrong|wrong}. Older songs stay available in the list below. */
const SongOfMonth={
 songs:[
  {id:'happy',month:0,title:'If You’re Happy and You Know It',emoji:'😊',
   about:'Ein Mitmach-Lied: Bei jeder Strophe machst du etwas anderes – klatschen, stampfen, rufen.',
   words:[['happy','glücklich','😊'],['clap','klatschen','👏'],['hands','Hände','🙌'],['stamp','stampfen','🦶'],['feet','Füße','👣'],['shout','rufen','📣']],
   lines:['If you’re {happy|hungry|tired} and you know it, {clap|wash|open} your hands.','If you’re happy and you know it, clap your {hands|feet|ears}.','If you’re happy and you know it, then your {face|hair|bag} will surely show it.','If you’re happy and you know it, clap your hands.','If you’re happy and you know it, {stamp|brush|close} your feet.','If you’re happy and you know it, shout “{Hurray|Goodbye|Sorry}!”']},
  {id:'head',month:1,title:'Head, Shoulders, Knees and Toes',emoji:'🧍',
   about:'Ein Lied über den Körper. Beim Singen zeigst du auf jeden Körperteil.',
   words:[['head','Kopf','🙂'],['shoulders','Schultern','🤷'],['knees','Knie','🦵'],['toes','Zehen','🦶'],['eyes','Augen','👀'],['ears','Ohren','👂'],['mouth','Mund','👄'],['nose','Nase','👃']],
   lines:['{Head|Hand|Hat}, shoulders, knees and toes, knees and toes.','Head, {shoulders|fingers|legs}, knees and {toes|nose|eyes}, knees and toes.','And {eyes|arms|feet} and ears and {mouth|hand|knee} and nose.','Head, shoulders, {knees|ears|hands} and toes, knees and toes.']},
  {id:'farm',month:2,title:'Old MacDonald Had a Farm',emoji:'🐄',
   about:'Auf dem Bauernhof von Old MacDonald gibt es viele Tiere – und jedes macht ein anderes Geräusch.',
   words:[['farm','Bauernhof','🚜'],['cow','Kuh','🐄'],['pig','Schwein','🐖'],['duck','Ente','🦆'],['here','hier','👇'],['there','dort','👉'],['everywhere','überall','🌍']],
   lines:['Old MacDonald had a {farm|car|house}, E-I-E-I-O.','And on his farm he had a {cow|cat|fish}, E-I-E-I-O.','With a moo moo {here|now|down} and a moo moo {there|then|up},','Here a moo, there a moo, {everywhere|nowhere|somewhere} a moo moo.','And on his farm he had a {pig|duck|dog}, E-I-E-I-O.','With an oink oink here and an oink oink there.','And on his farm he had a {duck|pig|cow}, E-I-E-I-O.','With a quack quack here and a quack quack there.']},
  {id:'boat',month:3,title:'Row, Row, Row Your Boat',emoji:'🚣',
   about:'Ein kurzes Lied über eine Bootsfahrt auf einem Bach. Man kann es im Kanon singen.',
   words:[['row','rudern','🚣'],['boat','Boot','🛶'],['gently','sanft, langsam','🪶'],['stream','Bach','🏞️'],['merrily','fröhlich','😄'],['dream','Traum','💭']],
   lines:['Row, row, {row|run|ride} your {boat|bike|bus}','{Gently|Loudly|Quickly} down the {stream|street|stairs}.','{Merrily|Sadly|Slowly}, merrily, merrily, merrily,','Life is but a {dream|game|cake}.']},
  {id:'star',month:4,title:'Twinkle, Twinkle, Little Star',emoji:'⭐',
   about:'Ein altes Schlaflied: Ein Kind schaut in den Nachthimmel und fragt sich, was ein Stern wohl ist.',
   words:[['twinkle','funkeln','✨'],['little','klein','🤏'],['star','Stern','⭐'],['wonder','sich fragen','🤔'],['world','Welt','🌍'],['diamond','Diamant','💎'],['sky','Himmel','🌌']],
   lines:['Twinkle, twinkle, {little|tall|old} {star|car|cat},','How I {wonder|wander|want} what you are!','Up above the {world|water|window} so high,','Like a {diamond|dinosaur|doughnut} in the {sky|sea|shop}.','Twinkle, twinkle, little star,','How I wonder what you {are|eat|see}!']},
  {id:'mountain',month:5,title:'She’ll Be Coming Round the Mountain',emoji:'⛰️',
   about:'Jemand kommt zu Besuch – über den Berg und mit sechs weißen Pferden. Alle freuen sich.',
   words:[['coming','kommen','🚶'],['round','um … herum','🔄'],['mountain','Berg','⛰️'],['riding','reiten','🏇'],['white','weiß','⚪'],['horses','Pferde','🐎']],
   lines:['She’ll be {coming|cooking|crying} round the {mountain|kitchen|corner} when she comes.','She’ll be coming round the mountain when she {comes|cooks|cries}.','She’ll be coming round the mountain, she’ll be coming round the mountain,','She’ll be coming round the mountain when she comes.','She’ll be {riding|reading|ringing} six {white|wet|wild} horses when she comes.','She’ll be riding six white {horses|houses|hats} when she comes.']},
  {id:'bridge',month:6,title:'London Bridge Is Falling Down',emoji:'🌉',
   about:'Ein sehr altes Lied aus London: Die Brücke fällt immer wieder ein – womit soll man sie bauen?',
   words:[['bridge','Brücke','🌉'],['falling down','einstürzen','⬇️'],['fair lady','schöne Dame','👸'],['build','bauen','🧱'],['wood','Holz','🪵'],['clay','Lehm, Ton','🏺'],['silver','Silber','🥈'],['gold','Gold','🥇']],
   lines:['London {Bridge|Zoo|Eye} is {falling|flying|filling} down, falling down, falling down.','London Bridge is falling down, my fair {lady|baby|teddy}.','{Build|Break|Buy} it up with {wood|wool|wind} and clay, wood and clay, wood and clay.','Build it up with wood and {clay|tea|hay}, my fair lady.','Build it up with silver and {gold|cold|old}, silver and gold, silver and gold.','Build it up with silver and gold, my fair lady.']},
  {id:'bonnie',month:7,title:'My Bonnie Lies over the Ocean',emoji:'🌊',
   about:'Ein altes schottisches Lied: Ein geliebter Mensch ist weit weg, auf der anderen Seite des Meeres.',
   words:[['bonnie','Liebling (schottisch)','💛'],['lie','liegen, sein','🏝️'],['over','über, auf der anderen Seite','↗️'],['ocean','Ozean','🌊'],['sea','Meer','🌊'],['bring back','zurückbringen','↩️']],
   lines:['My Bonnie lies over the {ocean|kitchen|garden},','My Bonnie lies over the {sea|tea|tree},','My Bonnie lies {over|under|inside} the ocean,','Oh, {bring|sing|swing} back my Bonnie to {me|you|them}.','Bring back, bring back,','Oh, bring back my Bonnie to me, to me.']},
  {id:'together',month:8,title:'The More We Get Together',emoji:'🤝',
   about:'Ein Lied für den Schulanfang: Je öfter wir zusammen sind, desto glücklicher sind wir.',
   words:[['together','zusammen','🤝'],['the more …','je mehr …','➕'],['happier','glücklicher','😄'],['friends','Freunde','👫'],['your','dein, euer','👉'],['my','mein','👈']],
   lines:['The more we get {together|tired|taller}, together, together,','The more we get together, the {happier|hungrier|older} we’ll be.','For your {friends|fries|feet} are my friends, and {my|me|I} friends are your friends.','The more we get together, the happier we’ll {be|see|go}.']},
  {id:'lamb',month:9,title:'Mary Had a Little Lamb',emoji:'🐑',
   about:'Mary hat ein kleines Lamm. Eines Tages läuft es ihr bis in die Schule nach – das ist gegen die Regeln!',
   words:[['lamb','Lamm','🐑'],['fleece','Fell (vom Schaf)','🧶'],['snow','Schnee','❄️'],['follow','folgen','👣'],['school','Schule','🏫'],['rule','Regel','📏'],['laugh','lachen','😂']],
   lines:['Mary had a little {lamb|lion|lamp}, its fleece was {white|black|wet} as snow.','And everywhere that Mary {went|sent|wanted}, the lamb was sure to go.','It {followed|found|forgot} her to {school|sea|shop} one day, which was against the rule.','It made the children {laugh|cry|sleep} and play to see a lamb at school.']},
  {id:'mulberry',month:10,title:'Here We Go Round the Mulberry Bush',emoji:'🌳',
   about:'Ein Lied über den Morgen: Waschen, Zähne putzen, anziehen – an einem kalten, frostigen Morgen.',
   words:[['go round','um … herumgehen','🔄'],['bush','Busch','🌳'],['cold','kalt','🥶'],['frosty','frostig','❄️'],['morning','Morgen','🌅'],['wash','waschen','🧼'],['brush','putzen, bürsten','🪥'],['clothes','Kleidung','👕']],
   lines:['Here we go {round|over|under} the mulberry bush, the mulberry bush, the mulberry bush.','Here we go round the mulberry bush on a {cold|hot|sunny} and frosty {morning|evening|Monday}.','This is the way we {wash|watch|wish} our face, wash our face, wash our face.','This is the way we {brush|break|bring} our teeth on a cold and frosty morning.','This is the way we put on our {clothes|clocks|cards} on a cold and frosty morning.']},
  {id:'christmas',month:11,title:'We Wish You a Merry Christmas',emoji:'🎄',
   about:'Ein altes englisches Weihnachtslied. Früher zogen Sänger von Haus zu Haus und wünschten allen frohe Weihnachten.',
   words:[['wish','wünschen','🌟'],['merry','fröhlich','😄'],['happy New Year','gutes neues Jahr','🎆'],['good tidings','gute Nachrichten','📜'],['bring','bringen','🎁'],['kin','Familie, Verwandte','👨‍👩‍👧']],
   lines:['We {wish|wash|watch} you a merry Christmas,','We wish you a {merry|hungry|sorry} Christmas,','We wish you a merry Christmas','And a happy New {Year|Day|Week}.','Good tidings we {bring|sing|ring} to you and your kin.','We wish you a merry Christmas and a {happy|sleepy|noisy} New Year.']}],
 current(){return this.songs.find(s=>s.month===new Date().getMonth())||this.songs[0]},
 monthName(m){return ['January','February','March','April','May','June','July','August','September','October','November','December'][m]},
 gaps(song){const out=[];song.lines.forEach((l,li)=>l.replace(/\{([^}]+)\}/g,(m,g)=>{out.push({line:li,options:g.split('|')});return m}));return out},
 plain(line){return line.replace(/\{([^|}]+)[^}]*\}/g,'$1')},
 doneKey:'ep-song-done',
 done(){try{return JSON.parse(localStorage.getItem(this.doneKey)||'{}')||{}}catch{return {}}},
 card(){const s=this.current(),d=this.done()[s.id];return `<section class="sm-card" onclick="SongOfMonth.open()" role="button" tabindex="0" onkeydown="if(event.key==='Enter'){SongOfMonth.open()}"><span class="sm-card-emoji" aria-hidden="true">🎵</span><div><span class="num">SONG OF THE MONTH · ${this.monthName(s.month).toUpperCase()}</span><h2>${esc(s.title)}${d?' <span class="sm-tick" title="geschafft">✓</span>':''}</h2><p class="small">Lückentext zum Lied – hören, auswählen, mitsingen.</p></div><span class="home-arrow">→</span></section>`},
 open(id){const s=this.songs.find(x=>x.id===id)||this.current();this.song=s;this.checked=false;location.hash=s===this.current()?'song':'song-'+s.id;this.styles();
  let n=0;const line=(l,li)=>`<li class="sm-line"><button type="button" class="sm-say" title="Zeile anhören" aria-label="Zeile ${li+1} anhören" onclick="SongOfMonth.say(${li})">🔊</button><span>${esc(l).replace(/\{([^}]+)\}/g,(m,g)=>{const opts=g.split('|'),i=n++;return `<select class="sm-gap" data-i="${i}" aria-label="Lücke ${i+1}" onchange="SongOfMonth.changed(this)"><option value="">…</option>${[...opts].sort((a,b)=>a.localeCompare(b)).map(o=>`<option>${esc(o)}</option>`).join('')}</select>`})}</span></li>`;
  const d=this.done();
  app.innerHTML=nav(`<span>›</span><b>Song of the month</b>`)+`<div class="sm-wrap"><section class="question sm-song">
<div class="sm-head"><span class="sm-emoji" aria-hidden="true">${s.emoji}</span><div><span class="num">SONG OF THE MONTH · ${this.monthName(s.month).toUpperCase()}</span><h2>${esc(s.title)}</h2><p class="small">${esc(s.about)}</p></div></div>
<div class="small ex-label">Wähle in jeder Lücke das passende Wort. Tippe auf 🔊, um eine Zeile zu hören.</div>
<ol class="sm-lines">${s.lines.map(line).join('')}</ol>
<div class="sm-actions"><button class="btn" onclick="SongOfMonth.check()">Check</button><button class="btn secondary" onclick="SongOfMonth.listen()">🔊 Ganzes Lied anhören</button><button class="btn secondary" onclick="SongOfMonth.open('${s.id}')">Neu anfangen</button></div>
<div id="feedback" class="sm-fb" aria-live="polite"></div></section>
<aside class="sm-side"><section class="question sm-words"><h3>Words <small>Wörter aus dem Lied</small></h3><ul>${s.words.map(([w,de,e])=>`<li><span aria-hidden="true">${e}</span><b>${esc(w)}</b><small>${esc(de)}</small></li>`).join('')}</ul></section>
<section class="question sm-more"><h3>More songs <small>Weitere Lieder</small></h3><div class="sm-list">${this.songs.map(x=>`<button type="button" class="sm-item${x===s?' on':''}" onclick="SongOfMonth.open('${x.id}')"><span aria-hidden="true">${x.emoji}</span><span><small>${this.monthName(x.month)}</small>${esc(x.title)}</span>${d[x.id]?'<b class="sm-tick" title="geschafft">✓</b>':''}</button>`).join('')}</div></section></aside></div>`;
  scrollTo(0,0)},
 changed(sel){sel.classList.remove('right','wrong');if(this.checked){const f=document.getElementById('feedback');if(f)f.textContent=''}},
 check(){const s=this.song,g=this.gaps(s),sels=[...document.querySelectorAll('.sm-gap')];let right=0,empty=0;
  sels.forEach(el=>{const want=g[+el.dataset.i].options[0];el.classList.remove('right','wrong');if(!el.value){empty++;return}if(el.value===want){right++;el.classList.add('right')}else el.classList.add('wrong')});
  const fb=document.getElementById('feedback'),total=g.length;
  if(empty){fb.className='sm-fb';fb.textContent=`Noch ${empty} ${empty===1?'Lücke':'Lücken'} offen. ${right} von ${total-empty} ausgefüllten sind richtig.`;return}
  this.checked=true;if(typeof PracticeJournal!=='undefined')PracticeJournal.activity('Song of the month · '+s.title,right,total);
  if(right<total){fb.className='sm-fb sm-bad';fb.textContent=`${right} von ${total} richtig. Die roten Wörter passen noch nicht – hör dir die Zeile an und versuche es noch einmal.`;return}
  const d=this.done();d[s.id]=true;try{localStorage.setItem(this.doneKey,JSON.stringify(d))}catch{}
  const day='ep-song-star-'+s.id+'-'+new Date().toISOString().slice(0,10);let star=false;
  if(!localStorage.getItem(day)){localStorage.setItem(day,'1');if(typeof reward==='function'){reward(10);star=true}}
  fb.className='sm-fb sm-good';fb.textContent=`Super! Alle ${total} Wörter sind richtig.${star?' ⭐ +1 Stern':''} Jetzt kannst du das Lied mitsingen.`;
  document.querySelectorAll('.sm-item.on').forEach(b=>{if(!b.querySelector('.sm-tick'))b.insertAdjacentHTML('beforeend','<b class="sm-tick" title="geschafft">✓</b>')})},
 say(i){if(typeof speakText==='function')speakText(encodeURIComponent(this.plain(this.song.lines[i])))},
 listen(){if(typeof speakText==='function')speakText(encodeURIComponent(this.song.lines.map(l=>this.plain(l)).join(' ')))},
 styles(){if(document.getElementById('sm-style'))return;const st=document.createElement('style');st.id='sm-style';st.textContent=`
.sm-card{display:flex;align-items:center;gap:16px;margin:0 0 22px;padding:16px 20px;border-radius:18px;background:linear-gradient(120deg,#eef4ff,#f7f1ff);border:1px solid #dfe6f5;cursor:pointer;position:relative}
.sm-card:hover{box-shadow:0 6px 18px #2b3a6b14}.sm-card h2{margin:2px 0 4px;font-size:1.15rem}.sm-card p{margin:0}.sm-card .home-arrow{margin-left:auto}
.sm-card-emoji{font-size:2rem;width:54px;height:54px;display:grid;place-items:center;border-radius:14px;background:#fff;flex:none}
.sm-tick{color:#1f8a4c;font-weight:700}
.sm-song,.sm-words,.sm-more{text-align:left}.sm-song .ex-label{text-align:left}.sm-words h3,.sm-more h3{margin-top:0}
.sm-wrap{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}
.sm-head{display:flex;gap:14px;align-items:flex-start;margin-bottom:10px}.sm-head h2{margin:2px 0 6px}.sm-head p{margin:0}
.sm-emoji{font-size:2.2rem;width:60px;height:60px;display:grid;place-items:center;border-radius:16px;background:#f2f5fb;flex:none}
.sm-lines{list-style:none;padding:0;margin:14px 0;display:grid;gap:10px}
.sm-line{display:flex;gap:10px;align-items:flex-start;font-size:1.1rem;line-height:2.1}
.sm-say{flex:none;border:1px solid #dfe6f5;background:#fff;border-radius:10px;width:40px;height:40px;cursor:pointer;font-size:1.05rem}
.sm-gap{font:inherit;font-size:1rem;padding:3px 6px;border:2px solid #b9c4dc;border-radius:8px;background:#fff;color:inherit;max-width:100%}
.sm-gap.right{border-color:#1f8a4c;background:#eaf7ef}.sm-gap.wrong{border-color:#c0392b;background:#fdecea}
.sm-fb{margin-top:12px;font-weight:600}.sm-fb:empty{display:none}.sm-good{padding:10px 14px;border-radius:10px;background:#eaf7ef;color:#196648}.sm-bad{padding:10px 14px;border-radius:10px;background:#fdecea;color:#a12525}
.sm-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
.sm-words ul{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:6px}
.sm-words li{display:grid;grid-template-columns:30px 1fr;column-gap:8px;align-items:center}.sm-words li span{grid-row:span 2;font-size:1.3rem}.sm-words li small{color:#5b6475}
.sm-words h3 small,.sm-more h3 small{display:block;font-weight:400;color:#5b6475;font-size:.85rem}
.sm-list{display:grid;gap:6px;margin-top:8px}
.sm-item{display:flex;gap:10px;align-items:center;text-align:left;border:1px solid #e3e8f2;background:#fff;border-radius:10px;padding:7px 10px;cursor:pointer;font:inherit;color:inherit}
.sm-item small{display:block;color:#5b6475;font-size:.75rem}.sm-item.on{border-color:#5b7bd5;background:#eef3ff}.sm-item .sm-tick{margin-left:auto}
@media (max-width:900px){.sm-wrap{grid-template-columns:1fr}.sm-line{font-size:1.05rem}}`;document.head.appendChild(st)}};
SongOfMonth.styles();

/* Jahreszeiten-Ecke (18.12.2026): a seasonal corner that changes with the calendar.
   December: Christmas Corner with an advent calendar. Then winter, spring & Easter, summer, autumn & Halloween.
   Games for every season: crossword, word search, word scramble, riddles, jokes. All by tapping – only the
   crossword asks for letters. +1 Stern for every solved word/riddle.
   Preview another season with #season-summer etc. */
const SEASONS={
 christmas:{title:'Christmas Corner',emoji:'🎄',deco:'⭐ 🎁 ❄️ 🔔',from:'12-01',to:'01-06',
  intro:'Rätsel, Witze und ein Adventskalender – alles auf Englisch.',
  words:[['tree','Baum','🎄'],['star','Stern','⭐'],['candle','Kerze','🕯️'],['present','Geschenk','🎁'],['snowman','Schneemann','⛄'],['reindeer','Rentier','🦌'],['bell','Glocke','🔔'],['angel','Engel','👼'],['cookie','Plätzchen','🍪'],['sleigh','Schlitten','🛷'],['stocking','Strumpf','🧦'],['snowflake','Schneeflocke','❄️'],['elf','Elf','🧝'],['scarf','Schal','🧣'],['gloves','Handschuhe','🧤'],['santa','Weihnachtsmann','🎅'],['turkey','Truthahn','🦃'],['carrot','Karotte','🥕']],
  riddles:[
   {q:'I am cold and white. I have got a carrot nose. Who am I?',a:['snowman','⛄'],o:[['reindeer','🦌'],['angel','👼']]},
   {q:'I have got a red nose and I pull Santa’s sleigh. Who am I?',a:['reindeer','🦌'],o:[['elf','🧝'],['turkey','🦃']]},
   {q:'You open me on Christmas Day. I am in paper with a ribbon. What am I?',a:['present','🎁'],o:[['cookie','🍪'],['bell','🔔']]},
   {q:'I am green. People put lights and balls on me. What am I?',a:['Christmas tree','🎄'],o:[['star','⭐'],['candle','🕯️']]},
   {q:'I am small and hot and I give light. Be careful with me! What am I?',a:['candle','🕯️'],o:[['star','⭐'],['snowflake','❄️']]},
   {q:'You hang me up on Christmas Eve. I am a very big sock. What am I?',a:['stocking','🧦'],o:[['scarf','🧣'],['gloves','🧤']]},
   {q:'I fall from the sky in winter. Every one of me is different. What am I?',a:['snowflake','❄️'],o:[['star','⭐'],['angel','👼']]},
   {q:'I am sweet. You can bake me with your family. What am I?',a:['cookie','🍪'],o:[['carrot','🥕'],['present','🎁']]}],
  jokes:[
   ['What do snowmen eat for breakfast?','Snowflakes!','Wortspiel: Cornflakes – snowflakes (Schneeflocken).'],
   ['Why is Santa so good at karate?','Because he has got a black belt!','Santa trägt einen schwarzen Gürtel – und der schwarze Gürtel ist der beste beim Karate.'],
   ['What do you call a snowman in summer?','A puddle!','puddle = Pfütze'],
   ['What do elves learn at school?','The elf-abet!','Wortspiel: alphabet – elf-abet'],
   ['What do you get if you cross a snowman and a shark?','Frostbite!','frost (Frost) + bite (beißen); frostbite = Erfrierung'],
   ['Why does Santa go down the chimney?','Because it soots him!','Wortspiel: soot (Ruß) – suits him (passt zu ihm)']],
  facts:[
   ['In Britain, children hang up stockings on Christmas Eve – not shoes.','In Großbritannien hängen Kinder an Heiligabend Strümpfe auf – keine Schuhe.'],
   ['British families pull Christmas crackers. Inside there is a paper hat, a toy and a joke.','Britische Familien ziehen Knallbonbons auf. Darin sind ein Papierhut, ein Spielzeug und ein Witz.'],
   ['Christmas dinner in Britain is often turkey with roast potatoes.','Das Weihnachtsessen in Großbritannien ist oft Truthahn mit Bratkartoffeln.'],
   ['In Britain, children open their presents on 25th December – Christmas Day.','In Großbritannien öffnen Kinder ihre Geschenke am 25. Dezember.'],
   ['26th December is called Boxing Day.','Der 26. Dezember heißt Boxing Day.'],
   ['Children leave a mince pie for Santa and a carrot for the reindeer.','Kinder legen für den Weihnachtsmann ein Törtchen und für die Rentiere eine Karotte hin.']]},
 winter:{title:'Winter Corner',emoji:'❄️',deco:'⛄ 🧣 🐧 ⛸️',from:'01-07',to:'02-28',
  intro:'Kalte Wörter, warme Witze – Rätsel rund um den Winter.',
  words:[['snow','Schnee','❄️'],['ice','Eis','🧊'],['sledge','Schlitten','🛷'],['cold','kalt','🥶'],['scarf','Schal','🧣'],['gloves','Handschuhe','🧤'],['coat','Mantel','🧥'],['boots','Stiefel','👢'],['snowman','Schneemann','⛄'],['penguin','Pinguin','🐧'],['fire','Feuer','🔥'],['skate','Schlittschuh laufen','⛸️'],['ski','Ski fahren','⛷️'],['mask','Maske','🎭'],['cocoa','Kakao','☕'],['blanket','Decke','🛌']],
  riddles:[
   {q:'I am a bird, but I can’t fly. I live where it is very cold. Who am I?',a:['penguin','🐧'],o:[['owl','🦉'],['chick','🐣']]},
   {q:'You wear me on your hands when it is cold. What am I?',a:['gloves','🧤'],o:[['boots','👢'],['scarf','🧣']]},
   {q:'I am water, but I am hard and cold. What am I?',a:['ice','🧊'],o:[['snow','❄️'],['fire','🔥']]},
   {q:'You sit on me and go down the hill in the snow. What am I?',a:['sledge','🛷'],o:[['ski','⛷️'],['blanket','🛌']]},
   {q:'I am hot and orange. Don’t touch me! What am I?',a:['fire','🔥'],o:[['cocoa','☕'],['ice','🧊']]},
   {q:'You wear me around your neck in winter. What am I?',a:['scarf','🧣'],o:[['coat','🧥'],['mask','🎭']]}],
  jokes:[
   ['What is a polar bear’s favourite meal?','Ice-bergers!','Wortspiel: iceberg (Eisberg) – burgers'],
   ['Why do penguins carry fish in their beaks?','Because they haven’t got any pockets!','pockets = Hosentaschen'],
   ['What did one snowman say to the other snowman?','Can you smell carrots?','Beide haben eine Karotte als Nase.'],
   ['What do you call a snowman in summer?','A puddle!','puddle = Pfütze'],
   ['What falls in winter but never gets hurt?','Snow!','fall = fallen; get hurt = sich wehtun']]},
 spring:{title:'Spring & Easter Corner',emoji:'🐣',deco:'🌷 🥚 🐰 🦋',from:'03-01',to:'04-30',
  intro:'Frühling und Ostern: Rätsel, Witze und versteckte Wörter.',
  words:[['egg','Ei','🥚'],['bunny','Häschen','🐰'],['chick','Küken','🐣'],['flower','Blume','🌷'],['bee','Biene','🐝'],['butterfly','Schmetterling','🦋'],['rain','Regen','🌧️'],['umbrella','Regenschirm','☂️'],['basket','Korb','🧺'],['nest','Nest','🪺'],['chocolate','Schokolade','🍫'],['lamb','Lamm','🐑'],['rainbow','Regenbogen','🌈'],['frog','Frosch','🐸'],['sun','Sonne','☀️'],['grass','Gras','🌱']],
  riddles:[
   {q:'I have got seven colours. You can see me after the rain. What am I?',a:['rainbow','🌈'],o:[['sun','☀️'],['flower','🌷']]},
   {q:'I am small and yellow and black. I make honey. Who am I?',a:['bee','🐝'],o:[['butterfly','🦋'],['chick','🐣']]},
   {q:'A chick comes out of me. At Easter you can paint me. What am I?',a:['egg','🥚'],o:[['basket','🧺'],['nest','🪺']]},
   {q:'I keep you dry when it rains. What am I?',a:['umbrella','☂️'],o:[['basket','🧺'],['rainbow','🌈']]},
   {q:'I was a caterpillar. Now I have got beautiful wings. Who am I?',a:['butterfly','🦋'],o:[['bee','🐝'],['frog','🐸']]},
   {q:'I am green, I can jump and I say “ribbit”. Who am I?',a:['frog','🐸'],o:[['bunny','🐰'],['lamb','🐑']]}],
  jokes:[
   ['Why did the Easter egg hide?','Because it was a little chicken!','chicken = Huhn, aber auch: Angsthase'],
   ['How does the Easter bunny stay fit?','Eggs-ercise!','Wortspiel: exercise (Sport) – egg'],
   ['What goes up when the rain comes down?','An umbrella!','Der Regenschirm geht auf (up), wenn Regen fällt (down).'],
   ['What kind of bean can’t grow in a garden?','A jelly bean!','jelly bean = Geleebonbon'],
   ['Where does the Easter bunny eat breakfast?','At IHOP!','IHOP ist ein Restaurant – und hop heißt hüpfen.']]},
 summer:{title:'Summer Corner',emoji:'☀️',deco:'🏖️ 🍉 🐚 ⛵',from:'05-01',to:'08-31',
  intro:'Sonne, Strand und Ferien – Rätsel und Witze für den Sommer.',
  words:[['sun','Sonne','☀️'],['beach','Strand','🏖️'],['sea','Meer','🌊'],['swim','schwimmen','🏊'],['shell','Muschel','🐚'],['crab','Krebs','🦀'],['boat','Boot','⛵'],['sandcastle','Sandburg','🏰'],['sunglasses','Sonnenbrille','🕶️'],['tent','Zelt','⛺'],['watermelon','Wassermelone','🍉'],['fish','Fisch','🐟'],['hot','heiß','🥵'],['suitcase','Koffer','🧳'],['bike','Fahrrad','🚲'],['island','Insel','🏝️']],
  riddles:[
   {q:'I am made of sand. The sea can take me away. What am I?',a:['sandcastle','🏰'],o:[['island','🏝️'],['shell','🐚']]},
   {q:'You wear me on your nose when the sun is very bright. What am I?',a:['sunglasses','🕶️'],o:[['tent','⛺'],['shell','🐚']]},
   {q:'You sleep in me when you go camping. What am I?',a:['tent','⛺'],o:[['boat','⛵'],['suitcase','🧳']]},
   {q:'I am red and I walk to the side. Who am I?',a:['crab','🦀'],o:[['fish','🐟'],['shell','🐚']]},
   {q:'I am green outside and red inside. What am I?',a:['watermelon','🍉'],o:[['sun','☀️'],['boat','⛵']]},
   {q:'You pack your clothes in me for the holidays. What am I?',a:['suitcase','🧳'],o:[['tent','⛺'],['bike','🚲']]}],
  jokes:[
   ['Why did the crab never share his toys?','Because he was shellfish!','Wortspiel: selfish (egoistisch) – shellfish (Schalentier)'],
   ['What did the sea say to the beach?','Nothing, it just waved!','wave = winken, aber auch: Welle'],
   ['What do you call a fish without an eye?','A fsh!','Ohne „i“ (eye) bleibt fsh.'],
   ['Why did the sun go to school?','To get brighter!','bright = hell, aber auch: schlau'],
   ['What is a ghost’s favourite summer dessert?','I scream!','Wortspiel: ice cream – I scream (ich schreie)']]},
 autumn:{title:'Autumn & Halloween Corner',emoji:'🎃',deco:'🍂 🦔 🦉 👻',from:'09-01',to:'11-30',
  intro:'Herbstwörter und Halloween-Witze – gruselig gut!',
  words:[['leaf','Blatt','🍂'],['pumpkin','Kürbis','🎃'],['apple','Apfel','🍎'],['mushroom','Pilz','🍄'],['hedgehog','Igel','🦔'],['squirrel','Eichhörnchen','🐿️'],['wind','Wind','🌬️'],['kite','Drachen','🪁'],['ghost','Gespenst','👻'],['witch','Hexe','🧙'],['bat','Fledermaus','🦇'],['spider','Spinne','🕷️'],['sweets','Süßigkeiten','🍬'],['moon','Mond','🌕'],['owl','Eule','🦉'],['fog','Nebel','🌫️']],
  riddles:[
   {q:'I am small and brown and I have got a lot of spikes. Who am I?',a:['hedgehog','🦔'],o:[['squirrel','🐿️'],['owl','🦉']]},
   {q:'I am big and orange. At Halloween people put a candle in me. What am I?',a:['pumpkin','🎃'],o:[['apple','🍎'],['moon','🌕']]},
   {q:'I fly in the sky when it is windy. A child holds my string. What am I?',a:['kite','🪁'],o:[['bat','🦇'],['leaf','🍂']]},
   {q:'I am a bird. I sleep in the day and I say “hoo-hoo” at night. Who am I?',a:['owl','🦉'],o:[['bat','🦇'],['ghost','👻']]},
   {q:'I have got a big, fluffy tail and I love nuts. Who am I?',a:['squirrel','🐿️'],o:[['hedgehog','🦔'],['spider','🕷️']]},
   {q:'I have got eight legs and I make a web. Who am I?',a:['spider','🕷️'],o:[['bat','🦇'],['witch','🧙']]}],
  jokes:[
   ['Why didn’t the skeleton go to the party?','Because he had no body to go with!','Wortspiel: nobody (niemand) – no body (kein Körper)'],
   ['What do ghosts eat for dinner?','Spook-ghetti!','Wortspiel: spaghetti – spook (Spuk)'],
   ['What do you call a witch at the beach?','A sand-witch!','Wortspiel: sandwich'],
   ['What is a ghost’s favourite dessert?','I scream!','Wortspiel: ice cream – I scream (ich schreie)'],
   ['Why do trees hate tests?','Because they get stumped!','stumped = ratlos; stump = Baumstumpf']]}
};

const SeasonCorner={
 key:null,preview:null,
 shuffle(a){const b=[...a];for(let k=b.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[b[k],b[j]]=[b[j],b[k]]}return b},
 today(){return new Date()},
 current(date=this.today()){
  if(this.preview&&SEASONS[this.preview])return this.preview;
  const md=String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
  for(const [k,s] of Object.entries(SEASONS)){if(s.from<=s.to?(md>=s.from&&md<=s.to):(md>=s.from||md<=s.to))return k}
  return 'autumn';
 },
 season(){return SEASONS[this.current()]},
 adventOpen(){const d=this.today();return this.current()==='christmas'&&!this.preview?d.getMonth()===11:this.current()==='christmas'},
 card(){const s=this.season();return `<section class="sc-card" onclick="SeasonCorner.menu()" role="button" tabindex="0" onkeydown="if(event.key==='Enter'){SeasonCorner.menu()}"><span class="sc-card-emoji" aria-hidden="true">${s.emoji}</span><div><h2>${esc(s.title)}</h2><p class="small">${esc(s.intro)}</p></div><span class="sc-card-deco" aria-hidden="true">${s.deco}</span><span class="home-arrow">→</span></section>`},
 crumbs(extra=''){const s=this.season();return nav(`<span>›</span>${extra?`<button onclick="SeasonCorner.menu()">${esc(s.title)}</button><span>›</span><b>${extra}</b>`:`<b>${esc(s.title)}</b>`}`)},
 menu(){
  const s=this.season();location.hash=this.preview?'season-'+this.preview:'season';
  const games=[];
  if(this.current()==='christmas')games.push(['advent','🗓️','Advent calendar','Öffne jeden Tag ein Türchen bis Heiligabend.']);if(this.current()==='christmas'&&typeof ChristmasCard!=='undefined')games.push(['card','💌','Christmas card','Gestalte eine englische Weihnachtskarte und drucke sie aus.']);
  games.push(['crossword','🧩','Crossword','Kreuzworträtsel mit Bildern als Hinweis.'],['search','🔍','Word search','Finde die versteckten Wörter im Buchstabengitter.'],['scramble','🔀','Word scramble','Die Buchstaben sind durcheinander – tippe sie richtig.'],['riddles','🤔','Who am I?','Lies das Rätsel und tippe die Lösung.'],['jokes','😄','Jokes','Englische Witze – kannst du die Pointe erraten?']);
  app.innerHTML=this.crumbs()+`<section class="hero sc-hero sc-${this.current()}"><div><h1>${esc(s.title)}</h1><p>${esc(s.intro)}</p></div><span class="sc-hero-deco" aria-hidden="true">${s.emoji}</span></section><div class="grid sc-games">${games.map(([k,e,t,d])=>`<button class="mode sc-game" onclick="SeasonCorner.open('${k}')"><span class="icon sc-emoji" aria-hidden="true">${e}</span><b>${t}</b><span class="small">${d}</span></button>`).join('')}</div>`;
 },
 open(k){if(k==='advent')return this.advent();if(k==='card'&&typeof ChristmasCard!=='undefined')return ChristmasCard.open();if(k==='crossword')return this.crossword();if(k==='search')return this.search();if(k==='scramble')return this.scramble();if(k==='riddles')return this.riddles();if(k==='jokes')return this.jokes();this.menu()},
 journal(title,right,total){if(typeof PracticeJournal!=='undefined')PracticeJournal.activity(this.season().title+' · '+title,right,total)},
 say(w){if(typeof speakText==='function')speakText(encodeURIComponent(w))},

 /* ---------- Advent calendar ---------- */
 adventKey(){return 'season_advent_'+this.today().getFullYear()},
 opened(){try{return JSON.parse(localStorage.getItem(this.adventKey())||'[]')}catch{return []}},
 maxDoor(){const d=this.today();if(this.preview)return 24;return d.getMonth()===11?Math.min(24,d.getDate()):(d.getMonth()===0?24:0)},
 advent(){
  const max=this.maxDoor(),opened=this.opened();
  // fixed, pleasant door order (not 1..24 in a row), like a real calendar
  const order=[7,15,1,22,11,4,18,9,24,13,2,20,6,16,10,23,3,14,8,19,12,5,21,17];
  app.innerHTML=this.crumbs('Advent calendar')+`<section class="question sc-advent-wrap"><p class="small">Heute kannst du Türchen ${max>=24?'1 bis 24':'1 bis '+max} öffnen. Jedes neue Türchen: +1 Stern.</p><div class="sc-advent">${order.map(n=>{const can=n<=max,was=opened.includes(n);return `<button class="sc-door${was?' open':''}${n===max&&!was?' today':''}" ${can?`onclick="SeasonCorner.door(${n})"`:'disabled'} aria-label="Türchen ${n}${can?'':' (noch zu)'}"><b>${n}</b>${was?'<span aria-hidden="true">✓</span>':can?'':'<span class="sc-lock" aria-hidden="true">🔒</span>'}</button>`}).join('')}</div></section>`;
 },
 doorContent(n){
  const s=SEASONS.christmas,type=n%4;
  if(n===24)return {kind:'Merry Christmas!',html:`<div class="sc-big" aria-hidden="true">🎄🎁⭐</div><h2>Merry Christmas and a Happy New Year!</h2><p class="small" lang="de">Frohe Weihnachten und ein gutes neues Jahr!</p>`};
  if(type===1){const w=s.words[(n*5)%s.words.length];return {kind:'Word of the day',html:`<div class="sc-big" aria-hidden="true">${w[2]}</div><h2>${esc(w[0])}</h2><p class="small" lang="de">${esc(w[1])}</p><button class="btn secondary" onclick="SeasonCorner.say('${esc(w[0])}')">🔊 Listen</button>`}}
  if(type===2){const j=s.jokes[n%s.jokes.length];return {kind:'Joke of the day',html:`<div class="sc-big" aria-hidden="true">😄</div><h2>${esc(j[0])}</h2><details class="sc-reveal"><summary>Show the answer</summary><p class="sc-punch">${esc(j[1])}</p><p class="small" lang="de">${esc(j[2])}</p></details>`}}
  if(type===3){const r=s.riddles[n%s.riddles.length];const opts=this.shuffle([r.a,...r.o]);return {kind:'Riddle of the day',html:`<h2>${esc(r.q)}</h2><div class="sc-pics">${opts.map(o=>`<button class="pq-option" onclick="SeasonCorner.doorRiddle(this,${o===r.a})"><span aria-hidden="true">${o[1]}</span><small>${esc(o[0])}</small></button>`).join('')}</div><div id="feedback"></div>`}}
  const f=s.facts[n%s.facts.length];return {kind:'Christmas in Britain',html:`<div class="sc-big" aria-hidden="true">🇬🇧</div><h2>${esc(f[0])}</h2><details class="sc-reveal"><summary>Auf Deutsch</summary><p class="small" lang="de">${esc(f[1])}</p></details>`};
 },
 door(n){
  if(n>this.maxDoor())return;const opened=this.opened();
  if(!opened.includes(n)){opened.push(n);localStorage.setItem(this.adventKey(),JSON.stringify(opened));reward(10)}
  const c=this.doorContent(n);
  app.innerHTML=this.crumbs('Türchen '+n)+`<section class="question sc-door-view"><div class="sc-door-num">${n}</div><div class="small sc-kind">${esc(c.kind)}</div>${c.html}<div class="controls"><button class="btn" onclick="SeasonCorner.advent()">Zum Kalender</button></div></section>`;
 },
 doorRiddle(btn,ok){document.querySelectorAll('.sc-pics button').forEach(b=>b.disabled=true);btn.classList.add(ok?'ok':'wrong');document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig!':'Leider nicht – versuch es morgen wieder!'}</div>`;if(ok)reward(10);else miss()},

 /* ---------- Crossword ---------- */
 cw:null,
 buildCrossword(list){
  // greedy crossword: place the longest word, then every word where it crosses best; keep the best of several tries
  let best=null;
  for(let attempt=0;attempt<40;attempt++){
   const words=this.shuffle(list).slice(0,12).map(w=>({w:w[0].toUpperCase().replace(/[^A-Z]/g,''),de:w[1],e:w[2]})).filter(x=>x.w.length>=3&&x.w.length<=10).sort((a,b)=>b.w.length-a.w.length+(Math.random()-.5)*2);
   const grid=new Map(),placed=[],at=(r,c)=>grid.get(r+','+c);
   const fits=(w,r,c,dr,dc)=>{let cross=0;if(at(r-dr,c-dc)||at(r+dr*w.length,c+dc*w.length))return -1;
    for(let i=0;i<w.length;i++){const rr=r+dr*i,cc=c+dc*i,g=at(rr,cc);if(g){if(g!==w[i])return -1;cross++}else if(at(rr+dc,cc+dr)||at(rr-dc,cc-dr))return -1}
    return cross};
   const inBox=(r1,c1,r2,c2)=>{const k=[...grid.keys()].map(k=>k.split(',').map(Number)),rs=[r1,r2,...k.map(x=>x[0])],cs=[c1,c2,...k.map(x=>x[1])];return Math.max(...rs)-Math.min(...rs)<12&&Math.max(...cs)-Math.min(...cs)<12};
   const put=(x,r,c,dr,dc)=>{for(let i=0;i<x.w.length;i++)grid.set((r+dr*i)+','+(c+dc*i),x.w[i]);placed.push({...x,r,c,dr,dc})};
   put(words[0],0,0,0,1);
   for(const x of words.slice(1)){if(placed.length>=8)break;let opts=[];
    for(const p of placed)for(let i=0;i<p.w.length;i++)for(let j=0;j<x.w.length;j++){if(p.w[i]!==x.w[j])continue;const dr=p.dc,dc=p.dr,r=p.r+p.dr*i-dr*j,c=p.c+p.dc*i-dc*j;const f=fits(x.w,r,c,dr,dc);if(f>0&&inBox(r,c,r+dr*(x.w.length-1),c+dc*(x.w.length-1)))opts.push({r,c,dr,dc,f})}
    if(opts.length){const m=Math.max(...opts.map(o=>o.f));const o=this.shuffle(opts.filter(o=>o.f===m))[0];put(x,o.r,o.c,o.dr,o.dc)}}
   const rs=[...grid.keys()].map(k=>+k.split(',')[0]),cs=[...grid.keys()].map(k=>+k.split(',')[1]);
   const h=Math.max(...rs)-Math.min(...rs)+1,w=Math.max(...cs)-Math.min(...cs)+1;
   const score=placed.length*10-Math.max(h,w);
   if(w<=12&&h<=12&&(!best||score>best.score))best={score,placed:placed.map(p=>({...p,r:p.r-Math.min(...rs),c:p.c-Math.min(...cs)})),h,w};
   if(best&&best.placed.length>=7&&attempt>10)break;
  }
  // numbers in reading order
  const starts=[...new Set(best.placed.map(p=>p.r*100+p.c))].sort((a,b)=>a-b);
  best.placed.forEach(p=>p.n=starts.indexOf(p.r*100+p.c)+1);
  return best;
 },
 crossword(){
  const cw=this.buildCrossword(this.season().words);this.cw={...cw,dir:null,rewarded:new Set(),done:false};
  const cells={};cw.placed.forEach((p,k)=>{for(let i=0;i<p.w.length;i++){const key=(p.r+p.dr*i)+','+(p.c+p.dc*i);cells[key]=cells[key]||{ch:p.w[i],words:[]};cells[key].words.push(k)}});this.cw.cells=cells;
  let html='';for(let r=0;r<cw.h;r++)for(let c=0;c<cw.w;c++){const cell=cells[r+','+c];if(!cell){html+='<span class="cw-empty"></span>';continue}
   const num=cw.placed.find(p=>p.r===r&&p.c===c);html+=`<label class="cw-cell">${num?`<span class="cw-num">${num.n}</span>`:''}<input data-r="${r}" data-c="${c}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" aria-label="Feld" onfocus="SeasonCorner.cwFocus(this)" oninput="SeasonCorner.cwInput(this)" onkeydown="SeasonCorner.cwKey(event,this)"></label>`}
  const clue=dir=>cw.placed.map((p,k)=>({p,k})).filter(x=>(dir==='a')===(x.p.dc===1)).sort((a,b)=>a.p.n-b.p.n).map(({p,k})=>`<button class="cw-clue" data-k="${k}" onclick="SeasonCorner.cwClue(${k})"><b>${p.n}</b><span class="cw-pic" aria-hidden="true">${p.e}</span><span lang="de">${esc(p.de)}</span><small>${p.w.length}</small></button>`).join('');
  app.innerHTML=this.crumbs('Crossword')+`<section class="question cw-wrap"><div class="small ex-label">Schreib das englische Wort. Das Bild und das deutsche Wort helfen dir. +1 Stern pro Wort</div><div class="cw-layout"><div class="cw-grid" style="--cols:${cw.w};grid-template-columns:repeat(${cw.w},var(--cw))">${html}</div><div class="cw-clues"><h3>→ Across</h3>${clue('a')}<h3>↓ Down</h3>${clue('d')}</div></div><div id="feedback"></div><div class="controls"><button class="btn" id="cw-check" onclick="SeasonCorner.cwCheck()">Check</button><button class="btn secondary" onclick="SeasonCorner.cwSolve()">Lösung zeigen</button><button class="btn secondary" onclick="SeasonCorner.crossword()">Neues Rätsel</button></div></section>`;
 },
 cwInput(el){const v=el.value.toUpperCase().replace(/[^A-Z]/g,'');el.value=v.slice(-1);el.parentElement.classList.remove('ok','wrong','shown');if(el.value)this.cwMove(el,1)},
 cwFocus(el){setTimeout(()=>{if(document.activeElement===el)el.select()},0);const cell=this.cw.cells[el.dataset.r+','+el.dataset.c];if(!this.cw.dir||!cell.words.some(k=>this.dirOf(k)===this.cw.dir))this.cw.dir=this.dirOf(cell.words[0]);this.cwMark(el)},
 dirOf(k){return this.cw.placed[k].dc===1?'a':'d'},
 cwMark(el){document.querySelectorAll('.cw-cell.hl,.cw-clue.hl').forEach(x=>x.classList.remove('hl'));const cell=this.cw.cells[el.dataset.r+','+el.dataset.c];const k=cell.words.find(k=>this.dirOf(k)===this.cw.dir)??cell.words[0];const p=this.cw.placed[k];for(let i=0;i<p.w.length;i++)document.querySelector(`.cw-grid input[data-r="${p.r+p.dr*i}"][data-c="${p.c+p.dc*i}"]`)?.parentElement.classList.add('hl');document.querySelector(`.cw-clue[data-k="${k}"]`)?.classList.add('hl')},
 cwMove(el,step){const dr=this.cw.dir==='d'?step:0,dc=this.cw.dir==='a'?step:0;const next=document.querySelector(`.cw-grid input[data-r="${+el.dataset.r+dr}"][data-c="${+el.dataset.c+dc}"]`);if(next)next.focus()},
 cwKey(e,el){if(e.key==='Backspace'&&!el.value){e.preventDefault();this.cwMove(el,-1);return}if(/^[a-zA-Z]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey){e.preventDefault();el.value=e.key.toUpperCase();el.parentElement.classList.remove('ok','wrong','shown');this.cwMove(el,1)}},
 cwClue(k){const p=this.cw.placed[k];this.cw.dir=this.dirOf(k);const first=document.querySelector(`.cw-grid input[data-r="${p.r}"][data-c="${p.c}"]`);first?.focus();if(first)this.cwMark(first)},
 cwCheck(){
  let filled=0,good=0;const val=(r,c)=>document.querySelector(`.cw-grid input[data-r="${r}"][data-c="${c}"]`);
  for(const [key,cell] of Object.entries(this.cw.cells)){const [r,c]=key.split(',');const el=val(r,c);if(!el.value)continue;filled++;const ok=el.value===cell.ch;if(ok)good++;el.parentElement.classList.toggle('ok',ok);el.parentElement.classList.toggle('wrong',!ok)}
  let words=0,newWords=0;this.cw.placed.forEach((p,k)=>{const ok=[...p.w].every((ch,i)=>val(p.r+p.dr*i,p.c+p.dc*i).value===ch);if(ok){words++;document.querySelector(`.cw-clue[data-k="${k}"]`)?.classList.add('solved');if(!this.cw.rewarded.has(k)){this.cw.rewarded.add(k);newWords++}}});
  if(newWords)reward(10*newWords);
  const all=words===this.cw.placed.length;
  if(all&&!this.cw.done){this.cw.done=true;this.journal('Crossword',words,this.cw.placed.length)}
  document.querySelector('#feedback').innerHTML=`<div class="answer${all?'':' no'}">${all?'🎉 Super! Alle Wörter richtig!':`${words} von ${this.cw.placed.length} Wörtern richtig${newWords?` · +${newWords} Stern${newWords>1?'e':''}`:''}. Rote Felder noch einmal versuchen.`}</div>`;
 },
 cwSolve(){for(const [key,cell] of Object.entries(this.cw.cells)){const [r,c]=key.split(',');const el=document.querySelector(`.cw-grid input[data-r="${r}"][data-c="${c}"]`);if(el.value!==cell.ch){el.value=cell.ch;el.parentElement.classList.add('shown')}}this.cw.done=true;document.querySelector('#feedback').innerHTML='<div class="answer no">Hier ist die Lösung. Probier gleich ein neues Rätsel!</div>'},

 /* ---------- Word search ---------- */
 ws:null,
 search(){
  const size=10,dirs=[[0,1],[1,0],[1,1]];
  let grid,placed;
  for(let attempt=0;attempt<30;attempt++){
   grid=Array.from({length:size},()=>Array(size).fill(''));placed=[];
   for(const w of this.shuffle(this.season().words.filter(w=>/^[a-z]+$/.test(w[0])&&w[0].length<=size&&w[0].length>=3))){
    if(placed.length>=7)break;const W=w[0].toUpperCase();
    for(let t=0;t<120;t++){const [dr,dc]=dirs[Math.floor(Math.random()*dirs.length)];const r=Math.floor(Math.random()*(size-(dr?W.length:1)+1)),c=Math.floor(Math.random()*(size-(dc?W.length:1)+1));
     if([...W].every((ch,i)=>!grid[r+dr*i][c+dc*i]||grid[r+dr*i][c+dc*i]===ch)){[...W].forEach((ch,i)=>grid[r+dr*i][c+dc*i]=ch);placed.push({w:W,e:w[2],de:w[1],r,c,dr,dc,found:false});break}}}
   if(placed.length>=6)break;
  }
  const abc='ABCDEFGHIJKLMNOPRSTUVWY';for(const row of grid)for(let c=0;c<size;c++)if(!row[c])row[c]=abc[Math.floor(Math.random()*abc.length)];
  this.ws={grid,placed,first:null,size,done:false};
  app.innerHTML=this.crumbs('Word search')+`<section class="question ws-wrap"><div class="small ex-label">Tippe auf den ersten und dann auf den letzten Buchstaben eines Wortes. Die Wörter stehen → , ↓ oder ↘. +1 Stern pro Wort</div><div class="ws-layout"><div class="ws-grid" style="grid-template-columns:repeat(${size},1fr)">${grid.map((row,r)=>row.map((ch,c)=>`<button class="ws-cell" data-r="${r}" data-c="${c}" onclick="SeasonCorner.wsTap(${r},${c})">${ch}</button>`).join('')).join('')}</div><div class="ws-words">${placed.map((p,k)=>`<span class="ws-word" id="ws-w${k}"><span aria-hidden="true">${p.e}</span>${p.w.toLowerCase()}</span>`).join('')}</div></div><div id="feedback"></div><div class="controls"><button class="btn secondary" onclick="SeasonCorner.search()">Neues Gitter</button></div></section>`;
 },
 wsCell(r,c){return document.querySelector(`.ws-cell[data-r="${r}"][data-c="${c}"]`)},
 wsTap(r,c){
  const ws=this.ws;if(ws.done)return;
  if(!ws.first){ws.first=[r,c];this.wsCell(r,c).classList.add('sel');return}
  const [r0,c0]=ws.first;ws.first=null;document.querySelectorAll('.ws-cell.sel').forEach(x=>x.classList.remove('sel'));
  if(r0===r&&c0===c)return;
  const hit=ws.placed.findIndex(p=>!p.found&&((p.r===r0&&p.c===c0&&p.r+p.dr*(p.w.length-1)===r&&p.c+p.dc*(p.w.length-1)===c)||(p.r===r&&p.c===c&&p.r+p.dr*(p.w.length-1)===r0&&p.c+p.dc*(p.w.length-1)===c0)));
  if(hit<0){const a=this.wsCell(r0,c0),b=this.wsCell(r,c);[a,b].forEach(x=>{x.classList.add('miss');setTimeout(()=>x.classList.remove('miss'),500)});return}
  const p=ws.placed[hit];p.found=true;for(let i=0;i<p.w.length;i++)this.wsCell(p.r+p.dr*i,p.c+p.dc*i).classList.add('found','f'+(hit%6));
  document.querySelector('#ws-w'+hit).classList.add('done');reward(10);
  const n=ws.placed.filter(x=>x.found).length;
  if(n===ws.placed.length){ws.done=true;this.journal('Word search',n,n);document.querySelector('#feedback').innerHTML=`<div class="answer">🎉 Alle ${n} Wörter gefunden!</div><div class="controls"><button class="btn" onclick="SeasonCorner.search()">Noch ein Gitter</button></div>`}
 },

 /* ---------- Word scramble ---------- */
 sc:null,
 scramble(){const deck=this.shuffle(this.season().words.filter(w=>/^[a-z]+$/.test(w[0])&&w[0].length>=3)).slice(0,8);this.sc={deck,n:0,right:0,picked:[],answered:false};this.scRender()},
 scRender(){
  const s=this.sc;if(s.n>=s.deck.length){this.journal('Word scramble',s.right,s.deck.length);return this.finish('Word scramble',s.right,s.deck.length,'scramble')}
  const w=s.deck[s.n],letters=[...w[0].toUpperCase()];let mixed=this.shuffle(letters.map((x,k)=>({x,k})));for(let t=0;t<6&&mixed.map(m=>m.x).join('')===letters.join('');t++)mixed=this.shuffle(mixed);
  s.picked=[];s.answered=false;
  app.innerHTML=this.crumbs('Word scramble')+`<div class="practice"><div class="status"><span>${s.n+1} / ${s.deck.length}</span><span>✓ ${s.right}</span></div><section class="question"><div class="small ex-label">Tippe die Buchstaben in der richtigen Reihenfolge. +1 Stern</div><div class="sc-big" aria-hidden="true">${w[2]}</div><p class="small" lang="de">${esc(w[1])}</p><div class="sc-slots" id="sc-line">${letters.map(()=>'<span class="sc-slot"></span>').join('')}</div><div class="sc-tiles" id="sc-bank">${mixed.map(m=>`<button class="sc-tile" data-i="${m.k}" onclick="SeasonCorner.scPlace(this)">${m.x}</button>`).join('')}</div><div class="controls"><button class="btn secondary" onclick="SeasonCorner.scUndo()">↩ Undo</button></div><div id="feedback"></div><div class="controls" id="sc-next"></div></section></div>`;
 },
 scPaint(){const w=this.sc.deck[this.sc.n][0].toUpperCase();document.querySelectorAll('#sc-line .sc-slot').forEach((el,k)=>{el.textContent=this.sc.picked[k]?w[+this.sc.picked[k].dataset.i]:''})},
 scPlace(btn){const s=this.sc;if(s.answered||btn.disabled)return;btn.disabled=true;s.picked.push(btn);this.scPaint();const w=s.deck[s.n][0].toUpperCase();if(s.picked.length===w.length)this.scCheck()},
 scUndo(){const s=this.sc;if(s.answered)return;const b=s.picked.pop();if(b)b.disabled=false;this.scPaint()},
 scCheck(){const s=this.sc,w=s.deck[s.n][0].toUpperCase();s.answered=true;const ok=s.picked.map(b=>w[+b.dataset.i]).join('')===w;document.querySelector('#sc-line').classList.add(ok?'ok':'wrong');document.querySelectorAll('#sc-bank button').forEach(b=>b.disabled=true);if(ok){s.right++;reward(10)}else miss();
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht. Richtig ist: <b>'+esc(s.deck[s.n][0])+'</b>'}</div><button class="btn secondary" onclick="SeasonCorner.say('${esc(s.deck[s.n][0])}')">🔊 Listen</button>`;
  document.querySelector('#sc-next').innerHTML='<button class="btn" onclick="SeasonCorner.sc.n++;SeasonCorner.scRender()">Next</button>'},

 /* ---------- Riddles ---------- */
 rd:null,
 riddles(){this.rd={deck:this.shuffle(this.season().riddles),n:0,right:0};this.rdRender()},
 rdRender(){
  const s=this.rd;if(s.n>=s.deck.length){this.journal('Who am I?',s.right,s.deck.length);return this.finish('Who am I?',s.right,s.deck.length,'riddles')}
  const r=s.deck[s.n],opts=this.shuffle([r.a,...r.o]);
  app.innerHTML=this.crumbs('Who am I?')+`<div class="practice"><div class="status"><span>${s.n+1} / ${s.deck.length}</span><span>✓ ${s.right}</span></div><section class="question"><div class="small ex-label">Lies das Rätsel. Tippe auf die Lösung. +1 Stern</div><div class="sp-text sc-riddle">${esc(r.q)}</div><button class="btn secondary" onclick="SeasonCorner.say(this.dataset.t)" data-t="${esc(r.q)}">🔊 Listen</button><div class="sc-pics">${opts.map(o=>`<button class="pq-option" data-ok="${o===r.a}" onclick="SeasonCorner.rdCheck(this)"><span aria-hidden="true">${o[1]}</span><small>${esc(o[0])}</small></button>`).join('')}</div><div id="feedback"></div><div class="controls" id="rd-next"></div></section></div>`;
 },
 rdCheck(btn){const s=this.rd,ok=btn.dataset.ok==='true';document.querySelectorAll('.sc-pics button').forEach(b=>{b.disabled=true;if(b.dataset.ok==='true')b.classList.add('ok')});if(!ok)btn.classList.add('wrong');if(ok){s.right++;reward(10)}else miss();document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Leider nicht.'}</div>`;document.querySelector('#rd-next').innerHTML='<button class="btn" onclick="SeasonCorner.rd.n++;SeasonCorner.rdRender()">Next</button>'},

 /* ---------- Jokes ---------- */
 jokes(){
  const j=this.shuffle(this.season().jokes);
  app.innerHTML=this.crumbs('Jokes')+`<section class="question"><div class="small ex-label">Lies den Witz. Kannst du die Pointe erraten? Dann tippe auf „Show the answer“.</div><div class="sc-jokes">${j.map(x=>`<article class="sc-joke"><p class="sc-q">${esc(x[0])}</p><details class="sc-reveal"><summary>Show the answer</summary><p class="sc-punch">${esc(x[1])}</p><p class="small" lang="de">${esc(x[2])}</p></details></article>`).join('')}</div></section>`;
 },

 finish(title,right,total,again){const g=game();app.innerHTML=this.crumbs(title)+`<section class="question result"><div class="sc-big" aria-hidden="true">${this.season().emoji}</div><div class="score">${Math.round(right/total*100)}%</div><h2>${right===total?'Super gemacht!':'Gut gemacht!'}</h2><p>${right} of ${total} correct · ⭐ ${g.stars} Sterne gesammelt</p><div class="controls"><button class="btn" onclick="SeasonCorner.open('${again}')">Noch eine Runde</button><button class="btn secondary" onclick="SeasonCorner.menu()">Zur ${esc(this.season().title)}</button></div></section>`}
};

/* English Practice: Christmas card maker in the Christmas Corner.
   Children pick a greeting, wishes, pictures and colours, see the English text with its German
   meaning, listen to it and print the card. Everything stays on the device (no names are sent). */
const ChristmasCard={
 key:'ep-xmascard',
 to:[['Mum','Mama'],['Dad','Papa'],['Grandma','Oma'],['Grandpa','Opa'],['family','Familie']],
 greetings:[['Merry Christmas!','Frohe Weihnachten!'],['Happy Christmas!','Frohe Weihnachten! (britisch)'],['Merry Christmas and a Happy New Year!','Frohe Weihnachten und ein gutes neues Jahr!'],['Season’s Greetings!','Schöne Feiertage!'],['Happy Holidays!','Schöne Ferien!']],
 wishes:[['I hope you have a wonderful Christmas.','Ich hoffe, du hast ein wunderschönes Weihnachtsfest.'],['I hope you get lots of presents.','Ich hoffe, du bekommst viele Geschenke.'],['Have a great time with your family.','Hab eine tolle Zeit mit deiner Familie.'],['I wish you lots of snow and fun.','Ich wünsche dir viel Schnee und Spaß.'],['Let’s bake cookies together!','Lass uns zusammen Plätzchen backen!'],['Thank you for everything this year.','Danke für alles in diesem Jahr.'],['Enjoy the holidays!','Genieß die Ferien!'],['See you in the new year!','Wir sehen uns im neuen Jahr!']],
 closings:[['Love,','Alles Liebe,'],['Best wishes,','Viele Grüße,'],['From,','Von']],
 stickers:[['🎄','Christmas tree'],['⛄','snowman'],['🎅','Father Christmas'],['🦌','reindeer'],['⭐','star'],['🎁','present'],['🔔','bell'],['❄️','snowflake'],['🕯️','candle'],['🍪','cookie'],['🧦','stocking'],['👼','angel']],
 themes:[['red','Red','rot'],['green','Green','grün'],['night','Night','Nacht'],['snow','Snow','Schnee']],
 state:null,
 load(){let s={};try{s=JSON.parse(localStorage.getItem(this.key)||'{}')||{}}catch{}
  return {to:typeof s.to==='string'?s.to:'Mum',greeting:Number.isInteger(s.greeting)?s.greeting:0,wishes:Array.isArray(s.wishes)?s.wishes.filter(i=>this.wishes[i]).slice(0,2):[0],own:typeof s.own==='string'?s.own:'',closing:Number.isInteger(s.closing)?s.closing:0,name:typeof s.name==='string'?s.name:'',stickers:Array.isArray(s.stickers)?s.stickers.filter(i=>this.stickers[i]).slice(0,3):[0,4,5],theme:this.themes.some(t=>t[0]===s.theme)?s.theme:'red'}},
 save(){try{localStorage.setItem(this.key,JSON.stringify(this.state))}catch{}},
 lines(){const s=this.state,to=s.to.trim();return {greeting:this.greetings[s.greeting][0],dear:to?'Dear '+to+',':'',text:[...s.wishes.map(i=>this.wishes[i][0]),s.own.trim()].filter(Boolean),closing:this.closings[s.closing][0],name:s.name.trim()}},
 cardHtml(){const s=this.state,l=this.lines(),pics=s.stickers.map(i=>this.stickers[i][0]);
  return `<div class="xc-card xc-${s.theme}"><div class="xc-front"><div class="xc-pics" aria-hidden="true">${pics.map((e,k)=>`<span class="xc-pic xc-pic${k}">${e}</span>`).join('')}</div><div class="xc-greeting">${esc(l.greeting)}</div></div><div class="xc-inside">${l.dear?`<p class="xc-dear">${esc(l.dear)}</p>`:''}${l.text.map(t=>`<p>${esc(t)}</p>`).join('')}<p class="xc-close">${esc(l.closing)}${l.name?`<br><b>${esc(l.name)}</b>`:''}</p></div></div>`},
 chip(group,i,label,de,on){return `<button type="button" class="xc-chip${on?' on':''}" aria-pressed="${on}" onclick="ChristmasCard.pick('${group}',${i})"><span>${esc(label)}</span>${de?`<small>${esc(de)}</small>`:''}</button>`},
 open(){this.state=this.load();this.done=false;this.render()},
 render(){const s=this.state;location.hash=SeasonCorner.preview?'season-'+SeasonCorner.preview:'season';
  app.innerHTML=SeasonCorner.crumbs('Christmas card')+`<div class="xc-wrap"><section class="question xc-tools">
<div class="small ex-label">Gestalte deine Weihnachtskarte auf Englisch. Unter jedem Satz steht, was er bedeutet.</div>
<h3><span class="xc-step">1</span> Who is the card for? <small>Für wen ist die Karte?</small></h3>
<div class="xc-chips" id="xc-to">${this.to.map(([w,de],i)=>this.chip('to',i,w,de,s.to===w)).join('')}</div>
<label class="xc-field">Oder schreibe einen Namen: <input id="xc-toInput" value="${esc(s.to)}" maxlength="30" autocomplete="off" oninput="ChristmasCard.set('to',this.value)"></label>
<h3><span class="xc-step">2</span> Greeting <small>Gruß auf der Vorderseite</small></h3>
<div class="xc-chips">${this.greetings.map(([w,de],i)=>this.chip('greeting',i,w,de,s.greeting===i)).join('')}</div>
<h3><span class="xc-step">3</span> Your wishes <small>Wähle bis zu zwei Sätze</small></h3>
<div class="xc-chips">${this.wishes.map(([w,de],i)=>this.chip('wishes',i,w,de,s.wishes.includes(i))).join('')}</div>
<label class="xc-field">Your own sentence (English) <small>Eigener Satz, wenn du magst</small><input id="xc-own" value="${esc(s.own)}" maxlength="90" autocomplete="off" placeholder="I am looking forward to …" oninput="ChristmasCard.set('own',this.value)"></label>
<h3><span class="xc-step">4</span> Pictures <small>Bis zu drei Bilder</small></h3>
<div class="xc-chips xc-stickers">${this.stickers.map(([e,w],i)=>`<button type="button" class="xc-sticker${s.stickers.includes(i)?' on':''}" aria-pressed="${s.stickers.includes(i)}" title="${esc(w)}" onclick="ChristmasCard.pick('stickers',${i})"><span aria-hidden="true">${e}</span><small>${esc(w)}</small></button>`).join('')}</div>
<h3><span class="xc-step">5</span> Colour <small>Farbe</small></h3>
<div class="xc-chips">${this.themes.map(([k,w,de])=>`<button type="button" class="xc-swatch xc-${k}${s.theme===k?' on':''}" aria-pressed="${s.theme===k}" onclick="ChristmasCard.set('theme','${k}');ChristmasCard.render()"><span>${w}</span><small>${de}</small></button>`).join('')}</div>
<h3><span class="xc-step">6</span> From <small>Von wem?</small></h3>
<div class="xc-chips">${this.closings.map(([w,de],i)=>this.chip('closing',i,w,de,s.closing===i)).join('')}</div>
<label class="xc-field">Dein Vorname <input id="xc-name" value="${esc(s.name)}" maxlength="30" autocomplete="off" oninput="ChristmasCard.set('name',this.value)"></label>
</section><section class="xc-previewBox"><div class="small ex-label">So sieht deine Karte aus</div><div id="xc-preview">${this.cardHtml()}</div>
<div class="xc-actions"><button class="btn secondary" onclick="ChristmasCard.read()">🔊 Vorlesen</button><button class="btn" onclick="ChristmasCard.print()">🖨️ Drucken</button><button class="btn secondary" onclick="ChristmasCard.finish()">Fertig</button></div><div id="feedback"></div></section></div>`;
 },
 refresh(){const p=document.getElementById('xc-preview');if(p)p.innerHTML=this.cardHtml();this.save()},
 set(k,v){this.state[k]=v;if(k==='to')document.querySelectorAll('#xc-to .xc-chip').forEach((b,i)=>{const on=this.to[i][0]===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});this.refresh()},
 pick(group,i){const s=this.state;
  if(group==='to'){s.to=this.to[i][0];this.save();return this.render()}
  if(group==='wishes'||group==='stickers'){const max=group==='wishes'?2:3,list=s[group];const at=list.indexOf(i);if(at>=0)list.splice(at,1);else{list.push(i);if(list.length>max)list.shift()}}
  else s[group]=i;
  this.save();this.render()},
 text(){const l=this.lines();return [l.greeting,l.dear,...l.text,l.closing,l.name].filter(Boolean).join(' ')},
 read(){if(typeof speakText==='function')speakText(encodeURIComponent(this.text()))},
 finish(){const fb=document.getElementById('feedback');if(!this.done){this.done=true;SeasonCorner.journal('Christmas card',1,1);const day='ep-xmascard-star-'+new Date().toISOString().slice(0,10);if(!localStorage.getItem(day)){localStorage.setItem(day,'1');if(typeof reward==='function')reward(10)}}
  if(fb)fb.innerHTML='<div class="answer">🎄 Wonderful! Deine Karte ist fertig. Du kannst sie jetzt drucken und verschenken.</div>'},
 styles(){return `.xc-card{--bg:#9d1a2f;--bg2:#6f0d20;--ink:#fff;--accent:#f4cf6d;display:grid;grid-template-columns:1fr 1fr;width:100%;max-width:640px;aspect-ratio:297/150;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px #0002;background:#fff;font-family:Georgia,"Times New Roman",serif}
.xc-green{--bg:#2f6f5d;--bg2:#1c4a3d;--accent:#f4cf6d}.xc-night{--bg:#23355c;--bg2:#121d36;--accent:#ffe9a3}.xc-snow{--bg:#eef4fa;--bg2:#cfdfee;--ink:#7a1326;--accent:#b0233a}
.xc-front{position:relative;background:radial-gradient(circle at 30% 20%,#ffffff22 0 2px,transparent 3px) 0 0/38px 38px,radial-gradient(circle at 70% 60%,#ffffff1c 0 1.5px,transparent 2.5px) 0 0/29px 29px,linear-gradient(160deg,var(--bg),var(--bg2));color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4%;padding:6%;text-align:center}
.xc-snow .xc-front{background:radial-gradient(circle at 30% 20%,#9bb7d455 0 2px,transparent 3px) 0 0/38px 38px,linear-gradient(160deg,var(--bg),var(--bg2))}
.xc-pics{display:flex;align-items:flex-end;justify-content:center;gap:4%;line-height:1}.xc-pic{font-size:clamp(1.6rem,5vw,2.6rem)}.xc-pic0{font-size:clamp(3rem,10vw,5.2rem)}
.xc-greeting{font-style:italic;font-size:clamp(1.1rem,3.4vw,1.9rem);line-height:1.15;color:var(--accent);text-shadow:0 1px 0 #0003}
.xc-inside{padding:7% 8%;display:flex;flex-direction:column;justify-content:center;color:#2a2a2a;font-size:clamp(.82rem,1.9vw,1.05rem);line-height:1.45;border-left:1px dashed #d8d2cc}
.xc-inside p{margin:0 0 .5em}.xc-dear{font-weight:bold}.xc-close{margin-top:.6em!important}`},
 print(){const w=window.open('','_blank');if(!w){alert('Bitte Pop-ups erlauben, dann klappt das Drucken.');return}
  w.document.write(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Christmas card</title><style>${this.styles()}
body{margin:0;font-family:system-ui,sans-serif;background:#f3efe9}.bar{padding:12px 18px;background:#fff;border-bottom:1px solid #ddd;display:flex;gap:12px;align-items:center}.bar button{font:inherit;font-weight:600;padding:8px 16px;border:0;border-radius:9px;background:#8e1027;color:#fff}
.page{padding:20mm 10mm;display:flex;justify-content:center}.xc-card{max-width:none;width:277mm;box-shadow:none;border:1px solid #ccc;-webkit-print-color-adjust:exact;print-color-adjust:exact}.xc-pic{font-size:15mm}.xc-pic0{font-size:32mm}.xc-greeting{font-size:12mm}.xc-inside{font-size:5.2mm}
@media print{body{background:#fff}.bar{display:none}.page{padding:0}@page{size:A4 landscape;margin:10mm}}</style>
<div class="bar"><button onclick="print()">Drucken</button><span>Tipp: Im Querformat drucken, ausschneiden und in der Mitte falten (bedruckte Seite nach außen): vorne das Bild, hinten dein Text.</span></div><div class="page">${this.cardHtml()}</div></html>`);w.document.close()}
};
(function(){const st=document.createElement('style');st.textContent=ChristmasCard.styles()+`
.xc-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}
.xc-tools h3{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:18px 0 8px;font-size:1.05rem}.xc-tools h3 small{font-weight:400;color:var(--muted,#6b6b6b)}
.xc-step{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--dark-red,#8e1027);color:#fff;font-size:.85rem}
.xc-chips{display:flex;flex-wrap:wrap;gap:8px}
.xc-chip,.xc-sticker,.xc-swatch{font:inherit;display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;background:#fff;border:1.5px solid var(--line,#e6dcd8);border-radius:12px;padding:8px 12px;cursor:pointer;color:inherit}
.xc-chip small,.xc-sticker small,.xc-swatch small{font-size:.78rem;color:var(--muted,#6b6b6b)}
.xc-chip.on,.xc-sticker.on,.xc-swatch.on{border-color:var(--dark-red,#8e1027);background:#fff3f1;box-shadow:0 0 0 2px #8e102722}
.xc-sticker{align-items:center;min-width:74px}.xc-sticker span{font-size:1.8rem;line-height:1.1}
.xc-swatch{min-width:86px;color:#fff;border-width:2px}.xc-swatch small{color:#ffffffcc}.xc-swatch.xc-red{background:#9d1a2f}.xc-swatch.xc-green{background:#2f6f5d}.xc-swatch.xc-night{background:#23355c}.xc-swatch.xc-snow{background:#eef4fa;color:#7a1326}.xc-swatch.xc-snow small{color:#7a1326aa}.xc-swatch.on{box-shadow:0 0 0 3px #f2b84b}
.xc-field{display:flex;flex-direction:column;align-items:stretch;text-align:left;gap:4px;margin-top:10px;font-size:.92rem}.xc-field small{color:var(--muted,#6b6b6b)}.xc-field input{font:inherit;padding:9px 12px;border:1.5px solid var(--line,#e6dcd8);border-radius:10px;max-width:420px}
.xc-previewBox{position:sticky;top:12px}.xc-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
@media (max-width:860px){.xc-wrap{grid-template-columns:1fr}.xc-previewBox{position:static;order:-1}}`;document.head.appendChild(st)})();

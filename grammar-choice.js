/* Grammar practice without typing (17.12.2026): pupils tap one of 2–3 answers, or put word
   cards in order. Every choice set is built so that only one answer is right.
   Also repairs tasks that had several right answers or a wrong model answer.
   Typing stays available as the harder mode. */
var GrammarChoice_de;
(function fixGrammarTasks(){
 const T=key=>GRAMMAR[key]?.tasks||[];
 const cue=(t,de)=>{if(!/\(/.test(t.q))t.q=t.q+' ('+de+')'};
 // Sentences must start with a capital letter.
 for(const g of Object.values(GRAMMAR))for(const t of g.tasks)t.q=t.q.replace(/^([a-z])/,m=>m.toUpperCase());
 // “it was happy” is not a sensible model sentence.
 if(GRAMMAR.simple_past_was)GRAMMAR.simple_past_was.tasks=T('simple_past_was').filter(t=>!/\bit ___ (happy|excited|tired|busy)\b/.test(t.q));
 for(const t of T('be_negative'))if(!/\(not\)/.test(t.q))t.q+=' (not)';
 const qw={Who:'Wer?',Where:'Wo?',What:'Was?',When:'Wann?',Why:'Warum?',How:'Wie?'};
 for(const t of T('question_words'))if(!/^___ (old|many)\b/.test(t.q))cue(t,qw[t.a]||'');
 const prepDe=GrammarChoice_de={between:'zwischen',opposite:'gegenüber',over:'über',through:'durch',along:'entlang',at:'an',on:'auf',until:'bis',into:'hinein','next to':'neben',across:'über',behind:'hinter',round:'herum',Go:'gehen',Turn:'abbiegen',Cross:'überqueren',Walk:'gehen',Take:'einbiegen'};
 for(const key of ['prep','directions'])for(const t of T(key))if(prepDe[t.a])cue(t,prepDe[t.a]);
 // Place before time: “at” and “in” are both right for the place – the order is what is practised.
 for(const t of T('place_time'))if(!/^Put in order/.test(t.q)&&['in','at'].includes(t.a))t.accept=['in','at'];
 // Negative simple past as a gap with the base form, built from the positive sentence.
 if(GRAMMAR.simple_past_negative)GRAMMAR.simple_past_negative.tasks=T('simple_past_negative').map(t=>{
  const m=/^Verneine: (I|Mia) (\w+) (.*)\.$/.exec(t.q),base=/did not (\w+)/.exec(t.a)?.[1];
  if(!m||!base)return t;
  const rest=m[3].replace(/^a my /,'my ');
  return {q:`${m[1]} ___ ${rest}. (not ${base})`,a:`didn't ${base}`,accept:[`didn't ${base}`,`did not ${base}`],hint:'didn’t + Grundform.',past:m[2]};
 });
 for(const g of Object.values(GRAMMAR))g.tasks=[...new Map(g.tasks.map(t=>[t.q,t])).values()];
})();

const GrammarChoice={
 de:GrammarChoice_de,mode:'choose',chosen:[],
 isOrder(t){return /^Put in order:/.test(t.q)},
 cap(s,like){return /^[A-Z]/.test(like)?s.charAt(0).toUpperCase()+s.slice(1):s},
 ing(v){return /^(run|swim|sit|get|shop|chat|stop|put|begin)$/.test(v)?v+v.slice(-1)+'ing':/[^e]e$/.test(v)?v.slice(0,-1)+'ing':v+'ing'},
 sForm(v){return v==='have'?'has':/(s|sh|ch|x|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s'},
 cueWord(t){return (/\(([^)]+)\)\s*$/.exec(t.q)||[])[1]||''},
 pool(key,t){
  const a=t.a,all=[...new Set(GRAMMAR[key].tasks.filter(x=>!this.isOrder(x)).map(x=>x.a))],base=this.cueWord(t);
  switch(key){
   case 'plural':{const w=(/one (\w+) –/i.exec(t.q)||/plural of (\w+)/.exec(t.q)||[])[1]||'';return [w,/(s|x|ch|sh)$/.test(w)?w+'en':w+'s',w+'es',w.replace(/y$/,'ies')]}
   case 'articles':return /^(a|an)$/i.test(a)?['a','an']:['an','the']
   case 'pronouns':return ['I','you','he','she','it','we','they']
   case 'be':return /'/.test(a)?all.filter(x=>/'/.test(x)):['am','is','are']
   case 'be_negative':return ['am not',"isn't","aren't"]
   case 'be_questions':return /\s/.test(a)?all.filter(x=>/\s/.test(x)):['Am','Is','Are']
   case 'there':return /^There (is|are)$/.test(a)?['There is','There are']:/^There/.test(a)?["There isn't","There aren't"]:['Is there','Are there']
   case 'question_words':return ['Who','Where','What','When','Why','How']
   case 'prep':case 'directions':return all.filter(x=>/^[A-Z]/.test(x)===/^[A-Z]/.test(a)&&GrammarChoice.de[x]!==GrammarChoice.de[a])
   case 'place_time':return ['in','at','on']
   case 'simple_past':{const reg=base+(base.endsWith('e')?'d':'ed');return a===reg?[base,this.sForm(base)]:[base===a?base+'ed':base,reg,this.sForm(base)]}
   case 'simple_past_negative':return [`didn't ${base.replace(/^not /,'')}`,`didn't ${t.past||base+'ed'}`,`not ${t.past||base+'ed'}`]
   case 'gerund':return [base,this.sForm(base),'to '+a]
   case 'simple_present':return [base,this.sForm(base),this.ing(base)]
   case 'simple_present_questions':return ['Do','Does']
   case 'frequency':return ['always','usually','often','sometimes','never']
   case 'clock':return ["o'clock",'past','to']
   case 'simple_past_was':return ['was','were']
   case 'possessive_s':{const b=a.replace(/'s?$/,'');return [b,a.endsWith("'")?b+"'s":b+"s'"]}
   default:return all
  }
 },
 options(key,t){
  const ok=(t.accept||[t.a]).map(x=>x.toLowerCase());
  const wrong=[...new Set(this.pool(key,t).map(x=>this.cap(String(x),t.a)))].filter(x=>x&&!ok.includes(x.toLowerCase()));
  const pick=[...wrong].sort(()=>Math.random()-.5).slice(0,2);
  return [t.a,...pick].sort(()=>Math.random()-.5);
 },
 chunks(t){return t.q.replace(/^Put in order:\s*/,'').replace(/\.$/,'').split(/\s*\/\s*/)},
 render(){
  const t=deck[i];this.chosen=[];
  const head=nav(`<span>›</span><b>Grammar practice</b>`)+`<div class="practice"><div class="status"><span>${i+1} / ${deck.length}</span><span>✓ ${score}</span></div><section class="question">`;
  if(this.isOrder(t)){
   app.innerHTML=head+`<div class="small">Tap the cards in the right order · +1 Stern</div><div class="gc-line" id="gc-line" aria-live="polite"></div><div class="gc-cards">${this.chunks(t).map((c,n)=>({c,n})).sort(()=>Math.random()-.5).map(({c,n})=>`<button class="gc-card" data-n="${n}" onclick="GrammarChoice.take(this)">${esc(c)}</button>`).join('')}</div><div id="feedback"></div><div class="controls"><button class="btn secondary" onclick="GrammarChoice.render()">↺ Neu legen</button><button class="btn" id="gc-check" onclick="GrammarChoice.checkOrder()" disabled>Check</button></div></section></div>`;
  }else{
   app.innerHTML=head+`<div class="small">Tap the right answer · +1 Stern</div><div class="prompt">${esc(t.q)}</div><div class="gc-options">${this.options(grammarKey,t).map(o=>`<button class="gc-option" onclick="GrammarChoice.check(this)" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="feedback"></div><div class="controls"><button class="btn secondary" onclick="speakText('${encodeURIComponent(t.q)}')">🔊 Listen</button></div></section></div>`;
  }
 },
 take(btn){btn.disabled=true;this.chosen.push(btn.textContent);document.getElementById('gc-line').textContent=this.chosen.join(' ')+' …';if(this.chosen.length===this.chunks(deck[i]).length){document.getElementById('gc-line').textContent=this.chosen.join(' ')+'.';document.getElementById('gc-check').disabled=false}},
 result(ok,t){
  if(ok){score++;reward(10)}else miss();
  document.querySelector('#feedback').innerHTML=`<div class="answer${ok?'':' no'}">${ok?'✓ Richtig! +1 Stern':'Noch nicht richtig.'}</div>${ok?'':`<div class="small">${t.hint?`<b>Tipp:</b> ${esc(t.hint)}<br>`:''}Richtige Lösung: <b>${esc(t.a)}</b></div>`}`;
  document.querySelector('.controls').innerHTML='<button class="btn" onclick="GrammarChoice.next()">Next</button>';
 },
 check(btn){
  const t=deck[i],ok=(t.accept||[t.a]).some(x=>x.toLowerCase()===btn.dataset.answer.toLowerCase());
  document.querySelectorAll('.gc-option').forEach(b=>{b.disabled=true;if((t.accept||[t.a]).some(x=>x.toLowerCase()===b.dataset.answer.toLowerCase()))b.classList.add('ok')});
  if(!ok)btn.classList.add('wrong');this.result(ok,t);
 },
 checkOrder(){
  const t=deck[i],said=this.chosen.join(' ').toLowerCase(),ok=(t.accept||[t.a]).some(x=>x.replace(/\.$/,'').toLowerCase()===said);
  document.getElementById('gc-line').classList.add(ok?'ok':'wrong');document.querySelectorAll('.gc-card').forEach(b=>b.disabled=true);this.result(ok,t);
 },
 next(){i++;renderGrammar()}
};

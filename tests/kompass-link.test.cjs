const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const {webcrypto} = require('node:crypto');
const {TextEncoder,TextDecoder}=require('node:util');
const root = path.join(__dirname, '..');
const tick = () => new Promise(resolve => setTimeout(resolve,250));
function storage() {
  const data = {};
  return new Proxy({getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k],get length(){return Object.keys(data).length},key:i=>Object.keys(data)[i]??null}, {
    ownKeys:()=>Object.keys(data),getOwnPropertyDescriptor:()=>({enumerable:true,configurable:true})
  });
}
const catalog=[{id:'u4-test-1',task_key:'vocab:lwl-u4-test-1',unit:4,title:'Vocabulary Test 1',source:'LWL · Station 1 · Aufgabe 2a',list:'16',range:'shop – now',question_count:23,competency_id:'eng5_5',competency_text:'Ich kann Orts- und Zeitangaben verstehen und richtig benutzen.',competency_area:'Sprachliche Mittel – Wortschatz',scope:'Wortschatz-Teilnachweis'},
{id:'u4-test-2',task_key:'vocab:lwl-u4-test-2',unit:4,title:'Vocabulary Test 2',source:'LWL · Station 2 · Aufgabe 3a',list:'17',range:'way – by (bike)',question_count:50,competency_id:'eng5_5',competency_text:'Ich kann Orts- und Zeitangaben verstehen und richtig benutzen.',competency_area:'Sprachliche Mittel – Wortschatz',scope:'Wortschatz-Teilnachweis'}];
function setup(fetch, hash = '', testCatalog = catalog) {
  const app = {innerHTML:'',insertAdjacentHTML(_position,markup){this.innerHTML=markup+this.innerHTML}}, c = {
    console,URLSearchParams,AbortController,TextEncoder,TextDecoder,crypto:webcrypto,Date:class extends Date {},
    location:{hash,pathname:'/Schedule/',search:''},
    history:{replaceState(_a,_b,url){c.location.hash='';c.lastUrl=url;}},
    document:{querySelector:()=>app,getElementById:()=>null,querySelectorAll:()=>[],addEventListener(){}},
    sessionStorage:storage(),localStorage:storage(),fetch:(url,init)=>(/kompass_english_(?:test_window|access_window)$/.test(url))?Promise.resolve(response({open:true,test_date:'2026-10-23'})):url.endsWith('kompass_english_test_catalog')?Promise.resolve(response({ok:true,open:true,tests:testCatalog})):url.endsWith('kompass_english_practice_progress')?Promise.resolve(response({ok:true,stars:0})):(url.endsWith('kompass_english_arm_ticket')&&!c.ticketFetch)?Promise.resolve(response({ok:false})):fetch(url,init),
    setInterval(){},setTimeout,clearTimeout,confirm:()=>true,alert(){},prompt:()=>null,
    addEventListener(){},
    VOCAB:{'16':{unit:4,number:16,title:'shop – now',words:Array.from({length:23},(_,n)=>['word'+n,'Wort'+n])},'17':{unit:4,number:17,title:'way – by (bike)',words:Array.from({length:50},(_,n)=>['word'+n,'Wort'+n])},u1:{unit:1,number:1,title:'School',words:Array.from({length:10},(_,n)=>['word'+n,'Wort'+n])}}
  };
  let currentHash=hash;Object.defineProperty(c.location,'hash',{get:()=>currentHash,set:v=>currentHash=v&&!v.startsWith('#')?'#'+v:v});
  c.window = c;
  vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(root,'kompass-link.js'),'utf8')+'\nglobalThis.link=PracticeLink;',c);
  vm.runInContext(fs.readFileSync(path.join(root,'answer-check.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'vocab-test.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'test-history.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'test-focus.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'lwl5-data.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'lwl-guide.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),c);
  return c;
}
const response = data => ({ok:true,json:async()=>data});
const code = 'a'.repeat(64);
test('fifteen idle minutes log out a pupil and remove shared-device practice data',async()=>{
  const c=setup(async()=>response({ok:true,first_name:'Alex',token:code,pin:'123456'}));
  await c.link.signIn('4837','fox');c.link.confirm();
  c.localStorage.setItem('ep-journal',JSON.stringify({grammar:[{points:15,max:20}]}));
  c.localStorage.setItem('ep-session-last',String(Date.now()-16*60*1000));
  c.link.last=Date.now()-16*60*1000;
  vm.runInContext('touchSession()',c);
  assert.equal(c.link.active,false);
  assert.equal(c.sessionStorage.getItem(c.link.storageKey),null);
  assert.equal(c.localStorage.getItem('ep-journal'),null);
  assert.match(c.document.querySelector().innerHTML,/automatisch abgemeldet/);
});
test('saved stars return after sign-in and award the Word Wizard medal at level three',async()=>{
  const c=setup(async()=>response({ok:true,first_name:'Alex',token:code,pin:'123456'}));
  vm.runInContext(fs.readFileSync(path.join(root,'practice-journal.js'),'utf8')+'\nglobalThis.journal=PracticeJournal;',c);
  c.link.rpc=async name=>name==='kompass_english_practice_progress'?{ok:true,stars:37}:{ok:true,first_name:'Alex',token:code,pin:'123456'};
  await c.link.signIn('4837','fox');c.link.confirm();await c.journal.progressPromise;
  assert.equal(vm.runInContext('game().stars',c),37);
  vm.runInContext('reward(10);reward(10);reward(10)',c);
  assert.match(vm.runInContext('gameBadges()',c),/Level 3: <b>Word Wizard<\/b>/);
  assert.match(vm.runInContext('gameBadges()',c),/🏅 Word Wizard/);
  assert.equal(c.journal.payload().stars,3);
  assert.equal(c.journal.payload().starsTotal,40);
});
test('the level bar advances as soon as an answer earns a star',()=>{
  const c=setup(async()=>response({ok:true}));
  c.localStorage.setItem('ep-game',JSON.stringify({stars:4,streak:0,best:0,correct:4}));
  const fill={style:{width:'27%'}},count={textContent:''},track={setAttribute(name,value){this[name]=value}},detail={textContent:''},streak={textContent:''};
  const bar={querySelector(selector){return {'.level-fill':fill,'.star-count':count,'.level-track':track,'.level-progress small':detail,'.streak-count':streak}[selector]}};
  c.document.querySelectorAll=selector=>selector==='.gamebar'?[bar]:[];
  vm.runInContext('reward(10)',c);
  assert.equal(fill.style.width,'33%');
  assert.equal(count.textContent,'5 Sterne');
  assert.match(detail.textContent,/Noch 10 Sterne bis Level 2/);
});
test('an existing glued QR opens code-and-symbol entry and still requires name confirmation',async()=>{
  const c=setup(async()=>response({ok:true,first_name:'Alex',token:code,pin:'123456'}),'#code='+code);
  assert.equal(c.location.hash,'');assert.equal(c.lastUrl,'/Schedule/');await c.link.boot();assert.equal(c.link.state,'access');assert.equal(c.link.name,'');assert.equal(c.link.active,false);assert.equal(c.link.beginTest('vocab:lwl-u4-test-1','School'),false);
  await c.link.signIn('4837','fox');assert.equal(c.link.state,'confirm');assert.equal(c.link.active,false);c.link.confirm();assert.equal(c.link.active,true);const saved=c.sessionStorage.getItem(c.link.storageKey);assert.ok(!saved.includes('123456'));assert.ok(!saved.includes('fox'));assert.ok(!saved.includes('4837'));
});
test('only an explicit LWL assessment submits; repeated finish sends one attempt; end clears identity',async()=>{
  const submissions=[];
  const c=setup(async(url,init)=>{
    const body=JSON.parse(init.body);
    if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});
    submissions.push(body);return response({saved:true,attempt_id:body.p_attempt_id});
  });
  await c.link.connect(code);await c.link.login('123456');c.link.confirm();
  vm.runInContext("current='u1';start('de-en');score=5;i=deck.length;finish()",c);
  await tick();assert.equal(submissions.length,0);
  await vm.runInContext("startAssessment('u4-test-1')",c);vm.runInContext("score=8;i=deck.length;finish();finish()",c);
  await tick();await tick();
  assert.equal(submissions.length,1);assert.equal(submissions[0].p_points,8);
  assert.equal(submissions[0].p_max_points,23);assert.equal(submissions[0].p_token,code);
  assert.equal(c.link.attempt.status,'saved');
  vm.runInContext('endSession()',c);
  assert.equal(c.link.token,null);assert.equal(c.sessionStorage.getItem(c.link.storageKey),null);
});
test('network failure keeps the same attempt for retry and never claims success early',async()=>{
  let online=false;const ids=[];
  const c=setup(async(url,init)=>{
    if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});
    const p=JSON.parse(init.body);ids.push(p.p_attempt_id);
    if(!online)throw new TypeError('offline');
    return response({saved:true});
  });
  await c.link.connect(code);await c.link.login('123456');c.link.confirm();c.link.beginTest('vocab:lwl-u4-test-1','School');
  c.link.finishTest(0,10);await tick();await tick();
  assert.equal(c.link.pending.length,1);assert.equal(c.link.attempt.status,'pending');
  online=true;await c.link.flush();
  assert.equal(ids[0],ids[1]);assert.equal(c.link.pending.length,0);
  assert.equal(c.link.attempt.status,'saved');
});
test('guest tests and stale responses after a reset cannot be attributed to a new child',async()=>{
  let resolveSend;
  const c=setup(async(url)=>url.endsWith('resolve_code_v2')?response({ok:true,first_name:'Alex'}):new Promise(r=>resolveSend=r));
  c.link.beginTest('vocab:lwl-u4-test-1','School');c.link.finishTest(3,10);
  assert.equal(c.link.pending.length,0);assert.equal(c.link.attempt.status,'guest');
  await c.link.connect(code);await c.link.login('123456');c.link.confirm();c.link.beginTest('vocab:lwl-u4-test-1','School');
  c.link.finishTest(3,10);await tick();c.link.reset();resolveSend(response({saved:true}));await tick();
  assert.equal(c.link.token,null);assert.equal(c.link.pending.length,0);assert.equal(c.link.attempt,null);
});
test('inactivity clears the connection before starting another test',async()=>{
  const c=setup(async()=>response({ok:true,first_name:'Alex'}));
  await c.link.connect(code);await c.link.login('123456');c.link.confirm();c.link.last=Date.now()-31*60*1000;
  c.link.touch();assert.equal(c.link.active,false);assert.equal(c.link.token,null);
});

test('wrong PIN never reveals a name or enables submissions',async()=>{
  const c=setup(async()=>response({ok:false,message:'QR-Code oder PIN ungültig.'}));
  await c.link.connect(code);await c.link.login('000000');
  assert.equal(c.link.state,'pin');assert.equal(c.link.active,false);assert.equal(c.link.name,'');assert.equal(c.link.pin,null);
});

test('server time, rather than the device clock, controls test access',async()=>{
  const c=setup(async()=>response({ok:true,first_name:'Alex'}));
  c.fetch=async()=>response({open:false,test_date:'2026-10-23',server_now:'2026-10-23T18:00:00Z'});
  // Pretend the device clock says it is in the permitted morning window.
  vm.runInContext("Date.now=()=>new Date('2026-10-23T08:00:00Z').getTime()",c);
  assert.equal(await c.link.canStartTest(),false);
  c.fetch=async()=>response({open:true,test_date:'2026-10-23'});
  assert.equal(await c.link.canStartTest(),true);
});
test('a closed-window submission is discarded instead of uploading the next morning',async()=>{
  const c=setup(async(url)=>url.endsWith('resolve_code_v2')?response({ok:true,first_name:'Alex'}):response({ok:false,window_closed:true,message:'Testzeit ist geschlossen.'}));
  await c.link.connect(code);await c.link.login('123456');c.link.confirm();
  c.link.windowInfo={test_date:'2026-10-23'};c.link.beginTest('vocab:lwl-u4-test-1','School');c.link.finishTest(7,10);
  await tick();await tick();assert.equal(c.link.pending.length,1);assert.equal(c.link.pending[0].rejected,true);assert.equal(c.link.attempt.status,'failed');
});


test('ordinary selfchecks stay available outside test time and never submit',async()=>{
  let calls=0;const c=setup(async()=>{calls++;return response({saved:true})});
  c.fetch=async()=>{throw Error('A practice round must not call the server')};
  vm.runInContext("current='u1';testOptions();startTest(10);score=7;i=deck.length;finish()",c);
  await tick();assert.equal(calls,0);assert.equal(c.link.attempt,null);assert.equal(c.link.pending.length,0);
  assert.match(c.document.querySelector().innerHTML,/Kein bewerteter Lernnachweis/);
});
test('the protected test area shows only tests with their exact competency',async()=>{
 const c=setup(async()=>response({ok:true,first_name:'Alex'}));await c.link.connect(code);await c.link.login('123456');c.link.confirm();await vm.runInContext('assessments()',c);const html=c.document.querySelector().innerHTML;
 assert.match(html,/Vocabulary Test 1/);assert.match(html,/Vocabulary Test 2/);
 assert.match(html,/Aufgabe 2a/);assert.match(html,/Aufgabe 3a/);
 assert.equal(vm.runInContext("assessmentCatalog.every(t=>t.competency_id==='eng5_5')",c),true);
 assert.equal((html.match(/Zum Test/g)||[]).length,2);assert.doesNotMatch(html,/Wortschatz-Teilnachweis/);assert.ok(!html.includes('Vocabulary lists'));assert.ok(!html.includes('Coming soon'));
});
test('obsolete practice payloads are never restored as assessment results',async()=>{
 const c=setup(async()=>response({}));await c.link.connect(code,[{p_token:code,p_task_key:'vocab:16'},{p_token:code,p_task_key:'vocab:lwl-u4-test-1'}]);
 assert.equal(c.link.waitingPending.length,1);assert.equal(c.link.waitingPending[0].p_task_key,'vocab:lwl-u4-test-1');
});
test('authorization errors stop retrying and give an explicit reload message',async()=>{
 const c=setup(async(url)=>url.endsWith('resolve_code_v2')?response({ok:true,first_name:'Alex'}):{ok:false,status:401,json:async()=>({code:'42501',message:'permission denied'})});
 await c.link.connect(code);await c.link.login('123456');c.link.confirm();c.link.beginTest('vocab:lwl-u4-test-1','Test 1');c.link.finishTest(7,23);
 await tick();await tick();assert.equal(c.link.pending.length,1);assert.equal(c.link.pending[0].rejected,true);assert.equal(c.link.attempt.status,'failed');assert.match(c.link.resultMarkup(),/Seite neu laden/);
});
test('practice-only rejection never becomes a saved test or an endless pending result',async()=>{
 const c=setup(async(url)=>url.endsWith('resolve_code_v2')?response({ok:true,first_name:'Alex'}):response({ok:false,practice_only:true,message:'Dies ist eine Übung.'}));
 await c.link.connect(code);await c.link.login('123456');c.link.confirm();c.link.beginTest('vocab:16','Practice');c.link.finishTest(7,23);
 await tick();await tick();assert.equal(c.link.pending.length,1);assert.equal(c.link.pending[0].rejected,true);assert.equal(c.link.attempt.status,'failed');assert.match(c.link.resultMarkup(),/Übung/);
});

test('formal tests require identity and never reveal answers during the round',async()=>{
 const c=setup(async()=>response({ok:true,first_name:'Alex'}));
 await vm.runInContext("startAssessment('u4-test-1')",c);assert.equal(c.link.attempt,null);
 await c.link.connect(code);await c.link.login('123456');c.link.confirm();
 await vm.runInContext("startAssessment('u4-test-1')",c);
 const html=c.document.querySelector().innerHTML;
 assert.match(html,/Deutsch → Englisch/);assert.match(html,/spellcheck="false"/);
 assert.ok(!html.includes('checkTyped'));assert.ok(!html.includes('Show answer'));assert.ok(!html.includes('Correct!'));
 vm.runInContext('i=22;renderQ()',c);assert.match(c.document.querySelector().innerHTML,/Test abgeben/);
});

test('closed hours hide the entire catalog including direct test links',async()=>{
 const c=setup(async()=>response({ok:true,first_name:'Alex'}));let catalogs=0;
 c.fetch=async url=>{if(url.endsWith('test_catalog'))catalogs++;return response({open:false,reason:'school_closed',message:'Herbstferien: Testbereich geschlossen.'})};
 await vm.runInContext('assessments()',c);
 assert.match(c.document.querySelector().innerHTML,/Herbstferien/);assert.ok(!c.document.querySelector().innerHTML.includes('Vocabulary Test 1'));
 await vm.runInContext("assessmentOptions('u4-test-1')",c);
 assert.match(c.document.querySelector().innerHTML,/Herbstferien/);assert.ok(!c.document.querySelector().innerHTML.includes('Test starten'));assert.equal(catalogs,0);
});
test('opening hours alone do not reveal tests without confirmed code and symbol',async()=>{
 const c=setup(async()=>response({}));await vm.runInContext('assessments()',c);
 const html=c.document.querySelector().innerHTML;assert.match(html,/Code und Symbol/);assert.ok(!html.includes('Vocabulary Test 1'));
});
test('the closing timer uses server duration and removes an unfinished test',async()=>{
 const c=setup(async()=>response({ok:true,first_name:'Alex'}));await c.link.connect(code);await c.link.login('123456');c.link.confirm();
 c.location.hash='#assessment-u4-test-1';await vm.runInContext("startAssessment('u4-test-1')",c);
 const timers=[];c.setTimeout=(fn,ms)=>{timers.push({fn,ms});return {unref(){}}};
 vm.runInContext("Date.now=()=>0;armTestGate({open:true,server_now:'2026-10-23T10:29:50Z',closes_at:'2026-10-23T10:30:00Z'})",c);
 assert.equal(timers[0].ms,10000);c.link.testWindow=async()=>({open:false});await timers[0].fn();
 assert.equal(c.link.attempt.status,'failed');assert.equal(c.link.pending.length,0);assert.match(c.document.querySelector().innerHTML,/12:30/);assert.ok(!c.document.querySelector().innerHTML.includes('Englische Übersetzung'));
});
test('a closing test timer does not interrupt practice after leaving the area',()=>{
 const c=setup(async()=>response({}));vm.runInContext("current='u1';start('de-en')",c);c.location.hash='#list-u1';const html=c.document.querySelector().innerHTML;
 vm.runInContext("closeTestArea('closed')",c);assert.equal(c.document.querySelector().innerHTML,html);assert.equal(vm.runInContext('mode',c),'de-en');
});

const supplementary=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/unit4-checks.json'),'utf8')).map(t=>({...t,competency_id:t.competency,competency_text:'Rasterkompetenz '+t.competency,competency_area:t.kind==='reading'?'Verstehen – Leseverstehen':t.kind==='listening'?'Verstehen – Hörverstehen':'Lehrkraftbewertung'}));
async function authenticate(c){await c.link.connect(code);await c.link.login('123456');c.link.confirm()}
test('supplementary reading check submits once to its own competency without revealing solutions',async()=>{
 const submissions=[];const c=setup(async(url,init)=>{if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});submissions.push(JSON.parse(init.body));return response({saved:true})},'',supplementary);
 await authenticate(c);await vm.runInContext("startAssessment('u4-reading')",c);
 assert.match(c.document.querySelector().innerHTML,/Leseverstehen/);assert.ok(!c.document.querySelector().innerHTML.includes('Answer:'));
 for(let n=0;n<4;n++)vm.runInContext('answerCompetencyQuestion(i,deck[i].answer)',c);
 await tick();await tick();vm.runInContext('finish()',c);await tick();
 assert.equal(submissions.length,1);assert.equal(submissions[0].p_task_key,'assessment:lwl-u4-reading');assert.equal(submissions[0].p_points,4);assert.equal(submissions[0].p_max_points,4);
});
test('listening hides transcripts, requires hearing audio and allows at most two plays per question',async()=>{
 const spoken=[];const c=setup(async()=>response({ok:true,first_name:'Alex'}),'',supplementary);
 c.SpeechSynthesisUtterance=function(text){this.text=text};c.speechSynthesis={cancel(){},speak:u=>spoken.push(u)};
 await authenticate(c);await vm.runInContext("startAssessment('u4-listening')",c);
 const transcript=vm.runInContext('deck[0].text',c);assert.ok(!c.document.querySelector().innerHTML.includes(transcript));
 vm.runInContext('answerCompetencyQuestion(0,0)',c);assert.equal(vm.runInContext('i',c),0);
 vm.runInContext('playCompetencyAudio()',c);assert.equal(spoken[0].text,transcript);spoken[0].onend();
 vm.runInContext('playCompetencyAudio()',c);spoken[1].onend();vm.runInContext('playCompetencyAudio()',c);assert.equal(spoken.length,2);
 vm.runInContext('answerCompetencyQuestion(i,deck[i].answer)',c);assert.equal(vm.runInContext('i',c),1);
 spoken[0].onend();assert.equal(vm.runInContext('assessmentAudio.heard',c),false);
});
test('teacher-led speaking and mediation tasks never invent an automatic score',async()=>{
 const submissions=[];const c=setup(async(url,init)=>{if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});submissions.push(JSON.parse(init.body));return response({saved:true})},'',supplementary);
 await authenticate(c);
 for(const id of ['u4-speaking','u4-mediation']){await vm.runInContext("startAssessment('"+id+"')",c);assert.doesNotMatch(c.document.querySelector().innerHTML,/Darauf achtet die Lehrkraft|Aufgabe mit Lehrkraft/);assert.equal(c.link.attempt,null)}
 assert.equal(submissions.length,0);
});
test('an unsupported audio device cannot start a listening attempt',async()=>{
 const c=setup(async()=>response({ok:true,first_name:'Alex'}),'',supplementary);await authenticate(c);await vm.runInContext("startAssessment('u4-listening')",c);
 assert.equal(c.link.attempt,null);assert.match(c.document.querySelector().innerHTML,/Hörtexte nicht abspielen/);
});

test('personal demo access is queried with PIN only after name confirmation',async()=>{
 const calls=[];const c=setup(async()=>response({ok:true,first_name:'Alex'}));
 c.fetch=async(url,init)=>{calls.push({url,payload:JSON.parse(init.body)});return response({open:true,demo_access:true,closes_at:'2026-10-25T23:00:00Z',server_now:'2026-10-23T20:00:00Z'})};
 await c.link.testWindow();assert.ok(calls[0].url.endsWith('test_window'));assert.equal(calls[0].payload.p_pin,undefined);
 c.link.token=code;c.link.pin='123456';c.link.active=true;
 await c.link.testWindow();assert.ok(calls[1].url.endsWith('access_window'));assert.equal(calls[1].payload.p_pin,'123456');assert.equal(c.link.windowInfo.demo_access,true);
 c.link.reset();assert.equal(c.link.windowInfo,null);
});
test('a late personal access response after logout cannot restore demo access',async()=>{
 let resolve;const c=setup(async()=>response({ok:true,first_name:'Alex'}));await authenticate(c);
 c.fetch=()=>new Promise(r=>resolve=r);const pending=c.link.testWindow();c.link.reset();resolve(response({open:true,demo_access:true}));
 assert.equal(await pending,null);assert.equal(c.link.windowInfo,null);
});

test('new vocabulary tests receive no answer key and use the server result only',async()=>{
 const task={...catalog[0],differentiated:true,sample_size:20,question_count:20,kind:'vocabulary'},sent=[];
 const summary={innerHTML:''};const c=setup(async(url,init)=>{
  if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});
  if(url.endsWith('start_common_vocab'))return response({ok:true,id:'issued-test',format:'common_depth_v1',test_date:'2026-10-24',target_count:20,max_points:52,items:Array.from({length:23},(_,n)=>({word_id:'word-'+n,item_id:'item-'+n,level:n<15?'G':n<20?'M':'E',prompt:n<15?'die Bushaltestelle':n<20?'A place where people wait for a bus.':'Die Bushaltestelle ist neben dem Park.',kind:n<15?'de-en':n<20?'meaning':'sentence',max_points:n<20?2:4}))});
  sent.push({url,body:JSON.parse(init.body)});return response({saved:true,points:30,max_points:52,needs_review:true,feedback:[],outcome:{level:'G',status:'green',totalScore:{points:30,max:52},attainmentScore:{points:30,max:30,percent:100},byLevel:{G:{points:30,max:30},M:{points:0,max:10},E:{points:0,max:12}}}});
 },'',[task]);
 c.document.getElementById=id=>id==='ep-test-level'?{value:'E'}:id==='ans'?{value:'the bus stop'}:id==='ep-vocab-summary'?summary:null;
 await authenticate(c);await vm.runInContext("startAssessment('u4-test-1')",c);
 assert.equal(vm.runInContext('deck.length',c),23);assert.equal(vm.runInContext("deck.some(q=>'accepted' in q)",c),false);
 vm.runInContext("AnswerCheck.word=()=>{throw new Error('Test must be marked on server')};for(let n=0;n<23;n++)VocabTest.answer(false)",c);
 for(let n=0;n<20&&c.link.attempt.status!=='saved';n++)await tick();assert.equal(sent.length,1);assert.ok(sent[0].url.endsWith('submit_vocab_v2'));assert.equal(sent[0].body.p_interruptions,0);
 assert.equal(sent[0].body.p_answers.length,23);assert.equal(sent[0].body.p_answers[0].points,undefined);assert.equal(sent[0].body.p_points,undefined);
 assert.equal(c.link.attempt.status,'saved');assert.match(summary.innerHTML,/30\/52/);assert.match(summary.innerHTML,/Niveau G/);assert.match(summary.innerHTML,/Erreicht/);assert.match(summary.innerHTML,/vorläufig/);
});
test('common tests run in order: no jumping ahead, no early submit, skip is recorded as not yet',async()=>{
 const task={...catalog[0],differentiated:true,sample_size:20,question_count:20,kind:'vocabulary'},sent=[];
 const c=setup(async(url,init)=>{
  if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});
  if(url.endsWith('start_common_vocab'))return response({ok:true,id:'issued-test',format:'common_depth_v1',test_date:'2026-10-24',target_count:20,max_points:52,items:Array.from({length:23},(_,n)=>({word_id:'word-'+n,item_id:'item-'+n,level:n<15?'G':n<20?'M':'E',prompt:'p'+n,kind:n<15?'de-en':n<20?'meaning':'sentence',max_points:2}))});
  sent.push({url});return response({saved:true,points:0,max_points:52,feedback:[]});
 },'',[task]);
 c.document.getElementById=id=>id==='ans'?{value:'x'}:null;c.alert=()=>{};
 await authenticate(c);await vm.runInContext("startAssessment('u4-test-1')",c);
 vm.runInContext("VocabTest.part('E')",c);assert.equal(vm.runInContext('i',c),0);
 let html=c.document.querySelector().innerHTML;assert.doesNotMatch(html,/Test abgeben/);assert.match(html,/Das kann ich noch nicht/);
 vm.runInContext("VocabTest.finish()",c);assert.equal(sent.length,0);
 vm.runInContext("VocabTest.answer(true)",c);assert.equal(vm.runInContext('VocabTest.answers[0].given',c),'');assert.equal(vm.runInContext('i',c),1);
 vm.runInContext("VocabTest.part('G')",c);assert.equal(vm.runInContext('i',c),0);
 vm.runInContext("for(let n=0;n<15;n++)VocabTest.answer(true)",c);assert.equal(vm.runInContext('i',c),15);
 html=c.document.querySelector().innerHTML;assert.match(html,/nicht übersetzen/);assert.doesNotMatch(html,/Test abgeben/);
});
test('home has one introduction and clear practice, tests and history navigation',()=>{
 const c=setup(async()=>response({}));const html=c.document.querySelector().innerHTML;
 assert.ok(html.includes('home-actions'));assert.equal((html.match(/Zum Testbereich/g)||[]).length,1);assert.ok(html.includes('Meine Tests'));assert.ok(!html.includes('G / M / E ermitteln'));
});

test('common test introduction removes self-selection and explains the 15/5/3 structure',async()=>{
 const task={...catalog[0],differentiated:true,common_test:true,sample_size:20,question_count:23,kind:'vocabulary'};
 const c=setup(async()=>response({ok:true,first_name:'Alex'}),'',[task]);await authenticate(c);await vm.runInContext("assessmentOptions('u4-test-1')",c);
 const html=c.document.querySelector().innerHTML;assert.ok(!html.includes('ep-test-level'));assert.ok(!html.includes('Bitte wählen'));
 assert.match(html,/15 Wörter/);assert.match(html,/5 Wörter/);assert.match(html,/3 Sätze/);assert.match(html,/30 Punkte/);assert.doesNotMatch(html,/Kompetenz im Raster|Niveau wird erst|Freigabe gilt nur|Wortschatz-Teilnachweis/);
});

test('the evaluation button opens the stored answers and renders feedback safely',()=>{
 const c=setup(async()=>response({}));const target={hidden:true,innerHTML:''},button={textContent:'',setAttribute(k,v){this[k]=v}};c.document.getElementById=id=>id==='ep-vocab-marking'?target:null;c.testButton=button;
 vm.runInContext('VocabTest.toggleFeedback(testButton)',c);assert.equal(target.hidden,false);assert.equal(button['aria-expanded'],'true');assert.equal(button.textContent,'Auswertung schließen');
 vm.runInContext('VocabTest.toggleFeedback(testButton)',c);assert.equal(target.hidden,true);
 const html=vm.runInContext(`VocabTest.feedbackMarkup({feedback:[{prompt:'<script>',given:'the bus stop',example:'bus stop',kind:'correct',points:1,max_points:1}]})`,c);assert.match(html,/the bus stop/);assert.match(html,/Richtig/);assert.ok(!html.includes('<script>'));
});
test('saved tests and their answers can be read outside the new-test window',async()=>{
 const id='11111111-1111-4111-8111-111111111111';const calls=[];const c=setup(async(url,init)=>{if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});calls.push(url);const p=JSON.parse(init.body);return response(p.p_result_id?{ok:true,result:{id,title:'Test 1',points:15,max_points:26,feedback:[{prompt:'Bushaltestelle',given:'bus stop',example:'bus stop',kind:'correct',points:1,max_points:1}]}}:{ok:true,results:[{id,title:'Test 1',submitted_at:'2026-10-24T07:00:00Z',points:15,max_points:26}],next_before:null})});await authenticate(c);const fetch=c.fetch;c.fetch=(url,init)=>url.endsWith('test_window')||url.endsWith('access_window')?Promise.resolve(response({open:false})):fetch(url,init);
 await vm.runInContext('TestHistory.open()',c);assert.match(c.document.querySelector().innerHTML,/15\/26/);assert.equal(c.location.hash,'#test-history');await vm.runInContext(`TestHistory.detail('${id}')`,c);assert.match(c.document.querySelector().innerHTML,/bus stop/);assert.ok(calls.every(u=>u.endsWith('my_results')));c.link.reset();assert.equal(vm.runInContext('TestHistory.rows.length',c),0);assert.doesNotMatch(c.document.querySelector().innerHTML,/bus stop/);
});
test('a late history response cannot reveal a previous pupil after sign-out',async()=>{
 let resolve;const c=setup(async()=>response({ok:true,first_name:'Alex'}));await authenticate(c);c.fetch=()=>new Promise(r=>resolve=r);const pending=vm.runInContext('TestHistory.open()',c);c.link.reset();resolve(response({ok:true,results:[{title:'Private old result'}]}));await pending;assert.doesNotMatch(c.document.querySelector().innerHTML,/Private old result/);
});

test('interruption deductions and points are submitted together, retries use the same count',async()=>{
 const calls=[];let online=false;const c=setup(async(url,init)=>{const body=JSON.parse(init.body);if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});calls.push({url,body});if(!online)throw new TypeError('offline');return response({saved:true,points:7,max_points:23,interruptions:{count:2,policy:'first_warning_then_one',deduction:1,points_before:8}})});await authenticate(c);vm.runInContext('TestFocus.snapshot=()=>({count:2})',c);c.link.beginTest('vocab:lwl-u4-test-1','Test');c.link.finishTest(8,23);await tick();await tick();assert.equal(c.link.pending.length,1);online=true;await c.link.flush();assert.equal(c.link.pending.length,0);assert.equal(c.link.attempt.status,'saved');assert.equal(calls.length,2);assert.ok(calls.every(x=>x.url.endsWith('submit_result_v4')));assert.equal(calls[0].body.p_points,8);assert.equal(calls[0].body.p_interruptions,2);assert.equal(calls[1].body.p_interruptions,2);assert.equal(c.link.attempt.outcome.points,7);
});
test('the child sees one free warning followed by one point per further switch',()=>{
 const c=setup(async()=>response({}));c.data={points:13,max_points:26,interruptions:{count:3,policy:'first_warning_then_one',deduction:2,points_before:15}};const html=vm.runInContext('VocabTest.summaryMarkup(data)',c);assert.match(html,/3 Seitenwechsel/);assert.match(html,/1. Wechsel: Warnung/);assert.match(html,/2 Punkte Abzug/);assert.match(html,/13\/26/);
});

test('wrong short code/symbol does not reveal a name or activate tests',async()=>{
 const c=setup(async()=>response({ok:false,message:'Code oder Symbol stimmt nicht.'}));c.link.enterCode();await c.link.signIn('4837','panda');assert.equal(c.link.state,'access');assert.equal(c.link.active,false);assert.equal(c.link.name,'');assert.equal(c.link.token,null);assert.equal(c.link.beginTest('vocab:lwl-u4-test-1','Test'),false);
});
test('a code-and-symbol response after reset cannot sign in the next child',async()=>{
 let resolve;const c=setup(()=>new Promise(r=>resolve=r));c.link.enterCode();const p=c.link.signIn('4837','fox');c.link.reset();resolve(response({ok:true,first_name:'Alex',token:code,pin:'123456'}));await p;assert.equal(c.link.state,'guest');assert.equal(c.link.name,'');assert.equal(c.link.active,false);
});
test('reload asks for the symbol again and restores pending results only for the matching pupil',async()=>{
 const c=setup(async()=>response({ok:true,first_name:'Alex',token:code,pin:'123456'}));c.sessionStorage.setItem(c.link.storageKey,JSON.stringify({token:code,shortCode:'4837',last:Date.now(),pending:[{p_token:code,p_task_key:'vocab:lwl-u4-test-1',p_attempt_id:'own'},{p_token:'b'.repeat(64),p_task_key:'vocab:lwl-u4-test-1',p_attempt_id:'foreign'}]}));await c.link.boot();assert.equal(c.link.state,'access');assert.equal(c.link.entryCode,'');assert.equal(c.link.selectedSymbol,'');await c.link.signIn('4837','fox');assert.equal(c.link.pending.length,1);assert.equal(c.link.pending[0].p_attempt_id,'own');c.link.reset();assert.equal(c.link.entryCode,'');assert.equal(c.link.selectedSymbol,'');
});

test('a direct LWL exercise link survives initial page load and remains open without a login',async()=>{const c=setup(async()=>response({}),'#lwl5-2d-wb71-11');assert.equal(vm.runInContext('LwlGuide.exercise',c),'wb71-11');assert.match(c.document.querySelector().innerHTML,/WB S. 71/);await c.link.boot();assert.equal(vm.runInContext('LwlGuide.exercise',c),'wb71-11');assert.equal(c.link.active,false);assert.equal(vm.runInContext('mode',c),null);});

test('Simple Present gives four varied rounds of fifteen familiar sentences without hints',()=>{
  const c=setup(async()=>response({ok:true}));
  for(const name of ['grammar.js','grammar-rounds.js','grammar-curriculum.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),c);
  const pool=vm.runInContext('GRAMMAR.simple_present.tasks.map(t=>t.q)',c);
  assert.equal(pool.length,60);
  assert.equal(new Set(pool).size,60);
  assert.ok(pool.every(q=>q.length<90));
  assert.ok(pool.every(q=>!/librarian|helmet|timetable|pancakes|neighbours|postcard|rainbow/i.test(q)));
  vm.runInContext("openGrammar('simple_present')",c);
  assert.match(c.document.querySelector().innerHTML,/15 questions/);
  const rounds=[];
  for(let n=0;n<4;n++){
    vm.runInContext('startGrammar()',c);
    const round=JSON.parse(c.localStorage.getItem('practice-previous-grammar-simple_present'));
    assert.equal(round.length,15);
    assert.match(c.document.querySelector().innerHTML,/1 \/ 15/);
    rounds.push(...round);
  }
  assert.equal(new Set(rounds).size,60);
  assert.doesNotMatch(c.document.querySelector().innerHTML,/Hint:/);
  vm.runInContext('startGrammar()',c);
  assert.equal(JSON.parse(c.localStorage.getItem('practice-previous-grammar-simple_present')).length,15);
});

test('all grammar areas have enough distinct examples for repeated 15-item rounds',()=>{
  const c=setup(async()=>response({ok:true}));
  for(const name of ['grammar.js','grammar-rounds.js','grammar-curriculum.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),c);
  const lengths=vm.runInContext('Object.entries(GRAMMAR).map(([key,g])=>[key,new Set(g.tasks.map(t=>t.q)).size])',c);
  for(const [key,n] of lengths)assert.ok(n>=30,`${key} has only ${n} different questions`);
  for(const [key] of lengths){
    vm.runInContext(`openGrammar('${key}');startGrammar()`,c);
    const first=JSON.parse(c.localStorage.getItem('practice-previous-grammar-'+key));
    vm.runInContext('startGrammar()',c);
    const second=JSON.parse(c.localStorage.getItem('practice-previous-grammar-'+key));
    assert.equal(first.length,15);assert.equal(second.length,15);
    assert.equal(first.filter(q=>second.includes(q)).length,0,`${key} repeated a question`);
  }
});

test('short vocabulary lists receive same-unit review words and a new round',()=>{
  const c=setup(async()=>response({ok:true}));
  c.VOCAB.u1.number=3;
  c.VOCAB['u1-review']={unit:1,number:2,title:'Review',words:Array.from({length:25},(_,n)=>['review'+n,'Wiederholung'+n])};
  vm.runInContext("openList('u1');start('de-en')",c);
  const first=vm.runInContext('deck.map(w=>w[0])',c);
  assert.equal(first.length,15);
  assert.ok(first.includes('word0'));
  vm.runInContext("start('de-en')",c);
  const second=vm.runInContext('deck.map(w=>w[0])',c);
  assert.equal(second.length,15);
  assert.equal(first.filter(word=>second.includes(word)).length,0);
});

test('each vocabulary practice mode uses fifteen fresh items in the next round',()=>{
  const c=setup(async()=>response({ok:true}));
  c.VOCAB.u1.number=3;
  c.VOCAB['u1-review']={unit:1,number:2,title:'Earlier words',words:Array.from({length:40},(_,n)=>['known'+n,'bekannt'+n])};
  vm.runInContext("openList('u1')",c);
  for(const mode of ['cards','de-en','en-de','choice','match']){
    vm.runInContext(`start('${mode}')`,c);
    const first=vm.runInContext('deck.map(w=>w.join("|"))',c);
    vm.runInContext(`start('${mode}')`,c);
    const second=vm.runInContext('deck.map(w=>w.join("|"))',c);
    assert.equal(first.length,15,mode);assert.equal(second.length,15,mode);
    assert.equal(first.filter(word=>second.includes(word)).length,0,mode);
  }
  vm.runInContext('startTest()',c);
  const first=vm.runInContext('deck.map(w=>w.join("|"))',c);
  vm.runInContext('startTest()',c);
  const second=vm.runInContext('deck.map(w=>w.join("|"))',c);
  assert.equal(first.length,15);assert.equal(first.filter(word=>second.includes(word)).length,0);
});

test('a completed guest grammar round offers to transfer its existing result',()=>{
  const c=setup(async()=>response({ok:true}));
  vm.runInContext(fs.readFileSync(path.join(root,'grammar.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'practice-journal.js'),'utf8'),c);
  vm.runInContext("openGrammar('simple_present');startGrammar();score=15;i=deck.length;finishGrammar()",c);
  assert.match(c.document.querySelector().innerHTML,/Ergebnis an KOMPASS übertragen/);
  vm.runInContext('PracticeJournal.open()',c);
  assert.match(c.document.querySelector().innerHTML,/Mit Code und Symbol anmelden/);
  assert.equal(JSON.parse(c.localStorage.getItem('ep-journal')).grammar[0].points,15);
});

test('confirming the test child on the practice summary sends the saved exercise',async()=>{
  const submissions=[];
  const c=setup(async(url,init)=>{
    if(url.endsWith('kompass_english_login'))return response({ok:true,first_name:'Testkind',token:code,pin:'123456'});
    if(url.endsWith('kompass_english_save_practice')){submissions.push(JSON.parse(init.body));return response({ok:true,saved:true})}
    return response({ok:true});
  });
  vm.runInContext(fs.readFileSync(path.join(root,'grammar.js'),'utf8'),c);
  vm.runInContext(fs.readFileSync(path.join(root,'practice-journal.js'),'utf8'),c);
  c.location.hash='#practice-summary';
  c.localStorage.setItem('ep-journal',JSON.stringify({id:'a23d4f90-1111-4111-8111-111111111111',grammar:[{title:'Simple Present',points:15,max:20}]}));
  await c.link.signIn('0967','octopus');c.link.confirm();await tick();await tick();
  assert.equal(submissions.length,1);
  assert.equal(submissions[0].p_report.grammar[0].points,15);
  assert.equal(submissions[0].p_token,code);
  assert.match(c.document.querySelector().innerHTML,/An KOMPASS übertragen|Übertragung bestätigt/);
});

test('grammar spelling tolerance does not excuse missing third-person s',()=>{const c=setup(async()=>response({}));assert.equal(vm.runInContext("AnswerCheck.sentence('play','plays').kind",c),'review');assert.equal(vm.runInContext("AnswerCheck.sentence('wathces','watches').kind",c),'spelling');assert.equal(vm.runInContext("AnswerCheck.grammar('WATCHES','watches')",c),true);});

test('competency marking matrix: spelling, inflection, meaning and case',()=>{const c=setup(async()=>response({}));for(const [given,target,word,sentence] of [['wathces','watches',0,4],['freind','friend',0,4],['play','plays',0,0],['left','right',0,0],['quiet','quite',0,0],['WATCHES','watches',2,4],['','watches',0,0]]){assert.equal(vm.runInContext('AnswerCheck.word('+JSON.stringify(given)+','+JSON.stringify(target)+').points',c),word,given+' vocabulary');assert.equal(vm.runInContext('AnswerCheck.sentence('+JSON.stringify(given)+','+JSON.stringify(target)+').points',c),sentence,given+' grammar');}});

 test('session cleanup preserves encrypted drafts and outbox but removes ordinary pupil data',()=>{const c=setup(async()=>response({}));const keys=['ep-outbox-v1:hash:id','ep-draft-v1:hash:task','ep-reading-draft-v1:hash:task'];for(const k of keys)c.localStorage.setItem(k,'encrypted-envelope');c.localStorage.setItem('ep-journal','private');c.localStorage.setItem('ep-game','private');vm.runInContext('clearPracticeData()',c);for(const k of keys)assert.equal(c.localStorage.getItem(k),'encrypted-envelope');assert.equal(c.localStorage.getItem('ep-journal'),null);assert.equal(c.localStorage.getItem('ep-game'),null);});
test('a result refused only by the closed old route is sent once more after the next sign-in',async()=>{
 let refuse=true;const sent=[];
 const c=setup(async(url,init)=>{if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});sent.push({url,body:JSON.parse(init.body)});return refuse?{ok:false,status:401,json:async()=>({code:'42501',message:'permission denied'})}:response({saved:true,points:7,max_points:23});});
 await authenticate(c);c.link.beginTest('vocab:lwl-u4-test-1','Test 1');c.link.finishTest(7,23);
 await tick();await tick();assert.equal(c.link.pending[0].rejected,true);assert.equal(c.link.pending[0].rejectedReason,'route');
 assert.ok(sent.every(s=>/submit_(?:vocab_v2|result_v4)$/.test(s.url)));assert.ok(sent.every(s=>s.body.p_interruptions===0));
 refuse=false;sent.length=0;c.link.reset();await authenticate(c);
 for(let n=0;n<20&&c.link.pending.length;n++)await tick();
 assert.equal(sent.length,1);assert.equal(sent[0].body.retriedAfterRouteFix,undefined);assert.equal(sent[0].body.rejectedReason,undefined);assert.equal(c.link.pending.length,0);
});
test('a result refused by the test itself is not sent again after the next sign-in',async()=>{
 let calls=0;
 const c=setup(async(url)=>{if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});calls++;return response({ok:false,window_closed:true,message:'Testzeit ist geschlossen.'});});
 await authenticate(c);c.link.windowInfo={test_date:'2026-10-23'};c.link.beginTest('vocab:lwl-u4-test-1','Test 1');c.link.finishTest(7,23);
 await tick();await tick();assert.equal(c.link.pending[0].rejectedReason,'test');assert.equal(calls,1);
 c.link.reset();await authenticate(c);await tick();await tick();
 assert.equal(calls,1);
});

test('reading and listening checks send the answers per question (v5); results without answers keep v4',async()=>{
 const calls=[];const c=setup(async(url,init)=>{const body=JSON.parse(init.body);if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});calls.push({url,body});return response({saved:true})});await authenticate(c);
 const fb=[{prompt:'Where is Tom?',given:'At school',example:'At school',kind:'correct',points:1},{prompt:'Why?',given:'',example:'He is ill',kind:'incorrect',points:0}];
 c.link.beginTest('assessment:lwl-u4-reading','Reading');c.link.finishTest(1,2,fb);await tick();await tick();await c.link.flush();
 assert.ok(calls[0].url.endsWith('submit_result_v5'));assert.deepEqual(calls[0].body.p_feedback,fb);assert.equal(calls[0].body.p_points,1);assert.equal(c.link.attempt.status,'saved');
 c.link.beginTest('assessment:lwl-u4-reading','Reading');c.link.finishTest(1,2);await tick();await tick();await c.link.flush();
 assert.ok(calls[1].url.endsWith('submit_result_v4'));assert.equal(calls[1].body.p_feedback,undefined);
});

test('background resend: a finished test arrives later without signing in, with the key of that one test',async()=>{
 const calls=[];let online=false;const ticket='a'.repeat(64);
 const c=setup(async(url,init)=>{const body=JSON.parse(init.body);if(url.endsWith('resolve_code_v2'))return response({ok:true,first_name:'Alex'});calls.push({url,body});
  if(url.endsWith('arm_ticket'))return response({ok:true,ticket,expires_at:new Date(Date.now()+864e5).toISOString()});
  if(!online)throw new TypeError('offline');return response({saved:true})});
 c.ticketFetch=true;await authenticate(c);
 c.link.beginTest('assessment:lwl-u4-reading','Reading');await tick();
 const id=c.link.attempt.id;assert.equal(JSON.parse(c.localStorage.getItem('ep-ticket-v1:'+id)).ticket,ticket,'key stored at test start');
 c.link.finishTest(1,2,[{prompt:'Q',given:'A',example:'A',kind:'correct',points:1},{prompt:'R',given:'',example:'B',kind:'incorrect',points:0}]);await tick();await tick();
 assert.equal(c.link.pending.length,1,'offline: result waits');
 const stored=JSON.parse(c.localStorage.getItem('ep-ticket-v1:'+id));assert.equal(stored.payload.p_points,1);assert.equal(stored.payload.p_token,undefined,'no code next to the answers');assert.equal(stored.payload.p_pin,undefined);
 // the child leaves; the next child signs out everything -> only the key and the locked copy stay
 vm.runInContext('clearPracticeData()',c);c.link.reset();assert.ok(c.localStorage.getItem('ep-ticket-v1:'+id),'key survives the session cleanup');
 online=true;await vm.runInContext('TicketBox.run()',c);
 const sent=calls.filter(x=>x.url.endsWith('submit_with_ticket'));assert.equal(sent.length,1);assert.equal(sent[0].body.p_ticket,ticket);assert.equal(sent[0].body.p_attempt_id,id);assert.equal(sent[0].body.p_payload.p_feedback.length,2);
 assert.equal(c.localStorage.getItem('ep-ticket-v1:'+id),null,'key removed after saving');
 assert.ok(!Object.keys(c.localStorage).some(k=>k.startsWith('ep-outbox-v1:')&&k.endsWith(':'+id)),'locked copy removed too');
});
test('background resend keeps a test refused for the day, drops one refused by the test itself',async()=>{
 const ticket='b'.repeat(64);const c=setup(async()=>response({}));
 const put=(id,extra)=>c.localStorage.setItem('ep-ticket-v1:'+id,JSON.stringify({ticket,expires_at:new Date(Date.now()+864e5).toISOString(),armed_at:Date.now(),payload:{p_attempt_id:id},...extra}));
 put('11111111-1111-4111-8111-111111111111');put('22222222-2222-4222-8222-222222222222');put('33333333-3333-4333-8333-333333333333',{expires_at:new Date(Date.now()-1000).toISOString()});
 c.fetch=async(url,init)=>{const b=JSON.parse(init.body);return response(b.p_attempt_id.startsWith('1')?{ok:false,window_closed:true}:{ok:false,practice_only:true})};
 await vm.runInContext('TicketBox.run()',c);
 assert.ok(c.localStorage.getItem('ep-ticket-v1:11111111-1111-4111-8111-111111111111'),'other day: kept for a recovery grant');
 assert.equal(c.localStorage.getItem('ep-ticket-v1:22222222-2222-4222-8222-222222222222'),null);
 assert.equal(c.localStorage.getItem('ep-ticket-v1:33333333-3333-4333-8333-333333333333'),null,'expired key removed');
});

test('stars are not counted again at every new login on the same iPad',async()=>{
 let server=100;
 const c=setup(async(url)=>url.endsWith('kompass_english_login')?response({ok:true,first_name:'Testkind',token:code,pin:'123456'}):response({ok:true}));
 const base=c.fetch;c.fetch=(url,init)=>url.endsWith('kompass_english_practice_progress')?Promise.resolve(response({ok:true,stars:server})):base(url,init);
 vm.runInContext(fs.readFileSync(path.join(root,'practice-journal.js'),'utf8'),c);
 const login=async()=>{await c.link.signIn('0967','octopus');c.link.confirm();await tick();};
 await login();assert.equal(vm.runInContext('game().stars',c),100);
 vm.runInContext('reward(30)',c);assert.equal(vm.runInContext('PracticeJournal.payload().stars',c),3);
 for(let n=0;n<3;n++){c.link.reset();assert.equal(vm.runInContext('PracticeJournal.payload().stars',c),3);await login();}
 assert.equal(vm.runInContext('game().stars',c),103);assert.equal(vm.runInContext('PracticeJournal.payload().stars',c),3);
 server=250;c.link.reset();await login();
 assert.equal(vm.runInContext('game().stars',c),253,'another pupil keeps only the unsent stars of this round');
});

test('an iPad with already inflated stars is set back to the KOMPASS total at login',async()=>{
 const c=setup(async(url)=>url.endsWith('kompass_english_login')?response({ok:true,first_name:'Testkind',token:code,pin:'123456'}):response({ok:true}));
 const base=c.fetch;c.fetch=(url,init)=>url.endsWith('kompass_english_practice_progress')?Promise.resolve(response({ok:true,stars:1382})):base(url,init);
 vm.runInContext(fs.readFileSync(path.join(root,'practice-journal.js'),'utf8'),c);
 c.localStorage.setItem('ep-game',JSON.stringify({stars:104028,streak:0,best:4,correct:9}));
 await c.link.signIn('0967','octopus');c.link.confirm();await tick();
 assert.equal(vm.runInContext('game().stars',c),1382);assert.equal(vm.runInContext('PracticeJournal.payload().stars',c),0);
});

test('stars earned before signing in are kept and sent once',async()=>{
 const c=setup(async(url)=>url.endsWith('kompass_english_login')?response({ok:true,first_name:'Testkind',token:code,pin:'123456'}):response({ok:true}));
 const base=c.fetch;c.fetch=(url,init)=>url.endsWith('kompass_english_practice_progress')?Promise.resolve(response({ok:true,stars:50})):base(url,init);
 vm.runInContext(fs.readFileSync(path.join(root,'practice-journal.js'),'utf8'),c);
 vm.runInContext('reward(30);reward(5)',c);assert.equal(vm.runInContext('PracticeJournal.payload().stars',c),4);
 await c.link.signIn('0967','octopus');c.link.confirm();await tick();
 assert.equal(vm.runInContext('game().stars',c),54);assert.equal(vm.runInContext('PracticeJournal.payload().stars',c),4);
});

test('levels keep growing with the stars and never end',()=>{
 const c=setup(async()=>response({}));
 const info=n=>vm.runInContext('levelInfo('+n+')',c);
 assert.equal(info(80).name,'English Hero');assert.equal(info(80).next.name,'Grammar Guardian');
 assert.equal(info(1382).number,10);assert.equal(info(2000).name,'English Master');
 assert.equal(info(2600).name,'English Legend 1');assert.equal(info(3200).name,'English Legend 2');
 let last=0;for(let n=0;n<20000;n+=37){const l=info(n);assert.ok(l.number>=last);assert.ok(l.next.at>n);last=l.number}
 c.localStorage.setItem('ep-game',JSON.stringify({stars:1600,streak:0,best:0,correct:0,base:0}));
 const bar=vm.runInContext('gameBadges()',c);
 assert.match(bar,/Level 11: <b>English Star<\/b>/);assert.match(bar,/Noch 400 Sterne bis Level 12: English Master/);
 assert.equal((bar.match(/🏅 [A-Z]/g)||[]).length,3,'only the three newest medals are listed');
});

test('directions map: every gap has its answer among the choices and routes stay on the streets',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'directions-map.js'),'utf8')+'\nglobalThis.tm=TownMap;',c);
 const tm=c.tm;assert.equal(tm.routes.length,6);
 for(const r of tm.routes){
  for(const g of r.parts.filter(p=>typeof p!=='string'))assert.ok(g.o.includes(g.a),r.id+': '+g.a);
  assert.ok(tm.place(r.from)&&tm.place(r.to),r.id);
  for(const [x,y] of r.path)assert.ok([90,250,410].includes(x)||[80,200,320].includes(y),r.id+' leaves the streets at '+x+','+y);
  assert.match(tm.text(r),/^(Go|Walk) /);
 }
});

test('grammar tap mode: every task offers exactly one right answer, word cards fit, broken items are repaired',()=>{
 const c={console,Math,localStorage:{getItem:()=>null,setItem(){}},document:{querySelector:()=>({}),getElementById:()=>null,querySelectorAll:()=>[],addEventListener(){}},location:{hash:''},addEventListener(){},setInterval(){}};c.window=c;vm.createContext(c);
 for(const f of ['data.js','grammar.js','grammar-rounds.js','grammar-curriculum.js','grammar-choice.js'])if(fs.existsSync(path.join(root,f)))vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);
 vm.runInContext('globalThis.G=GRAMMAR;globalThis.GC=GrammarChoice',c);
 const words=s=>s.replace(/\.$/,'').toLowerCase().split(/\s+/).sort().join(' ');
 let total=0;
 for(const [k,g] of Object.entries(c.G))for(const t of g.tasks){total++;
  assert.ok(!/\ba my\b/i.test(t.a),k+': '+t.a);
  if(c.GC.isOrder(t)){assert.equal(words(c.GC.chunks(t).join(' ')),words(t.a),t.q);continue}
  for(let r=0;r<3;r++){const o=c.GC.options(k,t),acc=(t.accept||[t.a]).map(x=>x.toLowerCase());
   assert.ok(o.length>=2,k+': '+t.q);assert.equal(o.filter(x=>acc.includes(x.toLowerCase())).length,1,k+': '+t.q+' '+JSON.stringify(o))}
 }
 assert.ok(total>500);
 const neg=c.G.simple_past_negative;if(neg)for(const t of neg.tasks)if(!c.GC.isOrder(t))assert.match(t.q,/___/,t.q);
});

test('picture quiz: every round has 4 different choices from one topic and the right answer among them',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'picture-quiz.js'),'utf8')+'\nglobalThis.pq=PictureQuiz;',c);
 const pq=c.pq,all=pq.all();assert.ok(all.length>=100);
 assert.equal(new Set(all.map(x=>x.en.toLowerCase())).size,all.length,'no word twice');
 assert.equal(new Set(all.map(x=>x.pic)).size,all.length,'no picture twice');
 for(const item of all){const o=pq.options(item);assert.equal(o.length,4,item.en);assert.equal(new Set(o.map(x=>x.en)).size,4);assert.ok(o.some(x=>x.en===item.en));assert.ok(o.every(x=>x.g===item.g))}
});

test('everyday English: every task has one right answer, distinct choices and speakable text',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'skills-pack.js'),'utf8')+'\nglobalThis.sp=SkillPack;globalThis.packs=SKILL_PACKS;',c);
 for(const key of Object.keys(c.packs))for(let round=0;round<(key==='numbers'?30:1);round++){
  const items=c.sp.items(key);assert.ok(items.length>=10,key);
  for(const it of items){
   assert.ok(it.say||it.q,key);assert.ok(it.o.length>=3,key+': '+(it.say||it.q));
   assert.equal(new Set(it.o).size,it.o.length,key+' duplicate choice: '+JSON.stringify(it.o));
   if(it.say)assert.ok(!it.say.includes("'"),'use ’ so the listen button works: '+it.say);
   assert.ok(it.o.every(x=>!/undefined|NaN|^0th/.test(x)),key+': '+JSON.stringify(it.o));
  }
 }
});

test('sentence builder: every grammar gap has one right answer and every sentence ends properly',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'writing-builder.js'),'utf8')+'\nglobalThis.wb=WRITING_BUILDS;',c);
 assert.ok(c.wb.length>=4);
 for(const b of c.wb){assert.ok(b.sentences.length>=5,b.id);let gram=0;
  for(const s of b.sentences){
   for(const p of s){assert.ok(typeof p==='string'||Array.isArray(p.c)||(p.g&&Array.isArray(p.o)),b.id+': '+JSON.stringify(p));
    if(p.g){gram++;assert.ok(!p.o.includes(p.g),b.id+': '+p.g);assert.equal(new Set(p.o).size,p.o.length)}
    if(p.c)assert.ok(p.c.length>=2)}
   const last=s[s.length-1];assert.ok(typeof last==='string'&&/[.?!]$/.test(last),b.id+' sentence must end with a full stop');
  }
  assert.ok(gram>=5,b.id+' needs at least 5 grammar gaps');
 }
});

test('vocabulary pictures: concrete words get a picture, words with brackets and articles too',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'vocab-pictures.js'),'utf8')+'\nglobalThis.vp=vocabPicture;',c);
 assert.equal(c.vp('the bridge'),'🌉');assert.equal(c.vp('bus stop'),'🚏');assert.equal(c.vp('shelf, shelves'),'📚');
 assert.equal(c.vp('because'),'');assert.equal(c.vp(''),'');
});

test('new Lernnachweise (17.12.2026) pass the page check and show their own area label',()=>{
 const tests=JSON.parse(fs.readFileSync(path.join(root,'tests/fixtures/lernnachweise-20261217.json'),'utf8'));
 assert.ok(tests.length>=20);
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8').split('\n').filter(l=>l.startsWith('function validAssessment')).join('\n')+';globalThis.va=validAssessment;',c);
 for(const t of tests){assert.ok(c.va(t),t.task_key);assert.ok(t.label,t.task_key);
  for(const q of t.questions){assert.equal(new Set(q.options).size,q.options.length,q.q)}}
 const keys=new Set(tests.map(t=>t.competency_id));assert.equal(keys.size,tests.length,'one test per competency');
});
test('listening lab: every task can be solved by listening and has one right answer',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'listening-lab.js'),'utf8')+';globalThis.LL=LISTENING_LAB;globalThis.Lab=ListeningLab;',c);
 for(const [key,pack] of Object.entries(c.LL)){
  assert.ok(pack.items.length>=15,key);
  for(const it of pack.items){
   assert.ok(it.say&&/[.?!]$/.test(it.say),key+': '+it.say);
   if(it.o){assert.equal(new Set(it.o).size,it.o.length,it.say);assert.ok(it.o.length>=3,it.say)}
   if(key==='gaps'){assert.equal(it.o[0],it.gap);assert.ok(new RegExp('\\b'+it.gap+'\\b').test(it.say),it.say);for(const w of it.o.slice(1))assert.ok(!new RegExp('\\b'+w+'\\b','i').test(it.say),it.say)}
   if(key==='truefalse')assert.equal(typeof it.t,'boolean');
   if(key==='order')assert.ok(c.Lab.words(it.say).length>=4,it.say);
  }
 }
 const tf=c.LL.truefalse.items;assert.ok(tf.filter(x=>x.t).length>=6&&tf.filter(x=>!x.t).length>=6,'mix of true and false');
});
test('reading puzzles: every sentence has one clear order and every story five steps',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'reading-puzzle.js'),'utf8')+';globalThis.RP=READING_PUZZLES;globalThis.Puzzle=ReadingPuzzle;',c);
 assert.ok(c.RP.build.items.length>=15&&c.RP.story.items.length>=6);
 for(const it of c.RP.build.items){assert.ok(it.de&&/[.?!]$/.test(it.en),it.en);const w=c.Puzzle.words(it.en);assert.ok(w.length>=4,it.en);assert.match(w[0],/^[A-Z]/,it.en);assert.equal(w.slice(1).filter(x=>/^[A-Z]/.test(x)&&!['I','Saturdays'].includes(x)).length,0,'only the first word starts with a capital: '+it.en)}
 for(const st of c.RP.story.items){assert.equal(st.s.length,5,st.title);assert.equal(new Set(st.s).size,5,st.title)}
});
test('Heute üben: short, medium and long rounds mix all areas and every task has exactly one right answer',()=>{
 const c=setup(async()=>response({}));
 for(const f of ['data.js','grammar.js','grammar-choice.js','listening-lab.js','skills-pack.js','reading-puzzle.js','vocab-pictures.js','icons.js','daily-mix.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8').replace(/^const (VOCAB|GRAMMAR)=/m,'var $1='),c);
 vm.runInContext('globalThis.DM=DailyMix;globalThis.ML=MIX_LENGTHS;',c);
 assert.deepEqual(Object.values(c.ML).map(l=>l.n),[6,12,24]);
 for(let r=0;r<40;r++){const items=c.DM.build(24);assert.equal(items.length,24);
  const areas=new Set(items.map(x=>x.area));for(const a of ['Wortschatz','Hören','Grammatik','Lesen','Sprachmittlung'])assert.ok(areas.has(a),a);
  for(const it of items){if(it.order){assert.ok(it.order.length>=3);continue}
   assert.ok(it.o.length>=2,JSON.stringify(it));assert.equal(new Set(it.o).size,it.o.length,JSON.stringify(it))}}
});
test('season corner: every day has a season, crosswords and word searches are consistent',()=>{
 const c=setup(async()=>response({}));
 vm.runInContext(fs.readFileSync(path.join(root,'season-corner.js'),'utf8')+';globalThis.SC=SeasonCorner;globalThis.SS=SEASONS;',c);
 const seen=new Set();for(let d=new Date(2027,0,1);d.getFullYear()===2027;d.setDate(d.getDate()+1)){const k=c.SC.current(new Date(d));assert.ok(c.SS[k],String(d));seen.add(k)}
 assert.deepEqual([...seen].sort(),['autumn','christmas','spring','summer','winter']);
 assert.equal(c.SC.current(new Date(2026,11,18)),'christmas');assert.equal(c.SC.current(new Date(2027,0,5)),'christmas');assert.equal(c.SC.current(new Date(2027,6,1)),'summer');
 for(const [k,s] of Object.entries(c.SS)){
  assert.ok(s.words.length>=14&&s.riddles.length>=5&&s.jokes.length>=4,k);
  for(const r of s.riddles){const names=[r.a,...r.o].map(x=>x[0]);assert.equal(new Set(names).size,names.length,r.q)}
  for(let t=0;t<15;t++){const cw=c.SC.buildCrossword(s.words);assert.ok(cw.placed.length>=6,k+' crossword '+cw.placed.length);assert.ok(cw.w<=12&&cw.h<=12);
   const cells={};for(const p of cw.placed)for(let i=0;i<p.w.length;i++){const key=(p.r+p.dr*i)+','+(p.c+p.dc*i);if(cells[key])assert.equal(cells[key],p.w[i]);cells[key]=p.w[i]}
   assert.equal(new Set(cw.placed.map(p=>p.w)).size,cw.placed.length)}
 }
});

const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const store=new Map(),ctx=vm.createContext({localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}});
for(const name of ['data.js','grammar.js','grammar-rounds.js','grammar-curriculum.js','extras.js'])vm.runInContext(read(name),ctx,{filename:name});
const app=read('app.js'),start=app.indexOf('function practiceRoundCount('),end=app.indexOf('function openGrammar(',start);
assert.ok(start>=0&&end>start);
vm.runInContext('let current=null,topicKey=null; const shuffle=a=>{const b=[...a];for(let n=b.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[b[n],b[j]]=[b[j],b[n]]}return b};function activeWords(){return topicKey?TOPICS[topicKey].words:VOCAB[current].words}\n'+app.slice(start,end),ctx);
test('every grammar bank provides 15 distinct items with maximum possible rotation',()=>{
const results=vm.runInContext(`Object.entries(GRAMMAR).map(([key,g])=>{const unique=new Set(g.tasks.map(t=>t.q)).size;let prev=[];const rounds=[];for(let n=0;n<5;n++){const round=practiceRound(g.tasks,grammarRoundCount(key),'test-'+key,t=>t.q).map(t=>t.q);rounds.push({length:round.length,distinct:new Set(round).size,overlap:round.filter(x=>prev.includes(x)).length});prev=round;}return {key,unique,rounds}})`,ctx);
for(const {key,unique,rounds} of results){assert.ok(unique>=15,key+' bank has '+unique);for(const [n,r] of rounds.entries()){assert.equal(r.length,15,key);assert.equal(r.distinct,15,key);if(n)assert.ok(r.overlap<=Math.max(0,30-unique),key+' repeats '+r.overlap);}}
});
test('every vocabulary list and topic provides 15 distinct items',()=>{
const results=vm.runInContext(`[...Object.keys(VOCAB).filter(k=>!VOCAB[k].assessmentOnly).map(k=>[k,false]),...Object.keys(TOPICS).map(k=>[k,true])].map(([k,topic])=>{current=k;topicKey=topic?k:null;const pool=practiceVocabularyPool();const round=practiceVocabularyRound('test-vocab-'+topic+'-'+k);return {k,pool:pool.length,n:round.length,unique:new Set(round.map(w=>w.join('|').toLowerCase())).size}})`,ctx);
for(const r of results){assert.ok(r.pool>=15,r.k);assert.equal(r.n,15,r.k);assert.equal(r.unique,15,r.k);}
});

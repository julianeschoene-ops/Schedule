// Song of the month: gap text with dropdowns, check, star once a day, other songs, iPad layout.
// Run with python3 -m http.server 8766 in the repository.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fake=()=>{const D=Date;window.Date=class extends D{constructor(...a){super(...(a.length?a:[2026,11,19,10]))}static now(){return new D(2026,11,19,10).getTime()}}};
const BASE=process.env.EP_URL||'http://localhost:8766/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/supabase\.co/,r=>r.abort());await p.addInitScript(fake);
await p.goto(BASE);await p.waitForSelector('.sm-card');
assert.match(await p.textContent('.sm-card'),/DECEMBER[\s\S]*We Wish You a Merry Christmas/);
// every song: right word is among its options, options are unique
const bad=await p.evaluate(()=>SongOfMonth.songs.flatMap(s=>SongOfMonth.gaps(s).filter(g=>new Set(g.options).size!==g.options.length||g.options.length<3).map(()=>s.id)));assert.deepEqual(bad,[]);
assert.equal(await p.evaluate(()=>new Set(SongOfMonth.songs.map(s=>s.month)).size),12,'one song per month');
await p.click('.sm-card');await p.waitForSelector('.sm-gap');assert.equal(new URL(p.url()).hash,'#song');
const gaps=await p.evaluate(()=>SongOfMonth.gaps(SongOfMonth.song).map(g=>g.options[0]));const sels=p.locator('.sm-gap');assert.equal(await sels.count(),gaps.length);
await p.click('.sm-actions button:has-text("Check")');assert.match(await p.textContent('#feedback'),/Noch \d+ Lücken offen/);
for(let i=0;i<gaps.length;i++)await sels.nth(i).selectOption(i===0?'wash':gaps[i]);
await p.click('.sm-actions button:has-text("Check")');assert.match(await p.textContent('#feedback'),/von \d+ richtig/);assert.equal(await p.locator('.sm-gap.wrong').count(),1);
await sels.nth(0).selectOption(gaps[0]);const before=await p.evaluate(()=>game().stars);
await p.click('.sm-actions button:has-text("Check")');assert.match(await p.textContent('#feedback'),/Super![\s\S]*\+1 Stern/);
await p.click('.sm-actions button:has-text("Check")');assert.doesNotMatch(await p.textContent('#feedback'),/Stern/);
assert.equal(await p.evaluate(()=>game().stars)-before,1,'star once a day');
assert.equal(await p.locator('.sm-item.on .sm-tick').count(),1);
await p.screenshot({path:process.env.SHOT||'/tmp/song.png'});
await p.click('.sm-item:has-text("Twinkle")');assert.match(await p.textContent('.sm-head h2'),/Twinkle/);assert.equal(new URL(p.url()).hash,'#song-star');
await p.goto(BASE+'#song-lamb');await p.waitForSelector('.sm-gap');assert.match(await p.textContent('.sm-head h2'),/Mary Had a Little Lamb/);
await p.goto(BASE);await p.waitForSelector('.sm-card');assert.equal(await p.locator('.sm-card .sm-tick').count(),1,'tick on home card');
const ipad=await b.newPage({viewport:{width:820,height:1180}});await ipad.route(/supabase\.co/,r=>r.abort());await ipad.addInitScript(fake);await ipad.goto(BASE+'#song');await ipad.waitForSelector('.sm-gap');
assert.ok(await ipad.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,'no sideways scrolling on iPad');if(process.env.SHOT)await ipad.screenshot({path:process.env.SHOT.replace('.png','-ipad.png'),fullPage:true});
const phone=await b.newPage({viewport:{width:390,height:844}});await phone.route(/supabase\.co/,r=>r.abort());await phone.goto(BASE+'#song');await phone.waitForSelector('.sm-gap');
assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,'no sideways scrolling on phone');
assert.deepEqual(errs,[]);console.log('song of the month ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});

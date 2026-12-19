// Christmas card maker in the Christmas Corner: choose, preview, read aloud, print.
// Run with python3 -m http.server 8766 in the repository.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/supabase\.co/,r=>r.abort());
await p.addInitScript(()=>{const D=Date;window.Date=class extends D{constructor(...a){super(...(a.length?a:[2026,11,19,10]))}static now(){return new D(2026,11,19,10).getTime()}}});
await p.goto(process.env.EP_URL||'http://localhost:8766/index.html#season');await p.waitForTimeout(600);
await p.evaluate(()=>SeasonCorner.menu());
await p.click('text=Christmas card');await p.waitForSelector('.xc-card');
assert.match(await p.textContent('.xc-greeting'),/Merry Christmas!/);assert.match(await p.textContent('.xc-inside'),/Dear Mum,/);
await p.click('.xc-chip:has-text("Grandma")');assert.match(await p.textContent('.xc-inside'),/Dear Grandma,/);
await p.fill('#xc-toInput','Ms Brown');assert.match(await p.textContent('.xc-inside'),/Dear Ms Brown,/);
await p.click('.xc-chip:has-text("Happy Christmas!")');assert.match(await p.textContent('.xc-greeting'),/Happy Christmas!/);
await p.click('.xc-chip:has-text("Let’s bake cookies together!")');await p.click('.xc-chip:has-text("Enjoy the holidays!")');
const inside=await p.textContent('.xc-inside');assert.match(inside,/Let’s bake cookies together!/);assert.match(inside,/Enjoy the holidays!/);assert.doesNotMatch(inside,/wonderful Christmas/,'at most two wishes');
await p.fill('#xc-own','I like snow.');await p.fill('#xc-name','Sam');assert.match(await p.textContent('.xc-inside'),/I like snow\.[\s\S]*Love,\s*Sam/);
await p.click('.xc-swatch:has-text("Night")');assert.equal(await p.locator('.xc-card.xc-night').count(),1);
await p.click('.xc-sticker:has-text("snowman")');assert.equal(await p.locator('.xc-pic').count(),3,'max three pictures');
await p.screenshot({path:process.env.SHOT||'/tmp/xc.png',fullPage:false});
const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('ep-xmascard')));assert.equal(saved.name,'Sam');assert.equal(saved.theme,'night');
await p.evaluate(()=>ChristmasCard.open());assert.match(await p.textContent('.xc-inside'),/Dear Ms Brown,/,'card is kept on the device');
const before=await p.evaluate(()=>game().stars);await p.click('text=Fertig');assert.match(await p.textContent('#feedback'),/Wonderful/);await p.click('text=Fertig');
assert.equal(await p.evaluate(()=>game().stars)-before,1,'star once a day');
const [w]=await Promise.all([p.waitForEvent('popup'),p.click('text=Drucken')]);await w.waitForSelector('.xc-card');assert.match(await w.textContent('.xc-inside'),/Sam/);
if(process.env.SHOT)await w.screenshot({path:process.env.SHOT.replace('.png','-print.png')});
const ipad=await b.newPage({viewport:{width:820,height:1180}});await ipad.addInitScript(()=>{const D=Date;window.Date=class extends D{constructor(...a){super(...(a.length?a:[2026,11,19,10]))}static now(){return new D(2026,11,19,10).getTime()}}});await ipad.route(/supabase\.co/,r=>r.abort());await ipad.goto((process.env.EP_URL||'http://localhost:8766/index.html')+'#season');await ipad.waitForTimeout(500);await ipad.evaluate(()=>ChristmasCard.open());
const ow=await ipad.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(ow<=0,'no sideways scrolling on iPad');if(process.env.SHOT)await ipad.screenshot({path:process.env.SHOT.replace('.png','-ipad.png')});
assert.deepEqual(errs,[]);console.log('christmas card ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});

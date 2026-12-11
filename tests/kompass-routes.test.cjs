// The pupil page calls these KOMPASS database routes without a login. KOMPASS checks after every
// database change that exactly these routes stay open for pupils (tests/db/teacher-save-smoke.sql
// in the kompass repository). On 5 Dec 2026 two routes were closed and test results were refused
// for five days. If this test fails, add the new route to that smoke test as well, then here.
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const root=path.join(__dirname,'..');
const checked=['kompass_english_access_window','kompass_english_login','kompass_english_my_results','kompass_english_practice_progress','kompass_english_quiz','kompass_english_resolve_code_v2','kompass_english_save_practice','kompass_english_start_common_vocab','kompass_english_start_skill_check','kompass_english_submit_result_v4','kompass_english_submit_result_v5','kompass_english_arm_ticket','kompass_english_submit_with_ticket','kompass_english_submit_vocab_v2','kompass_english_test_catalog','kompass_english_test_window'];
test('every database route of the pupil page is covered by the KOMPASS smoke test',()=>{
 const used=new Set();for(const f of fs.readdirSync(root).filter(f=>f.endsWith('.js')))for(const m of fs.readFileSync(path.join(root,f),'utf8').matchAll(/kompass_english_[a-z0-9_]+/g))used.add(m[0]);
 assert.deepEqual([...used].sort(),[...checked].sort());
});

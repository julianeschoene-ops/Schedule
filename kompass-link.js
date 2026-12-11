/* Personal, session-only connection. No child roster or teacher credentials. */
const PracticeLink = {
  url: 'https://gexhcpyzwzybrpuygqmf.supabase.co/rest/v1/rpc/',
  key: 'sb_publishable_U7Dp3SXHADswPjg4Vj7mzw_kG27owvK',
  storageKey: 'ep-kompass-session', idleMs: 15 * 60 * 1000,
  token: null, pin: null, waitingPending: [], candidate: null, name: '', active: false, last: 0,
  pending: [], attempt: null, state: 'guest', message: '', flushing: false, generation: 0,
  retiredPractice: false, entryCode:'',selectedSymbol:'',restoredPending:[],
  symbols:{fox:['🦊','Fuchs'],panda:['🐼','Panda'],frog:['🐸','Frosch'],lion:['🦁','Löwe'],penguin:['🐧','Pinguin'],turtle:['🐢','Schildkröte'],dolphin:['🐬','Delfin'],butterfly:['🦋','Schmetterling'],bee:['🐝','Biene'],owl:['🦉','Eule'],rabbit:['🐰','Hase'],cat:['🐱','Katze'],dog:['🐶','Hund'],koala:['🐨','Koala'],octopus:['🐙','Oktopus'],unicorn:['🦄','Einhorn']},
  initialCode: new URLSearchParams(location.hash.slice(1)).get('code'),
  capture() {
    if (this.initialCode !== null) history.replaceState(null, '', location.pathname + location.search);
  },
  escape(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  persist() {
    try {
      const code = this.token || this.candidate;
      if (!code) return sessionStorage.removeItem(this.storageKey);
      sessionStorage.setItem(this.storageKey, JSON.stringify({token:code,last:this.last,pending:this.token ? this.pending : this.waitingPending}));
    } catch (_) { /* Current tab still works if session storage is unavailable. */ }
  },
  async outboxKey(token,pin){
    const enc=new TextEncoder(), material=await crypto.subtle.importKey('raw',enc.encode(token+':'+pin),'PBKDF2',false,['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode('kompass-outbox-v1'),iterations:120000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  },
  async outboxPrefix(token){
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
    return 'ep-outbox-v1:'+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')+':';
  },
  async protectPending(payload,token,pin){
    const key=await this.outboxKey(token,pin),prefix=await this.outboxPrefix(token),iv=crypto.getRandomValues(new Uint8Array(12));
    const {p_token,...body}=payload;
    const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(body)));
    localStorage.setItem(prefix+payload.p_attempt_id,JSON.stringify({iv:Array.from(iv),data:Array.from(new Uint8Array(encrypted))}));
  },
  async recoverPending(token,pin){
    const key=await this.outboxKey(token,pin),prefix=await this.outboxPrefix(token),out=[];
    for(let i=0;i<localStorage.length;i++){
      const name=localStorage.key(i);if(!name?.startsWith(prefix))continue;
      const box=JSON.parse(localStorage.getItem(name));
      const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(box.iv)},key,new Uint8Array(box.data));
      const payload=JSON.parse(new TextDecoder().decode(raw));
      if(name!==prefix+payload.p_attempt_id)throw new Error('Ungültige Warteschlange');
      out.push({...payload,p_token:token});
    }
    return out;
  },
  async forgetPending(token,id){localStorage.removeItem(await this.outboxPrefix(token)+id);},
  async restoreOwnPending(token,pin,legacy){
    const recovered=await this.recoverPending(token,pin);
    const merged=new Map([...legacy,...recovered].filter(p=>p?.p_token===token).map(p=>[p.p_attempt_id,p]));
    for(const p of legacy.filter(p=>p?.p_token===token))await this.protectPending(p,token,pin);
    // Results refused only because an older page used a closed submission route (December 2026)
    // are sent once more after the next sign-in. A refusal by the test itself (closed window,
    // practice only) is not retried again.
    for(const p of merged.values()){
      if(p.rejected&&!p.retriedAfterRouteFix&&(p.rejectedReason==='route'||!p.rejectedReason)){
        delete p.rejected;p.retriedAfterRouteFix=true;await this.protectPending(p,token,pin);
      }
    }
    return [...merged.values()];
  },
  outboxWrites:new Map(),
  async queueFinished(payload){
    const token=this.token,pin=this.pin,generation=this.generation;
    this.pending.push(payload);
    this.persist();
    const write=this.protectPending(payload,token,pin);this.outboxWrites.set(payload.p_attempt_id,write);
    try{await write;}
    catch(e){if(generation===this.generation){this.message='Gerätesicherung fehlgeschlagen. Bitte Seite offen lassen und Lehrkraft informieren.';this.paint();}}
    finally{this.outboxWrites.delete(payload.p_attempt_id);}
    if(generation===this.generation)await this.flush();
  },
  async rpc(name, payload) {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12000);
    try {
      const r = await fetch(this.url + name, {method:'POST',cache:'no-store',referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json',apikey:this.key},body:JSON.stringify(payload),signal:controller.signal});
      const data = await r.json();
      if (!r.ok) {
        const e = new Error(data.message || 'Verbindung fehlgeschlagen.');
        e.status = r.status; e.code = data.code; throw e;
      }
      return data;
    } finally { clearTimeout(timer); }
  },
  reset() {
    if(typeof TestFocus!=='undefined')TestFocus.stop();
    if(typeof PracticeJournal!=='undefined')PracticeJournal.resetProgress();
    this.generation++; this.token = null; this.pin = null; this.waitingPending = []; this.candidate = null; this.name = ''; this.active = false;
    this.pending = []; this.attempt = null; this.windowInfo = null; this.state = 'guest'; this.message = ''; this.retiredPractice = false;this.entryCode='';this.selectedSymbol='';this.restoredPending=[];
    try { sessionStorage.removeItem(this.storageKey); } catch (_) {}
    if(typeof TestHistory!=='undefined')TestHistory.reset();
    if (typeof clearAssessmentAccess === 'function') clearAssessmentAccess();
    this.paint();
  },
  touch() {
    if (this.token && Date.now() - this.last > this.idleMs) {
      if (typeof autoEndSession === 'function') autoEndSession();
      else this.reset();
      return;
    }
    if (this.token) { this.last = Date.now(); this.persist(); }
  },
  async boot() {
    let stored=null;try{stored=JSON.parse(sessionStorage.getItem(this.storageKey)||'null')}catch(_){}
    const hadQR=this.initialCode!==null;this.initialCode=null;
    this.reset();
    if(hadQR&&typeof clearPracticeData==='function')clearPracticeData();
    if(stored?.token&&Date.now()-Number(stored.last)<this.idleMs){this.entryCode='';this.restoredPending=Array.isArray(stored.pending)?stored.pending:[];this.state='access';}
    else if(hadQR)this.state='access';
    this.paint();
  },
  loginExpanded:false,
  toggleLogin(){this.loginExpanded=!this.loginExpanded;this.paint()},
  chooseSymbol(key){if(!this.symbols[key])return;this.entryCode=document.getElementById('practice-short-code')?.value||this.entryCode;this.selectedSymbol=key;this.paint()},
  async signIn(codeValue,symbolValue){
    if(this.active||this.state==='checking')return;
    const shortCode=String(codeValue??document.getElementById('practice-short-code')?.value??this.entryCode).trim(),symbol=symbolValue??this.selectedSymbol;
    this.entryCode=shortCode;this.selectedSymbol=symbol;
    if(!/^[0-9]{4}$/.test(shortCode)||!this.symbols[symbol]){this.message='Gib deinen vierstelligen Code ein und wähle dein Symbol.';this.state='access';this.loginExpanded=true;this.paint();return}
    const generation=this.generation;this.state='checking';this.message='';this.paint();
    try{const data=await this.rpc('kompass_english_login',{p_code:shortCode,p_symbol:symbol});if(generation!==this.generation)return;
      if(!data.ok||!/^[a-f0-9]{64}$/.test(data.token||'')||!/^[0-9]{6}$/.test(data.pin||'')){this.state='access';this.loginExpanded=true;this.message=data.message||'Code oder Symbol stimmt nicht.';this.paint();return}
      this.token=data.token;this.pin=data.pin;this.name=data.first_name;this.last=Date.now();this.candidate=null;
      this.pending=await this.restoreOwnPending(data.token,data.pin,this.restoredPending.filter(p=>p?.p_token===data.token&&/^(?:vocab|assessment):lwl-/.test(p.p_task_key||'')));if(generation!==this.generation)return;this.restoredPending=[];this.selectedSymbol='';this.state='confirm';this.persist();this.paint();
    }catch(_){if(generation!==this.generation)return;this.state='access';this.loginExpanded=true;this.message='Anmelden klappt gerade nicht. Bitte prüfe die Verbindung und versuche es noch einmal.';this.paint()}
  },
  async connect(raw, pending = []) {
    let code = String(raw || '').trim();
    if (code.includes('#code=')) code = code.split('#code=')[1].split('&')[0];
    this.reset();
    if (!/^[a-f0-9]{64}$/.test(code)) {
      this.state = 'error'; this.message = 'Dieser QR-Code ist ungültig. Bitte deinen persönlichen QR-Code scannen.';
      return this.paint();
    }
    this.retiredPractice = Array.isArray(pending) && pending.some(p => p?.p_token === code && !/^(?:vocab|assessment):lwl-/.test(p.p_task_key || ''));
    this.candidate = code; this.state = 'pin'; this.last = Date.now();
    this.waitingPending = Array.isArray(pending) ? pending.filter(p => p?.p_token === code && /^(?:vocab|assessment):lwl-/.test(p.p_task_key || '')).slice(-30) : [];
    this.persist(); this.paint();
  },
  async login(pinValue) {
    const code = this.candidate;
    const pin = String(pinValue ?? document.getElementById('practice-pin')?.value ?? '').trim();
    if (!code || !/^[0-9]{6}$/.test(pin)) {
      this.message = 'Bitte deine sechsstellige PIN eingeben.'; this.paint(); return;
    }
    const generation = this.generation;
    this.state = 'checking'; this.message = ''; this.paint();
    try {
      const data = await this.rpc('kompass_english_resolve_code_v2', {p_token:code,p_pin:pin});
      if (generation !== this.generation) return;
      if (!data.ok) {
        this.state = 'pin'; this.message = data.message || 'QR-Code oder PIN ungültig.'; this.paint(); return;
      }
      this.token = code; this.pin = pin; this.name = data.first_name; this.last = Date.now();
      this.pending = await this.restoreOwnPending(code,pin,this.waitingPending||[]);if(generation!==this.generation)return; this.waitingPending = [];
      this.state = 'confirm'; this.persist(); this.paint();
    } catch (e) {
      if (generation !== this.generation) return;
      this.state = 'pin';
      this.message = 'Deine PIN konnte gerade nicht geprüft werden. Bitte die Verbindung prüfen und erneut versuchen.';
      this.paint();
    }
  },
  confirm() {
    if (this.state !== 'confirm' || !this.token) return;
    this.active = true; this.state = 'active'; this.last = Date.now(); this.persist();
    if(typeof PracticeJournal!=='undefined')PracticeJournal.loadProgress();
    this.paint(); this.flush();
    if(location.hash.startsWith('#live='))return LiveQuiz.joinPage(location.hash.slice(6));
    if(location.hash==='#practice-summary'&&typeof PracticeJournal!=='undefined'){PracticeJournal.render('Übungsstand wird übertragen …');void PracticeJournal.send();}
    else if(location.hash==='#test-history'&&typeof TestHistory!=='undefined')TestHistory.open();
    else if(location.hash.startsWith('#test-result-')&&typeof TestHistory!=='undefined')TestHistory.detail(location.hash.slice(13));
    else if (location.hash.startsWith('#assessment-') && typeof assessmentOptions === 'function') assessmentOptions(location.hash.slice(12));
    else if (location.hash === '#tests' && typeof assessments === 'function') assessments();
  },
  enterCode() {
    if(this.active&&!this.canEnd())return;
    if(location.hash!=='#practice-summary'&&typeof clearPracticeData==='function')clearPracticeData();this.reset();this.state='access';this.loginExpanded=true;this.paint();
  },
  markup() {
    const button = '<button class="btn secondary" onclick="PracticeLink.enterCode()">Mit Code anmelden</button>';
    if(this.state==='access')return this.loginExpanded ? `<div class="practice-link login-card"><form autocomplete="off" onsubmit="event.preventDefault();PracticeLink.signIn()"><label for="practice-short-code"><b>Dein Code</b></label><input id="practice-short-code" class="input short-code" type="password" inputmode="numeric" pattern="[0-9]{4}" minlength="4" maxlength="4" value="${this.escape(this.entryCode)}" autocomplete="new-password" autocorrect="off" autocapitalize="off" spellcheck="false" aria-describedby="practice-access-error"><fieldset class="symbol-picker"><legend>Dein Symbol</legend><div class="symbol-grid">${Object.entries(this.symbols).map(([key,[icon,label]])=>`<button type="button" class="symbol-choice ${this.selectedSymbol===key?'chosen':''}" aria-label="${label}" aria-pressed="${this.selectedSymbol===key}" onclick="PracticeLink.chooseSymbol('${key}')">${icon}</button>`).join('')}</div></fieldset><p id="practice-access-error" role="status">${this.escape(this.message)}</p><button class="btn" type="submit">Anmelden</button><button class="btn secondary" type="button" onclick="PracticeLink.toggleLogin()">Schließen</button></form></div>` : `<div class="practice-link" style="padding:8px 0"><button class="btn secondary" onclick="PracticeLink.toggleLogin()">Mit Code und Symbol anmelden</button></div>`;
    if (this.state === 'pin') return `<div class="practice-link"><form onsubmit="event.preventDefault();PracticeLink.login()"><label for="practice-pin"><b>Deine persönliche PIN</b></label><p>Gib die sechs Ziffern von deiner Zugangskarte ein.</p><input id="practice-pin" type="password" inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" autocomplete="off" aria-describedby="practice-pin-error" style="width:160px;font-size:1.2rem;padding:10px;border:1px solid #d4bfc3;border-radius:8px"><button class="btn" type="submit">Anmelden</button><p id="practice-pin-error" role="status">${this.escape(this.message)}</p></form><button class="btn secondary" onclick="PracticeLink.reset()">Ohne Anmeldung üben</button></div>`;
    if (this.state === 'checking') return '<div class="practice-link" role="status">Dein Übungscode wird geprüft …</div>';
    if (this.state === 'confirm') return `<div class="practice-link"><b>Hallo ${this.escape(this.name)}! Bist du das?</b><p></p><button class="btn" onclick="PracticeLink.confirm()">Ja, das bin ich</button> <button class="btn secondary" onclick="PracticeLink.reset()">Das bin ich nicht</button></div>`;
    if (this.active) return `<div class="practice-link" role="status"><b>Hallo ${this.escape(this.name)}!</b> ${this.retiredPractice ? '<p>Die vorherige ausstehende Runde war ein Selbstcheck und wurde deshalb nicht als Test übernommen.</p>' : ''}${this.message ? `<p>${this.escape(this.message)}</p>` : ''}${this.pending.length ? `<p>${this.pending.length} Ergebnis(se) warten auf Übertragung. <button class="btn secondary" onclick="PracticeLink.flush()">Erneut senden</button></p>` : ''}</div>`;
    if (this.state === 'error') return `<div class="practice-link" role="status">${this.escape(this.message)} ${this.candidate ? '<button class="btn secondary" onclick="PracticeLink.connect(PracticeLink.candidate)">Erneut prüfen</button>' : ''} ${button}</div>`;
    return `<div class="practice-link"><span>Du kannst sofort üben. Für Tests melde dich mit deinem Code und Symbol an.</span> ${button}</div>`;
  },
  paint() {
    const target = document.getElementById('practice-connection');
    if (target) target.innerHTML = this.markup();
    const status = document.getElementById('ep-result-status');
    if (status) status.innerHTML = this.resultMarkup();
    const outcome=this.attempt?.outcome;
    if(outcome&&this.attempt?.kind!=='vocab_lnw'){const percent=document.getElementById('ep-check-percent'),points=document.getElementById('ep-check-points');if(percent)percent.textContent=Math.round(outcome.points/outcome.max_points*100)+'%';if(points)points.textContent=outcome.points+'/'+outcome.max_points+' Punkte';}
    const deduction=document.getElementById('ep-interruption-deduction');if(deduction&&outcome&&typeof VocabTest!=='undefined')deduction.innerHTML=VocabTest.deductionMarkup(outcome);
    if(typeof VocabTest!=='undefined')VocabTest.paint();
  },
  async testWindow() {
    try {
      const generation=this.generation,personal=Boolean(this.active&&this.token&&this.pin),token=this.token;
      const info = await this.rpc(personal?'kompass_english_access_window':'kompass_english_test_window',personal?{p_token:this.token,p_pin:this.pin}:{});
      if(generation!==this.generation||personal!==Boolean(this.active&&this.token&&this.pin)||(personal&&token!==this.token))return null;
      this.windowInfo = info;
      if (typeof armTestGate === 'function') armTestGate(info);
      return info;
    } catch (_) { return null; }
  },
  async canStartTest() {
    const info = await this.testWindow();
    if (!info) { alert('Die Testzeit konnte nicht geprüft werden. Bitte die Verbindung prüfen. Üben geht weiterhin.'); return false; }
    if (!info.open) { alert(info.message || 'Der Testbereich ist geschlossen. Üben kannst du jederzeit.'); return false; }
    return true;
  },
  beginTest(taskKey, topic) {
    this.touch();
    if ((this.candidate||['access','checking','confirm'].includes(this.state)) && !this.active) {
      alert('Bitte zuerst oben mit Code und Symbol anmelden und deinen Namen bestätigen.'); return false;
    }
    if (!this.active && !confirm('Du übst ohne persönlichen Code. Dieser Test wird nicht an deine Lehrkraft übertragen. Trotzdem starten?')) return false;
    this.attempt = {id:crypto.randomUUID(),token:this.active ? this.token : null,taskKey,topic,testDate:this.windowInfo?.test_date,status:'started'};
    if(typeof TestFocus!=='undefined')TestFocus.start(this.attempt.id);
    return true;
  },
  finishTest(points, max, feedback) {
    const a = this.attempt;
    if (!a || a.status !== 'started') return;
    this.touch();
    if (this.attempt !== a) return;
    if (!a.token || !this.active || a.token !== this.token) { a.status = 'guest'; return; }
    a.status = 'pending';
    void this.queueFinished({p_token:a.token,p_attempt_id:a.id,p_task_key:a.taskKey,p_topic:a.topic,p_points:points,p_max_points:max,p_test_date:a.testDate,...(Array.isArray(feedback)&&feedback.length?{p_feedback:feedback}:{}),interruptions:typeof TestFocus!=='undefined'?TestFocus.snapshot():{count:0}});
    if(typeof TestFocus!=='undefined')TestFocus.stop();
    this.paint();
  },
  finishVocab(answers) {
    const a=this.attempt;if(!a||a.status!=='started')return;this.touch();if(this.attempt!==a||!this.active||a.token!==this.token)return;
    a.status='pending';
    void this.queueFinished({protocol:'vocab_lnw',p_token:a.token,p_attempt_id:a.id,p_task_key:a.taskKey,p_answers:answers,interruptions:typeof TestFocus!=='undefined'?TestFocus.snapshot():{count:0}});if(typeof TestFocus!=='undefined')TestFocus.stop();this.paint();
  },
  resultMarkup() {
    const a = this.attempt;
    if (!a || a.status === 'guest' || !a.token) return 'Ohne persönlichen Code: Dieses Ergebnis wurde nicht an KOMPASS übertragen.';
    if (a.status === 'saved') return '✓ Dein Ergebnis ist gespeichert.'+(a.needsReview?' Eine Antwort wird noch geprüft.':'');
    if (a.status === 'failed') return this.escape(this.message || 'Dieses Ergebnis konnte nicht gespeichert werden. Bitte deine Lehrkraft fragen.');
    return 'Dein Ergebnis wartet auf Übertragung. Bitte diese Seite offen lassen. <button class="btn secondary" onclick="PracticeLink.flush()">Erneut senden</button>';
  },
  async flush() {
    if (this.flushing || !this.active || !this.token) return;
    this.touch();
    if (!this.active) return;
    this.flushing = true;
    const generation = this.generation, token = this.token;
    try {
      for (const payload of [...this.pending]) {
        if (generation !== this.generation || !this.active || payload.p_token !== token) break;
        try {
          const write=this.outboxWrites.get(payload.p_attempt_id);if(write)await write.catch(()=>{});
          if(generation!==this.generation)break;
          if(payload.rejected)continue;
          const {interruptions,rejected,...submission}=payload;
          const hasInterruptions=interruptions?.count>0,interruptionCount=Math.max(0,Math.min(1000,Math.floor(Number(interruptions?.count)||0)));
          // Always the atomic routes: the older ones are closed for browsers (2026-12-05).
          const {retriedAfterRouteFix,rejectedReason,...fields}=submission;
          const r = payload.protocol==='vocab_lnw'?await this.rpc('kompass_english_submit_vocab_v2',{p_token:payload.p_token,p_pin:this.pin,p_attempt_id:payload.p_attempt_id,p_answers:payload.p_answers,p_interruptions:interruptionCount}):await (()=>{const {p_feedback,...plain}=fields;
            // Reading/listening with answers: v5 (2026-12-11). Without answers (older queued results): v4, still open.
            return Array.isArray(p_feedback)&&p_feedback.length?this.rpc('kompass_english_submit_result_v5',{...plain,p_pin:this.pin,p_interruptions:interruptionCount,p_feedback}):this.rpc('kompass_english_submit_result_v4',{...plain,p_pin:this.pin,p_interruptions:interruptionCount});})();
          if (generation !== this.generation) break;
          if (!r.saved) {
            if (r.window_closed || r.practice_only || r.update_required) {
              payload.rejected=true;payload.rejectedReason='test';await this.protectPending(payload,token,this.pin).catch(()=>{});

              if (this.attempt?.id === payload.p_attempt_id) { this.attempt.status = 'failed'; this.message = r.message; }
              this.persist(); this.paint(); continue;
            }
            if (this.attempt?.id === payload.p_attempt_id) this.attempt.status = 'failed';
            this.message = r.message || 'Speicherung nicht bestätigt.'; this.paint(); break;
          }

          if(payload.protocol==='vocab_lnw'&&typeof VocabTest!=='undefined'){try{await VocabTest.forgetDraft(token,payload.p_task_key,payload.p_attempt_id)}catch(e){console.warn('Draft cleanup pending')}}
          if(payload.protocol!=='vocab_lnw'&&typeof ReadingDraft!=='undefined'){try{await ReadingDraft.forget(token,payload.p_task_key,payload.p_attempt_id)}catch(e){console.warn('Reading draft cleanup pending')}}
          await this.forgetPending(token,payload.p_attempt_id);
          if(generation!==this.generation)break;
          this.pending = this.pending.filter(p => p.p_attempt_id !== payload.p_attempt_id);
          if (this.attempt?.id === payload.p_attempt_id){this.attempt.status = 'saved';if(r.needs_review!==undefined)this.attempt.needsReview=r.needs_review;if(payload.protocol==='vocab_lnw'||hasInterruptions)this.attempt.outcome=r;}
          this.persist(); this.paint();
        } catch (e) {
          if (generation !== this.generation) break;
          if (e.status >= 400 && e.status < 500) {
            const routeRefused=[401,403,404].includes(e.status) || e.code === 'PGRST202';
            this.message = routeRefused ? 'Diese Seitenversion kann nicht mehr übertragen. Bitte Seite neu laden und QR-Code / PIN erneut öffnen.' : (e.message || 'Ergebnis abgelehnt. Bitte deine Lehrkraft fragen.');
            if(this.attempt?.id === payload.p_attempt_id) this.attempt.status = 'failed';
            payload.rejected=true;payload.rejectedReason=routeRefused?'route':'other';await this.protectPending(payload,token,this.pin).catch(()=>{});
            if(generation!==this.generation)break;
            this.persist();
          }
          this.paint(); break;
        }
      }
    } finally { this.flushing = false; }
  },
  canEnd() {
    if(this.outboxWrites.size){this.message='Dein Ergebnis wird gerade gesichert. Bitte noch nicht abmelden.';this.paint();return false;}
    return !this.pending.length || confirm('Es warten noch Testergebnisse auf die Übertragung. Bitte möglichst erst übertragen. Bei erfolgreicher Gerätesicherung können sie nach deiner nächsten Anmeldung erneut gesendet werden. Trotzdem beenden?');
  }
};
PracticeLink.capture();
document.addEventListener('click', () => PracticeLink.touch(), {passive:true});
document.addEventListener('keydown', () => PracticeLink.touch(), {passive:true});
window.addEventListener('online', () => PracticeLink.flush());
setInterval(() => {
  if (PracticeLink.token && Date.now() - PracticeLink.last > PracticeLink.idleMs) {
    if (typeof autoEndSession === 'function') autoEndSession();
    else PracticeLink.reset();
  }
  else if(PracticeLink.active&&PracticeLink.pending.some(p=>!p.rejected))void PracticeLink.flush();
}, 30000);

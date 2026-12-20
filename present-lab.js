/* Simple present in stations (20.12.2026): the same kinds of tasks as the paper Lerntheke –
   A he/she/it + s · B don't/doesn't · C questions & short answers · D be, have got or do? ·
   E now or every day? · P find the mistake. Every round goes from ★ to ★★★, so every child
   tries every level. Help comes from the Regelkarte, not from a hint under the task. */
const PresentLab = (function () {
  const LV = { 1: '★ Basis', 2: '★★ Standard', 3: '★★★ Experte' };
  const RULES = {
    A: { title: 'Regelkarte 1 · he / she / it + s', html: `<p>he / she / it → Verb + <b class="pl-r">s</b>: Mia play<b class="pl-r">s</b>.</p><p>watch → watch<b class="pl-r">es</b> · tidy → tid<b class="pl-r">ies</b> · have → <b class="pl-r">has</b></p>` },
    B: { title: 'Regelkarte 2 · don’t / doesn’t', html: `<p>I / you / we / they → <b class="pl-r">don’t</b> · he / she / it → <b class="pl-r">doesn’t</b></p><p>Nach doesn’t kein s: Ben doesn’t <b>play</b>.</p>` },
    C: { title: 'Regelkarte 3 · Fragen', html: `<p><b class="pl-r">Do</b> you …? – Yes, I do. · <b class="pl-r">Does</b> she …? – Yes, she does.</p><p>Fragewort – do/does – Person – Verb: Where does Mia <b>live</b>?</p>` },
    D: { title: 'Regelkarte 4 · ohne do', html: `<p>be und have got brauchen <b>kein do</b>:</p><p><b class="pl-r">Is</b> she eleven? · <b class="pl-r">Has</b> she got a dog?</p>` },
    E: { title: 'Regelkarte 5 · jetzt oder immer?', html: `<p>Gerade jetzt → am / is / are + <b class="pl-r">-ing</b>: Look! Ben <b>is playing</b>.</p><p>Immer → simple present: Ben <b>plays</b> every day.</p>` },
    P: { title: 'Regelkarte 6 · Überblick', html: `<p>he/she/it → <b class="pl-r">-s</b> · be/have got → <b>kein do</b></p><p>Frage, Verneinung → <b class="pl-r">do/does</b> · gerade jetzt → <b class="pl-r">-ing</b></p>` }
  };
  const T = (lv, q, a, extra = {}) => ({ lv, q, a, ...extra });
  const O = (lv, q, a, options, extra = {}) => T(lv, q, a, { options, ...extra });
  const order = (lv, words, a) => T(lv, 'Put in order: ' + words.join(' / '), a);
  const spot = (q, wrong, fix, lv = 3) => T(lv, 'Correct the sentence: ' + q, fix, { kind: 'spot', wrong, text: q });
  const sForm = v => v === 'have' ? 'has' : /(s|sh|ch|x|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's';
  const wrongForms = v => { const r = sForm(v); return [r, ...[v + 's', v + 'es', v.replace(/y$/, 'ies')].filter(x => x !== r && x !== v + 'ys')].slice(0, 3) };

  const TOPICS = {
    simple_present: { station: 'A', title: 'Simple present · he / she / it + s', subtitle: 'Station A · Aussagen', intro: 'Bei he, she und it bekommt das Verb ein -s.', tasks: [
      O(1, 'Mia ___ in a small flat. (live / lives)', 'lives', ['live', 'lives'], { do: 'Wähle die richtige Form.' }),
      O(1, 'My parents ___ in a hospital. (work / works)', 'work', ['work', 'works'], { do: 'Wähle die richtige Form.' }),
      O(1, 'Ben ___ football every Monday. (play / plays)', 'plays', ['play', 'plays'], { do: 'Wähle die richtige Form.' }),
      O(1, 'I ___ to school by bus. (go / goes)', 'go', ['go', 'goes'], { do: 'Wähle die richtige Form.' }),
      O(1, 'The dog ___ in a big basket. (sleep / sleeps)', 'sleeps', ['sleep', 'sleeps'], { do: 'Wähle die richtige Form.' }),
      O(1, 'We ___ pizza on Fridays. (eat / eats)', 'eat', ['eat', 'eats'], { do: 'Wähle die richtige Form.' }),
      O(1, 'Lisa ___ TV after school. (watch / watches)', 'watches', ['watch', 'watches'], { do: 'Wähle die richtige Form.' }),
      O(1, 'Tom and Sam ___ comics. (read / reads)', 'read', ['read', 'reads'], { do: 'Wähle die richtige Form.' }),
      ...['watch', 'go', 'tidy', 'fly', 'wash', 'play', 'carry', 'do', 'have', 'fix', 'kiss', 'stay', 'cry', 'teach'].map(v =>
        O(2, `${v} → he / she / it ___`, sForm(v), wrongForms(v), { do: 'Welche he/she/it-Form ist richtig? -s, -es oder -ies?' })),
      order(3, ['Ben', 'always', 'gets up', 'at seven'], 'Ben always gets up at seven.'),
      order(3, ['Mia', 'never', 'goes', 'to school by bike'], 'Mia never goes to school by bike.'),
      order(3, ['My sister', 'often', 'plays', 'the piano'], 'My sister often plays the piano.'),
      order(3, ['Tom', 'usually', 'has', 'cereal for breakfast'], 'Tom usually has cereal for breakfast.'),
      order(3, ['Our teacher', 'sometimes', 'watches', 'a film with us'], 'Our teacher sometimes watches a film with us.'),
      order(3, ['Lisa', 'usually', 'does', 'her homework at four'], 'Lisa usually does her homework at four.'),
      order(3, ['The cat', 'always', 'hurries', 'to the kitchen'], 'The cat always hurries to the kitchen.'),
      order(3, ['My dad', 'never', 'tidies', 'his desk'], 'My dad never tidies his desk.')
    ] },
    present_negative: { station: 'B', title: 'Simple present · don’t / doesn’t', subtitle: 'Station B · Verneinung', intro: 'Verneinen mit don’t oder doesn’t + Grundform.', tasks: [
      ...[['Ben ___ like fish.', "doesn't"], ['I ___ eat meat.', "don't"], ['My friends ___ play tennis.', "don't"], ['Mia ___ go to school on Sundays.', "doesn't"],
        ['We ___ watch TV in the morning.', "don't"], ['The dog ___ like cats.', "doesn't"], ['You ___ live in London.', "don't"], ['My mum ___ drink coffee.', "doesn't"], ['Tom and Lisa ___ get up late.', "don't"]]
        .map(([q, a]) => O(1, q, a, ["don't", "doesn't"], { do: 'don’t oder doesn’t?', accept: [a, a === "don't" ? 'do not' : 'does not'] })),
      ...[['Mia plays tennis.', 'Mia', 'tennis', 'play'], ['Ben likes pizza.', 'Ben', 'pizza', 'like'], ['My dad works at home.', 'My dad', 'at home', 'work'],
        ['Lisa watches cartoons.', 'Lisa', 'cartoons', 'watch'], ['The baby cries at night.', 'The baby', 'at night', 'cry'], ['Sam goes swimming.', 'Sam', 'swimming', 'go'],
        ['Our teacher gives a lot of homework.', 'Our teacher', 'a lot of homework', 'give'], ['Emma has breakfast at school.', 'Emma', 'breakfast at school', 'have']]
        .map(([s, who, rest, v]) => O(2, `${s} → ${who} ___ ${rest}.`, `doesn't ${v}`, [`doesn't ${v}`, `doesn't ${sForm(v)}`, `don't ${v}`], { do: 'Verneine den Satz.', accept: [`doesn't ${v}`, `does not ${v}`] })),
      order(3, ['Tom', "doesn't", 'walk', 'to school'], "Tom doesn't walk to school."),
      order(3, ['I', "don't", 'like', 'spiders'], "I don't like spiders."),
      order(3, ['My brother', "doesn't", 'tidy', 'his room'], "My brother doesn't tidy his room."),
      order(3, ['We', "don't", 'have', 'English on Fridays'], "We don't have English on Fridays."),
      order(3, ['Mia', "doesn't", 'eat', 'meat'], "Mia doesn't eat meat."),
      order(3, ['The shop', "doesn't", 'open', 'on Sundays'], "The shop doesn't open on Sundays."),
      order(3, ['My grandparents', "don't", 'live', 'near us'], "My grandparents don't live near us.")
    ] },
    simple_present_questions: { station: 'C', title: 'Simple present · Fragen & Kurzantworten', subtitle: 'Station C · do / does', intro: 'Fragen mit do oder does, Kurzantworten und Fragewörter.', tasks: [
      ...[['___ you play an instrument?', 'Do'], ['___ Mia like pizza?', 'Does'], ['___ your parents drink coffee?', 'Do'], ['___ Ben walk to school?', 'Does'], ['___ the dog sleep in the kitchen?', 'Does'], ['___ we have maths today?', 'Do']]
        .map(([q, a]) => O(1, q, a, ['Do', 'Does'], { do: 'Do oder Does?' })),
      ...[['Does Ben like pizza? – Yes, ___', 'he does.', ['he does.', 'he is.', 'he do.']], ['Do you play football? – No, ___', "I don't.", ["I don't.", "I doesn't.", "I'm not."]],
        ['Does Lisa live in London? – No, ___', "she doesn't.", ["she doesn't.", "she don't.", "she isn't."]], ['Do Tom and Sam walk to school? – Yes, ___', 'they do.', ['they do.', 'they does.', 'they are.']]]
        .map(([q, a, o]) => O(1, q, a, o, { do: 'Wähle die richtige Kurzantwort.' })),
      order(2, ['Does', 'Mia', 'live', 'in Leeds?'], 'Does Mia live in Leeds?'),
      order(2, ['Do', 'you', 'get up', 'early?'], 'Do you get up early?'),
      order(2, ['Does', 'your dad', 'cook', 'dinner?'], 'Does your dad cook dinner?'),
      order(2, ['Do', 'your friends', 'play', 'football?'], 'Do your friends play football?'),
      order(2, ['Does', 'Ben', 'like', 'cats?'], 'Does Ben like cats?'),
      order(2, ['Do', 'they', 'go', 'to school by bus?'], 'Do they go to school by bus?'),
      ...[['Mia gets up *at seven*.', 'When does Mia get up?', ['When does Mia get up?', 'Where does Mia get up?', 'When do Mia get up?'], ['When does Mia get up?', 'What time does Mia get up?']],
        ['Ben lives *in Leeds*.', 'Where does Ben live?', ['Where does Ben live?', 'Where do Ben live?', 'Who does Ben live?']],
        ['Lisa eats *cheese* for breakfast.', 'What does Lisa eat for breakfast?', ['What does Lisa eat for breakfast?', 'What does Lisa eats for breakfast?', 'Who does Lisa eat for breakfast?']],
        ['*Mr Brown* teaches art.', 'Who teaches art?', ['Who teaches art?', 'Who does teach art?', 'What teaches art?']],
        ['Tom plays football *on Fridays*.', 'When does Tom play football?', ['When does Tom play football?', 'Where does Tom play football?', 'When does Tom plays football?']],
        ['My friends meet *in the park*.', 'Where do your friends meet?', ['Where do your friends meet?', 'Where does your friends meet?', 'When do your friends meet?'], ['Where do your friends meet?', 'Where do my friends meet?', 'Where do they meet?']],
        ['Sam goes to school *by bike*.', 'How does Sam go to school?', ['How does Sam go to school?', 'How do Sam go to school?', 'Where does Sam go to school?']]]
        .map(([q, a, o, acc]) => O(3, q, a, o, { do: 'Frag nach dem unterstrichenen Teil.', accept: acc || [a] }))
    ] },
    present_do_be: { station: 'D', title: 'be, have got oder do?', subtitle: 'Station D · Brauche ich do?', intro: 'Bei be und have got brauchst du kein do.', tasks: [
      ...[['___ Mia eleven? (Is / Does)', 'Is', ['Is', 'Does']], ['___ Ben got a dog? (Has / Does)', 'Has', ['Has', 'Does']], ['___ Lisa like cheese? (Is / Does)', 'Does', ['Is', 'Does']],
        ['___ Tom and Sam brothers? (Are / Do)', 'Are', ['Are', 'Do']], ['___ you got a pet? (Have / Do)', 'Have', ['Have', 'Do']], ['___ your sister play football? (Is / Does)', 'Does', ['Is', 'Does']],
        ['___ you like pizza? (Are / Do)', 'Do', ['Are', 'Do']], ['___ the cat got a box? (Has / Does)', 'Has', ['Has', 'Does']]]
        .map(([q, a, o]) => O(1, q, a, o, { do: 'Wähle das richtige Wort.' })),
      ...[['___ Mia a good singer?', 'Is'], ['___ your parents got a car?', 'Have'], ['___ Ben go to school by bus?', 'Does'], ['___ you twelve?', 'Are'],
        ['___ your friends like music?', 'Do'], ['___ Lisa got a sister?', 'Has'], ['___ the dog in the garden?', 'Is'], ['___ your teacher drink tea?', 'Does']]
        .map(([q, a]) => O(2, q, a, ['Do', 'Does', 'Is', 'Are', 'Has', 'Have'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3).concat(a), { do: 'Do, Does, Is, Are, Has oder Have?' })),
      O(3, 'Is Mia a detective? – Yes, ___', 'she is.', ['she is.', 'she does.', 'she has.'], { do: 'Wähle die richtige Kurzantwort.' }),
      O(3, 'Has Ben got a bike? – No, ___', "he hasn't.", ["he hasn't.", "he doesn't.", "he isn't."], { do: 'Wähle die richtige Kurzantwort.' }),
      O(3, 'Does Lisa play the guitar? – Yes, ___', 'she does.', ['she does.', 'she is.', 'she has.'], { do: 'Wähle die richtige Kurzantwort.' }),
      O(3, 'Are you hungry? – No, ___', "I'm not.", ["I'm not.", "I don't.", "I haven't."], { do: 'Wähle die richtige Kurzantwort.' }),
      O(3, 'Tom ___ got a sister. (nicht)', "hasn't", ["hasn't", "doesn't have", "isn't"], { do: 'Verneine richtig.', accept: ["hasn't", 'has not'] }),
      O(3, 'Mia ___ at home today. (nicht)', "isn't", ["isn't", "doesn't", "hasn't"], { do: 'Verneine richtig.', accept: ["isn't", 'is not'] }),
      O(3, 'My parents ___ got a garden. (nicht)', "haven't", ["haven't", "don't", "aren't"], { do: 'Verneine richtig.', accept: ["haven't", 'have not'] })
    ] },
    present_now: { station: 'E', title: 'Jetzt oder immer?', subtitle: 'Station E · simple present oder -ing', intro: 'Gerade jetzt: am / is / are + -ing. Immer: simple present.', tasks: [
      ...[['Look! Mia ___ . (dance)', 'is dancing', 'dances'], ['Listen! Ben ___ in the shower. (sing)', 'is singing', 'sings'], ['Mia ___ every Saturday. (dance)', 'dances', 'is dancing'],
        ['Be quiet! The baby ___ . (sleep)', 'is sleeping', 'sleeps'], ['Tom ___ football every Monday. (play)', 'plays', 'is playing'], ['Right now, Lisa ___ a book. (read)', 'is reading', 'reads'],
        ['My dad usually ___ the dishes. (wash)', 'washes', 'is washing'], ['Look! The dog ___ a ball. (carry)', 'is carrying', 'carries']]
        .map(([q, a, w]) => O(1, q, a, [a, w], { do: 'Gerade jetzt oder immer? Wähle die richtige Form.' })),
      ...[['At the moment, Sam ___ a letter. (write)', 'is writing', ['is writing', 'is writeing', 'writes']], ['Look! Emma ___ on the wall. (sit)', 'is sitting', ['is sitting', 'is siting', 'sits']],
        ['We ___ to music now. (listen)', 'are listening', ['are listening', 'is listening', 'listen']], ['I ___ my homework at the moment. (do)', 'am doing', ['am doing', 'is doing', 'do']],
        ['Paul often ___ photos of animals. (take)', 'takes', ['takes', 'is taking', 'take']], ['The children ___ in the park now. (play)', 'are playing', ['are playing', 'is playing', 'play']],
        ['Lisa never ___ in the kitchen. (sleep)', 'sleeps', ['sleeps', 'is sleeping', 'sleep']]]
        .map(([q, a, o]) => O(2, q, a, o, { do: 'Achte auf das Signalwort und die Schreibweise.' })),
      ...[['Ben usually ___ to school, but today he ___ . (walk / ride his bike)', 'walks – is riding his bike', ['walks – is riding his bike', 'is walking – rides his bike', 'walks – rides his bike']],
        ['Mia ___ every morning, but now she ___ . (sing / sleep)', 'sings – is sleeping', ['sings – is sleeping', 'is singing – sleeps', 'sing – is sleeping']],
        ['My dad ___ the newspaper every day. Now he ___ a story. (read / read)', 'reads – is reading', ['reads – is reading', 'is reading – reads', 'reads – reads']],
        ['On Saturdays Tom ___ football, but today he ___ his room. (play / tidy)', 'plays – is tidying', ['plays – is tidying', 'is playing – tidies', 'plays – is tiding']],
        ['Listen! Emma ___ the piano. She ___ every day. (play / practise)', 'is playing – practises', ['is playing – practises', 'plays – is practising', 'is playing – practise']],
        ['We usually ___ at home, but today we ___ at a café. (eat / eat)', 'eat – are eating', ['eat – are eating', 'are eating – eat', 'eats – is eating']]]
        .map(([q, a, o]) => O(3, q, a, o, { do: 'Zwei Lücken: erst immer, dann gerade jetzt – oder umgekehrt.' }))
    ] },
    present_mistakes: { station: 'P', title: 'Profi: Fehler finden', subtitle: 'Profi · alles gemischt', intro: 'In jedem Satz steckt ein Fehler. Tippe auf das falsche Wort.', tasks: [
      spot('Mia get up at seven every day.', 'get', 'Mia gets up at seven every day.', 2),
      spot('Ben don’t like the rain.', 'don’t', 'Ben doesn’t like the rain.', 2),
      spot('Does Lisa lives near the park?', 'lives', 'Does Lisa live near the park?', 2),
      spot('My brother watchs football on Saturdays.', 'watchs', 'My brother watches football on Saturdays.', 2),
      spot('Tom and Sam meets after school.', 'meets', 'Tom and Sam meet after school.', 2),
      spot('Do Mia have got a red bag?', 'Do', 'Has Mia got a red bag?', 3),
      spot('Look! The dog runs after a cat.', 'runs', 'Look! The dog is running after a cat.', 3),
      spot('The baby crys every night.', 'crys', 'The baby cries every night.', 2),
      spot('Does you like chocolate?', 'Does', 'Do you like chocolate?', 2),
      spot('Lisa doesn’t plays the piano.', 'plays', 'Lisa doesn’t play the piano.', 3),
      spot('Do Ben is eleven?', 'Do', 'Is Ben eleven?', 3),
      spot('My parents hasn’t got a car.', 'hasn’t', 'My parents haven’t got a car.', 3),
      spot('Where does Emma lives?', 'lives', 'Where does Emma live?', 3),
      spot('At the moment Paul reads a book.', 'reads', 'At the moment Paul is reading a book.', 3),
      spot('We doesn’t have English on Mondays.', 'doesn’t', 'We don’t have English on Mondays.', 2),
      spot('Sam always go to school by bus.', 'go', 'Sam always goes to school by bus.', 2)
    ] }
  };

  // Put the station topics into Unit 3 in station order, in place of the old generic simple present banks.
  const unit3 = Object.keys(GRAMMAR);
  const after = unit3.slice(unit3.indexOf('simple_present'));
  const kept = after.filter(k => !(k in TOPICS)).map(k => [k, GRAMMAR[k]]);
  for (const k of after) delete GRAMMAR[k];
  for (const [k, t] of Object.entries(TOPICS)) GRAMMAR[k] = { unit: 3, ...t, tasks: t.tasks.map(x => ({ ...x, q: x.q.replace(/’/g, "'"), a: x.a.replace(/’/g, "'"), ...(x.wrong ? { wrong: x.wrong.replace(/’/g, "'"), text: x.text.replace(/’/g, "'") } : {}) })) };
  for (const [k, g] of kept) GRAMMAR[k] = g;
  const ours = k => !!TOPICS[k];
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const marked = s => esc2(s).replace(/\*([^*]+)\*/g, '<u>$1</u>');
  const key = () => (typeof grammarKey !== 'undefined' ? grammarKey : null);

  // Topic page: no extra info, one short intro, the two ways to practise stay.
  // Round: 5 tasks per level, always ★ → ★★ → ★★★.
  const baseStart = startGrammar;
  startGrammar = function () {
    if (!ours(key())) return baseStart();
    i = 0; score = 0; answered = false;
    const tasks = GRAMMAR[key()].tasks, levels = [...new Set(tasks.map(t => t.lv))].sort();
    const want = Object.fromEntries(levels.map(lv => [lv, 0]));
    for (let n = 0, left = 15; left > 0 && n < 100; n++) { const lv = levels[n % levels.length]; if (want[lv] < tasks.filter(t => t.lv === lv).length) { want[lv]++; left-- } }
    deck = levels.flatMap(lv => practiceRound(tasks.filter(t => t.lv === lv), want[lv], 'grammar-' + key() + '-lv' + lv, t => t.q));
    renderGrammar();
  };

  const baseOptions = GrammarChoice.options.bind(GrammarChoice);
  GrammarChoice.options = function (k, t) {
    if (!t.options) return baseOptions(k, t);
    return [...new Set(t.options)].sort(() => Math.random() - .5);
  };
  const baseTake = GrammarChoice.take.bind(GrammarChoice);
  GrammarChoice.take = function (btn) {
    baseTake(btn);
    const line = document.getElementById('gc-line');
    if (line && /\?\.$/.test(line.textContent)) line.textContent = line.textContent.replace(/\?\.$/, '?');
  };

  // Find the mistake: tap the wrong word.
  const baseRender = GrammarChoice.render.bind(GrammarChoice);
  GrammarChoice.render = function () {
    const t = deck[i];
    if (!t || t.kind !== 'spot') return baseRender();
    const words = t.text.split(' ');
    app.innerHTML = nav(`<span>›</span><b>Grammar practice</b>`) + `<div class="practice"><div class="status"><span>${i + 1} / ${deck.length}</span><span>✓ ${score}</span></div><section class="question"><div class="small"></div><div class="prompt pl-spot">${words.map(w => `<button class="gc-option pl-word" data-w="${esc2(w)}" onclick="PresentLab.spot(this)">${esc2(w)}</button>`).join(' ')}</div><div id="feedback"></div><div class="controls"></div></section></div>`;
  };
  const clean = w => w.replace(/[.,?!]+$/, '');
  function spotCheck(btn) {
    const t = deck[i], ok = clean(btn.dataset.w) === clean(t.wrong);
    document.querySelectorAll('.pl-word').forEach(b => { b.disabled = true; if (clean(b.dataset.w) === clean(t.wrong)) b.classList.add(ok ? 'ok' : 'wrong') });
    if (!ok) btn.classList.add('wrong');
    if (ok) { score++; reward(10) } else miss();
    document.querySelector('#feedback').innerHTML = `<div class="answer${ok ? '' : ' no'}">${ok ? '✓ Richtig!' : 'Noch nicht. Der Fehler steckt woanders.'}</div><div class="small">So ist es richtig: <b>${esc2(t.a)}</b></div>`;
    document.querySelector('.controls').innerHTML = '<button class="btn" onclick="GrammarChoice.next()">Next</button>';
    decorate(true);
  }

  // One instruction per task, the level, and the Regelkarte as the help.
  function decorate(afterAnswer) {
    const k = key(), t = deck && deck[i];
    if (!ours(k) || !t) return;
    const g = GRAMMAR[k], rule = RULES[g.station];
    const choose = typeof GrammarChoice === 'undefined' || GrammarChoice.mode === 'choose';
    const isOrder = /^Put in order:/.test(t.q);
    const say = t.kind === 'spot' ? (choose ? 'Tippe auf das falsche Wort.' : 'Schreib den Satz richtig.')
      : isOrder ? (choose ? 'Tippe die Wörter in der richtigen Reihenfolge an.' : 'Schreib den Satz in der richtigen Reihenfolge.')
      : (choose ? t.do : (t.do || '').replace(/^Wähle (die|das) richtige (Form|Wort|Kurzantwort)\.?/, (m, art, n) => `Schreib ${art} richtige ${n}.`));
    const small = document.querySelector('.question > .small');
    if (small) small.innerHTML = `<span class="pl-level">${LV[t.lv]}</span> ${esc2(say || '')}`;
    const prompt = document.querySelector('.question > .prompt');
    if (prompt && t.kind !== 'spot') prompt.innerHTML = marked(choose && t.options ? t.q.replace(/\s*\([^)]*\/[^)]*\)\s*$/, '') : t.q.replace(/^Correct the sentence: /, ''));
    if (!choose && t.kind === 'spot' && prompt) prompt.textContent = t.text;
    const sec = document.querySelector('.question');
    if (sec && !sec.querySelector('.pl-help')) {
      sec.insertAdjacentHTML('beforeend', `<div class="pl-help"><button class="btn secondary" onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden">${afterAnswer ? 'Regelkarte ansehen' : 'Hilfe? Regelkarte ansehen'}</button><div class="pl-card" hidden><h3>${rule.title}</h3>${rule.html}</div></div>`);
    }
    const fb = document.querySelector('#feedback .small');
    if (fb) fb.innerHTML = fb.innerHTML.replace(/<b>Tipp:<\/b>[^<]*<br>/, '');
  }
  const baseRenderGrammar = renderGrammar;
  renderGrammar = function () { baseRenderGrammar(); decorate(false) };
  const baseResult = GrammarChoice.result.bind(GrammarChoice);
  GrammarChoice.result = function (ok, t) { baseResult(ok, t); decorate(true) };
  const baseCheck = checkGrammar;
  checkGrammar = function () { baseCheck(); decorate(answered) };

  const css = document.createElement('style');
  css.textContent = `.pl-level{display:inline-block;color:#8a5a00;font-weight:700;margin-right:6px}.pl-help{margin-top:14px}.pl-card{text-align:left;border:2px dashed #36856c;border-radius:14px;padding:14px 18px;margin-top:10px;background:#f6fbf8;line-height:1.5}.pl-card h3{margin:0 0 8px;font-size:1.05rem}.pl-table td{padding:2px 12px 2px 0}.pl-r{color:#b23a3a}.pl-spot{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;font-size:1.2rem}.pl-word{min-width:0;padding:10px 14px}`;
  document.head.appendChild(css);
  return { RULES, LV, ours, spot: spotCheck, TOPICS };
})();

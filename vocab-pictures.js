/* Pictures for vocabulary (17.12.2026): concrete words get a small picture in practice and tests,
   so pupils can connect word and meaning. Only clear, unambiguous pictures; other words show none. */
const VOCAB_PICTURES={
 town:'🏙️',museum:'🏛️',ship:'🚢',park:'🌳',street:'🛣️',market:'🛒',castle:'🏰',village:'🏘️',city:'🌆',church:'⛪',river:'🏞️',shop:'🏪','snack bar':'🌭','swimming pool':'🏊',supermarket:'🛒',clothes:'👕',sandwich:'🥪','baker’s':'🥐',theatre:'🎭',restaurant:'🍽️','skate park':'🛹',tourist:'📸',pond:'🦆','car park':'🅿️',crossing:'🚸',road:'🛣️','traffic light':'🚦','traffic lights':'🚦',bridge:'🌉',car:'🚗',tram:'🚋',bus:'🚌','underground train':'🚇',scooter:'🛴','on foot':'🚶',ferry:'⛴️',motorbike:'🏍️',helicopter:'🚁',taxi:'🚕',plane:'✈️',boat:'⛵','bus stop':'🚏',skateboard:'🛹',tunnel:'🚇',kangaroo:'🦘',zoo:'🦁',pizza:'🍕','police officer':'👮',police:'🚓','shopping centre':'🏬',toy:'🧸',ball:'⚽',goal:'🥅',lion:'🦁',café:'☕','sports centre':'🏟️',school:'🏫',uniform:'👔',teacher:'🧑‍🏫',science:'🔬',music:'🎵',boy:'👦',girl:'👧',book:'📖',pen:'🖊️',bag:'🎒',folder:'📁','exercise book':'📓',phone:'📱',pencil:'✏️','pair of scissors':'✂️',scissors:'✂️',ruler:'📏','pencil case':'👝',classroom:'🏫',playground:'🛝',cafeteria:'🍽️',toilet:'🚽',library:'📚',gym:'🤸',maths:'➗',art:'🎨',homework:'📝',experiment:'🧪',sport:'🏅',biology:'🌱',geography:'🌍',history:'📜',technology:'⚙️',drama:'🎭',cat:'🐱',film:'🎬',badminton:'🏸',football:'⚽','t-shirt':'👕',game:'🎲',bike:'🚲',family:'👨‍👩‍👧',house:'🏠',mum:'👩',sister:'👧',brother:'👦',bedroom:'🛏️',dad:'👨',flat:'🏢',grandpa:'👴',birthday:'🎂',hat:'🎩',party:'🎉',grandma:'👵',dog:'🐶',father:'👨',mother:'👩',hand:'✋',twin:'👯',baby:'👶',kitchen:'🍳',garden:'🏡','living room':'🛋️',bathroom:'🛁','dining room':'🍽️',table:'🪑',animal:'🐾',sofa:'🛋️',door:'🚪',shelf:'📚',bed:'🛏️',box:'📦',snack:'🍪',picture:'🖼️',photo:'📷',light:'💡',fridge:'🧊','vacuum cleaner':'🧹',cold:'🥶',happy:'😊',water:'💧',dance:'💃',dancing:'💃',eat:'🍽️',computer:'💻','watch tv':'📺',tv:'📺',video:'📹',pet:'🐹','take the dog for a walk':'🐕',walk:'🚶',
 breakfast:'🥣',lunch:'🥪',dinner:'🍝',apple:'🍎',banana:'🍌',bread:'🍞',cheese:'🧀',egg:'🥚',milk:'🥛',cake:'🍰','ice cream':'🍦',chocolate:'🍫',orange:'🍊',tomato:'🍅',carrot:'🥕',potato:'🥔',juice:'🧃',tea:'🍵',coffee:'☕',pancake:'🥞',pancakes:'🥞',chips:'🍟',
 morning:'🌅',evening:'🌇',night:'🌙',sun:'☀️',sunny:'☀️',rain:'🌧️',rainy:'🌧️',snow:'❄️',snowy:'❄️',cloud:'☁️',cloudy:'☁️',wind:'💨',windy:'🌬️',storm:'⛈️',rainbow:'🌈',hot:'🥵',warm:'🌤️',spring:'🌷',summer:'🏖️',autumn:'🍂',winter:'☃️',weather:'🌦️',umbrella:'☂️',
 christmas:'🎄',easter:'🐣',halloween:'🎃','bonfire night':'🎆',fireworks:'🎆',present:'🎁',card:'💌',candle:'🕯️',
 forest:'🌲',tree:'🌳',flower:'🌸',horse:'🐴',bow:'🏹',arrow:'🏹',king:'🤴',queen:'👸',money:'💰',gold:'🪙',
 friend:'🧑‍🤝‍🧑',guitar:'🎸',piano:'🎹',drums:'🥁',swimming:'🏊',reading:'📖',swim:'🏊',read:'📖',sleep:'😴',clock:'🕰️',
 beach:'🏖️',mountain:'⛰️',sea:'🌊',holiday:'🧳',camera:'📷',ticket:'🎫',map:'🗺️',train:'🚆',station:'🚉',hospital:'🏥',bank:'🏦',cinema:'🎬'
};
// added 17.12.2026: more clear pictures for the vocabulary lists
Object.assign(VOCAB_PICTURES,{buy:'🛍️',minute:'⏱️',germany:'🇩🇪',drive:'🚗',hole:'🕳️',scream:'😱',run:'🏃',call:'📞',write:'✍️',office:'🏢','sign language':'🤟','recording studio':'🎙️',parents:'👪',grandparents:'👵',cupboard:'🗄️',packet:'📦',clean:'🧽',instrument:'🎻','do sport':'🏃',keyboard:'🎹','go cycling':'🚴',repair:'🔧','go swimming':'🏊','take photos':'📸',chat:'💬',text:'📱',draw:'✏️',astronaut:'👩‍🚀',question:'❓','get up':'⏰','space station':'🛰️','get dressed':'👕',food:'🍲',chef:'👨‍🍳',cook:'🍳',earth:'🌍',hour:'🕐',running:'🏃',rubbish:'🗑️',tidy:'🧹',platform:'🚉','ticket office':'🎫',bird:'🐦',angry:'😠',win:'🏆',smell:'👃',fish:'🐟',tired:'😴',picnic:'🧺','ice skating':'⛸️','new year':'🎆',bake:'🧁',exam:'📝',nervous:'😬',bonfire:'🔥',concert:'🎤',cycle:'🚴',lemon:'🍋','maple syrup':'🍁',race:'🏁','pancake day':'🥞',laugh:'😂',wet:'💦',fairground:'🎡','roller coaster':'🎢',temperature:'🌡️',stormy:'⛈️',fog:'🌫️',foggy:'🌫️',mist:'🌫️',misty:'🌫️',ice:'🧊',icy:'🧊',tent:'⛺',man:'👨',woman:'👩',camp:'🏕️',sword:'🗡️',surprised:'😮'});
function vocabPicture(en){
 if(!en)return '';
 let w=String(en).toLowerCase().trim().replace(/\s*\(.*?\)\s*/g,' ').trim().replace(/^(a|an|the|to)\s+/,'').replace(/[.!?]$/,'');
 w=w.split(/[,;]/)[0].trim();
 if(VOCAB_PICTURES[w])return VOCAB_PICTURES[w];
 if(typeof PictureQuiz!=='undefined'){const hit=PictureQuiz.all().find(x=>x.en.toLowerCase()===w);if(hit)return hit.pic}
 return '';
}
// Adds the picture to the vocabulary prompt (practice and vocabulary tests). Called after every shell() render.
function vocabPictureForGerman(de){
 if(!de||typeof VOCAB==='undefined')return '';const key=String(de).trim().toLowerCase();
 for(const l of Object.values(VOCAB))for(const w of l.words||[])if(String(w[1]).trim().toLowerCase()===key){const p=vocabPicture(w[0]);if(p)return p}
 return '';
}
function decorateVocabPrompt(){
 try{
  const vocabMode=['cards','de-en','en-de','choice'].includes(mode)||(mode==='assessment'&&(!activeAssessment?.kind||activeAssessment.kind==='vocabulary')&&!activeAssessment?.questions);
  if(!vocabMode||typeof deck==='undefined'||!deck[i])return;
  const el=document.querySelector('.practice .prompt');if(!el||el.querySelector('.vocab-pic'))return;
  const it=deck[i],pic=Array.isArray(it)?vocabPicture(it[0]):vocabPictureForGerman(it.q||it.prompt||it.de);
  if(pic)el.insertAdjacentHTML('afterbegin',`<span class="vocab-pic" aria-hidden="true">${pic}</span>`);
 }catch(e){}
}

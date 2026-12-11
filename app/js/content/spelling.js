// Spelling: letters and sounds (Pre-K/K) through suffix rules, roots and schwa (grade 5).
// Targets follow docs/spelling.md (CCSS L.K.2 to L.5.2, Words Their Way stages).
// Word lines: "word | sentence with ___ | wrong1, wrong2, wrong3"
import { pick, sample, shuffle, buildChoices, choiceCount, gradeCode } from '../util.js';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
// Letters that look alike, used as tricky choices.
const LOOKALIKE = { b: 'dpq', d: 'bpq', p: 'qbd', q: 'pdb', m: 'nw', n: 'mu', u: 'nv', w: 'mv', E: 'FB', F: 'EP', M: 'NW', N: 'MZ', O: 'QC', Q: 'OG', C: 'GO', G: 'CQ' };
// Pictures with their word. First letter is the first sound (no silent or soft starts).
const PICS = [
  ['apple', '🍎'], ['ball', '⚽'], ['cat', '🐱'], ['dog', '🐶'], ['egg', '🥚'], ['fish', '🐟'], ['goat', '🐐'], ['hat', '🎩'],
  ['kite', '🪁'], ['lion', '🦁'], ['moon', '🌙'], ['nest', '🪺'], ['octopus', '🐙'], ['pig', '🐷'], ['rocket', '🚀'], ['sun', '☀️'],
  ['tree', '🌳'], ['umbrella', '☂️'], ['van', '🚐'], ['whale', '🐳'], ['yo-yo', '🪀'], ['zebra', '🦓'], ['bus', '🚌'], ['star', '⭐'],
  ['mouse', '🐭'], ['frog', '🐸'], ['duck', '🦆'], ['robot', '🤖'], ['planet', '🪐'], ['turtle', '🐢'],
];
// Letters that share a sound, so they are never offered as wrong answers for each other.
const SAME_SOUND = { c: 'ks', k: 'cq', s: 'cz', q: 'k', z: 's' };
const CVC = [
  ['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['bus', '🚌'], ['hat', '🎩'], ['pig', '🐷'], ['bed', '🛏️'], ['fox', '🦊'],
  ['bug', '🐛'], ['box', '📦'], ['map', '🗺️'], ['web', '🕸️'], ['van', '🚐'], ['jet', '✈️'], ['net', '🥅'], ['pen', '🖊️'],
  ['bat', '🦇'], ['hen', '🐔'], ['cup', '🥤'], ['rug', '🧶'],
];
const VOWELS = 'aeiou'.split('');
const SIGHT_K = [
  ['the', 'I see ___ moon.'], ['is', 'The sun ___ hot.'], ['can', 'I ___ jump.'], ['see', 'I ___ a star.'], ['we', '___ go up!'],
  ['my', 'This is ___ rocket.'], ['like', 'I ___ space.'], ['to', 'We go ___ the moon.'], ['go', 'Rockets ___ fast.'], ['and', 'a cat ___ a dog'],
  ['me', 'Look at ___!'], ['it', 'I see ___.'],
];
const SIGHT_SWAP = { the: ['teh', 'th', 'thu'], is: ['iz', 'si', 'es'], can: ['kan', 'cn', 'cna'], see: ['se', 'sea', 'cee'], we: ['wi', 'wee', 'ew'],
  my: ['mi', 'mie', 'ym'], like: ['lik', 'liek', 'lyk'], to: ['tu', 'ot', 'tow'], go: ['goh', 'og', 'gow'], and: ['an', 'adn', 'nad'], me: ['mi', 'mee', 'em'], it: ['et', 'ti', 'itt'] };

const W = {
  1: {
    1: ['sit|Please ___ down.|set, sitt, sut', 'hop|Frogs can ___.|hap, hopp, hup', 'wet|The rain made me ___.|wit, wat, whet', 'big|The planet is ___.|beg, bigg, bug', 'run|I like to ___.|ran, rnu, ron', 'mud|The pig is in the ___.|mad, mudd, mod', 'red|Mars looks ___.|rid, redd, rad', 'fun|Space camp is ___.|fan, fon, funn'],
    2: ['ship|The space ___ took off.|sip, shipp, chip', 'chin|He has a dot on his ___.|shin, cin, chen', 'thin|The paper is ___.|tin, fin, thinn', 'duck|A ___ can swim.|duk, duc, dukc', 'whip|We ___ the cream.|wip, whipp, hwip', 'fish|The ___ swims fast.|fich, fis, fesh', 'bath|I take a ___.|baf, bat, bathe', 'back|Lie on your ___.|bak, bac, backk'],
    3: ['stop|Red means ___.|sop, stopp, stap', 'frog|The ___ jumped.|fog, frogg, forg', 'hand|Raise your ___.|han, hnad, hend', 'best|You are the ___!|bst, bets, bes', 'swim|Fish ___ in the sea.|sim, swin, swimm', 'plan|We made a ___.|pan, plann, palm', 'drum|Bang the ___.|dum, jrum, drun', 'last|I came in ___.|lats, las, lasd'],
    4: ['cake|We ate ___ at the party.|cak, caek, kake', 'bike|I ride my ___.|bik, biek, byke', 'rope|Climb the ___.|rop, roap, rowp', 'cute|The puppy is ___.|cut, kute, cuet', 'game|Let\'s play a ___.|gam, gaim, gaem', 'home|The rocket flew ___.|hom, hoem, hoam', 'time|What ___ is it?|tim, tiem, tyme', 'lake|We swim in the ___.|lak, laek, laik'],
    5: ['ring|The bell will ___.|rign, rin, wring', 'sink|Wash your hands at the ___.|sinc, sik, sinck', 'jumped|The cow ___ over the moon.|jumpt, jumpd, jumpedd', 'playing|We are ___ outside.|plaing, playin, plaeing', 'they|___ went to the moon.|thay, thei, tey', 'was|It ___ a sunny day.|wuz, waz, wus', 'said|Mom ___ yes.|sed, siad, sayd', 'have|I ___ a pet.|hav, haev, hafe', 'what|___ is that light?|wat, whut, wht', 'could|I ___ see the stars.|cud, cood, coud'],
  },
  2: {
    1: ['rain|The ___ fell all day.|rane, rayn, ran', 'feet|I stand on my ___.|feat, fet, feete', 'boat|We sailed in a ___.|bote, bowt, boet', 'snow|The ___ is cold.|sno, snoe, snoa', 'light|Turn on the ___.|lite, ligt, lihgt', 'seat|Take a ___.|sete, seet, set', 'day|Have a nice ___.|dae, dai, dey', 'night|Stars shine at ___.|nite, nigt, niht'],
    2: ['car|Dad drove the ___.|cor, carr, kar', 'her|I gave ___ a hug.|hur, hir, herr', 'bird|A ___ sang.|burd, berd, brid', 'corn|We ate ___.|curn, cron, korn', 'hurt|My knee is ___.|hert, hirt, hrut', 'star|Make a wish on a ___.|stor, starr, stur', 'turn|Take a ___.|tern, tirn, trun', 'first|Who is ___ in line?|furst, ferst, frist'],
    3: ['coin|I found a ___.|coyn, cion, koin', 'toy|My favorite ___ is a rocket.|toi, toye, tooy', 'cloud|A ___ covered the sun.|clowd, clod, cluod', 'cow|The ___ says moo.|cou, caw, kow', 'moon|The ___ is bright.|mune, mon, moone', 'book|Read a ___.|buk, boke, bouk', 'city|We live in a big ___.|sity, citty, cyty', 'giant|A ___ planet is huge.|jiant, gient, giannt'],
    4: ['boxes|We packed three ___.|boxs, boxis, boxess', 'wishes|Make three ___.|wishs, wishis, whishes', 'helpful|She is very ___.|helpfull, helpfol, halpful', 'sunshine|I love the ___.|sunshin, sunnshine, sunsine', 'playground|We met at the ___.|playgrownd, plaground, playgroun', 'careless|Don\'t be ___.|carless, careles, carelass', 'slowly|The turtle moved ___.|slowely, sloly, slowley', 'darkest|Space is ___ far from stars.|darkist, darckest, darkst'],
    5: ['can\'t|I ___ wait!|cant\', ca\'nt, cann\'t', 'isn\'t|It ___ cold.|is\'nt, isnt\', isn,t', 'I\'m|___ an astronaut.|Im\', I\'am, Iam', 'because|I smiled ___ I won.|becuz, becawse, becuase', 'their|They packed ___ bags.|thier, ther, thair', 'many|How ___ stars?|meny, mani, manny', 'does|What ___ it say?|dose, duz, doese', 'would|I ___ like to fly.|wood, wuld, whould'],
  },
  3: {
    1: ['hopping|The bunny is ___.|hoping, hopeing, hopinng', 'sitting|I am ___ down.|siting, sittng, sittin', 'running|We were ___ fast.|runing, runnig, runnning', 'stopped|The rover ___.|stoped, stopt, stoppd', 'planned|We ___ a trip.|planed, plannd, planedd', 'swimming|Fish are ___.|swiming, swimmimg, swimeing', 'getting|It is ___ late.|geting, gettting, gettin', 'hugged|She ___ me.|huged, hugd, huggd'],
    2: ['hoping|I am ___ for snow.|hopping, hopeing, hopin', 'smiled|The astronaut ___.|smilled, smileed, smild', 'making|We are ___ a model.|makeing, makking, makin', 'riding|He is ___ a bike.|rideing, ridding, ridin', 'baked|Grandma ___ bread.|bakeed, backed, bakt', 'shining|The sun is ___.|shineing, shinning, shinin', 'saved|We ___ energy.|saveed, savd, savved', 'closing|The door is ___.|closeing, clossing, closin'],
    3: ['cries|The baby ___.|crys, cryes, criess', 'happiness|She felt ___.|happyness, happines, hapiness', 'tried|I ___ my best.|tryed, tride, triied', 'babies|The ___ slept.|babys, babyes, babbies', 'crying|Why is he ___?|criing, cryng, criying', 'funnier|This joke is ___.|funnyer, funier, funnyier', 'carried|We ___ the box.|carryed, caried, carrid', 'families|Many ___ came.|familys, familyes, famillies'],
    4: ['their|The kids packed ___ lunches.|there, they\'re, thier', 'there|Put it over ___.|their, they\'re, ther', 'they\'re|___ going to space.|their, there, theyre', 'two|I have ___ hands.|to, too, tow', 'too|I want to come ___.|to, two, tue', 'your|Is this ___ helmet?|you\'re, yor, yore', 'here|Come over ___.|hear, heer, hier', 'knew|I ___ the answer.|new, nue, knewe', 'right|Turn ___ at the moon.|write, rite, rihgt'],
    5: ['children|The ___ played.|childs, childrens, childern', 'mice|Two ___ ran by.|mouses, mices, mise', 'teeth|Brush your ___.|tooths, teeths, teath', 'leaves|The ___ fell.|leafs, leavs, leeves', 'unhappy|He felt ___.|unhapy, onhappy, unnhappy', 'rewrite|Please ___ it neatly.|rewrit, reright, rewirte', 'knives|Be careful with ___.|knifes, nives, knivs', 'geese|The ___ flew south.|gooses, geeses, gese'],
  },
  4: {
    1: ['table|Set the ___.|tabel, tabl, tabble', 'little|A ___ star twinkled.|littel, litle, lettle', 'tiger|The ___ has stripes.|tigar, tigger, tigre', 'rabbit|The ___ hopped away.|rabit, rabbitt, rabbet', 'puzzle|We did a ___.|puzzel, puzle, puzzl', 'candle|Light the ___.|candel, candal, candl', 'pilot|The ___ flew the jet.|pilat, pillot, pilut', 'button|Press the red ___.|buton, buttun, buttin'],
    2: ['knee|I scraped my ___.|nee, knea, kne', 'write|Please ___ your name.|rite, wright, writ', 'lamb|The ___ is soft.|lam, lamm, lambe', 'island|We sailed to an ___.|iland, islnd, ilond', 'gnat|A ___ buzzed by.|nat, gnatt, knat', 'climb|Let\'s ___ the hill.|clime, clim, climbe', 'knock|___ on the hatch.|nock, knok, knoc', 'wrist|My watch is on my ___.|rist, wrisst, wirst'],
    3: ['action|Lights, camera, ___!|akshun, acshun, actoin', 'vision|Owls have sharp ___.|vistion, vishun, vizion', 'station|The space ___ orbits Earth.|stashun, stasion, staytion', 'motion|The ___ of the planets is steady.|moshun, mosion, motoin', 'question|Ask a ___.|questoin, queschun, quesion', 'television|We watched ___.|televishun, televition, telavision', 'direction|Which ___ is north?|direcshun, diretion, derection', 'explosion|The ___ was loud.|exploshun, explotion, explosoin'],
    4: ['phone|Answer the ___.|fone, phon, phoan', 'graph|Draw a bar ___.|graf, graff, grahp', 'alphabet|Sing the ___.|alfabet, alphebet, alphabit', 'dolphin|A ___ jumped.|dolfin, dolphen, dolphine', 'transport|Trucks ___ food.|transpourt, tranport, transpart', 'inspect|___ the rocket.|inspeck, enspect, inspekt', 'construct|___ a tower.|constuct, konstruct, construkt', 'interrupt|Please don\'t ___.|interupt, interrup, intterupt'],
    5: ['wolves|The ___ howled.|wolfs, wolvs, wolfes', 'potatoes|We ate ___.|potatos, potatoze, pottatoes', 'pianos|The school has two ___.|pianoes, pianoz, piannos', 'halves|Cut it into ___.|halfs, halvs, haves', 'except|Everyone ___ me went.|accept, excep, exsept', 'accept|I ___ your gift.|except, acept, axcept', 'shelves|Books sit on ___.|shelfs, shelvs, shelfes', 'heroes|The firefighters are ___.|heros, heroez, herroes'],
  },
  5: {
    1: ['about|Tell me ___ Mars.|abowt, abut, uhbout', 'pencil|Sharpen your ___.|pencel, pensil, pencal', 'lemon|The ___ is sour.|lemmon, lemin, leman', 'circus|We went to the ___.|circis, sircus, circes', 'balloon|The ___ floated up.|baloon, ballon, bulloon', 'animal|Which ___ is fastest?|animle, aminal, anamal', 'travel|Astronauts ___ far.|travle, travil, travol', 'family|My ___ watched the launch.|famly, famaly, familly'],
    2: ['comfortable|The chair is ___.|comfortible, comftable, comfertable', 'visible|Mars is ___ tonight.|visable, visibel, vissible', 'possible|Anything is ___.|possable, posible, possibel', 'washable|The suit is ___.|washible, washabel, wasable', 'terrible|What a ___ storm.|terrable, terible, terribel', 'reliable|The rover is ___.|relyable, reliible, realiable', 'flexible|Rubber is ___.|flexable, flexibel, flexeble', 'enjoyable|The trip was ___.|enjoyible, enjoiable, enjoyabel'],
    3: ['important|This is ___.|importent, importint, impotant', 'different|Each planet is ___.|diffrent, differant, diferent', 'distance|The ___ to the moon is huge.|distence, distanse, distants', 'patience|Building takes ___.|patiance, pashence, patients', 'excellent|That was ___ work.|excellant, exellent, excelent', 'assistant|The lab ___ helped.|assistent, asistant, assisstant', 'confidence|She spoke with ___.|confidance, confedence, confidense', 'appearance|The comet made an ___.|appearence, apearance, appearanse'],
    4: ['telescope|Look through the ___.|telascope, teliscope, telescop', 'photograph|Take a ___.|fotograph, photagraph, photographe', 'thermometer|Read the ___.|thermomiter, thermometor, termometer', 'signal|Send a ___ to Earth.|signel, signle, sygnal', 'competition|We won the ___.|compitition, competetion, competision', 'audience|The ___ clapped.|audiance, adience, audeince', 'muscle|Exercise every ___.|mussle, muscel, musle', 'definition|Look up the ___.|defenition, definitoin, definishun'],
    5: ['necessary|Water is ___ for life.|neccessary, necessery, nessesary', 'separate|Keep them ___.|seperate, separite, seprate', 'believe|I ___ in you.|beleive, belive, beleeve', 'receive|Did you ___ my message?|recieve, receeve, resieve', 'beautiful|What a ___ view.|beutiful, beautifull, beatiful', 'February|My birthday is in ___.|Febuary, Febrary, Feburary', 'Wednesday|We launch on ___.|Wensday, Wednsday, Wedensday', 'environment|Protect the ___.|enviroment, envirnment, envirement'],
  },
};
const RULE = {
  1: { 1: 'Say the word slowly. What vowel sound do you hear in the middle?', 2: 'Two letters can make one sound: sh, ch, th, wh, and ck.', 3: 'Listen for both sounds at the start or end, like s-t in stop.', 4: 'A silent e at the end makes the vowel say its name.', 5: 'Some words you just have to remember. Picture the word in your head.' },
  2: { 1: 'Two vowels can team up: ai, ay, ee, ea, oa, ow, igh.', 2: 'An r after a vowel changes its sound: ar, er, ir, or, ur.', 3: 'Listen for oi/oy, ou/ow, and oo. A c or g before e, i, or y can sound soft.', 4: 'Add -es after s, x, sh, or ch. Keep both words in a compound word.', 5: 'An apostrophe takes the place of missing letters.' },
  3: { 1: 'Short word, short vowel, one last consonant? Double it before -ing or -ed.', 2: 'Drop the silent e before adding -ing or -ed.', 3: 'Consonant + y? Change y to i before a suffix, except -ing.', 4: 'These words sound the same. Which one has the right meaning here?', 5: 'Some plurals change the word instead of adding -s.' },
  4: { 1: 'Clap the syllables. Many words end in -le.', 2: 'Some letters are silent, like the k in knee or the b in lamb.', 3: 'The sound "shun" is usually spelled -tion or -sion.', 4: 'Ph can make the f sound. Look for word parts like port, spect, struct, rupt.', 5: 'Many words ending in f change to -ves. Accept means take; except means leave out.' },
  5: { 1: 'The middle or end may have a quiet "uh" sound. Think of the word\'s pattern.', 2: '-able often follows a whole word (wash + able). -ible often follows a word part (vis + ible).', 3: 'Think of a related word: different → difference, important → importance.', 4: 'Greek and Latin parts keep their spelling: tele, photo, graph, therm, sign, aud.', 5: 'These are tricky words. Break them into parts: nec-es-sar-y, sep-a-rate.' },
};

// ---------- Pre-K and K letter and sound questions
function letterQ(c, upper) {
  const L = pick(c.rng, LETTERS);
  const t = upper ? L : L.toLowerCase();
  const tricky = (LOOKALIKE[t] || '').split('').filter(Boolean);
  const pool = [...tricky, ...shuffle(c.rng, LETTERS).map((x) => (upper ? x : x.toLowerCase()))];
  return {
    skill: upper ? 'UPPERCASE_LETTERS' : 'LOWERCASE_LETTERS', prompt: `Find the letter ${t}.`, say: `Find the ${upper ? 'big' : 'little'} letter ${L}.`,
    ...buildChoices(c.rng, t, pool, 3), choiceStyle: 'letters',
    hint: `Look for the ${upper ? 'big' : 'little'} letter ${L}.`, explain: `This is the letter ${t}.`,
  };
}
function matchCaseQ(c) {
  const L = pick(c.rng, LETTERS);
  const l = L.toLowerCase();
  const pool = [...(LOOKALIKE[l] || ''), ...shuffle(c.rng, LETTERS).map((x) => x.toLowerCase())];
  return {
    skill: 'MATCH_CASE', prompt: `Which little letter goes with ${L}?`, say: `Which little letter goes with big ${L}?`,
    visual: { type: 'big', text: L }, ...buildChoices(c.rng, l, pool, 3), choiceStyle: 'letters',
    hint: `Big ${L} and little ${l} make the same sound.`, explain: `Big ${L} goes with little ${l}.`,
  };
}
function soundOK(letter, other) {
  return other !== letter && !(SAME_SOUND[letter] || '').includes(other);
}
function firstLetterQ(c, n) {
  const [word, emoji] = pick(c.rng, PICS);
  const f = word[0];
  const pool = shuffle(c.rng, 'abcdefghijklmnoprstvwz'.split('')).filter((x) => soundOK(f, x));
  return {
    skill: 'FIRST_SOUND', prompt: `What letter does ${word} start with?`, say: `${word}. What letter does ${word} start with?`,
    visual: { type: 'emoji', items: [emoji], label: word }, ...buildChoices(c.rng, f, pool, n), choiceStyle: 'letters',
    hint: `Say it slowly: ${word[0]}… ${word}. What sound comes first?`, explain: `${word} starts with ${f}.`,
  };
}
function lastLetterQ(c) {
  const [word, emoji] = pick(c.rng, CVC);
  const l = word[2];
  const pool = shuffle(c.rng, 'bdgmnprst'.split('')).filter((x) => soundOK(l, x) && x !== word[0]);
  return {
    skill: 'LAST_SOUND', prompt: `What letter does ${word} end with?`, say: `${word}. What sound do you hear at the end of ${word}?`,
    visual: { type: 'emoji', items: [emoji], label: word }, ...buildChoices(c.rng, l, pool, 3), choiceStyle: 'letters',
    hint: `Stretch it out: ${word.split('').join('-')}. Listen to the last sound.`, explain: `${word} ends with ${l}.`,
  };
}
function middleVowelQ(c) {
  const [word, emoji] = pick(c.rng, CVC);
  const v = word[1];
  return {
    skill: 'MIDDLE_VOWEL', prompt: `${word[0]} _ ${word[2]}`, say: `${word}. What letter is missing in the middle of ${word}?`,
    visual: { type: 'emoji', items: [emoji], label: word }, ...buildChoices(c.rng, v, shuffle(c.rng, VOWELS), 3), choiceStyle: 'letters',
    hint: 'Say the word slowly. What sound is in the middle?', explain: `${word} is spelled ${word.split('').join('-')}.`,
  };
}
function cvcSpellQ(c) {
  const [word, emoji] = pick(c.rng, CVC);
  const wrongs = [word[0] + pick(c.rng, VOWELS.filter((v) => v !== word[1])) + word[2], word[0] + word[2], word[2] + word[1] + word[0]];
  return {
    skill: 'SPELL_CVC', prompt: 'Which word matches the picture?', say: `Find the word ${word}.`,
    visual: { type: 'emoji', items: [emoji], label: word }, ...buildChoices(c.rng, word, wrongs, 3),
    hint: `Sound it out: ${word.split('').join('… ')}.`, explain: `${word} is spelled ${word.split('').join('-')}.`,
  };
}
function sightKQ(c) {
  const [word, sentence] = pick(c.rng, SIGHT_K);
  return {
    skill: 'SIGHT_WORDS', prompt: `Which is the word "${word}"?`, say: `Find the word ${word}. ${sentence.replace('___', word)}`,
    visual: { type: 'big', text: sentence }, ...buildChoices(c.rng, word, SIGHT_SWAP[word], 3),
    hint: 'This is a word to know by heart. Look at every letter.', explain: `The word is spelled ${word.split('').join('-')}.`,
  };
}

// ---------- Grades 1-5: hear the word, pick the right spelling
function wordQ(c) {
  const lines = W[c.grade][c.level];
  const fresh = lines.filter((l) => !c.recent.includes(l.split('|')[1]));
  const [word, sentence, wrong] = pick(c.rng, fresh.length ? fresh : lines).split('|');
  const spoken = sentence.replace('___', word);
  return {
    skill: `SPELL_L${c.level}`, prompt: sentence, say: `Spell ${word}. ${spoken} ${word}.`, sayWord: word,
    ...buildChoices(c.rng, word, sample(c.rng, wrong.split(',').map((w) => w.trim()), 3), choiceCount(c.grade)),
    hint: RULE[c.grade][c.level], explain: `"${word}" is spelled ${word.split('').join('-')}. ${spoken}`,
  };
}

const GEN = {
  PK: { 1: (c) => letterQ(c, true), 2: (c) => letterQ(c, false), 3: matchCaseQ, 4: (c) => firstLetterQ(c, 2), 5: (c) => firstLetterQ(c, 3) },
  K: { 1: (c) => firstLetterQ(c, 3), 2: lastLetterQ, 3: middleVowelQ, 4: cvcSpellQ, 5: sightKQ },
};

export function generate(grade, level, rng, recent = []) {
  const c = { grade, level, rng, recent };
  const q = GEN[grade] ? GEN[grade][level](c) : wordQ(c);
  return { ...q, skill: `SPELL.${gradeCode(grade)}.${q.skill}` };
}

// Vocabulary: naming, categories and opposites (Pre-K/K) up to roots, figurative language and
// academic words (grade 5). Follows docs/vocabulary.md (CCSS L.4-L.6, Beck's tiers).
// Lines: "prompt | answer | wrong1 ; wrong2 ; wrong3 | explanation"
import { gradeCode } from '../util.js';
import { bankQ } from './bank.js';

const B = {
  PK: {
    1: [
      'Which one is a rocket?|rocket~🚀|car~🚗;boat~⛵|A rocket flies to space.', 'Which one is a dog?|dog~🐶|cat~🐱;cow~🐄|This is a dog.',
      'Which one is a banana?|banana~🍌|apple~🍎;grapes~🍇|A banana is long and yellow.', 'Which one is a shoe?|shoe~👟|hat~🎩;sock~🧦|You wear a shoe on your foot.',
      'Which one is the moon?|moon~🌙|sun~☀️;star~⭐|The moon shines at night.', 'Which one is a bus?|bus~🚌|train~🚆;bike~🚲|A bus carries many people.',
      'Which one is a duck?|duck~🦆|frog~🐸;fish~🐟|A duck says quack.', 'Which one is a cup?|cup~🥤|plate~🍽️;spoon~🥄|You drink from a cup.',
    ],
    2: [
      'Which one is red?|red~🔴|blue~🔵;yellow~🟡|This circle is red.', 'Which one is blue?|blue~🔵|green~🟢;red~🔴|This circle is blue.',
      'Which one is green?|green~🟢|purple~🟣;orange~🟠|This circle is green.', 'Which one is yellow?|yellow~🟡|blue~🔵;purple~🟣|This circle is yellow.',
      'Which one is orange?|orange~🟠|green~🟢;blue~🔵|This circle is orange.', 'Which one is purple?|purple~🟣|red~🔴;yellow~🟡|This circle is purple.',
    ],
    3: [
      'Which one is an animal?|cat~🐱|ball~⚽;shoe~👟|A cat is an animal.', 'Which one is a food?|apple~🍎|car~🚗;hat~🎩|You can eat an apple.',
      'Which one can you wear?|coat~🧥|banana~🍌;tree~🌳|You wear a coat.', 'Which one can go fast on a road?|car~🚗|tree~🌳;house~🏠|A car drives on a road.',
      'Which one lives in water?|fish~🐟|dog~🐶;bird~🐦|Fish live in water.', 'Which one is in the sky?|star~⭐|bed~🛏️;sock~🧦|Stars are in the sky.',
    ],
    4: [
      'Which one does NOT belong?|car~🚗|apple~🍎;banana~🍌;grapes~🍇|The others are fruits. A car is not food.', 'Which one does NOT belong?|shoe~👟|dog~🐶;cat~🐱;cow~🐄|The others are animals.',
      'Which one does NOT belong?|cake~🎂|sun~☀️;moon~🌙;star~⭐|The others are in the sky.', 'Which one does NOT belong?|fish~🐟|car~🚗;bus~🚌;bike~🚲|The others take you places on land.',
    ],
    5: [
      'What do you use to brush your teeth?|toothbrush~🪥|spoon~🥄;sock~🧦|You brush your teeth with a toothbrush.', 'What do you use when it rains?|umbrella~☂️|sunglasses~🕶️;fan~🪭|An umbrella keeps you dry.',
      'What do you sleep in?|bed~🛏️|bathtub~🛁;car~🚗|You sleep in a bed.', 'What helps you see far stars?|telescope~🔭|spoon~🥄;hat~🎩|A telescope makes far things look close.',
      'What do you use to cut paper?|scissors~✂️|pencil~✏️;cup~🥤|Scissors cut paper.', 'What do you wear on your head?|hat~🎩|shoe~👟;mitten~🧤|A hat goes on your head.',
    ],
  },
  K: {
    1: [
      'Which one is a fruit?|grapes~🍇|carrot~🥕;bread~🍞|Grapes are a fruit.', 'Which one is a vehicle?|truck~🚚|tree~🌳;bird~🐦|A truck is a vehicle.',
      'Which one is a shape?|triangle~🔺|apple~🍎;dog~🐶|A triangle is a shape.', 'Which one is a bug?|ant~🐜|fish~🐟;horse~🐴|An ant is a bug.',
      'Which one is a planet?|planet~🪐|cloud~☁️;tree~🌳|That is a planet.', 'Which one is clothing?|shirt~👕|cookie~🍪;rock~🪨|You wear a shirt.',
    ],
    2: [
      'What is the opposite of hot?|cold~🥶|big~🐘;wet~💧|Hot and cold are opposites.', 'What is the opposite of up?|down~⬇️|in~📥;fast~🚀|Up and down are opposites.',
      'What is the opposite of happy?|sad~😢|sleepy~😴;silly~🤪|Happy and sad are opposites.', 'What is the opposite of day?|night~🌙|morning~🌅;lunch~🥪|Day and night are opposites.',
      'What is the opposite of big?|small~🐭|tall~🦒;loud~📢|Big and small are opposites.', 'What is the opposite of fast?|slow~🐢|quick~🐇;high~🚀|Fast and slow are opposites.',
    ],
    3: [
      'Which one shows "swim"?|swim~🏊|run~🏃;sleep~😴|Swimming is moving in water.', 'Which one shows "run"?|run~🏃|swim~🏊;read~📖|Running is moving fast on your feet.',
      'Which one shows "eat"?|eat~🍽️|sleep~😴;sing~🎤|You eat food.', 'Which one shows "sleep"?|sleep~😴|eat~🍽️;dance~💃|Sleeping is resting with eyes closed.',
      'Which one shows "read"?|read~📖|swim~🏊;run~🏃|You read a book.', 'Which one shows "sing"?|sing~🎤|read~📖;eat~🍽️|You sing a song.',
    ],
    4: [
      'Which face is surprised?|surprised~😮|sleepy~😴;angry~😠|A surprised face has a round mouth.', 'Which face is sad?|sad~😢|happy~😀;silly~🤪|A sad face may have tears.',
      'Which face is angry?|angry~😠|happy~😀;sleepy~😴|An angry face frowns.', 'Which face is scared?|scared~😨|happy~😀;silly~🤪|A scared face looks worried.',
      'Which face is happy?|happy~😀|sad~😢;angry~😠|A happy face smiles.', 'Which face is sleepy?|sleepy~😴|surprised~😮;angry~😠|A sleepy face has closed eyes.',
    ],
    5: [
      'A duck can swim. You can also duck under a branch. What does "duck" mean in "duck under"?|bend down low|a bird;jump up|"Duck" can be a bird or mean to bend down.',
      '"Unhappy" means…|not happy|very happy;happy again|Un- means not.', '"Redo" means…|do again|do not;do fast|Re- means again.',
      'Where do you go to see a doctor?|a clinic|a bakery;a zoo|Doctors work in a clinic or hospital.', 'A bat can fly. You also hit a ball with a bat. In "hit with a bat," a bat is…|a stick for hitting|an animal;a hat|Some words have two meanings.',
      '"Helpful" means…|full of help|no help;help again|-ful means full of.',
    ],
  },
  1: {
    1: [
      'Which word does NOT belong: apple, pear, carrot, plum?|carrot|apple;pear;plum|Apple, pear, and plum are fruits. A carrot is a vegetable.',
      'A robin is a bird that…|has feathers and wings|has fins and gills;has fur and a trunk;has eight legs|Birds have feathers and wings.',
      'Which is a kind of weather?|rainy|happy;purple;tall|Rainy describes the weather.', 'Which word names a planet?|Mars|Moon;Sun;Comet|Mars is a planet.',
      'Which word does NOT belong: hammer, saw, drill, pillow?|pillow|hammer;saw;drill|The others are tools.',
    ],
    2: [
      'What is the opposite of "open"?|closed|empty;over;on|Open and closed are opposites.', 'What is the opposite of "full"?|empty|heavy;round;whole|Full and empty are opposites.',
      'What is the opposite of "quiet"?|loud|calm;soft;still|Quiet and loud are opposites.', 'What is the opposite of "early"?|late|first;soon;fast|Early and late are opposites.',
      'What is the opposite of "push"?|pull|press;shove;lift|Push and pull are opposites.',
    ],
    3: [
      'Which word means almost the same as "big"?|large|tiny;short;thin|Big and large mean almost the same.', 'Which word means almost the same as "happy"?|glad|mad;sad;tired|Happy and glad mean almost the same.',
      'Which word means almost the same as "fast"?|quick|slow;late;soft|Fast and quick mean almost the same.', 'Which word means almost the same as "shut"?|close|open;give;fall|Shut and close mean almost the same.',
      'Which word means almost the same as "start"?|begin|end;stop;wait|Start and begin mean almost the same.',
    ],
    4: [
      'The puppy was so tiny it fit in my hand. "Tiny" means…|very small|very loud;very old;very fast|It fit in a hand, so it is very small.',
      'Sam was thirsty, so he drank a glass of water. "Thirsty" means…|needing a drink|needing sleep;feeling cold;very happy|He drank water because he was thirsty.',
      'The rocket zoomed into the sky. "Zoomed" means…|moved very fast|stayed still;fell down;got smaller|Rockets zoom, or go very fast.',
      'I was so sleepy that I yawned. "Yawned" means…|opened my mouth wide when tired|laughed loudly;sang a song;ate lunch|People yawn when they are sleepy.',
      'The baby giggled at the funny face. "Giggled" means…|laughed in a silly way|cried;yelled;slept|A funny face makes a baby giggle.',
    ],
    5: [
      'Which word means the BIGGEST?|gigantic|big;large;small|Gigantic is even bigger than big.', 'Which word means looking for a very short time?|glance|stare;watch;look|A glance is a quick look.',
      'Which word means looking for a long time?|stare|peek;glance;blink|To stare is to look for a long time.', 'Which word is the HOTTEST?|boiling|warm;cool;cold|Boiling is hotter than warm.',
      'Which word means the most tired?|exhausted|sleepy;tired;awake|Exhausted means very, very tired.',
    ],
  },
  2: {
    1: [
      'Which word means almost the same as "toss"?|throw|catch;hold;drop|Toss and throw mean almost the same.', 'Which word means almost the same as "smart"?|clever|silly;slow;loud|Smart and clever mean almost the same.',
      'Which word means almost the same as "afraid"?|scared|brave;bored;proud|Afraid and scared mean almost the same.', 'Which word means almost the same as "chilly"?|cold|warm;wet;dry|Chilly means cold.',
      'Which word means almost the same as "shout"?|yell|whisper;hum;listen|Shout and yell mean almost the same.',
    ],
    2: [
      'What is the opposite of "brave"?|afraid|strong;bold;kind|Brave and afraid are opposites.', 'What is the opposite of "dull"?|sharp|flat;soft;old|A dull pencil is the opposite of a sharp one.',
      'What is the opposite of "rough"?|smooth|bumpy;hard;wet|Rough and smooth are opposites.', 'What is the opposite of "ancient"?|new|old;huge;dusty|Ancient means very old; the opposite is new.',
      'What is the opposite of "arrive"?|leave|come;reach;enter|Arrive and leave are opposites.',
    ],
    3: [
      'A "lighthouse" is…|a tower with a light that guides ships|a very light house;a house made of glass;a lamp|Light + house: a tower with a light.',
      'A "bookshelf" is…|a shelf for books|a book about shelves;a book store;a reading lamp|Book + shelf: a shelf that holds books.',
      'A "spaceship" is…|a ship that travels in space|a ship with lots of space;a star;a planet|Space + ship.', 'A "sunflower" is…|a tall flower that turns toward the sun|a flower on the sun;a yellow star;a sunny day|Sun + flower.',
      'A "raindrop" is…|a single drop of rain|a rain cloud;a puddle;an umbrella|Rain + drop.',
    ],
    4: [
      '"Unlock" means…|open the lock|lock again;lock tightly;a new lock|Un- can mean to undo.', '"Retell" means…|tell again|not tell;tell first;tell softly|Re- means again.',
      '"Unkind" means…|not kind|very kind;kind again;kind before|Un- means not.', '"Reread" means…|read again|not read;read fast;read before|Re- means again.',
      '"Unsafe" means…|not safe|very safe;safe again;safe before|Un- means not.',
    ],
    5: [
      'The astronaut wore a helmet to protect her head. "Protect" means…|keep safe|hurt;decorate;show|A helmet keeps her head safe.',
      'The pond was so shallow that the water only reached our ankles. "Shallow" means…|not deep|very cold;very deep;muddy|Water at your ankles is not deep.',
      'Lin was curious about the rocks, so she looked closely and asked questions. "Curious" means…|wanting to learn about something|bored;afraid;sleepy|She asked questions because she wanted to know more.',
      'The trail was steep, so we climbed slowly up the hill. "Steep" means…|going up sharply|flat;wet;short|Steep hills are hard to climb.',
      'The cookie crumbled into tiny pieces. "Crumbled" means…|broke into small bits|grew bigger;melted;bounced|Tiny pieces show it crumbled.',
    ],
  },
  3: {
    1: [
      'Which word means almost the same as "enormous"?|huge|tiny;quiet;smooth|Enormous means very big.', 'Which word means almost the same as "begin"?|start|finish;stop;wait|Begin and start mean the same.',
      'Which word means almost the same as "gather"?|collect|scatter;lose;spill|To gather is to collect.', 'Which word means almost the same as "fortunate"?|lucky|careful;sad;noisy|Fortunate means lucky.',
      'Which word means almost the same as "repair"?|fix|break;paint;sell|To repair is to fix.',
    ],
    2: [
      'What is the opposite of "ancient"?|modern|old;broken;giant|Ancient means very old; modern means new.', 'What is the opposite of "generous"?|selfish|kind;giving;friendly|Generous people share; selfish people don\'t.',
      'What is the opposite of "expand"?|shrink|grow;stretch;spread|Expand means get bigger; shrink means get smaller.', 'What is the opposite of "calm"?|nervous|peaceful;quiet;still|Calm and nervous are opposites.',
      'What is the opposite of "rare"?|common|special;unusual;scarce|Rare things are hard to find; common things are everywhere.',
    ],
    3: [
      '"Careless" means…|without care|full of care;care again;before care|-less means without.', '"Preheat" means…|heat before|heat again;not heat;heat a lot|Pre- means before.',
      '"Disagree" means…|not agree|agree again;agree before;agree a lot|Dis- means not or opposite.', '"Uncomfortable" means…|not comfortable|very comfortable;comfortable again;able to comfort|Un- means not.',
      '"Fearless" means…|without fear|full of fear;afraid again;fear before|-less means without.', '"Kindness" means…|being kind|not kind;kind again;less kind|-ness turns a describing word into a thing.',
    ],
    4: [
      'The bat flew out of the cave at dusk. Here, "bat" means…|a flying animal|a stick for baseball;to hit;to blink|It flew out of a cave, so it is an animal.',
      'Please don\'t trip on the rug. Here, "trip" means…|stumble and almost fall|a vacation;a journey;a recipe|Tripping on a rug means stumbling.',
      'The rocket will launch from the pad. Here, "pad" means…|a flat place where rockets start|a notebook of paper;a soft cushion;an animal\'s paw|A launch pad is where rockets lift off.',
      'The king ruled for forty years. Here, "ruled" means…|was in charge|drew straight lines;measured;made rules for a game|A king rules, or leads, a land.',
      'Can you light the candle? Here, "light" means…|start a flame|not heavy;pale in color;a lamp|You light a candle with a flame.',
    ],
    5: [
      'Our teacher said, "Let\'s take baby steps." She means…|go a little at a time|walk like a baby;take a nap;go backward|"Baby steps" means small, slow progress.',
      '"It\'s raining cats and dogs" means…|it is raining very hard|animals are falling;it is sunny;pets are outside|This is an idiom for heavy rain.',
      'Mom said I was "as busy as a bee." That means…|very busy|buzzing loudly;stung by a bee;eating honey|Bees work all day, so it means very busy.',
      '"Break a leg!" means…|good luck|get hurt;run fast;stop now|People say it to wish good luck before a show.',
      '"I\'m all ears" means…|I am listening closely|my ears are big;I can\'t hear;I am tired|It means paying close attention.',
    ],
  },
  4: {
    1: [
      'Many animals are nocturnal, which means they are active at night. "Nocturnal" means…|active at night|active in the day;very old;living in water|The sentence restates the meaning: active at night.',
      'Some birds migrate, or travel long distances when seasons change. "Migrate" means…|travel far when seasons change|build nests;sing loudly;lay eggs|The word "or" gives a definition.',
      'The astronaut was elated, jumping and cheering when the rocket launched. "Elated" means…|very happy|very tired;nervous;confused|Jumping and cheering show joy.',
      'Herbivores, such as deer and rabbits, eat only plants. "Herbivores" are…|animals that eat plants|animals that eat meat;plants that eat bugs;baby animals|The examples and "eat only plants" explain it.',
      'The desert was so arid that no rain fell for months. "Arid" means…|very dry|very cold;very windy;very crowded|No rain for months means very dry.',
    ],
    2: [
      'The root "graph" means write or draw. An "autograph" is…|a person\'s own signature|a car;a drawing of a planet;a map|Auto (self) + graph (write).',
      'The root "tele" means far. A "telescope" helps you…|see things that are far away|hear music;write letters;measure heat|Tele (far) + scope (see).',
      'The root "port" means carry. "Portable" means…|easy to carry|very heavy;broken;made of glass|Port (carry) + able.',
      'The root "aqua" means water. An "aquarium" holds…|water and fish|books;planets;air|Aqua means water.',
      'The root "bio" means life. "Biology" is the study of…|living things|rocks;stars;numbers|Bio (life) + logy (study of).',
    ],
    3: [
      'Which word is a synonym for "brave"?|courageous|fearful;timid;nervous|Courageous means brave.', 'Which word is an antonym for "victory"?|defeat|win;success;triumph|Victory and defeat are opposites.',
      'Which word is a synonym for "difficult"?|challenging|simple;easy;quick|Difficult and challenging mean almost the same.', 'Which word is an antonym for "transparent"?|opaque|clear;see-through;glassy|You can see through transparent things, not opaque ones.',
      'Which word best describes how someone talks when nervous and stuck on words?|stammered|announced;whispered;sang|To stammer is to speak with pauses and repeats.',
    ],
    4: [
      '"The stars were diamonds in the sky." This is a…|metaphor|simile;fact;question|It says stars ARE diamonds, without "like" or "as."',
      '"She ran as fast as a cheetah." This is a…|simile|metaphor;rhyme;fact|It compares using "as."', '"The comet\'s tail glowed like a torch." What is being compared?|the comet\'s tail and a torch|a comet and a star;a torch and the sun;a tail and a dog|"Like" compares the tail to a torch.',
      '"My brother is a couch potato." This means my brother…|sits around a lot|is a vegetable;loves cooking;sells couches|It\'s a metaphor for someone lazy.',
      '"The classroom was a zoo." This means the class was…|wild and noisy|full of animals;very quiet;outdoors|The metaphor compares a busy class to a zoo.',
    ],
    5: [
      '"Don\'t count your chickens before they hatch" means…|don\'t count on something before it happens|chickens are hard to count;eggs are fragile;farm work is hard|It is a proverb about planning too early.',
      '"Actions speak louder than words" means…|what you do matters more than what you say|be noisy;talk more;don\'t move|This adage values deeds over promises.',
      '"It\'s a piece of cake" means…|it is very easy|it is dessert time;it is broken;it is sweet|An idiom for something easy.',
      '"The early bird catches the worm" means…|people who start early often succeed|birds eat worms;wake up at noon;worms are slow|It encourages getting an early start.',
      '"Hit the books" means…|study hard|punch a book;throw books;read slowly|It is an idiom for studying.',
    ],
  },
  5: {
    1: [
      'Because the soil was so fertile, the farmers grew huge crops. "Fertile" means…|able to grow many plants|dry and rocky;full of insects;frozen|Cause and effect: fertile soil leads to big crops.',
      'Unlike her talkative brother, Maya was reserved and rarely spoke in class. "Reserved" means…|quiet and shy|loud;rude;sleepy|"Unlike her talkative brother" shows the contrast.',
      'The scientists had to be meticulous, checking every measurement three times. "Meticulous" means…|very careful about details|careless;fast;lucky|Checking three times shows great care.',
      'The storm was so severe that schools closed for two days. "Severe" means…|very serious or harsh|mild;short;quiet|A storm that closes schools is serious.',
      'Just as a seed needs water, an idea needs time to grow. This sentence compares…|how ideas and seeds both need time|seeds and rain;water and ideas;gardens and schools|"Just as" signals a comparison.',
    ],
    2: [
      'The root "photo" means light, and "synthesis" means putting together. "Photosynthesis" is how plants…|use light to make food|grow roots;take pictures;drink water|Photo (light) + synthesis (put together).',
      'The root "dict" means say. A "prediction" is…|saying what will happen before it happens|a word book;a loud speech;a secret|Pre (before) + dict (say).',
      'The root "ject" means throw. A "projector" …|throws an image onto a screen|takes photos;plays music;stores files|Pro (forward) + ject (throw).',
      'The root "aud" means hear. Which word means "able to be heard"?|audible|visible;edible;portable|Aud + ible = able to be heard.',
      'The root "therm" means heat. A "thermos" keeps drinks…|at the same temperature|very loud;colorful;clean|It holds heat (or cold) in.',
    ],
    3: [
      'Bird is to nest as astronaut is to…|space station|helmet;moon;rocket fuel|A bird lives in a nest; an astronaut lives in a space station.',
      'Hot is to cold as ancient is to…|modern|old;warm;ruins|Opposites: hot/cold, ancient/modern.', 'Telescope is to stars as microscope is to…|cells|planets;mountains;oceans|Each tool helps you see something.',
      'Author is to book as composer is to…|music|painting;building;newspaper|An author writes books; a composer writes music.',
      'Seed is to tree as caterpillar is to…|butterfly|leaf;cocoon;worm|Each grows into the second.',
    ],
    4: [
      '"The moon was a ghostly galleon tossed upon cloudy seas." The moon is compared to…|a ship|a ghost story;a cloud;a sea animal|A galleon is an old sailing ship.',
      '"Time is a thief." This metaphor means…|time passes and takes things away|clocks steal;time is a crime;thieves are fast|Time "steals" moments as it passes.',
      '"Her words were sharper than knives." This means her words were…|hurtful|polished;quiet;helpful|Sharp words can hurt feelings.',
      '"The wind whispered through the trees." This is an example of…|personification|a simile;a fact;an antonym|It gives the wind a human action.',
      'In "The engine coughed and died," what does "died" mean?|stopped working|was buried;became sick;got louder|Personification: the engine stopped.',
    ],
    5: [
      'The plan was risky. ___, it was our only choice. Which word fits best?|However|Because;Similarly;For example|"However" shows contrast.',
      'Solar power is clean. ___, it can save money over time. Which word fits best?|Moreover|However;Although;Instead|"Moreover" adds another point.',
      '___ it was raining, the launch went on as planned. Which word fits best?|Although|Because;Therefore;Similarly|"Although" shows a contrast.',
      'Mercury is close to the sun. ___, Venus is also very hot. Which word fits best?|Similarly|However;Instead;Although|"Similarly" compares two like things.',
      'The team practiced every day. ___, they won the championship. Which word fits best?|As a result|However;Although;Instead|"As a result" shows an effect.',
    ],
  },
};

const HINT = {
  PK: 'Look at each picture. Which one fits?', K: 'Look and listen. Which one fits?',
  1: 'Read the sentence again. Which word makes sense?', 2: 'Look at the word parts and the clues in the sentence.',
  3: 'Look for prefixes, suffixes, or clue words in the sentence.', 4: 'Use the clues around the word, its root, or what it compares.',
  5: 'Look for clue words that show cause, contrast, or comparison.',
};

export function generate(grade, level, rng, recent = []) {
  const q = bankQ(rng, grade, B[grade][level], { skill: `VOCAB_L${level}`, hint: HINT[grade] }, recent);
  return { ...q, skill: `VOCAB.${gradeCode(grade)}.${q.skill}` };
}
export const _data = B;

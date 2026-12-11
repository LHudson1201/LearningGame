// Reading: sounds and rhymes (Pre-K/K), then original passages with questions (grades 1-5).
// Follows docs/reading-foundational-skills.md and docs/reading-comprehension.md.
// Every passage here is original to this project.
// Question lines: "prompt | answer | wrong1 ; wrong2 ; wrong3 | explanation"
import { pick, shuffle, buildChoices, gradeCode } from '../util.js';
import { lineQ } from './bank.js';

const RHYMES = [
  [['cat', '🐱'], ['hat', '🎩'], ['bat', '🦇']], [['dog', '🐶'], ['frog', '🐸'], ['log', '🪵']], [['star', '⭐'], ['car', '🚗'], ['jar', '🫙']],
  [['moon', '🌙'], ['spoon', '🥄']], [['bee', '🐝'], ['tree', '🌳'], ['key', '🔑']], [['mouse', '🐭'], ['house', '🏠']],
  [['goat', '🐐'], ['boat', '⛵'], ['coat', '🧥']], [['bear', '🐻'], ['chair', '🪑'], ['pear', '🍐']], [['fish', '🐟'], ['dish', '🍽️']],
  [['clock', '🕰️'], ['sock', '🧦'], ['rock', '🪨']], [['ring', '💍'], ['king', '🤴']], [['cake', '🎂'], ['snake', '🐍']],
];
const SOUNDS = {
  b: [['ball', '⚽'], ['bus', '🚌'], ['bear', '🐻'], ['bee', '🐝'], ['banana', '🍌']],
  m: [['moon', '🌙'], ['mouse', '🐭'], ['monkey', '🐒'], ['milk', '🥛']],
  s: [['sun', '☀️'], ['sock', '🧦'], ['star', '⭐'], ['snake', '🐍']],
  d: [['dog', '🐶'], ['duck', '🦆'], ['door', '🚪'], ['drum', '🥁']],
  p: [['pig', '🐷'], ['pear', '🍐'], ['pizza', '🍕'], ['penguin', '🐧']],
  r: [['rocket', '🚀'], ['robot', '🤖'], ['rabbit', '🐰'], ['rainbow', '🌈']],
  f: [['fish', '🐟'], ['frog', '🐸'], ['fox', '🦊'], ['fire', '🔥']],
  t: [['tree', '🌳'], ['turtle', '🐢'], ['tiger', '🐯'], ['tent', '⛺']],
  k: [['cat', '🐱'], ['cake', '🎂'], ['kite', '🪁'], ['cow', '🐄'], ['key', '🔑']],
};
const WORDS_K = [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['pig', '🐷'], ['bus', '🚌'], ['hat', '🎩'], ['bed', '🛏️'], ['fox', '🦊'], ['bug', '🐛'], ['box', '📦'], ['web', '🕸️'], ['map', '🗺️'], ['hen', '🐔'], ['jet', '✈️']];
const RIDDLES_K = [
  'It is big. It is gray. It has a long nose.|elephant~🐘|mouse~🐭;cat~🐱;fish~🐟|An elephant is big and gray with a long trunk.',
  'It is hot. It is in the sky. It gives us light.|sun~☀️|moon~🌙;tree~🌳;car~🚗|The sun is hot and bright.',
  'It can hop. It is green. It likes a pond.|frog~🐸|dog~🐶;bee~🐝;bus~🚌|A frog is green and hops by a pond.',
  'It can fly up to space. It goes zoom!|rocket~🚀|boat~⛵;bike~🚲;bed~🛏️|A rocket flies up to space.',
  'You can eat it. It is red. It grows on a tree.|apple~🍎|ball~⚽;hat~🎩;rock~🪨|An apple is red and grows on a tree.',
  'It is in the sky at night. It can look like a big ball or a thin smile.|moon~🌙|sun~☀️;cake~🎂;cup~🥤|The moon shines at night and changes shape.',
  'It has eight legs. It makes a web.|spider~🕷️|cat~🐱;bird~🐦;fish~🐟|A spider has eight legs and spins a web.',
  'It is cold. It is white. You can make a man with it.|snow~❄️|sand~🏖️;mud~🟫;fire~🔥|You can build a snowman with snow.',
];

// Short read-aloud stories for Pre-K and K. Levels: 3 who/what, 4 what happened, 5 feelings and why.
const STORIES_EARLY = [
  { title: 'Cosmo\'s Ball', text: 'Cosmo the robot has a red ball. Cosmo throws the ball up high. A puppy jumps and catches it!', qs: [
    [3, 'Who catches the ball?|puppy~🐶|cat~🐱;fish~🐟|The puppy catches the ball.'],
    [4, 'What color is the ball?|red~🔴|blue~🔵;green~🟢|Cosmo has a red ball.'],
    [5, 'How does the puppy feel?|happy~😀|sad~😢;sleepy~😴|The puppy jumps and plays, so it feels happy.'],
  ] },
  { title: 'Moon Snack', text: 'Mia looks at the moon. "It looks like a cookie!" she says. Then Mia eats a cookie and goes to bed.', qs: [
    [3, 'What does Mia look at?|the moon~🌙|the sun~☀️;a tree~🌳|Mia looks at the moon.'],
    [4, 'What does Mia do at the end?|goes to bed~🛏️|goes to the park~🛝;takes a bath~🛁|At the end, Mia goes to bed.'],
    [5, 'Why does Mia say the moon looks like a cookie?|It is round~⚪|It is green~🟢;It is tiny~🤏|The moon is round like a cookie.'],
  ] },
  { title: 'Rain Day', text: 'It is raining. Leo puts on his boots. He jumps in a big puddle. Splash!', qs: [
    [3, 'What is the weather?|rainy~🌧️|sunny~☀️;snowy~❄️|It is raining.'],
    [4, 'What does Leo put on?|boots~🥾|a hat~🎩;mittens~🧤|Leo puts on his boots.'],
    [5, 'Why does Leo wear boots?|To keep his feet dry~🥾|To go to sleep~😴;To eat lunch~🍽️|Boots keep feet dry in the rain.'],
  ] },
  { title: 'Little Seed', text: 'Ana plants a seed. She gives it water. The sun shines. Soon a flower grows!', qs: [
    [3, 'What does Ana plant?|a seed~🌱|a rock~🪨;a toy~🧸|Ana plants a seed.'],
    [4, 'What grows at the end?|a flower~🌸|a cake~🎂;a car~🚗|A flower grows.'],
    [5, 'What helps the seed grow?|water and sun~💧|candy~🍬;a blanket~🛏️|Plants need water and sunlight.'],
  ] },
  { title: 'Lost Mitten', text: 'Sam lost one mitten. He looks under his bed. He looks in his boot. There it is!', qs: [
    [3, 'What did Sam lose?|a mitten~🧤|a ball~⚽;a hat~🎩|Sam lost a mitten.'],
    [4, 'Where was the mitten?|in his boot~🥾|on the moon~🌙;in a tree~🌳|He found it in his boot.'],
    [5, 'How does Sam feel at the end?|glad~😀|angry~😠;scared~😨|He found his mitten, so he is glad.'],
  ] },
  { title: 'Star Friends', text: 'Kai and Grandpa go outside at night. They count the stars. One, two, three! Grandpa gives Kai a hug.', qs: [
    [3, 'Who goes outside with Kai?|Grandpa~👴|a dog~🐶;a teacher~🧑‍🏫|Kai goes outside with Grandpa.'],
    [4, 'What do they count?|stars~⭐|apples~🍎;cars~🚗|They count the stars.'],
    [5, 'When do they go outside?|at night~🌙|in the morning~🌅;at lunch~🥪|They see stars, so it is night.'],
  ] },
];

// Passages for grades 1-5. Levels: 1 key detail, 2 detail or order, 3 word meaning, 4 inference or main idea, 5 purpose, theme, or evidence.
const P = {
  1: [
    { title: 'The Red Rocket', text: 'Pam has a red rocket. It is made of a box and a cup. Pam puts the rocket on the rug. "Three, two, one, blast off!" she yells. Her cat jumps on the box. Now the rocket has a pilot!', qs: [
      '1|What is the rocket made of?|a box and a cup|a can and a lid;a bag and a hat;a log and a rope|Pam made it from a box and a cup.',
      '2|Who jumps on the box?|Pam\'s cat|Pam\'s dog;Pam\'s mom;a bird|Her cat jumps on the box.',
      '3|What does "yells" mean?|says very loudly|says very softly;sleeps;runs away|Pam yells "blast off," so she says it loudly.',
      '4|Why does the story say the rocket has a pilot?|The cat is sitting in it|The cat is flying a plane;Pam is a real pilot;The rocket is real|The cat sits in the box rocket like a pilot.',
      '5|What kind of story is this?|a make-believe play story|a true science report;a recipe;a letter|Pam is playing pretend with a box rocket.',
    ] },
    { title: 'Frogs', text: 'A frog starts as an egg in a pond. The egg hatches into a tadpole. A tadpole has a tail and lives in water. Then it grows legs. At last its tail goes away. Now it is a frog!', qs: [
      '1|Where does a frog egg start?|in a pond|in a tree;in a nest;in the sand|A frog starts as an egg in a pond.',
      '2|What comes right after the egg?|tadpole|frog;fish;bird|The egg hatches into a tadpole.',
      '3|In this story, "hatches" means…|comes out of an egg|goes to sleep;jumps high;gets wet|When an egg hatches, a baby comes out.',
      '4|What does a tadpole have that a frog does not?|a tail|legs;eyes;a mouth|At last the tail goes away.',
      '5|Why did the author write this?|to teach how a frog grows|to tell a funny joke;to sell frogs;to say frogs are scary|It tells the steps of how a frog grows.',
    ] },
    { title: 'Big Snow', text: 'Snow fell all night. In the morning, Ben and Lily ran outside. They made a big snowman. Lily gave it a hat. Ben gave it a carrot nose. Then the sun came out, and the snowman began to drip.', qs: [
      '1|When did the snow fall?|all night|all day;at lunch;last week|Snow fell all night.',
      '2|What did Ben give the snowman?|a carrot nose|a hat;a scarf;a stick arm|Ben gave it a carrot nose.',
      '3|What does "drip" mean here?|melt a little at a time|grow bigger;fall over;dance|The sun melted the snowman drop by drop.',
      '4|Why did the snowman begin to drip?|The sun made it warm|It started to snow;Ben hugged it;It was night|Sun warms snow and makes it melt.',
      '5|What lesson fits this story?|Snow melts when it gets warm|Snowmen can walk;Carrots grow in snow;Hats make snow|The sun came out and the snowman melted.',
    ] },
    { title: 'Up in the Sky', text: 'Look up in the day. You can see the sun. Look up at night. You can see the moon and stars. The sun is a star too! It looks big because it is close to us.', qs: [
      '1|What can you see at night?|the moon and stars|the sun only;rainbows only;nothing|At night you can see the moon and stars.',
      '2|What is the sun?|a star|a planet;a moon;a cloud|The sun is a star too.',
      '3|What does "close" mean here?|near|far;shut;cold|The sun looks big because it is near us.',
      '4|Why does the sun look bigger than other stars?|It is closer to us|It is the only star;It is made of fire;It is new|It looks big because it is close.',
      '5|What is this text mostly about?|things we see in the sky|how to bake a cake;a lost dog;a trip to the zoo|It tells what we see in the sky.',
    ] },
  ],
  2: [
    { title: 'Moon Garden', text: 'Rosa wanted to grow a garden on the moon. "Plants need water, light, and air," said her teacher, Mr. Ito. Rosa thought hard. The moon has lots of light, but no air and almost no water. So Rosa drew a dome to cover her garden. Inside the dome, there would be air and water pipes. "Great thinking!" said Mr. Ito. Rosa smiled and colored her plants green.', qs: [
      '1|Where did Rosa want to grow a garden?|on the moon|in her yard;on a boat;at school|Rosa wanted a garden on the moon.',
      '2|What three things do plants need, according to Mr. Ito?|water, light, and air|dirt, rocks, and sand;sun, snow, and wind;toys, books, and pens|Mr. Ito said plants need water, light, and air.',
      '3|What is a "dome"?|a round cover|a kind of flower;a small rocket;a water pipe|Rosa drew a dome to cover her garden.',
      '4|Why did Rosa draw a dome?|To give the plants air and water|To keep out the light;To make it look pretty;To hide from Mr. Ito|The moon has no air and little water, so the dome holds them in.',
      '5|Which sentence shows Rosa solved the problem well?|"Great thinking!" said Mr. Ito.|Rosa wanted to grow a garden.;The moon has lots of light.;Rosa thought hard.|The teacher praised her idea.',
    ] },
    { title: 'Busy Beavers', text: 'Beavers are animals that build. They use their strong front teeth to cut down small trees. Then they push sticks and mud together to make a dam across a stream. The dam makes a pond. In the middle of the pond, beavers build a home called a lodge. The lodge keeps them safe from animals that want to eat them.', qs: [
      '1|What do beavers use to cut trees?|their front teeth|their tails;their paws;rocks|They use strong front teeth.',
      '2|What does the dam make?|a pond|a hill;a cave;a road|The dam makes a pond.',
      '3|What is a "lodge"?|a beaver\'s home|a kind of tree;a beaver\'s tooth;a big stream|Beavers build a home called a lodge.',
      '4|Why do beavers build the lodge in the middle of the pond?|To stay safe from other animals|To catch more fish;To get more sun;To be near people|The lodge keeps them safe.',
      '5|What is the main idea?|Beavers build dams and lodges to live and stay safe.|Beavers have tails.;Ponds are wet.;Trees are tall.|The whole text explains what beavers build and why.',
    ] },
    { title: 'The Sharing Problem', text: 'Jake and Nia both wanted the last space puzzle. "I had it first!" said Jake. "But I asked first!" said Nia. Their friend Omar had an idea. "Why don\'t you build it together?" The two friends sat on the floor. Jake found the edge pieces. Nia found the planets. They finished in half the time.', qs: [
      '1|What did both kids want?|the last space puzzle|a red ball;a snack;a book|They both wanted the puzzle.',
      '2|Who had the idea to share?|Omar|Jake;Nia;the teacher|Omar said to build it together.',
      '3|"In half the time" means they were…|faster|slower;sadder;louder|Half the time means quicker.',
      '4|How did Jake and Nia probably feel at the end?|pleased|angry;lonely;scared|They worked well together and finished fast.',
      '5|What is the lesson of this story?|Working together can solve a problem.|Puzzles are too hard.;Always grab things first.;Never ask for help.|Sharing the puzzle helped both kids.',
    ] },
    { title: 'Why We Have Day and Night', text: 'Earth is always spinning, like a top. It takes one whole day to spin around once. When your side of Earth faces the sun, it is daytime. When your side turns away from the sun, it is night. The sun does not move around Earth. Earth\'s spin makes the sun seem to rise and set.', qs: [
      '1|How long does Earth take to spin once?|one day|one week;one hour;one year|It takes one whole day.',
      '2|When is it daytime for you?|when your side faces the sun|when the moon is out;when Earth stops;when it rains|Facing the sun means day.',
      '3|What does "seem" mean?|look like it is happening|be broken;go to sleep;get bigger|The sun only looks like it moves.',
      '4|What would happen if Earth stopped spinning?|Day and night would stop changing|It would always rain;The moon would fall;Stars would go out|Day and night come from Earth spinning.',
      '5|Which sentence fixes a mistake many people make?|The sun does not move around Earth.|Earth is always spinning.;It is night.;It takes one day.|The author corrects the idea that the sun moves around Earth.',
    ] },
  ],
  3: [
    { title: 'The Night Sky Club', text: 'Every Friday, the Night Sky Club met on the school field. Ms. Grant brought a telescope, and families brought blankets. One night, a boy named Arturo spotted a bright dot that did not twinkle. "Is that a star?" he asked. Ms. Grant smiled. "Stars twinkle because their light travels so far. That steady light is Jupiter, a planet." Arturo looked through the telescope and gasped. He could see four tiny dots beside Jupiter. "Those are some of its moons," said Ms. Grant. Arturo decided right then that he would study space when he grew up.', qs: [
      '1|Where did the club meet?|on the school field|in the library;at the beach;on a rooftop|They met on the school field.',
      '2|What did Arturo see next to Jupiter?|four tiny dots|a comet;a rocket;a rainbow|He saw four tiny dots, which were moons.',
      '3|What does "steady" mean in this story?|not changing or flickering|very fast;very dim;round|Jupiter\'s light did not twinkle; it was steady.',
      '4|How could Arturo tell the dot was not a star?|It did not twinkle.|It was red.;It was moving fast.;It was very small.|Ms. Grant explained that stars twinkle and planets shine steadily.',
      '5|What is the most important change in Arturo?|He decides to study space.|He gets a new blanket.;He loses his telescope.;He leaves the club.|Seeing Jupiter\'s moons made him want to study space.',
    ] },
    { title: 'Life Cycle of a Butterfly', text: 'A butterfly goes through four stages. First, a female lays tiny eggs on a leaf. Next, a caterpillar, also called a larva, hatches and eats and eats. As it grows, it sheds its skin several times. Then the caterpillar forms a hard case called a chrysalis. Inside, its body changes completely. Finally, an adult butterfly comes out, dries its wings, and flies away to find flowers.', qs: [
      '1|Where are butterfly eggs laid?|on a leaf|in water;in the ground;in a nest|A female lays eggs on a leaf.',
      '2|What is the third stage?|chrysalis|egg;caterpillar;adult|Egg, caterpillar, chrysalis, adult.',
      '3|What does "sheds" mean?|gets rid of an outer layer|eats quickly;sleeps;builds|It sheds its skin as it grows.',
      '4|Why does the caterpillar eat so much?|It needs energy to grow and change|It is bored;It is cold;It wants to fly|Growing needs lots of food.',
      '5|How is this text organized?|in order of steps|as a list of opinions;as a story with a problem;as questions and answers|It uses first, next, then, finally.',
    ] },
    { title: 'The Wind and the Kite', text: 'Grace built a kite from paper and sticks, but every time she ran, it crashed. She almost quit. Her grandmother watched and said, "A kite needs a tail for balance." Together they tied ribbon to the bottom. The next windy day, Grace let out the string slowly. The kite wobbled, then rose higher and higher until it was a speck against the clouds. "I\'m glad I didn\'t give up," Grace said.', qs: [
      '1|What did Grace build her kite from?|paper and sticks|plastic and wire;cloth and rope;cardboard and tape|She built it from paper and sticks.',
      '2|What did they tie to the kite?|ribbon for a tail|a bell;a rock;a light|They tied ribbon to the bottom.',
      '3|What does "speck" mean?|a tiny spot|a loud sound;a large hole;a strong wind|The kite was so high it looked like a tiny spot.',
      '4|What does "balance" help the kite do?|stay steady in the air|fall faster;change color;get heavier|The tail helps the kite stay steady.',
      '5|What is the theme of the story?|Don\'t give up; keep trying.|Kites are expensive.;Wind is dangerous.;Always build alone.|Grace almost quit but kept trying and succeeded.',
    ] },
    { title: 'Magnets at Work', text: 'A magnet pulls on things made of iron, such as paper clips and nails. It does not pull on wood, plastic, or glass. Every magnet has two ends, called poles: a north pole and a south pole. If you push two north poles together, they push apart. If you put a north pole near a south pole, they snap together. People use magnets in many places, from refrigerator doors to the speakers in headphones.', qs: [
      '1|Which object would a magnet pull?|a paper clip|a pencil;a glass cup;a plastic spoon|Paper clips have iron in them.',
      '2|What happens when two north poles meet?|They push apart.|They snap together.;They get hot.;Nothing happens.|Same poles push apart.',
      '3|What are "poles" in this text?|the two ends of a magnet|long sticks;cold places;parts of a flag|The two ends are called poles.',
      '4|What would happen if you held a north pole near a south pole?|They would pull together.|They would push apart.;They would break.;They would melt.|Opposite poles attract.',
      '5|Why does the author mention refrigerator doors and headphones?|to show magnets are used in everyday life|to sell headphones;to explain how doors are made;to tell a story|Those examples show magnets are common.',
    ] },
  ],
  4: [
    { title: 'Water Bottles on the Space Station', text: 'On the International Space Station, water is precious. Every drop must be carried up by rocket, and rockets are expensive to launch. So the crew recycles almost everything. Special machines collect moisture from the air, including the water astronauts breathe out and sweat. The machines clean this water until it is purer than most tap water on Earth. Astronauts like to joke, "Today\'s coffee is yesterday\'s coffee." The system is not perfect, but it saves tons of supplies and teaches engineers how to plan for longer trips, such as a future journey to Mars.', qs: [
      '1|Why is water precious on the space station?|It must be carried up by rocket.|It is too cold to drink.;Astronauts do not like water.;There is a river on board.|Every drop must be carried up by expensive rockets.',
      '2|Where does some of the recycled water come from?|the air the astronauts breathe out|ocean water;rain;melted moon ice|Machines collect moisture from the air, including breath.',
      '3|What does "precious" mean here?|very valuable|very dirty;very heavy;very cold|Water is valuable because it is hard to get.',
      '4|What does the joke about coffee mean?|The water is recycled over and over.|The coffee tastes bad.;Astronauts drink old coffee on purpose.;They have no fresh coffee.|Water from yesterday is cleaned and used again.',
      '5|Why does the author mention Mars?|to show why learning to recycle water matters for the future|to prove people live on Mars;to compare Mars and Earth\'s size;to describe Mars\'s weather|Longer trips will need even better recycling.',
    ] },
    { title: 'The Missing Trophy', text: 'The science fair trophy vanished on Monday morning. Principal Diaz found only a smear of blue paint on the empty shelf. "Who would take it?" whispered Jamal. His best friend, Priya, frowned. "Not who," she said. "Why." She noticed the art room door was open and wet blue paint covered a new mural of the solar system. In the center, where the sun belonged, sat the shiny gold trophy, glued to the wall. Mr. Chen, the art teacher, looked embarrassed. "It was the perfect sun," he admitted. "I meant to ask."', qs: [
      '1|What was found on the empty shelf?|a smear of blue paint|a note;a footprint;a broken lock|Principal Diaz found blue paint.',
      '2|Where was the trophy found?|in the center of a mural|in a trash can;in Priya\'s bag;on the roof|It was glued where the sun belonged.',
      '3|What does "vanished" mean?|disappeared|broke;sparkled;fell|The trophy was suddenly gone.',
      '4|What clue led Priya to the art room?|the blue paint|a map;a phone call;a smell of food|Blue paint on the shelf matched the wet paint in the art room.',
      '5|What is Priya\'s main strength in the story?|She thinks carefully about clues.|She runs fast.;She paints well.;She is loud.|She asks why and follows the evidence.',
    ] },
    { title: 'How Canyons Form', text: 'A canyon is a deep valley with steep sides. Most canyons are carved by rivers over millions of years. Moving water carries sand and small rocks, which scrape the riverbed like sandpaper. This wearing away of rock is called erosion. Little by little, the river cuts deeper. Wind, ice, and even plant roots also break down rock, a process called weathering. Together, weathering and erosion can turn flat land into a canyon so deep that the river at the bottom looks like a thin ribbon.', qs: [
      '1|What carves most canyons?|rivers|volcanoes;earthquakes;people|Most canyons are carved by rivers.',
      '2|How long does it take for a river to carve a canyon?|millions of years|a few days;one summer;about ten years|It takes millions of years.',
      '3|What is "erosion"?|the wearing away and moving of rock and soil|a kind of plant;rain falling;a type of map|Erosion is the wearing away of rock.',
      '4|Why does the author compare sand in the river to sandpaper?|Both scrape and wear things down.|Both are soft.;Both are made in factories.;Both are wet.|Sand in moving water scrapes rock like sandpaper.',
      '5|Which detail best supports the idea that canyons can be very deep?|The river at the bottom looks like a thin ribbon.|A canyon has steep sides.;Plant roots break rock.;Water carries sand.|Seeing the river as a thin ribbon shows the great depth.',
    ] },
    { title: 'The Tortoise Who Wanted Wings', text: 'Long ago, a tortoise watched the geese fly south and sighed. "If only I had wings, I could see the whole world." Two kind geese offered help. They held a stick in their beaks, and the tortoise bit the middle. Up they flew! Below, animals pointed and laughed at the strange sight. The proud tortoise wanted to shout, "This was my idea!" But he remembered the geese\'s warning: "Keep your mouth closed." He stayed quiet, landed safely, and learned that sometimes the wisest words are the ones you don\'t say.', qs: [
      '1|What did the tortoise wish for?|wings|a faster shell;a new home;more food|He wished he had wings.',
      '2|How did the tortoise fly?|He bit a stick the geese carried.|He built wings.;He rode on a cloud.;He jumped from a hill.|He held the stick in his mouth.',
      '3|What does "proud" mean in this story?|wanting others to notice and praise you|tired;scared;hungry|He wanted to shout that it was his idea.',
      '4|What would have happened if the tortoise had shouted?|He would have fallen.|The geese would fly faster.;The animals would cheer.;He would grow wings.|Opening his mouth would mean letting go of the stick.',
      '5|What is the moral of this tale?|Sometimes it is wise to stay quiet.|Always brag about your ideas.;Geese are unkind.;Tortoises can fly.|He learned the wisest words are sometimes unsaid.',
    ] },
  ],
  5: [
    { title: 'Why Astronauts Float', text: 'Many people think astronauts float because there is no gravity in space. That is not true. At the height where the space station orbits, Earth\'s gravity is still about ninety percent as strong as on the ground. Astronauts float because the station and everyone inside are falling around Earth together. The station moves sideways so fast, about 17,500 miles per hour, that as it falls toward Earth, the curved surface drops away beneath it. It keeps falling but never hits the ground. Because the astronauts fall at the same rate as their spacecraft, they feel weightless, just as you would feel for a moment on a roller coaster\'s first big drop.', qs: [
      '1|About how strong is gravity where the space station orbits?|about 90 percent as strong as on the ground|zero;about 10 percent as strong;twice as strong|Gravity there is still about ninety percent as strong.',
      '2|How fast does the station move sideways?|about 17,500 miles per hour|about 175 miles per hour;about 1,750 miles per hour;about 175,000 miles per hour|The text says about 17,500 miles per hour.',
      '3|What does "orbits" mean?|travels in a path around something|spins in place;falls straight down;stops moving|The station orbits, or circles, Earth.',
      '4|Why don\'t the astronauts fall to the floor of the station?|They and the station fall at the same rate.|There is no gravity in space.;Magnets hold them up.;The air is too thick.|Everything is falling together, so they feel weightless.',
      '5|Why does the author begin with a common belief?|to correct a misconception|to tell a funny story;to describe a roller coaster;to persuade people to become astronauts|The text starts with a wrong idea and then explains the truth.',
    ] },
    { title: 'Letter from Camp Polaris', text: 'Dear Abuela, Camp Polaris is not what I expected. On the first day, I was nervous because I did not know anyone, and the rocket-building challenge seemed impossible. My team\'s first model wobbled and crashed into a tree. I wanted to quit. Then my partner, Dev, pointed out that our fins were uneven. We measured carefully, used lighter cardboard, and tested again. Yesterday our rocket soared higher than any other! Coach Lee said our notebook was the best because we wrote down every mistake and what we learned from it. I never thought I would be proud of a crash. Love, Marisol', qs: [
      '1|What happened to the team\'s first rocket?|It crashed into a tree.|It won first place.;It got lost.;It never launched.|The first model wobbled and crashed into a tree.',
      '2|What problem did Dev notice?|The fins were uneven.|The rocket was too short.;They had no fuel.;The cardboard was wet.|Dev pointed out the uneven fins.',
      '3|What does "soared" mean?|flew high|fell quickly;broke apart;spun around|The rocket went higher than any other.',
      '4|Why did Coach Lee praise their notebook?|They recorded mistakes and what they learned.|It had the neatest handwriting.;It was the longest.;It had colorful drawings.|They wrote down every mistake and lesson.',
      '5|What does Marisol mean by "I never thought I would be proud of a crash"?|Failing taught her how to succeed.|She likes breaking things.;She wanted the rocket to crash.;The crash won a prize.|The crash led to the learning that made the rocket succeed.',
    ] },
    { title: 'Should Our School Have a Garden?', text: 'Our school should build a vegetable garden. First, a garden is an outdoor classroom. Students can measure plant growth in math, study life cycles in science, and write observation journals. Second, gardens encourage healthy eating; studies have found that children who grow vegetables are more willing to taste them. Some people worry that a garden costs too much. However, local stores often donate seeds and tools, and parent volunteers can help on weekends. A garden is a small investment that grows big rewards.', qs: [
      '1|What does the author want the school to build?|a vegetable garden|a new gym;a library;a playground|The author argues for a vegetable garden.',
      '2|According to the author, who could donate seeds and tools?|local stores|the principal;students;the city zoo|Local stores often donate seeds and tools.',
      '3|What does "investment" mean here?|something you spend on now to gain later|a kind of vegetable;a school rule;a garden tool|A small investment that grows big rewards.',
      '4|How does the author answer people who worry about cost?|by naming ways to get help with supplies and work|by saying cost does not matter;by asking for more money;by ignoring the concern|Donations and volunteers reduce cost.',
      '5|What is the author\'s main purpose?|to persuade readers|to entertain readers with a story;to explain how seeds grow;to describe a garden in detail|The text gives reasons to convince readers.',
    ] },
    { title: 'Ice Giants', text: 'Uranus and Neptune are often called the ice giants. Unlike Jupiter and Saturn, which are mostly hydrogen and helium gas, the ice giants contain large amounts of water, ammonia, and methane. Scientists call these materials "ices," even though deep inside the planets they are hot, dense fluids, not frozen solids. Methane in the upper atmosphere absorbs red light, which is why both planets look blue. Only one spacecraft, Voyager 2, has ever visited them, flying past Uranus in 1986 and Neptune in 1989. Many scientists hope to send a new mission to study these distant worlds up close.', qs: [
      '1|Which two planets are called ice giants?|Uranus and Neptune|Jupiter and Saturn;Mars and Venus;Earth and Mars|Uranus and Neptune are the ice giants.',
      '2|Which spacecraft has visited the ice giants?|Voyager 2|Apollo 11;Hubble;Curiosity|Only Voyager 2 has visited them.',
      '3|What does "absorbs" mean in this text?|takes in|reflects back;creates;freezes|Methane takes in red light.',
      '4|Why are the "ices" not really ice?|Deep inside, they are hot, dense fluids.|They melted long ago.;They are made of rock.;They are only on the surface.|The text says they are hot fluids, not frozen solids.',
      '5|Which sentence explains why the planets look blue?|Methane in the upper atmosphere absorbs red light.|Uranus and Neptune are often called the ice giants.;Only one spacecraft has visited them.;Many scientists hope to send a new mission.|Removing red light leaves blue.',
    ] },
  ],
};

const PASSAGE_HINT = {
  1: 'Look back at the story. Find the sentence with the answer.',
  2: 'Look back at the text. Which part tells this?',
  3: 'Read the sentence with the word. What clues are around it?',
  4: 'The answer isn\'t said directly. Use clues from the text and what you know.',
  5: 'Think about the whole text. What is the author trying to do or teach?',
};

// ---------- Pre-K and K
function rhymeQ(c) {
  const [set, ...others] = shuffle(c.rng, RHYMES);
  const [target, match] = shuffle(c.rng, set);
  const wrongs = others.slice(0, 3).map((s) => s[0]);
  const { choices, answer } = buildChoices(c.rng, { text: match[0], emoji: match[1] }, wrongs.map(([t, e]) => ({ text: t, emoji: e })), 3);
  return {
    skill: 'RHYME', prompt: `Which one rhymes with ${target[0]}?`, say: `Which one rhymes with ${target[0]}? ${choices.map((x) => x.text).join(', ')}.`,
    visual: { type: 'emoji', items: [target[1]], label: target[0] }, choices, answer, choiceStyle: 'picture',
    hint: `Rhyming words sound the same at the end: ${target[0]}… ${match[0].slice(-2)}?`, explain: `${target[0]} and ${match[0]} rhyme.`,
  };
}
function firstSoundQ(c) {
  const [snd, ...rest] = shuffle(c.rng, Object.keys(SOUNDS));
  const [target, match] = shuffle(c.rng, SOUNDS[snd]);
  const wrongs = rest.slice(0, 3).map((k) => pick(c.rng, SOUNDS[k]));
  const { choices, answer } = buildChoices(c.rng, { text: match[0], emoji: match[1] }, wrongs.map(([t, e]) => ({ text: t, emoji: e })), 3);
  return {
    skill: 'FIRST_SOUND_MATCH', prompt: `Which one starts like ${target[0]}?`, say: `Which one starts with the same sound as ${target[0]}? ${choices.map((x) => x.text).join(', ')}.`,
    visual: { type: 'emoji', items: [target[1]], label: target[0] }, choices, answer, choiceStyle: 'picture',
    hint: `Say ${target[0]} slowly. Listen to the very first sound.`, explain: `${target[0]} and ${match[0]} start with the same sound.`,
  };
}
function readWordQ(c) {
  const [target, ...rest] = shuffle(c.rng, WORDS_K);
  const { choices, answer } = buildChoices(c.rng, { text: target[0], emoji: target[1] }, rest.slice(0, 2).map(([t, e]) => ({ text: t, emoji: e })), 3);
  return {
    skill: 'READ_CVC', prompt: 'Read the word. Tap its picture.', say: 'Read the word. Then tap the picture that matches.',
    visual: { type: 'big', text: target[0] }, choices, answer, choiceStyle: 'picture', hideLabels: true,
    hint: `Sound it out: ${target[0].split('').join('… ')}.`, explain: `This word says ${target[0]}.`,
  };
}
function riddleQ(c) {
  const line = pick(c.rng, RIDDLES_K.filter((l) => !c.recent.includes(l.split('|')[0])).concat(c.recent.length >= RIDDLES_K.length ? RIDDLES_K : []));
  const q = lineQ(c.rng, c.grade, line, { skill: 'READ_SENTENCES', hint: 'Read each clue. Which picture fits every clue?' });
  return { ...q, say: `${q.prompt} What is it?`, visual: { type: 'passage', text: q.prompt }, prompt: 'What is it?', key: line.split('|')[0] };
}
function storyQ(c, level) {
  const s = pick(c.rng, STORIES_EARLY);
  const line = s.qs.find(([l]) => l === level)[1];
  const q = lineQ(c.rng, c.grade, line, { skill: 'LISTEN_STORY', hint: 'Listen to the story again. Tap 🔊.' });
  return { ...q, say: `${s.text} ${q.prompt}`, visual: { type: 'passage', title: s.title, text: s.text }, key: `${s.title}:${level}` };
}

// ---------- Grades 1-5
function passageQ(c) {
  const all = P[c.grade];
  const fresh = all.filter((p) => !c.recent.includes(`${p.title}:${c.level}`));
  const p = pick(c.rng, fresh.length ? fresh : all);
  const line = p.qs.find((l) => l.startsWith(`${c.level}|`)).slice(2);
  const q = lineQ(c.rng, c.grade, line, { skill: `COMPREHENSION_L${c.level}`, hint: PASSAGE_HINT[c.level] });
  return { ...q, visual: { type: 'passage', title: p.title, text: p.text }, say: `${p.title}. ${p.text} ${q.prompt}`, key: `${p.title}:${c.level}` };
}

const GEN = {
  PK: { 1: rhymeQ, 2: firstSoundQ, 3: (c) => storyQ(c, 3), 4: (c) => storyQ(c, 4), 5: (c) => storyQ(c, 5) },
  K: { 1: rhymeQ, 2: firstSoundQ, 3: readWordQ, 4: riddleQ, 5: (c) => storyQ(c, 3 + Math.floor(c.rng() * 3)) },
};

export function generate(grade, level, rng, recent = []) {
  const c = { grade, level, rng, recent };
  const q = GEN[grade] ? GEN[grade][level](c) : passageQ(c);
  return { ...q, skill: `READ.${gradeCode(grade)}.${q.skill}` };
}

/** Exposed for tests. */
export const _data = { P, STORIES_EARLY, RIDDLES_K };

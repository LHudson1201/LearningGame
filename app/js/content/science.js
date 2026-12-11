// Science: Discovery Planet. Topics follow docs/science.md (Head Start ELOF for Pre-K, NGSS K-5),
// with wrong answers built from the common misconceptions listed there.
// Lines: "prompt | answer | wrong1 ; wrong2 ; wrong3 | explanation"
import { gradeCode } from '../util.js';
import { bankQ } from './bank.js';

const B = {
  PK: {
    1: [
      'Which one is alive?|flower~🌸|rock~🪨;car~🚗|A flower is alive. It grows and needs water.', 'Which one is alive?|dog~🐶|ball~⚽;chair~🪑|A dog is alive. It eats and grows.',
      'Which one is alive?|tree~🌳|robot~🤖;spoon~🥄|A tree is alive. Cosmo the robot is not!', 'Which one is alive?|fish~🐟|boat~⛵;shoe~👟|A fish is alive. It swims and eats.',
    ],
    2: [
      'What do you use to see?|eyes~👀|nose~👃;ears~👂|You see with your eyes.', 'What do you use to smell?|nose~👃|eyes~👀;hand~✋|You smell with your nose.',
      'What do you use to hear?|ears~👂|mouth~👄;feet~🦶|You hear with your ears.', 'What do you use to taste?|tongue~👅|ears~👂;eyes~👀|You taste with your tongue.',
      'What do you use to touch?|hands~✋|nose~👃;ears~👂|You touch with your hands.',
    ],
    3: [
      'What should you wear when it snows?|mittens~🧤|sandals~🩴;sunglasses~🕶️|Mittens keep your hands warm in the snow.', 'What do you need when it rains?|umbrella~☂️|fan~🪭;sun hat~👒|An umbrella keeps you dry.',
      'What is the weather?~☀️|sunny~☀️|rainy~🌧️;snowy~❄️|The sun is out. It is sunny.', 'What is the weather?~🌧️|rainy~🌧️|sunny~☀️;windy~🌬️|Rain is falling. It is rainy.',
      'What is the weather?~❄️|snowy~❄️|sunny~☀️;rainy~🌧️|Snow is falling. It is snowy.',
    ],
    4: [
      'What do animals need to live?|food and water~🥕|toys~🧸;shoes~👟|Animals need food, water, and air.', 'What do plants need to grow?|water~💧|candy~🍬;a hat~🎩|Plants need water and light.',
      'What does a baby bird live in?|a nest~🪺|a cave~🕳️;a box~📦|Baby birds live in nests.', 'Where does a fish live?|in water~🌊|in a tree~🌳;in the sand~🏜️|Fish live in water.',
    ],
    5: [
      'When can you see the stars?|at night~🌙|at lunch~🥪;in the morning~🌅|Stars shine at night when the sky is dark.', 'What is in the sky in the daytime?|the sun~☀️|the stars~⭐;a bed~🛏️|The sun lights the day.',
      'What will happen if you push a ball?|it rolls~⚽|it sings~🎤;it melts~💧|A push makes a ball roll.', 'Will a rock sink or float in water?|sink~⬇️|float~⬆️|A rock is heavy for its size, so it sinks.',
      'Will a leaf sink or float in water?|float~⬆️|sink~⬇️|A leaf is light, so it floats.',
    ],
  },
  K: {
    1: [
      'You push a toy car. What happens?|It moves away from you.|It moves toward you.;It gets bigger.|A push moves things away.', 'You pull a wagon. Which way does it move?|toward you|away from you;up in the air|A pull moves things toward you.',
      'Which push will make a ball go farther?|a big push~💪|a tiny push~🤏;no push~✋|A bigger push makes a bigger change.', 'Two balls bump. What happens?|they change direction|they disappear;they turn into rocks|Collisions change how things move.',
    ],
    2: [
      'What do all animals need?|food, water, and air|toys and games;shoes and hats|Animals need food, water, and air to live.', 'What do plants need to grow?|sunlight and water|candy and juice;darkness and toys|Plants need light and water.',
      'Why do squirrels dig holes?|to hide food~🐿️|to take a bath~🛁;to sleep~😴|Squirrels bury nuts to eat later.', 'What do beavers build?|dams~🦫|nests in trees~🪺;sand castles~🏰|Beavers build dams with sticks and mud.',
      'Which one helps the Earth?|recycling~♻️|littering~🗑️;wasting water~🚿|Recycling helps the Earth.',
    ],
    3: [
      'What warms the ground on a sunny day?|the sun~☀️|the moon~🌙;the clouds~☁️|Sunlight warms Earth\'s surface.', 'Where is the sand cooler on a sunny day?|in the shade~⛱️|in the sun~☀️;on a hot road~🛣️|Shade blocks sunlight, so it is cooler.',
      'What can you build to make shade?|a tent~⛺|a snowman~⛄;a puddle~💧|A tent blocks the sunlight.', 'Which is hotter at noon in summer?|a sidewalk in the sun|grass in the shade;a pond in the shade|Sunlight makes surfaces hot.',
    ],
    4: [
      'Why do we listen to weather forecasts?|to get ready for storms|to make it rain;to stop the wind|Forecasts help us prepare.', 'What should you do if there is a thunderstorm?|go inside~🏠|swim in a pool~🏊;fly a kite~🪁|Stay safe inside during storms.',
      'Which season is usually the coldest?|winter~❄️|summer~☀️;spring~🌷|Winter is usually the coldest season.', 'What is a tornado?|a spinning windstorm~🌪️|a kind of rain cloud~☁️;a rainbow~🌈|A tornado is a spinning column of wind.',
    ],
    5: [
      'A bear lives in a forest because…|it finds food and shelter there|it likes trees to be tall;forests are quiet|Animals live where they can meet their needs.',
      'What do you do first to solve a problem?|ask a question about it|give up;pick a random answer|Engineers start by asking questions.',
      'You want to keep a snowman from melting. Which is best?|build it in the shade|build it in the sun;give it a hat only|Shade keeps it cooler.',
      'A fish lives in water because…|it breathes with gills in water|it likes to be wet;it cannot see on land|Fish need water to breathe.',
    ],
  },
  1: {
    1: [
      'What makes sound?|something vibrating, or shaking quickly|something sleeping;something cold;something dark|Sound is made when things vibrate.',
      'You pluck a guitar string. What does the string do?|vibrates|melts;freezes;disappears|The string shakes quickly and makes sound.',
      'Which helps you see in a dark room?|turning on a light|closing your eyes;being quiet;wearing a hat|We can only see objects when there is light.',
      'Can you see anything in a totally dark room?|No, you need light to see.|Yes, your eyes make light.;Yes, if you try hard.;Only red things.|Eyes need light to see.',
    ],
    2: [
      'Which material lets ALL light through?|clear glass|wood;a brick;cardboard|Clear glass is transparent.', 'Which material blocks all light?|a wooden door|clear plastic wrap;a window;water|Wood is opaque.',
      'What does a mirror do to light?|reflects it, or bounces it back|eats it;makes it hot;turns it into sound|Mirrors reflect light.', 'Wax paper lets some light through. It is…|translucent|transparent;opaque;shiny|Translucent things let some light through.',
    ],
    3: [
      'How does a turtle\'s shell help it survive?|It protects its body.|It helps it fly.;It keeps it hungry.;It makes noise.|A hard shell protects the turtle.',
      'What do a plant\'s roots do?|take in water and hold the plant in place|make flowers;catch bugs;make seeds fly|Roots take up water and anchor the plant.',
      'Why do baby birds chirp loudly?|to tell parents they need food|to scare the moon;to make rain;to sleep|Parents respond to babies\' calls.',
      'A puppy looks like its parents but…|not exactly the same|exactly the same;like a cat;like a bird|Young animals are like, but not exactly like, their parents.',
      'People copied burrs that stick to fur to invent…|hook-and-loop fasteners|rockets;umbrellas;pencils|Copying nature to solve problems is called biomimicry.',
    ],
    4: [
      'Where does the sun rise?|in the east|in the west;in the north;it never rises|The sun appears to rise in the east and set in the west.',
      'Why does the sun seem to move across the sky?|Earth spins.|The sun moves around Earth.;Clouds push it.;The moon pulls it.|Earth\'s spin makes the sun seem to move.',
      'Which season has the most hours of daylight?|summer|winter;fall;all are the same|Days are longest in summer.',
      'The moon seems to change shape. This repeating pattern is called…|moon phases|moon melting;moon sleeping;moon storms|The moon goes through phases about every month.',
    ],
    5: [
      'You see the moon during the day sometimes. Is that normal?|Yes, the moon can be seen in daytime.|No, it is only out at night.;No, that is the sun.;Only in winter.|The moon is often visible in the daytime sky.',
      'Which is a star?|the sun|the moon;Earth;Mars|The sun is the closest star to Earth.',
      'How could you send a message far without talking?|flash a light|whisper;close your eyes;sit still|People use light and sound to communicate over distance.',
      'A whale lives in the ocean. Is a whale a fish?|No, it is a mammal that breathes air.|Yes, it swims.;Yes, it has fins.;No, it is a bird.|Whales breathe air and feed milk to their young.',
    ],
  },
  2: {
    1: [
      'Which property describes how something feels?|texture|color;size;shape|Texture is how something feels: rough, smooth, soft.',
      'Which material is best for a raincoat?|plastic|paper;cotton balls;cardboard|Plastic keeps water out.',
      'Which material bends easily?|rubber|glass;stone;brick|Rubber is flexible.', 'Which object is hard?|a rock|a pillow;a sponge;a cotton ball|A rock is hard.',
    ],
    2: [
      'Ice melts into water. Can it change back?|Yes, freeze it again.|No, never.;Only if you add sugar.;Only in the dark.|Melting is a change that can be reversed.',
      'You cook an egg. Can it become raw again?|No, cooking cannot be undone.|Yes, put it in the fridge.;Yes, add water.;Yes, shake it.|Some changes caused by heat can\'t be reversed.',
      'What happens to chocolate in a hot car?|It melts.|It freezes.;It grows.;It turns into gas right away.|Heat makes chocolate melt.',
      'A tower of blocks is taken apart. What can you do with the pieces?|build something new|nothing;turn them to water;make them disappear|Small pieces can be rebuilt into new things.',
    ],
    3: [
      'How do bees help plants?|They carry pollen from flower to flower.|They water the plants.;They eat the roots.;They make the soil.|Bees pollinate flowers.',
      'How can animals help spread seeds?|Seeds stick to their fur or are eaten and dropped.|They plant them with shovels.;They throw them.;They bury rocks.|Animals move seeds to new places.',
      'What do plants need to grow?|sunlight and water|only soil;darkness;candy|Plants need light and water.',
      'Where do plants get their food?|They make it using sunlight, air, and water.|They eat soil.;They eat bugs only.;People feed them.|Plants make their own food. They do not eat soil.',
    ],
    4: [
      'Which Earth event happens FAST?|an earthquake|a canyon forming;a mountain wearing down;a river shaping rock|Earthquakes happen in seconds.',
      'Which Earth change happens SLOWLY?|a river carving a canyon|a volcano erupting;a landslide;an earthquake|Canyons take a very long time to form.',
      'How can you slow wind from blowing soil away?|plant grass and trees|dig holes;remove plants;pour sand|Plant roots hold soil in place.',
      'Which form is water in a glacier?|solid ice|liquid;gas;sand|Glaciers are made of ice.',
    ],
    5: [
      'On a map, the blue areas usually show…|water|mountains;cities;roads|Maps often use blue for oceans, lakes, and rivers.',
      'Which habitat has the most kinds of plants and animals?|a rainforest|a parking lot;a desert rock;an ice sheet|Rainforests have huge biodiversity.',
      'A cactus has thick stems that store water. This helps it live in…|the desert|the ocean;the arctic;a pond|Storing water helps in dry places.',
      'A polar bear has thick fur and fat. This helps it live…|in the cold arctic|in the desert;in a rainforest;in a lake|Thick fur and fat keep it warm.',
    ],
  },
  3: {
    1: [
      'Two teams pull a rope equally hard. What happens?|The rope doesn\'t move.|The rope moves left.;The rope breaks.;The rope floats.|Balanced forces cause no change in motion.',
      'A magnet can pull a paper clip without touching it. This is because…|magnetic force can act at a distance|the clip is sticky;wind pushes it;the clip is light|Magnets work without touching.',
      'Which pair of magnet ends will push apart?|north and north|north and south;south and north;north and iron|Like poles repel.',
      'You rub a balloon on your hair and it sticks to the wall. This is…|static electricity|magnetism;gravity;glue|Rubbing builds up an electric charge.',
    ],
    2: [
      'What are the stages of a frog\'s life cycle?|egg, tadpole, froglet, frog|egg, caterpillar, chrysalis, frog;seed, sprout, frog;baby, child, frog|Frogs grow from eggs to tadpoles to frogs.',
      'What happens at the end of every life cycle?|Living things reproduce and eventually die.|They turn into rocks.;They live forever.;They become stars.|All organisms are born, grow, reproduce, and die.',
      'A puppy has spots like its mother. This trait was…|inherited from its parents|learned at school;caused by the sun;chosen by the puppy|Traits are passed from parents.',
      'A plant grows tall but leans toward a window. Leaning is caused by…|the environment (light)|its parents;magnets;wind only|The environment shapes some traits.',
    ],
    3: [
      'Which is a fossil?|a footprint preserved in rock|a fresh leaf;a plastic toy;a puddle|Fossils include tracks, imprints, shells, and bones.',
      'A fish fossil is found on a mountain. What does that tell us?|Water once covered that land.|Fish can climb.;Mountains are made of fish.;Someone carried it there.|Fossils show what environments were like long ago.',
      'Why do wolves hunt in packs?|Working together helps them survive.|They are lonely.;Packs are faster than cars.;They are lost.|Groups help animals find food and stay safe.',
      'A pond dries up. What happens to the fish?|They may not survive.|They grow legs.;They fly away.;They live in the mud forever.|Changes in the environment affect which living things can survive.',
    ],
    4: [
      'Which tool measures temperature?|thermometer|ruler;scale;rain gauge|A thermometer measures how hot or cold it is.',
      'A city has hot summers and cold, snowy winters every year. This describes its…|climate|weather today;forecast;season|Climate is the usual weather over many years.',
      'What can reduce damage from flooding?|building levees and flood walls|cutting down trees;paving more roads;removing drains|Levees hold back floodwater.',
      'Why is it usually warmer near the equator?|It gets more direct sunlight.|It is closer to the moon.;It has more people.;It has no clouds.|Direct sunlight heats more.',
    ],
    5: [
      'You want to test if plants grow better with more light. What should be the same for every plant?|water, soil, and plant type|the amount of light;nothing;only the pot color|A fair test changes only one variable.',
      'Do heavier objects fall faster than lighter ones?|No, without air pushing on them they fall at the same rate.|Yes, always.;Only on Monday.;Yes, twice as fast.|Gravity pulls all objects at the same rate. Air can slow light, flat things.',
      'An engineer designs a bridge. "Constraints" are…|limits, like cost or materials|ideas;bridges;answers|Constraints are limits on a design.',
      'Why do some animals of the same kind survive better than others?|Some have traits that help them in their environment.|They are luckier.;They are older.;They are louder.|Variation in traits can give survival advantages.',
    ],
  },
  4: {
    1: [
      'A ball rolls faster. What happens to its energy?|It has more energy.|It has less energy.;It has no energy.;Energy turns to water.|Faster objects have more energy of motion.',
      'Which way does heat move?|from warmer things to cooler things|from cooler to warmer;it doesn\'t move;only up|Heat flows from warm to cool. Cold isn\'t a thing that moves.',
      'Which is a renewable energy source?|wind|coal;oil;natural gas|Wind won\'t run out.', 'A flashlight changes stored electrical energy into…|light|sound only;water;air|Batteries power a bulb that gives light.',
    ],
    2: [
      'How do we see a book?|Light reflects off the book into our eyes.|Light comes out of our eyes.;The book glows.;We feel it with our eyes.|We see because light bounces off objects into our eyes.',
      'The height of a wave is called its…|amplitude|wavelength;speed;color|Amplitude is how tall a wave is.',
      'The distance from one wave peak to the next is the…|wavelength|amplitude;height;sound|Wavelength is peak-to-peak distance.',
      'Morse code uses dots and dashes to…|send information as a pattern|make music;measure heat;grow plants|Patterns can carry information.',
    ],
    3: [
      'What is the job of a plant\'s stem?|carry water and hold up the plant|make sound;catch bugs;store rocks|Stems support plants and move water.',
      'What does an owl\'s large eyes help it do?|see at night|swim;dig;stay warm|Big eyes gather more light.',
      'Which is an internal structure?|heart|fur;feathers;shell|The heart is inside the body.',
      'Why does a rabbit run when it hears a fox?|It senses danger and responds.|It wants to race.;It is hungry.;It is lost.|Animals take in information through senses and respond.',
    ],
    4: [
      'In layers of rock, which layer is usually oldest?|the bottom layer|the top layer;the middle layer;all the same|Layers build up over time, so older ones are lower.',
      'Wind, water, ice, and plant roots breaking rock into smaller pieces is called…|weathering|erosion;eruption;evaporation|Weathering breaks rock down.',
      'Moving broken rock and soil to a new place is called…|erosion|weathering;melting;freezing|Erosion carries pieces away.',
      'Where do many volcanoes and earthquakes happen?|along the edges of Earth\'s plates|in the middle of oceans only;randomly everywhere;only near the poles|Maps show patterns along plate edges.',
    ],
    5: [
      'Which is a non-renewable resource?|coal|sunlight;wind;flowing water|Coal takes millions of years to form.',
      'How can a town reduce damage from earthquakes?|build stronger buildings|build taller towers of glass;remove all trees;dig deeper holes|Earthquake-resistant buildings save lives.',
      'Shells are found as fossils in desert rock. What does this suggest?|The area was once under water.|Shells grow in sand.;Birds dropped them.;The desert is new.|Fossils show past environments.',
      'Burning fossil fuels for energy can…|pollute the air|clean the air;make more fossil fuels;stop climate change|Burning fuels releases pollution.',
    ],
  },
  5: {
    1: [
      'Sugar dissolves in water and you can\'t see it. Where did it go?|The tiny particles are still in the water.|It disappeared.;It turned into air.;It sank and vanished.|Matter is made of particles too small to see.',
      'You melt a 100-gram ice cube. How much does the water weigh?|100 grams|50 grams;0 grams;200 grams|Mass stays the same when matter changes form.',
      'Mixing baking soda and vinegar makes bubbles. This shows…|a new substance formed|nothing changed;matter vanished;a solid melted|Gas bubbles are a sign of a new substance.',
      'Which property could identify a metal?|it conducts electricity|it smells good;it is purple;it is soft|Many metals conduct electricity.',
    ],
    2: [
      'Where did the energy in your food come from originally?|the sun|the fridge;the soil;the moon|Plants capture energy from sunlight.',
      'Plants get most of the material they need to grow from…|air and water|soil;rocks;sunlight alone|Plants build their bodies from carbon dioxide in the air and water.',
      'In a food web, a mushroom that breaks down dead logs is a…|decomposer|producer;predator;herbivore|Decomposers return matter to the soil.',
      'Grass → rabbit → hawk. The grass is the…|producer|consumer;decomposer;predator|Producers make their own food.',
    ],
    3: [
      'Most of Earth\'s water is…|salt water in the oceans|fresh water in lakes;ice on mountains;water in clouds|About 97% of Earth\'s water is salty ocean water.',
      'Which "sphere" includes all the air around Earth?|atmosphere|geosphere;hydrosphere;biosphere|The atmosphere is the layer of gases.',
      'Rain wears away a mountain. Which spheres interact?|hydrosphere and geosphere|biosphere and atmosphere;only the geosphere;none|Water (hydrosphere) shapes rock (geosphere).',
      'Which is a way to protect Earth\'s fresh water?|fix leaky pipes and avoid polluting|dump trash in rivers;water lawns at noon;leave taps running|Communities protect water by using less and keeping it clean.',
    ],
    4: [
      'Why does the sun look brighter than other stars?|It is much closer to Earth.|It is the biggest star in the universe.;It is the only star.;It is on fire.|The sun is closer than any other star.',
      'Which way does gravity pull objects on Earth?|toward Earth\'s center|toward the sun;sideways;away from Earth|Gravity pulls objects "down," toward Earth\'s center.',
      'Why do we have day and night?|Earth spins on its axis.|The sun goes around Earth.;Clouds block the sun.;The moon covers the sun.|Earth turns once about every 24 hours.',
      'Your shadow is shortest at…|around noon|early morning;sunset;midnight|The sun is highest near noon.',
    ],
    5: [
      'What causes Earth\'s seasons?|the tilt of Earth\'s axis|Earth getting closer to the sun;the moon;clouds|The tilt changes how directly sunlight hits us.',
      'Why do we see different constellations in winter and summer?|Earth moves around the sun.|Stars move around Earth.;Stars turn off.;Clouds hide them.|As Earth orbits, the night side faces different stars.',
      'About how long does Earth take to orbit the sun?|one year|one day;one month;one week|One trip around the sun takes about 365 days.',
      'Which planet is closest to the sun?|Mercury|Venus;Earth;Mars|The order is Mercury, Venus, Earth, Mars…',
    ],
  },
};

const HINT = {
  PK: 'Think about what you see every day.', K: 'Think about what happens when you try it.',
  1: 'Think about light, sound, and patterns in the sky.', 2: 'Think about what things are made of and how they change.',
  3: 'Think about forces, life cycles, and how living things survive.', 4: 'Think about energy, waves, and how Earth changes.',
  5: 'Think about particles, energy from the sun, and Earth in space.',
};

export function generate(grade, level, rng, recent = []) {
  const q = bankQ(rng, grade, B[grade][level], { skill: `SCI_L${level}`, hint: HINT[grade] }, recent);
  return { ...q, skill: `SCI.${gradeCode(grade)}.${q.skill}` };
}
export const _data = B;

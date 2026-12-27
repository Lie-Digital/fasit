// Laget av sprak/bygg.js. Ikke rediger her.
// Cards for the special rounds. Four tone levels where a list is split: family, friends, party, over 18
const QUIZ = [], TALL = [], PASTAND = [], TIDSLINJE = [], HINT = [], FELLES = [], TABELLER = [], AARSTALL = [], JUL = [], FAKTA = [], FYLL = [], HINTVAR = {};
const HVEM = ['Who would survive the shortest time alone on an island?','Who replies “on my way” while still in bed?','Who would fall for an obvious scam message?','Who will become famous for something completely pointless?','Who has the most unread messages?','Who would get lost with a map in their hand?','Who laughs first when everyone is supposed to be serious?','Who would talk their way out of a speeding ticket?','Who secretly googles the answer?','Who would make a terrible prime minister?','Who gets to the dinner table first?','Who has the most tabs open on their phone?','Who would cry at an advert?','Who would win an argument with a wall?','Who has bought something they’ve never used?','Who would volunteer to go to Mars?','Who is best at keeping a secret?','Who would sign up for a reality show?','Who makes the most fuss when they’re ill?','Who falls asleep first on film night?','Who would start a band without being able to play?','Who has the strangest taste in music?','Who would last longest without a phone?','Who talks to animals the most?','Who would forget their own birthday?','Who packs too much for a weekend away?','Who would read the instructions first?','Who will have a statue of themselves one day?','Who would fool everyone in The Saboteur?','Who takes the most photos of their food?','Who would lose to a ten-year-old at chess?','Who is most likely to object to the answer?'];
const OPPDRAG = ['Say the alphabet backwards from J to A without a mistake.','Stand on one leg while you name ten capital cities.','Tell a joke that makes at least one person laugh within 30 seconds.','Draw the judge with your eyes closed, well enough that your team can tell who it is.','Commentate on what the person next to you is doing, as if it were a World Cup final.','Talk about toast for 30 seconds without saying “um” or stopping.','Name seven animals beginning with S in 30 seconds.','Get everyone round the table to yawn within one minute.','Present a serious news bulletin about whatever is on the table.','Clap the rhythm of a well-known song so that somebody recognises it.','Say “Red lorry, yellow lorry” five times without a mistake.','Balance a spoon on your nose for ten seconds.','Sell the judge an ordinary fork in 30 seconds.','Name eight countries in Europe and their capitals.','Walk like three different animals. Your team has to recognise them all.','Count down from 50 to 0 in threes, as far as you can get, without a mistake.','Stay completely serious for 30 seconds while the others try to make you laugh.','Make up a rhyme about everyone on your team.','Repeat an eight-word sentence that the judge makes up, backwards.','Build a tower of five things that stays up for ten seconds.'];
const OPPDRAG_MER = [[], ['Read out the last message you sent, in a dramatic voice.','Let your team write your status update, without posting it.','Give a speech in defence of your worst habit.','Make an advert for the person on your right.','Ring somebody and sing Happy Birthday, even if it isn’t their birthday.'], ['Invent a dance with a name and teach it to everyone in 60 seconds.','Give a wedding speech for two things on the table.','Be a DJ using only your mouth for 30 seconds.','Get the whole room to sing a chorus.','Do your best impression of someone in the room. Everyone has to guess who.'], ['Use the worst chat-up line you know on a lamp.','Write a dating profile for the person sitting opposite you, and read it out loud.','Tell the story of your worst date in exactly 30 seconds.','Hold eye contact with an opponent for 30 seconds without laughing.']];
const FORKLAR = ['Titanic','Frozen','Harry Potter','The Lord of the Rings','Mary Poppins','The Lion King','Jurassic Park','James Bond','Star Wars','Home Alone','Pippi Longstocking','Shrek','Cinderella','The Wizard of Oz','Alice in Wonderland','Spider-Man','The Gruffalo','Ghostbusters','Finding Nemo','Bohemian Rhapsody','Jingle Bells','Happy Birthday','Yellow Submarine','Dancing Queen','Usain Bolt','Lionel Messi','Neil Armstrong','Father Christmas','King Charles','Batman','Little Red Riding Hood','Donald Duck','Napoleon','Cleopatra','Goldilocks and the Three Bears','Charlie and the Chocolate Factory','Minecraft','Mario Kart','Circus','The dentist'];
const TABLA = ['Titanic','The Moon landing','The Last Supper','A royal balcony wave','A penalty in the World Cup final','The Three Little Pigs','Home Alone','A wedding where something goes wrong','Christmas dinner with the whole family','Passengers on a plane in turbulence','Cinderella tries on the shoe','A family photo from 1890','The finish line of a marathon','The first day of school','Explorers planting a flag at the South Pole'];
const LYD = ['Coffee machine','Seagull','Chainsaw','Alarm clock','Cow','Train','Popcorn','Vacuum cleaner','Horse','Snoring','Helicopter','Doorbell','Two cats fighting','Rain','Fireworks','Tractor','Baby','Hairdryer','Owl','Racing car','Ghost','Typewriter','Chewing gum','Pig','Bicycle','Lift','Drum kit','Mosquito','Saw','Bubbles','Sheep','Dentist’s drill'];
const HENT = [['Find something that can show you back to front','A mirror'],['Find something with four teeth that never chews','A fork'],['Find something that has a handle but opens no doors','A cup or a saucepan'],['Find something that gets shorter as it gets older','A candle or a pencil'],['Find something with a back but no stomach','A book or a chair'],['Find something full of holes that still holds water','A sponge'],['Find something with four corners that is meant for a head','A pillow'],['Find something that used to be a tree','Paper, a pencil or anything made of wood'],['Find something with teeth that only fits one lock','A key'],['Find something that was made in China','Look for the label'],['Find something older than everyone in the room','Your team has to explain why'],['Find something that measures but isn’t a clock','A ruler, a thermometer or scales'],['Find something that has a tongue but never speaks','A shoe'],['Find something that is blue, round and not edible','The judge decides'],['Find something that begins with Q, X or Z','Brand names are allowed'],['Find something with exactly twelve of something on it','For example a clock']];
const OMVENDT = ['Only on Tuesdays','Four, but only if it’s raining','Because the neighbour has seen it','Under the sofa','No, it was a goat','About seventy quid','Ask your mum','It’s in the small print','With a little mustard','In 1066','Only backwards','The one on the left','Never in the bath','Twice a day','The King','That’s perfectly normal in France'];
const KJENNER = ['What’s the strangest thing you’re afraid of?','What food would you eat every day for a year?','What would you buy first if you won a million?','Which superpower would you choose?','What is your most used app?','Where would you go if you left tomorrow?','Which sound annoys you the most?','What did you dream of becoming when you were little?','Which song do you know all the words to?','Which animal are you most like?','What are you most proud of this year?','What would you save first if the house were on fire?','Which season do you like best?','What’s your best trick for getting out of the washing-up?','Which famous person would you have dinner with?','What was the last thing you really laughed at?'];
const HVISKE = [['How many corners do three squares and a triangle have altogether?','15'],['Which letter comes three places after K in the alphabet?','N'],['How many legs do two cats and a hen have altogether?','Ten'],['What do you get if you mix blue and yellow?','Green'],['Which month comes four months after March?','July'],['How many minutes are there in an hour and a half?','90'],['Which animal says quack and swims in a pond?','A duck'],['Which day is three days after Saturday?','Tuesday'],['How many wheels do two cars and a tricycle have?','Eleven'],['What is the capital of the country shaped like a boot?','Rome']];
const SKATT = ['a sock that nobody is wearing','something yellow','a teaspoon','a book with a number in the title','a charging cable','something that smells nice','a fridge magnet','something with wheels'];
const FORBUDT = ['yes','no','I','points','what','okay'];
const TABU = ['yes and no','yes, no and I','“er” and “um”','all numbers','names of people in the room','words that begin with S'];
const EDER = ['I promise to tell the truth, to talk nonsense only when it pays, and never to claim I was right before the answer is read out.','I swear on my honour and the last slice of pizza: I shall lose with dignity and win without mercy.','I will not google, whisper or blame my team. At least not out loud.','I accept that the judge is always right, especially when the judge is wrong.','I promise to object loudly, laugh at myself and not go to the kitchen when it’s my turn.','I know that anything I say tonight can and will be used against me in the group chat.'];
const DEBATT = [['Is a hot dog a sandwich?','Should pineapple on pizza be allowed?','Should everyone get the day off on their birthday?','Is it all right to take the last biscuit without asking?','Are cats better than dogs?','Should the washing-up be done before or after pudding?','Should Christmas decorations stay up all year?','Is soup food or drink?','Should the end of the toilet roll hang at the front?','Is it cheating to watch a repeat when you know the ending?','Should homework be banned?','Can you say that water is wet?','Is a Jaffa Cake a cake or a biscuit?','Should the milk go in before the cereal?'], ['Is it all right to read other people’s messages if they’re left open?','Should the person who invites also pay?','Is it fine to go to the cinema alone on a Saturday?','Should you be able to leave a group chat without explaining?','Is being late worse than being far too early?','Should you tell a friend that they sing out of tune?','Is a voice message longer than a minute a crime?'], ['Is it all right to leave a party without saying goodbye?','Should karaoke be compulsory?','Is a hangover a valid reason to cancel?','Should the DJ take requests?','Is singing along better than dancing?'], ['Can you be friends with your ex?','Is it all right to date two people at once?','Should you google your date beforehand?','Is it cheating to watch the next episode alone?','Should you say so when you’re not interested, or just disappear?']];
const LINEUP = [['would come home from a pottery class with a lump','would survive longest on a desert island','would make friends with the bear','would get lost in IKEA','has the most things in their pockets right now','would forget their own birthday','would win The Great British Bake Off','would be sent home first on a survival show','would laugh at a funeral in a film','talks to animals as if they answer','would take longest to choose an ice cream','would talk the teacher into cancelling homework','would fall asleep at the cinema','could have a secret twin','reads the instructions last','would say “you too” when the pilot says “have a nice flight”','has the most screenshots of nothing','would win a sleeping contest','eats other people’s food while saying they’re not hungry','has the best angry voice','would cry at an advert','would last longest without a phone','opens Christmas presents most carefully','says they’re leaving and stays another hour','has the most food in their bag','would adopt a pigeon','would lose a staring contest with a cat','would be the best teacher','would be the worst spy','waves back at people who were waving at someone else','has the most unfinished projects','would press the button that says “do not press”','would name a star after a biscuit','would get stuck in a revolving door','laughs at their own joke before it’s finished','would beat everyone at musical chairs','would be first in the queue for free samples','has a plan for a zombie attack','would apologise to a lamp post','would bring a board game to a desert island'], ['replies “on my way” from the shower','would start a podcast nobody asked for','would get the group thrown out of an escape room','would argue with the sat nav','has 4,000 unread emails','would sign up for a marathon and regret it the next day','could sell sand in the Sahara','would text the wrong person about the wrong person','googles symptoms and writes a will','would become an influencer for something very odd','would manage to fall out with a mayor','would buy a boat without being able to sail','spends longest typing “ok”','would take credit for somebody else’s idea','has the longest list of excuses','would leave a one-star review of the weather','knows everybody’s password','would get into a fight with a self-checkout','has read the whole group chat and answered nothing','would quit a job by postcard'], ['dances first on an empty floor','orders pizza at four in the morning','takes over the speaker without asking','ends up at an after-party with people nobody knows','has “lost” their jacket the most times','sings loudest and knows the fewest words','gives a speech nobody asked for','knows everyone at the party after ten minutes','lies in the bathtub being philosophical','says “I’m only staying an hour” and leaves last','starts a new group chat in the middle of the night','challenges a stranger to arm wrestling','wakes up wearing somebody else’s shoes','becomes best friends with the taxi driver','makes toast for the whole party at three in the morning','cries at the last song'], ['would text their ex tonight','has flirted their way out of a bill','would go on Love Island','has the most interesting search history','would get married in Las Vegas after a week','has ghosted the most people','scrolls a new crush all the way back to 2014','would forget their date’s name','would get the most matches with the worst profile','has a secret that would flip the table','would use the worst chat-up line','would say “I love you” first and too soon','would be caught lying about their age','has kissed the most people whose name they don’t know']];
const SOSIALT = {
  hvem: [HVEM, ['Who would be worst on a first date?','Who takes longest to reply in the group chat?','Who has the most embarrassing search history?','Who would sell their friends for a free pizza?','Who has told the same story the most times?','Who will get married first?','Who would be the worst flatmate?','Who spends the most money on nonsense?','Who has the best excuse for everything?','Who would get fired on the first day?','Who gives the worst advice with the most confidence?','Who would survive longest without wifi?','Who is most likely to be recognised by the police dog?','Who has the most drama in their life?','Who would become a millionaire by accident?','Who has cancelled plans to stay in bed?','Who would read a diary they found?','Who always forgets to pay people back?','Who is the worst loser?','Who would join a cult for the snacks?'], ['Who is first on the dance floor?','Who falls asleep on the sofa before midnight?','Who takes over the music without asking?','Who sends the most messages they regret?','Who gives away secrets after one in the morning?','Who goes to every after-party?','Who would lose their keys tonight?','Who makes the longest toast?','Who dances worst with the most joy?','Who has the best party trick?','Who would make friends with the bouncer?','Who disappears without saying goodbye?','Who will be fresh as a daisy tomorrow?','Who would order food for ten?','Who gets the most honest late at night?','Who would start the conga?'], ['Who has had the worst date?','Who would send the wrong message to the wrong person?','Who has kissed the most unexpected person?','Who would match with their boss on a dating app?','Who has the most embarrassing pictures on their phone?','Who would marry for money?','Who falls in love fastest?','Who has the worst taste in partners?','Who would go back to an ex?','Who flirts without noticing?','Who has the most secrets?','Who would skinny-dip first?','Who has the best chat-up line?','Who would write the most scandalous autobiography?']],
  kjenner: [KJENNER, ['What’s the stupidest thing you’ve spent money on?','Who in the room would you take to a desert island?','What’s your most annoying habit?','What was the first thing you noticed about the person on your left?','What have you lied about on a CV or an application?','What’s the most childish thing you still do?','Which rule do you break most often?','What do you pretend to like?'], ['What’s your go-to party song?','What’s the stupidest thing you’ve said at a party?','What’s your most embarrassing moment with an audience?','What do you always say when you’re having a bit too much fun?','Where have you fallen asleep that you shouldn’t have?','What’s your secret dance move?','What’s the best party you’ve been to?','What’s your cure for the morning after?'], ['What’s the first thing you look for in a date?','What’s the worst chat-up line you’ve used?','What’s one thing you’ve never told an ex?','Where was your first kiss?','What puts you off in a second?','What was your shortest crush?','Which famous person have you had a crush on?','What’s the strangest reason you’ve ended something?']],
  vitnet: [[['{n} is invisible for a day. What happens first?',['Scares somebody','Sneaks into the cinema','Listens to what people say','Sleeps all day']],['{n} wins a million. What’s the first purchase?',['A holiday','Something for the family','Something completely pointless','Nothing, it all gets saved']],['{n} meets a bear in the woods. What does {n} do?',['Runs','Pretends nothing is happening','Tries to talk to it','Films it']],['Which job would {n} get at a circus?',['Lion tamer','Clown','Tightrope walker','Popcorn seller']],['{n} gets to invent a new bank holiday. What’s it about?',['Sleep','Food','Animals','{n}']],['What would {n} be in a medieval town?',['The ruler','A jester','A blacksmith','The one who’s always in the stocks']],['{n} is stuck in a lift. What happens?',['Presses every button','Makes new friends','Falls asleep','Sings to pass the time']],['{n} gets a pet dragon. What happens?',['It gets a silly name','It burns down the kitchen','It sleeps in the bed','{n} flies it to school or work']],['What does {n} do on a rainy Sunday?',['Bakes something','Stays under the duvet','Goes out anyway','Tidies one drawer and gives up']],['{n} runs a restaurant. What’s on the menu?',['Only toast','Seven kinds of pasta','Something nobody can pronounce','Whatever is left in the fridge']],['{n} travels back in time. Where to?',['The dinosaurs','Ancient Egypt','Last Tuesday, to fix something','The 1980s']],['{n} is the captain of a ship. What happens?',['Hits an iceberg','Finds treasure','Gets seasick','Makes everyone sing']]],
    [['{n} ends up in a horror film. What happens?',['Goes first','Is the killer','Is the only survivor','Says “let’s split up” and ruins everything']],['{n} borrows your phone for five minutes. What does {n} do?',['Reads your messages','Changes the wallpaper','Orders food','Takes fifty selfies']],['Why is {n} late?',['Couldn’t find anything to wear','Left home when the party started','Forgot all about it','Is never late']],['{n} becomes an influencer. What’s the account about?',['Exercise','Food','Complaining about things','The pet']],['{n} is arguing online. What about?',['Football','The right way to make tea','Something completely unimportant','{n} never argues, only reads']],['{n} has to share a flat with you. What becomes the problem?',['The washing-up','The music','Food that disappears','Long showers']],['{n} goes camping. What goes wrong?',['The tent','The weather','{n} forgot the food','Nothing, {n} loves it']],['{n} gets a tattoo. Of what?',['A pet','A spelling mistake','A pizza','Something very small and meaningful']]],
    [['It’s three in the morning. Where is {n}?',['On the dance floor','In the kitchen, deep in conversation','In the queue for a kebab','At home since ten']],['{n} gets the microphone at karaoke. What happens?',['Steals the show','Refuses','Sings a ballad and cries','Sings the same song three times']],['What does {n} say the day after a party?',['“Never again”','“What are we doing tonight?”','“What did I actually do?”','Nothing, the phone is off']],['{n} hosts the party. What goes wrong?',['The neighbours complain','The food runs out','{n} falls asleep first','Nothing, it’s suspiciously perfect']],['What is {n} at a party?',['The DJ','The therapist','The one who starts the games','The one who looks after the bags']],['{n} disappears for an hour. Where was {n}?',['Asleep in a bathroom','Outside with new best friends','Buying food','Looking at a cat']],['{n} gives a toast. What’s it like?',['Far too long','Surprisingly moving','Just one word','All about {n}']]],
    [['{n} matches with an ex on a dating app. What happens?',['Deletes the app','Sends “hi”','Sends a screenshot to the group chat','They’re back together by Friday']],['{n}’s date hates pizza. What does {n} do?',['Leaves','Argues for two hours','Marries them anyway','Pretends it’s fine']],['How does {n} end a bad date?',['Honestly','With an emergency call from a friend','Escapes via the toilets','Politely stays until one in the morning']],['What does {n}’s dating profile say?',['A joke that doesn’t work','Only pictures of the dog','Height and nothing else','A complete autobiography']],['{n} wakes up somewhere unfamiliar. What does {n} do first?',['Looks for trousers','Checks the phone','Makes everyone breakfast','Sneaks out']],['{n} gets a cheeky message from the wrong person. What does {n} reply?',['Plays along','“Who is this?”','Shows it to everyone','Blocks them']]]],
  tiltale: [['{n} is charged with stealing …','{n} was caught red-handed while …','The police found … in {n}’s wardrobe','{n} denies having …','Witnesses saw {n} running from the scene with …','{n} is banned from every supermarket in the country because …','{n} is wanted in three countries for …','{n}’s only defence was …','The judge fainted when {n} …','{n} tried to pay the fine with …','The security camera shows {n} …','{n} was found asleep in …'], ['{n} was removed from the group chat because …','The worst present {n} ever gave was …','{n} was fired on the first day because …','{n}’s diary says …','{n} has a tattoo that says …','What {n} really does when nobody’s looking is …','{n}’s search history shows …','The neighbours complain about {n} because …','{n} has a secret collection of …'], ['{n} was asked to leave the party because …','At two in the morning {n} sent a message that said …','{n} lost their voice after …','In the wedding speech, {n} said …','The bouncer knows {n} as …','{n} woke up with … on their head','{n} got the whole party to …'], ['{n} was dumped because …','{n}’s worst chat-up line is …','The date ran away when {n} …','On {n}’s bedside table there is always …','{n}’s ex describes {n} as …','{n} was deleted from the dating app because …','{n} blushes when somebody mentions …']],
  fange: [['You’ve just been caught stealing the last sausage','You’re pretending you didn’t fart','You taste a lemon and say it’s lovely','You see the ghost behind the photographer','You’re a monarch who’s been served the wrong soup','You’re trying not to laugh at a goldfish’s funeral','You’ve just remembered you left the oven on','You’re a cat that knocked over the vase','You’ve opened a present and it’s socks again','You’re smelling cheese for the very first time','You’ve just won an Oscar and don’t mean the smile','You’re a statue that needs to sneeze'], ['You see the message “we need to talk”','You meet your teacher on the beach','You’re pretending to understand the joke','You find out the camera was on','You see the price of the flat','You’ve said “you too” to the waiter'], ['You hear your favourite song from the other side of the room','You’re trying to look sober and grown-up in front of your parents','You see yourself in the mirror at four in the morning','You’re reading the messages you sent last night','You smell the milk the morning after'], ['You meet your ex with their new partner','You see that your date looks nothing like the picture','You’re shown a picture you thought was deleted','You realise the microphone was on','You’re saying “I’ve never done this before”']],
  tilsta: [['has eaten sweets for breakfast','has laughed so much that a drink came out of their nose','has walked into the wrong toilets','has blamed someone else for a fart','has fallen asleep at the cinema','has broken a bone','has pretended to be ill to stay at home','has talked to a plant','has forgotten somebody’s name right after hearing it','has worn odd socks today','has cried at a cartoon','has got lost in their own town','has eaten something off the floor','has waved at a stranger by mistake','has sung in the shower this week','has seen the same film more than five times','has been stung by a wasp','has locked themselves out','has met somebody famous','has pushed a door that said “pull”'], ['has read somebody else’s messages','has written “on my way” from the sofa at home','has liked an old picture by accident','has used an untrue excuse this month','has sent a message about someone to that very person','has had a crush on a friend','has regifted a present','has pretended to know a song','has hidden from someone they know in a shop','has said they’ve read a book they haven’t','has muted this group chat','has bought followers or likes'], ['has danced on a table','has fallen asleep at a party','has lost their keys on a night out','has taken the wrong bus home','has eaten a kebab at four in the morning','has sung karaoke alone','has gone home with somebody else’s jacket','has been thrown out of a bar','has cried at a party','has woken up with their shoes on','has rung somebody they shouldn’t have','has forgotten how they got home'], ['has escaped from a date','has kissed somebody in this room','has been skinny-dipping','has lied about how many people they’ve dated','has sent a picture to the wrong person','has dated two people in the same group of friends','has had a crush on a teacher','has got back together with an ex','has been on a blind date','has flirted to get something for free','has fallen for somebody on a train','has written a love letter']],
  rolle: [['a Viking','an astronaut','a pizza','a superhero','a baby','a king or queen','a pirate','a cat','a wizard','a robot','a chef','a snowman','a ballet dancer','a dinosaur','a detective','a mermaid','a clown','a vampire'], ['a rock star','an influencer','a hundred years old','wanted on a poster','a villain in a Bond film','a farmer','a strict teacher','a statue in the park'], ['a DJ','the day after the party','a runaway bride or groom','a glitter ball','a nightclub bouncer'], ['on a dating app','modelling for a calendar','the lead in a romantic novel','a lover escaping through the window']]
};
const STRAFF = ['do the washing-up.','give a thank-you speech for the winner.','talk like a sports commentator for five minutes.','let the winner choose their profile picture for a day.','fetch snacks for everyone for the rest of the evening.','sing the chorus of a song the winner chooses.','give everyone in the room a genuine compliment.','say “Your Honour” before every sentence for ten minutes.'];

// Tilståelsene står i tredje person, og må bøyes om etter «How many of you»
const DERE = q => q.replace(/^has /, 'have ').replace(/\bthemselves\b/g, 'yourself').replace(/\btheir\b/g, 'your').replace(/\bthey\b/g, 'you');

// Statements, numbers, timeline, clues and the bluff round
PASTAND.push(['The Great Wall of China can be seen from the Moon with the naked eye',false,'It’s far too narrow'],['In Switzerland it’s illegal to keep just one guinea pig',true,'They count as social animals'],['Cleopatra lived closer to the Moon landing than to the building of the Great Pyramid',true,'The pyramid was about 2,500 years old when she was alive'],['The University of Oxford is older than the Aztec capital',true,'Teaching had begun before 1100, the city was founded in 1325'],['Vikings wore helmets with horns in battle',false,'The image comes from the 1800s'],['Goldfish only remember things for three seconds',false,'They can remember for months'],['Ostriches bury their heads in the sand when they’re scared',false,'They lie flat or run'],['Flamingos turn pink because of what they eat',true,'The colour comes from algae and shrimp'],['Lightning is hotter than the surface of the Sun',true,'Several times as hot'],['Lightning never strikes the same place twice',false,'Tall buildings are hit many times a year'],['Nintendo was founded in the 1800s',true,'In 1889, making playing cards'],['Bulls are angered by the red colour of the cape',false,'They react to the movement'],['Einstein failed maths at school',false,'He was extremely good at it'],['Bats are blind',false,'All species can see'],['Polar bears hunt penguins',false,'They live at opposite ends of the planet'],['Fingernails keep growing after you die',false,'The skin shrinks back, so it only looks that way'],['Saturn is less dense than water',true,'On average it’s about 0.7 times as dense'],['A day on Mars is a little longer than a day on Earth',true,'About 40 minutes longer'],['To a botanist, a tomato is a fruit',true,'A berry, to be precise'],['Water always drains the opposite way round in sinks in the southern hemisphere',false,'The sink and the tap decide, not the Earth'],['Sugar makes children hyperactive',false,'Controlled trials haven’t found any such effect'],['Camels store water in their humps',false,'It’s fat'],['An octopus has three hearts',true,'Two for the gills and one for the rest of the body'],['Sharks have no bones',true,'Their skeleton is made of cartilage'],['Napoleon was unusually short for his time',false,'He was about average'],['Honey can last for many years without going off',true,'It has little water and is acidic'],['Chameleons change colour mainly to blend in with the background',false,'Mostly to signal and to control their temperature'],['Carrots were often purple before orange ones became common',true,'Orange carrots became popular in Europe in the 1600s'],['There are more trees on Earth than stars in the Milky Way',true,'Around three trillion trees'],['The elephant is the only animal that can’t jump',false,'Adult elephants don’t jump, but neither do several other animals'],['Coca-Cola was originally green',false,'That’s an urban legend. The bottles were green'],['Days on Earth are slowly getting longer',true,'The Moon slows the Earth down a tiny bit'],['Sound travels faster in water than in air',true,'More than four times as fast'],['You catch a cold from being cold',false,'You need to be infected by a virus'],['Humans and chickens share a common ancestor',true,'It lived more than 300 million years ago'],['All swans are white',false,'Australia has black swans'],['A peanut is a true nut',false,'It’s a legume, like peas'],['Venus spins in the opposite direction to Earth',true,'Seen from there, the Sun would rise in the west'],['An owl can’t roll its eyes',true,'That’s why it turns its head so far'],['The Eiffel Tower gets slightly taller in summer',true,'The metal expands in the heat'],['Earth is closest to the Sun in July',false,'It’s closest in early January'],['Big Ben is the name of the bell, not the tower',true,'The tower is called the Elizabeth Tower'],['Bananas grow on trees',false,'The banana plant is a giant herb'],['The human skull is one single bone',false,'It’s usually counted as 22'],['The koala is a bear',false,'It’s a marsupial'],['We have better maps of the surface of the Moon than of the sea floor',true,'The Moon has been mapped in far more detail'],['Ketchup gets runnier when you shake it',true,'That’s why it all comes out at once'],['If you swallow chewing gum, it stays in your stomach for seven years',false,'It passes through like other things you can’t digest'],['Dolphins sleep with one half of the brain at a time',true,'The other half keeps watch and reminds them to breathe'],['Garlic and onions can be dangerous for dogs',true,'They can damage the red blood cells'],['The black box in a plane is actually orange',true,'So it’s easy to find'],['We swallow eight spiders a year on average in our sleep',false,'It’s a myth'],['Dogs sweat through their paws',true,'But they cool down mostly by panting'],['Nintendo is older than the Russian Revolution',true,'Nintendo 1889, the revolution 1917'],['Oreos are older than ready-sliced bread',true,'Oreo 1912, ready-sliced bread 1928'],['Coca-Cola is older than the Eiffel Tower',true,'1886 and 1889'],['The fax machine was patented before the telephone',true,'1843 and 1876'],['Matches were invented before the lighter',false,'An early lighter came in 1823, the friction match in 1826'],['Tetris is older than the fall of the Berlin Wall',true,'1984 and 1989'],['Google is older than YouTube',true,'1998 and 2005'],['Facebook is older than the iPhone',true,'2004 and 2007'],['Minecraft is older than Snapchat',true,'2009 and 2011'],['Spotify is older than Netflix',false,'Netflix 1997, Spotify 2006, with launch in 2008'],['The modern Lego brick is older than Barbie',true,'1958 and 1959'],['The first Moon landing came before the first Star Wars film',true,'1969 and 1977'],['Pepsi is older than Fanta',true,'The 1890s and 1940'],['Harvard is older than Isaac Newton’s law of gravity',true,'1636 and 1687'],['Tin cans were around before the tin opener',true,'The can came around 1810, the opener decades later'],['Rabbits are rodents',false,'They’re lagomorphs, like hares'],['Bees can recognise human faces',true,'They can be trained to tell pictures of faces apart'],['Sharks don’t get cancer',false,'It’s a myth'],['Rats laugh when they’re tickled',true,'The sound is too high for us to hear'],['You only use ten per cent of your brain',false,'You use all of it'],['Cows have no upper front teeth',true,'They have a hard pad there instead'],['The tongue has separate areas for sweet, salty and sour',false,'All tastes can be sensed all over the tongue'],['An egg floats when it’s old',true,'The air pocket gets bigger'],['The Pacific Ocean is bigger than all the land on Earth put together',true,'About 165 million square kilometres against 149'],['Hair grows back thicker when you shave it',false,'The tip is just blunt'],['Bananas are slightly radioactive',true,'They contain potassium. Completely harmless'],['Glass is a liquid that flows very slowly',false,'Old windows are thicker at the bottom because of how they were made'],['There are more ways to shuffle a pack of cards than there are atoms on Earth',true,'So every good shuffle is probably new'],['Pineapples grow on trees',false,'They grow on a plant close to the ground'],['Vikings reached America before Columbus',true,'About five hundred years earlier'],['Humans have only five senses',false,'We also sense balance, temperature and more'],['Completely pure water conducts electricity badly',true,'It’s the salts in the water that conduct'],['Apples float in water',true,'About a quarter of an apple is air'],['It’s colder at the South Pole than at the North Pole',true,'The South Pole is high up and on land'],['Tennis balls have always been yellow',false,'They became yellow in the 1970s to show up better on TV'],['The Moon shines with its own light',false,'It reflects sunlight'],['Around 97 per cent of the water on Earth is salt water',true,'Most of the fresh water is ice'],['You can fold an ordinary sheet of paper in half as many times as you like',false,'It usually stops at about seven'],['Honey bees usually die after stinging a person',true,'Wasps can sting several times'],['The Sun looks yellow from space',false,'It’s white when there’s no air in between'],['There are more sheep than people in New Zealand',true,'Between four and five for each person'],['Penguins have knees',true,'They’re just hidden under the feathers'],['The colour orange was named after the fruit',true,'English speakers used words like yellow-red before that'],['A flat triangle can have two right angles',false,'The angles only add up to 180 degrees'],['Fish can suffocate in water',true,'If there isn’t enough oxygen in it'],['A blue whale’s tongue can weigh about as much as an elephant',true,'Around two to three tonnes, like a small elephant'],['Rabbits are usually bigger than hares',false,'It’s the other way round'],['European eels are born in the Sargasso Sea',true,'Adult eels swim across the Atlantic to breed'],['Sweden switched to driving on the right in a single night',true,'On 3 September 1967'],['Edinburgh is further west than Bristol',true,'Britain leans more than most people think'],['Australia is wider than the Moon',true,'About 4,000 km against 3,474 km'],['Scotland’s national animal is the unicorn',true,'It has been a Scottish symbol since the Middle Ages'],['The Hundred Years’ War lasted exactly one hundred years',false,'It lasted 116 years, with breaks'],['The Great Fire of London was in 1666',true,'It started in a bakery in Pudding Lane'],['Big Ben has only stopped once in its history',false,'It has stopped many times, for repairs, snow and birds'],['Croissants are based on a pastry from Austria',true,'The kipferl'],['French is an official language in Canada',true,'Along with English'],['Mount Everest is the tallest mountain measured from base to top',false,'Mauna Kea in Hawaii is taller, but most of it is under water'],['Brazil is the only country in South America with Portuguese as its official language',true,'Most of the others have Spanish'],['A shrimp’s heart is in its head region',true,'The head and chest have grown together'],['A cockerel can never live without its head',false,'One in the USA lived for 18 months because the brain stem was still there'],['Strawberries are berries to a botanist',false,'But bananas are'],['The dot over the letter i has a name',true,'It’s called a tittle'],['Africa is bigger than Russia',true,'30 million square kilometres against 17'],['Alaska is the largest state in the USA',true,'More than twice as big as Texas'],['A group of crows is called a murder',true,'At least in old lists of animal words'],['Dogs see only in black and white',false,'They see blue and yellow well'],['Marie Curie won two Nobel Prizes',true,'In physics and in chemistry'],['Mozart wrote the tune to Twinkle, Twinkle, Little Star',false,'It’s an old French tune. Mozart wrote variations on it'],['The first Olympic Games of modern times were held in Athens',true,'In 1896'],['Sydney is the capital of Australia',false,'It’s Canberra'],['Istanbul lies on two continents',true,'Europe and Asia, on either side of the Bosphorus']);
TIDSLINJE.push([1066,'The Battle of Hastings'],[1215,'Magna Carta is sealed'],[1348,'The Black Death reaches England'],[1431,'Joan of Arc is burned at the stake'],[1492,'Columbus reaches the Americas'],[1588,'The Spanish Armada is defeated'],[1605,'The Gunpowder Plot is discovered'],[1666,'The Great Fire of London'],[1837,'Victoria becomes Queen'],[1876,'Bell patents the telephone'],[1889,'The Eiffel Tower is completed'],[1896,'The first modern Olympic Games'],[1903,'The Wright brothers fly for the first time'],[1911,'Amundsen reaches the South Pole'],[1912,'The Titanic sinks'],[1928,'Penicillin is discovered'],[1930,'The first football World Cup'],[1945,'The Second World War ends'],[1953,'Everest is climbed for the first time'],[1955,'Disneyland opens'],[1961,'Gagarin becomes the first person in space'],[1969,'The first Moon landing'],[1979,'Margaret Thatcher becomes Prime Minister'],[1989,'The Berlin Wall falls'],[1994,'The Channel Tunnel opens'],[1995,'Toy Story reaches cinemas'],[1997,'The first Harry Potter book is published'],[2001,'Wikipedia is launched'],[2004,'Facebook is launched'],[2005,'YouTube is launched'],[2007,'The first iPhone'],[2009,'Usain Bolt runs 100 metres in 9.58 seconds'],[2010,'Instagram is launched'],[2016,'Pokémon Go is released'],[2016,'The UK votes to leave the EU']);
AARSTALL.push([1517,'Luther presents his 95 theses'],[1620,'The Mayflower sails to America'],[1776,'The USA declares independence'],[1789,'The French Revolution begins'],[1805,'The Battle of Trafalgar'],[1815,'Napoleon is defeated at Waterloo'],[1865,'The American Civil War ends'],[1914,'The First World War begins'],[1917,'The Russian Revolution'],[1918,'The First World War ends'],[1922,'Tutankhamun’s tomb is discovered'],[1928,'Mickey Mouse appears in Steamboat Willie'],[1929,'The Wall Street Crash'],[1937,'Disney’s Snow White is first shown'],[1939,'The Second World War begins'],[1948,'The National Health Service starts in Britain'],[1957,'Sputnik is launched'],[1958,'The Lego brick is patented'],[1959,'The Barbie doll is launched'],[1962,'The Cuban Missile Crisis'],[1963,'President Kennedy is assassinated'],[1966,'England win the football World Cup'],[1973,'The Sydney Opera House opens'],[1974,'ABBA win Eurovision with Waterloo'],[1975,'Microsoft is founded'],[1976,'Apple is founded'],[1977,'The first Star Wars film'],[1980,'Pac-Man is released'],[1982,'E.T. reaches cinemas'],[1985,'Super Mario Bros. is released'],[1985,'The Live Aid concerts'],[1986,'The Chernobyl disaster'],[1989,'The Game Boy is launched'],[1990,'Nelson Mandela is released from prison'],[1990,'Germany is reunified'],[1991,'The Soviet Union is dissolved'],[1996,'The first Pokémon games'],[1998,'Google is founded'],[1998,'The Good Friday Agreement'],[2002,'Euro notes and coins come into use'],[2006,'Twitter is launched'],[2010,'An ash cloud from Iceland grounds flights in Europe'],[2011,'Prince William marries Kate'],[2012,'The Summer Olympics in London'],[2013,'Frozen reaches cinemas'],[2017,'Fortnite Battle Royale is released'],[2020,'The world locks down because of covid'],[2022,'Queen Elizabeth II dies'],[2022,'Argentina win the World Cup in Qatar'],[2023,'King Charles III is crowned'],[2024,'The Summer Olympics in Paris']);
TALL.push(['How many minutes did the shortest war in history last?',38,'minutes','Britain against Zanzibar in 1896. Sources say 38 to 45'],['How many bones does an adult human have?',206,'bones','A newborn has around 300','The human body'],['How many metres high is Ben Nevis?',1345,'metres','The highest mountain in Britain','Geography'],['How many countries are members of the United Nations?',193,'countries','','Geography'],['How many years did the Hundred Years’ War last?',116,'years','From 1337 to 1453, with breaks','History'],['How many months is an elephant pregnant, roughly?',22,'months','','Animals'],['How old was Magnus Carlsen when he became a chess grandmaster?',13,'years','In 2004'],['How many metres tall is the Eiffel Tower, including antennas?',330,'metres','','Places and landmarks'],['How many kilometres is it around the equator?',40075,'km','','Geography'],['How many dots are there in total on a dice?',21,'dots','','Games'],['How many squares are there on a chessboard?',64,'squares','','Games'],['How many teeth does an adult have, with all the wisdom teeth?',32,'teeth','','The human body'],['How many minutes does light take to get from the Sun to Earth?',8,'minutes','A little over eight','Space'],['How many kilometres is a marathon?',42.2,'km','42.195 to be exact','Sport'],['How many kilometres long is the Channel Tunnel?',50.5,'km','Of which 38 are under the sea'],
['What did the cheapest first iPhone cost in the USA in 2007?',499,'dollars','For 4 GB, and with a two-year contract','Money'],['What did the first iPod cost in 2001?',399,'dollars','','Money'],['What did the first PlayStation cost in the USA?',299,'dollars','In 1995','Money'],['What did the most expensive PlayStation 3 cost at launch?',599,'dollars','In 2006. The price became a joke online','Money'],['What did the PlayStation 4 cost at launch?',399,'dollars','In 2013','Money'],['What did the Nintendo Wii cost at launch in the USA?',249,'dollars','In 2006','Money'],['What did the first Game Boy cost in the USA?',90,'dollars','89.99, or 89.95 in some adverts','Money'],['What did the Nintendo 64 cost at launch in the USA?',199,'dollars','In 1996','Money'],['How many million dollars was the painting Salvator Mundi sold for?',450,'million dollars','The most expensive painting ever sold at auction, in 2017','Money'],['How many million euros did PSG pay for Neymar?',222,'million euros','In 2017','Money'],['How many million dollars did the USA pay for Alaska in 1867?',7.2,'million dollars','About two cents an acre','Money'],['How many billion dollars did Facebook pay for WhatsApp?',19,'billion dollars','In 2014','Money'],['How many billion dollars did Google pay for YouTube?',1.65,'billion dollars','In 2006','Money'],['How many billion dollars did Microsoft pay for Minecraft’s developer Mojang?',2.5,'billion dollars','In 2014','Money'],['How many billion dollars did Elon Musk pay for Twitter?',44,'billion dollars','In 2022','Money'],['How many bitcoin did two pizzas cost in 2010?',10000,'bitcoin','Known as the most expensive pizza of all time','Money'],
['How many kilometres long is the Great Wall of China, with all its parts?',21196,'km','Measured by the Chinese authorities and presented in 2012','Records'],['How many metres tall is the Burj Khalifa in Dubai?',828,'metres','','Records'],['How tall was the tallest person ever, Robert Wadlow?',272,'cm','About 8 feet 11 inches','Records'],['How many metres deep is the deepest point in the ocean, roughly?',10935,'metres','The Challenger Deep in the Mariana Trench','Records'],['What is Usain Bolt’s world record for 100 metres?',9.58,'seconds','From 2009','Records'],['How many kilometres long is the Nile, roughly?',6650,'km','','Records'],['How old was Jeanne Calment, the oldest known person ever?',122,'years','','Records'],['How cold was it at Vostok, the coldest reading ever at a weather station?',-89.2,'degrees','In Antarctica in 1983','Records'],['How many floors does the Empire State Building have?',102,'floors','','Records'],
['How long is a football pitch in most international matches?',105,'metres','','Football'],['How wide is a football goal?',7.32,'metres','Eight yards','Football'],['How high is a football goal?',2.44,'metres','Eight feet','Football'],['How many metres is it from the penalty spot to the goal line?',11,'metres','Twelve yards','Football'],['How many metres away must the wall stand for a free kick?',9.15,'metres','Ten yards','Football'],['How many teams are there in the Premier League?',20,'teams','','Football'],['How many teams played in the men’s World Cup in 2022?',32,'teams','','Football'],['How many teams were in the men’s World Cup in 2026?',48,'teams','','Football'],['How many countries had won the men’s World Cup up to and including 2022?',8,'countries','Brazil, Germany, Italy, Argentina, France, Uruguay, England and Spain','Football'],['How many numbered segments does a dartboard have, not counting the middle?',20,'segments','','Sport'],['How high is a basketball hoop?',305,'cm','Ten feet','Sport'],['How many players does a rugby union team have on the pitch?',15,'players','','Sport'],['How many players does a cricket team have?',11,'players','','Sport'],['How many minutes does a period last in ice hockey?',20,'minutes','','Sport'],['What do professional darts players start a leg on?',501,'points','','Sport'],['How many holes are there on a full golf course?',18,'holes','','Sport'],['What is the highest break in snooker without fouls?',147,'points','','Sport'],
['How many kilometres per second does light travel, roughly?',300000,'km per second','','Space'],['How many kilometres is it to the Moon, roughly?',384400,'km','','Space'],['How many days does the Moon take to go round the Earth, roughly?',27,'days','','Space'],['How many people had walked on the Moon by the end of 2025?',12,'people','All between 1969 and 1972','Space'],['How many Earths would fit side by side across the Sun, roughly?',109,'Earths','','Space'],['How hot is the surface of the Sun, roughly?',5500,'degrees Celsius','','Space'],['How many years does Jupiter take to go round the Sun, roughly?',12,'years','','Space'],
['Which year was Magna Carta sealed?',1215,'','By King John at Runnymede','Law and order'],['How many people sit on a jury in a criminal trial at the Old Bailey?',12,'people','','Law and order'],['How many justices are there on the US Supreme Court?',9,'justices','','Law and order'],['How many justices are there on the UK Supreme Court when it is full?',12,'justices','','Law and order'],['Which year was the death penalty for murder abolished in Great Britain for good?',1969,'','It had been suspended in 1965','Law and order'],
['How many ribs does a person usually have?',24,'ribs','Twelve pairs','The human body'],['How many metres long is the small intestine, roughly?',6,'metres','','The human body'],['How many basic tastes do scientists usually count?',5,'tastes','Sweet, sour, salty, bitter and umami','The human body'],['What percentage of the body is water, roughly?',60,'per cent','','The human body'],['How many vertebrae are there in your neck?',7,'vertebrae','A giraffe has the same number','The human body'],['How many litres of blood does an adult have, roughly?',5,'litres','','The human body'],['How many times does the heart beat in a day, roughly?',100000,'beats','','The human body'],
['How many black keys does a piano have?',36,'keys','','Music'],['How many keys does a piano have, black and white?',88,'keys','','Music'],['How many strings does a concert harp have?',47,'strings','','Music'],['How many strings does a standard bass guitar have?',4,'strings','','Music'],['How old was Mozart when he died?',35,'years','','Music'],['Which year did Elvis die?',1977,'','','Music'],['How many symphonies did Beethoven complete?',9,'symphonies','','Music'],['How many countries took part in the first Eurovision in 1956?',7,'countries','','Eurovision'],['How many seasons of Friends are there?',10,'seasons','','Film and series'],['How many Harry Potter films are there?',8,'films','','Film and series'],['How many Oscars did Titanic win?',11,'Oscars','','Film and series'],['Which year did Titanic reach cinemas in the USA?',1997,'','','Film and series'],['How many Harry Potter books are there in the main series?',7,'books','','Books'],['How many dwarves travel with Bilbo in The Hobbit?',13,'dwarves','','Books'],['How many plays is Shakespeare usually said to have written?',37,'plays','Some count 38 or 39','Books'],['How many lines are there in a sonnet?',14,'lines','','Books'],
['How many Pokémon were there in the first generation?',151,'Pokémon','','The 90s and 2000s'],['How many characters fitted in a standard text message?',160,'characters','','The 90s and 2000s'],['How many characters fitted in a tweet at the start?',140,'characters','','The 90s and 2000s'],['How many megabytes fitted on an ordinary floppy disk?',1.44,'MB','','The 90s and 2000s'],
['How many states are there in the USA?',50,'states','','Geography'],['How many federal states are there in Germany?',16,'states','','Geography'],['How many time zones does Russia have?',11,'time zones','','Geography'],['How many provinces does Canada have?',10,'provinces','And three territories','Geography'],['How many countries border Germany?',9,'countries','','Geography'],['How many metres high is Mount Everest?',8849,'metres','','Geography'],['How many metres high is Mont Blanc, roughly?',4806,'metres','','Geography'],['How many metres deep is Loch Ness at its deepest, roughly?',230,'metres','','Geography'],['How many kilometres long is the Thames, roughly?',346,'km','','Geography'],['How many counties does Ireland have, north and south?',32,'counties','','Geography'],
['How many days are there in a leap year?',366,'days','','Numbers and measures'],['How many seconds are there in an hour?',3600,'seconds','','Numbers and measures'],['How many cards are there in a pack, without jokers?',52,'cards','','Numbers and measures'],['How many is a score?',20,'','As in “three score and ten”','Numbers and measures'],['How many is a gross?',144,'','Twelve dozen','Numbers and measures'],['How many centimetres are there in an inch?',2.54,'cm','','Numbers and measures'],['How many metres are there in a mile, roughly?',1609,'metres','','Numbers and measures'],['How many yards are there in a mile?',1760,'yards','','Numbers and measures'],['How many grams are there in a pound, roughly?',454,'grams','','Numbers and measures'],['How many pounds are there in a stone?',14,'pounds','','Numbers and measures'],['How many millilitres are there in a British pint, roughly?',568,'ml','An American pint is 473','Numbers and measures'],['How many hours are there in a week?',168,'hours','','Numbers and measures'],['How many degrees are there in a full circle?',360,'degrees','','Numbers and measures'],['Which number is CD in Roman numerals?',400,'','','Numbers and measures'],['How many minutes are there in a day?',1440,'minutes','','Numbers and measures'],['What is 17 times 6?',102,'','','Numbers and measures'],['What is 25 times 25?',625,'','','Numbers and measures'],['How many prime numbers are there below 20?',8,'primes','','Numbers and measures'],['How many tiles are there in a standard double-six domino set?',28,'tiles','','Games'],['How many squares are there on each face of a Rubik’s Cube?',9,'squares','','Games'],['How many spaces are there around a Monopoly board?',40,'spaces','','Games'],['How many cards are there in classic Uno?',108,'cards','','Games'],['How many blocks are there in Jenga?',54,'blocks','','Games'],['How many letter tiles are there in English Scrabble?',100,'tiles','Including two blanks','Games'],['Which year was the full version of Minecraft released?',2011,'','','Games'],
['How hot can lava get, roughly?',1200,'degrees Celsius','','Science'],['How many degrees Fahrenheit is it when water freezes?',32,'degrees','','Science'],['How many elements are there in the periodic table?',118,'elements','','Science'],['How fast does sound travel in air, roughly?',343,'metres per second','','Science'],['How many hours a day does a koala sleep, roughly?',20,'hours','','Animals'],['How fast can a cheetah run, roughly?',110,'km/h','','Animals'],['How fast can a peregrine falcon dive, roughly?',320,'km/h','Some have been measured even faster','Animals'],['How many teeth does an adult dog have?',42,'teeth','','Animals'],['How many days does a hen sit on her eggs?',21,'days','','Animals'],['How many legs does a lobster have, counting the claws?',10,'legs','','Animals'],['How many eyes do most spiders have?',8,'eyes','','Animals'],['How many times a second does a hummingbird beat its wings, roughly?',50,'times','Some species even more','Did you know?'],['How many litres can a really thirsty camel drink in a quarter of an hour, roughly?',100,'litres','','Did you know?'],['How many steps are there to the top of the Eiffel Tower, roughly?',1665,'steps','','Places and landmarks'],['How tall is the Statue of Liberty with its pedestal?',93,'metres','','Places and landmarks'],['How many metres tall is the London Eye?',135,'metres','','Places and landmarks'],['How many colours do we usually say a rainbow has?',7,'colours','','Nature and weather'],
['Which year did the first iPhone come out?',2007,'','','Technology'],['Which year was YouTube founded?',2005,'','','Technology'],['Which year was Google founded?',1998,'','','Technology'],['Which year was Wikipedia launched?',2001,'','','Technology'],['Which year did the Titanic sink?',1912,'','','History'],['Which year was the first Harry Potter book published?',1997,'','','Books'],['How many letters are there in the Greek alphabet?',24,'letters','','Language'],['How many presents are given in total in The Twelve Days of Christmas?',364,'presents','One for every day of the year but one','Christmas'],['How many days is it from Christmas Eve to New Year’s Eve?',7,'days','','Christmas'],['How many wives did Henry VIII have?',6,'wives','','History'],['For how many years was Elizabeth II Queen?',70,'years','1952 to 2022','History']);
FAKTA.push(['Wombat poo is shaped like ____.','cubes',['sausages','stars','rings'],'The gut shapes it, and it stops the poo from rolling away'],['Scotland’s national animal is ____.','the unicorn',['the Loch Ness Monster','the sheep','the golden eagle'],'It has been a Scottish symbol since the Middle Ages'],['An octopus has three ____.','hearts',['heads','mouths','stomachs'],'And its blood is blue'],['In Switzerland you’re not allowed to keep only one ____.','guinea pig',['cat','hen','canary'],'Guinea pigs live in groups, so you need at least two'],['The Norwegian King’s Guard has a mascot at Edinburgh Zoo. It’s a ____.','penguin',['moose','polar bear','raven'],'Sir Nils Olav has even been knighted'],['Napoleon was once chased by a horde of ____ during a hunt.','rabbits',['geese','pigs','monkeys'],'That’s how one of his generals told the story'],['In 1919, part of Boston was flooded with ____.','molasses',['beer','milk','tomato soup'],'21 people died in the sticky wave'],['In 1932, the Australian army went to war against ____.','emus',['kangaroos','rabbits','crocodiles'],'The birds came out on top'],['The Romans put a tax on the trade in ____.','urine',['shade','laughter','rainwater'],'It was used for washing clothes'],['The first item with a barcode to be sold in a shop was a pack of ____.','chewing gum',['milk','cigarettes','soap'],'In Ohio in 1974'],['Peter the Great of Russia introduced a tax on ____.','beards',['dogs','singing','tall hats'],'Those who paid got a small coin as proof'],['A group of flamingos is called a ____.','flamboyance',['ballet','blush','cocktail'],'It suits them'],['Honey found in ancient Egyptian tombs was ____.','still edible',['radioactive','black as tar','hard as glass'],'Honey keeps for a very long time'],['Botanically speaking, a strawberry isn’t a berry, but a ____ is.','banana',['blackberry','raspberry','cherry'],'Watermelons and tomatoes are berries too'],['With seahorses, it’s ____ who gets pregnant.','the male',['the grandmother','the oldest','the whole group'],'He carries the eggs in a pouch'],['When sea otters sleep, they sometimes ____.','hold hands',['snore in harmony','hang upside down','take turns on guard'],'So they don’t drift apart'],['The fingerprints of a ____ can be hard to tell from a human’s.','koala',['cat','beaver','parrot'],'They look alike even under a microscope'],['Cows have best friends and get ____ when they’re separated.','stressed',['quieter for a week','happier','hungry'],'It showed in their heart rate in a British study'],['A zebra’s stripes can help it avoid ____.','insect bites',['the cold','sunburn','photographers'],'Flies miss when they try to land'],['Butterflies taste with their ____.','feet',['wings','eyes','stomach'],'They can tell if a plant is good for laying eggs on'],['A snail can have thousands of ____.','teeth',['eyes','legs','noses'],'They sit on its tongue'],['A sloth climbs down from its tree about once a week to ____.','go to the toilet',['eat','bathe','meet friends'],'It’s the most dangerous trip it makes'],['The full ceremonial name of Bangkok has more than 160 ____.','letters',['temples','vowels in a row','words'],'Locals call it Krung Thep'],['Canada is said to have more ____ than the rest of the world put together.','lakes',['moose','ice hockey rinks','trees'],'It depends on how small ones you count'],['The world’s shortest scheduled flight, in Scotland, often takes less than ____.','two minutes',['five seconds','ten minutes','half an hour'],'Between the islands of Westray and Papa Westray'],['The whole of Vatican City is smaller than ____.','Central Park in New York',['a football pitch','the White House garden','an average supermarket'],'About 0.44 square kilometres'],['Saudi Arabia has imported ____ from Australia.','camels',['sand for the desert','cactuses','sandals'],'Australia has large herds of wild camels'],['Some of the ashes of the man who designed the Pringles can were ____.','buried in a Pringles can',['shot into space','mixed into crisps','spread over a potato field'],'Fredric Baur, in 2008'],['Nintendo was founded in 1889 and first made ____.','playing cards',['kimonos','robot toys','rice cookers'],'Long before Super Mario'],['Each year Lego makes hundreds of millions of tiny ____, more than any car brand makes full size.','tyres',['steering wheels','engines','bicycles'],'Guinness World Records has listed it as the biggest maker'],['The first computer mouse was made of ____.','wood',['bone','steel','rubber'],'Doug Engelbart’s team built it in the 1960s'],['The word robot comes from a Czech word for ____.','forced labour',['machine','servant','iron man'],'From a play in 1920'],['The word Bluetooth comes from ____.','a Viking king',['a dentist','a fish','a rock song'],'Harald Bluetooth united Denmark, and the technology unites gadgets'],['The last mammoths were still alive when ____.','the pyramids were built',['Jesus was born','the Vikings set sail','Columbus left Spain'],'On an island north of Siberia'],['Sharks have been around longer than ____.','trees',['the sea','rocks','the Moon'],'They’ve been swimming for more than 400 million years'],['On Venus, one turn on its axis takes longer than a ____ there.','year',['century','decade','human life'],'The planet spins incredibly slowly'],['Footprints on the Moon can last for millions of years because there’s no ____.','wind',['dust','light','gravity'],'No wind or rain to wipe them out'],['Astronauts say that space smells a bit like ____.','burnt steak and metal',['wet grass','vanilla','chlorine'],'The smell clings to their suits after a spacewalk'],['An ordinary fluffy cloud can weigh about as much as ____.','a hundred elephants',['a sack of potatoes','a car','a cat'],'Around 500 tonnes, spread over a huge amount of air'],['You’re slightly ____ in the morning than in the evening.','taller',['heavier','older','warmer'],'The discs in your back are squeezed together during the day'],['The smallest bone in the body is in the ____.','ear',['nose','little toe','hand'],'The stirrup is about three millimetres long'],['In the 1830s ketchup was sold in the USA as ____.','medicine',['paint','soap','perfume'],'For upset stomachs'],['In EU rules on jam, the carrot counts as ____.','a fruit',['a spice','a nut','a fish'],'Portugal makes carrot jam'],['Hawaiian pizza was invented in ____.','Canada',['Hawaii','Italy','Australia'],'By a man born in Greece'],['At the first modern Olympics, winners received ____ rather than gold.','a silver medal',['a cow','money','a bronze medal'],'In Athens in 1896'],['From 1912 to 1948 you could win an Olympic medal in ____.','painting and music',['cooking','chess','ballooning'],'The arts had their own events'],['The longest tennis match ever lasted three days and more than ____ hours.','11',['5','20','31'],'Isner against Mahut at Wimbledon in 2010'],['The World Cup trophy was stolen in England in 1966 and found by ____.','a dog',['a schoolboy','a taxi driver','a police horse'],'The dog was called Pickles'],['Finland hosts the world championship in ____, where the prize is the wife’s weight in beer.','wife-carrying',['swamp football','air guitar','boot throwing'],'It’s held in Sonkajärvi'],['In Japan, KFC has become a popular meal for ____.','Christmas',['Easter','weddings','New Year swims'],'After an advertising campaign in the 1970s'],['Every year people meet in the Spanish town of Buñol to throw ____ at each other.','tomatoes',['oranges','eggs','pillows'],'The festival is called La Tomatina'],['An American teenager stayed awake for ____ days for a school project.','11',['4','21','35'],'Randy Gardner in 1964. Don’t try it'],['The oldest known cat lived to be ____.','38',['22','29','51'],'She was called Creme Puff and lived in Texas'],['For many years a man in New Zealand worked as the official ____ of Christchurch.','wizard',['pirate','dream reader','elephant keeper'],'The city paid him until 2021'],['A scientist won an Ig Nobel Prize for making a ____ float using magnets.','frog',['cat','hamburger','professor'],'Andre Geim later won a real Nobel Prize as well'],['The first person to go over Niagara Falls in a barrel and survive was a ____.','63-year-old teacher',['20-year-old acrobat','French chef','priest'],'Annie Edson Taylor, on her birthday in 1901'],['Bubble wrap was first meant to be ____.','wallpaper',['an air mattress','a bathing cap','shoes'],'In 1957. Nobody wanted it on their wall'],['Play-Doh was originally sold as ____.','a wallpaper cleaner',['toothpaste','bread dough','glue'],'Children found it was more fun to play with'],['The Slinky was invented when an engineer ____.','dropped a spring on the floor',['repaired a bed','fell down the stairs','built a telephone'],'Richard James worked on equipment for ships'],['The man behind the glue on Post-it notes was really trying to make ____.','a super-strong glue',['a bookmark','fly paper','unrippable paper'],'It came out far too weak, and that turned out to be the point'],['The ice lolly was invented by ____ who left a drink with a stick in it outside overnight.','an 11-year-old boy',['a polar explorer','a grandmother','a caretaker'],'Frank Epperson in 1905'],['The microwave oven came about after an engineer noticed that ____ in his pocket had melted.','the chocolate',['the keys','the phone','the butter'],'Percy Spencer worked on radar'],['Wrapped around a woodpecker’s skull is the base of its ____.','tongue',['eyes','brain','beak'],'It’s so long that it has to go somewhere'],['Jellyfish have lived on Earth longer than ____.','dinosaurs',['the sea','bacteria','the Moon'],'For at least 500 million years. Without a brain'],['A cockroach can survive for days without ____.','its head',['a stomach','air','blood'],'It breathes through small holes in its body'],['Lobsters wee from their ____.','faces',['claws','tails','legs'],'They use it to communicate'],['A frog’s eyes help it to ____.','swallow its food',['breathe','hear','jump further'],'It pushes them down against the roof of its mouth'],['A male penguin often gives the female a ____ to show he’s interested.','pebble',['fish','feather','lump of ice'],'It’s used to build the nest'],['Clownfish, like Nemo, can ____ when the group needs it.','change sex',['turn blue','fly','talk to sharks'],'They’re all born male'],['Maggots are still used in hospitals to ____.','clean wounds',['measure fevers','make pills','wash floors'],'They only eat the dead tissue'],['The Moon is moving away from Earth about as fast as ____.','your fingernails grow',['a train travels','hair falls out','a snail crawls'],'Just under four centimetres a year'],['It probably rains ____ on Neptune and Uranus.','diamonds',['iron','wine','salt'],'The pressure is so high that carbon is squeezed together'],['An American counted out loud to one million. It took ____.','89 days',['two days','a week','three years'],'Jeremy Harper in 2007, live online'],['The first text message ever sent, in 1992, said ____.','“Merry Christmas”',['“Hello”','“Test 1”','“Call me”'],'Sent by Neil Papworth on 3 December'],['The first item listed on what became eBay was a broken ____.','laser pointer',['bicycle','computer','guitar'],'The buyer collected broken laser pointers'],['The name Google plays on googol, which is a 1 followed by ____ zeros.','a hundred',['ten','a thousand','twelve'],'The word was made up by a nine-year-old'],['The actor inside the Darth Vader suit was surprised that ____.','his voice had been replaced',['the film was in colour','he was the villain','there would be a sequel'],'James Earl Jones provided the voice'],['The T. rex roar in Jurassic Park is partly made from a ____.','baby elephant',['vacuum cleaner','hungry chef','chainsaw'],'Mixed with tiger and alligator'],['In The Wizard of Oz, the fake snow was made of ____.','asbestos',['sugar','mashed potato','soap'],'That was common then. It’s dangerous'],['Mario’s first name was ____.','Jumpman',['Plumber Joe','Luigi','Moustache Man'],'In Donkey Kong from 1981'],['Pac-Man is partly inspired by a ____ with one slice missing.','pizza',['cheese','moon','clock'],'Says his creator, Toru Iwatani'],['The ghosts in Pac-Man have names. The orange one is called ____.','Clyde',['Kevin','Boo','Pinky'],'The others are Blinky, Pinky and Inky'],['In Iceland, roads have sometimes been planned with ____ in mind.','elves',['volcano gods','trolls with driving licences','whales'],'Rocks have been moved after protests'],['On Svalbard, in the far north, people aren’t allowed to keep a ____.','cat',['dog','bicycle','plant'],'To protect the birds'],['Every year people run down a very steep hill in England to catch ____.','a cheese',['a barrel','a pig','a mayor'],'At Cooper’s Hill in Gloucestershire'],['In 1992 Singapore banned the sale of ____.','chewing gum',['ketchup','balloons','hats'],'To keep the trains clean. Some kinds are allowed again'],['The Ig Nobel Prize is for research that first makes people laugh, and then makes them ____.','think',['cry','pay','fall asleep'],'It’s awarded every year'],['In space, astronauts temporarily become ____.','taller',['colour-blind','blonder','left-handed'],'By up to a few centimetres, because the spine stretches'],['The national sport of Afghanistan, buzkashi, is played on horseback with ____.','a goat carcass',['a melon','a rolled-up carpet','a drum'],'It’s a bit like polo'],['The inventor of the Frisbee golf basket had his ashes made into ____.','frisbees',['a trophy','golf balls','fireworks'],'Ed Headrick, who died in 2002'],['In Britain, “the bird” that wartime spies sent home was usually ____.','a pigeon',['an owl','a duck','a parrot'],'32 pigeons were given the Dickin Medal'],['King Charles II’s coronation is one reason why the ____ at the Tower of London may never leave, legend says.','ravens',['lions','corgis','cats'],'If they go, the kingdom falls'],['Oxford University is older than ____.','the Aztec Empire',['the pyramids','the Roman Empire','Stonehenge'],'Teaching started around 1096'],['Heinz ketchup is meant to leave the bottle at about ____ an hour.','0.045 kilometres',['5 kilometres','30 kilometres','2 kilometres'],'If it runs faster, it’s rejected, the company has said'],['The unicorn, the lion and the ____ all appear on national coats of arms.','kangaroo',['hedgehog','hamster','goldfish'],'The kangaroo stands on Australia’s']);
FAKTA.splice(FAKTA.findIndex(f => f[0].startsWith('King Charles II’s')), 1, ['Legend says the kingdom will fall if the ____ ever leave the Tower of London.','ravens',['lions','corgis','cats'],'At least six are always kept there']);
FAKTA.splice(FAKTA.findIndex(f => f[0].startsWith('In Britain, “the bird”')), 1, ['In the Second World War, 32 ____ were awarded the Dickin Medal for bravery.','pigeons',['parrots','ducks','goldfish'],'They carried messages home']);
FAKTA.splice(FAKTA.findIndex(f => f[0].startsWith('The unicorn, the lion')), 1);
for (const [q, a, g, om] of FAKTA) QUIZ.push(['Did you know?', 2, q.replace('____', '…'), a, om, g]);
const LISTER = [
{ t:'Records', sp:'is tallest', mer:'Taller', mindre:'Shorter', e:'metres', f:'byggverk', l:[['Burj Khalifa',828],['Empire State Building',443],['The Eiffel Tower',330],['The tower with Big Ben',96],['The Shard in London',310],['The Leaning Tower of Pisa',56],['The Great Pyramid of Giza',139],['CN Tower',553],['Shanghai Tower',632],['The Berlin TV Tower',368],['Space Needle',184],['Blackpool Tower',158],['London Eye',135],['Petronas Towers',452],['Christ the Redeemer in Rio',38]] },
{ t:'Geography', sp:'is highest', mer:'Higher', mindre:'Lower', e:'metres', f:'fjell', l:[['Mount Everest',8849],['Kilimanjaro',5895],['Mont Blanc',4806],['Aoraki/Mount Cook',3724],['Denali',6190],['Aconcagua',6961],['Mount Fuji',3776],['Vesuvius',1281],['Ben Nevis',1345],['Snowdon',1085],['Mount Kosciuszko',2228],['Scafell Pike',978],['Mount Olympus',2918],['Uluru',863]] },
{ t:'Animals', sp:'is fastest', mer:'Faster', mindre:'Slower', e:'km/h', f:'dyr', l:[['Cheetah',110],['Lion',80],['Horse',70],['Moose',56],['Elephant',40],['House cat',48],['Pig',17],['Giant tortoise',0.3],['Mouse',13],['Hippo',30],['Dolphin',37],['Diving peregrine falcon',320]] },
{ t:'Animals', sp:'is heaviest', mer:'Heavier', mindre:'Lighter', e:'kg', f:'dyr', l:[['Blue whale',150000],['African elephant',6000],['Rhino',2300],['Giraffe',1200],['Polar bear',450],['Lion',190],['Emperor penguin',30],['House cat',4.5],['Ostrich',120],['Hedgehog',0.8],['Mouse',0.02],['Kangaroo',85],['Wolverine',15]] },
{ t:'Geography', sp:'has the most people', mer:'More', mindre:'Fewer', e:'million', f:'land', l:[['India',1440],['The USA',340],['Indonesia',280],['Nigeria',225],['Brazil',212],['Russia',144],['Japan',124],['Egypt',114],['Germany',84],['The UK',69],['France',68],['South Africa',63],['Spain',48],['Canada',40],['Australia',27],['The Netherlands',18],['Sweden',10.6],['Ireland',5.4],['New Zealand',5.3],['Croatia',3.9],['Iceland',0.39],['Monaco',0.04],['Pakistan',240],['Mexico',130],['Vietnam',100],['Italy',59]] },
{ t:'Geography', sp:'is furthest from London', mer:'Further', mindre:'Closer', e:'km as the crow flies', f:'byer', l:[['Birmingham',163],['Edinburgh',534],['Dublin',464],['Paris',344],['Copenhagen',955],['Rome',1434],['New York',5570],['Tokyo',9560],['Sydney',16990],['Reykjavik',1890],['Berlin',930],['Athens',2390],['Cape Town',9670]] },
{ t:'Space', sp:'is biggest', mer:'Bigger', mindre:'Smaller', e:'km across', f:'himmellegemer', l:[['Mercury',4879],['Venus',12104],['Mars',6779],['Jupiter',139820],['Saturn',116460],['Uranus',50724],['The Moon',3474],['The Sun',1391000],['Pluto',2377]] },
{ t:'Geography', sp:'is longest', mer:'Longer', mindre:'Shorter', e:'km', f:'elver', l:[['The Nile',6650],['The Danube',2850],['The Rhine',1230],['The Severn',354],['The Mississippi',3770],['The Volga',3530],['The Seine',777],['The Tyne',118]] },
{ t:'Film and series', sp:'lasts longest', mer:'Longer', mindre:'Shorter', e:'minutes', f:'filmer', l:[['Titanic',194],['Frozen',102],['Toy Story',81],['Avengers: Endgame',181],['Barbie',114],['The Return of the King',201],['The Dark Knight',152],['Shrek',90]] },
{ t:'Money', sp:'cost the most when it came out', mer:'More expensive', mindre:'Cheaper', e:'dollars', f:'dingser', l:[['First iPhone',499],['First iPod',399],['First PlayStation',299],['PlayStation 3',599],['Game Boy',90],['Nintendo 64',199],['Nintendo Wii',249],['Sega Saturn',399],['3DO',699],['Game Boy Color',70]] }];
HINT.push(['Octopus',['I have three hearts','My blood is blue','I can change colour','I squirt ink','I have eight arms']],['Paris',['I’m a city with a river running through me','I’ve hosted the Summer Olympics three times','Couples hang padlocks on my bridges','The Louvre is here','The Eiffel Tower is here']],['Microwave oven',['I was discovered by accident','Melted chocolate in a pocket gave somebody the idea','Things go round and round inside me','Metal makes me angry','I heat up your leftovers']],['Shakespeare',['I had a daughter called Susanna and twins','I left my wife my second-best bed','My theatre was called the Globe','I came from Stratford-upon-Avon','I wrote Romeo and Juliet']],['The Moon',['I move a few centimetres further away every year','I always show you the same side','I move the sea','Twelve people have walked on me','I’m full about once a month']],['Giraffe',['I sleep very little','My tongue is dark and nearly half a metre long','I have as many neck bones as you','I eat from the treetops','I’m the tallest animal in the world']],['Iceland',['I have hardly any forests','I don’t have an army','I lie on two tectonic plates','I have hot springs and volcanoes','My capital is Reykjavik']],['Paper clip',['I’m small and made of metal','I started out as a straight piece of wire','People use me to press tiny reset buttons','Microsoft gave me eyes','I hold sheets of paper together']],['The Sun',['I’m about 4.6 billion years old','I’m mostly hydrogen','All the planets dance round me','I’m a star','You shouldn’t look straight at me']],['Lego',['My name comes from two Danish words','I began as wooden toys','I hurt when you step on me','I have my own theme parks','I’m bricks from Denmark']],['Chess',['I probably came from India','I have 32 pieces','The queen is the strongest','I often end with a handshake','You win me with checkmate']],['Penguin',['Some of us propose with a pebble','I’m a bird','I swim better than I walk','I don’t live at the North Pole','I look as if I’m wearing a dinner jacket']],['Pizza',['I’m eaten folded, sliced or with a knife and fork','One version of me is named after a queen','Pineapple on me starts arguments','I come from Naples','I’m round but come in a square box']],['Tea',['I’m the most popular drink in the world after water','A party in Boston threw me in the harbour','I’m made from leaves','People argue about when to add the milk','I’m often made in a pot or with a bag']],['Coffee',['I’m a seed that people call a bean','They say I come from Ethiopia','I’m a tree, a drink and a break','I keep you awake','I’m served black or with milk']],['Japan',['I’m made up of thousands of islands','I have an emperor','I have bullet trains','Sushi comes from me','My flag is a red sun']],['Rainbow',['Nobody has ever reached my end','I’m really a circle','I need sun and water','They say there’s gold where I end','I have seven colours']],['Leonardo da Vinci',['I often wrote back to front','I drew flying machines','I came from Italy','A ninja turtle shares my name','I painted the Mona Lisa']],['The Thames',['I rise in the Cotswolds','I used to freeze over, with fairs on the ice','I have a barrier against floods','I flow through Oxford','I run past Big Ben']],['Vampire',['I don’t like garlic','I have no reflection','I often have to be invited in','I sleep in a coffin','I drink blood']],['Parachute',['Leonardo drew an early version of me','I’m packed very carefully','I’m made of fabric','I should be opened in good time','You use me when you jump out of a plane']],['Lift',['My life has its ups and downs','People go quiet inside me','I often have a mirror','I have buttons','The alternative is the stairs']],['Harry Potter',['I lived under the stairs','I talk to snakes','I have an owl','I have a scar on my forehead','I go to Hogwarts']],['Gold',['I’m element number 79','I don’t rust','My purity is given in carats','People went to the Klondike for me','First place gets me']],['Vacuum cleaner',['I’m always hungry but never full','The cat hates me','I live in a cupboard','I make a noise when I eat','I clean the carpet']],['Dentist',['You look at the ceiling when you visit me','I ask questions you can’t answer','I have a chair that tips back','I have a small drill','I check your teeth']],['Remote control',['I disappear when you need me','I’m often found in the sofa','Whoever has me is in charge','I need batteries','I change the channel']],['Hedgehog',['I roll up when I’m scared','I sleep all winter','I’m out at night','Milk makes me ill','I have thousands of spines']],['Football',['I get kicked at work','Everyone runs after me','I end up in the net','Only one player on each team may handle me','I’m played with for 90 minutes']],['Donald Duck',['I don’t wear trousers','I often lose my temper','My car’s number is 313','I look after three nephews','My uncle is very rich']],['Washing machine',['I go round in circles at work','I get the blame when something goes missing','I like soap','I shake most at the end','Your socks have been inside me']],['Bicycle',['I have gears but no engine','I need balance','I don’t work unless you push','The Tour de France is all about me','I have two wheels and a bell']],['Snowman',['I’m at my best when you’re freezing','My arms are often made of wood','I get shorter in spring','You could eat my nose','I’m made of big balls of snow']],['Camera',['I blink faster than you','I have a lens but don’t need glasses','People smile at me','I live in your phone','I take pictures']],['London',['I have a bridge that people think has another name','I have eight royal parks','My underground map is famous','I’ve hosted the Summer Olympics three times','Big Ben is here']],['Bee',['I dance to show the way','I have five eyes','I have a queen','I’m stripy','I make honey']],['Titanic',['I was on my way to New York','My band played until the end','I had too few lifeboats','I became a film with Leonardo DiCaprio','I hit an iceberg in 1912']],['Toothbrush',['I live in the bathroom','I should be replaced every three months','I have bristles','You use me for two minutes','I keep your teeth clean']],['Egypt',['Most of me is sand','My cats were worshipped','My writing was pictures','The Nile flows through me','I have pyramids']],['Umbrella',['I often get left on the bus','The wind can turn me inside out','I have many metal arms','It’s bad luck to open me indoors, they say','I keep you dry']],['Butterfly',['I taste with my feet','I was something completely different when I was young','I’ve lived in a chrysalis','I can be in your stomach when you’re nervous','I have colourful wings']],['Monopoly',['I ruin friendships','I have a jail you can pay your way out of','You get money when you pass go','I have houses, hotels and chance cards','Everyone wants Mayfair or Boardwalk']],['Dragon',['I only exist in stories, but one sort of lizard has my name','I often guard gold','I’m in the Chinese zodiac','I’m on the flag of Wales','I breathe fire']],['Potato',['I came from South America','I have eyes but can’t see','I caused a famine in Ireland when I failed','You can bake, boil or mash me','I become chips and crisps']],['Hen',['I have wings but fly badly','I’m related to the dinosaurs','I live in a coop','My husband crows','I lay eggs']],['Key',['I’m gone when you’re in a hurry','I have teeth but don’t bite','Musicians have me too','I often hang on a ring','I unlock the door']],['Volcano',['I can sleep for hundreds of years','I can stop air traffic','I destroyed Pompeii','I have a crater','I spew lava']],['Sherlock Holmes',['I play the violin','My brother is called Mycroft','I have a friend who’s a doctor','I live at 221B Baker Street','I’m a famous detective']],['Kangaroo',['I can’t easily walk backwards','I box','I’m on a coat of arms','I come from Australia','I carry my baby in a pouch']],['Christmas tree',['Prince Albert helped make me popular in Britain','I drop bits on the floor','I stand in a corner once a year','I have a star on top','There are presents under me']]);
Object.assign(HINTVAR, { 'Octopus':['octopuses','squid'], 'Microwave oven':['microwave','micro'], 'Shakespeare':['William Shakespeare'], 'The Moon':['moon'], 'Paper clip':['paperclip','Clippy','clip'], 'The Sun':['sun'], 'Lego':['lego bricks','lego brick'], 'Chess':['chess game'], 'Tea':['cup of tea','tea leaves'], 'Coffee':['coffee bean','coffee beans'], 'Leonardo da Vinci':['Da Vinci','Leonardo'], 'The Thames':['thames','river thames'], 'Vampire':['Dracula'], 'Lift':['elevator'], 'Harry Potter':['Harry'], 'Gold':['gold medal'], 'Vacuum cleaner':['hoover','vacuum','robot vacuum'], 'Dentist':['the dentist','dentist’s'], 'Remote control':['remote','tv remote'], 'Football':['ball','soccer ball','soccer'], 'Donald Duck':['Donald'], 'Bicycle':['bike','cycle'], 'Camera':['phone camera'], 'Bee':['honey bee','honeybee','bees'], 'Titanic':['the titanic'], 'Potato':['potatoes','spud'], 'Hen':['chicken','hens'], 'Key':['keys','door key'], 'Sherlock Holmes':['Sherlock','Holmes'], 'Christmas tree':['tree','xmas tree'], 'Washing machine':['washer'], 'Umbrella':['brolly'] });
const kf = (a, b, c) => FELLES.push(c ? [a.split(','), b, c] : [a.split(','), b]);
kf('Mercury,Mars,Jupiter,Venus','Planets named after Roman gods'); kf('Winston,Margaret,Tony,Boris','First names of British prime ministers'); kf('Piano,Guitar,Harp,Violin','Instruments with strings','Yes, the piano too'); kf('Key,Bass,Note,Bar','Words to do with music'); kf('Crossword,Sudoku,Riddle,Jigsaw','Puzzles you solve'); kf('Mayflower,Titanic,Victory,Endeavour','Famous ships'); kf('London,Paris,Rome,Athens','Cities that have hosted the Summer Olympics'); kf('Chess,Ludo,Draughts,Monopoly','Board games'); kf('Pizza,Coin,Cake,Clock','Things that are often round'); kf('Rudolph,Sven,Blitzen,Dasher','Famous reindeer','Sven is from Frozen'); kf('Balloon,Tyre,Lungs,Football','Things you fill with air'); kf('Moose,Reindeer,Roe,Elk','Kinds of deer'); kf('Potato,Carrot,Beetroot,Onion','Food that grows underground'); kf('Snow,Rain,Hail,Sleet','Things that fall from the sky as weather'); kf('King,Queen,Bishop,Pawn','Chess pieces'); kf('Donald,Daisy,Huey,Scrooge','Ducks from Duckburg'); kf('Judge,Jury,Witness,Prosecutor','Roles in a courtroom'); kf('Thor,Odin,Frigg,Tyr','Gods who gave their names to days of the week','Thursday, Wednesday, Friday and Tuesday'); kf('Mars,Snickers,Twix,Bounty','Chocolate bars'); kf('Dover,Calais,Holyhead,Dublin','Ferry ports'); kf('Yellow,Red,Green,Blue','Colours in the Olympic rings','The fifth is black'); kf('Pen,Paper,Rubber,Ruler','Things in a school bag'); kf('Rembrandt,Picasso,Munch,Monet','Painters'); kf('Ross,Joey,Monica,Phoebe','Characters in Friends'); kf('Ringo,Paul,John,George','The Beatles'); kf('Slalom,Biathlon,Ski jumping,Cross-country','Sports on skis'); kf('Vanilla,Strawberry,Pistachio,Chocolate','Ice cream flavours'); kf('Leo,Libra,Gemini,Pisces','Star signs'); kf('Diamonds,Clubs,Spades,Hearts','Suits in a pack of cards'); kf('Denmark,Sweden,Norway,Spain','Countries with a king','Written in 2026'); kf('Snow,Sugar,Salt,Milk','Things that are white'); kf('Comb,Saw,Zip,Crocodile','Things with teeth'); kf('Zebra,Tiger,Barcode,Bee','Things with stripes'); kf('Onion,Cake,Earth,Lasagne','Things with layers'); kf('Knife,Fork,Spoon,Ladle','Kitchen and table tools'); kf('Chick,Lamb,Calf,Foal','Baby animals'); kf('Bakerloo,Victoria,Jubilee,Central','Lines on the London Underground'); kf('Baby,Ginger,Scary,Sporty','Spice Girls'); kf('Needle,Potato,Storm,Hurricane','Things with an eye or eyes'); kf('Dopey,Sneezy,Happy,Doc','Snow White’s dwarfs'); kf('Big Mac,Whopper,Slider,Cheeseburger','Burgers'); kf('Java,Python,Ruby,Swift','Programming languages'); kf('Cheddar,Brie,Feta,Gouda','Cheeses'); kf('Maple,Oak,Birch,Ash','Trees'); kf('Tango,Salsa,Waltz,Foxtrot','Dances'); kf('Fly,Crane,Swallow,Duck','Animals that are also verbs'); kf('Ankle,Elbow,Knee,Shoulder','Joints in the body');

// Same order as land.js, because the flag picture uses the position. From world-countries (mledoze, ODbL)
// [code, name, capital, continent, km², neighbours, currency with one word in front, level]
const LAND = [
["AF","Afghanistan","Kabul","Asia",652230,"IR PK TM UZ TJ CN","x afghani",2],
["AL","Albania","Tirana","Europe",28748,"ME GR MK","x lek",2],
["DZ","Algeria","Algiers","Africa",2381741,"TN LY NE MR ML MA","x dinar",2],
["AD","Andorra","Andorra la Vella","Europe",468,"FR ES","euro",2],
["AO","Angola","Luanda","Africa",1246700,"CG CD ZM NA","x kwanza",3],
["AG","Antigua and Barbuda","Saint John's","North America",442,"","x dollar",4],
["AR","Argentina","Buenos Aires","South America",2780400,"BO BR CL PY UY","x peso",1],
["AM","Armenia","Yerevan","Asia",29743,"AZ GE IR TR","x dram",2],
["AZ","Azerbaijan","Baku","Asia",86600,"AM GE IR RU TR","x manat",2],
["AU","Australia","Canberra","Oceania",7692024,"","x dollar",1],
["BS","Bahamas","Nassau","North America",13943,"","x dollar",3],
["BH","Bahrain","Manama","Asia",765,"","x dinar",4],
["BD","Bangladesh","Dhaka","Asia",147570,"MM IN","x taka",2],
["BB","Barbados","Bridgetown","North America",430,"","x dollar",4],
["BY","Belarus","Minsk","Europe",207600,"LV LT PL RU UA","x rouble",2],
["BE","Belgium","Brussels","Europe",30528,"FR DE LU NL","euro",1],
["BZ","Belize","Belmopan","North America",22966,"GT MX","x dollar",3],
["BJ","Benin","Porto-Novo","Africa",112622,"BF NE NG TG","x CFA franc",3],
["BT","Bhutan","Thimphu","Asia",38394,"CN IN","x ngultrum",3],
["BO","Bolivia","","South America",1098581,"AR BR CL PY PE","x boliviano",2],
["BA","Bosnia and Herzegovina","Sarajevo","Europe",51209,"HR ME RS","x mark",2],
["BW","Botswana","Gaborone","Africa",582000,"NA ZA ZM ZW","x pula",3],
["BR","Brazil","Brasília","South America",8515767,"AR BO CO GY PY PE SR UY VE","x real",1],
["BN","Brunei","Bandar Seri Begawan","Asia",5765,"MY","x dollar",3],
["BG","Bulgaria","Sofia","Europe",110879,"GR MK RO RS TR","x lev",2],
["BF","Burkina Faso","Ouagadougou","Africa",272967,"BJ CI GH ML NE TG","x CFA franc",3],
["BI","Burundi","Gitega","Africa",27834,"CD RW TZ","x franc",3],
["CA","Canada","Ottawa","North America",9984670,"US","x dollar",1],
["CL","Chile","Santiago","South America",756102,"AR BO PE","x peso",2],
["CO","Colombia","Bogotá","South America",1141748,"BR EC PA PE VE","x peso",2],
["CR","Costa Rica","San José","North America",51100,"NI PA","x colón",2],
["CU","Cuba","Havana","North America",109884,"","x peso",2],
["DK","Denmark","Copenhagen","Europe",43094,"DE","x krone",1],
["AE","United Arab Emirates","Abu Dhabi","Asia",83600,"OM SA","x dirham",2],
["CD","DR Congo","Kinshasa","Africa",2344858,"AO BI CF CG RW SS TZ UG ZM","x franc",2],
["DO","Dominican Republic","Santo Domingo","North America",48671,"HT","x peso",2],
["CF","Central African Republic","Bangui","Africa",622984,"CM TD CD CG SS SD","x CFA franc",3],
["DJ","Djibouti","Djibouti","Africa",23200,"ER ET SO","x franc",3],
["DM","Dominica","Roseau","North America",751,"","x dollar",4],
["EC","Ecuador","Quito","South America",276841,"CO PE","x dollar",2],
["EG","Egypt","Cairo","Africa",1002450,"IL LY SD","x pound",1],
["GQ","Equatorial Guinea","Malabo","Africa",28051,"CM GA","x CFA franc",3],
["SV","El Salvador","San Salvador","North America",21041,"GT HN","x dollar",3],
["CI","Ivory Coast","Yamoussoukro","Africa",322463,"BF GH GN LR ML","x CFA franc",3],
["ER","Eritrea","Asmara","Africa",117600,"DJ ET SD","x nakfa",3],
["EE","Estonia","Tallinn","Europe",45227,"LV RU","euro",2],
["SZ","Eswatini","","Africa",17364,"MZ ZA","x lilangeni",3],
["ET","Ethiopia","Addis Ababa","Africa",1104300,"DJ ER KE SO SS SD","x birr",2],
["FJ","Fiji","Suva","Oceania",18272,"","x dollar",2],
["PH","Philippines","Manila","Asia",342353,"","x peso",2],
["FI","Finland","Helsinki","Europe",338424,"NO SE RU","euro",1],
["FR","France","Paris","Europe",551695,"AD BE DE IT LU MC ES CH","euro",1],
["GA","Gabon","Libreville","Africa",267668,"CM CG GQ","x CFA franc",3],
["GM","Gambia","Banjul","Africa",10689,"SN","x dalasi",3],
["GE","Georgia","Tbilisi","Asia",69700,"AM AZ RU TR","x lari",2],
["GH","Ghana","Accra","Africa",238533,"BF CI TG","x cedi",2],
["GD","Grenada","St. George's","North America",344,"","x dollar",4],
["GT","Guatemala","Guatemala City","North America",108889,"BZ SV HN MX","x quetzal",2],
["GN","Guinea","Conakry","Africa",245857,"CI GW LR ML SN SL","x franc",3],
["GW","Guinea-Bissau","Bissau","Africa",36125,"GN SN","x CFA franc",3],
["GY","Guyana","Georgetown","South America",214969,"BR SR VE","x dollar",3],
["HT","Haiti","Port-au-Prince","North America",27750,"DO","x gourde",2],
["GR","Greece","Athens","Europe",131990,"AL BG TR MK","euro",1],
["HN","Honduras","Tegucigalpa","North America",112492,"GT SV NI","x lempira",3],
["IN","India","New Delhi","Asia",3287590,"BD BT MM CN NP PK","x rupee",1],
["ID","Indonesia","Jakarta","Asia",1904569,"TL MY PG","x rupiah",2],
["IQ","Iraq","Baghdad","Asia",438317,"IR JO KW SA SY TR","x dinar",2],
["IR","Iran","Tehran","Asia",1648195,"AF AM AZ IQ PK TR TM","x rial",2],
["IE","Ireland","Dublin","Europe",70273,"GB","euro",1],
["IS","Iceland","Reykjavik","Europe",103000,"","x króna",1],
["IL","Israel","","Asia",20770,"EG JO LB SY","x shekel",2],
["IT","Italy","Rome","Europe",301336,"AT FR SM SI CH VA","euro",1],
["JM","Jamaica","Kingston","North America",10991,"","x dollar",2],
["JP","Japan","Tokyo","Asia",377930,"","x yen",1],
["YE","Yemen","Sanaa","Asia",527968,"OM SA","x rial",3],
["JO","Jordan","Amman","Asia",89342,"IQ IL SA SY","x dinar",2],
["KH","Cambodia","Phnom Penh","Asia",181035,"LA TH VN","x riel",2],
["CM","Cameroon","Yaoundé","Africa",475442,"CF TD CG GQ GA NG","x CFA franc",2],
["CV","Cape Verde","Praia","Africa",4033,"","x escudo",3],
["KZ","Kazakhstan","Astana","Asia",2724900,"CN KG RU TM UZ","x tenge",2],
["KE","Kenya","Nairobi","Africa",580367,"ET SO SS TZ UG","x shilling",2],
["CN","China","Beijing","Asia",9706961,"AF BT MM IN KZ NP KP KG LA MN PK RU TJ VN","x yuan",1],
["KG","Kyrgyzstan","Bishkek","Asia",199951,"CN KZ TJ UZ","x som",3],
["KI","Kiribati","South Tarawa","Oceania",811,"","x dollar",4],
["KM","Comoros","Moroni","Africa",1862,"","x franc",4],
["HR","Croatia","Zagreb","Europe",56594,"BA HU ME RS SI","euro",2],
["KW","Kuwait","Kuwait City","Asia",17818,"IQ SA","x dinar",2],
["CY","Cyprus","Nicosia","Europe",9251,"","euro",2],
["LA","Laos","Vientiane","Asia",236800,"MM KH CN TH VN","x kip",3],
["LV","Latvia","Riga","Europe",64559,"BY EE LT RU","euro",2],
["LS","Lesotho","Maseru","Africa",30355,"ZA","x loti",3],
["LB","Lebanon","Beirut","Asia",10452,"IL SY","x pound",2],
["LR","Liberia","Monrovia","Africa",111369,"GN CI SL","x dollar",3],
["LY","Libya","Tripoli","Africa",1759540,"DZ TD EG NE SD TN","x dinar",2],
["LI","Liechtenstein","Vaduz","Europe",160,"AT CH","x franc",2],
["LT","Lithuania","Vilnius","Europe",65300,"BY LV PL RU","euro",2],
["LU","Luxembourg","Luxembourg","Europe",2586,"BE FR DE","euro",2],
["MG","Madagascar","Antananarivo","Africa",587041,"","x ariary",2],
["MW","Malawi","Lilongwe","Africa",118484,"MZ TZ ZM","x kwacha",3],
["MY","Malaysia","Kuala Lumpur","Asia",330803,"BN ID TH","x ringgit",2],
["MV","Maldives","Malé","Asia",300,"","x rufiyaa",4],
["ML","Mali","Bamako","Africa",1240192,"DZ BF GN CI MR NE SN","x CFA franc",3],
["MT","Malta","Valletta","Europe",316,"","euro",2],
["MA","Morocco","Rabat","Africa",446550,"DZ ES","x dirham",2],
["MH","Marshall Islands","Majuro","Oceania",181,"","x dollar",4],
["MR","Mauritania","Nouakchott","Africa",1030700,"DZ ML SN","x ouguiya",3],
["MU","Mauritius","Port Louis","Africa",2040,"","x rupee",4],
["MX","Mexico","Mexico City","North America",1964375,"BZ GT US","x peso",1],
["FM","Micronesia","Palikir","Oceania",702,"","",4],
["MD","Moldova","Chisinau","Europe",33846,"RO UA","x leu",2],
["MC","Monaco","Monaco","Europe",2.02,"FR","euro",2],
["MN","Mongolia","Ulaanbaatar","Asia",1564110,"CN RU","x tugrik",2],
["ME","Montenegro","Podgorica","Europe",13812,"AL BA HR RS","euro",2],
["MZ","Mozambique","Maputo","Africa",801590,"MW ZA SZ TZ ZM ZW","x metical",3],
["MM","Myanmar","Naypyidaw","Asia",676578,"BD CN IN LA TH","x kyat",2],
["NA","Namibia","Windhoek","Africa",825615,"AO BW ZA ZM","x dollar",3],
["NR","Nauru","","Oceania",21,"","x dollar",4],
["NL","Netherlands","Amsterdam","Europe",41850,"BE DE","euro",1],
["NP","Nepal","Kathmandu","Asia",147181,"CN IN","x rupee",2],
["NZ","New Zealand","Wellington","Oceania",270467,"","x dollar",2],
["NI","Nicaragua","Managua","North America",130373,"CR HN","x córdoba",3],
["NE","Niger","Niamey","Africa",1267000,"DZ BJ BF TD LY ML NG","x CFA franc",3],
["NG","Nigeria","Abuja","Africa",923768,"BJ CM TD NE","x naira",2],
["KP","North Korea","Pyongyang","Asia",120538,"CN KR RU","x won",2],
["MK","North Macedonia","Skopje","Europe",25713,"AL BG GR RS","x denar",2],
["NO","Norway","Oslo","Europe",323802,"FI SE RU","x krone",1],
["OM","Oman","Muscat","Asia",309500,"SA AE YE","x rial",3],
["PK","Pakistan","Islamabad","Asia",881912,"AF CN IN IR","x rupee",2],
["PW","Palau","Ngerulmud","Oceania",459,"","x dollar",4],
["PA","Panama","Panama City","North America",75417,"CO CR","x balboa",2],
["PG","Papua New Guinea","Port Moresby","Oceania",462840,"ID","x kina",3],
["PY","Paraguay","Asunción","South America",406752,"AR BO BR","x guarani",2],
["PE","Peru","Lima","South America",1285216,"BO BR CL CO EC","x sol",2],
["PL","Poland","Warsaw","Europe",312679,"BY CZ DE LT RU SK UA","x zloty",1],
["PT","Portugal","Lisbon","Europe",92090,"ES","euro",1],
["QA","Qatar","Doha","Asia",11586,"SA","x rial",2],
["CG","Republic of the Congo","Brazzaville","Africa",342000,"AO CM CF CD GA","x CFA franc",3],
["RO","Romania","Bucharest","Europe",238391,"BG HU MD RS UA","x leu",2],
["RU","Russia","Moscow","Europe",17098242,"AZ BY CN EE FI GE KZ KP LV LT MN NO PL UA","x rouble",1],
["RW","Rwanda","Kigali","Africa",26338,"BI CD TZ UG","x franc",3],
["KN","Saint Kitts and Nevis","Basseterre","North America",261,"","x dollar",4],
["SB","Solomon Islands","Honiara","Oceania",28896,"","x dollar",3],
["WS","Samoa","Apia","Oceania",2842,"","x tala",4],
["SM","San Marino","San Marino","Europe",61,"IT","euro",2],
["ST","São Tomé and Príncipe","São Tomé","Africa",964,"","x dobra",4],
["SA","Saudi Arabia","Riyadh","Asia",2149690,"IQ JO KW OM QA AE YE","x riyal",2],
["SN","Senegal","Dakar","Africa",196722,"GM GN GW ML MR","x CFA franc",2],
["RS","Serbia","Belgrade","Europe",88361,"BA BG HR HU MK ME RO","x dinar",2],
["SC","Seychelles","Victoria","Africa",452,"","x rupee",4],
["SL","Sierra Leone","Freetown","Africa",71740,"GN LR","x leone",3],
["SG","Singapore","Singapore","Asia",710,"","x dollar",2],
["SK","Slovakia","Bratislava","Europe",49037,"AT CZ HU PL UA","euro",2],
["SI","Slovenia","Ljubljana","Europe",20273,"AT HR IT HU","euro",2],
["SO","Somalia","Mogadishu","Africa",637657,"DJ ET KE","x shilling",2],
["ES","Spain","Madrid","Europe",505992,"AD FR PT MA","euro",1],
["LK","Sri Lanka","","Asia",65610,"IN","x rupee",2],
["LC","Saint Lucia","Castries","North America",616,"","x dollar",4],
["VC","Saint Vincent and the Grenadines","Kingstown","North America",389,"","x dollar",4],
["GB","United Kingdom","London","Europe",242900,"IE","x pound",1],
["SD","Sudan","Khartoum","Africa",1886068,"CF TD EG ER ET LY SS","x pound",2],
["SR","Suriname","Paramaribo","South America",163820,"BR GY","x dollar",3],
["CH","Switzerland","Bern","Europe",41284,"AT FR IT LI DE","x franc",1],
["SE","Sweden","Stockholm","Europe",450295,"FI NO","x krona",1],
["SY","Syria","Damascus","Asia",185180,"IQ IL JO LB TR","x pound",2],
["ZA","South Africa","","Africa",1221037,"BW LS MZ NA SZ ZW","x rand",1],
["KR","South Korea","Seoul","Asia",100210,"KP","x won",2],
["SS","South Sudan","Juba","Africa",619745,"CF CD ET KE SD UG","x pound",3],
["TJ","Tajikistan","Dushanbe","Asia",143100,"AF CN KG UZ","x somoni",3],
["TZ","Tanzania","Dodoma","Africa",945087,"BI CD KE MW MZ RW UG ZM","x shilling",2],
["TH","Thailand","Bangkok","Asia",513120,"MM KH LA MY","x baht",2],
["TG","Togo","Lomé","Africa",56785,"BJ BF GH","x CFA franc",3],
["TO","Tonga","Nuku'alofa","Oceania",747,"","x paʻanga",4],
["TT","Trinidad and Tobago","Port of Spain","North America",5130,"","x dollar",3],
["TD","Chad","N'Djamena","Africa",1284000,"CM CF LY NE NG SD","x CFA franc",3],
["CZ","Czech Republic","Prague","Europe",78865,"AT DE PL SK","x koruna",2],
["TN","Tunisia","Tunis","Africa",163610,"DZ LY","x dinar",2],
["TM","Turkmenistan","Ashgabat","Asia",488100,"AF IR KZ UZ","x manat",3],
["TV","Tuvalu","Funafuti","Oceania",26,"","x dollar",4],
["TR","Turkey","Ankara","Asia",783562,"AM AZ BG GE GR IR IQ SY","x lira",1],
["DE","Germany","Berlin","Europe",357114,"AT BE CZ DK FR LU NL PL CH","euro",1],
["UG","Uganda","Kampala","Africa",241550,"CD KE RW SS TZ","x shilling",2],
["UA","Ukraine","Kyiv","Europe",603500,"BY HU MD PL RO RU SK","x hryvnia",2],
["HU","Hungary","Budapest","Europe",93028,"AT HR RO RS SK SI UA","x forint",2],
["UY","Uruguay","Montevideo","South America",181034,"AR BR","x peso",2],
["US","United States","Washington D.C.","North America",9372610,"CA MX","x dollar",1],
["UZ","Uzbekistan","Tashkent","Asia",447400,"AF KZ KG TJ TM","x som",3],
["VU","Vanuatu","Port Vila","Oceania",12189,"","x vatu",3],
["VA","Vatican City","Vatican City","Europe",0.44,"IT","euro",2],
["VE","Venezuela","Caracas","South America",916445,"BR CO GY","x bolivar",2],
["VN","Vietnam","Hanoi","Asia",331212,"KH CN LA","x dong",2],
["ZM","Zambia","Lusaka","Africa",752612,"AO BW CD MW MZ NA TZ ZW","x kwacha",3],
["ZW","Zimbabwe","Harare","Africa",390757,"BW MZ ZA ZM","x dollar",2],
["TL","East Timor","Dili","Asia",14874,"ID","x dollar",3],
["AT","Austria","Vienna","Europe",83871,"CZ DE HU IT LI SK SI CH","euro",1]
];
// Countries that need “the” inside a sentence
const DEN = n => /^(Bahamas|Philippines|Netherlands|Maldives|Marshall|Solomon|Seychelles|Comoros|Gambia|United|Dominican|Central|Republic|Czech)/.test(n) ? 'the ' + n : n;

// [topic, level, template, 'left=answer;…', reverse template, 'apen' when there are no sensible wrong answers]
const tab = (t, n, m, d, o, a) => TABELLER.push([t, n, m, d, o, a]);
tab('Books',2,'Who wrote “{}”?','Pride and Prejudice=Jane Austen;Emma=Jane Austen;Great Expectations=Charles Dickens;Oliver Twist=Charles Dickens;A Christmas Carol=Charles Dickens;Hamlet=William Shakespeare;Macbeth=William Shakespeare;Nineteen Eighty-Four=George Orwell;Animal Farm=George Orwell;The Hobbit=J. R. R. Tolkien;Harry Potter=J. K. Rowling;Matilda=Roald Dahl;The BFG=Roald Dahl;The Witches=Roald Dahl;Jane Eyre=Charlotte Brontë;Wuthering Heights=Emily Brontë;Frankenstein=Mary Shelley;Dracula=Bram Stoker;Treasure Island=Robert Louis Stevenson;Alice’s Adventures in Wonderland=Lewis Carroll;The Lion, the Witch and the Wardrobe=C. S. Lewis;Winnie-the-Pooh=A. A. Milne;The Tale of Peter Rabbit=Beatrix Potter;Murder on the Orient Express=Agatha Christie;The Da Vinci Code=Dan Brown;The Shining=Stephen King;It=Stephen King;The Hunger Games=Suzanne Collins;Twilight=Stephenie Meyer;To Kill a Mockingbird=Harper Lee;The Great Gatsby=F. Scott Fitzgerald;The Old Man and the Sea=Ernest Hemingway;The Catcher in the Rye=J. D. Salinger;Moby-Dick=Herman Melville;War and Peace=Leo Tolstoy;Crime and Punishment=Fyodor Dostoevsky;Don Quixote=Miguel de Cervantes;Les Misérables=Victor Hugo;The Three Musketeers=Alexandre Dumas;Around the World in Eighty Days=Jules Verne;The Little Prince=Antoine de Saint-Exupéry;Pippi Longstocking=Astrid Lindgren;A Doll’s House=Henrik Ibsen;Sophie’s World=Jostein Gaarder;The Girl with the Dragon Tattoo=Stieg Larsson;The Handmaid’s Tale=Margaret Atwood;The Hitchhiker’s Guide to the Galaxy=Douglas Adams;Good Omens=Terry Pratchett and Neil Gaiman;Wolf Hall=Hilary Mantel;The Gruffalo=Julia Donaldson;The Very Hungry Caterpillar=Eric Carle;The Cat in the Hat=Dr. Seuss;Where the Wild Things Are=Maurice Sendak;Bridget Jones’s Diary=Helen Fielding;The Thursday Murder Club=Richard Osman;Normal People=Sally Rooney;Little Women=Louisa May Alcott;The Picture of Dorian Gray=Oscar Wilde;Ulysses=James Joyce;The War of the Worlds=H. G. Wells;Brave New World=Aldous Huxley;Lord of the Flies=William Golding;Casino Royale=Ian Fleming');
tab('Music',2,'Who had a hit with “{}”?','Billie Jean=Michael Jackson;Thriller=Michael Jackson;Bohemian Rhapsody=Queen;We Will Rock You=Queen;Dancing Queen=ABBA;Mamma Mia=ABBA;Hey Jude=The Beatles;Let It Be=The Beatles;Satisfaction=The Rolling Stones;Paint It Black=The Rolling Stones;Rolling in the Deep=Adele;Someone Like You=Adele;Shape of You=Ed Sheeran;Perfect=Ed Sheeran;Shake It Off=Taylor Swift;Anti-Hero=Taylor Swift;Like a Virgin=Madonna;Vogue=Madonna;Purple Rain=Prince;Wonderwall=Oasis;Don’t Look Back in Anger=Oasis;Song 2=Blur;Parklife=Blur;Wannabe=Spice Girls;Angels=Robbie Williams;Take On Me=A-ha;Sweet Dreams=Eurythmics;Every Breath You Take=The Police;With or Without You=U2;Yellow=Coldplay;Viva la Vida=Coldplay;Smells Like Teen Spirit=Nirvana;Sweet Child o’ Mine=Guns N’ Roses;Livin’ on a Prayer=Bon Jovi;Highway to Hell=AC/DC;Stairway to Heaven=Led Zeppelin;Hotel California=Eagles;Rocket Man=Elton John;Your Song=Elton John;Space Oddity=David Bowie;Heroes=David Bowie;Wuthering Heights=Kate Bush;Running Up That Hill=Kate Bush;Crazy in Love=Beyoncé;Single Ladies=Beyoncé;Umbrella=Rihanna;Diamonds=Rihanna;Poker Face=Lady Gaga;Bad Romance=Lady Gaga;Firework=Katy Perry;Toxic=Britney Spears;Baby One More Time=Britney Spears;Lose Yourself=Eminem;Gold Digger=Kanye West;Get Lucky=Daft Punk;Bad Guy=Billie Eilish;As It Was=Harry Styles;Flowers=Miley Cyrus;Levitating=Dua Lipa;New Rules=Dua Lipa;Blinding Lights=The Weeknd;Uptown Funk=Mark Ronson and Bruno Mars;Rehab=Amy Winehouse;Back to Black=Amy Winehouse;Chasing Cars=Snow Patrol;Mr Brightside=The Killers;Zombie=The Cranberries;No Woman, No Cry=Bob Marley;Imagine=John Lennon;Respect=Aretha Franklin;Superstition=Stevie Wonder;Jolene=Dolly Parton;Ring of Fire=Johnny Cash;Hound Dog=Elvis Presley;Good Vibrations=The Beach Boys;Gangnam Style=Psy;Dynamite=BTS;Waka Waka=Shakira;Hips Don’t Lie=Shakira;Jump Around=House of Pain;Seven Nation Army=The White Stripes;Creep=Radiohead;Bitter Sweet Symphony=The Verve;Common People=Pulp;Careless Whisper=George Michael;Never Gonna Give You Up=Rick Astley;The Final Countdown=Europe;Eye of the Tiger=Survivor;Africa=Toto;Girls Just Want to Have Fun=Cyndi Lauper');
tab('Music',2,'What kind of instrument is {}?','an oboe=Woodwind;a clarinet=Woodwind;a flute=Woodwind;a trumpet=Brass;a trombone=Brass;a tuba=Brass;a cello=Strings;a violin=Strings;a xylophone=Percussion;a timpani drum=Percussion;a triangle=Percussion');
tab('Film and series',3,'Who directed “{}”?','Pulp Fiction=Quentin Tarantino;Kill Bill=Quentin Tarantino;Jurassic Park=Steven Spielberg;Jaws=Steven Spielberg;E.T.=Steven Spielberg;Schindler’s List=Steven Spielberg;Titanic=James Cameron;Avatar=James Cameron;Inception=Christopher Nolan;Interstellar=Christopher Nolan;Oppenheimer=Christopher Nolan;The Lord of the Rings=Peter Jackson;Psycho=Alfred Hitchcock;The Birds=Alfred Hitchcock;Taxi Driver=Martin Scorsese;Goodfellas=Martin Scorsese;The Godfather=Francis Ford Coppola;The Shining=Stanley Kubrick;2001: A Space Odyssey=Stanley Kubrick;Alien=Ridley Scott;Gladiator=Ridley Scott;Barbie=Greta Gerwig;Parasite=Bong Joon-ho;Spirited Away=Hayao Miyazaki;Edward Scissorhands=Tim Burton;Trainspotting=Danny Boyle;Slumdog Millionaire=Danny Boyle;Shaun of the Dead=Edgar Wright;The Grand Budapest Hotel=Wes Anderson;Dune (2021)=Denis Villeneuve');
tab('Film and series',2,'Who played {}?','Jack Sparrow=Johnny Depp;Indiana Jones=Harrison Ford;Forrest Gump=Tom Hanks;the Terminator=Arnold Schwarzenegger;Neo in The Matrix=Keanu Reeves;Hermione Granger=Emma Watson;Harry Potter in the films=Daniel Radcliffe;Katniss Everdeen=Jennifer Lawrence;Iron Man=Robert Downey Jr.;Black Widow=Scarlett Johansson;Rocky=Sylvester Stallone;Ripley in Alien=Sigourney Weaver;Barbie in the 2023 film=Margot Robbie;Mr. Bean=Rowan Atkinson;Bridget Jones=Renée Zellweger;Mary Poppins in 1964=Julie Andrews;Wolverine=Hugh Jackman;Gandalf=Ian McKellen;Frodo Baggins=Elijah Wood;Walter White=Bryan Cranston;Ferris Bueller=Matthew Broderick;Marty McFly=Michael J. Fox;Queen Elizabeth in The Queen=Helen Mirren;the Bride in Kill Bill=Uma Thurman;Jack in Titanic=Leonardo DiCaprio;Rose in Titanic=Kate Winslet;Maverick in Top Gun=Tom Cruise;Paddington’s voice=Ben Whishaw');
tab('Film and series',1,'Which series is {} in?','Homer Simpson=The Simpsons;Walter White=Breaking Bad;Ross Geller=Friends;Sheldon Cooper=The Big Bang Theory;Jon Snow=Game of Thrones;Eleven=Stranger Things;David Brent=The Office;Del Boy=Only Fools and Horses;Tommy Shelby=Peaky Blinders;Carrie Bradshaw=Sex and the City;Tony Soprano=The Sopranos;Basil Fawlty=Fawlty Towers;Don Draper=Mad Men;Barney Stinson=How I Met Your Mother;Meredith Grey=Grey’s Anatomy;Captain Kirk=Star Trek;Eric Cartman=South Park;Peter Griffin=Family Guy;Michael Scott=The Office (US);Wednesday=The Addams Family;Mulder and Scully=The X-Files;Otis Milburn=Sex Education;Fleabag=Fleabag;Villanelle=Killing Eve;Ted Lasso=Ted Lasso');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('Fleabag=Fleabag;', '').replace(';Ted Lasso=Ted Lasso', '').replace('David Brent=The Office;', '').replace('=The Office (US)', '=The Office');
tab('Superheroes',1,'What is {} called without the mask?','Batman=Bruce Wayne;Superman=Clark Kent;Spider-Man=Peter Parker;Iron Man=Tony Stark;The Hulk=Bruce Banner;Captain America=Steve Rogers;Wonder Woman=Diana Prince;The Flash=Barry Allen;Black Widow=Natasha Romanoff;Black Panther=T’Challa;Ant-Man=Scott Lang;Deadpool=Wade Wilson;Wolverine=Logan;Supergirl=Kara Danvers;Robin=Dick Grayson;Catwoman=Selina Kyle;Hawkeye=Clint Barton;Green Lantern=Hal Jordan;Aquaman=Arthur Curry;Captain Marvel=Carol Danvers;Daredevil=Matt Murdock;Batgirl=Barbara Gordon');
tab('Superheroes',2,'Who is the arch-enemy of {}?','Batman=The Joker;Superman=Lex Luthor;Harry Potter=Voldemort;Luke Skywalker=Darth Vader;Sherlock Holmes=Moriarty;Professor X=Magneto;Thor=Loki;Peter Pan=Captain Hook;The Fantastic Four=Doctor Doom;Doctor Who=The Daleks;Captain America=Red Skull;Mario=Bowser');
tab('Superheroes',1,'What can {} do best?','The Flash=Run extremely fast;Superman=Fly and lift almost anything;Spider-Man=Climb walls and swing from webs;Aquaman=Talk to sea creatures;The Hulk=Grow big, green and angry;Ant-Man=Shrink;Storm=Control the weather;Mystique=Look like anybody else;Iceman=Freeze things;Professor X=Read minds;Mr Fantastic=Stretch like rubber');
tab('Emoji puzzles',1,'Which film or series is this? {}','🦁👑=The Lion King;🚢🧊💔=Titanic;🐠🔍=Finding Nemo;⚡👓🧙=Harry Potter;💍🌋🧝=The Lord of the Rings;👻🚫=Ghostbusters;🦖🏞️=Jurassic Park;🏠👦🎄=Home Alone;🧸🤠🚀=Toy Story;❄️👭⛄=Frozen;🕷️👨=Spider-Man;🦇👨=Batman;🐀👨‍🍳=Ratatouille;🎈🏠👴=Up;👽📞🏠=E.T.;🦈🏖️=Jaws;🐼🥋=Kung Fu Panda;👠🕛🎃=Cinderella;🏴‍☠️🌊🚢=Pirates of the Caribbean;🍫🏭=Charlie and the Chocolate Factory;🧜‍♀️🌊=The Little Mermaid;🐘👂🎪=Dumbo;🌹👹👸=Beauty and the Beast;👹🐴🏰=Shrek;🚗⚡🏁=Cars;🤖🌱🌍=WALL-E;🐻🎒🇬🇧=Paddington;🧞‍♂️🪔=Aladdin;🐒👑🏙️=King Kong;🥊🇺🇸🥩=Rocky;🧪👨‍🏫💙=Breaking Bad;🐉👑⚔️=Game of Thrones;🦑🎮=Squid Game;👩‍👧🌀🏠🐕=The Wizard of Oz;🐝🎬=Bee Movie;🏹👧🔥=The Hunger Games;🐧❄️💃=Happy Feet;🦊🐰👮=Zootropolis;🐕🐕🖤🤍=101 Dalmatians;👨‍🚀🥔🔴=The Martian;🏃‍♂️🍫🪶=Forrest Gump;🐷🕸️=Charlotte’s Web;☔💃🎩=Singin’ in the Rain');
tab('Emoji puzzles',2,'Which saying is this? {}','🌧️🐱🐶=It’s raining cats and dogs;🍎📅👨‍⚕️🚫=An apple a day keeps the doctor away;🐦✋>🐦🐦🌳=A bird in the hand is worth two in the bush;🌅🐦🪱=The early bird catches the worm;🥛😭🚫=No use crying over spilt milk;⏰=💰=Time is money;🥚🥚🧺☝️=Don’t put all your eggs in one basket;🐷✈️=Pigs might fly;🎂😋=Have your cake and eat it;🐘🏠=The elephant in the room;👀👀🦷🦷=An eye for an eye, a tooth for a tooth;🔥💨=No smoke without fire');
tab('Emoji puzzles',1,'Which dish is this? {}','🐟🍟🇬🇧=Fish and chips;🐟🍚🇯🇵=Sushi;🍝🥓🥚=Carbonara;🧇🍓=Waffles with strawberries;🌮🔥=Spicy tacos;🐑🥧=Shepherd’s pie;🥩🍺🥧=Steak and ale pie;🍞🧈🍮=Bread and butter pudding;🍌🍦=Banana split');
tab('Emoji puzzles',2,'Which city is this? {}','🗼🥐=Paris;🗽🍎=New York;🎡☕🚌=London;🏟️🍕=Rome;🎭🌉🐨=Sydney;🚲🌷=Amsterdam;🧜‍♀️🚲=Copenhagen;🎰🏜️=Las Vegas;🛶🎭=Venice');
tab('Sport',2,'Which sport do we link with {}?','Lionel Messi=Football;Serena Williams=Tennis;Roger Federer=Tennis;Andy Murray=Tennis;Tiger Woods=Golf;Rory McIlroy=Golf;Michael Jordan=Basketball;LeBron James=Basketball;Usain Bolt=Athletics;Mo Farah=Athletics;Jessica Ennis-Hill=Athletics;Michael Phelps=Swimming;Adam Peaty=Swimming;Lewis Hamilton=Formula 1;Max Verstappen=Formula 1;Muhammad Ali=Boxing;Mike Tyson=Boxing;Katie Taylor=Boxing;Simone Biles=Gymnastics;Tony Hawk=Skateboarding;Tom Daley=Diving;Chris Hoy=Cycling;Bradley Wiggins=Cycling;Jonah Lomu=Rugby;Jonny Wilkinson=Rugby;Ben Stokes=Cricket;Sachin Tendulkar=Cricket;Phil Taylor=Darts;Luke Littler=Darts;Ronnie O’Sullivan=Snooker;Tom Brady=American football;Babe Ruth=Baseball;Wayne Gretzky=Ice hockey;Magnus Carlsen=Chess;Steve Redgrave=Rowing;Lindsey Vonn=Alpine skiing;Conor McGregor=MMA;Torvill and Dean=Ice dancing;Ellen MacArthur=Sailing;Kelly Slater=Surfing');
tab('Sport',2,'In which sport would you hear {}?','“love–fifteen”=Tennis;“hole in one”=Golf;“howzat!”=Cricket;“slam dunk”=Basketball;“checkmate”=Chess;“scrum”=Rugby;“touchdown”=American football;“home run”=Baseball;“one hundred and eighty!”=Darts;“en garde”=Fencing;“strike” and “spare”=Bowling;“icing” and “power play”=Ice hockey');
tab('Sport',3,'Where were the Summer Olympics held in {}?','1900=Paris;1912=Stockholm;1920=Antwerp;1928=Amsterdam;1932=Los Angeles;1936=Berlin;1948=London;1952=Helsinki;1956=Melbourne;1960=Rome;1964=Tokyo;1968=Mexico City;1972=Munich;1976=Montreal;1980=Moscow;1988=Seoul;1992=Barcelona;1996=Atlanta;2000=Sydney;2004=Athens;2008=Beijing;2012=London;2016=Rio de Janeiro;2024=Paris');
tab('Sport',3,'Where were the Winter Olympics held in {}?','1952=Oslo;1976=Innsbruck;1980=Lake Placid;1984=Sarajevo;1988=Calgary;1992=Albertville;1994=Lillehammer;1998=Nagano;2002=Salt Lake City;2006=Turin;2010=Vancouver;2014=Sochi;2018=Pyeongchang;2022=Beijing');
tab('Sport',2,'Which country does the football club {} come from?','Real Madrid=Spain;Sevilla=Spain;Bayern Munich=Germany;Borussia Dortmund=Germany;Juventus=Italy;AC Milan=Italy;Ajax=Netherlands;PSV=Netherlands;Benfica=Portugal;Porto=Portugal;Celtic=Scotland;Rangers=Scotland;Galatasaray=Turkey;Olympiacos=Greece;Paris Saint-Germain=France;Marseille=France;Club Brugge=Belgium;Rosenborg=Norway;Malmö FF=Sweden;Boca Juniors=Argentina;Flamengo=Brazil');
tab('Football',3,'Which country won the men’s football World Cup in {}?','1930=Uruguay;1934=Italy;1938=Italy;1950=Uruguay;1954=West Germany;1958=Brazil;1962=Brazil;1966=England;1970=Brazil;1974=West Germany;1978=Argentina;1982=Italy;1986=Argentina;1990=West Germany;1994=Brazil;1998=France;2002=Brazil;2006=Italy;2010=Spain;2014=Germany;2018=France;2022=Argentina');
tab('Football',2,'Which team plays at {}?','Old Trafford=Manchester United;Anfield=Liverpool;Stamford Bridge=Chelsea;the Emirates Stadium=Arsenal;the Etihad Stadium in Manchester=Manchester City;St James’ Park in Newcastle=Newcastle United;Villa Park=Aston Villa;Selhurst Park=Crystal Palace;Craven Cottage=Fulham;Molineux=Wolverhampton Wanderers;Elland Road=Leeds United;Celtic Park=Celtic;Ibrox=Rangers;Camp Nou=Barcelona;the Santiago Bernabéu=Real Madrid;the Allianz Arena in Munich=Bayern Munich;Signal Iduna Park=Borussia Dortmund');
tab('Football',2,'Which team has the nickname {}?','the Red Devils=Manchester United;the Gunners=Arsenal;the Toffees=Everton;the Magpies=Newcastle United;the Hammers=West Ham United;the Foxes=Leicester City;the Canaries=Norwich City;the Saints=Southampton;the Owls=Sheffield Wednesday;the Blades=Sheffield United;the Seagulls=Brighton;the Cherries=Bournemouth;the Black Cats=Sunderland;the Bees=Brentford');
tab('Football',2,'Which country plays or played {} for?','Zinedine Zidane=France;Thierry Henry=France;Kylian Mbappé=France;Diego Maradona=Argentina;Pelé=Brazil;Ronaldinho=Brazil;Cristiano Ronaldo=Portugal;Luka Modrić=Croatia;Harry Kane=England;Bobby Charlton=England;Gareth Bale=Wales;Ryan Giggs=Wales;Kenny Dalglish=Scotland;Roy Keane=Ireland;George Best=Northern Ireland;Mohamed Salah=Egypt;Zlatan Ibrahimović=Sweden;Erling Haaland=Norway;Robert Lewandowski=Poland;Kevin De Bruyne=Belgium;Son Heung-min=South Korea;Didier Drogba=Ivory Coast;Johan Cruyff=Netherlands');
TABELLER.at(-1)[2] = 'Which country is {} linked with in international football?';
tab('Brands',2,'Which country does {} come from?','IKEA=Sweden;Volvo=Sweden;Spotify=Sweden;H&M=Sweden;Lego=Denmark;Carlsberg=Denmark;Pandora jewellery=Denmark;Nokia=Finland;Adidas=Germany;Bosch=Germany;Haribo=Germany;Aldi=Germany;Samsung=South Korea;Hyundai=South Korea;Sony=Japan;Nintendo=Japan;Toyota=Japan;Gucci=Italy;Ferrero, who make Nutella=Italy;Zara=Spain;Chupa Chups=Spain;Nestlé=Switzerland;Rolex=Switzerland;Swatch=Switzerland;Red Bull=Austria;Swarovski=Austria;Heineken=Netherlands;Philips=Netherlands;Guinness=Ireland;Ryanair=Ireland;Lacoste=France;Chanel=France;L’Oréal=France;Michelin=France;Burberry=United Kingdom;Dyson=United Kingdom;Cadbury=United Kingdom;Huawei=China;TikTok’s parent company ByteDance=China;Škoda=Czech Republic;Stella Artois=Belgium;Foster’s=Australia;UGG boots=Australia;Havaianas=Brazil;Corona beer=Mexico;Levi’s=United States;Nike=United States;Starbucks=United States;Lululemon=Canada;Tata=India');
tab('Brands',3,'Who founded {}?','IKEA=Ingvar Kamprad;Google=Larry Page and Sergey Brin;Virgin=Richard Branson;Zara=Amancio Ortega;Microsoft=Bill Gates and Paul Allen;Apple=Steve Jobs, Steve Wozniak and Ronald Wayne;Amazon=Jeff Bezos;Facebook=Mark Zuckerberg and fellow students;Lego=Ole Kirk Christiansen;The Body Shop=Anita Roddick;SpaceX=Elon Musk;Adidas=Adi Dassler;Puma=Rudolf Dassler;Spanx=Sara Blakely;Wikipedia=Jimmy Wales and Larry Sanger');
tab('Slogans and logos',1,'Which brand has or had the slogan “{}”?','Just do it=Nike;I’m lovin’ it=McDonald’s;Think different=Apple;Because you’re worth it=L’Oréal;Have a break=KitKat;Every little helps=Tesco;Finger lickin’ good=KFC;The best a man can get=Gillette;Gives you wings=Red Bull;Vorsprung durch Technik=Audi;It does exactly what it says on the tin=Ronseal;Once you pop, you can’t stop=Pringles;Should’ve gone to=Specsavers;Never knowingly undersold=John Lewis;Snap! Crackle! Pop!=Rice Krispies;Melts in your mouth, not in your hands=M&M’s;Taste the rainbow=Skittles;Impossible is nothing=Adidas;Connecting people=Nokia;The happiest place on Earth=Disneyland;Eat fresh=Subway;Beanz Meanz=Heinz;It gives you a lift, not a flat pack=IKEA;A diamond is forever=De Beers;They’re gr-r-reat!=Frosties;Open happiness=Coca-Cola;There’s an app for that=The App Store');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('It gives you a lift, not a flat pack=IKEA;', '').replace(';There’s an app for that=The App Store', '');
tab('Slogans and logos',1,'Which brand do you recognise by {}?','an apple with a bite out of it=Apple;three stripes=Adidas;a green crocodile=Lacoste;a black horse on a yellow background=Ferrari;a mermaid with two tails=Starbucks;golden arches=McDonald’s;four rings in a row=Audi;a swoosh=Nike;a yellow arrow like a smile=Amazon;a white bird that used to be blue=Twitter;a panda=WWF;a white ghost=Snapchat;a leaping big cat=Puma;five interlocking rings=The Olympic Games;a three-pointed star=Mercedes-Benz;a yellow scallop shell=Shell;two red bulls in front of a sun=Red Bull;a green owl=Duolingo;two crossed-over letter Cs, back to back=Chanel;a white cat with a red bow=Hello Kitty;a colonel with a goatee=KFC;a man made of tyres=Michelin;a meerkat called Aleksandr=Compare the Market;a bell in a purple frame=Taco Bell;a green robot=Android;a lion standing up, on a French car=Peugeot;a blue and white circle split into quarters=BMW');
tab('Food and drink',2,'Which country do we link with {}?','carbonara=Italy;tiramisu=Italy;risotto=Italy;sushi=Japan;ramen=Japan;paella=Spain;gazpacho=Spain;tacos=Mexico;guacamole=Mexico;croissants=France;ratatouille=France;crème brûlée=France;moussaka=Greece;tzatziki=Greece;goulash=Hungary;haggis=Scotland;pierogi=Poland;bratwurst=Germany;sauerkraut=Germany;kimchi=South Korea;bibimbap=South Korea;pho=Vietnam;banh mi=Vietnam;pad thai=Thailand;green curry=Thailand;butter chicken=India;naan=India;poutine=Canada;maple syrup=Canada;pavlova=New Zealand;feijoada=Brazil;borscht=Ukraine;fondue=Switzerland;Wiener schnitzel=Austria;Sachertorte=Austria;meatballs with lingonberry jam=Sweden;brown cheese=Norway;pastéis de nata=Portugal;Irish stew=Ireland;fish and chips=England;cawl=Wales;waffles with chocolate=Belgium;stroopwafels=The Netherlands;ceviche=Peru;jerk chicken=Jamaica;jollof rice=Nigeria;empanadas and asado=Argentina;Peking duck=China');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('pavlova=New Zealand;', '');
tab('Food and drink',2,'What is the main ingredient in {}?','green pesto=Basil;tzatziki=Yoghurt;falafel=Chickpeas;tahini=Sesame seeds;sake=Rice;polenta=Maize;guacamole=Avocado;hash browns=Potato;marzipan=Almonds;sauerkraut=Cabbage;baba ganoush=Aubergine;tofu=Soya beans;meringue, apart from sugar=Egg white;cider=Apples;dal=Lentils;gin’s main flavour=Juniper berries');
tab('Food and drink',3,'Which pasta looks like {}?','butterflies=Farfalle;little ears=Orecchiette;grains of rice=Orzo;tubes cut at an angle=Penne;corkscrews=Fusilli;shells=Conchiglie;flat sheets=Lasagne;long thin strings=Spaghetti');
tab('Geography',2,'In which city would you find {}?','the Colosseum=Rome;Big Ben=London;the Statue of Liberty=New York;the Sagrada Família=Barcelona;the Brandenburg Gate=Berlin;the Acropolis=Athens;the Little Mermaid statue=Copenhagen;Red Square=Moscow;the Louvre=Paris;the Burj Khalifa=Dubai;Christ the Redeemer=Rio de Janeiro;the Opera House with white sails=Sydney;the Golden Gate Bridge=San Francisco;the Blue Mosque=Istanbul;Charles Bridge=Prague;the Rijksmuseum=Amsterdam;Schönbrunn Palace=Vienna;the Atomium=Brussels;the Hollywood sign=Los Angeles;the White House=Washington D.C.;Arthur’s Seat=Edinburgh;Temple Bar=Dublin;the CN Tower=Toronto;Table Mountain=Cape Town;the Forbidden City=Beijing;Marina Bay Sands=Singapore;the Uffizi Gallery=Florence;St Mark’s Square=Venice');
tab('Places and landmarks',2,'In which country would you find {}?','Machu Picchu=Peru;Petra=Jordan;Angkor Wat=Cambodia;Chichén Itzá=Mexico;Stonehenge=England;the Taj Mahal=India;the Great Pyramid=Egypt;the Alhambra=Spain;Neuschwanstein Castle=Germany;the Leaning Tower of Pisa=Italy;Mount Fuji=Japan;the Acropolis=Greece;the Blue Lagoon=Iceland;Uluru=Australia;Niagara Falls’ Horseshoe Fall, for the most part=Canada;the Giant’s Causeway=Northern Ireland;the Cliffs of Moher=Ireland;Loch Ness=Scotland;Mont-Saint-Michel=France;the Matterhorn, seen from Zermatt=Switzerland;Hagia Sophia=Turkey;the Terracotta Army=China;Pulpit Rock=Norway;Easter Island=Chile;the Moai statues’ nearest big neighbour, the Atacama Desert=Chile;Hobbiton film set=New Zealand;Dracula’s Bran Castle=Romania;the Serengeti=Tanzania;the Plitvice Lakes=Croatia;Snowdon=Wales');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('the Moai statues’ nearest big neighbour, the Atacama Desert=Chile;', '');
tab('Geography',2,'In which country is the city of {}?','Shanghai=China;Mumbai=India;São Paulo=Brazil;Karachi=Pakistan;Lagos=Nigeria;Casablanca=Morocco;Istanbul=Turkey;Osaka=Japan;Barcelona=Spain;Porto=Portugal;Hamburg=Germany;Munich=Germany;Milan=Italy;Naples=Italy;Marseille=France;Kraków=Poland;Rotterdam=Netherlands;Antwerp=Belgium;Geneva=Switzerland;Salzburg=Austria;Gothenburg=Sweden;Bergen=Norway;Aarhus=Denmark;Tampere=Finland;Cork=Ireland;Split=Croatia;Johannesburg=South Africa;Mombasa=Kenya;Alexandria=Egypt;Auckland=New Zealand;Melbourne=Australia;Vancouver=Canada;Chicago=United States;Guadalajara=Mexico;Medellín=Colombia;Cusco=Peru;Ho Chi Minh City=Vietnam;Busan=South Korea;Dubai=United Arab Emirates;Jeddah=Saudi Arabia;Saint Petersburg=Russia;Lviv=Ukraine;Thessaloniki=Greece;Marrakesh=Morocco;Phuket=Thailand');
tab('Geography',4,'What is the capital of the US state of {}?','California=Sacramento;Texas=Austin;Florida=Tallahassee;New York=Albany;Illinois=Springfield;Hawaii=Honolulu;Alaska=Juneau;Colorado=Denver;Massachusetts=Boston;Georgia=Atlanta;Arizona=Phoenix;Nevada=Carson City;Washington=Olympia;Oregon=Salem;Louisiana=Baton Rouge;Tennessee=Nashville;Pennsylvania=Harrisburg;Ohio=Columbus;Michigan=Lansing;Minnesota=Saint Paul;Utah=Salt Lake City;Virginia=Richmond;New Jersey=Trenton;Kentucky=Frankfort;Montana=Helena');
tab('The Nordics',2,'In which country would you find {}?','Oslo=Norway;Bergen=Norway;Tromsø=Norway;the North Cape=Norway;Stockholm=Sweden;Gothenburg=Sweden;Malmö=Sweden;the Icehotel=Sweden;Copenhagen=Denmark;Aarhus=Denmark;Legoland Billund=Denmark;Tivoli Gardens=Denmark;Helsinki=Finland;Tampere=Finland;Santa’s village in Rovaniemi=Finland;Reykjavik=Iceland;the Geysir hot spring=Iceland;the volcano Eyjafjallajökull=Iceland;the Vasa Museum=Sweden;the Geirangerfjord=Norway;the Lofoten islands=Norway;Moominworld=Finland');
tab('The Nordics',2,'Which country does {} come from?','A-ha=Norway;Kygo=Norway;Erling Haaland=Norway;Edvard Munch=Norway;Henrik Ibsen=Norway;Roald Amundsen=Norway;Magnus Carlsen=Norway;ABBA=Sweden;Greta Thunberg=Sweden;Alfred Nobel=Sweden;Astrid Lindgren=Sweden;Avicii=Sweden;Zlatan Ibrahimović=Sweden;Hans Christian Andersen=Denmark;Mads Mikkelsen=Denmark;Niels Bohr=Denmark;Jean Sibelius=Finland;Kimi Räikkönen=Finland;Tove Jansson=Finland;Linus Torvalds=Finland;Björk=Iceland;Sigur Rós=Iceland');
tab('Science',2,'Which element has the symbol {}?','He=Helium;Li=Lithium;B=Boron;C=Carbon;N=Nitrogen;O=Oxygen;F=Fluorine;Ne=Neon;Na=Sodium;Mg=Magnesium;Al=Aluminium;Si=Silicon;P=Phosphorus;S=Sulphur;Cl=Chlorine;Ar=Argon;K=Potassium;Ca=Calcium;Ti=Titanium;Cr=Chromium;Mn=Manganese;Fe=Iron;Co=Cobalt;Ni=Nickel;Cu=Copper;Zn=Zinc;As=Arsenic;Br=Bromine;Kr=Krypton;Ag=Silver;Cd=Cadmium;Sn=Tin;I=Iodine;Xe=Xenon;Ba=Barium;W=Tungsten;Pt=Platinum;Au=Gold;Hg=Mercury;Pb=Lead;Bi=Bismuth;Rn=Radon;Ra=Radium;U=Uranium;Pu=Plutonium;H=Hydrogen','What is the symbol for {}?');
tab('Science',2,'What do you measure with {}?','a barometer=Air pressure;a hygrometer=Humidity;an anemometer=Wind speed;a seismograph=Earthquakes;a thermometer=Temperature;a speedometer=Speed;a protractor=Angles;a ruler=Length;a Geiger counter=Radioactivity;a stopwatch=Time;a rain gauge=Rainfall');
tab('Science',3,'What is the {} a unit of?','newton=Force;watt=Power;joule=Energy;ampere=Electric current;volt=Voltage;ohm=Resistance;pascal=Pressure;hertz=Frequency;kelvin=Temperature;light year=Distance;decibel=Loudness');
tab('Science',3,'Which substance has the formula {}?','CO₂=Carbon dioxide;NaCl=Table salt;O₃=Ozone;CH₄=Methane;NH₃=Ammonia;HCl=Hydrochloric acid, dissolved in water;H₂SO₄=Sulphuric acid;H₂O₂=Hydrogen peroxide;N₂O=Laughing gas;CaCO₃=Limestone or chalk;CO=Carbon monoxide;H₂O=Water');
tab('Science',2,'What is {} the study of?','meteorology=The weather;geology=Rocks and the Earth’s crust;zoology=Animals;botany=Plants;archaeology=Traces of people from the past;ornithology=Birds;entomology=Insects;cardiology=The heart;dermatology=The skin;neurology=The nervous system;astronomy=Space;palaeontology=Fossils;mycology=Fungi;etymology=The origins of words;seismology=Earthquakes;genetics=Heredity and genes;linguistics=Language;oceanography=The sea;psychology=The mind and behaviour;herpetology=Reptiles and amphibians');
tab('Animals',2,'What kind of animal is a {}?','dolphin=Mammal;penguin=Bird;crocodile=Reptile;frog=Amphibian;shark=Fish;bat=Mammal;ostrich=Bird;tortoise=Reptile;newt=Amphibian;seahorse=Fish;ladybird=Insect;ant=Insect;whale=Mammal;platypus=Mammal;gecko=Reptile;salamander=Amphibian;eel=Fish;puffin=Bird;grasshopper=Insect;hedgehog=Mammal;chameleon=Reptile;moth=Insect;kiwi=Bird');
tab('Animals',2,'What kind of animal is the breed {}?','golden retriever=Dog;Siamese=Cat;Shetland pony=Horse;Holstein Friesian=Cow;Suffolk with a black face=Sheep;Persian=Cat;Clydesdale=Horse;corgi=Dog;Maine Coon=Cat;Highland with long hair and horns=Cow;Merino=Sheep;Gloucestershire Old Spots=Pig;Tamworth=Pig;Leghorn=Hen;Rhode Island Red=Hen;dachshund=Dog;Aberdeen Angus=Cow;Arabian=Horse;Ragdoll=Cat;whippet=Dog');
tab('Animals',2,'What do you call a male {}?','chicken=Cockerel;cow=Bull;sheep=Ram;goat=Billy;pig=Boar;horse=Stallion;duck=Drake;goose=Gander;swan=Cob;fox=Dog;cat=Tom;red deer=Stag');
tab('Animals',1,'What is a baby {} called?','cow=Calf;sheep=Lamb;horse=Foal;goat=Kid;dog=Puppy;cat=Kitten;chicken=Chick;frog=Tadpole;swan=Cygnet;duck=Duckling;bear=Cub;hare=Leveret;kangaroo=Joey;owl=Owlet;goose=Gosling;eagle=Eaglet');
tab('Animals',2,'What do you call a group of {}?','lions=Pride;wolves=Pack;bees=Swarm;fish=School;crows=Murder;geese on the ground=Gaggle;cows=Herd;owls=Parliament;whales=Pod;ants=Colony;monkeys=Troop');
tab('The human body',2,'Where in the body would you find {}?','the stirrup bone=In the ear;the shoulder blade=In the upper back;the Achilles tendon=By the heel;the retina=In the eye;the coccyx=At the bottom of the spine;the biceps=In the upper arm;the kneecap=At the front of the knee;the femur=In the thigh;the ventricles that pump blood=In the heart;the molars=In the mouth;the collarbone=Between the neck and the shoulder;the Adam’s apple=In the throat;the calf=In the lower leg');
tab('The human body',2,'What is the everyday name for the {}?','femur=Thigh bone;patella=Kneecap;clavicle=Collarbone;scapula=Shoulder blade;sternum=Breastbone;cranium=Skull;tibia=Shin bone;trachea=Windpipe;epidermis=Outer skin;tympanic membrane=Eardrum;mandible=Lower jaw;umbilicus=Belly button;hallux=Big toe');
tab('History',2,'Which country did {} lead?','Winston Churchill=United Kingdom;Margaret Thatcher=United Kingdom;Nelson Mandela=South Africa;John F. Kennedy=United States;Abraham Lincoln=United States;Napoleon=France;Charles de Gaulle=France;Mussolini=Italy;Franco=Spain;Stalin=Soviet Union;Gorbachev=Soviet Union;Fidel Castro=Cuba;Mao Zedong=China;Angela Merkel=Germany;Indira Gandhi=India;Golda Meir=Israel;Ho Chi Minh=Vietnam;Julius Nyerere=Tanzania;Atatürk=Turkey;Olof Palme=Sweden;Éamon de Valera=Ireland');
tab('History',2,'Who do we link with {}?','the first telephone patent=Alexander Graham Bell;the printing press in Europe=Johannes Gutenberg;the theory of relativity=Albert Einstein;the theory of evolution=Charles Darwin;the law of gravity=Isaac Newton;the discovery of penicillin=Alexander Fleming;the first steps on the Moon=Neil Armstrong;the voyage across the Atlantic in 1492=Christopher Columbus;Indian independence without violence=Mahatma Gandhi;the speech “I have a dream”=Martin Luther King Jr.;modern nursing in the Crimean War=Florence Nightingale;radium and polonium=Marie Curie;breaking the Enigma code at Bletchley Park=Alan Turing;the diary from a hidden annexe in Amsterdam=Anne Frank;refusing to give up a bus seat in Montgomery=Rosa Parks;votes for women in Britain=Emmeline Pankhurst;the first vaccine against smallpox=Edward Jenner;being first to the South Pole=Roald Amundsen;the Gunpowder Plot=Guy Fawkes;the first solo flight across the Atlantic=Charles Lindbergh;the first computer program, in the 1840s=Ada Lovelace;the boat journey to rescue his crew from Antarctica=Ernest Shackleton');
tab('Art',2,'Who created {}?','The Scream=Edvard Munch;the Mona Lisa=Leonardo da Vinci;The Last Supper=Leonardo da Vinci;The Starry Night=Vincent van Gogh;Sunflowers=Vincent van Gogh;Guernica=Pablo Picasso;Water Lilies=Claude Monet;Girl with a Pearl Earring=Johannes Vermeer;The Night Watch=Rembrandt;The Kiss with gold leaf=Gustav Klimt;the statue David in Florence=Michelangelo;the Sistine Chapel ceiling=Michelangelo;The Thinker=Auguste Rodin;The Birth of Venus=Sandro Botticelli;The Persistence of Memory with melting clocks=Salvador Dalí;Campbell’s Soup Cans=Andy Warhol;The Great Wave=Hokusai;Girl with Balloon=Banksy;The Son of Man with an apple for a face=René Magritte;The Hay Wain=John Constable;The Fighting Temeraire=J. M. W. Turner;the Angel of the North=Antony Gormley;A Bigger Splash=David Hockney;American Gothic=Grant Wood;Nighthawks=Edward Hopper;the shark in formaldehyde=Damien Hirst;My Bed=Tracey Emin;the pumpkins covered in dots=Yayoi Kusama');
tab('Games',2,'Which game or series is {} from?','Link=The Legend of Zelda;Pikachu=Pokémon;Master Chief=Halo;Kratos=God of War;Lara Croft=Tomb Raider;the Creeper=Minecraft;Princess Peach=Super Mario;Dr. Eggman=Sonic the Hedgehog;Geralt of Rivia=The Witcher;Nathan Drake=Uncharted;Tom Nook=Animal Crossing;Ellie and Joel=The Last of Us;Ezio Auditore=Assassin’s Creed;Tracer=Overwatch;GLaDOS=Portal;Pac-Man’s rival Blinky=Pac-Man;Chun-Li=Street Fighter;Scorpion=Mortal Kombat;Cloud Strife=Final Fantasy VII;Solid Snake=Metal Gear Solid;Arthur Morgan=Red Dead Redemption 2;Agent 47=Hitman;Colonel Mustard=Cluedo;Rich Uncle Pennybags=Monopoly;CJ from Grove Street=Grand Theft Auto: San Andreas');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('Pac-Man’s rival Blinky=Pac-Man', 'the ghost Blinky=Pac-Man');
tab('Games',3,'Which company made {}?','Fortnite=Epic Games;Minecraft=Mojang;Grand Theft Auto V=Rockstar;Super Mario=Nintendo;Sonic the Hedgehog=Sega;Halo=Bungie;Candy Crush=King;Angry Birds=Rovio;The Sims=Maxis;Overwatch=Blizzard;League of Legends=Riot Games;Pac-Man=Namco;Half-Life=Valve;Roblox=Roblox Corporation;The Witcher 3=CD Projekt Red;Assassin’s Creed=Ubisoft;Lemmings=DMA Design');
tab('Proverbs',1,'How does the proverb end? {} …','Actions speak=louder than words;All that glitters=is not gold;Better late=than never;The early bird=catches the worm;Don’t count your chickens=before they hatch;A watched pot=never boils;Many hands=make light work;Too many cooks=spoil the broth;Rome wasn’t=built in a day;When in Rome,=do as the Romans do;The grass is always=greener on the other side;You can’t teach an old dog=new tricks;Practice=makes perfect;Birds of a feather=flock together;Curiosity=killed the cat;Two wrongs=don’t make a right;Where there’s a will,=there’s a way;An apple a day=keeps the doctor away;Don’t bite the hand=that feeds you;Every cloud=has a silver lining;Honesty is=the best policy;Out of sight,=out of mind;The pen is mightier=than the sword;You can’t make an omelette=without breaking eggs;A bird in the hand=is worth two in the bush;Let sleeping dogs=lie;Look before=you leap;A stitch in time=saves nine;Absence makes=the heart grow fonder;People in glass houses=shouldn’t throw stones;He who laughs last=laughs longest;If it ain’t broke,=don’t fix it;You can lead a horse to water,=but you can’t make it drink;When the cat’s away,=the mice will play;Beggars can’t=be choosers;Don’t judge a book=by its cover;Fortune=favours the brave;Great minds=think alike;Laughter is=the best medicine;Necessity is=the mother of invention;No news=is good news;Blood is thicker=than water;The apple doesn’t fall=far from the tree;Don’t put all your eggs=in one basket;Good things come=to those who wait;The proof of the pudding=is in the eating;Strike while=the iron is hot;A penny saved=is a penny earned;Jack of all trades,=master of none;Easy come,=easy go;All roads lead=to Rome;If you can’t beat them,=join them;There’s no place=like home;Red sky at night,=shepherd’s delight;Slow and steady=wins the race');
tab('Oddities',2,'What is {} a fear of?','claustrophobia=Small spaces;acrophobia=Heights;ophidiophobia=Snakes;coulrophobia=Clowns;cynophobia=Dogs;arachnophobia=Spiders;aviophobia=Flying;triskaidekaphobia=The number 13;nyctophobia=The dark;trypanophobia=Needles;ailurophobia=Cats;nomophobia=Being without your phone;astraphobia=Thunder and lightning;hydrophobia=Water');
tab('Oddities',2,'What does {} collect?','a philatelist=Stamps;a numismatist=Coins;a phillumenist=Matchboxes;a bibliophile=Books;an arctophile=Teddy bears;a deltiologist=Postcards;an oenophile=Wine');
tab('Christmas',1,'In which country is this a Christmas tradition: {}?','eating KFC on Christmas Eve=Japan;pulling crackers and wearing paper crowns=United Kingdom;a giant straw goat that people try to burn down=Sweden;eating carp and keeping a scale in your purse=Czech Republic;the Christkind bringing the presents=Austria;hiding a glass pickle in the tree=United States;La Befana, a witch who brings sweets in January=Italy;El Gordo, a huge lottery=Spain;Christmas barbecues on the beach=Australia;eating twelve meatless dishes on Christmas Eve=Poland;roller skating to early mass=Venezuela;thirteen Yule Lads who come one by one=Iceland;Sinterklaas arriving by boat in November=Netherlands;sauna on Christmas Eve=Finland;an enormous lantern festival in San Fernando=Philippines');
tab('Cars',2,'Which car maker makes or made the {}?','Golf=Volkswagen;Polo=Volkswagen;Beetle=Volkswagen;Corolla=Toyota;Prius=Toyota;Leaf=Nissan;Qashqai=Nissan;Micra=Nissan;Model 3=Tesla;Model Y=Tesla;Civic=Honda;Jazz=Honda;Focus=Ford;Fiesta=Ford;Mustang=Ford;Corsa=Vauxhall/Opel;Astra=Vauxhall/Opel;Clio=Renault;Mégane=Renault;Twingo=Renault;500=Fiat;Panda=Fiat;911=Porsche;Cayenne=Porsche;Countach=Lamborghini;Aventador=Lamborghini;Testarossa=Ferrari;F40=Ferrari;Defender=Land Rover;Phantom=Rolls-Royce;Continental GT=Bentley;DB5=Aston Martin;E-Type=Jaguar;Octavia=Škoda;Fabia=Škoda;Ibiza=Seat;C3=Citroën;2CV=Citroën;208=Peugeot;Picanto=Kia;Sportage=Kia;i10=Hyundai;Tucson=Hyundai;Outback=Subaru;Swift=Suzuki;MX-5=Mazda;Corvette=Chevrolet;Wrangler=Jeep;XC90=Volvo;A4=Audi;Quattro=Audi;C-Class=Mercedes-Benz');
tab('Celebrities',2,'Which country does {} come from?','Shakira=Colombia;Rihanna=Barbados;Björk=Iceland;Arnold Schwarzenegger=Austria;Penélope Cruz=Spain;Rafael Nadal=Spain;Antonio Banderas=Spain;Nicole Kidman’s acting friend Hugh Jackman=Australia;Margot Robbie=Australia;Chris Hemsworth=Australia;Kylie Minogue=Australia;Justin Bieber=Canada;Céline Dion=Canada;Ryan Reynolds=Canada;Drake=Canada;Heidi Klum=Germany;Salma Hayek=Mexico;Bono=Ireland;Conor McGregor=Ireland;Saoirse Ronan’s fellow actor Cillian Murphy=Ireland;Charlize Theron=South Africa;Trevor Noah=South Africa;Priyanka Chopra=India;Jackie Chan=Hong Kong;Gisele Bündchen=Brazil;Sofía Vergara=Colombia;Mads Mikkelsen=Denmark;Greta Thunberg=Sweden;Alexander Skarsgård=Sweden;Lewis Capaldi=Scotland;Ewan McGregor=Scotland;Tom Jones=Wales;Catherine Zeta-Jones=Wales;Anthony Hopkins=Wales;Usain Bolt=Jamaica;Bob Marley=Jamaica;Roger Federer=Switzerland;Novak Djokovic=Serbia;Taika Waititi=New Zealand;Lorde=New Zealand;Dwayne Johnson=United States;Oprah Winfrey=United States;Taylor Swift=United States;Jean-Claude Van Damme=Belgium;Marion Cotillard=France');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('Nicole Kidman’s acting friend ', '').replace('Saoirse Ronan’s fellow actor ', '');
tab('Celebrities',3,'Which celebrity was born with the name {}?','Stefani Germanotta=Lady Gaga;Marshall Mathers=Eminem;Reginald Dwight=Elton John;Farrokh Bulsara=Freddie Mercury;Gordon Sumner=Sting;Paul Hewson=Bono;Robyn Fenty=Rihanna;Peter Gene Hernandez=Bruno Mars;Norma Jeane Mortenson=Marilyn Monroe;Katheryn Hudson=Katy Perry;Alecia Moore=Pink;Shawn Carter=Jay-Z;Calvin Broadus Jr.=Snoop Dogg;David Jones=David Bowie;Annie Mae Bullock=Tina Turner;Richard Starkey=Ringo Starr;Maurice Micklewhite=Michael Caine;Caryn Johnson=Whoopi Goldberg;Archibald Leach=Cary Grant;Cassius Clay=Muhammad Ali;Abel Tesfaye=The Weeknd;Elizabeth Grant=Lana Del Rey');
tab('Disney and animation',1,'Which film is {} from?','Elsa=Frozen;Buzz Lightyear=Toy Story;Mushu=Mulan;Baloo=The Jungle Book;Timon and Pumbaa=The Lion King;Dory=Finding Nemo;Sebastian the crab=The Little Mermaid;Lumière the candlestick=Beauty and the Beast;Genie=Aladdin;Donkey=Shrek;Remy=Ratatouille;Sulley=Monsters, Inc.;Lightning McQueen=Cars;Bruno=Encanto;Maui=Moana;Miguel=Coco;Joy and Sadness=Inside Out;Cruella de Vil=101 Dalmatians;Geppetto=Pinocchio;Tinker Bell=Peter Pan;Rapunzel=Tangled;Tiana=The Princess and the Frog;Gru=Despicable Me;Hiccup and Toothless=How to Train Your Dragon;Judy Hopps=Zootropolis;Mr. Incredible=The Incredibles;Carl and Russell=Up;Baymax=Big Hero 6;Thumper=Bambi;Merida=Brave;Sid the sloth=Ice Age;Po=Kung Fu Panda;Stitch=Lilo & Stitch;Maleficent=Sleeping Beauty;Alex the lion=Madagascar;Gromit and the Were-Rabbit=Wallace & Gromit;Rocky the rooster=Chicken Run;Dopey=Snow White and the Seven Dwarfs;Totoro=My Neighbour Totoro');
tab('TV shows',2,'Which TV show is about {}?','a family living above and below stairs in a grand house=Downton Abbey;bakers competing in a tent=The Great British Bake Off;the life of Queen Elizabeth II=The Crown;a chemistry teacher who starts making drugs=Breaking Bad;six friends in New York with a favourite coffee shop=Friends;two brothers in Peckham trying to become millionaires=Only Fools and Horses;an alien who travels in a police box=Doctor Who;a gang in Birmingham after the First World War=Peaky Blinders;people playing deadly versions of children’s games=Squid Game;celebrities learning ballroom dancing=Strictly Come Dancing;contestants locked up and filmed round the clock=Big Brother;secret Traitors in a Scottish castle=The Traitors;a badly run hotel in Torquay=Fawlty Towers;yellow people in Springfield=The Simpsons;castaways after a plane crash on a mysterious island=Lost;four children in Hawkins and another dimension=Stranger Things;business hopefuls who hear “You’re fired!”=The Apprentice;inventors asking rich investors for money=Dragons’ Den;an American football coach at an English football club=Ted Lasso;a family fighting over a media empire=Succession;zombies and survivors in Atlanta=The Walking Dead;Regency families, balls and a gossip writer=Bridgerton;a blue Australian cartoon dog and her family=Bluey;midwives in the East End=Call the Midwife');
tab('TV shows',2,'Which quiz or game show uses the line “{}”?','Is that your final answer?=Who Wants to Be a Millionaire?;You are the weakest link. Goodbye!=The Weakest Link;I’ve started, so I’ll finish=Mastermind;Survey says…=Family Feud;Consonant, please, Rachel=Countdown;Your starter for ten=University Challenge;Deal, or no deal?=Deal or No Deal;Come on down!=The Price Is Right;I’ll take it for 200, please=Jeopardy!');
tab('Space',2,'Which planet {}?','is closest to the Sun=Mercury;is the biggest in the solar system=Jupiter;is called the Red Planet=Mars;is the hottest=Venus;has the most famous rings=Saturn;is tilted almost onto its side=Uranus;is furthest from the Sun=Neptune;has the Great Red Spot=Jupiter;has the volcano Olympus Mons=Mars;is the only one known to have life=Earth;is the smallest=Mercury;is named after the Roman god of the sea=Neptune;is called the Morning Star=Venus;has a moon called Titan=Saturn;has a moon called Europa=Jupiter');
tab('Myths and legends',2,'What was {} the Greek god or goddess of?','Zeus=The sky and lightning;Poseidon=The sea;Hades=The underworld;Aphrodite=Love;Athena=Wisdom and war strategy;Ares=War;Dionysus=Wine and parties;Artemis=Hunting;Demeter=The harvest;Hephaestus=Fire and metalworking;Nike=Victory;Hypnos=Sleep');
tab('Myths and legends',3,'Which Greek god did the Romans call {}?','Jupiter=Zeus;Neptune=Poseidon;Mars=Ares;Venus=Aphrodite;Mercury=Hermes;Diana=Artemis;Vulcan=Hephaestus;Minerva=Athena;Juno=Hera;Bacchus=Dionysus;Ceres=Demeter;Pluto=Hades;Cupid=Eros');
tab('Myths and legends',2,'Who in Norse mythology {}?','has the hammer Mjölnir=Thor;gave an eye for wisdom=Odin;rides in a chariot pulled by cats=Freyja;is known for tricks and changing shape=Loki;is killed by mistletoe=Baldr;guards the rainbow bridge=Heimdall;loses a hand to the wolf Fenrir=Tyr;has golden hair made by dwarves=Sif;rules over the dead in Helheim=Hel;keeps the apples of youth=Idun');
tab('Myths and legends',3,'Which mythology does {} belong to?','Ra=Egyptian;Anubis=Egyptian;Isis=Egyptian;Heracles=Greek;Cerberus=Greek;the Minotaur=Greek;Loki=Norse;the wolf Fenrir=Norse;Quetzalcoatl=Aztec;Ganesha=Hindu;Shiva=Hindu;Amaterasu=Japanese;the Dagda=Irish;Cú Chulainn=Irish');
tab('Inventions',2,'In which country was {} invented?','the cheese slicer=Norway;Lego=Denmark;gunpowder=China;paper=China;Tetris=Soviet Union;dynamite=Sweden;the three-point seat belt=Sweden;the modern biro=Hungary;the Rubik’s Cube=Hungary;the World Wide Web, at CERN=Switzerland;Velcro=Switzerland;the QR code=Japan;karaoke=Japan;the hot-air balloon=France;braille=France;the television, first shown in 1926=United Kingdom;the steam train=United Kingdom;the light bulb sold by Edison=United States;the plane that flew in 1903=United States;basketball=United States;the microscope, around 1600=Netherlands;the pain relief tablet aspirin=Germany;the petrol car by Karl Benz=Germany;the battery by Volta=Italy;Wi-Fi’s key patent from CSIRO=Australia;insulin as a treatment=Canada');
tab('Places and landmarks',2,'Which British city is home to {}?','the Royal Mile=Edinburgh;the Cavern Club=Liverpool;the Jorvik Viking Centre=York;the Roman Baths=Bath;the Clifton Suspension Bridge=Bristol;the Titanic museum on the old slipway=Belfast;the Kelvingrove Art Gallery=Glasgow;the Principality Stadium=Cardiff;the Bullring=Birmingham;the Millennium Bridge that tilts=Newcastle;Tower Bridge=London;the Bodleian Library=Oxford;King’s College Chapel=Cambridge');
tab('Technology',2,'Which country has web addresses ending in {}?','.uk=United Kingdom;.ie=Ireland;.no=Norway;.se=Sweden;.dk=Denmark;.fi=Finland;.is=Iceland;.de=Germany;.es=Spain;.ch=Switzerland;.fr=France;.it=Italy;.nl=Netherlands;.pl=Poland;.pt=Portugal;.at=Austria;.be=Belgium;.gr=Greece;.hr=Croatia;.ca=Canada;.au=Australia;.nz=New Zealand;.jp=Japan;.cn=China;.in=India;.br=Brazil;.mx=Mexico;.za=South Africa;.ee=Estonia');
tab('Technology',3,'Which country do you ring with the code {}?','+44=United Kingdom;+353=Ireland;+33=France;+34=Spain;+39=Italy;+49=Germany;+31=Netherlands;+32=Belgium;+41=Switzerland;+43=Austria;+45=Denmark;+46=Sweden;+47=Norway;+48=Poland;+61=Australia;+64=New Zealand;+81=Japan;+86=China;+91=India;+351=Portugal;+30=Greece;+90=Turkey');
tab('Abbreviations',2,'What does {} stand for?','GPS=Global Positioning System;USB=Universal Serial Bus;PDF=Portable Document Format;AI=Artificial intelligence;DIY=Do it yourself;NASA=National Aeronautics and Space Administration;BBC=British Broadcasting Corporation;FBI=Federal Bureau of Investigation;CIA=Central Intelligence Agency;ATM=Automated teller machine;PIN=Personal identification number;FAQ=Frequently asked questions;RSVP=Répondez s’il vous plaît, meaning please reply;VIP=Very important person;UFO=Unidentified flying object;LOL=Laughing out loud;ASAP=As soon as possible;DNA=Deoxyribonucleic acid;NATO=North Atlantic Treaty Organization;UNICEF=United Nations International Children’s Emergency Fund, originally;SIM=Subscriber identity module;HTML=HyperText Markup Language;JPEG=Joint Photographic Experts Group;WWW=World Wide Web;URL=Uniform Resource Locator;CV=Curriculum vitae;BMX=Bicycle motocross;SOS=Nothing, really. It was chosen because it’s easy in Morse code;KFC=Kentucky Fried Chicken;BMW=Bayerische Motoren Werke;IKEA=Ingvar Kamprad Elmtaryd Agunnaryd;IMDb=Internet Movie Database;NHS=National Health Service;MOT=Ministry of Transport, as in the car test;SPF=Sun protection factor;LED=Light-emitting diode;FOMO=Fear of missing out',undefined,'apen');
tab('Abbreviations',1,'In a text message, what does {} mean?','BRB=Be right back;TBH=To be honest;IDK=I don’t know;OMG=Oh my God;BTW=By the way;IMO=In my opinion;TTYL=Talk to you later;NVM=Never mind;FYI=For your information;TLDR=Too long, didn’t read;SMH=Shaking my head;ICYMI=In case you missed it;AFK=Away from keyboard;DM=Direct message');
tab('Abbreviations',2,'Which country uses the currency code {}?','GBP=United Kingdom;JPY=Japan;SEK=Sweden;NOK=Norway;DKK=Denmark;CHF=Switzerland;AUD=Australia;CAD=Canada;NZD=New Zealand;INR=India;PLN=Poland;ZAR=South Africa;MXN=Mexico;BRL=Brazil');
tab('Eurovision',2,'Which country won Eurovision in {}?','1967 with Sandie Shaw=United Kingdom;1970 with Dana=Ireland;1974 with ABBA=Sweden;1976 with Brotherhood of Man=United Kingdom;1981 with Bucks Fizz=United Kingdom;1982 with Nicole=Germany;1985 with Bobbysocks=Norway;1988 with Céline Dion=Switzerland;1994 with Rock ’n’ Roll Kids=Ireland;1997 with Katrina and the Waves=United Kingdom;1998 with Dana International=Israel;2003 with Sertab Erener=Turkey;2004 with Ruslana=Ukraine;2005 with Helena Paparizou=Greece;2006 with Lordi=Finland;2009 with Alexander Rybak=Norway;2010 with Lena=Germany;2012 with Loreen=Sweden;2013 with Emmelie de Forest=Denmark;2014 with Conchita Wurst=Austria;2016 with Jamala=Ukraine;2017 with Salvador Sobral=Portugal;2018 with Netta=Israel;2019 with Duncan Laurence=Netherlands;2021 with Måneskin=Italy;2022 with Kalush Orchestra=Ukraine;2023 with Loreen=Sweden;2024 with Nemo=Switzerland;2025 with JJ=Austria');
tab('Eurovision',3,'Which song won Eurovision for {}?','ABBA=Waterloo;Alexander Rybak=Fairytale;Lordi=Hard Rock Hallelujah;Loreen in 2012=Euphoria;Conchita Wurst=Rise Like a Phoenix;Måneskin=Zitti e buoni;Bucks Fizz=Making Your Mind Up;Katrina and the Waves=Love Shine a Light;Netta=Toy;Lena=Satellite;Loreen in 2023=Tattoo;Nemo=The Code;Kalush Orchestra=Stefania;Duncan Laurence=Arcade;Johnny Logan in 1987=Hold Me Now;Sandie Shaw=Puppet on a String');
tab('Language',2,'How do you say “thank you” in {}?','Spanish=Gracias;French=Merci;German=Danke;Italian=Grazie;Japanese=Arigatou;Finnish=Kiitos;Polish=Dziękuję;Norwegian=Takk;Portuguese, said by a woman=Obrigada;Dutch=Dank je;Welsh=Diolch;Irish=Go raibh maith agat;Turkish=Teşekkürler;Greek=Efcharistó;Russian=Spasibo;Icelandic=Takk fyrir;Arabic=Shukran;Swahili=Asante;Hawaiian=Mahalo');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('Icelandic=Takk fyrir;', '');
tab('Language',2,'How do you say “cheers” in {}?','German=Prost;French=Santé;Spanish=Salud;Finnish=Kippis;Polish=Na zdrowie;Japanese=Kanpai;Norwegian, Swedish and Danish=Skål;Irish=Sláinte;Welsh=Iechyd da;Italian=Salute, or cin cin;Dutch=Proost;Hungarian=Egészségedre');
tab('Language',2,'Which language does the word “{}” come from?','karaoke=Japanese;tsunami=Japanese;kindergarten=German;rucksack=German;ballet=French;souvenir=French;pyjamas=Hindi;shampoo=Hindi;ombudsman=Swedish;fjord=Norwegian;ski=Norwegian;robot=Czech;yoghurt=Turkish;sauna=Finnish;algebra=Arabic;alcohol=Arabic;tattoo=Polynesian languages;boomerang=Dharug, an Aboriginal language;ketchup=Probably a Chinese language;whisky=Gaelic;piano=Italian;patio=Spanish;vodka=Russian;yacht=Dutch;coleslaw=Dutch');
tab('Fairy tales',1,'Which fairy tale is about {}?','a girl who loses her glass slipper=Cinderella;a wolf dressed as a grandmother=Little Red Riding Hood;a house made of gingerbread=Hansel and Gretel;a girl with very long hair in a tower=Rapunzel;a princess who sleeps for a hundred years=Sleeping Beauty;seven dwarfs and a poisoned apple=Snow White;a wolf that huffs and puffs=The Three Little Pigs;a boy who climbs into the clouds=Jack and the Beanstalk;a girl who tries three bowls of porridge=Goldilocks;a ruler with no clothes on=The Emperor’s New Clothes;a cygnet nobody recognises=The Ugly Duckling;a little man who spins straw into gold=Rumpelstiltskin;three goats and a troll under a bridge=The Three Billy Goats Gruff;a princess who can feel a tiny vegetable through twenty mattresses=The Princess and the Pea;a runaway biscuit=The Gingerbread Man;a musician who gets rid of rats=The Pied Piper;a wooden puppet whose nose grows=Pinocchio');
tab('Badly explained',2,'Which film is this, badly explained? {}','Rich girl and poor boy argue with an iceberg=Titanic;Small boy forgotten at home injures two burglars=Home Alone;Dad asks a forgetful fish for directions=Finding Nemo;Group walks for three films to return some jewellery=The Lord of the Rings;Woman moves in with a rude buffalo-like man because of the library=Beauty and the Beast;Man ruins an expensive park visit by bringing dinosaurs=Jurassic Park;Girl runs away from midnight and leaves a shoe=Cinderella;Rat gets a job in a restaurant by pulling hair=Ratatouille;Pensioner moves house without packing=Up;Son learns at work that his boss is his father=The Empire Strikes Back;Teenager nearly stops his parents from meeting=Back to the Future;Lonely alien wants to use the phone=E.T.;Toys have a jealousy problem when a new one arrives=Toy Story;Woman lets the weather out because of gloves=Frozen;Shark ruins the summer season=Jaws;Orphan is sent to boarding school by owl=Harry Potter and the Philosopher’s Stone;Uncle kills his way to the throne, nephew eats insects=The Lion King;Man on a bench tells strangers about running across America=Forrest Gump;Office worker takes a red pill from a stranger=The Matrix;Girl kills a woman with a house, then steals the shoes=The Wizard of Oz;Bear from Peru floods a bathroom in London=Paddington;Chocolate boss does a very unsafe factory tour=Charlie and the Chocolate Factory;Nanny arrives by umbrella and gives the children sugar with their medicine=Mary Poppins;Ogre wants his swamp back and gets married instead=Shrek;Doll leaves home and discovers patriarchy=Barbie;Nun is bad at being a nun but good with curtains=The Sound of Music;Woman holidays with three possible fathers=Mamma Mia!;Fish gives up her voice for legs and a man=The Little Mermaid');
tab('Past its sell-by date',2,'What did people use {} for?','a phone book=Finding telephone numbers;a floppy disk=Storing files;a fax machine=Sending paper over the phone line;a cassette and a pencil=Winding the tape back;a Walkman=Listening to music on the move;a pager=Being told to ring someone;a typewriter=Writing letters and documents;carbon paper=Making a copy while writing;a VHS recorder=Recording programmes from the TV;a darkroom=Developing photographs;a mangle=Squeezing water out of laundry;a warming pan=Heating the bed;an inkwell=Holding ink for a pen;a slide rule=Doing calculations;a butter churn=Making butter from cream;a washboard=Scrubbing clothes;a sundial=Telling the time;an overhead projector=Showing transparent sheets in class');
tab('Slang',2,'In British slang, what does “{}” mean?','gobsmacked=Astonished;knackered=Very tired;chuffed=Very pleased;skint=Out of money;a cuppa=A cup of tea;gutted=Very disappointed;cheeky=Playfully rude;naff=Tacky and uncool;a quid=A pound;bog standard=Completely ordinary;the loo=The toilet;peckish=A bit hungry;to nick something=To steal it;codswallop=Nonsense;a kerfuffle=A fuss;chinwag=A good chat;wonky=Crooked;to skive=To avoid work or school;parky=Chilly;a doddle=Something very easy;brolly=Umbrella;a tenner=Ten pounds;scrumptious=Delicious;gobby=Talking too much and too loudly;dodgy=Suspicious or unreliable;to leg it=To run away');
tab('Slang',2,'In Australian slang, what is {}?','a barbie=A barbecue;arvo=The afternoon;an esky=A cool box;a mozzie=A mosquito;a servo=A petrol station;brekkie=Breakfast;thongs=Flip-flops;a dunny=A toilet;bikkies=Biscuits;a snag=A sausage;a bottle-o=An off-licence;a ute=A pick-up truck');
tab('Slang',2,'In cockney rhyming slang, what are or is {}?','apples and pears=Stairs;a dog and bone=The phone;plates of meat=Feet;a butcher’s hook=A look;trouble and strife=The wife;a porky pie=A lie;brown bread=Dead;mince pies=Eyes;Adam and Eve=Believe;Barnet Fair=Hair;a china plate=A mate');
tab('British and American',2,'What do Americans call {}?','a lift=An elevator;a flat=An apartment;crisps=Chips;chips=French fries;a biscuit with tea=A cookie;the boot of a car=The trunk;the bonnet of a car=The hood;petrol=Gas;the pavement=The sidewalk;a tap=A faucet;a nappy=A diaper;autumn=Fall;a dummy for a baby=A pacifier;trousers=Pants;a waistcoat=A vest;football=Soccer;candyfloss=Cotton candy;an aubergine=Eggplant;a courgette=Zucchini;coriander leaves=Cilantro;a rubber for pencil marks=An eraser;a holiday=A vacation;the rubbish=The trash;a lorry=A truck;a queue=A line;a car park=A parking lot;a full stop=A period;a plaster=A Band-Aid;a torch=A flashlight;a postbox=A mailbox;a jumper=A sweater;trainers=Sneakers;a spanner=A wrench;rocket in a salad=Arugula;ladybirds=Ladybugs;a windscreen=A windshield;a drawing pin=A thumbtack;skirting boards=Baseboards;noughts and crosses=Tic-tac-toe;the ground floor=The first floor;a zebra crossing=A crosswalk;icing sugar=Powdered sugar;a mobile phone=A cell phone;a chemist’s=A drugstore;a caravan=A trailer;spring onions=Scallions;jam=Jelly, or jam;a fringe on your forehead=Bangs');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('jam=Jelly, or jam;', '');
tab('British and American',2,'What do British people call {}?','a stroller=A pushchair;a sidewalk=A pavement;Jell-O=Jelly;a popsicle=An ice lolly;a restroom=The toilets;a bathrobe=A dressing gown;an ATM=A cashpoint;overalls for farm work=Dungarees;a yard behind the house=A garden;the subway=The underground;dish soap=Washing-up liquid;a freeway=A motorway;gas pedal=The accelerator;a license plate=A number plate;a movie theater=A cinema;takeout=A takeaway;a potato chip=A crisp;first grade’s teacher’s summer break=The summer holidays;math=Maths;a baked potato=A jacket potato;a raincoat, informally=A mac;a traffic circle=A roundabout;a detour=A diversion;an apartment building=A block of flats;a garbage can=A dustbin;ground beef=Mince;band-aids=Plasters;checkers=Draughts;a bachelor party=A stag do;a bachelorette party=A hen do;a baby’s crib=A cot');
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].replace('first grade’s teacher’s summer break', 'summer vacation');
tab('Big words',2,'What does “{}” mean?','ubiquitous=Found everywhere;ephemeral=Lasting a very short time;loquacious=Very talkative;gregarious=Sociable;frugal=Careful with money;obsolete=Out of use;cacophony=A harsh mix of sounds;benevolent=Kind and generous;meticulous=Very careful about details;nocturnal=Active at night;nonchalant=Casually calm;pedantic=Too fussy about small rules;serendipity=Finding something good by luck;somnolent=Sleepy;verbose=Using too many words;zealous=Very eager;ambiguous=Open to more than one meaning;audacious=Daring;candid=Honest and direct;clandestine=Done in secret;conundrum=A difficult puzzle;copious=Plenty of it;cryptic=Hard to understand;defenestrate=Throw out of a window;diligent=Hard-working;eloquent=Good at speaking;enigma=A mystery;erudite=Full of learning;euphoria=Intense happiness;fastidious=Hard to please about cleanliness;flabbergasted=Extremely surprised;garrulous=Chatty about unimportant things;gullible=Easily fooled;harbinger=A sign of what is coming;idiosyncrasy=A person’s odd little habit;impeccable=Without a fault;incognito=In disguise;indolent=Lazy;innocuous=Harmless;insipid=Without flavour;juxtapose=Place side by side;lethargic=Without energy;lucid=Clear and easy to follow;magnanimous=Generous towards a rival;malevolent=Wishing harm on others;melancholy=A thoughtful sadness;mundane=Dull and everyday;nefarious=Wicked;obstinate=Stubborn;omnipotent=All-powerful;ostentatious=Showy;parsimonious=Mean with money;perfunctory=Done without care, as a routine;placate=Make less angry;procrastinate=Put things off;quintessential=The perfect example of something;reticent=Unwilling to say much;sagacious=Wise;scrupulous=Careful to do right;succinct=Short and clear;superfluous=More than is needed;surreptitious=Done so nobody notices;taciturn=Saying very little;tenacious=Not giving up;trepidation=Nervous fear;truculent=Quick to pick a fight;unanimous=Agreed by everyone;vicarious=Felt through somebody else’s experience;voracious=Wanting huge amounts;whimsical=Playful and odd;petrichor=The smell of rain on dry ground;lexicon=Vocabulary;ameliorate=Make better;exacerbate=Make worse;capricious=Changing mood suddenly;coalesce=Come together into one;deleterious=Harmful;effervescent=Bubbly;hirsute=Hairy;lugubrious=Gloomy;myopic=Short-sighted;olfactory=To do with smell;pugnacious=Eager to fight;soporific=Making you sleepy;sycophant=A flatterer;vociferous=Loud in giving opinions;ursine=Like a bear;bovine=Like a cow;feline=Like a cat');
// Pairs with nearly the same meaning could end up as wrong answers for each other
TABELLER.at(-1)[3] = TABELLER.at(-1)[3].split(';').filter(p => !/^(garrulous|sagacious|nefarious|surreptitious|soporific|lugubrious|truculent|deleterious)=/.test(p)).join(';');
tab('Italian',1,'What does the Italian word “{}” mean?','ciao=Hi or bye;grazie=Thank you;gelato=Ice cream;acqua=Water;pane=Bread;formaggio=Cheese;latte=Milk;casa=House;gatto=Cat;cane=Dog;cavallo=Horse;uccello=Bird;pesce=Fish;libro=Book;sole=Sun;luna=Moon;mare=Sea;amore=Love;notte=Night;giorno=Day;amico=Friend;strada=Road;macchina=Car;treno=Train;scuola=School;finestra=Window;porta=Door;tavolo=Table;letto=Bed;mela=Apple;fragola=Strawberry;pomodoro=Tomato;aglio=Garlic;cipolla=Onion;pollo=Chicken;uovo=Egg;burro=Butter;zucchero=Sugar;sale=Salt;ghiaccio=Ice;neve=Snow;pioggia=Rain;fuoco=Fire;rosso=Red;verde=Green;bianco=White;nero=Black;piccolo=Small;grande=Big;forte=Strong or loud;piano=Softly, slowly;allegro=Cheerful;domani=Tomorrow;ieri=Yesterday;oggi=Today;farfalla=Butterfly;scarpa=Shoe;cappello=Hat;chiave=Key;cucchiaio=Spoon;forchetta=Fork;coltello=Knife');
tab('Italian',2,'How do you count to ten in Italian? What is {}?','one=Uno;two=Due;three=Tre;four=Quattro;five=Cinque;six=Sei;seven=Sette;eight=Otto;nine=Nove;ten=Dieci');
TABELLER.at(-1)[2] = 'What is the number {} in Italian?';
tab('German',2,'What does the German word “{}” mean?','Vogel=Bird;Pferd=Horse;Schmetterling=Butterfly;Fenster=Window;Tisch=Table;Stuhl=Chair;Löffel=Spoon;Gabel=Fork;Messer=Knife;Hund=Dog;Katze=Cat;Kuh=Cow;Schwein=Pig;Haus=House;Tür=Door;Schlüssel=Key;Apfel=Apple;Auge=Eye;Brücke=Bridge;Dach=Roof;Ei=Egg;Ente=Duck;Erdbeere=Strawberry;Fahrrad=Bicycle;Flugzeug=Aeroplane;Bahnhof=Railway station;Krankenhaus=Hospital;Kühlschrank=Fridge;Handschuh=Glove;Regenschirm=Umbrella;Schildkröte=Tortoise;Zahn=Tooth;Ohr=Ear;Nase=Nose;Kopf=Head;Bein=Leg;Kind=Child;Junge=Boy;Mädchen=Girl;Freund=Friend;Käse=Cheese;Brot=Bread;Milch=Milk;Wasser=Water;Zucker=Sugar;Kartoffel=Potato;Zwiebel=Onion;Kirche=Church;Schule=School;Buch=Book;Stern=Star;Mond=Moon;Sonne=Sun;Himmel=Sky or heaven;Schnee=Snow;Regen=Rain;Wald=Forest;Baum=Tree;Blume=Flower;Strasse=Street;Zug=Train;Geschenk=Present;Weihnachten=Christmas;Geburtstag=Birthday;Schmuck=Jewellery;Gift=Poison;Handy=Mobile phone;Uhr=Clock or watch;Hose=Trousers;Hemd=Shirt;Schuh=Shoe;gestern=Yesterday;morgen=Tomorrow;schnell=Fast;langsam=Slow;müde=Tired;laut=Loud');
tab('Spanish',2,'What does the Spanish word “{}” mean?','perro=Dog;gato=Cat;caballo=Horse;pájaro=Bird;vaca=Cow;cerdo=Pig;pez=Fish;casa=House;mesa=Table;silla=Chair;ventana=Window;puerta=Door;llave=Key;cuchara=Spoon;tenedor=Fork;cuchillo=Knife;agua=Water;leche=Milk;pan=Bread;queso=Cheese;huevo=Egg;pollo=Chicken;manzana=Apple;naranja=Orange;fresa=Strawberry;cebolla=Onion;ajo=Garlic;arroz=Rice;azúcar=Sugar;sal=Salt;cerveza=Beer;árbol=Tree;flor=Flower;bosque=Forest;playa=Beach;mar=Sea;sol=Sun;luna=Moon;estrella=Star;lluvia=Rain;nieve=Snow;fuego=Fire;ayer=Yesterday;hoy=Today;mañana=Tomorrow or morning;noche=Night;amigo=Friend;hermano=Brother;hermana=Sister;niño=Boy or child;escuela=School;libro=Book;bicicleta=Bicycle;coche=Car;cama=Bed;baño=Bathroom;zapato=Shoe;sombrero=Hat;camisa=Shirt;mariposa=Butterfly;tortuga=Tortoise;ojo=Eye;mano=Hand;cabeza=Head;pie=Foot;corazón=Heart;rojo=Red;verde=Green;azul=Blue;negro=Black;blanco=White;grande=Big;pequeño=Small;rápido=Fast;feliz=Happy;dinero=Money;regalo=Present;Navidad=Christmas;embarazada=Pregnant');
tab('French',2,'What does the French word “{}” mean?','chien=Dog;chat=Cat;oiseau=Bird;cheval=Horse;vache=Cow;cochon=Pig;poisson=Fish;maison=House;fenêtre=Window;porte=Door;livre=Book;clé=Key;cuillère=Spoon;fourchette=Fork;couteau=Knife;eau=Water;lait=Milk;pain=Bread;fromage=Cheese;œuf=Egg;poulet=Chicken;pomme=Apple;fraise=Strawberry;oignon=Onion;ail=Garlic;pomme de terre=Potato;sel=Salt;sucre=Sugar;bière=Beer;vin=Wine;arbre=Tree;fleur=Flower;forêt=Forest;plage=Beach;mer=Sea;soleil=Sun;lune=Moon;étoile=Star;pluie=Rain;neige=Snow;feu=Fire;hier=Yesterday;aujourd’hui=Today;demain=Tomorrow;nuit=Night;ami=Friend;frère=Brother;sœur=Sister;enfant=Child;école=School;vélo=Bicycle;voiture=Car;lit=Bed;chaise=Chair;chaussure=Shoe;chapeau=Hat;chemise=Shirt;papillon=Butterfly;tortue=Tortoise;abeille=Bee;canard=Duck;lapin=Rabbit;œil=Eye;main=Hand;tête=Head;pied=Foot;cœur=Heart;rouge=Red;vert=Green;bleu=Blue;noir=Black;blanc=White;grand=Big;petit=Small;vite=Quickly;heureux=Happy;argent=Money or silver;cadeau=Present;Noël=Christmas;pamplemousse=Grapefruit;piscine=Swimming pool;parapluie=Umbrella');
tab('Money',2,'Which country uses or used the {} as its money?','rouble=Russia;yen=Japan;yuan=China;rupee=India;zloty=Poland;baht=Thailand;rand=South Africa;won=South Korea;dong=Vietnam;forint=Hungary;hryvnia=Ukraine;real=Brazil;drachma, before the euro=Greece;lira, before the euro=Italy;peseta, before the euro=Spain;escudo, before the euro=Portugal;guilder, before the euro=Netherlands;Deutsche Mark, before the euro=Germany;punt, before the euro=Ireland;markka, before the euro=Finland;shekel=Israel;naira=Nigeria');
tab('Money',2,'In British slang, how much is a {}?','fiver=Five pounds;tenner=Ten pounds;pony=25 pounds;monkey=500 pounds;grand=1,000 pounds;ton=100 pounds;quid=One pound;score=20 pounds');

// #Topic, then level|question|answer|wrong;wrong;wrong|explanation
FYLL.push(`
#Geography
1|Which is the largest ocean?|The Pacific|The Atlantic;The Indian Ocean;The Arctic Ocean
1|Which continent is Egypt mostly in?|Africa|Asia;Europe;South America
1|Which is the largest country in the world by area?|Russia|Canada;China;United States
1|Which river runs through London?|The Thames|The Severn;The Mersey;The Trent
1|Which is the smallest country in the world?|Vatican City|Monaco;San Marino;Malta
2|Which is the longest river in Europe?|The Volga|The Danube;The Rhine;The Loire
2|Which desert covers much of North Africa?|The Sahara|The Gobi;The Kalahari;The Atacama
2|Which strait separates Spain and Morocco?|The Strait of Gibraltar|The Bosphorus;The Strait of Hormuz;The Bering Strait
2|Which mountain range separates Spain and France?|The Pyrenees|The Alps;The Apennines;The Carpathians
2|Which is the largest island in the world?|Greenland|Madagascar;Borneo;Great Britain|Australia is counted as a continent
2|Which two countries share the island of Ireland?|Ireland and the United Kingdom|Ireland and France;Ireland and Iceland;The United Kingdom and Norway
2|Which canal links the Mediterranean and the Red Sea?|The Suez Canal|The Panama Canal;The Kiel Canal;The Corinth Canal
2|Which is the largest lake in Africa?|Lake Victoria|Lake Chad;Lake Tanganyika;Lake Malawi
3|Which is the deepest lake in the world?|Lake Baikal|Loch Ness;Lake Superior;The Caspian Sea|In Siberia, more than 1,600 metres deep
3|Which country has the longest coastline in the world?|Canada|Australia;Indonesia;Norway
3|Which African country was never a European colony, apart from an Italian occupation from 1936 to 1941?|Ethiopia|Kenya;Ghana;Nigeria
3|Which is the only country that borders Portugal?|Spain|France;Morocco;Andorra
3|What are the two landlocked countries in South America?|Bolivia and Paraguay|Peru and Uruguay;Chile and Ecuador;Colombia and Guyana
3|Which country are the Azores part of?|Portugal|Spain;Italy;France
4|What is the capital of Canada’s province of British Columbia?|Victoria|Vancouver;Calgary;Whistler
4|Which is the highest mountain in South America?|Aconcagua|Chimborazo;Cotopaxi;Fitz Roy
#Animals
1|How many legs does a spider have?|Eight|Six;Ten;Four
1|Which is the tallest animal in the world?|The giraffe|The elephant;The ostrich;The camel
1|Which is the largest animal in the world?|The blue whale|The African elephant;The sperm whale;The whale shark
1|What do pandas mostly eat?|Bamboo|Fish;Grass;Berries
1|Which animal builds dams?|The beaver|The otter;The badger;The mole
2|Which bird can fly backwards?|The hummingbird|The swallow;The kingfisher;The robin
2|Which mammal can truly fly?|The bat|The flying squirrel;The lemur;The otter
2|What is a badger’s home called?|A sett|A drey;A holt;A lodge
2|What is a squirrel’s nest called?|A drey|A sett;An earth;A form
2|Which mammals lay eggs?|The platypus and the echidna|The koala and the wombat;The bat and the mole;The seal and the walrus
2|Which big cat can’t roar but can purr?|The cheetah|The lion;The tiger;The jaguar
2|How many hearts does an octopus have?|Three|One;Two;Eight
2|Which animal has the longest known pregnancy among mammals?|The elephant|The giraffe;The blue whale;The horse|About 22 months
2|What does a carnivore eat?|Meat|Plants;Only insects;Everything
2|Which penguin is the largest?|The emperor penguin|The king penguin;The gentoo;The rockhopper
3|Which of these animals has the strongest measured bite?|The saltwater crocodile|The lion;The hyena;The grizzly bear
#Food and drink
1|Which fruit is used to make wine?|Grapes|Apples;Plums;Cherries
1|What is hummus made from?|Chickpeas|Lentils;Peas;Butter beans
1|Which nut is used in marzipan?|Almond|Walnut;Hazelnut;Cashew
1|What colour is saffron when it’s used in food?|Yellow|Green;Purple;Brown
1|What do you call a dried grape?|A raisin|A prune;A date;A fig
1|What do you call a dried plum?|A prune|A raisin;A currant;A sultana
2|Which spice is the most expensive by weight?|Saffron|Vanilla;Cardamom;Cinnamon
2|Which country grows the most coffee?|Brazil|Colombia;Ethiopia;Italy
2|What gives bread its rise?|Yeast|Salt;Sugar;Butter
2|Which blue cheese comes from England?|Stilton|Roquefort;Gorgonzola;Danablu
2|What is a Bakewell tart flavoured with?|Almond|Ginger;Lemon;Coffee
2|Which spirit is in a mojito?|Rum|Gin;Vodka;Tequila
2|Which spirit is made from the blue agave?|Tequila|Rum;Whisky;Gin
2|What is calamari?|Squid|Prawns;Mussels;Crab
2|What is the food of a vegan free from?|All animal products|Gluten;Sugar;Salt
2|What is the green paste served with sushi?|Wasabi|Pesto;Guacamole;Tapenade|Outside Japan it’s often made from horseradish
2|What is black pudding made with?|Blood|Treacle;Liquorice;Squid ink
3|Which fruit has its seeds on the outside?|The strawberry|The raspberry;The kiwi;The fig
3|What does “al dente” mean?|To the tooth|Very hot;With cheese;Well done
3|Which vitamin did sailors lack when they got scurvy?|Vitamin C|Vitamin A;Vitamin D;Vitamin B12
#Film and series
1|What is the name of the coffee shop in Friends?|Central Perk|Monk’s;Café Nervosa;The Peach Pit
1|What is the name of the cowboy in Toy Story?|Woody|Buzz;Rex;Andy
1|Which school does Harry Potter go to?|Hogwarts|Durmstrang;St Trinian’s;Nevermore
1|What colour are the Smurfs?|Blue|Green;Yellow;Purple
2|Which film won eleven Oscars in 2004?|The Return of the King|Gladiator;Avatar;Titanic
2|What is James Bond’s number?|007|006;009;077
2|Which film features the line “I’ll be back”?|The Terminator|RoboCop;Predator;Die Hard
2|Which film features the line “Here’s looking at you, kid”?|Casablanca|Gone with the Wind;Citizen Kane;Psycho
2|Who composed the music for Star Wars, Jaws and Jurassic Park?|John Williams|Hans Zimmer;Ennio Morricone;Danny Elfman
2|In which town do the Simpsons live?|Springfield|Quahog;South Park;Bedrock
2|What is the name of the hobbit who carries the Ring?|Frodo|Sam;Pippin;Merry
2|Which actor played James Bond in Casino Royale (2006)?|Daniel Craig|Pierce Brosnan;Timothy Dalton;Roger Moore
2|What kind of car is the time machine in Back to the Future?|A DeLorean|A Mustang;A Corvette;A Porsche
2|What is the name of the wizard who helps Bilbo?|Gandalf|Saruman;Merlin;Dumbledore
3|Which was the first film to win best picture in a language other than English?|Parasite|Life Is Beautiful;Amélie;Roma
3|Who was the first actor to play James Bond in the film series?|Sean Connery|Roger Moore;George Lazenby;David Niven
3|What is the name of the hotel in The Shining?|The Overlook Hotel|The Bates Motel;The Grand Budapest;The Stanley Arms
3|Which film did Alfred Hitchcock make with a famous shower scene?|Psycho|Vertigo;Rear Window;The Birds
#Music
1|How many members were there in the Beatles?|Four|Three;Five;Six
1|Which band did Freddie Mercury sing with?|Queen|Genesis;Pink Floyd;The Who
1|Who is called the King of Pop?|Michael Jackson|Elvis Presley;Prince;Justin Bieber
1|Which instrument has black and white keys?|The piano|The guitar;The violin;The flute
2|Which city did the Beatles come from?|Liverpool|Manchester;London;Birmingham
2|Which city did Oasis come from?|Manchester|Liverpool;Sheffield;Leeds
2|How many strings does a violin have?|Four|Five;Six;Three
2|Who wrote The Four Seasons?|Vivaldi|Bach;Mozart;Beethoven
2|Which composer went deaf but kept composing?|Beethoven|Mozart;Chopin;Handel
2|What does “forte” mean in music?|Loud|Soft;Fast;Slow
2|Which Taylor Swift tour broke records in 2023 and 2024?|The Eras Tour|The Reputation Tour;The Red Tour;The Midnights Tour
2|Which singer was known as Ziggy Stardust?|David Bowie|Marc Bolan;Elton John;Iggy Pop
2|Which festival is held at Worthy Farm in Somerset?|Glastonbury|Reading;Download;Isle of Wight
2|Which brothers fell out in Oasis?|Noel and Liam Gallagher|Ray and Dave Davies;Barry and Robin Gibb;Angus and Malcolm Young
3|What is the name of Elvis Presley’s home in Memphis?|Graceland|Neverland;Paisley Park;Sun House
3|What is the highest female singing voice called?|Soprano|Alto;Mezzo;Tenor
3|Who composed the Brandenburg Concertos?|Bach|Haydn;Purcell;Telemann
#Sport
1|How many players does a football team have on the pitch?|Eleven|Nine;Ten;Twelve
1|How many rings are there on the Olympic flag?|Five|Four;Six;Seven
1|What colour jersey does the overall leader wear in the Tour de France?|Yellow|Green;Red;White
1|Which grand slam is played on grass?|Wimbledon|The French Open;The US Open;The Australian Open
2|Which grand slam is played on clay?|The French Open|Wimbledon;The US Open;The Australian Open
2|How many points is a try worth in rugby union?|Five|Three;Four;Seven
2|How many balls are there in an over in cricket?|Six|Four;Eight;Ten
2|What do England and Australia play for in Test cricket?|The Ashes|The Urn Cup;The Lions Trophy;The Gordon Cup
2|What is it called when you win a hole one stroke under par?|A birdie|An eagle;A bogey;An albatross
2|What do you call three strikes in a row in bowling?|A turkey|A hat;A triple;A goose
2|How many events are there in a decathlon?|Ten|Seven;Eight;Twelve
2|How many events are there in a heptathlon?|Seven|Six;Eight;Ten
2|Where is the Grand National run?|Aintree|Ascot;Epsom;Cheltenham
2|What is the score 40–40 called in tennis?|Deuce|Love;Advantage;Set point
2|How many points is the black ball worth in snooker?|Seven|Five;Six;Eight
2|In which sport do teams compete for the Ryder Cup?|Golf|Sailing;Tennis;Rowing
2|Which two universities race each other on the Thames each year?|Oxford and Cambridge|Durham and York;Bristol and Bath;London and Oxford
3|Who ran the first mile in under four minutes?|Roger Bannister|Sebastian Coe;Steve Ovett;Jesse Owens|In Oxford in 1954
3|How long is an Olympic swimming pool?|50 metres|25 metres;75 metres;100 metres
3|Which country won the first men’s Rugby World Cup in 1987?|New Zealand|Australia;South Africa;England
#History
1|Which ship sank after hitting an iceberg in 1912?|The Titanic|The Lusitania;The Mary Rose;The Bismarck
1|Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin;Yuri Gagarin;Michael Collins
1|Which ancient people built the pyramids at Giza?|The Egyptians|The Romans;The Greeks;The Aztecs
1|Which wall fell in 1989?|The Berlin Wall|Hadrian’s Wall;The Great Wall of China;The Wailing Wall
2|Which king had six wives?|Henry VIII|Charles I;Richard III;George III
2|Which king of England was beheaded in 1649?|Charles I|James II;Henry VI;Edward II
2|Who won the Battle of Hastings?|William the Conqueror|Harold Godwinson;Harald Hardrada;King Alfred
2|Which Roman city was buried by Vesuvius in AD 79?|Pompeii|Ostia;Carthage;Ravenna
2|Who was queen of England when the Spanish Armada came?|Elizabeth I|Victoria;Mary I;Anne
2|Which emperor built a wall across northern England?|Hadrian|Nero;Augustus;Julius Caesar
2|In which city was John F. Kennedy shot?|Dallas|Chicago;Washington D.C.;Miami
2|What was the ship that brought the Pilgrims to America?|The Mayflower|The Santa María;The Endeavour;The Cutty Sark
2|Which famous queen of Egypt had a relationship with Julius Caesar?|Cleopatra|Nefertiti;Hatshepsut;Isis
2|Where was Napoleon finally defeated in 1815?|Waterloo|Trafalgar;Austerlitz;Leipzig
2|What was the plague in the 1300s called?|The Black Death|The Spanish flu;The Red Fever;Cholera
2|Which country gave the Statue of Liberty to the USA?|France|The United Kingdom;Italy;Germany
3|What was the name of the first artificial satellite?|Sputnik|Explorer;Vostok;Laika
3|On which island did Napoleon die?|Saint Helena|Elba;Corsica;Malta
3|Which war was fought between the houses of Lancaster and York?|The Wars of the Roses|The Hundred Years’ War;The Civil War;The Boer War
3|Which treaty ended the First World War with Germany?|The Treaty of Versailles|The Treaty of Rome;The Treaty of Vienna;The Treaty of Utrecht
3|Who crossed the Alps with elephants?|Hannibal|Alexander the Great;Attila;Spartacus
#Technology
1|What does the “i” button with a circle usually give you?|Information|Internet;Images;Insurance
1|Which company makes the iPhone?|Apple|Samsung;Google;Nokia
1|What is the @ sign used for in every email address?|To separate the name from the domain|To mark it as urgent;To show who paid;To start the subject
2|What was the name of Apple’s first voice assistant?|Siri|Alexa;Cortana;Bixby
2|Who invented the World Wide Web?|Tim Berners-Lee|Bill Gates;Steve Jobs;Alan Turing
2|How many bits are there in a byte?|Eight|Four;Ten;Sixteen
2|What is the brain of a computer called?|The processor|The hard drive;The screen;The keyboard
2|Which company developed Windows?|Microsoft|Apple;IBM;Google
2|What is a “phishing” email trying to do?|Trick you into giving away information|Sell you fish;Speed up your computer;Clean your inbox
2|Which video app has short clips and comes from ByteDance?|TikTok|Vine;Twitch;Snapchat
2|What does Wi-Fi do?|Connects devices without cables|Charges batteries;Cools the computer;Prints paper
2|Which chess computer beat Garry Kasparov in 1997?|Deep Blue|HAL;Watson;AlphaGo
2|What was the first widely known chatbot from OpenAI called?|ChatGPT|Siri;Clippy;Watson
3|What is Moore’s law about?|The number of transistors on a chip|The speed of light;Battery life;Internet prices
3|What number system do computers use at the lowest level?|Binary|Decimal;Hexadecimal;Roman
3|Which bug worried the world before 1 January 2000?|The millennium bug|The ladybird bug;The Trojan bug;The leap bug
#The human body
1|How many senses do we usually learn that we have?|Five|Four;Six;Ten
1|Which organ pumps blood round the body?|The heart|The liver;The lungs;The kidneys
1|How many fingers and thumbs do most people have?|Ten|Eight;Twelve;Twenty
1|What do we breathe with?|The lungs|The liver;The stomach;The kidneys
2|Which is the largest organ in the body?|The skin|The liver;The brain;The lungs
2|Which is the longest bone in the body?|The thigh bone|The shin bone;The spine;The upper arm bone
2|Which organ cleans the blood and makes urine?|The kidneys|The heart;The spleen;The lungs
2|What is the coloured part of the eye called?|The iris|The pupil;The retina;The lens
2|What carries oxygen in the blood?|Red blood cells|White blood cells;Platelets;Plasma
2|Which vitamin does the skin make in sunlight?|Vitamin D|Vitamin C;Vitamin A;Vitamin K
2|What is the hardest substance in the body?|Tooth enamel|Bone;Nails;Cartilage
2|How many chambers does the heart have?|Four|Two;Three;Five
2|Which hormone controls blood sugar?|Insulin|Adrenaline;Melatonin;Oestrogen
3|How many pairs of chromosomes do humans usually have?|23|21;46;32
3|Which blood group can usually be given to anyone in an emergency?|O negative|AB positive;A positive;B negative
3|What is the smallest bone in the body called?|The stirrup|The hammer;The anvil;The coccyx
#Language
1|Which letter is the most common in English?|E|A;T;S
1|How many vowels are usually counted in the English alphabet?|Five|Four;Seven;Eight
2|What is a word called that reads the same backwards, like “level”?|A palindrome|A synonym;An anagram;An acronym
2|What do you call two words that mean the same?|Synonyms|Antonyms;Homonyms;Acronyms
2|What do you call words that mean the opposite?|Antonyms|Synonyms;Anagrams;Adverbs
2|Which language has the most native speakers?|Mandarin Chinese|English;Spanish;Hindi
2|What is the language of Brazil?|Portuguese|Spanish;Brazilian;French
2|Which language family does English belong to?|Germanic|Romance;Slavic;Celtic
2|What is the sentence “The quick brown fox jumps over the lazy dog” known for?|It uses every letter of the alphabet|It’s the oldest in English;It has no verb;It’s the longest in English
2|What is the plural of “mouse”, the animal?|Mice|Mouses;Meese;Mousen
2|Which language is written from right to left?|Arabic|Greek;Russian;Turkish
2|What is a verb?|A word for doing or being|A word for a thing;A word that describes a thing;A joining word
2|Which alphabet is used in Russian?|The Cyrillic|The Latin;The Greek;The Arabic
2|What does the word “alphabet” come from?|The first two Greek letters|The city of Alpha;A Roman god;A Norse king
3|What is the study of word origins called?|Etymology|Entomology;Phonology;Ecology
3|What is a word like “bang” or “moo” an example of?|Onomatopoeia|Alliteration;A metaphor;A palindrome
#The Nordics
1|Which five countries are usually called the Nordic countries?|Norway, Sweden, Denmark, Finland and Iceland|Norway, Sweden, Denmark, Germany and Poland;Norway, Sweden, Finland, Estonia and Latvia;Denmark, Iceland, Ireland, Scotland and Norway
1|What toy bricks come from Denmark?|Lego|Meccano;Duplo Max;K’Nex
1|What can you see in the northern Nordic sky on dark winter nights?|The northern lights|The Southern Cross;The Milky Fish;The green Moon
1|Which furniture chain comes from Sweden?|IKEA|Habitat;MFI;Argos
2|What is a long, narrow inlet between steep mountains called in Norway?|A fjord|A loch;A bayou;A geyser
2|What is the famous Norwegian brown cheese like?|Sweet and a bit like caramel|Very sour;Blue and mouldy;Hot and spicy
2|What do Finns love to sit in, at about 80 degrees?|A sauna|A hot tub;A greenhouse;A tent
2|What is the Danish word for cosiness, known all over the world?|Hygge|Lagom;Sisu;Fika
2|What is the Swedish word for a coffee break with something sweet?|Fika|Hygge;Smörgås;Lagom
2|What is the Finnish word for stubborn courage?|Sisu|Hygge;Fika;Kalsarikännit
2|What is the midnight sun?|When the sun doesn’t set in summer|A lamp in Oslo;A Swedish drink;A winter festival
2|Which Nordic country is not in the EU and has around 5.6 million people?|Norway|Sweden;Denmark;Finland
2|Which animal pulls sleighs for the Sámi people?|The reindeer|The moose;The polar bear;The horse
2|What do Icelandic surnames often end in?|-son or -dóttir|-ski or -ska;-ez;-opoulos
2|What is a “Stave church”, found in Norway?|A medieval church made of wood|A church made of ice;A church on a ship;A church in a cave
2|What prize is handed out in Oslo every December?|The Nobel Peace Prize|The Nobel Prize in Physics;The Booker Prize;The Pulitzer Prize
2|Which bridge links Copenhagen and Malmö?|The Øresund Bridge|The Great Belt Bridge;The Golden Gate;The Humber Bridge
3|Which explorer crossed the Pacific on the raft Kon-Tiki?|Thor Heyerdahl|Roald Amundsen;Fridtjof Nansen;Leif Eriksson
3|What is the parliament of Iceland called?|The Althing|The Storting;The Folketing;The Riksdag
#Oddities
2|What did a Canadian man trade his way up to, starting with one red paper clip?|A house|A plane;A racehorse;An island|Kyle MacDonald did it in 14 swaps
2|What is the Loch Ness Monster’s nickname?|Nessie|Lochy;Monty;Nora
2|Which town in Wales has a name with 58 letters?|Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch|Aberystwyth;Betws-y-Coed;Penrhyndeudraeth
2|What do people throw in the Scottish sport with a tree trunk?|The caber|The haggis stone;The thistle;The log pie
2|What did people in Britain once pay a “knocker-up” to do?|Wake them in the morning|Repair doors;Sell knockers;Play drums|They tapped on windows with a long stick
2|What do competitors race through a bog in Wales wearing?|A snorkel|A dinner jacket;A crown;Roller skates|The World Bog Snorkelling Championships
2|What do people roll down Cooper’s Hill?|Cheese|Barrels;Eggs;Tyres
2|Which country has a museum of phalluses?|Iceland|France;Egypt;Brazil|It’s in Reykjavik
2|What was the first animal to orbit the Earth?|A dog|A monkey;A cat;A mouse|Laika in 1957
2|What do you call a person who was born on 29 February?|A leapling|A quarterling;A springer;A calendarian
3|What is the technical name for the smell after rain?|Petrichor|Ozonia;Pluviora;Terranol
3|What is the plastic tip on a shoelace called?|An aglet|A ferule;A grommet;A toggle
3|What is the little dent between nose and upper lip called?|The philtrum|The glabella;The uvula;The lunula
3|What is the word for being unable to sleep?|Insomnia|Amnesia;Aphasia;Anaemia
3|What is the hashtag sign also called?|An octothorpe|An ampersand;An obelus;A tilde
#Law and order
1|What is the person called who decides in a courtroom?|The judge|The usher;The clerk;The bailiff
1|What does a witness promise to tell?|The truth|A joke;Their name only;The whole story of their life
1|What does a judge bang in American courtroom films?|A gavel|A mallet;A bell;A sceptre|English judges have never used one
2|What do English barristers traditionally wear on their heads in criminal courts?|A wig|A top hat;A beret;Nothing at all
2|What is a person on trial called?|The defendant|The prosecutor;The juror;The plaintiff
2|What do you call twelve people who decide if someone is guilty?|A jury|A council;A bench;A senate
2|What is an alibi?|Proof that you were somewhere else|A confession;A fine;A secret witness
2|What is perjury?|Lying under oath|Stealing a car;Breaking a window;Refusing to pay
2|What is arson?|Setting fire to something on purpose|Stealing art;Copying money;Hacking computers
2|What is the symbol of Lady Justice, apart from a sword?|A pair of scales|A crown;A torch;A key
2|What does she often wear over her eyes?|A blindfold|Glasses;A veil;A mask|It stands for being impartial
2|What is London’s Central Criminal Court usually called?|The Old Bailey|Scotland Yard;The Tower;Whitehall
2|What is the nickname of the London police headquarters?|Scotland Yard|The Old Bailey;The Met Office;Downing Street
2|What does “innocent until proven …” end with?|Guilty|Wrong;Rich;Tired
2|What is the crime of making fake money called?|Counterfeiting|Embezzling;Smuggling;Bribery
3|Which gangster was jailed for tax evasion?|Al Capone|John Dillinger;Bugsy Siegel;Lucky Luciano
3|What does “habeas corpus” protect against?|Being locked up without a legal reason|Paying too much tax;Being sued twice;Losing your house
3|What do you call a promise to pay money so that someone can stay free before their trial?|Bail|Parole;Probation;Bribe
3|In which city is the International Court of Justice?|The Hague|Geneva;Strasbourg;Brussels
4|What does “caveat emptor” mean?|Let the buyer beware|The law is equal;Silence is consent;Pay on time
#Space
1|What do we call the galaxy we live in?|The Milky Way|Andromeda;The Big Dipper;Orion
1|What is the Sun?|A star|A planet;A moon;A comet
1|How many planets are there in the solar system?|Eight|Seven;Nine;Ten
2|Which planet was reclassified as a dwarf planet in 2006?|Pluto|Mercury;Ceres;Neptune
2|Who was the first person in space?|Yuri Gagarin|Neil Armstrong;Valentina Tereshkova;Alan Shepard
2|Who was the first woman in space?|Valentina Tereshkova|Sally Ride;Helen Sharman;Mae Jemison
2|What was the name of the spacecraft programme that landed people on the Moon?|Apollo|Gemini;Mercury;Artemis
2|What does a comet’s tail always point away from?|The Sun|The Earth;The Moon;Jupiter
2|What is a shooting star really?|Dust or rock burning up in the atmosphere|A star that falls;A satellite;A planet
2|What is the name of the space telescope launched in 1990?|Hubble|Kepler;Webb;Galileo
2|What was the name of the Mars rover that landed in 2021?|Perseverance|Curiosity;Opportunity;Spirit
2|Who was the first British person in space?|Helen Sharman|Tim Peake;Michael Foale;Piers Sellers|In 1991
2|What keeps the planets in orbit around the Sun?|Gravity|Magnetism;Wind;Light
3|What is the nearest star to the solar system?|Proxima Centauri|Sirius;Polaris;Betelgeuse
3|How long does it take the Space Station to go round the Earth once, roughly?|90 minutes|12 hours;24 hours;10 minutes
3|What is the point of no return around a black hole called?|The event horizon|The corona;The singular ring;The zenith
3|Which planet has the shortest day?|Jupiter|Mercury;Earth;Venus|Just under ten hours
#Riddles
1|What has to be broken before you can use it?|An egg|A door;A promise;A bottle
1|What has hands but can’t clap?|A clock|A tree;A glove;A statue
1|What gets wetter the more it dries?|A towel|The sun;A sponge cake;A river
1|What goes up but never comes down?|Your age|A lift;A balloon;The temperature
1|What has a neck but no head?|A bottle|A giraffe;A snake;A shirt button
1|What has keys but can’t open any locks?|A piano|A jailer;A map;A burglar
1|What can you catch but not throw?|A cold|A ball;A bus stop;A fish
1|What has one eye but can’t see?|A needle|A pirate;A potato field;A camera
2|What gets bigger the more you take away from it?|A hole|A cake;A debt;A shadow
2|What travels round the world but stays in one corner?|A stamp|A pilot;A globe;A spider
2|What belongs to you but is used more by others?|Your name|Your phone;Your car;Your bed
2|What has many teeth but can’t bite?|A comb|A shark;A saw blade doctor;A zebra
2|What can run but never walks, and has a mouth but never talks?|A river|A nose;A clock;A dog
2|What is full of holes but still holds water?|A sponge|A sieve;A sock;A net
2|I have cities but no houses, and rivers but no water. What am I?|A map|A film;A desert;A dream
2|The more you take, the more you leave behind. What are they?|Footsteps|Photos;Biscuits;Memories
2|What can fill a room but takes up no space?|Light|Water;Furniture;Air balloons
2|What comes once in a minute, twice in a moment, but never in a thousand years?|The letter M|A second;Luck;A blink
2|If you say my name, I’m gone. What am I?|Silence|A ghost;A secret;An echo
3|What begins with T, ends with T and has T in it?|A teapot|A tent;A ticket;A toast rack
3|A man pushes his car to a hotel and loses all his money. What happened?|He’s playing Monopoly|He was robbed;The car broke down;He’s asleep
3|What word is always spelled incorrectly in every dictionary?|Incorrectly|Dictionary;Necessary;Rhythm
3|Which month has 28 days?|All of them|February only;None;April
3|A farmer has 17 sheep, and all but nine run away. How many are left?|Nine|Eight;17;None
#The 90s and 2000s
1|What was the name of the digital pet you had to feed?|Tamagotchi|Furby;Pokémon;Nintendog
1|Which phone was famous for being unbreakable and for the game Snake?|Nokia 3310|iPhone 3G;BlackBerry;Motorola Razr
1|Which wizard’s books had people queuing at midnight?|Harry Potter|Merlin;Gandalf;Rincewind
2|Which furry owl-like toy learned to speak in 1998?|Furby|Tamagotchi;Teletubby;Gizmo
2|What were the names of the Teletubbies?|Tinky Winky, Dipsy, Laa-Laa and Po|Bill, Ben, Weed and Slowcoach;Bungle, George, Zippy and Geoffrey;Huey, Dewey, Louie and Webby
2|Which social network let you choose a “Top 8” of friends?|Myspace|Facebook;Bebo;Friendster
2|Which programme did people use to chat with friends after school and send a “nudge”?|MSN Messenger|Skype;ICQ;WhatsApp
2|Which file-sharing service upset the music industry from 1999?|Napster|Spotify;iTunes;Shazam
2|Which sheep was cloned in Scotland in 1996?|Dolly|Molly;Polly;Shaun
2|What did you have to rewind before returning it to the shop?|A VHS tape|A DVD;A game cartridge;A CD
2|Which dance did Los del Río make famous?|Macarena|Lambada;The Ketchup Song;Saturday Night
2|Which girl group sang “Say You’ll Be There”?|Spice Girls|All Saints;Destiny’s Child;TLC
2|Which boy band did Robbie Williams leave in 1995?|Take That|Boyzone;Westlife;East 17
2|What was the search engine with a butler called?|Ask Jeeves|AltaVista;Yahoo!;Lycos
2|Which console did Nintendo launch in 2006 with a motion controller?|Wii|GameCube;Switch;DS
2|Which round discs did children stack and smash with a slammer?|Pogs|Top Trumps;Yo-yos;Marbles
2|Which annoying ringtone amphibian reached number one in 2005?|Crazy Frog|Kermit;Mr Toad;Froggy
2|Which internet company was known for sending out free CDs in the post?|AOL|Google;Amazon;eBay
3|What did London open on Greenwich peninsula for the year 2000?|The Millennium Dome|The London Eye;The Shard;The Gherkin
#TV shows
1|Which show has a big red buzzer and amateur acts?|Britain’s Got Talent|The Voice;Strictly Come Dancing;Pointless
1|What does Doctor Who travel in?|The TARDIS|The Enterprise;The Falcon;The DeLorean
1|What is the name of the yellow sponge under the sea?|SpongeBob SquarePants|Patrick;Squidward;Mr. Krabs
1|What colour is Peppa Pig’s dress?|Red|Blue;Yellow;Green
1|Where do contestants on The Great British Bake Off bake?|In a tent|In a castle;On a boat;In a studio kitchen
2|What does Lord Sugar say when someone leaves The Apprentice?|You’re fired!|You’re out!;Goodbye!;Pack your bags!
2|Who presented Planet Earth?|David Attenborough|Brian Cox;Chris Packham;Bear Grylls
2|What is the name of the pub in EastEnders?|The Queen Vic|The Rovers Return;The Woolpack;The Nag’s Head
2|What is the name of the pub in Coronation Street?|The Rovers Return|The Queen Vic;The Woolpack;The Dog and Duck
2|Which city is Peaky Blinders set in?|Birmingham|Manchester;Liverpool;London
2|What is the surname of the Simpsons’ neighbour Ned?|Flanders|Hibbert;Burns;Wiggum
2|What is Sherlock’s surname in the BBC series with Benedict Cumberbatch?|Holmes|Watson;Moriarty;Lestrade
2|Which series is about a throne made of swords?|Game of Thrones|Vikings;The Witcher;The Last Kingdom
2|Who hosted Who Wants to Be a Millionaire? in Britain from 1998?|Chris Tarrant|Noel Edmonds;Bruce Forsyth;Anne Robinson
2|Which two presenters host I’m a Celebrity… Get Me Out of Here!?|Ant and Dec|Mel and Sue;Richard and Judy;Dick and Dom
1|What do the coaches on The Voice turn round in?|A big red chair|A blue sofa;A green stool;A golden throne
2|Which cartoon family lives in Bedrock?|The Flintstones|The Jetsons;The Griffins;The Belchers
3|What was the first name of Inspector Morse?|Endeavour|Lewis;Reginald;Sherlock
3|Which American city is The Wire set in?|Baltimore|Boston;Detroit;Chicago
#Records
1|Which is the highest mountain in the world above sea level?|Mount Everest|K2;Kilimanjaro;Mont Blanc
1|Which is the fastest land animal?|The cheetah|The lion;The horse;The greyhound
2|Which is the tallest building in the world in 2025?|Burj Khalifa|Shanghai Tower;One World Trade Center;Taipei 101
2|Which is the largest hot desert in the world?|The Sahara|The Gobi;The Arabian Desert;The Kalahari
2|Which is the largest country in Africa by area?|Algeria|Sudan;Egypt;Nigeria
2|Who has won the most Olympic medals ever?|Michael Phelps|Usain Bolt;Larisa Latynina;Carl Lewis|28 medals
2|Which is the largest bird in the world?|The ostrich|The emu;The condor;The albatross
2|Which is the smallest bird in the world?|The bee hummingbird|The wren;The goldcrest;The sparrow
2|Which is the largest planet in the solar system?|Jupiter|Saturn;Neptune;Earth
2|Which country had the most people in 2025?|India|China;United States;Indonesia
2|Which British monarch has reigned the longest?|Elizabeth II|Victoria;George III;Henry VIII
2|Which is the best-selling video game ever, by copies sold?|Minecraft|Tetris;Wii Sports;Super Mario Bros.|Unless all versions of Tetris are counted together
2|What is the largest living structure on Earth?|The Great Barrier Reef|The Amazon;The Sahara;The Great Wall
2|Which is the slowest mammal?|The three-toed sloth|The koala;The hedgehog;The panda
3|Which is the highest waterfall in the world?|Angel Falls|Niagara Falls;Victoria Falls;Iguazu Falls|In Venezuela
3|Which is the driest desert outside the polar regions?|The Atacama|The Sahara;The Gobi;The Mojave
3|Which country is said to have the oldest national flag still in use?|Denmark|Japan;Greece;Brazil
#Money
1|How many pence are there in a pound?|100|50;10;12
1|What currency do they use in the USA?|The dollar|The pound;The euro;The peso
1|What do you call the money you earn at work?|Wages|Tax;Rent;Loan
2|Which bird is a national symbol on American coins and notes?|The bald eagle|The turkey;The owl;The dove
2|Who is on the American one-dollar note?|George Washington|Abraham Lincoln;Benjamin Franklin;Thomas Jefferson
2|What is it called when prices in general go up?|Inflation|Deflation;Interest;Dividend
2|What do you call the extra money you pay when you borrow?|Interest|Rent;Tips;Tax
2|How many old pence were there in a shilling?|Twelve|Ten;Twenty;Five
2|How many shillings were there in an old pound?|Twenty|Twelve;Ten;Sixteen
2|What are British banknotes made of today?|Polymer, a kind of plastic|Paper;Silk;Linen
2|Which street in New York is the symbol of finance?|Wall Street|Broadway;Fifth Avenue;Park Avenue
2|What does it mean to be “in the red”?|To owe the bank money|To be angry;To be rich;To save
2|What was the first well-known cryptocurrency called?|Bitcoin|Ethereum;Dogecoin;Litecoin
2|What is VAT?|A tax on goods and services|A type of loan;A bank card;A pension
2|What does a “bull market” mean?|Prices are rising|Prices are falling;The market is closed;Animals are for sale
2|What do you call the share of profit a company pays its owners?|A dividend|A bonus ball;A deposit;A refund
3|Which country was first to print paper money?|China|Italy;Sweden;England
3|In which year did Britain change to decimal money?|1971|1961;1981;1966
3|Which author is on the English ten-pound note from 2017?|Jane Austen|Charles Dickens;William Shakespeare;Agatha Christie
#Nature and weather
1|What do you call a storm with thunder and lightning?|A thunderstorm|A blizzard;A breeze;A drizzle
1|What do trees lose in autumn?|Their leaves|Their roots;Their bark;Their branches
1|What do plants need from the Sun?|Light|Sound;Salt;Wind
1|What falls as white flakes?|Snow|Hail;Fog;Dew
2|What do you call a scientist who forecasts the weather?|A meteorologist|A geologist;An astronomer;A biologist
2|What are the biggest, tallest clouds called, the ones that bring thunder?|Cumulonimbus|Cirrus;Stratus;Altocumulus
2|What is the process plants use to make food from light?|Photosynthesis|Digestion;Fermentation;Evaporation
2|What is molten rock called when it reaches the surface?|Lava|Magma;Granite;Ash
2|What scale describes how strong wind is?|The Beaufort scale|The Richter scale;The Kelvin scale;The Scoville scale
2|What is the calm centre of a hurricane called?|The eye|The nose;The heart;The hole
2|Which gas do trees take in from the air?|Carbon dioxide|Helium;Hydrogen;Neon
2|How do you tell the age of a felled tree?|Count the rings|Measure the height;Count the leaves;Weigh the bark
2|What tree does an acorn come from?|The oak|The ash;The beech;The elm
2|What tree does a conker come from?|The horse chestnut|The oak;The sycamore;The birch
2|What order do the colours of the rainbow start in, from the outside?|Red, orange, yellow|Blue, green, yellow;Yellow, red, green;Violet, blue, red
2|What causes the tides?|The pull of the Moon and the Sun|The wind;Underwater volcanoes;Whales
2|What do stalactites do?|Hang from the ceiling of a cave|Grow up from the floor;Float in the sea;Fall from clouds
3|What is the lowest layer of the atmosphere called?|The troposphere|The stratosphere;The ozone layer;The mesosphere
3|Which kind of rock is chalk?|Sedimentary|Volcanic;Metamorphic;Precious
#Childhood
1|What game do you play with a rope and two people turning it?|Skipping|Hopscotch;Tag;Leapfrog
1|What is the game called where one person counts while the others hide?|Hide-and-seek|Musical chairs;Simon says;Stuck in the mud
1|What do children put under the pillow for the tooth fairy?|A tooth|A coin;A letter;A sock
1|What happens to Humpty Dumpty?|He falls off a wall|He eats a pie;He loses his sheep;He climbs a hill
1|What did Little Bo-Peep lose?|Her sheep|Her shoes;Her mittens;Her way
1|What did Jack and Jill go up the hill to fetch?|A pail of water|A loaf of bread;A sheep;A crown
1|What do you do when the music stops in musical chairs?|Sit down|Freeze;Jump;Clap
1|Which bear wears a red T-shirt and loves honey?|Winnie-the-Pooh|Paddington;Rupert;Baloo
1|What does Paddington love to eat?|Marmalade sandwiches|Honey;Porridge;Fish
1|Which train engine is blue with the number 1?|Thomas the Tank Engine|Percy;Gordon;The Hogwarts Express
1|What do you draw squares on the ground for?|Hopscotch|Tag;Marbles;Conkers
1|What can Bob the Builder do?|Fix it|Bake it;Fly it;Drive it
1|What is the first line of the alphabet song?|A B C D E F G|A E I O U;Do re mi;One two three
2|What does the Very Hungry Caterpillar eat on Monday?|One apple|Two pears;Three plums;A slice of cake
2|What colour are the Gruffalo’s prickles?|Purple|Green;Orange;Yellow
2|What is the dog in the Famous Five books called?|Timmy|Toby;Scamper;Rex
2|What do Pingu and his family live in?|An igloo|A tent;A cave;A castle
2|What was the name of the big red dog in the books?|Clifford|Spot;Fluffy;Rusty
2|What is the name of Postman Pat’s cat?|Jess|Tom;Felix;Garfield
2|Which toy has a face you can change and is a vegetable?|Mr. Potato Head|Mr. Carrot;Mr. Bean;Mr. Tickle
#At home
1|What do you use to take the wrinkles out of a shirt?|An iron|A toaster;A kettle;A mop
1|Where do you keep milk cold?|In the fridge|In the oven;In the wardrobe;In the bathroom
1|What do you use to boil water for tea?|A kettle|A blender;A toaster;A sieve
1|Which room do you usually sleep in?|The bedroom|The kitchen;The hall;The garage
1|What do you clean a carpet with?|A vacuum cleaner|A dishwasher;A tumble dryer;A rake
2|Which household mixture should you never make because it gives off poison gas?|Bleach and an acid cleaner|Vinegar and water;Salt and sugar;Soap and water
2|What shape is the symbol for the wash on a clothes label?|A tub of water|A triangle;A square;A star
2|What do you use a spirit level for?|Checking that something is straight|Measuring heat;Finding pipes;Cutting glass
2|What removes limescale from a kettle well?|Vinegar|Milk;Oil;Butter
2|What do you call the tool for turning a hexagonal IKEA screw?|An Allen key|A hammer;A chisel;A crowbar
2|What does a smoke alarm need testing for, about once a month?|That the battery and sound work|That it’s warm;That it’s clean;That it’s straight
2|What do you do if a chip pan catches fire?|Put a lid on it and turn off the heat|Throw water on it;Carry it outside;Fan it|Water makes burning oil explode
2|What is grout?|The filling between tiles|A type of paint;A garden tool;A curtain rail
2|What does a tog rating tell you?|How warm a duvet is|How soft a towel is;How bright a lamp is;How sharp a knife is
2|Where should you store raw meat in the fridge?|At the bottom|At the top;In the door;It makes no difference
2|How do you stop an onion from making you cry as much?|Chill it first and use a sharp knife|Sing;Cut it in the sun;Peel it with a spoon
2|What do you use to unblock a sink with suction?|A plunger|A ladle;A spanner;A squeegee
3|What is the fabric with a zigzag pattern called?|Herringbone|Corduroy;Paisley;Gingham
#Science
1|At what temperature does water boil at sea level?|100 °C|50 °C;80 °C;200 °C
1|What is H₂O?|Water|Salt;Oxygen;Sugar
1|What force pulls things to the ground?|Gravity|Friction;Magnetism;Wind
2|What are the three common states of matter?|Solid, liquid and gas|Hot, warm and cold;Wood, metal and glass;Light, sound and heat
2|Which gas do we need to breathe?|Oxygen|Nitrogen;Helium;Carbon monoxide
2|What is the most common gas in the air?|Nitrogen|Oxygen;Carbon dioxide;Argon
2|What is the centre of an atom called?|The nucleus|The electron;The shell;The core cell
2|Which particle has a negative charge?|The electron|The proton;The neutron;The nucleus
2|What is a substance with a pH below 7?|Acidic|Alkaline;Neutral;Metallic
2|Which metal is liquid at room temperature?|Mercury|Lead;Tin;Silver
2|What did Isaac Newton supposedly see fall?|An apple|A feather;A stone;A cannonball
2|What is the hardest natural material?|Diamond|Granite;Quartz;Iron
2|Which travels faster, light or sound?|Light|Sound;They’re the same;It depends on the wind
2|What is rust?|Iron that has reacted with oxygen|A kind of paint;A mould;Melted copper
2|What is the study of heredity called?|Genetics|Geology;Genealogy;Gerontology
3|What is the lightest element?|Hydrogen|Helium;Oxygen;Lithium
3|Who set up the first widely used periodic table?|Dmitri Mendeleev|Marie Curie;Niels Bohr;John Dalton
3|What is the energy of something moving called?|Kinetic energy|Potential energy;Static energy;Dark energy
3|What is absolute zero, roughly?|−273 °C|−100 °C;0 °C;−459 °C
4|Which particle was found at CERN in 2012?|The Higgs boson|The neutrino;The quark;The photon
#Games
1|How many players can play an ordinary game of chess?|Two|Three;Four;Six
1|What do you shout when you have one card left?|Uno|Snap;Bingo;Jenga
1|What must you do when you land on a snake in Snakes and Ladders?|Slide down|Climb up;Miss a turn;Start again
1|What colour is Pac-Man?|Yellow|Red;Blue;Green
2|Who is the murder victim in the British version of Cluedo?|Dr Black|Colonel Mustard;Professor Plum;Reverend Green|In America it’s Mr. Boddy
2|Which chess piece moves in an L shape?|The knight|The bishop;The rook;The queen
2|Which chess piece can only move diagonally?|The bishop|The rook;The knight;The king
2|What is the most expensive property on the London Monopoly board?|Mayfair|Park Lane;Oxford Street;Bond Street
2|What do you get when you pass Go in classic London Monopoly?|£200|£100;£50;£500
2|How many letters does each player have on their rack in Scrabble?|Seven|Six;Eight;Ten
2|Which letters are worth ten points in Scrabble?|Q and Z|J and X;K and V;W and Y
2|What is the best hand in poker?|A royal flush|Four of a kind;A full house;A straight
2|In which card game do you try to get as close to 21 as possible?|Blackjack|Bridge;Whist;Rummy
2|What do you collect and trade in Catan?|Resources like wood, brick and sheep|Coins and jewels;Trains;Only animals
2|Which Nintendo character is Mario’s brother?|Luigi|Wario;Toad;Yoshi
2|What do you catch Pokémon with?|A Poké Ball|A net;A rod;A trap
2|How many dice do you use in Yahtzee?|Five|Two;Three;Six
2|Which game has a wooden tower you take blocks from?|Jenga|Kerplunk;Buckaroo;Mousetrap
3|What are the four suits in a tarot deck’s minor arcana?|Cups, swords, wands and pentacles|Hearts, clubs, spades and diamonds;Fire, water, earth and air;Sun, moon, star and tower
3|Which year was the Nintendo Switch launched?|2017|2015;2013;2020
`, `
#Christmas
1|What colour is Father Christmas’s suit?|Red and white|Green and gold;Blue and white;Black and red
1|What do people hang up for Father Christmas to fill?|Stockings|Hats;Gloves;Curtains
1|What does Rudolph have that the others don’t?|A red nose|Blue eyes;Gold antlers;A long tail
1|What do you kiss under at Christmas?|Mistletoe|Holly;Ivy;The tree
1|What do many people leave out for the reindeer?|A carrot|A sandwich;An apple pie;A fish
1|What do you pull at the Christmas table that goes bang?|A cracker|A string light;A bauble;A drum
1|What is usually inside a British Christmas cracker?|A paper crown and a joke|A mince pie;A candle;A sixpence
1|Who tries to steal Christmas in Dr. Seuss’s book?|The Grinch|Scrooge;Jack Frost;The Snow Queen
1|How many days of Christmas are there in the song?|Twelve|Ten;Seven;24
1|What did my true love give me on the first day of Christmas?|A partridge in a pear tree|Two turtle doves;Five gold rings;A drummer
1|What is Frosty?|A snowman|A reindeer;An elf;A polar bear
1|What is the day after Christmas Day called in Britain?|Boxing Day|Twelfth Night;Pancake Day;Mothering Sunday
1|Which character says “Bah! Humbug!”?|Ebenezer Scrooge|The Grinch;Bob Cratchit;Jack Skellington
2|Which three gifts did the wise men bring?|Gold, frankincense and myrrh|Gold, silver and bronze;Wine, bread and oil;Silk, spices and gold
2|How many ghosts visit Scrooge, counting Marley?|Four|Three;Two;Five
2|Which country gives London a Christmas tree for Trafalgar Square every year?|Norway|Sweden;Germany;Canada|As thanks for help during the Second World War
1|Which Mariah Carey song returns to the charts every Christmas?|All I Want for Christmas Is You|Last Christmas;Santa Baby;Driving Home for Christmas
2|Who sang Last Christmas in 1984?|Wham!|Slade;Wizzard;Duran Duran
2|Which band shouts “It’s Christmas!”?|Slade|Queen;The Pogues;Mud
2|Which film has a cop called John McClane at a Christmas party?|Die Hard|Lethal Weapon;Gremlins;Love Actually
2|What is traditionally hidden in a Christmas pudding?|A coin|A ring box;An almond only;A bean
2|What is the name of the boy left at home in Home Alone?|Kevin|Buzz;Harry;Marv
2|Which date do decorations traditionally come down, on Twelfth Night?|5 or 6 January|31 December;1 February;27 December
2|What meat is most often eaten for Christmas dinner in Britain?|Turkey|Goose;Beef;Lamb
2|What is the Christmas flower with red leaves called?|A poinsettia|A tulip;A rose;An orchid
2|What do Germans call their Christmas bread with fruit?|Stollen|Pretzel;Strudel;Pumpernickel
3|Which leader is often blamed for banning Christmas in England in the 1640s, though it was really Parliament?|Oliver Cromwell|Henry VIII;Queen Victoria;Charles II
#Numbers and measures
1|How many is a dozen?|Twelve|Ten;Twenty;Six
1|How many centimetres are there in a metre?|100|10;1,000;50
1|How many sides does a hexagon have?|Six|Five;Seven;Eight
1|How many minutes are there in two hours?|120|100;60;200
2|How many sides does an octagon have?|Eight|Six;Seven;Ten
2|How many inches are there in a foot?|Twelve|Ten;Eight;Sixteen
2|How many feet are there in a yard?|Three|Two;Four;Six
2|How many pints are there in a gallon?|Eight|Four;Six;Ten
2|How many zeros are there in a million?|Six|Five;Seven;Nine
2|How many years are there in a millennium?|1,000|100;10,000;500
2|What does the Roman numeral L stand for?|50|100;500;10
2|How many is a baker’s dozen?|13|12;14;11
2|What do you call half of a circle’s diameter?|The radius|The circumference;The chord;The arc
2|What is the value of pi to two decimals?|3.14|3.41;2.72;1.62
2|How many ounces are there in a pound?|16|12;14;10
2|How many kilometres is a mile, roughly?|1.6|1.2;2.0;0.8
2|What do you use a decibel to measure?|Loudness|Weight;Heat;Light
3|How long is a furlong, once used for horse races?|220 yards|100 yards;440 yards;1 mile
3|How long is a “hand”, used for measuring horses?|Four inches|Six inches;Ten inches;Two inches
#Cars
1|What do you fill an ordinary petrol car with?|Petrol|Water;Oil only;Gas for cooking
1|How many wheels does an ordinary car have on the road?|Four|Three;Five;Six
1|Which pedal makes the car stop?|The brake|The clutch;The accelerator;The horn
2|What does ABS stop from happening when you brake hard?|The wheels locking|The lights going out;The engine stalling;The doors opening
2|Which German state is BMW’s home city of Munich in?|Bavaria|Saxony;Hesse;Lower Saxony
2|What is the name of the flying lady on a Rolls-Royce?|The Spirit of Ecstasy|The Silver Angel;The Winged Victory;The Phantom
2|What animal is on the Ferrari logo?|A horse|A bull;A lion;A jaguar
2|What animal is on the Lamborghini logo?|A bull|A horse;A snake;A ram
2|Which side of the road do they drive on in Japan?|The left|The right;Both;The middle
2|Which car was “Herbie”?|A Volkswagen Beetle|A Mini;A Fiat 500;A Citroën 2CV
2|Which car did Mr. Bean drive?|A Mini|A Beetle;A Reliant Robin;A Fiat Panda
2|What does a car’s catalytic converter clean?|The exhaust|The air inside;The oil;The windscreen
2|What does a hybrid car use?|Petrol or diesel and electricity|Only electricity;Steam;Hydrogen only
2|Which car did James Bond drive in Goldfinger?|Aston Martin DB5|Lotus Esprit;Jaguar E-Type;BMW Z3
2|What does the dipstick show?|How much oil there is|How warm it is;How much petrol there is;The speed
2|What do L-plates mean in Britain?|A learner is driving|A left-hand drive car;A long vehicle;A lorry
2|What kind of three-wheeled van do the Trotters drive in Only Fools and Horses?|A Reliant Regal|A Morris Minor;A Ford Transit;A Bond Bug
3|Which company built the first mass-produced car on a moving assembly line?|Ford|General Motors;Benz;Renault
#Football
1|How long is a normal football match?|90 minutes|60 minutes;80 minutes;100 minutes
1|What colour card means you’re sent off?|Red|Yellow;Blue;Green
1|How many goals make a hat-trick?|Three|Two;Four;Five
1|Which player may use their hands?|The goalkeeper|The captain;The striker;The referee
2|Which country has won the most men’s World Cups?|Brazil|Germany;Italy;Argentina|Five by 2022
2|Which country won the women’s World Cup in 2023?|Spain|England;United States;Sweden
2|Which country won the women’s Euros in 2022?|England|Germany;France;Spain
2|Who scored the “Hand of God” goal?|Diego Maradona|Pelé;Thierry Henry;Johan Cruyff
2|Which club has won the Champions League the most times?|Real Madrid|AC Milan;Liverpool;Bayern Munich
2|Who won the Premier League as 5,000–1 outsiders in 2016?|Leicester City|Burnley;Watford;Southampton
2|What does VAR stand for?|Video assistant referee|Visual attack replay;Video action review;Virtual area radar
2|Which player has won the most Ballon d’Or awards?|Lionel Messi|Cristiano Ronaldo;Michel Platini;Johan Cruyff|Eight by 2023
2|What is it called when the ball goes between a player’s legs?|A nutmeg|A chip;A rabona;A dummy
2|What do football fans call the annual knockout cup in England that began in 1871?|The FA Cup|The League Cup;The Community Shield;The Super Cup
2|Which national team is called the Three Lions?|England|Scotland;Netherlands;Cameroon
2|Which national team is called Les Bleus?|France|Belgium;Italy;Switzerland
3|Who scored a hat-trick in the 1966 World Cup final?|Geoff Hurst|Bobby Charlton;Bobby Moore;Jimmy Greaves
3|Which country hosted the first World Cup in 1930?|Uruguay|Brazil;Italy;France
3|Which was the first British club to win the European Cup?|Celtic|Manchester United;Liverpool;Aston Villa|In 1967
#Slang
1|What does “ta” mean in Britain?|Thanks|Goodbye;Hello;Sorry
1|What does it mean if something is “lit”?|It’s great fun|It’s on fire;It’s boring;It’s broken
1|What is a “selfie”?|A picture you take of yourself|A solo dance;A mirror;A small shelf
2|What does it mean to “ghost” someone?|To stop replying without a word|To scare them;To follow them;To copy them
2|What does “spill the tea” mean?|To share the gossip|To make a mess;To apologise;To invite guests
2|What does “no cap” mean?|No lie|No hat;No money;No problem
2|What does “the GOAT” mean?|The greatest of all time|The most stubborn;The oldest;The loser
2|What does “bants” mean?|Friendly teasing|Dancing;Money;Bad weather
2|What does “rizz” mean?|Charm when flirting|Anger;Money;Rubbish
2|What do Scots mean by “wee”?|Small|Funny;Old;Wet
2|What do Scots mean by a “bairn”?|A child|A barn;A dog;A drink
2|What does an Irish person mean by “craic”?|Fun and good company|A broken window;A loud noise;A cold
2|What do people in Yorkshire often mean by “nowt”?|Nothing|Now;Night;Nice
2|What does “donkey’s years” mean?|A very long time|A short while;A bad year;Childhood
2|What does “taking the mickey” mean?|Making fun of someone|Stealing a mouse;Going to Disneyland;Being late
2|What does “Bob’s your uncle” mean?|And there you have it|Your family is big;You’re in trouble;Nobody knows
2|What does “spend a penny” politely mean?|Go to the toilet|Buy sweets;Tip the waiter;Make a wish
#Fairy tales
1|What does Cinderella’s carriage turn back into?|A pumpkin|An apple;A mouse;A shoe
1|What does the wolf say to the three little pigs he will do?|Huff and puff|Knock and run;Sing and dance;Cook and eat
1|What did the queen’s mirror hang on?|The wall|The door;A tree;The ceiling
1|What does the princess kiss to get a prince?|A frog|A fish;A swan;A mouse
1|What did Jack swap his cow for?|Magic beans|A golden goose;A harp;A bag of gold
1|What does Sleeping Beauty prick her finger on?|A spindle|A rose;A knife;A needle in a haystack
1|What were the houses of the three little pigs made of?|Straw, sticks and bricks|Wood, stone and ice;Paper, clay and glass;Mud, hay and gold
1|What do Hansel and Gretel drop first, before the breadcrumbs?|Pebbles|Seeds;Buttons;Sweets
1|What does Pinocchio’s nose do when he lies?|Grows|Turns red;Falls off;Whistles
2|Which brothers collected German fairy tales?|The Brothers Grimm|The Brothers Wright;The Brothers Karamazov;The Marx Brothers
2|Who wrote The Ugly Duckling and The Little Mermaid?|Hans Christian Andersen|The Brothers Grimm;Charles Perrault;Aesop
2|Whose bed was just right for Goldilocks?|Baby Bear’s|Mummy Bear’s;Daddy Bear’s;Grandma’s
2|What does the giant say in Jack and the Beanstalk?|Fee-fi-fo-fum|Abracadabra;Open sesame;Ho ho ho
2|What are the magic words that open the cave for Ali Baba?|Open sesame|Abracadabra;Fee-fi-fo-fum;Hocus pocus
2|Who tells the stories in One Thousand and One Nights?|Scheherazade|Aladdin;Sinbad;Jasmine
2|Who won the race between the hare and the tortoise?|The tortoise|The hare;Neither;The fox
2|What did the boy cry in Aesop’s fable?|Wolf|Fire;Bear;Help
2|What did the goose lay in Aesop’s fable?|Golden eggs|Silver eggs;Chocolate eggs;Dragon eggs
2|What is the name of the Snow Queen’s victim, Gerda’s friend?|Kai|Hans;Peter;Jack
2|What did the Pied Piper lead out of town when he wasn’t paid?|The children|The rats;The mayor;The horses
#Past its sell-by date
1|What was a mixtape?|A cassette with songs you chose|A baking tape;A film in two languages;A kind of plaster
1|What did you put a coin in to ring someone in the street?|A phone box|A postbox;A parking meter;A jukebox
1|What black disc plays music with a needle?|A vinyl record|A CD;A DVD;A frisbee
2|What was a blockbuster video shop for?|Renting films|Developing photos;Buying TVs;Playing games online
2|What sound did you hear when you connected to the internet in the 1990s?|Beeps and screeches from a modem|A trumpet;Birdsong;Complete silence
2|What did a chimney sweep’s job often give Victorian children?|Dirty and dangerous work|A free education;A hat with feathers;A day at the seaside
2|What did the milkman deliver to the door?|Milk in glass bottles|Newspapers;Coal;Bread only
2|What did a lamplighter do?|Lit the street lamps|Sold candles;Made lampshades;Guarded lighthouses
2|What was a “party line” on an old telephone?|A line shared by several homes|A line for booking parties;A free line;A line for music
2|What was a Filofax?|A personal organiser made of paper|A fax machine;A type of car;A computer game
2|What was a View-Master?|A viewer for 3D picture discs|A TV remote;A pair of binoculars;A telescope
2|What was a dance card used for?|Writing down whom you’d dance with|Paying for lessons;Scoring dancers;Getting into clubs
2|What did a town crier do?|Shouted out the news|Cried at funerals;Sold onions;Rang the fire bell
2|What was the MiniDisc?|A small disc for music from Sony|A tiny pizza;A phone;A hearing aid
2|What was Teletext?|Pages of text on the TV|A way to send telegrams;A text message;A newspaper
2|What did a telegram often end sentences with?|STOP|END;OVER;DOT
2|What did the speaking clock tell you by phone?|The exact time|The weather;The news;Your bill
2|What was a hansom cab pulled by?|A horse|A steam engine;A bicycle;Two men
#Inventions
1|What did the Wright brothers invent?|A powered aeroplane that worked|The car;The bicycle;The telephone
1|What did Alexander Graham Bell patent in 1876?|The telephone|The radio;The light bulb;The camera
2|Who invented the bagless vacuum cleaner with cyclone technology?|James Dyson|Clive Sinclair;Trevor Baylis;Alan Sugar
2|What did Trevor Baylis invent?|The wind-up radio|The hovercraft;Cat’s eyes in the road;The jet engine
2|What did John Logie Baird show in London in 1926?|The television|The radio;The telephone;The computer
2|What did Alfred Nobel invent?|Dynamite|The safety match;Gunpowder;The rifle
2|What did Louis Braille invent?|Raised writing for blind people|Sign language;Morse code;Shorthand
2|What did George Stephenson build?|Steam locomotives|Aeroplanes;Bridges in glass;Submarines
2|What did Percy Shaw invent in the 1930s to make roads safer at night?|Cat’s eyes|Headlights;Traffic lights;Road signs
2|What did Levi Strauss help make popular?|Jeans|Trainers;T-shirts;Zips
2|What did the Montgolfier brothers send into the sky in 1783?|A hot-air balloon|A kite;A rocket;A glider
2|What did Karl Benz build in 1885 and 1886?|A petrol car|A steam train;A bicycle;A radio
2|What is Guglielmo Marconi known for?|Radio signals|Batteries;Telescopes;Pasta machines
2|What was the first practical use of the microwave oven inspired by?|Radar|Television;X-rays;The sun
2|What did Frank Whittle help invent?|The jet engine|The helicopter;The propeller;The parachute
2|What did Earl Tupper invent?|Tupperware|Cling film;Teflon;The lunch box
2|What did Christopher Cockerell invent?|The hovercraft|The submarine;The hydrofoil;The jet ski
2|What everyday thing did László Bíró give his name to?|The ballpoint pen|The pencil;The stapler;The zip
3|Who designed the Analytical Engine, a mechanical computer, in the 1800s?|Charles Babbage|Alan Turing;Thomas Edison;Michael Faraday
#Art
1|What do you mix paint on?|A palette|An easel;A canvas;A frame
1|What do you call the stand a painting rests on?|An easel|A palette;A plinth;A tripod foot
1|Which colours do you mix to get green?|Blue and yellow|Red and blue;Red and yellow;Black and white
1|Which artist cut off part of his ear?|Vincent van Gogh|Claude Monet;Pablo Picasso;Salvador Dalí
2|In which museum does the Mona Lisa hang?|The Louvre|The Prado;The Uffizi;The British Museum
2|What is a picture of the artist, by the artist, called?|A self-portrait|A still life;A fresco;A landscape
2|What is a painting of fruit and objects called?|A still life|A portrait;A mural;An abstract
2|Which art movement is Claude Monet linked with?|Impressionism|Cubism;Surrealism;Pop art
2|Which art movement is Picasso linked with?|Cubism|Impressionism;Baroque;Romanticism
2|Which art movement is Andy Warhol linked with?|Pop art|Surrealism;Gothic;Impressionism
2|Which secret street artist comes from Bristol, people believe?|Banksy|Basquiat;Keith Haring;Invader
2|Which Mexican painter is known for self-portraits with joined eyebrows?|Frida Kahlo|Tamara de Lempicka;Georgia O’Keeffe;Yayoi Kusama
2|What is the Japanese art of folding paper called?|Origami|Ikebana;Manga;Haiku
2|Who painted the ceiling of the Sistine Chapel?|Michelangelo|Raphael;Leonardo da Vinci;Caravaggio
2|What is a picture made of small pieces of coloured stone or glass?|A mosaic|A collage;A fresco;An etching
2|What happened to Banksy’s Girl with Balloon after it was sold in 2018?|It shredded itself|It was stolen;It caught fire;It was sent back
3|What is painting on wet plaster called?|Fresco|Batik;Gouache;Relief
3|Which prize is given to visual artists in Britain?|The Turner Prize|The Booker Prize;The Brit Award;The Mercury Prize
`, `
#Superheroes
1|What city does Batman protect?|Gotham City|Metropolis;New York;Star City
1|What is the only thing that really harms Superman?|Kryptonite|Silver;Water;Garlic
1|What bit Peter Parker?|A spider|A snake;A bat;A dog
1|What colour is the Hulk?|Green|Red;Blue;Grey and pink
1|What does Thor carry?|A hammer|A sword;A bow;A shield
1|What does Captain America carry?|A shield|A hammer;A whip;An axe
1|What is the name of Batman’s butler?|Alfred|Jarvis;Hudson;Robin
2|What is Wonder Woman’s lasso for?|Making people tell the truth|Flying;Making people sleep;Healing wounds
2|Which country does Black Panther rule?|Wakanda|Zamunda;Genosha;Latveria
2|Which metal is Captain America’s shield made of?|Vibranium|Adamantium;Titanium;Mithril
2|Which metal covers Wolverine’s bones?|Adamantium|Vibranium;Steel;Gold
2|Which planet does Superman come from?|Krypton|Asgard;Mars;Titan
2|How many Infinity Stones does Thanos collect?|Six|Five;Seven;Three
2|Which paper does Clark Kent work for?|The Daily Planet|The Daily Bugle;The Gotham Gazette;The Times
2|Who played the Joker in The Dark Knight?|Heath Ledger|Jack Nicholson;Joaquin Phoenix;Jared Leto
2|Who created Spider-Man with Steve Ditko?|Stan Lee|Bob Kane;Jack Kirby;Alan Moore
2|What is the raccoon in Guardians of the Galaxy called?|Rocket|Groot;Drax;Bandit
2|What is the only thing Groot says?|I am Groot|Hello;We are one;Tree
2|What are the four Teenage Mutant Ninja Turtles named after?|Renaissance artists|Greek gods;Composers;Planets
#Places and landmarks
1|What is the clock tower beside the British Parliament often called?|Big Ben|The Shard;Nelson’s Column;Marble Arch
1|Which country is the Eiffel Tower in?|France|Italy;Spain;Belgium
2|Which London landmark was built for the Great Exhibition and burned down in 1936?|The Crystal Palace|The Globe;The Royal Albert Hall;Tower Bridge
2|Who stands on top of the column in Trafalgar Square?|Admiral Nelson|The Duke of Wellington;Queen Victoria;King George IV
2|What is the name of the large rock in the middle of Australia?|Uluru|Table Mountain;Sugarloaf;Half Dome
2|Which of these presidents is not carved into Mount Rushmore?|John F. Kennedy|George Washington;Thomas Jefferson;Abraham Lincoln|The fourth is Theodore Roosevelt
2|What is the London home of the monarch called?|Buckingham Palace|Windsor Castle;Balmoral;Hampton Court
2|What is the address of the British Prime Minister?|10 Downing Street|11 Baker Street;1 Whitehall;221B Baker Street
2|Which square in New York is famous for its New Year’s Eve ball?|Times Square|Union Square;Red Square;Trafalgar Square
2|Which prison island lies in San Francisco Bay?|Alcatraz|Robben Island;Rikers Island;Ellis Island
2|In which park in the USA is Old Faithful?|Yellowstone|Yosemite;Grand Canyon;Zion
2|Why does the Tower of Pisa lean?|The ground is soft|An earthquake in 1990;It was built that way;The wind
2|What is the tomb in Agra, built for a beloved wife?|The Taj Mahal|The Red Fort;The Lotus Temple;The Golden Temple
3|Which architect designed the Sagrada Família?|Antoni Gaudí|Le Corbusier;Frank Gehry;Santiago Calatrava
3|Which British engineer designed the Clifton Suspension Bridge?|Isambard Kingdom Brunel|Thomas Telford;Christopher Wren;Robert Stephenson|It was finished after his death
3|Who designed St Paul’s Cathedral in London?|Christopher Wren|Inigo Jones;John Nash;Norman Foster
#Books
1|Who lives at 221B Baker Street?|Sherlock Holmes|Hercule Poirot;Miss Marple;Dr Jekyll
1|What is the name of the lion in the Narnia books?|Aslan|Simba;Mufasa;Leo
2|What is the name of Sherlock Holmes’s friend?|Dr Watson|Inspector Lestrade;Moriarty;Mycroft
2|Which Agatha Christie detective is from Belgium?|Hercule Poirot|Miss Marple;Tommy Beresford;Inspector Japp
2|What is the name of the girl who can move things with her mind in a Roald Dahl book?|Matilda|Sophie;Veruca;Lavender
2|Who is the villain in Oliver Twist who leads the child thieves?|Fagin|Scrooge;Uriah Heep;Mr Bumble
2|What does Oliver Twist ask for?|More|Money;Help;Bread and butter
2|What are Romeo’s and Juliet’s family names?|Montague and Capulet|Lancaster and York;Dashwood and Bennet;Macbeth and Macduff
2|Which play has the line “To be, or not to be”?|Hamlet|Macbeth;Othello;King Lear
2|What animal is Moby-Dick?|A whale|A shark;A giant squid;A horse
2|What are the names of the four sisters in Little Women?|Meg, Jo, Beth and Amy|Jane, Lizzie, Mary and Kitty;Anne, Emily, Sue and Kate;Susan, Lucy, Jill and Polly
2|Who is Elizabeth Bennet’s proud suitor?|Mr Darcy|Mr Rochester;Heathcliff;Mr Knightley
2|What is the answer to life, the universe and everything in The Hitchhiker’s Guide?|42|7;13;101
2|In which book is there a pig called Napoleon?|Animal Farm|Charlotte’s Web;Winnie-the-Pooh;The Hobbit
3|What did George Orwell’s real name start with?|Eric|George;Edward;Ernest|Eric Arthur Blair
3|Which prize for fiction was first awarded in Britain in 1969?|The Booker Prize|The Pulitzer Prize;The Costa Award;The Nobel Prize
#Brands
1|Which company makes the Galaxy phones?|Samsung|Apple;Sony;Nokia
1|Which company makes the PlayStation?|Sony|Nintendo;Microsoft;Sega
1|Which company makes the Xbox?|Microsoft|Sony;Nintendo;Apple
1|What does IKEA sell most of all?|Furniture|Clothes;Cars;Phones
2|Which brand made the vacuum cleaner that gave its name to vacuuming in Britain?|Hoover|Dyson;Electrolux;Henry
2|Which company owns Instagram and WhatsApp?|Meta|Google;Apple;Microsoft
2|Which company owns YouTube?|Google|Meta;Amazon;Netflix
2|Which drink has a secret recipe kept in a vault in Atlanta?|Coca-Cola|Pepsi;Dr Pepper;Irn-Bru
2|Which orange drink is a favourite in Scotland?|Irn-Bru|Tango;Fanta;Lucozade
2|Which spread divides people into lovers and haters?|Marmite|Nutella;Bovril;Lemon curd
2|What animal appears on the Lacoste shirt?|A crocodile|A horse;A penguin;A deer
2|What did Netflix start out sending by post?|DVDs|Books;Games;Popcorn
2|Which brand’s trainers are called Air Jordan?|Nike|Adidas;Puma;Reebok
2|What does Rolls-Royce make besides being a name for luxury cars?|Aircraft engines|Watches;Pianos;Bicycles
2|Which shop started as a stall by Michael Marks in Leeds?|Marks & Spencer|Tesco;Boots;Next
#Celebrities
1|What is the first name of the singer Swift?|Taylor|Tara;Tori;Tina
1|Who is married to David Beckham?|Victoria|Cheryl;Coleen;Geri
2|Which celebrity chef is known for swearing at people in kitchens?|Gordon Ramsay|Jamie Oliver;Nigella Lawson;Heston Blumenthal
2|Which boy band was Harry Styles in?|One Direction|Take That;Westlife;The Wanted
2|Which actor owns part of Wrexham football club with Rob McElhenney?|Ryan Reynolds|Hugh Jackman;Tom Hardy;Idris Elba
2|Which singer is the daughter of Tina Knowles and has a sister called Solange?|Beyoncé|Rihanna;Alicia Keys;Janet Jackson
2|What is Kim Kardashian’s oldest sister called?|Kourtney|Khloé;Kendall;Kylie
2|Which naturalist narrates Blue Planet?|David Attenborough|Steve Irwin;Bill Oddie;Ray Mears
2|Which magician spent 44 days in a glass box by the Thames?|David Blaine|Derren Brown;Dynamo;David Copperfield
2|Who is known as “The Rock”?|Dwayne Johnson|John Cena;Vin Diesel;Jason Statham
2|Which British actor plays Luther?|Idris Elba|Daniel Kaluuya;David Oyelowo;John Boyega
2|Who wrote the memoir Spare?|Prince Harry|Prince Andrew;King Charles;Boris Johnson
2|Which tennis player from Dunblane has won Wimbledon twice?|Andy Murray|Tim Henman;Greg Rusedski;Cameron Norrie
2|Who founded the clothing and beauty brand Fenty?|Rihanna|Kylie Jenner;Selena Gomez;Beyoncé
#Countries and capitals
1|What is the capital of England?|London|Manchester;York;Birmingham
1|What is the capital of Scotland?|Edinburgh|Glasgow;Aberdeen;Dundee
1|What is the capital of Wales?|Cardiff|Swansea;Newport;Bangor
2|What is the capital of Northern Ireland?|Belfast|Derry;Lisburn;Dublin
2|Which city is the capital of Australia?|Canberra|Sydney;Melbourne;Perth
2|Which city is the capital of Turkey?|Ankara|Istanbul;Izmir;Antalya
3|South Africa has three capitals. Which city is not one of them?|Johannesburg|Pretoria;Cape Town;Bloemfontein
#Flags
1|What is the flag of the United Kingdom often called?|The Union Jack|The Saltire;The Red Dragon;The Three Lions
1|What is on the flag of Wales?|A red dragon|A leek;A lion;A daffodil
1|What leaf is on Canada’s flag?|A maple leaf|An oak leaf;A clover;A fern
2|What colours are on the French flag?|Blue, white and red|Green, white and red;Black, red and yellow;Red, white and yellow
2|How many stars are there on the flag of the USA?|50|13;48;52
2|How many stripes are there on the flag of the USA?|13|50;11;15
2|How many stars are there on the EU flag?|Twelve|27;Fifteen;Ten
3|Which country has the only national flag that isn’t four-sided?|Nepal|Switzerland;Bhutan;Qatar
3|Which two colours are on Scotland’s flag?|Blue and white|Red and white;Blue and yellow;Green and white
#Myths and legends
1|What does a unicorn have on its forehead?|A horn|A star;A crown;A third eye
1|Who took the sword Excalibur from the stone, in many versions of the tale?|King Arthur|Robin Hood;Lancelot;Merlin|In others, the sword in the stone and Excalibur are two swords
1|Who stole from the rich and gave to the poor?|Robin Hood|King Arthur;Dick Turpin;Guy Fawkes
2|Which forest did Robin Hood live in?|Sherwood Forest|The New Forest;Epping Forest;The Forest of Dean
2|What did Medusa have instead of hair?|Snakes|Flames;Feathers;Seaweed
2|What happened to people who looked at Medusa?|They turned to stone|They fell asleep;They went mad;They turned into pigs
2|What half-man, half-bull lived in the labyrinth?|The Minotaur|The Centaur;The Cyclops;The Satyr
2|How many eyes does a Cyclops have?|One|Two;Three;A hundred
2|Which wooden animal did the Greeks use to get into Troy?|A horse|A bull;A lion;An owl
2|What flew too close to the Sun?|Icarus|Pegasus;The phoenix;Hermes
2|What bird rises from its own ashes?|The phoenix|The griffin;The raven;The eagle
2|Who was the wizard at King Arthur’s court?|Merlin|Gandalf;Prospero;Morgana’s cat
2|What is Achilles’ weak spot?|His heel|His elbow;His neck;His eye
3|What is the name of the ship Jason sailed?|The Argo|The Odyssey;The Nautilus;The Ark
3|What is the Irish spirit that wails before a death called?|A banshee|A leprechaun;A selkie;A pooka
3|Which mythical Scottish creature is a seal in the sea and a human on land?|A selkie|A kelpie;A banshee;A brownie
4|Which three-headed dog guards the underworld?|Cerberus|Fenrir;Anubis;Hydra
#Proverbs
2|What does “once in a blue moon” mean?|Very rarely|At night;Every month;When it’s cold
2|What does “to let the cat out of the bag” mean?|To give away a secret|To free someone;To make a mess;To go shopping
2|What does “to kick the bucket” mean?|To die|To play football;To get angry;To clean
2|What does “a piece of cake” mean?|Something easy|A small share;A birthday;A bribe
2|What does “to bite the bullet” mean?|To do something unpleasant you’ve put off|To eat quickly;To get shot;To tell a lie
2|What does “to beat about the bush” mean?|To avoid the point|To work in the garden;To hunt;To win easily
2|What does “under the weather” mean?|Ill|Outdoors;Wet;Poor
2|What does “to cost an arm and a leg” mean?|To be very expensive|To be dangerous;To be free;To be painful
#Disney and animation
1|What is the name of the snowman in Frozen?|Olaf|Sven;Kristoff;Hans
1|What is the name of Mickey Mouse’s dog?|Pluto|Goofy;Bolt;Max
1|Who is Simba’s father?|Mufasa|Scar;Rafiki;Zazu
1|What does “Hakuna matata” mean?|No worries|Good morning;Long live the king;Let’s eat
1|What kind of animal is Dumbo?|An elephant|A mouse;A bear;A donkey
1|Which film has emotions as characters?|Inside Out|Soul;Up;Coco
1|What is the name of Wallace’s dog?|Gromit|Shaun;Feathers;Preston
1|What is Shrek?|An ogre|A troll;A giant;A goblin
2|What was Disney’s first full-length animated film?|Snow White and the Seven Dwarfs|Pinocchio;Cinderella;Bambi
2|Which studio made Wallace & Gromit?|Aardman|Pixar;Studio Ghibli;DreamWorks
#Slogans and logos
1|What colours are the letters in the Google logo?|Blue, red, yellow and green|Blue and white;Red and yellow;Black and orange
2|Which hidden shape sits between the E and the x in the FedEx logo?|An arrow|A star;A heart;A plane
2|What does the smile in the Amazon logo point from and to?|From A to Z|From M to N;From O to N;From A to N
2|What is the name of the Michelin mascot in Britain?|The Michelin Man|Mr Tyre;Rubber Joe;Captain Wheel
#Eurovision
1|What is the highest number of points one jury or country’s viewers can give?|Twelve|Ten;Eight;Fifteen
1|What do people often say when a country gets nothing?|Nul points|Mamma mia;Adieu;Au revoir
2|Which country from the other side of the world has taken part since 2015?|Australia|New Zealand;Japan;Brazil
2|How many times had Ireland won by 2025?|Seven|Four;Five;Nine
2|Which country had won seven times by 2023, the same number as Ireland?|Sweden|Norway;Italy;France
2|Which British singer came second in 2022 with Space Man?|Sam Ryder|Olly Alexander;James Newman;Mae Muller
2|Which city hosted for Ukraine in 2023?|Liverpool|London;Manchester;Glasgow
2|Who was the BBC’s Eurovision commentator for decades?|Terry Wogan|Bruce Forsyth;Des Lynam;David Dimbleby
2|Who took over as the BBC’s final commentator after him?|Graham Norton|Rylan Clark;Ken Bruce;Scott Mills
2|What did Bucks Fizz do on stage that people remember?|Ripped off skirts|Set fire to a piano;Fell off the stage;Sang in Latin
2|Who won for Finland dressed as monsters?|Lordi|The Rasmus;Käärijä;Nightwish
2|Which superstar won for Switzerland in 1988?|Céline Dion|Shakira;Kylie Minogue;Cher
2|What are the countries called that go straight to the final because they pay the most?|The Big Five|The Top Ten;The Golden Circle;The Founders
2|Which country did ABBA represent?|Sweden|Norway;Denmark;Finland
2|In which English city did ABBA win?|Brighton|London;Harrogate;Birmingham
3|Who is the only performer to win twice before 2023?|Johnny Logan|Loreen;Cliff Richard;Dana
#British and American
2|What do Americans call the season between summer and winter?|Fall|Autumn;Spring break;Indian winter
2|How do Americans spell “colour”?|Color|Colour;Culor;Collor
2|What do Americans mean by “chips”?|Crisps|French fries;Pieces of wood;Chocolate drops
2|What do Americans mean by “pants”?|Trousers|Underwear;Shorts;Socks
2|What do most people in England call their “Mom”?|Mum|Madam;Ma’am;Mother dear
2|Which date is meant by 4/7 in America?|7 April|4 July;April 2007;4 April
2|What is “the first floor” in Britain?|One floor above the ground|The ground floor;The cellar;The attic
2|What do Americans call the letter Z?|Zee|Zed;Zet;Izzard
#Italian
1|What does “buongiorno” mean?|Good morning|Good night;Goodbye;Please
1|What does “per favore” mean?|Please|Thank you;Sorry;Hello
1|What does “buon appetito” mean?|Enjoy your meal|The bill, please;Good night;Cheers
1|What does “arrivederci” mean?|Goodbye|Hello;Thanks;Excuse me
1|What does “il conto, per favore” ask for?|The bill|The menu;The toilet;A table
2|What does “tiramisu” literally mean?|Pick me up|Coffee cake;Sweet dream;Three layers
2|What does “pizza margherita” take its name from?|A queen|A flower shop;A drink;A town
2|What does “paparazzi” come from?|A character in a Fellini film|A camera brand;A street in Milan;A pasta
#Did you know?
2|What is the fear of long words jokingly called?|Hippopotomonstrosesquippedaliophobia|Longwordophobia;Verbophobia maxima;Lexicophobia
2|What are you doing when your body makes a sudden jump as you fall asleep?|Having a hypnic jerk|Sleepwalking;Snoring;Dreaming in colour
2|Why is there a small hole in the cap of a Bic pen?|So you can breathe if you swallow it|To save plastic;To let ink out;For a string
2|What colour is the sunset on Mars?|Blue|Green;Red;Purple
#Badly explained
1|Which fairy tale is this? Girl breaks into a family’s house, eats breakfast and falls asleep|Goldilocks|Cinderella;Rapunzel;Snow White
1|Which job is this? Shouts numbers at people who hold up paddles|Auctioneer|Referee;Bingo caller;Teacher
2|Which sport is this? 22 people chase one ball and complain about one person with a whistle|Football|Golf;Tennis;Snooker
2|Which sport is this? People walk far to hit a small ball into a small hole|Golf|Croquet;Cricket;Billiards
2|Which game is this? Family argues for four hours about pretend rent|Monopoly|Cluedo;Risk;Scrabble
2|Which holiday is this? A stranger breaks in, eats biscuits and leaves things|Christmas|Easter;Halloween;Birthday
2|Which holiday is this? Children threaten the neighbours for sweets|Halloween|Christmas;Easter;Pancake Day
2|Which TV show is this? People are nervous about sponge in a tent|The Great British Bake Off|MasterChef;Gardeners’ World;Dragons’ Den
2|Which invention is this? A box that beeps and makes the middle of your food frozen and the edge boiling|The microwave|The fridge;The toaster;The dishwasher
`);
{ let t; for (const l of FYLL.join('\n').split('\n')) { if (!l.trim()) continue; if (l[0] === '#') { t = l.slice(1); continue; } const [n, q, a, g, om] = l.split('|'); QUIZ.push([t, +n, q, a, om || '', g.split(';')]); } }

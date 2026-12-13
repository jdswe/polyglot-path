// Deep lessons for the Starter island. Format: lesson-core.js
window.DEEP = Object.assign(window.DEEP || {}, {

"starter:0": { // The alphabet
  goals: ["Say the 26 letters with their English names", "Spell your name, your email and a password out loud", "Stop confusing the vowels A, E and I (the big trap for Spanish speakers)"],
  blocks: [
    { k: "rule", h: "Letter names are not letter sounds", p: "Every letter has a NAME. When you spell a word, you say the names. A is called /eɪ/, like 'hey'. E is called /iː/, like 'see'. I is called /aɪ/, like 'eye'.", ex: ["A", "E", "I", "Hey, see, eye."] },
    { k: "table", h: "Letters that sound alike (learn them in groups)", cols: ["Group", "Letters", "They rhyme with"], say: 1, rows: [
      ["/eɪ/", "A H J K", "day"], ["/iː/", "B C D E G P T V Z", "see"], ["/ɛ/", "F L M N S X", "yes"],
      ["/aɪ/", "I Y", "my"], ["/oʊ/", "O", "go"], ["/uː/", "Q U W", "you"], ["/ɑːr/", "R", "car"]] },
    { k: "tip", p: "Z is 'zee' in the US and 'zed' in the UK. H is 'aitch' (not 'hache'). W is 'double U' (two U's)." },
    { k: "mistakes", rows: [
      ["E is 'eh'", "E is 'ee' /iː/", "The Spanish name of E sounds like the English name of A."],
      ["I is 'ee'", "I is 'eye' /aɪ/", "Say 'my', 'by': that's the letter I."],
      ["G is 'heh'", "G is 'jee' /dʒiː/", "G and J are swapped compared to Spanish: G = 'jee', J = 'jay'."],
      ["J is 'hota'", "J is 'jay' /dʒeɪ/", "It rhymes with 'day'."]] },
    { k: "spell", h: "Spell your name", sample: "Jose" },
    { k: "examples", h: "Spelling in real life", items: ["How do you spell your name? — J-O-S-E.", "My email is jose at gmail dot com.", "Is that with a G or a J? — With a J.", "Double L, double S: Russell."] },
    { k: "table", h: "Email and keyboard symbols", cols: ["Symbol", "Say"], say: 1, rows: [["@", "at"], [".", "dot"], ["_", "underscore"], ["-", "dash"], ["/", "slash"], ["#", "hash"]] },
    { k: "pick", h: "Which letter is it?", items: [["The letter that sounds like 'eye' is ___.", "I|E|A", "I"], ["The letter that sounds like 'see' is ___.", "E|I|A", "E"], ["The letter that sounds like 'hey' is ___.", "A|E|I", "A"], ["In the US, the last letter is called ___.", "zee|zed|zeta", "zee"], ["The letter called 'jay' is ___.", "J|G|Y", "J"]] },
  ],
  more: [["Which letter sounds like 'you'?", "u"], ["How do you say '_' in an email?", "underscore"]],
},

"starter:1": { // Numbers 0–100
  goals: ["Count from 0 to 100", "Hear the difference between 13 and 30, 14 and 40", "Say phone numbers and ages naturally"],
  blocks: [
    { k: "numbers", h: "Number explorer", max: 100 },
    { k: "table", h: "The building blocks", cols: ["Number", "Word", "Pattern"], say: 1, rows: [
      ["1–12", "one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve", "Learn these by heart"],
      ["13–19", "thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen", "number + -teen"],
      ["20, 30…90", "twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety", "number + -ty"],
      ["21, 22…", "twenty-one, twenty-two", "tens + hyphen + one"], ["100", "one hundred", "or 'a hundred'"]] },
    { k: "rule", h: "13 or 30? Listen to the stress", p: "-teen numbers: the stress is at the END. -ty numbers: the stress is at the BEGINNING. -teen has a long sound and a clear T. In American English, the T in -ty sounds almost like a soft D.", ex: ["thirteen", "thirty", "fourteen", "forty", "fifteen", "fifty"] },
    { k: "pick", h: "Spelling traps", items: [["4 = four, 40 = ___", "fourty|forty", "forty"], ["5 = five, 15 = ___", "fiveteen|fifteen", "fifteen"], ["9 = nine, 90 = ___", "ninety|ninty", "ninety"], ["8 = eight, 80 = ___", "eighty|eightty", "eighty"], ["12 = ___", "twelve|twoteen", "twelve"]] },
    { k: "mistakes", rows: [
      ["I have 25 years.", "I'm 25 years old. / I'm 25.", "Age uses the verb 'to be', not 'have'."],
      ["Twenty and five", "Twenty-five", "No 'and' between tens and units."],
      ["Fourty", "Forty", "40 has no U."]] },
    { k: "examples", h: "Numbers in real life", items: ["I'm twenty-five years old.", "My phone number is three one zero, five five five, two four eight nine.", "It costs ninety-nine dollars.", "Is that thirteen or thirty? — Thirteen: one, three."] },
    { k: "tip", p: "In phone numbers, Americans say 'zero' and the British often say 'oh': 'oh one six one'. Double numbers: '55' = 'double five' (UK) or 'five five' (US)." },
  ],
  more: [["Write 70 in words", "seventy"], ["Write 12 in words", "twelve"], ["Write 33 in words", "thirty-three|thirty three"]],
},

"starter:2": { // Greetings
  goals: ["Greet people at any time of day", "Introduce yourself and others", "Know when to be formal and when to be casual"],
  blocks: [
    { k: "table", h: "Hello at different times", cols: ["Time", "Formal", "Casual"], say: 1, rows: [
      ["Until 12 pm", "Good morning.", "Morning! / Hi!"], ["12 pm – 6 pm", "Good afternoon.", "Hi! / Hey!"], ["After 6 pm", "Good evening.", "Hey! / Hi there!"], ["Going to bed / leaving at night", "Good night.", "Night!"]] },
    { k: "rule", h: "'Good night' is a goodbye", p: "'Good night' is only for LEAVING or going to bed. When you ARRIVE in the evening, say 'Good evening' or 'Hi'.", ex: ["Good evening! How are you?", "Good night! See you tomorrow."] },
    { k: "table", h: "'How are you?' and how to answer", cols: ["They say", "You answer"], say: 1, rows: [
      ["How are you?", "Good, thanks. And you?"], ["How's it going?", "Pretty good! You?"], ["What's up?", "Not much. You?"], ["Nice to meet you.", "Nice to meet you too."], ["How do you do?", "How do you do? (very formal, UK)"]] },
    { k: "tip", p: "'How are you?' is often just a greeting, not a real question. A short, positive answer is normal. Don't tell your whole day!" },
    { k: "examples", h: "A first conversation", items: ["Hi, I'm José. Nice to meet you.", "Nice to meet you too. I'm Sarah.", "Where are you from? — I'm from Colombia.", "This is my friend Ana.", "See you later! / Bye! / Have a good day!"] },
    { k: "mistakes", rows: [
      ["Good night! (arriving at 8 pm)", "Good evening!", "'Good night' means goodbye."],
      ["I am José, nice to know you.", "I'm José, nice to meet you.", "Use 'meet' the first time."],
      ["Fine, and you? I am very tired because…", "Good, thanks. And you?", "Keep it short."]] },
    { k: "build", h: "Put the conversation in order", items: ["Nice to meet you too.", "Where are you from?", "This is my friend Ana.", "Have a good day!"] },
    { k: "pick", h: "Formal or casual?", items: [["Meeting your new boss at 9 am: '___'", "Good morning.|What's up?", "Good morning."], ["Leaving a party at midnight: 'Good ___!'", "night|evening", "night"], ["'Nice to meet you.' — 'Nice to meet you ___.'", "too|also", "too"]] },
  ],
  more: [["Answer: 'How are you?' — 'Good, thanks. And ___?'", "you"], ["Greeting when you arrive at 8 pm (formal)", "good evening"]],
},

"starter:3": { // Subject pronouns
  goals: ["Use I, you, he, she, it, we, they", "Never drop the subject (very different from Spanish)", "Use 'it' for things, animals and the weather"],
  blocks: [
    { k: "table", h: "The subject pronouns", cols: ["English", "Spanish", "Example"], say: 2, rows: [
      ["I", "yo", "I am a developer."], ["you", "tú / usted", "You are my friend."], ["he", "él", "He is tall."], ["she", "ella", "She is from Peru."],
      ["it", "eso (cosas, animales)", "It is expensive."], ["we", "nosotros", "We are a team."], ["you", "ustedes / vosotros", "You are all welcome."], ["they", "ellos / ellas", "They are engineers."]] },
    { k: "rule", h: "English always needs a subject", p: "Spanish can drop the subject: 'Es caro', 'Llueve'. English can NEVER drop it. The word 'I' is always a capital letter.", ex: ["It is expensive.", "It is raining.", "I am ready."] },
    { k: "mistakes", rows: [["Is cold today.", "It's cold today.", "Weather always uses 'it'."], ["Is very good this app.", "This app is very good.", "Subject first, then the verb."], ["i am tired.", "I am tired.", "'I' is always a capital letter."], ["My laptop? She is new.", "My laptop? It is new.", "Things are 'it'."]] },
    { k: "pick", h: "Choose the pronoun", items: [["Maria is my sister. ___ is a doctor.", "She|He|It", "She"], ["My phone is old. ___ is slow.", "It|He|She", "It"], ["Carlos and I are friends. ___ work together.", "We|They|You", "We"], ["Look at the dogs! ___ are so cute.", "They|It|We", "They"], ["___ is raining.", "It|He|There", "It"], ["Mr. Smith is my teacher. ___ is from London.", "He|She|It", "He"]] },
    { k: "examples", h: "Examples", items: ["I am a student.", "She is from Brazil.", "It is raining.", "We work in the same office.", "They are my friends."] },
  ],
  more: [["___ is sunny today. (the weather)", "it"], ["My parents? ___ are in Medellín.", "they"]],
},

"starter:4": { // Verb to be: positive
  goals: ["Use am, is and are with every subject", "Use the short forms (contractions) like a native", "Talk about your name, age, job and origin"],
  blocks: [
    { k: "rule", h: "One verb, two meanings", p: "'To be' means 'ser' AND 'estar'. It is also used for age.", ex: ["I am tired.", "I am an engineer.", "I am 25."] },
    { k: "conj", h: "To be, person by person", tabs: {
      "Full form": [["I", "am a software engineer."], ["You", "are right."], ["He", "is 25 years old."], ["She", "is from Brazil."], ["It", "is cold."], ["We", "are in the same team."], ["They", "are at home."]],
      "Short form": [["I'm", "a software engineer."], ["You're", "right."], ["He's", "25 years old."], ["She's", "from Brazil."], ["It's", "cold."], ["We're", "in the same team."], ["They're", "at home."]] } },
    { k: "tip", p: "Natives almost always use the short form when they speak: I'm, you're, he's. The full form sounds slow or very emphatic." },
    { k: "table", h: "What can follow 'to be'", cols: ["Type", "Example"], say: 1, rows: [
      ["a job", "I'm a developer."], ["an age", "She's thirty."], ["a place", "We're at the office."], ["a feeling", "I'm hungry."], ["a description", "The app is fast."], ["origin", "They're from Mexico."]] },
    { k: "mistakes", rows: [
      ["I have 30 years.", "I'm 30 (years old).", "Age = to be."], ["I have hungry.", "I'm hungry.", "Also: I'm cold, I'm thirsty, I'm afraid."],
      ["I am engineer.", "I'm an engineer.", "Jobs need 'a' or 'an'."], ["She are my boss.", "She's my boss.", "he / she / it → is"]] },
    { k: "pick", h: "am, is or are?", items: [["She ___ a doctor.", "am|is|are", "is"], ["They ___ from Colombia.", "am|is|are", "are"], ["I ___ hungry.", "am|is|are", "am"], ["The coffee ___ hot.", "am|is|are", "is"], ["You and Pedro ___ late.", "am|is|are", "are"], ["My name ___ José.", "am|is|are", "is"]] },
    { k: "build", h: "Build the sentence", items: ["I'm a software engineer.", "She's twenty-five years old.", "We're from Colombia.", "The meeting is at nine."] },
  ],
  more: [["Short form of 'they are'", "they're"], ["I ___ 30 years old.", "am|'m"]],
},

"starter:5": { // To be: negatives and questions
  goals: ["Make negatives with 'not'", "Ask yes/no questions with am, is, are", "Give short answers: 'Yes, I am.' / 'No, it isn't.'"],
  blocks: [
    { k: "conj", h: "Three forms of 'to be'", tabs: {
      Negative: [["I", "'m not tired."], ["You", "aren't late."], ["He", "isn't at home."], ["She", "isn't busy."], ["It", "isn't expensive."], ["We", "aren't ready."], ["They", "aren't here."]],
      Question: [["Am I", "late?"], ["Are you", "a developer?"], ["Is he", "at work?"], ["Is she", "your sister?"], ["Is it", "free?"], ["Are we", "ready?"], ["Are they", "from Spain?"]],
      "Short answers": [["Yes,", "I am. / No, I'm not."], ["Yes,", "you are. / No, you aren't."], ["Yes,", "he is. / No, he isn't."], ["Yes,", "it is. / No, it isn't."], ["Yes,", "we are. / No, we aren't."], ["Yes,", "they are. / No, they aren't."]] } },
    { k: "rule", h: "Questions: swap the order", p: "Statement: subject first, then the verb. Question: the verb jumps to the front. In Spanish you only change the melody. In English you change the ORDER.", ex: ["You are ready.", "Are you ready?", "She is at home.", "Is she at home?"] },
    { k: "tip", p: "In short answers with YES, never use the contraction: 'Yes, I am.' (not 'Yes, I'm.')." },
    { k: "mistakes", rows: [["You are ready?", "Are you ready?", "Verb first in questions."], ["Yes, I'm.", "Yes, I am.", "No contraction at the end."], ["She no is here.", "She isn't here.", "Use 'not' after the verb."], ["I amn't tired.", "I'm not tired.", "'Amn't' doesn't exist."]] },
    { k: "build", h: "Make the question", items: ["Are you a developer?", "Is it expensive?", "Where are you from?", "Is she at home?"] },
    { k: "pick", h: "Complete", items: [["He ___ busy. (negative)", "isn't|aren't|not", "isn't"], ["___ you ready?", "Are|Is|Am", "Are"], ["Is she here? — Yes, she ___.", "is|'s|are", "is"], ["Are they late? — No, they ___.", "aren't|isn't|don't", "aren't"], ["I ___ not tired.", "am|is|are", "am"]] },
  ],
  more: [["Question: It is free. → ___ it free?", "is"], ["Negative of 'we are'", "we aren't|we're not|we are not"]],
},

"starter:6": { // Articles a / an
  goals: ["Choose 'a' or 'an' by the SOUND", "Use 'a/an' with jobs", "Know the tricky cases: an hour, a university"],
  blocks: [
    { k: "rule", h: "It's about sound, not letters", p: "Use 'an' before a vowel SOUND. Use 'a' before a consonant SOUND. 'Hour' starts with a silent H. 'University' starts with the sound 'you'.", ex: ["an apple", "an hour", "a university", "a user"] },
    { k: "sort", h: "a or an?", bins: ["a", "an"], items: [["book", "a"], ["apple", "an"], ["user", "a"], ["engineer", "an"], ["hour", "an"], ["university", "a"], ["email", "an"], ["laptop", "a"], ["honest person", "an"], ["European city", "a"], ["idea", "an"], ["one-day course", "a"]] },
    { k: "table", h: "The tricky ones", cols: ["Phrase", "Why"], say: 0, rows: [["an hour", "the H is silent"], ["an honest man", "the H is silent"], ["a university", "starts with the sound 'you'"], ["a user", "starts with the sound 'you'"], ["a one-way ticket", "starts with the sound 'w'"], ["an MBA", "M is said 'em'"]] },
    { k: "mistakes", rows: [["I am developer.", "I'm a developer.", "Jobs always need a/an."], ["an university", "a university", "Sound /j/ = consonant sound."], ["a hour", "an hour", "Silent H."]] },
    { k: "examples", h: "Examples", items: ["I'm an engineer.", "It's a university.", "I have an idea.", "She works for a European company.", "The meeting is in an hour."] },
  ],
  more: [["___ idea", "an"], ["___ user", "a"]],
},

"starter:7": { // Plural nouns
  goals: ["Make regular plurals with -s, -es and -ies", "Learn the most common irregular plurals", "Pronounce the plural ending"],
  blocks: [
    { k: "table", h: "Spelling rules", cols: ["Ending", "Rule", "Examples"], say: 2, rows: [
      ["most words", "+ s", "books, cars, users"], ["s, x, ch, sh, z", "+ es", "buses, boxes, watches, dishes"], ["consonant + y", "y → ies", "city → cities, baby → babies"],
      ["vowel + y", "+ s", "day → days, key → keys"], ["f / fe", "→ ves", "knife → knives, life → lives"]] },
    { k: "cards", h: "Irregular plurals (learn them)", items: [["man – men"], ["woman – women"], ["child – children"], ["person – people"], ["foot – feet"], ["tooth – teeth"], ["mouse – mice"], ["fish – fish"]] },
    { k: "sort", h: "-s, -es or -ies?", bins: ["+ s", "+ es", "y → ies"], items: [["book", "+ s"], ["watch", "+ es"], ["city", "y → ies"], ["day", "+ s"], ["box", "+ es"], ["company", "y → ies"], ["laptop", "+ s"], ["class", "+ es"], ["story", "y → ies"]] },
    { k: "tip", p: "'People' is already plural: 'People ARE nice' (not 'people is'). 'Women' is pronounced 'WIM-in'." },
    { k: "pick", h: "Plural or not?", items: [["Two ___ are waiting. (person)", "persons|people", "people"], ["I have three ___. (child)", "childs|children", "children"], ["New York has many ___. (city)", "citys|cities", "cities"], ["Two ___, please. (coffee)", "coffees|coffies", "coffees"]] },
  ],
  more: [["Plural of 'woman'", "women"], ["Plural of 'box'", "boxes"]],
},

"starter:8": { // This, that, these, those
  goals: ["Point to things near and far", "Match this/these and that/those with singular and plural"],
  blocks: [
    { k: "table", h: "Near and far, one and many", cols: ["", "One", "Many"], rows: [["Near (here)", "this", "these"], ["Far (there)", "that", "those"]] },
    { k: "examples", h: "Examples", items: ["This is my laptop.", "These are my keys.", "That is my house over there.", "Those people are my colleagues.", "Is this seat free?"] },
    { k: "tip", p: "Pronunciation: 'this' /ðɪs/ is short; 'these' /ðiːz/ is long and ends in Z. Tongue between your teeth for TH!" },
    { k: "pick", h: "Choose", items: [["___ shoes (near me) are new.", "These|Those|This", "These"], ["Look at ___ mountain (far)!", "that|this|those", "that"], ["___ is my phone (in my hand).", "This|That|These", "This"], ["Who are ___ people over there?", "those|these|that", "those"]] },
  ],
  more: [["___ keys (in my hand)", "these"]],
},

"starter:9": { // Possessive adjectives
  goals: ["Use my, your, his, her, its, our, their", "Choose his/her by the OWNER, not the thing"],
  blocks: [
    { k: "table", h: "Subject → possessive", cols: ["Subject", "Possessive", "Example"], say: 2, rows: [["I", "my", "My name is José."], ["you", "your", "Your English is good."], ["he", "his", "His car is red."], ["she", "her", "Her brother is a teacher."], ["it", "its", "The dog wants its food."], ["we", "our", "Our office is big."], ["they", "their", "Their kids are small."]] },
    { k: "rule", h: "his or her? Look at the owner", p: "In Spanish, 'su' can be anyone's. In English: 'his' = the owner is a man. 'her' = the owner is a woman.", ex: ["Ana and her husband.", "Pedro and his wife."] },
    { k: "mistakes", rows: [["Ana and his husband", "Ana and her husband", "Ana is a woman → her."], ["The company and it's clients", "The company and its clients", "its = possessive; it's = it is."], ["Their is my car.", "There is my car. / That's my car.", "their / there / they're sound the same!"]] },
    { k: "pick", h: "Choose", items: [["Ana and ___ husband", "her|his|their", "her"], ["We love ___ city.", "our|we|us", "our"], ["Pedro and ___ sister", "his|her|its", "his"], ["The kids and ___ toys", "their|there|they're", "their"], ["What's ___ name? (you)", "your|you're|you", "your"]] },
  ],
  more: [["The team and ___ manager", "its|their"]],
},

"starter:10": { // Colours
  goals: ["Name the main colours", "Put colours before the noun", "Say light and dark shades"],
  blocks: [
    { k: "cards", h: "Colours", items: [["red", "", "#e5484d"], ["orange", "", "#f76b15"], ["yellow", "", "#ffd60a"], ["green", "", "#30a46c"], ["blue", "", "#0090ff"], ["purple", "", "#8e4ec6"], ["pink", "", "#ff8fb1"], ["brown", "", "#8d5b3c"], ["black", "", "#111111"], ["white", "", "#ffffff"], ["gray", "US spelling", "#8b8d98"], ["grey", "UK spelling", "#8b8d98"]] },
    { k: "rule", h: "Colour goes before the noun", p: "Spanish: 'un carro rojo'. English: colour FIRST, then the thing. Colours never take -s.", ex: ["a red car", "red cars", "a big blue house"] },
    { k: "examples", h: "Examples", items: ["a blue shirt", "a dark green jacket", "light blue eyes", "What colour is your car? — It's white."] },
    { k: "build", h: "Word order", items: ["I have a red car.", "She has blue eyes.", "My laptop is black.", "I want the green one."] },
  ],
  more: [["Order: (shirt / white / a)", "a white shirt"]],
},

"starter:11": { // Days, months, seasons
  goals: ["Say the days, months and seasons", "Use on (days), in (months, seasons)", "Write them with a capital letter"],
  blocks: [
    { k: "cards", h: "Days of the week", items: [["Monday"], ["Tuesday"], ["Wednesday", "say 'WENZ-day'"], ["Thursday"], ["Friday"], ["Saturday"], ["Sunday"]] },
    { k: "cards", h: "Months", items: [["January"], ["February"], ["March"], ["April"], ["May"], ["June"], ["July"], ["August"], ["September"], ["October"], ["November"], ["December"]] },
    { k: "table", h: "Which preposition?", cols: ["With", "Use", "Example"], say: 2, rows: [["days", "on", "I work on Monday."], ["months", "in", "My birthday is in May."], ["seasons", "in", "It snows in winter."], ["the weekend", "on (US) / at (UK)", "See you on the weekend."]] },
    { k: "mistakes", rows: [["monday", "Monday", "Days and months always have a capital letter."], ["in Monday", "on Monday", "Days = on."], ["on May", "in May", "Months = in."]] },
    { k: "pick", h: "on or in?", items: [["The party is ___ Saturday.", "on|in|at", "on"], ["We travel ___ July.", "in|on|at", "in"], ["It's hot ___ summer.", "in|on|at", "in"], ["I have English ___ Tuesdays.", "on|in|at", "on"]] },
  ],
  more: [["The day after Monday", "tuesday"]],
},

"starter:12": { // Telling the time
  goals: ["Ask and tell the time", "Use 'past' and 'to', and the digital way", "Say a.m., p.m., noon and midnight"],
  blocks: [
    { k: "clock", h: "Clock" },
    { k: "table", h: "Two ways to say the time", cols: ["Time", "Classic", "Digital"], say: 1, rows: [["3:00", "It's three o'clock.", "It's three."], ["3:15", "It's a quarter past three.", "It's three fifteen."], ["3:30", "It's half past three.", "It's three thirty."], ["3:45", "It's a quarter to four.", "It's three forty-five."], ["3:05", "It's five past three.", "It's three oh five."]] },
    { k: "rule", h: "past and to", p: "Minutes 1 to 30: say 'past' the hour. Minutes 31 to 59: say 'to' the next hour. Americans also say 'after' and 'of'.", ex: ["It's ten past three.", "It's ten to four.", "It's ten after three."] },
    { k: "examples", h: "Asking the time", items: ["What time is it? — It's half past two.", "Excuse me, do you have the time?", "The meeting is at 9 a.m.", "I have lunch at noon."] },
    { k: "mistakes", rows: [["It's the three.", "It's three o'clock.", "No 'the' with times."], ["Are the three.", "It's three.", "Always 'It's' + time."], ["Half past three = 2:30", "Half past three = 3:30", "Half PAST three: 30 minutes after 3."]] },
  ],
  more: [["3:30 = half ___ three", "past"], ["What time ___ it?", "is"]],
},

"starter:13": { // Family
  goals: ["Name your family members", "Use the possessive 's: my mother's name", "Talk about your family"],
  blocks: [
    { k: "table", h: "Family words", cols: ["Male", "Female", "Both"], rows: [["father (dad)", "mother (mom US / mum UK)", "parents"], ["son", "daughter", "children (kids)"], ["brother", "sister", "siblings"], ["grandfather", "grandmother", "grandparents"], ["uncle", "aunt", "—"], ["nephew", "niece", "cousin"], ["husband", "wife", "partner"]] },
    { k: "tip", p: "'Parents' means mother and father only. For all your family, say 'relatives' (not 'parents')." },
    { k: "examples", h: "Talking about family", items: ["I have two brothers and one sister.", "My mother's name is Ana.", "My parents live in Medellín.", "I'm an only child.", "Do you have any kids?"] },
    { k: "mistakes", rows: [["My parents are many in Bogotá.", "I have many relatives in Bogotá.", "parents = mother and father."], ["The house of my mother", "My mother's house", "Use 's for people."]] },
    { k: "pick", h: "Who is it?", items: [["Your mother's sister is your ___.", "aunt|niece|cousin", "aunt"], ["Your brother's son is your ___.", "nephew|cousin|uncle", "nephew"], ["Your uncle's children are your ___.", "cousins|nephews|siblings", "cousins"], ["Your father's father is your ___.", "grandfather|uncle|father-in-law", "grandfather"]] },
  ],
  more: [["Your sister's daughter is your ___", "niece"]],
},

"starter:14": { // Classroom and survival phrases
  goals: ["Ask people to repeat or speak slowly", "Ask what a word means", "Survive any conversation, even when you don't understand"],
  blocks: [
    { k: "table", h: "Your survival kit", cols: ["Situation", "Say"], say: 1, rows: [["You didn't hear", "Sorry, can you repeat that?"], ["Too fast", "Could you speak more slowly, please?"], ["New word", "What does 'deadline' mean?"], ["You need a word", "How do you say 'cuaderno' in English?"], ["Spelling", "How do you spell that?"], ["You don't know", "I'm not sure."], ["To think", "Let me think…"], ["To check", "Do you mean…?"]] },
    { k: "tip", p: "Use 'Sorry?' with rising intonation instead of 'What?'. 'What?' can sound rude." },
    { k: "mistakes", rows: [["How is it called?", "What is it called?", "Use 'what' with 'called'."], ["Can you repeat me?", "Can you repeat that?", "You repeat the words, not the person."], ["What means 'deadline'?", "What does 'deadline' mean?", "Questions need 'does'."]] },
    { k: "build", h: "Build the phrase", items: ["Could you speak more slowly?", "What does this word mean?", "How do you spell that?", "Can you repeat that, please?"] },
  ],
  more: [["What does 'deadline' ___?", "mean"]],
},
});

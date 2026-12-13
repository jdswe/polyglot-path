// English pronunciation course (American as main accent, British notes).
// Each sound: [IPA, name, example words, how to move the mouth, tip for Spanish speakers, UK note]

const PHONICS_STEPS = [
  { id: 1, title: "The 'schwa' /ə/ — the most common sound in English",
    text: "English is a stress-timed language: stressed syllables are long and clear, unstressed syllables shrink to a lazy, relaxed 'uh' sound called schwa /ə/. Spanish pronounces every vowel clearly — that's the #1 reason Spanish speakers sound 'foreign'.",
    drill: ["about → /əˈbaʊt/", "computer → /kəmˈpjuːtər/", "banana → /bəˈnænə/", "problem → /ˈprɑːbləm/", "a cup of coffee → /ə ˈkʌp əv ˈkɔːfi/"] },
  { id: 2, title: "Vowels — English has ~12 vowels + diphthongs (Spanish has 5)", text: "Learn the vowel chart below. Most important pairs: /ɪ/ vs /iː/ and /æ/ vs /ʌ/ vs /ɑː/.", drill: [] },
  { id: 3, title: "Consonants that don't exist in Spanish", text: "TH /θ ð/, V /v/, Z /z/, SH /ʃ/, J /dʒ/, the American R /r/ and the dark L /ɫ/.", drill: [] },
  { id: 4, title: "Word stress", text: "One syllable in every word is LOUDER, LONGER and HIGHER. Wrong stress is worse than a wrong vowel.",
    drill: ["DEvelop (wrong) → deVELop (right)", "COMputer (wrong) → comPUter (right)", "deVELoper", "TEchnology (wrong) → techNOLogy (right)", "PHOtograph → phoTOgraphy → photoGRAphic", "a PREsent (noun) / to preSENT (verb)", "a REcord / to reCORD"] },
  { id: 5, title: "Connected speech — how natives really talk", text: "Natives link words together. That's why you understand written English but not fast speech.",
    drill: ["Linking: turn_it_off → 'tur-ni-toff'", "want to → 'wanna', going to → 'gonna', got to → 'gotta'", "did you → 'didja', would you → 'wouldja'", "Flap T (US): better → 'bedder', a lot of → 'a lodda'", "Dropped T: can't → 'can'' (listen for the vowel: can /kən/ vs can't /kænt/)", "What do you → 'whaddaya'"] },
  { id: 6, title: "Intonation & rhythm", text: "Statements and WH-questions go DOWN at the end ↘. Yes/no questions go UP ↗. Stress the important (content) words; shrink the grammar words.",
    drill: ["Where do you WORK? ↘", "Do you work in TECH? ↗", "I DIDN'T say he stole the money. (7 meanings — stress each word in turn!)", "I'd LIKE to, but I CAN'T."] },
  { id: 7, title: "-ED endings and final consonants", text: "Spanish words rarely end in consonant clusters, so Spanish speakers drop them. Pronounce every final sound!",
    drill: ["/t/ after voiceless: worked, fixed, pushed, stopped", "/d/ after voiced: deployed, called, changed, played", "/ɪd/ only after t/d: tested, needed, started, added", "asked → /æskt/ (not 'ask-ed')", "Final clusters: texts, months, sixths, tests"] },
  { id: 8, title: "No 'E' before S + consonant", text: "Spanish adds an 'e': 'espeak', 'estudent', 'eschool'. In English, start directly with the S, like a snake: sssss-peak.",
    drill: ["speak", "student", "school", "Spanish", "software stack", "start the server", "string", "stress"] },
];

const VOWELS = [
  ["iː", "long EE", "sheep, eat, key, see", "Smile wide, tongue high and forward, hold it long.", "Like Spanish 'i' but LONGER and more tense.", ""],
  ["ɪ", "short I", "ship, it, bit, sit, big", "Relax the smile, jaw slightly lower, SHORT. Between Spanish 'i' and 'e'.", "Spanish has no /ɪ/. 'ship' ≠ 'sheep', 'live' ≠ 'leave'.", ""],
  ["e", "short E", "bed, said, test, many", "Mouth half open, like Spanish 'e'.", "Easy for you (right)", ""],
  ["æ", "cat A", "cat, bad, have, app, black", "Open the jaw wide AND spread the lips; tongue low and forward. Almost a 'ae' sound.", "Spanish 'a' is too central. Exaggerate: 'caaat'.", "UK uses /ɑː/ in words like 'bath, can't, ask'."],
  ["ʌ", "cup U", "cup, but, love, run, bug, Sunday", "Relaxed mouth, jaw half open, short, from the center of the mouth: 'uh'.", "NOT Spanish 'u'. 'bug' sounds like 'bahg' quickly.", ""],
  ["ɑː", "father A", "father, hot (US), stop (US), job (US)", "Jaw wide open, tongue low and back, like at the doctor: 'aaah'.", "Close to Spanish 'a', but more open.", "UK uses /ɒ/ (rounded) in 'hot, stop, job'."],
  ["ɔː", "law AW", "law, call, talk, thought", "Lips round a little, jaw open.", "", "UK: stronger lip rounding."],
  ["ʊ", "short OO", "book, good, put, could, full", "Lips slightly rounded and relaxed, SHORT.", "Spanish 'u' is too tense. 'full' ≠ 'fool'.", ""],
  ["uː", "long OO", "food, too, blue, you, new", "Lips round and tight, push forward, long.", "Like Spanish 'u' but longer.", ""],
  ["ɜːr", "bird ER", "bird, work, learn, word, first, Thursday", "Tongue pulled back and bunched, lips slightly round; hold the R (US).", "'work' ≠ 'walk'. Don't say 'guork'.", "UK: no R, just a long /ɜː/: 'wəək'."],
  ["ə", "schwa", "about, sofa, the, a, banana", "Totally relaxed mouth, tiny 'uh'. Only in unstressed syllables.", "THE secret of natural rhythm.", ""],
  ["eɪ", "day", "day, make, rain, great, they", "Start at 'e', glide to 'i'.", "Spanish 'ei' (right)", ""],
  ["aɪ", "my", "my, time, like, byte, write", "Start at 'a', glide to 'i'.", "Spanish 'ai' (right)", ""],
  ["ɔɪ", "boy", "boy, join, void, toy", "Start at 'o', glide to 'i'.", "Spanish 'oi' (right)", ""],
  ["aʊ", "now", "now, how, house, out, cloud", "Start at 'a', glide to 'u'.", "Spanish 'au' (right)", ""],
  ["oʊ", "go", "go, no, code, phone, know", "Start at 'o', glide to 'u' — the lips close at the end.", "Spanish 'o' is a pure vowel; English 'o' MOVES: 'gouu'.", "UK: /əʊ/ starts more central."],
];

const CONSONANTS = [
  ["θ", "voiceless TH", "think, thanks, three, method, math", "Tongue tip BETWEEN your teeth, blow air. No voice.", "Like Spain's 'z' in 'zapato'. Not 't' or 's': 'tink' ✗ 'sink' ✗.", ""],
  ["ð", "voiced TH", "the, this, that, they, with, other", "Same position as /θ/ but turn your voice ON (throat vibrates).", "Not 'd': 'dis' ✗. Like the soft 'd' in Spanish 'nada', but tongue out.", ""],
  ["v", "V", "very, video, have, server, five", "Top teeth touch the bottom lip, voice ON — it buzzes.", "Spanish 'v' = 'b'. In English, 'very' ≠ 'berry', 'vote' ≠ 'boat'.", ""],
  ["b", "B", "bug, back, bit, job", "Both lips close and pop.", "", ""],
  ["z", "Z", "zero, is, was, does, easy, uses", "Like S but voice ON — buzz like a bee: zzzz.", "Spanish 's' is never voiced. Most plural -s and 'is/was/does' are /z/!", ""],
  ["ʃ", "SH", "she, show, session, function, machine", "Lips rounded and pushed forward, 'shhh' (be quiet).", "Not 'ch'. 'share' ≠ 'chair', 'shoes' ≠ 'choose'.", ""],
  ["tʃ", "CH", "check, cheap, watch, chat, chunk", "Tongue stops behind teeth then releases: 't+sh'.", "Spanish 'ch' (right)", ""],
  ["dʒ", "J", "job, Java, JSON, just, page, bridge", "Like CH but voice ON.", "'Jess' ≠ 'yes'. Spanish 'y' in Colombia is close — make it harder.", ""],
  ["j", "Y", "yes, you, year, use /juːz/", "Tongue near the roof of the mouth, glide. Soft.", "Don't make it 'dʒ': 'you' not 'jou'.", ""],
  ["h", "H", "hello, how, have, hash, host", "Just air from the throat, very soft, like fogging a mirror.", "Spanish 'j' is too strong (scratchy). English h is only breath.", ""],
  ["r", "American R", "right, red, run, very, error, parse", "Tongue does NOT touch anything. Curl it back (or bunch it), lips slightly round.", "Never tap or roll it like Spanish 'r/rr'.", "UK: R only before a vowel — 'car' = 'cah', 'server' = 'servuh'."],
  ["l / ɫ", "light L / dark L", "light: late, let · dark: feel, call, full, will, tool", "At the end of words, the back of the tongue rises: 'dark' L, almost like 'ul'.", "Spanish L is always 'light'. Final L must sound heavier.", ""],
  ["ŋ", "NG", "sing, thing, coding, testing, long", "Back of the tongue touches the soft palate; NO 'g' at the end.", "Don't add 'g': 'coding' not 'codinG'. Not 'n': 'thin' ≠ 'thing'.", ""],
  ["t (flap)", "American flap T", "water, better, data, city, letter, a lot of", "Between vowels, US T becomes a fast tap — like Spanish 'r' in 'pero'!", "Good news: you already have this sound (right)", "UK keeps a clear /t/: 'wa-ter'."],
  ["p t k", "aspirated stops", "pen, time, key, push, test, code", "At the start of a word, add a puff of air. Hold paper in front of your mouth — it should move.", "Spanish p/t/k have no puff, so 'pen' sounds like 'ben'.", ""],
  ["w", "W", "work, will, what, web, would", "Lips round and tight, then open.", "Don't add 'g' or 'gu': 'work' not 'guork', 'would' not 'guud'.", ""],
];

const MINIMAL_PAIRS = [
  ["ship", "sheep"], ["live", "leave"], ["bit", "beat"], ["it", "eat"], ["full", "fool"],
  ["cat", "cut"], ["hat", "hot"], ["bag", "bug"], ["match", "much"], ["cap", "cup"],
  ["very", "berry"], ["vote", "boat"], ["vest", "best"],
  ["think", "sink"], ["three", "tree"], ["thin", "tin"], ["they", "day"], ["though", "dough"],
  ["sheep", "cheap"], ["share", "chair"], ["shoes", "choose"], ["wash", "watch"],
  ["yes", "Jess"], ["year", "jeer"], ["thin", "thing"], ["ran", "rang"],
  ["work", "walk"], ["word", "ward"], ["can", "can't"], ["light", "right"], ["collect", "correct"],
  ["sip", "zip"], ["ice", "eyes"], ["price", "prize"],
];

const SPEAK_SENTENCES = [
  // [level, sentence]
  ["A1", "Hi, my name is José and I am a software engineer."],
  ["A1", "I think this is the third time."],
  ["A2", "Yesterday I worked on a very interesting project."],
  ["A2", "She sells sea shells by the sea shore."],
  ["B1", "I have three years of experience with Java and JavaScript."],
  ["B1", "The server crashed, so we rolled back the deployment."],
  ["B2", "There's a trade-off between performance and readability."],
  ["B2", "Would you mind walking me through the architecture?"],
  ["C1", "The underlying issue was a race condition in the cache layer."],
  ["C2", "By and large, the migration went smoothly, albeit with a few hiccups."],
];

// "Explain anything" lab: speak freely to become fluent describing what you see and do.
const EXPLAIN_PROMPTS = [
  ["Self-talk", "Describe exactly what you are doing right now, step by step."],
  ["Self-talk", "Describe the room you are in: what you see, colours, positions, sounds."],
  ["Self-talk", "Explain your morning routine from the moment you woke up."],
  ["Describe", "Look out the window and describe everything you see."],
  ["Describe", "Describe a photo on your phone as if the listener can't see it."],
  ["Process", "Explain how to make coffee (or your favourite food), step by step."],
  ["Process", "Explain how you would set up a new laptop for development."],
  ["Story", "Tell the story of the last bug you fixed: problem, cause, solution."],
  ["Story", "Tell me about the best trip you have ever taken."],
  ["Tech", "Explain what an API is to a 10-year-old."],
  ["Tech", "Explain how the internet delivers a web page to your browser."],
  ["Tech", "Explain Git branches and pull requests to a new teammate."],
  ["Tech", "Explain the difference between a process and a thread."],
  ["Opinion", "Is AI going to replace software engineers? Give reasons and examples."],
  ["Opinion", "Remote work or office work? Defend your opinion."],
  ["Video", "Summarise the last video or podcast you watched in English."],
  ["Teach", "Teach the last thing you studied as if you were recording a podcast."],
  ["Teach", "Explain one idea from a lecture you watched this week, then give your opinion about it."],
];

const EXPLAIN_TOOLS = [
  ["Start", "So, basically… / Let me explain how… works. / Here's the thing:"],
  ["Sequence", "First… Then… After that… Once that's done… Finally…"],
  ["Describe place", "On the left / right… In the middle… In the background… Next to… Behind…"],
  ["Reason", "because… / so… / that's why… / the reason is that…"],
  ["Example", "For example… / For instance… / Think of it like…"],
  ["Contrast", "but… / however… / on the other hand… / whereas…"],
  ["Rephrase", "In other words… / What I mean is… / Let me put it another way."],
  ["Don't know the word", "It's like a… / It's the thing you use to… / What's the word… it's a kind of…"],
  ["Buy time (natural fillers)", "Well… / Let me think… / You know… / I mean… / The thing is…"],
  ["Finish", "So, to sum up… / That's basically it. / Does that make sense?"],
];

// Curriculum data. Each language follows the same CEFR path: A1 -> C2.
// To add a language: add an entry to LANGS with the same shape.

const CEFR = {
  A1: { name: "Beginner", hours: "~80-100 h",
    can: ["Introduce yourself and others", "Ask and answer simple personal questions", "Understand slow, clear everyday phrases"],
    grammar: ["to be / present simple", "articles a / an / the", "plurals", "possessives (my, your)", "there is / there are", "basic questions (what, where, who)"] },
  A2: { name: "Elementary", hours: "~180-200 h",
    can: ["Describe your routine, family, work", "Handle simple shopping, travel, ordering", "Write short notes and messages"],
    grammar: ["past simple (regular & irregular)", "present continuous", "going to / will (future)", "comparatives & superlatives", "countable / uncountable", "can / have to / should"] },
  B1: { name: "Intermediate", hours: "~350-400 h",
    can: ["Deal with most travel situations", "Talk about experiences, plans, opinions", "Write connected text on familiar topics"],
    grammar: ["present perfect vs past simple", "past continuous", "first & second conditional", "relative clauses (who, which, that)", "passive voice (basic)", "gerunds vs infinitives"] },
  B2: { name: "Upper-intermediate", hours: "~500-600 h",
    can: ["Talk fluently with native speakers without strain", "Explain a viewpoint with pros and cons", "Understand technical discussions in your field"],
    grammar: ["third & mixed conditionals", "present perfect continuous", "reported speech", "modals of deduction (must have, can't have)", "advanced passive", "linking words (however, whereas, although)"] },
  C1: { name: "Advanced", hours: "~700-800 h",
    can: ["Express yourself fluently and spontaneously", "Use language flexibly for work and study", "Write clear, well-structured, detailed text"],
    grammar: ["inversion (Not only..., Rarely...)", "cleft sentences (What I need is...)", "advanced hedging (it would appear that...)", "nominalisation", "participle clauses", "collocations & phrasal verbs at scale"] },
  C2: { name: "Mastery / near-native", hours: "~1000-1200 h",
    can: ["Understand virtually everything heard or read", "Summarise and reconstruct arguments from many sources", "Express fine shades of meaning precisely"],
    grammar: ["idiomatic & figurative language", "register shifting (formal ↔ slang)", "subtle modality & nuance", "rhetorical devices", "cultural references & humour", "accent & prosody control"] },
};

const LANGS = {
  en: {
    name: "English", voices: ["en-US", "en-GB"], status: "active",
    words: {
      A1: [
        ["hello", "Hello, my name is José."], ["work", "I work as a software engineer."], ["family", "My family lives in Colombia."],
        ["eat", "We eat lunch at noon."], ["house", "My house is small but nice."], ["morning", "I study English every morning."],
        ["friend", "She is my best friend."], ["water", "Can I have some water, please?"], ["computer", "My computer is very fast."],
        ["like", "I like coffee."], ["day", "Today is a good day."], ["name", "What is your name?"],
        ["speak", "I speak Spanish and English."], ["city", "Bogotá is a big city."], ["happy", "I am happy today."],
      ],
      A2: [
        ["yesterday", "Yesterday I finished my project."], ["usually", "I usually wake up at six."], ["cheaper", "This laptop is cheaper than that one."],
        ["appointment", "I have a doctor's appointment on Monday."], ["borrow", "Can I borrow your charger?"], ["decide", "I decided to learn five languages."],
        ["busy", "I'm busy right now, can I call you later?"], ["meeting", "The meeting starts at ten."], ["improve", "I want to improve my pronunciation."],
        ["forget", "Don't forget to practise today."], ["travel", "I'd like to travel to Brazil."], ["job", "I'm looking for a new job."],
        ["bill", "Can we have the bill, please?"], ["weather", "The weather is cold today."], ["return", "I'll return the book tomorrow."],
      ],
      B1: [
        ["although", "Although it was late, we kept coding."], ["achieve", "I achieved my goal of reading every day."], ["experience", "I have experience with Python."],
        ["suggest", "I suggest we test it first."], ["deal with", "I have to deal with a lot of bugs."], ["opinion", "In my opinion, the design is too complex."],
        ["responsible", "I'm responsible for the backend."], ["figure out", "I finally figured out the problem."], ["improve", "The update improved performance."],
        ["deadline", "The deadline is next Friday."], ["avoid", "Try to avoid long functions."], ["requirement", "What are the requirements for this feature?"],
        ["manage", "I managed to fix it before the demo."], ["solution", "We found a simple solution."], ["otherwise", "Save your work; otherwise you'll lose it."],
      ],
      B2: [
        ["trade-off", "There's a trade-off between speed and readability."], ["straightforward", "The setup is pretty straightforward."], ["outcome", "The outcome of the test was positive."],
        ["assume", "Don't assume the input is valid."], ["approach", "Let's take a different approach."], ["consistent", "Keep the naming consistent."],
        ["roll out", "We'll roll out the feature next week."], ["bottleneck", "The database is the bottleneck."], ["whereas", "Python is dynamic, whereas Java is static."],
        ["reliable", "We need a more reliable service."], ["drawback", "The main drawback is the cost."], ["come up with", "She came up with a clever idea."],
        ["thoroughly", "Please review the code thoroughly."], ["feasible", "Is this plan feasible in two weeks?"], ["point out", "He pointed out a security issue."],
      ],
      C1: [
        ["leverage", "We can leverage the existing cache."], ["nuance", "There's a nuance in how the API handles errors."], ["underlying", "The underlying problem is the data model."],
        ["mitigate", "We added retries to mitigate failures."], ["arguably", "This is arguably the best framework for the job."], ["streamline", "The new pipeline streamlines deployment."],
        ["compelling", "She made a compelling case for refactoring."], ["inherent", "There are inherent risks in distributed systems."], ["albeit", "It works, albeit slowly."],
        ["scrutinise", "Auditors will scrutinise every change."], ["robust", "We need robust error handling."], ["take into account", "Take latency into account."],
        ["discrepancy", "There's a discrepancy between the logs and the metrics."], ["concise", "Keep your commit messages concise."], ["paradigm", "Functional programming is a different paradigm."],
      ],
      C2: [
        ["by and large", "By and large, the migration went smoothly."], ["moot point", "Whether we use REST or GraphQL is a moot point now."], ["ubiquitous", "Smartphones are ubiquitous."],
        ["tenuous", "The link between those two bugs is tenuous at best."], ["idiosyncratic", "His coding style is a bit idiosyncratic."], ["to boot", "It's fast, and cheap to boot."],
        ["the devil is in the details", "The plan looks simple, but the devil is in the details."], ["ostensibly", "The change was ostensibly minor, yet it broke production."], ["serendipity", "Finding that bug was pure serendipity."],
        ["cut corners", "We can't cut corners on security."], ["pivotal", "That decision was pivotal for the company."], ["conundrum", "Scaling without raising costs is a real conundrum."],
        ["to put it mildly", "The release was chaotic, to put it mildly."], ["exacerbate", "Adding threads only exacerbated the race condition."], ["quintessential", "It's the quintessential startup story."],
      ],
    },
  },
  pt: { name: "Português", voices: ["pt-BR", "pt-PT"], status: "next",
    words: { A1: [["olá", "Olá, meu nome é José."], ["trabalhar", "Eu trabalho como engenheiro de software."], ["obrigado", "Muito obrigado!"], ["água", "Um copo de água, por favor."], ["amigo", "Ele é meu amigo."]] } },
  fr: { name: "Français", voices: ["fr-FR"], status: "later",
    words: { A1: [["bonjour", "Bonjour, je m'appelle José."], ["travailler", "Je travaille comme ingénieur logiciel."], ["merci", "Merci beaucoup !"], ["eau", "De l'eau, s'il vous plaît."], ["ami", "C'est mon ami."]] } },
  it: { name: "Italiano", voices: ["it-IT"], status: "later",
    words: { A1: [["ciao", "Ciao, mi chiamo José."], ["lavorare", "Lavoro come ingegnere del software."], ["grazie", "Grazie mille!"], ["acqua", "Un bicchiere d'acqua, per favore."], ["amico", "Lui è il mio amico."]] } },
  tl: { name: "Tagalog", voices: ["fil-PH", "tl-PH"], status: "later",
    words: { A1: [["kumusta", "Kumusta ka?"], ["salamat", "Salamat po!"], ["pangalan", "Ang pangalan ko ay José."], ["tubig", "Pahingi ng tubig, please."], ["kaibigan", "Siya ang kaibigan ko."]] } },
};

const ACCENTS = [
  // [topic, American (US), British (UK), note]
  ["Vocabulary", "apartment", "flat", ""], ["Vocabulary", "elevator", "lift", ""], ["Vocabulary", "vacation", "holiday", ""],
  ["Vocabulary", "cell phone", "mobile (phone)", ""], ["Vocabulary", "truck", "lorry", ""], ["Vocabulary", "line (queue)", "queue", ""],
  ["Vocabulary", "check (restaurant)", "bill", ""], ["Vocabulary", "fall", "autumn", ""], ["Vocabulary", "résumé", "CV", "Important for job applications!"],
  ["Spelling", "color, favor", "colour, favour", "-or vs -our"], ["Spelling", "organize, optimize", "organise, optimise", "-ize vs -ise (both OK in UK)"],
  ["Spelling", "center, meter", "centre, metre", "-er vs -re"], ["Spelling", "program (all)", "programme (TV) / program (software)", "Tech uses 'program' everywhere"],
  ["Pronunciation", "water → 'wader' (flap T)", "water → 'waw-tuh' (clear T)", "US softens T between vowels"],
  ["Pronunciation", "car → R is pronounced (rhotic)", "car → 'cah' (non-rhotic)", "UK drops R after vowels"],
  ["Pronunciation", "schedule → 'SKEJ-ool'", "schedule → 'SHED-yool'", ""], ["Pronunciation", "data → 'DAY-ta' or 'DA-ta'", "data → 'DAY-ta'", ""],
  ["Pronunciation", "route → 'rowt' or 'root'", "route → 'root'", "Common in networking!"], ["Pronunciation", "router → 'ROW-ter'", "router → 'ROO-ter'", ""],
  ["Grammar", "I just ate.", "I've just eaten.", "US uses past simple more"], ["Grammar", "The team is ready.", "The team are ready.", "UK treats groups as plural"],
  ["Grammar", "on the weekend", "at the weekend", ""], ["Grammar", "Do you have a car?", "Have you got a car?", ""],
];

const TECH = {
  vocab: [
    ["deploy", "to release code to a server/production", "We deploy every Tuesday."],
    ["rollback", "to return to a previous version", "The deploy failed, so we rolled back."],
    ["bug / fix / patch", "an error / the correction / a small update", "I pushed a patch for that bug."],
    ["edge case", "an unusual input or situation", "Did you handle the edge case of an empty list?"],
    ["scalable", "able to handle more users/load", "Is this architecture scalable?"],
    ["latency / throughput", "delay per request / requests per second", "We reduced latency by 40%."],
    ["technical debt", "shortcuts that cost more later", "We need a sprint to pay down tech debt."],
    ["refactor", "restructure code without changing behaviour", "Let's refactor this function."],
    ["merge / pull request (PR)", "combine code / request to review and merge", "Can you review my PR?"],
    ["blocker", "something stopping your progress", "No blockers today."],
    ["stakeholder", "a person affected by or interested in the project", "We'll demo it to stakeholders."],
    ["requirements / scope", "what must be built / its limits", "That's out of scope for this sprint."],
    ["root cause", "the real origin of a problem", "The root cause was a missing index."],
    ["under the hood", "how it works internally", "Under the hood, it uses a hash map."],
    ["ship", "to release a product/feature", "We shipped the new login page."],
  ],
  phrases: [
    ["Daily stand-up", "Yesterday I worked on…, today I'm going to…, and I'm blocked by…"],
    ["Code review (polite)", "Nice work! One suggestion: what if we extracted this into a helper?"],
    ["Disagreeing politely", "I see your point, but I'm a bit concerned about performance."],
    ["Asking for clarification", "Just to make sure I understand: you mean…?"],
    ["Buying time", "That's a good question. Let me think about it for a second."],
    ["Explaining a bug", "The issue happens when…, because…, so the fix is…"],
    ["Interview: tell me about yourself", "I'm a software engineer focused on…. Recently I built…, which…"],
    ["Estimating", "Roughly two days, assuming there are no surprises in the API."],
  ],
  explain: [
    ["1. What is it?", "One sentence, simple words. \"Docker is a tool that packages an app with everything it needs.\""],
    ["2. Why does it matter?", "The problem it solves. \"So it runs the same on every computer.\""],
    ["3. How does it work?", "2-3 steps with connectors: first, then, finally."],
    ["4. Example / analogy", "\"It's like a shipping container: same box, any ship.\""],
    ["5. Trade-offs", "\"The downside is that…\" — this shows real understanding."],
    ["6. Check", "\"Does that make sense?\" / \"Want me to go deeper on any part?\""],
  ],
};

const METHODS = [
  ["Comprehensible input", "Listen and read a LOT of content you understand ~80-90%. This is the engine of acquisition (Stephen Krashen). Podcasts, YouTube, series with subtitles in the target language."],
  ["Spaced repetition (SRS)", "Review words just before you forget them. Use Anki: 10-20 new cards/day, review every day. Put whole sentences, not single words."],
  ["Shadowing", "Play a short audio clip and repeat it at the same time, copying rhythm, stress and intonation. Best method for accent. 10 min/day."],
  ["Sentence mining", "When you meet a useful sentence with ONE new word, save it to Anki. You learn words in context."],
  ["Output + correction", "Write a short text daily and get it corrected (that's my job!). Rewrite the corrected version out loud."],
  ["Self-talk", "Describe what you are doing in your head in English: 'Now I'm opening the terminal…'. Free speaking practice, all day."],
  ["Bidirectional translation", "Translate a short English text to Spanish, then days later back to English and compare. Shows the gaps (Luca Lampariello's method)."],
  ["Frequency first (80/20)", "The top ~2000-3000 words cover most daily speech. Learn them first; that's why this site goes A1→C2 in order."],
  ["One language at a time (at the start)", "Reach solid B2 in English before starting Portuguese. Then languages from the same family (PT → IT → FR) speed each other up. Tagalog is a different family: give it more time."],
  ["Consistency > intensity", "30-60 minutes every day beats 5 hours on Sunday. Never break the chain twice."],
];

const RESOURCES = [
  ["Word lists (A1→C2)", "Oxford 3000 / 5000 (with CEFR levels)", "https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000"],
  ["Word lists (A1→C2)", "English Vocabulary Profile (Cambridge)", "https://www.englishprofile.org/wordlists"],
  ["Listening (all levels)", "BBC Learning English — 6 Minute English (UK)", "https://www.bbc.co.uk/learningenglish"],
  ["Listening (B1+)", "All Ears English podcast (US)", "https://www.allearsenglish.com/"],
  ["American accent", "Rachel's English (YouTube)", "https://www.youtube.com/@rachelsenglish"],
  ["British accent", "English with Lucy (YouTube)", "https://www.youtube.com/@EnglishwithLucy"],
  ["Pronunciation in context", "YouGlish — hear any word in real videos (US/UK)", "https://youglish.com/"],
  ["Pronunciation", "Forvo — words spoken by natives", "https://forvo.com/"],
  ["Business English", "Business English Pod", "https://www.businessenglishpod.com/"],
  ["Tech podcasts (B2+)", "Software Engineering Daily", "https://softwareengineeringdaily.com/"],
  ["Tech podcasts (B2+)", "The Changelog", "https://changelog.com/podcast"],
  ["Tech podcasts (B2+)", "Syntax.fm (web dev)", "https://syntax.fm/"],
  ["Lectures (B2+)", "MIT OpenCourseWare / CS50 (Harvard)", "https://cs50.harvard.edu/"],
  ["Talks (B2+)", "TED / TEDx Talks (with transcripts)", "https://www.ted.com/talks"],
  ["Flashcards", "Anki (free spaced repetition)", "https://apps.ankiweb.net/"],
  ["Speaking with people", "italki (tutors) / Tandem / HelloTalk (exchange)", "https://www.italki.com/"],
  ["Polyglot inspiration", "Steve Kaufmann — lingosteve (YouTube)", "https://www.youtube.com/@Thelinguist"],
];

const DAILY = [
  // [id, icon, title, minutes, what to do, pastel]
  ["listen", "headphones", "Listening", 15, "A podcast or video in English", "#cdeaf6"],
  ["shadow", "voice", "Shadowing", 10, "Copy the accent, rhythm and melody", "#ddd5ff"],
  ["vocab", "cards", "Vocabulary", 10, "Review your flashcards", "#fff1b3"],
  ["write", "pen", "Writing", 10, "5 to 10 sentences in your journal", "#ffd6e0"],
  ["speak", "mic", "Speaking", 10, "Speaking lab or Explain anything", "#d3f3dc"],
  ["tech", "code", "Tech English", 5, "Use one new phrase at work", "#ffe2c6"],
];

// Shared lesson logic (no DOM): used by the lesson page and by tools/make-audio.mjs,
// so every sentence a deep lesson can speak gets a recording.
//
// A deep lesson (DEEP["starter:4"]) is { goals: [..], blocks: [..], more: [[question, answers]] }.
// Block kinds:
//   rule     { k, h, p }                       a heading and an explanation (rich text)
//   table    { k, h, cols, rows, say }         a table; `say` = index of the column to speak (each cell gets audio)
//   conj     { k, h, tabs: { Positive: [[subject, rest]], ... } }   pronoun-by-pronoun forms, switchable tabs
//   mistakes { k, rows: [[wrong, right, why]] } typical errors of Spanish speakers
//   examples { k, h, items }                   sentences with audio, every word clickable
//   tip      { k, p }                          a short highlighted note
//   pick     { k, h, items: [[sentence with ___, "opt1|opt2", answer]] }   tap the right word
//   build    { k, h, items: [sentence] }       tap the words in the right order
//   sort     { k, h, bins: [..], items: [[word, bin]] }  put each word in its group
//   cards    { k, h, items: [[word, note, colour?]] }   tap to hear; optional colour swatch
//   numbers  { k, h, max }                     slider: digits ↔ words, with audio
//   spell    { k, h, sample }                  type a word, hear each letter
//   clock    { k, h }                          set a time, read it two ways

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function numWords(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
  if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " and " + numWords(n % 100) : "");
  if (n < 1e6) return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? (n % 1000 < 100 ? " and " : " ") + numWords(n % 1000) : "");
  return numWords(Math.floor(n / 1e6)) + " million" + (n % 1e6 ? " " + numWords(n % 1e6) : "");
}
// "It's ten past three." and "It's three ten." for a time on a 12-hour clock (minutes in steps of 5)
function clockPhrases(h, m) {
  const H = (x) => ONES[((x - 1) % 12) + 1] || "twelve";
  const hh = h % 12 || 12;
  let a;
  if (m === 0) a = `It's ${H(hh)} o'clock.`;
  else if (m === 15) a = `It's a quarter past ${H(hh)}.`;
  else if (m === 30) a = `It's half past ${H(hh)}.`;
  else if (m === 45) a = `It's a quarter to ${H(hh + 1)}.`;
  else if (m < 30) a = `It's ${numWords(m)} past ${H(hh)}.`;
  else a = `It's ${numWords(60 - m)} to ${H(hh + 1)}.`;
  const b = m === 0 ? `It's ${H(hh)}.` : `It's ${H(hh)} ${m < 10 ? "oh " + ONES[m] : numWords(m)}.`;
  return [a, b];
}
const fillBlank = (s, ans) => s.replace(/_{2,}/, ans);

// every text a deep lesson may speak
function deepSpeakables(d) {
  const out = [];
  for (const b of d.blocks || []) {
    if (b.k === "table" && b.say != null) b.rows.forEach((r) => out.push(r[b.say]));
    if (b.k === "rule" && b.ex) out.push(...b.ex);
    if (b.k === "conj") Object.values(b.tabs).forEach((rows) => rows.forEach(([s, r]) => out.push(s + " " + r)));
    if (b.k === "mistakes") b.rows.forEach((r) => out.push(r[1]));
    if (b.k === "examples" || b.k === "build") out.push(...b.items);
    if (b.k === "pick") b.items.forEach(([s, , a]) => out.push(fillBlank(s, a)));
    if (b.k === "sort" || b.k === "cards") b.items.forEach(([w]) => out.push(w));
    if (b.k === "numbers") for (let n = 0; n <= (b.max || 100); n++) out.push(numWords(n));
    if (b.k === "spell") out.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    if (b.k === "clock") for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m += 5) out.push(...clockPhrases(h, m));
  }
  return out;
}

if (typeof module !== "undefined") module.exports = { numWords, clockPhrases, fillBlank, deepSpeakables };

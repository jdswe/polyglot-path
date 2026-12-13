// The app's own voice: pre-recorded neural audio (Piper, US "lessac" and UK "alan"), no browser speech.
// tools/make-audio.mjs uses the same speechText() and audioId() to name the files, so both sides always agree.

// what is actually read aloud: drop "→ explanations", (notes), marks and /ipa/ symbols
function speechText(text) {
  return String(text).split("→")[0]
    .replace(/\(.*?\)|[✗✓↘↗]/g, "")
    .replace(/\/[^/\s][^/]*?\//g, (m) => (/[ɑæɐəɛɪʊʌɔθðʃʒŋɹːˈˌɜɒʔɚɝʤʧɡ]/.test(m) ? "" : m)) // drop /ipa/ only, keep "he/she/it"
    .replace(/\s+/g, " ").trim();
}
// file name for a text: FNV-1a hash, 8 hex chars
function audioId(text) {
  let h = 0x811c9dc5;
  for (const ch of speechText(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
// words a learner can click one by one (same pattern as wordify in app.js)
const WORD_RE = /[A-Za-zÀ-ÿ'’]+(?:-[A-Za-zÀ-ÿ'’]+)*/g;

if (typeof module !== "undefined") module.exports = { speechText, audioId, WORD_RE };

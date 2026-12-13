// Records the app's own voice with Piper: every sentence and every clickable word, in US and UK English.
// Usage: node tools/make-audio.mjs            (only records what is missing; safe to re-run after adding lessons)
// Output: site/audio/us/<id>.mp3, site/audio/uk/<id>.mp3, site/audio/manifest.js
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { Mp3Encoder } from "@breezystack/lamejs";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site"), TOOLS = path.join(ROOT, "tools");
const PIPER = path.join(TOOLS, "piper/piper"), PHONEMIZE = path.join(TOOLS, "piper/piper_phonemize");
const TMP = fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "pp-audio-"));

// ---- load the site's data exactly as the browser does
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const deepFiles = fs.readdirSync(path.join(SITE, "lessons")).filter((f) => f.endsWith(".js")).map((f) => "lessons/" + f);
for (const f of ["data.js", "phonics.js", "course-1.js", "course-2.js", "lesson-core.js", ...deepFiles])
  vm.runInContext(fs.readFileSync(path.join(SITE, f), "utf8").replace(/^(const|let) /gm, "var "), ctx);
const { speechText, audioId, WORD_RE } = require(path.join(SITE, "audio.js"));

// ---- collect texts: [text, accents]
const both = new Set(), usOnly = new Set(), ukOnly = new Set();
const add = (t, set = both) => { const s = speechText(t); if (s && /[A-Za-z0-9]/.test(s)) set.add(s); };
const addWords = (t) => { for (const w of speechText(t).match(WORD_RE) || []) add(w.replace(/^['’]+|['’]+$/g, "")); };
const addAll = (t) => { add(t); addWords(t); };

// deep lessons: every speakable line, plus single words of examples and rules, plus extra quiz questions
for (const [key, d] of Object.entries(ctx.DEEP || {})) {
  const [lid, i] = key.split(":"); const t = ctx.COURSE.find((l) => l.id === lid).topics[+i];
  t.p = [...t.p, ...(d.more || [])];
  for (const x of ctx.deepSpeakables(d)) add(String(x));
  for (const b of d.blocks) { if (b.k === "examples") b.items.forEach((x) => addAll(x)); if (b.k === "rule") addWords(b.p); }
}
for (const lv of ctx.COURSE) for (const t of lv.topics) {
  t.e.forEach((x) => addAll(x)); addWords(t.x);
  for (const [q] of t.p) add(q.replace(/_+/g, "blank"));
}
for (const s of ctx.PHONICS_STEPS) (s.drill || []).forEach((x) => addAll(x));
for (const r of [...ctx.VOWELS, ...ctx.CONSONANTS]) r[2].split(",").forEach((w) => add(w.trim()));
for (const p of ctx.MINIMAL_PAIRS) p.forEach((w) => add(w));
for (const [, s] of ctx.SPEAK_SENTENCES) addAll(s);
for (const [, p] of ctx.EXPLAIN_TOOLS) add(p);
for (const [t, , e] of ctx.TECH.vocab) { add(t); add(e); }
for (const [, p] of ctx.TECH.phrases) add(p);
for (const [, us, uk] of ctx.ACCENTS) { add(us, usOnly); add(uk, ukOnly); }
for (const lvl of Object.values(ctx.LANGS.en.words)) for (const [w, ex] of lvl) { add(w); addAll(ex); }

// ---- what the voice actually reads (the file is still named after the on-screen text)
function synthText(s) {
  if (/^([A-Z] )+[A-Z]$/.test(s)) return s.split(" ").join(", ") + "."; // spelled letters: "A, B, C."
  if (/^[A-Za-z]$/.test(s)) return s.toUpperCase() + "."; // one letter alone, said as its name
  return s.replace(/\S+\s*=\s*/g, "")           // "@ = at · . = dot" → "at · dot"
    .replace(/\s*[·—–]\s*/g, ", ").replace(/\s*\/\s*/g, ", ")
    .replace(/_+/g, "blank").replace(/…/g, ".").replace(/^[,\s]+|[,\s]+$/g, "");
}

// ---- WAV (16-bit mono) → MP3 48 kbps
function wavToMp3(wavFile, mp3File) {
  const buf = fs.readFileSync(wavFile);
  let off = 12, rate = 22050, data = null;
  while (off < buf.length) {
    const id = buf.toString("ascii", off, off + 4), size = buf.readUInt32LE(off + 4);
    if (id === "fmt ") rate = buf.readUInt32LE(off + 12);
    if (id === "data") { data = new Int16Array(buf.buffer.slice(buf.byteOffset + off + 8, buf.byteOffset + off + 8 + size)); break; }
    off += 8 + size;
  }
  const enc = new Mp3Encoder(1, rate, 48), out = [];
  for (let i = 0; i < data.length; i += 1152) { const b = enc.encodeBuffer(data.subarray(i, i + 1152)); if (b.length) out.push(Buffer.from(b)); }
  const end = enc.flush(); if (end.length) out.push(Buffer.from(end));
  fs.writeFileSync(mp3File, Buffer.concat(out));
}

// very short inputs (a letter, one or two words) come out clipped with default settings:
// record them slower and with less randomness
const isShort = (t) => synthText(t).split(/\s+/).length <= 2;
const SHORT_FLAGS = ["--length_scale", "1.35", "--noise_scale", "0.35", "--noise_w", "0.3", "--sentence_silence", "0.15"];
const REDO_SHORT = process.argv.includes("--redo-short");

function record(accent, texts) {
  const dir = path.join(SITE, "audio", accent); fs.mkdirSync(dir, { recursive: true });
  if (REDO_SHORT) for (const t of texts) if (isShort(t)) fs.rmSync(path.join(dir, audioId(t) + ".mp3"), { force: true });
  const todo = [...texts].filter((t) => !fs.existsSync(path.join(dir, audioId(t) + ".mp3")));
  console.log(`${accent}: ${texts.size} texts, ${todo.length} to record`);
  if (!todo.length) return;
  const wav = (t) => path.join(TMP, accent + "-" + audioId(t) + ".wav");
  let lines;
  if (accent === "us") {
    for (const short of [false, true]) {
      const part = todo.filter((t) => isShort(t) === short); if (!part.length) continue;
      lines = part.map((t) => JSON.stringify({ text: synthText(t), output_file: wav(t) }));
      execFileSync(PIPER, ["-m", path.join(TOOLS, "voices/en_US-lessac-medium.onnx"), "--json-input", "-q", ...(short ? SHORT_FLAGS : [])], { input: lines.join("\n") + "\n", maxBuffer: 1 << 28, stdio: ["pipe", "ignore", "inherit"] });
    }
  } else {
    // the UK voice uses Piper 1.5 two-letter phonemes: phonemize here, map diphthongs to private characters, run in text mode
    const pua = JSON.parse(fs.readFileSync(path.join(TOOLS, "voices/en_GB-alan-medium.pua.json"), "utf8"));
    const ph = execFileSync(PHONEMIZE, ["-l", "en-gb-x-rp", "--espeak_data", path.join(TOOLS, "piper/espeak-ng-data"), "-j", "--allow_missing_phonemes"],
      { input: todo.map((t) => JSON.stringify({ text: synthText(t) })).join("\n") + "\n", maxBuffer: 1 << 28 }).toString().trim().split("\n").map((l) => JSON.parse(l));
    if (ph.length !== todo.length) throw new Error(`phonemizer returned ${ph.length} lines for ${todo.length} texts`);
    const ukLine = (t, i) => { let s = ph[i].phonemes.join(""); for (const [k, v] of Object.entries(pua)) s = s.split(k).join(v); return JSON.stringify({ text: s, output_file: wav(t) }); };
    for (const short of [false, true]) {
      lines = todo.map((t, i) => (isShort(t) === short ? ukLine(t, i) : null)).filter(Boolean); if (!lines.length) continue;
      execFileSync(PIPER, ["-m", path.join(TOOLS, "voices/en_GB-alan-medium.onnx"), "-c", path.join(TOOLS, "voices/en_GB-alan-medium.loadable.json"), "--json-input", "-q", ...(short ? SHORT_FLAGS : [])],
        { input: lines.join("\n") + "\n", maxBuffer: 1 << 28, stdio: ["pipe", "ignore", "inherit"] });
    }
  }
  let n = 0;
  for (const t of todo) { const w = wav(t); if (fs.existsSync(w)) { wavToMp3(w, path.join(dir, audioId(t) + ".mp3")); fs.rmSync(w); n++; } else console.warn("  missing:", t); }
  console.log(`  ${accent}: recorded ${n}`);
}

record("us", new Set([...both, ...usOnly]));
record("uk", new Set([...both, ...ukOnly]));
fs.rmSync(TMP, { recursive: true, force: true });

// ---- manifest: which ids exist for each accent
const ids = (a) => fs.readdirSync(path.join(SITE, "audio", a)).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, 8)).sort().join(" ");
fs.writeFileSync(path.join(SITE, "audio/manifest.js"),
  `// generated by tools/make-audio.mjs — do not edit\nconst AUDIO_HAVE = { us: new Set("${ids("us")}".split(" ")), uk: new Set("${ids("uk")}".split(" ")) };\n`);
console.log("manifest written");

// ---------- helpers ----------
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const today = () => new Date().toISOString().slice(0, 10);

// inline SVG icon from the sprite in index.html
const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;

// ---------- text to speech ----------
// ---------- the app's own voice: pre-recorded neural audio (audio.js + audio/manifest.js), never the browser reader
// speed setting → playback rate (pitch stays natural)
const RATE = { "0.6": 0.72, "0.85": 0.88, "1": 1 };
const player = new Audio(); player.preservesPitch = true;
player.onplay = () => document.dispatchEvent(new CustomEvent("voice", { detail: { on: true } }));
player.onended = player.onpause = () => document.dispatchEvent(new CustomEvent("voice", { detail: { on: false } }));
function say(text, lang) {
  const accent = (lang || $("#accent").value) === "en-GB" ? "uk" : "us";
  const id = audioId(text);
  if (!speechText(text)) return;
  const H = typeof AUDIO_HAVE !== "undefined" ? AUDIO_HAVE : null, other = accent === "us" ? "uk" : "us";
  const have = H?.[accent]?.has(id) ? accent : H?.[other]?.has(id) ? other : null; // fall back to the other accent
  if (!have) return noAudio();
  player.pause(); player.src = `audio/${have}/${id}.mp3`;
  player.playbackRate = RATE[$("#rate").value] || 0.88;
  player.play().catch(() => {});
}
// shown when a text has no recording yet (e.g. a language that has no voice yet)
function noAudio() {
  if (document.getElementById("voiceHelp")) return;
  const d = document.createElement("div"); d.id = "voiceHelp"; d.className = "toast"; d.setAttribute("role", "status");
  d.innerHTML = `<b>${ic("speaker")}No recording for this yet</b><span>Recordings exist for every English lesson, word and example. Other languages come later.</span><button class="btn" type="button">OK</button>`;
  d.querySelector("button").onclick = () => d.remove();
  document.body.append(d); setTimeout(() => d.remove(), 4000);
}
// ---------- text formatting ----------
function rich(s) {
  return esc(s)
    // only real phonetic symbols become chips, so "he/she/it" stays plain text
    .replace(/\/([^/\s][^/]{0,14})\//g, (m, x) => (/[ɑæɐəɛɪʊʌɔθðʃʒŋɹːˈˌɜɒʔɚɝʤʧɡ]/.test(x) ? `<span class="ipa-chip">/${x}/</span>` : m))
    .replace(/(^|[\s(])'([^']{1,28})'/g, '$1<span class="wtag">$2</span>')
    .replace(/\b([A-Z]{2,}[a-z]*[A-Z]+[a-z]*|[A-Z]{3,})\b/g, '<b class="caps">$1</b>');
}
// a paragraph becomes short separate points (one idea per line), easier to read than a block of text
function splitSentences(s) {
  return String(s).split(/(?<=[.!?])\s+(?=[A-Z0-9'“"(¿¡\-])/).map((x) => x.trim()).filter(Boolean);
}
function points(s) {
  const parts = splitSentences(s);
  return parts.length < 2 ? `<p class="pt-one">${rich(s)}</p>` : `<ul class="pts">${parts.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>`;
}

// any element with class "say" speaks its data-say (or its text) on click; the innermost one wins
document.addEventListener("click", (e) => {
  const el = e.target.closest(".say");
  if (el) { e.preventDefault(); say(el.dataset.say || el.textContent, el.dataset.lang); el.classList.remove("said"); void el.offsetWidth; el.classList.add("said"); }
});
// wrap every word inside `root` in its own clickable span, so learners can hear one word at a time
function wordify(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest(".w, .play, svg, .ipa-chip") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const parts = n.textContent.split(/([A-Za-zÀ-ÿ'’]+(?:-[A-Za-zÀ-ÿ'’]+)*)/);
    if (parts.length < 2) continue;
    const frag = document.createDocumentFragment();
    const H = typeof AUDIO_HAVE !== "undefined" ? AUDIO_HAVE : null;
    const has = (w) => !H || H.us.has(audioId(w)) || H.uk.has(audioId(w)); // only words with a recording become clickable
    parts.forEach((p, i) => {
      const m = p.match(/^(['’]*)(.*?)(['’]*)$/), w = m[2];
      if (i % 2 && w && has(w)) { if (m[1]) frag.append(m[1]); const s = document.createElement("span"); s.className = "say w"; s.textContent = w; s.title = "Hear “" + w + "”"; frag.append(s); if (m[3]) frag.append(m[3]); }
      else if (p) frag.append(p);
    });
    n.replaceWith(frag);
  }
}
const sayWords = (list) => list.split(",").map((w) => `<span class="say">${esc(w.trim())}</span>`).join(", ");

// counts every practice action per day (feeds the Progress calendar)
function bumpDay(kind) { const a = store.get("activity", {}); const t = today(); a[t] = a[t] || {}; a[t][kind] = (a[t][kind] || 0) + 1; store.set("activity", a); }
const knownKey = (lang, w) => lang + ":" + w;

// navigation lives in course-ui.js (showView)
$("#accent").value = store.get("accent", "en-US");
$("#accent").addEventListener("change", (e) => store.set("accent", e.target.value));

// ---------- TODAY: checklist + streak ----------
function renderDaily() {
  const log = store.get("log", {});
  const done = log[today()] || [];
  $("#dailyList").innerHTML = DAILY.map(([id, icon, title, mins, what, color]) => `
    <li><button class="block ${done.includes(id) ? "done" : ""}" data-id="${id}" style="--c:${color}" aria-pressed="${done.includes(id)}">
      <span class="block-ico">${ic(icon)}</span>
      <span class="block-body"><b>${title}</b><small>${what}</small></span>
      <span class="block-min">${mins} min</span>
      <span class="block-check">${ic("check")}</span></button></li>`).join("");
  $("#doneCount").textContent = done.length;
  const left = DAILY.filter((x) => !done.includes(x[0])).reduce((n, x) => n + x[3], 0);
  if ($("#minsLeft")) $("#minsLeft").textContent = left;
  const ring = $("#ringFill"); if (ring) { const c = 2 * Math.PI * 50; ring.style.strokeDasharray = c; ring.style.strokeDashoffset = c * (1 - done.length / DAILY.length); }
  // streak: consecutive days (ending today or yesterday) with at least 3 blocks done
  let streak = 0, d = new Date();
  if ((log[today()] || []).length < 3) d.setDate(d.getDate() - 1);
  while ((log[d.toISOString().slice(0, 10)] || []).length >= 3) { streak++; d.setDate(d.getDate() - 1); }
  $("#streakNum").textContent = streak;
}
$("#dailyList").addEventListener("click", (e) => {
  const li = e.target.closest("[data-id]"); if (!li) return;
  const log = store.get("log", {}); const t = today(); const set = new Set(log[t] || []);
  set.has(li.dataset.id) ? set.delete(li.dataset.id) : set.add(li.dataset.id);
  log[t] = [...set]; store.set("log", log); renderDaily();
});
renderDaily();

$("#cefrGrid").innerHTML = Object.entries(CEFR).map(([lvl, c]) => `
  <div class="card"><h3>${lvl}: ${c.name} <small class="uk">${c.hours}</small></h3>
  <b>You can:</b><ul>${c.can.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
  <b>Grammar:</b> <span class="uk">${c.grammar.map(esc).join(" · ")}</span></div>`).join("");

// ---------- SOUNDS ----------
$("#stepsList").innerHTML = PHONICS_STEPS.map((s) => `
  <div class="card"><h3>Step ${s.id}. ${esc(s.title)}</h3>${points(s.text)}
  ${s.drill.length ? `<div class="drill">${s.drill.map((d) => `<span class="say" data-say="${esc(d)}">${ic("speaker")}${esc(d)}</span>`).join("")}</div>` : ""}</div>`).join("");

const soundTable = (rows, kind) => `<tr><th>Sound</th><th>Examples (click)</th><th>How to move your mouth</th><th>For Spanish speakers</th></tr>` +
  rows.map(([ipa, name, ex, mouth, tip, uk]) => `<tr class="${kind}">
    <td><span class="ipa">/${esc(ipa)}/</span><br><small>${esc(name)}</small></td>
    <td>${sayWords(ex)}</td>
    <td>${esc(mouth)}${uk ? `<br><span class="uk"><b class="tag-uk">UK</b> ${esc(uk)}</span>` : ""}</td>
    <td class="tip">${esc(tip)}</td></tr>`).join("");
$("#vowelTable").innerHTML = soundTable(VOWELS, "vowel");
$("#consTable").innerHTML = soundTable(CONSONANTS, "cons");

// ---------- EAR TRAINING ----------
let ear = { pair: null, answer: null, right: 0, total: 0, answered: true };
function newEar() {
  ear.pair = MINIMAL_PAIRS[Math.floor(Math.random() * MINIMAL_PAIRS.length)];
  ear.answer = ear.pair[Math.random() < 0.5 ? 0 : 1];
  ear.answered = false;
  $("#earChoices").innerHTML = ear.pair.map((w) => `<button data-w="${esc(w)}">${esc(w)}</button>`).join("");
  $("#earFeedback").textContent = ""; $("#earFeedback").className = "feedback";
  say(ear.answer);
}
$("#earPlay").addEventListener("click", () => (ear.answered ? newEar() : say(ear.answer)));
$("#earChoices").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || ear.answered) return;
  ear.answered = true; ear.total++;
  const ok = b.dataset.w === ear.answer; if (ok) ear.right++;
  const es = store.get("earStats", {}); const key = ear.pair.join("/");
  es[key] = es[key] || { r: 0, w: 0 }; es[key][ok ? "r" : "w"]++; store.set("earStats", es);
  bumpDay("ear");
  $("#earFeedback").className = "feedback " + (ok ? "good" : "bad");
  $("#earFeedback").innerHTML = ok ? `${ic("check")} Correct: "${esc(ear.answer)}"` :
    `${ic("x")} It was "${esc(ear.answer)}". Listen to both: <span class="say">${esc(ear.pair[0])}</span> / <span class="say">${esc(ear.pair[1])}</span>`;
  $("#earScore").textContent = `${ear.right} / ${ear.total}`;
  $("#earPlay").textContent = "Next word";
});

// ---------- SPEECH RECOGNITION ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen({ continuous = false, onText, onEnd }) {
  if (!SR) { alert("Speech recognition needs Chrome or Edge."); return null; }
  const r = new SR();
  r.lang = $("#accent").value; r.interimResults = true; r.continuous = continuous;
  let finalText = "";
  r.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) finalText += e.results[i][0].transcript + " ";
      else interim += e.results[i][0].transcript;
    }
    onText(finalText + interim, finalText);
  };
  r.onerror = (e) => console.warn("speech error", e.error);
  r.onend = () => onEnd && onEnd(finalText.trim());
  r.start();
  return r;
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);

// ---------- SPEAKING LAB ----------
$("#speakSel").innerHTML = SPEAK_SENTENCES.map(([l, s], i) => `<option value="${i}">${l}: ${esc(s.slice(0, 45))}…</option>`).join("");
const curSentence = () => SPEAK_SENTENCES[$("#speakSel").value][1];
const showTarget = () => { $("#speakTarget").textContent = curSentence(); $("#speakHeard").textContent = "…"; $("#speakResult").innerHTML = ""; };
$("#speakSel").addEventListener("change", showTarget); showTarget();
$("#speakListen").addEventListener("click", () => say(curSentence()));
$("#speakRec").addEventListener("click", () => {
  $("#speakRec").innerHTML = `${ic("record")}Listening…`;
  listen({
    onText: (t) => ($("#speakHeard").textContent = t),
    onEnd: (heard) => {
      $("#speakRec").innerHTML = `${ic("mic")}Speak`;
      const got = new Set(norm(heard));
      const words = curSentence().split(/\s+/);
      const hits = words.filter((w) => got.has(norm(w)[0])).length;
      const pct = Math.round((hits / words.length) * 100);
      if (heard) {
        const miss = store.get("missWords", {});
        words.filter((w) => !got.has(norm(w)[0])).forEach((w) => { const k = norm(w)[0]; if (k) miss[k] = (miss[k] || 0) + 1; });
        words.filter((w) => got.has(norm(w)[0])).forEach((w) => { const k = norm(w)[0]; if (miss[k]) miss[k] = Math.max(0, miss[k] - 1); });
        store.set("missWords", miss);
        const sl = store.get("speakLog", []); sl.push({ d: today(), pct }); store.set("speakLog", sl); bumpDay("speak");
      }
      $("#speakResult").className = "feedback " + (pct >= 85 ? "good" : "bad");
      $("#speakResult").innerHTML = `${pct}% understood · ` + words.map((w) =>
        got.has(norm(w)[0]) ? `<span class="w-ok">${esc(w)}</span>` : `<span class="w-miss say">${esc(w)}</span>`).join(" ") +
        (pct < 100 ? `<br><small>Click the red words to hear them, then try again.</small>` : " Perfect!");
    },
  });
});

// ---------- EXPLAIN ANYTHING ----------
let exRec = null, exTick = null, exStop = null;
const FILLERS = ["um", "uh", "eh", "em", "ehm", "erm", "mmm"];
function newPrompt() {
  const [cat, p] = EXPLAIN_PROMPTS[Math.floor(Math.random() * EXPLAIN_PROMPTS.length)];
  $("#exPrompt").textContent = `[${cat}] ${p}`;
}
$("#exNew").addEventListener("click", () => { $("#exScript").innerHTML = ""; newPrompt(); }); newPrompt();
$("#exTeach").addEventListener("click", () => {
  const topic = $("#exTopic").value.trim(); if (!topic) return $("#exTopic").focus();
  $("#exPrompt").textContent = `[Teach] Explain "${topic}" as a short podcast episode, from memory.`;
  $("#exTime").value = "120";
  $("#exScript").innerHTML = `<b>Script structure</b> (speak, don't read):<ol>
    <li><b>Hook (10 s):</b> "Have you ever wondered how/why…?"</li>
    <li><b>Context (15 s):</b> "Today I'm going to explain ${esc(topic)} in simple words."</li>
    <li><b>Key point 1, 2, 3 (60 s):</b> "First… The second thing is… And finally…"</li>
    <li><b>Example or analogy (20 s):</b> "Think of it like…"</li>
    <li><b>Takeaway (15 s):</b> "So, the main idea is… If you remember one thing, remember…"</li></ol>`;
});
$("#exStart").addEventListener("click", () => {
  if (exStop) { exStop(); return; }
  const total = +$("#exTime").value; let left = total; const started = Date.now();
  $("#exTranscript").value = ""; $("#exStart").textContent = "⏹ Stop";
  let shouldRun = true, saved = "";
  const start = () => (exRec = listen({
    continuous: true,
    onText: (t) => ($("#exTranscript").value = (saved + " " + t).trim()),
    onEnd: (finalText) => { saved = (saved + " " + finalText).trim(); if (shouldRun && left > 0) start(); else finish(); },
  }));
  const finish = () => {
    clearInterval(exTick); exRec = null; exStop = null; $("#exStart").innerHTML = `${ic("mic")}Start speaking`; $("#exTimer").textContent = "Done";
    const txt = $("#exTranscript").value; const words = norm(txt);
    const mins = Math.max((Date.now() - started) / 60000, 0.1);
    const fillers = words.filter((w) => FILLERS.includes(w)).length;
    const wpm = Math.round(words.length / mins);
    $("#exStats").innerHTML = `${ic("chart")} ${words.length} words · <b>${wpm} words/min</b> (natives: 130-160) · fillers: ${fillers} · different words: ${new Set(words).size}`;
    if (words.length > 5) { const hist = store.get("explainLog", []); hist.push({ d: today(), wpm, words: words.length, fillers }); store.set("explainLog", hist); bumpDay("explain"); }
  };
  if (!start()) { $("#exStart").innerHTML = `${ic("mic")}Start speaking`; return; }
  exStop = () => { shouldRun = false; left = 0; clearInterval(exTick); exRec && exRec.stop(); };
  exTick = setInterval(() => {
    left--; $("#exTimer").textContent = left + " s";
    if (left <= 0) exStop();
  }, 1000);
});
$("#exCopy").addEventListener("click", () => {
  const msg = `Please correct my speaking.\nPrompt: ${$("#exPrompt").textContent}\n${$("#exStats").textContent}\nTranscript:\n${$("#exTranscript").value}`;
  navigator.clipboard.writeText(msg).then(() => ($("#exCopy").innerHTML = `${ic("check")}Copied to clipboard`));
});
$("#exTools").innerHTML = `<tr><th>When</th><th>Say (click to hear)</th></tr>` +
  EXPLAIN_TOOLS.map(([w, p]) => `<tr><td><b>${esc(w)}</b></td><td><span class="say">${esc(p)}</span></td></tr>`).join("");
$("#exFramework").innerHTML = TECH.explain.map(([s, d]) => `<tr><td><b>${esc(s)}</b></td><td>${esc(d)}</td></tr>`).join("");

// ---------- ACCENTS ----------
$("#accentTable").innerHTML = `<tr><th>Topic</th><th><b class="tag-us">US</b> American</th><th><b class="tag-uk">UK</b> British</th><th>Note</th></tr>` +
  ACCENTS.map(([t, us, uk, n]) => `<tr><td>${esc(t)}</td>
    <td><span class="say" data-lang="en-US">${esc(us)}</span></td>
    <td><span class="say" data-lang="en-GB">${esc(uk)}</span></td><td class="uk">${esc(n)}</td></tr>`).join("");

// ---------- VOCAB ----------
$("#langSel").innerHTML = Object.entries(LANGS).map(([k, l]) => `<option value="${k}">${l.name}</option>`).join("");
$("#levelSel").innerHTML = Object.keys(CEFR).map((l) => `<option>${l}</option>`).join("");
let cardIdx = 0, cardMode = false, cardFlip = false;
function renderVocab() {
  const lang = LANGS[$("#langSel").value]; const lvl = $("#levelSel").value;
  const words = lang.words[lvl] || [];
  const voice = lang.voices[0] === "en-US" ? undefined : lang.voices[0];
  $("#langNote").textContent = lang.status === "active" ? "" :
    `${lang.name} is planned for later. Focus on English first (goal: solid B2). Starter words are here as a preview.`;
  if (!words.length) { $("#vocabOut").innerHTML = `<p class="note">Level ${lvl} for ${lang.name} will be added when you reach it.</p>`; return; }
  if (cardMode) {
    const [w, ex] = words[cardIdx % words.length];
    $("#vocabOut").innerHTML = `<div class="flip-wrap"><div class="flip ${cardFlip ? "flipped" : ""}" id="flash" tabindex="0" role="button" aria-label="Flip card">
        <div class="face front"><span class="fw">${esc(w)}</span><small>Say it out loud, then flip</small></div>
        <div class="face back"><span class="fx">${esc(ex)}</span><small>${esc(w)}</small></div></div></div>
      <div class="row"><button class="btn" id="cardLearn">Still learning</button><button class="btn primary" id="cardKnow">I know it</button>
        ${store.get("known", {})[knownKey($("#langSel").value, w)] ? `<span class="known-yes">${ic("check")}Known</span>` : ""}</div>
      <div class="row"><button id="prevC">Previous</button><button class="say" data-say="${esc(w)}" ${voice ? `data-lang="${voice}"` : ""}>${ic("speaker")}</button><button id="nextC">Next</button> ${cardIdx % words.length + 1}/${words.length}</div>`;
    const flip = () => { cardFlip = !cardFlip; $("#flash").classList.toggle("flipped", cardFlip); };
    $("#flash").onclick = flip; $("#flash").onkeydown = (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), flip());
    const mark = (k) => { const kn = store.get("known", {}); const key = knownKey($("#langSel").value, w);
      if (k) kn[key] = today(); else delete kn[key]; store.set("known", kn); bumpDay("vocab"); cardIdx++; cardFlip = false; renderVocab(); };
    $("#cardKnow").onclick = () => mark(true); $("#cardLearn").onclick = () => mark(false);
    $("#prevC").onclick = () => { cardIdx = (cardIdx - 1 + words.length) % words.length; cardFlip = false; renderVocab(); };
    $("#nextC").onclick = () => { cardIdx++; cardFlip = false; renderVocab(); };
  } else {
    $("#vocabOut").innerHTML = `<div class="tablewrap"><table><tr><th>Known</th><th>Word</th><th>Example (click to hear)</th></tr>` +
      words.map(([w, ex]) => `<tr><td><input type="checkbox" class="know" data-w="${esc(w)}" aria-label="I know ${esc(w)}" ${store.get("known", {})[knownKey($("#langSel").value, w)] ? "checked" : ""}></td><td><b class="say" ${voice ? `data-lang="${voice}"` : ""}>${esc(w)}</b></td><td><span class="say" ${voice ? `data-lang="${voice}"` : ""}>${esc(ex)}</span></td></tr>`).join("") + `</table></div>`;
  }
}
$("#vocabOut").addEventListener("change", (e) => {
  if (!e.target.classList.contains("know")) return;
  const kn = store.get("known", {}); const key = knownKey($("#langSel").value, e.target.dataset.w);
  if (e.target.checked) kn[key] = today(); else delete kn[key]; store.set("known", kn); bumpDay("vocab");
});
$("#langSel").addEventListener("change", renderVocab);
$("#levelSel").addEventListener("change", () => { cardIdx = 0; renderVocab(); });
$("#cardMode").addEventListener("click", () => { cardMode = !cardMode; $("#cardMode").textContent = cardMode ? "List" : "Flashcards"; renderVocab(); });
renderVocab();

// ---------- TECH / METHODS / RESOURCES ----------
$("#techVocab").innerHTML = `<tr><th>Term</th><th>Meaning</th><th>Example</th></tr>` +
  TECH.vocab.map(([t, m, e]) => `<tr><td><b class="say">${esc(t)}</b></td><td>${esc(m)}</td><td><span class="say">${esc(e)}</span></td></tr>`).join("");
$("#techPhrases").innerHTML = `<tr><th>Situation</th><th>Say it like this</th></tr>` +
  TECH.phrases.map(([s, p]) => `<tr><td><b>${esc(s)}</b></td><td><span class="say">${esc(p)}</span></td></tr>`).join("");
$("#methodsList").innerHTML = METHODS.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3>${points(d)}</div>`).join("");
$("#resTable").innerHTML = `<tr><th>Type</th><th>Resource</th></tr>` +
  RESOURCES.map(([t, n, u]) => `<tr><td>${esc(t)}</td><td><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></td></tr>`).join("");

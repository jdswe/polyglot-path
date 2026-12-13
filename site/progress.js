// Progress dashboard: everything is computed from what was saved in localStorage while practising.
function renderProgress() {
  const known = store.get("known", {});
  const log = store.get("log", {});
  const act = store.get("activity", {});
  const exLog = store.get("explainLog", []);
  const earStats = store.get("earStats", {});
  const miss = store.get("missWords", {});
  const rulesKnown = store.get("rules", {});
  const speakLog = store.get("speakLog", []);

  // ---- per-day intensity: checklist blocks + practice actions
  const dayScore = (d) => (log[d] || []).length + Object.values(act[d] || {}).reduce((a, b) => a + b, 0) / 5;
  const days = Object.keys({ ...log, ...act }).filter((d) => dayScore(d) > 0);

  // ---- words known per level (English)
  const lang = "en";
  const levels = Object.keys(CEFR);
  const perLevel = levels.map((l) => {
    const list = (LANGS[lang].words[l] || []).map(([w]) => w);
    return [l, list.filter((w) => known[knownKey(lang, w)]).length, list.length];
  });
  const totalKnown = Object.keys(known).filter((k) => k.startsWith(lang + ":")).length;
  const rulesCount = Object.values(rulesKnown).filter(Boolean).length;
  const rulesTotal = levels.reduce((n, l) => n + CEFR[l].grammar.length, 0);
  const lastWpm = exLog.length ? exLog[exLog.length - 1].wpm : null;
  const earR = Object.values(earStats).reduce((a, s) => a + s.r, 0), earW = Object.values(earStats).reduce((a, s) => a + s.w, 0);
  const earPct = earR + earW ? Math.round((earR / (earR + earW)) * 100) : null;

  // estimated level = highest level with >= 70% of its words known and its grammar ticked
  let est = "–";
  for (const [l, k, n] of perLevel) {
    const g = CEFR[l].grammar.filter((r) => rulesKnown[l + ":" + r]).length / CEFR[l].grammar.length;
    if (n && k / n >= 0.7 && g >= 0.7) est = l; else break;
  }

  const L = store.get("learned", {});
  const lessonsDone = Object.keys(L).length, lessonsTotal = ALL_TOPICS.length;
  let courseLevel = "–";
  for (const lv of COURSE) { if (lv.topics.filter((_, i) => L[lv.id + ":" + i]).length / lv.topics.length >= 0.8) courseLevel = lv.level; else break; }
  if (courseLevel !== "–") est = courseLevel;
  $("#kpis").innerHTML = [
    [`${lessonsDone}<small>/${lessonsTotal}</small>`, "lessons learned"],
    [totalKnown, "English words known"],
    [`${rulesCount}<small>/${rulesTotal}</small>`, "grammar rules known"],
    [days.length, "days practised"],
    [lastWpm ?? "–", "words per minute (last)"],
    [earPct === null ? "–" : earPct + "%", "ear training accuracy"],
    [est, est === "–" ? "estimated level (after worksheet 01)" : "estimated level"],
  ].map(([n, l]) => `<div class="kpi"><span class="big-num">${n}</span><span>${l}</span></div>`).join("");

  // ---- calendar heatmap, 12 weeks ending today
  const cells = []; const d = new Date(); d.setDate(d.getDate() - 83 - d.getDay());
  for (let i = 0; i < 84 + new Date().getDay() + 1; i++) {
    const k = d.toISOString().slice(0, 10), s = dayScore(k);
    cells.push(`<i title="${k}: ${(log[k] || []).length} blocks" data-l="${s >= 5 ? 3 : s >= 3 ? 2 : s > 0 ? 1 : 0}"></i>`);
    d.setDate(d.getDate() + 1);
  }
  $("#heat").innerHTML = cells.join("");

  // ---- lessons per island + words per level
  $("#wordBars").innerHTML = COURSE.map((lv) => { const k = lv.topics.filter((_, i) => L[lv.id + ":" + i]).length, n = lv.topics.length;
    return `<div class="bar"><b>${lv.level}</b><div class="track"><div class="fill" style="width:${(k / n) * 100}%;--c:${lv.color}"></div></div><span>${k} / ${n} lessons</span></div>`; }).join("") +
    `<p class="note">Vocabulary words known:</p>` + perLevel.map(([l, k, n]) =>
    `<div class="bar"><b>${l}</b><div class="track"><div class="fill" style="width:${n ? (k / n) * 100 : 0}%"></div></div><span>${k} / ${n}</span></div>`).join("");

  // ---- speaking speed chart
  drawWpm(exLog.slice(-30));

  // ---- confused pairs (worst first)
  const pairs = Object.entries(earStats).map(([p, s]) => [p, s.r, s.w, s.w / (s.r + s.w)]).filter((x) => x[2] > 0).sort((a, b) => b[3] - a[3] || b[2] - a[2]);
  $("#weakPairs").innerHTML = pairs.length
    ? `<tr><th>Pair</th><th>Right</th><th>Wrong</th><th>Listen</th></tr>` + pairs.slice(0, 10).map(([p, r, w]) =>
      `<tr><td><b>${esc(p)}</b></td><td>${r}</td><td class="tip">${w}</td><td>${p.split("/").map((x) => `<span class="say">${esc(x)}</span>`).join(" / ")}</td></tr>`).join("")
    : `<tr><td class="note">No mistakes recorded yet. Do some ear training and they'll show up here.</td></tr>`;

  // ---- missed words
  const mw = Object.entries(miss).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]).slice(0, 30);
  $("#missWords").innerHTML = mw.length ? mw.map(([w, c]) => `<span class="say" data-say="${esc(w)}">${esc(w)} <small>×${c}</small></span>`).join("")
    : `<p class="note">Nothing yet. Words the speaking lab can't understand will collect here until you say them right.</p>`;

  // ---- grammar rules checklist
  $("#rules").innerHTML = levels.map((l) => `<h3>${l}: ${CEFR[l].name}</h3>` + CEFR[l].grammar.map((r) => {
    const k = l + ":" + r;
    return `<label><input type="checkbox" class="rule" data-k="${esc(k)}" ${rulesKnown[k] ? "checked" : ""}> ${esc(r)}</label>`;
  }).join("")).join("");

  // ---- recommendations
  const next = [];
  const todayDone = (log[today()] || []).length;
  if (todayDone < 3) next.push(["Today", `You've done ${todayDone} of 6 blocks. Do ${3 - todayDone} more to keep your streak.`]);
  if (pairs.length) next.push(["Ear", `You confuse <b>${esc(pairs[0][0])}</b> most. Read its sounds in the Sounds tab, then do 20 ear-training rounds.`]);
  if (mw.length) next.push(["Pronunciation", `Practise these words until the speaking lab understands them: <b>${mw.slice(0, 5).map(([w]) => esc(w)).join(", ")}</b>.`]);
  if (lastWpm !== null && lastWpm < 120) next.push(["Fluency", `Your last speed was ${lastWpm} words/min. Do one 2-minute Explain anything session a day; aim for 120+.`]);
  if (exLog.length && exLog[exLog.length - 1].fillers > 5) next.push(["Fluency", `You used ${exLog[exLog.length - 1].fillers} fillers last time. Replace "um" with "well…", "let me think…" or a short pause.`]);
  const nk = typeof nextLessonKey === "function" ? nextLessonKey() : null;
  if (nk) { const [lid, i] = nk.split(":"); const lv = COURSE.find((l) => l.id === lid);
    next.unshift(["Course", `Next lesson: <b>${esc(lv.topics[+i].t)}</b> (${lv.level}). <button class="btn link" data-open-lesson="${nk}">Open it</button>`]); }
  const lvlToStudy = perLevel.find(([, k, n]) => k < n);
  if (lvlToStudy) next.push(["Vocabulary", `Next words to learn: level <b>${lvlToStudy[0]}</b> (${lvlToStudy[1]}/${lvlToStudy[2]} known). Use Flashcards and mark the ones you know.`]);
  const ruleToStudy = levels.flatMap((l) => CEFR[l].grammar.map((r) => [l, r])).find(([l, r]) => !rulesKnown[l + ":" + r]);
  if (ruleToStudy) next.push(["Grammar", `Next rule: <b>${esc(ruleToStudy[1])}</b> (${ruleToStudy[0]}).`]);
  if (!exLog.length) next.push(["Placement", `Fill in worksheet 01 and record your first Explain anything session so we can measure your level.`]);
  $("#nextList").innerHTML = next.map(([k, t]) => `<li><b>${k}.</b> ${t}</li>`).join("");
}

function drawWpm(data) {
  const c = $("#wpmChart"), ctx = c.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
  const W = c.clientWidth, H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const max = 180, padL = 36, padB = 22;
  const y = (v) => (H - padB) - (v / max) * (H - padB - 10);
  ctx.font = "13px 'EB Garamond', Georgia, serif"; ctx.fillStyle = "#5a5a5e"; ctx.strokeStyle = "rgba(31,38,56,.14)";
  for (const v of [0, 60, 120, 180]) { ctx.beginPath(); ctx.moveTo(padL, y(v)); ctx.lineTo(W, y(v)); ctx.stroke(); ctx.fillText(v, 4, y(v) + 4); }
  // native band
  ctx.fillStyle = "rgba(47,125,109,.12)"; ctx.fillRect(padL, y(160), W - padL, y(130) - y(160));
  ctx.fillStyle = "#2f7d6d"; ctx.fillText("native range", W - 84, y(160) + 14);
  if (!data.length) { ctx.fillStyle = "#5a5a5e"; ctx.fillText("Record an Explain anything session to see your speed here.", padL + 10, H / 2); return; }
  const x = (i) => padL + 10 + (data.length === 1 ? 0 : (i / (data.length - 1)) * (W - padL - 30));
  ctx.strokeStyle = "#2b4c9b"; ctx.lineWidth = 2; ctx.beginPath();
  data.forEach((p, i) => (i ? ctx.lineTo(x(i), y(Math.min(p.wpm, max))) : ctx.moveTo(x(i), y(Math.min(p.wpm, max)))));
  ctx.stroke();
  ctx.fillStyle = "#2b4c9b";
  data.forEach((p, i) => { ctx.beginPath(); ctx.arc(x(i), y(Math.min(p.wpm, max)), 3.5, 0, 7); ctx.fill(); });
}

document.addEventListener("change", (e) => {
  if (!e.target.classList.contains("rule")) return;
  const r = store.get("rules", {}); r[e.target.dataset.k] = e.target.checked; store.set("rules", r); renderProgress();
});
$("#exportProg").addEventListener("click", () => {
  const txt = "My progress report:\n" + [...document.querySelectorAll("#kpis .kpi")].map((k) => "- " + k.innerText.replace(/\n/g, " ")).join("\n") +
    "\nNext steps the site suggests:\n" + [...document.querySelectorAll("#nextList li")].map((l) => "- " + l.innerText).join("\n") +
    "\nWords I keep missing: " + Object.entries(store.get("missWords", {})).filter(([, c]) => c > 0).map(([w]) => w).join(", ");
  navigator.clipboard.writeText(txt).then(() => ($("#exportProg").textContent = "Copied to clipboard"));
});
if ($("#progress").classList.contains("active")) renderProgress();

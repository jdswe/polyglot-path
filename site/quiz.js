// Quiz game: one question at a time, four coloured answer tiles, a timer, points for speed and streaks.
// Questions come from the course exercises; wrong options are other answers from the same island.

const TILES = [["s-tri", "t-coral"], ["s-dia", "t-sky"], ["s-cir", "t-butter"], ["s-sq", "t-mint"]];
const QUIZ_TIME = 20; // seconds per question

function buildQuestions(levelId, topicIdx) {
  const lv = COURSE.find((l) => l.id === levelId);
  const pool = [...new Set(lv.topics.flatMap((t) => t.p.map(([, a]) => a.split("|")[0])))];
  const src = topicIdx == null ? lv.topics.flatMap((t) => t.p).sort(() => Math.random() - 0.5).slice(0, 15) : lv.topics[topicIdx].p;
  return src.map(([q, a]) => {
    const right = a.split("|")[0], alts = a.split("|").map((x) => x.toLowerCase());
    // prefer distractors of similar length, so the right answer doesn't stand out
    const wrong = pool.filter((x) => !alts.includes(x.toLowerCase()))
      .sort((x, y) => Math.abs(x.length - right.length) - Math.abs(y.length - right.length) + (Math.random() - 0.5) * 6).slice(0, 3);
    while (wrong.length < 3) wrong.push(["none", "both", "it depends"][wrong.length]);
    const options = [right, ...wrong].sort(() => Math.random() - 0.5);
    return { q, right, options };
  });
}

function startQuiz(levelId, topicIdx) {
  const lv = COURSE.find((l) => l.id === levelId);
  const qs = buildQuestions(levelId, topicIdx);
  const title = topicIdx == null ? `${lv.level} island challenge` : lv.topics[topicIdx].t;
  const key = topicIdx == null ? `${levelId}:challenge` : `${levelId}:${topicIdx}`;
  const st = { i: 0, score: 0, streak: 0, best: 0, right: 0, timer: null, left: QUIZ_TIME, locked: false };
  const root = $("#quiz");
  root.style.setProperty("--c", lv.color);

  const showQ = () => {
    const q = qs[st.i]; st.left = QUIZ_TIME; st.locked = false;
    root.innerHTML = `
      <div class="qz-top">
        <a class="qz-exit" href="#/level/${levelId}">${ic("x")}Exit</a>
        <span class="qz-title">${esc(title)}</span>
        <span class="qz-count">${st.i + 1} / ${qs.length}</span>
      </div>
      <div class="qz-bar"><i id="qzBar"></i></div>
      <div class="qz-stage">
        <div class="qz-side"><span class="qz-time" id="qzTime">${QUIZ_TIME}</span><small>seconds</small></div>
        <h2 class="qz-q">${esc(q.q)} <button class="qz-say say" data-say="${esc(q.q.replace(/_+/g, "blank"))}" aria-label="Read the question">${ic("speaker")}</button></h2>
        <div class="qz-side"><span class="qz-score">${st.score}</span><small>points${st.streak > 1 ? ` · ${ic("flame")}${st.streak}` : ""}</small></div>
      </div>
      <div class="qz-grid">${q.options.map((o, k) => `
        <button class="qz-tile ${TILES[k][1]}" data-k="${k}" style="animation-delay:${k * 60}ms"><span class="qz-shape">${ic(TILES[k][0])}</span><span>${esc(o)}</span></button>`).join("")}
      </div>`;
    clearInterval(st.timer);
    const t0 = performance.now();
    st.timer = setInterval(() => {
      st.left = Math.max(0, QUIZ_TIME - (performance.now() - t0) / 1000);
      $("#qzTime").textContent = Math.ceil(st.left);
      $("#qzBar").style.width = (st.left / QUIZ_TIME) * 100 + "%";
      if (st.left <= 0) answer(-1);
    }, 100);
  };

  const answer = (k) => {
    if (st.locked) return; st.locked = true; clearInterval(st.timer);
    const q = qs[st.i], ok = k >= 0 && q.options[k] === q.right;
    let pts = 0;
    if (ok) { st.right++; st.streak++; st.best = Math.max(st.best, st.streak); pts = Math.round(500 + 500 * (st.left / QUIZ_TIME)) + (st.streak > 1 ? Math.min(st.streak - 1, 5) * 100 : 0); st.score += pts; }
    else st.streak = 0;
    root.querySelectorAll(".qz-tile").forEach((b, j) => {
      b.disabled = true;
      if (q.options[j] === q.right) b.classList.add("is-right"); else b.classList.add(j === k ? "is-wrong" : "is-dim");
    });
    const banner = document.createElement("div");
    banner.className = "qz-banner " + (ok ? "ok" : "no");
    banner.innerHTML = ok ? `<b>Correct!</b> +${pts} points${st.streak > 1 ? ` · ${ic("flame")}${st.streak} in a row` : ""}`
      : `<b>${k < 0 ? "Time's up!" : "Not quite."}</b> The answer is “${esc(q.right)}”.`;
    banner.innerHTML += `<button class="btn primary" id="qzNext">${st.i + 1 < qs.length ? "Next question" : "See results"}</button>`;
    root.appendChild(banner);
    if (ok) burst(12);
    $("#qzNext").focus();
    $("#qzNext").onclick = () => { st.i++; st.i < qs.length ? showQ() : results(); };
  };

  const results = () => {
    const pct = Math.round((st.right / qs.length) * 100);
    const xp = store.get("xp", 0) + st.score; store.set("xp", xp); updateXP();
    const bests = store.get("quizBest", {}); const prev = bests[key] || 0; if (st.score > prev) { bests[key] = st.score; store.set("quizBest", bests); }
    const sc = store.get("quizScores", {}); sc[key] = { pct, d: today() }; store.set("quizScores", sc);
    bumpDay("lesson");
    let learnedMsg = "";
    if (topicIdx != null && pct >= 80) { const L = store.get("learned", {}); if (!L[key]) { L[key] = today(); store.set("learned", L); learnedMsg = "Lesson marked as learned."; } }
    const next = topicIdx != null && lv.topics[topicIdx + 1] ? `#/lesson/${levelId}:${topicIdx + 1}` : null;
    root.innerHTML = `
      <div class="qz-results">
        <p class="kicker">${esc(title)}</p>
        <h1 class="mega">${pct >= 80 ? "Brilliant!" : pct >= 50 ? "Good effort!" : "Keep practising!"}</h1>
        <div class="podium">
          <div><span class="big-num">${st.score}</span><small>points${st.score > prev && prev ? " · new best!" : ""}</small></div>
          <div><span class="big-num">${pct}%</span><small>${st.right} of ${qs.length} correct</small></div>
          <div><span class="big-num">${ic("flame")}${st.best}</span><small>best streak</small></div>
        </div>
        ${learnedMsg ? `<p class="lead">${learnedMsg}</p>` : pct < 80 && topicIdx != null ? `<p class="lead">Score 80% or more to complete this lesson.</p>` : ""}
        <div class="row center-row">
          <button class="btn big" id="qzAgain">Play again</button>
          ${next ? `<a class="btn primary big" href="${next}">Next lesson</a>` : `<a class="btn primary big" href="#/level/${levelId}">Back to ${lv.level}</a>`}
        </div>
      </div>`;
    $("#qzAgain").onclick = () => startQuiz(levelId, topicIdx);
    if (pct >= 80) burst(120);
  };

  root.onclick = (e) => { const b = e.target.closest(".qz-tile"); if (b) answer(+b.dataset.k); };
  window.quizKey = (e) => { if (["1", "2", "3", "4"].includes(e.key) && !st.locked) answer(+e.key - 1); };
  showQ();
  return () => clearInterval(st.timer);
}

function updateXP() { const el = $("#xpBadge"); if (el) el.textContent = store.get("xp", 0).toLocaleString() + " XP"; }

// ---------- confetti ----------
function burst(n) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#confetti"), g = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const cols = ["#ff8fa3", "#7cc4ff", "#ffd36e", "#6fdcb0", "#b8a8ff", "#ffb38a"];
  const parts = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.55, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 16 - 6,
    r: Math.random() * Math.PI, s: 6 + Math.random() * 8, c: cols[(Math.random() * cols.length) | 0], life: 0 }));
  const step = () => {
    g.clearRect(0, 0, c.width, c.height); let alive = false;
    for (const p of parts) {
      p.life++; p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += 0.15;
      if (p.y < c.height + 20 && p.life < 160) alive = true;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore();
    }
    if (alive) requestAnimationFrame(step); else g.clearRect(0, 0, c.width, c.height);
  };
  step();
}

document.addEventListener("keydown", (e) => { if (document.body.dataset.view === "quiz") window.quizKey?.(e); });

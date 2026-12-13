// App shell: hash router, course pages (overview, island, lesson), the home scroll story and the theme.
// Routes: #/  #/course  #/level/a1  #/lesson/a1:3  #/quiz/a1:3  #/challenge/a1  #/today  #/progress  #/practice  #/sounds …

const learned = () => store.get("learned", {});
const levelDone = (lv) => lv.topics.filter((_, i) => learned()[lv.id + ":" + i]).length;

function worldProgress() {
  const out = {}; let reach = 0;
  COURSE.forEach((lv, i) => { const f = levelDone(lv) / lv.topics.length; out[lv.id] = f; if (f > 0) reach = (i + f) / (COURSE.length - 1); });
  out.__reach = Math.min(1, reach); return out;
}

// Rich text: phonetic symbols /…/ become chips, 'quoted words' become word tags, CAPS stress stays bold.

// ---------- router ----------
let stopQuiz = null;
function route() {
  const [, name = "", arg] = location.hash.match(/^#\/([^/]*)\/?(.*)$/) || [];
  stopQuiz?.(); stopQuiz = null;
  const view = name || "home";
  if (view === "level") renderLevel(arg);
  else if (view === "lesson") renderLesson(arg);
  else if (view === "quiz") { const [l, i] = arg.split(":"); stopQuiz = startQuiz(l, +i); }
  else if (view === "challenge") stopQuiz = startQuiz(arg, null);
  else if (view === "course") renderCourse();
  const id = view === "challenge" ? "quiz" : view;
  if (!document.getElementById(id)) { location.hash = "#/"; return; }
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === id));
  document.body.dataset.view = id;
  const nav = { level: "course", lesson: "course", quiz: "course", sounds: "practice", ear: "practice", speak: "practice", explain: "practice", vocab: "practice", accents: "practice", tech: "practice", methods: "practice", resources: "practice" }[id] || id;
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === nav));
  movePill();
  if (id === "progress") renderProgress();
  if (id === "today") renderContinue();
  if (id === "home") { renderStory(); onScroll(); }
  if (id !== "home") scrollTo({ top: 0, behavior: "instant" });
  if (window.openPanel) openPanel(false);
  updateXP();
}
addEventListener("hashchange", route);

// sliding pill behind the active nav link
function movePill() {
  const on = document.querySelector(".main-nav a.on"), pill = document.querySelector(".nav-pill");
  if (!on) { pill.style.opacity = 0; return; }
  pill.style.opacity = 1; pill.style.width = on.offsetWidth + "px"; pill.style.height = on.offsetHeight + "px";
  pill.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
}
addEventListener("resize", movePill);
// header hides while scrolling down and comes back when scrolling up
let lastY = 0;
addEventListener("scroll", () => { const y = scrollY; document.body.classList.toggle("head-hidden", y > 140 && y > lastY && innerWidth > 900); document.body.classList.toggle("scrolled", y > 40); lastY = y; }, { passive: true });

// floating word bubbles in the background: "hello" in the languages of the journey
(() => {
  const words = [["Hello", "#ffd6e0"], ["Olá", "#d3f3dc"], ["Bonjour", "#cdeaf6"], ["Ciao", "#fff1b3"], ["Kumusta", "#ddd5ff"], ["Hi!", "#ffe2c6"],
    ["Aa", "#f7d9f3"], ["ə", "#ddd5ff"], ["Obrigado", "#ffe2c6"], ["Merci", "#ffd6e0"], ["Grazie", "#d3f3dc"], ["Salamat", "#cdeaf6"], ["θ", "#fff1b3"], ["ç", "#f7d9f3"]];
  // they live only in the empty side margins (CSS hides them when the margins are too narrow), so they never touch text
  $("#bubbles").innerHTML = words.slice(0, 10).map(([w, c], i) => {
    const side = i % 2 ? "right" : "left", y = 14 + Math.floor(i / 2) * 17 + (i % 2) * 8, s = 0.8 + ((i * 7) % 4) / 10, d = 12 + (i % 5) * 3;
    return `<span class="bub" style="--c:${c};${side}:calc(var(--gutter) * ${0.08 + ((i * 3) % 4) / 25});top:${y}%;--s:${s};animation-duration:${d}s;animation-delay:-${i * 1.7}s">${w}</span>`;
  }).join("");
})();

// ---------- home: scroll story ----------
function renderStory() {
  if ($("#storyLevels").childElementCount) return;
  $("#storyLevels").innerHTML = COURSE.map((lv, i) => `
    <div class="story-layer level-layer" data-at="${i + 1}" style="--c:${lv.color}">
      <span class="giant" aria-hidden="true">${lv.level}</span>
      <div class="ll-copy">
        <p class="kicker">Island ${i + 1} · about ${lv.hours} hours</p>
        <h2 class="mega">${lv.name}</h2>
        <p class="sub">${CEFR[lv.level] ? CEFR[lv.level].can.join(". ") + "." : "The alphabet, numbers, the verb to be, colours, days and time: everything you need before anything else."}</p>
        <a class="btn primary big" href="#/level/${lv.id}">Open ${lv.topics.length} lessons</a>
        <span class="ll-done">${levelDone(lv)} of ${lv.topics.length} learned</span>
      </div>
    </div>`).join("");
}
function onScroll() {
  if (document.body.dataset.view !== "home") return;
  const story = $("#story"), r = story.getBoundingClientRect();
  const total = story.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / total)); // 0..1
  const pos = p * COURSE.length; // 0 = intro, 1..7 = islands
  window.sky3d?.setFocus(Math.max(0, pos - 1));
  document.querySelectorAll(".story-layer").forEach((el) => {
    const d = pos - +el.dataset.at; // 0 when centred
    const o = Math.min(1, Math.max(0, (0.5 - Math.abs(d)) * 4)); // solid for |d|<0.25, gone by 0.5
    el.style.opacity = o; el.style.visibility = o > 0.01 ? "visible" : "hidden";
    el.style.transform = `translateY(${-d * 50}px)`;
  });
}
addEventListener("scroll", onScroll, { passive: true });

// ---------- course overview ----------
function renderCourse() {
  const total = ALL_TOPICS.length, done = Object.keys(learned()).filter((k) => !k.endsWith("challenge")).length;
  $("#course").innerHTML = `
    <h1 class="display">The course</h1>
    <p class="lead">${total} lessons across seven islands, from your first letters to native-level nuance. You've learned ${done}.</p>
    <div class="islands-grid">${COURSE.map((lv, i) => `
      <a class="island-card" href="#/level/${lv.id}" style="--c:${lv.color}">
        <span class="ic-level">${lv.level}</span>
        <span class="ic-name">${lv.name}</span>
        <span class="ic-meta">${lv.topics.length} lessons · ~${lv.hours} h</span>
        <span class="ic-meter"><i style="width:${(levelDone(lv) / lv.topics.length) * 100}%"></i></span>
        <span class="ic-topics">${lv.topics.slice(0, 4).map((t) => esc(t.t)).join(" · ")}…</span>
      </a>`).join("")}</div>`;
}

// ---------- island page ----------
let levelFilter = "All";
function renderLevel(id) {
  const lv = COURSE.find((l) => l.id === id); if (!lv) return (location.hash = "#/course");
  window.sky3d?.flyTo(id);
  const sections = ["All", ...new Set(lv.topics.map((t) => t.s))];
  if (!sections.includes(levelFilter)) levelFilter = "All";
  const L = learned(), idx = COURSE.indexOf(lv), best = store.get("quizBest", {});
  $("#level").innerHTML = `
    <div class="hero-band" style="--c:${lv.color}">
      <a class="crumb" href="#/course">All islands</a>
      <p class="kicker">Island ${idx + 1} of ${COURSE.length} · about ${lv.hours} hours</p>
      <h1 class="mega">${lv.level} <span class="soft">${lv.name}</span></h1>
      <p class="sub">${CEFR[lv.level] ? "You will be able to: " + CEFR[lv.level].can.join("; ").toLowerCase() + "." : "Your first island: letters, numbers, greetings and the verb to be."}</p>
      <div class="band-row">
        <div class="meter"><i style="width:${(levelDone(lv) / lv.topics.length) * 100}%"></i></div>
        <span>${levelDone(lv)} of ${lv.topics.length} learned</span>
        <a class="btn primary" href="#/challenge/${lv.id}">Play the island challenge</a>
      </div>
    </div>
    <div class="filters">${sections.map((s) => `<button class="filter ${s === levelFilter ? "on" : ""}" data-filter="${s}">${s}</button>`).join("")}</div>
    <ol class="topic-grid">${lv.topics.map((t, i) => (levelFilter === "All" || t.s === levelFilter) ? `
      <li><a class="topic ${L[lv.id + ":" + i] ? "done" : ""}" href="#/lesson/${lv.id}:${i}">
        <span class="t-num">${L[lv.id + ":" + i] ? ic("check") : i + 1}</span>
        <span class="t-sec">${esc(t.s)}</span>
        <span class="t-title">${esc(t.t)}</span>
        <span class="t-meta">${t.p.length} questions${best[lv.id + ":" + i] ? ` · best ${best[lv.id + ":" + i]} pts` : ""}</span></a></li>` : "").join("")}</ol>
    <div class="level-nav">
      ${idx > 0 ? `<a class="btn" href="#/level/${COURSE[idx - 1].id}">Previous: ${COURSE[idx - 1].level} ${COURSE[idx - 1].name}</a>` : "<span></span>"}
      ${idx < COURSE.length - 1 ? `<a class="btn primary" href="#/level/${COURSE[idx + 1].id}">Next: ${COURSE[idx + 1].level} ${COURSE[idx + 1].name}</a>` : ""}
    </div>`;
  $("#level .filters").onclick = (e) => { const f = e.target.closest("[data-filter]"); if (f) { levelFilter = f.dataset.filter; renderLevel(id); } };
}

// ---------- lesson page ----------
function renderLesson(key) {
  const [lid, i] = key.split(":"); const lv = COURSE.find((l) => l.id === lid); const t = lv?.topics[+i];
  if (!t) return (location.hash = "#/course");
  const isLearned = !!learned()[key];
  const deep = DEEP[key] ? renderDeep(DEEP[key]) : null;
  const next = lv.topics[+i + 1] ? `${lid}:${+i + 1}` : (COURSE[COURSE.indexOf(lv) + 1] ? `${COURSE[COURSE.indexOf(lv) + 1].id}:0` : null);
  $("#lesson").innerHTML = `
    <div class="hero-band slim" style="--c:${lv.color}">
      <a class="crumb" href="#/level/${lid}">${lv.level} ${lv.name}</a>
      <p class="kicker">${esc(t.s)} · lesson ${+i + 1} of ${lv.topics.length}</p>
      <h1 class="mega">${esc(t.t)}</h1>
    </div>
    <div class="lesson-grid">
      <article>${deep ? deep.main : `
        <div class="explain">${points(t.x)}</div>
        <h2>Examples</h2>
        <p class="note">Press the speaker for the whole sentence, or click any word to hear it alone. Then repeat out loud.</p>
        <ul class="examples">${t.e.map((x) => `<li class="ex">${playBtn(x, "Hear the whole sentence")}<span class="ex-text">${rich(x)}</span></li>`).join("")}</ul>`}
      </article>
      <aside class="lesson-side">
        <div class="play-card" style="--c:${lv.color}">
          <span class="shapes">${["s-tri","s-dia","s-cir","s-sq"].map((s, k) => `<i class="t-${["coral","sky","butter","mint"][k]}">${ic(s)}</i>`).join("")}</span>
          <h3>Ready? Play the quiz</h3>
          <p>${t.p.length} questions · 20 seconds each · points for speed. Score 80% to complete the lesson.</p>
          ${t.p.length ? `<a class="btn primary big" href="#/quiz/${key}">Play</a>` : ""}
        </div>
        <button class="btn" id="markLearned">${isLearned ? ic("check") + "Learned · undo" : "Mark as learned"}</button>
        ${next ? `<a class="btn ghost" href="#/lesson/${next}">Next lesson</a>` : ""}
        ${deep ? deep.toc : ""}
      </aside>
    </div>`;
  $("#markLearned").onclick = () => {
    const L = learned(); if (L[key]) delete L[key]; else L[key] = today(); store.set("learned", L);
    $("#markLearned").innerHTML = L[key] ? ic("check") + "Learned · undo" : "Mark as learned";
  };
  if (deep) wireDeep($("#lesson")); else document.querySelectorAll("#lesson .ex-text, #lesson .explain").forEach(wordify);
}

// ---------- Today: continue card ----------
function nextLessonKey() {
  const L = learned();
  for (const lv of COURSE) for (let i = 0; i < lv.topics.length; i++) if (!L[lv.id + ":" + i]) return lv.id + ":" + i;
  return null;
}
function renderContinue() {
  let box = $("#continueCard");
  if (!box) { box = document.createElement("div"); box.id = "continueCard"; $("#today .today-top").after(box); }
  const k = nextLessonKey(); if (!k) { box.innerHTML = ""; return; }
  const [lid, i] = k.split(":"); const lv = COURSE.find((l) => l.id === lid);
  box.innerHTML = `<a class="continue" style="--c:${lv.color}" href="#/lesson/${k}">
    <span class="kicker">Continue · ${lv.level} ${lv.name}</span><span class="c-title">${esc(lv.topics[+i].t)}</span><span class="c-go">Open lesson</span></a>`;
}
document.addEventListener("click", (e) => { const c = e.target.closest("[data-open-lesson]"); if (c) location.hash = "#/lesson/" + c.dataset.openLesson; });

// ---------- theme ----------
function applyTheme(t) {
  document.documentElement.dataset.theme = t; store.set("theme", t);
  document.querySelector('meta[name="theme-color"]').content = t === "dark" ? "#1c1838" : "#fff4f1";
  window.sky3d?.setTheme(t === "dark");
  syncSettings();
}

// ---------- settings popover + accent toggle ----------
function syncSettings() {
  const vals = { accent: $("#accent").value, rate: $("#rate").value, theme: document.documentElement.dataset.theme };
  document.querySelectorAll(".seg").forEach((seg) => seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === vals[seg.dataset.for])));
  $("#accentToggle").setAttribute("aria-checked", vals.accent === "en-GB");
}
function setSetting(key, v) {
  if (key === "theme") return applyTheme(v);
  const sel = $("#" + key); sel.value = v; sel.dispatchEvent(new Event("change")); syncSettings();
}
$("#rate").value = store.get("rate", "0.85");
$("#rate").addEventListener("change", (e) => store.set("rate", e.target.value));
document.querySelectorAll(".seg").forEach((seg) => seg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setSetting(seg.dataset.for, b.dataset.v); }));
$("#accentToggle").onclick = () => setSetting("accent", $("#accent").value === "en-GB" ? "en-US" : "en-GB");
const panel = $("#settingsPanel"), sBtn = $("#settingsBtn");
window.openPanel = (open) => { panel.hidden = !open; sBtn.setAttribute("aria-expanded", open); };
sBtn.onclick = (e) => { e.stopPropagation(); openPanel(panel.hidden); };
document.addEventListener("click", (e) => { if (!panel.hidden && !e.target.closest(".settings")) openPanel(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { openPanel(false); sBtn.focus(); } });
syncSettings();

route();

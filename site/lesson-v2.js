// Deep lessons: sections, tables, mistakes and interactive exercises (see lesson-core.js for the format).
const DEEP = window.DEEP || {};

// extra quiz questions of deep lessons join the lesson quiz
for (const [key, d] of Object.entries(DEEP)) {
  const [lid, i] = key.split(":"); const t = COURSE.find((l) => l.id === lid)?.topics[+i];
  if (t && d.more && !t._merged) { t.p = [...t.p, ...d.more]; t._merged = true; }
}

const spk = `<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const playBtn = (text, label = "Listen") => `<button class="say play" data-say="${esc(text)}" aria-label="${label}">${spk}</button>`;
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const sectionId = (h, n) => "s" + n + "-" + String(h || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30);

function deepBlock(b, n) {
  const head = (fallback, hint) => `<header class="blk-head"><span class="blk-n">${n}</span><div><h2>${esc(b.h || fallback)}</h2>${hint ? `<p class="blk-hint">${hint}</p>` : ""}</div></header>`;
  switch (b.k) {
    case "rule": return `<section class="blk rule" id="${sectionId(b.h, n)}">${head("The rule")}<div class="rule-text">${points(b.p)}</div>
      ${b.ex ? `<div class="rule-ex">${b.ex.map((x) => `<button class="say rx" data-say="${esc(x)}" type="button">${spk}<span>${rich(x)}</span></button>`).join("")}</div>` : ""}</section>`;
    case "tip": return `<aside class="blk-tip">${ic("sparkle")}<p>${rich(b.p)}</p></aside>`;
    case "table": return `<section class="blk" id="${sectionId(b.h, n)}">${head("Overview", b.say != null ? "Click a row to hear it." : "")}
      <div class="tbl-wrap"><table class="rule-table"><thead><tr>${b.say != null ? "<th></th>" : ""}${b.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>${b.rows.map((r) => `<tr${b.say != null ? ` class="say" data-say="${esc(r[b.say])}"` : ""}>${b.say != null ? `<td class="td-play">${spk}</td>` : ""}${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
    case "conj": {
      const tabs = Object.keys(b.tabs);
      return `<section class="blk conj" id="${sectionId(b.h, n)}">${head("Forms", "Switch the tab, then click a line to hear it.")}
        <div class="seg conj-tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" aria-pressed="${i === 0}" data-tab="${i}">${esc(t)}</button>`).join("")}</div>
        ${tabs.map((t, i) => `<ul class="conj-list" data-panel="${i}" ${i ? "hidden" : ""}>${b.tabs[t].map(([s, r]) => `<li class="say" data-say="${esc(s + " " + r)}"><b>${esc(s)}</b> <span>${rich(r)}</span>${spk}</li>`).join("")}</ul>`).join("")}</section>`;
    }
    case "mistakes": return `<section class="blk" id="${sectionId("mistakes", n)}">${head("Common mistakes", "Spanish speakers often say the first one. Say the second.")}
      <ul class="mistakes">${b.rows.map(([w, r, why]) => `<li><span class="m-wrong">${ic("x")}${esc(w)}</span><span class="m-right say" data-say="${esc(r)}">${ic("check")}${esc(r)}</span>${why ? `<small>${rich(why)}</small>` : ""}</li>`).join("")}</ul></section>`;
    case "examples": return `<section class="blk" id="${sectionId(b.h, n)}">${head("Examples", "Speaker = whole sentence. Click a word to hear it alone.")}
      <ul class="examples">${b.items.map((x) => `<li class="ex">${playBtn(x, "Hear the whole sentence")}<span class="ex-text">${rich(x)}</span></li>`).join("")}</ul></section>`;
    case "pick": return `<section class="blk game" id="${sectionId(b.h, n)}">${head("Choose the right word", "Tap an option. You'll hear the full sentence when you get it right.")}
      <ol class="pick">${b.items.map(([s, opts, a], i) => `<li data-a="${esc(a)}" data-full="${esc(fillBlank(s, a))}"><span class="pick-s">${esc(s).replace(/_{2,}/, '<span class="blank">___</span>')}</span>
        <span class="pick-o">${opts.split("|").map((o) => `<button type="button">${esc(o)}</button>`).join("")}</span></li>`).join("")}</ol>
      <p class="score" aria-live="polite"></p></section>`;
    case "build": return `<section class="blk game" id="${sectionId(b.h, n)}">${head("Build the sentence", "Tap the words in the right order. Tap a placed word to send it back.")}
      <div class="build" data-i="0">${b.items.map((s, i) => `<div class="build-item" data-s="${esc(s)}" ${i ? "hidden" : ""}>
        <div class="build-line" aria-label="Your sentence"></div>
        <div class="build-bank">${shuffle(s.replace(/[.?!]$/, "").split(" ")).map((w) => `<button type="button">${esc(w)}</button>`).join("")}</div></div>`).join("")}
        <div class="build-foot"><span class="build-count">1 / ${b.items.length}</span><button class="btn primary" type="button" data-check>Check</button></div></div></section>`;
    case "sort": return `<section class="blk game" id="${sectionId(b.h, n)}">${head("Sort the words", "Tap a word, then tap its group.")}
      <div class="sort"><div class="sort-bank">${shuffle(b.items).map(([w, bin]) => `<button type="button" data-bin="${esc(bin)}">${esc(w)}</button>`).join("")}</div>
      <div class="sort-bins">${b.bins.map((x) => `<div class="bin" data-bin="${esc(x)}"><b>${rich(x)}</b><div class="bin-in"></div></div>`).join("")}</div></div></section>`;
    case "cards": return `<section class="blk" id="${sectionId(b.h, n)}">${head("Words", "Tap a card to hear it.")}
      <div class="wcards">${b.items.map(([w, note, col]) => `<button class="wcard say" data-say="${esc(w)}" type="button">${col ? `<i class="swatch" style="background:${col}"></i>` : ""}<b>${esc(w)}</b>${note ? `<small>${esc(note)}</small>` : ""}</button>`).join("")}</div></section>`;
    case "numbers": return `<section class="blk game" id="${sectionId(b.h, n)}">${head("Number explorer", "Move the slider or type a number. Press play to hear it.")}
      <div class="numx" data-max="${b.max || 100}"><div class="numx-big"><span class="numx-d">13</span><span class="numx-w">thirteen</span></div>
      <input type="range" min="0" max="${b.max || 100}" value="13" aria-label="Number"><div class="numx-row"><input type="number" min="0" max="${b.max || 100}" value="13" aria-label="Type a number">
      <button class="btn primary numx-play" type="button">${ic("speaker")}Play</button><button class="btn numx-pair" type="button">13 or 30?</button></div></div></section>`;
    case "spell": return `<section class="blk game" id="${sectionId(b.h, n)}">${head("Spell it out loud", "Type your name or email. Tap a letter, or play them all.")}
      <div class="spell"><div class="numx-row"><input type="text" value="${esc(b.sample || "Jose")}" maxlength="24" aria-label="Word to spell"><button class="btn primary" type="button" data-all>${ic("play")}Spell it</button></div>
      <div class="spell-letters"></div></div></section>`;
    case "clock": return `<section class="blk game" id="${sectionId(b.h, n)}">${head("Clock", "Change the time. Read it the British way and the American way.")}
      <div class="clockx"><svg class="clock-face" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92"/>
        ${Array.from({ length: 12 }, (_, k) => { const a = (k * 30 - 60) * Math.PI / 180; return `<text x="${100 + 74 * Math.cos(a)}" y="${106 + 74 * Math.sin(a)}">${k + 1}</text>`; }).join("")}
        <line class="h-hand" x1="100" y1="100" x2="100" y2="56"/><line class="m-hand" x1="100" y1="100" x2="100" y2="32"/><circle cx="100" cy="100" r="5"/></svg>
        <div class="clock-ctl"><div class="numx-row"><button class="icon-btn" data-d="-60" aria-label="One hour earlier">−h</button><button class="icon-btn" data-d="-5" aria-label="5 minutes earlier">−5</button>
          <span class="clock-dig">3:10</span><button class="icon-btn" data-d="5" aria-label="5 minutes later">+5</button><button class="icon-btn" data-d="60" aria-label="One hour later">+h</button></div>
          <ul class="clock-say"></ul></div></div></section>`;
  }
  return "";
}

function renderDeep(d) {
  let n = 0;
  const body = d.blocks.map((b) => deepBlock(b, b.k === "tip" ? n : ++n)).join("");
  const toc = d.blocks.filter((b) => b.k !== "tip").map((b, i) => `<a href="#" data-to="${sectionId(b.k === "mistakes" ? "mistakes" : b.h, i + 1)}">${esc(b.h || { mistakes: "Common mistakes", examples: "Examples", pick: "Choose the right word", build: "Build the sentence", sort: "Sort the words", numbers: "Number explorer", spell: "Spell it", clock: "Clock", cards: "Words", conj: "Forms", rule: "The rule", table: "Overview" }[b.k])}</a>`).join("");
  return {
    main: `${d.goals ? `<div class="goals"><b>${ic("compass")}In this lesson you will</b><ul>${d.goals.map((g) => `<li>${rich(g)}</li>`).join("")}</ul></div>` : ""}${body}`,
    toc: `<nav class="toc" aria-label="On this page"><b>On this page</b>${toc}</nav>`,
  };
}

// ---------- interactions ----------
function wireDeep(root) {
  root.querySelectorAll(".toc a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById(a.dataset.to)?.scrollIntoView({ behavior: "smooth", block: "start" }); }));
  root.querySelectorAll(".conj").forEach((c) => c.querySelector(".conj-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    c.querySelectorAll(".conj-tabs button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    c.querySelectorAll(".conj-list").forEach((l) => (l.hidden = l.dataset.panel !== b.dataset.tab));
  }));
  // choose the right word
  root.querySelectorAll(".pick").forEach((list) => {
    const score = list.nextElementSibling; let right = 0, done = 0;
    list.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return; const li = b.closest("li"); if (li.classList.contains("ok")) return;
      const ok = b.textContent.trim().toLowerCase() === li.dataset.a.toLowerCase();
      b.classList.add(ok ? "right" : "wrong");
      if (!li.dataset.tried) { li.dataset.tried = 1; done++; if (ok) right++; }
      if (ok) { li.classList.add("ok"); li.querySelector(".blank").textContent = li.dataset.a; say(li.dataset.full); }
      score.textContent = `${right} of ${done} right on the first try` + (done === list.children.length ? (right === done ? " · Perfect!" : " · Try the red ones again tomorrow.") : "");
    });
  });
  // build the sentence
  root.querySelectorAll(".build").forEach((box) => {
    const items = [...box.querySelectorAll(".build-item")]; let i = 0;
    box.addEventListener("click", (e) => {
      const w = e.target.closest(".build-bank button, .build-line button"); if (!w) return;
      const item = items[i]; item.classList.remove("bad");
      (w.parentElement.classList.contains("build-bank") ? item.querySelector(".build-line") : item.querySelector(".build-bank")).append(w);
    });
    box.querySelector("[data-check]").onclick = (e) => {
      const item = items[i], target = item.dataset.s.replace(/[.?!]$/, "");
      const got = [...item.querySelectorAll(".build-line button")].map((b) => b.textContent).join(" ");
      if (got === target) {
        item.classList.add("good"); say(item.dataset.s);
        if (i < items.length - 1) setTimeout(() => { item.hidden = true; items[++i].hidden = false; box.querySelector(".build-count").textContent = `${i + 1} / ${items.length}`; }, 900);
        else { e.target.textContent = "All done"; e.target.disabled = true; }
      } else item.classList.add("bad");
    };
  });
  // sort the words
  root.querySelectorAll(".sort").forEach((s) => {
    let sel = null;
    s.addEventListener("click", (e) => {
      const w = e.target.closest(".sort-bank button"); const bin = e.target.closest(".bin");
      if (w) { s.querySelectorAll(".sort-bank button").forEach((x) => x.classList.toggle("sel", x === w)); sel = w; say(w.textContent); return; }
      if (bin && sel) {
        if (sel.dataset.bin === bin.dataset.bin) { sel.classList.remove("sel"); sel.disabled = true; bin.querySelector(".bin-in").append(sel); sel = null; bin.classList.add("hit"); setTimeout(() => bin.classList.remove("hit"), 400); }
        else { bin.classList.add("miss"); setTimeout(() => bin.classList.remove("miss"), 400); }
      }
    });
  });
  // number explorer
  root.querySelectorAll(".numx").forEach((x) => {
    const range = x.querySelector("input[type=range]"), num = x.querySelector("input[type=number]"), max = +x.dataset.max;
    const set = (v) => { v = Math.max(0, Math.min(max, +v || 0)); range.value = num.value = v; x.querySelector(".numx-d").textContent = v; x.querySelector(".numx-w").textContent = numWords(v); };
    range.oninput = () => set(range.value); num.oninput = () => set(num.value);
    x.querySelector(".numx-play").onclick = () => say(numWords(+range.value));
    let flip = false;
    x.querySelector(".numx-pair").onclick = () => { const pairs = [13, 14, 15, 16, 17, 18, 19]; const t = pairs[Math.floor(Math.random() * pairs.length)]; flip = !flip; set(flip ? t : (t - 10) * 10); say(numWords(+range.value)); };
  });
  // spell it
  root.querySelectorAll(".spell").forEach((s) => {
    const input = s.querySelector("input"), out = s.querySelector(".spell-letters");
    const draw = () => (out.innerHTML = [...input.value.toUpperCase()].filter((c) => /[A-Z]/.test(c)).map((c) => `<button class="say letter" data-say="${c}" type="button">${c}</button>`).join(""));
    input.oninput = draw; draw();
    s.querySelector("[data-all]").onclick = async () => { for (const b of out.querySelectorAll("button")) { b.classList.add("on"); say(b.dataset.say); await new Promise((r) => setTimeout(r, 750)); b.classList.remove("on"); } };
  });
  // clock
  root.querySelectorAll(".clockx").forEach((c) => {
    let t = 3 * 60 + 10;
    const draw = () => {
      const h = Math.floor(t / 60) % 12 || 12, m = t % 60;
      c.querySelector(".h-hand").setAttribute("transform", `rotate(${(h % 12) * 30 + m / 2} 100 100)`);
      c.querySelector(".m-hand").setAttribute("transform", `rotate(${m * 6} 100 100)`);
      c.querySelector(".clock-dig").textContent = `${h}:${String(m).padStart(2, "0")}`;
      const [a, b] = clockPhrases(h, m);
      c.querySelector(".clock-say").innerHTML = `<li class="say" data-say="${esc(a)}">${spk}<span>${esc(a)}</span><small>British and American</small></li><li class="say" data-say="${esc(b)}">${spk}<span>${esc(b)}</span><small>Digital, very common in the US</small></li>`;
    };
    c.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) { t = (t + +b.dataset.d + 720) % 720; draw(); } });
    draw();
  });
  root.querySelectorAll(".ex-text, .rule-text").forEach(wordify);
}

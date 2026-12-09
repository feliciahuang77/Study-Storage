// ---------- state ----------
const KEY = "smalltalkgym-v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
const S = Object.assign({ pts: 0, streak: 0, best: {}, speed: {}, wrong: {}, stars: [], log: [], days: {}, answered: 0 }, saved);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[?.!,]/g, "").replace(/\s+/g, " ").trim();
const byId = id => TOPICS.find(t => t.id === id);
const dkey = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => dkey(new Date());
const sayBtn = (text, label = "🔊") => `<button class="say" data-say="${esc(text)}">${label}</button>`;
const isStar = text => S.stars.some(x => x.s === text);
const starBtn = (text, tid) => `<button class="say star" data-star="${esc(text)}" data-tid="${tid || ""}" title="Save to my study box">${isStar(text) ? "★ Saved" : "☆ Save"}</button>`;
document.addEventListener("click", e => {
  const sb = e.target.closest("[data-say]");
  if (sb) { e.stopPropagation(); speak(sb.dataset.say); return; }
  const st = e.target.closest("[data-star]");
  if (st) {
    e.stopPropagation();
    const text = st.dataset.star;
    if (isStar(text)) S.stars = S.stars.filter(x => x.s !== text);
    else S.stars.unshift({ s: text, tid: st.dataset.tid, at: Date.now() });
    save();
    if (st.dataset.rm) return go("box");
    document.querySelectorAll("[data-star]").forEach(b => { if (b.dataset.star === text) b.textContent = isStar(text) ? "★ Saved" : "☆ Save"; });
  }
}, true);
const exKey = ex => ex._tid + ":" + ex._i;
const withIds = t => t.exercises.map((e, i) => Object.assign({ _tid: t.id, _i: i }, e));
function dayStreak() {
  let n = 0; const d = new Date();
  if (!S.days[today()]) d.setDate(d.getDate() - 1);
  while (S.days[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}


function renderStats() {
  $("#pts").textContent = S.pts;
  $("#streak").textContent = S.streak;
}
function bump(id) { const el = $(id).parentElement; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ". "));
  u.lang = "en-GB"; u.rate = 0.95;
  speechSynthesis.speak(u);
}
window.speak = speak;

function confetti() {
  const box = $("#confetti");
  const em = ["🎉", "⭐", "✨", "💬", "🥳", "💯"];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "cf";
    s.textContent = em[i % em.length];
    s.style.left = "50%"; s.style.top = "45%";
    s.style.setProperty("--x", (Math.random() * 500 - 250) + "px");
    s.style.setProperty("--y", (Math.random() * -400 + 50) + "px");
    box.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

// ---------- routing ----------
function go(view, arg, tab) {
  if (window._timer) { clearInterval(window._timer); window._timer = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (view === "home") home();
  else if (view === "topic") topic(arg, tab || (byId(arg) && byId(arg).lesson ? "lesson" : "practice"));
  else if (view === "cheat") cheat();
  else if (view === "mix") mix();
  else if (view === "box") box();
  else if (view === "arcade") arcade(arg);
  try { history.replaceState(null, "", view === "topic" ? "#" + arg : view === "arcade" ? "#play-" + arg : view === "home" ? location.pathname : "#" + view); } catch (e) {}
  window.scrollTo(0, 0);
}
window.go = go;

// ---------- home ----------
const HERO_SVG = `<svg viewBox="0 0 320 220" aria-hidden="true">
  <defs><radialGradient id="glow" cx="50%" cy="70%" r="55%"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".75"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs>
  <circle cx="160" cy="160" r="130" fill="url(#glow)"/>
  <path d="M40 200 C38 150 52 110 44 60 C60 100 66 150 70 200 Z M56 92 L30 70 M60 130 L86 112" fill="#1b1310" stroke="#1b1310" stroke-width="7" stroke-linecap="round"/>
  <path d="M270 200 C276 140 262 100 280 50 C288 110 292 150 296 200 Z M282 96 L306 80 M286 136 L262 120" fill="#1b1310" stroke="#1b1310" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="160" cy="203" rx="120" ry="12" fill="#1b1310"/>
  <path d="M118 196 L202 182 M120 182 L200 198" stroke="#5a3a24" stroke-width="12" stroke-linecap="round"/>
  <path class="flame f1" d="M160 186 C132 170 138 140 152 118 C154 136 162 138 166 124 C170 108 164 96 170 84 C192 110 196 150 184 172 C178 182 170 186 160 186 Z" fill="#ff7a29" stroke="#1b1310" stroke-width="5" stroke-linejoin="round"/>
  <path class="flame f2" d="M160 184 C146 176 148 160 156 148 C158 158 164 158 166 150 C170 160 176 172 160 184 Z" fill="#ffd36b"/>
  <g class="bubble"><path d="M180 40 h104 a12 12 0 0 1 12 12 v30 a12 12 0 0 1 -12 12 h-66 l-14 14 v-14 h-24 a12 12 0 0 1 -12 -12 v-30 a12 12 0 0 1 12 -12 z" fill="#efe2c4" stroke="#1b1310" stroke-width="4"/>
  <text x="232" y="74" text-anchor="middle" font-family="Grenze Gotisch, serif" font-size="20" fill="#1b1310">How's it going?</text></g>
</svg>`;

function home() {
  const total = TOPICS.length;
  const done = TOPICS.filter(t => S.best[t.id] >= 80).length;
  app.innerHTML = `
  <section class="hero">
    <div class="big">${HERO_SVG}</div>
    <div class="herotext">
    <h1>Felicia's Small Talk Quest</h1>
    <p>Clear each chamber, beat the grammar bosses, and talk your way out. Chambers cleared: <b>${done}/${total}</b></p>
    <div class="btnrow">
      <button class="btn primary" onclick="go('mix')">🎲 Quick mix (15 questions)</button>
      <button class="btn" onclick="go('cheat')">📒 Cheat sheet</button>
      <button class="btn" onclick="go('box')">📚 My study box${Object.keys(S.wrong).length ? ` (${Object.keys(S.wrong).length} to review)` : ""}</button>
    </div></div>
  </section>
  <h2 class="sect">🎮 Arcade</h2>
  <div class="arcade">
    <button class="acard" onclick="go('arcade','boss')"><b>⚔️ Boss battle</b><span>Beat the Grammar Titan with questions from every topic</span></button>
    <button class="acard" onclick="go('arcade','memory')"><b>🧠 Memory match</b><span>Flip cards and match each mistake with its fix</span></button>
    <button class="acard" onclick="go('arcade','speed')"><b>⚡ Speed round</b><span>45 seconds: correct or mistake? Best: ${(S.speed || {}).all || 0}</span></button>
  </div>
  ${[["talk", "🗺️ Small talk chambers", "Your class notes, topic by topic."], ["grammar", "📜 Grammar Academy", "Short illustrated lessons with dialogues you can listen to, then practice and boss battles."], ["phrase", "🗝️ Phrase Vault", "Phrasal verbs, idioms and natural speech."]].map(([kind, title, sub]) => `
  <h2 class="sect">${title}</h2><p class="sub">${sub}</p>
  <div class="grid">
    ${TOPICS.filter(t => t.kind === kind).map(t => `
      <button class="tcard" style="--c:${t.color}" onclick="go('topic','${t.id}')">
        <div class="em">${t.emoji}</div>
        <h3>${esc(t.title)}</h3>
        <small>${t.exercises.length} exercises · ${S.best[t.id] >= 80 ? "✅ cleared" : (S.best[t.id] || 0) + "%"}</small>
        <div class="bar"><i style="width:${S.best[t.id] || 0}%"></i></div>
      </button>`).join("")}
  </div>`).join("")}`;
}

// ---------- topic ----------
const TABS = [["lesson", "📖 Lesson"], ["dialogue", "🎭 Dialogue"], ["practice", "🎯 Practice"], ["boss", "⚔️ Boss battle"], ["memory", "🧠 Memory"], ["speed", "⚡ Speed"], ["fix", "🃏 Say it right"], ["spot", "🕵️ Right or wrong?"], ["models", "💬 Model answers"], ["talk", "🎲 Talk cards"]];
function topic(id, tab) {
  const t = byId(id);
  if (!t) return home();
  const tabs = TABS.filter(([k]) => !(k === "lesson" && !t.lesson) && !(k === "dialogue" && !t.dialogue) && !((k === "fix" || k === "spot" || k === "speed") && !t.corrections.length) && !(k === "models" && !t.models.length && !t.phrases.length));
  app.innerHTML = `
  <section class="thead" style="--c:${t.color}">
    <button class="back" onclick="go('home')">← All topics</button>
    <h2>${t.emoji} ${esc(t.title)}</h2><p>${esc(t.intro)}</p>
  </section>
  <nav class="tabs">${tabs.map(([k, l]) => `<button class="tab ${k === tab ? "on" : ""}" onclick="go('topic','${id}','${k}')">${l}</button>`).join("")}</nav>
  <section id="body"></section>`;
  const body = $("#body");
  if (tab === "practice") quiz(body, shuffle(withIds(t)), score => { S.best[id] = Math.max(S.best[id] || 0, score); save(); }, t.emoji + " " + t.title);
  if (tab === "fix") fixCards(body, t);
  if (tab === "lesson") lessonView(body, t);
  if (tab === "dialogue") dialogueView(body, t);
  if (tab === "boss") boss(body, id);
  if (tab === "memory") memory(body, id);
  if (tab === "speed") speed(body, id);
  if (tab === "spot") spot(body, t.corrections);
  if (tab === "models") models(body, t);
  if (tab === "talk") talk(body, t);
}

// ---------- quiz engine ----------
function fullSentence(ex, ans) {
  if (ex.t === "order") return ex.a;
  if (ex.q && ex.q.includes("___") && !ex.q.startsWith("Translate") && !/[:]$/.test(ex.q)) {
    return ex.q.replace(/\s*\([^)]*\)/g, "").replace("___", ans.replace(/^—$/, "")).replace(/\s+/g, " ").replace(/ '/g, "'").trim();
  }
  return ans;
}

function quiz(el, list, onDone, title = "Quiz", review = false) {
  let i = 0, right = 0;
  const next = () => {
    if (i >= list.length) return finish();
    const ex = list[i];
    const pct = Math.round(i / list.length * 100);
    el.innerHTML = `<div class="panel">
      <div class="qnum"><span>Question ${i + 1} / ${list.length}</span><span>✅ ${right}</span></div>
      <div class="prog"><i style="width:${pct}%"></i></div>
      <div id="qz"></div><div id="fb"></div></div>`;
    const qz = $("#qz", el);
    const correct = ex.t === "mc" ? ex.o[0] : ex.t === "fill" ? ex.a[0] : ex.a;
    const answered = ok => {
      if (ok) { right++; S.pts += 10 + Math.min(S.streak, 10); S.streak++; confetti(); bump("#pts"); }
      else S.streak = 0;
      S.answered++; S.days[today()] = (S.days[today()] || 0) + 1;
      if (ex._tid !== undefined) {
        const k = exKey(ex);
        if (!ok) S.wrong[k] = { n: ((S.wrong[k] || {}).n || 0) + 1, at: Date.now() };
        else if (S.wrong[k] && review) delete S.wrong[k];
      }
      save(); renderStats();
      const sent = fullSentence(ex, correct);
      $("#fb", el).innerHTML = `<div class="fb ${ok ? "ok" : "bad"}">
        <b>${ok ? ["Nice! 🎉", "Perfect! 💯", "You got it! ⭐", "Great job! 🥳"][Math.floor(Math.random() * 4)] : "Not quite 🙈"}</b><br>
        ${ok ? "" : `Correct answer: <b>${esc(correct)}</b><br>`}
        💡 ${esc(ex.ex || "")}
        <div style="margin-top:8px">“${esc(sent)}” ${sayBtn(sent, "🔊 Listen")} ${starBtn(sent, ex._tid)}</div>
      </div>
      <div class="actions"><button class="btn primary" id="nx">${i + 1 < list.length ? "Next →" : "See results 🏁"}</button></div>`;
      $("#nx", el).onclick = () => { i++; next(); };
      $("#nx", el).focus();
    };

    if (ex.t === "mc") {
      qz.innerHTML = `<p class="q">${esc(ex.q)}</p><div class="opts">${shuffle(ex.o).map(o => `<button class="opt">${o === "—" ? "(no word)" : esc(o)}</button>`).join("")}</div>`;
      qz.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const ok = b.textContent === ex.o[0];
        qz.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.textContent === ex.o[0]) x.classList.add("ok"); });
        if (!ok) b.classList.add("bad");
        answered(ok);
      });
    }
    if (ex.t === "fill") {
      qz.innerHTML = `<p class="q">${esc(ex.q).replace("___", "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</p>
        <input class="fill" placeholder="Type the missing word(s)…" autocomplete="off" autocapitalize="off">
        <div class="actions"><button class="btn primary" id="chk">Check ✔</button></div>`;
      const inp = $("input", qz);
      inp.focus();
      const check = () => {
        if (!inp.value.trim()) return;
        const v = norm(inp.value);
        const ok = ex.a.some(a => norm(a) === v || norm(a).replace(/^'/, "") === v.replace(/^'/, ""));
        inp.disabled = true; $("#chk", qz).remove();
        inp.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
        answered(ok);
      };
      $("#chk", qz).onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter") check(); };
    }
    if (ex.t === "order") {
      const words = ex.a.replace(/[?.!]$/, "").split(" ");
      const end = ex.a.slice(-1);
      let picked = [];
      let pool = shuffle(words.map((w, k) => ({ w, k })));
      if (pool.map(p => p.w).join(" ") === words.join(" ")) pool.reverse();
      qz.innerHTML = `<p class="q">Tap the words to build the sentence ${end === "?" ? "(it's a question!)" : ""}</p>
        <div class="words answer" id="ans"></div><div class="words" id="pool"></div>
        <div class="actions"><button class="btn ghost" id="clr">↺ Reset</button><button class="btn primary" id="chk">Check ✔</button></div>`;
      const draw = () => {
        $("#ans", qz).innerHTML = picked.map((p, n) => `<button class="w" data-n="${n}">${esc(p.w)}</button>`).join("");
        $("#pool", qz).innerHTML = pool.map((p, n) => `<button class="w" data-n="${n}">${esc(p.w)}</button>`).join("");
        $("#ans", qz).querySelectorAll(".w").forEach(b => b.onclick = () => { pool.push(picked.splice(+b.dataset.n, 1)[0]); draw(); });
        $("#pool", qz).querySelectorAll(".w").forEach(b => b.onclick = () => { picked.push(pool.splice(+b.dataset.n, 1)[0]); draw(); });
      };
      draw();
      $("#clr", qz).onclick = () => { pool = pool.concat(picked); picked = []; draw(); };
      $("#chk", qz).onclick = () => {
        if (pool.length) return;
        const ok = norm(picked.map(p => p.w).join(" ")) === norm(ex.a);
        qz.querySelectorAll("button").forEach(b => b.disabled = true);
        $("#ans", qz).style.borderColor = ok ? "var(--ok)" : "var(--bad)";
        answered(ok);
      };
    }
  };
  const finish = () => {
    const score = Math.round(right / list.length * 100);
    const stars = score >= 90 ? "⭐⭐⭐" : score >= 70 ? "⭐⭐☆" : score >= 40 ? "⭐☆☆" : "☆☆☆";
    onDone && onDone(score);
    S.log.unshift({ at: Date.now(), title, right, total: list.length }); S.log = S.log.slice(0, 30); save();
    if (score >= 70) confetti();
    el.innerHTML = `<div class="panel end">
      <div class="stars">${stars}</div>
      <h2>${right} / ${list.length} correct</h2>
      <p>${score >= 90 ? "Amazing! You're a small talk pro! 🏆" : score >= 70 ? "Great work! Just a few to review. 💪" : "Good practice! Try again to beat your score. 🌱"}</p>
      <div class="actions" style="justify-content:center">
        <button class="btn primary" id="again">🔁 Try again</button>
        <button class="btn ghost" onclick="go('home')">🏠 Topics</button>
      </div></div>`;
    $("#again", el).onclick = () => review ? go("box") : quiz(el, shuffle(list), onDone, title, review);
  };
  next();
}

// ---------- say it right (flip cards) ----------
function fixCards(el, t) {
  el.innerHTML = `<div class="panel"><p style="margin-top:0">Read the ❌ sentence and try to fix it out loud. Then tap the card to check! 🔄</p>
    ${t.corrections.map(([w, c, tip]) => `
    <div class="flip" onclick="this.classList.toggle('on')">
      <div class="in">
        <div class="face f"><span class="lbl">❌ HOW CAN YOU FIX THIS?</span><span class="s">${esc(w)}</span></div>
        <div class="face b"><span class="lbl">✅ SAY IT LIKE THIS</span><span class="s">${esc(c)}
          ${sayBtn(c)} ${starBtn(c, t.id)}</span>
          ${tip ? `<span class="tip">💡 ${esc(tip)}</span>` : ""}</div>
      </div></div>`).join("")}</div>`;
  // fit card height to its content
  el.querySelectorAll(".flip .in").forEach(inn => {
    const h = Math.max(...[...inn.children].map(f => f.scrollHeight));
    inn.style.minHeight = h + "px";
  });
}

// ---------- right or wrong game ----------
function spot(el, corrections, rounds = 10) {
  const items = shuffle(corrections).slice(0, rounds).map(([w, c, tip]) => {
    const isRight = Math.random() < 0.5;
    return { s: isRight ? c.split(" / ")[0] : w, isRight, c, tip };
  });
  let i = 0, right = 0;
  const next = () => {
    if (i >= items.length) {
      el.innerHTML = `<div class="panel end"><div class="stars">${right >= items.length * .9 ? "🕵️🏆" : "🕵️"}</div>
        <h2>${right} / ${items.length}</h2><p>Great detective work!</p>
        <div class="actions" style="justify-content:center"><button class="btn primary" id="again">🔁 Play again</button></div></div>`;
      $("#again", el).onclick = () => spot(el, corrections, rounds);
      if (right >= items.length * .7) confetti();
      return;
    }
    const it = items[i];
    el.innerHTML = `<div class="panel">
      <div class="qnum"><span>Round ${i + 1} / ${items.length}</span><span>✅ ${right}</span></div>
      <div class="prog"><i style="width:${i / items.length * 100}%"></i></div>
      <p class="q" style="text-align:center;font-size:1.5rem">“${esc(it.s)}”</p>
      <div class="btnrow" style="justify-content:center" id="choice">
        <button class="btn yes" data-v="1">✅ Correct</button>
        <button class="btn no" data-v="0">❌ Mistake</button>
      </div><div id="fb"></div></div>`;
    el.querySelectorAll("#choice button").forEach(b => b.onclick = () => {
      const ok = (b.dataset.v === "1") === it.isRight;
      if (ok) { right++; S.pts += 5; S.streak++; confetti(); bump("#pts"); } else S.streak = 0;
      save(); renderStats();
      el.querySelectorAll("#choice button").forEach(x => x.disabled = true);
      $("#fb", el).innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "Yes! 🎉" : "Oops 🙈"}</b><br>
        ${it.isRight ? "This sentence is correct." : `Better: <b>${esc(it.c)}</b>`}
        ${it.tip ? `<br>💡 ${esc(it.tip)}` : ""}
        ${sayBtn(it.c)}</div>
        <div class="actions"><button class="btn primary" id="nx">Next →</button></div>`;
      $("#nx", el).onclick = () => { i++; next(); };
    });
  };
  next();
}

// ---------- model answers & phrases ----------
function models(el, t) {
  el.innerHTML = `<div class="panel">
    ${t.models.length ? `<h3 style="margin-top:0">💬 Model answers</h3>
    <p style="color:var(--muted);margin-top:-6px">Your own ideas, in natural English. Read them aloud, then try answering in your own words!</p>
    ${t.models.map(m => `<div class="model" style="--c:${t.color}">
      <div class="mq">Q: ${esc(m.q)}</div>
      <div>${esc(m.a)}</div>
      ${m.zh ? `<div class="zh">🇨🇳 ${esc(m.zh)}</div>` : ""}
      <div class="actions" style="margin-top:8px">
        ${sayBtn(m.a, "🔊 Listen")} ${starBtn(m.a, t.id)}
        ${m.zh ? `<button class="say" onclick="this.closest('.model').classList.toggle('showzh')">中文</button>` : ""}
      </div></div>`).join("")}` : ""}
    ${t.phrases.length ? `<h3>🧰 Useful phrases</h3><div class="phr">${t.phrases.map(([a, b]) => `<div><b>${esc(a)}</b><br>${esc(b)} ${sayBtn(/[\u4e00-\u9fff]/.test(a) ? b : a + ". " + b)} ${starBtn(/[\u4e00-\u9fff]/.test(a) ? b : a + " → " + b, t.id)}</div>`).join("")}</div>` : ""}
  </div>`;
}

// ---------- talk cards ----------
function talk(el, t) {
  let deck = shuffle(t.discuss), i = 0, left = 60;
  const draw = () => {
    if (window._timer) { clearInterval(window._timer); window._timer = null; }
    left = 60;
    const q = deck[i % deck.length];
    el.innerHTML = `<div class="talk" style="--c:${t.color}">
        <div>Card ${(i % deck.length) + 1} / ${deck.length}</div>
        <div class="tq">${esc(q)}</div>
        <div class="timer" id="tm">⏱️ 60</div></div>
      <div class="actions" style="justify-content:center">
        <button class="btn" id="sp">🔊 Hear it</button>
        <button class="btn" id="go">▶️ Talk for 1 minute</button>
        <button class="btn primary" id="nx">🎲 Next card</button>
      </div>
      <p style="text-align:center;color:var(--muted)">Answer out loud with 2–3 sentences, then ask a question back: <i>“What about you?”</i></p>`;
    $("#sp", el).onclick = () => speak(q);
    $("#nx", el).onclick = () => { i++; draw(); };
    $("#go", el).onclick = () => {
      if (window._timer) return;
      window._timer = setInterval(() => {
        left--;
        const tm = $("#tm", el);
        if (!tm) { clearInterval(window._timer); window._timer = null; return; }
        tm.textContent = left > 0 ? `⏱️ ${left}` : "🎉 Time! Well done!";
        if (left <= 0) { clearInterval(window._timer); window._timer = null; S.pts += 15; save(); renderStats(); bump("#pts"); confetti(); }
      }, 1000);
    };
  };
  draw();
}

// ---------- cheat sheet ----------
function cheat() {
  app.innerHTML = `<section class="thead" style="--c:#3b6fd8">
    <button class="back" onclick="go('home')">← All topics</button>
    <h2>📒 Cheat sheet</h2><p>All your grammar points from class on one page.</p></section>
    ${CHEATSHEET.map(c => `<div class="cheat" style="--c:${c.color}"><h3>${c.title}</h3><div class="body">${c.html}</div></div>`).join("")}
    <div class="actions" style="justify-content:center"><button class="btn primary" onclick="go('mix')">🎲 Test yourself</button></div>`;
}

// ---------- mix ----------
function mix() {
  const all = TOPICS.flatMap(withIds);
  app.innerHTML = `<section class="thead" style="--c:#e0503a">
    <button class="back" onclick="go('home')">← All topics</button>
    <h2>🎲 Quick mix</h2><p>15 random questions from every topic.</p></section><section id="body"></section>`;
  quiz($("#body"), shuffle(all).slice(0, 15), null, "🎲 Quick mix");
}

// ---------- study box ----------
const BLANK = () => ({ pts: 0, streak: 0, best: {}, speed: {}, wrong: {}, stars: [], log: [], days: {}, answered: 0 });
function box() {
  const wrongEx = Object.keys(S.wrong).map(k => {
    const [tid, i] = k.split(":"); const t = byId(tid);
    return t && t.exercises[+i] ? Object.assign({ _tid: tid, _i: +i }, t.exercises[+i]) : null;
  }).filter(Boolean);
  const ans = ex => ex.t === "mc" ? ex.o[0] : ex.t === "fill" ? ex.a[0] : ex.a;
  const fmt = ms => new Date(ms).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const byTopic = TOPICS.map(t => [t, wrongEx.filter(e => e._tid === t.id).sort((a, b) => S.wrong[exKey(b)].n - S.wrong[exKey(a)].n)]).filter(([, l]) => l.length);
  app.innerHTML = `<section class="thead" style="--c:#6a4fc9">
    <button class="back" onclick="go('home')">← All topics</button>
    <h2>📚 My study box</h2><p>Your progress, mistakes and saved sentences are kept here automatically.</p></section>
  <div class="statgrid">
    <div><b>${S.answered}</b><span>questions answered</span></div>
    <div><b>${Object.keys(S.days).length}</b><span>days studied</span></div>
    <div><b>${dayStreak()}</b><span>day streak 📅</span></div>
    <div><b>${S.pts}</b><span>points ⭐</span></div>
  </div>
  <div class="panel boxsec">
    <h3>🔁 Mistakes to review (${wrongEx.length})</h3>
    ${wrongEx.length ? `<p class="muted">Every question you get wrong goes here. Answer it correctly in a review and it leaves the box.</p>
      <button class="btn primary" id="rev">Review ${Math.min(wrongEx.length, 15)} mistakes</button>
      ${byTopic.map(([t, l]) => `<h4>${t.emoji} ${esc(t.title)}</h4><ul class="mlist">${l.map(e => `<li><span>${esc(e.t === "order" ? "Build: " + e.a : e.q)}</span> <b>→ ${esc(ans(e))}</b>${S.wrong[exKey(e)].n > 1 ? ` <em>×${S.wrong[exKey(e)].n}</em>` : ""}</li>`).join("")}</ul>`).join("")}`
      : `<p class="muted">No mistakes saved yet. Wrong answers from any practice will show up here. 🎉</p>`}
  </div>
  <div class="panel boxsec">
    <h3>★ Saved sentences (${S.stars.length})</h3>
    ${S.stars.length ? `<div class="phr">${S.stars.map(x => `<div>${byId(x.tid) ? byId(x.tid).emoji + " " : ""}${esc(x.s)} ${sayBtn(x.s.replace(" → ", ". "))} <button class="say" data-star="${esc(x.s)}" data-rm="1">✕ Remove</button></div>`).join("")}</div>`
      : `<p class="muted">Tap ☆ Save next to any sentence (in answers, flip cards, model answers or phrases) to keep it here.</p>`}
  </div>
  <div class="panel boxsec">
    <h3>🗓️ Recent sessions</h3>
    ${S.log.length ? `<ul class="mlist">${S.log.slice(0, 10).map(l => `<li><span>${esc(l.title)}</span> <b>${l.right}/${l.total}</b> <em>${fmt(l.at)}</em></li>`).join("")}</ul>` : `<p class="muted">Finished quizzes will be listed here.</p>`}
  </div>
  <div class="panel boxsec">
    <h3>💾 Backup & move to another device</h3>
    <p class="muted">Everything is saved in this browser. To move it to your phone or another browser, copy the backup code and paste it into the study box there.</p>
    <textarea id="bk" readonly rows="3"></textarea>
    <div class="actions"><button class="btn" id="cp">📋 Copy backup code</button></div>
    <textarea id="rs" rows="3" placeholder="Paste a backup code here…"></textarea>
    <div class="actions"><button class="btn" id="ld">⬆️ Restore from code</button><button class="btn ghost" id="rst">🗑️ Reset everything</button></div>
    <p id="msg" class="muted"></p>
  </div>`;
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  $("#bk").value = code;
  const msg = t => { $("#msg").textContent = t; };
  if ($("#rev")) $("#rev").onclick = () => {
    app.innerHTML = `<section class="thead" style="--c:#6a4fc9"><button class="back" onclick="go('box')">← Study box</button>
      <h2>🔁 Review my mistakes</h2><p>Get them right to clear them from your box.</p></section><section id="body"></section>`;
    quiz($("#body"), shuffle(wrongEx).slice(0, 15), null, "🔁 Mistake review", true);
  };
  $("#cp").onclick = async () => {
    try { await navigator.clipboard.writeText(code); msg("Copied! Paste it into the study box on your other device. ✅"); }
    catch (e) { $("#bk").select(); msg("Select the code above and copy it."); }
  };
  $("#ld").onclick = () => {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob($("#rs").value.trim()))));
      if (typeof d !== "object" || d === null || typeof d.pts !== "number") throw 0;
      Object.assign(S, BLANK(), d); save(); renderStats(); go("box");
      $("#msg").textContent = "Restored! 🎉";
    } catch (e) { msg("That code doesn't look right. Please copy the whole code and try again."); }
  };
  let armed = false;
  $("#rst").onclick = () => {
    if (!armed) { armed = true; $("#rst").textContent = "Tap again to really reset"; return; }
    Object.assign(S, BLANK()); save(); renderStats(); go("box");
  };
}

// ---------- start ----------
renderStats();
const h = location.hash.slice(1);
if (h === "cheat" || h === "mix" || h === "box") go(h); else if (/^play-(memory|boss|speed)$/.test(h)) go("arcade", h.slice(5)); else if (byId(h)) go("topic", h); else home();

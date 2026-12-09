// ---------- mini-games: memory match, boss battle, speed round ----------
const firstAlt = s => s.split(" / ")[0];
const shortTxt = s => firstAlt(s).replace(/\s*\(.*?\)\s*/g, " ").split(" · ")[0].trim();

function gamePool(tid) {
  const ts = tid === "all" ? TOPICS : [byId(tid)];
  const pairs = [], mcs = [], sents = [];
  ts.forEach(t => {
    t.corrections.forEach(([w, c, tip]) => {
      pairs.push({ a: "❌ " + w, b: "✅ " + firstAlt(c), tid: t.id });
      sents.push({ s: firstAlt(c), ok: true, c, tip, tid: t.id }, { s: w, ok: false, c, tip, tid: t.id });
      mcs.push({ t: "mc", q: "Which one sounds natural?", o: [firstAlt(c), w], ex: tip || "", _tid: t.id });
    });
    t.phrases.forEach(([a, b]) => { if (!/[一-鿿]/.test(a) || true) pairs.push({ a: shortTxt(a), b: shortTxt(b), tid: t.id, phrase: true }); });
    t.exercises.forEach((e, i) => { if (e.t === "mc") mcs.push(Object.assign({ _tid: t.id, _i: i }, e)); });
  });
  return { pairs, mcs, sents };
}

function award(n) { S.pts += n; save(); renderStats(); bump("#pts"); }

// ----- memory match -----
function memory(el, tid) {
  const pool = gamePool(tid);
  // prefer corrections, fill up with phrases
  const corr = shuffle(pool.pairs.filter(p => !p.phrase)), phr = shuffle(pool.pairs.filter(p => p.phrase));
  const chosen = corr.concat(phr).slice(0, 6);
  const cards = shuffle(chosen.flatMap((p, k) => [{ k, txt: p.a, side: "a" }, { k, txt: p.b, side: "b" }]));
  let open = [], found = 0, moves = 0, lock = false;
  const t0 = Date.now();
  el.innerHTML = `<div class="panel game">
    <div class="ghead"><span>🧠 Match each mistake with its fix (or each phrase with its meaning)</span><span id="mv">Moves: 0</span></div>
    <div class="mem">${cards.map((c, i) => `<button class="mcard" data-i="${i}"><span class="mback">?</span><span class="mface ${c.side}">${esc(c.txt)}</span></button>`).join("")}</div>
    <div id="mres"></div></div>`;
  el.querySelectorAll(".mcard").forEach(b => b.onclick = () => {
    if (lock || b.classList.contains("up")) return;
    b.classList.add("up"); open.push(b);
    if (open.length < 2) return;
    moves++; $("#mv", el).textContent = "Moves: " + moves;
    const [x, y] = open.map(o => cards[+o.dataset.i]);
    if (x.k === y.k && x.side !== y.side) {
      open.forEach(o => o.classList.add("done")); open = []; found++;
      const p = chosen[x.k]; speak(p.b.replace(/^✅ /, ""));
      if (found === chosen.length) {
        const secs = Math.round((Date.now() - t0) / 1000);
        const pts = Math.max(20, 80 - (moves - chosen.length) * 5);
        award(pts); confetti();
        $("#mres", el).innerHTML = `<div class="fb ok"><b>All pairs found! 🎉</b><br>${moves} moves · ${secs} seconds · +${pts} points
          <div class="actions"><button class="btn primary" id="again">🔁 New cards</button></div></div>`;
        $("#again", el).onclick = () => memory(el, tid);
      }
    } else {
      lock = true;
      open.forEach(o => o.classList.add("miss"));
      setTimeout(() => { open.forEach(o => o.classList.remove("up", "miss")); open = []; lock = false; }, 950);
    }
  });
}

// ----- boss battle -----
function monster(color) {
  return `<svg viewBox="0 0 200 180" class="boss-svg" aria-hidden="true">
    <ellipse cx="100" cy="168" rx="70" ry="9" fill="#0006"/>
    <path d="M30 160 C20 110 35 60 62 46 L52 12 L78 38 C92 32 108 32 122 38 L148 12 L138 46 C165 60 180 110 170 160 L150 150 L135 163 L118 150 L100 164 L82 150 L65 163 L50 150 Z"
      fill="${color}" stroke="#120d0b" stroke-width="5" stroke-linejoin="round"/>
    <path d="M45 120 C60 135 140 135 155 120" fill="none" stroke="#120d0b" stroke-width="3" opacity=".35"/>
    <ellipse cx="76" cy="88" rx="17" ry="20" fill="#fff6d8" stroke="#120d0b" stroke-width="4"/>
    <ellipse cx="124" cy="88" rx="17" ry="20" fill="#fff6d8" stroke="#120d0b" stroke-width="4"/>
    <circle class="pupil" cx="79" cy="92" r="7" fill="#120d0b"/><circle class="pupil" cx="121" cy="92" r="7" fill="#120d0b"/>
    <path d="M70 124 L80 116 L90 126 L100 116 L110 126 L120 116 L130 124" fill="#fff6d8" stroke="#120d0b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M58 64 L90 74 M142 64 L110 74" stroke="#120d0b" stroke-width="6" stroke-linecap="round"/>
  </svg>`;
}
const BOSS_NAMES = { starters: "The Awkward Silence", moving: "Jet Lag Golem", family: "Auntie Questions", food: "The Picky Gremlin", music: "Off-Key Banshee",
  sports: "Couch Troll", sleep: "Nightmare Moth", travel: "Spider of Fear", gossip: "Rumour Hydra", movies: "Spoiler Wraith", astrology: "Horoscope Imp",
  texting: "Typo Goblin", holiday: "Campfire Shade", all: "Grammar Titan" };

function boss(el, tid) {
  const pool = shuffle(gamePool(tid).mcs);
  const t = byId(tid);
  const color = t ? t.color : "#c0392b";
  const maxHp = Math.min(8, pool.length), name = BOSS_NAMES[tid] || "Grammar Beast";
  let hp = maxHp, lives = 3, i = 0;
  const hearts = () => "❤️".repeat(lives) + "🖤".repeat(3 - lives);
  const draw = () => {
    if (hp <= 0 || lives <= 0 || i >= pool.length) return end();
    const ex = pool[i];
    el.innerHTML = `<div class="panel game bossgame">
      <div class="arena">
        <div class="bossbox" id="bb">${monster(color)}<div class="bname">${esc(name)}</div>
          <div class="hp"><i style="width:${hp / maxHp * 100}%"></i></div></div>
        <div class="me">You: <span>${hearts()}</span></div>
      </div>
      <p class="q">${esc(ex.q)}</p>
      <div class="opts">${shuffle(ex.o).map(o => `<button class="opt">${o === "—" ? "(no word)" : esc(o)}</button>`).join("")}</div>
      <div id="fb"></div></div>`;
    el.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const ok = b.textContent === ex.o[0];
      el.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.textContent === ex.o[0]) x.classList.add("ok"); });
      const bb = $("#bb", el);
      if (ok) { hp--; bb.classList.add("hit"); $(".hp i", el).style.width = (hp / maxHp * 100) + "%"; S.streak++; }
      else { lives--; b.classList.add("bad"); el.querySelector(".game").classList.add("hurt"); $(".me span", el).textContent = hearts(); S.streak = 0;
        if (ex._i !== undefined) { const k = ex._tid + ":" + ex._i; S.wrong[k] = { n: ((S.wrong[k] || {}).n || 0) + 1, at: Date.now() }; } }
      save(); renderStats();
      $("#fb", el).innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? ["💥 Critical hit!", "⚔️ Direct hit!", "🔥 Burn!", "✨ Nice strike!"][Math.floor(Math.random() * 4)] : "🩸 Ouch! The boss hits back."}</b>
        ${ok ? "" : `<br>Correct: <b>${esc(ex.o[0])}</b>`}${ex.ex ? `<br>💡 ${esc(ex.ex)}` : ""}</div>
        <div class="actions"><button class="btn primary" id="nx">${hp <= 0 ? "Finish him! ⚔️" : lives <= 0 ? "…" : "Next attack →"}</button></div>`;
      $("#nx", el).onclick = () => { i++; draw(); };
      $("#nx", el).focus();
    });
  };
  const end = () => {
    const win = hp <= 0;
    if (win) { award(50 + lives * 10); confetti(); }
    el.innerHTML = `<div class="panel game end">
      <div class="bossbox ${win ? "dead" : ""}">${monster(color)}</div>
      <h2>${win ? `You defeated ${esc(name)}! 🏆` : `${esc(name)} wins this time…`}</h2>
      <p>${win ? `+${50 + lives * 10} points. Your English is getting stronger!` : "Every mistake was saved to your study box. Review them and come back stronger! 💪"}</p>
      <div class="actions" style="justify-content:center"><button class="btn primary" id="again">⚔️ Fight again</button>
      ${win ? "" : `<button class="btn" onclick="go('box')">📚 Study box</button>`}</div></div>`;
    $("#again", el).onclick = () => boss(el, tid);
  };
  draw();
}

// ----- speed round -----
function speed(el, tid) {
  const sents = shuffle(gamePool(tid).sents);
  if (!S.speed) S.speed = {};
  let i = 0, score = 0, combo = 0, left = 45, missed = [];
  el.innerHTML = `<div class="panel game end">
    <h2>⚡ Speed round</h2><p>45 seconds. Is the sentence <b>correct</b> or does it have a <b>mistake</b>? Combos give extra points!</p>
    <p class="muted">Best score: ${S.speed[tid] || 0}</p>
    <div class="actions" style="justify-content:center"><button class="btn primary" id="go">▶️ Start</button></div></div>`;
  $("#go", el).onclick = () => {
    el.innerHTML = `<div class="panel game speedgame">
      <div class="ghead"><span id="tl">⏱️ 45</span><span id="sc">Score: 0</span><span id="cb"></span></div>
      <div class="tbar"><i id="tb"></i></div>
      <p class="q bigq" id="sq"></p>
      <div class="btnrow" style="justify-content:center">
        <button class="btn yes big" data-v="1">✅ Correct</button><button class="btn no big" data-v="0">❌ Mistake</button></div>
      <p class="muted" style="text-align:center">Keyboard: ← correct · → mistake</p></div>`;
    const show = () => { $("#sq", el).textContent = "“" + sents[i % sents.length].s + "”"; };
    const answer = v => {
      if (left <= 0) return;
      const it = sents[i % sents.length], ok = v === it.ok;
      if (ok) { combo++; score += 10 * Math.min(1 + Math.floor(combo / 3), 4); }
      else { combo = 0; missed.push(it); }
      const q = $("#sq", el); q.classList.remove("flashok", "flashbad"); void q.offsetWidth; q.classList.add(ok ? "flashok" : "flashbad");
      $("#sc", el).textContent = "Score: " + score;
      $("#cb", el).textContent = combo >= 3 ? `🔥 x${Math.min(1 + Math.floor(combo / 3), 4)}` : "";
      i++; show();
    };
    el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => answer(b.dataset.v === "1"));
    const key = e => { if (e.key === "ArrowLeft") answer(true); if (e.key === "ArrowRight") answer(false); };
    document.addEventListener("keydown", key);
    show();
    window._timer = setInterval(() => {
      left--;
      const tl = $("#tl", el);
      if (!tl) { clearInterval(window._timer); window._timer = null; document.removeEventListener("keydown", key); return; }
      tl.textContent = "⏱️ " + left; $("#tb", el).style.width = (left / 45 * 100) + "%";
      if (left <= 0) {
        clearInterval(window._timer); window._timer = null; document.removeEventListener("keydown", key);
        const best = score > (S.speed[tid] || 0);
        if (best) S.speed[tid] = score;
        award(Math.round(score / 5)); if (best && score) confetti();
        const uniq = [...new Map(missed.map(m => [m.c, m])).values()];
        el.innerHTML = `<div class="panel game end"><h2>${best && score ? "🏆 New best: " : "Score: "}${score}</h2>
          <p>+${Math.round(score / 5)} points</p>
          ${uniq.length ? `<div style="text-align:left"><h3>Review these</h3><ul class="mlist">${uniq.map(m => `<li>${esc(m.ok ? m.s : m.s)} <b>→ ${esc(firstAlt(m.c))}</b> ${sayBtn(firstAlt(m.c))}</li>`).join("")}</ul></div>` : "<p>Perfect run! No mistakes! 🔥</p>"}
          <div class="actions" style="justify-content:center"><button class="btn primary" id="again">⚡ Play again</button></div></div>`;
        $("#again", el).onclick = () => speed(el, tid);
      }
    }, 1000);
  };
}

// ----- arcade page (all topics) -----
function arcade(kind) {
  const titles = { memory: "🧠 Memory match", boss: "⚔️ Boss battle: Grammar Titan", speed: "⚡ Speed round" };
  app.innerHTML = `<section class="thead" style="--c:#ff7a29">
    <button class="back" onclick="go('home')">← All topics</button>
    <h2>${titles[kind]}</h2><p>Mixed from every topic.</p></section><section id="body"></section>`;
  ({ memory, boss, speed })[kind]($("#body"), "all");
}

// ---------- lesson & dialogue views ----------
const plain = h => h.replace(/<s>.*?<\/s>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
function lessonView(el, t) {
  el.innerHTML = `<div class="panel lesson">
    ${t.pic && PICS[t.pic] ? `<div class="picbox">${PICS[t.pic]}</div>` : ""}
    ${t.lesson.map(([h, body], i) => `<div class="lpoint"><span class="lnum">${i + 1}</span><div><h4>${esc(h)}</h4><p>${body}</p>
      ${sayBtn(plain(body).replace(/[·→]/g, ","), "🔊 Listen")}</div></div>`).join("")}
    <div class="actions">
      ${t.dialogue ? `<button class="btn" onclick="go('topic','${t.id}','dialogue')">🎭 Hear the dialogue</button>` : ""}
      <button class="btn primary" onclick="go('topic','${t.id}','practice')">🎯 Practice now</button>
      <button class="btn" onclick="go('topic','${t.id}','boss')">⚔️ Boss battle</button>
    </div></div>`;
}

function voicesFor(names) {
  const vs = ("speechSynthesis" in window ? speechSynthesis.getVoices() : []).filter(v => /^en(-|_|$)/i.test(v.lang));
  const map = {};
  names.forEach((n, i) => { map[n] = { voice: vs.length ? vs[(i * 3) % vs.length] : null, pitch: [1, 1.25, 0.85, 1.1][i % 4], rate: 0.95 }; });
  return map;
}
function sayLine(text, v, done) {
  if (!("speechSynthesis" in window)) { setTimeout(done, 400); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = (v.voice && v.voice.lang) || "en-GB"; if (v.voice) u.voice = v.voice; u.pitch = v.pitch; u.rate = v.rate;
  let fired = false; const fin = () => { if (!fired) { fired = true; done && done(); } };
  u.onend = fin; u.onerror = fin;
  setTimeout(fin, 1500 + text.length * 90);
  speechSynthesis.speak(u);
}
function dialogueView(el, t) {
  const names = [...new Set(t.dialogue.map(d => d[0]))];
  const me = names.includes("Felicia") ? "Felicia" : names[names.length - 1];
  let run = 0;
  el.innerHTML = `<div class="panel">
    <p class="muted" style="margin-top:0">Tap a bubble to hear it. Press ▶️ to hear the whole conversation, or 🎭 to play <b>${esc(me)}</b> yourself: say your line out loud, then reveal it.</p>
    <div class="actions" style="margin-top:0">
      <button class="btn primary" id="playall">▶️ Play all</button>
      <button class="btn" id="role">🎭 Role-play as ${esc(me)}</button>
      <button class="btn ghost" id="stop">⏹ Stop</button>
    </div>
    <div class="chat">${t.dialogue.map(([n, line], i) => `<div class="bub ${n === me ? "me" : "them"}" data-i="${i}"><b>${esc(n)}</b><span>${esc(line)}</span></div>`).join("")}</div>
    <div id="turn"></div>
    <div class="actions"><button class="btn" onclick="go('topic','${t.id}','practice')">🎯 Practice this grammar →</button></div></div>`;
  const bubs = [...el.querySelectorAll(".bub")];
  const clear = () => bubs.forEach(b => b.classList.remove("now"));
  const stop = () => { run++; if ("speechSynthesis" in window) speechSynthesis.cancel(); clear(); bubs.forEach(b => b.classList.remove("hide")); $("#turn", el).innerHTML = ""; };
  bubs.forEach(b => b.onclick = () => { if (b.classList.contains("hide")) return; stop(); const [n, line] = t.dialogue[+b.dataset.i]; b.classList.add("now"); sayLine(line, voicesFor(names)[n], clear); });
  const play = (role) => {
    stop(); const my = run; const vm = voicesFor(names);
    if (role) bubs.forEach((b, i) => { if (t.dialogue[i][0] === me) b.classList.add("hide"); });
    const step = i => {
      if (my !== run) return;
      clear();
      if (i >= t.dialogue.length) { $("#turn", el).innerHTML = role ? `<div class="fb ok"><b>Great role-play! 🎉</b> +10 points</div>` : ""; if (role) award(10); return; }
      const [n, line] = t.dialogue[i]; const b = bubs[i];
      b.classList.add("now"); b.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (role && n === me) {
        $("#turn", el).innerHTML = `<div class="fb"><b>🎤 Your turn!</b> Say ${esc(me)}'s line out loud, then reveal it.
          <div class="actions"><button class="btn primary" id="rev">👀 Reveal & hear it</button></div></div>`;
        $("#rev", el).onclick = () => { b.classList.remove("hide"); $("#turn", el).innerHTML = ""; sayLine(line, vm[n], () => setTimeout(() => step(i + 1), 300)); };
      } else sayLine(line, vm[n], () => setTimeout(() => step(i + 1), 300));
    };
    step(0);
  };
  $("#playall", el).onclick = () => play(false);
  $("#role", el).onclick = () => play(true);
  $("#stop", el).onclick = stop;
}
if ("speechSynthesis" in window) speechSynthesis.getVoices();

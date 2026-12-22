/* 闯关课：地图、六步课、复习卡片（1/3/7/14 天）、错题本。进度只存在本机浏览器里。 */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = window.CONCEPTS, BY = Object.fromEntries(C.map(c => [c.id, c])), Q = window.QUIZ, L = window.LESSONS;
const LV = {must: '必须会讲', use: '会用就行', know: '了解即可'}, GAP = [1, 3, 7, 14], KEY = 'alg-learn-v1';
// 在主站里用相对链接；单独预览时指向线上主站
const SITE = /\/Algebra\/learn\//i.test(location.pathname) || location.protocol === 'file:' ? '../' : 'https://feliciahuang77.github.io/Study-Storage/Algebra/';

/* ---------- 存档 ---------- */
const blank = () => ({steps: {}, seen: {}, cards: {}, wrong: []});
let S = blank();
const clean = o => ({...blank(), ...(o && typeof o === 'object' ? o : {})});
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} badges(); };
const day = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };

/* ---------- 文字 → HTML ---------- */
const tex = (s, d) => katex.renderToString(s, {displayMode: d, throwOnError: false});
const R = s => s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$]+?)\$/g, (_, m) => tex(m, false))
  .replace(/\{\{(\w+)\}\}/g, (_, k) => `<button class="sym" data-sym="${k}" title="点开看解释">${tex(SYM[k].t)}</button>`)
  .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, u, t) => `<a href="${SITE}${u}">${t}</a>`);

const pop = $('#pop');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sym]');
  if (b) {
    const s = SYM[b.dataset.sym];
    pop.innerHTML = `<button class="btn" data-close>关闭</button><div class="big">${tex(s.t)}</div><p class="small">${s.read}</p><p>${R(s.mean)}</p><p><b>例：</b>${R(s.ex)}</p>`;
    pop.hidden = false; $('[data-close]', pop).focus({preventScroll: true}); pop._from = b;
  } else if (e.target.closest('[data-close]') || !e.target.closest('#pop')) closePop();
});
const closePop = () => { if (!pop.hidden) { pop.hidden = true; if (pop._from && pop._from.isConnected) pop._from.focus({preventScroll: true}); } };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });

/* ---------- 卡片 ---------- */
const CARD = {};
Object.values(L).forEach(l => l.cards.forEach(([id, q, a]) => CARD[id] = {q, a, from: l.concept}));
C.forEach(c => CARD['c-' + c.id] = {q: `<b>${c.zh}</b> <span class="en">${c.en}</span><br>用一句人话说它是什么，再举一个数字例子。`, a: `${c.plain}<br><b>例：</b>${c.ex}<br><span class="en">${c.say}</span>`, from: c.id});
const due = () => Object.keys(S.cards).filter(k => CARD[k] && S.cards[k].due && S.cards[k].due <= day());
const add = ids => { ids.forEach(k => { if (!S.cards[k]) S.cards[k] = {n: 0, due: day()}; }); save(); };
const open_ = () => S.wrong.filter(w => !w.ok);
function badges() { $('#nDue').textContent = due().length || ''; $('#nBad').textContent = open_().length || ''; }

/* ---------- 讲义译文：点开时才加载 ---------- */
const BASE = $('script[src$="script/index.js"]').getAttribute('src').replace('index.js', '');
const scripts = c => { const h = c.des.filter(k => SCRIPT_INDEX[k]); return h.length ? `<h4>老师的讲义原文（英译）</h4>${h.map(k => `<details data-sec="${k}"><summary class="en">${R(SCRIPT_INDEX[k])}</summary><div class="scr">正在打开……</div></details>`).join('')}` : ''; };
document.addEventListener('toggle', e => {
  const d = e.target, k = d.dataset && d.dataset.sec; if (!k || !d.open) return;
  const put = () => { $('.scr', d).innerHTML = SCRIPT_EN[k]; };
  if (window.SCRIPT_EN && SCRIPT_EN[k]) return put();
  const s = document.createElement('script'); s.src = `${BASE}sec-${k}.js`; s.onload = put; s.onerror = () => { $('.scr', d).textContent = '没有加载成功，请检查网络后重新点开。'; s.remove(); }; document.head.append(s);
}, true);

/* ---------- 地图 ---------- */
let sel = null;
function detail(c) {
  const l = c.lesson, inDeck = S.cards['c-' + c.id];
  return `<span class="lv ${c.lvl}">${LV[c.lvl]}</span><h2>${c.zh}</h2><p class="tri en">${c.en} · <i lang="de">${c.de}</i></p>
  <p class="lead">${R(c.plain)}</p><h4>数字例子</h4><p>${R(c.ex)}</p><h4>考试时可以这样说</h4><p class="en">${R(c.say)}</p>
  ${c.deps.length ? `<h4>先要会</h4><div class="links">${c.deps.map(d => `<button class="linkbtn" data-go="${d}">${BY[d].zh}</button>`).join('')}</div>` : ''}
  <div class="row">${l ? `<a class="btn main" href="#${l}">开始这一课</a>` : ''}<button class="btn" data-add="c-${c.id}" ${inDeck ? 'disabled' : ''}>${inDeck ? '已在复习里' : '加入复习'}</button></div>
  ${scripts(c)}<h4>往下读</h4><div class="links"><a href="${SITE}${c.unit}">详细笔记（中英）</a><a href="${SITE}script-en.html#s${c.des[0]}">在整本译文里看</a></div>
  <h4>出处</h4><p class="small">${c.src}</p>`;
}
function home() {
  const d = due().length, st = Object.keys(S.steps).filter(k => k.startsWith('resultants')).length;
  const li = c => `<li class="${c.lesson ? 'lesson ' : ''}${S.seen[c.id] ? 'seen' : ''}"><button data-go="${c.id}"><span class="sec">${c.sec}</span><span>${c.zh}<small class="en">${c.en}</small></span><span class="lv ${c.lvl}">${LV[c.lvl]}</span></button></li>`;
  $('#app').innerHTML = `<div class="band"><div><h1>先看例子，再学名字</h1>
  <p>每课 10 到 15 分钟，只解决一个小问题。先用数字算一遍，动手拖一拖，再看定义；最后自己推导、讲出来、隔几天复习。</p>
  <div class="row"><a class="btn main" href="#resultants">${st ? (st < 6 ? `继续“结式”：已完成 ${st} / 6 步` : '重温“结式”') : '开始第一课：结式'}</a>${d ? `<a class="btn" href="#cards">今天要复习 ${d} 张</a>` : ''}</div></div>
  <svg viewBox="0 0 360 230" role="img" aria-label="抛物线 f 和直线 g 在横轴上相交于同一个根"><path d="M10 160H350" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M60 0C110 260 210 260 260 0" fill="none" stroke="#fff" stroke-width="7" transform="translate(0 6)"/><path d="M140 230L350 20" stroke="#ffb0a5" stroke-width="7"/><circle cx="210" cy="160" r="19" fill="#ffd02e"/><g font-size="24" font-style="italic" font-weight="600" fill="#fff"><text x="36" y="34">f</text><text x="322" y="24" fill="#ffb0a5">g</text></g></svg></div>
  <h2>整门课的路线</h2><p class="small">从上往下学。点一个概念，看一句人话和一个数字例子。现在只有“结式”是完整的六步课。重要程度是我按讲义重点和课堂时间判断的，不是老师公布的考试范围。</p>
  <div class="mapwrap"><ol class="path">${C.filter(c => c.done).map(li).join('')}<li class="cut">以下课堂还没讲到（截至 12 月 15 日），可以先预习</li>${C.filter(c => !c.done).map(li).join('')}</ol><aside id="detail"></aside></div>
  <h2>备份进度</h2><p class="small">进度只保存在这台设备的浏览器里。换手机时，复制下面的文字，到新设备上粘贴恢复。</p>
  <div class="back"><textarea id="backup" aria-label="进度文字" spellcheck="false"></textarea><div class="row"><button class="btn" id="bOut">生成备份文字</button><button class="btn" id="bIn">用框里的文字恢复</button><span id="bMsg" role="status"></span></div></div>`;
  show(sel || 'resultant', false);
  $('#bOut').onclick = () => { const t = $('#backup'); t.value = JSON.stringify(S); t.select(); const m = $('#bMsg'); m.textContent = '已生成，请复制。'; if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(() => m.textContent = '已生成并复制。', () => {}); };
  $('#bIn').onclick = () => { try { const o = JSON.parse($('#backup').value); if (!o || typeof o.cards !== 'object' || !Array.isArray(o.wrong)) throw 0; S = clean(o); save(); home(); $('#bMsg').textContent = '已恢复。'; } catch (e) { $('#bMsg').textContent = '这段文字不是有效的备份，进度没有改动。'; } };
}
function show(id, scroll = true) {
  sel = id; const c = BY[id], box = $('#detail'), btn = $(`.path [data-go="${id}"]`);
  if (!box) return;
  box.innerHTML = detail(c);
  $$('.path button[data-go]').forEach(b => b.setAttribute('aria-current', b === btn));
  // 手机上把说明放到所点概念的正下方
  if (matchMedia('(max-width:860px)').matches && scroll) btn.parentNode.append(box); else if (box.parentNode.className !== 'mapwrap') $('.mapwrap').append(box);
  if (scroll) { S.seen[id] = 1; save(); btn.parentNode.classList.add('seen'); if (matchMedia('(max-width:860px)').matches) btn.scrollIntoView({block: 'start'}); }
}
$('#app').addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) show(g.dataset.go);
  const a = e.target.closest('[data-add]'); if (a) { add([a.dataset.add]); a.disabled = true; a.textContent = '已在复习里'; }
});

/* ---------- 题目 ---------- */
const nums = s => s.replace(/[，、；;\s]+/g, ',').replace(/[−–－]/g, '-').split(',').filter(Boolean).map(t => { const m = t.replace(/^.*=/, '').match(/^([+-]?\d*\.?\d+)(?:\/(\d+))?$/); return m ? m[1] / (m[2] || 1) : NaN; });
const same = (a, b) => a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => Math.abs(v - [...b].sort((x, y) => x - y)[i]) < 1e-9);
function quiz(el, onDone) {
  const id = el.dataset.q, q = Q[id];
  el.innerHTML = `<div>${R(q.q)}</div>` + (q.type === 'num'
    ? `<form class="row"><input id="in-${id}" inputmode="text" autocomplete="off" aria-label="你的答案" placeholder="你的答案"><button class="btn main">检查</button><button type="button" class="btn" data-h>给点提示</button></form>`
    : `<div class="opts">${q.opts.map((o, i) => `<button class="btn" data-o="${i}"><span>${R(o)}</span></button>`).join('')}</div><button type="button" class="btn" data-h>给点提示</button>`) + '<div class="fb" role="status"></div>';
  const fb = $('.fb', el);
  const judge = (ok, given) => {
    fb.innerHTML = ok ? `<b class="ok">对了。</b> ${R(q.why)}` : `<b class="no">还不对。</b> 再想想：${R(q.hint)} <button class="linkbtn" data-why>直接看解答</button>`;
    const w = S.wrong.find(w => w.q === id && !w.ok);
    if (!ok) { if (w) { w.times++; w.given = given; w.day = day(); } else S.wrong.push({q: id, given, day: day(), times: 1, ok: false}); }
    else if (w) { w.ok = true; w.fixed = day(); }
    save(); if (ok && onDone) onDone();
  };
  el.onclick = e => {
    if (e.target.closest('[data-h]')) fb.innerHTML = R(q.hint);
    if (e.target.closest('[data-why]')) fb.innerHTML = R(q.why);
    const o = e.target.closest('[data-o]'); if (o) judge(+o.dataset.o === q.ans, q.opts[+o.dataset.o]);
  };
  const f = $('form', el);
  if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value, n = nums(v); if (!n.length || n.some(Number.isNaN)) { fb.textContent = '请填数字，例如 1, 2 或 -1/2。'; return; } judge(same(n, q.ans), v); };
}

/* ---------- 拖动图 ---------- */
function play(box) {
  const P = [['两个根：$x^2-3x+2$', -3, 2], ['一个重根：$x^2-2x+1$', -2, 1], ['没有实根：$x^2+1$', 0, 1]];
  let k = 0, a = 2.6;
  box.innerHTML = `<div><div class="row" id="pre">${P.map((p, i) => `<button class="btn" data-p="${i}">${R(p[0])}</button>`).join('')}</div><svg viewBox="0 0 600 400" role="img" aria-label="f 的抛物线和 g 的直线，红点 a 可以拖动"></svg>
  <label>拖动 $a$<input type="range" id="aR" min="-1" max="4" step="0.05"></label></div><div><div class="out" role="status"></div><div id="mat"></div></div>`.replace('$a$', tex('a'));
  const svg = $('svg', box), X = x => 60 + (x + 1) * 100, Y = y => 290 - y * 62, r = $('#aR', box);
  const line = (x1, y1, x2, y2, c, w, x = '') => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${c}" stroke-width="${w}" ${x}/>`;
  function draw() {
    const [, b, c] = P[k], f = x => x * x + b * x + c, v = f(a), zero = Math.abs(v) < 1e-9;
    let d = ''; for (let x = -1.4; x <= 4.6; x += .05) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
    const fy = Math.max(-1.6, Math.min(4.5, v)), ly = Math.max(16, Math.min(380, Y(v / 2) + 5)), right = a < 3;
    svg.innerHTML = `<defs><clipPath id="cp"><rect width="600" height="400" rx="12"/></clipPath></defs><g clip-path="url(#cp)">
      ${line(-1.6, 0, 4.6, 0, 'var(--mut)', 1.5)}${[-1, 0, 1, 2, 3, 4].map(n => line(n, -.06, n, .06, 'var(--mut)', 1.5) + `<text x="${X(n)}" y="${Y(0) + 24}" text-anchor="middle" font-size="15" fill="var(--mut)">${n}</text>`).join('')}
      <path d="${d}" fill="none" stroke="var(--f)" stroke-width="4"/>${line(a - 3, -3, a + 6, 6, 'var(--g)', 3)}
      ${zero ? '' : line(a, 0, a, fy, 'var(--ink)', 4, 'stroke-dasharray="3 5"') + `<text x="${X(a) + (right ? 12 : -12)}" y="${ly}" text-anchor="${right ? 'start' : 'end'}" font-size="17" font-weight="650" fill="var(--ink)" stroke="var(--soft)" stroke-width="5" paint-order="stroke">高度 ${+v.toFixed(2)}</text><circle cx="${X(a)}" cy="${Y(v)}" r="6" fill="var(--f)"/>`}
      <circle cx="${X(a)}" cy="${Y(0)}" r="${zero ? 22 : 0}" fill="var(--hit)"/><circle cx="${X(a)}" cy="${Y(0)}" r="11" fill="var(--g)" stroke="var(--bg)" stroke-width="3"/>
      <text x="${X(-.62)}" y="${Y(f(-.62)) < 40 ? 40 : Y(f(-.62))}" font-size="19" font-style="italic" font-weight="650" fill="var(--f)" text-anchor="end" dx="-10">f</text>
      <text x="${X(Math.max(-.8, a - 1.45))}" y="${Y(Math.max(-.8, a - 1.45) - a) + 4}" font-size="19" font-style="italic" font-weight="650" fill="var(--g)" text-anchor="end" dx="-12">g</text></g>`;
    r.value = a; const A = +a.toFixed(2), o = $('.out', box);
    o.className = 'out' + (zero ? ' zero' : '');
    o.innerHTML = `<div>${tex('\\mathrm{Res}(f,g)=f(a)')}</div><div class="v">${+v.toFixed(3)}</div><div>${zero ? '等于 0：有公共根 ' + A : '不等于 0：没有公共根'}</div>`;
    $('#mat', box).innerHTML = `<p class="small">同一个数，也能从系数表算出来（下一步会讲）：</p>` + tex(`\\det\\begin{pmatrix}1&1&0\\\\${b}&${-A || 0}&1\\\\${c}&0&${-A || 0}\\end{pmatrix}=${+v.toFixed(3)}`, true);
    $$('[data-p]', box).forEach((e, i) => e.classList.toggle('main', i === k));
  }
  const set = v => { a = Math.max(-1, Math.min(4, Math.round(v * 20) / 20)); [1, 2].forEach(n => { if (Math.abs(a - n) < .06) a = n; }); draw(); };
  const drag = e => { const b = svg.getBoundingClientRect(); set(((e.clientX - b.left) / b.width * 600 - 60) / 100 - 1); };
  svg.onpointerdown = e => { svg.setPointerCapture(e.pointerId); drag(e); }; svg.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') drag(e); };
  // 滑块不吸附，键盘才能一格一格走
  r.oninput = () => { a = +r.value; draw(); }; $('#pre', box).onclick = e => { const p = e.target.closest('[data-p]'); if (p) { k = +p.dataset.p; draw(); } };
  draw();
}

/* ---------- 六步课 ---------- */
function lesson(id, i) {
  const l = L[id], done = n => S.steps[id + n];
  if (i == null) { i = l.steps.findIndex((_, n) => !done(n)); if (i < 0) i = 0; }
  const s = l.steps[i];
  $('#app').innerHTML = `<nav class="steps" aria-label="步骤">${l.steps.map((t, n) => `<button data-s="${n}" class="${done(n) ? 'done' : ''}" ${n === i ? 'aria-current="step"' : ''}>${done(n) ? '✓ ' : ''}${t.name}</button>`).join('')}</nav>
  <article class="step ${i === 1 ? 'wide' : ''}"><p class="small">${l.zh} <span class="en">${l.en}</span> · <i lang="de">${l.de}</i> · 全课约 ${l.minutes} 分钟，这一步约 ${s.min} 分钟</p>
  <h1>${s.name}</h1>${i ? '' : `<p class="small">${l.goal}</p>`}${R(s.html)}
  <div class="row" style="margin-top:36px">${i ? '<button class="btn" data-prev>上一步</button>' : ''}<button class="btn main" data-next>${i < l.steps.length - 1 ? '懂了，下一步：' + l.steps[i + 1].name : '完成这一课'}</button></div>
  ${i === 2 || i === l.steps.length - 1 ? scripts(BY[l.concept]) : ''}<p class="small">出处：${BY[l.concept].src}。<a href="${SITE}${BY[l.concept].unit}">详细笔记</a></p></article>`;
  const go = n => { lesson(id, n); scrollTo(0, 0); };
  $('.steps').onclick = e => { const b = e.target.closest('[data-s]'); if (b) go(+b.dataset.s); };
  const cur = $('.steps [aria-current]'); $('.steps').scrollLeft = cur.offsetLeft - 40;
  if ($('[data-prev]')) $('[data-prev]').onclick = () => go(i - 1);
  $('[data-next]').onclick = () => { S.steps[id + i] = 1; S.seen[l.concept] = 1; save(); if (i < l.steps.length - 1) go(i + 1); else location.hash = 'home'; };
  $$('.quiz').forEach(q => quiz(q));
  if ($('#play')) play($('#play'));
  $$('.derive').forEach(el => {
    const d = l.derive[el.dataset.d]; let n = 0;
    const paint = () => { el.innerHTML = `<h3>${R(d.title)}</h3><ol>${d.hints.slice(0, n).map(h => `<li>${R(h)}</li>`).join('')}</ol>${n > d.hints.length ? `<div>${R(d.done)}</div>` : `<div class="row"><button class="btn" data-n>${n === 0 ? '我卡住了，给第一条提示' : n < d.hints.length ? `再给一条（${n} / ${d.hints.length}）` : '看最后一步'}</button></div>`}`; const b = $('[data-n]', el); if (b) b.onclick = () => { n++; paint(); }; };
    paint();
  });
  const sp = $('.speech');
  if (sp) { let n = 0; const paint = () => { sp.innerHTML = `<ol class="en">${l.speech.slice(0, n).map(x => `<li>${R(x)}</li>`).join('')}</ol>${n < l.speech.length ? `<button class="btn">${n ? '下一句' : '我讲完了，对第一句'}</button>` : '<p>六句都能说出来，这个概念就过关了。</p>'}`; const b = $('button', sp); if (b && n < l.speech.length) b.onclick = () => { n++; paint(); }; }; paint(); }
  if ($('#addCards')) $('#addCards').onclick = () => { add(l.cards.map(c => c[0])); S.steps[id + i] = 1; S.seen[l.concept] = 1; save(); location.hash = 'cards'; };
}

/* ---------- 复习 ---------- */
let queue = [], again = {};
function cards() {
  queue = due(); again = {}; nextCard();
}
function nextCard() {
  const all = Object.keys(S.cards).filter(k => CARD[k]), n = i => all.filter(k => S.cards[k].n === i).length;
  const bar = `<h2>卡片都在哪一格</h2><div class="boxes">${['新的', '1 天后', '3 天后', '7 天后', '14 天后'].map((t, i) => `<div><b>${i === 4 ? all.filter(k => S.cards[k].n >= 4).length : n(i)}</b>${t}</div>`).join('')}</div><p class="small">记得就往右走一格，忘了就回到开头，明天再来。14 天那次也记得，这张卡就毕业了。</p>`;
  const k = queue[0], c = CARD[k];
  if (!k) {
    const nx = all.map(k => S.cards[k].due).filter(Boolean).sort()[0];
    $('#app').innerHTML = `<h1 style="margin-top:32px">${all.length ? '今天的复习完成了' : '还没有卡片'}</h1><p class="lead">${all.length ? (nx ? `下一次是 ${nx}。` : '所有卡片都毕业了。') : '学完“结式”这一课，或者在地图上点“加入复习”，卡片就会出现在这里。'}</p><div class="row"><a class="btn main" href="${all.length ? '#home' : '#resultants'}">${all.length ? '回到地图' : '去学结式'}</a></div>${all.length ? bar : ''}`;
    return;
  }
  $('#app').innerHTML = `<h1 style="margin-top:32px">先回忆，再翻面</h1><p class="small">还剩 ${queue.length} 张。来自：${BY[c.from].zh}</p><div class="card"><div class="q">${R(c.q)}</div><div class="a" hidden>${R(c.a)}</div></div><div class="row" id="ctl"><button class="btn main" data-flip>翻面</button></div>${bar}`;
  $('[data-flip]').onclick = () => {
    $('.card .a').hidden = false; $('#ctl').innerHTML = '<button class="btn" data-r="0">忘了</button><button class="btn main" data-r="1">记得</button>';
    $('#ctl [data-r="1"]').focus({preventScroll: true});
    $('#ctl').onclick = e => {
      const b = e.target.closest('[data-r]'); if (!b) return; const s = S.cards[k]; queue.shift();
      if (b.dataset.r === '0') { s.n = 0; s.due = day(1); again[k] = 1; queue.push(k); }        // 忘了：今天再看一遍，明天重来
      else if (!again[k]) { s.due = s.n < 4 ? day(GAP[s.n]) : null; s.n++; }                     // 毕业后 due 为 null
      else delete again[k];
      save(); nextCard();
    };
  };
}

/* ---------- 错题本 ---------- */
function mistakes() {
  const o = open_(), f = S.wrong.filter(w => w.ok);
  $('#app').innerHTML = `<h1 style="margin-top:32px">错题本</h1><p class="lead">${o.length ? `有 ${o.length} 道题等你重做。做对了就会移到下面。` : S.wrong.length ? '错过的题都已经改对了。' : '还没有错题。练习里答错的题会自动记到这里。'}</p>
  ${o.map(w => `<section><p class="small">上次答案：<span class="g"></span> · ${w.day} · 错了 ${w.times} 次</p><div class="quiz" data-q="${w.q}"></div></section>`).join('')}
  ${f.length ? `<h2>已经改对的</h2><ul>${f.map(w => `<li>${R(Q[w.q] ? Q[w.q].q : '')} <span class="small">${w.fixed} 改对</span></li>`).join('')}</ul>` : ''}`;
  $$('.g').forEach((e, i) => { const t = String(o[i].given); if (Q[o[i].q].type === 'mc') e.innerHTML = R(Q[o[i].q].opts.includes(t) ? t : ''); else e.textContent = t; });
  $$('.quiz').forEach(q => quiz(q));
}

/* ---------- 路由 ---------- */
function route() {
  closePop();
  S.wrong = S.wrong.filter(w => Q[w.q]);
  const h = decodeURIComponent(location.hash.slice(1)) || 'home', v = h.startsWith('c-') ? 'home' : h;
  $$('header [data-v]').forEach(a => a.classList.toggle('on', a.dataset.v === (L[v] ? 'home' : v)));
  if (L[h]) lesson(h); else if (h === 'cards') cards(); else if (h === 'mistakes') mistakes();
  else { home(); if (h.startsWith('c-') && BY[h.slice(2)]) { show(h.slice(2)); return; } }
  scrollTo(0, 0);
}
$$('[data-site]').forEach(a => a.href = SITE + a.dataset.site);
addEventListener('hashchange', route); badges(); route();
}

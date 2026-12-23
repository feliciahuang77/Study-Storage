/* 闯关课：地图、章节页、分步课、复习卡片（1/3/7/14 天）、错题本。进度只存在本机浏览器里。 */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = window.CONCEPTS, BY = Object.fromEntries(C.map(c => [c.id, c])), Q = window.QUIZ, L = window.LESSONS, CH = window.CHAPTERS;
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
// 一段文字里“ // ”之后是中文注释，**…** 是粗体
const R = s => s.replace(/\s\/\/ ([\s\S]+)$/, (_, z) => `<span class="zhn" lang="zh">${z}</span>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$]+?)\$/g, (_, m) => tex(m, false))
  .replace(/\{\{(\w+)\}\}/g, (_, k) => `<button class="sym" data-sym="${k}" title="点开看解释">${tex(SYM[k].t)}</button>`)
  .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, u, t) => `<a href="${SITE}${u}">${t}</a>`);

/* 课文 → HTML。空行分段；“// ”开头的行是中文注释，放在英文旁边 */
const duo = s => { const [a, z] = s.split(/\n\/\/ /); return [a, z]; };
function body(s) {                                   // 连续的 “1. ” 或 “- ” 行变成列表
  const l = s.split('\n'), li = /^(\d+\.|-) /;
  return l.every(x => li.test(x)) ? (t => `<${t}>${l.map(x => `<li>${x.replace(li, '').replace(/\s\/\/ (.+)$/, '<span class="zhn" lang="zh">$1</span>')}</li>`).join('')}</${t}>`)(l[0][0] === '-' ? 'ul' : 'ol') : s;
}
function MD(src) {
  let open = false, out = '';
  for (const raw of src.trim().split(/\n\s*\n/)) {
    const b = raw.trim(), k = b.slice(0, 3);
    if (b[0] === '<') out += b;
    else if (k === '###') { const [a, z] = b.slice(4).split(' // '); out += `${open ? '</section>' : ''}<section class="chunk"><h3>${a}${z ? `<small lang="zh">${z}</small>` : ''}</h3>`; open = true; }
    else if (k === '===') {                          // 人话 + 对到定义
      const l = b.split('\n'), [a, z] = l[0].slice(4).split(' // '), en = [], cn = []; let f = '';
      l.slice(1).forEach(x => x.startsWith('// ') ? cn.push(x.slice(3)) : x.startsWith('=> ') ? f = x.slice(3) : en.push(x));
      const [fe, fz] = f.split(' // ');
      out += `${open ? '</section>' : ''}<section class="chunk pt"><h3>${a}${z ? `<small lang="zh">${z}</small>` : ''}</h3><div class="bi"><div class="en">${en.join('\n')}</div><div class="zhn" lang="zh">${cn.join('')}</div></div>${f ? `<div class="fm"><span class="tag">In the definition 对到定义</span><div class="en">${fe}</div>${fz ? `<div class="zhn" lang="zh">${fz}</div>` : ''}</div>` : ''}`; open = true;
    }
    else if (b === '+++') out += '</details>';
    else if (k === '+++') { const [a, z] = b.slice(4).split(' // '); out += `<details><summary>${a}${z ? `<small lang="zh">${z}</small>` : ''}</summary>`; }
    else {
      const cls = {'!! ': 'mem', '?? ': 'askb'}[k], [a, z] = duo(cls ? b.slice(3) : b);
      out += `<div class="bi ${cls || ''}">${cls === 'mem' ? '<p class="tag">Remember 记住</p>' : ''}<div class="en">${body(a)}</div>${z ? `<div class="zhn" lang="zh">${z}</div>` : ''}</div>`;
    }
  }
  return R(out + (open ? '</section>' : ''));
}

const pop = $('#pop');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sym]');
  if (b) {
    const s = SYM[b.dataset.sym];
    pop.innerHTML = `<button class="btn" data-close>关闭</button><div class="big">${tex(s.t)}</div><p class="small">${s.read}</p>${s.en ? `<p class="en">${R(s.en)}</p>` : ''}<p>${R(s.mean)}</p><p><b>例：</b>${R(s.ex)}</p>`;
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

const ORDER = ['ch-ring', 'ch-variety', 'ch-groebner', 'ch-elim', 'resultants', 'ch-null', 'ch-app', 'ch-linalg'];   // 章节的先后

/* ---------- 地图 ---------- */
let sel = null;
function detail(c) {
  const l = c.lesson, one = CH[l] ? '打开这一章' : '开始这一课', inDeck = S.cards['c-' + c.id];
  return `<span class="lv ${c.lvl}">${LV[c.lvl]}</span><h2>${c.zh}</h2><p class="tri en">${c.en} · <i lang="de">${c.de}</i></p>
  <p class="lead">${R(c.plain)}</p><h4>数字例子</h4><p>${R(c.ex)}</p><h4>考试时可以这样说</h4><p class="en">${R(c.say)}</p>
  ${c.deps.length ? `<h4>先要会</h4><div class="links">${c.deps.map(d => `<button class="linkbtn" data-go="${d}">${BY[d].zh}</button>`).join('')}</div>` : ''}
  <div class="row">${l ? `<a class="btn main" href="#${l}">${one}</a>` : ''}<button class="btn" data-add="c-${c.id}" ${inDeck ? 'disabled' : ''}>${inDeck ? '已在复习里' : '加入复习'}</button></div>
  ${scripts(c)}${c.unit ? `<h4>往下读</h4><div class="links"><a href="${SITE}${c.unit}">详细笔记（中英）</a><a href="${SITE}script-en.html#s${c.des[0]}">在整本译文里看</a></div>` : ''}
  <h4>出处</h4><p class="small">${c.src}</p>`;
}
const did = id => L[id].steps.filter((_, n) => S.steps[id + n]).length;
function home() {
  const d = due().length, ids = ORDER.flatMap(k => CH[k].lessons), tot = ids.length, st = ids.filter(k => did(k) === L[k].steps.length).length, cur = L[S.last] && did(S.last) < L[S.last].steps.length ? S.last : ids.find(k => did(k) < L[k].steps.length);
  const li = c => `<li class="${c.lesson ? 'lesson ' : ''}${S.seen[c.id] ? 'seen' : ''}"><button data-go="${c.id}"><span class="sec">${c.sec}</span><span>${c.zh}<small class="en">${c.en}${c.done || c.topic === 'app' || c.topic === 'appx' ? '' : ' · <span lang="zh">可预习</span>'}</small></span><span class="lv ${c.lvl}">${LV[c.lvl]}</span></button></li>`;
  $('#app').innerHTML = `<div class="band"><div><h1>先看例子，再学名字</h1>
  <p>先弄清它是什么、有什么用，再用数字算一遍，看例子怎么一步步变成定义；最后自己推导、讲出来、隔几天复习。</p>
  <div class="row"><a class="btn main" href="#${cur || 'ch-ring'}">${cur ? (S.last ? '继续：' : '从头开始：') + L[cur].zh : '全部学完，重温一遍'}</a>${d ? `<a class="btn" href="#cards">今天要复习 ${d} 张</a>` : ''}</div></div>
  <svg viewBox="0 0 360 230" role="img" aria-label="抛物线 f 和直线 g 在横轴上相交于同一个根"><path d="M10 160H350" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M60 0C110 260 210 260 260 0" fill="none" stroke="#fff" stroke-width="7" transform="translate(0 6)"/><path d="M140 230L350 20" stroke="#ffb0a5" stroke-width="7"/><circle cx="210" cy="160" r="19" fill="#ffd02e"/><g font-size="24" font-style="italic" font-weight="600" fill="#fff"><text x="36" y="34">f</text><text x="322" y="24" fill="#ffb0a5">g</text></g></svg></div>
  <h2>整门课的路线</h2><p class="small">一共六大主题，从上往下学。点一个概念，看一句人话和一个数字例子。最前面的线性代数是工具箱，忘了随时回来查。六个主题和线性代数都已经做成小课，共 ${tot} 课，你学完了 ${st} 课。第 3.3 节（投影与解的延拓）和三个附录还没做成小课，可以先看它们的说明和讲义译文。重要程度是我按讲义重点和课堂时间判断的，不是老师公布的考试范围。标着“可预习”的，截至 12 月 15 日课堂还没讲到。</p>
  <div class="mapwrap"><div class="path">${TOPICS.map(([t, zh, en], n) => `<section><h3><span class="tn">${n ? n < 7 ? n : '附' : '线'}</span>${zh}<small class="en">${en}</small></h3>${ORDER.filter(k => CH[k].topic === t).map(k => `<a class="chl" href="#${k}">整章：${CH[k].zh}</a>`).join('')}<ol>${C.filter(c => c.topic === t).map(li).join('')}</ol></section>`).join('')}</div><aside id="detail"></aside></div>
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

/* ---------- 音效：现场合成，不用音频文件 ---------- */
let AC;
// 每个音：[频率起, 频率止, 开始, 长度, 音量]
const SND = {tap: [[820, 260, 0, .05, .16]], yes: [[523, 523, .05, .16, .11], [659, 659, .14, .16, .11], [784, 784, .23, .3, .12]], no: [[233, 175, .05, .22, .15]]};
function sound(name) {
  if (S.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    SND[name].forEach(([a, b, at, len, vol]) => {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at;
      o.type = 'triangle'; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + len + .02);
    });
  } catch (e) {}                                       // 浏览器不支持就安静地继续
}
addEventListener('click', e => { if (e.target.closest('button:not(#snd):not(.say), .btn:not(.say), [data-c], summary, .lessons a')) sound('tap'); }, true);
{ const b = $('#snd'), paint = () => { b.setAttribute('aria-pressed', !S.mute); b.lastElementChild.textContent = S.mute ? '音效关' : '音效开'; };
  b.onclick = () => { S.mute = !S.mute; save(); paint(); sound('tap'); }; paint(); }

/* ---------- 题目 ---------- */
// 题卡右上角的几何拼图：每题的排列由题号决定，答对时转一圈
const TILE = ['<path d="M0 0H24V24A24 24 0 0 1 0 0"/>', '<circle cx="12" cy="12" r="12"/>', '<path d="M0 24L24 0V24Z"/>', '<path d="M0 1H24V9H0ZM0 15H24V23H0Z"/>', '<path d="M0 12A12 12 0 0 1 24 12Z"/><path d="M0 24A12 12 0 0 1 24 24Z"/>', '<path d="M12 0L24 12L12 24L0 12Z"/>'];
const tiles = id => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return `<svg class="tiles" viewBox="0 0 108 24" aria-hidden="true">${[0, 1, 2, 3].map(i => `<g transform="translate(${i * 28})"><g class="t${(h + i) % 4}" style="--i:${i}">${TILE[(h * (i + 1) + i) % 6]}</g></g>`).join('')}</svg>`; };
const nums = s => s.replace(/[，、；;\s]+/g, ',').replace(/[−–－]/g, '-').split(',').filter(Boolean).map(t => { const m = t.replace(/^.*=/, '').match(/^([+-]?\d*\.?\d+)(?:\/(\d+))?$/); return m ? m[1] / (m[2] || 1) : NaN; });
const same = (a, b) => a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => Math.abs(v - [...b].sort((x, y) => x - y)[i]) < 1e-9);
function quiz(el, onDone) {
  const id = el.dataset.q, q = Q[id];
  el.innerHTML = `<div class="qh"><b>${{mc: '选一选', num: '填一填', mat: '填矩阵'}[q.type]}</b>${tiles(id)}</div><div class="qq">${R(q.q)}</div>` + (q.type === 'mat'
    ? `<form><div class="grid" style="--n:${q.ans.length}">${q.ans.flat().map((_, i) => `<input inputmode="text" autocomplete="off" aria-label="第 ${(i / q.ans.length | 0) + 1} 行第 ${i % q.ans.length + 1} 列">`).join('')}</div><div class="row"><button class="btn main">检查</button><button type="button" class="btn" data-h>给点提示</button></div></form>`
    : q.type === 'num'
    ? `<form class="row"><input id="in-${id}" inputmode="text" autocomplete="off" aria-label="你的答案" placeholder="你的答案"><button class="btn main">检查</button><button type="button" class="btn" data-h>给点提示</button></form>`
    : `<div class="opts">${q.opts.map((o, i) => `<button class="btn" data-o="${i}"><i aria-hidden="true">${'ABCDEF'[i]}</i><span>${R(o)}</span></button>`).join('')}</div><button type="button" class="btn" data-h>给点提示</button>`) + '<div class="fb" role="status"></div>';
  const fb = $('.fb', el);
  const judge = (ok, given, opt) => {
    sound(ok ? 'yes' : 'no'); el.classList.remove('won', 'lost'); void el.offsetWidth; el.classList.add(ok ? 'won' : 'lost');   // 重新触发动画
    $$('[data-o]', el).forEach(b => b.classList.remove('yes', 'nope')); if (opt) opt.classList.add(ok ? 'yes' : 'nope');
    fb.innerHTML = ok ? `<b class="ok">对了。</b> ${R(q.why)}` : `<b class="no">还不对。</b> 再想想：${R(q.hint)} <button class="linkbtn" data-why>直接看解答</button>`;
    const w = S.wrong.find(w => w.q === id && !w.ok);
    if (!ok) { if (w) { w.times++; w.given = given; w.day = day(); } else S.wrong.push({q: id, given, day: day(), times: 1, ok: false}); }
    else if (w) { w.ok = true; w.fixed = day(); }
    save(); if (ok && onDone) onDone();
  };
  el.onclick = e => {
    if (e.target.closest('[data-h]')) fb.innerHTML = R(q.hint);
    if (e.target.closest('[data-why]')) fb.innerHTML = R(q.why);
    const o = e.target.closest('[data-o]'); if (o) judge(+o.dataset.o === q.ans, q.opts[+o.dataset.o], o);
  };
  const f = $('form', el);
  if (f && q.type === 'mat') f.onsubmit = e => {
    e.preventDefault(); const c = $$('input', f), v = c.map(i => i.value.trim().replace(/[−–－]/g, '-') || '0'), ok = v.map((x, i) => Number(x) === q.ans.flat()[i]);
    c.forEach((x, i) => { x.value = v[i]; x.classList.toggle('bad', !ok[i]); }); judge(ok.every(Boolean), v.map((x, i) => x + ((i + 1) % q.ans.length ? ' ' : '；')).join(''));
  };
  else if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value, n = nums(v); if (!n.length || n.some(Number.isNaN)) { fb.textContent = '请填数字，例如 1, 2 或 -1/2。'; return; } judge(same(n, q.ans), v); };
}

/* ---------- 拖动图 ---------- */
function play(box) {
  const P = [['Two roots 两个根：$x^2-3x+2$', -3, 2], ['Double root 重根：$x^2-2x+1$', -2, 1], ['No real root 没有实根：$x^2+1$', 0, 1]];
  let k = 0, a = 2.6;
  box.innerHTML = `<div><div class="row" id="pre">${P.map((p, i) => `<button class="btn" data-p="${i}">${R(p[0])}</button>`).join('')}</div><svg viewBox="0 0 600 400" role="img" aria-label="f 的抛物线和 g 的直线，红点 a 可以拖动"></svg>
  <label>Drag 拖动 $a$<input type="range" id="aR" min="-1" max="4" step="0.05"></label></div><div><div class="out" role="status"></div><div id="mat"></div></div>`.replace('$a$', tex('a'));
  const svg = $('svg', box), X = x => 60 + (x + 1) * 100, Y = y => 290 - y * 62, r = $('#aR', box);
  const line = (x1, y1, x2, y2, c, w, x = '') => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${c}" stroke-width="${w}" ${x}/>`;
  function draw() {
    const [, b, c] = P[k], f = x => x * x + b * x + c, v = f(a), zero = Math.abs(v) < 1e-9;
    let d = ''; for (let x = -1.4; x <= 4.6; x += .05) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
    const fy = Math.max(-1.6, Math.min(4.5, v)), ly = Math.max(16, Math.min(380, Y(v / 2) + 5)), right = a < 3;
    svg.innerHTML = `<defs><clipPath id="cp"><rect width="600" height="400" rx="12"/></clipPath></defs><g clip-path="url(#cp)">
      ${line(-1.6, 0, 4.6, 0, 'var(--mut)', 1.5)}${[-1, 0, 1, 2, 3, 4].map(n => line(n, -.06, n, .06, 'var(--mut)', 1.5) + `<text x="${X(n)}" y="${Y(0) + 24}" text-anchor="middle" font-size="15" fill="var(--mut)">${n}</text>`).join('')}
      <path d="${d}" fill="none" stroke="var(--f)" stroke-width="4"/>${line(a - 3, -3, a + 6, 6, 'var(--g)', 3)}
      ${zero ? '' : line(a, 0, a, fy, 'var(--ink)', 4, 'stroke-dasharray="3 5"') + `<text x="${X(a) + (right ? 12 : -12)}" y="${ly}" text-anchor="${right ? 'start' : 'end'}" font-size="17" font-weight="650" fill="var(--ink)" stroke="var(--soft)" stroke-width="5" paint-order="stroke">height ${+v.toFixed(2)}</text><circle cx="${X(a)}" cy="${Y(v)}" r="6" fill="var(--f)"/>`}
      <circle cx="${X(a)}" cy="${Y(0)}" r="${zero ? 22 : 0}" fill="var(--hit)"/><circle cx="${X(a)}" cy="${Y(0)}" r="11" fill="var(--g)" stroke="var(--bg)" stroke-width="3"/>
      <text x="${X(-.62)}" y="${Y(f(-.62)) < 40 ? 40 : Y(f(-.62))}" font-size="19" font-style="italic" font-weight="650" fill="var(--f)" text-anchor="end" dx="-10">f</text>
      <text x="${X(Math.max(-.8, a - 1.45))}" y="${Y(Math.max(-.8, a - 1.45) - a) + 4}" font-size="19" font-style="italic" font-weight="650" fill="var(--g)" text-anchor="end" dx="-12">g</text></g>`;
    r.value = a; const A = +a.toFixed(2), o = $('.out', box);
    o.className = 'out' + (zero ? ' zero' : '');
    o.innerHTML = `<div>${tex('\\mathrm{Res}(f,g)=f(a)')}</div><div class="v">${+v.toFixed(3)}</div><div>${zero ? `Zero: common root ${A}<span class="zhn">等于 0，有公共根</span>` : 'Not zero: no common root<span class="zhn">不等于 0，没有公共根</span>'}</div>`;
    $('#mat', box).innerHTML = `<p class="small">The same number from the coefficients (next step). 同一个数也能只从系数算出来：</p>` + tex(`\\det\\begin{pmatrix}1&1&0\\\\${b}&${-A || 0}&1\\\\${c}&0&${-A || 0}\\end{pmatrix}=${+v.toFixed(3)}`, true);
    $$('[data-p]', box).forEach((e, i) => e.classList.toggle('main', i === k));
  }
  const set = v => { a = Math.max(-1, Math.min(4, Math.round(v * 20) / 20)); [1, 2].forEach(n => { if (Math.abs(a - n) < .06) a = n; }); draw(); };
  const drag = e => { const b = svg.getBoundingClientRect(); set(((e.clientX - b.left) / b.width * 600 - 60) / 100 - 1); };
  svg.onpointerdown = e => { svg.setPointerCapture(e.pointerId); drag(e); }; svg.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') drag(e); };
  // 滑块不吸附，键盘才能一格一格走
  r.oninput = () => { a = +r.value; draw(); }; $('#pre', box).onclick = e => { const p = e.target.closest('[data-p]'); if (p) { k = +p.dataset.p; draw(); } };
  draw();
}

/* ---------- 根的差 ---------- */
function diff(box) {
  let v = [1, 2, 3, 5]; const nm = ['a_1', 'a_2', 'b_1', 'b_2'], n = x => x < 0 ? `(${x})` : x;
  function draw() {
    const [a1, a2, b1, b2] = v, d = [[a1 - b1, a1 - b2], [a2 - b1, a2 - b2]], r = d[0][0] * d[0][1] * d[1][0] * d[1][1] || 0;
    box.innerHTML = `<div class="row">${v.map((x, i) => `<label class="${i < 2 ? 'cf' : 'cg'}">${tex(nm[i])} <select data-i="${i}">${[-2, -1, 0, 1, 2, 3, 4, 5].map(k => `<option ${k === x ? 'selected' : ''}>${k}</option>`).join('')}</select></label>`).join('')}</div>
    <div class="scrollx"><table class="dt"><tr><th>${tex('a_i-b_j')}</th><th class="cg">${tex('b_1=' + b1)}</th><th class="cg">${tex('b_2=' + b2)}</th><th>row 一行相乘</th></tr>
    ${[a1, a2].map((a, i) => `<tr><th class="cf">${tex(`a_${i + 1}=${a}`)}</th>${d[i].map(x => `<td class="${x ? '' : 'z'}">${x}</td>`).join('')}<td>${tex(`g(a_${i + 1})=${d[i][0] * d[i][1] || 0}`)}</td></tr>`).join('')}</table></div>
    <div class="out ${r ? '' : 'zero'}" role="status">${tex(`\\mathrm{Res}(f,g)=${n(d[0][0])}\\cdot${n(d[0][1])}\\cdot${n(d[1][0])}\\cdot${n(d[1][1])}=${r}`)}<div>${r ? 'No difference is 0: no common root<span class="zhn">没有一格是 0，没有公共根</span>' : 'One cell is 0, so the whole product is 0<span class="zhn">有一格是 0，整个乘积就是 0</span>'}</div></div>`;
  }
  box.onchange = e => { const i = +e.target.dataset.i; v[i] = +e.target.value; draw(); $(`[data-i="${i}"]`, box).focus({preventScroll: true}); };
  draw();
}

/* ---------- 一步步写 Sylvester 矩阵 ---------- */
function writer(box) {
  const E = [{n: 'Degrees 2 and 1', f: ['1', '-3', '2'], g: ['1', '-a'], ft: 'x^2-3x+2', gt: 'x-a'},
             {n: 'Degrees 3 and 2 老师的例子', f: ['f_3', 'f_2', 'f_1', 'f_0'], g: ['g_2', 'g_1', 'g_0'], ft: 'f_3x^3+f_2x^2+f_1x+f_0', gt: 'g_2x^2+g_1x+g_0'}];
  let k = 0, i = 0;
  const pw = n => n > 1 ? 'x^' + n : n ? 'x' : '1', name = (n, p) => (n > 1 ? `x^${n}` : n ? 'x' : '') + p;
  function draw() {
    const {f, g, ft, gt} = E[k], l = f.length - 1, m = g.length - 1, N = l + m;
    const cols = [...Array(m)].map((_, j) => ['f', f, j, m - 1 - j]).concat([...Array(l)].map((_, j) => ['g', g, j, l - 1 - j]));
    const pl = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
    const say = [`<b>Size.</b> Add the degrees: $${l}+${m}=${N}$. Each row belongs to one power, from $${pw(N - 1)}$ down to $1$. // 先定大小：次数相加。每一行管一个幂次。`,
      `<b>Columns.</b> $g$ has degree ${m}, so $f$ gets ${pl(m, 'column')}. $f$ has degree ${l}, so $g$ gets ${pl(l, 'column')}. // 对方几次，我就写几列。`,
      ...cols.map(([p, , j, e]) => j ? `Column ${j + 1} of $${p}$: the same coefficients, <b>one row lower</b>. It stands for $${name(e, p)}$. // $${p}$ 的第 ${j + 1} 列：照抄，整体往下移一格。` : `Column 1 of $${p}$: write the coefficients from the top row, highest power first. It stands for $${name(e, p)}$. // $${p}$ 的第 1 列：从第一行开始写。${p === 'g' ? '注意又回到第一行。' : ''}`),
      `Fill the empty cells with $0$. Check: the last column of each block ends in the bottom row. // 空格填 $0$。检查：每一块的最后一列正好碰到最底行。`,
      k ? `Done. The determinant is $\\mathrm{Res}(f,g)$. Every term contains 2 coefficients of $f$ and 3 of $g$, because there are 2 columns of $f$ and 3 of $g$. // 老师算出来的 13 项，每项都是 5 个系数相乘，原因就在这里。` : `Done. The determinant is $\\mathrm{Res}(f,g)=a^2-3a+2$. // 完成，行列式就是结式。`];
    const shown = Math.max(0, Math.min(cols.length, i - 1)), zero = i >= cols.length + 2;
    box.innerHTML = `<div class="row">${E.map((e, n) => `<button class="btn ${n === k ? 'main' : ''}" data-e="${n}">${e.n}</button>`).join('')}</div>
    <p><span class="cf">${tex('f=' + ft)}</span>， <span class="cg">${tex('g=' + gt)}</span></p>
    <div class="scrollx"><table class="syl"><tr><th></th>${cols.map(([p, , , e], c) => `<th class="c${p}">${i ? tex(name(e, p)) : ''}</th>`).join('')}</tr>
    ${[...Array(N)].map((_, r) => `<tr><th>${tex(pw(N - 1 - r))}</th>${cols.map(([p, co, j], c) => { const v = co[r - j], on = c < shown && v !== undefined; return `<td class="${on ? 'c' + p : ''}${i > 1 && c === shown - 1 && !zero ? ' now' : ''}${c === m && i ? ' cut' : ''}">${on ? tex(v) : zero ? '0' : ''}</td>`; }).join('')}</tr>`).join('')}</table></div>
    <p class="lead" role="status"><b>${i + 1} / ${say.length}</b>　${R(say[i])}</p>
    <div class="row"><button class="btn" data-b ${i ? '' : 'disabled'}>上一步</button><button class="btn main" data-f ${i < say.length - 1 ? '' : 'disabled'}>下一步</button></div>`;
  }
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const back = 'b' in b.dataset; if (b.dataset.e) { k = +b.dataset.e; i = 0; } else i += back ? -1 : 1;
    draw(); const t = $(b.dataset.e ? `[data-e="${k}"]` : back ? '[data-b]' : '[data-f]', box); (t.disabled ? $(back ? '[data-f]' : '[data-b]', box) : t).focus({preventScroll: true});
  };
  draw();
}

/* ---------- 章节页 ---------- */
const widgets = () => $$('[data-w]').forEach(e => WIDGETS[e.dataset.w](e, e.dataset));
function chapter(id) {
  const c = CH[id], cs = [...new Set(c.lessons.map(k => L[k].concept))].map(k => BY[k]), n = TOPICS.findIndex(t => t[0] === c.topic), i = ORDER.indexOf(id), nx = ORDER[i + 1];
  $('#app').innerHTML = `<article class="step"><p class="small">${n ? '主题 ' + n : '工具箱'} · ${c.zh} · <i lang="de">${c.de}</i></p><h1>${c.en}</h1>${MD(c.intro)}
  <h2>Lessons <small lang="zh">共 ${c.lessons.length} 节小课</small></h2><ol class="lessons">${c.lessons.map(k => { const l = L[k], n = did(k), t = l.steps.length; return `<li class="${n === t ? 'fin' : ''}"><a href="#${k}"><b>${l.en}</b> <span lang="zh">${l.zh}</span></a><div class="en">${R(l.goal)}</div><p class="small">约 ${l.minutes} 分钟 · ${n === t ? '已完成' : n ? `已完成 ${n} / ${t} 步` : `共 ${t} 步`}</p></li>`; }).join('')}</ol>
  <p class="small">时间紧的话，只看标着“${LV.must}”的步骤。</p>${nx ? `<div class="row"><a class="btn" href="#${nx}">下一章：${CH[nx].zh}</a></div>` : ''}${scripts({des: [...new Set(cs.flatMap(k => k.des))]})}<p class="small">出处：${[...new Set(cs.map(k => k.src))].join('；')}。</p></article>`;
  widgets();
}

/* ---------- 分步课 ---------- */
// 每课最底下可折叠的背景趣事
function story(id) {
  const t = (window.STORIES || {})[id]; if (!t) return '';
  const P = window.PORTRAITS || {}, fig = k => {
    const [n, d] = WHO[k], p = P[k];
    return p ? `<figure><img src="people/${p.file}" alt="${n}" width="${p.w}" height="${p.h}" loading="lazy"><figcaption><b>${n}</b>${d}<a href="${p.page}" target="_blank" rel="noopener">图：${p.by}，${p.lic}</a></figcaption></figure>` : '';
  }, figs = t.who.map(fig).join('');
  return `<details class="story"><summary><span class="stag">背景趣事 Story</span> ${R(t.t)}</summary><div class="sbody${figs ? '' : ' nofig'}">${figs ? `<div class="sfig">${figs}</div>` : ''}<div><p class="en">${t.en}</p>${t.s.map(x => `<p>${R(x)}</p>`).join('')}<p class="slink"><b>和这一课的关系：</b>${R(t.link)}</p><p class="small">出处：${t.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('、')}</p></div></div></details>`;
}
function lesson(id, i) {
  const l = L[id], done = n => S.steps[id + n];
  if (i == null) { i = l.steps.findIndex((_, n) => !done(n)); if (i < 0) i = 0; }
  const s = l.steps[i], chap = Object.keys(CH).find(k => CH[k].lessons.includes(id)), li = CH[chap].lessons, nx = li[li.indexOf(id) + 1];
  $('#app').innerHTML = `<p class="crumb"><a href="#${chap}">${CH[chap].en} ${CH[chap].zh}</a> · 第 ${li.indexOf(id) + 1} 课 <button class="linkbtn" data-nozh></button></p>
  <nav class="steps" aria-label="步骤">${l.steps.map((t, n) => `<button data-s="${n}" class="${done(n) ? 'done' : ''}" ${n === i ? 'aria-current="step"' : ''}>${done(n) ? '✓ ' : ''}${t.name}</button>`).join('')}</nav>
  <article class="step"><p class="small">${l.en} <span lang="zh">${l.zh}</span> · 全课约 ${l.minutes} 分钟，这一步约 ${s.min} 分钟</p>
  <h1>${s.name.replace(/([\u4e00-\u9fff].*)$/, '<small lang="zh">$1</small>')}</h1>${s.lvl ? `<p><span class="lv ${s.lvl}">${LV[s.lvl]}</span></p>` : ''}${i ? '' : `<p class="small">${R(l.goal)}</p>`}${MD(s.html)}
  <div class="row" style="margin-top:36px">${i ? '<button class="btn" data-prev>上一步</button>' : ''}<button class="btn main" data-next>${i < l.steps.length - 1 ? '懂了，下一步：' + l.steps[i + 1].name : nx ? '完成，下一课：' + L[nx].zh : '完成这一章'}</button></div></article>${story(id)}`;
  const zh = $('[data-nozh]'), paintZh = () => { document.body.classList.toggle('nozh', !!S.nozh); zh.textContent = S.nozh ? '显示中文注释' : '隐藏中文注释'; };
  zh.onclick = () => { S.nozh = !S.nozh; save(); paintZh(); }; paintZh();
  const go = n => { lesson(id, n); scrollTo(0, 0); };
  $('.steps').onclick = e => { const b = e.target.closest('[data-s]'); if (b) go(+b.dataset.s); };
  const cur = $('.steps [aria-current]'); $('.steps').scrollLeft = cur.offsetLeft - 40;
  if ($('[data-prev]')) $('[data-prev]').onclick = () => go(i - 1);
  $('[data-next]').onclick = () => { S.steps[id + i] = 1; S.seen[l.concept] = 1; save(); if (i < l.steps.length - 1) go(i + 1); else location.hash = nx || chap; };
  $$('.quiz').forEach(q => quiz(q));
  widgets(); S.last = id; save();
  if ($('#play')) play($('#play'));
  if ($('#writer')) writer($('#writer'));
  if ($('#diff')) diff($('#diff'));
  $$('.derive').forEach(el => {
    const d = l.derive[el.dataset.d]; let n = 0;
    const paint = () => { el.innerHTML = `<h3>${R(d.title)}</h3><ol class="en">${d.hints.slice(0, n).map(h => `<li>${R(h)}</li>`).join('')}</ol>${n > d.hints.length ? `<div>${R(d.done)}</div>` : `<div class="row"><button class="btn" data-n>${n === 0 ? '我卡住了，给第一条提示' : n < d.hints.length ? `再给一条（${n} / ${d.hints.length}）` : '看最后一步'}</button></div>`}`; const b = $('[data-n]', el); if (b) b.onclick = () => { n++; paint(); }; };
    paint();
  });
  const sp = $('.speech');
  if (sp) { let n = 0; const paint = () => { sp.innerHTML = `<ol class="en">${l.speech.slice(0, n).map(x => `<li>${R(x)}</li>`).join('')}</ol>${n < l.speech.length ? `<button class="btn">${n ? '下一句' : '我讲完了，对第一句'}</button>` : '<p>每一句都能自己说出来，这一章就过关了。</p>'}`; const b = $('button', sp); if (b && n < l.speech.length) b.onclick = () => { n++; paint(); }; }; paint(); }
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
    $('#app').innerHTML = `<h1 style="margin-top:32px">${all.length ? '今天的复习完成了' : '还没有卡片'}</h1><p class="lead">${all.length ? (nx ? `下一次是 ${nx}。` : '所有卡片都毕业了。') : '学完一课，在地图上点“加入复习”，卡片就会出现在这里。'}</p><div class="row"><a class="btn main" href="${all.length ? '#home' : '#ch-ring'}">${all.length ? '回到地图' : '去学第一章'}</a></div>${all.length ? bar : ''}`;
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
/* ---------- 符号怎么读：用浏览器自带的英文语音 ---------- */
const canSay = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
function symbols() {
  const btn = (t, l = 'en-US') => canSay ? `<button class="btn say" data-l="${l}" data-say="${t}" aria-label="听读音：${t}"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/><path d="M13 7.2a4 4 0 0 1 0 5.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>` : '';
  $('#app').innerHTML = `<article class="step"><h1>How to say it <small lang="zh">名字和符号怎么读</small></h1><p>口试时要把名字和式子说出来。先是定理名字：怎么读、大概干嘛的，点开能看这个人是谁。后面是符号，右边是放进句子里怎么读。${canSay ? '点喇叭可以听读音。' : ''}</p><p class="small">读音用英语拼法近似写出，<b>大写的音节重读</b>。德语的人名用德语发音读，在德国口试也完全合适。</p>
  ${NAMES.map(([t, a]) => `<h2>${t}</h2><table class="map nm"><thead><tr><th>Name 名字和读音</th><th>What it does 大概干嘛的</th></tr></thead><tbody>${a.map(([n, w, l, r, h, e, z, p]) => `<tr><td><b class="en">${n}</b><div class="sayl"><span class="en">${r}</span>${btn(w, l)}</div>${h ? `<span class="zhn" lang="zh">${h}</span>` : ''}</td><td><span class="en">${e}</span><span class="zhn" lang="zh">${z}</span>${p ? `<details><summary>${p[0]}：哪国人，什么背景</summary><p><b>${p[1]}</b></p><p>${p[2]}</p><p class="small"><a href="${p[3]}" target="_blank" rel="noopener">来源</a></p></details>` : ''}</td></tr>`).join('')}</tbody></table>`).join('')}
  <p class="small">下面的符号，分号隔开的几种说法都可以。</p>
  ${SYMBOLS.map(([t, a]) => `<h2>${t}</h2><div class="scrollx"><table class="map sayt"><thead><tr><th>Symbol 符号</th><th>Say 读作</th><th>Example 例子</th></tr></thead><tbody>${a.map(([s, r, z, e, x]) => `<tr><td>${tex(s)}</td><td><b class="en">${r}</b><span class="zhn" lang="zh">${z}</span></td><td>${tex(e)}<div class="sayl"><span class="en">${x}</span>${btn(x)}</div></td></tr>`).join('')}</tbody></table></div>`).join('')}</article>`;
  $$('[data-say]').forEach(b => b.onclick = () => { const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = b.dataset.l; const vo = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-') === u.lang); if (vo) u.voice = vo; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); });
}

function route() {
  closePop(); document.body.classList.remove('nozh');
  S.wrong = S.wrong.filter(w => Q[w.q]);
  const h = decodeURIComponent(location.hash.slice(1)) || 'home', v = h.startsWith('c-') ? 'home' : h;
  $$('header [data-v]').forEach(a => a.classList.toggle('on', a.dataset.v === (L[v] || CH[v] ? 'home' : v)));
  if (L[h]) lesson(h); else if (CH[h]) chapter(h); else if (h === 'cards') cards(); else if (h === 'mistakes') mistakes(); else if (h === 'symbols') symbols();
  else { home(); if (h.startsWith('c-') && BY[h.slice(2)]) { show(h.slice(2)); return; } }
  scrollTo(0, 0);
}
$$('[data-site]').forEach(a => a.href = SITE + a.dataset.site);
addEventListener('hashchange', route); badges(); route();
}

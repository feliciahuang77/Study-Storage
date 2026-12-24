/* 代数证明地牢：roguelite 主程序。
   题目来自 ../learn/（QUIZ、LESSONS 的卡片），证明关卡在 proofs.js，画面在 sprites.js。
   全部进度存在本机浏览器里：S.run 是当前这一局，S.m 是每题的记录，其余是永久成长。 */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const Q = window.QUIZ, L = window.LESSONS, CH = window.CHAPTERS, P = window.PROOFS, KEY = 'alg-proof-dungeon-v1';
const IDS = Object.keys(REALM);
const BOOK = {linalg: 'ch-linalg', ring: 'ch-ring', variety: 'ch-variety', groebner: 'ch-groebner', elim: ['ch-elim', 'resultants'], null: 'ch-null', app: 'ch-app'};
const LEARN = /\/Algebra\//i.test(location.pathname) || location.protocol === 'file:' ? '../learn/' : 'https://feliciahuang77.github.io/Study-Storage/Algebra/learn/';

/* ---------- 题库：从每课里找出它用到的题 ---------- */
// 离开课文就看不懂的题：跳过，或者换一种说法
const SKIP = ['r-warm'], ALT = {
  'r-v1': {q: 'Let $f=x^2-3x+2$ and $g=x+a$. For which $a$ do they share a root? (two values) // $a$ 取哪两个值时，$f$ 和 $g$ 有公共根？'},
  'p9': {q: 'Over $\\mathbb{F}_5$ the product $\\prod_{c}(x-c)$ is $0$ everywhere, but it is not the zero polynomial. Why can you not do the same over $\\mathbb{R}$? // 在 $\\mathbb{F}_5$ 上，把所有 $x-c$ 乘起来，就处处为 $0$。为什么在 $\\mathbb{R}$ 上不能照样造？'},
  'p13': {q: 'Claim: over an infinite field, $f=\\sum_i g_i\\,x_n^i$ with $f=0$ everywhere is the zero polynomial. In the step from $n-1$ to $n$ variables, to what do we apply the induction hypothesis? // 证明“处处为 $0$ 就是零多项式”时，从 $n-1$ 推到 $n$，归纳假设用在谁身上？'},
  'r-g3': {hint: 'Think of the root sets $\\{1,2\\},\\{1,3\\},\\{2,3\\}$. // 想想这三组根。'},
  'n1': {q: '$1+3+5+\\dots+19=$ ? // 前 $10$ 个奇数的和'}, 'n4': {q: '$1+2+4+\\dots+2^9=$ ?', hint: '$1+2+\\dots+2^n=2^{n+1}-1$ // 代入 $n=9$。'}
};
const POOL = {}, CARDS = {}, HOME = {};                 // 每章的题号、记忆卡；题号 → 课
for (const c of IDS) {
  POOL[c] = []; CARDS[c] = [];
  for (const b of [].concat(BOOK[c])) for (const l of CH[b].lessons) {
    for (const s of L[l].steps) for (const m of String(s.html).matchAll(/data-q="([\w-]+)"/g)) if (Q[m[1]] && !SKIP.includes(m[1]) && !HOME[m[1]]) { POOL[c].push(m[1]); HOME[m[1]] = {ch: c, les: l}; }
    L[l].cards.forEach(([id, q, a]) => CARDS[c].push({id, q, a, les: l}));
  }
}
const qOf = id => ({...Q[id], ...ALT[id]});

/* ---------- 文字 → HTML ---------- */
const tex = (s, d) => katex.renderToString(s, {displayMode: d, throwOnError: false});
const R = s => String(s).replace(/\s\/\/ ([\s\S]+)$/, (_, z) => `<span class="zhn" lang="zh">${z}</span>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$]+?)\$/g, (_, m) => tex(m, false))
  .replace(/\{\{(\w+)\}\}/g, (_, k) => tex(SYM[k].t)).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2');

/* ---------- 存档 ---------- */
const blank = () => ({run: null, m: {}, sc: {}, spark: 0, up: {}, pick: null, runs: 0, wins: 0, mute: false});
let S = blank();
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') S = {...blank(), ...o}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let view = 'home', prac = null, fx = null, msg = '';     // 当前画面；单独练习的证明；一次性动画；提示语

const rnd = n => Math.floor(Math.random() * n), pickOne = a => a[rnd(a.length)];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- 音效：现场合成 ---------- */
let AC;
const SND = {tap: [[820, 260, 0, .05, .14]], yes: [[523, 523, .05, .16, .1], [659, 659, .14, .16, .1], [784, 784, .23, .3, .11]], no: [[233, 175, .05, .22, .15]], hit: [[180, 60, 0, .16, .2]], win: [[523, 523, 0, .16, .1], [659, 659, .12, .16, .1], [784, 784, .24, .16, .1], [1047, 1047, .36, .5, .12]], lose: [[330, 196, 0, .35, .13], [220, 98, .3, .6, .13]]};
function sound(n) {
  if (S.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    SND[n].forEach(([a, b, at, len, vol]) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at; o.type = 'triangle'; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + len + .02); });
  } catch (e) {}
}

/* ---------- 遗物、道具、升级 ---------- */
const RELIC = {
  bezout: ['Bézout 戒指', '每场战斗第一次答错不扣血。', '互素总能凑出 $1$，总有退路。'],
  well: ['良序之梯', '答错时连击只退 2 格，不清零。', '往下走的路，总会到底。'],
  euclid: ['欧几里得剪刀', '每场战斗第一道选择题，先剪掉一个错误选项。', '一次次取余，越剪越小。'],
  hilbert: ['希尔伯特手册', '看提示不再让伤害减半。', '有限个生成元就够用。'],
  dickson: ['Dickson 楼梯', '怪物开场就少 8 点体力。', '拐角只有有限个。'],
  acc: ['升链护符', '每层一次：体力归零时留 1 点。', '不可能无限上升，也不许无限挨打。'],
  grobner: ['Gröbner 放大镜', '计算题伤害 +5。', '好的生成元，算什么都快。'],
  zariski: ['Zariski 披风', '每打赢一场，回复 4 点体力。', '取闭包，把缺口补上。'],
  sylvester: ['Sylvester 方阵', '连击到 3 的倍数时，额外造成 8 点伤害。', '每列下移一格，整齐推进。'],
  rabin: ['Rabinowitsch 倒数', '证明战里受到的伤害减半。', '给 $f$ 找一个倒数，难题就无解可躲。'],
  lens: ['判别式棱镜', '概念题伤害 +3。', '看一眼系数，就知道有没有重根。'],
  zero: ['零因子匕首', '以前答错过的题，伤害再 +6。', '两个非零数，也能乘出 $0$。']
};
const POT = {
  heal: ['回复药水', '回复 15 点体力。'],
  cut: ['约化药水', '答题时去掉一个错误选项（选择题和证明都能用）。'],
  cert: ['万能证书', '答题时直接看答案，算半次命中；在证明里直接破一道封印。'],
  shield: ['证明之盾', '挡下一次伤害。']
};
const UP = {
  hp: ['结实的披风', '最大体力 +5', [30, 50, 80, 120]], dmg: ['磨尖的粉笔', '所有伤害 +1', [40, 70, 110]],
  pot: ['备用背包', '开局多带 1 瓶随机道具', [40, 70]], relic: ['考古执照', '开局三选一，带走一件遗物', [100]]
};
const lv = k => S.up[k] || 0;
const has = k => S.run && S.run.relics.includes(k);

/* ---------- 掌握度 ---------- */
const mast = c => { const a = POOL[c]; return a.filter(q => S.m[q] && S.m[q].ok && !S.m[q].bad).length / a.length; };
const note = (id, ok) => { const m = S.m[id] || (S.m[id] = {ok: 0, no: 0, bad: 0, t: 0}); if (ok) { m.ok++; m.bad = 0; } else { m.no++; m.bad = 1; } m.t = Date.now(); };
const weak3 = () => { const s = [...IDS].sort((a, b) => mast(a) - mast(b) || Math.random() - .5).slice(0, 3); return IDS.filter(c => s.includes(c)); };

/* ---------- 一局 ---------- */
function newRun(chs) {
  const hp = 50 + 5 * lv('hp');
  S.run = {fl: chs, fi: 0, map: null, col: -1, row: 0, path: [], hp, max: hp, gold: 30, relics: [], pots: ['heal'], streak: 0, best: 0, used: [], proofs: [], add: {mc: 0, num: 0}, st: {}, ok: 0, no: 0, spark: 0, acc: 0, b: null, scr: 'map'};
  for (let i = 0; i < lv('pot'); i++) S.run.pots.push(pickOne(Object.keys(POT)));
  S.runs++; floor();
  if (lv('relic')) { S.run.scr = 'relic'; S.run.offer = shuf(Object.keys(RELIC)).slice(0, 3); }
  go('run');
}
const cur = () => S.run.fl[S.run.fi];
function floor() {                                       // 五列：战斗 → 岔路 → 小证明/商店 → 休整 → 首领
  const r = S.run;
  r.map = [['fight', 'fight'], shuf(['fight', 'event', 'fight']), shuf(['proof', 'shop', 'proof']), shuf(['rest', 'event', 'fight']), ['boss']];
  r.col = -1; r.row = 0; r.path = []; r.acc = 0; r.scr = 'map';
}
const linked = (c, i, j) => { const m = S.run.map, a = m[c].length, b = m[c + 1].length; return a === 1 || b === 1 || Math.abs(i / (a - 1) - j / (b - 1)) <= .5; };
const canGo = (c, j) => c === S.run.col + 1 && (c === 0 || linked(c - 1, S.run.row, j));

function enter(c, j) {
  const r = S.run; if (!canGo(c, j)) return;
  r.col = c; r.row = j; r.path.push(j); const k = r.map[c][j];
  if (k === 'fight') startFight();
  else if (k === 'proof' || k === 'boss') startProof(k === 'boss');
  else if (k === 'rest') r.scr = 'rest';
  else if (k === 'shop') { r.scr = 'shop'; const left = Object.keys(RELIC).filter(x => !r.relics.includes(x)); r.shop = [...shuf(left).slice(0, 2).map(x => ({t: 'relic', k: x, p: 70})), ...shuf(Object.keys(POT)).slice(0, 2).map(x => ({t: 'pot', k: x, p: 25})), {t: 'hp', p: 30}]; }
  else { r.scr = 'event'; const t = pickOne(['tablet', 'recall', 'altar']); r.ev = t === 'tablet' ? {t, l: shuf(TABLETS.filter(x => x[0] === cur())).slice(0, 3).map(x => TABLETS.indexOf(x)), i: 0, a: null, n: 0} : t === 'recall' ? {t, l: shuf(CARDS[cur()]).slice(0, 3).map(x => x.id), i: 0, a: null, n: 0} : {t}; }
  save(); draw(true);
}

/* ---------- 普通战斗 ---------- */
const TRAIT = {
  none: ['', ''], shell: ['硬壳', '概念题伤害 −3'], fog: ['抽象', '计算题伤害 −4'], drain: ['吸血', '答错时它回复 6'], rush: ['急躁', '答错时多打 3']
};
function draw3(n, old = []) {                            // 抽题：错过的 > 没见过的 > 好久没见的；偶尔回到前几层
  const r = S.run, back = r.fl.slice(0, r.fi), out = [];
  for (let i = 0; i < n; i++) {
    const c = back.length && Math.random() < .2 ? pickOne(back) : cur();
    let a = POOL[c].filter(q => !r.used.includes(q) && !old.includes(q) && !out.includes(q));
    if (!a.length) a = POOL[c].filter(q => !old.includes(q) && !out.includes(q));
    const w = a.map(q => { const m = S.m[q]; return !m ? 2 : m.bad ? 4 : .4 + Math.min(1.2, (Date.now() - m.t) / 864e5 / 5); });
    let x = Math.random() * w.reduce((s, v) => s + v, 0), k = 0; while (k < a.length - 1 && (x -= w[k]) > 0) k++;
    out.push(a[k]);
  }
  return out;
}
function startFight() {
  const r = S.run, f = r.fi, m = pickOne(REALM[cur()].m), hp = 24 + 5 * Math.min(f, 5) + 2 * r.col;
  const t = f + r.col < 1 ? 'none' : pickOne(Object.keys(TRAIT));
  r.b = {k: 'fight', spr: m[0], n: m[1], max: hp, hp: Math.max(6, hp - (has('dickson') ? 8 : 0)), atk: 8 + Math.min(f, 4), tr: t, hand: draw3(3), q: null, first: 0, cut: 0};
  r.scr = 'fight';
}
const kind = q => qOf(q).type === 'mc' ? 'mc' : 'num';
const KN = {mc: '概念', num: '计算', mat: '填矩阵'};
function dmgOf(id) {
  const r = S.run, k = kind(id), q = qOf(id), m = S.m[id], b = r.b;
  let d = (k === 'mc' ? 9 : q.type === 'mat' ? 18 : 13) + r.add[k] + lv('dmg') + Math.min(r.streak, 5);
  if (k === 'mc') { if (has('lens')) d += 3; if (b.tr === 'shell') d -= 3; } else { if (has('grobner')) d += 5; if (b.tr === 'fog') d -= 4; }
  if (m && m.bad) d += 5 + (has('zero') ? 6 : 0);
  return d;
}
function play(id) {
  const b = S.run.b, q = qOf(id);
  // 解析里提到“第一个、第三组”的题保持原来的顺序，其余打乱
  const fixed = /第[一二三四]|前两|first|second|third|last/i.test(q.why + q.hint);
  b.q = {id, d: dmgOf(id), n: 0, hint: 0, out: [], done: 0, ord: q.type === 'mc' ? (fixed || q.opts.length < 3 ? q.opts.map((_, i) => i) : shuf(q.opts.map((_, i) => i))) : null};
  if (q.type === 'mc' && q.opts.length > 2 && has('euclid') && !b.cut) { b.cut = 1; b.q.out.push(pickOne(b.q.ord.filter(i => i !== q.ans))); }
  S.run.used.push(id); save(); draw(true);
}
function hurt(n) {                                       // 挨打，返回实际扣的体力
  const r = S.run, b = r.b;
  if (has('bezout') && !b.first) { b.first = 1; msg = 'Bézout 戒指挡下了这一击。'; return 0; }
  b.first = 1;
  if (r.shield) { r.shield = 0; msg = '证明之盾挡下了这一击。'; return 0; }
  if (b.k === 'proof' && has('rabin')) n = Math.ceil(n / 2);
  r.hp -= n;
  if (r.hp <= 0 && has('acc') && !r.acc) { r.acc = 1; r.hp = 1; msg = '升链护符生效，留下 1 点体力。'; }
  return n;
}
const tick = ok => { const r = S.run, s = r.st[cur()] || (r.st[cur()] = [0, 0]); if (ok) { r.ok++; s[0]++; r.streak++; r.best = Math.max(r.best, r.streak); } else { r.no++; s[1]++; r.streak = has('well') ? Math.max(0, r.streak - 2) : 0; } };
function strike(d) {
  const b = S.run.b; if (has('sylvester') && S.run.streak && S.run.streak % 3 === 0) { d += 8; msg = 'Sylvester 方阵追加 8 点伤害。'; }
  b.hp = Math.max(0, b.hp - d); fx = {hero: 'lunge', foe: b.hp ? 'hurt' : 'dead', fp: '−' + d}; return d;
}
function answer(ok, given) {
  const r = S.run, b = r.b, c = b.q; if (!c || c.done) return; msg = '';
  if (ok) {
    const half = c.n || (c.hint && !has('hilbert')); if (!c.n) { note(c.id, true); tick(true); } 
    c.done = 1; c.good = 1; c.hitd = strike(half ? Math.ceil(c.d / 2) : c.d); sound('yes'); sound('hit');
  } else {
    if (!c.n) { note(c.id, false); tick(false); }
    c.n++; c.given = given; const q = qOf(c.id), n = hurt(b.atk + (b.tr === 'rush' ? 3 : 0)); if (b.tr === 'drain') b.hp = Math.min(b.max, b.hp + 6);
    c.lost = n; fx = {foe: 'lunge', hero: 'hurt', hp: n ? '−' + n : '挡住'}; sound('no');
    if (c.n > 1 || (q.type === 'mc' && q.opts.length - c.out.length < 2)) c.done = 1;   // 两次都错，或者只剩正确答案
  }
  save(); draw();
}
function next() {                                        // 看完解析，继续
  const r = S.run, b = r.b, id = b.q.id;
  if (r.hp <= 0) return over(false);
  if (b.hp <= 0) return loot();
  b.hand = b.hand.filter(x => x !== id); b.hand.push(...draw3(1, b.hand.concat(id))); b.q = null; save(); draw(true);
}
const BOON = {
  mc: ['概念更扎实', '本局概念题伤害 +2', r => r.add.mc += 2], num: ['算得更快', '本局计算题伤害 +3', r => r.add.num += 3],
  max: ['多喝热水', '最大体力 +4，并回复 4', r => { r.max += 4; r.hp += 4; }], gold: ['一袋金币', '金币 +25', r => r.gold += 25],
  heal: ['热茶', '回复 12 点体力', r => r.hp = Math.min(r.max, r.hp + 12)], pot: ['随机道具', '得到一瓶道具', r => { const p = pickOne(Object.keys(POT)); r.pots.push(p); msg = `得到 ${POT[p][0]}。`; }]
};
function loot() {
  const r = S.run; r.gold += 18 + rnd(6); if (has('zariski')) r.hp = Math.min(r.max, r.hp + 4);
  r.b = null; r.scr = 'loot'; r.offer = shuf(Object.keys(BOON)).slice(0, 3); sound('win'); save(); draw(true);
}

/* ---------- 证明战：一道封印 = 一步推理 ---------- */
const newDuel = id => ({id, i: 0, ord: P[id].s[0][1].map((_, i) => i).sort(() => Math.random() - .5), out: [], hint: 0, ph: 'ask', miss: 0});
function startProof(boss) {
  const r = S.run, c = cur(), all = Object.keys(P).filter(k => P[k].ch === c && !!P[k].boss === boss), a = all.filter(k => !r.proofs.includes(k)), z = a.length ? a : all;
  const least = Math.min(...z.map(k => S.sc[k] || 0)), id = pickOne(z.filter(k => (S.sc[k] || 0) === least)), m = boss ? REALM[c].z : pickOne(REALM[c].m);
  r.b = {k: 'proof', boss, spr: m[0], n: m[1], atk: (boss ? 10 : 8) + Math.min(r.fi, 4), first: 0, d: newDuel(id)}; r.scr = 'fight';
}
const D = () => prac || S.run.b.d;
const redraw = t => { if (!prac) save(); draw(t); };
function step(i) {
  const d = D(), p = P[d.id]; if (d.ph !== 'ask' || d.out.includes(i)) return; msg = '';
  if (i === 0) {
    if (!prac && !d.miss) { tick(true); S.run.gold += 2; }
    d.ph = 'why'; if (!prac) fx = {hero: 'lunge', foe: d.i === p.s.length - 1 && !p.ord ? 'dead' : 'hurt', fp: '破印'}; sound('yes'); if (!prac) sound('hit');
  } else {
    d.out.push(i); if (!prac && !d.miss) tick(false); d.miss = 1; d.bad = (d.bad || 0) + 1;
    if (!prac) { const n = hurt(S.run.b.atk); fx = {foe: 'lunge', hero: 'hurt', hp: n ? '−' + n : '挡住'}; }
    sound('no');
  }
  redraw();
}
function stepNext() {
  const d = D(), p = P[d.id];
  if (!prac && S.run.hp <= 0) return over(false);
  if (d.i < p.s.length - 1) { d.i++; d.ord = shuf([0, 1, 2]); d.out = []; d.hint = 0; d.miss = 0; d.ph = 'ask'; }
  else if (p.ord && d.ph !== 'order') { d.ph = 'order'; d.left = shuf(p.ord); d.got = 0; if (d.left.every((x, i) => x === p.ord[i])) d.left.reverse(); }
  else d.ph = 'won';
  if (d.ph === 'won') winProof(); redraw(true);
}
function winProof() { const id = D().id; S.sc[id] = (S.sc[id] || 0) + 1; if (!prac) S.run.proofs.push(id); save(); sound('win'); }
function order(x) {
  const d = D(), p = P[d.id]; msg = '';
  if (x === p.ord[d.got]) { d.got++; d.left = d.left.filter(y => y !== x); d.slip = 0; sound('tap'); if (!d.left.length) { d.ph = 'won'; if (!prac) fx = {hero: 'lunge', foe: 'dead', fp: '破印'}; winProof(); } }
  else { d.slip = 1; d.bad = (d.bad || 0) + 1; sound('no'); if (!prac) { const n = hurt(3); fx = {foe: 'lunge', hero: 'hurt', hp: n ? '−' + n : '挡住'}; if (S.run.hp <= 0) { save(); draw(); return; } } }
  redraw();
}
function afterProof() {
  if (prac) { prac = null; return go('shelf'); }
  const r = S.run, boss = r.b.boss; r.gold += boss ? 40 : 25; if (has('zariski')) r.hp = Math.min(r.max, r.hp + 4);
  r.b = null; const left = Object.keys(RELIC).filter(x => !r.relics.includes(x));
  if (boss) r.hp = Math.min(r.max, r.hp + Math.round(r.max * .25));
  r.offer = shuf(left).slice(0, 3); r.nextFloor = boss; r.scr = r.offer.length ? 'relic' : 'map'; if (!r.offer.length) leave(); save(); draw(true);
}
function leave() {                                       // 离开房间；首领之后上下一层
  const r = S.run; msg = r.scr === 'loot' ? msg : '';
  if (r.nextFloor) { r.nextFloor = false; if (r.fi === r.fl.length - 1) return over(true); r.fi++; floor(); } else r.scr = 'map';
  save(); draw(true);
}
function over(win) {
  const r = S.run; r.spark = r.ok * 2 + r.proofs.length * 6 + (r.fi + (win ? 1 : 0)) * 12; S.spark += r.spark; if (win) S.wins++;
  r.win = win; r.hp = Math.max(0, r.hp); r.scr = 'over'; r.b = null; sound(win ? 'win' : 'lose'); save(); draw(true);
}

/* ---------- 道具 ---------- */
function usePot(i) {
  const r = S.run, p = r.pots[i], b = r.b; if (!canPot(p)) return; msg = '';
  const eat = () => { r.pots.splice(i, 1); };
  if (p === 'heal') { r.hp = Math.min(r.max, r.hp + 15); msg = '回复 15 点体力。'; }
  if (p === 'shield') { r.shield = 1; msg = '举起盾牌，下一次伤害会被挡住。'; }
  if (p === 'cut') { if (b.k === 'proof') { const x = [1, 2].filter(k => !b.d.out.includes(k)); b.d.out.push(pickOne(x)); } else { const q = qOf(b.q.id); b.q.out.push(pickOne(b.q.ord.filter(k => k !== q.ans && !b.q.out.includes(k)))); } msg = '去掉了一个错误选项。'; }
  if (p === 'cert') { eat(); if (b.k === 'proof') { b.d.ph = 'why'; fx = {hero: 'lunge', foe: 'hurt', fp: '破印'}; } else { b.q.done = 1; b.q.cert = 1; b.q.hitd = strike(Math.ceil(b.q.d / 2)); } sound('hit'); save(); return draw(); }
  eat(); sound('tap'); save(); draw();
}
function canPot(p) {
  const r = S.run, b = r && r.b; if (!r || r.hp <= 0) return false;
  if (p === 'heal') return r.hp < r.max && r.scr !== 'over'; if (p === 'shield') return r.scr === 'fight' && !r.shield;
  if (!b) return false;
  if (b.k === 'proof') return b.d.ph === 'ask' && (p === 'cert' || b.d.out.length < 2);
  if (!b.q || b.q.done) return false; const q = qOf(b.q.id);
  return p === 'cert' || (q.type === 'mc' && q.opts.length - b.q.out.length > 1);
}

/* ================= 画面 ================= */
const TILE = ['<path d="M0 0H24V24A24 24 0 0 1 0 0"/>', '<circle cx="12" cy="12" r="12"/>', '<path d="M0 24L24 0V24Z"/>', '<path d="M0 1H24V9H0ZM0 15H24V23H0Z"/>', '<path d="M0 12A12 12 0 0 1 24 12Z"/><path d="M0 24A12 12 0 0 1 24 24Z"/>', '<path d="M12 0L24 12L12 24L0 12Z"/>'];
const tiles = id => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return `<svg class="tiles" viewBox="0 0 108 24" aria-hidden="true">${[0, 1, 2, 3].map(i => `<g class="t${(h + i) % 4}" transform="translate(${i * 28})">${TILE[(h * (i + 1) + i) % 6]}</g>`).join('')}</svg>`; };
const btn = (a, t, c = '', v = '') => `<button class="btn ${c}" data-a="${a}"${v !== '' ? ` data-v="${v}"` : ''}>${t}</button>`;
const les = l => `<a href="${LEARN}#${l}" target="_blank" rel="noopener">复习这一课：${L[l].zh}</a>`;
const note_ = () => msg ? `<p class="small" role="status"><b>${msg}</b></p>` : '';

function hud() {
  const r = S.run;
  return `<div class="hud"><span class="h">${IC.heart}<b>${r.hp}/${r.max}</b></span><span class="c">${IC.coin}<b>${r.gold}</b> 金币</span><span>连击 <b>${r.streak}</b></span><span>第 ${r.fi + 1}/${r.fl.length} 层 · ${REALM[cur()].n}</span>${r.shield ? '<span><b>盾牌已举起</b></span>' : ''}
  <div class="bag">${r.pots.map((p, i) => `<button class="pot" data-a="pot" data-v="${i}" title="${POT[p][1]}" ${canPot(p) ? '' : 'disabled'}>${POT[p][0]}</button>`).join('')}</div></div>`;
}
const relics = () => S.run.relics.length ? `<ul class="rl" aria-label="遗物">${S.run.relics.map(k => `<li><b>${RELIC[k][0]}</b>　${RELIC[k][1]}</li>`).join('')}</ul>` : '';
function stage(foe = '') {
  const r = S.run, f = fx || {}, pc = clamp(r.hp / r.max * 100, 0, 100);
  return `<div class="stage">${hall(cur())}<div class="act"><div class="unit"><div class="plate"><b>你<span>${Math.max(0, r.hp)}/${r.max}</span></b><div class="bar"><i style="width:${pc}%"></i></div></div>${f.hp ? `<div class="pop">${f.hp}</div>` : ''}${sprite('hero', f.hero || '')}</div>${foe}</div></div>`;
}
function foeBox() {
  const b = S.run.b, f = fx || {};
  let mid;
  if (b.k === 'proof') { const d = b.d, p = P[d.id], n = p.s.length, broke = d.i + (d.ph === 'ask' ? 0 : 1); mid = `<small>${b.boss ? '首领' : '精英'} · 答错一次 −${b.atk}</small><div class="seals" aria-label="封印">${p.s.map((_, i) => `<i class="${i < broke || d.ph === 'order' || d.ph === 'won' ? 'x' : ''}"></i>`).join('')}${p.ord ? `<i class="ord ${d.ph === 'won' ? 'x' : ''}"></i>` : ''}</div>`; }
  else mid = `<small>答错 −${b.atk + (b.tr === 'rush' ? 3 : 0)}${TRAIT[b.tr][0] ? ` · ${TRAIT[b.tr][0]}：${TRAIT[b.tr][1]}` : ''}</small><div class="bar"><i style="width:${b.hp / b.max * 100}%"></i></div>`;
  const gone = (b.k === 'proof' ? b.d.ph === 'won' : !b.hp) && !f.foe;
  return `<div class="unit foe ${b.boss ? 'boss' : ''}"><div class="plate"><b>${b.n}<span>${b.k === 'proof' ? '' : `${b.hp}/${b.max}`}</span></b>${mid}</div>${f.fp ? `<div class="pop">${f.fp}</div>` : ''}${gone ? '<div style="height:96px"></div>' : sprite(b.spr, f.foe || '')}</div>`;
}

function vHome() {
  const sel = S.pick || (S.pick = weak3()), run = S.run && S.run.scr !== 'over', n = sel.length, done = Object.keys(S.sc).length;
  return `<div class="hero">${hall('ring')}<div class="in"><div class="pl"><h1>代数证明地牢</h1><p>答题打怪，一层一章。首领是一整个证明：每破一道封印，就写下一步推理。</p>
  <div class="row">${run ? btn('resume', `继续：第 ${S.run.fi + 1} 层 ${REALM[cur()].n}`, 'big') : btn('start', `进入地牢（${n} 层）`, 'big')}${run ? btn('start', '重新开一局') : ''}</div><p class="small" style="color:#4c556b">一层大约 12 题。随时可以离开，进度会留在这个浏览器里。</p></div></div>
  <div class="cast">${sprite('hero')}${sprite('groA')}${sprite('ringZ', 'big')}</div></div>
  <section class="sec"><h2>选择要闯的章节</h2><p class="small">已经替你勾上最生疏的三章。绿条是答对过、而且最近没错的题。</p>
  <div class="row">${btn('preset', '最生疏的三章', '', 'weak')}${btn('preset', '全部七章', '', 'all')}</div>
  <div class="pick">${IDS.map(c => `<button class="ch" data-a="pick" data-v="${c}" aria-pressed="${sel.includes(c)}" style="--c:${REALM[c].c[0]}">${sprite(REALM[c].z[0])}<span><b>${REALM[c].full}</b><small>${POOL[c].length} 题 · ${Object.values(P).filter(p => p.ch === c).length} 个证明</small><span class="mb" aria-hidden="true"><i style="width:${mast(c) * 100}%"></i></span></span><span class="tick">${IC.ok}</span></button>`).join('')}</div></section>
  <section class="sec"><h2>营地</h2><p>每一局结束都会带回灵感，输了也有。灵感换来的升级永久有效。现在有 <b>${S.spark}</b> 点灵感。</p>
  <div class="ups">${Object.entries(UP).map(([k, u]) => { const l = lv(k), c = u[2][l]; return `<button class="it" data-a="up" data-v="${k}" ${c && S.spark >= c ? '' : 'disabled'}><h3>${u[0]}</h3><p>${u[1]}</p><span class="pr">${c ? `${c} 灵感` : '已满级'} · ${l}/${u[2].length}</span></button>`; }).join('')}</div>
  <p class="small">战绩：${S.runs} 局，通关 ${S.wins} 次，收集证明 ${done}/${Object.keys(P).length} 个。</p></section>`;
}

const NK = {fight: '战斗', proof: '小证明', shop: '商店', rest: '营火', event: '奇遇', boss: '首领'};
function vMap() {
  const r = S.run, m = r.map; let ln = '';
  const X = c => (c + .5) * 20, Y = (c, i) => (i + .5) / m[c].length * 100;
  for (let c = 0; c < 4; c++) m[c].forEach((_, i) => m[c + 1].forEach((_, j) => { if (linked(c, i, j)) ln += `<line x1="${X(c)}%" y1="${Y(c, i)}%" x2="${X(c + 1)}%" y2="${Y(c + 1, j)}%" class="${r.path[c] === i && r.path[c + 1] === j ? 'on' : c === r.col && i === r.row ? 'can' : ''}"/>`; }));
  return `${stage()}${hud()}${note_()}<h2 style="margin-top:18px">第 ${r.fi + 1} 层：${REALM[cur()].full}</h2><p>${r.col < 0 ? '选一间房开始。' : '沿着线走，选下一间房。'}小证明打赢能拿遗物。</p>
  <div class="map"><div class="cols"><svg class="ln" aria-hidden="true">${ln}</svg>${m.map((a, c) => `<div>${a.map((k, i) => { const can = canGo(c, i), was = r.path[c] === i; return `<button class="nd k-${k} ${can ? 'can' : was ? 'was' : 'off'}" data-a="node" data-v="${c},${i}" ${can ? '' : 'disabled'}><i>${IC[k]}</i><span>${NK[k]}</span></button>`; }).join('')}</div>`).join('')}</div></div>${relics()}
  <p><button class="link" data-a="quit">结束这一局，结算灵感</button></p>`;
}

function vFight() {
  const r = S.run, b = r.b; if (b.k === 'proof') return stage(foeBox()) + hud() + vDuel();
  let h = stage(foeBox()) + hud() + note_();
  if (!b.q) return h + `<h2 style="margin-top:18px">选一招</h2><p class="small">一招就是一道题。答对出招，答错挨打，答错后还能再试一次（伤害减半）。</p><div class="hand">${b.hand.map(id => { const q = qOf(id), m = S.m[id]; return `<button class="move" data-a="play" data-v="${id}"><span class="k">${KN[q.type === 'mat' ? 'mat' : kind(id)]}</span><span>${L[HOME[id].les].zh}</span>${m && m.bad ? '<span class="tag">上次答错，伤害 +5</span>' : ''}<span class="d">${dmgOf(id)}<small>伤害</small></span></button>`; }).join('')}</div>`;
  const c = b.q, q = qOf(c.id), dead = r.hp <= 0, dis = c.done || dead ? 'disabled' : '';
  h += `<div class="card"><div class="qh"><b>${KN[q.type === 'mat' ? 'mat' : kind(c.id)]} · ${L[HOME[c.id].les].zh}</b>${tiles(c.id)}</div><div class="qq">${R(q.q)}</div>`;
  if (q.type === 'mc') h += `<div class="opts">${c.ord.map((o, i) => { const out = c.out.includes(o); return `<button class="btn ${c.done && o === q.ans ? 'yes' : out && c.tried && c.tried.includes(o) ? 'nope' : ''}" data-a="opt" data-v="${o}" ${out || c.done || dead ? 'disabled' : ''}><i aria-hidden="true">${'ABCDEF'[i]}</i><span>${R(q.opts[o])}</span></button>`; }).join('')}</div>`;
  else if (q.type === 'num') h += `<form id="fN" class="row"><input id="ans" inputmode="text" autocomplete="off" aria-label="你的答案" placeholder="数字，用逗号隔开" value="${esc(c.given || '')}" ${dis}>${c.done || dead ? '' : '<button class="btn main">出招</button>'}</form>`;
  else { const v = String(c.given || '').split('|'); h += `<form id="fM"><div class="grid" style="--n:${q.ans.length}">${q.ans.flat().map((a, i) => `<input inputmode="text" autocomplete="off" id="c${i}" value="${esc(v[i] || '')}" class="${c.n && !c.good && Number(v[i]) !== a ? 'bad' : ''}" aria-label="第 ${(i / q.ans.length | 0) + 1} 行第 ${i % q.ans.length + 1} 列" ${dis}>`).join('')}</div>${c.done ? '' : '<button class="btn main">出招</button>'}</form>`; }
  if (c.done) h += `<div class="fb" role="status">${c.good ? `<b class="ok">命中，造成 ${c.hitd} 点伤害。</b>` : c.cert ? `<b class="ok">证书生效，造成 ${c.hitd} 点伤害。</b>` : '<b class="no">这题先记下，之后还会遇到。</b>'} ${q.type === 'num' && !c.good ? `<div>答案：<b>${q.ans.join('，')}</b></div>` : ''}${q.type === 'mat' && !c.good ? R(`$$\\begin{pmatrix}${q.ans.map(x => x.join('&')).join('\\\\')}\\end{pmatrix}$$`) : ''}<div>${R(q.why)}</div><div class="row">${btn('next', r.hp <= 0 ? '倒下了……看结算' : b.hp <= 0 ? '拿战利品' : '继续', 'main')}<span class="small">${les(HOME[c.id].les)}</span></div></div>`;
  else if (c.n) h += `<div class="fb" role="status"><b class="no">${c.lost ? `没打中，被打了 ${c.lost} 点。` : '没打中。'}</b> 再试一次：${R(q.hint)}</div>${r.hp <= 0 ? btn('next', '倒下了……看结算', 'main') : ''}`;
  else if (c.hint) h += `<div class="fb">${R(q.hint)}</div>`;
  else h += btn('hint', has('hilbert') ? '看提示' : '看提示（伤害减半）');
  return h + '</div>';
}
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

function vDuel() {                                       // 地牢里和书架上共用
  const d = D(), p = P[d.id], n = p.s.length, s = p.s[d.i], dead = !prac && S.run.hp <= 0;
  const shown = d.ph === 'order' ? p.ord.slice(0, d.got) : p.s.map((_, i) => i).slice(0, d.ph === 'ask' ? d.i : d.i + 1);
  const scr = `<aside class="scroll"><h3>证明卷轴：${R(p.zh)}</h3><div class="say">${R(p.say)}</div><div class="idea"><b>思路：</b>${R(p.idea)}</div>${shown.length ? `<ol>${shown.map((i, k) => `<li class="${k === shown.length - 1 && d.ph === 'why' ? 'new' : ''}">${R(p.s[i][4])}</li>`).join('')}</ol>` : `<p class="small">${d.ph === 'order' ? '卷轴散开了，按顺序拼回去。' : '答对一步，这里就写下一行。'}</p>`}</aside>`;
  let c;
  if (d.ph === 'ask' || d.ph === 'why') {
    const w = d.ph === 'why';
    c = `<div class="card"><div class="qh"><b>第 ${d.i + 1} 道封印，共 ${n} 道</b>${tiles(d.id + d.i)}</div><div class="ctx">${d.i ? `<b>上一步：</b>${R(p.s[d.i - 1][4])}` : `<b>要证：</b>${R(p.say)}`}</div><div class="qq">${R(s[0])}</div><div class="opts">${d.ord.map((o, i) => `<button class="btn ${w && o === 0 ? 'yes' : d.out.includes(o) ? 'nope' : ''}" data-a="step" data-v="${o}" ${w || d.out.includes(o) || dead ? 'disabled' : ''}><i aria-hidden="true">${'ABC'[i]}</i><span>${R(s[1][o])}</span></button>`).join('')}</div>`
      + (dead ? btn('snext', '倒下了……看结算', 'main') : w ? `<div class="fb" role="status"><b class="ok">封印破了。</b> ${R(s[3])}<div class="row">${btn('snext', d.i < n - 1 ? '下一步' : p.ord ? '最后一关：把证明拼回去' : '收下卷轴', 'main')}</div></div>`
        : d.out.length && d.miss ? `<div class="fb" role="status"><b class="no">这一步走不通。</b> ${R(s[2])}</div>` : d.hint ? `<div class="fb">${R(s[2])}</div>` : btn('shint', '看提示')) + '</div>';
  } else if (d.ph === 'order') {
    c = `<div class="card"><div class="qh"><b>最后一道封印：排顺序</b>${tiles(d.id)}</div><div class="qq">按证明的顺序，点出${d.got ? '下一步' : '第一步'}。${prac ? '' : '点错一次 −3 体力。'}</div><div class="chips">${d.left.map(x => `<button class="btn" data-a="order" data-v="${x}" ${dead ? 'disabled' : ''}><span>${R(p.s[x][4].split(' // ')[0].replace(/ ?\$\\square\$/, ''))}</span></button>`).join('')}</div>${dead ? btn('snext', '倒下了……看结算', 'main') : d.slip ? '<div class="fb" role="status"><b class="no">还不到这一步。</b> 看看它用到的东西，前面出现过没有。</div>' : ''}</div>`;
  } else {
    c = `<div class="card"><div class="qh"><b>证明完成</b>${tiles(d.id)}</div><h2>${R(p.zh)}</h2><p>卷轴收进了证明书架。${d.bad ? `这次走错 ${d.bad} 步，下次试试一步不错。` : '一步都没走错。'}</p><p><b>口试练习：</b>遮住卷轴，用英语从头讲一遍。卡住的那一行，就是还要复习的地方。</p><div class="row">${btn('pwon', prac ? '回到书架' : '拿战利品', 'main')}<span class="small">${les(p.les)}</span></div></div>`;
  }
  return `${note_()}<div class="duel"><div>${c}</div>${scr}</div>`;
}

function vLoot() { const r = S.run; return stage() + hud() + `<h2 style="margin-top:18px">打赢了，三选一</h2>${note_()}<div class="ups">${r.offer.map(k => `<button class="it" data-a="boon" data-v="${k}"><h3>${BOON[k][0]}</h3><p>${BOON[k][1]}</p></button>`).join('')}</div>`; }
function vRelic() { const r = S.run; return stage() + hud() + `<h2 style="margin-top:18px">${r.nextFloor ? '首领倒下了。' : ''}挑一件遗物</h2>${r.nextFloor ? '<p>顺便休息了一会，体力回复了四分之一。</p>' : ''}<div class="ups">${r.offer.map(k => `<button class="it" data-a="relic" data-v="${k}"><h3>${RELIC[k][0]}</h3><p>${RELIC[k][1]}</p><p class="small">${R(RELIC[k][2])}</p></button>`).join('')}</div>`; }
function vShop() {
  const r = S.run, info = x => x.t === 'relic' ? [RELIC[x.k][0], RELIC[x.k][1]] : x.t === 'pot' ? POT[x.k] : ['热汤', '回复 18 点体力'];
  return stage() + hud() + `<h2 style="margin-top:18px">地下商店</h2><p>你有 ${r.gold} 金币。</p><div class="ups">${r.shop.map((x, i) => `<button class="it" data-a="buy" data-v="${i}" ${x.sold || r.gold < x.p ? 'disabled' : ''}><h3>${info(x)[0]}</h3><p>${info(x)[1]}</p><span class="pr">${x.sold ? '已买下' : x.p + ' 金币'}</span></button>`).join('')}</div>${relics()}${btn('leave', '离开商店', 'main')}`;
}
function vRest() { const r = S.run, n = Math.round(r.max * .4); return stage() + hud() + `<h2 style="margin-top:18px">营火</h2><div class="ups"><button class="it" data-a="sleep"><h3>睡一觉</h3><p>回复 ${n} 点体力</p></button><button class="it" data-a="train"><h3>翻翻笔记</h3><p>本局所有伤害 +2，回复 8 点体力</p></button></div>`; }
function vEvent() {
  const r = S.run, e = r.ev; let h = stage() + hud() + note_();
  if (e.t === 'altar') return h + `<h2 style="margin-top:18px">零因子祭坛</h2><p>祭坛上刻着：“两个非零的东西相乘，也可能得到 $0$。” 献出 10 点体力，它给你一件遗物。</p>`.replace('$0$', tex('0')) + `<div class="row">${btn('altar', '献出 10 点体力', r.hp > 10 ? 'main' : '')}${btn('leave', '绕开它')}</div>`;
  if (e.i >= e.l.length) return h + `<h2 style="margin-top:18px">${e.t === 'tablet' ? '石碑安静下来' : '墙上的字淡去了'}</h2><p>${e.t === 'tablet' ? `判断对了 ${e.n} 句` : `讲清楚了 ${e.n} 张`}，得到 ${e.n * 12} 金币${e.n === 3 ? '，还有一瓶道具' : ''}。</p>${btn('evend', '继续前进', 'main')}`;
  if (e.t === 'tablet') { const t = TABLETS[e.l[e.i]], a = e.a; return h + `<div class="card"><div class="qh"><b>真假石碑 ${e.i + 1}/3</b>${tiles('t' + e.l[e.i])}</div><div class="qq">这句话对吗？</div><div class="flip">${R(t[1])}</div>${a === null ? `<div class="row">${btn('tab', '对', '', 1)}${btn('tab', '不对', '', 0)}</div><p class="small">判断错了不扣血。</p>` : `<div class="fb" role="status"><b class="${a ? 'ok' : 'no'}">${a ? '判断正确。' : '判断错了。'}</b> 这句话是${t[2] ? '对' : '错'}的。${R(t[3])}<div class="row">${btn('evnext', '继续', 'main')}</div></div>`}</div>`; }
  const c = CARDS[cur()].find(x => x.id === e.l[e.i]);
  return h + `<div class="card"><div class="qh"><b>墙上的问题 ${e.i + 1}/3</b>${tiles(c.id)}</div><div class="flip">${R(c.q)}</div>${e.a === null ? `<p class="small">先大声讲出答案，最好用英语，再翻开。</p>${btn('flip', '翻开答案', 'main')}` : `<div class="ans">${R(c.a)}</div><div class="row">${btn('rec', '讲出来了', 'main', 1)}${btn('rec', '没讲清楚', '', 0)}<span class="small">${les(c.les)}</span></div>`}</div>`;
}
function vOver() {
  const r = S.run, bad = [...new Set(r.used)].filter(q => S.m[q] && S.m[q].bad), ls = [...new Set(bad.map(q => HOME[q].les))];
  return stage() + `<h2 style="margin-top:22px;font-size:32px">${r.win ? '走出地牢' : r.quit ? '收工回营' : '倒在第 ' + (r.fi + 1) + ' 层'}</h2><p>答对 ${r.ok} 次，答错 ${r.no} 次，最长连击 ${r.best}，完成 ${r.proofs.length} 个证明。带回 <b>${r.spark}</b> 点灵感。</p>
  <table class="res"><thead><tr><th>章节</th><th>答对率</th><th>题目</th></tr></thead><tbody>${r.fl.filter(c => r.st[c]).map(c => { const [a, b] = r.st[c]; return `<tr><td>${REALM[c].full}</td><td>${Math.round(a / (a + b) * 100)}%</td><td>${a + b}</td></tr>`; }).join('')}</tbody></table>
  ${ls.length ? `<h3 style="margin-top:22px">建议先看这几课</h3><p>这次答错、还没补上的题出自这里。它们下次会优先出现，伤害也更高。</p><ul>${ls.map(l => `<li><a href="${LEARN}#${l}" target="_blank" rel="noopener">${L[l].zh}</a>（${bad.filter(q => HOME[q].les === l).length} 题）</li>`).join('')}</ul>` : ''}
  ${r.proofs.length ? `<h3 style="margin-top:22px">这一局写完的证明</h3><ul>${r.proofs.map(k => `<li>${R(P[k].zh)}</li>`).join('')}</ul>` : ''}<div class="row">${btn('endrun', '回营地', 'main')}</div>`;
}
function vShelf() {
  return `<section class="sec"><h1>证明书架</h1><p>不进地牢也能练：任选一个证明，一步一步破封印，不扣体力。</p></section>${IDS.map(c => `<h2 style="margin-top:22px">${REALM[c].full}</h2><ul class="shelf">${Object.entries(P).filter(([, p]) => p.ch === c).map(([k, p]) => `<li><button class="it" data-a="prac" data-v="${k}"><h3>${R(p.zh)}</h3><p class="small">${p.en}</p><span class="pr">${p.s.length} 步${p.boss ? ' · 首领' : ''} · ${S.sc[k] ? `完成 ${S.sc[k]} 次` : '还没完成'}</span></button></li>`).join('')}</ul>`).join('')}`;
}
const vHelp = () => `<section class="sec"><h1>玩法</h1><p>每一层是一章。沿着地图选房间，最后打首领。体力归零这一局就结束，但灵感会带回营地，换成永久升级。</p>
  <div class="ups"><div class="it"><h3>${IC.fight} 战斗</h3><p>三招里选一招，每招是一道题。计算题伤害高，上次答错的题伤害更高。答错挨打，看提示再试一次。</p></div><div class="it"><h3>${IC.proof} 小证明、${IC.boss} 首领</h3><p>一道封印是一步推理。每破一道，卷轴上多一行正式写法。最后通常要把打散的步骤排回原来的顺序。</p></div><div class="it"><h3>${IC.event} 奇遇</h3><p>真假石碑、墙上的口试题，或者一座祭坛。答错不扣血。</p></div><div class="it"><h3>${IC.rest} 营火、${IC.shop} 商店</h3><p>回复体力，或者变强。</p></div></div>
  <h2 style="margin-top:26px">遗物</h2><ul class="rl">${Object.values(RELIC).map(r => `<li><b>${r[0]}</b>　${r[1]}</li>`).join('')}</ul><h2 style="margin-top:20px">道具</h2><ul class="rl">${Object.values(POT).map(r => `<li><b>${r[0]}</b>　${r[1]}</li>`).join('')}</ul>
  <p>键盘：数字键选选项，回车键继续。填多个答案用逗号隔开，分数写成 1/2。</p><p class="small">题目来自「代数闯关课」，那边改了，这里也会跟着变。证明步骤按那边的证明拆分。进度只存在这个浏览器里。</p>
  <details><summary>清空全部进度</summary><p>会删掉当前这一局、灵感、升级和答题记录，不能恢复。</p><p>${btn('wipe', '确定清空')}</p></details></section>`;

function draw(top) {
  const r = S.run; $('#nMap').hidden = !(r && r.scr !== 'over' && view !== 'run');
  $('#app').innerHTML = view === 'home' ? vHome() : view === 'shelf' ? vShelf() : view === 'help' ? vHelp() : view === 'prac' && prac ? `<section class="sec"><p><button class="link" data-a="shelf">回到书架</button></p></section>` + vDuel()
    : ({map: vMap, fight: vFight, loot: vLoot, relic: vRelic, shop: vShop, rest: vRest, event: vEvent, over: vOver}[r.scr])();
  fx = null;
  if (top) scrollTo(0, 0); else { const f = $('.fb'); if (f && f.getBoundingClientRect().bottom > innerHeight) f.scrollIntoView({block: 'end', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); }
  const a = $('#ans'); if (a && !a.disabled && matchMedia('(hover:hover)').matches) a.focus({preventScroll: true});
}
function go(v) { view = v; msg = ''; if (v !== 'prac') prac = null; save(); draw(true); }

/* ---------- 操作 ---------- */
const nums = s => s.replace(/[，、；;\s]+/g, ',').replace(/[−–－]/g, '-').split(',').filter(Boolean).map(t => { const m = t.replace(/^.*=/, '').match(/^([+-]?\d*\.?\d+)(?:\/(\d+))?$/); return m ? m[1] / (m[2] || 1) : NaN; });
const same = (a, b) => { const s = x => [...x].sort((p, q) => p - q), u = s(a), v = s(b); return u.length === v.length && u.every((x, i) => Math.abs(x - v[i]) < 1e-9); };
const A = {
  home: () => go('home'), shelf: () => go('shelf'), help: () => go('help'), map: () => go('run'), resume: () => go('run'),
  start: () => { if (S.run && S.run.scr !== 'over' && !A.sure) { A.sure = 1; const b = $('[data-a=start]'); b.textContent = '放弃现在这局？再点一次'; return; } A.sure = 0; newRun(IDS.filter(c => S.pick.includes(c))); },
  pick: c => { const y = scrollY; S.pick = S.pick.includes(c) ? (S.pick.length > 1 ? S.pick.filter(x => x !== c) : S.pick) : [...S.pick, c]; save(); draw(); scrollTo(0, y); $(`[data-a=pick][data-v=${c}]`).focus({preventScroll: true}); },
  preset: v => { S.pick = v === 'all' ? [...IDS] : weak3(); save(); draw(); },
  up: k => { const c = UP[k][2][lv(k)]; if (!c || S.spark < c) return; S.spark -= c; S.up[k] = lv(k) + 1; save(); draw(); },
  node: v => enter(...v.split(',').map(Number)), play, next, pot: i => usePot(+i),
  opt: v => { const c = S.run.b.q, ok = +v === qOf(c.id).ans; if (!ok) { c.out.push(+v); (c.tried = c.tried || []).push(+v); } answer(ok); },
  hint: () => { S.run.b.q.hint = 1; save(); draw(); },
  step: v => step(+v), snext: stepNext, shint: () => { D().hint = 1; redraw(); }, order: v => order(+v), pwon: afterProof,
  boon: k => { msg = ''; BOON[k][2](S.run); leave(); }, relic: k => { S.run.relics.push(k); leave(); }, leave,
  buy: i => { const r = S.run, x = r.shop[i]; if (x.sold || r.gold < x.p) return; r.gold -= x.p; x.sold = 1; x.t === 'relic' ? r.relics.push(x.k) : x.t === 'pot' ? r.pots.push(x.k) : r.hp = Math.min(r.max, r.hp + 18); save(); draw(); },
  sleep: () => { const r = S.run; r.hp = Math.min(r.max, r.hp + Math.round(r.max * .4)); leave(); }, train: () => { const r = S.run; r.add.mc += 2; r.add.num += 2; r.hp = Math.min(r.max, r.hp + 8); leave(); },
  altar: () => { const r = S.run; if (r.hp <= 10) return; r.hp -= 10; r.offer = shuf(Object.keys(RELIC).filter(x => !r.relics.includes(x))).slice(0, 1); if (!r.offer.length) { r.gold += 60; return leave(); } r.scr = 'relic'; save(); draw(true); },
  tab: v => { const e = S.run.ev, ok = +v === TABLETS[e.l[e.i]][2]; e.a = ok ? 1 : 0; if (ok) e.n++; sound(ok ? 'yes' : 'no'); save(); draw(); },
  flip: () => { S.run.ev.a = 1; save(); draw(); }, rec: v => { const e = S.run.ev; e.n += +v; e.i++; e.a = null; save(); draw(true); },
  evnext: () => { const e = S.run.ev; e.i++; e.a = null; save(); draw(true); },
  evend: () => { const r = S.run, n = r.ev.n; r.gold += n * 12; if (n === 3) r.pots.push(pickOne(Object.keys(POT))); leave(); },
  quit: () => { if (!A.sq) { A.sq = 1; $('[data-a=quit]').textContent = '真的结束这一局？再点一次'; return; } A.sq = 0; S.run.quit = 1; over(false); },
  endrun: () => { S.run = null; S.pick = weak3(); go('home'); },
  prac: k => { prac = newDuel(k); view = 'prac'; msg = ''; draw(true); },
  wipe: () => { const m = S.mute; S = blank(); S.mute = m; go('home'); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  if (b.dataset.a !== 'start') A.sure = 0; if (b.dataset.a !== 'quit') A.sq = 0;
  if (!['opt', 'step', 'order', 'tab'].includes(b.dataset.a)) sound('tap'); A[b.dataset.a](b.dataset.v);
});
document.addEventListener('submit', e => {
  e.preventDefault(); const c = S.run.b.q, q = qOf(c.id);
  const warn = t => { let w = $('#warn'); if (!w) { w = document.createElement('p'); w.id = 'warn'; w.className = 'small'; w.setAttribute('role', 'status'); e.target.after(w); } w.textContent = t; };
  if (q.type === 'num') { const v = $('#ans').value, n = nums(v); if (!n.length || n.some(Number.isNaN)) return warn('请填数字，例如 1, 2 或 -1/2。'); answer(same(n, q.ans), v); }
  else { const v = $$('.grid input').map(i => i.value.trim().replace(/[−–－]/g, '-') || '0'); if (v.some(x => Number.isNaN(Number(x)))) return warn('每一格都要填数字，空着算 0。'); const ok = v.every((x, i) => Number(x) === q.ans.flat()[i]); answer(ok, v.join('|')); }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-6]$/.test(e.key)) { const b = $$('[data-a=opt],[data-a=step],[data-a=play],[data-a=order],[data-a=boon],[data-a=relic]')[e.key - 1]; if (b) b.click(); }
  if (e.key === 'Enter' && !e.target.closest('button,a,summary')) { const b = $('[data-a=next],[data-a=snext],[data-a=pwon],[data-a=evnext],[data-a=evend],[data-a=flip]'); if (b) { e.preventDefault(); b.click(); } }
});
{ const b = $('#snd'), paint = () => b.setAttribute('aria-pressed', !S.mute); b.onclick = () => { S.mute = !S.mute; save(); paint(); sound('tap'); }; paint(); }

// 预览页更新时，回到刚才的画面（这一局本来就存着）
const boot = d => { if (d && d.v) { view = d.v; prac = d.p || null; } if ((view === 'run' && !S.run) || (view === 'prac' && !prac)) view = 'home'; draw(); };
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({v: view, p: prac}));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
}

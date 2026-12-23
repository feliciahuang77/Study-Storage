/* 互动图。课文里写 <div data-w="名字"></div> 就会出现；WIDGETS[名字](元素, 参数)。
   除法、S-多项式和 Buchberger 都是真的在浏览器里用分数算出来的，不是预先写死的答案。 */
{
const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
const tex = (s, d) => katex.renderToString(s, {displayMode: !!d, throwOnError: false});
const zh = s => `<span class="zhn" lang="zh">${s}</span>`;
const btns = (a, k, name) => `<div class="row">${a.map((t, i) => `<button class="btn ${i === k ? 'main' : ''}" data-${name}="${i}" aria-pressed="${i === k}">${t}</button>`).join('')}</div>`;
// 重画之后把键盘焦点放回原来的控件
const keep = (box, sel) => { const e = sel && $(sel, box); if (e && !e.disabled) e.focus({preventScroll: true}); };

/* ---------- 多项式运算：项 = {e: 指数数组, n: 分子, d: 分母} ---------- */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (n, d = 1) => { const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; return {n: s * n / g, d: s * d / g}; };
const sum = a => a.reduce((x, y) => x + y, 0);
const ORD = {
  lex: (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; },
  grlex: (a, b) => sum(a) - sum(b) || ORD.lex(a, b),
  grevlex: (a, b) => { const s = sum(a) - sum(b); if (s) return s; for (let i = a.length - 1; i >= 0; i--) if (a[i] !== b[i]) return b[i] - a[i]; return 0; }
};
const P = {
  // "x^2*y-1/2*x+3" → 项的列表，vars 决定变量顺序
  parse(s, vars) {
    return P.norm(s.replace(/\s/g, '').replace(/-/g, '+-').split('+').filter(Boolean).map(t => {
      let c = 1, d = 1; const e = vars.map(() => 0);
      if (t[0] === '-') { c = -1; t = t.slice(1); }
      t.split('*').forEach(u => { const m = u.match(/^([a-z])(?:\^(\d+))?$/); if (m) e[vars.indexOf(m[1])] += +(m[2] || 1); else { const [p, q] = u.split('/'); c *= +p; d *= +(q || 1); } });
      return {e, ...fr(c, d)};
    }));
  },
  norm(ts) { const m = new Map(); ts.forEach(t => { const k = t.e.join(), o = m.get(k); m.set(k, o ? {e: t.e, ...fr(o.n * t.d + t.n * o.d, o.d * t.d)} : t); }); return [...m.values()].filter(t => t.n); },
  sort: (p, o) => [...p].sort((a, b) => ORD[o](b.e, a.e)),
  lt: (p, o) => P.sort(p, o)[0],
  add: (p, q) => P.norm([...p, ...q]),
  mul: (p, t) => p.map(u => ({e: u.e.map((x, i) => x + t.e[i]), ...fr(u.n * t.n, u.d * t.d)})),
  neg: t => ({...t, n: -t.n}),
  div: (a, b) => ({e: a.e.map((x, i) => x - b.e[i]), ...fr(a.n * b.d, a.d * b.n)}),
  divides: (b, a) => b.e.every((x, i) => x <= a.e[i]),
  monic: (p, o) => { const l = P.lt(p, o); return P.mul(p, {e: l.e.map(() => 0), ...fr(l.d, l.n)}); },
  tex(p, o, vars) {
    if (!p.length) return '0';
    return P.sort(p, o).map((t, i) => {
      const m = vars.map((v, j) => t.e[j] ? v + (t.e[j] > 1 ? `^{${t.e[j]}}` : '') : '').join(''), a = Math.abs(t.n), c = t.d > 1 ? `\\tfrac{${a}}{${t.d}}` : a === 1 && m ? '' : a;
      return (t.n < 0 ? '-' : i ? '+' : '') + c + m;
    }).join('');
  },
  // 多元除法，log 记下每一步
  rem(f, G, o, log) {
    let p = f, r = [];
    while (p.length) {
      const l = P.lt(p, o), i = G.findIndex(g => P.divides(P.lt(g, o), l));
      if (i >= 0) { const t = P.div(l, P.lt(G[i], o)); log && log.push({p, i, t, r}); p = P.add(p, P.mul(G[i], P.neg(t))); }
      else { log && log.push({p, i, l, r}); r = [...r, l]; p = P.add(p, [P.neg(l)]); }
    }
    return r;
  },
  lcm: (a, b) => a.map((x, i) => Math.max(x, b[i])),
  spoly(f, g, o) { const a = P.lt(f, o), b = P.lt(g, o), L = {e: P.lcm(a.e, b.e), n: 1, d: 1}, u = P.div(L, a), v = P.div(L, b); return {L, u, v, s: P.add(P.mul(f, u), P.mul(g, P.neg(v)))}; }
};
window.POLY = P;

/* ---------- 画图 ---------- */
// f(x,y)=0 的曲线：把平面切成小格，在变号的边上连线
function curve(f, v = 4, n = 100) {
  const h = 2 * v / n, F = []; let d = '';
  for (let i = 0; i <= n; i++) { F.push([]); for (let j = 0; j <= n; j++) F[i].push(f(-v + i * h + 1e-7, -v + j * h + 1.3e-7)); }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = F[i][j], b = F[i + 1][j], c = F[i + 1][j + 1], e = F[i][j + 1], pt = [];
    if (a * b < 0) pt.push([i + a / (a - b), j]); if (b * c < 0) pt.push([i + 1, j + b / (b - c)]);
    if (e * c < 0) pt.push([i + e / (e - c), j + 1]); if (a * e < 0) pt.push([i, j + a / (a - e)]);
    for (let k = 0; k + 1 < pt.length; k += 2) d += pt.slice(k, k + 2).map(([x, y], m) => (m ? 'L' : 'M') + (x * 400 / n).toFixed(1) + ' ' + (400 - y * 400 / n).toFixed(1)).join('');
  }
  return d;
}
const plane = (v, inner, label) => {
  const X = x => 200 + x * 200 / v, Y = y => 200 - y * 200 / v; let g = '';
  for (let i = -v + 1; i < v; i++) if (i) g += `<path d="M${X(i)} 196v8M196 ${Y(i)}h8"/>`;
  return `<svg viewBox="0 0 400 400" role="img" aria-label="${label}"><g stroke="var(--mut)" stroke-width="1.5"><path d="M0 200H400M200 0V400"/>${g}</g><g font-size="15" fill="var(--mut)"><text x="388" y="192">x</text><text x="208" y="14">y</text><text x="${X(1) - 4}" y="221">1</text><text x="184" y="${Y(1) + 5}">1</text></g>${inner(X, Y)}</svg>`;
};
const path = (d, c, w = 4, x = '') => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const dot = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--hit)" stroke="#1b1f2a" stroke-width="2"/>`;
// 指数格点图：每个格子是一个单项式。cls(a,b) 给格子上色
function lattice(n, m, cls, o = {}) {
  const mon = (a, b) => (a ? 'x' + (a > 1 ? `<tspan dy="-6" font-size="11">${a}</tspan>` + (b ? '<tspan dy="6">y</tspan>' : '') : b ? 'y' : '') : b ? 'y' : '1') + (b > 1 ? `<tspan dy="-6" font-size="11">${b}</tspan>` : '');
  let s = '';
  for (let a = 0; a <= n; a++) for (let b = 0; b <= m; b++) {
    const x = 34 + a * 58, y = 14 + (m - b) * 46, c = cls(a, b) || '';
    s += `<g class="cell ${c}" ${o.click ? `data-c="${a},${b}" tabindex="0" role="button" aria-pressed="${/on|gen/.test(c)}" aria-label="x^${a} y^${b}"` : ''}><rect x="${x}" y="${y}" width="54" height="42" rx="6"/><text x="${x + 27}" y="${y + 27}" text-anchor="middle">${mon(a, b)}</text></g>`;
  }
  for (let a = 0; a <= n; a++) s += `<text class="ax" x="${61 + a * 58}" y="${m * 46 + 76}" text-anchor="middle">${a}</text>`;
  for (let b = 0; b <= m; b++) s += `<text class="ax" x="14" y="${40 + (m - b) * 46}" text-anchor="middle">${b}</text>`;
  return `<svg class="lat" viewBox="0 0 ${40 + (n + 1) * 58} ${(m + 1) * 46 + 58}" role="${o.click ? 'group' : 'img'}" aria-label="Exponent grid: exponent of x to the right, exponent of y upwards">${s}<text class="ax" x="${(n + 1) * 29 + 34}" y="${(m + 1) * 46 + 52}" text-anchor="middle">exponent of x</text></svg>`;
}
const cells = (box, fn) => { box.onclick = e => { const c = e.target.closest('[data-c]'); if (c) fn(c.dataset.c); }; box.onkeydown = e => { const c = e.target.closest('[data-c]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fn(c.dataset.c); } }; };
// 一步一步走：list 返回 [html]，上一步 / 下一步
function stepper(box, i, n, draw) {
  const b = $('.go', box); b.innerHTML = `<button class="btn" data-b ${i ? '' : 'disabled'}>上一步</button><button class="btn main" data-f ${i < n - 1 ? '' : 'disabled'}>下一步</button><span class="small">${i + 1} / ${n}</span>`;
  $('[data-b]', b).onclick = () => { draw(i - 1); keep(box, i > 1 ? '[data-b]' : '[data-f]'); }; $('[data-f]', b).onclick = () => { draw(i + 1); keep(box, i < n - 2 ? '[data-f]' : '[data-b]'); };
}

const W = window.WIDGETS = {};

/* ---------- 结式：积木图，公因式和“小倍数能抵消” ---------- */
W.cancel = box => {
  let f = [1, 2], g = [2, 3]; const fac = r => r ? `x${r > 0 ? '-' : '+'}${Math.abs(r)}` : 'x';
  const blk = (r, c, sh) => `<span class="blk ${c} ${sh ? 'sh' : ''}">${tex(fac(r))}</span>`;
  const sel = (n, i, v) => `<select data-${n}="${i}" aria-label="root ${i + 1} of ${n}">${[0, 1, 2, 3, 4].map(k => `<option ${k === v ? 'selected' : ''}>${k}</option>`).join('')}</select>`;
  function draw(foc) {
    // 把 g 里和 f 相同的因式逐个配对
    const gl = [...g], fs = f.map(r => { const k = gl.indexOf(r); if (k < 0) return false; gl.splice(k, 1); return true; }), fl = [...f], gs = g.map(r => { const k = fl.indexOf(r); if (k < 0) return false; fl.splice(k, 1); return true; });
    const any = fs.some(Boolean), A = g.filter((_, i) => !gs[i]), B = f.filter((_, i) => !fs[i]), r = f.reduce((p, a) => p * g.reduce((q, b) => q * (a - b), 1), 1) || 0;
    box.innerHTML = `<div class="row"><span class="cf">roots of ${tex('f')} ${sel('f', 0, f[0])} ${sel('f', 1, f[1])}</span><span class="cg">roots of ${tex('g')} ${sel('g', 0, g[0])} ${sel('g', 1, g[1])}</span></div>
    <div class="blks"><div>${tex('f=')} ${f.map((x, i) => blk(x, 'f', fs[i])).join('')}</div><div>${tex('g=')} ${g.map((x, i) => blk(x, 'g', gs[i])).join('')}</div></div>
    <div class="out ${any ? 'zero' : ''}" role="status">${any ? `<b>They share a block.</b> Give each one only the block it is missing:<div class="blks"><div>${A.length ? A.map(x => blk(x, 'g')).join('') : tex('1')} ${tex('\\cdot f\\;=\\;')} ${B.length ? B.map(x => blk(x, 'f')).join('') : tex('1')} ${tex('\\cdot g')}</div></div>The multipliers are smaller than ${tex('g')} and ${tex('f')}. ${tex('\\mathrm{Res}(f,g)=0')}${zh('有共同的积木。各自只补上缺的那一块，两边就一样了，相减等于 0。补的都比原来小。')}`
      : `<b>No shared block.</b> To make both sides equal, ${tex('f')} needs all of ${tex('g')}, and ${tex('g')} needs all of ${tex('f')}. No small multipliers. ${tex(`\\mathrm{Res}(f,g)=${r}\\neq0`)}${zh('没有共同的积木。要让两边一样，只能整个补上对方，没有更小的办法。')}`}</div>`;
    keep(box, foc);
  }
  box.onchange = e => { const n = 'f' in e.target.dataset ? 'f' : 'g', i = +e.target.dataset[n]; (n === 'f' ? f : g)[i] = +e.target.value; draw(`[data-${n}="${i}"]`); };
  draw();
};

/* ---------- 消元：圆和可以移动的直线，影子落在 y 轴上 ---------- */
W.shadow = box => {
  let c = 3;
  box.innerHTML = `<div class="two"><div class="pic"></div><div><label>Move the line 移动直线 ${tex('x+y=c')}<input type="range" min="-4" max="4" step="0.1" value="3"></label><div class="out" role="status"></div></div></div>`;
  const circ = curve((x, y) => x * x + y * y - 5);
  const draw = () => {
    const D = 10 - c * c, ys = Math.abs(D) < 1e-9 ? [c / 2] : D > 0 ? [(c - Math.sqrt(D)) / 2, (c + Math.sqrt(D)) / 2] : [], f = x => String(+x.toFixed(2)), k = +c.toFixed(1), s = (n, t) => n ? (n > 0 ? '+' : '-') + f(Math.abs(n)) + t : '';
    $('.pic', box).innerHTML = plane(4, (X, Y) => path(circ, 'f') + path(`M${X(c - 4)} ${Y(4)}L${X(c + 4)} ${Y(-4)}`, 'g') + ys.map(y => `<path d="M${X(c - y)} ${Y(y)}H200" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="4 6"/>` + dot(X(c - y), Y(y)) + `<rect x="193" y="${Y(y) - 7}" width="14" height="14" fill="var(--hit)" stroke="#1b1f2a" stroke-width="2"/>`).join(''), 'Circle and line with the shadows of their intersection points on the y-axis');
    const o = $('.out', box); o.className = 'out ' + (ys.length ? 'zero' : '');
    o.innerHTML = `<div>Without ${tex('x')} 消去 x 后：</div>${tex(`2y^2${s(-2 * k, 'y')}${s(k * k - 5, '')}=0`, true)}<div>${ys.length ? `${tex('y=' + ys.map(f).join(',\\ '))} are the squares on the ${tex('y')}-axis${zh('方程的根，就是 y 轴上的方块，也就是交点的影子。')}` : `No real ${tex('y')}: the line misses the circle${zh('没有实数根，直线和圆不相交。')}`}</div>`;
  };
  $('input', box).oninput = e => { c = +e.target.value; draw(); }; draw();
};

/* ---------- 钟表算术：哪些数能做除数 ---------- */
W.clock = box => {
  let n = 5;
  function draw(foc) {
    const N = [...Array(n).keys()], inv = N.map(a => N.find(b => a * b % n === 1 % n && b)), bad = N.filter(a => a && inv[a] === undefined);
    box.innerHTML = `<div class="row">Clock with ${[2, 3, 4, 5, 6, 7].map(k => `<button class="btn ${k === n ? 'main' : ''}" data-n="${k}" aria-pressed="${k === n}">${k}</button>`).join('')} hours</div>
    <div class="scrollx"><table class="tb"><tr><th>${tex('\\times')}</th>${N.map(b => `<th>${b}</th>`).join('')}</tr>${N.map(a => `<tr><th>${a}</th>${N.map(b => `<td class="${a * b % n === 1 ? 'z' : ''}">${a * b % n}</td>`).join('')}</tr>`).join('')}</table></div>
    <div class="out ${bad.length ? '' : 'zero'}" role="status">${bad.length ? `<b>Not a field.</b> The rows ${bad.join(', ')} contain no 1, so you cannot divide by these numbers.${zh(`不是域。第 ${bad.join('、')} 行里没有 1，所以不能除以它们。`)}` : `<b>A field.</b> Every row except 0 contains a 1. ${n > 2 ? `Example: ${tex(`1\\div2=${inv[2]}`)}, because ${tex(`2\\cdot${inv[2]}=${2 * inv[2]}`)}, and ${2 * inv[2]} o'clock is 1.` : ''}${zh('是域。除了 0，每一行都有 1，所以每个非零数都能当除数。')}`}</div>`;
    keep(box, foc);
  }
  box.onclick = e => { const b = e.target.closest('[data-n]'); if (b) { n = +b.dataset.n; draw(`[data-n="${n}"]`); } }; draw();
};

/* ---------- 群、环、域分类 ---------- */
W.sort = box => {
  const N = [['neither', '都不是'], ['group only', '只是群'], ['ring', '环'], ['field', '域']];
  const I = [['whole numbers $\\mathbb{Z}$ with $+$ and $\\cdot$', '整数', 2, 'You can undo $+$. You cannot undo $\\cdot 2$, because $\\tfrac12$ is not in $\\mathbb{Z}$.', '减法没问题，除法会跑出去。'],
    ['turning a square by $0°,90°,180°,270°$', '正方形的四个旋转', 1, 'Only one operation: one turn after another. Every turn can be undone.', '只有“接着转”这一种运算，每次都能转回来。'],
    ['fractions $\\mathbb{Q}$ with $+$ and $\\cdot$', '有理数', 3, 'You can subtract, and divide by everything except $0$.', '加减乘除都行。'],
    ['$0,1,2,3,\\dots$ with $+$', '自然数，只看加法', 0, 'Closed, associative, and $0$ is neutral. But $3+{?}=0$ has no answer here, so $3$ has no inverse. Not a group, so not a ring or a field either.', '封闭、结合律、单位元 0 都有，只差逆元：3 加哪个自然数都得不到 0。环和域的加法必须先是群，所以三个都不是。'],
    ['polynomials $\\mathbb{Q}[x]$ with $+$ and $\\cdot$', '多项式', 2, 'You cannot undo $\\cdot x$, because $1/x$ is not a polynomial.', '和整数一个道理：1/x 不是多项式。'],
    ['the clock with $5$ hours, $\\mathbb{Z}/5\\mathbb{Z}$', '5 小时的钟，也就是模 5', 3, '$5$ is prime: $1,2,3,4$ all have inverses, for example $2\\cdot3=6=1$.', '5 是素数，每个非零数都有逆元。'],
    ['the clock with $6$ hours, $\\mathbb{Z}/6\\mathbb{Z}$', '6 小时的钟，也就是模 6', 2, '$2$ has no inverse: $2\\cdot b$ is always $0$, $2$ or $4$.', '2 乘谁都得不到 1。'],
    ['fractions of polynomials $\\mathbb{Q}(x)$', '多项式的分式', 3, 'The inverse of $f/g$ is $g/f$.', '上下颠倒就是逆元。整数变分数，多项式变分式，都是从环到域。']];
  let i = 0, hit = 0, pick = -1; const RR = s => s.replace(/\$([^$]+)\$/g, (_, m) => tex(m));
  function draw(foc) {
    if (i >= I.length) { box.innerHTML = `<div class="out zero" role="status"><b>${hit} / ${I.length}</b>${zh(hit === I.length ? '全部一次答对。群、环、域你已经分清了。' : '再来一轮，看能不能全对。')}</div><div class="row"><button class="btn main" data-re>Again 再来一轮</button></div>`; keep(box, foc); return; }
    const [t, z, a, w, wz] = I[i], ok = pick === a;
    box.innerHTML = `<p class="small">${i + 1} / ${I.length}</p><div class="big">${RR(t)}${zh(z)}</div><div class="row">${N.map((n, k) => `<button class="btn ${pick >= 0 && k === a ? 'main' : ''}" data-k="${k}" ${pick >= 0 ? 'disabled' : ''}>${n[0]} ${n[1]}</button>`).join('')}</div>${pick >= 0 ? `<div class="out ${ok ? 'zero' : ''}" role="status"><b>${ok ? 'Right.' : `It is: ${N[a][0]}.`}</b> ${RR(w)}${zh(wz)}</div><div class="row"><button class="btn main" data-nx>${i < I.length - 1 ? 'Next 下一个' : 'Result 看结果'}</button></div>` : ''}`;
    keep(box, foc);
  }
  box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { pick = +b.dataset.k; if (pick === I[i][2]) hit++; draw('[data-nx]'); } else if ('nx' in b.dataset) { i++; pick = -1; draw('[data-k],[data-re]'); } else { i = hit = 0; pick = -1; draw('[data-k]'); } };
  draw();
};

/* ---------- 群、环、域的包含关系 ---------- */
W.nest = box => {
  const RR = s => s.replace(/\$([^$]+)\$/g, (_, m) => tex(m)), D = {
    g: ['Group', '群', 'turning <b>and</b> flipping a square', 'One operation, and it can be undone. But the order matters: “turn, then flip” is not “flip, then turn”. So it is not abelian.', '正方形的旋转加翻面。先转再翻，和先翻再转，结果不同，所以进不了里面的框。'],
    a: ['Abelian group', '阿贝尔群', 'only turning a square; $\\mathbb{Z}$ with $+$', 'The order does not matter: $a+b=b+a$.', '只旋转不翻面，或者整数只看加法。换顺序结果一样。'],
    r: ['Ring', '环', '$2\\times2$ matrices', 'You can add, subtract and multiply. But $AB\\neq BA$ in general, so the ring is not commutative.', '矩阵能加减乘，但乘法换顺序结果会变，所以不是交换环。'],
    c: ['Commutative ring', '交换环', '$\\mathbb{Z}$ and $k[x_1,\\dots,x_n]$', 'Now $ab=ba$. But you cannot always divide: $1\\div2$ is not in $\\mathbb{Z}$, and $1\\div x$ is not a polynomial.', '整数和多项式都住在这里，我们整门课也在这里。除法不一定能做，所以不是域。'],
    f: ['Field', '域', '$\\mathbb{Q},\\ \\mathbb{R},\\ \\mathbb{C}$', 'You can also divide by everything except $0$.', '最里面一层：能力最多，成员最少。']};
  let k = 'c';
  const b = (x, inner = '') => `<div class="nb ${k === x ? 'on' : ''}"><button data-k="${x}" aria-pressed="${k === x}"><b>${D[x][0]} ${D[x][1]}</b><span>${RR(D[x][2])}</span></button>${inner}</div>`;
  function draw(foc) {
    box.innerHTML = `<div class="two nest"><div><h4>One operation 一种运算</h4>${b('g', b('a'))}</div><div><h4>Two operations 两种运算</h4>${b('r', b('c', b('f')))}</div></div>
    <p class="link">Forget the multiplication of a ring, and an <b>abelian group</b> is left.${zh('从两种运算到一种运算：环忘掉乘法，剩下的加法就是一个阿贝尔群。')}</p>
    <div class="out" role="status"><b>${D[k][0]} ${D[k][1]}:</b> ${RR(D[k][3])}${zh(D[k][4])}</div>`;
    keep(box, foc);
  }
  box.onclick = e => { const x = e.target.closest('[data-k]'); if (x) { k = x.dataset.k; draw(`[data-k="${k}"]`); } }; draw();
};

/* ---------- 归纳法：正方形外面包一层 ---------- */
W.layers = box => {
  const M = 7, c = 40;
  function draw(i = 0) {
    const n = i + 1; let g = '';
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const l = Math.max(a, b); g += `<rect class="${l === i ? 'nw' : l % 2 ? 'odd' : ''}" x="${a * c + 2}" y="${(M - 1 - b) * c + 2}" width="${c - 4}" height="${c - 4}" rx="6"/>`; }
    const odd = [...Array(n)].map((_, k) => 2 * k + 1).join('+');
    box.innerHTML = `<div class="two"><div class="pic lay"><svg viewBox="0 0 ${M * c} ${M * c}" role="img" aria-label="A square of side ${n}, the outer layer has ${2 * n - 1} cells">${g}</svg></div>
    <div class="out" role="status"><p>${tex(`${odd}=${n * n}=${n}^2`)}</p>${i ? `<div>Old square ${tex(`${i}^2=${i * i}`)}, new layer ${tex(`2\\cdot${i}+1=${2 * i + 1}`)}.${zh(`旧正方形 ${i * i} 格，外面这一层：上边 ${i} 格，右边 ${i} 格，再加一个角，共 ${2 * i + 1} 格。`)}</div><p>${tex(`${i}^2+(2\\cdot${i}+1)=${n}^2`)}</p>` : `<div>Base case: one cell.${zh('归纳起点：只有一格。')}</div>`}${i === M - 1 ? `<div><b>It never stops:</b> ${tex('n^2+(2n+1)=(n+1)^2')}${zh('不管边长是几，都能再包一层，这就是归纳步骤。')}</div>` : ''}</div></div><div class="row go"></div>`;
    stepper(box, i, M, draw);
  }
  draw();
};

/* ---------- 搭多项式 ---------- */
W.build = box => {
  let S = new Set(['2,1', '0,1', '0,0']);
  function draw(foc) {
    const p = [...S].map(k => ({e: k.split(',').map(Number), n: 1, d: 1})), d = Math.max(...p.map(t => sum(t.e)));
    box.innerHTML = `<div class="two"><div>${lattice(4, 4, (a, b) => S.has(a + ',' + b) ? 'on' : '', {click: 1})}</div><div class="out" role="status"><p>${tex('f=' + P.tex(p, 'grlex', ['x', 'y']))}</p><div>${p.length ? `Terms: ${p.length}. Total degree: ${d}.${zh(`${p.length} 项，总次数 ${d}：每个单项式把两个指数加起来，取最大的。`)}` : `The zero polynomial. Its degree is ${tex('-\\infty')}.${zh('零多项式，次数规定为负无穷。')}`}</div></div></div>`;
    keep(box, foc);
  }
  cells(box, k => { S.has(k) ? S.delete(k) : S.add(k); draw(`[data-c="${k}"]`); }); draw();
};

/* ---------- 理想：不管怎么组合，曲线都穿过公共点 ---------- */
W.combo = box => {
  const H = [['1', () => 1], ['y', (x, y) => y], ['x', x => x], ['x-y', (x, y) => x - y], ['0', () => 0], ['-2', () => -2]], V = ['x', 'y']; let a = 1, b = 0;
  const F = [P.parse('x-1', V), P.parse('y-2', V)], mul = (p, q) => q.reduce((s, t) => P.add(s, P.mul(p, t)), []);
  function draw(foc) {
    const p = P.add(mul(F[0], H[a][0] === '0' ? [] : P.parse(H[a][0], V)), mul(F[1], H[b][0] === '0' ? [] : P.parse(H[b][0], V))), w = (s, f) => /^.-./.test(s) || s[0] === '-' ? `(${s})(${f})` : s === '1' ? `(${f})` : `${s}\\,(${f})`;
    const opt = (n, k) => `<select data-h="${n}">${H.map((h, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>${h[0]}</option>`).join('')}</select>`;
    box.innerHTML = `<div class="two"><div class="pic">${plane(4, (X, Y) => path(`M${X(1)} 0V400`, 'mut', 2, 'stroke-dasharray="6 6"') + path(`M0 ${Y(2)}H400`, 'mut', 2, 'stroke-dasharray="6 6"') + (p.length ? path(curve((x, y) => H[a][1](x, y) * (x - 1) + H[b][1](x, y) * (y - 2)), 'f') : '') + dot(X(1), Y(2)), 'The curve of the combination always passes through the point (1,2)')}</div>
    <div><div class="row"><label>${tex('h_1=')} ${opt(0, a)}</label><label>${tex('h_2=')} ${opt(1, b)}</label></div><div class="out" role="status">${tex(w(H[a][0], 'x-1') + '+' + w(H[b][0], 'y-2'), true)}${tex('=' + P.tex(p, 'grlex', V), true)}<div>At ${tex('(1,2)')} this is ${tex('0')}. Always.${zh('随便换 h₁ 和 h₂，蓝线变来变去，但总穿过黄点 (1,2)。')}</div></div></div></div>`;
    keep(box, foc);
  }
  box.onchange = e => { if (e.target.dataset.h === '0') a = +e.target.value; else b = +e.target.value; draw(`[data-h="${e.target.dataset.h}"]`); }; draw();
};

/* ---------- 辗转相除 ---------- */
W.euclid = box => {
  const E = [['x^3-1', 'x^2-1'], ['x^4-1', 'x^3+x^2-x-1'], ['x^2+1', 'x-1']], V = ['x'], t = p => P.tex(p, 'lex', V); let k = 0;
  function draw(i = 0) {
    let f = P.parse(E[k][0], V), g = P.parse(E[k][1], V); const rows = [];
    while (g.length) { const log = [], r = P.rem(f, [g], 'lex', log), q = P.norm(log.filter(s => s.i === 0).map(s => s.t)); rows.push([f, q, g, r]); f = g; g = r; }
    const n = rows.length + 1, last = i === n - 1, G = P.monic(f, 'lex');
    box.innerHTML = `${btns(E.map(e => tex(e[0] + ',\\ ' + e[1])), k, 'e')}<div class="scrollx"><table class="eu">${rows.slice(0, i + 1).map(([f, q, g, r]) => `<tr><td>${tex(t(f))}</td><td>${tex('=')}</td><td>${tex(`(${t(q)})`)}</td><td>${tex('\\cdot')}</td><td class="cg">${tex(`(${t(g)})`)}</td><td>${tex('+')}</td><td class="${r.length ? 'cf' : 'z'}">${tex(t(r))}</td></tr>`).join('')}</table></div>
    <p role="status">${last ? `The last non-zero remainder is ${tex(t(f))}. ${sum(G[0].e) ? `So ${tex(`\\gcd=${t(G)}`)}.${zh('最后一个不是 0 的余数就是最大公因式，首项系数化成 1。')}` : `It is a constant, so ${tex('\\gcd=1')}: the two are coprime.${zh('最后只剩常数，说明没有公因式，两者互素。')}`}` : `Old divisor becomes the new dividend, remainder becomes the new divisor.${zh('左右换班：除数（红）变成下一行的被除数，余数（蓝）变成下一行的除数。')}`}</p><div class="row go"></div>`;
    stepper(box, i, n, draw); $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); });
  }
  draw();
};

/* ---------- 簇：两条曲线，交与并 ---------- */
W.curves = box => {
  const E = [['x^2+y^2-4', (x, y) => x * x + y * y - 4], ['y-x^2+2', (x, y) => y - x * x + 2], ['x-y', (x, y) => x - y], ['xy-1', (x, y) => x * y - 1], ['xy', (x, y) => x * y], ['x^2+y^2+1', (x, y) => x * x + y * y + 1]]; let a = 0, b = 2, m = 0;
  // 交点：从格点出发做 Newton 迭代，去重
  const meet = (f, g) => { const out = []; for (let i = -4; i <= 4; i += .5) for (let j = -4; j <= 4; j += .5) { let x = i + .13, y = j + .07; for (let k = 0; k < 40; k++) { const h = 1e-6, F = f(x, y), G = g(x, y), fx = (f(x + h, y) - F) / h, fy = (f(x, y + h) - F) / h, gx = (g(x + h, y) - G) / h, gy = (g(x, y + h) - G) / h, D = fx * gy - fy * gx; if (Math.abs(D) < 1e-9) break; x -= (F * gy - G * fy) / D; y -= (G * fx - F * gx) / D; } if (Math.abs(f(x, y)) + Math.abs(g(x, y)) < 1e-7 && Math.abs(x) < 4 && Math.abs(y) < 4 && !out.some(p => Math.hypot(p[0] - x, p[1] - y) < 1e-2)) out.push([x, y]); } return out; };
  function draw(foc) {
    const f = E[a], g = E[b], pts = a === b ? [] : meet(f[1], g[1]), opt = (n, k) => `<select data-v="${n}">${E.map((e, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>${e[0].replace(/\^2/g, '²')}</option>`).join('')}</select>`;
    box.innerHTML = `<div class="row"><label class="cf">${tex('f=')} ${opt('a', a)}</label><label class="cg">${tex('g=')} ${opt('b', b)}</label></div>${btns(['both equations 同时成立', 'at least one 至少一个成立'], m, 'm')}
    <div class="two"><div class="pic">${plane(4, (X, Y) => path(curve(f[1]), 'f', m ? 5 : 2.5, m ? '' : 'opacity=".55"') + path(curve(g[1]), m ? 'f' : 'g', m ? 5 : 2.5, m ? '' : 'opacity=".55"') + (m ? '' : a === b ? path(curve(f[1]), 'hit', 7) : pts.map(p => dot(X(p[0]), Y(p[1]))).join('')), 'The curves of f and g')}</div>
    <div class="out" role="status">${m ? `${tex('V(f)\\cup V(g)=V(f\\cdot g)')}<div>Everything blue. One product is enough.${zh('蓝色的全部。f·g = 0 就表示“f = 0 或者 g = 0”。')}</div>` : `${tex('V(f,g)=V(f)\\cap V(g)')}<div>${a === b ? `The same equation twice changes nothing.${zh('同一个方程写两遍，什么也没变。')}` : pts.length ? `${pts.length} real point${pts.length > 1 ? 's' : ''}: ${tex(pts.sort((p, q) => p[0] - q[0]).map(p => `(${+p[0].toFixed(2) || 0},${+p[1].toFixed(2) || 0})`).join('\\ '))}${zh('黄点：两个方程都满足的点。')}` : `No real point: ${tex('V(f,g)=\\emptyset')} over ${tex('\\mathbb{R}')}${zh('实数范围内没有点同时满足，这个簇是空集。')}`}</div>`}</div></div>`;
    keep(box, foc);
  }
  box.onchange = e => { const v = e.target.dataset.v; if (v === 'a') a = +e.target.value; else b = +e.target.value; draw(`[data-v="${v}"]`); }; box.onclick = e => { const t = e.target.closest('[data-m]'); if (t) { m = +t.dataset.m; draw(`[data-m="${m}"]`); } }; draw();
};

/* ---------- 圆的有理参数化 ---------- */
W.slope = box => {
  box.innerHTML = `<div class="two"><div class="pic"></div><div><label>slope 斜率 ${tex('t')}<input type="range" min="-5" max="5" step="0.25" value="0.5"></label><div class="out" role="status"></div></div></div>`;
  const c = curve((x, y) => x * x + y * y - 1, 2);
  const draw = t => {
    const n = Math.round(t * 4), D = 16 + n * n, q = (a, b) => { const f = fr(a, b); return f.d === 1 ? '' + f.n : `${f.n < 0 ? '-' : ''}\\tfrac{${Math.abs(f.n)}}{${f.d}}`; }, x = (1 - t * t) / (1 + t * t), y = 2 * t / (1 + t * t);
    $('.pic', box).innerHTML = plane(2, (X, Y) => path(c, 'f') + path(`M${X(-2)} ${Y(-t)}L${X(2)} ${Y(3 * t)}`, 'g', 3) + `<circle cx="${X(-1)}" cy="${Y(0)}" r="7" fill="var(--bg)" stroke="var(--g)" stroke-width="3"/>` + dot(X(x), Y(y)), 'A line through (-1,0) meets the unit circle in one more point');
    $('.out', box).innerHTML = `${tex(`t=${q(n, 4)}`)}${tex(`(x,y)=\\left(${q(16 - n * n, D)},\\ ${q(8 * n, D)}\\right)`, true)}<div>One slope, one point.${zh('每个斜率对应圆上一个点（黄点）。白圈 (−1,0) 永远到不了，那需要竖直的线。')}</div>`;
  };
  $('input', box).oninput = e => draw(+e.target.value); draw(.5);
};

/* ---------- 过已知点的直线：圆、双曲线、打圈的三次曲线 ---------- */
W.known = box => {
  // 每项：名称、方程、画图范围、曲线、已知点、第二个交点（分子分母，t = n/4）、直线
  const C = [
    ['loop 打圈', 'y^2=x^2-x^3', 4, (x, y) => y * y - x * x + x * x * x, [0, 0], n => [[16 - n * n, 16], [n * (16 - n * n), 64]], 'y=t\\,x'],
    ['hyperbola 双曲线', 'x^2-y^2=1', 4, (x, y) => x * x - y * y - 1, [-1, 0], n => [[16 + n * n, 16 - n * n], [8 * n, 16 - n * n]], 'y=t\\,(x+1)'],
    ['circle 圆', 'x^2+y^2=1', 2, (x, y) => x * x + y * y - 1, [-1, 0], n => [[16 - n * n, 16 + n * n], [8 * n, 16 + n * n]], 'y=t\\,(x+1)']];
  const q = ([a, b]) => { const f = fr(a, b); return f.d === 1 ? '' + f.n : `${f.n < 0 ? '-' : ''}\\tfrac{${Math.abs(f.n)}}{${f.d}}`; };
  let k = 0, t = .5;
  box.innerHTML = `<div class="ch"></div><div class="two"><div class="pic"></div><div><label>slope 斜率 ${tex('t')}<input type="range" min="-2" max="2" step="0.25" value="0.5"></label><div class="out" role="status"></div></div></div>`;
  const draw = foc => {
    const [, eq, v, f, p, pt, line] = C[k], n = Math.round(t * 4), none = k === 1 && Math.abs(n) === 4, P = none ? null : pt(n), x = P && P[0][0] / P[0][1], y = P && P[1][0] / P[1][1], off = P && Math.max(Math.abs(x), Math.abs(y)) > v;
    $('.ch', box).innerHTML = btns(C.map(c => c[0]), k, 'e');
    $('.pic', box).innerHTML = plane(v, (X, Y) => path(curve(f, v), 'f') + path(`M${X(-v)} ${Y(p[1] + t * (-v - p[0]))}L${X(v)} ${Y(p[1] + t * (v - p[0]))}`, 'g', 3) + `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="var(--bg)" stroke="var(--g)" stroke-width="3"/>` + (P && !off ? dot(X(x), Y(y)) : ''), 'A line through a known point of the curve and its other intersection point');
    const note = none ? ['No second point: the line is parallel to an asymptote.', '没有第二个交点：直线和渐近线平行。'] : off ? ['The second point is outside the picture.', '第二个交点在图的外面。'] : k === 0 && Math.abs(n) === 4 ? ['The second point is the known point itself.', '第二个交点就是原点自己，曲线在这里又回到原点。'] : ['White: the known point. Yellow: the new point.', '白圈是已知点，黄点是新的点。'];
    $('.out', box).innerHTML = `<p>${tex(eq)}</p><p>${tex(`${line},\\ \\ t=${q([n, 4])}`)}</p>${P ? tex(`(x,y)=\\left(${q(P[0])},\\ ${q(P[1])}\\right)`, true) : ''}<div>${note[0]}${zh(note[1])}</div>`;
    keep(box, foc);
  };
  box.oninput = e => { t = +e.target.value; draw(); };
  box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { k = +b.dataset.e; draw(`[data-e="${k}"]`); } }; draw();
};

/* ---------- 单项式序：两个单项式比大小 ---------- */
W.duel = box => {
  const V = ['x', 'y', 'z']; let m = [[2, 1, 2], [1, 3, 1]]; const T = e => P.tex([{e, n: 1, d: 1}], 'lex', V);
  function draw(foc) {
    const [a, b] = m, sa = sum(a), sb = sum(b), i = a.findIndex((x, k) => x !== b[k]), j = 2 - [...a].reverse().findIndex((x, k) => x !== b[2 - k]), eq = i < 0, sg = o => { const c = ORD[o](a, b); return c > 0 ? '\\succ' : c < 0 ? '\\prec' : '='; };
    const deg = `total degree ${sa} and ${sb}`, why = eq ? ['the same monomial', 'the same monomial', 'the same monomial'] : [`first difference: ${tex(V[i])} has ${a[i]} and ${b[i]}. The larger wins.${zh(`从左往右，第一个不同的是 ${V[i]}，指数大的赢`)}`, sa !== sb ? `${deg}. The larger wins.${zh('总次数大的直接赢')}` : `${deg}: a tie. Then as in lex.${zh('总次数打平，再按 lex 比')}`, sa !== sb ? `${deg}. The larger wins.${zh('总次数大的直接赢')}` : `${deg}: a tie. Last difference: ${tex(V[j])} has ${a[j]} and ${b[j]}. The <b>smaller</b> wins.${zh(`打平后从右往左看，${V[j]} 的指数小的赢`)}`];
    box.innerHTML = `<div class="duel">${m.map((e, r) => `<div><div class="big ${r ? 'cg' : 'cf'}">${tex(T(e))}</div>${V.map((v, k) => `<label>${tex(v)} <select data-m="${r}${k}">${[0, 1, 2, 3, 4, 5].map(n => `<option ${n === e[k] ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}</div>`).join('')}</div>
    <table class="tl" role="status"><tr><th>order 序</th><th>result 结果</th><th>why 理由</th></tr>${['lex', 'grlex', 'grevlex'].map((o, k) => `<tr><td><b>${o}</b></td><td class="nw">${tex(`${T(a)}${sg(o)}${T(b)}`)}</td><td>${why[k]}</td></tr>`).join('')}</table>`;
    keep(box, foc);
  }
  box.onchange = e => { const k = e.target.dataset.m; m[+k[0]][+k[1]] = +e.target.value; draw(`[data-m="${k}"]`); }; draw();
};

/* ---------- 多元除法，一步一步 ---------- */
W.divide = box => {
  const V = ['x', 'y'], E = [['x*y^2-x', ['x*y-1', 'y^2-1']], ['x^2*y+x*y^2+y^2', ['x*y-1', 'y^2-1']], ['x^3+y^2', ['x^2-y', 'y-1']]]; let k = 0, sw = 0, o = 'lex';
  function draw(i = 0) {
    const G = E[k][1].map(s => P.parse(s, V)); if (sw) G.reverse(); const t = p => P.tex(p, o, V), log = [], r = P.rem(P.parse(E[k][0], V), G, o, log), n = log.length + 1, last = i === n - 1, s = log[i], lt = p => t([P.lt(p, o)]);
    box.innerHTML = `${btns(E.map(e => tex(t(P.parse(e[0], V)))), k, 'e')}<div class="row"><label>order 序 <select data-o>${['lex', 'grlex'].map(x => `<option ${x === o ? 'selected' : ''}>${x}</option>`).join('')}</select></label><button class="btn" data-sw>Swap the divisors 交换除式顺序</button></div>
    <p>${G.map((g, j) => `<span class="${j ? 'cg' : 'cf'}">${tex(`f_${j + 1}=${t(g)}`)}</span>`).join('， ')}</p>
    <div class="scrollx"><table class="tl"><tr><th>still to divide 还没除的 ${tex('p')}</th><th>step 这一步</th><th>remainder 余数 ${tex('r')}</th></tr>
    ${log.slice(0, i + 1).map((s, j) => `<tr class="${j === i ? 'now' : ''}"><td class="nw">${tex(t(s.p))}</td><td>${s.i >= 0 ? `subtract 减去 ${tex(`${t([s.t])}\\cdot f_${s.i + 1}`)}` : `${tex(t([s.l]))} to the remainder 放进余数`}</td><td class="nw">${tex(t(s.i >= 0 ? s.r : [...s.r, s.l]))}</td></tr>`).join('')}${last ? `<tr class="now"><td>${tex('0')}</td><td>done 完成</td><td class="z nw">${tex(t(r))}</td></tr>` : ''}</table></div>
    <p role="status">${last ? (r.length ? `Remainder ${tex(t(r))}. No term of it is divisible by ${tex(G.map(lt).join('\\text{ or }'))}.${zh('余数里的每一项，都不能再被任何一个首项整除。')}` : `Remainder ${tex('0')}: the polynomial lies in ${tex('\\langle f_1,f_2\\rangle')}.${zh('余数是 0，说明它在这两个多项式生成的理想里。')}`) : `Leading term of ${tex('p')}: ${tex(lt(s.p))}. ${s.i >= 0 ? `${tex(lt(G[s.i]))} divides it. Subtract.${zh(`首项能被 f${s.i + 1} 的首项整除，就减掉一个倍数。`)}` : `No leading term divides it. Move it to the remainder.${zh('谁的首项都除不动它，就把它挪进余数，继续。')}`}`}</p><div class="row go"></div>`;
    stepper(box, i, n, draw);
    $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); }); $('[data-sw]', box).onclick = () => { sw ^= 1; draw(i ? 99 : 0); keep(box, '[data-sw]'); }; $('[data-o]', box).onchange = e => { o = e.target.value; draw(); keep(box, '[data-o]'); };
  }
  const d0 = draw; draw = i => { if (i === 99) { const l = [], G = E[k][1].map(s => P.parse(s, V)); if (sw) G.reverse(); P.rem(P.parse(E[k][0], V), G, o, l); i = l.length; } d0(i); };
  draw(0);
};

/* ---------- 楼梯：单项式理想 ---------- */
const corners = pts => pts.filter(p => !pts.some(q => q !== p && q[0] <= p[0] && q[1] <= p[1] && (q[0] < p[0] || q[1] < p[1])));
W.stairs = box => {
  let S = [[3, 0], [1, 2]];
  function draw(foc) {
    const c = corners(S), inn = (a, b) => S.some(p => p[0] <= a && p[1] <= b), t = p => P.tex([{e: p, n: 1, d: 1}], 'lex', ['x', 'y']), by = (p, q) => q[0] - p[0], list = a => a.map(p => tex(t(p))).join(', '), extra = S.filter(p => !c.includes(p)), fin = c.some(p => !p[1]) && c.some(p => !p[0]);
    let left = 0; if (fin) for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) left += !inn(a, b);
    box.innerHTML = `<div class="two"><div>${lattice(5, 5, (a, b) => c.some(p => p[0] === a && p[1] === b) ? 'gen' : S.some(p => p[0] === a && p[1] === b) ? 'on in' : inn(a, b) ? 'in' : '', {click: 1})}</div>
    <div class="out" role="status">${S.length ? `<p>${tex('I=\\langle')}${list([...S].sort(by))}${tex('\\rangle')}</p><div>Corners you really need: ${list([...c].sort(by))}${extra.length ? `. Not needed: ${list(extra)}` : ''}.${zh('深黄是拐角，浅黄是被盖住的单项式（都在理想里）。落在楼梯里面的生成元是多余的。')}</div><div>${fin ? `${left} monomials stay outside.${zh(`外面只剩 ${left} 个单项式。`)}` : `Infinitely many monomials stay outside.${zh('外面还有无穷多个：要在两条边上都有拐角，才会只剩有限个。')}`}</div>` : `Click a cell to add a generator.${zh('点格子，加一个生成元。')}`}</div></div><div class="row"><button class="btn" data-clr>Clear 清空</button></div>`;
    $('[data-clr]', box).onclick = () => { S = []; draw('[data-clr]'); }; keep(box, foc);
  }
  cells(box, k => { const p = k.split(',').map(Number), i = S.findIndex(q => q.join() === k); i < 0 ? S.push(p) : S.splice(i, 1); draw(`[data-c="${k}"]`); }); draw();
};

/* ---------- Gröbner 基：好的生成元和坏的生成元 ---------- */
W.goodbad = box => {
  const V = ['x', 'y'], o = 'grlex', G = [['x^2+y', 'x^2'], ['x^2', 'y']].map(g => g.map(s => P.parse(s, V))), F = ['y', 'x*y+y^2', 'x^3+y', 'x+y'].map(s => P.parse(s, V)); let k = 0, t = p => P.tex(p, o, V);
  function draw(foc) {
    const r = G.map(g => P.rem(F[k], g, o)), inI = !r[1].length;
    box.innerHTML = `<p>Test a polynomial 选一个来测试：</p>${btns(F.map(f => tex(t(f))), k, 'e')}<div class="two">${G.map((g, j) => { const c = g.map(p => P.lt(p, o).e); return `<div><h4>${j ? 'Good generators 好的生成元' : 'First generators 原来的生成元'}</h4><p>${tex(`\\{${g.map(t).join(',\\ ')}\\}`)}</p>${lattice(3, 3, (a, b) => c.some(p => p[0] === a && p[1] === b) ? 'gen' : c.some(p => p[0] <= a && p[1] <= b) ? 'in' : '')}<div class="out ${r[j].length ? '' : 'zero'}">remainder 余数 ${tex(t(r[j]))}</div></div>`; }).join('')}</div>
    <p role="status">${inI ? `${tex(t(F[k]))} <b>is</b> in the ideal. ${r[0].length ? `The good generators see it, the first ones do not.${zh('它其实在理想里。好的生成元余数是 0，原来的却给出非零余数，漏判了。')}` : `Both see it.${zh('在理想里，这次两组都判断对了。')}`}` : `${tex(t(F[k]))} is <b>not</b> in the ideal. With good generators a non-zero remainder is a proof.${zh('不在理想里。用好的生成元，余数不为 0 就是证明。')}`}</p>`;
    keep(box, foc);
  }
  box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { k = +b.dataset.e; draw(`[data-e="${k}"]`); } }; draw();
};

/* ---------- S-多项式 ---------- */
W.spoly = box => {
  const V = ['x', 'y'], o = 'grlex', E = [['x^2+y', 'x*y+1'], ['x^3-2*x*y', 'x^2*y-2*y^2+x'], ['2*x^2+1', '3*y^2-x']]; let k = 0;
  function draw(i = 0) {
    const [f, g] = E[k].map(s => P.parse(s, V)), t = p => P.tex(p, o, V), a = P.lt(f, o), b = P.lt(g, o), {L, u, v, s} = P.spoly(f, g, o), T = x => t([x]), one = x => ({...x, n: 1, d: 1});
    const st = [`Leading terms: <span class="cf">${tex(T(a))}</span> and <span class="cg">${tex(T(b))}</span>.${zh('先圈出两个首项。')}`, `Smallest monomial that both divide: ${tex(T(L))}. In the grid: go right and up until you are above both.${zh('找最小公倍数：每个变量取较大的指数。在格子里就是同时在两者右上方的第一个格子。')}`, `Multiply so that both leading terms become ${tex(T(L))}:${tex(`${T(u)}\\cdot f=${t(P.mul(f, u))}`, true)}${tex(`${T(v)}\\cdot g=${t(P.mul(g, v))}`, true)}${zh('各乘一个因子，让两个首项变得一模一样。')}`, `Subtract. The leading terms cancel:${tex(`S(f,g)=${t(s)}`, true)}${zh('相减，首项抵消，藏在下面的东西就露出来了。')}`];
    const at = (x, p, q) => x.e[0] === p && x.e[1] === q;
    box.innerHTML = `${btns(E.map((_, n) => 'Pair ' + (n + 1)), k, 'e')}<p><span class="cf">${tex('f=' + t(f))}</span>， <span class="cg">${tex('g=' + t(g))}</span> <span class="small">(grlex)</span></p><div class="two"><div>${lattice(3, 3, (p, q) => i && at(L, p, q) ? 'gen' : at(a, p, q) ? 'cF' : at(b, p, q) ? 'cG' : i > 2 && s.some(x => at(x, p, q)) ? 'in' : '')}</div><div class="out" role="status">${st[i]}</div></div><div class="row go"></div>`;
    stepper(box, i, 4, draw); $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); });
  }
  draw();
};

/* ---------- Buchberger 算法 ---------- */
function buchberger(F, o) {                           // 返回每一步的记录
  let G = [...F], done = new Set(), log = [{t: 'start', G}];
  for (;;) {
    const R = []; let zero = 0;
    for (let j = 0; j < G.length; j++) for (let i = 0; i < j; i++) { if (done.has(i + ',' + j)) continue; done.add(i + ',' + j); const s = P.spoly(G[i], G[j], o).s, r = P.rem(s, G, o); if (r.length) { R.push(r); log.push({t: 'new', i, j, s, r, G: [...G, ...R]}); } else zero++; }
    if (!R.length) { log.push({t: 'stop', zero, G}); break; } G = [...G, ...R];
  }
  let M = G.map(g => P.monic(g, o)); M = M.filter((g, i) => !M.some((h, j) => j !== i && P.divides(P.lt(h, o), P.lt(g, o)) && (P.lt(h, o).e.join() !== P.lt(g, o).e.join() || j < i))); log.push({t: 'min', G: M});
  const red = M.map((g, i) => P.rem(g, M.filter((_, j) => j !== i), o)); log.push({t: 'red', G: red}); return log;
}
window.POLY.buchberger = buchberger;
W.buch = (box, d) => {
  const V = ['x', 'y'], E = [['lecture 课堂例子', ['x^3-2*x*y', 'x^2*y-2*y^2+x'], 'grlex'], ['circle, line 圆和直线', ['x^2+y^2-5', 'x+y-3'], 'lex'], ['linear 线性', ['x+2*y-4', 'x-y-1'], 'lex']]; let k = +(d && d.k || 0);
  function draw(i = 0) {
    const o = E[k][2], L = buchberger(E[k][1].map(s => P.parse(s, V)), o), s = L[i], t = p => P.tex(p, o, V), was = i ? L[i - 1].G.length : 0, c = s.G.map(p => P.lt(p, o).e), g = n => `g_{${n + 1}}`;
    const say = {start: () => `Start with the given polynomials. Look only at the leading terms: they cover the yellow cells.${zh('从给定的多项式开始。只看首项，它们盖住黄色的格子。')}`,
      new: () => `${tex(`S(${g(s.i)},${g(s.j)})=${t(s.s)}`, true)}Remainder ${tex(t(s.r))}. Not ${tex('0')}, so it is new: add it as ${tex(g(s.G.length - 1))}. The staircase grows.${zh('余数不是 0，说明首项里漏了东西。把它加进来，楼梯变大。')}`,
      stop: () => `All ${s.zero ? s.zero + ' ' : ''}remaining pairs have remainder ${tex('0')}. By the S-pair criterion this is a Gröbner basis. Stop.${zh('剩下的每一对余数都是 0。按 S-对判别法，已经是 Gröbner 基，停。')}`,
      min: () => `Clean up 1: make the leading coefficients ${tex('1')} and drop every polynomial whose leading term is covered by another one. The staircase does not change.${zh('整理第一步：首项系数化成 1，扔掉首项被别人盖住的。楼梯不变，所以还是 Gröbner 基。这叫极小基。')}`,
      red: () => `Clean up 2: replace each one by its remainder modulo the others. This is <b>the</b> reduced Gröbner basis. It is unique.${zh('整理第二步：每个都除以其他的，取余数。得到约化 Gröbner 基，只有唯一一组。')}`}[s.t]();
    box.innerHTML = `${btns(E.map(e => e[0]), k, 'e')}<div class="two"><div><ol class="gl">${s.G.map((p, n) => `<li class="${s.t === 'new' && n >= was ? 'nw1' : ''}">${tex(`${g(n)}=${t(p)}`)}</li>`).join('')}</ol>${lattice(3, 3, (a, b) => c.some(p => p[0] === a && p[1] === b) ? 'gen' : c.some(p => p[0] <= a && p[1] <= b) ? 'in' : '')}</div><div class="out" role="status">${say}<p class="small">order 序：${o}</p></div></div><div class="row go"></div>`;
    stepper(box, i, L.length, draw); $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); });
  }
  draw();
};

/* ---------- 证明用的图：剥因式，每个根去掉一次 ---------- */
W.peel = box => {
  const E = [['x^3-7x+6', [1, 2, -3], '1'], ['x^3-3x+2', [1, 1, -2], '1'], ['x^3-1', [1], 'x^2+x+1'], ['x^2+1', [], 'x^2+1']], MID = {'0,1': 'x^2+x-6', '0,2': 'x+3', '1,1': 'x^2+x-2', '1,2': 'x+2', '2,1': 'x^2+x+1'};
  const F = [x => x ** 3 - 7 * x + 6, x => x ** 3 - 3 * x + 2, x => x ** 3 - 1, x => x * x + 1], fac = r => `(x${r > 0 ? '-' : '+'}${Math.abs(r)})`; let k = 0;
  function draw(i = 0) {
    const [f, R, last] = E[k], d = k === 3 ? 2 : 3, q = i ? MID[`${k},${i}`] || last : f, left = d - i, out = R.slice(0, i), end = i === R.length;
    let p = ''; for (let x = -4; x <= 4.001; x += .05) { const y = 200 - F[k](x) * 14; p += (p ? 'L' : 'M') + (200 + x * 50).toFixed(1) + ' ' + Math.max(-20, Math.min(420, y)).toFixed(1); }
    const seen = [...new Set(out)], again = i > 1 && out.slice(0, -1).includes(out[i - 1]);
    const pic = `<svg viewBox="0 0 400 400" role="img" aria-label="Graph of the polynomial with the roots found so far"><g stroke="var(--mut)" stroke-width="1.5"><path d="M0 200H400"/>${[-3, -2, -1, 0, 1, 2, 3].map(x => `<path d="M${200 + 50 * x} 194v12"/>`).join('')}</g><g font-size="15" fill="var(--mut)" text-anchor="middle">${[-3, -2, -1, 0, 1, 2, 3].map(x => `<text x="${200 + 50 * x}" y="226">${x}</text>`).join('')}</g>${path(p, 'f')}${seen.map(r => dot(200 + 50 * r, 200)).join('')}</svg>`;
    const say = !i && !R.length ? `No real root, so nothing can be peeled off. ${tex('0\\le2')} is fine.${zh('没有实根，一层也剥不下来。根的个数 0 不超过 2，结论照样成立。')}` : !i ? `Degree ${d}: at most ${d} layers. Find a root and press the button.${zh(`${d} 次，最多 ${d} 层。点“下一步”剥第一层。`)}`
      : `${again ? `The root ${tex(String(out[i - 1]))} came a second time. It costs a layer, but it is not a new root.` : `Root ${tex(String(out[i - 1]))} found: divide by ${tex(fac(out[i - 1]))}.`} The degree falls from ${left + 1} to ${left}.${zh(again ? '同一个根又出现一次：用掉一层，却没有多出新的根。所以不同的根可能比次数少。' : `找到一个根，剥掉一层，次数从 ${left + 1} 变成 ${left}。`)}${end ? (left ? `<p>${tex(last)} has no real root, so we stop.${zh('剩下的没有实根，剥不动了。')}</p>` : `<p>Nothing is left but a constant. A constant ${tex('\\neq0')} has no root.${zh('只剩非零常数，不会再有根了。')}</p>`) : ''}`;
    box.innerHTML = `${btns(E.map(e => tex(e[0])), k, 'e')}<div class="two"><div class="pic">${pic}</div><div><p>${tex(`${f}=${i ? out.map(fac).join('') + (q === '1' ? '' : `\\,(${q})`) : f}`)}</p><div class="blks"><div>${Array.from({length: d}, (_, j) => `<span class="blk f ${j < i ? 'sh' : ''}">${j < i ? tex(fac(out[j]).slice(1, -1)) : '?'}</span>`).join('')}</div></div><div class="out" role="status">${say}<p>Different roots: <b>${seen.length}</b> ${tex('\\le')} degree <b>${d}</b></p></div></div></div><div class="row go"></div>`;
    stepper(box, i, R.length + 1, draw); $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); });
  }
  draw();
};

/* ---------- 给每个点配一个因子：有限域能配完，实数配不完 ---------- */
W.cover = box => {
  const F = [2, 3, 5, 0], N = ['\\mathbb{F}_2', '\\mathbb{F}_3', '\\mathbb{F}_5', '\\mathbb{R}']; let k = 1;
  function draw(i = 0) {
    const p = F[k], n = p || 6, md = v => p ? (v % p + p) % p : v, pts = [...Array(n).keys()];
    let c = [1]; for (let r = 0; r < i; r++) { const d = [...c, 0]; c.forEach((v, j) => { d[j + 1] -= r * v; }); c = d.map(md); }   // 系数，最高次在前
    const val = x => md(pts.slice(0, i).reduce((a, r) => a * (x - r), 1)), deg = c.length - 1;
    const poly = c.map((v, j) => { const e = deg - j, a = Math.abs(v); return v ? (v < 0 ? '-' : '+') + (a === 1 && e ? '' : a) + (e ? 'x' + (e > 1 ? `^{${e}}` : '') : '') : ''; }).join('').replace(/^\+/, '');
    const fac = pts.slice(0, i).map(r => r ? `(x-${r})` : 'x').join(''), all = p && i === n;
    box.innerHTML = `${btns(N.map(x => tex(x)), k, 'e')}<p>${i ? tex(`g=${fac}`) + (i > 1 ? ' ' + tex(`=${poly}`) : '') : `Start with ${tex('g=1')}.${zh('从 1 开始，一个因子都还没乘。')}`}</p>
    <div class="scrollx"><table class="tb"><tr><th>${tex('x')}</th>${pts.map(x => `<th>${x}</th>`).join('')}${p ? '' : '<th>…</th>'}</tr><tr><th>${tex('g(x)')}</th>${pts.map(x => `<td class="${val(x) ? '' : 'z'}">${val(x)}</td>`).join('')}${p ? '' : '<td>…</td>'}</tr></table></div>
    <div class="out ${all ? 'zero' : ''}" role="status">${all ? `All ${n} points are ${tex('0')}, but the leading coefficient is ${tex('1')}. Counterexample found.${zh(`${n} 个点全是 0，可首项系数是 1，不是零多项式。反例造好了。`)}` : p ? `${i} of ${n} points covered.${zh(`${n} 个点里管住了 ${i} 个，再乘下一个因子。`)}` : `${i} point${i === 1 ? '' : 's'} covered, infinitely many are still free.${zh(`管住了 ${i} 个点，还剩无穷多个。不管乘多少个都一样，永远乘不完。`)}`}</div><div class="row go"></div>`;
    stepper(box, i, n + 1, draw); $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); });
  }
  draw();
};

/* ---------- 切片：固定 x，剩下 y 的多项式 ---------- */
W.slice = box => {
  let a = 1;
  box.innerHTML = `<p>${tex('f=(x-1)\\,y^2+(x^2-x)\\,y')}</p><div class="two"><div><label>Hold ${tex('x')} still 固定 ${tex('x')}<input type="range" min="-2" max="3" step="1" value="1"></label><p class="cut"></p></div><div class="out" role="status"></div></div>`;
  const draw = () => {
    const c = a - 1, d = a * a - a, t = (n, m, first) => n ? (n < 0 ? '-' : first ? '' : '+') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + m : '', s = t(c, 'y^2', true) + t(d, 'y', !c) || '0';
    $('.cut', box).innerHTML = tex(`x=${a}:\\quad f(${a},y)=${s}`); $('.out', box).className = 'out ' + (c || d ? '' : 'zero');
    $('.out', box).innerHTML = c || d ? `This slice is a polynomial in ${tex('y')} only, and it is not the zero polynomial.${zh('这一片只剩变量 y，而且不是零多项式，所以 f 不可能处处为 0。')}` : `This slice is ${tex('0')}, but the others are not. **One** zero slice proves nothing.${zh('这一片全是 0，其他片却不是。只有一片为 0 说明不了什么。')}`.replace(/\*\*(.+?)\*\*/, '<b>$1</b>');
    $('.out', box).innerHTML += `<p>For ${tex('f=0')} everywhere, the coefficients ${tex('x-1')} and ${tex('x^2-x')} would have to be ${tex('0')} for <b>every</b> ${tex('x')}. They have at most 1 and 2 roots.${zh('要处处为 0，每一片的系数都得是 0，也就是 x−1 和 x²−x 对所有 x 都为 0。可它们最多只有 1 个和 2 个根。')}</p>`;
  };
  $('input', box).oninput = e => { a = +e.target.value; draw(); }; draw();
};

/* ---------- 并集：两个方程相乘 ---------- */
W.union = box => {
  const f = ([x, y]) => x * x + y * y - 5, g = ([x]) => x - 3; let k = 0;
  const PT = [[1, 2], [3, 0], [3, 3], [-1, 0]], circ = curve((x, y) => x * x + y * y - 5);
  function draw(foc) {
    const p = PT[k], u = f(p), v = g(p), z = !(u * v);
    box.innerHTML = `<p><span class="cf">${tex('f=x^2+y^2-5')}</span>, <span class="cg">${tex('g=x-3')}</span></p>${btns(PT.map(q => tex(`(${q})`)), k, 'e')}<div class="two"><div class="pic">${plane(4, (X, Y) => path(circ, 'f') + path(`M${X(3)} 0V400`, 'g') + dot(X(p[0]), Y(p[1])), 'Circle, vertical line and the chosen point')}</div><div class="out ${z ? 'zero' : ''}" role="status"><p>${tex(`f=${u},\\quad g=${v}`)}</p><p>${tex(`f\\cdot g=${u * v || 0}`)}</p>${z ? `The product is ${tex('0')}, because one factor is ${tex('0')}. The point is on ${u ? 'the line' : 'the circle'}.${zh(`乘积为 0，因为其中一个因子是 0。这个点在${u ? '直线' : '圆'}上，所以在并集里。`)}` : `Both factors are not ${tex('0')}, so the product is not ${tex('0')}. The point is on neither.${zh('两个因子都不是 0，乘积也就不是 0。点既不在圆上，也不在直线上。')}`}</div></div>`;
    keep(box, foc);
  }
  box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { k = +b.dataset.e; draw(`[data-e="${k}"]`); } }; draw();
};

/* ---------- Dickson：一盏灯照亮右上方，剩下有限条 ---------- */
W.dickson = box => {
  let p = [2, 1];
  const m = ([a, b]) => P.tex([{e: [a, b], n: 1, d: 1}], 'lex', ['x', 'y']);
  function draw(foc) {
    const [a, b] = p;
    box.innerHTML = `<p>Click a cell to move the first lamp.${zh('点一个格子，把第一盏灯放过去。')}</p><div class="two"><div>${lattice(5, 5, (x, y) => x === a && y === b ? 'gen' : x >= a && y >= b ? 'in' : x < a ? 'cF' : 'cG', {click: 1})}</div><div class="out" role="status"><p>The lamp ${tex(m(p))} lights the yellow part, to infinity.${zh('黄色部分全被照亮，一直到无穷远。')}</p><p><span class="cf">${a} dark column${a === 1 ? '' : 's'}</span> on the left, <span class="cg">${b} dark row${b === 1 ? '' : 's'}</span> below.${zh(`左边还有 ${a} 列，下面还有 ${b} 行没照到。`)}</p><p>In one column the lowest lamp lights everything above it. So each needs at most one lamp: ${tex(`1+${a}+${b}=${1 + a + b}`)} at most.${zh(`一列里最低的灯照亮上面全部，一行里最左的灯照亮右边全部，所以每条最多一盏，总共不超过 ${1 + a + b} 盏。`)}</p></div></div>`;
    keep(box, foc);
  }
  cells(box, k => { p = k.split(',').map(Number); draw(`[data-c="${k}"]`); }); draw();
};

/* ---------- Buchberger 会停：只能点楼梯外面的格子 ---------- */
W.climb = box => {
  let S = [[3, 0], [2, 1]], msg = 0; const inn = (a, b) => S.some(p => p[0] <= a && p[1] <= b);
  function draw(foc) {
    const c = corners(S), fin = c.some(p => !p[1]) && c.some(p => !p[0]), all = inn(0, 0); let left = 0; if (fin) for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) left += !inn(a, b);
    box.innerHTML = `<p><b>Can you play forever?</b> Each new leading term must be a white cell.${zh('你能一直玩下去吗？新的首项只能选白格子，也就是楼梯外面的。')}</p><div class="two"><div>${lattice(5, 5, (a, b) => c.some(p => p[0] === a && p[1] === b) ? 'gen' : inn(a, b) ? 'in' : '', {click: 1})}</div><div class="out" role="status">${msg ? `<p>This cell is covered already. A remainder never lands here.${zh('这个格子已经被盖住了，余数的首项不会落在这里。')}</p>` : ''}<p>Steps so far: <b>${S.length - 2}</b>${zh(`已经加了 ${S.length - 2} 个。`)}</p>${all ? `The staircase covers everything. The game is over.${zh('整个平面都盖住了，游戏结束。')}` : fin ? `Only <b>${left}</b> white cell${left > 1 ? 's' : ''} left in the whole infinite grid. So at most ${left} more step${left > 1 ? 's' : ''}.${zh(`整个无穷大的格子图里只剩 ${left} 个白格子，所以最多再走 ${left} 步。`)}` : `There are still infinitely many white cells. Any choice leaves only finitely many rows and columns, so the end comes anyway.${zh('现在还有无穷多个白格子，但不管怎么选，剩下的总是有限条行和列，迟早会选完。')}`}</div></div><div class="row"><button class="btn" data-clr>Again 重来</button></div>`;
    $('[data-clr]', box).onclick = () => { S = [[3, 0], [2, 1]]; msg = 0; draw('[data-clr]'); }; keep(box, foc);
  }
  cells(box, k => { const p = k.split(',').map(Number); msg = inn(...p) ? 1 : 0; if (!msg) S.push(p); draw(`[data-c="${k}"]`); }); draw();
};

/* ---------- 线性代数：消元时直线转动，交点不动 ---------- */
W.lines = box => {
  const S = [
    ['one solution 一个解', [['x+y=5', '2x-y=1', '', [1, 1, 5], [2, -1, 1]], ['x+y=5', '-3y=-9', 'Row 2 minus 2 times row 1.' + zh('第 2 个方程减去第 1 个的 2 倍，x 消失，红线变水平。'), [1, 1, 5], [0, -3, -9]], ['x=2', 'y=3', 'Divide by −3, then subtract row 2 from row 1.' + zh('第 2 个除以 −3，再从第 1 个里减去它。两条线变成横平竖直，答案直接读出来。'), [1, 0, 2], [0, 1, 3]]]],
    ['no solution 无解', [['x+y=5', '2x+2y=4', '', [1, 1, 5], [2, 2, 4]], ['x+y=5', '0=-6', 'Row 2 minus 2 times row 1: impossible.' + zh('x 和 y 一起消失，剩下 0 = −6，矛盾。图上是两条平行线。'), [1, 1, 5], [2, 2, 4]]]],
    ['infinitely many 无穷多解', [['x+y=5', '2x+2y=10', '', [1, 1, 5], [2, 2, 10]], ['x+y=5', '0=0', 'Row 2 minus 2 times row 1: nothing new.' + zh('剩下 0 = 0。第二个方程是多余的，两条线本来就重合。'), [1, 1, 5], [2, 2, 10]]]]]; let k = 0;
  const seg = ([a, b, c], X, Y) => b ? `M${X(-6)} ${Y((c + 6 * a) / b)}L${X(6)} ${Y((c - 6 * a) / b)}` : `M${X(c / a)} ${Y(-6)}V${Y(6)}`;
  function draw(i = 0) {
    const L = S[k][1], s = L[i];
    box.innerHTML = `${btns(S.map(x => x[0]), k, 'e')}<div class="two"><div class="pic">${plane(6, (X, Y) => path(seg(s[3], X, Y), 'f', k === 2 ? 9 : 4) + path(seg(s[4], X, Y), 'g') + (k ? '' : dot(X(2), Y(3))), 'The two lines of the system')}</div><div class="out" role="status"><p class="cf">${tex(s[0])}</p><p class="cg">${tex(s[1])}</p><p>${s[2] || `The system at the start.${zh('原来的方程组，一个方程一条直线。')}`}</p></div></div><div class="row go"></div>`;
    stepper(box, i, L.length, draw); $$('[data-e]', box).forEach(b => b.onclick = () => { k = +b.dataset.e; draw(); keep(box, `[data-e="${k}"]`); });
  }
  draw();
};

/* ---------- 带箭头的向量 ---------- */
const arrow = (x, y, c, X, Y, w = 5) => {
  const a = X(x) - 200, b = Y(y) - 200, l = Math.hypot(a, b); if (l < 1) return dot(200, 200, 6);
  const u = a / l, v = b / l, h = Math.min(16, l), p = (s, t) => `${(200 + a - u * s - v * t).toFixed(1)} ${(200 + b - v * s + u * t).toFixed(1)}`;
  return `<path d="M200 200L${p(h * .8, 0)}" stroke="var(--${c})" stroke-width="${w}" fill="none"/><path d="M${p(0, 0)}L${p(h, h * .55)}L${p(h, -h * .55)}Z" fill="var(--${c})"/>`;
};

/* ---------- 行列式 = 两列张成的面积 ---------- */
W.area = box => {
  const m = {a: 3, c: 1, b: 1, d: 2}, sl = (n, c, t) => `<label class="${c}">${tex(n)} <b data-n="${n}"></b><input type="range" min="-3" max="3" step="1" value="${m[n]}" data-v="${n}" aria-label="${t}"></label>`;
  box.innerHTML = `<div class="two"><div class="pic"></div><div><p class="mx2"></p>${sl('a', 'cf', 'a, first column, top')}${sl('c', 'cf', 'c, first column, bottom')}${sl('b', 'cg', 'b, second column, top')}${sl('d', 'cg', 'd, second column, bottom')}</div></div><div class="out" role="status"></div>`;
  const draw = () => {
    const {a, b, c, d} = m, D = a * d - b * c, s = n => n < 0 ? `(${n})` : n;
    $('.pic', box).innerHTML = plane(6, (X, Y) => `<path d="M${X(0)} ${Y(0)}L${X(a)} ${Y(c)}L${X(a + b)} ${Y(c + d)}L${X(b)} ${Y(d)}Z" fill="var(--hit)" fill-opacity=".45" stroke="var(--mut)" stroke-width="1.5"/>` + arrow(a, c, 'f', X, Y) + arrow(b, d, 'g', X, Y), 'Parallelogram of the two columns');
    $('.mx2', box).innerHTML = tex(`A=\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}`); $$('[data-n]', box).forEach(e => e.textContent = m[e.dataset.n]);
    $('.out', box).className = 'out ' + (D ? '' : 'zero');
    $('.out', box).innerHTML = `${tex(`\\det A=${s(a)}\\cdot${s(d)}-${s(b)}\\cdot${s(c)}=${D}`)}<div>${D > 0 ? `The yellow area is ${D}.${zh(`黄色面积是 ${D}。从蓝箭头转到红箭头是逆时针，所以是正的。`)}` : D ? `The yellow area is ${-D}. The minus sign means: flipped over.${zh(`黄色面积是 ${-D}。蓝箭头转到红箭头变成顺时针，图形翻了面，所以带负号。`)}` : `Both arrows lie on one line, or one of them is 0. No area is left.${zh('两个箭头在同一条直线上，或者有一个是 0。面积被压没了，这时 Ax = 0 有非零解。')}`}</div>`;
  };
  box.oninput = e => { m[e.target.dataset.v] = +e.target.value; draw(); }; draw();
};

/* ---------- 特征方向：转动 v，看 Av ---------- */
W.eigen = box => {
  const M = [[2, 1, 1, 2], [2, 0, 0, -1], [1, 1, 1, 1], [0, -1, 1, 0]], N = M.map(([a, b, c, d]) => `\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}`); let k = 0, t = 0;
  function draw(foc) {
    const [a, b, c, d] = M[k], r = t * Math.PI / 180, x = 1.2 * Math.cos(r), y = 1.2 * Math.sin(r), p = a * x + b * y, q = c * x + d * y, hit = Math.abs(x * q - y * p) < 1e-9, l = Math.round((p * x + q * y) / 1.44);
    box.innerHTML = `${btns(N.map(n => tex(n)), k, 'e')}<div class="two"><div class="pic">${plane(4, (X, Y) => `<path d="M${X(-9 * x)} ${Y(-9 * y)}L${X(9 * x)} ${Y(9 * y)}" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="6 6"/>` + arrow(p, q, 'g', X, Y, 7) + arrow(x, y, 'f', X, Y, 4), 'The vector v in blue and its image A v in red')}</div><div><label>Turn ${tex('v')} 转动 ${tex('v')}：${t}°<input type="range" min="0" max="180" step="15" value="${t}" aria-label="angle of v"></label><p><span class="cf">${tex('v')}</span> blue 蓝，<span class="cg">${tex('Av')}</span> red 红</p><div class="out ${hit ? 'zero' : ''}" role="status">${hit ? `<b>Eigenvector!</b> ${tex(`Av=${l === 1 ? '' : l === -1 ? '-' : l + '\\,'}v`)}, so ${tex(`\\lambda=${l}`)}.${zh(l ? l < 0 ? `找到了：Av 还在这条直线上，只是方向反过来，特征值是 ${l}。` : `找到了：Av 还在这条直线上，长度变成 ${l} 倍，特征值是 ${l}。` : '找到了：v 被压成 0，特征值是 0。这个方向就是零空间。')}` : `${tex('Av')} is turned away from the line of ${tex('v')}. Not an eigenvector.${zh(k === 3 ? 'Av 离开了 v 的直线。这个矩阵把所有向量转 90 度，所以怎么转都找不到。' : 'Av 离开了 v 所在的直线，不是特征向量。继续转。')}`}</div></div></div>`;
    keep(box, foc);
  }
  box.oninput = e => { t = +e.target.value; draw('input'); }; box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { k = +b.dataset.e; t = 0; draw(`[data-e="${k}"]`); } }; draw();
};

/* ---------- 线性空间和仿射空间各能做什么 ---------- */
W.affine = box => {
  const seg = (a, b, c, X, Y, x = '') => { const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]), l = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / l, v = (y2 - y1) / l, q = (s, t) => `${(x2 - u * s - v * t).toFixed(1)} ${(y2 - v * s + u * t).toFixed(1)}`; return `<path d="M${x1} ${y1}L${q(13, 0)}" stroke="var(--${c})" stroke-width="5" fill="none" ${x}/><path d="M${q(0, 0)}L${q(16, 9)}L${q(16, -9)}Z" fill="var(--${c})"/>`; };
  const tx = (p, t, X, Y, dx = 12, dy = 5) => `<text x="${X(p[0]) + dx}" y="${Y(p[1]) + dy}" font-size="17" font-weight="600" fill="var(--ink)">${t}</text>`, O = [0, 0], ln = (a, b, X, Y) => `<path d="M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}" stroke="var(--mut)" stroke-width="2" stroke-dasharray="6 6"/>`;
  const A = [
    ['vector + vector', 1, '(3,1)+(1,3)=(4,4)', 'Put the second arrow at the tip of the first. The result is again an arrow from the origin.', '把红箭头接在蓝箭头的末端，绿箭头就是和，仍然从原点出发。', (X, Y) => seg(O, [4, 4], 'ok', X, Y) + seg(O, [3, 1], 'f', X, Y) + seg([3, 1], [4, 4], 'g', X, Y) + tx([4, 4], '(4,4)', X, Y, -20, -12) + tx([3, 1], '(3,1)', X, Y, 8, 16) + tx([3.6, 2.5], '(1,3)', X, Y, 10)],
    ['number · vector', 1, '3\\cdot(1,1)=(3,3)', 'The arrow gets 3 times as long and stays on the same line through the origin.', '箭头变成 3 倍长，还在同一条过原点的直线上。', (X, Y) => ln([-5, -5], [5, 5], X, Y) + seg(O, [3, 3], 'ok', X, Y) + seg(O, [1, 1], 'f', X, Y) + tx([3, 3], '(3,3)', X, Y, 12, 16) + tx([1, 1], '(1,1)', X, Y, 12, 16)],
    ['point − point', 0, 'Q-P=(3,4)-(1,1)=(2,3)', 'The arrow from P to Q: how to walk from one point to the other. The origin plays no role.', '从 P 走到 Q 的箭头：往右 2，往上 3。和原点在哪里没有关系。', (X, Y) => seg([1, 1], [3, 4], 'g', X, Y) + dot(X(1), Y(1)) + dot(X(3), Y(4)) + tx([1, 1], 'P (1,1)', X, Y, 14, 14) + tx([3, 4], 'Q (3,4)', X, Y, 14) + tx([2, 2.5], '(2,3)', X, Y, 14, 14)],
    ['point + arrow', 0, 'P+(2,3)=(1,1)+(2,3)=(3,4)', 'Start at P and walk along the arrow. You arrive at a point.', '从点 P 出发，沿箭头走，到达另一个点。', (X, Y) => seg([1, 1], [2.86, 3.79], 'g', X, Y) + dot(X(1), Y(1)) + dot(X(3), Y(4), 11) + tx([1, 1], 'P, start', X, Y, 14, 14) + tx([3, 4], 'arrive', X, Y, 16)],
    ['point + point ?', 0, 'P+Q\\ \\text{?}', 'Not allowed, because the result depends on where you put the origin. With the origin at (0,0) the sum lands at A. If (1,0) is used as the origin, it lands at B.', '不允许，因为结果取决于原点放在哪。原点在 (0,0) 时，P + Q 落在 A。改用 (1,0) 当原点，同样两个点的坐标变成 (0,1) 和 (2,2)，相加得 (2,3)，落在 B。同样的两个点，得到两个不同的位置，所以没有意义。', (X, Y) => dot(X(1), Y(1)) + dot(X(3), Y(2)) + tx([1, 1], 'P', X, Y, 14, 14) + tx([3, 2], 'Q', X, Y, 14, 14) + [[4, 3, 'A'], [3, 3, 'B']].map(([x, y, n]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="none" stroke="var(--g)" stroke-width="3"/>` + tx([x, y], n, X, Y, -6, -16)).join('') + `<path d="M${X(1) - 6} ${Y(0) - 6}l12 12m0-12l-12 12" stroke="var(--g)" stroke-width="3"/>`]]; let k = 0;
  const draw = foc => {
    const a = A[k], g = a[1];
    box.innerHTML = `${btns(A.map(x => x[0]), k, 'e')}<div class="two"><div class="pic">${plane(5, a[5], a[0])}</div><div class="out" role="status"><p><b>${g ? 'Linear space 线性空间' : 'Affine space 仿射空间'}</b></p><p>${tex(a[2])}</p>${a[3]}${zh(a[4])}</div></div>`;
    keep(box, foc);
  };
  box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { k = +b.dataset.e; draw(`[data-e="${k}"]`); } }; draw();
};

/* ---------- 根理想：(x+y)^m 什么时候掉进 ⟨x²,y³⟩ ---------- */
W.power = box => {
  const C = (n, k) => k ? C(n, k - 1) * (n - k + 1) / k : 1, v = (c, e) => e ? c + (e > 1 ? `^${e}` : '') : ''; let m = 1;
  const draw = foc => {
    const t = [...Array(m + 1)].map((_, j) => [m - j, j]).map(([a, b]) => ({inn: a >= 2 || b >= 3, s: `${C(m, b) > 1 ? C(m, b) : ''}${v('x', a)}${v('y', b)}`})), bad = t.filter(q => !q.inn);
    box.innerHTML = `${btns([1, 2, 3, 4, 5].map(i => tex(`m=${i}`)), m - 1, 'e')}<div class="out ${bad.length ? '' : 'zero'}" role="status"><div class="blks"><div>${tex(`(x+y)^{${m}}=`)} ${t.map(q => `<span class="blk ${q.inn ? 'sh' : ''}">${tex(q.s)}</span>`).join(' + ')}</div></div>${bad.length ? `Yellow terms are multiples of ${tex('x^2')} or ${tex('y^3')}. Not yet inside: ${bad.map(q => tex(q.s)).join(', ')}.${zh('黄色的项是 x² 或 y³ 的倍数，已经在 I 里。还有白色的项，所以整个幂不在 I 里。')}` : `<b>${tex(`(x+y)^{${m}}\\in I`)}</b>. Every term contains ${tex('x^2')} or ${tex('y^3')}. So ${tex('x+y\\in\\sqrt I')}.${zh(`每一项都含有 x² 或 y³。${m === 4 ? 'm = 4 是最小的：指数加起来是 4，不可能同时 x 的次数小于 2、y 的次数小于 3。' : '进去以后，次数再高也还在里面。'}`)}`}</div>`;
    keep(box, foc);
  };
  box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { m = +b.dataset.e + 1; draw(`[data-e="${m - 1}"]`); } }; draw();
};

/* ---------- 最优化：推直线，直到和圆相切 ---------- */
W.touch = box => {
  let c = 1; const R5 = Math.sqrt(5);
  box.innerHTML = `<div class="two"><div class="pic"></div><div><label>${tex('c')} = <b data-n></b><input type="range" min="-7" max="7" step="0.5" value="1" aria-label="value c of x plus 2 y" style="width:100%"></label><div class="out" role="status" style="margin-top:12px"></div></div></div>`;
  const draw = () => {
    const d = 5 - c * c / 5, h = Math.sqrt(Math.max(0, d)), x0 = c / 5, y0 = 2 * c / 5, p = d < -1e-9 ? [] : d < 1e-9 ? [[x0, y0]] : [[x0 - 2 * h / R5, y0 + h / R5], [x0 + 2 * h / R5, y0 - h / R5]];
    $('.pic', box).innerHTML = plane(4, (X, Y) => `<circle cx="200" cy="200" r="${R5 * 50}" fill="none" stroke="var(--f)" stroke-width="4"/>` + path(`M${X(-9)} ${Y((c + 9) / 2)}L${X(9)} ${Y((c - 9) / 2)}`, 'g') + p.map(q => dot(X(q[0]), Y(q[1]), 9)).join(''), 'Circle and the line x + 2y = c');
    $('[data-n]', box).textContent = c; $('.out', box).className = 'out ' + (p.length === 1 ? 'zero' : '');
    $('.out', box).innerHTML = p.length === 2 ? `The line cuts the circle twice. The value ${c} is possible, and a bit more is possible too.${zh(`直线和圆有两个交点，所以 x+2y 能取到 ${c}，再往外推一点也行。`)}` : p.length ? `<b>It only touches, at ${tex(`(${x0},${y0})`)}.</b> ${c > 0 ? 'This is the maximum.' : 'This is the minimum.'}${zh(c > 0 ? '刚好相切：再推就碰不到了，所以最大值是 5。' : '刚好相切：这是最小值 −5。')}` : `No common point. The value ${c} is impossible on the circle.${zh(`碰不到圆了，x+2y 在圆上取不到 ${c}。`)}`;
  };
  box.oninput = e => { c = +e.target.value; draw(); }; draw();
};

/* ---------- 机械臂：给出手的位置，画出关节的全部位置 ---------- */
W.arm = box => {
  let z = 2, w = 1; const f = n => String(+n.toFixed(2)).replace('-', '−'), sl = (k, v, l) => `<label>${tex(k)} = <b data-n="${k}"></b><input type="range" min="-4" max="4" step="0.5" value="${v}" data-v="${k}" aria-label="${l}" style="width:100%"></label>`;
  box.innerHTML = `<div class="two"><div class="pic"></div><div>${sl('z', z, 'target, horizontal')}${sl('w', w, 'target, vertical')}<div class="out" role="status" style="margin-top:12px"></div></div></div>`;
  const draw = () => {
    const D = z * z + w * w, d = Math.sqrt(D), a = D ? (D + 3) / (2 * D) : 0, q = D ? 4 - a * a * D : -1, h = Math.sqrt(Math.max(0, q)) / (d || 1), J = q < -1e-9 ? [] : q < 1e-9 ? [[a * z, a * w]] : [[a * z - h * w, a * w + h * z], [a * z + h * w, a * w - h * z]];
    $('.pic', box).innerHTML = plane(4, (X, Y) => `<circle cx="200" cy="200" r="150" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/><circle cx="200" cy="200" r="50" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/>` + J.map((j, i) => `<path d="M200 200L${X(j[0])} ${Y(j[1])}L${X(z)} ${Y(w)}" fill="none" stroke="var(--${i ? 'g' : 'f'})" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(j[0])}" cy="${Y(j[1])}" r="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>`).join('') + dot(X(z), Y(w), 10), 'Robot arm with rods 2 and 1');
    $('[data-n="z"]', box).textContent = f(z); $('[data-n="w"]', box).textContent = f(w); $('.out', box).className = 'out ' + (J.length ? '' : 'zero');
    $('.out', box).innerHTML = `<p>Distance ${tex(`d\\approx${d.toFixed(2)}`)}</p>` + (J.length === 2 ? `Two ways to bend. Joint at (${f(J[0][0])}, ${f(J[0][1])}) or (${f(J[1][0])}, ${f(J[1][1])}).${zh('两种摆法，两种颜色各一种。空心圆是关节，黄点是手。')}` : J.length ? `One way: the arm is ${d > 2 ? 'straight' : 'folded back'}.${zh(d > 2 ? '完全伸直，只有一种摆法。' : '完全折回，只有一种摆法。')}` : `Out of reach. The hand can only reach distances from 1 to 3 (between the dashed circles).${zh('够不到。手只能到两个虚线圆之间，距离从 1 到 3。')}`);
  };
  box.oninput = e => { if (e.target.dataset.v === 'z') z = +e.target.value; else w = +e.target.value; draw(); }; draw();
};

/* ---------- 参数式 = 按时间走路 ---------- */
W.walk = box => {
  const C = [['parabola 抛物线', 'x=t+1,\\ \\ y=t^2', t => [t + 1, t * t], 'y=(x-1)^2', ([x, y]) => `${y}=(${x}-1)^2`], ['loop 打圈', 'x=t^2-1,\\ \\ y=t^3-t', t => [t * t - 1, t * t * t - t], 'y^2=x^3+x^2', ([x, y]) => `${y}^2=${x}^3+${x}^2`]];
  let k = 0, t = -2; const V = 7, r = n => +n.toFixed(3), n = v => v < 0 ? `(${v})` : `${v}`;
  box.innerHTML = `<div class="ch"></div><div class="two"><div class="pic"></div><div><label>${tex('t')} = <b data-n></b><input type="range" min="-2" max="2" step="0.5" value="-2" aria-label="time t" style="width:100%"></label><div class="out" role="status" style="margin-top:12px"></div></div></div>`;
  const draw = foc => {
    const c = C[k], [x, y] = c[2](t).map(r), ts = []; for (let s = -2; s <= t + 1e-9; s += .05) ts.push(c[2](s));
    $('.ch', box).innerHTML = btns(C.map(q => q[0]), k, 'e');
    $('.pic', box).innerHTML = plane(V, (X, Y) => path('M' + ts.map(q => `${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join('L'), 'f') + [-2, -1, 0, 1, 2].filter(s => s <= t).map(s => { const q = c[2](s); return dot(X(q[0]), Y(q[1]), 5); }).join('') + dot(X(x), Y(y), 11), 'Path walked up to time t');
    $('[data-n]', box).textContent = String(t).replace('-', '−');
    $('.out', box).innerHTML = `<p>${tex(c[1])}</p><p>${tex(`t=${t}:`)}</p><p>${tex(`(x,y)=(${x},\\,${y})`)}</p><p class="small">Test with the equation ${tex(c[3])}: ${tex(c[4]([n(x), n(y)]))} ✓</p>${zh(t >= 2 ? (k ? '走完了：t = −1 和 t = 1 都经过原点，所以打了一个圈。' : '走完了：从左上下来，到最低点，再往右上走。') : '往右拖，让时间往前走，看点往哪边移动。')}`;
    keep(box, foc);
  };
  box.oninput = e => { t = +e.target.value; draw(); };
  box.onclick = e => { const b = e.target.closest('[data-e]'); if (b) { k = +b.dataset.e; t = -2; $('input', box).value = -2; draw(`[data-e="${k}"]`); } }; draw();
};
}

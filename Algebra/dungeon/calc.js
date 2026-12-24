/* 🧮 随机计算题。每道题由“种子”决定：同一个种子永远生成同一道题，所以错题本只要记住种子。
   window.CALC[名字] = {c: 楼层, f(随机数) → {q, opts|ans, a, why}}；文字里 $…$ 是公式。 */
{
const V = ['x', 'y', 'z'];
/* ---------- 单项式和多项式：[[系数, [指数…]], …] ---------- */
const sum = e => e.reduce((a, b) => a + b, 0), same = (a, b) => a.every((v, i) => v === b[i]);
const mono = e => e.map((n, i) => n ? V[i] + (n > 1 ? `^{${n}}` : '') : '').join('') || '1';
const term = ([c, e]) => { const m = mono(e); return m === '1' ? String(c) : c === 1 ? m : c === -1 ? '-' + m : c + m; };
const poly = p => p.map((t, i) => (i && t[0] > 0 ? '+' : '') + term(t)).join('') || '0';
const ORD = {
  lex: (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; },
  grlex: (a, b) => sum(a) - sum(b) || ORD.lex(a, b),
  grevlex: (a, b) => { if (sum(a) !== sum(b)) return sum(a) - sum(b); for (let i = a.length - 1; i >= 0; i--) if (a[i] !== b[i]) return b[i] - a[i]; return 0; }
};
const norm = (p, o) => { const r = []; for (const [c, e] of p) { const t = r.find(t => same(t[1], e)); if (t) t[0] += c; else r.push([c, e]); } return r.filter(t => t[0]).sort((a, b) => ORD[o](b[1], a[1])); };
const times = (p, c, e) => p.map(([d, f]) => [c * d, f.map((v, i) => v + e[i])]);
const rel = n => V.slice(0, n).join('\\succ ');
/* ---------- 随机 ---------- */
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mk = seed => { const r = mulberry(seed * 7919 + 13); for (let i = 0; i < 3; i++) r(); const R = {n: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: a => a[Math.floor(r() * a.length)]}; R.exp = (n, m) => Array.from({length: n}, () => R.n(0, m)); R.nz = m => R.pick([-1, 1]) * R.n(1, m); return R; };
const uniq = a => [...new Set(a)];
const lin = a => a === 0 ? 'x' : `x${a > 0 ? '-' : '+'}${Math.abs(a)}`;
const quad = (b, c) => 'x^2' + (b ? (b > 0 ? '+' : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x' : '') + (c ? (c > 0 ? '+' : '') + c : '');

window.CALC = {
  cmp: {c: '2a', f(R) {                          // 谁更大
    const o = R.pick(['lex', 'grlex', 'grevlex']); let a, b;
    do { a = R.exp(3, 4); b = R.exp(3, 4); if (o === 'grevlex' && R.n(0, 2)) b[2] = Math.max(0, sum(a) - b[0] - b[1]); } while (same(a, b) || !sum(a) || !sum(b) || (o !== 'lex' && ORD.lex(a, b) * ORD[o](a, b) > 0 && R.n(0, 3)));
    const w = ORD[o](a, b) > 0 ? a : b, d = a.map((v, i) => v - b[i]), i = d.findIndex(v => v);
    const lexwhy = `第一个不同的指数在 $${V[i]}$ 上：$${a[i]}$ 对 $${b[i]}$，指数大的赢`, last = d[2] ? 2 : d[1] ? 1 : 0;
    const why = o === 'lex' ? lexwhy + '，不看总次数。' : sum(a) !== sum(b) ? `先比总次数：$${sum(a)}$ 对 $${sum(b)}$，次数大的赢。`
      : `总次数都是 $${sum(a)}$。` + (o === 'grlex' ? '平局再用 lex：' + lexwhy + '。' : `平局看**最后**一个不同的变量 $${V[last]}$：$${a[last]}$ 对 $${b[last]}$，指数**小**的赢。`);
    return {q: `Which monomial is larger in **${o}** with $${rel(3)}$? // ${o} 序下谁更大？`, opts: [`$${mono(a)}$`, `$${mono(b)}$`], a: `$${mono(w)}$`, why};
  }},
  lt: {c: '2a', f(R) {                           // 首项
    const o = R.pick(['lex', 'grlex', 'lex', 'grlex', 'grevlex']); let p, g = 0;
    do p = norm(Array.from({length: 4}, () => [R.nz(5), R.exp(3, 3)]), 'lex'); while (p.length < 4 || (ORD.lex(p[0][1], norm(p, 'grlex')[0][1]) === 0 && g++ < 6));
    const s = norm(p, o), t = `$${term(s[0])}$`, show = p.slice(); for (let i = 3; i > 0; i--) { const j = R.n(0, i); [show[i], show[j]] = [show[j], show[i]]; }
    return {q: `$f=${poly(show)}$. What is $\\mathrm{LT}(f)$ in **${o}** with $${rel(3)}$? // ${o} 序下 $f$ 的首项是？`, opts: show.map(x => `$${term(x)}$`), a: t,
      why: `从大到小排好：$${poly(s)}$。` + (o === 'lex' ? 'lex 先看 $x$ 的指数，再看 $y$，最后看 $z$。' : `先比总次数（最大是 $${sum(s[0][1])}$），平局再${o === 'grlex' ? '用 lex' : '看最后一个变量，指数小的赢'}。`) + ' 首项带系数，首单项式 $\\mathrm{LM}$ 才不带。'};
  }},
  lcm: {c: '2c', f(R) {
    let a, b; do { a = R.exp(3, 4); b = R.exp(3, 4); } while (a.every((v, i) => v >= b[i]) || b.every((v, i) => v >= a[i]));
    const j = a.map((v, i) => Math.max(v, b[i])), m = a.map((v, i) => Math.min(v, b[i])), s = a.map((v, i) => v + b[i]);
    return {q: `$\\mathrm{lcm}(${mono(a)},\\ ${mono(b)})=$ ? // 最小公倍式？`, opts: uniq([j, m, s, j.map((v, i) => i === 1 ? v + 1 : v)].map(e => `$${mono(e)}$`)), a: `$${mono(j)}$`,
      why: `每个变量取**较大**的指数：$${mono(j)}$。取较小的是 $\\gcd=${mono(m)}$，相加得到的是乘积。`};
  }},
  spoly: {c: '2c', f(R) {                        // S-多项式（grlex，首项系数 1）
    let f, g, S, bad, t = 0;
    do { const a = R.exp(2, 2), b = R.exp(2, 2); f = norm([[1, a], [R.nz(3), R.exp(2, 1)]], 'grlex'); g = norm([[1, b], [R.nz(3), R.exp(2, 1)]], 'grlex');
      if (f.length < 2 || g.length < 2 || f[0][0] !== 1 || g[0][0] !== 1 || !same(f[0][1], a) || !same(g[0][1], b)) { S = null; continue; }
      const j = a.map((v, i) => Math.max(v, b[i])), u = j.map((v, i) => v - a[i]), w = j.map((v, i) => v - b[i]);
      S = {j, u, w, p: norm([...times(f, 1, u), ...times(g, -1, w)], 'grlex')};
      bad = [norm([...times(f, 1, u), ...times(g, 1, w)], 'grlex'), norm([...f, ...times(g, -1, [0, 0])], 'grlex'), norm([...times(f, 1, w), ...times(g, -1, u)], 'grlex')].map(poly);
    } while (++t < 500 && (!S || S.p.length < 2 || same(f[0][1], g[0][1]) || (!sum(S.u) && !sum(S.w)) || uniq([poly(S.p), ...bad]).length < 4));
    const m = e => mono(e) === '1' ? '1' : mono(e);
    return {q: `$f=${poly(f)},\\ g=${poly(g)}$ (grlex, $x\\succ y$). $S(f,g)=$ ?`, opts: [poly(S.p), ...bad].map(p => `$${p}$`), a: `$${poly(S.p)}$`,
      why: `首项的 $\\mathrm{lcm}$ 是 $${mono(S.j)}$，所以 $S=${m(S.u)}\\cdot f-${m(S.w)}\\cdot g=${poly(S.p)}$。两个首项都变成 $${mono(S.j)}$，相减抵消。`};
  }},
  stair: {c: '2b', f(R) {                        // 阶梯外的单项式个数
    const a = R.n(2, 5), b = R.n(2, 5), c = R.n(1, a - 1), d = R.n(1, b - 1), n = a * b - (a - c) * (b - d);
    return {q: `How many monomials in $x,y$ are **not** in $\\langle x^{${a}},\\ y^{${b}},\\ ${mono([c, d])}\\rangle$? // 有几个单项式不在这个理想里？`, ans: [n],
      why: `只剩指数 $(i,j)$ 满足 $i<${a}$、$j<${b}$，而且不能同时有 $i\\ge${c}$、$j\\ge${d}$：$${a}\\cdot${b}-${a - c}\\cdot${b - d}=${n}$ 个。画阶梯图数格子最快。`};
  }},
  memb: {c: '2b', f(R) {                         // 单项式在不在单项式理想里
    let g, m, t = 0; const want = R.n(0, 1);
    do { g = [[R.n(2, 5), 0], [0, R.n(2, 5)], [R.n(1, 3), R.n(1, 3)]]; m = [R.n(0, 5), R.n(0, 5)]; } while (!sum(m) || (g[2][0] >= g[0][0] || g[2][1] >= g[1][1]) || (t++ < 200 && +g.some(e => e.every((v, i) => v <= m[i])) !== want));
    const h = g.find(e => e.every((v, i) => v <= m[i]));
    return {q: `Is $${mono(m)}\\in\\langle ${g.map(mono).join(',\\ ')}\\rangle$? // 在不在里面？`, opts: ['yes // 在', 'no // 不在'], a: h ? 'yes // 在' : 'no // 不在', fixed: 1,
      why: h ? `$${mono(h)}$ 整除 $${mono(m)}$，一个生成元整除它就够了（引理 2.3.5）。` : `三个生成元都不整除 $${mono(m)}$，所以不在（引理 2.3.5）。`};
  }},
  rem: {c: '1b', f(R) {                          // 除以 x−a 的余数
    const a = R.pick([-2, -1, 1, 2, 3]), p = norm([[R.n(1, 2), [3]], [R.n(-4, 4), [2]], [R.n(-5, 5), [1]], [R.nz(6), [0]]], 'lex'), v = p.reduce((s, [c, e]) => s + c * a ** e[0], 0);
    return {q: `What is the remainder of $${poly(p)}$ on division by $${lin(a)}$? // 除以 $${lin(a)}$ 的余数是？`, ans: [v],
      why: `不用真的做除法：$f=q\\cdot(${lin(a)})+r$，代入 $x=${a}$ 得 $r=f(${a})=${v}$。`};
  }},
  gcd: {c: '1b', f(R) {                          // 两个二次多项式生成的理想
    let a, b, c; do { a = R.n(-3, 3); b = R.n(-3, 4); c = R.n(-3, 4); } while (a === b || a === c || b === c);
    const q = (u, v) => quad(-u - v, u * v);
    return {q: `$\\langle ${q(a, b)},\\ ${q(a, c)}\\rangle=$ ?`, opts: [a, b, c].map(v => `$\\langle ${lin(v)}\\rangle$`).concat('$\\langle 1\\rangle$'), a: `$\\langle ${lin(a)}\\rangle$`,
      why: `分解：$(${lin(a)})(${lin(b)})$ 和 $(${lin(a)})(${lin(c)})$。理想由 $\\gcd$ 生成（1.5.7），公因式是 $${lin(a)}$。`};
  }},
  inv: {c: '0', f(R) {                           // 模 p 的乘法逆元
    const p = R.pick([5, 7, 11, 13]), a = R.n(2, p - 2); let b = 1; while (a * b % p !== 1) b++;
    return {q: `In $\\mathbb{F}_{${p}}$: what is $${a}^{-1}$? Answer with a number from $1$ to $${p - 1}$. // $${a}$ 的乘法逆元是几？`, ans: [b],
      why: `$${a}\\cdot${b}=${a * b}=${(a * b - 1) / p}\\cdot${p}+1$，所以模 $${p}$ 等于 $1$。`};
  }},
  evalp: {c: '1a', f(R) {                        // 在 F_p 里代入
    const p = R.pick([3, 5, 7]), a = R.n(1, p - 1), b = R.n(1, p - 1), c = R.n(1, p - 1), v = a * a * b + c * b + 1;
    return {q: `In $\\mathbb{F}_{${p}}$ let $f=x^2y+${c === 1 ? '' : c}y+1$. What is $f(${a},${b})$? Answer from $0$ to $${p - 1}$. // 代入再模 $${p}$，等于几？`, ans: [v % p],
      why: `$${a}^2\\cdot${b}+${c}\\cdot${b}+1=${v}$，除以 $${p}$ 余 $${v % p}$。`};
  }},
  res: {c: '3a', f(R) {                          // Res(x−a, g) = g(a)
    const a = R.n(-3, 3), b = R.n(-5, 5), c = R.nz(6), v = a * a + b * a + c;
    return {q: `$\\mathrm{Res}(${lin(a)},\\ ${quad(b, c)})=$ ?`, ans: [v],
      why: `第一个多项式首项系数是 $1$，只有根 $${a}$，所以结式就是把它代进第二个：$g(${a})=${v}$。` + (v ? '不为 $0$，没有公共根。' : '等于 $0$，有公共根。')};
  }},
  phi: {c: 'C', f(R) {
    const [p, q] = R.pick([[3, 5], [3, 7], [5, 7], [3, 11], [5, 11], [2, 7], [2, 11], [7, 11]]);
    return {q: `$\\varphi(${p * q})=$ ? // 欧拉函数值？`, ans: [(p - 1) * (q - 1)], why: `$${p * q}=${p}\\cdot${q}$ 是两个不同素数的积，所以 $\\varphi=(${p}-1)(${q}-1)=${(p - 1) * (q - 1)}$。`};
  }}
};
for (const k in CALC) { const f = CALC[k].f; CALC[k].make = seed => f(mk(seed)); }
window.CALC_LIB = {ORD, norm, times, poly, same, sum};
}

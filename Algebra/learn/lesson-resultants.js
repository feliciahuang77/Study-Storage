/* 第一课：结式 Resultant。文字里 $...$ 是公式，{{key}} 是可以点开的符号（见 SYM），[[链接|文字]] 指向主站页面。 */
const T = String.raw;

window.SYM = {
  kx:  {t:T`k[x]`, read:'k 方括号 x · “k x” · „k x“', mean:'系数取自域 $k$、变量是 $x$ 的全部多项式。', ex:T`$x^2-3x+2\in\mathbb{Q}[x]$`},
  kxd: {t:T`k[x]_d`, read:'k x 下标 d · “k x sub d” · „k x Index d“', mean:'次数不超过 $d$ 的多项式。它是一个 $d+1$ 维的向量空间，因为要填 $d+1$ 个系数。', ex:T`$k[x]_2$ 里有 $3x^2+x-1$，也有 $5$。它的维数是 $3$：$x^2,\ x,\ 1$ 三个格子。`},
  deg: {t:T`\deg f`, read:'f 的次数 · “degree of f” · „Grad von f“', mean:'$f$ 里出现的 $x$ 的最高次幂。', ex:T`$\deg(x^2-3x+2)=2$，$\deg(x-a)=1$`},
  res: {t:T`\mathrm{Res}(f,g)`, read:'f 和 g 的结式 · “resultant of f and g” · „Resultante von f und g“', mean:'Sylvester 矩阵的行列式。结果里没有 $x$，只剩系数。', ex:T`$\mathrm{Res}(x^2-3x+2,\ x-a)=a^2-3a+2$`},
  syl: {t:T`\mathrm{Syl}(f,g)`, read:'Sylvester 矩阵 · “Sylvester matrix” · „Sylvester-Matrix“', mean:'把 $f$ 的系数竖着写，往下错位重复 $\\deg g$ 次；再把 $g$ 的系数竖着写，往下错位重复 $\\deg f$ 次。', ex:T`$f$ 是 2 次、$g$ 是 1 次：1 列 $f$，2 列 $g$，共 $3\times3$。`},
  det: {t:T`\det M`, read:'M 的行列式 · “determinant of M” · „Determinante von M“', mean:'从方阵算出的一个数。它为 $0$，说明方阵把某个非零向量压成了 $0$。', ex:T`$\det\begin{pmatrix}1&2\\3&6\end{pmatrix}=1\cdot6-2\cdot3=0$`},
  ker: {t:T`\ker T`, read:'T 的核 · “kernel of T” · „Kern von T“', mean:'被 $T$ 送到 $0$ 的所有向量。', ex:T`$T(x,y)=x+y$：$(1,-1)$ 被送到 $0$，所以在核里。`},
  iff: {t:T`\iff`, read:'当且仅当 · “if and only if” · „genau dann, wenn“', mean:'两边同真同假，两个方向都要证明。', ex:T`$a^2-3a+2=0\iff a=1$ 或 $a=2$`},
  neq: {t:T`(A,B)\neq(0,0)`, read:'A、B 不全为零 · “not both zero” · „nicht beide null“', mean:'至少有一个不是零多项式。允许其中一个是 $0$。', ex:T`$(-1,\ x-2)$ 可以，$(0,0)$ 不行。`},
  in:  {t:T`\in`, read:'属于 · “in” · „Element von“', mean:'左边是右边集合里的一员。', ex:T`$3\in\mathbb{Z}$`},
  C:   {t:T`\mathbb{C}`, read:'复数域 · “the complex numbers” · „die komplexen Zahlen“', mean:'在 $\\mathbb{C}$ 上，每个非常数多项式都有根。', ex:T`$x^2+1$ 在 $\mathbb{R}$ 上没有根，在 $\mathbb{C}$ 上有 $\pm i$。`}
};

window.LESSONS = window.LESSONS || {};
window.LESSONS.resultants = {
  concept:'resultant', zh:'结式', en:'Resultant', de:'Resultante', minutes:18,
  goal:'学完能做到：给你两个多项式，不解方程，就判断它们有没有公共根，并且能向考官讲清楚为什么。',
  steps:[
  {name:'小例子', en:'Example', min:2, html:T`
    <p class="lead">先不管名字。看两个多项式：</p>
    <div class="pair"><div class="cf">$$f=x^2-3x+2$$</div><div class="cg">$$g=x-a$$</div></div>
    <p>$f$ 可以拆成 $(x-1)(x-2)$，所以它的根是 $1$ 和 $2$。$g$ 只有一个根，就是 $a$。</p>
    <p class="ask"><b>问题：</b>$a$ 取什么值时，$f$ 和 $g$ 有公共的根？<br><span class="en">For which $a$ do $f$ and $g$ have a common root?</span></p>
    <div class="quiz" data-q="r-warm"></div>
    <details><summary>看看刚才发生了什么</summary>
      <p>$g$ 的根是 $a$。要让 $a$ 也是 $f$ 的根，把它代进 $f$ 就行：</p>
      $$f(a)=a^2-3a+2.$$
      <p>注意：算出来的式子里<b>没有 $x$</b>，只剩 $a$。它等于 $0$，就有公共根；不等于 $0$，就没有。</p>
      <p>这样一个“检测数”，等一下就给它起名字。</p>
      <p>可是，如果 $g$ 是 5 次多项式，根解不出来，没法代入，怎么办？这正是这节课要解决的问题。</p>
    </details>`},

  {name:'动手拖一拖', en:'Play', min:2, html:T`
    <p class="lead">拖动红点 $a$，看竖线的高度。高度变成 $0$ 时，两个多项式就有公共根。</p>
    <div id="play"></div>
    <details open><summary>你应该注意到三件事</summary>
      <ol>
        <li>$a=1$ 和 $a=2$ 时，红线正好穿过蓝线和横轴的交点，高度是 $0$。</li>
        <li>$a=3$ 时高度是 $2$，不是 $0$，所以没有公共根。$a=1.5$ 时高度是负的，同样不是 $0$。<b>正负不重要，是不是 $0$ 才重要。</b></li>
        <li>换成“没有实根”的 $f=x^2+1$，怎么拖都到不了 $0$。要让它为 $0$，$a$ 得是 $\pm i$。</li>
      </ol>
    </details>`},

  {name:'起名字', en:'Definition', min:6, html:T`
    <p class="lead">现象看到了，现在给它名字。长定义拆成五小块，每块都用同一个例子。</p>

    <section class="chunk"><h3>第一块：它想干什么</h3>
      <p>{{res}} 是一个检测器：输入两个多项式的系数，输出一个数。输出 $0$，就是“有公因式”。</p>
      <p>公因式就是能同时整除两者的非常数多项式。$a=1$ 时，$f=(x-1)(x-2)$ 和 $g=x-1$ 的公因式是 $x-1$。</p>
      <p>德语讲义用的词是 <i>gemeinsamer Faktor</i>，没有公因式叫 <i>teilerfremd</i>（互素，coprime）。</p></section>

    <section class="chunk"><h3>第二块：把“有公因式”变成“能抵消”</h3>
      <p>取 $a=1$。因为两者都含 $x-1$，可以给它们各乘一个很小的多项式，让结果抵消：</p>
      $$\underbrace{(-1)}_{A}\cdot\underbrace{(x-1)(x-2)}_{f}+\underbrace{(x-2)}_{B}\cdot\underbrace{(x-1)}_{g}=0.$$
      <p>讲义的引理 3.2.2 说：有公因式 {{iff}} 存在 $A,B$，满足 $Af+Bg=0$、$\deg A<\deg g$、$\deg B<\deg f$，并且 {{neq}}。</p>
      <details><summary>为什么一定要限制次数？</summary><p>不限制的话，取 $A=g,\ B=-f$，永远有 $gf-fg=0$，什么也检测不出来。要用<b>更小</b>的倍数就能抵消，才说明它们真的有共同的部分。</p></details></section>

    <section class="chunk"><h3>第三块：把系数排成表</h3>
      <p>$\deg A<1$，所以 $A=u$ 是一个数。$\deg B<2$，所以 $B=vx+w$。未知数是 $u,v,w$ 三个。展开 $Af+Bg$，按 $x^2,\ x,\ 1$ 收集：</p>
      $$\begin{array}{r|ccc} & u & v & w\\\hline x^2 & 1 & 1 & 0\\ x & -3 & -a & 1\\ 1 & 2 & 0 & -a\end{array}$$
      <p>这张表就是 {{syl}}。第一列是 $f$ 的系数，后两列是 $g$ 的系数，第二次写时往下错一格。</p>
      <details><summary>一分钟补课：矩阵、核、行列式</summary>
        <p>“$Af+Bg=0$ 有没有不全为零的解”，就是问这张表乘上 $(u,v,w)^T$ 能不能得到 $0$。被送到 $0$ 的向量叫做核 {{ker}}。</p>
        <p>方阵有一条好用的事实：<b>有非零的核 $\iff$ 不可逆 $\iff$ 行列式为 $0$。</b></p>
        <p>$2\times2$ 的行列式是 $\det\begin{pmatrix}p&q\\r&s\end{pmatrix}=ps-qr$。例如 $\begin{pmatrix}1&2\\3&6\end{pmatrix}$ 的行列式是 $0$，它确实把 $(2,-1)^T$ 送到 $0$。</p>
        <p>$3\times3$ 用 Sarrus 法则：三条往右下的斜线相加，减去三条往左下的斜线。</p>
        <p>课堂上老师说这部分是大家需要补的线性代数。更细的解释：[[glossary.html#g-kernel|核]]、[[glossary.html#g-determinant|行列式]]。</p></details></section>

    <section class="chunk"><h3>第四块：这张矩阵怎么自己写出来</h3>
      <p>{{syl}} 不用背，按口诀写：<b>大小相加，对方几次写几列，每列下移一格，空格填 $0$。</b>点“下一步”，看它一列一列长出来。</p>
      <div id="writer"></div>
      <details><summary>为什么要下移，为什么是“对方几次写几列”？</summary>
        <p>往下移一格，就是乘了一个 $x$。$f=x^2-3x+2$ 的系数是 $1,-3,2$；$xf=x^3-3x^2+2x$ 的系数还是 $1,-3,2$，只是每个都高了一次。</p>
        <p>$f$ 的列对应 $A$ 的系数。$\deg A<\deg g$，所以 $A$ 恰好有 $\deg g$ 个系数，$f$ 就写 $\deg g$ 列。$g$ 同理，写 $\deg f$ 列。</p></details>
      <details><summary>一般次数的矩阵长什么样？</summary>
        <p>$f=a_0x^\ell+\dots+a_\ell,\ g=b_0x^m+\dots+b_m$。左边 $m$ 列，右边 $\ell$ 列，共 $\ell+m$ 行：</p>
        $$\left(\begin{array}{ccc|ccc}a_0&&&b_0&&\\a_1&\ddots&&b_1&\ddots&\\\vdots&\ddots&a_0&\vdots&\ddots&b_0\\a_\ell&&a_1&b_m&&b_1\\&\ddots&\vdots&&\ddots&\vdots\\&&a_\ell&&&b_m\end{array}\right)$$
        <p>看着吓人，其实就是上面的口诀，只是不写具体数字。</p></details>
      <details><summary>老师 12 月 15 日黑板上的 5×5 长得不一样</summary>
        <p>老师从低次写到高次，行是 $1,x,x^2,x^3,x^4$，列是 $f,\ xf,\ g,\ xg,\ x^2g$：</p>
        $$\begin{pmatrix}f_0&0&g_0&0&0\\f_1&f_0&g_1&g_0&0\\f_2&f_1&g_2&g_1&g_0\\f_3&f_2&0&g_2&g_1\\0&f_3&0&0&g_2\end{pmatrix}$$
        <p>口诀不变，只是把“从最高次开始”换成“从常数项开始”。两种写法的行列式最多差一个符号 $(-1)^{\ell m}$，“是不是 $0$”不受影响。这里 $3\cdot2=6$ 是偶数，连符号都一样。考试时选一种，从头用到尾。</p></details>
      <div class="quiz" data-q="r-m1"></div></section>

    <section class="chunk"><h3>第五块：正式定义</h3>
      <blockquote><p class="en">For $f=a_0x^\ell+\dots+a_\ell$ and $g=b_0x^m+\dots+b_m$ with $a_0\neq0$, $b_0\neq0$, the <b>resultant</b> of $f$ and $g$ with respect to $x$ is
      $$\mathrm{Res}(f,g;x):=\det\big(\mathrm{Syl}(f,g;x)\big).$$</p></blockquote>
      <table class="map"><thead><tr><th>定义里的话</th><th>我们的例子</th></tr></thead><tbody>
        <tr><td>$f=a_0x^\ell+\dots$，次数 $\ell$</td><td>$x^2-3x+2$，$\ell=2$，$a_0=1$</td></tr>
        <tr><td>$g=b_0x^m+\dots$，次数 $m$</td><td>$x-a$，$m=1$，$b_0=1$</td></tr>
        <tr><td>$m$ 列 $f$，$\ell$ 列 $g$</td><td>1 列 $f$，2 列 $g$，共 $3\times3$</td></tr>
        <tr><td>“$;x$”：消去的变量是 $x$</td><td>结果 $a^2-3a+2$ 里没有 $x$</td></tr></tbody></table>
      <p>核心结论（命题 3.2.8）：$\mathrm{Res}(f,g)=0$ {{iff}} $f$ 和 $g$ 有公因式。在 {{C}} 上，这又等于“有公共根”（命题 3.2.11）。</p></section>

    <section class="chunk warn"><h3>三个反例，帮你守住边界</h3>
      <p><b>没有公共根：</b>$g=x-3$ 时 $\mathrm{Res}=9-9+2=2\neq0$。</p>
      <p><b>公因式不等于看得见的根：</b>在 $\mathbb{R}$ 上，$f=x^2+1$ 和 $g=x^3+x$ 有公因式 $x^2+1$，结式是 $0$，但它们没有公共<b>实</b>根。公共根是 $\pm i$。</p>
      <p><b>首项系数不能偷偷变成 0：</b>把 $x-1$ 写成 $0x^2+x-1$，把 $x-2$ 写成 $0x^2+x-2$，再排 $4\times4$ 的表，第一行全是 $0$，行列式是 $0$。可它们并没有公共根。所以定义里要写 $a_0\neq0,\ b_0\neq0$。</p></section>`},

  {name:'自己推导', en:'Derive', min:4, html:T`
    <p class="lead">拿出纸和笔。先自己写，卡住了再点一条提示。</p>
    <div class="derive" data-d="d1"></div>
    <div class="derive" data-d="d2"></div>`},

  {name:'变式题', en:'Variations', min:2, html:T`
    <p class="lead">换个条件，看是不是真懂。答错的题会自动进错题本。</p>
    <div class="quiz" data-q="r-v1"></div><div class="quiz" data-q="r-v2"></div><div class="quiz" data-q="r-v3"></div>
    <div class="quiz" data-q="r-v4"></div><div class="quiz" data-q="r-v5"></div><div class="quiz" data-q="r-v6"></div>`},

  {name:'讲出来，记住它', en:'Recall', min:3, html:T`
    <p class="lead">考试是口试，30 到 45 分钟，可能要在白板上写。所以最后一步是开口讲。</p>
    <section class="chunk"><h3>对着空气讲两分钟</h3>
      <p>先不看，用英文讲一遍。讲完再逐句对照。</p>
      <div class="speech"></div></section>
    <section class="chunk"><h3>考官可能会追问</h3>
      <p class="small">这些是我根据讲义和课堂重点猜的，不是老师给的题目。</p>
      <details><summary class="en">Why do we need the degree conditions on $A$ and $B$?</summary><p class="en">Without them $A=g$, $B=-f$ always works, so the condition would say nothing.</p></details>
      <details><summary class="en">Why is the matrix square?</summary><p class="en">$A$ has $m$ coefficients and $B$ has $\ell$, so there are $\ell+m$ unknowns. $Af+Bg$ has degree at most $\ell+m-1$, so there are $\ell+m$ equations.</p></details>
      <details><summary class="en">What does the resultant have to do with the discriminant?</summary><p class="en">A double root of $f$ is a common root of $f$ and $f'$. For $f=ax^2+bx+c$ one gets $\mathrm{Res}(f,f')=-a(b^2-4ac)$.</p></details>
      <details><summary class="en">How do you use it to solve a system in $x$ and $y$?</summary><p class="en">Treat $f$ and $g$ as polynomials in $x$ whose coefficients depend on $y$. Then $\mathrm{Res}(f,g;x)$ is a polynomial in $y$ only. Solve it, then substitute back.</p></details></section>
    <section class="chunk"><h3>放进复习卡片</h3>
      <p>一共 10 张。今天先过一遍，之后隔 1、3、7、14 天再出现。</p>
      <button class="btn main" id="addCards">加入复习并开始</button></section>`}
  ],

  derive:{
    d1:{title:'推导一：算出 $\\mathrm{Res}(x^2-3x+2,\\ x-a)$', hints:[
      T`先写未知数。$\deg A<\deg g=1$，所以 $A=u$。$\deg B<\deg f=2$，所以 $B=vx+w$。`,
      T`展开：$u(x^2-3x+2)+(vx+w)(x-a)$。先只看 $x^2$ 的系数。它是 $u+v$。`,
      T`$x$ 的系数是 $-3u-av+w$，常数项是 $2u-aw$。三个都要等于 $0$。`,
      T`写成矩阵：$\begin{pmatrix}1&1&0\\-3&-a&1\\2&0&-a\end{pmatrix}\begin{pmatrix}u\\v\\w\end{pmatrix}=0$`,
      T`按第一行展开：$1\cdot\big((-a)(-a)-1\cdot0\big)-1\cdot\big((-3)(-a)-1\cdot2\big)$`],
      done:T`$$=a^2-(3a-2)=a^2-3a+2=(a-1)(a-2).$$<p>所以 $a=1$ 或 $a=2$ 时结式为 $0$，和第一步代入得到的完全一样。</p>`},
    d2:{title:'推导二（必须会讲）：为什么结式为 $0$ 就有公因式？', hints:[
      T`分三句话连起来：公因式 $\iff$ 能用小倍数抵消 $\iff$ 线性方程组有非零解 $\iff$ 行列式为 $0$。后两步是线性代数，重点是第一步。`,
      T`先证“有公因式就能抵消”。设公因式是 $h$，那么 $f/h$ 和 $g/h$ 都是多项式。试试 $A=-g/h,\ B=f/h$。`,
      T`检查：$Af+Bg=-\frac{gf}{h}+\frac{fg}{h}=0$。因为 $h$ 不是常数，次数确实变小了：$\deg A<\deg g,\ \deg B<\deg f$。`,
      T`反过来，设没有公因式，也就是 $\gcd(f,g)=1$。那么存在 $C,D$ 使 $Cf+Dg=1$（Bézout）。现在假设 $Af+Bg=0$ 且 $A\neq0$。`,
      T`把 $A$ 乘上 $1$：$A=A(Cf+Dg)=C(Af)+ADg$。再代入 $Af=-Bg$。`],
      done:T`$$A=-CBg+ADg=(AD-CB)\,g.$$<p>$A$ 是 $g$ 的倍数且不为 $0$，所以 $\deg A\ge\deg g$，和限制矛盾。$B\neq0$ 时同理。因此没有公因式就不能用小倍数抵消。</p><p class="small">对照德语讲义第 53–54 页的证明，那里最后一行的符号写成了 $(CB-AD)g$，正负号写反了，不影响次数的结论。</p>`}
  },

  speech:[
    'The resultant tells us whether two polynomials share a factor, without computing their roots.',
    'The idea is this: $f$ and $g$ have a common factor if and only if there are $A$ and $B$, not both zero, with $Af+Bg=0$, $\\deg A<\\deg g$ and $\\deg B<\\deg f$.',
    'Comparing coefficients turns this into a homogeneous linear system with $\\deg f+\\deg g$ equations and as many unknowns.',
    'The matrix of this system is the Sylvester matrix, and its determinant is the resultant.',
    'So the resultant is zero if and only if the system has a non-trivial solution, that is, if and only if $f$ and $g$ have a common factor.',
    'For example, for $x^2-3x+2$ and $x-a$ the resultant is $a^2-3a+2$, which is zero exactly for $a=1$ and $a=2$.'],

  cards:[
    ['r1','结式想干什么？用一句话说。','不解根，直接用系数判断两个多项式有没有公因式。<br><span class="en">It tests for a common factor using only the coefficients.</span>'],
    ['r2','$\\mathrm{Res}(f,g)=0$ 当且仅当……','$f$ 和 $g$ 有非常数的公因式。在 $\\mathbb{C}$ 上，就是有公共根。'],
    ['r3','引理 3.2.2 里，$A$ 和 $B$ 要满足哪三个条件？','$Af+Bg=0$；$\\deg A<\\deg g,\\ \\deg B<\\deg f$；$(A,B)\\neq(0,0)$。'],
    ['r4','为什么要限制 $A,B$ 的次数？','否则 $A=g,\\ B=-f$ 永远成立，什么也检测不出来。'],
    ['r5','$\\deg f=3,\\ \\deg g=2$。Sylvester 矩阵多大？$f$ 占几列？','$5\\times5$。$f$ 占 $2$ 列（$\\deg g$ 列），$g$ 占 $3$ 列。'],
    ['r6','写出 $x^2-3x+2$ 和 $x-a$ 的 Sylvester 矩阵。','$$\\begin{pmatrix}1&1&0\\\\-3&-a&1\\\\2&0&-a\\end{pmatrix}$$'],
    ['r10','怎么写 Sylvester 矩阵？说出口诀。','大小相加；对方几次写几列；每列下移一格；空格填 $0$。<br><span class="en">Size $\\deg f+\\deg g$; $f$ gets $\\deg g$ columns, $g$ gets $\\deg f$ columns; shift each column down by one; fill with zeros.</span>'],
    ['r7','判别式和结式有什么关系？','重根就是 $f$ 和 $f\'$ 的公共根。$\\mathrm{Res}(f,f\')=-a(b^2-4ac)$，其中 $f=ax^2+bx+c$。'],
    ['r8','举一个结式为 $0$、但没有公共实根的例子。','$x^2+1$ 和 $x^3+x$：公因式是 $x^2+1$，公共根是 $\\pm i$。'],
    ['r9','中英德三种说法：结式、公因式、互素','resultant, common factor, coprime<br>Resultante, gemeinsamer Faktor, teilerfremd']
  ]
};

/* 题目：type num = 填数（顺序不限），mc = 选择。why 在作答后显示。 */
window.QUIZ = {
  'r-warm':{type:'num', q:'$f=x^2-3x+2,\\ g=x-a$ 有公共根时，$a$ 是多少？填两个值，用逗号隔开。', ans:[1,2], why:'$a=1$ 和 $a=2$。$g$ 的根必须落在 $f$ 的根上。', hint:'$f$ 的根是哪两个？'},
  'r-v1':{type:'num', q:'把 $g$ 换成 $x+a$。$a$ 取什么值时和 $f=x^2-3x+2$ 有公共根？（两个值）', ans:[-1,-2], why:'$g$ 的根是 $-a$，要等于 $1$ 或 $2$，所以 $a=-1$ 或 $-2$。', hint:'$x+a$ 的根不是 $a$。'},
  'r-v2':{type:'num', q:'$f=x^2-5x+6,\\ g=x-4$。结式是多少？', ans:[2], why:'和一次式 $x-4$ 的结式就是代入：$f(4)=16-20+6=2$。不是 $0$，没有公共根。', hint:'$\\mathrm{Res}(f,\\,x-a)=f(a)$'},
  'r-v3':{type:'num', q:'$f=x^2+bx+1$ 有重根时，$b$ 是多少？（两个值）', ans:[2,-2], why:'$f\'=2x+b$，$\\mathrm{Res}(f,f\')=4-b^2$。令它为 $0$，得 $b=\\pm2$。这就是判别式条件 $b^2-4=0$。', hint:'重根是 $f$ 和 $f\'$ 的公共根。'},
  'r-v4':{type:'num', q:'用结式消去 $x$：$x^2+y^2=5,\\ x+y=3$。$y$ 可以是哪些值？（两个值）', ans:[1,2], why:'$g=x-(3-y)$，所以代入 $x=3-y$：$(3-y)^2+y^2-5=2(y-1)(y-2)$。解是 $(2,1)$ 和 $(1,2)$，也就是圆和直线的两个交点。', hint:'把 $g$ 看成 $x-(3-y)$，结式就是代入 $x=3-y$。'},
  'r-m1':{type:'mat', q:'自己写一张：$f=x^2+5,\\ g=3x^2-x+4$。从高次往低次写，先写 $f$ 的列。空着的格子算 $0$。', ans:[[1,0,3,0],[0,1,-1,3],[5,0,4,-1],[0,5,0,4]], why:'$f$ 缺了 $x$ 项，但系数 $0$ 也要占一格，所以 $f$ 的列是 $1,0,5$。两个都是 2 次，各写 2 列，共 $4\\times4$。', hint:'标红的格子不对。$f$ 的三个系数是 $1,0,5$，别漏掉中间的 $0$；第二列整体下移一格。'},
  'r-v5':{type:'mc', q:'$\\deg f=3,\\ \\deg g=2$。Sylvester 矩阵里有几列是 $f$ 的系数？', opts:['1 列','2 列','3 列','5 列'], ans:1, why:'$f$ 的列数等于 $A$ 的系数个数。$\\deg A<\\deg g=2$，所以 $A$ 有 $2$ 个系数，$f$ 占 $2$ 列。', hint:'每一列对应 $A$ 或 $B$ 的一个系数。'},
  'r-v6':{type:'mc', q:'在 $\\mathbb{R}$ 上算出 $\\mathrm{Res}(f,g)=0$。下面哪句一定对？', opts:['$f$ 和 $g$ 有公共实根','$f$ 和 $g$ 有非常数公因式','$f=g$','$f$ 或 $g$ 是零多项式'], ans:1, why:'结式为 $0$ 只保证有公因式。公因式可能是 $x^2+1$ 这样没有实根的多项式。', hint:'想想 $x^2+1$ 和 $x^3+x$。'}
};

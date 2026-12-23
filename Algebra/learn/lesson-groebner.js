/* 第 3 章：Gröbner 基与希尔伯特基定理；第 4 章前半：用 Gröbner 基消元 */
{
const T = String.raw;
Object.assign(window.CHAPTERS, {'ch-groebner': {topic:'groebner', zh:'Gröbner 基与希尔伯特基定理', en:'Gröbner bases and Hilbert’s basis theorem', de:'Gröbnerbasen und Hilbertscher Basissatz', lessons:['l-order','l-division','l-monideal','l-groebner','l-spair','l-buchberger'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
The same ideal can be given by good or bad generators. Bad ones hide information. A Gröbner basis is a set of generators that hides nothing.
// 同一个理想可以用好的生成元，也可以用坏的生成元来写。坏的会藏东西，Gröbner 基就是“什么也不藏”的那一组。
=> $G\subseteq I$ is a **Gröbner basis** if $\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle=\langle\mathrm{LT}(I)\rangle$. // 只看生成元的首项，就知道整个理想里会出现哪些首项。

=== What is it for? // 有什么用？
It gives a yes/no test: does this equation follow from those? Divide. Remainder $0$ means yes, anything else means no.
// 能明确回答“这个方程能不能由那几个推出来”。做一次除法：余数是 $0$ 就能，不是 $0$ 就不能。
=> $f\in I\iff\mathrm{Rem}(f;G)=0$ // 这叫理想成员问题。

=== Why does it work? // 为什么成立？
The leading term of anything in the ideal is always covered by some generator. So division can never get stuck on a member of the ideal.
// 理想里任何东西的首项，都有某个生成元能除得动。所以理想里的成员做除法时不会卡住，一定能除到 $0$。
=> If $r\in I$ and $r\neq0$, then some $\mathrm{LT}(g_i)$ divides $\mathrm{LT}(r)$. So a remainder in $I$ must be $0$.

=== A small example // 小例子
Take $x^2+y$ and $x^2$. Their difference is $y$, so $y$ is in the ideal. But no leading term $x^2$ can divide $y$. These generators were hiding $y$.
// $x^2+y$ 和 $x^2$ 相减得到 $y$，它在理想里。可是两个首项都是 $x^2$，除不动 $y$。这个 $y$ 就是被藏起来的。
=> $\{x^2+y,\ x^2\}$ is not a Gröbner basis (grlex). $\{x^2,\ y\}$ is one, for the same ideal.

### The path of this chapter // 这一章的路线

<ol class="chain way"><li>decide what "leading" means<span class="zhn">谁算首项：单项式序</span></li><li>divide by several polynomials<span class="zhn">多元除法</span></li><li>only leading terms: a staircase<span class="zhn">只看首项：楼梯图</span></li><li>good generators<span class="zhn">Gröbner 基</span></li><li>test them<span class="zhn">S-对判别法</span></li><li>compute them<span class="zhn">Buchberger 算法</span></li></ol>

### The big picture // 宏观视角

**The new idea.** Replace every polynomial by its leading term. A hard question about polynomials becomes a picture of cells in a grid. Then make sure that nothing was lost.
// 突破性的思路：把每个多项式换成它的首项。复杂的多项式问题就变成了格点图上的问题。再想办法保证这样做没有丢东西，这就是 Gröbner 基。

**The link to linear algebra.** The rows $x+y$ and $x$ have the same leading variable, so they hide $y$. Gaussian elimination subtracts them and finds it. A Gröbner basis is the echelon form for polynomials of any degree, and in the linear case it is exactly that.
// 和线性代数的联系：$x+y$ 和 $x$ 两行首项相同，藏着 $y$，高斯消元一减就出来了。Gröbner 基就是任意次数多项式的“阶梯形”，一次的情形正好就是高斯消元。

**It joins two old methods.** Many variables but degree $1$: Gauss. One variable but any degree: Euclid. Many variables and any degree: Buchberger.
// 它把两个老方法合到一起：多变量一次式用高斯，单变量任意次用辗转相除，多变量任意次用 Buchberger。

!! A Gröbner basis is a generating set whose leading terms tell the whole truth about the ideal.
// 一句话：首项说了全部实话的生成元。`},
 'ch-elim': {topic:'elim', zh:'用 Gröbner 基消元', en:'Elimination with Gröbner bases', de:'Elimination mit Gröbnerbasen', lessons:['l-elim'], next:['resultants','Resultants 结式'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
Solve a system with several unknowns by getting rid of them one after another, until only one unknown is left.
// 方程组有好几个未知数，就一个一个消掉，直到只剩一个。
=> $I_\ell=I\cap k[x_{\ell+1},\dots,x_n]$ is the **$\ell$-th elimination ideal**. // 理想里不含前 $\ell$ 个变量的那部分。

=== What is it for? // 有什么用？
Two big uses: solve polynomial systems, and turn a parametrization into an equation.
// 两大用途：解多项式方程组；把参数式变成方程。

=== Why does it work? // 为什么成立？
In the lex order a term with $x$ beats every term without $x$. So if the **leading** term has no $x$, no term of the polynomial has one.
// 字典序里，含 $x$ 的项永远比不含 $x$ 的大。所以首项里没有 $x$，整个多项式就都没有 $x$。
=> **Elimination theorem:** if $G$ is a lex Gröbner basis of $I$, then $G\cap k[x_{\ell+1},\dots,x_n]$ is a Gröbner basis of $I_\ell$. (3.1.4)

=== A small example // 小例子
The circle $x^2+y^2=5$ and the line $x+y=3$: the basis is $x+y-3$ and $y^2-3y+2$. The second one has no $x$. Solve it, then go back.
// 圆和直线算出的基里，第二个不含 $x$。先解它得到 $y=1,2$，再代回去求 $x$。
=> $I_1=\langle y^2-3y+2\rangle$

### The big picture // 宏观视角

Gauss does the same: bring a linear system into triangular form and solve from below. Here the triangular form is a lex Gröbner basis. The second way to eliminate is the resultant, which uses one determinant instead of an algorithm.
// 这就是高斯消元的“化成三角形，从下往上解”，只是次数更高。另一条路是下一章的结式，用一个行列式代替算法。

!! Lex Gröbner basis: a triangular form for polynomial equations.
// 字典序的 Gröbner 基，就是多项式方程组的“三角形”。`}});

/* ===== 单项式序 ===== */
window.LESSONS['l-order'] = {concept:'order', zh:'单项式序', en:'Monomial orders', minutes:12,
  goal:T`After this lesson you can find the leading term in lex, grlex and grevlex, and say why three conditions are needed. // 学完会在三种序下找首项，并说清为什么需要那三个条件。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
A rule that says, for any two monomials, which one is bigger. Like the rule for sorting words in a dictionary.
// 一条规则：随便给两个单项式，都能说出谁大。就像字典给单词排顺序。
=> A **monomial order** is a relation $\succ$ on the exponent vectors with three properties: total, compatible with multiplication, well-ordering. (2.1.2)

=== What is it for? // 有什么用？
To divide we always look at the leading term. With one variable this is clear: the highest power. With two variables, is $x^2$ or $xy^5$ the leader? We have to decide.
// 做除法要看首项。一个变量时首项就是最高次；两个变量时，$x^2$ 和 $xy^5$ 谁当首项？得先定规矩。
=> $\mathrm{LT}(f)$ is the largest term of $f$ **with respect to** $\succ$. Change the order, and the leading term may change.

=== Why not any rule? // 为什么不能随便定？
Three things must not go wrong: two monomials that cannot be compared, a leader that loses after multiplying, and a process that never stops.
// 要防三件坏事：两个比不出大小；乘了同一个东西以后首项换人；算法停不下来。

=== A small example // 小例子
Dictionary rule (lex): $x^2$ beats $xy^5$, because it has more $x$. Total degree first (grlex): $xy^5$ wins with $6$ against $2$.
// 字典序先比 $x$ 的次数，$x^2$ 赢。先比总次数的话，$6$ 比 $2$ 大，$xy^5$ 赢。
=> $x^2\succ_{\mathrm{lex}}xy^5$, but $xy^5\succ_{\mathrm{grlex}}x^2$.

### Try it: a duel // 动手：两两对决

Change the exponents and see who wins, and why.
// 改指数，看三种规则下谁赢、为什么赢。

<div data-w="duel"></div>`},
  {name:'Definition 正式定义', lvl:'must', min:4, html:T`
### Three conditions, three disasters // 三个条件，防三种坏事

<div class="scrollx"><table class="map"><thead><tr><th>Condition 条件</th><th>What it prevents 防什么</th><th>A rule that fails 反例</th></tr></thead><tbody>
<tr><td><b>Total</b>: for $\alpha\neq\beta$ either $\alpha\succ\beta$ or $\beta\succ\alpha$</td><td>no clear leader<span class="zhn">没有明确的首项</span></td><td>"compare total degree only": $x^2$ and $xy$ tie</td></tr>
<tr><td><b>Compatible</b>: $\alpha\succ\beta$ implies $\alpha+\gamma\succ\beta+\gamma$</td><td>the leader changes after multiplying<span class="zhn">乘完以后首项换人</span></td><td>"alphabetical by length of the written word"</td></tr>
<tr><td><b>Well-ordering</b>: every non-empty set has a smallest element</td><td>division never stops<span class="zhn">除法停不下来</span></td><td>"smaller degree is bigger": $1\succ x\succ x^2\succ\cdots$</td></tr></tbody></table></div>

!! Total, compatible, well-ordered. So there is one leader, it stays the leader, and the algorithm stops.
// 有唯一的首项，乘了不变，算法会停。

Well-ordering is the same as: there is no infinite descending chain $a_1\succ a_2\succ a_3\succ\cdots$ (2.1.4). If the first two conditions hold, it is enough to check that $1$ is the smallest monomial (2.3.9).
// 良序等价于“没有无限下降链”。前两条成立时，只要检查 $1$ 是最小的单项式就够了。

### The three standard orders // 三种标准的序

Always write the exponents as a vector first, for example $x^2yz^2=(2,1,2)$ and $xy^3z=(1,3,1)$.
// 先把指数写成向量，再比。

<div class="scrollx"><table><thead><tr><th>Order</th><th>Rule 规则</th><th>$(2,1,2)$ and $(1,3,1)$</th></tr></thead><tbody>
<tr><td><b>lex</b></td><td>From the left, the first difference decides. Larger wins.<span class="zhn">从左看第一个不同，大的赢</span></td><td>$2>1$: $x^2yz^2$ wins</td></tr>
<tr><td><b>grlex</b></td><td>Total degree first. Tie: lex.<span class="zhn">先比总次数，平了用 lex</span></td><td>$5=5$, then $2>1$: $x^2yz^2$ wins</td></tr>
<tr><td><b>grevlex</b></td><td>Total degree first. Tie: from the right, the first difference decides. <b>Smaller</b> wins.<span class="zhn">先比总次数，平了从右看，<b>小</b>的赢</span></td><td>$5=5$, then $1<2$: $xy^3z$ wins</td></tr></tbody></table></div>

### Four names for the front of a polynomial // 首项的四个名字

$f=5x^3-2x^2yz^2+xy^3z+4yz$ in grlex:

<table><thead><tr><th>Name</th><th>Symbol</th><th>Value</th></tr></thead><tbody>
<tr><td>multidegree 多重次数</td><td>$\mathrm{mdeg}(f)$</td><td>$(2,1,2)$</td></tr><tr><td>leading coefficient 首项系数</td><td>$\mathrm{LC}(f)$</td><td>$-2$</td></tr><tr><td>leading monomial 首单项式</td><td>$\mathrm{LM}(f)$</td><td>$x^2yz^2$</td></tr><tr><td>leading term 首项</td><td>$\mathrm{LT}(f)$</td><td>$-2x^2yz^2$</td></tr></tbody></table>

In lex the leading term is $5x^3$, in grevlex it is $xy^3z$. Three orders, three leaders.
// 同一个多项式，三种序给出三个不同的首项。

### The big picture // 宏观视角

In Gaussian elimination you also choose an order without noticing: the order of the columns. A different order of columns gives a different echelon form, but the same solutions. Here it is the same: the order changes the way, not the ideal.
// 高斯消元时，你其实也选了序，就是列的先后。换一个顺序，阶梯形不同，解不变。这里也一样：序影响计算过程，不影响理想本身。lex 适合消元，grevlex 通常算得最快。`},
  {name:'Practice 练习与口试', lvl:'must', min:4, html:T`
<div class="quiz" data-q="o1"></div>

<div class="quiz" data-q="o2"></div>

<div class="quiz" data-q="o3"></div>

<div class="quiz" data-q="o4"></div>

### Prove it // 证明一条

<div class="derive" data-d="o1"></div>

+++ Full proof: well-ordering means no infinite descent (2.1.4) // 完整证明：良序等价于“不能无限下降”

**The idea.** You walk down a staircase. If every group of steps has a lowest one, you must arrive somewhere. If you never arrive, the steps you used have no lowest one.
// 思路：下楼梯。如果随便哪一堆台阶都有最低的一级，你就一定会走到底；如果永远走不到底，你踩过的那些台阶就没有最低的。

**“$\Rightarrow$”.** Let the order be a well-ordering. Suppose there were an infinite chain $a_1\succ a_2\succ a_3\succ\cdots$
// 反证法：假设有一条无限下降的链。

1. The set $\{a_1,a_2,a_3,\dots\}$ has a smallest element, say $a_N$. // 良序：这堆里有最小的。
2. But $a_{N+1}\prec a_N$ is in the set too. Contradiction. // 下一个更小，矛盾。

**“$\Leftarrow$”, contrapositive.** Suppose the order is not a well-ordering. We build an infinite chain.
// 逆否命题：假设不是良序，造出一条无限下降的链。

1. There is a non-empty set $M$ without a smallest element. Choose any $a_1\in M$. // 有一堆没有最小的，先随便挑一个。
2. $a_1$ is not the smallest, and the order is total. So there is $a_2\in M$ with $a_2\prec a_1$. // 它不是最小，就还有更小的。
3. $a_2$ is not the smallest either, and so on. This never ends. // 一直重复，永远不停。

+++

+++ Full proof: lex is a well-ordering // 完整证明：lex 是良序

By the proof above it is enough to show: a chain $\alpha_1\succ\alpha_2\succ\cdots$ in lex must stop. Suppose it does not.
// 只要证 lex 里没有无限下降链。用反证法，假设有一条。

1. Look at the **first** entries. In lex they can never go up. They are non-negative whole numbers, so from some point on they stay the same. // 第一个数只会变小或不变，又是非负整数，所以迟早不再变。
2. After that point the **second** entries decide. In the same way they become constant. // 之后轮到第二个数，同样迟早不变。
3. Continue. After $n$ rounds all entries are constant. // 每个位置轮一遍，最后全都不变。
4. But then two neighbours in the chain are equal, not $\succ$. Contradiction. // 相邻两个相等，和严格下降矛盾。

+++

### Oral questions // 口试问答

+++ What is a monomial order and why do we need the well-ordering? // 什么是单项式序？为什么要良序？

A total order on the monomials that is compatible with multiplication and is a well-ordering. In the division algorithm the leading term gets smaller in every step. The well-ordering guarantees that this must stop.
// 三个条件加一句用途。

+++

+++ Which order do you use for elimination, and why? // 消元用哪种序？

Lex. There, a monomial with $x$ is larger than every monomial without $x$. So a leading term without $x$ means that the whole polynomial has no $x$.
// 字典序，理由就是“首项没有 $x$，整个就没有 $x$”。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{o1:{title:T`Show that lex is compatible with multiplication // 证明 lex 与乘法相容`, hints:[
      T`Let $\alpha\succ_{\mathrm{lex}}\beta$. Then there is a first position $i$ where they differ, and $\alpha_i>\beta_i$. // 找到第一个不同的位置。`,
      T`Multiplying by $x^\gamma$ adds $\gamma$ to both vectors. // 乘单项式，就是指数向量相加。`],
      done:T`<p class="en">Before position $i$ the entries are still equal, and $\alpha_i+\gamma_i>\beta_i+\gamma_i$. So $\alpha+\gamma\succ_{\mathrm{lex}}\beta+\gamma$.<span class="zhn">两边加同一个数，第一个不同的位置和大小关系都没变。</span></p>`}},
  cards:[['o-1',T`The three conditions of a monomial order? // 三个条件？`,T`Total; $\alpha\succ\beta\Rightarrow\alpha+\gamma\succ\beta+\gamma$; well-ordering. // 能比，乘了不变，会停。`],
    ['o-2',T`Rules of lex, grlex, grevlex? // 三种序的规则？`,T`lex: first difference from the left, larger wins. grlex: total degree, then lex. grevlex: total degree, then first difference from the **right**, **smaller** wins.`],
    ['o-3',T`$x^2yz^2$ or $xy^3z$: who wins in grlex and in grevlex? // 谁赢？`,T`grlex: $x^2yz^2$. grevlex: $xy^3z$. // 总次数都是 $5$，区别在打平以后。`],
    ['o-4',T`LM, LC, LT: the difference? // 区别？`,T`LM is the monomial, LC its coefficient, LT $=$ LC $\cdot$ LM.`]]};

/* ===== 多元除法 ===== */
window.LESSONS['l-division'] = {concept:'division', zh:'多元除法', en:'Division by several polynomials', minutes:14,
  goal:T`After this lesson you can carry out the division algorithm and explain what goes wrong with bad divisors. // 学完会做多元除法，并能说清哪里会出问题。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
Division as in school, but with several divisors at once. Whenever one of them fits, subtract. If none fits, put the leading term into the rest and go on.
// 和小学的除法一样，只是同时有好几个除数。谁除得动就减谁的倍数；谁都除不动，就把首项放进余数，接着往下除。
=> $f=a_1f_1+\dots+a_sf_s+r$, and no term of $r$ is divisible by any $\mathrm{LT}(f_i)$. (2.2.2)

=== What is it for? // 有什么用？
If the rest is $0$, then $f$ is a combination of the $f_i$. So it lies in the ideal, and we even get the recipe.
// 余数为 $0$，就说明 $f$ 能由这几个组合出来，商就是配方。
=> $r=0\ \Rightarrow\ f\in\langle f_1,\dots,f_s\rangle$. // 注意只有这一个方向。

=== What is the problem? // 问题在哪？
If you try the divisors in a different order, you may get a different rest. A non-zero rest proves nothing.
// 换一下除数的先后，余数可能就变了。所以余数不是 $0$ 时，什么也说明不了。

=== A small example // 小例子
Divide $xy^2-x$ by $xy-1$ and $y^2-1$ in lex. Try $xy-1$ first: rest $-x+y$. Try $y^2-1$ first: rest $0$.
// 先用 $xy-1$ 除，余 $-x+y$；先用 $y^2-1$ 除，余 $0$。同一道题，两个答案。
=> $xy^2-x=x\,(y^2-1)$ lies in the ideal, although the first way gives a non-zero remainder.

### Try it: step by step // 动手：一步一步除

Go to the end, then press "Swap the divisors".
// 走到最后一步，再点“交换除式顺序”，看余数怎么变。

<div data-w="divide"></div>`},
  {name:'Method 方法与定理', lvl:'must', min:4, html:T`
### The method // 固定步骤

Keep two lists: $p$ is what is still to be divided, $r$ is the remainder. Start with $p=f$ and $r=0$.
// 维护两样东西：$p$ 是还没除的，$r$ 是已经确定的余数。

1. Look at $\mathrm{LT}(p)$ only.
2. Go through $f_1,f_2,\dots$ in order. Take the **first** one whose leading term divides $\mathrm{LT}(p)$, and subtract the right multiple of it from $p$.
3. If none fits, move $\mathrm{LT}(p)$ from $p$ to $r$.
4. Repeat until $p=0$.
// ① 只看 $p$ 的首项。② 按顺序找第一个除得动的，减去倍数。③ 都除不动，首项挪进余数。④ 直到 $p=0$。

!! Leading term divisible: subtract. Not divisible by anyone: to the remainder.
// 除得动就减，除不动就进余数。

Step 3 is new. With one variable you stop as soon as the leading term is too small. Here you must go on, because a later term may still be divisible.
// 第 3 步是新的。一个变量时，首项除不动就结束了；多个变量时后面的项可能还除得动，所以要继续。

### What the theorem promises // 定理保证了什么

<div class="scrollx"><table class="map"><thead><tr><th>Promise 保证</th><th>In plain words 人话</th></tr></thead><tbody>
<tr><td>$f=a_1f_1+\dots+a_sf_s+r$</td><td>nothing is lost<span class="zhn">等式始终成立，没丢东西</span></td></tr>
<tr><td>no term of $r$ is divisible by any $\mathrm{LT}(f_i)$</td><td>the rest is really finished<span class="zhn">余数的每一项都除不动了</span></td></tr>
<tr><td>$\mathrm{mdeg}(a_if_i)\preceq\mathrm{mdeg}(f)$</td><td>we never create anything bigger than $f$<span class="zhn">中间不会冒出比 $f$ 更大的项</span></td></tr></tbody></table></div>

It does **not** promise that $r$ is unique. That is the gap which Gröbner bases will close.
// 定理没有保证余数唯一。这个缺口由 Gröbner 基来补。

<div class="derive" data-d="d1"></div>

+++ Full proof of all three promises // 三条保证的完整证明

**The idea.** Think of three boxes: “still to do” $p$, “rest” $r$, and “used divisors” $a_i$. Each step only moves things from the first box to the others.
// 思路：三个盒子，待处理的 $p$，余数 $r$，用掉的倍数 $a_i$。每一步只是把东西从第一个盒子搬到别的盒子，总量不变。

**Promise 1: the equation.** At all times $f=a_1f_1+\dots+a_sf_s+p+r$.
// 第一条：等式始终成立。

1. At the start $p=f$ and everything else is $0$. // 开始时成立。
2. If we divide by $f_i$, then $a_i$ grows by $T$ and $p$ shrinks by $T\,f_i$. The sum is the same. // 除的时候，一边加一边减。
3. If we move $\mathrm{LT}(p)$ to $r$, the sum is the same. // 搬进余数，总和也不变。
4. At the end $p=0$. That is the promised equation. // 结束时 $p=0$。

**Promise 2: the remainder.** A term goes to $r$ only when no $\mathrm{LT}(f_i)$ divides it. So this is true for every term of $r$.
// 第二条：只有除不动的项才会进余数。

**Promise 3: nothing bigger than $f$.** $\mathrm{LT}(p)$ starts at $\mathrm{LT}(f)$ and only gets smaller. Each new term $T$ of $a_i$ satisfies $\mathrm{LT}(T\,f_i)=\mathrm{LT}(p)$. So every $a_if_i$ stays at or below $\mathrm{mdeg}(f)$.
// 第三条：$p$ 的首项从 $f$ 的首项开始，一直变小，所以搬走的东西都不会比 $f$ 大。

**It stops.** $\mathrm{LT}(p)$ falls strictly in every step, and in a well-ordering this cannot go on forever.
// 会停：首项严格变小，良序不允许无限下降。

+++

### The big picture // 宏观视角

Reducing a vector by the rows of a matrix works the same way: subtract multiples to kill the pivot entries. If the rows are in echelon form, the result is unique. If not, it depends on the order. Gröbner bases are the echelon form.
// 用矩阵的行去消一个向量也是这样。矩阵是阶梯形时，结果唯一；不是阶梯形时，结果看先后。Gröbner 基就相当于阶梯形。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="d1"></div>

<div class="quiz" data-q="d2"></div>

<div class="quiz" data-q="d3"></div>

### Oral questions // 口试问答

+++ What is different from division in one variable? // 和一元除法有什么不同？

There are several divisors, we need a monomial order, terms can go to the remainder before the end, and the remainder depends on the order of the divisors.
// 四点：多个除式，要先选序，中途就有项进余数，余数看先后。

+++

+++ The remainder is not $0$. Is $f$ outside the ideal? // 余数不是 0，就不在理想里吗？

Not necessarily. $xy^2-x$ divided by $(xy-1,\ y^2-1)$ gives $-x+y$, but $xy^2-x=x(y^2-1)$. The conclusion is correct only for a Gröbner basis.
// 不一定，给出反例，再说“是 Gröbner 基时才成立”。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{d1:{title:T`Why does the algorithm stop? // 为什么会停？`, hints:[
      T`In every step $\mathrm{LT}(p)$ disappears: either it is cancelled or it is moved to $r$. // 每一步首项都会消失。`,
      T`What about the other terms? When we subtract $T\cdot f_i$, its leading term equals $\mathrm{LT}(p)$, and all its other terms are smaller. // 减进来的其他项都比首项小。`],
      done:T`<p class="en">So $\mathrm{LT}(p)$ gets strictly smaller in every step. A monomial order is a well-ordering, so there is no infinite descending chain. The algorithm must stop.<span class="zhn">首项严格变小，良序保证不会无限变小。第三个条件就用在这里。</span></p>`}},
  cards:[['d-1',T`The rule of multivariate division in one sentence? // 一句话规则？`,T`Leading term divisible by some $\mathrm{LT}(f_i)$: subtract. Otherwise move it to the remainder. // 除得动就减，除不动进余数。`],
    ['d-2',T`Remainder $0$ and remainder not $0$: what do they tell you? // 各说明什么？`,T`$0$: $f$ is in the ideal. Not $0$: nothing, unless the divisors form a Gröbner basis. // 不是 $0$ 时一般说明不了什么。`]]};

/* ===== 单项式理想 ===== */
window.LESSONS['l-monideal'] = {concept:'monideal', zh:'单项式理想和 Dickson 引理', en:'Monomial ideals and Dickson’s lemma', minutes:16,
  goal:T`After this lesson you can draw a monomial ideal as a staircase and explain Dickson's lemma with the picture. // 学完会把单项式理想画成楼梯，并能看图讲清 Dickson 引理。`,
  steps:[
  {name:'Plain words 说人话', lvl:'use', min:4, html:T`
=== What is it? // 是什么？
An ideal made from monomials only. In the exponent grid it is a staircase: each generator covers everything to the right of it and above it.
// 只由单项式生成的理想。画在格点图上就是一块楼梯：每个生成元盖住自己右上方的全部格子。
=> $\langle x^\alpha:\alpha\in A\rangle$. A monomial $x^\beta$ lies in it if and only if $x^\beta$ is divisible by some $x^\alpha$ with $\alpha\in A$. (2.3.5)

=== What is it for? // 有什么用？
Leading terms are monomials. All leading terms of an ideal form such a staircase, and a picture is much easier to handle than polynomials.
// 首项都是单项式。一个理想的全部首项正好排成一块楼梯，看图比看多项式容易多了。
=> $\langle\mathrm{LT}(I)\rangle$ is a monomial ideal, the **initial ideal** of $I$. (2.4.1)

=== What is the surprise? // 有什么惊喜？
Start with infinitely many monomials if you like. The staircase still has only finitely many corners.
// 哪怕从无穷多个单项式出发，楼梯的拐角也只有有限个。
=> **Dickson's lemma (2.3.8):** every monomial ideal is generated by finitely many of its given monomials.

=== A small example // 小例子
$\langle x^2,\ xy,\ y^3\rangle$ has the corners $(2,0),(1,1),(0,3)$. Only $1,\ x,\ y,\ y^2$ are not covered.
// 三个拐角，没盖住的只有 $1,x,y,y^2$ 四个。
=> $xy^2\in\langle x^2,xy,y^3\rangle$, because $xy$ divides it. $y^2$ is not in it.

### Try it: build a staircase // 动手：搭楼梯

Click cells to add generators. Then click a cell inside the yellow area: is it a new corner?
// 点格子加生成元。再点一个已经是黄色的格子，看它会不会成为新的拐角。

<div data-w="stairs"></div>`},
  {name:'Why 为什么有限', lvl:'use', min:8, html:T`
### "Divisible" is a direction in the grid // “整除”就是图上的方向

$x^\alpha$ divides $x^\beta$ exactly when $\beta_i\ge\alpha_i$ in **every** coordinate: $\beta$ is to the right **and** above.
// 整除就是每个指数都不小于，也就是在右边并且在上边。$x^2y$ 不整除 $xy^5$，因为 $x$ 的指数不够。

+++ Full proof: which monomials are in the ideal? (2.3.5) // 完整证明：哪些单项式在理想里？

Claim: $x^\beta\in\langle x^\alpha:\alpha\in A\rangle$ if and only if some $x^\alpha$ with $\alpha\in A$ divides $x^\beta$.
// 要证：在理想里，等价于被某个生成元整除。

**“$\Leftarrow$”.** If $x^\beta=x^\gamma x^\alpha$, it is a multiple of a generator. So it is in the ideal.
// 容易的方向：倍数当然在里面。

**“$\Rightarrow$”.** Let $x^\beta=\sum h_\alpha x^\alpha$, a finite sum.
// 难的方向：把它写成组合，再看里面的项。

1. Multiply out the right side. Every monomial that appears is a multiple of some $x^\alpha$. // 全部乘开，每一项都是某个生成元的倍数。
2. $x^\beta$ must appear there, because both sides are equal. // 左边的 $x^\beta$ 必须在右边出现。
3. So $x^\beta$ is a multiple of some $x^\alpha$. // 所以它被某个生成元整除。

+++

### Dickson's lemma with a picture // 看图证明 Dickson 引理

**The idea.** Put one lamp in the grid. It lights everything to the right and above. Only a few columns and rows stay dark, and each of them needs at most one more lamp.
// 思路：在格子里放一盏灯，照亮右上方所有格子。剩下的只有几列和几行是暗的，每条最多再补一盏灯。

<div data-w="dickson"></div>

<div class="derive" data-d="m1"></div>

+++ Full proof for $n$ variables // 完整证明：任意多个变量

Let $A$ be a set of exponent vectors. We show: finitely many $\alpha\in A$ are enough to generate $\langle x^\alpha:\alpha\in A\rangle$. We use **induction on the number $n$ of variables**.
// 对变量个数做归纳。要证：从给定的生成元里挑有限个就够。

1. **Base case $n=1$.** $A$ is a set of non-negative whole numbers. Take the smallest one $a$. Then $x^a$ divides all others. // 一个变量：次数最小的那个整除其他所有。（$A$ 是空集时没什么要证。）
2. **Hypothesis.** The lemma is true for $n-1$ variables. // 假设少一个变量时成立。
3. **Step.** Choose any $\alpha\in A$. It covers all $\beta$ with $\beta_i\ge\alpha_i$ for every $i$. // 随便挑一个，它盖住右上方。
4. A vector $\beta\in A$ that is not covered has some position $i$ with $\beta_i<\alpha_i$. So $\beta_i=c$ with $c\in\{0,\dots,\alpha_i-1\}$. // 没盖住的，至少有一个坐标太小。
5. There are only $\alpha_1+\dots+\alpha_n$ such pairs $(i,c)$. Each pair is a “slice” where one coordinate is fixed. // 这样的“切片”只有有限个，每个切片里有一个坐标固定。
6. In one slice only $n-1$ coordinates are free. By the hypothesis finitely many vectors of $A$ in this slice cover all others in it. // 切片里只剩 $n-1$ 个变量，用归纳假设。
7. Together: $\alpha$, and finitely many from each of finitely many slices. That is finite. // 有限个切片，每个有限个，总数有限。

+++

+++ Use it: why is it enough that $1$ is the smallest monomial? (2.3.9) // 用一下：为什么只要检查 $1$ 最小？

Let $\succ$ be total and compatible, and let $1$ be the smallest monomial. Claim: it is a well-ordering.
// 前两个条件成立，而且 $1$ 最小，要证是良序。

1. Take a non-empty set $M$ of monomials. By Dickson, finitely many $m_1,\dots,m_s\in M$ generate the ideal $\langle M\rangle$. // 用 Dickson 引理挑出有限个。
2. Let $m_1$ be the smallest of these finitely many. // 有限个里一定有最小的。
3. Any $m\in M$ is $m=u\,m_i$ for some $i$ and some monomial $u$. // 任何一个都是某个 $m_i$ 的倍数。
4. $u\succeq1$, so by compatibility $m=u\,m_i\succeq m_i\succeq m_1$. // 乘上不小于 $1$ 的，不会变小。
5. So $m_1$ is the smallest element of $M$. // 所以 $m_1$ 就是最小的。

+++

### The big picture // 宏观视角

This lemma is the engine of the chapter. It turns "infinitely many" into "finitely many", and both big results use it: every ideal has finitely many generators, and Buchberger's algorithm stops.
// 这条引理是整章的发动机：把“无穷多”变成“有限多”。希尔伯特基定理和 Buchberger 算法会停，都靠它。

!! Monomials are divisible in the picture: right and above. A staircase has finitely many corners.
// 整除看右上方；楼梯只有有限个拐角。`},
  {name:'Practice 练习与口试', lvl:'use', min:3, html:T`
<div class="quiz" data-q="m1"></div>

<div class="quiz" data-q="m2"></div>

<div class="quiz" data-q="m3"></div>

### Oral questions // 口试问答

+++ State Dickson's lemma and explain it with a picture. // 叙述 Dickson 引理并看图解释

For every set $A$ of exponent vectors there is a finite subset $B\subseteq A$ that generates the same monomial ideal. Picture: the staircase has only finitely many corners.
// 注意有限子集 $B$ 是从 $A$ 里面挑出来的，这一点很重要。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{m1:{title:T`Two variables: why only finitely many corners? // 两个变量：为什么拐角有限？`, hints:[
      T`Pick any generator $x^ay^b$. It covers everything to the right and above. Where can the other corners be? // 随便挑一个生成元，它盖住了右上方。`,
      T`Every other corner has an $x$-exponent smaller than $a$ or a $y$-exponent smaller than $b$. // 其他拐角只能在左边或下边。`,
      T`So it lies in one of the $a$ columns on the left or one of the $b$ rows below. How many corners can one column have? // 只有有限条列和行。一列里能有几个拐角？`],
      done:T`<p class="en">At most one: the lowest one covers the rest of its column. So there are at most $1+a+b$ corners. In $n$ variables the "rows and columns" are grids with $n-1$ variables, and induction finishes the proof.<span class="zhn">一列里最低的那个盖住上面所有的，所以最多一个。总共不超过 $1+a+b$ 个。变量更多时，用归纳法降一维。</span></p>`}},
  cards:[['m-1',T`When is $x^\beta$ in $\langle x^\alpha:\alpha\in A\rangle$? // 单项式什么时候在里面？`,T`Exactly when some $x^\alpha$ divides it. In the grid: right and above. // 看右上方。`],
    ['m-2',T`Dickson's lemma? // Dickson 引理？`,T`Every monomial ideal is generated by finitely many of its given generators. The staircase has finitely many corners. // 拐角有限。`]]};

/* ===== Gröbner 基 ===== */
window.LESSONS['l-groebner'] = {concept:'groebner', zh:'希尔伯特基定理和 Gröbner 基', en:'Hilbert’s theorem and Gröbner bases', minutes:22,
  goal:T`After this lesson you can define a Gröbner basis, say what it is good for, and prove Hilbert's basis theorem. // 学完能定义 Gröbner 基、说出用处，并证明希尔伯特基定理。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
Generators can hide things. A Gröbner basis is a set of generators where the leading terms already show everything.
// 生成元会藏东西。Gröbner 基是这样一组生成元：光看它们的首项，就知道理想里所有东西的首项长什么样。
=> $\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle=\langle\mathrm{LT}(I)\rangle$ (2.4.5) // 左边是“看得见的楼梯”，右边是“真正的楼梯”，要求两个一样。

=== What is it for? // 有什么用？
Division becomes reliable. The remainder no longer depends on the order, and "remainder $0$" is the same as "in the ideal".
// 除法变得可靠：余数不再看先后，而且“余数为 $0$”和“在理想里”完全是一回事。
=> $f\in I\iff\mathrm{Rem}(f;G)=0$

=== Why does it work? // 为什么成立？
Take $f$ in the ideal. Its remainder is in the ideal too. If it were not $0$, its leading term would be covered by some generator. But then we could have divided further.
// $f$ 在理想里，余数也在理想里。如果余数不是 $0$，它的首项一定有人除得动，那就说明还没除完，矛盾。

=== A small example // 小例子
$x^2+y$ and $x^2$ show only $x^2$. But $(x^2+y)-x^2=y$ is in the ideal, and nobody shows $y$.
// 两个首项都是 $x^2$，相减得到的 $y$ 谁也看不见。
=> $\langle\mathrm{LT}(I)\rangle=\langle x^2,\ y\rangle$, but the generators give only $\langle x^2\rangle$. So they are no Gröbner basis (grlex).

### Try it: good and bad generators // 动手：好的和坏的生成元

Both sides generate the same ideal. Yellow is the staircase of the leading terms.
// 两边生成同一个理想，黄色是首项的楼梯。左边漏了一块，所以会判断错。

<div data-w="goodbad"></div>`},
  {name:'Definition 定义与希尔伯特', lvl:'must', min:5, html:T`
### From the example to the definition // 从例子到定义

1. Collect the leading terms of **all** polynomials in $I$, not only of the generators. Call this set $\mathrm{LT}(I)$.
2. They generate a monomial ideal, the staircase $\langle\mathrm{LT}(I)\rangle$. This is the true staircase.
3. The generators show the staircase $\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle$. It always lies inside the true one.
4. If both are equal, we call $\{g_1,\dots,g_s\}$ a Gröbner basis.
// ① 收集理想里**所有**多项式的首项。② 它们排成真正的楼梯。③ 生成元的首项只排出看得见的楼梯，可能小一些。④ 两个一样，就叫 Gröbner 基。

<blockquote class="en"><b>Definition 2.4.5.</b> Let $I\neq\{0\}$ be an ideal. Finitely many non-zero polynomials $g_1,\dots,g_s\in I$ form a <b>Gröbner basis</b> of $I$ if $\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle=\langle\mathrm{LT}(I)\rangle$.</blockquote>

A Gröbner basis always belongs to a chosen monomial order. For another order the same set may fail.
// Gröbner 基是相对某个序说的，换个序可能就不是了。

### Hilbert's basis theorem (2.4.4) // 希尔伯特基定理

!! Every ideal of $k[x_1,\dots,x_n]$ is generated by finitely many polynomials.
// 每个理想都是有限生成的。

In plain words: no matter how many equations you write down, finitely many of their consequences already say everything. The proof gives a Gröbner basis for free.
// 人话：不管写下多少个方程，哪怕无穷多个，有限个就足够说清楚。证明过程顺便就造出了 Gröbner 基。

### The idea of the proof // 证明思路

**A wanted poster.** You cannot catch infinitely many people one by one. But the leading terms make a staircase, and a staircase has finitely many corners. One polynomial for each corner is enough: if anything were left over, it would have to stand on the staircase and outside of it at the same time.
// 思路：理想里有无穷多个多项式，没法一个个管。但它们的首项排成楼梯，楼梯只有有限个拐角。每个拐角派一个代表就够了。如果还有剩的，它的首项既要在楼梯里，又要在楼梯外，不可能。

<div class="derive" data-d="b1"></div>

+++ Tools in this proof // 用到的定理

- **Dickson's lemma:** a monomial ideal needs only finitely many of its given generators. // 单项式理想只要有限个生成元。
- **Division with remainder:** no term of $r$ is divisible by any $\mathrm{LT}(g_i)$. // 余数的每一项都除不动。
- **Monomials in a monomial ideal** are exactly the multiples of the generators. // 单项式在里面，等价于被某个生成元整除。

+++

+++ Full proof // 完整证明

Let $I\neq\{0\}$ be an ideal. (The ideal $\{0\}$ is generated by $0$.) Fix a monomial order.
// 零理想显然。先选定一个单项式序。

1. $\langle\mathrm{LT}(I)\rangle$ is a monomial ideal: its generators are the leading terms of all $f\in I,\ f\neq0$. // 所有首项生成一个单项式理想。系数不影响，因为可以除掉。
2. By Dickson's lemma finitely many of these leading terms are enough: $\langle\mathrm{LT}(I)\rangle=\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle$ with $g_1,\dots,g_s\in I$. // 有限个就够，每个都是某个 $g_i\in I$ 的首项。
3. “$\supseteq$”: all $g_i$ are in $I$, so $\langle g_1,\dots,g_s\rangle\subseteq I$. // 生成元在里面，生成的理想也在里面。
4. “$\subseteq$”: let $f\in I$. Divide: $f=a_1g_1+\dots+a_sg_s+r$. // 任取一个，做除法。
5. $r=f-a_1g_1-\dots-a_sg_s\in I$. // 余数也在理想里。
6. Suppose $r\neq0$. Then $\mathrm{LT}(r)\in\langle\mathrm{LT}(I)\rangle$, so some $\mathrm{LT}(g_i)$ divides $\mathrm{LT}(r)$. // 假设不为 $0$，首项就在楼梯里，被某个拐角整除。
7. But no term of a remainder is divisible by any $\mathrm{LT}(g_i)$. Contradiction. // 和余数的性质矛盾。
8. So $r=0$ and $f\in\langle g_1,\dots,g_s\rangle$. // 证完。

Step 2 also says that $g_1,\dots,g_s$ is a **Gröbner basis**. So every ideal $\neq\{0\}$ has one.
// 第 2 步顺便说明了：每个非零理想都有 Gröbner 基。

+++

### Chains must stop (2.4.7) // 升链一定会停

If ideals grow, $I_1\subseteq I_2\subseteq I_3\subseteq\cdots$, then from some point on they are all equal. This is called the **ascending chain condition** (ACC).
// 理想一个比一个大，不可能永远变大，到某一步以后就不动了。

Why? The union of all of them is an ideal. It has finitely many generators, and these already lie in one $I_N$. So nothing new comes after $I_N$.
// 全部并起来还是理想，只有有限个生成元，它们早就都落在某个 $I_N$ 里了，后面不会再有新东西。

+++ Full proof // 完整证明

Let $I=I_1\cup I_2\cup I_3\cup\cdots$
// 把整条链并起来，叫 $I$。

1. **$I$ is an ideal.** $0\in I$. If $f\in I_s$ and $g\in I_t$, both are in the larger of the two, so $f+g$ is too. If $f\in I_s$, then $hf\in I_s\subseteq I$. // 一般的并集不是理想，这里可以，是因为一个套一个，总能放进较大的那个里。
2. By Hilbert's theorem $I=\langle f_1,\dots,f_s\rangle$. // 有限生成。
3. Each $f_i$ lies in some $I_{N_i}$. Let $N$ be the largest of $N_1,\dots,N_s$. // 每个生成元都在某一步出现，取最晚的那步。因为只有有限个，最晚的一步存在。
4. Then all $f_i\in I_N$, so $I\subseteq I_N$. Also $I_N\subseteq I$. // 从这步起，所有生成元都到齐了。
5. For $j\ge N$: $I=I_N\subseteq I_j\subseteq I$, so $I_j=I$. // 之后全都相等。

+++`},
  {name:'Why 余数唯一', lvl:'must', min:5, html:T`
### The remainder is unique // 余数唯一

**The idea.** Two remainders of the same $f$ differ by a member of $I$. If they were different, the leading term of the difference would be divisible by a corner. But remainders contain only terms that no corner divides.
// 思路：两个余数的差在理想里。如果不相等，差的首项就被某个拐角整除。可是余数里全是除不动的项，矛盾。

<div class="derive" data-d="b2"></div>

+++ Full proof: $f\in I$ if and only if the remainder is $0$ // 完整证明：在理想里，等价于余数为 $0$

Let $G=\{g_1,\dots,g_s\}$ be a Gröbner basis of $I$ and $f=a_1g_1+\dots+a_sg_s+r$.
// 设 $G$ 是 Gröbner 基，$r$ 是除法的余数。

**“$\Leftarrow$” (sufficient, true for any generators).** If $r=0$, then $f$ is a combination of the $g_i$, so $f\in I$.
// 充分性：余数为 $0$，等式本身就说明 $f$ 在理想里。这个方向不需要 Gröbner 基。

**“$\Rightarrow$” (necessary, needs the Gröbner basis).** Let $f\in I$.
// 必要性：这里才用到 Gröbner 基。

1. $r=f-\sum a_ig_i\in I$. // 余数也在理想里。
2. If $r\neq0$, then $\mathrm{LT}(r)\in\langle\mathrm{LT}(I)\rangle=\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle$. // Gröbner 基的定义。
3. So some $\mathrm{LT}(g_i)$ divides $\mathrm{LT}(r)$. That is not allowed for a remainder. So $r=0$. // 和余数的性质矛盾。

+++

### So membership can be decided // 所以成员问题能判定

!! For a Gröbner basis: $f\in I\iff$ the remainder of $f$ is $0$. The order of the divisors does not matter.
// 是 Gröbner 基，余数就唯一，为 $0$ 当且仅当在理想里。

### The big picture // 宏观视角

**Existence before computation.** Hilbert's theorem says that good generators **exist**. It does not tell us how to find them, because the proof uses all leading terms of $I$, and there are infinitely many. The next two lessons make it computable.
// 先有“存在”，再有“算法”。这个定理只说好的生成元存在，没说怎么找，因为证明要用到无穷多个首项。接下来两课解决怎么算。

**Finite descriptions of infinite sets.** An ideal is infinite. A Gröbner basis is a finite list that a computer can store and that answers every membership question.
// 理想有无穷多个元素，计算机存不下。Gröbner 基是一张有限的表，却能回答所有“在不在里面”的问题。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="b1"></div>

<div class="quiz" data-q="b2"></div>

<div class="quiz" data-q="b3"></div>

<div class="quiz" data-q="b4"></div>

### Oral questions // 口试问答

+++ What is a Gröbner basis, and what is it good for? // 什么是 Gröbner 基？有什么用？

It is a finite set of polynomials in $I$ whose leading terms generate the ideal of all leading terms of $I$. It makes the remainder unique, so we can decide ideal membership. With the lex order it also eliminates variables.
// 定义一句，用处两句。

+++

+++ State and prove Hilbert's basis theorem. // 叙述并证明希尔伯特基定理

Every ideal is finitely generated. By Dickson's lemma, finitely many leading terms $\mathrm{LT}(g_i)$ generate $\langle\mathrm{LT}(I)\rangle$. Divide $f\in I$ by the $g_i$. The remainder $r$ is in $I$, and no $\mathrm{LT}(g_i)$ divides its terms. So $r=0$ and $f\in\langle g_1,\dots,g_s\rangle$.
// 三步：Dickson 挑出有限个，拿来做除法，余数只能是 $0$。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{b1:{title:T`Proof of Hilbert's basis theorem // 证明希尔伯特基定理`, hints:[
      T`Look at the staircase $\langle\mathrm{LT}(I)\rangle$. By Dickson's lemma finitely many corners are enough. Choose $g_1,\dots,g_s\in I$ that have these corners as leading terms. // 用 Dickson 引理挑出有限个拐角，每个拐角找一个以它为首项的多项式。`,
      T`Claim: they generate $I$. Take any $f\in I$ and divide: $f=a_1g_1+\dots+a_sg_s+r$. // 任取一个 $f$ 做除法。`,
      T`$r=f-a_1g_1-\dots-a_sg_s$ is in $I$. If $r\neq0$, then $\mathrm{LT}(r)$ is in the staircase, so some $\mathrm{LT}(g_i)$ divides it. // 余数也在理想里，首项就在楼梯里。`],
      done:T`<p class="en">But no term of a remainder is divisible by any $\mathrm{LT}(g_i)$. So $r=0$ and $f\in\langle g_1,\dots,g_s\rangle$.<span class="zhn">和余数的定义矛盾，所以余数是 $0$，$f$ 由它们生成。</span></p>`},
    b2:{title:T`Two remainders of the same $f$ are equal // 同一个 $f$ 的两个余数相等`, hints:[
      T`Suppose $f=g+r=g'+r'$ with $g,g'\in I$, where no term of $r$ or $r'$ is divisible by any $\mathrm{LT}(g_i)$. // 假设有两个余数。`,
      T`Subtract: $r-r'=g'-g\in I$. // 相减，差在理想里。`,
      T`If $r-r'\neq0$, its leading term is divisible by some $\mathrm{LT}(g_i)$, because $G$ is a Gröbner basis. // 用 Gröbner 基的定义。`],
      done:T`<p class="en">But every term of $r-r'$ comes from $r$ or $r'$, and none of those is divisible. So $r=r'$.<span class="zhn">差里的每一项都来自 $r$ 或 $r'$，都除不动，矛盾。所以两个余数相同。</span></p>`}},
  cards:[['b-1',T`Definition of a Gröbner basis? // 定义？`,T`$g_1,\dots,g_s\in I$ with $\langle\mathrm{LT}(g_1),\dots,\mathrm{LT}(g_s)\rangle=\langle\mathrm{LT}(I)\rangle$. // 看得见的楼梯等于真正的楼梯。`],
    ['b-2',T`What is a Gröbner basis good for? // 有什么用？`,T`Unique remainders, so $f\in I\iff\mathrm{Rem}(f;G)=0$. With lex: elimination. // 判断成员，消元。`],
    ['b-3',T`Hilbert's basis theorem? // 希尔伯特基定理？`,T`Every ideal in $k[x_1,\dots,x_n]$ is finitely generated.`],
    ['b-4',T`The three steps of its proof? // 证明三步？`,T`Dickson gives finitely many $\mathrm{LT}(g_i)$; divide $f\in I$ by the $g_i$; the remainder is in $I$, so it must be $0$.`],
    ['b-5',T`What does ACC mean? // 升链条件是什么？`,T`Every ascending chain of ideals $I_1\subseteq I_2\subseteq\cdots$ becomes constant. // 不可能一直变大。`]]};

/* ===== S-多项式 ===== */
window.LESSONS['l-spair'] = {concept:'spair', zh:'S-多项式和 S-对判别法', en:'S-polynomials and the test', minutes:21,
  goal:T`After this lesson you can compute an S-polynomial and test by hand whether a set is a Gröbner basis. // 学完会算 S-多项式，并能手工检验一组生成元是不是 Gröbner 基。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
Take two polynomials and make their leading terms collide on purpose. What survives is the S-polynomial. It shows what the two were hiding.
// 故意让两个多项式的首项撞在一起抵消掉，剩下的就是 S-多项式。藏在首项后面的东西就露出来了。
=> $S(f,g)=\dfrac{L}{\mathrm{LT}(f)}\,f-\dfrac{L}{\mathrm{LT}(g)}\,g$ with $L=\mathrm{lcm}(\mathrm{LM}(f),\mathrm{LM}(g))$. (2.5.2)

=== What is it for? // 有什么用？
It gives a finite test. The definition of a Gröbner basis speaks about infinitely many polynomials. The S-pair test needs only one division for each pair.
// Gröbner 基的定义要看理想里无穷多个多项式，没法直接检查。有了它，每一对只要做一次除法。
=> **S-pair criterion (2.5.5):** $G$ is a Gröbner basis if and only if every $S(g_i,g_j)$ has remainder $0$ modulo $G$.

=== Why does it work? // 为什么成立？
A new leading term can appear only when old leading terms cancel. All such cancellations are built from cancellations of **pairs**. So testing pairs is enough.
// 新的首项只可能在旧首项互相抵消时冒出来。而所有的抵消，都能拆成一对一对的抵消。所以检查每一对就够了。

=== A small example // 小例子
$f=x^2+y$ and $g=xy+1$. Multiply $f$ by $y$ and $g$ by $x$: both start with $x^2y$. Subtract: $y^2-x$.
// $f$ 乘 $y$，$g$ 乘 $x$，首项都变成 $x^2y$，一减就没了，剩下 $y^2-x$。
=> $S(f,g)=y\,f-x\,g=y^2-x$. Its leading term $y^2$ (grlex) is not covered by $x^2$ or $xy$: something new.

### Try it: four steps // 动手：四步算出来

<div data-w="spoly"></div>`},
  {name:'Method 方法', lvl:'must', min:4, html:T`
### Compute an S-polynomial // 怎么算

1. Circle the two leading terms.
2. Take the larger exponent of each variable. This is the least common multiple $L$.
3. Multiply each polynomial by $L/\mathrm{LT}$.
4. Subtract.
// ① 圈出首项。② 每个变量取较大的指数，得到最小公倍 $L$。③ 各乘 $L$ 除以自己的首项。④ 相减。

!! S-polynomial: bring both leading terms to the lcm, then subtract.
// 口诀：凑成公倍式，相减。

**With coefficients.** $f=2x^2+1,\ g=3y^2-x$ in grlex: $L=x^2y^2$, and
$$S(f,g)=\tfrac{y^2}{2}\,f-\tfrac{x^2}{3}\,g=\tfrac13x^3+\tfrac12y^2.$$
// 系数也要除掉，两个首项才会一模一样。

### Test a set // 检验一组生成元

Is $G=\{x-z^2,\ y-z\}$ a Gröbner basis in lex with $x\succ y\succ z$?
// 完整算例：检验这两个是不是 Gröbner 基。

$S=y(x-z^2)-x(y-z)=xz-yz^2$. Now divide by $G$:

<table class="tl"><thead><tr><th>$p$</th><th>step</th></tr></thead><tbody><tr><td>$xz-yz^2$</td><td>subtract $z\,(x-z^2)$</td></tr><tr><td>$-yz^2+z^3$</td><td>add $z^2\,(y-z)$</td></tr><tr><td>$0$</td><td>done</td></tr></tbody></table>

Remainder $0$ for the only pair, so $G$ is a Gröbner basis.
// 只有一对，余数是 $0$，所以是。

**Shortcut.** If the leading monomials have no common variable, the remainder is always $0$. Here $x$ and $y$ have nothing in common, so we could have skipped the calculation.
// 省力规则：两个首项没有公共变量时，余数一定是 $0$，不用算。这条讲义里没有，课本第 2 章里有。`},
  {name:'Why 证明思路', lvl:'use', min:10, html:T`
The full proof (script, pages 44–45) is long. Learn the idea first. The full proof is in the boxes below.
// 完整证明很长，先弄懂思路。每一步的细节都在下面的折叠框里。

### Direction 1: Gröbner basis, so remainders are $0$ // 容易的方向

$S(g_i,g_j)$ is a combination of $g_i$ and $g_j$, so it is in $I$. For a Gröbner basis every member of $I$ has remainder $0$.
// S-多项式本来就在理想里，所以余数是 $0$。

### Direction 2: all remainders are $0$, so Gröbner basis // 难的方向

**The idea: the smallest scaffold.** To build $f$ you may use a scaffold that is higher than $f$: big terms that cancel at the end. Choose the way with the lowest scaffold. If it is still higher than $f$, the top parts cancel. S-polynomials are exactly such cancellations, and they can be built with lower scaffolds. So you could go lower, but you had already chosen the lowest.
// 思路：搭脚手架。用 $g_i$ 拼出 $f$ 时，可能先用到比 $f$ 更高的项，最后再抵消，就像脚手架比房子高。挑脚手架最矮的那种拼法。如果它还是比 $f$ 高，顶上那层一定互相抵消了，而每次抵消都是 S-多项式，条件说它能用更矮的办法拼出来。于是还能更矮，和“最矮”矛盾。所以脚手架和房子一样高，$f$ 的首项就是某个 $h_ig_i$ 的首项。

<div class="derive" data-d="s1"></div>

### The key lemma in a tiny case // 关键引理的最小例子

If polynomials with the same leading monomial are added and the leading monomials cancel, the sum is made of S-polynomials (2.5.4). Take $f_1=x^2+x,\ f_2=x^2+y,\ f_3=x^2+1$ and $f=f_1+f_2-2f_3$. Then
$$f=(f_1-f_3)+(f_2-f_3)=S(f_1,f_3)+S(f_2,f_3).$$
// 系数加起来是 $1+1-2=0$，所以能重新分组成两两之差。每个差就是一个 S-多项式。

+++ Full proof of the key lemma (2.5.4) // 关键引理的完整证明

Let $f_1,\dots,f_s$ all have the same multidegree $\delta$, and let $f=c_1f_1+\dots+c_sf_s$ with numbers $c_i$ and $\mathrm{mdeg}(f)\prec\delta$. Claim: $f$ is a combination of the $S(f_i,f_s)$ with numbers from $k$.
// 首项同样高的一组多项式，相加后首项抵消了。要证：和可以写成 S-多项式的组合。

1. Scale so that every leading coefficient is $1$: divide $f_i$ by $\mathrm{LC}(f_i)$ and multiply $c_i$ by it. S-polynomials do not change. // 先把首项系数都化成 $1$。
2. The leading monomials are equal, so $S(f_i,f_j)=f_i-f_j$. In it $x^\delta$ cancels. // 首项一样，S-多项式就是直接相减。
3. The coefficient of $x^\delta$ in $f$ is $c_1+\dots+c_s$. It must be $0$. So $c_s=-(c_1+\dots+c_{s-1})$. // $x^\delta$ 的系数之和为 $0$。
4. Put this in: $f=\sum_{i<s}c_if_i-\sum_{i<s}c_i\,f_s=\sum_{i<s}c_i(f_i-f_s)=\sum_{i<s}c_i\,S(f_i,f_s)$. // 代进去重新分组，每个都和最后一个配对。

+++

+++ Full proof of direction 2 // 难的方向：完整证明

Let all remainders of $S(g_i,g_j)$ be $0$. Let $f\in I,\ f\neq0$. We show that some $\mathrm{LT}(g_i)$ divides $\mathrm{LT}(f)$.
// 假设所有 S-多项式的余数都是 $0$。任取非零的 $f\in I$，要证它的首项被某个 $\mathrm{LT}(g_i)$ 整除。

1. Write $f=h_1g_1+\dots+h_sg_s$. Let $\delta$ be the largest of the $\mathrm{mdeg}(h_ig_i)$. That is the height of the scaffold. // $\delta$ 就是脚手架的高度。
2. Among all ways to write $f$ choose one with the smallest $\delta$. It exists because the order is a well-ordering. // 良序保证“最矮的”存在。
3. Always $\mathrm{mdeg}(f)\preceq\delta$. **Case A:** $\mathrm{mdeg}(f)=\delta$. Then $\mathrm{LM}(f)=\mathrm{LM}(h_i)\,\mathrm{LM}(g_i)$ for some $i$, so $\mathrm{LT}(g_i)$ divides $\mathrm{LT}(f)$. Done. // 情形 A：一样高，直接完成。
4. **Case B:** $\mathrm{mdeg}(f)\prec\delta$. Take only the $i$ with $\mathrm{mdeg}(h_ig_i)=\delta$, and from these $h_i$ only the leading terms: $F=\sum\mathrm{LT}(h_i)\,g_i$. // 情形 B：只看最高的那一层，叫 $F$。
5. All other parts of $f$ are below $\delta$, and $f$ is below $\delta$. So $F$ is below $\delta$ too. // 其他部分和总和都低于 $\delta$，所以 $F$ 也低于 $\delta$，说明顶层抵消了。
6. By the lemma $F$ is a combination of S-polynomials of the $\mathrm{LT}(h_i)\,g_i$. Each of these is a number times $x^\gamma\,S(g_i,g_j)$ for some monomial $x^\gamma$, and it is below $\delta$. // 用引理。乘了单项式以后的 S-多项式，等于原来的 S-多项式乘一个单项式。
7. By assumption, division gives $S(g_i,g_j)=\sum_t a_tg_t$ with every $\mathrm{mdeg}(a_tg_t)\preceq\mathrm{mdeg}(S(g_i,g_j))$. After multiplying by $x^\gamma$ every part is still below $\delta$. // 余数为 $0$，除法又保证中间不冒出更大的项。
8. Replace $F$ in $f$ by this. Now $f$ is written with all parts below $\delta$. That contradicts step 2. // 得到更矮的拼法，矛盾。
9. So case B is impossible, and case A gives the claim for every $f$. By definition $G$ is a Gröbner basis. // 只剩情形 A，证完。

+++

+++ Board version: steps 4 to 8 in formulas // 板书写法（补充）：第 4 到 8 步的公式

Let $M=\{i:\ \mathrm{mdeg}(h_ig_i)=\delta\}$ be the indices of the top layer. Split $f$:
// $M$ 是最高那一层的编号。先把 $f$ 拆成顶层和其余部分。

$$f=\underbrace{\sum_{i\in M}\mathrm{LT}(h_i)\,g_i}_{F}$$ $$+\underbrace{\sum_{i\in M}(h_i-\mathrm{LT}(h_i))\,g_i+\sum_{j\notin M}h_jg_j}_{\text{all}\ \prec\ \delta}$$

By the lemma, with numbers $c_{ij}\in k$:
// 对 $F$ 用关键引理。

$$F=\sum_{i,j\in M}c_{ij}\,S\big(\mathrm{LT}(h_i)g_i,\ \mathrm{LT}(h_j)g_j\big)$$

Both polynomials have the leading monomial $x^\delta$. So
// 两个首项都是 $x^\delta$，代入 S-多项式的公式。

$$S\big(\mathrm{LT}(h_i)g_i,\mathrm{LT}(h_j)g_j\big)$$ $$=\frac{x^\delta}{\mathrm{LT}(g_i)}g_i-\frac{x^\delta}{\mathrm{LT}(g_j)}g_j$$ $$=x^{\gamma_{ij}}\,S(g_i,g_j),\quad x^{\gamma_{ij}}=\frac{x^\delta}{L_{ij}}$$

with $L_{ij}=\mathrm{lcm}(\mathrm{LM}(g_i),\mathrm{LM}(g_j))$. Remainder $0$ gives $S(g_i,g_j)=\sum_t a_{ijt}\,g_t$. Put it in:
// $L_{ij}$ 是两个首项的最小公倍式。余数为 $0$，所以能换成 $g_t$ 的组合，再代回去。

$$F=\sum_{i,j\in M}\sum_{t=1}^s c_{ij}\,x^{\gamma_{ij}}a_{ijt}\,g_t$$

Every part has multidegree $\prec\delta$. This contradicts the choice of $\delta$. $\ \square$
// 每一部分都低于 $\delta$，和“$\delta$ 最小”矛盾。

+++

### The big picture // 宏观视角

An infinite condition becomes a finite test. This is the step that makes the theory computable. Compare with linear algebra: to see whether rows are in echelon form you look at the pivots, not at all linear combinations.
// 从“检查无穷多个”变成“检查有限多对”，理论从此可以上计算机。就像看矩阵是不是阶梯形，只看主元，不用看所有线性组合。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="s1"></div>

<div class="quiz" data-q="s2"></div>

<div class="quiz" data-q="s3"></div>

<div class="quiz" data-q="s4"></div>

### Oral questions // 口试问答

+++ What is the S-polynomial for? // S-多项式是干什么用的？

It cancels the leading terms of two polynomials in the cheapest way and so uncovers hidden leading terms. If all S-polynomials have remainder $0$, nothing is hidden, and we have a Gröbner basis.
// 揭露隐藏的首项；全部余 $0$ 就说明没有隐藏。

+++

+++ Why is it enough to test pairs? // 为什么只检查两两就够？

Every cancellation of several leading terms can be written as a sum of cancellations of two. This is Lemma 2.5.4.
// 任何抵消都能拆成两两抵消。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{s1:{title:T`The idea in three steps // 三步思路`, hints:[
      T`Take $f\in I$ and write $f=h_1g_1+\dots+h_sg_s$. Among all ways to write it, choose the one whose largest leading monomial $x^\delta$ is as **small** as possible. // 在所有写法里，挑“最大的首项尽量小”的那一种。良序保证挑得到。`,
      T`If $\mathrm{mdeg}(f)=\delta$: then $\mathrm{LT}(f)$ is divisible by some $\mathrm{LT}(g_i)$, and we are done. // 没有抵消，直接成功。`,
      T`If $\mathrm{mdeg}(f)\prec\delta$, the terms with $x^\delta$ cancelled. By the lemma, this cancellation is a sum of S-polynomials. // 有抵消，就能拆成 S-多项式。`],
      done:T`<p class="en">Each S-polynomial has remainder $0$, so it can be written with smaller terms. Put this in, and we get a way to write $f$ with a smaller $\delta$. That contradicts our choice. So the second case never happens.<span class="zhn">每个 S-多项式都能换成更小的写法，于是得到比“最小”还小的写法，矛盾。所以只会是第一种情况。</span></p>`}},
  cards:[['s-1',T`Formula of the S-polynomial? // 公式？`,T`$S(f,g)=\frac{L}{\mathrm{LT}(f)}f-\frac{L}{\mathrm{LT}(g)}g,\ L=\mathrm{lcm}(\mathrm{LM}(f),\mathrm{LM}(g))$. // 凑成公倍式，相减。`],
    ['s-2',T`S-pair criterion? // S-对判别法？`,T`$G$ is a Gröbner basis of $\langle G\rangle$ $\iff$ every $S(g_i,g_j)$ has remainder $0$ on division by $G$.`],
    ['s-3',T`Compute $S(x^2+y,\ xy+1)$ in grlex. // 算一个`,T`$L=x^2y$: $\ y(x^2+y)-x(xy+1)=y^2-x$.`]]};

/* ===== Buchberger ===== */
window.LESSONS['l-buchberger'] = {concept:'buchberger', zh:'Buchberger 算法和约化基', en:'Buchberger’s algorithm', minutes:20,
  goal:T`After this lesson you can run Buchberger's algorithm on the lecture example and explain why it stops. // 学完能完整走一遍课堂例子，并说清算法为什么会停。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
A repair loop. Test all pairs. Whenever a remainder is not $0$, something was hidden: add it to the list. Repeat until nothing new appears.
// 一个“修补”循环：检查每一对，余数不是 $0$ 就说明漏了东西，把它补进来。反复做，直到不再冒出新东西。
=> While some $r=\mathrm{Rem}(S(p,q);G)\neq0$: replace $G$ by $G\cup\{r\}$. (2.6.1)

=== What is it for? // 有什么用？
It computes a Gröbner basis of any ideal. Computer algebra systems do this for you, and all later chapters use it.
// 任何理想都能用它算出 Gröbner 基。后面的消元、零点定理和应用都靠它。

=== Why is the result right? // 为什么结果是对的？
We add only members of the ideal, so the ideal does not change. And when it stops, all S-pairs give $0$, which is exactly the test from the last lesson.
// 补进来的都是理想里的成员，所以理想不变。停下来时每一对余数都是 $0$，正好满足上一课的判别法。
=> $\langle G\rangle$ stays $\langle f_1,\dots,f_s\rangle$, and the S-pair criterion holds at the end.

=== Why does it stop? // 为什么会停？
Every new polynomial has a leading term outside the old staircase. So the staircase really grows. But it cannot grow forever.
// 新加的首项都在旧楼梯外面，楼梯每次都真的变大。而楼梯不可能无限变大。
=> $\langle\mathrm{LT}(G)\rangle$ grows strictly each time, and by the ascending chain condition this must end.

=== A small example // 小例子
The lecture example: $x^3-2xy$ and $x^2y-2y^2+x$. The first pair gives $-x^2$. This was hidden, and two more follow.
// 课堂例子：第一对就冒出 $-x^2$，接着又冒出两个。
=> Reduced Gröbner basis (grlex): $\{x^2,\ xy,\ y^2-\tfrac12x\}$.

### Try it: watch the algorithm // 动手：看算法一步步走

Everything is calculated live. Start with the lecture example, then compare "linear": there it is Gaussian elimination.
// 都是现场计算的。先看课堂例子，再看“线性”，你会发现那就是高斯消元。

<div data-w="buch"></div>`},
  {name:'Lecture example 课堂例子', lvl:'must', min:4, html:T`
Do it once by hand. Order: grlex with $x\succ y$. $g_1=x^3-2xy,\ g_2=x^2y-2y^2+x$.
// 自己动笔算一遍，对着看。这是 11 月 30 日和 12 月 1 日课上的例子。

**Round 1.** $L=x^3y$.
$$S(g_1,g_2)=y\,g_1-x\,g_2$$ $$=-2xy^2+2xy^2-x^2=-x^2.$$
Not divisible by $x^3$ or $x^2y$. New: $g_3=-x^2$.
// 除不动，加进来。

**Round 2.** Now test the pairs with $g_3$.
$$S(g_1,g_3)=g_1+x\,g_3=-2xy\quad\Rightarrow\quad g_4=-2xy$$
$$S(g_2,g_3)=g_2+y\,g_3=-2y^2+x$$ $$\Rightarrow\quad g_5=-2y^2+x$$
// 又冒出两个，都加进来。

**Round 3.** All remaining pairs have remainder $0$. For example $S(g_4,g_5)$: $L=xy^2$, and
$$-\tfrac12y\,g_4+\tfrac12x\,g_5=\tfrac12x^2,\ \text{ which } g_3 \text{ divides.}$$
Stop: $\{g_1,\dots,g_5\}$ is a Gröbner basis.
// 剩下的都能除尽，停。

### Clean up: minimal, then reduced // 整理：先极小，再约化

1. **Drop** $g_1$ and $g_2$: their leading terms $x^3$ and $x^2y$ are divisible by $x^2$. The staircase does not change.
2. **Scale** so that the leading coefficients are $1$: $x^2,\ xy,\ y^2-\tfrac12x$. This is a **minimal** Gröbner basis.
3. **Reduce:** no term of any polynomial may be divisible by the leading term of another one. Here it is already true, so it is the **reduced** Gröbner basis.
// ① 首项被别人盖住的扔掉。② 首项系数化成 $1$，得到极小基。③ 每一项都不能被别人的首项整除，得到约化基。

!! For a fixed order every ideal $\neq\{0\}$ has exactly **one** reduced Gröbner basis. (2.6.8)
// 约化 Gröbner 基是唯一的，就像理想的“身份证”。

So two ideals are equal if and only if their reduced Gröbner bases are equal.
// 要比较两个理想，算出约化基看是不是一样就行。

+++ Minimal but not reduced // 极小但不约化的例子

$\{x^2+xy,\ xy\}$ is a minimal Gröbner basis (grlex). But the term $xy$ in the first one is divisible by the second leading term. Reduce: $\{x^2,\ xy\}$.
// 极小只管首项，约化管每一项。

+++`},
  {name:'Why 为什么会停', lvl:'must', min:7, html:T`
**The idea.** Every new polynomial pushes the staircase out by at least one cell. A staircase that must grow every time cannot grow forever.
// 思路：每补进一个多项式，楼梯至少多盖一个格子。每次都必须长大的楼梯，不可能一直长下去。

<div data-w="climb"></div>

<div class="derive" data-d="k1"></div>

+++ Full proof: it stops, and the result is correct // 完整证明：会停，而且结果正确

Start with $G=\{f_1,\dots,f_s\}$ and $I=\langle f_1,\dots,f_s\rangle$.
// 从原来的生成元开始。

**The ideal never changes.**
// 第一点：理想始终不变。

1. $S(g_i,g_j)$ is a combination of members of $G$, so it is in $I$. // S-多项式在理想里。
2. Its remainder $r$ differs from it by another combination, so $r\in I$. // 余数也在理想里。
3. So adding $r$ to $G$ does not change $\langle G\rangle=I$. // 加进来的都是本来就有的东西。

**It stops.**
// 第二点：会停。

1. Let $r\neq0$ be added. No $\mathrm{LT}(g)$ with $g\in G$ divides $\mathrm{LT}(r)$. So $\mathrm{LT}(r)\notin\langle\mathrm{LT}(G)\rangle$. // 新首项在旧楼梯外面。
2. So $\langle\mathrm{LT}(G)\rangle\subsetneq\langle\mathrm{LT}(G\cup\{r\})\rangle$: strictly bigger. // 楼梯严格变大。
3. An infinite run would give an infinite strictly ascending chain of ideals. That contradicts ACC (2.4.7). // 一直不停就和升链条件矛盾。

**The result is a Gröbner basis.** When it stops, all remainders of S-polynomials are $0$. By the S-pair criterion $G$ is a Gröbner basis of $I$.
// 第三点：停下来时，所有 S-多项式的余数都是 $0$，由 S-对判别法，它就是 Gröbner 基。

+++

+++ Full proof: the reduced Gröbner basis is unique (2.6.8) // 完整证明：约化 Gröbner 基唯一

Let $G$ and $H$ be two reduced Gröbner bases of $I$ for the same order.
// 假设有两组约化基。

1. **Same leading terms.** Both sets of leading monomials are the corners of the same staircase $\langle\mathrm{LT}(I)\rangle$. There are no extra ones, because in a reduced basis no leading term divides another. // 首项都是同一个楼梯的拐角，而且没有多余的，所以完全一样。
2. Take $g\in G$ and the $h\in H$ with the same leading term. Then $g-h\in I$, and the leading terms cancel. // 配成一对，相减，首项抵消。
3. Every other term of $g$ and of $h$ is divisible by no corner. For its own corner the reason is that a smaller term cannot be a multiple of a larger one. // 约化的意思就是其他项都不被拐角整除。自己的首项也除不动它们，因为它们更小。
4. So no term of $g-h$ is divisible by a corner. If $g-h\neq0$, its leading term would have to be. Contradiction. // $g-h$ 在理想里，不为 $0$ 时首项一定被拐角整除，矛盾。
5. So $g=h$, and this holds for every pair. // 每一对都相等。

+++

### The big picture // 宏观视角

<div class="scrollx"><table><thead><tr><th></th><th>Gauss</th><th>Euclid</th><th>Buchberger</th></tr></thead><tbody>
<tr><td>Variables 变量</td><td>many</td><td>one</td><td>many</td></tr><tr><td>Degree 次数</td><td>$1$</td><td>any</td><td>any</td></tr>
<tr><td>Basic step 基本动作</td><td>subtract rows to kill a pivot</td><td>subtract a multiple to kill the leading term</td><td>S-polynomial and division</td></tr>
<tr><td>Result 结果</td><td>reduced echelon form</td><td>gcd</td><td>reduced Gröbner basis</td></tr></tbody></table></div>

One algorithm contains both classical ones. The price: the intermediate polynomials can become very large, so real computations are done by a computer.
// 一个算法把两个经典算法都包含进去了。代价是中间结果可能非常大，实际计算要交给计算机。`},
  {name:'Practice 练习与口试', lvl:'must', min:4, html:T`
<div class="quiz" data-q="k1"></div>

<div class="quiz" data-q="k2"></div>

<div class="quiz" data-q="k3"></div>

<div class="quiz" data-q="k4"></div>

### Oral questions // 口试问答

+++ Describe Buchberger's algorithm. // 描述 Buchberger 算法

Start with $G=(f_1,\dots,f_s)$. For every pair compute the S-polynomial and its remainder modulo $G$. Add all non-zero remainders to $G$. Repeat until all remainders are $0$. Then $G$ is a Gröbner basis by the S-pair criterion.
// 四句话：开始、算余数、加进去、停止条件。

+++

+++ Why does it terminate? // 为什么会终止？

The leading term of a non-zero remainder is not in $\langle\mathrm{LT}(G)\rangle$. So this ideal grows strictly each time. By the ascending chain condition, which follows from Hilbert's basis theorem, this can happen only finitely often.
// 楼梯严格变大，升链条件保证有限步。

+++

+++ Minimal and reduced: what is the difference? // 极小和约化的区别？

Both have leading coefficients $1$. Minimal: no leading term is divisible by another leading term. Reduced: no **term at all** is divisible by the leading term of another one. The reduced one is unique, minimal ones are not.
// 极小只看首项，约化看每一项。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{k1:{title:T`Why does Buchberger's algorithm stop? // 为什么会停？`, hints:[
      T`Let $r\neq0$ be a new remainder. What do we know about its terms? // 余数的每一项有什么性质？`,
      T`No term of $r$ is divisible by any $\mathrm{LT}(g)$ with $g\in G$. So $\mathrm{LT}(r)\notin\langle\mathrm{LT}(G)\rangle$. // 首项在旧楼梯外面。`,
      T`After adding $r$ the ideal $\langle\mathrm{LT}(G)\rangle$ is strictly bigger. // 楼梯严格变大。`],
      done:T`<p class="en">This gives a strictly ascending chain of ideals. By the ascending chain condition (2.4.7) it is finite. So after finitely many rounds no new remainder appears, and the algorithm stops.<span class="zhn">严格上升的理想链只能有限长，所以算法一定停。</span></p>`}},
  cards:[['k-1',T`Buchberger's algorithm in one sentence? // 一句话说算法？`,T`Add all non-zero remainders of S-polynomials until none is left. // 冒出来就补进去，直到不再冒。`],
    ['k-2',T`Why does it stop? // 为什么会停？`,T`$\langle\mathrm{LT}(G)\rangle$ grows strictly with each new remainder, and ascending chains of ideals are finite (ACC).`],
    ['k-3',T`Minimal and reduced Gröbner basis? // 极小和约化？`,T`Both: leading coefficient $1$. Minimal: no **leading term** divisible by another one. Reduced: no **term** divisible by another leading term. Reduced is unique.`],
    ['k-4',T`How do you test whether two ideals are equal? // 怎么判断两个理想相等？`,T`Compute both reduced Gröbner bases for the same order and compare. // 约化基是身份证。`]]};

/* ===== 消元 ===== */
window.LESSONS['l-elim'] = {concept:'elim', zh:'消元理想', en:'Elimination ideals', minutes:16,
  goal:T`After this lesson you can solve a system with a lex Gröbner basis and prove the elimination theorem. // 学完会用字典序 Gröbner 基解方程组，并能证明消元定理。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
From all consequences of your equations keep only those that do not mention $x$. That is the first elimination ideal.
// 从方程的全部推论里，只留下完全不提 $x$ 的那些，就是第一个消元理想。
=> $I_\ell=I\cap k[x_{\ell+1},\dots,x_n]$: the members of $I$ without $x_1,\dots,x_\ell$. (3.1.1)

=== What is it for? // 有什么用？
An equation in one unknown can be solved. So we look for one, solve it, and go back step by step.
// 只有一个未知数的方程才好解。先找到这样的方程，解出来，再一步步代回去。

=== Why does lex do this? // 为什么字典序能做到？
In a dictionary all words with "a" come first. In lex, everything with $x$ is bigger than everything without $x$. If the biggest term has no $x$, no term has.
// 字典序里，带 $x$ 的都排在不带 $x$ 的前面。最大的那一项都没有 $x$，其他项就更没有了。
=> $\mathrm{LT}(g)\in k[y,\dots]\ \Rightarrow\ g\in k[y,\dots]$

=== A small example // 小例子
$x+y=3$ and $x-y=1$. Subtract: $2y=2$. This one has no $x$. So $y=1$ and then $x=2$.
// 中学的消元法：相减，$x$ 没了，得 $y=1$，再代回去得 $x=2$。
=> $2y-2\in I_1$ for $I=\langle x+y-3,\ x-y-1\rangle$

### Try it: the shadow on the $y$-axis // 动手：$y$ 轴上的影子

Eliminating $x$ means looking only at the shadows of the points on the $y$-axis.
// 消去 $x$，就是只看交点在 $y$ 轴上的影子。移动直线，看方程和影子一起变。

<div data-w="shadow"></div>`},
  {name:'Method 方法', lvl:'must', min:4, html:T`
1. Choose the lex order. The variable you want to lose first is the **largest** one.
2. Compute a Gröbner basis.
3. Take the polynomial with the fewest variables and solve it.
4. Put each solution into the others and go up.
// ① 选字典序，最想先消的排最前。② 算 Gröbner 基。③ 从变量最少的那个开始解。④ 往上一个个代回去。

### Worked example 1 // 例 1：圆和直线

$x^2+y^2=5,\ x+y=3$ with $x\succ y$. The reduced Gröbner basis is
$$x+y-3,\qquad y^2-3y+2=(y-1)(y-2).$$
So $y=1$ gives $x=2$, and $y=2$ gives $x=1$.
// 第二个不含 $x$，先解它，再代回第一个。上一课的互动图里有完整计算过程。

### Worked example 2 // 例 2：圆和双曲线

$x^2+y^2=5,\ xy=2$ with $x\succ y$. The reduced Gröbner basis is
$$x+\tfrac12y^3-\tfrac52y,\qquad y^4-5y^2+4=(y^2-1)(y^2-4).$$
The second gives $y=\pm1,\pm2$. The first gives exactly one $x$ for each: $(2,1),(-2,-1),(1,2),(-1,-2)$.
// 注意第一个多项式里 $x$ 只有一次，所以每个 $y$ 恰好配一个 $x$。

### Worked example 3: remove a parameter // 例 3：消去参数

$x=t+1,\ y=t^2$. Take $I=\langle x-t-1,\ y-t^2\rangle$ and $t\succ x\succ y$. The basis contains $t-x+1$ and
$$x^2-2x-y+1=(x-1)^2-y.$$
The second one has no $t$: it is the implicit equation $y=(x-1)^2$.
// 把参数 $t$ 排在最前面，不含 $t$ 的那个就是隐式方程。这就是第 2 章里说的隐式化。

!! The variable you want to eliminate must be the largest one in lex.
// 想消谁，就把谁排在最前面。`},
  {name:'Why 消元定理', lvl:'must', min:6, html:T`
<blockquote class="en"><b>Theorem 3.1.4 (Elimination theorem).</b> Let $G$ be a Gröbner basis of $I\neq\{0\}$ with respect to lex. Then $G_\ell:=G\cap k[x_{\ell+1},\dots,x_n]$ is a Gröbner basis of $I_\ell$.</blockquote>

In plain words: compute one Gröbner basis and throw away everything that contains $x_1,\dots,x_\ell$. What is left describes **all** consequences without these variables, not only some of them.
// 人话：算一次 Gröbner 基，把含有前几个变量的扔掉，剩下的就足够描述**全部**不含它们的推论，一个不漏。

**The idea.** In lex the variable $x_1$ is the boss: any monomial with $x_1$ beats every monomial without it. So look at the first term only. If the boss is not even in the first term, he is nowhere in the polynomial.
// 思路：在 lex 里，$x_1$ 是老大，含有它的项一定排在前面。所以只看首项：首项里没有老大，整个多项式里就都没有。

<div class="derive" data-d="e1"></div>

+++ Full proof // 完整证明

Write $R_\ell=k[x_{\ell+1},\dots,x_n]$. So $I_\ell=I\cap R_\ell$ and $G_\ell=G\cap R_\ell$. We must show $\langle\mathrm{LT}(G_\ell)\rangle=\langle\mathrm{LT}(I_\ell)\rangle$.
// $R_\ell$ 是不含前 $\ell$ 个变量的多项式。按定义，要证两个楼梯相等。（$I_\ell=\{0\}$ 时约定空集是它的 Gröbner 基。）

**“$\subseteq$”.** $G\subseteq I$, so $G_\ell\subseteq I_\ell$. The leading terms follow.
// 容易的方向：$G$ 本来就在 $I$ 里。

**“$\supseteq$”.** Let $f\in I_\ell,\ f\neq0$.
// 难的方向：任取 $f$，在 $G_\ell$ 里找一个首项能整除它的。

1. $f\in I$ and $G$ is a Gröbner basis of $I$. So some $g\in G$ has $\mathrm{LT}(g)\mid\mathrm{LT}(f)$. // 先在 $G$ 里找到 $g$。
2. $\mathrm{LT}(f)$ contains none of $x_1,\dots,x_\ell$. A divisor of it contains none either. So $\mathrm{LT}(g)\in R_\ell$. // 因子里不会冒出新的变量。
3. Suppose another term of $g$ contained one of $x_1,\dots,x_\ell$. In lex it would be larger than $\mathrm{LT}(g)$. That is impossible. // 如果后面的项含有老大，它就应该排在首项前面，矛盾。
4. So $g\in R_\ell$, which means $g\in G_\ell$. // 所以 $g$ 留在了 $G_\ell$ 里，证完。

**Where did we use lex?** Only in step 3. For grlex it fails: in $y^2+x$ the leading term $y^2$ has no $x$, but the polynomial has.
// 只有第 3 步用到 lex。换成 grlex 就不对：$y^2+x$ 的首项没有 $x$，后面却有。

+++

### Does every shadow come from a point? // 每个影子都对应真正的点吗？

Not always. For $xy=1$ the first elimination ideal is $\{0\}$, so every $y$ is allowed. But for $y=0$ there is no $x$.
// 不一定。$xy=1$ 消去 $x$ 后没有留下任何条件，$y$ 看起来随便取，可 $y=0$ 时找不到 $x$。

A solution of the smaller system is called a **partial solution**. Whether it extends is the topic of the extension theorem (3.3). The leading coefficients decide: here the coefficient of $x$ is $y$, and it vanishes at $y=0$.
// 小方程组的解叫部分解，能不能补全是 3.3 节的内容。关键是首项系数：这里 $x$ 的系数是 $y$，在 $y=0$ 处消失了。结式那章的“陷阱 1”是同一件事。

### The big picture // 宏观视角

Algebra: intersect the ideal with a smaller ring. Geometry: project the variety onto fewer coordinates. Elimination is the algebra of shadows.
// 代数上是“和小一点的环求交”，几何上是“投影到更少的坐标”。消元就是影子的代数。`},
  {name:'Practice 练习与口试', lvl:'must', min:4, html:T`
<div class="quiz" data-q="e1"></div>

<div class="quiz" data-q="e2"></div>

<div class="quiz" data-q="e3"></div>

<div class="quiz" data-q="e4"></div>

### Oral questions // 口试问答

+++ How do you solve a polynomial system with Gröbner bases? // 怎么用 Gröbner 基解方程组？

Compute a lex Gröbner basis. If there are finitely many solutions over $\mathbb{C}$, it contains a polynomial in the last variable only. Solve it, substitute, and continue with the next variable.
// 提一句前提：解只有有限多个时，一定有只含最后一个变量的多项式。

+++

+++ State the elimination theorem and the key step of its proof. // 消元定理和证明关键

$G\cap k[x_{\ell+1},\dots,x_n]$ is a Gröbner basis of $I_\ell$ for lex. Key step: if the leading term of $g$ contains none of $x_1,\dots,x_\ell$, then no term of $g$ does, because such a term would be larger in lex.
// 关键就是那一句“首项没有，整个就没有”。

+++

+++ Gröbner bases or resultants: compare. // 和结式比较

A Gröbner basis handles any number of polynomials and gives the whole elimination ideal. A resultant handles two polynomials at a time and gives one element of the elimination ideal, by a single determinant.
// 一个全面但重，一个轻便但只给一个元素。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{e1:{title:T`Proof of the elimination theorem // 证明消元定理`, hints:[
      T`$G_\ell\subseteq I_\ell$ is clear. We must show: for every $f\in I_\ell,\ f\neq0$, some $g\in G_\ell$ has a leading term that divides $\mathrm{LT}(f)$. // 要在剩下的 $G_\ell$ 里找到能除 $f$ 首项的。`,
      T`$f\in I$ and $G$ is a Gröbner basis, so some $g\in G$ has $\mathrm{LT}(g)\mid\mathrm{LT}(f)$. // 先在整个 $G$ 里找到一个。`,
      T`$\mathrm{LT}(f)$ contains none of $x_1,\dots,x_\ell$. So $\mathrm{LT}(g)$, which divides it, contains none either. // 首项里没有前几个变量。`],
      done:T`<p class="en">In lex every monomial with one of $x_1,\dots,x_\ell$ is larger than every monomial without them. So no term of $g$ contains them. Hence $g\in G_\ell$.<span class="zhn">首项都没有，更小的项也不可能有。所以 $g$ 就在 $G_\ell$ 里，证完了。</span></p>`}},
  cards:[['e-1',T`What is the $\ell$-th elimination ideal? // 第 $\ell$ 个消元理想？`,T`$I_\ell=I\cap k[x_{\ell+1},\dots,x_n]$: all members of $I$ without $x_1,\dots,x_\ell$. // 不提前几个变量的推论。`],
    ['e-2',T`Elimination theorem? // 消元定理？`,T`For a lex Gröbner basis $G$ of $I$, $G\cap k[x_{\ell+1},\dots,x_n]$ is a Gröbner basis of $I_\ell$.`],
    ['e-3',T`Why does lex eliminate? // 为什么字典序能消元？`,T`Every monomial with $x_1$ is larger than every one without. Leading term without $x_1$ means whole polynomial without $x_1$. // 首项没有，整个就没有。`],
    ['e-4',T`A partial solution that does not extend? // 补不全的例子？`,T`$xy=1$: $I_1=\{0\}$, so $y=0$ is a partial solution, but there is no $x$.`]]};

Object.assign(window.QUIZ, {
  'o1':{type:'mc', q:T`Which monomial is the largest in **lex** with $x\succ y$? // 字典序下谁最大？`, opts:[T`$y^{100}$`,T`$xy$`,T`$x$`], ans:1, why:T`First compare $x$: $0,1,1$. Then $y$: $xy$ beats $x$. The degree $100$ does not matter. // 先比 $x$ 的指数，$y^{100}$ 直接出局。`, hint:T`Compare the exponents of $x$ first. // 先只看 $x$ 的指数。`},
  'o2':{type:'mc', q:T`$f=3xy^2+x^2+5y^4$. What is the leading term in **grlex**? // grlex 下首项是？`, opts:[T`$3xy^2$`,T`$x^2$`,T`$5y^4$`], ans:2, why:T`Total degrees $3,2,4$. The largest wins. In lex it would be $x^2$. // 先比总次数。`, hint:T`Total degree first. // 先比总次数。`},
  'o3':{type:'mc', q:T`$x^3z^2$ and $x^2y^3$ in **grevlex** with $x\succ y\succ z$: who wins? // grevlex 下谁赢？`, opts:[T`$x^3z^2$`,T`$x^2y^3$`], ans:1, why:T`Both have total degree $5$. From the right: $z$ has $2$ and $0$. The smaller one wins. // 总次数打平，从右往左看，$z$ 的指数小的赢。`, hint:T`Tie in the total degree. Now look from the right, and the smaller exponent wins. // 打平后从右看，小的赢。`},
  'o4':{type:'mc', q:T`Why is "smaller degree is bigger" not a monomial order? // 为什么不行？`, opts:[T`$1\succ x\succ x^2\succ\cdots$ never ends // 会无限下降`,T`$x$ and $x^2$ cannot be compared // 比不出大小`,T`It is one // 其实可以`], ans:0, why:T`The set $\{1,x,x^2,\dots\}$ has no smallest element, so it is not a well-ordering. // 违反良序，除法可能停不下来。`, hint:T`Look at all powers of $x$. // 看看 $x$ 的所有次幂。`},
  'd1':{type:'mc', q:T`Divide $x^2y$ by $xy-1$ (lex). What is the remainder? // 余数是？`, opts:[T`$0$`,T`$x$`,T`$1$`,T`$x^2$`], ans:1, why:T`Subtract $x(xy-1)=x^2y-x$. What is left is $x$, and $xy$ does not divide $x$. // 减去 $x$ 倍，剩 $x$，除不动。`, hint:T`What multiple of $xy-1$ starts with $x^2y$? // 乘多少才能让首项变成 $x^2y$？`},
  'd2':{type:'mc', q:T`During the division $\mathrm{LT}(p)$ is divisible by no $\mathrm{LT}(f_i)$. What do you do? // 首项谁都除不动，怎么办？`, opts:[T`Stop // 停下来`,T`Move $\mathrm{LT}(p)$ to the remainder and go on // 挪进余数，继续`,T`Change the order // 换一个序`], ans:1, why:T`Later terms may still be divisible. // 后面的项可能还除得动。`, hint:T`This is the step that is new compared with one variable. // 这是比一元除法多出来的一步。`},
  'd3':{type:'mc', q:T`$F$ is any list of polynomials, and $f$ has remainder $x+1$ on division by $F$. What follows? // 能推出什么？`, opts:[T`$f\notin\langle F\rangle$`,T`$f\in\langle F\rangle$`,T`Nothing about membership // 说明不了在不在理想里`], ans:2, why:T`Only for a Gröbner basis does a non-zero remainder prove $f\notin I$. // 不是 Gröbner 基时，余数不为 $0$ 没有结论。`, hint:T`Think of $xy^2-x$. // 想想 $xy^2-x$ 的例子。`},
  'm1':{type:'num', q:T`How many monomials are **not** in $\langle x^3,\ xy,\ y^2\rangle$? // 有几个单项式不在里面？`, ans:[4], why:T`$1,\ x,\ x^2,\ y$. // 画楼梯，数外面的格子。`, hint:T`Draw the staircase and count the cells outside. // 画出楼梯，数没盖住的格子，别忘了 $1$。`},
  'm2':{type:'mc', q:T`Which generator of $\langle x^2,\ x^3y,\ y^2,\ xy^3\rangle$ do you need? // 真正需要的是哪些？`, opts:[T`$x^2$ and $y^2$`,T`$x^3y$ and $xy^3$`,T`all four // 四个都要`], ans:0, why:T`$x^2$ divides $x^3y$, and $y^2$ divides $xy^3$. // 另外两个被盖住了。`, hint:T`Which ones are divisible by another one? // 谁能被别人整除？`},
  'm3':{type:'mc', q:T`Is $x^3y+xy$ in $\langle x^2,\ y^3\rangle$? // 在不在里面？`, opts:['yes 在','no 不在'], ans:1, why:T`$x^3y$ is, but $xy$ is not divisible by $x^2$ or $y^3$. In a monomial ideal **every** term must be in it. // 单项式理想里，要每一项都在才行。`, hint:T`Check each term separately. // 一项一项检查。`},
  'b1':{type:'mc', q:T`Is $\{x+y,\ x\}$ a Gröbner basis (lex, $x\succ y$)? // 是 Gröbner 基吗？`, opts:['yes 是','no 不是'], ans:1, why:T`$(x+y)-x=y$ is in the ideal, but $x$ does not divide $y$. A Gröbner basis is $\{x,y\}$. // 藏着 $y$。这正是高斯消元要做的事。`, hint:T`Subtract the two. // 两个相减试试。`},
  'b2':{type:'mc', q:T`$G$ is a Gröbner basis of $I$ and $\mathrm{Rem}(f;G)=x+1$. What follows? // 能推出什么？`, opts:[T`$f\notin I$`,T`$f\in I$`,T`nothing // 没有结论`], ans:0, why:T`With a Gröbner basis, members of $I$ always have remainder $0$. // 和上一课那题对比：这次有 Gröbner 基，就有结论。`, hint:T`$f\in I\iff\mathrm{Rem}(f;G)=0$`},
  'b3':{type:'mc', q:T`What does Hilbert's basis theorem say? // 希尔伯特基定理说什么？`, opts:[T`Every ideal has one generator // 只需一个生成元`,T`Every ideal has finitely many generators // 有有限个生成元`,T`Every ideal is finite // 理想是有限集`], ans:1, why:T`One generator is enough only in $k[x]$. // 只有一个变量时才能只用一个。`, hint:T`Think of $\langle x,y\rangle$. // 想想 $\langle x,y\rangle$。`},
  'b4':{type:'mc', q:T`Which inclusion holds for **every** set of generators $g_i$ of $I$? // 哪个包含关系总成立？`, opts:[T`$\langle\mathrm{LT}(g_i)\rangle\subseteq\langle\mathrm{LT}(I)\rangle$`,T`$\langle\mathrm{LT}(I)\rangle\subseteq\langle\mathrm{LT}(g_i)\rangle$`], ans:0, why:T`The $g_i$ are members of $I$. The other direction is the special property of a Gröbner basis. // 看得见的楼梯总在真正的楼梯里面。`, hint:T`The generators themselves belong to $I$. // 生成元自己就在 $I$ 里。`},
  's1':{type:'mc', q:T`$S(x^2-y,\ xy-1)=$ ? (grlex)`, opts:[T`$-y^2+x$`,T`$x-1$`,T`$x^2y-y^2$`,T`$y^2+x$`], ans:0, why:T`$y(x^2-y)-x(xy-1)=-y^2+x$. // 公倍式是 $x^2y$。`, hint:T`$L=x^2y$. Multiply by $y$ and by $x$. // 分别乘 $y$ 和 $x$。`},
  's2':{type:'mc', q:T`What is the lcm of $x^3y$ and $xy^4z$? // 最小公倍式？`, opts:[T`$xy$`,T`$x^3y^4z$`,T`$x^4y^5z$`], ans:1, why:T`Take the larger exponent of each variable: $3,4,1$. // 每个变量取大的，不是相加。`, hint:T`Maximum, not sum. // 取最大值，不是求和。`},
  's3':{type:'mc', q:T`How many S-polynomials do you test for four generators? // 四个生成元要检查几对？`, opts:['4','6','12'], ans:1, why:T`$\binom42=6$ pairs. $S(g,f)=-S(f,g)$ gives nothing new. // 顺序反过来只差一个负号。`, hint:T`Count pairs without order. // 不分先后数对子。`},
  's4':{type:'mc', q:T`$G=\{x^2+1,\ y^3-y\}$ in grlex. Is it a Gröbner basis? // 是不是？`, opts:['yes 是','no 不是'], ans:0, why:T`The leading monomials $x^2$ and $y^3$ have no common variable, so the remainder of the only S-polynomial is $0$. // 首项没有公共变量，直接判定。`, hint:T`Look at the leading monomials. // 看两个首项有没有公共变量。`},
  'k1':{type:'mc', q:T`Buchberger's algorithm finds the remainder $r\neq0$. What do you do? // 余数不为 $0$，怎么办？`, opts:[T`Replace one of the two polynomials by $r$ // 换掉其中一个`,T`Add $r$ to $G$ // 把 $r$ 加进 $G$`,T`Stop: there is no Gröbner basis // 停，没有 Gröbner 基`], ans:1, why:T`We only add. Removing comes at the end. // 过程中只加不减，最后再整理。`, hint:T`$r$ is in the ideal and has a new leading term. // $r$ 在理想里，首项是新的。`},
  'k2':{type:'mc', q:T`Reduced Gröbner basis of $\langle x+2y-4,\ x-y-1\rangle$ (lex)? // 约化基是？`, opts:[T`$\{x-2,\ y-1\}$`,T`$\{x+2y-4,\ y-1\}$`,T`$\{x+2y-4,\ x-y-1\}$`], ans:0, why:T`Subtract: $3y-3$, so $y-1$. Then reduce the first one: $x-2$. The second answer is minimal but not reduced. // 就是高斯消元化成最简阶梯形。`, hint:T`Do Gaussian elimination until each equation has one unknown. // 按高斯消元一直化到底。`},
  'k3':{type:'mc', q:T`Which part of the theory guarantees that the algorithm stops? // 靠什么保证会停？`, opts:[T`The S-pair criterion // S-对判别法`,T`The ascending chain condition // 升链条件`,T`The elimination theorem // 消元定理`], ans:1, why:T`The S-pair criterion guarantees that the result is right. // 判别法保证结果对，升链条件保证会停。`, hint:T`Which one speaks about "cannot grow forever"? // 哪个说的是“不能一直变大”？`},
  'k4':{type:'mc', q:T`Two ideals have different reduced Gröbner bases for the same order. What follows? // 同一个序下约化基不同，说明？`, opts:[T`The ideals are different // 理想不同`,T`Nothing // 说明不了什么`,T`One of the bases is wrong // 有一个算错了`], ans:0, why:T`The reduced Gröbner basis is unique. // 约化基唯一，不同就说明理想不同。`, hint:T`How many reduced Gröbner bases does an ideal have? // 一个理想有几组约化基？`},
  'e1':{type:'num', q:T`A lex Gröbner basis is $\{x-y^2+1,\ y^2-4\}$. What are the solutions for $x$? (one value) // $x$ 等于多少？`, ans:[3], why:T`$y=\pm2$, so $y^2=4$ and $x=3$ in both cases. The points are $(3,2)$ and $(3,-2)$. // 两个 $y$ 对应同一个 $x$。`, hint:T`Solve the second one first, then go back. // 先解不含 $x$ 的那个。`},
  'e2':{type:'mc', q:T`You want to eliminate $t$ from $x=t^2,\ y=t^3$. Which order do you choose? // 要消去 $t$，选哪个序？`, opts:[T`lex with $x\succ y\succ t$`,T`lex with $t\succ x\succ y$`,T`grlex with $t\succ x\succ y$`], ans:1, why:T`The variable to eliminate must be the largest, and in lex it beats everything without it. // 想消谁，谁排最前。grlex 先看总次数，没有这个性质。`, hint:T`Which variable should disappear? // 要消失的变量排在哪里？`},
  'e3':{type:'mc', q:T`Which polynomial is in $I_1$ for $I=\langle x^2+y^2-5,\ x-y-1\rangle$, $x\succ y$? // 哪个属于第一个消元理想？`, opts:[T`$x-y-1$`,T`$2y^2+2y-4$`,T`$y^2-5$`], ans:1, why:T`Put $x=y+1$ into the circle: $2y^2+2y-4$. $x-y-1$ contains $x$, and $y^2-5$ is not in $I$. // 要满足两条：在理想里，而且不含 $x$。`, hint:T`It must be a consequence **and** contain no $x$. // 既是推论，又不含 $x$。`},
  'e4':{type:'mc', q:T`$xy=1,\ xz=1$. The partial solution $y=z=0$ satisfies $y-z=0$. Does it extend? // $y=z=0$ 能补出 $x$ 吗？`, opts:['yes 能','no 不能'], ans:1, why:T`$x\cdot0=1$ is impossible. The coefficients of $x$ are $y$ and $z$, and both vanish. // $x$ 的系数同时为 $0$，就补不出来。`, hint:T`Put $y=0$ into $xy=1$. // 代进去看看。`}
});
}

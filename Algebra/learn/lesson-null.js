/* 主题 5：希尔伯特零点定理（德语讲义第 4 章，不可约部分来自 5.1）。例子是自己编的，结果用 SymPy 核对过。 */
{
const T = String.raw;

Object.assign(window.CHAPTERS, {'ch-null': {topic:'nss', zh:'希尔伯特零点定理', en:'Hilbert’s Nullstellensatz', de:'Hilbertscher Nullstellensatz', lessons:['l-weakns','l-strongns','l-dict','l-zariski'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
So far we went from equations to pictures: an ideal $I$ gives a variety $V(I)$. Now we go back. How much of the ideal can we read off from the picture?
// 前面是从方程到图形：理想 $I$ 给出簇 $V(I)$。现在反过来问：只看图形，能找回多少方程？
=> Compare $I$ with $I(V(I))$: the polynomials that are $0$ on all solutions of $I$. // 拿 $I$ 和 $I(V(I))$ 比较，后者是“在所有解上都为 $0$”的多项式。

=== What is it for? // 有什么用？
It turns questions about points into calculations with polynomials. "Is there a solution?" becomes "is $1$ in the ideal?".
// 把关于点的问题变成多项式的计算。“有没有解”变成“$1$ 在不在理想里”，用 Gröbner 基就能算。

### Three questions, three answers // 三个问题，三个答案

<div class="scrollx"><table class="map"><thead><tr><th>Question 问题</th><th>Answer over $\mathbb{C}$ 在复数上的答案</th><th>Name 名字</th></tr></thead><tbody>
<tr><td>When is there no solution?<span class="zhn">什么时候无解？</span></td><td>exactly when $1\in I$<span class="zhn">能推出 $1=0$ 的时候</span></td><td>weak Nullstellensatz<span class="zhn">弱零点定理</span></td></tr>
<tr><td>Which $f$ are $0$ on all solutions?<span class="zhn">哪些 $f$ 在所有解上为 $0$？</span></td><td>those with $f^m\in I$ for some $m$<span class="zhn">某个幂在 $I$ 里的那些</span></td><td>strong Nullstellensatz<span class="zhn">强零点定理</span></td></tr>
<tr><td>Which ideals match varieties one to one?<span class="zhn">哪些理想和簇一一对应？</span></td><td>the radical ideals<span class="zhn">根理想</span></td><td>dictionary<span class="zhn">代数和几何的词典</span></td></tr></tbody></table></div>

**The word.** Null = zero, Stelle = place, Satz = theorem: the theorem about the places where polynomials are zero.
// 名字拆开看：Null 是零，Stelle 是位置，Satz 是定理。

!! The theorems need an algebraically closed field such as $\mathbb{C}$. Over $\mathbb{R}$ they are false: $x^2+1=0$ has no real solution, but $1\notin\langle x^2+1\rangle$.
// 这一章的定理要求代数闭域，比如复数。在实数上不成立，记住 $x^2+1$ 这个反例。`}});

window.LESSONS['l-weakns'] = {concept:'weakns', zh:'弱零点定理', en:'When is there no solution?', minutes:20,
  goal:T`After this lesson you can prove that a system has no solution with one line, and say why this always works over $\mathbb{C}$. // 学完能用一行式子证明方程组无解，并说清为什么在复数上总能做到。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
Add and multiply the equations until you get $1=0$. If you can, there is no solution. The theorem says: over $\mathbb{C}$ this is the **only** way to have no solution.
// 把方程乘多项式再相加，如果能得到 $1=0$，就无解。定理说的是：在复数上，凡是无解，都一定能这样推出 $1=0$。
=> $V(I)=\emptyset\iff1\in I$. // 没有解，当且仅当 $1$ 在理想里。

=== A small example // 小例子
$x+y=1$ and $x+y=3$: two parallel lines. Subtract the equations: $0=2$. Divide by $2$: $0=1$.
// 两条平行线。两式相减得 $0=2$，再除以 $2$ 就是 $0=1$。高斯消元里出现“$0=2$”这一行，就是这件事。
=> $1=\tfrac12(x+y-1)-\tfrac12(x+y-3)$, so $1\in\langle x+y-1,\ x+y-3\rangle$.

=== What is it for? // 有什么用？
To show that a solution exists, you show one. But how do you show that **no** point works? You cannot test infinitely many points. One formula for $1$ is enough.
// 有解，拿出一个解就行。无解怎么证明？点有无穷多个，试不完。写出一个等于 $1$ 的式子就够了，别人只要展开验算。
=> $1=h_1f_1+\dots+h_sf_s$ is called a **certificate** of unsolvability. // 这个式子是“无解的证据”。

=== Why does it work? // 为什么成立？
Easy direction: at a solution every $f_i$ is $0$, so the right side is $0$. But the left side is $1$. So there is no solution.
// 容易的方向：如果有解，把解代进去，右边全是 $0$，左边却是 $1$，矛盾。难的方向是：无解时，为什么一定找得到这个式子。
=> The hard direction needs $\mathbb{C}$: every non-constant polynomial in one variable has a root. // 难的方向要用到代数基本定理。

### The certificate, three times // 三个“证据”

<div class="scrollx"><table class="map"><thead><tr><th>System 方程组</th><th>Why no solution 为什么无解</th><th>Certificate 证据</th></tr></thead><tbody>
<tr><td>$x=0,\ \ xy-1=0$</td><td>$0\cdot y=1$ is impossible</td><td>$1=y\cdot x-1\cdot(xy-1)$</td></tr>
<tr><td>$x^2-1=0,\ \ x^2-4=0$</td><td>$x^2$ cannot be $1$ and $4$</td><td>$1=\tfrac13(x^2-1)-\tfrac13(x^2-4)$</td></tr>
<tr><td>$x^2-y=0,\ \ x-3=0,\ \ y-4=0$</td><td>$3^2\neq4$</td><td>$5=(x^2-y)-(x+3)(x-3)+(y-4)$, then divide by $5$</td></tr></tbody></table></div>

!! No solution over $\mathbb{C}$ $\iff$ $1\in I$ $\iff$ the reduced Gröbner basis is $\{1\}$.
// 复数上无解，就是 $1\in I$，就是约化 Gröbner 基等于 $\{1\}$。`},
  {name:'Definition 定理和方法', lvl:'must', min:5, html:T`
### The weak Nullstellensatz (4.2.2) // 弱零点定理

For every ideal $I\subseteq\mathbb{C}[x_1,\dots,x_n]$ these are equivalent:
(i) $V(I)=\emptyset$. (ii) $I=\mathbb{C}[x_1,\dots,x_n]$. (iii) $1\in I$.
// 三句话说的是同一件事。

<div class="scrollx"><table class="map"><thead><tr><th>Statement 原话</th><th>In words 意思</th></tr></thead><tbody>
<tr><td>$V(I)=\emptyset$</td><td>the equations have no common solution in $\mathbb{C}^n$<span class="zhn">这些方程在复数上没有公共解</span></td></tr>
<tr><td>$I=\mathbb{C}[x_1,\dots,x_n]$</td><td>every polynomial follows from the equations<span class="zhn">什么多项式都能推出来</span></td></tr>
<tr><td>$1\in I$</td><td>the equations lead to $1=0$<span class="zhn">能推出 $1=0$</span></td></tr></tbody></table></div>

**Why (ii) and (iii) are the same.** If $1\in I$, then $f=f\cdot1\in I$ for every polynomial $f$.
// $1$ 在里面，乘上任何 $f$ 还在里面，所以什么都在里面。

### The test, step by step // 判断有没有解的步骤

1. Compute the reduced Gröbner basis of $I$. Any monomial order works. // 算约化 Gröbner 基，哪种单项式序都行。
2. It is $\{1\}$: no solution in $\mathbb{C}^n$. // 等于 $\{1\}$：复数上无解。
3. It is anything else: there is a solution in $\mathbb{C}^n$. // 不等于 $\{1\}$：复数上有解。

**Example.** $f_1=xy-1$ and $f_2=x$. The S-polynomial is $f_1-y\,f_2=-1$. A constant! So the basis is $\{1\}$.
// 例：算一次 S-多项式就出现常数，所以基是 $\{1\}$，无解。

### What goes wrong over $\mathbb{R}$ // 在实数上为什么不行？

<div class="scrollx"><table class="map"><thead><tr><th>$I=\langle x^2+1\rangle$</th><th>over $\mathbb{R}$ 实数</th><th>over $\mathbb{C}$ 复数</th></tr></thead><tbody>
<tr><td>solutions 解</td><td>none 没有</td><td>$i$ and $-i$</td></tr>
<tr><td>is $1\in I$?</td><td>no: multiples of $x^2+1$ have degree $\ge2$ or are $0$<span class="zhn">不在：倍数的次数至少是 $2$，或者是 $0$</span></td><td>no 不在</td></tr>
<tr><td>does the theorem hold? 定理对吗</td><td><b>no</b> 不对</td><td>yes 对</td></tr></tbody></table></div>

!! $1\in I$ always means "no solution", over every field. The converse needs an algebraically closed field.
// $1\in I$ 推出无解，在任何域上都对。反过来推，才需要代数闭域。

+++ One variable: this is the gcd // 只有一个变量时：就是最大公因式

In $\mathbb{C}[x]$ every ideal has one generator: $\langle f,g\rangle=\langle\gcd(f,g)\rangle$. A common root of $f$ and $g$ is a root of the gcd.
// 一个变量时，理想由最大公因式生成，公共根就是最大公因式的根。

- $x^2-1$ and $x^2-4$: the gcd is $1$, so there is no common root. // 最大公因式是 $1$，没有公共根。
- $x^2-1$ and $x^2-3x+2$: the gcd is $x-1$, so $x=1$ is the common root. // 最大公因式是 $x-1$，公共根是 $1$。

+++`},
  {name:'Why 证明', lvl:'use', min:6, html:T`
Only one direction is hard: **if $1\notin I$, then there is a solution**.
// 只有这个方向难：$1$ 不在 $I$ 里，就一定有解。

**The idea.** Choose numbers for the variables one at a time, last variable first. Choose so that $1$ never gets into the ideal.
// 核心想法：从最后一个变量开始，一个一个地代入数。每次都挑一个“不会让 $1$ 跑进理想”的数。

+++ Step 1. One variable // 第一步：只有一个变量

$I=\langle g\rangle\subseteq\mathbb{C}[x]$ and $1\notin I$. Then $g$ is $0$ or not constant.
// 一个变量的理想只有一个生成元 $g$。$1$ 不在里面，说明 $g$ 不是非零常数。

By the Fundamental Theorem of Algebra $g$ has a root $a$. So $a\in V(I)$.
// 代数基本定理：非常数多项式在复数上有根。这里用到了 $\mathbb{C}$，实数上这一步就断了。

+++

+++ Step 2. From $n$ variables to $n-1$ (Lemma 4.2.1) // 第二步：从 $n$ 个变量变成 $n-1$ 个

**Lemma.** If $1\notin I$, there is a number $a$ such that $1$ is still not in the ideal after putting $x_n=a$.
// 引理：总有一个数 $a$，把 $x_n=a$ 代进所有多项式以后，$1$ 还是不在里面。

<div class="scrollx"><table class="map"><thead><tr><th>$I=\langle(y-1)(y-2),\ x(y-1)-1\rangle$</th><th>What is left 剩下什么</th><th>Good choice? 能选吗</th></tr></thead><tbody>
<tr><td>$y=5$</td><td>$12$ and $4x-1$</td><td>no: $12$ is a constant 不能</td></tr>
<tr><td>$y=1$</td><td>$0$ and $-1$</td><td>no: $-1$ is a constant 不能</td></tr>
<tr><td>$y=2$</td><td>$0$ and $x-1$</td><td>yes, then $x=1$ 能</td></tr></tbody></table></div>

A bad choice leaves a non-zero constant, that is $1$. The lemma says: not all choices are bad.
// 选得不好，就会剩下非零常数，也就是 $1$ 跑进来了。引理保证：不会每个数都不好。

+++

+++ Step 3. Repeat until no variable is left // 第三步：重复，直到没有变量

After $n$ rounds we have numbers $a_1,\dots,a_n$, and $1$ is still not in the ideal. But now the "polynomials" are only numbers.
// 做完 $n$ 轮，所有变量都变成了数，剩下的“多项式”只是一些数，而且里面没有 $1$。

If one of these numbers were $c\neq0$, then $\tfrac1c\cdot c=1$ would be in the ideal. So they are all $0$: $f(a_1,\dots,a_n)=0$ for all $f\in I$.
// 只要有一个非零数 $c$，除以 $c$ 就得到 $1$。所以全是 $0$，也就是 $(a_1,\dots,a_n)$ 是解。证完。

+++

+++ Why the lemma is true // 引理为什么对？（了解即可）

**Case 1: $I$ contains a polynomial $f\neq0$ in $x_n$ alone.** Write $f=(x_n-b_1)^{m_1}\cdots(x_n-b_r)^{m_r}$. Suppose every $b_i$ is a bad choice.
// 情况一：$I$ 里有只含 $x_n$ 的非零多项式。只有它的根 $b_i$ 才可能是好的选择。假设每个根都不好。

1. Bad means: there is $B_i\in I$ that becomes $1$ for $x_n=b_i$. // 不好，就是有个 $B_i\in I$，代入 $b_i$ 后变成 $1$。
2. So $1-B_i$ becomes $0$ for $x_n=b_i$. Hence $x_n-b_i$ divides $1-B_i$. // 所以 $1-B_i$ 能被 $x_n-b_i$ 整除。
3. Multiply: $f$ divides $\prod(1-B_i)^{m_i}$. So this product lies in $I$. // 全部乘起来，能被 $f$ 整除，所以在 $I$ 里。
4. Expand it: $1$ plus terms that contain some $B_i$, so terms from $I$. Hence $1\in I$. Contradiction. // 展开得到 $1$ 加上一些 $I$ 里的东西，于是 $1\in I$，矛盾。

**Case 2: there is no such polynomial.** Take a lex Gröbner basis $g_1,\dots,g_t$. Look at each $g_i$ as a polynomial in $x_1,\dots,x_{n-1}$. Its leading coefficient $c_i(x_n)$ has only finitely many roots.
// 情况二：没有这样的多项式。取字典序 Gröbner 基，把 $x_n$ 看成系数的一部分，首项系数 $c_i(x_n)$ 只有有限个根。

Choose $a$ that is no root of any $c_i$. After $x_n=a$ all leading terms survive, and the $g_i(x,a)$ are still a Gröbner basis (this uses 4.1.1). None of them is a constant, so $1$ is not in the ideal.
// 选一个避开所有根的 $a$。代入后首项都还在，而且仍然是 Gröbner 基（讲义用 4.1.1 证明）。里面没有常数，所以 $1$ 不在理想里。例：$I=\langle xy-1\rangle$，首项系数是 $y$，只要不选 $a=0$ 就行。

+++

!! Fix the variables one after another and keep $1$ outside. At the end only zeros are left, and this is a solution.
// 考试时就讲这一句：一个一个固定变量，始终不让 $1$ 进来，最后只剩 $0$，就得到了解。`},
  {name:'Practice 练习与口试', lvl:'must', min:4, html:T`
<div class="derive" data-d="n1"></div>

<div class="quiz" data-q="ns1"></div>

<div class="quiz" data-q="ns2"></div>

<div class="quiz" data-q="ns3"></div>

<div class="quiz" data-q="ns4"></div>

### Oral questions // 口试问答

+++ State the weak Nullstellensatz. Why do we need $\mathbb{C}$? // 说出弱零点定理。为什么要用复数？

For an ideal $I\subseteq\mathbb{C}[x_1,\dots,x_n]$: $V(I)=\emptyset$ if and only if $1\in I$. Over $\mathbb{R}$ it fails: $x^2+1$ has no real root, but $1\notin\langle x^2+1\rangle$. The proof uses that non-constant polynomials have roots.
// 定理加反例，再说一句证明里哪里用到了复数。

+++

+++ How do you decide with a computer whether a system has a solution? // 怎么用电脑判断有没有解？

Compute the reduced Gröbner basis. There is no solution over $\mathbb{C}$ exactly when it is $\{1\}$.
// 算约化 Gröbner 基，看它是不是 $\{1\}$。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{n1:{title:T`Find a certificate for $xy=1,\ \ x^2=0$ // 给这个方程组找一个“无解的证据”`, hints:[
      T`$x^2=0$ gives $x=0$, and then $xy=0\neq1$. So there is no solution, and $1$ must be a combination. // 先看清楚它确实无解。`,
      T`Which multiple of $x^2$ is built from $xy$? Try $x^2y^2=(xy)^2$. // 想办法把 $x^2$ 和 $xy$ 联系起来。`,
      T`$(xy)^2-1=(xy-1)(xy+1)$. // 平方差公式。`],
      done:T`$$1=y^2\cdot x^2-(xy+1)(xy-1)$$<p class="en">Expand to check: $x^2y^2-(x^2y^2-1)=1$.<span class="zhn">展开验算，正好是 $1$。下一课证明强零点定理时，会再次看到这个式子。</span></p>`}},
  cards:[['ns-1',T`Weak Nullstellensatz? // 弱零点定理？`,T`Over $\mathbb{C}$: $V(I)=\emptyset\iff1\in I$. // 无解，当且仅当能推出 $1=0$。`],
    ['ns-2',T`Counterexample over $\mathbb{R}$? // 实数上的反例？`,T`$I=\langle x^2+1\rangle$: no real solution, but $1\notin I$. // 没有实数解，$1$ 也不在里面。`],
    ['ns-3',T`Test for "no solution" with a Gröbner basis? // 怎么用 Gröbner 基判断无解？`,T`The reduced Gröbner basis is $\{1\}$. // 约化基等于 $\{1\}$。`],
    ['ns-4',T`Idea of the proof in one sentence? // 证明思路一句话？`,T`Put in numbers for the variables one by one so that $1$ never enters the ideal. // 一个一个代入数，始终不让 $1$ 进来。`]]};

window.LESSONS['l-strongns'] = {concept:'strongns', zh:'强零点定理和根理想', en:'Which polynomials are zero on all solutions?', minutes:22,
  goal:T`After this lesson you can explain what the radical is, compute it in easy cases, and prove the strong Nullstellensatz with the extra-variable trick. // 学完能讲清根理想，会算简单的例子，并能用“多加一个变量”的办法证明强零点定理。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
$f$ is $0$ at every solution of the system. Does $f$ then follow from the equations? Almost: a **power** of $f$ does.
// $f$ 在所有解上都等于 $0$，它能不能从方程推出来？几乎可以：$f$ 自己不一定，但它的某个幂一定可以。
=> $f\in I(V(I))\iff f^m\in I$ for some $m\ge1$. // 在所有解上为 $0$，当且仅当某个幂在 $I$ 里。

=== A small example // 小例子
$x^2=0$ has only the solution $x=0$. The polynomial $x$ is $0$ there. But $x\notin\langle x^2\rangle$, because every multiple of $x^2$ has degree at least $2$ or is $0$. The square is in: $x^2\in\langle x^2\rangle$.
// $x^2=0$ 只有解 $x=0$，多项式 $x$ 在那里为 $0$。但 $x$ 不是 $x^2$ 的倍数，所以不在理想里。平方以后就在了。
=> The picture forgets multiplicity: $V(x)=V(x^2)=\{0\}$. // 图形看不出重数：$x=0$ 和 $x^2=0$ 的解一样。

=== What is it for? // 有什么用？
It tells exactly which ideals give the same picture. All these ideals have the same **radical**.
// 它说清楚了哪些理想画出来是同一个图形：根理想相同的那些。
=> $\sqrt I=\{f:\ f^m\in I\text{ for some }m\ge1\}$ and $I(V(I))=\sqrt I$. // $\sqrt I$ 读作 the radical of I，叫 $I$ 的根理想。

=== Why does it work? // 为什么成立？
Easy direction: if $f(a)^m=0$ for a number $f(a)$, then $f(a)=0$. In a field a power is $0$ only when the number is $0$.
// 容易的方向：一个数的 $m$ 次方是 $0$，这个数就是 $0$。难的方向，用上一课的弱零点定理来证。
=> Hard direction: add the equation $1-y\,f=0$. It says "$f\neq0$". Then nothing is left. // 难的方向：多加一个方程，意思是“$f$ 不等于 $0$”，方程组就无解了。

### Try it: take powers of $x+y$ until they fall into $I=\langle x^2,\ y^3\rangle$ // 动手：把 $x+y$ 一直乘方，直到掉进 $I$

<div data-w="power"></div>

!! The variety does not see exponents. The radical removes them from the ideal.
// 簇看不见重数，根理想就是把理想里多余的次数去掉。`},
  {name:'Definition 定义与方法', lvl:'must', min:5, html:T`
### The radical (4.3.4) // 根理想的定义

$$\begin{aligned}\sqrt I:=\{f\in k[x_1,\dots,x_n]:\ &f^m\in I\\&\text{for some }m\in\mathbb{Z}_{>0}\}\end{aligned}$$

<div class="scrollx"><table class="map"><thead><tr><th>Symbols 符号</th><th>In words 意思</th><th>Example $I=\langle x^2,y^3\rangle$</th></tr></thead><tbody>
<tr><td>$f^m\in I$</td><td>some power of $f$ is in $I$<span class="zhn">$f$ 的某个幂在 $I$ 里</span></td><td>$(x+y)^4\in I$</td></tr>
<tr><td>for some $m\in\mathbb{Z}_{>0}$</td><td>$m$ is a positive integer and may depend on $f$<span class="zhn">$m$ 是正整数，不同的 $f$ 可以用不同的 $m$</span></td><td>$m=2$ for $x$, $m=3$ for $y$, $m=4$ for $x+y$</td></tr>
<tr><td>$\sqrt I$</td><td>all these $f$ together<span class="zhn">所有这样的 $f$</span></td><td>$\langle x,y\rangle$</td></tr></tbody></table></div>

$I$ is called a **radical ideal** if $I=\sqrt I$. Always $I\subseteq\sqrt I$: take $m=1$.
// 如果开根以后没有变，$I$ 就叫根理想。$I$ 总是包含在 $\sqrt I$ 里，取 $m=1$ 就行。

### How to compute it in easy cases // 简单情况怎么算

<div class="scrollx"><table class="map"><thead><tr><th>Type 类型</th><th>Rule 做法</th><th>Example 例子</th></tr></thead><tbody>
<tr><td>one variable<br>一个变量</td><td>every root once<br>每个根只留一次</td><td>$\sqrt{\langle x^3(x-2)^2\rangle}=\langle x(x-2)\rangle$</td></tr>
<tr><td>monomials<br>单项式</td><td>every exponent becomes $1$<br>指数都改成 $1$</td><td>$\sqrt{\langle x^2,\ y^3\rangle}=\langle x,y\rangle$<br>$\sqrt{\langle x^2y\rangle}=\langle xy\rangle$</td></tr></tbody></table></div>

### The strong Nullstellensatz, three times // 强零点定理的三种说法

<div class="scrollx"><table class="map"><thead><tr><th>No. 编号</th><th>Statement over $\mathbb{C}$</th><th>Read it as 怎么读</th></tr></thead><tbody>
<tr><td>4.3.1</td><td>$f\in I(V(f_1,\dots,f_s))\iff f^m\in\langle f_1,\dots,f_s\rangle$ for some $m$</td><td>with equations<br>用方程说</td></tr>
<tr><td>4.3.3</td><td>$f\in I(V(I))\iff f^m\in I$ for some $m$</td><td>with an ideal<br>用理想说</td></tr>
<tr><td>4.3.7</td><td>$I(V(I))=\sqrt I$</td><td>short form<br>最短的说法</td></tr></tbody></table></div>

!! Learn the short form: $I(V(I))=\sqrt I$. Go from the ideal to the picture and back: you get the radical.
// 背最短的：从理想到图形，再回到理想，得到的是根理想。

### Test: is $f\in\sqrt I$? (4.4.2) // 怎么判断 $f$ 在不在根理想里？

$$f\in\sqrt{\langle f_1,\dots,f_s\rangle}\iff1\in\langle f_1,\dots,f_s,\ 1-yf\rangle$$

Here $y$ is a new variable. So: compute one Gröbner basis and look whether it is $\{1\}$. You do not have to guess $m$.
// $y$ 是新加的变量。算一次 Gröbner 基，看是不是 $\{1\}$，不用去猜 $m$ 是几。`},
  {name:'Why 证明', lvl:'must', min:7, html:T`
### The strong theorem from the weak one // 从弱零点定理推出强零点定理

Let $f$ be $0$ on all solutions of $f_1=\dots=f_s=0$. We want $f^m\in\langle f_1,\dots,f_s\rangle$. If $f=0$, there is nothing to do.
// 已知 $f$ 在所有解上为 $0$，要证某个幂在理想里。$f$ 是零多项式时显然成立，下面设 $f\neq0$。

**The idea.** The condition says: "all $f_i=0$ and $f\neq0$" is impossible. The weak theorem is about impossible systems. So write "$f\neq0$" as an equation.
// 核心想法：条件说的是“$f_i$ 全为 $0$，同时 $f\neq0$”不可能发生。弱零点定理正好处理不可能的方程组。所以把“$f\neq0$”写成一个方程。

+++ Step 1. Write “$f\neq0$” as an equation // 第一步：把“不等于 $0$”写成方程

A number $c$ is not $0$ exactly when some $b$ satisfies $1-bc=0$, namely $b=\tfrac1c$. So take a new variable $y$ and the equation $1-yf=0$.
// 一个数不是 $0$，就是它有倒数。所以加一个新变量 $y$，让它当 $f$ 的倒数。

**Example.** $I=\langle x^2\rangle$ and $f=x$: the new system is $x^2=0,\ \ 1-yx=0$.
// 例子：$x^2=0$ 而且 $x$ 有倒数。

+++

+++ Step 2. The new system has no solution // 第二步：新的方程组无解

At a solution all $f_i=0$, so $f=0$ by assumption. Then $1-y\cdot0=1\neq0$. So there is no solution.
// 如果有解，$f_i$ 全为 $0$，由条件 $f$ 也为 $0$，那么 $1-y\cdot0=1$，不等于 $0$，矛盾。

By the weak Nullstellensatz $1$ is a combination:
$$1=p_1f_1+\dots+p_sf_s+q\,(1-yf)$$
The $p_i$ and $q$ are polynomials in $x_1,\dots,x_n$ and $y$.
// 由弱零点定理，$1$ 能凑出来。

**Example.** $1=y^2\cdot x^2+(1+xy)(1-xy)$.
// 例子里就是这个式子，上一课的手推题已经见过。

+++

+++ Step 3. Put $y=\frac1f$ // 第三步：代入 $y=\frac1f$

The last term disappears, because $1-\tfrac1f\cdot f=0$:
$$1=p_1\big(x,\tfrac1f\big)f_1+\dots+p_s\big(x,\tfrac1f\big)f_s$$
// 最后一项变成 $0$，只剩下 $f_i$ 的组合，不过分母里有 $f$ 的幂。

**Example.** $1=\tfrac1{x^2}\cdot x^2$.
// 例子里变成这样。

+++

+++ Step 4. Clear the denominators // 第四步：去分母

Let $m\ge1$ be at least as large as the highest power of $y$ in the $p_i$. Multiply by $f^m$:
$$f^m=A_1f_1+\dots+A_sf_s,\qquad A_i=f^m\,p_i\big(x,\tfrac1f\big)$$
All $A_i$ are polynomials. So $f^m\in\langle f_1,\dots,f_s\rangle$. Done.
// $m$ 取得够大，乘上 $f^m$ 就没有分母了，$A_i$ 都是多项式。这就是 $f^m\in I$，证完。$m$ 就是从这里来的。

**Example.** Multiply by $x^2$: $x^2=1\cdot x^2$. So $m=2$.
// 例子：乘 $x^2$，得到 $x^2\in I$，$m=2$。

+++

!! Four steps: new equation $1-yf$, weak theorem, put $y=\tfrac1f$, multiply by $f^m$. This is called the Rabinowitsch trick.
// 四步：加方程、用弱定理、代倒数、去分母。这一招叫 Rabinowitsch 技巧。

+++ Is $\sqrt I$ really an ideal? (4.3.6) // $\sqrt I$ 真的是理想吗？

**Zero:** $0\in\sqrt I$, because $0\in I$.
// 零在里面。

**Sum:** let $f^a\in I$ and $g^b\in I$. Expand $(f+g)^{a+b}$. Every term is a number times $f^ig^j$ with $i+j=a+b$. So $i\ge a$ or $j\ge b$, and each term is in $I$.
// 加法：展开以后，每一项 $f^ig^j$ 的指数加起来是 $a+b$，所以至少有一个够大，这一项就在 $I$ 里。上面的互动图就是这个道理。

**Multiples:** if $f^m\in I$, then $(hf)^m=h^mf^m\in I$.
// 乘任何多项式：也在里面。

+++`},
  {name:'Practice 练习与口试', lvl:'must', min:5, html:T`
<div class="derive" data-d="s1"></div>

<div class="quiz" data-q="ss1"></div>

<div class="quiz" data-q="ss2"></div>

<div class="quiz" data-q="ss3"></div>

<div class="quiz" data-q="ss4"></div>

### Oral questions // 口试问答

+++ What is the difference between the weak and the strong Nullstellensatz? // 弱和强有什么区别？

Weak: when is there **no** solution? Exactly when $1\in I$. Strong: which polynomials are $0$ on **all** solutions? Exactly those in $\sqrt I$. The strong one follows from the weak one with one extra variable.
// 弱的回答“有没有解”，强的回答“哪些多项式在所有解上为 $0$”。强的可以从弱的推出来，办法是多加一个变量。

+++

+++ Give an ideal that is not radical. // 举一个不是根理想的例子

$\langle x^2\rangle$: the square of $x$ is in it, but $x$ is not. Its radical is $\langle x\rangle$.
// $x$ 的平方在里面，$x$ 自己不在。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{s1:{title:T`Find $\sqrt{\langle x^2,\ y^3\rangle}$ in $\mathbb{C}[x,y]$ // 求这个根理想`, hints:[
      T`Which points solve $x^2=0,\ y^3=0$? // 先看图形：有哪些解？`,
      T`Only $(0,0)$. Which polynomials are $0$ at $(0,0)$? // 只有原点。哪些多项式在原点为 $0$？`,
      T`Those without a constant term. // 没有常数项的那些。`],
      done:T`$$\sqrt{\langle x^2,y^3\rangle}=I(\{(0,0)\})=\langle x,y\rangle$$<p class="en">Check: $x^2\in I$ and $y^3\in I$, so $x$ and $y$ are in the radical. $1$ is not, because no power of $1$ is in $I$.<span class="zhn">验算：$x$ 和 $y$ 的幂在里面，$1$ 的任何幂都是 $1$，不在里面。</span></p>`}},
  cards:[['ss-1',T`Definition of $\sqrt I$? // 根理想的定义？`,T`All $f$ with $f^m\in I$ for some $m\ge1$. // 某个幂在 $I$ 里的所有 $f$。`],
    ['ss-2',T`Strong Nullstellensatz, short form? // 强零点定理最短的说法？`,T`Over $\mathbb{C}$: $I(V(I))=\sqrt I$.`],
    ['ss-3',T`The four steps of the proof? // 证明的四步？`,T`Add $1-yf$; weak theorem gives $1=\sum p_if_i+q(1-yf)$; put $y=\frac1f$; multiply by $f^m$. // 加方程、弱定理、代倒数、去分母。`],
    ['ss-4',T`How to test $f\in\sqrt I$? // 怎么判断？`,T`Is $1\in\langle I,\ 1-yf\rangle$? One Gröbner basis. // 加上 $1-yf$，看 Gröbner 基是不是 $\{1\}$。`]]};

window.LESSONS['l-dict'] = {concept:'dictionary', zh:'代数和几何的词典', en:'The dictionary between ideals and varieties', minutes:15,
  goal:T`After this lesson you can translate between ideals and varieties in both directions, and say which ideals are allowed. // 学完能在理想和簇之间来回翻译，并说清哪些理想能一一对应。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
A dictionary. Every picture has exactly one radical ideal, and every radical ideal has exactly one picture.
// 一本词典：每个图形对应唯一一个根理想，每个根理想对应唯一一个图形。
=> Over $\mathbb{C}$, $V\mapsto I(V)$ and $I\mapsto V(I)$ are inverse to each other (4.4.1). // 两个方向的翻译互相抵消。

=== A small example // 小例子
The point $0$ on the line belongs to $\langle x\rangle$. The ideals $\langle x^2\rangle,\ \langle x^3\rangle,\dots$ have the same picture. Only $\langle x\rangle$ is radical, so only it is in the dictionary.
// 直线上的原点：$\langle x\rangle,\ \langle x^2\rangle,\ \langle x^3\rangle$ 画出来都是它，词典里只收根理想 $\langle x\rangle$。
=> Without "radical" the map $I\mapsto V(I)$ is not one to one. // 去掉“根理想”这个条件，就是多个理想对一个图形了。

=== What is it for? // 有什么用？
Choose the easier side. To see whether two varieties are equal, compare ideals. To understand an ideal, draw its picture.
// 哪边容易就在哪边做：想知道两个簇是否相等，就比较理想；想理解一个理想，就画图。
=> $V\subseteq W\iff I(V)\supseteq I(W)$. The direction turns around. // 包含方向相反：图形越大，满足的方程越少。

### The dictionary // 词典

<div class="scrollx"><table class="map"><thead><tr><th>Geometry 图形</th><th>Algebra 理想</th><th>Example 例子</th></tr></thead><tbody>
<tr><td>empty set<br>空集</td><td>the whole ring<br>整个环</td><td>$\emptyset\leftrightarrow\langle1\rangle$</td></tr>
<tr><td>all of $\mathbb{C}^n$<br>整个空间</td><td>only $0$<br>只有 $0$</td><td>$\mathbb{C}^n\leftrightarrow\langle0\rangle$</td></tr>
<tr><td>one point<br>一个点</td><td>$\langle x_1-a_1,\dots,x_n-a_n\rangle$</td><td>$(2,3)\leftrightarrow\langle x-2,\ y-3\rangle$</td></tr>
<tr><td>smaller picture<br>图形变小</td><td>bigger ideal<br>理想变大</td><td>point on a line: $\langle x,y\rangle\supset\langle y\rangle$</td></tr>
<tr><td>union $V\cup W$<br>并</td><td>$I\cap J$<br>理想的交</td><td>two axes: $\langle x\rangle\cap\langle y\rangle=\langle xy\rangle$</td></tr>
<tr><td>intersection $V\cap W$<br>交</td><td>$\sqrt{I+J}$<br>相加，再取根</td><td>axes meet at $0$: $\langle x\rangle+\langle y\rangle=\langle x,y\rangle$</td></tr></tbody></table></div>

Here $I+J$ means: all sums $f+g$ with $f\in I$ and $g\in J$. In practice: put the two lists of generators together.
// $I+J$ 就是把两边的生成元放在一起。

!! Radical ideals $\leftrightarrow$ varieties, one to one, over $\mathbb{C}$. Inclusions turn around.
// 根理想和簇一一对应，要在复数上，包含方向相反。`},
  {name:'Why 证明', lvl:'must', min:5, html:T`
To show that two maps are inverse, go around once from each side. You must come back to the start.
// 要证两个映射互逆：从两边各走一圈，都要回到起点。

+++ Start with a picture: $V(I(V))=V$ // 从图形出发，走一圈回到图形

**“$\supseteq$”.** Every polynomial in $I(V)$ is $0$ on $V$. So the points of $V$ solve all of them.
// $V$ 的点当然满足这些方程。

**“$\subseteq$”.** $V$ is a variety, so $V=V(f_1,\dots,f_s)$. These $f_i$ are $0$ on $V$, so they are in $I(V)$. A point of $V(I(V))$ satisfies all of $I(V)$, in particular the $f_i$. So it is in $V$.
// $V$ 本来就由某些 $f_i$ 定义，它们都在 $I(V)$ 里。满足 $I(V)$ 里所有方程的点，也满足 $f_i$，所以在 $V$ 里。

This part works over every field.
// 这一半在任何域上都对。

+++

+++ Start with a radical ideal: $I(V(I))=I$ // 从根理想出发，走一圈回到理想

$$I(V(I))=\sqrt I=I$$
The first $=$ is the strong Nullstellensatz. The second is the definition of a radical ideal.
// 第一个等号是强零点定理，第二个等号是根理想的定义。这里才用到复数。

+++

+++ The ideal of a picture is always radical // 图形的理想一定是根理想

Let $f^m\in I(V)$. Then $f(a)^m=0$ for every $a\in V$, so $f(a)=0$. Hence $f\in I(V)$.
// 所以 $I(V)$ 确实在词典收录的范围里。

+++

### What breaks over $\mathbb{R}$ // 在实数上哪里会坏？

$\langle x^2+1\rangle$ and $\langle1\rangle$ are both radical ideals of $\mathbb{R}[x]$. Over $\mathbb{R}$ both have the empty picture. So two radical ideals share one picture.
// 两个不同的根理想，在实数上画出来都是空集，就不是一一对应了。在复数上 $x^2+1$ 有两个解，问题就没有了。

+++ Why do we need the root in $\sqrt{I+J}$? // 相加以后为什么还要取根？

Take the line $y=0$ and the parabola $y=x^2$. They only touch, at $(0,0)$.
$$\langle y\rangle+\langle y-x^2\rangle=\langle y,\ x^2\rangle$$
This ideal is not radical: it contains $x^2$ but not $x$. Its radical is $\langle x,y\rangle$, the ideal of the point.
// 直线和抛物线相切于原点。两个理想都是根理想，加起来得到 $\langle y,x^2\rangle$，却不是根理想。那个平方记录的正是“相切”，也就是交点重数是 $2$。

+++`},
  {name:'Practice 练习与口试', lvl:'must', min:5, html:T`
<div class="quiz" data-q="di1"></div>

<div class="quiz" data-q="di2"></div>

<div class="quiz" data-q="di3"></div>

<div class="quiz" data-q="di4"></div>

### Oral question // 口试问答

+++ Explain the correspondence between ideals and varieties. // 讲一讲理想和簇的对应关系

Over $\mathbb{C}$, $V\mapsto I(V)$ is a bijection from varieties to radical ideals. The inverse is $I\mapsto V(I)$. It reverses inclusions. The key step is $I(V(I))=\sqrt I$, the strong Nullstellensatz. "Radical" is needed because $\langle x\rangle$ and $\langle x^2\rangle$ have the same variety.
// 五句话：双射、逆映射、方向相反、关键是强零点定理、为什么要“根理想”。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{},
  cards:[['di-1',T`Which ideals correspond one to one to varieties in $\mathbb{C}^n$? // 哪些理想和簇一一对应？`,T`Radical ideals: $I=\sqrt I$. // 根理想。`],
    ['di-2',T`Ideal of the point $(2,3)$? // 点 $(2,3)$ 的理想？`,T`$\langle x-2,\ y-3\rangle$.`],
    ['di-3',T`Union and intersection of varieties: which ideals? // 并和交对应什么理想？`,T`$V\cup W\leftrightarrow I\cap J$ and $V\cap W\leftrightarrow\sqrt{I+J}$. // 并对应交，交对应和再取根。`]]};

window.LESSONS['l-zariski'] = {concept:'zariski', zh:'Zariski 闭包和不可约簇', en:'Zariski closure and irreducible varieties', minutes:18,
  goal:T`After this lesson you can find the smallest variety around a set, say how this fits to elimination, and test whether a variety splits into pieces. // 学完会求包住一个点集的最小的簇，说清它和消元的关系，并判断一个簇能不能拆开。`,
  steps:[
  {name:'Closure 闭包', lvl:'use', min:6, html:T`
=== What is it? // 是什么？
Take any set of points $S$. Its **Zariski closure** is the smallest variety that contains $S$.
// 随便取一堆点 $S$，不一定是簇。包住它的最小的簇，就叫它的 Zariski 闭包。
=> $\overline S=V(I(S))$ (4.5.4): first all polynomials that are $0$ on $S$, then all their common zeros. // 先找在 $S$ 上为 $0$ 的全部多项式，再求它们的公共零点。

=== A small example // 小例子
Take the line without the point $0$. A polynomial that is $0$ at all other points has infinitely many roots, so it is the zero polynomial. Its zeros are the whole line. The gap is filled.
// 直线挖掉原点。在其余点上都为 $0$ 的多项式有无穷多个根，只能是零多项式，而它的零点是整条直线。缺口被补上了。
=> Polynomials cannot see the missing point. // 多项式看不出来少了一个点。

=== What is it for? // 有什么用？
Shadows of varieties can have gaps. Elimination finds polynomials, so it finds the closure of the shadow, not the shadow itself.
// 簇的影子可能有缺口，影子不一定是簇。消元得到的是多项式，所以求出来的是影子的闭包。
=> $\overline{\pi_\ell(V(I))}=V(I_\ell)$ over $\mathbb{C}$: the Closure Theorem (4.6.2). // 闭包定理：$\pi_\ell$ 是去掉前 $\ell$ 个坐标的投影，$I_\ell$ 是第 $\ell$ 个消元理想。

### Four sets and their closures // 四个点集和它们的闭包

<div class="scrollx"><table class="map"><thead><tr><th>Set $S$ 点集</th><th>Closure 闭包</th><th>Reason 理由</th></tr></thead><tbody>
<tr><td>$\{1,2,5\}\subset\mathbb{C}$</td><td>itself 它自己</td><td>finite sets are varieties<br>有限个点已经是簇</td></tr>
<tr><td>$\mathbb{Z}\subset\mathbb{C}$</td><td>$\mathbb{C}$</td><td>infinitely many roots<br>根有无穷多个</td></tr>
<tr><td>$\{(a,a):\ 0\le a\le1\}$, a segment<br>一条线段</td><td>the whole line $y=x$<br>整条直线</td><td>$f(t,t)$ has infinitely many roots, so it is the zero polynomial<br>$f(t,t)$ 有无穷多个根，所以是零多项式</td></tr>
<tr><td>shadow of $xy=1$ on the $y$-axis: all $y\neq0$<br>双曲线在 $y$ 轴上的影子</td><td>the whole axis<br>整条轴</td><td>$I_1=\{0\}$, so $V(I_1)$ is everything<br>消元理想里只有 $0$</td></tr></tbody></table></div>

+++ Proof: $V(I(S))$ is the smallest variety around $S$ // 证明：它是最小的

1. $S\subseteq V(I(S))$: every polynomial in $I(S)$ is $0$ on $S$. // 它确实包住 $S$。
2. Let $W$ be any variety with $S\subseteq W$. Then $I(W)\subseteq I(S)$. // 任取一个包住 $S$ 的簇 $W$，在 $W$ 上为 $0$ 的，在 $S$ 上也为 $0$。
3. Taking $V$ turns the inclusion around: $V(I(S))\subseteq V(I(W))=W$. // 取簇，方向反过来。所以它比任何这样的 $W$ 都小。

+++

!! Closure = first $I$, then $V$. It fills the gaps that polynomials cannot see.
// 闭包就是先取 $I$ 再取 $V$，补上多项式看不见的缺口。`},
  {name:'Irreducible 不可约', lvl:'use', min:7, html:T`
=== What is it? // 是什么？
A variety is **irreducible** if it is not the union of two smaller varieties.
// 不能写成两个更小的簇的并，就叫不可约。
=> If $V=U\cup W$ with varieties $U,W$, then $V=U$ or $V=W$ (5.1.5).

=== A small example // 小例子
$V(xy)$ is two axes, so it splits: $V(x)\cup V(y)$. The parabola $V(y-x^2)$ does not split.
// 两条坐标轴能拆成两条直线。抛物线是一整条，拆不开。
=> $V(xy)$: the product $xy$ is $0$ on it, but neither $x$ nor $y$ is. // 乘积在上面处处为 $0$，两个因子却都不是。

=== What is it for? // 有什么用？
It is the geometric version of a prime number. We cut a variety into pieces and study each piece.
// 不可约的簇就像质数：把复杂的簇拆成一块一块，分别研究。
=> $V$ is irreducible $\iff$ $I(V)$ is a **prime ideal**: $fg\in I\Rightarrow f\in I$ or $g\in I$ (5.1.4, 5.1.6).

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Whole numbers 整数</th><th>Polynomials 多项式</th></tr></thead><tbody>
<tr><td>prime<br>素的</td><td>$5\mid ab\Rightarrow5\mid a$ or $5\mid b$</td><td>$fg\in\langle x\rangle\Rightarrow f\in\langle x\rangle$ or $g\in\langle x\rangle$</td></tr>
<tr><td>not prime<br>不是素的</td><td>$6\mid2\cdot3$, but $6\nmid2$ and $6\nmid3$</td><td>$x\cdot y\in\langle xy\rangle$, but $x,y\notin\langle xy\rangle$</td></tr></tbody></table></div>

### Proof: irreducible means prime // 证明：不可约等价于素理想

We show both directions for the opposite statement: $V$ splits $\iff$ $I(V)$ is not prime.
// 证明反面更方便：能拆开，当且仅当不是素理想。下面设 $V$ 不是空集。

+++ $V$ splits $\Rightarrow$ $I(V)$ is not prime // 能拆开，就不是素理想

Let $V=U\cup W$ with $U$ and $W$ both smaller than $V$.
// 设 $V$ 拆成两块更小的。

1. $U\subsetneq V$, so $I(U)\supsetneq I(V)$. Take $f$ in $I(U)$ but not in $I(V)$. // $U$ 更小，理想更大，能找到一个只在 $U$ 上为 $0$ 的 $f$。
2. In the same way take $g$ in $I(W)$ but not in $I(V)$. // 对 $W$ 同样找到 $g$。
3. $fg$ is $0$ on $U$ (because of $f$) and on $W$ (because of $g$). So $fg\in I(V)$. // 乘积在两块上都为 $0$。
4. $fg\in I(V)$, but $f,g\notin I(V)$: not prime. // 所以不是素理想。

**Example.** $V(xy)$: $U$ is the line $x=0$, $W$ is the line $y=0$, $f=x$, $g=y$.

+++

+++ $I(V)$ is not prime $\Rightarrow$ $V$ splits // 不是素理想，就能拆开

Let $fg\in I(V)$ with $f,g\notin I(V)$. Cut $V$ with each factor:
$$V=\big(V\cap V(f)\big)\cup\big(V\cap V(g)\big)$$
// 每个点上 $fg=0$，所以 $f=0$ 或 $g=0$，点一定落在其中一块里。

Both pieces are smaller than $V$, because $f$ is not $0$ on all of $V$, and neither is $g$. So $V$ splits.
// $f$ 不是在整个 $V$ 上为 $0$，所以第一块比 $V$ 小；第二块同理。

+++

+++ Why the parabola does not split // 抛物线为什么拆不开？

A polynomial $f(x,y)$ is $0$ on the parabola exactly when $f(x,x^2)$ is the zero polynomial in $x$.
// 抛物线上的点是 $(x,x^2)$，代进去变成一个变量的多项式。

Let $fg$ be $0$ on the parabola: $f(x,x^2)\cdot g(x,x^2)=0$ in $\mathbb{C}[x]$. A product of two non-zero polynomials is not zero. So one factor is zero, that is $f\in I(V)$ or $g\in I(V)$. The ideal is prime.
// 乘积是零多项式，就有一个因子是零多项式，因为首项相乘不会消失。所以是素理想，抛物线不可约。凡是能用一个参数式走遍的曲线，都可以这样证明。

+++`},
  {name:'Practice 练习与口试', lvl:'use', min:5, html:T`
<div class="quiz" data-q="za1"></div>

<div class="quiz" data-q="za2"></div>

<div class="quiz" data-q="za3"></div>

<div class="quiz" data-q="za4"></div>

### Oral questions // 口试问答

+++ How are elimination ideals and projections related? // 消元理想和投影有什么关系？

The projection of $V(I)$ always lies in $V(I_\ell)$. It can have gaps, as for $xy=1$. Over $\mathbb{C}$ the closure of the projection is exactly $V(I_\ell)$.
// 影子在里面，可能有缺口，补上以后正好相等。

+++

+++ What is an irreducible variety, and how do you see it in the ideal? // 什么是不可约簇？从理想怎么看？

It is not a union of two smaller varieties. This holds exactly when $I(V)$ is prime. Example: $V(xy)$ splits, and $xy\in I$ although $x,y\notin I$.
// 定义、等价条件、例子。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{},
  cards:[['za-1',T`Zariski closure of $S$? // 闭包是什么？`,T`$V(I(S))$, the smallest variety that contains $S$. // 包住 $S$ 的最小的簇。`],
    ['za-2',T`Closure Theorem? // 闭包定理？`,T`Over $\mathbb{C}$: $\overline{\pi_\ell(V(I))}=V(I_\ell)$. // 影子补上缺口，就是消元理想的簇。`],
    ['za-3',T`$V$ irreducible: what about $I(V)$? // 不可约对应什么？`,T`$I(V)$ is prime: $fg\in I(V)\Rightarrow f\in I(V)$ or $g\in I(V)$. // 素理想。`]]};

Object.assign(window.QUIZ, {
  'ns1':{type:'mc', q:T`Which system has **no** solution in $\mathbb{C}^2$? // 哪个在复数上无解？`, opts:[T`$x^2+1=0,\ \ y=0$`,T`$x+y=0,\ \ x+y-2=0$`,T`$xy=0,\ \ x=0$`], ans:1, why:T`The difference of the two equations is $2$, so $1\in I$. The first has $(i,0)$, the third has $(0,y)$ for every $y$. // 两式相减得到常数 $2$。第一个有复数解 $(i,0)$，第三个有很多解。`, hint:T`In which one can you produce a constant? // 哪一个能凑出常数？`},
  'ns2':{type:'mc', q:T`The reduced Gröbner basis of $I\subseteq\mathbb{Q}[x,y]$ is $\{1\}$. What follows? // 约化基是 $\{1\}$，能推出什么？`, opts:[T`the only solution is $1$ // 唯一的解是 $1$`,T`no solution, not even in $\mathbb{C}^2$ // 无解，复数上也无解`,T`every point is a solution // 每个点都是解`], ans:1, why:T`$1\in I$ means $1=0$ for every solution. So there is none, over any larger field. // 能推出 $1=0$，在哪个域上都无解。`, hint:T`Which equation does the polynomial $1$ stand for? // 多项式 $1$ 代表的方程是什么？`},
  'ns3':{type:'mc', q:T`Why does the weak Nullstellensatz fail over $\mathbb{R}$? // 为什么在实数上不成立？`, opts:[T`$\mathbb{R}$ has too few elements // 实数太少`,T`some non-constant polynomials have no real root // 有的非常数多项式没有实根`,T`$1\notin\mathbb{R}[x]$`], ans:1, why:T`$x^2+1$ is the standard example. In the proof, the step with one variable needs a root. // $x^2+1$ 就是反例。证明的第一步需要“一定有根”。`, hint:T`Think of $x^2+1$. // 想想 $x^2+1$。`},
  'ns4':{type:'num', q:T`$3=1\cdot(x^2-1)-1\cdot(x^2-4)$. By which number must you divide to get a certificate $1=\dots$? // 要得到 $1=\dots$，两边除以几？`, ans:[3], why:T`$1=\tfrac13(x^2-1)-\tfrac13(x^2-4)$. Any non-zero constant is as good as $1$. // 得到任何非零常数都够了，除一下就是 $1$。`, hint:T`The left side is $3$. // 左边现在是 $3$。`},
  'ss1':{type:'mc', q:T`What is $\sqrt{\langle x^2(x-1)^3\rangle}$? // 根理想是？`, opts:[T`$\langle x(x-1)\rangle$`,T`$\langle x^2(x-1)^3\rangle$`,T`$\langle x\rangle$`], ans:0, why:T`The solutions are $0$ and $1$. Each root is kept once. // 解是 $0$ 和 $1$，每个因子只留一次。`, hint:T`Which numbers solve $x^2(x-1)^3=0$? // 先求解。`},
  'ss2':{type:'num', q:T`$I=\langle x^3\rangle$ and $f=x$. What is the smallest $m$ with $f^m\in I$? // 最小的 $m$ 是几？`, ans:[3], why:T`$x$ and $x^2$ are not multiples of $x^3$, but $x^3$ is. // $x$ 和 $x^2$ 都不是 $x^3$ 的倍数。`, hint:T`Which powers of $x$ are multiples of $x^3$? // 哪些幂是 $x^3$ 的倍数？`},
  'ss3':{type:'mc', q:T`In the proof we add $1-yf=0$. What does this equation say about a point? // 加的方程 $1-yf=0$ 说的是什么？`, opts:[T`$f$ is $0$ there // $f$ 在那里是 $0$`,T`$f$ is **not** $0$ there // $f$ 在那里不是 $0$`,T`$f$ is $1$ there // $f$ 在那里是 $1$`], ans:1, why:T`$y$ must be the inverse $\tfrac1f$. It exists exactly when $f\neq0$. // $y$ 是 $f$ 的倒数，有倒数就是不为 $0$。`, hint:T`Solve for $y$. // 解出 $y$。`},
  'ss4':{type:'mc', q:T`Which ideal is radical? // 哪个是根理想？`, opts:[T`$\langle x^2\rangle$`,T`$\langle xy\rangle$`,T`$\langle x^2,\ y\rangle$`], ans:1, why:T`If $xy$ divides $f^m$, then $x$ divides $f$ and $y$ divides $f$, so $xy$ divides $f$. In the other two, $x^2$ is in but $x$ is not. // 另外两个里，$x^2$ 在，$x$ 不在。`, hint:T`Look for a power that is in although the base is not. // 找“平方在里面，自己不在”的。`},
  'di1':{type:'mc', q:T`Which two ideals have the same variety in $\mathbb{C}^2$? // 哪两个理想画出来一样？`, opts:[T`$\langle x\rangle$ and $\langle y\rangle$`,T`$\langle x,y\rangle$ and $\langle x^2,y\rangle$`,T`$\langle x\rangle$ and $\langle x,y\rangle$`], ans:1, why:T`Both give the point $(0,0)$, because they have the same radical $\langle x,y\rangle$. // 都是原点，根理想相同。`, hint:T`Draw each one: line or point? // 画出来：是线还是点？`},
  'di2':{type:'mc', q:T`Which ideal belongs to the union of the two axes? // 两条坐标轴的并对应哪个理想？`, opts:[T`$\langle x,y\rangle$`,T`$\langle xy\rangle$`,T`$\langle x+y\rangle$`], ans:1, why:T`$\langle x\rangle\cap\langle y\rangle=\langle xy\rangle$. $\langle x,y\rangle$ is only the point where they meet. // $\langle x,y\rangle$ 只是交点。`, hint:T`Union means "or", so a product. // 并是“或”，用乘积。`},
  'di3':{type:'mc', q:T`$V$ is a point on the curve $W$. Which ideal is bigger? // 点在曲线上，谁的理想大？`, opts:[T`$I(V)$`,T`$I(W)$`,T`they are equal // 一样大`], ans:0, why:T`Everything that is $0$ on the curve is $0$ at the point. The point allows more polynomials. // 在曲线上为 $0$ 的，在点上也为 $0$。点的要求更少，理想更大。`, hint:T`For which one is it easier to be $0$ everywhere? // 在哪个上面处处为 $0$ 更容易？`},
  'di4':{type:'mc', q:T`Why must the ideals be radical? // 为什么要限定根理想？`, opts:[T`Other ideals have no variety // 别的理想没有簇`,T`$\langle x\rangle$ and $\langle x^2\rangle$ would share one variety // 否则两个理想对应同一个簇`,T`Other ideals are not finitely generated // 别的理想不是有限生成的`], ans:1, why:T`Every ideal has a variety. But different ideals can have the same one. In each such group exactly one ideal is radical. // 每个理想都有簇，但会重复。每一组里只有一个根理想。`, hint:T`Compare $V(x)$ and $V(x^2)$.`},
  'za1':{type:'mc', q:T`What is the Zariski closure of $\{1,2,3,\dots\}$ in $\mathbb{C}$? // 全部正整数的闭包？`, opts:[T`the set itself // 它自己`,T`$\mathbb{C}$`,T`$\mathbb{Z}$`], ans:1, why:T`Only the zero polynomial has infinitely many roots, and $V(0)=\mathbb{C}$. // 根有无穷多个，只能是零多项式。`, hint:T`Which polynomials are $0$ at $1,2,3,\dots$? // 哪些多项式在这些点上都为 $0$？`},
  'za2':{type:'mc', q:T`$V=V(xy-1)$ is projected to the $y$-axis. Which point is in the closure but not in the shadow? // 哪个点在闭包里，却不在影子里？`, opts:[T`$y=1$`,T`$y=0$`,T`none // 没有`], ans:1, why:T`For $y=0$ there is no $x$ with $x\cdot0=1$. All other $y$ have $x=\tfrac1y$. // $y=0$ 找不到对应的 $x$。`, hint:T`For which $y$ can you not solve $xy=1$? // 哪个 $y$ 解不出 $x$？`},
  'za3':{type:'mc', q:T`Which variety in $\mathbb{C}^2$ is irreducible? // 哪个不可约？`, opts:[T`$V(x^2-y^2)$`,T`$V(x-y)$`,T`$V(x(x-1))$`], ans:1, why:T`A line. The others factor: $(x-y)(x+y)$ gives two lines, and $x(x-1)$ gives two parallel lines. // 另外两个能分解，各是两条直线。`, hint:T`Which polynomial can be factored? // 哪些能因式分解？`},
  'za4':{type:'mc', q:T`Why is $\langle xy\rangle$ not prime? // 为什么不是素理想？`, opts:[T`$x\cdot y$ is in it, but neither $x$ nor $y$ is // 乘积在，两个因子都不在`,T`it has only one generator // 只有一个生成元`,T`$1$ is in it // $1$ 在里面`], ans:0, why:T`Exactly the condition for "not prime". In the picture: two axes. // 正好违反素理想的定义，图上就是能拆成两条轴。`, hint:T`Take the definition: $fg\in I\Rightarrow$ ? // 用定义检查。`}
});
}

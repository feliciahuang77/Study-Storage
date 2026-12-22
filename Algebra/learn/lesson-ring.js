/* 第 1 章：交换环与理想。写法说明见 lesson-resultants.js 和 app.js 的 MD()；“=== ” 是“人话 + 对到定义”的一块。 */
{
const T = String.raw;
Object.assign(window.CHAPTERS, {'ch-ring': {topic:'ring', zh:'交换环与理想', en:'Rings and ideals', de:'Ringe und Ideale', lessons:['l-field','l-poly','l-ideal','l-gcd','l-induction'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
We take a few equations and ask: which other equations follow from them? To answer, we need numbers to calculate with, polynomials to write the equations, and a name for "everything that follows".
// 手里有几个方程，能推出哪些别的方程？为了说清楚这件事，要有能计算的数、写方程用的多项式，还要给“能推出的全部方程”起个名字。
=> Numbers: a **field** $k$ (compare: group, ring, field in lesson 1). Equations: **polynomials** in $k[x_1,\dots,x_n]$. Everything that follows: an **ideal**. // 数对应域，方程对应多项式，“全部推论”对应理想。

=== What is it for? // 有什么用？
Once we speak about the whole collection instead of the few given equations, we may replace ugly equations by nice ones without changing the solutions.
// 把眼光从“这几个方程”换成“全部推论”，就可以把难看的方程换成好看的，解不会变。
=> If $\langle f_1,\dots,f_s\rangle=\langle g_1,\dots,g_t\rangle$, then $V(f_1,\dots,f_s)=V(g_1,\dots,g_t)$. (1.4.6) // 理想相同，解集就相同。

=== Why does it work? // 为什么成立？
If two things are $0$, their sum is $0$, and any multiple of them is $0$. So all these combinations are $0$ at every solution.
// 两个东西都是 $0$，加起来还是 $0$，乘上什么也还是 $0$。所以这些组合在每个解上都是 $0$。
=> $f_i(a)=0$ for all $i$ implies $(h_1f_1+\dots+h_sf_s)(a)=0$.

=== A small example // 小例子
From $x=1$ and $y=2$ you know at once that $xy=2$. In polynomials: $y(x-1)+(y-2)=xy-2$.
// 由 $x=1,\ y=2$ 马上知道 $xy=2$。用多项式写，就是把两个方程各乘一点再相加。
=> $xy-2\in\langle x-1,\ y-2\rangle$ // 所以 $xy-2$ 属于这两个生成的理想。

### What is $k$? // $k$ 是什么？

$k$ stands for **some field**: the numbers you may use as coefficients. Read it as $\mathbb{Q}$ or $\mathbb{R}$ for now. The letter comes from German “Körper” (field).
// $k$ 代表“某个域”，也就是系数从哪个数集里取。先当成 $\mathbb{Q}$（分数）或 $\mathbb{R}$（实数）就行。德语里域叫 Körper，所以用 $k$。

$k[x]$ means: all polynomials in $x$ with coefficients in $k$. For example $\tfrac12x+3$ is in $\mathbb{Q}[x]$. But $\sqrt2\,x+1$ is in $\mathbb{R}[x]$ and not in $\mathbb{Q}[x]$.
// $k[x]$ 是系数在 $k$ 里、变量是 $x$ 的所有多项式。$k[x_1,\dots,x_n]$ 一样，只是有 $n$ 个变量。$\sqrt2$ 不是分数，所以 $\sqrt2\,x+1$ 不在 $\mathbb{Q}[x]$ 里。

### The big picture // 宏观视角

**The new idea.** Do not study one equation. Study the set of all its consequences. A set with good rules is easier to handle than a list of formulas.
// 新思路：不盯着一个方程，而是研究它的全部推论。带规则的集合，比一堆零散公式好处理。

**The link to linear algebra.** A linear subspace is closed under sums and under multiples by **numbers**. An ideal is closed under sums and under multiples by **polynomials**. So an ideal is like a subspace with stronger multipliers.
// 和线性代数的联系：子空间允许乘数，理想允许乘多项式。把理想想成“乘数更厉害的子空间”。

!! One variable is easy: every ideal has a single generator, the gcd. Several variables are hard, and that is why the course needs Gröbner bases.
// 一个变量很简单，每个理想只要一个生成元。多个变量就难了，所以后面才需要 Gröbner 基。`}});

window.LESSONS['l-field'] = {concept:'field', zh:'群、环、域', en:'Group, ring, field', minutes:36,
  goal:T`After this lesson you can tell group, ring and field apart with one question: what can you undo? // 学完只用一个问题就能分清群、环、域：什么能撤销？`,
  steps:[
  {name:'Tell them apart 一眼分清', lvl:'must', min:4, html:T`
Do not learn three definitions. Learn **one question**: which steps can you undo?
// 别背三个定义，只记**一个问题**：哪些步骤能撤销？

=== Group: one operation, and you can undo it // 群：一种运算，做了能撤销
Walk $3$ steps forward, then $3$ steps back, and you are where you started. Turn a square by $90°$, then turn it back.
// 往前走 $3$ 步，再退 $3$ 步，回到原地。把正方形转 $90°$，再转回来。只有一种动作，而且能撤销。
=> A set with **one** operation: brackets do not matter, there is a neutral element, and every element has an **inverse**. // “撤销”在定义里叫逆元，“什么都不做”叫单位元。

=== Ring: two operations, only $+$ can be undone // 环：两种运算，只有加法能撤销
Whole numbers: add $3$, undo it with $-3$. But multiply by $3$, and you cannot always go back: $1\div3$ is not a whole number.
// 整数：加 $3$ 可以用减 $3$ 撤销；乘 $3$ 却不一定能撤销，$1\div3$ 不是整数。
=> With $+$ it is a commutative group. There is also $\cdot$ with a $1$, and $a(b+c)=ab+ac$. Inverses for $\cdot$ are **not** required. // 本课的环默认乘法可交换，并且有 $1$。

=== Field: two operations, both can be undone // 域：两种运算，都能撤销
Fractions: add and subtract, multiply and divide. The only thing you cannot undo is multiplying by $0$.
// 分数：加了能减，乘了能除。唯一撤销不了的，是乘以 $0$。
=> A commutative ring with $1\neq0$ in which every $a\neq0$ has an inverse for $\cdot$. // 域就是“非零元素都能当除数”的环。

### Side by side // 并排对比

<div class="scrollx"><table class="cmp"><thead><tr><th>Can you …? 能不能</th><th>Group 群<br>$(\mathbb{Z},+)$</th><th>Ring 环<br>$\mathbb{Z}$</th><th>Field 域<br>$\mathbb{Q}$</th></tr></thead><tbody>
<tr><td>do the first operation 做第一种运算</td><td>yes</td><td>yes, $+$</td><td>yes, $+$</td></tr>
<tr><td>undo it 撤销它</td><td>yes</td><td>yes, $-$</td><td>yes, $-$</td></tr>
<tr><td>do a second operation 做第二种运算</td><td class="no">no</td><td>yes, $\cdot$</td><td>yes, $\cdot$</td></tr>
<tr><td>undo the second one 撤销第二种</td><td class="no">no</td><td class="no">not always</td><td>yes, $\div$ (except by $0$)</td></tr></tbody></table></div>

Each step to the right adds one ability. So every field is a ring, and every ring is a group if you look only at $+$.
// 每往右一格，就多一项能力。所以域一定是环，环只看加法就是群。反过来不成立。

!! Group: undo one. Ring: undo only $+$. Field: undo both.
// 群：一种能撤销。环：两种运算，只有加法能撤销。域：两种都能撤销。

### Try it: sort them // 动手：分一分

Give the **highest** name that fits. You see the reason at once.
// 选最高的那一级，马上能看到理由。

<div data-w="sort"></div>`},
  {name:'Who is inside whom 包含关系和用处', lvl:'must', min:4, html:T`
Click a box: you see what lives there, and why it does not get further in.
// 点一个框，看里面住着谁，以及它为什么进不了更里面的框。

In the picture $k$ is any field, for example $\mathbb{Q}$. And $k[x_1,\dots,x_n]$ means: all polynomials in $x_1,\dots,x_n$ with coefficients in $k$.
// 图里的 $k$ 是任意一个域，比如 $\mathbb{Q}$。$k[x_1,\dots,x_n]$ 就是系数在 $k$ 里、变量是 $x_1$ 到 $x_n$ 的所有多项式。

<div data-w="nest"></div>

!! Every field is a commutative ring. Every ring becomes an abelian group if you forget its multiplication.
// 域都是交换环。环忘掉乘法，只看加法，就是阿贝尔群。注意环不是“一种群”，因为它有两种运算。

### Commutative or abelian? // 交换和阿贝尔

Both words say $a\ast b=b\ast a$: the order does not matter. For groups people say **abelian**, for rings they say **commutative**, and then they mean the multiplication. The addition in a ring is always commutative.
// 意思一样，都是“换顺序结果不变”。习惯上群说“阿贝尔”，环说“交换”，指的是乘法。环的加法本来就一定能交换。

**Our polynomials commute:** $x\cdot y=y\cdot x$. That is why $k[x_1,\dots,x_n]$ is a commutative ring, and in this course "ring" always means "commutative ring with $1$".
// 对，这门课里的多项式都能交换，因为系数来自域，变量之间也能交换。所以课上说“环”，都指有 $1$ 的交换环。

**Matrices do not:** the order matters.
// 反例是矩阵，换顺序结果就变了：

$$\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$

$$\begin{pmatrix}0&0\\1&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\0&1\end{pmatrix}$$

### What are these definitions good for? // 这些定义有什么用？

The name tells you what you are **allowed to do**. Whoever proves something with only these rules has proved it for every example at once.
// 名字就是一张“许可证”，告诉你能做哪些操作。只用这几条规则证明的结论，对所有例子一次全成立。

<div class="scrollx"><table class="map"><thead><tr><th>Name 名字</th><th>You may 你可以</th><th>In this course 在这门课里</th></tr></thead><tbody>
<tr><td><b>Group</b> 群</td><td>solve $a+x=b$ 解这种方程</td><td>move terms to the other side 移项</td></tr>
<tr><td><b>Ring</b> 环</td><td>add, subtract, multiply 加减乘</td><td>$k[x_1,\dots,x_n]$, the home of all our equations and ideals 方程和理想都住在这里</td></tr>
<tr><td><b>Field</b> 域</td><td>solve $ax=b$ for $a\neq0$ 还能除</td><td>the coefficients $k$: Gauss and polynomial division need it 系数取自域，高斯消元和多项式除法才做得下去</td></tr></tbody></table></div>

**See the difference.** Divide $x^2$ by $2x$. You need $\tfrac12x$. With coefficients in the field $\mathbb{Q}$ this works. With coefficients in the ring $\mathbb{Z}$ you are stuck at the first step.
// 看一个差别：$x^2$ 除以 $2x$，商是 $\tfrac12x$。系数在 $\mathbb{Q}$ 里没问题，系数只能用整数时，第一步就卡住了。所以定理开头总写“设 $k$ 是域”。`},
  {name:'Fields 域', lvl:'use', min:3, html:T`
=== What is it? // 是什么？
A field is a number world where you can add, subtract, multiply and divide, and you never fall out of it. A ring is the same world, but division may fail.
// 域就是加减乘除都能放心做的数的世界，算来算去不会跑出去。环差一点：除法可能做不了。
=> A **field** is a commutative ring with $1\neq0$ in which every $a\neq0$ has an inverse $a^{-1}$ with $a\cdot a^{-1}=1$. // “能除以 $a$”就是“$a$ 有逆元”。

=== What is it for? // 有什么用？
The coefficients of our polynomials come from a field. We need division all the time: to solve $3x=5$, and to divide polynomials.
// 多项式的系数取自一个域。解 $3x=5$ 要除以 $3$，多项式做除法也要除以首项系数。
=> "Let $k$ be a field" at the start of a theorem means: we may divide by every non-zero coefficient. // 定理开头写“设 $k$ 是域”，意思就是系数可以放心相除。

=== Why this name for so little? // 为什么要专门起名字？
Linear algebra, polynomial division and the gcd use only these rules, not special facts about real numbers. So one proof works for $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ and even for finite worlds.
// 高斯消元、多项式除法只用到这几条规则，和实数的其他性质无关。证明一次，到处能用。

=== A small example // 小例子
In $\mathbb{Q}$ you can compute $1\div2$. In $\mathbb{Z}$ you cannot: the result $\tfrac12$ is not an integer.
// $\mathbb{Q}$ 里 $1\div2$ 还在 $\mathbb{Q}$ 里；整数里 $1\div2$ 就跑出去了。
=> $\mathbb{Q},\mathbb{R},\mathbb{C}$ are fields. $\mathbb{Z}$ and $k[x]$ are rings, but not fields.

### Try it: calculating mod $n$ // 动手：模 $n$ 运算（钟表算术）

“Clock” is only a nickname. The formal name is **arithmetic modulo $n$**, written $\mathbb{Z}/n\mathbb{Z}$: keep only the remainder after dividing by $n$.
// “钟表”只是俗称，正式叫模 $n$ 运算，写成 $\mathbb{Z}/n\mathbb{Z}$：只看除以 $n$ 的余数。口试时说正式名字。

On a clock with $5$ hours, $3\cdot2=6$ is the same as $1$, written $6\equiv1\pmod 5$. A yellow cell means: these two are inverse to each other. When is every non-zero row served?
// 在 5 小时的钟上，$6$ 点就是 $1$ 点。黄格表示这两个数互为逆元。哪些钟上，每个非零行都有黄格？

<div data-w="clock"></div>

!! $\mathbb{Z}/n\mathbb{Z}$ is a field if and only if $n$ is prime. For a prime $p$ it is called $\mathbb{F}_p$.
// $n$ 是素数时才是域，记作 $\mathbb{F}_p$。其他情况只是环。

+++ Full proof, both directions // 完整证明：两个方向

**The idea.** For a prime $p$, no $a\not\equiv0$ shares a factor with $p$, so $1$ can be mixed from $a$ and $p$. If $n=a\cdot b$, then two non-zero numbers multiply to $0$, and that is forbidden in a field.
// 思路：$p$ 是素数时，$a$ 和 $p$ 没有公因数，能凑出 $1$，凑的系数就是逆元。$n=ab$ 时，两个非零数乘出 $0$，域里不允许。

**“$\Leftarrow$”: $n=p$ prime.** Let $a\not\equiv0\pmod p$.
// 充分性：$n$ 是素数，要给每个非零的 $a$ 找到逆元。

1. $\gcd(a,p)=1$, because the only divisors of $p$ are $1$ and $p$, and $p$ does not divide $a$. // $p$ 只有因数 $1$ 和 $p$。
2. So $u\,a+v\,p=1$ for some integers $u,v$ (Euclidean algorithm read backwards). // 辗转相除倒着写。
3. Modulo $p$ the second part is $0$: $u\,a\equiv1$. So $u$ is the inverse of $a$. // 模 $p$ 以后只剩 $ua\equiv1$。

**“$\Rightarrow$”: contrapositive.** Let $n=a\,b$ with $1<a,b<n$. We show that $\mathbb{Z}/n\mathbb{Z}$ is not a field.
// 必要性用逆否命题：$n$ 不是素数，就不是域。（$n=1$ 时 $1\equiv0$，也不是域。）

1. $a\,b=n\equiv0$, but $a\not\equiv0$ and $b\not\equiv0$. // 两个非零数乘出 $0$。
2. Suppose $a$ had an inverse $c$. Then $b\equiv(c\,a)\,b=c\,(a\,b)\equiv0$. // 假设 $a$ 有逆元，两边乘上它。
3. But $b\not\equiv0$. Contradiction, so $a$ has no inverse. // 矛盾，所以 $a$ 没有逆元。

+++

Why not for $n=6$? There $2\cdot3=6\equiv0$. If $2$ had an inverse, multiplying by it would give $3\equiv0$, which is false.
// 模 $6$ 时，$2\cdot3=6\equiv0$，所以 $2$ 和 $3$ 都没有逆元。`},
  {name:'Definition 正式定义', lvl:'must', min:10, html:T`
“What can you undo?” helps you to tell the three apart. In the exam you also need the full definition. Start with the group: the ring and the field are built from it.
// “能撤销什么”是用来分清三者的，口试时还要能说出完整定义。先背群，环和域都是在它上面搭出来的。

### Group: four conditions // 群：四条

<div class="scrollx"><table class="map"><thead><tr><th>Condition 条件</th><th>Plain words 人话</th><th>Fails for 反例</th></tr></thead><tbody>
<tr><td><b>Closed</b> 封闭<br>$\ast:G\times G\to G$</td><td>the result stays inside 算完还在里面</td><td>odd numbers with $+$: $1+1=2$</td></tr>
<tr><td><b>Associative</b> 结合律<br>$(a\ast b)\ast c=a\ast(b\ast c)$</td><td>brackets do not matter 括号放哪都一样</td><td>subtraction: $(5-3)-1=1$, but $5-(3-1)=3$</td></tr>
<tr><td><b>Neutral element</b> 单位元<br>$e\ast a=a\ast e=a$</td><td>there is a “do nothing” 有一个“什么都不做”</td><td>$1,2,3,\dots$ with $+$: no $0$</td></tr>
<tr><td><b>Inverse</b> 逆元<br>$a\ast a^{-1}=a^{-1}\ast a=e$</td><td>every step can be undone 每步都能撤销</td><td>$0,1,2,\dots$ with $+$: no $-3$</td></tr></tbody></table></div>

**Some books list only three conditions.** Closed is then hidden in the word “operation”: $\ast:G\times G\to G$ says that every result lies in $G$. You check it when you pick a part of a group: the even numbers with $+$ are closed, the odd numbers are not.
// 有的书只列三条，因为“封闭”藏在“运算”两个字里：箭头右边是 $G$，就是说结果一定还在 $G$ 里。从大的群里挑一部分时才要专门检查：偶数的加法封闭，奇数不封闭。

If also $a\ast b=b\ast a$ for all $a,b$, the group is **abelian**.
// 再加上“换顺序结果不变”，就是阿贝尔群。

### Why exactly these? // 为什么偏偏是这几条？

They are what you need to solve $3+x=5$:
// 它们正好是解 $3+x=5$ 所需要的规则，少一条就走不下去：

1. Inverse: add $-3$ on both sides, $(-3)+(3+x)=(-3)+5$. // 用**逆元**，两边加 $-3$。
2. Associative: move the brackets, $((-3)+3)+x=2$. // 用**结合律**挪括号。
3. Neutral element: $0+x=2$, so $x=2$. // 用**单位元**，$0$ 加谁都不变。

### Two kinds of inverse // 两种逆元

Inverse means: combine the two and you are back at the neutral element. The two operations have different neutral elements.
// 逆元的意思是“和它一起算，回到单位元”，而两种运算的单位元不一样：

- **For $+$** the neutral element is $0$, because adding $0$ changes nothing. The inverse of $3$ is $4$: $3+4=7\equiv0\pmod 7$. // 加法的单位元是 $0$，因为加 $0$ 不变。$3$ 的加法逆元是 $4$，写成 $-3$。
- **For $\cdot$** the neutral element is $1$, because multiplying by $1$ changes nothing. The inverse of $3$ is $5$: $3\cdot5=15\equiv1\pmod 7$. // 乘法的单位元是 $1$，因为乘 $1$ 不变。$3$ 的乘法逆元是 $5$，写成 $3^{-1}$。

**Who needs which inverse?** A ring must have inverses for $+$, because its addition is an abelian group. Only the inverses for $\cdot$ are optional.
// 环不要求的只是乘法逆元。加法逆元必须有，因为环的加法是阿贝尔群。

<div class="scrollx"><table class="cmp"><thead><tr><th></th><th>Inverse for $+$ 加法逆元</th><th>Inverse for $\cdot$ 乘法逆元</th></tr></thead><tbody>
<tr><td>Group 群, e.g. $(\mathbb{Z},+)$</td><td>required 必须有</td><td class="no">no second operation 没有第二种运算</td></tr>
<tr><td>Ring 环, e.g. $\mathbb{Z}$</td><td>required 必须有</td><td class="no">not required 不要求</td></tr>
<tr><td>Field 域, e.g. $\mathbb{Q}$</td><td>required 必须有</td><td>required, except for $0$ 除了 $0$ 都必须有</td></tr></tbody></table></div>

**Subtraction is not an extra rule.** It is defined by inverses: $5-3$ means $5+(-3)$. So do not ask “can I subtract?”. Ask: is there a number in the set with $3+{?}=0$?
// 减法不是另一条规则，它由逆元定义：$5-3$ 就是 $5+(-3)$。所以检查时只用加法来问：集合里有没有一个数，加上 $3$ 等于 $0$？自然数里没有，所以自然数不是群。

In rings and fields, “inverse” alone usually means the one for multiplication.
// 环和域里只说“逆元”时，通常指乘法的。

!! Group: closed, associative, neutral element, inverses. Abelian: also $a\ast b=b\ast a$.
// 群四条：封闭、结合律、单位元、逆元。能交换就是阿贝尔群。

### Ring and field // 环和域

A commutative ring is a set with $+$ and $\cdot$ and the rules you know from school. Sort them into three parts. The first part is just “abelian group”.
// 交换环的条件看着多，分成三部分就好记。第一部分就是“加法是阿贝尔群”。

<div class="scrollx"><table class="map"><thead><tr><th>Group 分组</th><th>Rules 规则</th><th>In $\mathbb{Z}$</th></tr></thead><tbody>
<tr><td>Adding 加法</td><td>abelian group 阿贝尔群: order and brackets do not matter, there is $0$, there is $-a$</td><td>$3+(-3)=0$</td></tr>
<tr><td>Multiplying 乘法</td><td>order and brackets do not matter, there is $1$</td><td>$1\cdot7=7$</td></tr>
<tr><td>Both together 两者一起</td><td>$a(b+c)=ab+ac$</td><td>$2(3+4)=6+8$</td></tr>
<tr><td><b>Only for fields</b> 域才有</td><td>every $a\neq0$ has $a^{-1}$, and $1\neq0$</td><td>fails: $2$ has no inverse</td></tr></tbody></table></div>

**Solve $2x+3x=10$ and see the new rules at work.**
// 再用解方程看新规则怎么用：

1. Distributive: $(2+3)x=10$. // 用**分配律**提出 $x$，它把加法和乘法连起来。
2. Inverse for $\cdot$: multiply by $\tfrac15$, so $x=2$. // 用**乘法逆元**，这一步需要域。

**Associative is not distributive.** The associative law moves brackets inside **one** operation. The distributive law connects **two** operations. Expanding and factoring out are the same law, read in two directions.
// 结合律只管一种运算，挪括号；分配律连接两种运算。展开和提公因式，是同一条分配律从两个方向用。

+++ Why must the addition in a ring be commutative? // 环的加法为什么一定可交换？

The definition asks for it. But the distributive law forces it anyway. Expand $(1+1)(a+b)$ in two ways:
// 定义里直接要求了，其实分配律也会逼出来。把 $(1+1)(a+b)$ 用两种方法展开：

$$(a+b)+(a+b)=a+b+a+b$$

$$(1+1)a+(1+1)b=a+a+b+b$$

Both are equal. Cancel $a$ on the left and $b$ on the right: $b+a=a+b$. Nothing like this forces $ab=ba$, and matrices show that it can fail.
// 两者相等，去掉最左的 $a$ 和最右的 $b$，就得到 $b+a=a+b$。乘法没有这样的理由，矩阵就是反例。

+++

### The definitions in the lecture // 讲义里的写法

The lecture gives each rule a short name. The first letter says which rule, the small letter says which operation: $A$ for adding, $M$ for multiplying.
// 讲义给每条规则起了缩写：大写字母是哪条规则，右下角是哪种运算，$A$ 是加法（addition），$M$ 是乘法（multiplication）。

**Group.** A set $G$ with $\ast:G\times G\to G$, and for all $a,b,c\in G$:
// 群只有一种运算，所以不用下标。

<div class="scrollx"><table class="map"><thead><tr><th>Name 缩写</th><th>Rule 规则</th><th>Meaning 意思</th></tr></thead><tbody>
<tr><td>(A)</td><td>$a\ast(b\ast c)=(a\ast b)\ast c$</td><td>associative 结合律</td></tr>
<tr><td>(N)</td><td>there is $e\in G$ with $a\ast e=a$</td><td>neutral element 单位元</td></tr>
<tr><td>(I)</td><td>each $a$ has $a^{-1}\in G$ with $a\ast a^{-1}=e$</td><td>inverse 逆元</td></tr>
<tr class="hit"><td>(C)</td><td>$a\ast b=b\ast a$</td><td>commutative 交换律. With (C): <b>abelian group</b>. Without (C): just a group<span class="zhn">有 (C) 才叫阿贝尔群，去掉 (C) 就只叫群</span></td></tr></tbody></table></div>

**Ring.** A set $R$ with $+:R\times R\to R$ and $\cdot:R\times R\to R$, and for all $a,b,c\in R$:
// 环有两种运算。前四条合起来就是“加法是阿贝尔群”。

<div class="scrollx"><table class="map"><thead><tr><th>Name 缩写</th><th>Rule 规则</th><th>Meaning 意思</th></tr></thead><tbody>
<tr><td>$C_A$</td><td>$a+b=b+a$</td><td>$+$ is commutative 加法交换</td></tr>
<tr><td>$A_A$</td><td>$a+(b+c)=(a+b)+c$</td><td>$+$ is associative 加法结合</td></tr>
<tr><td>$N_A$</td><td>there is a unique $0$ with $a+0=a$</td><td>neutral element for $+$ 加法单位元</td></tr>
<tr><td>$I_A$</td><td>each $a$ has a unique $-a$ with $a+(-a)=0$</td><td>inverse for $+$ 加法逆元</td></tr>
<tr><td>$A_M$</td><td>$a\cdot(b\cdot c)=(a\cdot b)\cdot c$</td><td>$\cdot$ is associative 乘法结合</td></tr>
<tr><td>$D$</td><td>$a\cdot(b+c)=a\cdot b+a\cdot c$<br>$(a+b)\cdot c=a\cdot c+b\cdot c$</td><td>distributive 分配律. Both sides are listed, because $\cdot$ need not commute<span class="zhn">乘法不一定交换，所以左右两边都要写</span></td></tr></tbody></table></div>

**Extra words for better rings.** The basic definition does not ask for a $1$. Each word adds one property:
// 讲义的“环”最宽松，连 $1$ 都没要求。下面每个词给环多加一个性质：

<div class="scrollx"><table class="map"><thead><tr><th>Word 词</th><th>Extra rule 多加的要求</th><th>Has it 有</th><th>Does not 没有</th></tr></thead><tbody>
<tr><td><b>commutative</b> 交换环</td><td>$C_M$: $a\cdot b=b\cdot a$</td><td>$\mathbb{Z}$</td><td>$2\times2$ matrices 矩阵</td></tr>
<tr><td><b>unitary</b> 幺环（有 $1$ 的环）</td><td>$N_M$: there is a unique $1$ with $a\cdot1=a$</td><td>$\mathbb{Z}$</td><td>even numbers $2\mathbb{Z}$ 偶数: $1$ is not even</td></tr>
<tr><td><b>proper</b> 非零环</td><td>$0_R\neq1_R$</td><td>$\mathbb{Z}$: $0\neq1$</td><td>$\{0\}$: here $0$ is also the $1$</td></tr>
<tr class="hit"><td><b>field</b> 域</td><td>all three, and every $a\neq0$ has an inverse for $\cdot$<span class="zhn">上面三个都有，再加上非零元素都有乘法逆元</span></td><td>$\mathbb{Q}$</td><td>$\mathbb{Z}$: no $\tfrac12$</td></tr></tbody></table></div>

The small $R$ in $0_R,1_R$ only says: the zero and the one **of this ring**. For $2\times2$ matrices, $1_R$ is the identity matrix.
// $0_R$ 和 $1_R$ 的下标只表示“这个环里的零和一”，不一定是数字。比如矩阵环里，$1_R$ 是单位矩阵。

+++ Why do we need “proper”? What happens if $0=1$? // 为什么要“proper”？$0=1$ 会怎样？

If $0=1$ in a unitary ring, then every $a$ is $0$:
// 如果 $0=1$，整个环就只剩一个元素 $0$：

$$a=a\cdot1=a\cdot0=0$$

Here $a\cdot0=0$ comes from $a\cdot0=a\cdot(0+0)=a\cdot0+a\cdot0$: cancel one $a\cdot0$.
// $a\cdot0=0$ 由分配律得到：$a\cdot0=a\cdot0+a\cdot0$，两边消去一个。

So “proper” only throws out the ring $\{0\}$. Without it, $\{0\}$ would be a field, because it has no non-zero element that could fail.
// 所以“proper”只排除 $\{0\}$ 这一个环。不排除的话，$\{0\}$ 里没有非零元素，“非零元素都有逆元”就自动成立，它会被算成域。

+++

!! In this course “ring” means **commutative and unitary**, like $k[x_1,\dots,x_n]$. Commutative algebra is the theory of these rings.
// 这门课用到的环都可交换、有 $1$。研究它们的理论叫交换代数。

### Counterexamples // 反例

**$k[x]$ is not a field.** The polynomial $x$ has no inverse: $x\cdot g$ has degree at least $1$ for every $g\neq0$, so it is never the constant $1$.
// $k[x]$ 不是域：$x$ 乘上任何非零多项式，次数至少是 $1$，不可能等于常数 $1$。

**The field matters for roots.** $x^2+1$ has no root in $\mathbb{R}$ but has $\pm i$ in $\mathbb{C}$. A field in which every non-constant polynomial has a root is called **algebraically closed**. $\mathbb{C}$ is (1.1.11), $\mathbb{Q}$ and $\mathbb{R}$ are not.
// 有没有根要看在哪个域里。每个非常数多项式都有根的域叫代数闭域。$\mathbb{C}$ 是，$\mathbb{R}$ 不是。后面的零点定理就要靠这一点。

!! Field: you can divide by every non-zero element. Algebraically closed: every non-constant polynomial has a root.
// 域管的是除法，代数闭管的是根。两件事不要混。`},
  {name:'Practice 练习与口试', lvl:'use', min:2, html:T`
<div class="quiz" data-q="f1"></div>

<div class="quiz" data-q="f2"></div>

<div class="quiz" data-q="f3"></div>

<div class="quiz" data-q="f4"></div>

<div class="quiz" data-q="f5"></div>

<div class="quiz" data-q="f6"></div>

<div class="quiz" data-q="f7"></div>

### Oral questions // 口试问答

+++ What is a group? // 什么是群？

A set $G$ with one operation $\ast$ such that: $a\ast b$ stays in $G$, the operation is associative, there is a neutral element $e$, and every $a$ has an inverse $a^{-1}$ with $a\ast a^{-1}=a^{-1}\ast a=e$. If the order never matters, $G$ is abelian. Example: $(\mathbb{Z},+)$ with $e=0$ and inverse $-a$.
// 四条说全，再举例子。

+++

+++ Group, ring, field: explain the difference. // 说说群、环、域的区别

A group has one operation, and every step can be undone. A ring has two operations, and only addition can always be undone. In a field both can be undone, except multiplication by $0$. Examples: rotations of a square, $\mathbb{Z}$, $\mathbb{Q}$.
// 按“能撤销什么”来讲，三句话加三个例子就够了。

+++

+++ What is the difference between a ring and a field? // 环和域有什么区别？

In a field every non-zero element has a multiplicative inverse. $\mathbb{Z}$ is a ring but not a field, because $2$ has no inverse in $\mathbb{Z}$.
// 先说定义，再马上给反例。

+++

+++ Why can a finite field never be algebraically closed? // 有限域为什么不可能代数闭？

Algebraically closed means: every non-constant polynomial has a root. So one polynomial without a root is enough. Try the field $\mathbb{F}_3=\{0,1,2\}$ and take $f=x(x-1)(x-2)+1$:
// 代数闭是说每个非常数多项式都有根，所以造出一个没有根的就够了。先看只有 $0,1,2$ 的域 $\mathbb{F}_3$：

- $f(0)=0\cdot(-1)\cdot(-2)+1=1$
- $f(1)=1\cdot0\cdot(-1)+1=1$
- $f(2)=2\cdot1\cdot0+1=1$

Every element makes one factor zero. So the product is $0$ and the value is always $1$, never $0$. The degree is $3$, so $f$ is not constant, and it has no root.
// 代入哪个数，就有一个括号变成 $0$，乘积是 $0$，再加 $1$ 总是 $1$。根要求得 $0$，所以没有根。

In general: multiply $(x-a)$ over **all** elements $a$ and add $1$. This needs finitely many elements, because a polynomial has only finitely many factors. For $\mathbb{C}$ the trick does not work.
// 一般情况：有几个元素就乘几个括号，再加 $1$。必须有限，因为多项式不能有无穷多个括号，所以对 $\mathbb{C}$ 用不了。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`},
  {name:'Tricky ones 易错题', lvl:'use', min:12, html:T`
These questions come from real mix-ups. You do not have to do them all at once: one group per day is enough.
// 这些题都来自你问过的、容易混的地方。不用一次做完，一天一组就够。做错的会自动进“错题”。

### Which condition fails? // 差了哪一条？

<div class="quiz" data-q="x1"></div>

<div class="quiz" data-q="x2"></div>

<div class="quiz" data-q="x3"></div>

<div class="quiz" data-q="x4"></div>

<div class="quiz" data-q="x5"></div>

<div class="quiz" data-q="x6"></div>

### Which inverse? // 哪一种逆元？

<div class="quiz" data-q="x7"></div>

<div class="quiz" data-q="x8"></div>

<div class="quiz" data-q="x9"></div>

<div class="quiz" data-q="x10"></div>

<div class="quiz" data-q="x11"></div>

<div class="quiz" data-q="x12"></div>

+++ Why must $n$ be prime, and what is wrong with getting $0$? // 为什么一定要是素数？乘出 $0$ 有什么问题？

**$0$ itself is allowed.** Every field contains $0$, and $0\cdot b=0$ is normal. The problem is **two non-zero numbers** with product $0$.
// $0$ 可以有，每个域里都有 $0$。不允许的是：两个都不是 $0$ 的数，乘出来却是 $0$。

**Solve $3x=1$.** In a field you must be able to divide by $3$, so this must have a solution. Try all $x$:
// 用解方程来看：域里必须能除以 $3$，所以 $3x=1$ 一定要有解。把 $x$ 全部试一遍：

<div class="scrollx"><table><thead><tr><th>$x$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th><th>$6$</th><th>$7$</th><th>$8$</th></tr></thead><tbody>
<tr><td>$3x$ mod $7$</td><td>$0$</td><td>$3$</td><td>$6$</td><td>$2$</td><td>$5$</td><td class="z">$1$</td><td>$4$</td><td></td><td></td></tr>
<tr><td>$3x$ mod $9$</td><td>$0$</td><td>$3$</td><td>$6$</td><td>$0$</td><td>$3$</td><td>$6$</td><td>$0$</td><td>$3$</td><td>$6$</td></tr></tbody></table></div>

Modulo $7$ every number appears once, so $1$ appears: $3\cdot5=15\equiv1$. Modulo $9$ the row returns to $0$ too early and repeats $0,3,6$. It never reaches $1$, so $3$ has no inverse.
// 模 $7$ 时每个数正好出现一次，当然会碰到 $1$。模 $9$ 时，$3\cdot3$ 提前回到 $0$，后面只会重复 $0,3,6$，永远碰不到 $1$，所以 $3$ 没有逆元。

**Why does a prime prevent this?** If $a\cdot b\equiv0\pmod p$, then $p$ divides $a\cdot b$. A prime cannot be split between two factors, so it divides $a$ or $b$. So one of them was already $0$.
// 素数为什么不会这样？$p$ 整除 $ab$ 时，素数拆不开，只能整个落在 $a$ 或 $b$ 里，也就是其中一个本来就是 $0$。而 $9=3\cdot3$ 可以拆成两半，一人拿一个 $3$。

**What goes wrong with $3\cdot3\equiv0$?** If you could divide by $3$, you would get $3\equiv0$. That is false modulo $9$.
// 假如还能除以 $3$，两边一除就得到 $3\equiv0$，可模 $9$ 时 $3$ 不是 $0$。所以“乘出 $0$”和“能除”不能同时成立。

+++

### Which law? // 用了哪条规则？

<div class="quiz" data-q="x13"></div>

<div class="quiz" data-q="x14"></div>

<div class="quiz" data-q="x15"></div>

### $k$ and $k[x]$ // $k$ 和 $k[x]$

**How to read it.** In front of the bracket: where the **coefficients** come from. Inside the bracket: the **variables**. The whole symbol is the set of all such polynomials.
// 读法：方括号前面是**系数**从哪里取，方括号里面是**变量**，整个记号就是所有这样的多项式。

<div class="scrollx"><table class="map"><thead><tr><th>Symbol 记号</th><th>Coefficients 系数</th><th>Example 例子</th></tr></thead><tbody>
<tr><td>$\mathbb{Q}[x]$</td><td>fractions 分数（有理数）</td><td>$\tfrac12x^2-3$</td></tr>
<tr><td>$\mathbb{F}_5[x]$</td><td>$0,1,2,3,4$</td><td>$4x+2$</td></tr>
<tr><td>$k[x]$</td><td>any field $k$ 任意一个域</td><td>covers all rows above<span class="zhn">上面几种的统称</span></td></tr>
<tr><td>$k[x,y]$</td><td>any field $k$ 任意一个域</td><td>$xy+2$, two variables 两个变量</td></tr></tbody></table></div>

A number alone, such as $5$, is a polynomial too: a constant one.
// 单独一个数，比如 $5$，也算多项式，叫常数多项式。

<div class="quiz" data-q="x16"></div>

<div class="quiz" data-q="x17"></div>

### Finite fields and roots // 有限域和根

**How to test for a root.** $a$ is a root of $f$ if and only if $f(a)=0$. In $\mathbb{F}_p$, “$=0$” means: the remainder modulo $p$ is $0$. So $5$ and $10$ count as $0$ in $\mathbb{F}_5$.
// 判断一个数是不是根：代进去，得数为 $0$ 就是，不为 $0$ 就不是。在 $\mathbb{F}_p$ 里，“等于 $0$”指除以 $p$ 余 $0$，所以在 $\mathbb{F}_5$ 里 $5$ 和 $10$ 都算 $0$。

**$f$ has a root** if at least **one** element gives $0$. **$f$ has no root** if **no** element gives $0$, so you must test all of them. In a finite field you can really do that.
// “有根”只要找到一个得 $0$ 的；“没有根”要把所有元素都试过，没有一个得 $0$。有限域元素有限，真的可以全部试完。

<div class="quiz" data-q="x18"></div>

<div class="quiz" data-q="x19"></div>

### Say it aloud // 说出来

+++ Are the natural numbers a ring? // 自然数是环吗？

No. In a ring the addition must be a group. But $3$ has no inverse for $+$, because $-3$ is not a natural number.
// 不是。环的加法必须先是群，而 $3$ 没有加法逆元。注意说清楚是**加法**逆元。

+++

+++ A ring does not need inverses. True or false? // “环不需要逆元”，对吗？

Only half true. It does not need inverses for $\cdot$. It does need inverses for $+$, because $(R,+)$ is an abelian group.
// 只对了一半：不要求乘法逆元，但加法逆元必须有。

+++

+++ Why do we take a field $k$ and not just a ring? // 为什么系数要取自域？

Because we divide by leading coefficients, in Gaussian elimination and in polynomial division. In $\mathbb{Z}[x]$ you cannot even divide $x^2$ by $2x$.
// 高斯消元和多项式除法都要除以首项系数。

+++

<p><a class="btn" href="#mistakes">看错题</a></p>`}],
  cards:[['f-1',T`What is a field? // 域是什么？`,T`A commutative ring with $1\neq0$ where every non-zero element has an inverse. // 除了 $0$，谁都能当除数。`],
    ['f-4',T`Group, ring, field: which steps can you undo? // 群、环、域，各能撤销什么？`,T`Group: the one operation. Ring: $+$ but not always $\cdot$. Field: $+$ and $\cdot$ (except multiplying by $0$). // 一种；只有加法；两种都能。`],
    ['f-5',T`One example each: a group, a ring that is not a field, a field. // 各举一例`,T`Rotations of a square; $\mathbb{Z}$; $\mathbb{Q}$. // 正方形的旋转、整数、有理数。`],
    ['f-8',T`What do $k$ and $k[x]$ mean? // $k$ 和 $k[x]$ 是什么意思？`,T`$k$: some field, e.g. $\mathbb{Q}$. $k[x]$: all polynomials in $x$ with coefficients in $k$. // $k$ 是某个域；$k[x]$ 是系数在 $k$ 里的多项式。`],
    ['f-9',T`The four conditions of a group? // 群的四条是什么？`,T`Closed, associative, neutral element, inverses. Abelian: also $a\ast b=b\ast a$. // 封闭、结合律、单位元、逆元；能交换就是阿贝尔群。`],
    ['f-6',T`How do field, commutative ring and abelian group fit together? // 三者什么关系？`,T`Field $\Rightarrow$ commutative ring. A ring with only its $+$ is an abelian group. // 域在交换环里面；环忘掉乘法就是阿贝尔群。`],
    ['f-7',T`Why must the coefficients $k$ be a field? // 系数为什么要取自域？`,T`We divide by leading coefficients. In $\mathbb{Z}[x]$, $x^2\div2x$ already fails. // 做除法要除以首项系数。`],
    ['f-2',T`A ring that is not a field? // 举一个不是域的环`,T`$\mathbb{Z}$: $2$ has no inverse. Also $k[x]$: $x$ has no inverse.`],
    ['f-3',T`Algebraically closed means … // 代数闭是什么意思？`,T`Every non-constant polynomial in $k[x]$ has a root in $k$. Example: $\mathbb{C}$. // $\mathbb{R}$ 不是，因为 $x^2+1$。`]]};

window.LESSONS['l-poly'] = {concept:'poly', zh:'多项式和单项式', en:'Polynomials and monomials', minutes:24,
  goal:T`After this lesson you can read $\sum_\alpha c_\alpha x^\alpha$ without fear. // 学完看到 $\sum_\alpha c_\alpha x^\alpha$ 不再发怵。`,
  steps:[
  {name:'Plain words 说人话', lvl:'use', min:3, html:T`
=== What is it? // 是什么？
A monomial is one building block, like $x^2y$. A polynomial is a finite pile of blocks, each with a number in front.
// 单项式是一块积木，比如 $x^2y$。多项式是有限块积木，每块前面配一个数。
=> $x^\alpha:=x_1^{\alpha_1}\cdots x_n^{\alpha_n}$ is a **monomial**, and $f=\sum_\alpha c_\alpha x^\alpha$ with only finitely many $c_\alpha\neq0$ is a **polynomial**. // $:=$ 读作“定义为”：左边是新名字，右边是它的意思，不需要证明。$\alpha$ 只是把各个指数排成一列。比如 $\alpha=(2,1)$ 时，$x^\alpha=x_1^2x_2$。

=== What is it for? // 有什么用？
Everything in this course is written with polynomials: circles, robot arms, chemical reactions. A computer stores one as a short list of exponents and numbers.
// 圆、机械臂、化学反应都能写成多项式方程。计算机只要存一张“指数和系数”的小表。

=== Why is it written so strangely? // 为什么写得这么怪？
With three variables you would need three exponents each time. Writing $\alpha=(2,1,0)$ once is shorter than writing $x^2y^1z^0$ again and again.
// 变量一多，每次写一串指数太累，所以打包成一个向量。
=> $\alpha\in\mathbb{Z}^n_{\ge0}$ is the **exponent vector**, and $|\alpha|=\alpha_1+\dots+\alpha_n$ is the **total degree**.

**One monomial, one exponent vector.** Fix the order of the variables, here $(x,y,z)$. Then each monomial has exactly one vector, and each vector has exactly one monomial.
// 一个单项式对应一个指数向量，反过来也一样。前提是先定好变量的顺序。没出现的变量，指数写 $0$。

<div class="scrollx"><table class="map"><thead><tr><th>Monomial 单项式</th><th>Written in full 写全</th><th>Exponent vector 指数向量</th></tr></thead><tbody>
<tr><td>$x^2y$</td><td>$x^2y^1z^0$</td><td>$(2,1,0)$</td></tr>
<tr><td>$yz$</td><td>$x^0y^1z^1$</td><td>$(0,1,1)$</td></tr>
<tr><td>$1$</td><td>$x^0y^0z^0$</td><td>$(0,0,0)$</td></tr>
<tr><td>$x^2y\cdot yz=x^2y^2z$</td><td>$x^2y^2z^1$</td><td>$(2,1,0)+(0,1,1)=(2,2,1)$</td></tr></tbody></table></div>

The last row shows the use: to **multiply** monomials, **add** the vectors. The coefficient does not belong to the vector: $5x^2y$ and $x^2y$ both have $(2,1,0)$.
// 最后一行是用处：单项式相乘，就是向量相加。系数不算在向量里，$5$ 要单独记。

=== A small example // 小例子
$f=3x^2y-5y+1$ has three blocks. In the list: $(2,1)$ with $3$, $(0,1)$ with $-5$, $(0,0)$ with $1$.
// 三块积木，对应三个指数向量和三个系数。
=> $c_{(2,1)}=3,\ c_{(0,1)}=-5,\ c_{(0,0)}=1$, all other $c_\alpha=0$. $\deg f=2+1=3$.

### Try it: build a polynomial // 动手：搭一个多项式

Each cell is one monomial. Click cells to put them in or take them out. This grid comes back in every Gröbner lesson.
// 每个格子就是一个单项式，点一下放进去，再点一下拿出来。这张格子图后面会一直用到。

<div data-w="build"></div>`},
  {name:'Definition 正式定义', lvl:'use', min:9, html:T`
<blockquote class="en"><b>Definition 1.1.2.</b> A polynomial $f$ in $x_1,\dots,x_n$ with coefficients in $k$ is a formal expression $f=\sum_\alpha c_\alpha x^\alpha$ with $\alpha\in\mathbb{Z}^n_{\ge0}$ and $c_\alpha\in k$, where $c_\alpha\neq0$ for only finitely many $\alpha$. The set of all these is $k[x_1,\dots,x_n]$.</blockquote>

<div class="scrollx"><table class="map"><thead><tr><th>In the definition 定义里</th><th>$3x^2y-5y+1$</th><th>Meaning 意思</th></tr></thead><tbody>
<tr><td>term $c_\alpha x^\alpha$, $c_\alpha\neq0$</td><td>$3x^2y$</td><td>block with its number<span class="zhn">项 = 系数加单项式</span></td></tr>
<tr><td>monomial $x^\alpha$</td><td>$x^2y$</td><td>block without the number<span class="zhn">单项式不带系数</span></td></tr>
<tr><td>finitely many</td><td>$3$ terms</td><td>$1+x+x^2+\cdots$ is not allowed<span class="zhn">不许无穷多项</span></td></tr>
<tr><td>formal expression</td><td>the list of coefficients</td><td>not a function<span class="zhn">是式子，不是函数</span></td></tr></tbody></table></div>

### A polynomial is not a function // 多项式不是函数

Two words that sound alike. One looks at the **coefficients**, the other at the **values**.
// 两个词听起来很像：一个看**系数**，一个看代入后的**得数**。

<blockquote class="en"><b>Zero polynomial</b> 零多项式: the polynomial whose coefficients are <b>all</b> $0$, for example $0x^2+0x+0$. We write it as $0$.
<br><b>Zero function</b> 零函数: the function that gives $0$ at <b>every</b> point $a\in k^n$, that is $f(a)=0$ for all $a$.</blockquote>

<div class="scrollx"><table class="map"><thead><tr><th>Polynomial 多项式</th><th>Zero polynomial? 零多项式？</th><th>Zero function? 零函数？</th></tr></thead><tbody>
<tr><td>$0x^2+0x+0$</td><td>yes 是</td><td>yes 是</td></tr>
<tr><td>$x-1$ over $\mathbb{R}$</td><td>no, coefficients $1,-1$ 不是</td><td>no, at $x=2$ it is $1$ 不是</td></tr>
<tr><td>$5$ over $\mathbb{R}$</td><td>no, a constant but not $0$ 不是，是非零常数</td><td>no 不是</td></tr>
<tr class="hit"><td>$x^2+x$ over $\mathbb{F}_2$</td><td>no, coefficients $1,1,0$ 不是</td><td><b>yes</b> 是</td></tr></tbody></table></div>

The last row is the surprise. Here it is step by step.
// 最后一行最特别，下面算给你看。

Take the field $\mathbb{F}_2=\{0,1\}$ and $f=x^2+x$. Then $f(0)=0$ and $f(1)=1+1=0$. The function is always $0$, but the polynomial is not the zero polynomial: its coefficients are $1,1,0$.
// 在只有 $0,1$ 的域里，$x^2+x$ 代入谁都是 $0$，可它本身不是零多项式，因为系数不全是 $0$。

!! Over an **infinite** field the difference disappears: $f$ is the zero polynomial if and only if $f(a)=0$ for all $a\in k^n$. (1.1.8)
// 域有无穷多个元素时，“处处为 $0$”就等于“系数全是 $0$”。

### Finite field: build a counterexample // 有限域：自己造一个反例

We want a polynomial that is $0$ at every point, but not the zero polynomial. **Give every point its own factor.** The factor $x-c$ is $0$ at $x=c$, and one factor $0$ makes the whole product $0$.
// 目标：处处为 $0$，却不是零多项式。办法：**给每个点配一个因子**。$x-c$ 管住点 $c$，只要有一个因子是 $0$，整个乘积就是 $0$。

$$g=\prod_{c\in k}(x-c)$$

$\prod$ means: multiply over all elements $c$ of the field $k$.
// $\prod$ 是连乘号：把域里的每个元素 $c$ 都取一遍，全部乘起来。

<div class="scrollx"><table class="map"><thead><tr><th>Field 域</th><th>Product 乘积</th><th>Multiplied out 乘开</th></tr></thead><tbody>
<tr><td>$\mathbb{F}_2$</td><td>$x(x-1)$</td><td>$x^2+x$, because $-1=1$</td></tr>
<tr><td>$\mathbb{F}_3$</td><td>$x(x-1)(x-2)$</td><td>$x^3+2x$</td></tr>
<tr><td>$q$ elements 共 $q$ 个元素</td><td>$q$ factors 共 $q$ 个因子</td><td>$x^q+\dots$, leading coefficient $1$ 首项系数是 $1$</td></tr></tbody></table></div>

1. **$g$ is the zero function.** Put in any $a\in k$. The factor $x-a$ is there, and it becomes $a-a=0$. // $g$ 是零函数：代入任何 $a$，里面都有 $x-a$，它变成 $0$。
2. **$g$ is not the zero polynomial.** The coefficient of $x^q$ is $1$. // $g$ 不是零多项式：最高次项的系数是 $1$。

!! Over **every** finite field, $\prod_{c\in k}(x-c)$ is $0$ everywhere but not the zero polynomial.
// 所以在**任何**有限域上，这个定理都不成立，反例就是“$x$ 减去每个元素，再全部乘起来”。

### Infinite field: the trick cannot work // 无限域：这一招为什么行不通

Try the same over $\mathbb{R}$. You would need one factor for every number, so **infinitely many factors**. That is not a polynomial, because a polynomial has a finite degree. If you stop after $m$ factors, only $m$ points are covered, and all others are still free.
// 在 $\mathbb{R}$ 上照做，每个数都要配一个因子，就要乘**无穷多个**。可多项式的次数是有限的，乘不完。乘到第 $m$ 个停下来，只管住 $m$ 个点，剩下无穷多个点还是漏的。

<div data-w="cover"></div>

### From the trick to the proof // 从这一招到证明

One question is left. This product is only **one** way to build such a polynomial. Could a cleverer polynomial be $0$ at more points than its degree?
// 还差一步：连乘只是**一种**造法。会不会有更巧妙的多项式，次数不高，却在更多的点上为 $0$？

No, because **every root forces a factor**. If $f(a)=0$, then $f=(x-a)\,q$, and $q$ has one degree less. So whoever is $0$ at $m+1$ points needs $m+1$ factors, and degree $m$ is not enough. This is the statement “at most $m$ roots” (1.5.3, lesson 5).
// 不会，因为**每个根都逼出一个因子**：$f(a)=0$ 时一定有 $f=(x-a)\,q$，次数少 $1$。想在 $m+1$ 个点为 $0$，就得有 $m+1$ 个因子，$m$ 次不够用。这就是第 5 课的“最多 $m$ 个根”。

So over an infinite field: $0$ at all points means more roots than any degree allows. Only the zero polynomial can do that. The full proof below says exactly this.
// 所以在无限域上，处处为 $0$ 就是根比任何次数都多，只有零多项式做得到。下面的完整证明，说的就是这件事。

+++ “$0$ at some points” is not “$0$ everywhere” // “有几个根”不等于“处处为 $0$”

Many polynomials have some roots, and their coefficients are not $0$. The theorem is only about polynomials that are $0$ at **every** point.
// 有几个根很正常，系数不用是 $0$。定理只说**每个点**都为 $0$ 的多项式。

<div class="scrollx"><table class="map"><thead><tr><th>Over $\mathbb{R}$ 在 $\mathbb{R}$ 上</th><th>$0$ at 在哪里为 $0$</th><th>$0$ everywhere? 处处为 $0$？</th></tr></thead><tbody>
<tr><td>$x-1$</td><td>only $x=1$ 只有一个点</td><td>no: at $x=2$ it is $1$ 不是</td></tr>
<tr><td>$x^2-3x+2$</td><td>$x=1,\ x=2$ 两个点</td><td>no: at $x=3$ it is $2$ 不是</td></tr>
<tr><td>$0x^2+0x+0$</td><td>all $x$ 所有点</td><td>yes 是</td></tr></tbody></table></div>

+++

### Several variables: cut into slices // 多个变量：切片

To test $f(x,y)$, hold $x$ still and let only $y$ move. Each slice is a polynomial in one variable, and there we already know the answer.
// 先按住 $x$ 不动，只让 $y$ 变。每一片都只有一个变量，就回到了会做的情况。

<div data-w="slice"></div>

### Which direction is which? // 哪边是必要性，哪边是充分性？

<div class="scrollx"><table class="map"><thead><tr><th>Direction 方向</th><th>You show 要证</th><th>How hard 难度</th></tr></thead><tbody>
<tr><td>“$\Rightarrow$” necessary 必要性</td><td>$f$ is the zero polynomial, so $f(a)=0$ for all $a$<span class="zhn">系数全是 $0$，所以处处为 $0$</span></td><td>one line 一行；any field 任何域都对</td></tr>
<tr><td>“$\Leftarrow$” sufficient 充分性</td><td>$f(a)=0$ for all $a$, so $f$ is the zero polynomial<span class="zhn">处处为 $0$，所以系数全是 $0$</span></td><td>the real work 真正要证的；needs an infinite field 需要无限域</td></tr></tbody></table></div>

### The proof: ①, ②, ④, with ③ as a warm-up // 整个证明：①②④，③ 只是热身

<div class="scrollx"><table class="map"><thead><tr><th>Part 部分</th><th>What it shows 证什么</th><th>What it uses 靠什么</th></tr></thead><tbody>
<tr><td>① “$\Rightarrow$”</td><td>coefficients $0$, so values $0$<span class="zhn">系数全是 $0$，所以处处为 $0$</span></td><td>just put in 直接代入</td></tr>
<tr><td>② “$\Leftarrow$”, $1$ variable</td><td>values $0$, so coefficients $0$<span class="zhn">处处为 $0$，所以系数全是 $0$</span></td><td>at most $m$ roots, and $k$ is infinite<span class="zhn">根最多 $m$ 个，域却无限</span></td></tr>
<tr><td>③ “$\Leftarrow$”, $2$ variables<br><b>optional</b> 可省略</td><td>the step from $1$ to $2$<span class="zhn">从 $1$ 个推到 $2$ 个，看清楚做法</span></td><td>slices, and ② twice<span class="zhn">切片，用两次②</span></td></tr>
<tr><td>④ “$\Leftarrow$”, $n$ variables</td><td>the step from $n-1$ to $n$<span class="zhn">从 $n-1$ 个推到 $n$ 个，归纳法</span></td><td>slices, ②, and the case $n-1$<span class="zhn">切片，用一次②，再用归纳假设</span></td></tr></tbody></table></div>

**The complete proof is ① + ② + ④.** Try ② yourself first.
// 完整的证明是①+②+④，③可以省略。先自己试试②。

<div class="derive" data-d="p1"></div>

+++ Full proof, part 1: “$\Rightarrow$” // 完整证明①：必要性

Let $f$ be the zero polynomial, so every coefficient $c_\alpha$ is $0$. For any $a\in k^n$ we get $f(a)=\sum_\alpha 0\cdot a^\alpha=0$.
// 系数全是 $0$，代入任何点，每一项都是 $0$，加起来还是 $0$。

+++

+++ Full proof, part 2: “$\Leftarrow$” for one variable // 完整证明②：充分性，一个变量

Let $f\in k[x]$ with $f(a)=0$ for all $a\in k$. Suppose $f$ is **not** the zero polynomial.
// 用反证法：假设 $f$ 处处为 $0$，却不是零多项式。

1. Then $f$ has a degree $m\ge0$. // 非零，所以有次数 $m$。
2. By 1.5.3, $f$ has at most $m$ roots, because every root costs one factor. // $m$ 次非零多项式最多 $m$ 个根（第 5 课用归纳法证明）。
3. But every $a\in k$ is a root, and $k$ is infinite. So $f$ has infinitely many roots. // 可现在每个点都是根，有无穷多个。
4. Infinitely many is more than $m$. Contradiction, so $f$ is the zero polynomial. // 矛盾，所以 $f$ 是零多项式。

+++

+++ Part 3 (optional): “$\Leftarrow$” for two variables // ③（可省略）：充分性，两个变量，帮助理解

This is part 4 with $n=2$. You can skip it.
// 这就是④里取 $n=2$，可以跳过。

Let $f(x,y)=0$ for all $x,y\in k$. **Sort $f$ by powers of $y$.** For example:
// 先按 $y$ 的幂整理，系数里只剩 $x$。例如：

$$3x^2y+xy-5y+x=(3x^2+x-5)\,y+x$$

In general $f=g_N(x)\,y^N+\dots+g_1(x)\,y+g_0(x)$. The coefficients $g_i$ are polynomials in $x$ alone.
// 一般写成这样，每个 $g_i$ 都是只含 $x$ 的多项式。

1. Fix any number $a$ for $x$. Then $f(a,y)$ is a polynomial in $y$ only, with coefficients $g_i(a)$. // 按住 $x=a$，得到一片，系数是一个个数 $g_i(a)$。
2. It is $0$ for every $y$. By part 2 all its coefficients are $0$: $g_i(a)=0$. // 这一片处处为 $0$，由②，系数 $g_i(a)$ 全是 $0$。
3. This works for **every** $a\in k$. So each $g_i$ is $0$ everywhere. // $a$ 是随便取的，所以每个 $g_i$ 也处处为 $0$。
4. Each $g_i$ has only one variable. By part 2 again, $g_i$ is the zero polynomial. // $g_i$ 只有一个变量，再用一次②，它是零多项式。
5. All $g_i$ are zero, so $f$ is the zero polynomial. // 系数全没了，$f$ 就是零多项式。

+++

+++ Full proof, part 4: “$\Leftarrow$” from $n-1$ to $n$ variables // 完整证明④：充分性，从 $n-1$ 个变量推到 $n$ 个（可直接写在板书上）

**Induction on $n$.** Start $n=1$: part ②. Hypothesis: a polynomial in $n-1$ variables that is $0$ everywhere is the zero polynomial. Now let $f\in k[x_1,\dots,x_n]$ be $0$ everywhere, $n\ge2$.
// 对变量个数归纳。起点是②。假设：$n-1$ 个变量的多项式，如果处处为 $0$，就是零多项式。现在设 $f$ 有 $n$ 个变量，处处为 $0$。

<div class="scrollx"><table class="map"><thead><tr><th>Proof 证明</th><th>Example 例子: $x,y,z$, unknown numbers $A,B,C$</th></tr></thead><tbody>
<tr><td>1. Sort by $x_n$: $f=\sum_i g_i\,x_n^i$ with $g_i\in k[x_1,\dots,x_{n-1}]$<span class="zhn">按最后一个变量整理</span></td><td>$f=(A\,xy)\,z^2+(B\,x)\,z+(C\,y)$<span class="zhn">$g_2=Axy,\ g_1=Bx,\ g_0=Cy$</span></td></tr>
<tr><td>2. Let $a'\in k^{n-1}$ be arbitrary. Then $h=\sum_i g_i(a')\,x_n^i\in k[x_n]$ and $h(c)=f(a',c)=0$ for all $c\in k$<span class="zhn">任取一个点 $a'$，按住前 $n-1$ 个变量，得到只含 $x_n$ 的 $h$。再把任意数 $c$ 代入 $x_n$：$h(c)$ 就是 $f$ 在点 $(a',c)$ 的值，而 $f$ 处处为 $0$，所以 $h(c)=0$</span></td><td>$x=a,\ y=b$: $\ h=(Aab)\,z^2+(Ba)\,z+(Cb)$. Put in $z=c$: $\ h(c)=f(a,b,c)=0$<span class="zhn">$a,b$ 按住不动，$c$ 取遍所有数</span></td></tr>
<tr><td>3. By ②, $h$ is the zero polynomial: $g_i(a')=0$ for all $i$<span class="zhn">一个变量，系数全是 $0$</span></td><td>$Aab=0,\ \ Ba=0,\ \ Cb=0$</td></tr>
<tr class="hit"><td>4. $a'$ was arbitrary, so $g_i$ is $0$ everywhere. By the hypothesis $g_i=0$<span class="zhn">到这里只知道 $g_i$ 的<b>值</b>处处为 $0$，还不知道<b>系数</b>是 $0$。$g_i$ 只有 $n-1$ 个变量，所以用归纳假设。②只管一个变量，这里不够用</span></td><td>$Axy$ is $0$ for all $x,y$, so $A=0$. In the same way $B=0$ and $C=0$<span class="zhn">只剩 $x,y$ 两个变量，用“两个变量”的结论</span></td></tr>
<tr><td>5. So $f=\sum_i 0\cdot x_n^i=0$: the claim holds for $n$ variables. $\ \square$<span class="zhn">$f$ 的系数全没了，所以 $n$ 个变量也成立，证完</span></td><td>$f=0$</td></tr></tbody></table></div>

+++

+++ How to read the symbols in part 4 // ④里的符号怎么读

The example is $f=(A\,xy)\,z^2+(B\,x)\,z+(C\,y)$, so $n=3$ and the last variable is $x_n=z$.
// 用④里的同一个例子，$n=3$，最后一个变量 $x_n$ 就是 $z$。

<div class="scrollx"><table class="map"><thead><tr><th>Symbol 符号</th><th>Read it as 读作</th><th>In the example 例子里</th></tr></thead><tbody>
<tr><td>$k[x_1,\dots,x_{n-1}]$</td><td>all polynomials in the first $n-1$ variables<span class="zhn">只含前 $n-1$ 个变量的所有多项式，没有 $x_n$</span></td><td>$k[x,y]$</td></tr>
<tr><td>$g_i\in k[x_1,\dots,x_{n-1}]$</td><td>the coefficient of $x_n^i$, itself a polynomial<span class="zhn">$x_n^i$ 前面的系数，它自己也是多项式</span></td><td>$g_2=Axy,\ g_1=Bx,\ g_0=Cy$</td></tr>
<tr><td>$\sum_i g_i\,x_n^i$</td><td>add the terms for $i=0,1,2,\dots$<span class="zhn">让 $i$ 依次取 $0,1,2,\dots$，把各项加起来</span></td><td>$g_0+g_1z+g_2z^2$</td></tr>
<tr><td>$a'\in k^{n-1}$</td><td>a point $a'=(a_1,\dots,a_{n-1})$: the numbers we <b>put in</b> for $x_1,\dots,x_{n-1}$. Not coefficients, and the dash is not a derivative<span class="zhn">一个点，就是<b>代入</b>前 $n-1$ 个变量的那组数。不是系数，撇号也不是求导</span></td><td>$a'=(a,b)$, put in $x=a,\ y=b$<span class="zhn">系数是 $A,B,C$</span></td></tr>
<tr><td>$h(c)=f(a',c)$</td><td>put $a'$ in for the first $n-1$ variables and $c$ for $x_n$<span class="zhn">前 $n-1$ 个变量代入 $a'$，最后一个 $x_n$ 代入数 $c$</span></td><td>$f(a,b,c)$</td></tr>
<tr><td>$g_i(a')$</td><td>put the numbers into $g_i$. The result is a number<span class="zhn">把数代进 $g_i$，得到一个数</span></td><td>$g_2(a,b)=Aab$</td></tr>
<tr><td>$g_i(a')=0$ for all $a'$</td><td>the <b>values</b> of $g_i$ are $0$ everywhere<span class="zhn">说的是<b>值</b>：处处为 $0$</span></td><td>$Aab=0$ for all $a,b$</td></tr>
<tr><td>$g_i=0$</td><td>$g_i$ is the zero polynomial, its <b>coefficients</b> are $0$<span class="zhn">说的是<b>系数</b>：零多项式</span></td><td>$A=0$</td></tr>
<tr><td>$\square$</td><td>end of the proof<span class="zhn">证明结束</span></td><td></td></tr></tbody></table></div>

**A trick for every formal line:** put in $n=3$ and write the sum out.
// 看不懂正式写法时，就取 $n=3$，把 $\sum$ 一项一项写开。

+++

**In the exam:** “One direction is trivial. Over a finite field the other one fails: take the product of all $x-c$. Over an infinite field: in one variable, a non-zero polynomial has only finitely many roots, but the field is infinite. For more variables I use induction: I fix all variables except the last one.”
// 口试就说这四句：一边显然；有限域上有反例，就是所有 $x-c$ 的乘积；无限域上，一个变量时根只有有限个，域却无限；多个变量用归纳法，固定其他变量，只看最后一个。

### The big picture // 宏观视角

$k[x_1,\dots,x_n]$ is an infinite-dimensional vector space. The monomials are a basis, and a polynomial is a vector with finitely many non-zero entries. What is new: two polynomials can be **multiplied**, and the result is again a polynomial. The definition of a vector space does not ask for this.
// 多项式全体是一个无穷维向量空间，单项式是基，系数就是坐标。多出来的是：两个多项式相乘，结果还是多项式。向量空间的定义里没有这一条。

+++ But linear algebra has products too, doesn't it? // 线性代数里不是也有乘法吗？

Yes, several. The question is: **vector times vector, and the result is a vector of the same space?**
// 有，而且有好几种。关键看是不是“向量乘向量，结果还是同一个空间里的向量”。

<div class="scrollx"><table class="map"><thead><tr><th>Product 乘法</th><th>Example 例子</th><th>Result 结果</th></tr></thead><tbody>
<tr><td>number times vector 数乘</td><td>$2\cdot(1,3)=(2,6)$</td><td>a vector, but only one factor is a vector<span class="zhn">只有一个因子是向量。这条在定义里</span></td></tr>
<tr><td>dot product 点积</td><td>$(1,3)\cdot(2,1)=5$</td><td>a number, not a vector<span class="zhn">结果是数，跑出去了</span></td></tr>
<tr><td>matrix times vector 矩阵乘向量</td><td>$Av$</td><td>a vector, but $A$ is a map<span class="zhn">$A$ 是映射，不是同一个空间的向量</span></td></tr>
<tr><td>square matrix times square matrix 方阵相乘</td><td>$AB$</td><td>again a square matrix<span class="zhn">这个真的可以！方阵全体也是带乘法的向量空间，只是 $AB\neq BA$ 常常发生</span></td></tr>
<tr><td>polynomial times polynomial 多项式相乘</td><td>$x\cdot(x+1)=x^2+x$</td><td>again a polynomial, and the order does not matter<span class="zhn">结果还是多项式，而且可以交换</span></td></tr></tbody></table></div>

If this product also follows the ring rules (associative, distributive, with a $1$), the vector space is also a **ring**. That is why this course needs rings and ideals, not only vector spaces and subspaces.
// 如果这种乘法还满足结合律、分配律，并且有 $1$，这个向量空间就同时是一个环。所以这门课要讲环和理想，光有向量空间和子空间不够。

+++`},
  {name:'Practice 练习与口试', lvl:'use', min:12, html:T`
Many of these questions come from real doubts while reading this lesson. Say your reason aloud before you click.
// 很多题来自你读这一课时提过的疑问。先说出理由，再点答案。

### Words and symbols // 名词和记号

<div class="quiz" data-q="p1"></div>

<div class="quiz" data-q="p2"></div>

<div class="quiz" data-q="p4"></div>

### Values and roots // 代入与根

<div class="quiz" data-q="p5"></div>

<div class="quiz" data-q="p6"></div>

### Zero everywhere, or zero as a polynomial? // 处处为 $0$，还是系数全为 $0$？

<div class="quiz" data-q="p3"></div>

<div class="quiz" data-q="p7"></div>

<div class="quiz" data-q="p8"></div>

<div class="quiz" data-q="p9"></div>

<div class="quiz" data-q="p10"></div>

### The proof // 证明

<div class="quiz" data-q="p11"></div>

<div class="quiz" data-q="p12"></div>

<div class="quiz" data-q="p13"></div>

### Link to linear algebra // 和线性代数的联系

<div class="quiz" data-q="p14"></div>

### Oral questions // 口试问答

+++ Is a polynomial the same as a polynomial function? // 多项式和多项式函数一样吗？

No. A polynomial is given by its coefficients, a function by its values. Over $\mathbb{F}_2$, $x^2+x$ and $0$ are different polynomials with the same function. Over an infinite field the two can be identified.
// 先答“不一样”，再举 $\mathbb{F}_2$ 的例子，最后说无穷域上可以等同。

+++

+++ Why does the theorem need an infinite field? // 定理为什么需要无限域？

Over a finite field, the product of all $x-c$ is $0$ everywhere, but its leading coefficient is $1$. Over an infinite field this would need infinitely many factors. A non-zero polynomial of degree $m$ has at most $m$ roots, so it cannot be $0$ everywhere.
// 先举有限域的反例，再说无限域上因子乘不完，最后用“$m$ 次最多 $m$ 个根”收尾。

+++

+++ How does the proof go from $n-1$ to $n$ variables? // 证明怎样从 $n-1$ 个变量推到 $n$ 个？

I sort $f$ by the last variable. The coefficients $g_i$ have only $n-1$ variables. I fix these variables and use the case of one variable, so each $g_i$ is $0$ everywhere. By the induction hypothesis each $g_i$ is the zero polynomial, so $f$ is too.
// 四步：按最后一个变量整理；按住前面的变量，用一个变量的结论；得到每个 $g_i$ 处处为 $0$；对 $g_i$ 用归纳假设。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{p1:{title:T`Why? The case of one variable // 为什么？先看一个变量`, hints:[
    T`Suppose $f\in k[x]$ is not the zero polynomial and has degree $d$. How many roots can it have? // 非零的 $d$ 次多项式最多有几个根？`,
    T`Each root $a$ lets us split off a factor $x-a$, and the degree drops by $1$. So there are at most $d$ roots. // 每有一个根就能提出一个因子，次数降 1。`,
    T`But $k$ is infinite, and $f(a)=0$ for **all** $a$. // 可是域里有无穷多个元素，每个都是根。`],
    done:T`<p class="en">Infinitely many roots, but at most $d$ are possible: a contradiction. So $f$ must be the zero polynomial. For more variables, repeat the argument one variable at a time (induction on $n$).<span class="zhn">根太多了，矛盾，所以 $f$ 只能是零多项式。多个变量时，一次处理一个变量，用归纳法。</span></p>`}},
  cards:[['p-1',T`What does $x^\alpha$ mean for $\alpha=(2,0,3)$? // $x^\alpha$ 是什么？`,T`$x_1^2x_3^3$, a monomial of total degree $5$. // 指数打包成向量。`],
    ['p-4',T`Exponent vector of $x^2z$ in the variables $(x,y,z)$? // 指数向量是什么？`,T`$(2,0,1)$. Multiplying monomials means adding these vectors. // 没出现的 $y$ 写 $0$；相乘就是向量相加。`],
    ['p-2',T`Give a non-zero polynomial that is $0$ as a function. // 不是零多项式，但处处取 $0$`,T`$x^2+x$ over $\mathbb{F}_2$. This happens only over finite fields. // 只在有限域上发生。`]]};

window.LESSONS['l-ideal'] = {concept:'ideal', zh:'理想', en:'Ideals', minutes:15,
  goal:T`After this lesson you can explain an ideal in one sentence and test whether a polynomial lies in it. // 学完能用一句话讲清理想，并会判断一个多项式在不在里面。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
You have some equations. The ideal is the collection of **everything you can get from them** by multiplying with anything and adding up.
// 手里有几个方程，理想就是由它们“乘上任意东西再相加”能得到的全部。
=> $\langle f_1,\dots,f_s\rangle=\{h_1f_1+\dots+h_sf_s:\ h_i\in k[x_1,\dots,x_n]\}$ is the **ideal generated by** $f_1,\dots,f_s$. // 尖括号读作“由它们生成的理想”。

=== What is it for? // 有什么用？
Solving equations means replacing them by simpler ones. The ideal tells you which replacements are allowed: choose any other generators of the same ideal, and the solutions stay the same.
// 解方程就是不断换成更简单的方程。只要生成的理想没变，解就没变。
=> $\langle f_1,\dots,f_s\rangle=\langle g_1,\dots,g_t\rangle\ \Rightarrow\ V(f_1,\dots,f_s)=V(g_1,\dots,g_t)$. (1.4.6)

=== Why does it work? // 为什么成立？
At a solution every $f_i$ is $0$. Then $h_1\cdot0+\dots+h_s\cdot0=0$ too. So everything in the ideal is $0$ at every solution.
// 在解的地方，每个 $f_i$ 都是 $0$，随便怎么组合还是 $0$。
=> If $a\in V(f_1,\dots,f_s)$ and $g\in\langle f_1,\dots,f_s\rangle$, then $g(a)=0$.

=== A small example // 小例子
$x-1=0$ and $y-2=0$ give $xy-2=0$, because $y(x-1)+1\cdot(y-2)=xy-2$.
// 第一个乘 $y$，第二个乘 $1$，加起来正好是 $xy-2$。
=> $h_1=y,\ h_2=1$, so $xy-2\in\langle x-1,\ y-2\rangle$.

### Try it: mix the equations // 动手：随便组合

The dashed lines are $x-1=0$ and $y-2=0$. Choose multipliers and watch the blue curve of the combination.
// 虚线是两个原来的方程。随便选乘数，看组合出来的蓝色曲线。

<div data-w="combo"></div>

### The big picture // 宏观视角

An ideal is to polynomials what a span is to vectors. The difference is the multipliers: numbers in a span, whole polynomials in an ideal. So ideals are much bigger, and generators can hide relations that you do not see at once.
// 理想就像线性代数里的“张成”，只是乘数从数换成了多项式。因此理想大得多，生成元里藏着一眼看不出来的关系。整个 Gröbner 基理论就是为了把它们找出来。

!! An ideal is the set of all consequences of some equations, made by multiplying and adding.
// 理想就是“全部推论”。`},
  {name:'Definition 正式定义', lvl:'must', min:4, html:T`
### From the example to the definition // 从例子到定义

Look at the set $I$ of everything we can build from $x-1$ and $y-2$. What do we notice?
// 观察由 $x-1$ 和 $y-2$ 能搭出来的全部东西，会发现三条规律。

1. $0$ is in it: multiply everything by $0$.
2. The sum of two members is a member: just add the recipes.
3. Any polynomial times a member is a member: multiply the recipe.
// ① 全乘 $0$ 就得到 $0$。② 两个配方相加还是配方。③ 配方整体乘一个多项式，还是配方。

Now forget the generators and keep only the three rules. That is the definition.
// 把具体的生成元忘掉，只留下这三条规律，就是正式定义。

<blockquote class="en"><b>Definition 1.4.1.</b> A subset $I\subseteq k[x_1,\dots,x_n]$ is an <b>ideal</b> if
<br>(a) $0\in I$;
<br>(b) $f,g\in I$ implies $f+g\in I$;
<br>(c) $h\in k[x_1,\dots,x_n]$ and $f\in I$ imply $hf\in I$.</blockquote>

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Subspace 子空间</th><th>Ideal 理想</th></tr></thead><tbody>
<tr><td>contains $0$</td><td>yes</td><td>yes</td></tr><tr><td>closed under $+$</td><td>yes</td><td>yes</td></tr>
<tr><td>closed under multiples by</td><td>numbers $c\in k$</td><td>polynomials $h\in k[x_1,\dots,x_n]$</td></tr></tbody></table></div>

!! Zero, sums, and **multiples by anything**.
// 三个条件的口诀：有零，加法不出去，**乘谁都不出去**。

### Not ideals // 不是理想的例子

**All polynomials of degree at most $1$.** The sum is fine, but $x\cdot x=x^2$ falls out.
// 次数不超过 $1$ 的多项式：相加没问题，乘一个 $x$ 就跑出去了。它是子空间，不是理想。

**All constants $k$.** $1$ is in it, but $x\cdot1=x$ is not. In general: if $1\in I$, then $I$ is everything.
// 全体常数：$1$ 在里面，乘 $x$ 就出去了。反过来，理想里一旦有 $1$，就什么都有了。

### From points back to equations // 从点回到方程

For a set of points $X$, let $I(X)$ be all polynomials that are $0$ on $X$. This is an ideal too, for the same three reasons.
// 反过来，给一堆点，把“在这些点上都为 $0$”的多项式收集起来，也是理想。

Going there and back can make the ideal bigger: $V(x^2)$ is the point $0$, but on it $x$ is $0$ as well. So
$$\langle x^2\rangle\subsetneq I(V(x^2))=\langle x\rangle.$$
// 走一个来回可能变大：$x^2$ 的零点只有 $0$，而 $x$ 在那里也为 $0$，可是 $x\notin\langle x^2\rangle$。解释这个差别的就是第 4 章的零点定理。`},
  {name:'Methods 方法', lvl:'must', min:4, html:T`
### Method 1. Show that $f$ is in the ideal // 证明在里面

Find the multipliers. Write $f=h_1f_1+h_2f_2$ and check by expanding.
// 找出乘数，写出来，展开验证。

**Example.** Is $x^2-1\in\langle x-1,\ y-2\rangle$? Yes: $x^2-1=(x+1)(x-1)+0\cdot(y-2)$.
// 直接提出因式 $x-1$ 就行。

### Method 2. Show that $f$ is not in the ideal // 证明不在里面

Find a point where all generators are $0$ but $f$ is not.
// 找一个点：生成元全是 $0$，$f$ 却不是 $0$。

**Example.** $x+y-4$ is not in $\langle x-1,\ y-2\rangle$, because at $(1,2)$ its value is $-1$.
// 代入 $(1,2)$ 得 $-1$，所以不在。

If no such point exists, this method says nothing. Remember $x$ and $\langle x^2\rangle$. The method that always works is division by a Gröbner basis (chapter 3).
// 找不到这样的点，不能说明在里面。万能的方法要等第 3 章的 Gröbner 基。

### Method 3. Show that two ideals are equal // 证明两个理想相等

You do not have to compare infinitely many elements. Check only the **generators**, in both directions.
// 不用比较无穷多个元素，只要检查生成元，两个方向各一次。

!! $\langle f_1,\dots,f_s\rangle\subseteq I$ if and only if $f_1,\dots,f_s\in I$.
// 生成元都在里面，整个理想就在里面。

**The idea.** If every ingredient is in the kitchen, then every dish cooked from them stays in the kitchen too. So look only at the ingredients.
// 思路：原料都在厨房里，用它们做出来的菜也都在厨房里。所以只要检查原料，也就是生成元。

+++ Full proof, both directions // 完整证明：两个方向

**“$\Rightarrow$” (necessary).** Let $\langle f_1,\dots,f_s\rangle\subseteq I$. Each $f_i=1\cdot f_i$ lies in $\langle f_1,\dots,f_s\rangle$, so it lies in $I$.
// 必要性：每个 $f_i$ 本身就在左边，左边又包含在 $I$ 里，所以 $f_i\in I$。

**“$\Leftarrow$” (sufficient).** Let $f_1,\dots,f_s\in I$. Take any member of the left side, $f=h_1f_1+\dots+h_sf_s$.
// 充分性：左边随便取一个元素，写成这个样子。

1. By rule (c), each $h_if_i$ is in $I$. // 理想的规则：乘谁都不出去。
2. By rule (b), the sum is in $I$. // 相加也不出去。
3. So $f\in I$. Since $f$ was arbitrary, the whole left side lies in $I$. // $f$ 是随便取的，所以左边整个都在 $I$ 里。

+++

**Method: equal sets need two inclusions.** To show $A=B$, show $A\subseteq B$ and $B\subseteq A$.
// 方法：证明两个集合相等，要证两次包含，缺一个方向就只证了一半。

<div class="derive" data-d="i1"></div>

<div class="derive" data-d="i2"></div>

+++ Full proof with an example next to it // 完整证明，旁边配例子

Let $J=\langle f_1,\dots,f_s\rangle$ be the set of all $h_1f_1+\dots+h_sf_s$. For the example think of $f_1=x$ and $f_2=y$.
// $J$ 就是所有这种组合。例子里取 $f_1=x,\ f_2=y$。

1. **Zero.** $0=0\cdot f_1+\dots+0\cdot f_s\in J$. // 乘数全取 $0$。
2. **Sums.** Let $f=\sum h_if_i$ and $g=\sum p_if_i$. Then $f+g=\sum(h_i+p_i)f_i\in J$. Example: $(2x+y)+(x-3y)=3x-2y$. // 两个配方的乘数对应相加。
3. **Multiples.** Let $h$ be any polynomial. Then $hf=\sum(hh_i)f_i\in J$. Example: $x\cdot(2x+y)=(2x)\cdot x+x\cdot y$. // 每个乘数都再乘 $h$。

**It is even the smallest one.** Every ideal that contains $f_1,\dots,f_s$ contains all of $J$. This is exactly the statement about generators above.
// 它还是包含这些 $f_i$ 的**最小**理想，理由就是上面“只看生成元”的那条。

+++`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="i1"></div>

<div class="quiz" data-q="i2"></div>

<div class="quiz" data-q="i3"></div>

<div class="quiz" data-q="i4"></div>

### Oral questions // 口试问答

+++ What is an ideal? // 什么是理想？

A subset of the ring that contains $0$, is closed under addition, and is closed under multiplication by any ring element. For equations it is the set of all consequences we get by multiplying and adding.
// 先说三条，再补一句人话。

+++

+++ Compare an ideal with a linear subspace. // 和线性子空间比较

The first two conditions are the same. In the third one a subspace allows only numbers as multipliers, an ideal allows all polynomials. Every ideal is a subspace of $k[x_1,\dots,x_n]$, but not conversely.
// 每个理想都是子空间，反过来不对，例如次数不超过 $1$ 的多项式。

+++

+++ Is a "basis" of an ideal like a basis of a vector space? // 理想的“基”和向量空间的基一样吗？

No. It is only a generating set. Independence is not required and the representation is not unique, for example $y\cdot x-x\cdot y=0$ for the generators $x,y$.
// 只要求能生成，不要求线性无关，表示法也不唯一。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{i1:{title:T`Show $\langle x+y,\ x-y\rangle=\langle x,\ y\rangle$ over $\mathbb{Q}$ // 证明两个理想相等`, hints:[
      T`"$\subseteq$": write $x+y$ and $x-y$ with $x$ and $y$. That is obvious. // 这个方向一眼看出。`,
      T`"$\supseteq$": get $x$ from $x+y$ and $x-y$. Add them. // 把两个相加，$y$ 消掉。`],
      done:T`$$x=\tfrac12(x+y)+\tfrac12(x-y),$$ $$y=\tfrac12(x+y)-\tfrac12(x-y).$$<p class="en">Both generators are there, so the ideals are equal. We needed $\tfrac12$, so this fails in a field where $2=0$.<span class="zhn">两个方向都成立。用到了除以 $2$，所以在 $2=0$ 的域里不行。</span></p>`},
    i2:{title:T`Show that $\langle f_1,\dots,f_s\rangle$ really is an ideal (1.4.3) // 证明“生成的理想”真的是理想`, hints:[
      T`(a) Take all $h_i=0$. // 乘数全取 $0$。`,
      T`(b) Take $f=\sum h_if_i$ and $g=\sum p_if_i$. Then $f+g=\sum(h_i+p_i)f_i$. // 乘数相加。`,
      T`(c) For any polynomial $h$: $hf=\sum(h\,h_i)f_i$. // 每个乘数都再乘 $h$。`],
      done:T`<p class="en">In all three cases the result is again of the form "multipliers times $f_i$, added up". That is all we need.<span class="zhn">三种情况的结果都还是“乘数乘 $f_i$ 再相加”的样子，证完了。</span></p>`}},
  cards:[['i-1',T`The three conditions for an ideal? // 理想的三个条件？`,T`$0\in I$; $f,g\in I\Rightarrow f+g\in I$; $f\in I,\ h$ any polynomial $\Rightarrow hf\in I$. // 有零，加不出去，乘谁都不出去。`],
    ['i-2',T`What is $\langle f_1,\dots,f_s\rangle$? // 尖括号是什么？`,T`All combinations $h_1f_1+\dots+h_sf_s$ with polynomials $h_i$. // 全部推论。`],
    ['i-3',T`How do you show $f\notin\langle f_1,\dots,f_s\rangle$ quickly? // 怎么快速证明不在里面？`,T`Find a point where all $f_i=0$ but $f\neq0$. // 找一个点。找不到时要用 Gröbner 基。`],
    ['i-4',T`Example with $\langle f\rangle\neq I(V(f))$? // 来回一趟变大的例子？`,T`$f=x^2$: $V(f)=\{0\}$ and $I(V(f))=\langle x\rangle$, but $x\notin\langle x^2\rangle$.`]]};

window.LESSONS['l-gcd'] = {concept:'gcd', zh:'带余除法和最大公因式', en:'Division and the gcd', minutes:22,
  goal:T`After this lesson you can run the Euclidean algorithm and say why one generator is enough in $k[x]$. // 学完会做辗转相除，并能说明一个变量时为什么只需要一个生成元。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
Polynomials in one variable can be divided like whole numbers: so many times, and a rest. The gcd is the biggest block that sits in both polynomials.
// 一个变量的多项式可以像整数一样做除法：商多少，余多少。最大公因式就是两者共有的最大那块。
=> For $g\neq0$ there are unique $q,r$ with $f=q\,g+r$ and $\deg r<\deg g$. (1.5.2) $h=\gcd(f,g)$ divides both, and every common divisor divides $h$. (1.5.6)

=== What is it for? // 有什么用？
It solves the whole theory for one variable. Any list of equations can be replaced by a single one, and testing membership is one division.
// 一个变量的问题全被它解决了：多少个方程都能换成一个，判断在不在理想里只要做一次除法。
=> $\langle f,g\rangle=\langle\gcd(f,g)\rangle$, and $p\in\langle h\rangle$ if and only if the remainder of $p$ modulo $h$ is $0$.

=== Why does it work? // 为什么成立？
If something divides $f$ and $g$, it also divides the rest $f-q\,g$. So we may replace the big pair by a smaller pair and nothing is lost.
// 能整除 $f$ 和 $g$ 的，也能整除余数 $f-qg$。所以可以把大的一对换成小的一对，公因式不变。
=> $\gcd(f,g)=\gcd(g,r)$. The degree goes down each time, so the process stops.

=== A small example // 小例子
$x^3-1$ divided by $x^2-1$ leaves $x-1$. And $x-1$ divides $x^2-1$ with no rest. So the common block is $x-1$.
// 第一次余 $x-1$，第二次除尽，共有的那块就是 $x-1$。
=> $\gcd(x^3-1,\ x^2-1)=x-1$

### Try it: the Euclidean algorithm // 动手：辗转相除

<div data-w="euclid"></div>`},
  {name:'Definition 定义与方法', lvl:'must', min:4, html:T`
### How to divide // 怎么做除法

Divide $f=x^3+2x^2-5$ by $g=x-1$. Always look at the **leading terms** only.
// 每一步只看两个首项。

<div class="scrollx"><table class="tl"><thead><tr><th>still to divide 还剩</th><th>leading terms 首项相除</th><th>subtract 减去</th></tr></thead><tbody>
<tr><td>$x^3+2x^2-5$</td><td>$x^3/x=x^2$</td><td>$x^2(x-1)=x^3-x^2$</td></tr>
<tr><td>$3x^2-5$</td><td>$3x^2/x=3x$</td><td>$3x(x-1)=3x^2-3x$</td></tr>
<tr><td>$3x-5$</td><td>$3x/x=3$</td><td>$3(x-1)=3x-3$</td></tr>
<tr><td>$-2$</td><td>degree too small, stop</td><td></td></tr></tbody></table></div>

So $x^3+2x^2-5=(x^2+3x+3)(x-1)-2$. Check with $x=1$: $1+2-5=-2$.
// 余数是 $-2$。检查：把 $x=1$ 代进 $f$，正好也是 $-2$。

!! The remainder of $f$ on division by $x-a$ is $f(a)$. So $x-a$ divides $f$ if and only if $a$ is a root.
// 除以 $x-a$ 的余数就是 $f(a)$。所以“有根 $a$”和“有因子 $x-a$”是一回事。

+++ Full proof: quotient and remainder exist and are unique (1.5.2) // 完整证明：商和余数存在，而且唯一

**The idea.** Exists: keep subtracting, and the degree keeps falling, so it must end. Unique: two different answers would differ by a multiple of $g$, and that is too big to be a difference of remainders.
// 思路：一直减，次数一直降，总会停，所以存在。如果有两个答案，它们的差是 $g$ 的倍数，次数太高，不可能是两个余数的差，所以唯一。

**Existence.** Start with $q=0$ and $r=f$, so $f=q\,g+r$.
// 存在性：开始时等式显然成立，接下来每一步都保持它成立。

1. If $\deg r<\deg g$, stop. // 余数够小就停。
2. Otherwise put $T=\mathrm{LT}(r)/\mathrm{LT}(g)$. Here we divide by a coefficient, so $k$ must be a field. // 首项相除，这里要用到域。
3. Replace $q$ by $q+T$ and $r$ by $r-T\,g$. Still $f=q\,g+r$, because we moved $T\,g$ from one part to the other. // 只是把 $Tg$ 从余数搬到商，总和不变。
4. The leading terms of $r$ and $T\,g$ cancel, so $\deg r$ gets smaller. This can happen only finitely often. // 首项抵消，次数变小，所以有限步停。

**Uniqueness.** Let $f=q\,g+r=Q\,g+R$ with $\deg r,\deg R<\deg g$.
// 唯一性：假设有两组答案。

1. Subtract: $(Q-q)\,g=r-R$. // 两式相减。
2. If $Q\neq q$, the left side has degree at least $\deg g$. // 左边是 $g$ 的非零倍数。
3. The right side has degree smaller than $\deg g$. Contradiction. // 右边是两个余数的差，次数小。
4. So $Q=q$, and then $R=r$. // 所以商相同，余数也相同。

+++

+++ Full proof: remainder on division by $x-a$ // 完整证明：除以 $x-a$ 的余数是 $f(a)$

1. Divide: $f=(x-a)\,q+r$ with $\deg r<1$. So $r$ is a constant. // 除式是一次的，余数只能是常数。
2. Put in $x=a$: $f(a)=(a-a)\,q(a)+r=r$. // 代入 $a$，前一项变成 $0$。
3. So $x-a$ divides $f\iff r=0\iff f(a)=0$. // 除得尽，等价于 $a$ 是根。

+++

### How to find the gcd // 怎么求最大公因式

1. Divide $f$ by $g$.
2. Replace $(f,g)$ by $(g,\text{remainder})$.
3. Repeat until the remainder is $0$. The last non-zero remainder is the gcd.
// ① 相除。② 除数和余数顶上来。③ 直到余数为 $0$，最后一个非零余数就是答案。

The gcd is unique only up to a constant factor: $x-1$ and $5x-5$ are both correct. Usually we take leading coefficient $1$.
// 差一个非零常数倍都算对，习惯上取首项系数为 $1$ 的那个。

### Write the gcd as a combination // 把最大公因式写成组合

Read the divisions backwards. From $x^3-1=x(x^2-1)+(x-1)$ we get
$$x-1=1\cdot(x^3-1)+(-x)\cdot(x^2-1).$$
This is the form $Af+Bg=\gcd(f,g)$. The proof about resultants uses it with $\gcd=1$.
// 把除法倒过来写，就得到 $Af+Bg=\gcd$。结式那一章的证明用的就是 $\gcd=1$ 的情形。`},
  {name:'Why 为什么', lvl:'must', min:9, html:T`
### Every ideal of $k[x]$ has one generator (1.5.4) // $k[x]$ 里每个理想只需一个生成元

Such an ideal is called a **principal ideal**. This proof is short and a likely exam question.
// 由一个元素生成的理想叫主理想。这个证明很短，很适合口试问。

**The idea.** Take the smallest non-zero member $g$ as a ruler and measure every other member with it. If something were left over, the rest would be a member smaller than the smallest one. That cannot be.
// 思路：把理想里最小的非零成员当尺子，去量其他成员。如果量不尽，剩下的那一截也在理想里，却比最小的还小，不可能。

**The same with whole numbers.** Take all sums $6u+4v$: they are $\dots,-2,0,2,4,\dots$ The smallest positive one is $2$, and every other one is a multiple of $2$. Also $2=\gcd(6,4)$.
// 先看整数：$6u+4v$ 能凑出的数，最小的正数是 $2$，其他都是 $2$ 的倍数，而且 $2$ 正好是 $\gcd(6,4)$。

<div class="derive" data-d="g1"></div>

+++ Tools in this proof // 用到的方法和定理

- **Choose the smallest.** Degrees are $0,1,2,\dots$, and every non-empty set of such numbers has a smallest element. // 次数是非负整数，非空的一堆里一定有最小的。
- **Division with remainder** (1.5.2). // 带余除法。
- **Contradiction.** Assume $r\neq0$ and find something impossible. // 反证法。

+++

+++ Full proof // 完整证明

Let $I\subseteq k[x]$ be an ideal. If $I=\{0\}$, then $I=\langle0\rangle$. Now let $I\neq\{0\}$.
// 零理想由 $0$ 生成。下面看非零的理想。

1. Among all non-zero members choose $g$ of smallest degree. // 挑一个次数最小的非零成员。
2. “$\supseteq$”: $g\in I$, so all multiples of $g$ are in $I$: $\langle g\rangle\subseteq I$. // $g$ 在里面，倍数也都在里面。
3. “$\subseteq$”: take any $f\in I$ and divide: $f=q\,g+r$ with $\deg r<\deg g$. // 任取一个成员，除以 $g$。
4. $r=f-q\,g$ is in $I$, because $f\in I$ and $q\,g\in I$. // 余数也是成员。
5. If $r\neq0$, it is a non-zero member with smaller degree than $g$. That contradicts step 1. // 比最小的还小，矛盾。
6. So $r=0$ and $f=q\,g\in\langle g\rangle$. // 所以每个成员都是 $g$ 的倍数。

+++

+++ Full proof: $\langle f,g\rangle=\langle\gcd(f,g)\rangle$ (1.5.7) // 完整证明：两个生成元换成一个

Let $f,g$ not both be $0$. By the proof above, $\langle f,g\rangle=\langle h\rangle$ for some $h\neq0$. We show that $h$ is a greatest common divisor.
// 由上面的结论，理想由一个 $h$ 生成。要证 $h$ 就是最大公因式。

1. $h$ is a **common divisor**: $f$ and $g$ are in $\langle h\rangle$, so both are multiples of $h$. // $f,g$ 都是 $h$ 的倍数。
2. $h\in\langle f,g\rangle$, so $h=A\,f+B\,g$ for some $A,B$. // $h$ 能写成组合。
3. $h$ is the **greatest**: let $p$ divide $f$ and $g$. Then $p$ divides $A\,f+B\,g=h$. // 任何公因式都整除 $h$，所以 $h$ 最大。

+++

+++ Full proof: $\gcd(f,g)=\gcd(g,r)$ // 完整证明：为什么可以换成余数

Let $f=q\,g+r$. We show that both pairs have the **same** common divisors.
// 证明两对的公因式完全一样，最大的当然也一样。

1. If $p$ divides $f$ and $g$, then it divides $r=f-q\,g$. So it divides $g$ and $r$. // 从左到右。
2. If $p$ divides $g$ and $r$, then it divides $f=q\,g+r$. So it divides $f$ and $g$. // 从右到左。

+++

### Two variables: it breaks // 两个变量就不行了

$\langle x,y\rangle$ in $k[x,y]$ has no single generator. A generator $h$ would divide $x$ and $y$, so $h$ would be a constant, and then the ideal would contain $1$. But every member of $\langle x,y\rangle$ is $0$ at $(0,0)$.
// 如果只有一个生成元 $h$，它要同时整除 $x$ 和 $y$，只能是常数，于是 $1$ 也在理想里。但理想里的东西在原点都为 $0$，矛盾。

+++ Full proof // 完整证明

Suppose $\langle x,y\rangle=\langle h\rangle$ for one polynomial $h$. We look for a contradiction.
// 反证法：假设只要一个生成元 $h$。

1. $x\in\langle h\rangle$, so $x=a\,h$. The degree of $h$ in $y$ must be $0$, because $x$ contains no $y$. // $h$ 整除 $x$，所以 $h$ 里没有 $y$。
2. $y\in\langle h\rangle$, so $y=b\,h$. In the same way $h$ contains no $x$. // $h$ 整除 $y$，所以 $h$ 里没有 $x$。
3. So $h$ is a constant, and $h\neq0$ because $x\neq0$. // $h$ 只能是非零常数。
4. Then $1=\tfrac1h\cdot h$ is in the ideal, so $1=u\,x+v\,y$ for some $u,v$. // 于是 $1$ 在理想里。
5. Put in $x=0,\ y=0$: $1=0$. Contradiction. // 代入原点得 $1=0$，矛盾。

+++

### The big picture // 宏观视角

Division gives an **algorithm**, and the algorithm proves a **structure theorem** (one generator), which answers **geometric** questions (common roots). Chapter 3 tries to repeat this story in several variables. Division still works there, but only with specially chosen generators.
// 这一课是全课程的样板：先有算法，由算法推出结构，再用结构回答几何问题。第 3 章就是想在多个变量里重演一遍，难点在于生成元必须特别挑选。

It is also Gaussian elimination in disguise: in both cases you subtract multiples to kill the leading part.
// 和高斯消元是同一个动作：减去一个倍数，把最前面的消掉。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="g1"></div>

<div class="quiz" data-q="g2"></div>

<div class="quiz" data-q="g3"></div>

<div class="quiz" data-q="g4"></div>


### Oral questions // 口试问答

+++ Why does the Euclidean algorithm stop? // 辗转相除为什么会停？

The degree of the remainder is strictly smaller than the degree of the divisor. Degrees are non-negative integers, so they cannot decrease forever.
// 次数每次严格变小，不可能一直小下去。

+++

+++ How do you solve the ideal membership problem in $k[x]$? // 一个变量时怎么判断在不在理想里？

Compute $h=\gcd(f_1,\dots,f_s)$. Then divide $f$ by $h$. $f$ is in the ideal if and only if the remainder is $0$.
// 先求最大公因式，再做一次除法。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{g1:{title:T`Proof // 证明`, hints:[
      T`If $I=\{0\}$, take $0$. Otherwise choose a non-zero $g\in I$ of **smallest degree**. // 关键选择：挑次数最小的那个。`,
      T`We want $I=\langle g\rangle$. Take any $f\in I$ and divide: $f=q\,g+r$ with $\deg r<\deg g$. // 任取一个，拿 $g$ 去除。`,
      T`Is $r$ in $I$? Yes: $r=f-q\,g$, and both $f$ and $q\,g$ are in $I$. // 余数也在理想里。`],
      done:T`<p class="en">So $r\in I$ has smaller degree than $g$. But $g$ was the smallest non-zero one. Hence $r=0$ and $f=q\,g\in\langle g\rangle$.<span class="zhn">余数比“最小的”还小，只能是 $0$。所以每个 $f$ 都是 $g$ 的倍数。</span></p>`}},
  cards:[['g-1',T`Division with remainder in $k[x]$: the statement? // 带余除法的内容？`,T`$f=q\,g+r$ with $\deg r<\deg g$; $q$ and $r$ are unique. ($g\neq0$)`],
    ['g-2',T`Why is $\gcd(f,g)=\gcd(g,r)$? // 为什么可以换成余数？`,T`$r=f-q\,g$, so the pairs $(f,g)$ and $(g,r)$ have the same common divisors.`],
    ['g-3',T`Every ideal in $k[x]$ is principal: the idea of the proof? // 证明思路？`,T`Take $g\in I$ of smallest degree and divide. The remainder is in $I$ and smaller, so it is $0$. // 挑最小的，去除，余数只能是 $0$。`],
    ['g-4',T`An ideal that is not principal? // 不是主理想的例子？`,T`$\langle x,y\rangle\subseteq k[x,y]$.`]]};

window.LESSONS['l-induction'] = {concept:'induction', zh:'数学归纳法', en:'Proof by induction', minutes:26,
  goal:T`After this lesson you can write an induction proof in four lines, and prove that a polynomial has at most as many roots as its degree. // 学完能用四行写出归纳证明，并证明“根的个数不超过次数”。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
Think of a row of dominoes. The first one falls. And each one knocks over the next one. Then all of them fall.
// 想象一排多米诺骨牌：第一块倒了，而且每一块倒下时都会碰倒下一块，那么全部都会倒。
=> Let $P(n)$ be a statement for each $n\ge n_0$. If $P(n_0)$ is true, and $P(n)$ always implies $P(n+1)$, then $P(n)$ is true for **all** $n\ge n_0$. // “第一块倒”叫归纳起点（base case），“碰倒下一块”叫归纳步骤（induction step）。

=== What is it for? // 有什么用？
You want to prove something for infinitely many numbers, and you cannot check them one by one. Induction replaces infinitely many checks by two.
// 要证明的结论涉及无穷多个数，一个个验证永远做不完。归纳法只要做两件事。
=> In this course $n$ is often the **degree** of a polynomial or the **number of variables**.

=== Why does it work? // 为什么成立？
$P(1)$ is true. The step gives $P(2)$. The step again gives $P(3)$, and so on. You reach every number after finitely many steps.
// $1$ 成立，推出 $2$，再推出 $3$……任何一个数，走有限步都能走到。

=== A small example // 小例子
Add the odd numbers: $1=1$, $1+3=4$, $1+3+5=9$. It looks as if you always get a square.
// 奇数一个个加起来，得到 $1,4,9$，好像总是平方数。
=> $1+3+5+\dots+(2n-1)=n^2$ for all $n\ge1$.

### Try it: add one more layer // 动手：再加一层

Each odd number is one layer around the square. Watch how a square of side $n$ becomes a square of side $n+1$.
// 每个奇数正好是包在外面的一层。看边长 $n$ 的正方形怎么变成边长 $n+1$ 的。

<div data-w="layers"></div>`},
  {name:'Method 怎么写', lvl:'must', min:5, html:T`
### The four lines // 固定四行

Prove $1+3+\dots+(2n-1)=n^2$ for all $n\ge1$.
// 就用刚才的例子，照着这四行写：

<div class="scrollx"><table class="map"><thead><tr><th>Line 步骤</th><th>What you write 写什么</th></tr></thead><tbody>
<tr><td><b>1. Base case</b> 归纳起点</td><td>$n=1$: the left side is $1$, the right side is $1^2=1$. True.</td></tr>
<tr><td><b>2. Hypothesis</b> 归纳假设</td><td>Let $1+3+\dots+(2n-1)=n^2$ be true for **one** $n\ge1$. 假设对某一个 $n$ 成立</td></tr>
<tr><td><b>3. Step</b> 归纳步骤</td><td>Add the next odd number $2n+1$ on both sides:<br>$1+3+\dots+(2n-1)+(2n+1)=n^2+(2n+1)=(n+1)^2$</td></tr>
<tr><td><b>4. Conclusion</b> 结论</td><td>This is the statement for $n+1$. So it is true for all $n\ge1$.</td></tr></tbody></table></div>

!! Base case, hypothesis, step, conclusion. In the step you must **use** the hypothesis.
// 起点、假设、步骤、结论。步骤里一定要用到假设，没用到，多半是写错了。

### “You assume what you want to prove?” // “这不是先假设了要证的东西吗？”

No. You assume it for **one** $n$ and prove it for the **next** one. You prove the arrow $P(n)\Rightarrow P(n+1)$, not $P(n)$ itself. The base case starts the chain.
// 不是。假设的是某一个 $n$，证明的是下一个 $n+1$。你证明的是“能碰倒下一块”，至于第一块倒没倒，由起点负责。

### From $n$ to $n+1$, or from $n-1$ to $n$? // 用 $n$ 证 $n+1$，还是用 $n-1$ 证 $n$？

**Both are correct.** Only the name of the two neighbouring dominoes changes. Choose the one that is easier to write.
// 两种都对，只是给相邻两块骨牌起的名字不同。哪种好写就用哪种。

<div class="scrollx"><table class="map"><thead><tr><th>Assume 假设</th><th>Prove 证明</th><th>Use it when 什么时候用</th><th>Example 例子</th></tr></thead><tbody>
<tr><td>$P(n)$, $n\ge1$</td><td>$P(n+1)$</td><td>you **add** something: the next term of a sum<span class="zhn">往上加一项，常见于求和公式</span></td><td>$1+3+\dots+(2n-1)=n^2$</td></tr>
<tr class="hit"><td>$P(n-1)$, $n\ge2$</td><td>$P(n)$</td><td>you **take away** something: one root, one variable<span class="zhn">手里有大小为 $n$ 的对象，拆掉一块变小</span></td><td>roots of a polynomial (1.5.3), zero function (1.1), Dickson's lemma (2.3)</td></tr>
<tr><td>$P(j)$ for **all** $j<n$ from the start on<span class="zhn">比 $n$ 小的全部成立</span></td><td>$P(n)$</td><td>the smaller piece may be much smaller, not just by $1$<span class="zhn">拆完不一定刚好小 $1$，叫强归纳</span></td><td>every $n\ge2$ is a product of primes: $12=3\cdot4$ uses $3$ and $4$, not $11$</td></tr></tbody></table></div>

The German script uses the second form in 1.1, 1.5.3 and 2.3: “let $n\ge2$ and let the claim be verified in dimension $n-1$”. These proofs remove a root or a variable. In 3.3 and Appendix A.4 it uses the third form.
// 德语讲义在 1.1、1.5.3、2.3 用第二种写法，因为那些证明都是拆掉一个根或一个变量；3.3 和附录 A.4 用第三种。口试讲这些证明时，照讲义的写法最稳妥。

!! Check that the first step reaches the start. Base case $n=1$ and step from $n-1$ to $n$ for $n\ge2$: the first arrow is $P(1)\Rightarrow P(2)$. No gap.
// 起点和递推要接得上：起点是 $n=1$，递推就要从 $n\ge2$ 开始，这样第一步正好是 $P(1)\Rightarrow P(2)$，中间不缺。

### Second example: $x-1$ divides $x^n-1$ // 第二个例子：$x-1$ 整除 $x^n-1$

1. Base case $n=1$: $x-1$ divides $x-1$. // 起点成立。
2. Hypothesis: $x^n-1=(x-1)\,q$ for some polynomial $q$. // 假设对 $n$ 成立。
3. Step: $x^{n+1}-1=x\,(x^n-1)+(x-1)=(x-1)(x\,q+1)$. // 关键是拆出 $x^n-1$，这样才用得上假设。
4. So $x-1$ divides $x^{n+1}-1$, and the statement is true for all $n\ge1$. // 结论。

In ideal language: $x^n-1\in\langle x-1\rangle$ for all $n\ge1$.
// 用理想的话说：$x^n-1$ 都在 $\langle x-1\rangle$ 里。

### Two mistakes // 两个常见错误

**No base case.** “$n=n+1$ for all $n$.” The step works: from $n=n+1$ you get $n+1=n+2$. But the statement is never true. No first domino falls.
// 忘了起点：$n=n+1$ 显然是错的，可归纳步骤居然能通过，两边加 $1$ 就行。只是第一块骨牌从来没倒。

**Only examples.** $n^2+n+41$ is a prime number for $n=0,1,\dots,39$. For $n=40$ it is $41^2$. Forty good examples prove nothing.
// 只验证例子：前 $40$ 个数代进去都是素数，$n=40$ 时却等于 $41^2$。例子再多也不是证明。`},
  {name:'In algebra 用在这门课里', lvl:'must', min:8, html:T`
### Induction on the degree (1.5.3) // 对次数做归纳

**Statement.** A polynomial $f\neq0$ in $k[x]$ of degree $m$ has at most $m$ roots in $k$. For example, a polynomial of degree $2$ cannot have three roots.
// $m$ 次非零多项式最多有 $m$ 个根。这里 $n$ 换成了次数 $m$，方法完全一样。

### The idea first // 先讲思路

**Peel an onion.** Every root lets you peel off one factor $x-a$. Each time the degree drops by exactly $1$. With degree $m$ you can peel at most $m$ times, so there are at most $m$ roots.
// 像剥洋葱：每找到一个根 $a$，就能剥掉一层 $x-a$，次数正好降 $1$。一共只有 $m$ 层，所以最多 $m$ 个根。

<div data-w="peel"></div>

Peel once, and the rest is the same question with a smaller degree. That is why the proof is an induction.
// 剥一层以后，剩下的是同一个问题，只是次数小了 $1$，所以自然要用归纳法。

<div class="derive" data-d="n1"></div>

+++ Three tools you need first // 先弄懂三个工具

**Tool 1: root means factor.** If $f(a)=0$, then $f=(x-a)\,q$. Reason: divide by $x-a$. The remainder is a constant $r$, and putting in $x=a$ gives $0=f(a)=0\cdot q(a)+r$, so $r=0$.
// 工具一：有根就有因式。除以 $x-a$，余数是常数，代入 $a$ 发现余数是 $0$。

**Tool 2: degrees add up.** $\deg\big((x-a)\,q\big)=1+\deg q$. So $\deg q=m-1$.
// 工具二：相乘时次数相加，所以 $q$ 的次数正好少 $1$。

**Tool 3: in a field a product is $0$ only if a factor is $0$.** Let $u\,v=0$ and $u\neq0$. Multiply by $u^{-1}$: $v=u^{-1}u\,v=0$.
// 工具三：域里两个数乘出 $0$，必有一个是 $0$。因为非零的那个可以除掉。

+++

+++ Full proof // 完整证明

We use induction on the degree $m$ of $f\neq0$.
// 对次数 $m$ 做归纳。

1. **Base case $m=0$.** $f$ is a constant $c\neq0$. It is never $0$, so it has $0$ roots, and $0\le0$. // 起点：非零常数没有根。
2. **Hypothesis.** Every non-zero polynomial of degree $m-1$ has at most $m-1$ roots. // 假设 $m-1$ 次时成立。
3. **Step.** Let $\deg f=m\ge1$. If $f$ has no root, we are done, because $0\le m$. // 没有根，结论显然成立。
4. Otherwise choose a root $a$. By tools 1 and 2, $f=(x-a)\,q$ with $\deg q=m-1$. // 有根就剥一层。
5. Let $b\neq a$ be any other root. Then $0=f(b)=(b-a)\,q(b)$, and $b-a\neq0$. By tool 3, $q(b)=0$. // 其他的根代进去，$b-a$ 不是 $0$，只能是 $q(b)=0$。
6. So every other root of $f$ is a root of $q$. By the hypothesis there are at most $m-1$ of them. // 其他的根全是 $q$ 的根，最多 $m-1$ 个。
7. Together with $a$: at most $(m-1)+1=m$ roots. // 加上 $a$ 自己，最多 $m$ 个。

+++

+++ The lecturer's version, line by line // 老师的写法，逐句对照

<div class="scrollx"><table class="map"><thead><tr><th>In the lecture notes 讲义写的</th><th>What it means 意思</th></tr></thead><tbody>
<tr><td>Induction on $m:=\deg f$. For $m=0$ this is clear.</td><td>steps 1 and 2<span class="zhn">“显然”是因为非零常数没有根</span></td></tr>
<tr><td>If $f$ has no roots in $k$, we are done, because $0\le m$.</td><td>step 3<span class="zhn">没有根时，根的个数是 $0$</span></td></tr>
<tr><td>Use long division: $f=(x-a)q+r$ with $r\in k$. Since $f(a)=0$, $r=0$.</td><td>tool 1<span class="zhn">老师在这里现场证明了“有根就有因式”</span></td></tr>
<tr><td>$q$ is a polynomial of degree $m-1$. By induction it has at most $m-1$ roots.</td><td>tool 2 and step 6<span class="zhn">对 $q$ 用归纳假设</span></td></tr>
<tr><td>So $f$ has at most $m$ roots (the root $a$ and the roots of $q$).</td><td>steps 5 and 7<span class="zhn">第 5 步老师没写出来：为什么其他的根一定是 $q$ 的根</span></td></tr></tbody></table></div>

+++

**“At most”, not “exactly”.** $x^2+1$ has degree $2$ and no real root. $(x-2)^2$ has degree $2$ and only one root.
// 是“最多”，不是“正好”：可能没有根，也可能同一个根剥两次。


**Where do we need the field?** From $(b-a)\,q(b)=0$ and $b\neq a$ we conclude $q(b)=0$. Modulo $6$ this fails, because $2\cdot3\equiv0$. There $x^2+x$ has degree $2$ but **four** roots: $0,2,3,5$.
// 域用在哪？由乘积为 $0$ 推出其中一个是 $0$。模 $6$ 不是域，$2\cdot3\equiv0$，于是二次的 $x^2+x$ 竟然有四个根。

### Where the course uses induction // 课程里还用在哪

<div class="scrollx"><table class="map"><thead><tr><th>Statement 结论</th><th>Induction on 对什么归纳</th></tr></thead><tbody>
<tr><td>at most $\deg f$ roots (1.5.3) 根的个数</td><td>the degree 次数</td></tr>
<tr><td>over an infinite field, “$0$ everywhere” means zero polynomial (1.1) 处处为 $0$ 就是零多项式</td><td>the number of variables 变量个数</td></tr>
<tr><td>Dickson's lemma (2.3): finitely many corners 楼梯只有有限个拐角</td><td>the number of variables 变量个数</td></tr></tbody></table></div>

### Strong induction // 强归纳法

Sometimes the step goes back further than one. Then assume the statement for **all** smaller numbers, not only for the one before.
// 有时一步退回去不止一格，就假设比它小的**全部**成立，而不只是前一个。

**Example: division with remainder.** Divide $x^3+1$ by $x^2$: subtract $x\cdot x^2$ and $1$ is left. The degree fell from $3$ to $0$, not to $2$. So “true for degree $m-1$” is not enough. We need “true for all degrees below $m$”.
// 带余除法就是这样：减一次，次数可能从 $3$ 直接掉到 $0$，所以要假设所有更低的次数都成立。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
### Your turn // 自己写一遍

<div class="derive" data-d="n2"></div>

<div class="quiz" data-q="n1"></div>

<div class="quiz" data-q="n2"></div>

<div class="quiz" data-q="n3"></div>

<div class="quiz" data-q="n4"></div>

<div class="quiz" data-q="n5"></div>

### Oral questions // 口试问答

+++ How does a proof by induction work? // 归纳法怎么证明？

First I prove the statement for the smallest $n$. Then I assume it for one $n$ and prove it for $n+1$. So it holds for all $n$, like a row of dominoes.
// 起点、假设、步骤，最后一句用骨牌收尾。

+++

+++ Why has a polynomial of degree $m$ at most $m$ roots? // 为什么最多 $m$ 个根？

Induction on $m$. A non-zero constant has no root. If $a$ is a root of $f$, then $f=(x-a)\,q$ with $\deg q=m-1$. Every other root of $f$ is a root of $q$, and $q$ has at most $m-1$ roots. Together at most $m$.
// 有根 $a$ 就拆出 $x-a$，剩下的次数少 $1$，用归纳假设。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`},
  {name:'Proof toolbox 证明工具箱', lvl:'must', min:6, html:T`
Almost every proof in this course uses one of these eight tricks. Learn to recognise them, and long proofs become short.
// 这门课的证明，翻来覆去就是下面八招。认出是哪一招，长证明就变短了。

### Direct, or by a detour // 正面证，或者绕一下

**1. Contradiction.** Assume the opposite, calculate, and reach something impossible. Example: if a non-zero polynomial were $0$ at infinitely many points, it would have too many roots.
// 反证法：假设结论不对，一路推，推出不可能的事。标志句：“Suppose not.”

**2. Contrapositive.** Instead of “$A$ implies $B$” show “not $B$ implies not $A$”. Both say the same. Example: “if it rains, the street is wet” is the same as “if the street is dry, it does not rain”.
// 逆否命题：要证 $A\Rightarrow B$，改证“$B$ 不成立时 $A$ 也不成立”。“下雨地就湿”等于“地没湿就没下雨”。

**3. “$A$ or $B$”: assume $A$ fails, show $B$.** Example: to show that a point is in $V$ or in $W$, assume it is not in $V$.
// 要证“$A$ 或 $B$”，就假设 $A$ 不成立，去证 $B$。

### Two halves // 要证两半的

**4. “If and only if”: two directions.** “$\Rightarrow$” and “$\Leftarrow$” are two separate proofs. Usually one is easy.
// 当且仅当，要证两个方向，通常一个容易一个难。先说容易的，能稳住口试节奏。

**5. Equal sets: two inclusions.** For $A=B$ show $A\subseteq B$ and $B\subseteq A$.
// 集合相等，证两次包含。

### Smallest and next // 最小的和下一个

**6. Choose the smallest.** Take a member of smallest degree, or a way of writing with the smallest leading term. Then show: if it did not work, there would be a smaller one.
// 挑最小的：假如不行，就能造出更小的，矛盾。

**7. Induction.** Reduce the question to the same question with degree $m-1$ or with one variable less.
// 归纳法：化成同一个问题，只是次数少 $1$ 或者变量少一个。

**8. Never decreasing forever.** A strictly falling sequence of non-negative whole numbers must stop. The same holds for monomials in a monomial order. This shows that algorithms stop.
// 一直严格变小，就一定会停。证明算法会停，用的都是它。

### Where you meet them // 在哪里用到

<div class="scrollx"><table class="map"><thead><tr><th>Theorem 定理</th><th>Tricks 用到的招</th></tr></thead><tbody>
<tr><td><a href="#l-gcd">Every ideal of $k[x]$ has one generator</a> 只需一个生成元</td><td>5, 6, 1</td></tr>
<tr><td><a href="#l-poly">Zero everywhere means zero polynomial</a> 处处为 $0$ 就是零多项式</td><td>4, 1, 7</td></tr>
<tr><td><a href="#l-variety">A union of varieties is a variety</a> 并集是簇</td><td>5, 3</td></tr>
<tr><td><a href="#l-monideal">Dickson's lemma</a> Dickson 引理</td><td>7</td></tr>
<tr><td><a href="#l-groebner">Hilbert's basis theorem</a> 希尔伯特基定理</td><td>5, 1</td></tr>
<tr><td><a href="#l-spair">S-pair criterion</a> S-对判别法</td><td>4, 6, 1</td></tr>
<tr><td><a href="#l-buchberger">Buchberger's algorithm stops</a> 算法会停</td><td>8</td></tr>
<tr><td><a href="#res-1">Common factor and resultant</a> 公因式和结式</td><td>4, 2</td></tr></tbody></table></div>

### How to give a proof in the oral exam // 口试时怎么讲证明

1. Say what is to be shown. // 先说要证什么。
2. Say the idea in one sentence. // 用一句话说思路。
3. Name the trick: “I use induction on the degree.” // 说明用哪一招。
4. Then write the steps. If you get stuck, go back to the idea. // 再写步骤。卡住了，就回到思路。`}],
  derive:{n1:{title:T`Proof // 证明`, hints:[
      T`Base case $m=0$: $f$ is a non-zero constant, so it has no root. $0\le0$. // 起点：非零常数没有根。`,
      T`Hypothesis: the statement is true for degree $m-1$. Let $\deg f=m\ge1$. If $f$ has no root, we are done. // 假设 $m-1$ 次成立。没有根就不用证了。`,
      T`Otherwise let $a$ be a root. Then $f=(x-a)\,q$ with $\deg q=m-1$. // 有根 $a$，就能整除出 $x-a$（上一课）。`],
      done:T`<p class="en">Let $b\neq a$ be another root: $0=f(b)=(b-a)\,q(b)$. Since $b-a\neq0$ and $k$ is a field, $q(b)=0$. So all other roots are roots of $q$, and by the hypothesis there are at most $m-1$. Together with $a$: at most $m$.<span class="zhn">其他的根都是 $q$ 的根，由归纳假设最多 $m-1$ 个，加上 $a$ 自己，最多 $m$ 个。</span></p>`},
    n2:{title:T`Prove $1+2+4+\dots+2^n=2^{n+1}-1$ for all $n\ge0$ // 证明这个等式`, hints:[
      T`Base case $n=0$: left side $1$, right side $2^1-1=1$. // 起点是 $n=0$，不是 $1$。`,
      T`Hypothesis: $1+2+\dots+2^n=2^{n+1}-1$ for one $n$. Which number do you add to reach $n+1$? // 下一个要加的数是几？`,
      T`Add $2^{n+1}$ on both sides. // 两边加 $2^{n+1}$。`],
      done:T`$$2^{n+1}-1+2^{n+1}=2\cdot2^{n+1}-1$$ $$=2^{n+2}-1$$<p class="en">This is the statement for $n+1$.<span class="zhn">正好是 $n+1$ 时的等式，证完。</span></p>`}},
  cards:[['n-1',T`The four lines of an induction proof? // 归纳证明的四行？`,T`Base case, hypothesis, step, conclusion. The step must use the hypothesis. // 起点、假设、步骤、结论。`],
    ['n-2',T`Step for $1+3+\dots+(2n-1)=n^2$? // 归纳步骤怎么写？`,T`Add $2n+1$: $n^2+2n+1=(n+1)^2$. // 正方形外面再包一层。`],
    ['n-3',T`Why has $f\neq0$ of degree $m$ at most $m$ roots? // 为什么最多 $m$ 个根？`,T`Induction on $m$: root $a$ gives $f=(x-a)\,q$, and $q$ has at most $m-1$ roots. // 拆出 $x-a$，次数少 $1$。`],
    ['n-4',T`When do you need strong induction? // 什么时候用强归纳？`,T`When the step may go back more than one, as in division: the degree can fall by more than $1$. // 一步可能退不止一格时。`]]};

Object.assign(window.QUIZ, {
  'n1':{type:'num', q:T`$1+3+5+\dots+19=$ ? // 用刚证明的公式算`, ans:[100], why:T`$19=2\cdot10-1$, so $n=10$ and the sum is $10^2$. // 一共 $10$ 个奇数。`, hint:T`How many odd numbers are there? Solve $2n-1=19$. // 先算有几个奇数。`},
  'n2':{type:'mc', q:T`What do you assume in the induction step? // 归纳步骤里假设什么？`, opts:[T`The statement for all $n$ // 对所有 $n$ 都成立`,T`The statement for one $n$ // 对某一个 $n$ 成立`,T`The statement for $n+1$ // 对 $n+1$ 成立`], ans:1, why:T`From one $n$ you prove the next. Assuming it for all $n$ would assume the result. // 从某一个推下一个。假设全部成立，就等于没证。`, hint:T`One domino knocks over the next one. // 一块碰倒下一块。`},
  'n3':{type:'mc', q:T`“$n^2+n$ is odd for all $n\ge1$. Step: $(n+1)^2+(n+1)=(n^2+n)+2(n+1)$, and odd plus even is odd.” What is wrong? // 这个“证明”错在哪？`, opts:[T`The formula in the step // 步骤里的等式`,T`The base case is missing // 没有验证起点`,T`Nothing, it is correct // 没错`], ans:1, why:T`$1^2+1=2$ is even. The step is correct, but the first domino never falls. // 步骤没问题，可 $n=1$ 时就是偶数，第一块没倒。`, hint:T`Try $n=1$. // 代入 $n=1$ 试试。`},
  'n4':{type:'num', q:T`$1+2+4+\dots+2^9=$ ? // 用上面证明的公式算`, ans:[1023], why:T`$2^{10}-1=1023$. // $n=9$，所以是 $2^{10}-1$。`, hint:T`$2^{n+1}-1$ with $n=9$. // 代入 $n=9$。`},
  'n5':{type:'mc', q:T`A polynomial in $\mathbb{Q}[x]$ has degree at most $3$ and the roots $1,2,3,4$. Then it is: // 次数最多 $3$，却有四个根，它是：`, opts:[T`$(x-1)(x-2)(x-3)(x-4)$`,T`the zero polynomial // 零多项式`,T`impossible // 不可能存在`], ans:1, why:T`A non-zero one would have at most $3$ roots. So only $f=0$ is left. // 非零的话最多三个根，所以只能是零多项式。`, hint:T`The statement about roots needs $f\neq0$. // 定理要求 $f\neq0$。`},
  'f1':{type:'num', q:T`Modulo $7$, which number is the inverse of $3$ **for multiplication**? // 模 $7$ 时，$3$ 的**乘法**逆元是几？`, ans:[5], why:T`Inverse means: back to the neutral element. For $\cdot$ this is $1$: $3\cdot5=15\equiv1\pmod 7$, so the answer is $5$. For $+$ it is $0$: $3+4=7\equiv0\pmod 7$, so $4$ is the inverse for $+$. // 逆元就是“和它一起算，回到单位元”。乘法的单位元是 $1$（乘 $1$ 不变），所以乘法逆元是 $5$。加法的单位元是 $0$（加 $0$ 不变），所以加法逆元是 $4$。`, hint:T`Find $b$ such that $3b$ leaves the remainder $1$ on division by $7$. // 找 $b$，使 $3b$ 除以 $7$ 余 $1$。`},
  'f2':{type:'mc', q:T`Which one is a field? // 哪个是域？`, opts:[T`$\mathbb{Z}$`,T`$\mathbb{Q}$`,T`$\mathbb{Q}[x]$`,T`a clock with $4$ hours // 4 小时的钟`], ans:1, why:T`In the others $2$, $x$ and $2$ have no inverse. // 其他三个里分别是 $2$、$x$、$2$ 没有逆元。`, hint:T`Can you divide by every non-zero element? // 每个非零元素都能当除数吗？`},
  'x1':{type:'mc', q:T`$\{0,1,2,3,\dots\}$ with $+$ is not a group. Which condition fails? // 自然数的加法差了哪一条？`, opts:[T`closed // 封闭`,T`neutral element // 单位元`,T`inverses // 逆元`], ans:2, why:T`$3+{?}=0$ has no answer in the set. The other conditions hold, with neutral element $0$. // $3$ 加哪个自然数都得不到 $0$。其他三条都满足。`, hint:T`Ask with $+$ only: is there a number with $3+{?}=0$? // 只用加法来问。`},
  'x2':{type:'mc', q:T`The odd whole numbers with $+$. Which condition fails? // 奇数的加法，差了哪一条？`, opts:[T`closed // 封闭`,T`associative // 结合律`,T`none, it is a group // 都满足，是群`], ans:0, why:T`$1+1=2$ is not odd. // $1+1=2$ 不是奇数，跑出去了。这才是真正的不封闭。`, hint:T`Add two odd numbers. // 随便加两个奇数。`},
  'x3':{type:'mc', q:T`The even whole numbers with $+$: // 偶数（含负数和 $0$）的加法：`, opts:[T`abelian group // 阿贝尔群`,T`not closed // 不封闭`,T`no inverses // 没有逆元`], ans:0, why:T`Even plus even is even, $0$ is even, and $-4$ undoes $4$. The order does not matter, so it is abelian. // 四条都满足，还能换顺序。`, hint:T`Check the four conditions one by one. // 四条逐条检查。`},
  'x4':{type:'mc', q:T`$\mathbb{Z}$ with $\cdot$ only. Which condition fails? // 整数只看乘法，差了哪一条？`, opts:[T`closed // 封闭`,T`neutral element // 单位元`,T`inverses // 逆元`], ans:2, why:T`The neutral element is $1$. But $2\cdot{?}=1$ has no answer in $\mathbb{Z}$. // 单位元是 $1$，这一条有。可 $2$ 乘哪个整数都得不到 $1$。`, hint:T`First find the neutral element for $\cdot$. // 先想乘法的单位元是几。`},
  'x5':{type:'mc', q:T`$\mathbb{Z}$ with $-$ as the operation. Is it a group? // 把减法当成运算，整数是群吗？`, opts:[T`yes // 是`,T`no, it is not closed // 不是，不封闭`,T`no, it is not associative // 不是，不满足结合律`], ans:2, why:T`$(5-3)-1=1$, but $5-(3-1)=3$. It is closed. // 整数减整数还是整数，所以封闭；但括号一挪，结果就变。`, hint:T`Compare $(5-3)-1$ and $5-(3-1)$. // 比较这两个结果。`},
  'x6':{type:'mc', q:T`$\mathbb{Q}\setminus\{0\}$ with $\cdot$: // 去掉 $0$ 的有理数，只看乘法：`, opts:[T`not a group, because $0$ is missing // 不是群，因为没有 $0$`,T`abelian group // 阿贝尔群`,T`group, but not abelian // 是群，但不是阿贝尔群`], ans:1, why:T`The neutral element for $\cdot$ is $1$, not $0$. And $\tfrac ab$ has the inverse $\tfrac ba$. // 乘法的单位元是 $1$，所以不需要 $0$。上下颠倒就是逆元。`, hint:T`Which number is neutral for $\cdot$? // 乘法的单位元是几？`},
  'x7':{type:'num', q:T`Modulo $11$: the inverse of $4$ for $+$? // 模 $11$ 时，$4$ 的**加法**逆元是几？`, ans:[7], why:T`$4+7=11\equiv0$. For $+$ we go back to $0$. // 加法要回到 $0$。`, hint:T`$4+{?}\equiv0\pmod{11}$`},
  'x8':{type:'num', q:T`Modulo $11$: the inverse of $4$ for $\cdot$? // 模 $11$ 时，$4$ 的**乘法**逆元是几？`, ans:[3], why:T`$4\cdot3=12\equiv1$. For $\cdot$ we go back to $1$. // 乘法要回到 $1$。`, hint:T`$4\cdot{?}\equiv1\pmod{11}$`},
  'x9':{type:'num', q:T`Modulo $8$: which of $1,\dots,7$ have an inverse for $\cdot$? List them all. // 模 $8$ 时，哪些数有乘法逆元？全部写出来。`, ans:[1, 3, 5, 7], why:T`$1\cdot1$, $3\cdot3=9$, $5\cdot5=25$, $7\cdot7=49$ are all $\equiv1$. The even numbers only reach even remainders. So $\mathbb{Z}/8\mathbb{Z}$ is a ring, not a field. // 偶数乘谁余数都是偶数，得不到 $1$。`, hint:T`Can an even number times something leave the remainder $1$? // 偶数的倍数除以 $8$，能余 $1$ 吗？`},
  'x10':{type:'mc', q:T`Which inverses must a **ring** have? // **环**必须有哪种逆元？`, opts:[T`only for $+$ // 只要加法的`,T`only for $\cdot$ // 只要乘法的`,T`for both // 两种都要`,T`none // 都不要`], ans:0, why:T`The addition of a ring is an abelian group, and a group has inverses. For $\cdot$ they are optional. // 环的加法是阿贝尔群，所以加法逆元必须有。乘法逆元是域才要求的。`, hint:T`What kind of structure is a ring if you look only at $+$? // 环只看加法是什么？`},
  'x11':{type:'mc', q:T`Which one is a field? // 哪个是域？`, opts:[T`$\mathbb{Z}/9\mathbb{Z}$`,T`$\mathbb{Z}/11\mathbb{Z}$`,T`$\mathbb{Z}/15\mathbb{Z}$`], ans:1, why:T`$11$ is prime. But $3\cdot3\equiv0\pmod 9$ and $3\cdot5\equiv0\pmod{15}$: two non-zero numbers give $0$, so you cannot divide by them. // $11$ 是素数。$9$ 和 $15$ 能拆开，两个非零的数乘出了 $0$，它们就没有逆元。别被“奇数”骗了。`, hint:T`$\mathbb{Z}/n\mathbb{Z}$ is a field if and only if $n$ is … // $n$ 是什么数的时候才是域？`},
  'x12':{type:'num', q:T`$\mathbb{F}_2=\{0,1\}$ is the smallest field. What is $-1$ in it, $0$ or $1$? // 最小的域只有 $0$ 和 $1$。里面的 $-1$ 是几？`, ans:[1], why:T`$1+1=2\equiv0$, so $1$ undoes itself: $-1=1$. // $1$ 加自己就回到 $0$，所以它是自己的加法逆元。`, hint:T`$1+{?}\equiv0\pmod 2$`},
  'x13':{type:'mc', q:T`$4x+5x=(4+5)x$ // 这一步用了什么？`, opts:[T`associative law // 结合律`,T`distributive law // 分配律`,T`commutative law // 交换律`], ans:1, why:T`It connects $+$ and $\cdot$. This is factoring out. // 它把加法和乘法连起来，也就是提公因式。`, hint:T`How many different operations appear? // 出现了几种运算？`},
  'x14':{type:'mc', q:T`$(-2)+(2+x)=((-2)+2)+x$ // 这一步用了什么？`, opts:[T`associative law // 结合律`,T`distributive law // 分配律`,T`commutative law // 交换律`], ans:0, why:T`Only the brackets moved. The order $-2,\ 2,\ x$ stayed the same. // 只挪了括号，三个数的顺序没变。`, hint:T`Did the order change, or the brackets? // 变的是顺序还是括号？`},
  'x15':{type:'mc', q:T`The $2\times2$ matrices with $+$ and $\cdot$ are: // $2\times2$ 矩阵是：`, opts:[T`not a ring // 不是环`,T`a ring, but not a commutative one // 是环，但不是交换环`,T`a commutative ring // 交换环`], ans:1, why:T`The addition is commutative, but $AB\neq BA$ in general. In our course all rings are commutative, for example $k[x_1,\dots,x_n]$. // 加法能交换，乘法不一定。我们课上用的都是交换环。`, hint:T`The word “commutative ring” speaks about the multiplication. // “交换环”说的是乘法。`},
  'x16':{type:'mc', q:T`Where does $\sqrt3\,x+\tfrac12$ lie? // 它在哪里？`, opts:[T`in $\mathbb{Q}[x]$ and in $\mathbb{R}[x]$ // 两个里都在`,T`in $\mathbb{R}[x]$, not in $\mathbb{Q}[x]$ // 只在 $\mathbb{R}[x]$ 里`,T`in $\mathbb{Q}[x]$, not in $\mathbb{R}[x]$ // 只在 $\mathbb{Q}[x]$ 里`], ans:1, why:T`Look only at the coefficients: $\sqrt3$ is not a fraction. // 只看系数，$\sqrt3$ 不是分数。`, hint:T`$k[x]$: the coefficients come from $k$. // $k$ 管的是系数。`},
  'x17':{type:'mc', q:T`Which one has an inverse for $\cdot$ in $\mathbb{Q}[x]$? // 哪个在 $\mathbb{Q}[x]$ 里有乘法逆元？`, opts:[T`$x$`,T`$x+1$`,T`$5$`], ans:2, why:T`$5\cdot\tfrac15=1$. Degrees add up when you multiply, so only non-zero constants can reach the constant $1$. // 相乘时次数相加，所以只有非零常数才能乘出 $1$。这也说明 $k[x]$ 不是域。`, hint:T`What happens to the degree when you multiply? // 相乘时次数怎么变？`},
  'x18':{type:'num', q:T`In $\mathbb{F}_5$ let $f=x(x-1)(x-2)(x-3)(x-4)+1$. What is $f(3)$? // $f(3)$ 是多少？`, ans:[1], why:T`The factor $x-3$ becomes $0$, so the product is $0$. The same happens for every element, so $f$ has no root. // $x-3$ 变成 $0$，整个乘积就是 $0$。每个元素都这样，所以 $f$ 没有根。`, hint:T`Which factor becomes $0$? // 哪个括号变成 $0$？`},
  'x19':{type:'num', q:T`Find all roots of $x^2+1$ in $\mathbb{F}_5$. // 求 $x^2+1$ 在 $\mathbb{F}_5$ 里的所有根。`, ans:[2, 3], why:T`Put in $0,1,2,3,4$: the values are $1,2,5,10,17$, and modulo $5$ that is $1,2,0,0,2$. So the roots are $2$ and $3$. Over $\mathbb{R}$ there is no root. It depends on the field. // 五个数全部代一遍，得数为 $0$ 的只有 $2$ 和 $3$。在 $\mathbb{R}$ 里没有根，在 $\mathbb{F}_5$ 里有两个。有没有根要看在哪个域里。`, hint:T`There are only five candidates: $0,1,2,3,4$. // 只有五个数，全试一遍。`},
  'f5':{type:'mc', q:T`Why is $\{1,2,3,\dots\}$ with $+$ not a group? // 正整数的加法为什么不是群？`, opts:[T`It is not closed. // 不封闭。`,T`It is not associative. // 不满足结合律。`,T`It has no neutral element. // 没有单位元。`], ans:2, why:T`$0$ is missing, so there are no inverses either. It **is** closed: positive plus positive is positive. $2-5=-3$ leaves the set, but that is subtraction, and the operation here is $+$. // 缺 $0$，所以也谈不上逆元。它**是**封闭的：正数加正数还是正数。$2-5$ 会跑出去，但那是减法，说明的是没有逆元，不是不封闭。`, hint:T`Look only at $+$. Can the sum of two positive numbers leave the set? Which number changes nothing when you add it? // 只看加法。两个正整数相加会跑出去吗？加上哪个数不会改变结果？`},
  'f6':{type:'mc', q:T`The even numbers $2\mathbb{Z}$ with $+$ and $\cdot$ are a ring in the sense of the lecture. Which property is missing? // 偶数按讲义的定义是环。它缺哪个性质？`, opts:[T`commutative // 交换`,T`unitary // 有 $1$`,T`inverses for $+$ // 加法逆元`], ans:1, why:T`$1$ is not even, and no even $e$ satisfies $2\cdot e=2$. So $2\mathbb{Z}$ is commutative, but not unitary. // $1$ 不是偶数，也没有别的偶数 $e$ 能让 $2e=2$。`, hint:T`Look for an even number $e$ with $a\cdot e=a$ for all $a$. // 找一个偶数 $e$，乘谁都不变。`},
  'f7':{type:'mc', q:T`A unitary ring has $0_R=1_R$. What does it look like? // 一个有 $1$ 的环里 $0=1$，它是什么样？`, opts:[T`It is a field. // 是一个域`,T`It is $\mathbb{Z}/2\mathbb{Z}$. // 是模 $2$ 的环`,T`It has only the element $0$. // 只有一个元素 $0$`], ans:2, why:T`$a=a\cdot1=a\cdot0=0$ for every $a$. Such a ring is not **proper**, so it is not a field. In $\mathbb{Z}/2\mathbb{Z}$ we have $0\neq1$. // 每个元素都等于 $0$。它不是 proper，所以不算域。`, hint:T`Take any $a$ and write $a=a\cdot1$. Then replace $1$ by $0$. // 任取 $a$，写成 $a\cdot1$，再把 $1$ 换成 $0$。`},
  'f4':{type:'mc', q:T`Which sentence is wrong? // 哪句话是错的？`, opts:[T`Every field is a commutative ring. // 域都是交换环。`,T`Every commutative ring is a field. // 交换环都是域。`,T`A ring with only its $+$ is an abelian group. // 环只看加法是阿贝尔群。`], ans:1, why:T`$\mathbb{Z}$ is a commutative ring, but $2$ has no inverse. // 整数就是反例。`, hint:T`Think of $\mathbb{Z}$. // 想想整数。`},
  'f3':{type:'mc', q:T`Which field is algebraically closed? // 哪个是代数闭域？`, opts:[T`$\mathbb{Q}$`,T`$\mathbb{R}$`,T`$\mathbb{C}$`], ans:2, why:T`$x^2+1$ has no root in $\mathbb{Q}$ or $\mathbb{R}$. // 前两个里 $x^2+1$ 没有根。`, hint:T`Test $x^2+1$. // 用 $x^2+1$ 检验。`},
  'p1':{type:'num', q:T`What is the total degree of $3x^2y^3-x^4+7$? // 总次数是多少？`, ans:[5], why:T`$x^2y^3$ has $2+3=5$, $x^4$ has $4$. The maximum counts. // 取最大的。`, hint:T`Add the exponents inside each monomial. // 每个单项式把指数加起来。`},
  'p2':{type:'num', q:T`How many monomials in $x,y$ have total degree at most $2$? // 总次数不超过 $2$ 的单项式有几个？`, ans:[6], why:T`$1,\ x,\ y,\ x^2,\ xy,\ y^2$. // 别忘了 $1$。`, hint:T`Do not forget $1=x^0y^0$. // $1$ 也是单项式。`},
  'p3':{type:'mc', q:T`Over $\mathbb{F}_2=\{0,1\}$, what is true for $f=x^2+x$? // 在只有 $0,1$ 的域上？`, opts:[T`$f$ is the zero polynomial // 是零多项式`,T`$f$ is not the zero polynomial, but $f(a)=0$ for all $a$ // 不是零多项式，但处处取 $0$`,T`$f(1)=2$`], ans:1, why:T`$f(0)=0$ and $f(1)=1+1=0$, but the coefficients are not all $0$. // 式子和函数是两回事。`, hint:T`Compute $f(0)$ and $f(1)$ with $1+1=0$. // 注意 $1+1=0$。`},
  'p4':{type:'mc', q:T`What is $k[x]$? // $k[x]$ 是什么？`, opts:[T`one polynomial in $x$ // 某一个关于 $x$ 的多项式`,T`the value of $k$ at $x$ // $k$ 在 $x$ 处的值`,T`the set of all polynomials in $x$ with coefficients in $k$ // 系数在 $k$ 里、关于 $x$ 的所有多项式`], ans:2, why:T`$k[x]$ is a set, even a ring. One polynomial is an element of it: $x^2+1\in k[x]$. // $k[x]$ 是一整个集合，而且是环。单独一个多项式只是它的元素。`, hint:T`We write $f\in k[x]$. What stands on the right side of $\in$? // 我们写 $f\in k[x]$。$\in$ 的右边应该是什么？`},
  'p5':{type:'num', q:T`Find all roots of $x^2+3$ in $\mathbb{F}_7=\{0,1,\dots,6\}$. // 在 $\mathbb{F}_7$ 里找出所有根，用逗号隔开。`, ans:[2, 5], why:T`$2^2+3=7=0$ and $5^2+3=28=4\cdot7=0$ in $\mathbb{F}_7$. A root is a number that makes the value $0$, and here “$0$” means divisible by $7$. // 根就是代入后得数为 $0$ 的数。在 $\mathbb{F}_7$ 里，得数能被 $7$ 整除就是 $0$。`, hint:T`Put in $0,1,\dots,6$ one after the other. When is the result a multiple of $7$? // 从 $0$ 到 $6$ 逐个代入，看得数是不是 $7$ 的倍数。`},
  'p6':{type:'mc', q:T`Over $\mathbb{R}$, $x-1$ is $0$ at $x=1$, but its coefficients are $1$ and $-1$. Is this a counterexample to the theorem? // $x-1$ 有根，系数却不是 $0$。这推翻了定理吗？`, opts:[T`No. The theorem speaks about polynomials that are $0$ at **every** point. // 没有，定理说的是在**每个**点都为 $0$。`,T`Yes. A root means that all coefficients are $0$. // 推翻了，有根就说明系数全是 $0$。`,T`No, because the theorem forbids minus signs. // 没有，因为定理不允许减号。`], ans:0, why:T`At $x=2$ the value is $1$, so $x-1$ is not the zero function. One root says nothing about all coefficients. // 代入 $2$ 得 $1$，所以它不是零函数。有一个根，不代表系数全是 $0$。`, hint:T`Put in $x=2$. // 代入 $x=2$ 看看。`},
  'p7':{type:'mc', q:T`Which polynomial over $\mathbb{F}_3$ is $0$ everywhere, but **not** the zero polynomial? // 在 $\mathbb{F}_3$ 上，哪个处处为 $0$，却**不是**零多项式？`, opts:[T`$x^2+2$`,T`$3x$`,T`$x^2+x$`,T`$x^3+2x$`], ans:3, why:T`$x^3+2x=x(x-1)(x-2)$ has one factor for each of $0,1,2$. $3x$ is a trap: $3=0$ in $\mathbb{F}_3$, so it **is** the zero polynomial. // 每个元素各有一个因子。$3x$ 是陷阱：$3=0$，所以它本来就是零多项式。`, hint:T`Test $0$, $1$ and $2$. Then look at the coefficients modulo $3$. // 先代入 $0,1,2$，再把系数也按 mod $3$ 看一遍。`},
  'p8':{type:'num', q:T`You build $\prod_{c\in\mathbb{F}_5}(x-c)$, which is $0$ everywhere on $\mathbb{F}_5$. What is its degree? // 用“$x$ 减去每个元素，全部相乘”造反例，次数是多少？`, ans:[5], why:T`$\mathbb{F}_5$ has $5$ elements $0,1,2,3,4$, so there are $5$ factors. The result is $x^5+4x$. // 五个元素，五个因子，别漏了 $0$ 对应的因子 $x$。`, hint:T`One factor for each element. How many elements are there? // 每个元素一个因子，一共几个元素？`},
  'p9':{type:'mc', q:T`Why can you not do the same over $\mathbb{R}$? // 为什么在 $\mathbb{R}$ 上不能照样造？`, opts:[T`Because in $\mathbb{R}$ a product can be non-zero although one factor is $0$. // 因为有因子为 $0$ 时乘积也可能不为 $0$。`,T`Because you would need infinitely many factors, and a polynomial has a finite degree. // 因为要乘无穷多个因子，而多项式次数有限。`,T`Because $x-c$ has no root in $\mathbb{R}$. // 因为 $x-c$ 在 $\mathbb{R}$ 里没有根。`], ans:1, why:T`Every number needs its own factor. After $m$ factors only $m$ points are covered. // 每个数都要一个因子，乘到第 $m$ 个，只管住 $m$ 个点。`, hint:T`How many numbers must be covered? // 一共要管住多少个数？`},
  'p10':{type:'num', q:T`$f\in\mathbb{R}[x]$ has degree at most $4$, or is the zero polynomial. At how many different points must you see the value $0$ to be sure that $f$ is the zero polynomial? // $f$ 最高 $4$ 次。至少在几个不同的点看到得数 $0$，才能断定它是零多项式？`, ans:[5], why:T`A non-zero $f$ has at most $4$ roots. So $4$ zeros are still possible, but $5$ are not. // 非零的话最多 $4$ 个根。看到 $4$ 个还不能断定，看到第 $5$ 个就只能是零多项式。`, hint:T`How many roots can a non-zero polynomial of degree $4$ have at most? // 非零的 $4$ 次多项式最多几个根？`},
  'p11':{type:'mc', q:T`Compare: ① all coefficients are $0$, ② $f(a)=0$ for all $a$. What fails over a finite field? // ①是系数全为 $0$，②是处处为 $0$。在有限域上，哪个方向会出错？`, opts:[T`only ① $\Rightarrow$ ② // 只有 ①推②`,T`only ② $\Rightarrow$ ① // 只有 ②推①`,T`both directions // 两个方向都错`], ans:1, why:T`① $\Rightarrow$ ② is always true: every term is $0$. ② $\Rightarrow$ ① fails for $x^2+x$ over $\mathbb{F}_2$. // ①推② 在任何域上都对，每一项都是 $0$。②推① 的反例就是 $x^2+x$。`, hint:T`Which of ① and ② is true for $x^2+x$ over $\mathbb{F}_2$? // $\mathbb{F}_2$ 上的 $x^2+x$ 满足①还是②？`},
  'p12':{type:'num', q:T`Let $f(x,y)=2xy+y-6x-3$ over $\mathbb{R}$. Sort by $y$, then find the $x$ for which the slice $f(x,y)$ is $0$ for **every** $y$. // 先按 $y$ 整理，再找：$x$ 按在哪里时，这一片对**所有** $y$ 都是 $0$？`, ans:[-.5], why:T`$f=(2x+1)\,y-(6x+3)$. Both coefficients must be $0$: $2x+1=0$ and $6x+3=0$, so $x=-\tfrac12$. Only **one** slice is $0$, so $f$ is not the zero polynomial. The proof needs **all** slices. // 两个系数都要是 $0$，得 $x=-\tfrac12$。只有**一片**为 $0$，所以 $f$ 不是零多项式。证明里要求**每一片**都为 $0$。`, hint:T`Write $f=g_1(x)\,y+g_0(x)$. A slice is $0$ for every $y$ when both $g_1(x)$ and $g_0(x)$ are $0$. // 写成 $g_1(x)\,y+g_0(x)$，这一片处处为 $0$，两个系数就都得是 $0$。`},
  'p13':{type:'mc', q:T`Step from $n-1$ to $n$: to what do we apply the induction hypothesis (the case of $n-1$ variables)? // 从 $n-1$ 推到 $n$ 时，归纳假设用在谁身上？`, opts:[T`to $f$ itself // 用在 $f$ 自己身上`,T`to the slice $f(a',x_n)$ // 用在切出来的那一片上`,T`to the coefficients $g_i(x_1,\dots,x_{n-1})$ // 用在系数 $g_i$ 上`], ans:2, why:T`The $g_i$ have $n-1$ variables, so the hypothesis fits. The slice has one variable, there we use part ②. $f$ has $n$ variables, that is what we want to prove. // $g_i$ 正好有 $n-1$ 个变量。切片只有一个变量，用的是②。$f$ 有 $n$ 个变量，那是要证的，不能先用。`, hint:T`Count the variables of each one. Which has $n-1$? // 数一数各有几个变量，谁正好是 $n-1$ 个？`},
  'p14':{type:'mc', q:T`Both $\mathbb{R}^2$ and $\mathbb{R}[x]$ are vector spaces. What does $\mathbb{R}[x]$ have in addition? // 两个都是向量空间，$\mathbb{R}[x]$ 多了什么？`, opts:[T`You can multiply two elements and get an element of the same set. // 两个元素相乘，结果还在里面。`,T`You can multiply an element by a number. // 可以乘一个数。`,T`You can add two elements. // 可以相加。`], ans:0, why:T`$x\cdot(x+1)=x^2+x$ is again in $\mathbb{R}[x]$. This product makes it a ring. The dot product in $\mathbb{R}^2$ gives a number, not a vector. // 这个乘法让它成为环。$\mathbb{R}^2$ 的点积得到的是数，不是向量。`, hint:T`Which two operations does every vector space have already? // 哪两种运算是所有向量空间本来就有的？`},
  'i1':{type:'mc', q:T`Which polynomial lies in $\langle x-1,\ y-2\rangle$? // 哪个在这个理想里？`, opts:[T`$x+y-4$`,T`$xy-1$`,T`$x^2+y-3$`,T`$x$`], ans:2, why:T`$x^2+y-3=(x+1)(x-1)+(y-2)$. The others are not $0$ at $(1,2)$. // 其他的代入 $(1,2)$ 都不是 $0$。`, hint:T`Put in the point $(1,2)$ first. // 先代入 $(1,2)$，排除不是 $0$ 的。`},
  'i2':{type:'mc', q:T`Which set is an ideal of $k[x]$? // 哪个是理想？`, opts:[T`all polynomials of degree at most $3$ // 次数不超过 $3$ 的`,T`all polynomials with $f(2)=0$ // 满足 $f(2)=0$ 的`,T`all polynomials with $f(2)=1$ // 满足 $f(2)=1$ 的`], ans:1, why:T`If $f(2)=0$, then $(hf)(2)=h(2)\cdot0=0$. The first breaks with $x\cdot x^3$, the third does not contain $0$. // 第一个乘 $x$ 会出去，第三个连 $0$ 都没有。`, hint:T`Test: is $0$ in it? Can you multiply by $x$? // 先看有没有 $0$，再乘一个 $x$ 试试。`},
  'i3':{type:'mc', q:T`An ideal $I$ contains $1$. What follows? // 理想里有 $1$，说明什么？`, opts:[T`$I=\{0,1\}$`,T`$I=k$`,T`$I=k[x_1,\dots,x_n]$`], ans:2, why:T`$h=h\cdot1\in I$ for every polynomial $h$. For equations it means "$1=0$ follows", so there is no solution. // 什么都在里面。对方程组来说就是推出了 $1=0$，无解。`, hint:T`Use condition (c) with $f=1$. // 用第三条，取 $f=1$。`},
  'i4':{type:'mc', q:T`Why is $x\notin\langle x^2\rangle$, although both are $0$ exactly at $0$? // 零点一样，为什么 $x$ 不在里面？`, opts:[T`Because every non-zero multiple of $x^2$ has degree at least $2$ // 因为 $x^2$ 的非零倍数次数至少是 $2$`,T`Because $x$ is not $0$ at $0$ // 因为 $x$ 在 $0$ 处不为 $0$`,T`It is in the ideal // 其实在里面`], ans:0, why:T`So the ideal knows more than the set of points: it also remembers multiplicity. // 理想比点集记得更多，连“重数”都记得。`, hint:T`What do elements of $\langle x^2\rangle$ look like? // 想想里面的元素都长什么样。`},
  'g1':{type:'num', q:T`What is the remainder of $x^3+2x^2+x+1$ on division by $x-1$? // 余数是多少？`, ans:[5], why:T`The remainder is $f(1)=1+2+1+1=5$. // 代入 $1$ 就行，不用真的除。`, hint:T`The remainder on division by $x-a$ is $f(a)$. // 余数等于 $f(a)$。`},
  'g2':{type:'mc', q:T`$\langle x^2-1,\ x^2-3x+2\rangle=$ ?`, opts:[T`$\langle x-1\rangle$`,T`$\langle 1\rangle$`,T`$\langle x+1\rangle$`,T`$\langle (x-1)(x+1)(x-2)\rangle$`], ans:0, why:T`$(x-1)(x+1)$ and $(x-1)(x-2)$: the gcd is $x-1$. // 生成元就是最大公因式，不是最小公倍式。`, hint:T`Factor both. // 先因式分解，找共有的。`},
  'g3':{type:'mc', q:T`Is $x^3-8$ in $\langle x^2-4,\ x^2-2x\rangle$? // 在不在里面？`, opts:['yes 在','no 不在'], ans:0, why:T`The gcd is $x-2$, and $2^3-8=0$, so $x-2$ divides $x^3-8$. // 先求最大公因式 $x-2$，再代入 $2$。`, hint:T`First find the gcd of the two generators. // 先求两个生成元的最大公因式。`},
  'g4':{type:'mc', q:T`In the proof that every ideal of $k[x]$ has one generator, which element do we choose? // 证明里挑的是哪个元素？`, opts:[T`the one with the most terms // 项最多的`,T`a non-zero one of smallest degree // 次数最小的非零元素`,T`the first generator // 第一个生成元`], ans:1, why:T`Then the remainder, which is in $I$ and smaller, must be $0$. // 余数更小，只能是 $0$。`, hint:T`The remainder has to be impossible unless it is $0$. // 要让余数“没有地方去”。`}
});
}

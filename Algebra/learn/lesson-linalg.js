/* 工具章：线性代数。只写这门课离不开的核心概念，顺序参考 MIT 18.06（Gilbert Strang），例子是自己编的。
   视频编号都从 MIT OpenCourseWare 的官方课程页核对过。 */
{
const T = String.raw;
const VID = {1:['J7DzL2_Na80','The geometry of linear equations'], 2:['QVKj3LADCnA','Elimination with matrices'], 3:['FX4C-JpTFgY','Multiplication and inverse matrices'], 6:['8o5Cmfpeo6g','Column space and nullspace'], 7:['VqP2tREMvt0','Solving Ax = 0: pivot variables, special solutions'],
  8:['9Q1q7s1jTzU','Solving Ax = b: row reduced form R'], 9:['yjBerM5jWsc','Independence, basis, and dimension'], 18:['srxexLishgY','Properties of determinants'], 19:['23LLB9mNJvc','Determinant formulas and cofactors'],
  20:['QNpj-gOXW9M','Cramer’s rule, inverse matrix, and volume'], 21:['cdZnhQjJu4I','Eigenvalues and eigenvectors'], 22:['13r9QY6cmjc','Diagonalization and powers of A'], 24:['lGGDIGizcQ0','Markov matrices; Fourier series']};
const video = (...a) => `### Watch: Prof. Strang, MIT 18.06 // 配套视频（YouTube）\n\n<ul class="vids">${a.map(([n, zh]) => `<li><a href="https://www.youtube.com/watch?v=${VID[n][0]}" target="_blank" rel="noopener">Lecture ${n}: ${VID[n][1]}</a><span class="zhn" lang="zh">${zh}</span></li>`).join('')}</ul>`;

Object.assign(window.CHAPTERS, {'ch-linalg': {topic:'linalg', zh:'线性代数', en:'Linear algebra: solving equations', de:'Lineare Algebra', lessons:['l-solve','l-kernel','l-det','l-eigen'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
One question: how do we solve equations in which every unknown is only multiplied by a number and added?
// 只有一个问题：每个未知数只乘一个数再相加，这样的方程组怎么解？
=> $Ax=b$: the matrix $A$ holds the coefficients, the vector $x$ the unknowns, the vector $b$ the right sides. // $A$ 存系数，$x$ 是全部未知数排成一列，$b$ 是等号右边。

=== What is it for in this course? // 对这门课有什么用？
The course does the same for polynomial equations. Each tool here has a bigger brother there.
// 这门课就是把同样的事推广到多项式方程。这里的每个工具，到那边都有一个升级版。

### The route of Prof. Strang's course // 按 Strang 的课程顺序走

<div class="scrollx"><table class="map"><thead><tr><th>Step 顺序</th><th>Why it comes next 为什么接着讲它</th><th>Lectures 对应</th></tr></thead><tbody>
<tr><td><b>1</b> pictures and elimination<span class="zhn">图像与消元</span></td><td>first learn to solve $Ax=b$<span class="zhn">先学会解方程</span></td><td>1, 2</td></tr>
<tr><td><b>2</b> null space and rank<span class="zhn">零空间与秩</span></td><td>elimination may leave free unknowns: describe all solutions<span class="zhn">消元后可能剩下自由变量，要能写出全部解</span></td><td>3, 6 to 9</td></tr>
<tr><td><b>3</b> determinant<span class="zhn">行列式</span></td><td>one number that tells whether $Ax=0$ has more than $x=0$<span class="zhn">用一个数判断有没有非零解</span></td><td>18 to 20</td></tr>
<tr><td><b>4</b> eigenvalues<span class="zhn">特征值</span></td><td>use the determinant to solve $Av=\lambda v$<span class="zhn">用行列式去解一个新方程</span></td><td>21, 22, 24</td></tr></tbody></table></div>

Left out: orthogonality, least squares, SVD. They are important in Strang's course, but not needed here.
// 正交、最小二乘、奇异值分解没有放进来：Strang 的课里很重要，但这门代数课用不到。

### Four ideas, four questions // 四个核心概念，各回答一个问题

<div class="scrollx"><table class="map"><thead><tr><th>Idea 概念</th><th>Question it answers 回答什么问题</th><th>Where it returns 在这门课哪里出现</th></tr></thead><tbody>
<tr><td><b>elimination</b> 消元</td><td>What is the solution?<span class="zhn">解是什么？</span></td><td>S-polynomials, Buchberger, elimination ideals<span class="zhn">S-多项式、Buchberger 算法、消元理想</span></td></tr>
<tr><td><b>null space, rank</b> 零空间、秩</td><td>How many solutions are there?<span class="zhn">解有多少？</span></td><td>varieties, kernel in the resultant proof<span class="zhn">簇，还有结式证明里的核</span></td></tr>
<tr><td><b>determinant</b> 行列式</td><td>Is there exactly one solution? One number decides.<span class="zhn">解是不是唯一？算一个数就知道</span></td><td>the resultant is a determinant<span class="zhn">结式就是一个行列式</span></td></tr>
<tr><td><b>eigenvalue</b> 特征值</td><td>In which directions does $A$ only stretch?<span class="zhn">哪些方向只被拉长，不被转动？</span></td><td>same trick as the resultant, roots of polynomials, optimization<span class="zhn">和结式同一招，还能求多项式的根、做优化</span></td></tr></tbody></table></div>

!! The whole chapter in one sentence: $Ax=0$ has a solution $x\neq0$ $\iff$ $\det A=0$ (for a square matrix $A$).
// 整章只记一句：方阵 $A$，$Ax=0$ 有非零解，当且仅当 $\det A=0$。结式和特征值都靠它。`}});

window.LESSONS['l-solve'] = {concept:'lineq', zh:'解方程与消元', en:'Solving equations by elimination', minutes:12,
  goal:T`After this lesson you can solve a linear system by elimination and say why this is the simplest Gröbner basis computation. // 学完能用消元解方程组，并能说出它为什么是最简单的 Gröbner 基计算。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
Combine the equations so that one unknown disappears. Then the rest is easier.
// 把几个方程加加减减，让一个未知数消失，剩下的就好解了。
=> **Gaussian elimination**: subtract multiples of one row from the rows below, until the matrix is a staircase. // 高斯消元：用上面的行去减下面的行，直到左下角全是 $0$。

=== A small example // 小例子
$x+y=5$ and $2x-y=1$. Subtract $2$ times the first from the second: $-3y=-9$, so $y=3$ and $x=2$.
// 第二个减去第一个的 $2$ 倍，$x$ 就没了，先得到 $y=3$，再代回去得 $x=2$。

=== Why is this allowed? // 为什么可以这样做？
Every step can be undone: add the multiple back. So no solution is lost and none is added.
// 每一步都能撤销（再加回来就行）。所以解不会丢，也不会多。
=> Row operations do not change the solution set of $Ax=b$. // 行变换不改变解集。

### Try it: the lines turn, the crossing point stays // 动手：直线会转，交点不动

<div data-w="lines"></div>

### Two pictures of the same system // 同一个方程组的两种看法

<div class="scrollx"><table class="map"><thead><tr><th>Picture 看法</th><th>Question 问的是</th><th>Example 例子</th></tr></thead><tbody>
<tr><td><b>rows</b> 按行看</td><td>Where do the lines meet?<span class="zhn">每个方程是一条直线，交点在哪？</span></td><td>the lines meet at $(2,3)$</td></tr>
<tr><td><b>columns</b> 按列看</td><td>Which mix of the columns gives $b$?<span class="zhn">每一列是一个向量，各取多少才能凑成 $b$？</span></td><td>$2\begin{pmatrix}1\\2\end{pmatrix}+3\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}5\\1\end{pmatrix}$</td></tr></tbody></table></div>

!! $Ax$ is a mix of the columns of $A$. The entries of $x$ say how much of each column.
// $Ax$ 就是把 $A$ 的各列按 $x$ 里的数量混合起来。Strang 反复强调这一点，后面每一课都用。

${video([1, '重点看“按行看”和“按列看”这两张图。'], [2, '重点看消元怎么一步步得到主元。'])}`},
  {name:'By hand 手算', lvl:'must', min:4, html:T`
### Three unknowns // 三个未知数

Write only the numbers. The bar stands for "$=$".
// 只写系数，竖线代表等号。

$$\left(\begin{array}{ccc|c}1&1&1&6\\1&2&3&14\\1&1&2&9\end{array}\right)\ \to\ \left(\begin{array}{ccc|c}1&1&1&6\\0&1&2&8\\0&0&1&3\end{array}\right)$$

1. Row 2 minus row 1, row 3 minus row 1: $x$ is gone from both. // 第 2、3 行都减去第 1 行，$x$ 消失。
2. The last row says $z=3$. // 最后一行直接读出 $z=3$。
3. Go back up: $y=8-2\cdot3=2$, then $x=6-2-3=1$. // 从下往上代回去，叫回代。

The first non-zero number in each row of the staircase is called a **pivot**. Here the pivots are $1,1,1$.
// 阶梯形里每行第一个非零数叫**主元**（pivot）。主元个数后面叫秩，方阵时主元的乘积就是行列式（换行要变号）。

### What can happen at the end // 最后会出现三种情况

<div class="scrollx"><table class="map"><thead><tr><th>Last row 最后一行</th><th>It says 意思是</th><th>Solutions 解</th></tr></thead><tbody>
<tr><td>$(0\ \ 1\mid 3)$</td><td>$y=3$</td><td>exactly one 正好一个</td></tr>
<tr><td>$(0\ \ 0\mid 0)$</td><td>$0=0$, this equation was superfluous<span class="zhn">这个方程是多余的，没带来新信息</span></td><td>infinitely many over $\mathbb{R}$, if a solution exists<span class="zhn">少一个约束，实数上有无穷多解（$2$ 个未知数、只剩 $1$ 个方程）</span></td></tr>
<tr><td>$(0\ \ 0\mid 1)$</td><td>$0=1$, impossible<span class="zhn">推出了矛盾</span></td><td>none 没有</td></tr></tbody></table></div>`},
  {name:'In this course 和这门课的联系', lvl:'must', min:3, html:T`
### Elimination is a Gröbner basis computation // 消元就是最简单的 Gröbner 基计算

Move everything to the left: $f=x+y-5$ and $g=2x-y-1$. Now do what Buchberger does.
// 先移项写成多项式，再按 Buchberger 的做法来一遍。

$$S(f,g)=f-\tfrac12g=\tfrac32y-\tfrac92=\tfrac32\,(y-3)$$

The leading terms $x$ and $2x$ cancel, and $y-3$ appears. It is the same line as "row 2 minus $2$ times row 1", up to a factor.
// 首项 $x$ 抵消，冒出 $y-3$。这和“第 2 行减去 $2$ 倍第 1 行”是同一步，只差一个倍数。

<div class="scrollx"><table class="map"><thead><tr><th>Linear algebra 线性代数</th><th>This course 这门课</th></tr></thead><tbody>
<tr><td>combine rows with numbers<span class="zhn">行乘上数再相加</span></td><td>combine polynomials with polynomials: the ideal $\langle f,g\rangle$<span class="zhn">乘的不只是数，还可以是多项式，得到理想</span></td></tr>
<tr><td>subtract to kill the first entry<span class="zhn">相减，消掉第一个数</span></td><td>S-polynomial<span class="zhn">相减，消掉首项</span></td></tr>
<tr><td>staircase form<span class="zhn">阶梯形</span></td><td>Gröbner basis for lex order<span class="zhn">lex 序的 Gröbner 基</span></td></tr>
<tr><td>last row contains only $z$<span class="zhn">最后一行只剩 $z$</span></td><td>elimination ideal<span class="zhn">消元理想</span></td></tr>
<tr><td>row $(0\ \ 0\mid1)$: no solution<span class="zhn">推出 $0=1$，无解</span></td><td>$1\in I$: no solution<span class="zhn">弱零点定理：复数上无解，当且仅当能推出 $1$</span></td></tr></tbody></table></div>

!! Gauss works for degree $1$. Buchberger is Gauss for every degree.
// 高斯消元管一次方程，Buchberger 算法把它推广到任意次数。口试时这句话很有用。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="lin1"></div>

<div class="quiz" data-q="lin2"></div>

<div class="quiz" data-q="lin3"></div>

### Oral question // 口试问答

+++ How is Buchberger's algorithm related to Gaussian elimination? // Buchberger 算法和高斯消元有什么关系？

Both combine two equations so that the leading terms cancel. For linear polynomials with lex order the S-polynomial step is a row operation, and the staircase form is a Gröbner basis. For higher degrees we may also multiply by monomials.
// 都是让首项抵消。一次多项式时，S-多项式就是行变换，阶梯形就是 Gröbner 基。次数高时，还要先乘单项式才能抵消。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{},
  cards:[['lin-1',T`Why may we subtract a multiple of one equation from another? // 为什么可以把一个方程的倍数减到另一个上？`,T`The step can be undone, so the solution set stays the same. // 能撤销，所以解不多也不少。`],
    ['lin-2',T`$Ax$ is a mix of what? // $Ax$ 是什么的混合？`,T`Of the columns of $A$. The entries of $x$ are the amounts. // $A$ 的各列，$x$ 是用量。`],
    ['lin-3',T`Gauss and Buchberger: what is the same? // 高斯和 Buchberger 哪里一样？`,T`Cancel leading terms by subtracting. Staircase form is a lex Gröbner basis of linear polynomials. // 都是相减消首项。`]]};

window.LESSONS['l-kernel'] = {concept:'nullspace', zh:'零空间与秩', en:'How many solutions? Null space and rank', minutes:12,
  goal:T`After this lesson you can describe all solutions of $Ax=0$ and $Ax=b$, and say where the kernel appears in the resultant. // 学完能写出 $Ax=0$ 和 $Ax=b$ 的全部解，并知道核在结式里起什么作用。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is the null space? // 零空间是什么？
All vectors that $A$ turns into $0$. They are the changes of $x$ that the equations do not notice.
// 被 $A$ 变成 $0$ 的所有向量。也就是：$x$ 朝这些方向改动，方程完全察觉不到。
=> $\ker A=\{x\in k^n:\ Ax=0\}$, where $n$ is the number of columns of $A$. Also called **null space** or **kernel**. // $k$ 是数的范围，比如 $\mathbb{R}$。$n$ 是列数，也就是未知数个数。核和零空间是同一个东西。

=== What is the rank? // 秩是什么？
The number of equations that really say something new.
// 真正有用的方程有几个，也就是消元后剩下几个非零行。
=> $\operatorname{rank}A=$ number of pivots // 主元的个数。

=== What are they for? // 有什么用？
They count the freedom that is left: unknowns minus useful equations.
// 告诉你还剩多少自由：未知数个数，减去有用的方程个数。
=> $\dim\ker A=n-\operatorname{rank}A$ // 维数公式。维数就是“有几个独立的自由方向”。

=== A small example // 小例子
$x+y+z=0$ and $x+2y+3z=0$. Three unknowns, two useful equations, so one direction is free: all multiples of $(1,-2,1)$.
// 三个未知数，两个有用的方程，剩一个自由方向：$(1,-2,1)$ 的所有倍数，是一条过原点的直线。

### Zero is always a solution // $0$ 总是解，所以没意思

$x=0$ always solves $Ax=0$. The interesting question is: **is there another one?**
// $x=0$ 代进去永远成立。真正要问的是：**除了 $0$ 还有别的解吗？** 行列式、特征值、结式问的都是这一句。

<div class="scrollx"><table class="map"><thead><tr><th>Only $x=0$ 只有零解</th><th>Some $x\neq0$ 有非零解</th></tr></thead><tbody>
<tr><td>the columns are **independent**: no column is a mix of the others<span class="zhn">各列线性无关：没有哪一列能由其他列混合出来</span></td><td>the columns are **dependent**<span class="zhn">各列线性相关</span></td></tr>
<tr><td>$A$ loses no information<span class="zhn">不同的 $x$ 得到不同的 $Ax$</span></td><td>different $x$ give the same $Ax$, so $A$ cannot be undone<span class="zhn">不同的 $x$ 结果一样，没法倒推回去</span></td></tr>
<tr><td>square $A$: there is an **inverse** $A^{-1}$ with $A^{-1}A=I$, so $x=A^{-1}b$<span class="zhn">方阵时有逆矩阵 $A^{-1}$，能把 $A$ 撤销，直接得到 $x$。$I$ 是单位矩阵，对角线是 $1$，其余是 $0$</span></td><td>square $A$: no inverse. If $Av=0$, nothing can turn $0$ back into $v\neq0$<span class="zhn">没有逆矩阵：$v$ 已经变成 $0$，再也变不回来</span></td></tr>
<tr><td>square $A$: $\det A\neq0$</td><td>square $A$: $\det A=0$</td></tr></tbody></table></div>

${video([3, '后半讲：什么时候有逆矩阵。'], [6, '零空间和列空间的定义。'], [7, '怎样算出零空间，什么是自由变量。'], [9, '线性无关、基、维数。'])}`},
  {name:'By hand 手算', lvl:'must', min:4, html:T`
### All solutions of $Ax=0$ // 求零空间

$$A=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}\ \to\ \begin{pmatrix}1&1&1\\0&1&2\end{pmatrix}$$

1. Pivots in the columns of $x$ and $y$. So $\operatorname{rank}A=2$. // $x,y$ 两列有主元，秩是 $2$。
2. The column of $z$ has no pivot. So $z$ is **free**: choose $z=1$. // $z$ 那列没有主元，叫自由变量，随便取，取 $1$ 最方便。
3. Then $y=-2$ and $x=-y-z=1$. // 回代。
4. $\ker A=\{t\,(1,-2,1):\ t\in k\}$, dimension $3-2=1$. // 全部解就是它的倍数。

### All solutions of $Ax=b$ // 右边不是 $0$ 时

!! All solutions $=$ one solution $+$ the null space.
// 全部解 = 随便找到的一个解 + 零空间。

Take $b=(6,14)$. One solution is $(1,2,3)$, because $1+2+3=6$ and $1+4+9=14$. So all solutions are $(1,2,3)+t\,(1,-2,1)$.
// 先找到一个解 $(1,2,3)$，再加上零空间里的任意向量。

+++ Why is this all of them? // 为什么这就是全部？

**Adding is allowed.** If $Ap=b$ and $Av=0$, then $A(p+v)=b+0=b$.
// 加上零空间里的向量，右边不变。

**Nothing is missing.** If $Aq=b$ too, then $A(q-p)=b-b=0$. So $q-p$ is in the null space.
// 任意另一个解 $q$，和 $p$ 的差一定在零空间里。所以一个都没漏。

+++

### When does $Ax=b$ have a solution? // 什么时候有解？

$Ax$ is always a mix of the columns. So $b$ must be a mix of the columns too. All such mixes form the **column space**.
// $Ax$ 总是各列的混合，所以 $b$ 也得能由各列混合出来。各列的全部混合叫列空间。

**Example.** The columns of $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ both lie on the line $y=2x$. $b=(3,6)$ is on it: solvable. $b=(3,5)$ is not: no solution.
// 两列都在直线 $y=2x$ 上，混合出来的也都在这条线上。$(3,6)$ 在线上，有解；$(3,5)$ 不在，无解。

${video([8, '“一个特解加零空间”就是这一讲的核心。'])}`},
  {name:'In this course 和这门课的联系', lvl:'must', min:3, html:T`
### Null space and variety // 零空间和簇

A variety is the solution set of polynomial equations. The null space is the case where all equations are linear with right side $0$.
// 簇是多项式方程组的解集。方程全是一次、右边全是 $0$ 时，簇就是零空间。

$$\ker\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}=V(x+y+z,\ x+2y+3z)$$

### The kernel inside the resultant // 结式里的核

**Question.** Do $f=x^2-3x+2$ and $g=x-1$ have a common factor?
// 问题：$f$ 和 $g$ 有没有公因式？

**Turn it into a null space.** Look for numbers $a,\ b_1,\ b_0$, not all $0$, with $a\,f+(b_1x+b_0)\,g=0$. Compare the coefficients of $x^2,\ x,\ 1$:
// 变成零空间问题：找不全为 $0$ 的数 $a,b_1,b_0$，让 $a f+(b_1x+b_0)g=0$。比较 $x^2,x,1$ 的系数，得到三个一次方程：

$$\begin{pmatrix}1&1&0\\-3&-1&1\\2&0&-1\end{pmatrix}\begin{pmatrix}a\\b_1\\b_0\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$$

The vector $(1,-1,2)$ is a solution: $f+(-x+2)\,g=0$. That is $f=(x-2)\,g$, so $g$ is a common factor.
// 非零解是 $(1,-1,2)$，也就是 $f=(x-2)g$，公因式就是 $g$。这个矩阵就是 Sylvester 矩阵。

!! Common factor $\iff$ the Sylvester matrix has a non-zero vector in its kernel $\iff$ its determinant is $0$.
// 有公因式，等于核里有非零向量，等于行列式为 $0$。结式定理就是这三句话。`},
  {name:'Practice 练习与口试', lvl:'must', min:3, html:T`
<div class="quiz" data-q="lin4"></div>

<div class="quiz" data-q="lin5"></div>

<div class="quiz" data-q="lin6"></div>

### Oral question // 口试问答

+++ What is the kernel, and where did we use it? // 什么是核？这门课哪里用到了？

The kernel of a matrix is the set of all vectors that it sends to $0$. In the proof about the resultant, a non-zero vector in the kernel of the Sylvester matrix gives $A,B$ with $Af+Bg=0$, and this means that $f$ and $g$ have a common factor.
// 定义一句，用处一句：核里的非零向量给出 $Af+Bg=0$，于是有公因式。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{},
  cards:[['lin-4',T`Define $\ker A$ in words. // 用一句话说零空间`,T`All vectors $x$ with $Ax=0$. // 被 $A$ 变成 $0$ 的所有向量。`],
    ['lin-5',T`$\dim\ker A=$ ? // 维数公式`,T`$n-\operatorname{rank}A$: unknowns minus useful equations. // 未知数个数减去有用的方程个数。`],
    ['lin-6',T`All solutions of $Ax=b$? // 全部解的形状？`,T`One solution plus the null space. // 一个特解加零空间。`]]};

window.LESSONS['l-det'] = {concept:'det', zh:'行列式从哪来', en:'Where the determinant comes from', minutes:15,
  goal:T`After this lesson you can derive $ad-bc$ yourself, explain why a zero row gives $0$, and why the resultant is a determinant. // 学完能自己推出 $ad-bc$，说清楚为什么有零行就等于 $0$，以及结式为什么是行列式。`,
  steps:[
  {name:'Where it comes from 从哪来', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
One number, computed from a square matrix, that tells you whether $Ax=b$ has exactly one solution.
// 从方阵算出来的一个数，用来判断方程组是不是正好有一个解。
=> $\det A\neq0\iff Ax=b$ has exactly one solution for every $b$ // 行列式不为 $0$，等价于无论右边是什么，都正好有一个解。

### Nobody designed the formula. It falls out of solving. // 公式不是设计出来的，是解方程解出来的

Solve this system once with letters instead of numbers:
// 把方程组的数字换成字母，老老实实解一遍：

$$\begin{aligned}ax+by&=e\\cx+dy&=f\end{aligned}$$

1. To remove $y$, multiply the first equation by $d$ and the second by $b$. // 想消掉 $y$，就让两边的 $y$ 系数一样，都变成 $bd$。
2. Subtract: $(ad-bc)\,x=ed-bf$. // 相减，$y$ 没了，$x$ 前面自己冒出了 $ad-bc$。
3. Remove $x$ in the same way: $(ad-bc)\,y=af-ce$. // 消掉 $x$ 也一样，冒出的还是同一个数。

The same number stands in front of both unknowns. To get $x$ and $y$ we must divide by it.
// 两个未知数前面都是 $ad-bc$。要解出 $x,y$ 就得除以它，所以它是不是 $0$ 决定一切。

!! $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$ is the number we must divide by to solve the system.
// 行列式就是“解方程时必须除以的那个数”。它不为 $0$，才能除，解才唯一。determinant 的意思就是“决定者”。

**If it is $0$**, step 2 says $0\cdot x=ed-bf$. Over $\mathbb{R}$ there is then no solution or there are infinitely many, never exactly one.
// 如果它是 $0$，就变成 $0\cdot x=$ 某个数。实数上要么无解，要么无穷多解，不可能正好一个。

+++ The history in four lines // 四行历史

- 1683: Seki in Japan uses determinants. 1693: Leibniz does so in a letter in Europe. // 日本的关孝和、欧洲的莱布尼茨，先后独立用到。
- 1750: Cramer gives the rule for $n$ equations with $n$ unknowns: each unknown is a fraction. // 克莱姆给出一般规则：每个未知数都是一个分数，分母就是行列式。
- 1812: Cauchy uses the word "determinant" in today's sense. // 柯西开始用今天这个意思。
- 1850: Sylvester introduces the word "matrix". // 西尔维斯特才造出“矩阵”这个词。

So determinants are older than matrices. In class you learn it the other way round, and then the formula looks as if it fell from the sky. Source: <a href="https://mathshistory.st-andrews.ac.uk/HistTopics/Matrices_and_determinants/" target="_blank" rel="noopener">MacTutor, University of St Andrews</a>.
// 先有解方程，再有行列式，最后才有矩阵。课本的顺序正好反过来，所以公式看起来像凭空冒出来的。

+++`},
  {name:'Three rules 三条规则', lvl:'must', min:5, html:T`
### Strang's way: three rules decide everything // Strang 的讲法：三条规则决定一切

For big matrices nobody wants to solve with letters. So we ask only for three properties. The last column shows them on a picture: the area spanned by two arrows. The next step explains this picture.
// 矩阵一大，用字母解方程就太长了。所以换个办法：只要求三条性质。最后一列用“面积”帮你记，下一步会专门讲这张图。

<div class="scrollx"><table class="map"><thead><tr><th>Rule 规则</th><th>In formulas 写成式子</th><th>For the area 对面积来说</th></tr></thead><tbody>
<tr><td><b>1</b> start 起点</td><td>$\det I=1$</td><td>the unit square has area $1$<span class="zhn">$I$ 是单位矩阵，正方形面积是 $1$</span></td></tr>
<tr><td><b>2</b> swap 交换</td><td>swapping two rows changes the sign<span class="zhn">交换两行，变号</span></td><td>the figure is flipped over<span class="zhn">图形翻了面</span></td></tr>
<tr><td><b>3</b> linear 线性</td><td>$\det\begin{pmatrix}ta&tb\\c&d\end{pmatrix}=t\det\begin{pmatrix}a&b\\c&d\end{pmatrix}$, and one row may be split into a sum<span class="zhn">一行乘 $t$，结果乘 $t$；一行拆成两行之和，结果也拆成两个之和。其他行不动</span></td><td>one side $t$ times as long, area $t$ times as big<span class="zhn">一条边变成 $t$ 倍，面积也变成 $t$ 倍</span></td></tr></tbody></table></div>

### Why a zero row gives $0$ // 为什么有零行就是 $0$

Take rule 3 with $t=0$: a zero row is $0$ times any row, so $\det=0\cdot(\dots)=0$. In the picture: one side has length $0$.
// 用规则 3，取 $t=0$：零行等于 $0$ 乘任意一行，所以整个结果是 $0$ 乘某个数。看图就是一条边长度为 $0$，没有面积。

**Careful.** The matrix itself does not need a zero row. It appears **after elimination**:
// 注意：原来的矩阵不一定有零行，零行是**消元之后**才出现的：

$$\det\begin{pmatrix}1&2\\2&4\end{pmatrix}=\det\begin{pmatrix}1&2\\0&0\end{pmatrix}=0$$

This is allowed because subtracting a multiple of one row from another does not change the determinant.
// 能这样算，是因为“一行减去另一行的倍数”不改变行列式。理由看下面。

+++ Why does elimination not change the determinant? // 为什么消元不改变行列式？

**First: two equal rows give $0$.** Swapping them changes the sign (rule 2), but the matrix stays the same. So $D=-D$, hence $D=0$.
// 先证：两行相同，行列式为 $0$。交换这两行，按规则 2 要变号，可矩阵没变，所以 $D=-D$，只能是 $0$。（在 $1+1=0$ 的域里这一步不行，那时直接把“两行相同得 $0$”当作规则。）

**Now subtract $t$ times row 1 from row 2** and split row 2 with rule 3:
// 再用规则 3 把第 2 行拆开：

$$\begin{aligned}&\det\begin{pmatrix}a&b\\c-ta&d-tb\end{pmatrix}\\[4pt]&=\det\begin{pmatrix}a&b\\c&d\end{pmatrix}-t\underbrace{\det\begin{pmatrix}a&b\\a&b\end{pmatrix}}_{0}\end{aligned}$$

+++

+++ The three rules force the formula $ad-bc$ // 三条规则只能推出 $ad-bc$

Split the first row into $(a,0)+(0,b)$ and the second into $(c,0)+(0,d)$. Rule 3 gives four pieces:
// 把两行各拆成两份，一共四块：

$$\begin{aligned}&\underbrace{\det\begin{pmatrix}a&0\\c&0\end{pmatrix}}_{0}+\underbrace{\det\begin{pmatrix}a&0\\0&d\end{pmatrix}}_{ad}\\[6pt]&+\underbrace{\det\begin{pmatrix}0&b\\c&0\end{pmatrix}}_{-bc}+\underbrace{\det\begin{pmatrix}0&b\\0&d\end{pmatrix}}_{0}\end{aligned}$$

The first and the last are $0$, because their rows are multiples of one row. The second is $ad\det I=ad$. The third needs one swap, so it gets a minus sign.
// 第一块和第四块的两行成倍数，为 $0$。第二块提出 $a,d$，剩 $\det I=1$。第三块要交换一次才变成 $\det I$，所以带负号。**公式里的减号就是这么来的。**

For $3\times3$ the same splitting leaves $6$ pieces: one entry from every row and every column.
// 三阶时同样拆开，只剩 $6$ 块：每行每列各取一个数。

+++

### How to compute it // 实际怎么算

!! Eliminate to a triangle, then multiply the pivots. Every swap of rows changes the sign.
// 消元成三角形，再把主元乘起来。每换一次行，变一次号。

$$\begin{aligned}\det\begin{pmatrix}1&1&1\\1&2&3\\1&3&7\end{pmatrix}&=\det\begin{pmatrix}1&1&1\\0&1&2\\0&2&6\end{pmatrix}\\[4pt]&=\det\begin{pmatrix}1&1&1\\0&1&2\\0&0&2\end{pmatrix}\\[4pt]&=1\cdot1\cdot2=2\end{aligned}$$

So "one row becomes $0$" just means "one pivot is missing", and then the product is $0$.
// 所以“有一行变成 $0$”就是“少了一个主元”，乘积自然是 $0$。你记住的结论就是这一句。

${video([18, '这一步的内容就来自这一讲：三条性质推出其他所有性质。'], [19, '从性质推出一般公式。'])}`},
  {name:'Picture 看图：面积', lvl:'must', min:3, html:T`
=== What does the number measure? // 这个数量的是什么？
$A$ moves the unit square to a parallelogram whose sides are the two columns. The determinant is its area.
// $A$ 把边长为 $1$ 的正方形变成平行四边形，两条边就是 $A$ 的两列。行列式就是它的面积。
=> $|\det A|=$ area of the parallelogram of the columns. The sign says whether it was flipped over. // 绝对值是面积；负号表示图形被翻了面。三个未知数时，面积换成体积。

### Try it: make the area $0$ // 动手：把面积压成 $0$

<div data-w="area"></div>

=== Why does area $0$ mean trouble? // 为什么面积为 $0$ 就出问题？
The whole plane is pressed onto a line. Many points land on the same place, so you cannot find out where you came from.
// 整个平面被压成一条线。很多点落在同一处，没法倒推原来是哪一点，所以解不唯一或者没有解。
=> $\det A=0\iff$ the columns are dependent $\iff\ker A\neq\{0\}$ // 行列式为 $0$，等价于各列线性相关，等价于零空间里有非零向量。

+++ Why is the area $ad-bc$? // 为什么面积正好是 $ad-bc$？

Take the columns $(a,c)$ and $(b,d)$, all numbers positive, $ad>bc$. Put the parallelogram into a rectangle with sides $a+b$ and $c+d$ and cut away what is too much:
// 取两列 $(a,c)$ 和 $(b,d)$，设都是正数。把平行四边形放进一个 $(a+b)\times(c+d)$ 的长方形，再减掉多余的部分：

- two triangles with area $\tfrac12ac$ each // 两个三角形，合起来是 $ac$
- two triangles with area $\tfrac12bd$ each // 两个三角形，合起来是 $bd$
- two small rectangles with area $bc$ each // 两个小长方形，合起来是 $2bc$

$$(a+b)(c+d)-ac-bd-2bc=ad-bc$$

+++

${video([20, '后半讲讲行列式等于体积，前半讲是克莱姆法则。'])}`},
  {name:'In this course 和这门课的联系', lvl:'must', min:3, html:T`
### The resultant is found in the same way // 结式也是这样来的

We asked: when can $ax+by=e,\ cx+dy=f$ be solved? Elimination answered with one number, $ad-bc$. The resultant asks the same kind of question for two polynomials.
// 上面问的是：方程组什么时候解唯一？消元给出一个数。结式对两个多项式问的是同类问题。

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Determinant 行列式</th><th>Resultant 结式</th></tr></thead><tbody>
<tr><td>made from 由什么算出</td><td>coefficients of $Ax=0$<br>方程组的系数</td><td>coefficients of $f$ and $g$<br>两个多项式的系数</td></tr>
<tr><td>is $0$ when 什么时候为 $0$</td><td>there is $x\neq0$ with $Ax=0$<br>有非零解</td><td>$f$ and $g$ have a common factor<br>有公因式</td></tr>
<tr><td>what is eliminated 消掉了什么</td><td>the unknowns<br>未知数</td><td>the variable $x$<br>变量 $x$</td></tr></tbody></table></div>

**The smallest case.** $f=ax+b$ and $g=cx+d$ with $a,c\neq0$. The Sylvester matrix is $\begin{pmatrix}a&c\\b&d\end{pmatrix}$, so $\mathrm{Res}(f,g)=ad-bc$.
// 最小的例子：两个一次多项式，结式就是 $ad-bc$。

It is $0$ exactly when $\tfrac ba=\tfrac dc$. Then both have the same root $-\tfrac ba$.
// 它等于 $0$，就是 $\tfrac ba=\tfrac dc$，也就是两个根 $-\tfrac ba$ 和 $-\tfrac dc$ 相同。

!! A determinant turns "is there a non-zero solution?" into "is this number $0$?". The resultant uses exactly this.
// 行列式把“有没有非零解”变成“这个数是不是 $0$”。结式用的就是这一点。

Go to: <a href="#res-1">the first lesson on resultants</a>
// 接着看结式第一课，会觉得很眼熟。`},
  {name:'Practice 练习与口试', lvl:'must', min:4, html:T`
<div class="derive" data-d="d1"></div>

<div class="quiz" data-q="lin7"></div>

<div class="quiz" data-q="lin8"></div>

<div class="quiz" data-q="lin9"></div>

<div class="quiz" data-q="lin10"></div>

### Oral question // 口试问答

+++ Why is the resultant defined as a determinant? // 结式为什么定义成行列式？

A common factor exists exactly when a certain square linear system has a non-zero solution. A square system has a non-zero solution exactly when its determinant is $0$. So this determinant is the right number to look at.
// 有公因式，等价于某个方形方程组有非零解；而有非零解，等价于行列式为 $0$。所以就看这个行列式。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{d1:{title:T`Find $ad-bc$ yourself // 自己推出 $ad-bc$`, hints:[
      T`Write $ax+by=e$ and $cx+dy=f$. Which unknown do you want to remove? // 先决定消掉哪个未知数，比如 $y$。`,
      T`Make the coefficients of $y$ equal: first equation times $d$, second times $b$. // 让两个 $y$ 的系数都变成 $bd$。`,
      T`Subtract the two equations. // 两式相减。`],
      done:T`$$\begin{aligned}adx+bdy-bcx-bdy&=ed-bf\\(ad-bc)\,x&=ed-bf\end{aligned}$$<p class="en">If $ad-bc\neq0$, we may divide, and $x=\frac{ed-bf}{ad-bc}$.<span class="zhn">能除，解就唯一。这就是两个未知数的克莱姆法则。</span></p>`}},
  cards:[['lin-7',T`Where does $ad-bc$ come from? // $ad-bc$ 从哪来？`,T`Eliminate $y$ from $ax+by=e,\ cx+dy=f$: $(ad-bc)x=ed-bf$. // 解方程时必须除以的数。`],
    ['lin-8',T`Name the three rules that define the determinant. // 三条规则？`,T`$\det I=1$; a row swap changes the sign; linear in each row. // 单位矩阵得 $1$，换行变号，对每一行线性。`],
    ['lin-9',T`Why does $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ have determinant $0$ although no row is $0$? // 没有零行，为什么行列式是 $0$？`,T`Elimination does not change the determinant and produces a zero row. The rows are dependent. // 消元后出现零行，因为两行成倍数。`],
    ['lin-10',T`$\det A$ as a picture? // 行列式的图形意义？`,T`Signed area of the parallelogram of the columns. $0$ means flattened. // 带符号的面积，$0$ 就是被压扁。`]]};

window.LESSONS['l-eigen'] = {concept:'eigen', zh:'特征值是什么', en:'What an eigenvalue is', minutes:15,
  goal:T`After this lesson you can explain eigenvalues without a formula, then derive $\det(A-\lambda I)=0$, and connect it to resultants and roots. // 学完能不用公式讲清楚特征值，再推出 $\det(A-\lambda I)=0$，并联系到结式和求根。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:5, html:T`
=== What is it? // 是什么？
A matrix moves vectors. Most vectors are turned. A few special ones keep their direction and are only made longer or shorter.
// 矩阵会移动向量，大多数向量会被转到别的方向。少数特殊的向量方向不变，只被拉长或缩短。
=> $v\neq0$ with $Av=\lambda v$: $v$ is an **eigenvector**, the number $\lambda$ is its **eigenvalue**. // 特征向量是那个特殊方向，特征值 $\lambda$ 是拉伸的倍数。$\lambda$ 为负时方向正好反过来，为 $0$ 时被压成 $0$。

### Try it: turn $v$ until $Av$ lies on the same line // 动手：转动 $v$，直到 $Av$ 和它在同一条直线上

<div data-w="eigen"></div>

=== A small example // 小例子
$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ sends $\begin{pmatrix}1\\1\end{pmatrix}$ to $\begin{pmatrix}3\\3\end{pmatrix}$: same direction, $3$ times as long. But $\begin{pmatrix}1\\0\end{pmatrix}$ goes to $\begin{pmatrix}2\\1\end{pmatrix}$: turned.
// $(1,1)$ 变成 $(3,3)$，方向没变，长了 $3$ 倍，所以特征值是 $3$。$(1,0)$ 变成 $(2,1)$，方向变了，不是特征向量。

### What is it for? Doing the same thing many times // 有什么用？同一件事重复很多次

Every month, $90\%$ of the customers of shop A stay and $10\%$ go to B. From B, $20\%$ go to A. What happens after years?
// 每个月，A 店的顾客 $90\%$ 留下、$10\%$ 去 B 店；B 店有 $20\%$ 去 A 店。很多年以后会怎样？

$$M=\begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix}$$

Each column says where the customers of one shop go. Two directions are special:
// 每一列写的是一家店的顾客去了哪里：第一列是 A 店，第二列是 B 店。有两个特殊方向：

$$M\begin{pmatrix}2\\1\end{pmatrix}=1\cdot\begin{pmatrix}2\\1\end{pmatrix},\quad M\begin{pmatrix}1\\-1\end{pmatrix}=0.7\begin{pmatrix}1\\-1\end{pmatrix}$$

1. Start with $3$ thousand customers, all in A: $(3,0)=(2,1)+(1,-1)$. // 一开始 $3$ 千人都在 A 店。把它拆成两个特征向量之和。
2. After $n$ months: $M^n(3,0)=1^n\,(2,1)+0.7^n\,(1,-1)$. // 每个月，第一份乘 $1$，第二份乘 $0.7$。矩阵乘很多次，变成了数的乘方。
3. $0.7^n$ goes to $0$. In the long run: $2$ thousand in A, $1$ thousand in B. // $0.7^n$ 越来越小，最后稳定在 $(2,1)$。

!! In an eigenvector direction the matrix behaves like a single number. That is why eigenvectors make hard problems easy.
// 在特征方向上，整个矩阵就像一个数。乘 $100$ 次矩阵，只要算 $\lambda^{100}$。这就是找特征向量的理由。

${video([21, '特征向量的定义和第一批例子。'], [22, '把向量拆成特征向量，矩阵的高次幂就好算了。'], [24, '前半讲就是“每月换店”这类问题。'])}`},
  {name:'By hand 手算', lvl:'must', min:5, html:T`
### Why $\det(A-\lambda I)=0$? // 为什么要算 $\det(A-\lambda I)=0$？

It is again about solving an equation. We look for $\lambda$ and $v\neq0$ with $Av=\lambda v$.
// 还是在解方程：未知的是数 $\lambda$ 和非零向量 $v$。

1. Bring everything to one side: $Av-\lambda v=0$. // 移项。
2. Write $\lambda v$ as $\lambda Iv$, where $I$ is the identity matrix. Then $(A-\lambda I)\,v=0$. // $I$ 是单位矩阵，$Iv=v$。矩阵不能直接减一个数，所以要写成 $\lambda I$。
3. So $v$ is a **non-zero** vector in the null space of $A-\lambda I$. // 也就是说，$A-\lambda I$ 的零空间里要有非零向量。
4. That happens exactly when $\det(A-\lambda I)=0$. // 上一课的结论：方阵有非零解，当且仅当行列式为 $0$。

!! The determinant removes $v$ from the problem. Only one equation for $\lambda$ is left.
// 行列式把 $v$ 从问题里消掉了，只剩下关于 $\lambda$ 的一个多项式方程，叫特征多项式。先求 $\lambda$，再回头求 $v$。

### Example // 例子

$$\begin{aligned}\det\begin{pmatrix}2-\lambda&1\\1&2-\lambda\end{pmatrix}&=(2-\lambda)^2-1\\&=\lambda^2-4\lambda+3\\&=(\lambda-1)(\lambda-3)\end{aligned}$$

<div class="scrollx"><table class="map"><thead><tr><th>$\lambda$</th><th>$A-\lambda I$</th><th>Null space 零空间</th><th>Check 验算</th></tr></thead><tbody>
<tr><td>$3$</td><td>$\begin{pmatrix}-1&1\\1&-1\end{pmatrix}$</td><td>$x=y$: multiples of $(1,1)$</td><td>$A(1,1)=(3,3)$</td></tr>
<tr><td>$1$</td><td>$\begin{pmatrix}1&1\\1&1\end{pmatrix}$</td><td>$x=-y$: multiples of $(1,-1)$</td><td>$A(1,-1)=(1,-1)$</td></tr></tbody></table></div>

**Quick check.** The sum of the eigenvalues is the sum of the diagonal, $3+1=2+2$. Their product is the determinant, $3\cdot1=4-1$.
// 快速验算：特征值之和等于对角线之和（叫迹），特征值之积等于行列式。

+++ Two cases that look strange // 两个看起来奇怪的情况

**No real eigenvector.** $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ turns every vector by $90^\circ$, so no direction survives. The equation is $\lambda^2+1=0$: no real solution, but $\lambda=\pm i$ over $\mathbb{C}$.
// 旋转 $90$ 度，每个方向都变了，所以没有实的特征向量。方程 $\lambda^2+1=0$ 在实数上无解，在复数上有解。这正是课程喜欢用代数闭域 $\mathbb{C}$ 的原因。

**Eigenvalue $0$.** $Av=0\cdot v=0$ means that $v$ is in the null space. So $0$ is an eigenvalue exactly when $\det A=0$.
// 特征值是 $0$，就是 $v$ 被压成 $0$，也就是 $v$ 在零空间里。注意：特征值可以是 $0$，特征向量不可以是 $0$。

+++`},
  {name:'In this course 和这门课的联系', lvl:'must', min:4, html:T`
### 1. The same trick as the resultant // 和结式是同一招

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Eigenvalue 特征值</th><th>Resultant 结式</th></tr></thead><tbody>
<tr><td>hard question<br>难的问题</td><td>is there $v\neq0$ with $Av=\lambda v$?</td><td>do $f$ and $g$ have a common factor?</td></tr>
<tr><td>as a kernel<br>变成核</td><td>$A-\lambda I$ has a non-zero kernel vector</td><td>the Sylvester matrix has one</td></tr>
<tr><td>one equation<br>变成一个方程</td><td>$\det(A-\lambda I)=0$</td><td>$\mathrm{Res}(f,g)=0$</td></tr></tbody></table></div>

### 2. It is an elimination problem // 它本身就是消元问题

$Av=\lambda v$ with $v=(x,y)$ is a system of polynomials, because $\lambda$ and $x$ are both unknown and are multiplied:
// $\lambda$ 和 $x$ 都是未知数，又乘在一起，所以这不是一次方程组，而是多项式方程组：

$$2x+y=\lambda x,\qquad x+2y=\lambda y$$

Only the direction counts, so take $x=1$. The first equation gives $y=\lambda-2$. Put it into the second: $1+2(\lambda-2)=\lambda(\lambda-2)$, that is $\lambda^2-4\lambda+3=0$.
// 特征向量只看方向，取 $x=1$（$x=0$ 会推出 $y=0$，不行）。消掉 $y$，剩下的正好是特征多项式。

### 3. Roots of a polynomial are eigenvalues // 多项式的根就是特征值

Take $f=x^2-3x+2$. Compute with polynomials, but always replace $x^2$ by $3x-2$. Then only $1$ and $x$ are needed. Multiplying by $x$ does this:
// 取 $f=x^2-3x+2$。做多项式运算时，见到 $x^2$ 就换成 $3x-2$（也就是除以 $f$ 取余数），于是只剩 $1$ 和 $x$ 两块积木。“乘以 $x$”的效果是：

$$1\mapsto x,\qquad x\mapsto x^2=-2+3x$$

$$M=\begin{pmatrix}0&-2\\1&3\end{pmatrix}$$

The first column is $x=0\cdot1+1\cdot x$, the second is $-2\cdot1+3\cdot x$. Now $\det(M-\lambda I)=-\lambda(3-\lambda)+2=\lambda^2-3\lambda+2$. The eigenvalues $1$ and $2$ are exactly the roots of $f$.
// 每一列写的是结果里有几个 $1$、几个 $x$。它的特征多项式就是 $f$ 自己，特征值 $1,2$ 就是 $f$ 的根。

With a Gröbner basis the same works for systems with several variables and finitely many solutions. This goes a little beyond the lecture.
// 有了 Gröbner 基，多个变量、有限个解的方程组也能这样求解。这一点讲义里没有细讲，了解即可。

### 4. Optimization // 应用：优化

Find the largest value of $2x^2+2xy+2y^2$ on the circle $x^2+y^2=1$. Lagrange's conditions, divided by $2$, are
// 在单位圆上求 $2x^2+2xy+2y^2$ 的最大值。列出拉格朗日条件，两边除以 $2$：

$$2x+y=\lambda x,\qquad x+2y=\lambda y,\qquad x^2+y^2=1$$

This is $Av=\lambda v$ again. The value at such a point is $\lambda$, so the maximum is $3$ and the minimum is $1$.
// 又是同一个特征值问题。在这些点上函数值正好等于 $\lambda$，所以最大值是 $3$，最小值是 $1$。课程的应用部分有全局优化，这就是最小的例子。

!! A determinant turns a question about vectors into a polynomial. Resultants and eigenvalues are two uses of this one idea.
// 行列式把“有没有这样的向量”变成一个多项式方程。结式和特征值是同一个想法的两次使用。`},
  {name:'Practice 练习与口试', lvl:'must', min:4, html:T`
<div class="derive" data-d="e1"></div>

<div class="quiz" data-q="lin11"></div>

<div class="quiz" data-q="lin12"></div>

<div class="quiz" data-q="lin13"></div>

<div class="quiz" data-q="lin14"></div>

### Oral questions // 口试问答

+++ Explain an eigenvector without a formula. // 不用公式，说说什么是特征向量

It is a direction that the matrix does not turn. The matrix only stretches it, and the eigenvalue is the stretching factor.
// 矩阵不会转动的方向，只会拉伸，倍数就是特征值。

+++

+++ What do eigenvalues and resultants have in common? // 特征值和结式有什么共同点？

Both ask whether a square linear system has a non-zero solution, and both answer with a determinant. In $\det(A-\lambda I)=0$ the vector $v$ is eliminated. In $\mathrm{Res}(f,g)=0$ the variable $x$ is eliminated.
// 都是问“方形方程组有没有非零解”，都用行列式回答。一个消掉了 $v$，一个消掉了 $x$。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{e1:{title:T`Derive $\det(A-\lambda I)=0$ and use it for $\begin{pmatrix}4&1\\2&3\end{pmatrix}$ // 推出公式，再算这个矩阵`, hints:[
      T`Start from $Av=\lambda v$ with $v\neq0$. Bring everything to the left. // 从定义出发，移项。`,
      T`$(A-\lambda I)v=0$ has a non-zero solution. What does this say about the determinant? // 方阵有非零解，行列式怎样？`,
      T`Compute $(4-\lambda)(3-\lambda)-2$ and factor it. // 展开再分解。`],
      done:T`$$\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)$$<p class="en">$\lambda=5$: $-x+y=0$, so $v=(1,1)$. $\lambda=2$: $2x+y=0$, so $v=(1,-2)$. Check: $2+5=4+3$ and $2\cdot5=12-2$.<span class="zhn">先求 $\lambda$，再把每个 $\lambda$ 代回去求零空间。最后用“和”与“积”验算。</span></p>`}},
  cards:[['lin-11',T`What is an eigenvector, in plain words? // 用人话说特征向量`,T`A direction that $A$ only stretches. $\lambda$ is the factor: $Av=\lambda v,\ v\neq0$. // 只被拉伸、不被转动的方向。`],
    ['lin-12',T`Why $\det(A-\lambda I)=0$? // 为什么？`,T`$(A-\lambda I)v=0$ must have a solution $v\neq0$. // 零空间里要有非零向量。`],
    ['lin-13',T`Why are eigenvectors useful? // 有什么用？`,T`In that direction $A$ acts like a number: $A^nv=\lambda^nv$. // 矩阵变成一个数，重复很多次也好算。`],
    ['lin-14',T`One link between eigenvalues and this course? // 和这门课的一个联系？`,T`Like the resultant: a determinant answers "is there a non-zero solution?". // 都用行列式判断有没有非零解。`]]};

Object.assign(window.QUIZ, {
  'lin1':{type:'num', q:T`Solve $x+2y=8,\ 3x-y=3$. What is $y$? // $y$ 是多少？`, ans:[3], why:T`Second minus $3$ times the first: $-7y=-21$, so $y=3$ and $x=2$. // 消掉 $x$，再代回去。`, hint:T`Subtract $3$ times the first equation. // 第二个减去第一个的 $3$ 倍。`},
  'lin2':{type:'mc', q:T`After elimination the last row is $(0\ \ 0\ \ 0\mid 2)$. What do you know? // 最后一行是这个，说明什么？`, opts:[T`exactly one solution // 正好一个解`,T`no solution // 无解`,T`infinitely many solutions // 无穷多解`], ans:1, why:T`The row says $0=2$. In this course: $1$ lies in the ideal. // 推出了 $0=2$。用这门课的话说，$1$ 在理想里。`, hint:T`Write the row as an equation. // 把这一行写回方程。`},
  'lin3':{type:'mc', q:T`$f=x+2y$ and $g=x-y+3$ in lex order. What is $S(f,g)$? // S-多项式是？`, opts:[T`$3y-3$`,T`$2x+y+3$`,T`$3y+3$`], ans:0, why:T`$f-g=2y+y-3=3y-3$. This is one step of Gauss. // 首项都是 $x$，直接相减，就是一步高斯消元。`, hint:T`Both leading terms are $x$. Subtract. // 首项一样，直接相减。`},
  'lin4':{type:'num', q:T`$A$ has $5$ columns and rank $3$. What is $\dim\ker A$? // 零空间几维？`, ans:[2], why:T`$5-3=2$: five unknowns, three useful equations. // 五个未知数，三个有用的方程。`, hint:T`unknowns minus useful equations // 未知数减有用的方程`},
  'lin5':{type:'mc', q:T`Which vector is in the null space of $\begin{pmatrix}1&2\\3&6\end{pmatrix}$? // 哪个在零空间里？`, opts:[T`$(1,2)$`,T`$(2,-1)$`,T`$(1,3)$`], ans:1, why:T`$2-2=0$ and $6-6=0$. // 两个方程都得 $0$。`, hint:T`Multiply and look for $(0,0)$. // 乘进去看哪个得 $0$。`},
  'lin6':{type:'mc', q:T`$p$ and $q$ both solve $Ax=b$. What is $q-p$? // 两个解的差是什么？`, opts:[T`another solution of $Ax=b$ // 也是解`,T`a vector in $\ker A$ // 零空间里的向量`,T`always $0$ // 一定是 $0$`], ans:1, why:T`$A(q-p)=b-b=0$. // 相减后右边变成 $0$。`, hint:T`Compute $A(q-p)$. // 乘上 $A$ 看看。`},
  'lin7':{type:'num', q:T`For which number $t$ is $\det\begin{pmatrix}3&t\\2&4\end{pmatrix}=0$? // $t$ 取多少时行列式为 $0$？`, ans:[6], why:T`$12-2t=0$. Then the columns are $(3,2)$ and $(6,4)$, on one line. // 这时两列成倍数，面积被压成 $0$。`, hint:T`$ad-bc$`},
  'lin8':{type:'mc', q:T`$\det A=0$ for a square matrix $A$. What must be true? // 一定成立的是？`, opts:[T`$A$ has a zero row // $A$ 有一行是 $0$`,T`elimination produces a zero row // 消元后会出现零行`,T`$Ax=b$ has no solution // $Ax=b$ 无解`], ans:1, why:T`$\begin{pmatrix}1&2\\2&4\end{pmatrix}$ has no zero row itself. And $Ax=b$ may have infinitely many solutions, for example for $b=0$. // 原矩阵不一定有零行。也不一定无解，比如 $b=0$ 时有无穷多解。`, hint:T`Test the options with $\begin{pmatrix}1&2\\2&4\end{pmatrix}$. // 拿这个矩阵试一试。`},
  'lin9':{type:'num', q:T`$\det A=5$. Row 1 is multiplied by $2$, then rows 1 and 2 are swapped. The new determinant? // 第 1 行乘 $2$，再交换两行，新的行列式？`, ans:[-10], why:T`Rule 3 gives $10$, rule 2 changes the sign. // 先乘 $2$，再变号。`, hint:T`Use rules 2 and 3. // 用规则 2 和 3。`},
  'lin10':{type:'num', q:T`Compute $\det\begin{pmatrix}1&2&0\\2&5&1\\0&3&5\end{pmatrix}$ by elimination. // 用消元算行列式`, ans:[2], why:T`Row 2 becomes $(0,1,1)$. Row 3 minus $3$ times it: $(0,0,2)$. Pivots $1\cdot1\cdot2=2$. // 主元相乘。`, hint:T`First subtract $2$ times row 1 from row 2. // 先用第 1 行消第 2 行。`},
  'lin11':{type:'mc', q:T`Which vector is an eigenvector of $\begin{pmatrix}3&1\\0&2\end{pmatrix}$? // 哪个是特征向量？`, opts:[T`$(1,-1)$`,T`$(1,1)$`,T`$(0,1)$`], ans:0, why:T`It goes to $(2,-2)=2\,(1,-1)$. The others go to $(4,2)$ and $(1,2)$: turned. // 方向没变，特征值是 $2$。另外两个都被转走了。`, hint:T`Multiply each one. Is the result on the same line? // 每个都乘一下，看结果是否在同一条直线上。`},
  'lin12':{type:'num', q:T`What is the larger eigenvalue of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$? // 较大的特征值？`, ans:[3], why:T`$(1-\lambda)^2-4=0$, so $\lambda=3$ or $\lambda=-1$. Check: the sum is $2$. // 和是 $2$，等于对角线之和。`, hint:T`$\det(A-\lambda I)=(1-\lambda)^2-4$`},
  'lin13':{type:'mc', q:T`$Av=2v$ with $v\neq0$. What is $A^5v$? // 等于什么？`, opts:[T`$10v$`,T`$32v$`,T`It depends on $A$ // 要看 $A$`], ans:1, why:T`Every step multiplies by $2$: $2^5=32$. // 每次乘 $2$，矩阵的乘方变成数的乘方。`, hint:T`$A^2v=A(2v)=2Av$`},
  'lin14':{type:'mc', q:T`$0$ is an eigenvalue of $A$. What follows? // 能推出什么？`, opts:[T`$A=0$`,T`$\det A=0$`,T`the eigenvector is $0$ // 特征向量是 $0$`], ans:1, why:T`$Av=0$ with $v\neq0$: the null space is not only $0$. // 零空间里有非零向量，所以行列式为 $0$。`, hint:T`Write $Av=0\cdot v$. // 写出定义。`}
});
}

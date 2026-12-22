/* 第 2 章：仿射簇 */
{
const T = String.raw;
Object.assign(window.CHAPTERS, {'ch-variety': {topic:'variety', zh:'仿射簇', en:'Affine varieties', de:'Affine Varietäten', lessons:['l-variety','l-param'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
Equations have a picture. This chapter is about the picture: the set of all points that satisfy the equations.
// 方程都有图形。这一章讲的就是图形：满足全部方程的点放在一起是什么样子。
=> $V(f_1,\dots,f_s)=\{a\in k^n:\ f_1(a)=\dots=f_s(a)=0\}$ is an **affine variety**. // 仿射簇就是多项式方程组的解集。

=== What is it for? // 有什么用？
Many real things are varieties: a circle, a cone, all positions of a robot arm. If we understand the equations, we understand the shape, and the other way round.
// 圆、锥面、机械臂的所有姿势，都是簇。看方程能懂形状，看形状也能帮我们懂方程。

=== Why two descriptions? // 为什么要两种描述？
You can describe a road by "walk like this" or by "you are on it if …". The first is good for making points, the second for testing points.
// 描述一条路，可以说“这样走”，也可以说“满足什么条件就在路上”。前者方便造点，后者方便检查点。
=> "Walk like this" is a **parametrization**, "you are on it if" is an **implicit** description. // 参数化负责造点，隐式方程负责检查。

=== A small example // 小例子
The parabola: walk with $x=t,\ y=t^2$, or test with $y-x^2=0$.
// 抛物线：按 $x=t,\ y=t^2$ 走，或者检查 $y=x^2$。
=> $\{(t,t^2):t\in k\}=V(y-x^2)$

### The big picture // 宏观视角

**Algebra and geometry are one subject.** More equations mean fewer points. A bigger ideal means a smaller variety. This dictionary is the heart of the course.
// 代数和几何是同一件事的两面。方程越多，点越少；理想越大，簇越小。这本“对照词典”是整门课的核心。

**The link to linear algebra.** If all equations have degree $1$, the variety is a point, a line, a plane and so on, and Gaussian elimination answers every question. Varieties are the same story with higher degrees.
// 方程都是一次时，簇就是点、线、面，高斯消元全能解决。簇就是把次数放开后的同一个故事。

!! $V$ turns equations into points. $I$ turns points into equations. Both turn "bigger" into "smaller".
// $V$ 把方程变成点，$I$ 把点变成方程，而且大小关系都会反过来。`}});

window.LESSONS['l-variety'] = {concept:'variety', zh:'仿射簇', en:'Affine varieties', minutes:29,
  goal:T`After this lesson you can recognise a variety, draw simple ones, and prove that unions are varieties. // 学完能认出簇，画简单的簇，并证明两个簇的并还是簇。`,
  steps:[
  {name:'Plain words 说人话', lvl:'must', min:4, html:T`
=== What is it? // 是什么？
Take some polynomial equations. Mark every point that satisfies **all** of them. The marked points are the variety.
// 写下几个多项式方程，把**全部都满足**的点涂上颜色，涂出来的就是簇。
=> $V(f_1,\dots,f_s)=\{a\in k^n:\ f_i(a)=0\text{ for all }i\}$ (1.2.1)

=== What is it for? // 有什么用？
It turns the question "can I solve this system?" into questions about a shape: Is it empty? Is it finite? How many dimensions does it have?
// 把“方程组有没有解”变成关于图形的三个问题：是不是空的？点是不是有限个？有几维？
=> consistency, finiteness, dimension // 讲义在 1.2 节末尾提出的三个问题，后面的 Gröbner 基都能回答。

=== Why "$=0$"? // 为什么要等于 $0$？
Every equation can be written this way: move everything to the left. $x^2+y^2=4$ becomes $x^2+y^2-4=0$. So one polynomial is enough to store one equation.
// 任何方程都能移项变成“$=0$”，解不会变。这样只写左边的多项式 $x^2+y^2-4$，就代表了整个方程。
=> $p=q\iff p-q=0$, and only $0$ has these two properties: $u\,v=0$ means $u=0$ or $v=0$, and if $f=0$ and $g=0$, then $Af+Bg=0$ for all $A,B$. // 选 $0$ 还因为它好用：乘积为 $0$，必有一个因子为 $0$（求并集用）；几个 $0$ 怎么组合还是 $0$（理想用）。换成“$=5$”，两条都不成立。

=== Why "all of them"? // 为什么是“全部满足”？
Each new equation is one more condition, so it can only remove points. Two curves together leave only their crossing points.
// 每加一个方程，就多一个要求，点只会变少。两条曲线一起，就只剩交点。
=> $V(f,g)=V(f)\cap V(g)$

=== A small example // 小例子
$x^2+y^2=4$ is a circle. Add $x=y$, and only two points are left.
// 一个圆，再要求 $x=y$，只剩两个点。
=> $V(x^2+y^2-4,\ x-y)=\{(\sqrt2,\sqrt2),\ (-\sqrt2,-\sqrt2)\}$

### Try it: two curves // 动手：两条曲线

Choose $f$ and $g$. Then switch between "both" and "at least one".
// 选两个方程，再切换“同时成立”和“至少一个成立”。

<div data-w="curves"></div>

!! Comma means **and** (intersection). Product means **or** (union): $V(f)\cup V(g)=V(f\cdot g)$.
// 逗号是“并且”，得到交集；乘号是“或者”，得到并集。`},
  {name:'Definition 定义与例子', lvl:'must', min:8, html:T`
### Three words: affine space, affine variety, variety // 三个词分清楚

The space is the **whole paper**. A variety is the **drawing** on it.
// 仿射空间是**整张纸**，仿射簇是纸上**由方程画出来的图形**。

<div class="scrollx"><table class="map"><thead><tr><th>Word 词</th><th>Definition 定义</th><th>Example 例子</th></tr></thead><tbody>
<tr><td><b>affine space</b> 仿射空间</td><td>$k^n=\{(a_1,\dots,a_n):\ a_1,\dots,a_n\in k\}$<span class="zhn">所有的点，每个点是 $n$ 个数。没有任何方程</span></td><td>$\mathbb{R}^1$ affine line 仿射直线<br>$\mathbb{R}^2$ affine plane 仿射平面</td></tr>
<tr class="hit"><td><b>affine variety</b> 仿射簇</td><td>$V(f_1,\dots,f_s)=\{a\in k^n:\ f_i(a)=0\text{ for all }i\}$<span class="zhn">仿射空间里，满足全部方程的那些点</span></td><td>the circle $V(x^2+y^2-4)\subseteq\mathbb{R}^2$</td></tr>
<tr><td><b>variety</b> 簇</td><td>in this course: short for affine variety<span class="zhn">这门课里就是仿射簇的简称</span></td><td>the same circle 同一个圆</td></tr></tbody></table></div>

**Both are sets of points. The difference is the test.** The space takes **every** point. The variety takes only the points that pass the equations.
// 都是点集，区别是**有没有筛选**：空间收下所有点，簇只收下满足方程的点。

<div class="scrollx"><table class="map"><thead><tr><th>Point 点</th><th>In the space $\mathbb{R}^2$? 在空间里？</th><th>In the variety $V(x^2+y^2-4)$? 在簇里？</th></tr></thead><tbody>
<tr><td>$(2,0)$</td><td>yes 在</td><td>yes 在: $4+0-4=0$</td></tr>
<tr><td>$(1,1)$</td><td>yes 在</td><td>no 不在: $1+1-4=-2\neq0$</td></tr></tbody></table></div>

**So $V\subseteq k^n$ always.** The space itself is a variety too: $k^n=V(0)$, because $0=0$ is true at every point.
// 簇总是空间的子集。整个空间自己也是簇：方程 $0=0$ 处处成立，没有去掉任何点。

**Which space belongs to $k[x_1,\dots,x_n]$?** Always $k^n$: one coordinate for each variable. The degree and the number of factors do not matter.
// 多项式环 $k[x_1,\dots,x_n]$ 对应的仿射空间就是 $k^n$：几个**变量**，就要几个坐标。和次数、因式个数、方程个数都无关。

<div class="scrollx"><table class="map"><thead><tr><th>Polynomial 多项式</th><th>Ring 多项式环</th><th>Space 仿射空间</th><th>Variety 簇</th></tr></thead><tbody>
<tr><td>$x^2-4=(x-2)(x+2)$</td><td>$\mathbb{R}[x]$, $1$ variable</td><td>$\mathbb{R}^1$</td><td>two points: $2$ and $-2$ 两个点</td></tr>
<tr><td>the same 同一个式子</td><td>$\mathbb{R}[x,y]$, $2$ variables</td><td>$\mathbb{R}^2$</td><td>two lines: $x=2$ and $x=-2$<span class="zhn">两条竖直线，因为 $y$ 可以随便取</span></td></tr></tbody></table></div>

**The ring is not the domain. The space is.** A polynomial $f\in\mathbb{R}[x,y]$ gives a function $f:\mathbb{R}^2\to\mathbb{R}$, for example $f=x^2-4$ sends the point $(3,7)$ to $5$.
// **定义域是仿射空间，不是多项式环。** 多项式环装的是所有的**式子**，仿射空间装的是可以代进去的**点**。

- ring $\mathbb{R}[x,y]$: all polynomials in $x,y$, like $x^2-4$ or $xy+1$ // 多项式环：里面的元素是式子
- space $\mathbb{R}^2$: all points you can put in, like $(3,7)$. This is the domain // 仿射空间：里面的元素是点，这才是定义域
- $\mathbb{R}$: the values, like $5$ // 算出来的值住在这里

So first say which ring you work in. The space depends on it, even if a variable does not appear in the polynomial.
// 所以要先说清楚在哪个环里。变量没在式子里出现，也算一个坐标。

+++ Affine space and linear space: what is the difference? // 仿射空间和线性空间有什么区别？

**The same lists of numbers, used in two ways.** In a linear space (= vector space) $(2,3)$ is an **arrow**: go $2$ right and $3$ up. In an affine space $(2,3)$ is a **point**: the position $2$ right, $3$ up. Both spaces are the same set $k^n$. The difference is what you may do with the elements.
// 数是同样的数，看法不同。线性空间（也叫向量空间）里，$(2,3)$ 是一个箭头：往右 $2$，往上 $3$。仿射空间里，$(2,3)$ 是一个点，也就是一个位置。两边都是同一个集合 $k^n$，区别在于允许对元素做什么运算。

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Linear space $k^n$ 线性空间</th><th>Affine space $k^n$ 仿射空间</th></tr></thead><tbody>
<tr><td>elements 元素</td><td>vectors, drawn as arrows from $0$<span class="zhn">向量，画成从原点出发的箭头</span></td><td>points, drawn as dots<span class="zhn">点，画成一个圆点，只表示位置</span></td></tr>
<tr><td>origin 原点</td><td>special: $v+0=v$<span class="zhn">特殊，是加法的单位元</span></td><td>a point like any other<span class="zhn">只是普通的一个点</span></td></tr>
<tr><td>what you may do 能做什么</td><td>vector $+$ vector, number $\cdot$ vector<span class="zhn">向量相加，向量乘数</span></td><td>point $-$ point $=$ arrow, point $+$ arrow $=$ point<span class="zhn">两点相减得到箭头，点加箭头走到另一个点。点加点没有意义，就像“柏林 $+$ 汉堡”</span></td></tr>
<tr><td>example 例子</td><td>$(1,1)+(2,3)=(3,4)$, three arrows 三个箭头</td><td>start at the point $(1,1)$, walk $(2,3)$, arrive at the point $(3,4)$<span class="zhn">从点 $(1,1)$ 出发，走 $(2,3)$，到达点 $(3,4)$</span></td></tr>
<tr><td>typical subset 里面的典型对象</td><td>linear subspace, always contains $0$: $x-y=0$<span class="zhn">线性子空间，一定过原点：它自己也是向量空间，$v$ 在里面，$0\cdot v=0$ 也得在里面</span></td><td>affine variety, need not contain $0$: $x-y=1$, or a circle<span class="zhn">仿射簇，可以不过原点</span></td></tr></tbody></table></div>

**Definition: linear subspace.** A subset $U\subseteq k^n$ is a linear subspace if it passes three tests:
// **线性子空间的定义**：$k^n$ 的一个子集 $U$，自己也能当向量空间用。检查三条，全部通过才算：

<div class="scrollx"><table class="map"><thead><tr><th>Test 检查</th><th>$x-y=0$</th><th>$x-y=1$</th></tr></thead><tbody>
<tr><td>$0\in U$<span class="zhn">含原点</span></td><td>yes: $0-0=0$</td><td>no: $0-0\neq1$</td></tr>
<tr><td>$u,v\in U\Rightarrow u+v\in U$<span class="zhn">里面两个向量相加，还在里面</span></td><td>yes: $(1,1)+(2,2)=(3,3)$</td><td>no: $(1,0)+(2,1)=(3,1)$, and $3-1=2$</td></tr>
<tr><td>$u\in U,\ \lambda\in k\Rightarrow\lambda u\in U$<span class="zhn">里面的向量乘任意数，还在里面</span></td><td>yes: $5\cdot(1,1)=(5,5)$</td><td>no: $2\cdot(1,0)=(2,0)$, and $2-0=2$</td></tr>
<tr class="hit"><td>linear subspace? 是子空间吗</td><td>yes 是</td><td>no 不是</td></tr></tbody></table></div>

The numbers in the “yes” column are examples. In general: if $u_1=u_2$ and $v_1=v_2$, then $u_1+v_1=u_2+v_2$ and $\lambda u_1=\lambda u_2$.
// “是”那一列的数字只是例子。一般的理由：$u$ 和 $v$ 的两个坐标都相等，相加或乘 $\lambda$ 之后还是相等。

**See what you may do.** Choose an operation:
// 能做什么，点一个运算看图：

<div data-w="affine"></div>

!! A linear space with its origin forgotten is an affine space.
// 线性空间忘掉原点的特殊地位，就是仿射空间。解方程只关心“哪些点满足”，所以这门课用仿射空间。

- **Where the word comes from.** Latin <i>affinis</i>: “neighbouring, related”. Euler used it in 1748 for curves that are related to each other. Example: stretch the circle $x^2+y^2=1$ to twice its width and you get an ellipse, a “relative” of the circle. // 词源：拉丁语 affinis，意思是“相邻的、有亲属关系的”。欧拉 1748 年用它称呼彼此“有亲缘”的曲线。比如把圆横向拉宽两倍，得到椭圆，两者就是“亲戚”。
- **What stays the same between relatives?** You may move, stretch and slant. Lines stay lines, parallel stays parallel, a midpoint stays a midpoint. Lengths, angles and the position of the origin may change. Affine geometry studies what stays. // “亲戚”之间可以平移、拉伸、倾斜。不变的是：直线还是直线，平行还是平行，中点还是中点。会变的是长度、角度和原点的位置。仿射几何只研究不变的那些，所以原点不特殊。
- **A variety need not contain the origin.** The circle $x^2+y^2=4$ does not, and it is not a subspace. // 所以簇可以不过原点，比如这个圆。子空间一定要过原点。
- **Why say it at all?** Outside this course there are also **projective** varieties, which have extra points at infinity. “Affine” means: without them. // 别的课里还有射影簇，多了无穷远点。说“仿射”就是没有这些点。有的书还要求簇“不可约”（不能拆成两个更小的簇），这里不要求。

+++

+++ Subspace and variety: how are they related? // 子空间和簇是什么关系？

Every row allows more equations than the row before. So each kind is a special case of the next one.
// 越往下，允许的方程越多。所以上一行都是下一行的特例。

<div class="scrollx"><table class="map"><thead><tr><th>Word 词</th><th>Definition 定义</th><th>Equations 方程</th><th>Example in $\mathbb{R}^2$ 例子</th></tr></thead><tbody>
<tr><td><b>linear subspace</b> 线性子空间</td><td>$U\subseteq k^n$ with $0\in U$, and $u+v\in U$, $\lambda u\in U$ for all $u,v\in U$, $\lambda\in k$<span class="zhn">含原点，相加、数乘都不跑出去</span></td><td>linear, right side $0$<span class="zhn">一次齐次方程，没有常数项</span></td><td>line $x-y=0$</td></tr>
<tr><td><b>affine subspace</b> 仿射子空间</td><td>$p+U=\{p+u:\ u\in U\}$ with a point $p$ and a linear subspace $U$<span class="zhn">把线性子空间平移到点 $p$</span></td><td>linear, any right side<span class="zhn">一次方程，可以有常数项</span></td><td>line $x-y=1$</td></tr>
<tr class="hit"><td><b>affine variety</b> 仿射簇</td><td>$V(f_1,\dots,f_s)$</td><td>polynomials of any degree<span class="zhn">任意次数的多项式</span></td><td>circle $x^2+y^2-4=0$</td></tr></tbody></table></div>

!! linear subspace $\Rightarrow$ affine subspace $\Rightarrow$ affine variety. No arrow goes back.
// 反过来都不成立：$x-y=1$ 不过原点，不是线性子空间；仿射子空间含有两点，就含有过这两点的整条直线，圆却不是：$(2,0)$ 和 $(0,2)$ 在圆上，它们的中点 $(1,1)$ 不在。

+++

+++ Projective variety: what is added? // 射影簇：多了什么？（了解即可）

**The idea.** In the plane, parallel lines never meet, however far you go. So we **invent new points**, outside the plane: one for each direction. All lines with the same direction get the same new point. It is called a point “at infinity”.
// 思路：在平面里，平行线走多远都不相交，这一点没有变。射影空间是**另外添加新的点**，不在原来的平面里：每个方向配一个，方向相同的直线共用同一个。这些新点就叫“无穷远点”。所以“相交”是规定出来的，就像为了解 $x^2=-1$ 而添加 $i$。

- **Projective space** $\mathbb{P}^n$: its points are $(a_0:a_1:\dots:a_n)$, not all $0$, and $(a_0:\dots:a_n)=(\lambda a_0:\dots:\lambda a_n)$ for every $\lambda\neq0$. Only the ratio counts. // 射影空间：用 $n+1$ 个数表示一个点，不全为 $0$，同乘一个非零数还是同一个点，只看比例。
- **Homogeneous polynomial:** all terms have the same total degree, like $x^2+y^2-4z^2$. // 齐次多项式：每一项总次数相同。
- **Projective variety:** the common zeros in $\mathbb{P}^n$ of finitely many homogeneous polynomials. // 射影簇：几个齐次多项式在射影空间里的公共零点。

**Why homogeneous?** $(1:2)$ and $(2:4)$ are the same point, so both must give the same answer to “is it $0$?”. If all terms have degree $d$, then $f(\lambda a)=\lambda^d f(a)$, and this works.
// 为什么要齐次？同一个点有很多种写法，“是不是 $0$”不能因写法而变。齐次时 $f(\lambda a)=\lambda^df(a)$，正好没问题。

**The relation, with two parallel lines:**
// 和仿射簇的关系，用两条平行线看：

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Affine 仿射，$\mathbb{R}^2$</th><th>Projective 射影，$\mathbb{P}^2$</th></tr></thead><tbody>
<tr><td>equations 方程</td><td>$x-y=0,\ \ x-y=1$</td><td>$x-y=0,\ \ x-y=z$<span class="zhn">用新变量 $z$ 把每一项补成同次</span></td></tr>
<tr><td>common points 公共点</td><td>none 没有</td><td>$z=0$ and $x=y$: the point $(1:1:0)$</td></tr>
<tr><td>back to affine 变回仿射</td><td></td><td>put $z=1$. Points with $z=0$ are the ones at infinity<span class="zhn">令 $z=1$ 就回到左边，$z=0$ 的是无穷远点</span></td></tr></tbody></table></div>

**Why is this new point a natural choice?** Walk along both lines, with $x=t$ getting larger. Divide by $t$, which does not change a projective point:
// 为什么这样添加很自然？沿两条线往远处走，令 $x=t$ 越来越大。同除以 $t$，射影点不变：

<div class="scrollx"><table class="map"><thead><tr><th>Line 直线</th><th>Point 点</th><th>Divided by $t$ 同除以 $t$</th><th>$t\to\infty$</th></tr></thead><tbody>
<tr><td>$x-y=0$</td><td>$(t:t:1)$</td><td>$(1:1:\tfrac1t)$</td><td>$(1:1:0)$</td></tr>
<tr><td>$x-y=1$</td><td>$(t:t-1:1)$</td><td>$(1:1-\tfrac1t:\tfrac1t)$</td><td>$(1:1:0)$</td></tr></tbody></table></div>

Both run towards the same direction $(1,1)$. The last entry is $0$ only for the new point, never for a point of the plane.
// 两条线趋向同一个方向 $(1,1)$。平面里的点最后一个数都是 $1$，永远到不了 $0$，所以在平面里确实不相交。

**Link to eigenvectors.** If $Av=\mu v$ with $v\neq0$, then $\lambda v$ is an eigenvector too, for every $\lambda\neq0$. Only the direction counts, so an eigenvector is really a **point of projective space**.
// 和特征向量的联系：特征向量乘一个非零数还是特征向量，只看方向。所以一个特征方向正好是射影空间里的一个点。

Take $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ and $v=(x,y)$, so $Av=(2x,3y)$. “$Av$ is parallel to $v$” means that the determinant is $0$:
// “$Av$ 和 $v$ 平行”就是下面的行列式为 $0$，得到一个齐次方程：

$$\det\begin{pmatrix}x&2x\\y&3y\end{pmatrix}=3xy-2xy=xy=0$$

So the projective variety of $xy$ in $\mathbb{P}^1$ is $\{(1:0),(0:1)\}$, the two eigenvector directions.
// 它的射影簇只有两个点，正好是两个特征方向。但射影空间不只装特征向量：每个非零向量的方向都是它的点。

!! Affine space sits inside projective space: $(x,y)\mapsto(x:y:1)$. Projective $=$ affine $+$ points at infinity.
// 射影 $=$ 仿射 $+$ 无穷远点。这门课只用仿射簇。

+++

+++ Linear algebra refresher for this lesson // 补充：这一课用到的线性代数

One example for all rows: $A=\begin{pmatrix}1&-1&0\\0&1&-1\end{pmatrix}$, unless another matrix is given.
// 除非另外写明，都用同一个矩阵 $A$ 做例子。

**A matrix stores a system of equations.** Each row is one equation, each column belongs to one unknown:
// $A$ 是矩阵，存的是方程组的系数：每一行是一个方程，每一列对应一个未知数。

$$\begin{pmatrix}1&-1&0\\0&1&-1\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x-y\\y-z\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}$$

<div class="scrollx"><table class="map"><thead><tr><th>Word 词</th><th>Definition 定义</th><th>Example 例子</th></tr></thead><tbody>
<tr><td><b>vector space $k^n$</b> 向量空间</td><td>lists of $n$ numbers, with $u+v$ and $\lambda u$<span class="zhn">$n$ 个数排成一列，能相加，能乘一个数</span></td><td>$\mathbb{R}^3$</td></tr>
<tr><td><b>linear equation</b> 线性方程</td><td>$a_1x_1+\dots+a_nx_n=b$: no $x_1^2$, no $x_1x_2$. Homogeneous if $b=0$<span class="zhn">每个未知数只乘一个数再相加。$b=0$ 时叫齐次</span></td><td>$x-y=0$</td></tr>
<tr><td><b>null space, kernel</b> 零空间、核</td><td>for a matrix $A$ with $n$ columns: $\ker A=\{x\in k^n:\ Ax=0\}$, always a linear subspace<span class="zhn">$A$ 是矩阵，这里的 $x$ 是整个向量。乘上 $A$ 变成 $0$ 的所有向量，一定是子空间</span></td><td>$x-y=0,\ y-z=0$: all points $(t,t,t)$, a line<span class="zhn">$t$ 随便取：$(0,0,0),(1,1,1),(2,2,2),\dots$ 连成一条直线，不是一个点</span></td></tr>
<tr><td><b>basis, dimension</b> 基、维数</td><td>a basis: independent vectors that produce all others. Dimension: how many there are<span class="zhn">基是互相独立、能组合出所有向量的一组向量，维数就是它们的个数</span></td><td>$\ker A$ has the basis $(1,1,1)$, dimension $1$</td></tr>
<tr><td><b>rank</b> 秩</td><td>number of independent rows, that is of non-zero rows after Gauss<span class="zhn">高斯消元后剩下的非零行数，也就是真正有用的方程个数</span></td><td>$\operatorname{rank}A=2$</td></tr>
<tr><td><b>dimension formula</b> 维数公式</td><td>$\dim\ker A=n-\operatorname{rank}A$<span class="zhn">未知数个数减去有用的方程个数</span></td><td>$3-2=1$</td></tr>
<tr><td><b>determinant</b> 行列式</td><td>for a square matrix: $\det=0$ if and only if the columns are dependent<span class="zhn">只有方阵才有。等于 $0$ 就是各列线性相关，两列时就是平行</span></td><td>$\det\begin{pmatrix}1&2\\2&4\end{pmatrix}=0$</td></tr>
<tr><td><b>eigenvector</b> 特征向量</td><td>$v\neq0$ with $Mv=\mu v$ for a square matrix $M$. The number $\mu$ is the eigenvalue<span class="zhn">乘上方阵 $M$ 后方向不变（或反向，或变成 $0$），只乘了一个数 $\mu$，叫特征值</span></td><td>$\begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix}=2\begin{pmatrix}1\\0\end{pmatrix}$</td></tr></tbody></table></div>

+++

+++ Null space and variety: the same idea // 补充：零空间和簇是同一个想法

Both collect all points where something is $0$. A null space is a variety with only homogeneous linear equations:
// 都是“让式子等于 $0$ 的所有点”。零空间就是方程全为一次齐次的簇：

$$\ker\begin{pmatrix}1&-1&0\\0&1&-1\end{pmatrix}=V(x-y,\ y-z)$$

<div class="scrollx"><table class="map"><thead><tr><th></th><th>Null space 零空间</th><th>Affine variety 仿射簇</th></tr></thead><tbody>
<tr><td>equations 方程</td><td>homogeneous linear 一次齐次</td><td>polynomials of any degree 任意次数</td></tr>
<tr><td>lives in 住在哪里</td><td>$k^n$, $n=$ number of columns 列数</td><td>$k^n$, $n=$ number of variables 变量数</td></tr>
<tr><td>contains $0$? 含原点？</td><td>always 一定</td><td>not always 不一定</td></tr>
<tr><td>can be empty? 会是空集？</td><td>no 不会</td><td>yes: $V(x^2+1)$ over $\mathbb{R}$ 会</td></tr>
<tr><td>dimension 维数</td><td>$n-\operatorname{rank}A$</td><td>counting equations is not enough, see below<span class="zhn">只数方程个数算不出来，看下面的例子</span></td></tr>
<tr><td>method 算法</td><td>Gauss elimination 高斯消元</td><td>Gröbner basis</td></tr></tbody></table></div>

**Why counting is not enough.** For linear equations, each useful one lowers the dimension by exactly $1$. For polynomials this can fail, here in $\mathbb{R}^3$:
// 一次方程：每个有用的方程正好减少 $1$ 维。多项式方程不一定，下面都在 $\mathbb{R}^3$ 里，从 $3$ 维开始减：

<div class="scrollx"><table class="map"><thead><tr><th>Equations 方程</th><th>Number 个数</th><th>Points 图形</th><th>Dimension 维数</th></tr></thead><tbody>
<tr><td>$x^2+y^2+z^2-1=0$</td><td>$1$</td><td>sphere 球面</td><td>$2=3-1$, as expected 和预想一样</td></tr>
<tr><td>$x^2+y^2+z^2=0$</td><td>$1$</td><td>only $(0,0,0)$ 一个点</td><td>$0$: one equation removed $3$<span class="zhn">一个方程减了 $3$ 维，因为平方和为 $0$ 时每个数都得是 $0$</span></td></tr>
<tr><td>$xz=0,\ yz=0$</td><td>$2$</td><td>plane $z=0$ and the $z$-axis 平面加一条直线</td><td>$2$: two equations removed only $1$<span class="zhn">两个方程只减了 $1$ 维，因为 $z=0$ 时两个同时成立</span></td></tr></tbody></table></div>

!! A variety generalises the null space from linear to polynomial equations.
// 簇是零空间从一次方程到多项式方程的推广，Gröbner 基是高斯消元的推广。

+++

### Read the definition // 逐段读定义

<blockquote class="en"><b>Definition 1.2.1.</b> For finitely many $f_1,\dots,f_s\in k[x_1,\dots,x_n]$ the set $V_k(f_1,\dots,f_s)=\{(a_1,\dots,a_n)\in k^n: f_i(a_1,\dots,a_n)=0$ for all $i\}$ is called the <b>affine variety</b> defined by $f_1,\dots,f_s$.</blockquote>

<div class="scrollx"><table class="map"><thead><tr><th>In the definition 定义里</th><th>Circle and line 圆和直线</th></tr></thead><tbody>
<tr><td>$f_1,\dots,f_s$</td><td>$x^2+y^2-4,\ x-y$. Everything is moved to the left side<span class="zhn">先把右边都移到左边</span></td></tr>
<tr><td>$k^n$, the affine space 仿射空间</td><td>$\mathbb{R}^2$, the plane</td></tr>
<tr><td>for all $i$</td><td>on the circle <b>and</b> on the line</td></tr>
<tr><td>the small $k$ in $V_k$</td><td>which numbers are allowed as coordinates<span class="zhn">坐标允许取哪些数</span></td></tr></tbody></table></div>

### “$f=0$” means three different things // “$f=0$” 有三种意思

In a variety we **look for** the points where $f$ is $0$. Nobody says that $f$ is $0$ everywhere, so its coefficients need not be $0$. Compare with the <a href="#l-poly">zero function</a>:
// 簇是去**找**哪些点让 $f$ 为 $0$，是一个待解的方程。没有说处处为 $0$，所以系数不用是 $0$。和第 1 章的零函数对比：

<div class="scrollx"><table class="map"><thead><tr><th>You read 看到的</th><th>Meaning 意思</th><th>Example over $\mathbb{R}$ 例子</th></tr></thead><tbody>
<tr><td>solve $f=0$ 解方程</td><td>find <b>the</b> points $a$ with $f(a)=0$<span class="zhn">找出让它为 $0$ 的那些点，结果是一个集合 $V(f)$</span></td><td>$V(x^2+y^2-4)$ is a circle<span class="zhn">系数是 $1,1,-4$，都不是 $0$</span></td></tr>
<tr><td>$f$ is the zero function 零函数</td><td>$f(a)=0$ for <b>every</b> $a$<span class="zhn">每个点都是解</span></td><td>$V(f)=k^n$, the whole space 整个空间</td></tr>
<tr><td>$f$ is the zero polynomial 零多项式</td><td>all <b>coefficients</b> are $0$<span class="zhn">式子本身就是 $0$</span></td><td>$f=0$</td></tr></tbody></table></div>

**The connection.** The zero function is the extreme case of a variety: every point is a solution.
// 联系：零函数是簇的极端情形，所有点都是解。

$$f\text{ is the zero function}\iff V(f)=k^n$$

!! Over an infinite field: $V(f)=k^n$ if and only if $f$ is the zero polynomial.
// 无限域上：$V(f)$ 是整个空间，当且仅当 $f$ 的系数全是 $0$。所以只要 $f$ 有一个系数不为 $0$，$V(f)$ 就一定漏掉一些点。

Over $\mathbb{F}_2$ this fails: $V(x^2+x)=\{0,1\}$ is everything, but $x^2+x$ is not the zero polynomial.
// 有限域上不对：$\mathbb{F}_2$ 上 $V(x^2+x)=\{0,1\}$ 已经是全部，可它不是零多项式。

### Examples worth knowing // 值得记住的例子

<div class="scrollx"><table><thead><tr><th>Variety</th><th>Picture 图形</th><th>What it teaches 说明什么</th></tr></thead><tbody>
<tr><td>$V(y-x^2)$</td><td>parabola</td><td>every graph of a polynomial is a variety<span class="zhn">多项式的函数图像都是簇</span></td></tr>
<tr><td>$V(xz,\ yz)$</td><td>plane $z=0$ and the $z$-axis</td><td>one variety can have parts of different dimension<span class="zhn">一个簇里可以既有面又有线</span></td></tr>
<tr><td>$V(x^2+y^2+1)$</td><td>empty over $\mathbb{R}$, not over $\mathbb{C}$</td><td>the field matters<span class="zhn">换个域，结果就变</span></td></tr>
<tr><td>$V(xy,\ xy-1)$</td><td>empty over every field</td><td>the equations contradict each other: $1=xy-(xy-1)$<span class="zhn">方程自相矛盾，能推出 $1=0$</span></td></tr>
<tr><td>$V(x^2+y^2-4,\ (x-z)^2+(y-w)^2-1)$</td><td>positions of a robot arm in $\mathbb{R}^4$</td><td>four coordinates, two equations, two free angles<span class="zhn">两节手臂，长 $2$ 和 $1$，两个角度可以自由转</span></td></tr></tbody></table></div>

### Not varieties // 不是簇的集合

**The line without one point, $\mathbb{R}\setminus\{0\}$.** A polynomial that is $0$ on it has infinitely many roots, so it is the zero polynomial, and then it is $0$ at the missing point too.
// 直线挖掉一个点：在上面为 $0$ 的多项式有无穷多个根，只能是零多项式，那么挖掉的点也满足它。

**The half plane $y\ge0$.** The same reason, applied to all vertical lines. Polynomial equations cannot say "greater than".
// 半平面也不是：多项式方程说不出“大于”。`},
  {name:'Why 证明', lvl:'must', min:9, html:T`
### Union and intersection (Lemma 1.2.3) // 并与交

The intersection is easy: write all equations together. The union needs one idea.
// 交集很简单，把方程全写在一起。并集需要一个小主意。

**The idea.** A comma means “and”, a product means “or”: $u\,v=0$ says $u=0$ or $v=0$. So for a union multiply the equations.
// 思路：逗号是“并且”，乘积是“或者”，因为两数相乘为 $0$，必有一个是 $0$。所以要写“在 $V$ 里或在 $W$ 里”，就把方程两两相乘。

**Smallest example.** $V(x)$ is the $y$-axis, $V(y)$ is the $x$-axis. Multiply: $V(xy)$ is both axes together.
// 最小的例子：$x=0$ 是 $y$ 轴，$y=0$ 是 $x$ 轴。相乘得 $xy=0$，就是两条轴合在一起。代入点看看：

<div class="scrollx"><table class="map"><thead><tr><th>Point 点</th><th>$x$</th><th>$y$</th><th>$xy$</th><th>On one of the axes? 在某条轴上？</th></tr></thead><tbody>
<tr><td>$(0,5)$</td><td>$0$</td><td>$5$</td><td>$0$</td><td>yes, on $V(x)$ 在</td></tr>
<tr><td>$(3,0)$</td><td>$3$</td><td>$0$</td><td>$0$</td><td>yes, on $V(y)$ 在</td></tr>
<tr><td>$(3,5)$</td><td>$3$</td><td>$5$</td><td>$15$</td><td>no 不在</td></tr></tbody></table></div>

**Several equations: multiply each one with each one.** The origin is $V(x,y)$, the line $x=1$ is $V(x-1)$. Their union is $V\big(x(x-1),\ y(x-1)\big)$.
// 有多个方程时，要**每个都和对方的每个相乘**。原点要两个方程 $x=0,\ y=0$，直线只要一个 $x-1=0$，所以有 $2\cdot1=2$ 个乘积。

<div data-w="union"></div>

<div class="derive" data-d="v1"></div>

+++ Tools in this proof // 用到的方法

- **Equal sets need two inclusions**, “$\subseteq$” and “$\supseteq$”. Read $V\subseteq W$ as “V is a subset of W” and $V\supseteq W$ as “V contains W”. More: <a href="#symbols">how to say the symbols</a>. // 集合相等，证两次包含。其他符号的英文读法在“符号”页。
- **To show “$A$ or $B$”, assume that $A$ fails and show $B$.** // 要证“或”，就假设第一个不成立，去证第二个。
- **In a field $u\,v=0$ and $u\neq0$ give $v=0$.** // 域里可以除掉非零的数。

+++

+++ Full proof: intersection // 完整证明：交集

Let $V=V(f_1,\dots,f_s)$ and $W=V(g_1,\dots,g_t)$. A point $a$ is in $V\cap W$ if and only if all $f_i(a)=0$ **and** all $g_j(a)=0$. That is the definition of $V(f_1,\dots,f_s,g_1,\dots,g_t)$.
// 在交集里，就是两组方程都满足，也就是把方程全部写在一起。

+++

+++ Full proof: union // 完整证明：并集

We show $V\cup W=V(f_ig_j:\ i=1,\dots,s,\ j=1,\dots,t)$. Call the right side $U$.
// 要证并集等于右边的 $U$，它由所有乘积 $f_ig_j$ 定义。

**“$\subseteq$”.** Let $a\in V\cup W$.
// 先证：并集里的点都满足所有乘积方程。

1. If $a\in V$, all $f_i(a)=0$. So every product $f_i(a)g_j(a)$ is $0$. // 第一个因子全是 $0$。
2. If $a\in W$, all $g_j(a)=0$. Again every product is $0$. // 第二个因子全是 $0$。
3. In both cases $a\in U$. // 两种情况都在 $U$ 里。

**“$\supseteq$”.** Let $a\in U$, so all products $f_i(a)g_j(a)$ are $0$. We must show $a\in V$ or $a\in W$.
// 反过来：所有乘积都是 $0$，要证它在 $V$ 里或在 $W$ 里。

1. If $a\in V$, we are done. So let $a\notin V$. // 在 $V$ 里就完了，所以假设不在。
2. Then one of the equations fails: there is an $i$ with $f_i(a)\neq0$. Keep this $i$. // $a\in V$ 要求**全部**方程成立，所以 $a\notin V$ 只说明**至少一个**不成立，不是全部都不成立。例：$V=V(x,y)$ 是原点，点 $(1,0)$ 不在 $V$ 里，但只有 $x\neq0$，$y=0$ 仍然成立。有一个就够用，把这个 $i$ 固定下来。
3. For every $j$: $f_i(a)\,g_j(a)=0$. Divide by $f_i(a)\neq0$: $g_j(a)=0$. // 除掉这个非零数。
4. All $g_j(a)=0$, so $a\in W$. // 于是 $a$ 在 $W$ 里。

+++

**Use it.** $V(xz,\ yz)$: both equations have the factor $z$. By the lemma this is $V(z)\cup V(x,y)$, a plane and a line.
// 用一下：$xz,\ yz$ 都有因子 $z$，所以是平面 $z=0$ 和 $z$ 轴的并。

### Bigger ideal, smaller variety // 理想越大，簇越小

If $V\subseteq W$, every polynomial that is $0$ on $W$ is also $0$ on $V$. So $I(V)\supseteq I(W)$.
// 点少了，要求就松了，能在上面为 $0$ 的多项式反而更多。

!! $V\subseteq W\iff I(V)\supseteq I(W)$, and $V=W\iff I(V)=I(W)$. (1.4.11)
// 方向相反。簇由它的理想唯一决定。

+++ Full proof, both directions // 完整证明：两个方向

**The idea.** A rule for the whole school is also a rule for each class. So the smaller group obeys more rules.
// 思路：全校都遵守的规定，每个班当然也遵守。班级小，遵守的规定反而更多。点是学生，多项式是规定。

**“$\Rightarrow$”.** Let $V\subseteq W$ and take $f\in I(W)$. Then $f$ is $0$ on all of $W$, so also on the smaller set $V$. Hence $f\in I(V)$.
// 在大的集合上处处为 $0$，在小的集合上当然也是。

**“$\Leftarrow$”.** Let $I(W)\subseteq I(V)$ and write $W=V(g_1,\dots,g_t)$.
// 反方向：这里要用到 $W$ 是由方程定义的。

1. Each $g_j$ is $0$ on $W$, so $g_j\in I(W)\subseteq I(V)$. // 定义 $W$ 的方程，也在 $I(V)$ 里。
2. So each $g_j$ is $0$ on $V$. // 所以它们在 $V$ 上也为 $0$。
3. Every point of $V$ satisfies all equations of $W$. Hence $V\subseteq W$. // $V$ 的每个点都满足 $W$ 的方程。

**Equality.** $V=W$ means $V\subseteq W$ and $W\subseteq V$. Use the first part twice.
// 相等就是两个方向各用一次。

+++`},
  {name:'Practice 练习与口试', lvl:'must', min:8, html:T`
<div class="quiz" data-q="v1"></div>

<div class="quiz" data-q="v2"></div>

<div class="quiz" data-q="v3"></div>

<div class="quiz" data-q="v4"></div>

<div class="quiz" data-q="v5"></div>

### How many points? // 点有多少个？

<div class="quiz" data-q="v6"></div>

<div class="quiz" data-q="v7"></div>

<div class="quiz" data-q="v8"></div>

### “Or”, “and”, “not” // “或”“且”“不在里面”

<div class="quiz" data-q="v9"></div>

<div class="quiz" data-q="v10"></div>

<div class="derive" data-d="v2"></div>

### Affine space and linear space // 仿射空间和线性空间

<div class="quiz" data-q="v11"></div>

<div class="quiz" data-q="v12"></div>

<div class="quiz" data-q="v13"></div>

### Ideal and variety // 理想和簇的方向

<div class="quiz" data-q="v14"></div>

### Oral questions // 口试问答

+++ What is an affine variety? Give three examples. // 什么是仿射簇？举三个例子

The set of common zeros of finitely many polynomials in $k^n$. Examples: a circle, a point $V(x-1,y-2)$, and the whole space $V(0)$. The empty set is one too: $V(1)$.
// 定义加例子。能补上“整个空间”和“空集”会显得很清楚。

+++

+++ Is the union of infinitely many varieties a variety? // 无穷多个簇的并还是簇吗？

Not always. The reason is **not** that a variety must be finite: a circle has infinitely many points. The reason is that infinitely many polynomials cannot be multiplied.
// 不一定。原因**不是**“解不能有无穷多个”，圆就有无穷多个点。原因是无穷多个多项式乘不出一个多项式。

<div class="scrollx"><table class="map"><thead><tr><th>Union 并</th><th>Equation 方程</th><th>Variety? 是簇吗</th></tr></thead><tbody>
<tr><td>$\{1\}\cup\{2\}\cup\{3\}$</td><td>$(x-1)(x-2)(x-3)=0$</td><td>yes 是</td></tr>
<tr><td>all integers $\mathbb{Z}\subset\mathbb{R}$<br>全部整数</td><td>needs infinitely many roots<br>需要无穷多个根</td><td>no 不是</td></tr>
<tr><td>all points of the line $\mathbb{R}$<br>直线上所有的点</td><td>$0=0$</td><td>yes 是</td></tr></tbody></table></div>

A non-zero polynomial in one variable has at most as many roots as its degree. So $\mathbb{Z}$ is not a variety. Intersections are always fine, even infinite ones.
// 一元非零多项式的根不超过次数，所以整数集不是簇。交集则永远没问题，因为只是把方程放在一起。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{v1:{title:T`Show that $V\cup W$ is a variety // 证明并集是簇`, hints:[
      T`Start with one equation each: $V=V(f),\ W=V(g)$. For a point $a$: $$\begin{aligned}a\in V\cup W&\iff f(a)=0\text{ or }g(a)=0\\&\iff f(a)\,g(a)=0\\&\iff a\in V(fg)\end{aligned}$$ // 先做每边只有一个方程的情况，每一步都是“当且仅当”，所以两个方向一次证完。注意 $V(f)$ 是点集，等于 $0$ 的是函数值 $f(a)$。`,
      T`Now several equations: let $V=V(f_1,\dots,f_s)$ and $W=V(g_1,\dots,g_t)$. We need equations that say "in $V$ **or** in $W$". When is a product $0$? // “或者”用什么表示？想想乘积什么时候为 $0$。`,
      T`Take all products $f_ig_j$. If $a\in V$, all $f_i(a)=0$, so all products are $0$. The same for $a\in W$. // 所以 $V\cup W\subseteq V(f_ig_j)$。`,
      T`Now let all products be $0$ at $a$, and suppose $a\notin V$. Then some $f_i(a)\neq0$. // 反过来，假设 $a$ 不在 $V$ 里，就有某个 $f_i(a)\neq0$。`],
      done:T`<p class="en">Fix this $i$. From $f_i(a)g_j(a)=0$ for all $j$ we may divide by $f_i(a)$ and get $g_j(a)=0$ for all $j$. So $a\in W$. Hence $V\cup W=V(f_ig_j:\ i,j)$.<span class="zhn">除以这个非零数，得到所有 $g_j(a)=0$，也就是 $a\in W$。这里用到了域里可以做除法。</span></p>`},
    v2:{title:T`Write the two points $(1,2),\ (3,4)$ as one variety // 把两个点写成一个簇`, hints:[
      T`One point is $V(x-1,\ y-2)$: a comma means "and". Write the other point in the same way. // 一个点要两个条件同时成立，用逗号。`,
      T`The union uses products: every equation of the first point times every equation of the second. // 并集用乘积：第一个点的每个方程，乘第二个点的每个方程。`,
      T`That gives $2\cdot2=4$ products. // 一共 $4$ 个乘积。`],
      done:T`$$\begin{aligned}V\big(&(x-1)(x-3),\ (x-1)(y-4),\\&(y-2)(x-3),\ (y-2)(y-4)\big)\end{aligned}$$<p class="en">Test $(1,4)$: the third product is $2\cdot(-2)\neq0$, so this point is not in the set.<span class="zhn">验算 $(1,4)$：第三个乘积是 $(4-2)(1-3)=-4$，不是 $0$，所以它不在里面。只写第一个和第四个是不够的，那样会多出 $(1,4)$ 和 $(3,2)$。</span></p>`}},
  cards:[['v-1',T`What is $V(f_1,\dots,f_s)$? // 是什么？`,T`All points of $k^n$ where every $f_i$ is $0$. // 全部方程都满足的点。`],
    ['v-2',T`$V(f)\cup V(g)=$ ? $\ V(f)\cap V(g)=$ ?`,T`$V(fg)$ and $V(f,g)$. // 乘号是“或”，逗号是“且”。`],
    ['v-3',T`Why is $\mathbb{R}\setminus\{0\}$ not a variety in $\mathbb{R}$? // 为什么不是簇？`,T`A polynomial that vanishes there has infinitely many roots, so it is $0$ everywhere, also at $0$. // 根太多，只能是零多项式。`],
    ['v-4',T`$V\subseteq W$. What about $I(V)$ and $I(W)$? // 理想的大小关系？`,T`$I(V)\supseteq I(W)$. The direction is reversed. // 反过来。`]]};

window.LESSONS['l-param'] = {concept:'param', zh:'参数化与隐式化', en:'Two ways to describe a shape', minutes:32,
  goal:T`After this lesson you can change between a parametrization and an equation, and derive the famous one for the circle. // 学完能在参数式和方程之间互相转换，并能推导圆的有理参数化。`,
  steps:[
  {name:'Plain words 说人话', lvl:'use', min:4, html:T`
=== What is it? // 是什么？
Two ways to describe the same curve. One is a recipe for walking along it. The other is a test for being on it.
// 同一条曲线的两种说法：一种是“怎么走”，一种是“怎么检查在不在上面”。
=> **Parametric:** $x=p_1(t),\ y=p_2(t)$. **Implicit:** $f(x,y)=0$. // 参数表示和隐式表示。

### See the walk: $t$ is the time // 怎么看出“怎么走”：把 $t$ 当成时间

Put in $t=-2,-1,0,1,2$ one after another. Each $t$ gives one point. Connect them in this order: that is the walk.
// 把 $t$ 当成钟表上的时间。每个时刻算出一个点，按时间顺序连起来，就是走过的路。

<div data-w="walk"></div>

### Which one is easier to draw? // 哪种画起来更容易？

<div class="scrollx"><table class="map"><thead><tr><th>Curve 曲线</th><th>From the equation 用方程画</th><th>From the parameter 用参数式画</th></tr></thead><tbody>
<tr><td>the loop above<br>上面打圈的曲线</td><td>$y^2=x^3+x^2$: choose $x$, compute $x^3+x^2$, take $\pm$ the root, and decide which points belong together<br>选一个 $x$，再开平方，得到正负两个 $y$，还要自己猜怎么连</td><td><b>easier</b>: put in $t$, get one point, connect in order<br><b>更容易</b>：代入 $t$ 直接得到点，按顺序连</td></tr>
<tr><td>the parabola $y=(x-1)^2$<br>抛物线</td><td><b>easy</b>: the equation already says $y=\dots$<br><b>也容易</b>：方程已经写成 $y=\dots$，选 $x$ 就得到 $y$</td><td>easy<br>容易</td></tr></tbody></table></div>

### Why is $f(x,y)=0$ called implicit? // 为什么只有 $x,y$ 的方程叫“隐式”？

Implicit means "not said openly". $x^2+y^2=1$ does not tell you any point. It only gives a condition, and you must find the points yourself.
// 隐式就是“没有直接说出来”。这个方程没有告诉你任何一个点，只给了一个条件，点要你自己去解出来，它们“藏”在方程里。

<div class="scrollx"><table class="map"><thead><tr><th>Form 写法</th><th>Example 例子</th><th>What it tells you 它告诉你什么</th></tr></thead><tbody>
<tr><td><b>explicit</b> 显式</td><td>$y=x^2$</td><td>$y$ directly, for each $x$<br>给 $x$，直接得到 $y$</td></tr>
<tr><td><b>implicit</b> 隐式</td><td>$x^2+y^2-1=0$</td><td>only a test: is this point on it?<br>只能检查一个点在不在上面</td></tr>
<tr><td><b>parametric</b> 参数式</td><td>$x=t+1,\ y=t^2$</td><td>$x$ and $y$ directly, for each $t$<br>给 $t$，$x$ 和 $y$ 都直接得到</td></tr></tbody></table></div>

So the name does not come from the letters $x$ and $y$. It comes from the form "something $=0$", which is not solved for $x$ or $y$.
// 所以叫隐式，不是因为用了 $x,y$ 这两个字母，而是因为写成“某个式子 $=0$”，没有解出 $x$ 或 $y$。

=== What is it for? // 有什么用？
To draw or to steer something, you want the recipe. To test a point or to intersect two curves, you want the equation. So we must be able to change between them.
// 画图、控制机械臂要参数式；检查一个点、求交点要方程。所以要会来回转换。
=> Finding equations from a parametrization is called **implicitization**. // 从参数式求方程叫隐式化。

+++ Which one is used when? The circle $x^2+y^2=25$ // 什么时候用哪一种？

<div class="scrollx"><table class="map"><thead><tr><th>Task 要做的事</th><th>Better 更方便</th><th>Example 例子</th></tr></thead><tbody>
<tr><td>draw the curve point by point<br>一个点一个点画出来</td><td>parametric<br>参数式</td><td>put $t=0,\,0.1,\,0.2,\dots$ into $(5\cos t,\,5\sin t)$</td></tr>
<tr><td>is $(3,4)$ on it?<br>点在不在上面？</td><td>equation<br>方程</td><td>$9+16=25$: yes</td></tr>
<tr><td>is $(1,2)$ inside?<br>点在里面还是外面？</td><td>equation<br>方程</td><td>$1+4<25$: inside</td></tr>
<tr><td>meet the line $x=t,\ y=t+1$<br>和直线求交点</td><td>one of each<br>一条用参数式，一条用方程</td><td>$t^2+(t+1)^2=25$ gives $t=3$ or $t=-4$</td></tr></tbody></table></div>

Technical drawing programs use both. Free curves are usually stored with a parameter (Bézier curves, splines).
// 所以机械画图不是只靠参数方程，两种都用。自由曲线通常存成参数式，比如贝塞尔曲线和样条。

+++

=== How does it work? // 怎么做到？
Get rid of $t$. The equations between $x$ and $y$ that are left over are the implicit description.
// 把 $t$ 消掉，剩下的 $x$ 和 $y$ 的关系就是方程。
=> Look in the ideal $\langle x-p_1(t),\ y-p_2(t)\rangle$ for polynomials without $t$. This is elimination (chapter 4).

=== A small example // 小例子
$x=t+1,\ y=t^2$. The first gives $t=x-1$. Put it into the second: $y=(x-1)^2$.
// 由第一个式子得 $t=x-1$，代进第二个，$t$ 就没了。
=> $\{(t+1,\ t^2)\}=V\big(y-(x-1)^2\big)$

### Try it: walk around the circle // 动手：绕着圆走

A line through $(-1,0)$ hits the circle in exactly one more point. Change its slope $t$.
// 过 $(-1,0)$ 的直线，和圆恰好还有一个交点。改变斜率 $t$ 看看。

<div data-w="slope"></div>`},
  {name:'Derive 推导圆', lvl:'use', min:6, html:T`
### What are we doing here? // 这一节在干嘛？

**The task.** We have the equation of the circle, $x^2+y^2=1$. We want a walk along it: put in $t$, get a point.
// 任务：已经有圆的方程，现在要给它找一个参数式，也就是代入一个 $t$，就直接得到圆上一个点。

**The rule.** Only $+,-,\cdot$ and division are allowed. $(\cos t,\ \sin t)$ also walks along the circle, but sine and cosine are not polynomials, so our algebra tools cannot use them.
// 要求：只许用加减乘除。$(\cos t,\sin t)$ 也能走遍圆，但三角函数不是多项式，Gröbner 基、消元这些工具都用不上。

**The result.** We will find
$$x=\frac{1-t^2}{1+t^2},\qquad y=\frac{2t}{1+t^2}.$$
// 结果就是这两个分式。这一节只做一件事：说明它们是怎么来的。

### First with one number: slope $\tfrac12$ // 先用一个数字做一遍：斜率 $\tfrac12$

Stand at the point $(-1,0)$ of the circle and draw a line with slope $\tfrac12$. It hits the circle in one more point. Which one?
// 站在圆上的 $(-1,0)$，朝斜率 $\tfrac12$ 的方向画一条直线，它会再碰到圆一次。求这个点。

1. The line: $y=\tfrac12(x+1)$. // 过 $(-1,0)$、斜率 $\tfrac12$ 的直线。
2. Put it into $x^2+y^2=1$: $\ x^2+\tfrac14(x+1)^2=1$. // 代进圆的方程。
3. Times $4$: $\ 5x^2+2x-3=0$, that is $(x+1)(5x-3)=0$. // 乘 $4$，整理，分解。
4. $x=-1$ is where we stand. The new point has $x=\tfrac35$, and $y=\tfrac12\cdot\tfrac85=\tfrac45$. // $x=-1$ 是出发点，另一个才是新的点：$(\tfrac35,\tfrac45)$。

**Another slope gives another point.** Turn the line and the point moves along the circle:
// 换一个斜率，就得到另一个点。转动直线，点就沿着圆走。所以斜率可以当作 $t$。

<div data-w="slope"></div>

<div class="scrollx"><table class="map"><thead><tr><th>slope $t$ 斜率</th><th>$-1$</th><th>$0$</th><th>$\tfrac12$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>point 点</td><td>$(0,-1)$</td><td>$(1,0)$</td><td>$(\tfrac35,\tfrac45)$</td><td>$(0,1)$</td><td>$(-\tfrac35,\tfrac45)$</td></tr></tbody></table></div>

### Now with the letter $t$ // 再把 $\tfrac12$ 换成字母 $t$

The same four steps, with $t$ in place of $\tfrac12$. One solution, $x=-1$, is always known. So the other one needs only a **linear** equation, and no root sign appears.
// 步骤完全一样。因为 $x=-1$ 这个解永远知道，另一个解只要解一次方程，不会出现根号，所以结果是分式。先自己试一试：

<div class="derive" data-d="c1"></div>

+++ Full proof: every point except $(-1,0)$ is reached exactly once // 完整证明：除 $(-1,0)$ 外，每个点恰好走到一次

Let $\varphi(t)=\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right)$ for $t\in\mathbb{R}$. The denominator is never $0$, because $1+t^2\ge1$.
// 在实数里分母至少是 $1$，不会出问题。

1. **On the circle:** $(1-t^2)^2+(2t)^2=1-2t^2+t^4+4t^2=(1+t^2)^2$. Divide by $(1+t^2)^2$. // 验证在圆上。
2. **Never $(-1,0)$:** $\frac{1-t^2}{1+t^2}=-1$ would give $1-t^2=-1-t^2$, so $1=-1$. // 走不到 $(-1,0)$。
3. **Every other point is reached:** let $(x,y)$ be on the circle, $(x,y)\neq(-1,0)$. Then $x\neq-1$, because $x=-1$ forces $y=0$. Put $t=\frac{y}{x+1}$, the slope of the line to $(-1,0)$. The line has only one second point on the circle, so $\varphi(t)=(x,y)$. // 任给一个点，连到 $(-1,0)$ 的斜率就是它的 $t$。
4. **Only once:** the slope $t=\frac{y}{x+1}$ is determined by the point. // 斜率由点唯一决定，所以不会重复。

+++

**A gift.** For $t=\tfrac12$ the point is $(\tfrac35,\tfrac45)$, and this is $3^2+4^2=5^2$. Every rational slope gives such a triple.
// 附赠：$t=\tfrac12$ 得到 $(\tfrac35,\tfrac45)$，就是勾股数 $3,4,5$。每个有理数斜率都能造出一组勾股数。

### Read the definition // 读定义

A **rational function** is a fraction of polynomials $f/g$ with $g\neq0$. In a **rational parametrization** every coordinate is such a fraction, and $V$ is the **smallest variety** that contains all the points.
// 有理函数就是多项式的分式。有理参数化要求每个坐标都是分式。

Why "smallest variety" and not "equal"? Because the point $(-1,0)$ is never reached. One missing point should not spoil the description. The circle is the smallest variety that contains all the other points.
// 为什么说“包含这些点的最小簇”，而不说“等于”？因为 $(-1,0)$ 永远走不到。只差一个点，不该算失败。定义 1.3.6 里那句绕口的话就是这个意思。

### The big picture // 宏观视角

You know both descriptions from linear algebra. $\{x: Ax=b\}$ is implicit, $\{Ut+v\}$ is parametric, and Gaussian elimination changes one into the other in both directions. For varieties only one direction always works.
// 线性代数里早就有这两种：$Ax=b$ 是隐式，$Ut+v$ 是参数式，高斯消元能互相转换。到了簇这里，只有一个方向永远行得通。

!! Every rational parametrization can be made implicit. But not every variety has a rational parametrization.
// 参数式总能变成方程；反过来，不是每个簇都有有理参数式。

+++ Why can a parametrization always be made implicit? // 为什么参数式总能变成方程？

**The idea.** $x$ and $y$ are both made from one single $t$. Two quantities from one source cannot be independent, so there is an equation between them.
// 核心想法：$x$ 和 $y$ 都由同一个 $t$ 决定，两个量不可能互相无关，所以一定有一个方程把它们连起来。

**Example.** $x=t^2,\ y=t^3$. List products of $x$ and $y$ until two of them give the same power of $t$:
// 例子：把 $x,y$ 的乘积一个个写成 $t$ 的式子，写到有两个一样为止。

<div class="scrollx"><table class="map"><thead><tr><th>$x$</th><th>$y$</th><th>$x^2$</th><th>$xy$</th><th>$y^2$</th><th>$x^3$</th></tr></thead><tbody><tr><td>$t^2$</td><td>$t^3$</td><td>$t^4$</td><td>$t^5$</td><td>$\boldsymbol{t^6}$</td><td>$\boldsymbol{t^6}$</td></tr></tbody></table></div>

So $y^2-x^3=0$.
// 于是得到方程。

**But what if no two powers are equal?** Then we must combine several products. Take $x=t^2,\ y=t^2+t$.
// 如果凑不出两个一样的，就要把几个乘积加加减减。换一个例子看。

**Step 1: write every product as a row of numbers.** The numbers are the coefficients of $1,t,t^2,t^3,t^4$. For example $y=t+t^2$ is the row $0,1,1,0,0$.
// 第一步：每个乘积写成一行数字，就是它在 $1,t,t^2,t^3,t^4$ 前面的系数。

<div class="scrollx"><table class="map"><thead><tr><th></th><th>$1$</th><th>$t$</th><th>$t^2$</th><th>$t^3$</th><th>$t^4$</th></tr></thead><tbody>
<tr><td>$1$</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>$x$</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>$y$</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>$x^2$</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>$xy$</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>$y^2$</td><td>0</td><td>0</td><td>1</td><td>2</td><td>1</td></tr></tbody></table></div>

**Step 2: count.** There are $6$ rows, but only $5$ columns. In linear algebra: $6$ vectors in a space of dimension $5$ are always **linearly dependent**. So some combination of the rows is $0$, and not all of its coefficients are $0$.
// 第二步：数一数。$6$ 行，只有 $5$ 列。$5$ 维空间里放 $6$ 个向量，一定线性相关，就像平面上任意 $3$ 个箭头一定线性相关。所以一定有一种加减方法，让结果全是 $0$。

**Step 3: read off the equation.** Here the combination is
$$y^2-2xy+x^2-x=0.$$
// 第三步：把这个组合写出来，就是要找的方程。

Check: $y-x=t$, so $(y-x)^2=t^2=x$. This is the same equation.
// 检查：$y-x=t$，平方得 $t^2$，正好是 $x$，展开就是上面的方程。

!! More products than powers of $t$: then an equation between $x$ and $y$ must exist.
// 一句话：乘积的个数比 $t$ 的幂次个数多，就一定有方程。

+++

+++ Extra: the same count for every parametrization // 补充：一般情况的证明，同样是数行和列

Let $x=p(t),\ y=q(t)$ be polynomials of degree at most $d$, with $d\ge1$. In the example $d=2$.
// $d$ 是最高次数，上面的例子里 $d=2$。

1. **Rows:** take all products $x^ay^b$ with $a+b\le N$. There are $\frac{(N+1)(N+2)}2$ of them. For $N=2$ these are the $6$ rows above. // 行：所有总次数不超过 $N$ 的乘积。$N=2$ 时就是上面的 $6$ 行。
2. **Columns:** each product has degree at most $dN$ in $t$. So the columns are $1,t,\dots,t^{dN}$, that is $dN+1$ columns. For $d=N=2$ these are the $5$ columns above. // 列：$t$ 的次数最多是 $dN$，所以有 $dN+1$ 列。
3. **More rows than columns:** choose $N=2d$. Then there are $(2d+1)(d+1)=2d^2+3d+1$ rows and only $2d^2+1$ columns. // 取 $N=2d$，行数就比列数多 $3d$。
4. So the rows are linearly dependent: some combination, not all coefficients $0$, is $0$. This combination is a polynomial $f\neq0$ with $f(p(t),q(t))=0$ for all $t$. // 行线性相关，系数不全为 $0$ 的那个组合就是方程 $f$。

With fractions, multiply by the common denominator first. In practice elimination finds the equation (chapter 4).
// 坐标是分式时，先乘公分母，数法一样。实际计算用消元，第 4 章会讲。

+++

+++ Why does not every variety have a parametrization? // 为什么不是每个簇都有参数式？

**The idea.** A parametrization is one walk. It cannot jump from one piece to another.
// 核心想法：参数式是用一个 $t$ 走一条路，不能从一块跳到另一块。

**Two points:** $V(x(x-1))=\{0,1\}$ on the line. Suppose $x=p(t)$ always stays in this set.
// 最简单的反例：直线上的两个点。

1. Then $p(t)\,(p(t)-1)=0$ for all $t$. // 每个 $t$ 都满足方程。
2. A product of polynomials is the zero polynomial only if one factor is. So $p=0$ or $p=1$. // 乘积是零多项式，就有一个因子是零多项式。
3. $p$ is constant: it stays at one point and never reaches the other. // 所以它只能停在一个点上，到不了另一个。

**Two lines:** $V(xy)$. In the same way $x(t)\,y(t)=0$ gives $x(t)=0$ or $y(t)=0$: the walk stays on one axis.
// 两条坐标轴也一样：只能走其中一条。（这里 $k$ 是无限域，比如 $\mathbb{R}$。分式也是同样的理由。）

**Is one piece enough?** No. The curve $x^3+y^3=1$ over $\mathbb{C}$ is one piece, and still has no rational parametrization.
// 只有一整块就行了吗？也不行。$x^3+y^3=1$ 是一整块，仍然没有有理参数式。圆能做到，是因为它只有 $2$ 次：过一个已知点的直线，只剩一个交点要求。$3$ 次曲线通常还剩两个，解出来就带根号了。

+++

+++ Extra: proof for $x^3+y^3=1$ // 补充：三次曲线的证明（不要求）

Suppose $x=\frac ac,\ y=\frac bc$ with polynomials $a,b,c$ in $t$ without a common factor, not both fractions constant. Then $a^3+b^3=c^3$.
// 假设有参数式，约分后写成公分母，得到 $a^3+b^3=c^3$。$a,b,c$ 两两互素。

1. Take the derivative and divide by $3$: $\ a^2a'+b^2b'=c^2c'$. // 求导，约掉 $3$。
2. Multiply the first equation by $c'$ and the second by $c$, then subtract: $\ a^2(ac'-a'c)=b^2(b'c-bc')$. // 消去 $c^3c'$。
3. $a$ and $b$ have no common factor, so $a^2$ divides $b'c-bc'$. This is not $0$, because $\frac bc$ is not constant. // $a^2$ 整除右边的括号。如果 $\frac bc$ 是常数，$\frac ac$ 也会是常数。
4. Compare degrees: $2\deg a\le\deg b+\deg c-1$. In the same way for $b$ and $c$. // 比较次数，另外两个同理。
5. Add the three: $2(\deg a+\deg b+\deg c)\le2(\deg a+\deg b+\deg c)-3$. Impossible. // 三个加起来，得到 $0\le-3$，矛盾。

+++`},
  {name:'Both ways 互相转换', lvl:'use', min:12, html:T`
### Typical examples, in both directions // 典型例子：参数式和方程互相转换

Try each one yourself first, then open the solution. Most of them are examples or exercises in the script (section 1.3) or in the textbook by Cox, Little and O'Shea (chapter 1, §3). The source is given at the end of each one.
// 先自己做，再展开看过程。大多数是讲义 1.3 节或教材第 1 章 §3 的例子和习题，每题最后写了出处。

<div class="scrollx"><table class="map"><thead><tr><th>Direction 方向</th><th>What you see 看到什么</th><th>What you do 怎么做</th><th>No. 例</th></tr></thead><tbody>
<tr><td rowspan="4"><b>parameter → equation</b><br>参数式变方程<br>（消掉 $t$）</td><td>one coordinate is simple in $t$<br>有一个坐标能解出 $t$</td><td>solve for $t$, put it into the others<br>解出 $t$，代进其他式子</td><td>1, 2</td></tr>
<tr><td>only powers of $t$<br>都是 $t$ 的幂</td><td>make the exponents equal<br>凑成相同的次数</td><td>3</td></tr>
<tr><td>sine and cosine<br>三角函数</td><td>use a formula such as $\cos2t=2\cos^2t-1$<br>用三角公式</td><td>4</td></tr>
<tr><td>everything of degree $1$<br>全是一次式</td><td>Gaussian elimination<br>高斯消元</td><td>5</td></tr>
<tr><td rowspan="3"><b>equation → parameter</b><br>方程变参数式<br>（找一个 $t$）</td><td>already solved, like $y=f(x)$<br>已经解出 $y$</td><td>put $x=t$<br>直接令 $x=t$</td><td>6</td></tr>
<tr><td>linear equations<br>线性方程组</td><td>Gaussian elimination, free variable $=t$<br>高斯消元，自由变量当 $t$</td><td>7</td></tr>
<tr><td>a curve and a known point on it<br>曲线，且知道上面一个点</td><td>lines through this point, slope $=t$<br>过这个点画直线，斜率当 $t$</td><td>8, 9, 10</td></tr></tbody></table></div>

!! Check at the end: put the formulas into the equation. Then ask which points are missing.
// 最后都要检查两件事：代回去是否成立，以及有没有走不到的点。

### From the parameter to the equation // 参数式变方程

+++ 1. The twisted cubic: $x=t,\ y=t^2,\ z=t^3$ // 空间里的扭曲三次曲线

1. The first coordinate says $t=x$. // 第一个坐标直接就是 $t$。
2. Put it into the others: $y=x^2,\ z=x^3$. // 代进另外两个。
3. Every solution is reached: take $t=x$. No point is missing. // 每个解都走得到，取 $t=x$ 就行，没有漏点。

**Result:** $V(y-x^2,\ z-x^3)$. A curve in space needs more than one equation here: each equation alone is a surface.
// 空间里一个方程通常是一个曲面，这条曲线是两个曲面的交。

Source: script, Example 1.3.8 (this curve is used in item 3).
// 出处：讲义例 1.3.8 第 3 条用的就是这条曲线。

+++

+++ 2. Fractions: $x=\frac{t}{1+t},\ \ y=1-\frac1{t^2}$ // 坐标是分式

1. Solve the first for $t$: $\ x(1+t)=t$, so $t=\frac{x}{1-x}$. // 从第一个式子解出 $t$。
2. Then $\frac1{t^2}=\frac{(1-x)^2}{x^2}$, so $y=1-\frac{(1-x)^2}{x^2}=\frac{2x-1}{x^2}$. // 代进第二个式子，通分。
3. Remove the fraction: $x^2y=2x-1$. // 去分母，得到多项式方程。
4. **Missing point:** $x=1$ would need $t=1+t$, impossible. On the curve $x=1$ gives $y=1$. So $(1,1)$ is never reached. // $x=1$ 需要 $t=1+t$，不可能，所以点 $(1,1)$ 走不到。

**Result:** $V(x^2y-2x+1)$. Check with $t=1$: the point is $(\tfrac12,0)$, and $\tfrac14\cdot0=2\cdot\tfrac12-1$.
// 用 $t=1$ 检查：点 $(\tfrac12,0)$ 满足方程。

Source: textbook, §3 Exercise 4. The script has almost the same one in Exercise 1.3.10 (3), but with $x=\frac{t}{1+t^2}$. There $\frac1{t^2}=1-y$ is the quick way, and the answer is $x^2(2-y)^2=1-y$.
// 出处：教材 §3 习题 4。讲义习题 1.3.10 第 3 题几乎一样，但分母是 $1+t^2$，答案不同：先由第二个式子得 $\tfrac1{t^2}=1-y$，再代入 $x^2$。

+++

+++ 3. Only powers: $x=t^2,\ y=t^3$ // 只有幂次：尖点曲线

1. Make both exponents $6$: $x^3=t^6$ and $y^2=t^6$. // $2$ 和 $3$ 的公倍数是 $6$。
2. So $y^2=x^3$. // 两边相等。
3. **And back:** for a point with $x\neq0$ take $t=\frac yx$. Then $t^2=\frac{y^2}{x^2}=\frac{x^3}{x^2}=x$ and $t^3=t\cdot t^2=\frac yx\cdot x=y$. The point $(0,0)$ comes from $t=0$. // 反过来也行：$t=\tfrac yx$，原点对应 $t=0$，没有漏点。

**Result:** $V(y^2-x^3)$. It has a sharp tip at $(0,0)$, called a **cusp**.
// 原点处有一个尖，叫尖点。

A standard example, not from section 1.3.
// 这是常见的标准例子，不在这一节的习题里。

+++

+++ 4. With cosine: $x=\cos t,\ y=\cos 2t$ // 三角函数

1. $\cos2t=2\cos^2t-1$. // 二倍角公式。
2. So $y=2x^2-1$: a parabola. // 代入 $x=\cos t$，得到抛物线。
3. **Missing points:** $\cos t$ stays between $-1$ and $1$. So only the piece $-1\le x\le1$ is reached. // 余弦只在 $-1$ 到 $1$ 之间，所以只走到抛物线的一段。

**Result:** the points lie on $V(y-2x^2+1)$, but they are not all of it. This is also not a rational parametrization, because cosine is not a fraction of polynomials.
// 点都在抛物线上，但不是整条。而且余弦不是多项式的分式，所以这不算有理参数式。

Source: textbook, §3 Exercise 2.
// 出处：教材 §3 习题 2。

+++

+++ 5. A plane with two parameters: $x=1+u-v,\ y=u+2v,\ z=-1-u+v$ // 两个参数的平面

1. Look for a combination without $u$ and $v$. // 找一个组合，让 $u$ 和 $v$ 都消失。
2. $x+z=(1+u-v)+(-1-u+v)=0$. // 第一行加第三行，全部抵消。
3. Is there a second equation? No. For any $x$ and $y$ we can solve $u-v=x-1,\ u+2v=y$. So $x$ and $y$ are free. // 没有第二个方程，因为 $x,y$ 可以随便取，总能解出 $u,v$。

**Result:** $V(x+z)$. Two parameters in $3$-dimensional space, so $3-2=1$ equation.
// 三维空间减去两个自由参数，剩一个方程。这就是线性代数里数维数。

Source: textbook, §3 Exercise 13. Compare Remark 1.3.2 in the script.
// 出处：教材 §3 习题 13，方法见讲义注 1.3.2。

+++

### From the equation to the parameter // 方程变参数式

+++ 6. Already solved: $y=x^3-2x$ // 已经解出 $y$

1. Put $x=t$. // 令 $x=t$。
2. Then $y=t^3-2t$. // $y$ 跟着就有了。

**Result:** $(t,\ t^3-2t)$. In the same way $V(y-f(x))$ is $(t,\ f(t))$ for every polynomial $f$. No point is missing.
// 任何 $y=f(x)$ 都能这样写，没有漏点。

Source: the general rule is textbook §3 Exercise 3.
// 出处：一般规则是教材 §3 习题 3，这里的具体多项式是我选的。

+++

+++ 7. Linear equations: $x+y+z=1,\ \ x+2y-z=3$ // 线性方程组

1. Second minus first: $y-2z=2$. // 第二行减第一行。
2. First minus this one: $x+3z=-1$. // 第一行再减去新的这一行。
3. $z$ is free. Call it $t$: $\ z=t,\ y=2+2t,\ x=-1-3t$. // $z$ 是自由变量，把它叫作 $t$。

**Result:** $(-1-3t,\ 2+2t,\ t)$, a line in space. Check with $t=0$: $-1+2+0=1$ and $-1+4-0=3$.
// 空间里的一条直线。用 $t=0$ 检查，两个方程都成立。

Source: script, Example 1.3.1.
// 出处：讲义例 1.3.1。

+++

**Now the line trick.** Choose the curve and turn the line. It is the same idea three times.
// 接下来都是“过一个已知点画直线”。换曲线，转动直线，看黄点怎么走。

<div data-w="known"></div>

+++ 8. A curve with a loop: $y^2=x^2-x^3$ // 打圈的三次曲线

1. $(0,0)$ is on the curve. Take lines through it: $y=tx$. // 原点在曲线上，过原点画直线。
2. Put it in: $t^2x^2=x^2-x^3$, that is $x^2(x-1+t^2)=0$. // 代入，提出 $x^2$。
3. $x=0$ is the known point, counted twice. The other solution is $x=1-t^2$. // $x=0$ 是已知点，而且是二重根。所以虽然是 $3$ 次曲线，也只剩一个解。
4. Then $y=tx=t(1-t^2)$. // 再代回直线。

**Result:** $(1-t^2,\ t-t^3)$. No point is missing: for $x\neq0$ take $t=\frac yx$, and $(0,0)$ is reached twice, for $t=1$ and $t=-1$. That makes the loop.
// 没有漏点。原点在 $t=1$ 和 $t=-1$ 各走到一次，所以打了一个圈。

Source: script, Exercise 1.3.10 (5), and textbook §3 Exercise 8 with $c=1$.
// 出处：讲义习题 1.3.10 第 5 题；教材 §3 习题 8，取 $c=1$。

+++

+++ 9. The hyperbola: $x^2-y^2=1$ // 双曲线

1. $(-1,0)$ is on it. Lines: $y=t(x+1)$, exactly as for the circle. // 和圆完全一样的直线。
2. Put it in: $(x-1)(x+1)-t^2(x+1)^2=0$, so $(x+1)\big(x-1-t^2(x+1)\big)=0$. // 代入，提出 $x+1$。
3. The second bracket gives $x(1-t^2)=1+t^2$. // 解第二个括号。

**Result:** $x=\frac{1+t^2}{1-t^2},\ \ y=\frac{2t}{1-t^2}$ for $t\neq\pm1$. It is the formula of the circle with $-t^2$ in place of $t^2$.
// 就是把圆的公式里的 $t^2$ 换成 $-t^2$。

**What happens at $t=\pm1$?** The line is parallel to $y=\pm x$. These are the **asymptotes**: the lines that the hyperbola comes closer and closer to. There is no second point. The point $(-1,0)$ is also missing.
// $t=\pm1$ 时分母为 $0$，直线和渐近线平行（渐近线就是双曲线越来越靠近的直线），没有第二个交点。另外 $(-1,0)$ 也走不到。

Source: textbook, §3 Exercise 5.
// 出处：教材 §3 习题 5。

+++

+++ 10. The sphere: $x^2+y^2+z^2=1$ // 球面

A surface needs two parameters. Take the north pole $N=(0,0,1)$ and join it to a point $(u,v,0)$ of the ground plane.
// 曲面要两个参数。从北极 $N$ 出发，连到平面 $z=0$ 上的点 $(u,v,0)$，看直线在哪里碰到球面。

1. The line: $(su,\ sv,\ 1-s)$. For $s=0$ it is $N$, for $s=1$ it is $(u,v,0)$. // 直线上的点，$s$ 表示走了多远。
2. Put it in: $s^2u^2+s^2v^2+(1-s)^2=1$, that is $s\big(s(u^2+v^2+1)-2\big)=0$. // 代入球面，提出 $s$。
3. $s=0$ is $N$. The other one is $s=\frac{2}{u^2+v^2+1}$. // $s=0$ 就是北极，另一个是新的点。

**Result:** with $d=u^2+v^2+1$
$$x=\frac{2u}{d},\ \ y=\frac{2v}{d},\ \ z=\frac{u^2+v^2-1}{d}.$$
// 只有北极走不到。

Check with $u=v=1$: the point is $(\tfrac23,\tfrac23,\tfrac13)$, and $\tfrac49+\tfrac49+\tfrac19=1$.
// 用 $u=v=1$ 检查，成立。

Source: script, Exercise 1.3.10 (4), and textbook §3 Exercise 6.
// 出处：讲义习题 1.3.10 第 4 题；教材 §3 习题 6。

+++`},
  {name:'Practice 练习与口试', lvl:'use', min:5, html:T`
<div class="quiz" data-q="c1"></div>

<div class="quiz" data-q="c2"></div>

<div class="quiz" data-q="c3"></div>

<div class="quiz" data-q="c4"></div>

<div class="quiz" data-q="c5"></div>

<div class="quiz" data-q="c6"></div>

<div class="quiz" data-q="c7"></div>

### Oral questions // 口试问答

+++ What are the advantages of the two descriptions? // 两种描述各有什么好处？

A parametrization produces points easily and is good for drawing and steering. An implicit description tests points easily and is good for intersections.
// 一个造点，一个验点。

+++

+++ How do you find the implicit equation in general? // 一般怎么求隐式方程？

Take the ideal $\langle x_i-p_i(t)\rangle$ and eliminate the parameters, for example with a lex Gröbner basis in which $t$ is the largest variable.
// 写成理想，用 Gröbner 基消去参数，把 $t$ 排在最前面。第 4 章会细讲。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{c1:{title:T`Find the second intersection point // 求第二个交点`, hints:[
      T`The line through $(-1,0)$ with slope $t$ is $y=t(x+1)$. Put it into $x^2+y^2-1=0$. // 写出直线，代入圆。`,
      T`$x^2-1+t^2(x+1)^2=0$. We already know one solution: $x=-1$. So factor out $x+1$. // 已经知道一个根 $x=-1$，提出因子。`,
      T`$(x+1)\big(x-1+t^2(x+1)\big)=0$. The other point comes from the second bracket. // 另一个点来自第二个括号。`],
      done:T`$$x=\frac{1-t^2}{1+t^2},\qquad y=t(x+1)=\frac{2t}{1+t^2}.$$<p class="en">Check: $(1-t^2)^2+(2t)^2=(1+t^2)^2$.<span class="zhn">解一次方程就行，不用解二次方程，因为一个根早就知道了。</span></p>`}},
  cards:[['c-1',T`Parametric or implicit: which one tests a point easily? // 哪种方便检查点？`,T`Implicit. Parametric is good for producing points. // 隐式验点，参数造点。`],
    ['c-2',T`The rational parametrization of the unit circle? // 圆的有理参数化？`,T`$x=\frac{1-t^2}{1+t^2},\ y=\frac{2t}{1+t^2}$. Idea: lines through $(-1,0)$ with slope $t$. The point $(-1,0)$ is missing. // 记住想法，公式能现推。`]]};

Object.assign(window.QUIZ, {
  'v1':{type:'num', q:T`How many points does $V_{\mathbb{R}}(x^2+y^2-25,\ x-3)$ have? // 有几个点？`, ans:[2], why:T`$x=3$ gives $y^2=16$: the points $(3,4)$ and $(3,-4)$. // 圆和竖直线的两个交点。`, hint:T`Put $x=3$ into the first equation. // 把 $x=3$ 代进去。`},
  'v2':{type:'mc', q:T`What is $V(xy)$ in $\mathbb{R}^2$? // 是什么图形？`, opts:[T`the origin // 原点`,T`both axes // 两条坐标轴`,T`a hyperbola // 双曲线`], ans:1, why:T`$xy=0$ means $x=0$ **or** $y=0$: $V(xy)=V(x)\cup V(y)$. // 乘积为 $0$ 就是“或者”。`, hint:T`When is a product $0$? // 乘积什么时候为 $0$？`},
  'v3':{type:'mc', q:T`Which set is **not** an affine variety in $\mathbb{R}^2$? // 哪个不是簇？`, opts:[T`$\{(1,2)\}$`,T`the empty set // 空集`,T`$\{(x,y):\ x>0\}$`,T`$\{(1,2),(3,4)\}$`], ans:2, why:T`Every finite set of points is a variety, and so is the empty set. (A variety may also be infinite, like a circle.) An inequality is not a polynomial equation. // 任意有限个点都组成簇，空集也是。反过来不对：簇也可以有无穷多个点，比如圆。不等式划出来的区域不是簇。`, hint:T`Which one needs "greater than"? // 哪个要用到“大于”？`},
  'v4':{type:'mc', q:T`You add one more equation to a system. What happens to the variety? // 多加一个方程，簇会怎样？`, opts:[T`It gets smaller or stays the same // 变小或不变`,T`It gets bigger or stays the same // 变大或不变`,T`It always changes // 一定改变`], ans:0, why:T`More conditions, fewer points. The ideal gets bigger or stays the same. // 条件多了点就少。理想那边正好相反。`, hint:T`Every point must now pass one more test. // 每个点要多过一关。`},
  'v5':{type:'mc', q:T`Let $f\in\mathbb{R}[x,y]$ have at least one coefficient that is not $0$. What can you say about $V(f)$ in $\mathbb{R}^2$? // $f$ 至少有一个系数不是 $0$，那么 $V(f)$ 怎样？`, opts:[T`$V(f)$ is empty // 一定是空的`,T`$V(f)$ is all of $\mathbb{R}^2$ // 是整个平面`,T`$V(f)$ misses at least one point of $\mathbb{R}^2$ // 至少漏掉平面上一个点`], ans:2, why:T`$V(f)=\mathbb{R}^2$ would mean that $f$ is the zero function. Over the infinite field $\mathbb{R}$ only the zero polynomial does that. $V(f)$ may still have many points, like the circle $x^2+y^2-4=0$. // 如果是整个平面，$f$ 就是零函数，在无限域上只能是零多项式。但它可以有很多点，比如一个圆。`, hint:T`Think of the circle. When is **every** point a solution? // 想想圆。什么时候**每个**点都是解？`},
  'v6':{type:'num', q:T`How many points does the affine space $\mathbb{F}_3^2$ have? // 仿射空间 $\mathbb{F}_3^2$ 有几个点？`, ans:[9], why:T`$3$ choices for $x$ and $3$ for $y$: $3\cdot3=9$. Over $\mathbb{R}$ there are infinitely many points. // 有限域上点是有限个，实数上是无穷多个。`, hint:T`$\mathbb{F}_3=\{0,1,2\}$. A point is a pair $(x,y)$. // 每个坐标有几种选法？`},
  'v7':{type:'mc', q:T`How many points can a variety in $\mathbb{R}^2$ have? // 平面上的簇可以有多少个点？`, opts:[T`only finitely many // 只能有限个`,T`only infinitely many // 只能无穷多个`,T`none, finitely many or infinitely many // 没有、有限个、无穷多个都可以`], ans:2, why:T`$V(1)=\emptyset$, $V(x-1,\,y-2)$ is one point, $V(x^2+y^2-1)$ is a circle. // 三种情况各有一个例子。`, hint:T`Think of a circle, and of $V(1)$. // 想想圆和 $V(1)$。`},
  'v8':{type:'mc', q:T`Why is $\mathbb{Z}$ not a variety in $\mathbb{R}$? // 整数集为什么不是簇？`, opts:[T`A variety cannot have infinitely many points // 簇不能有无穷多个点`,T`A non-zero polynomial in one variable has only finitely many roots // 一元非零多项式只有有限个根`,T`Integers are not real numbers // 整数不是实数`], ans:1, why:T`$f$ would have to be $0$ at $1,2,3,\dots$ without being the zero polynomial. That is impossible. But then $f=0$, and $V(0)$ is all of $\mathbb{R}$, not $\mathbb{Z}$. // 根太多，只能是零多项式，那样得到的又是整条直线。第一个选项是错的：$\mathbb{R}$ 自己就是有无穷多个点的簇。`, hint:T`$\mathbb{R}$ itself is a variety. Does that rule out one answer? // 直线 $\mathbb{R}$ 自己也是簇，能排除哪一个？`},
  'v9':{type:'mc', q:T`Which variety is $V(x-1)\cup V(y-2)$? // 哪个是并集？`, opts:[T`$V(x-1,\ y-2)$`,T`$V\big((x-1)(y-2)\big)$`,T`$V(x-1+y-2)$`], ans:1, why:T`A product is $0$ when one factor is $0$: "or". A comma means "and", which gives only the point $(1,2)$. // 乘号是“或”，得到两条直线。逗号是“且”，只剩一个点。相加则是另一条直线。`, hint:T`Test the point $(1,7)$. It lies in the union. // 用 $(1,7)$ 检验，它在并集里。`},
  'v10':{type:'mc', q:T`Let $V=V(x,\ y)$ and $a=(0,3)$, so $a\notin V$. What follows from "$a\notin V$" alone? // 只从 $a\notin V$ 能推出什么？`, opts:[T`all $f_i(a)\neq0$ // 每个方程都不成立`,T`at least one $f_i(a)\neq0$ // 至少一个方程不成立`,T`all $f_i(a)=0$ // 每个方程都成立`], ans:1, why:T`$x=0$ still holds at $a$, only $y=0$ fails. "Not all are $0$" means "at least one is not $0$". // 在 $a$ 点 $x=0$ 仍然成立，只有 $y=0$ 不成立。“不是全部成立”就是“至少一个不成立”。`, hint:T`Put $a$ into both equations. // 把 $a$ 代进两个方程。`},
  'v11':{type:'mc', q:T`Which variety is also a linear subspace of $\mathbb{R}^2$? // 哪个簇同时是线性子空间？`, opts:[T`$V(x+y)$`,T`$V(x+y-1)$`,T`$V(x^2+y^2-1)$`], ans:0, why:T`It contains $(0,0)$, and sums and multiples of solutions are solutions. It is the null space of the matrix $(1\ \ 1)$. The other two do not contain $(0,0)$. // 过原点，相加和数乘都不会跑出去，就是矩阵 $(1\ \ 1)$ 的零空间。另外两个不过原点。`, hint:T`Put $(0,0)$ into each equation. // 先检查原点。`},
  'v12':{type:'num', q:T`$f=x^5-y$ is taken in $k[x,y,z]$. For which $n$ is $V(f)\subseteq k^n$? // 把 $f$ 看成 $k[x,y,z]$ 里的多项式，$V(f)$ 在 $k^n$ 里，$n$ 是多少？`, ans:[3], why:T`$n$ is the number of variables of the ring. The degree $5$ plays no role, and $z$ counts even if it does not appear: it is free. // $n$ 是环里变量的个数，和次数 $5$ 无关。$z$ 没出现也算，它可以随便取。`, hint:T`Count the variables in the brackets. // 数方括号里的变量。`},
  'v13':{type:'mc', q:T`Which operation makes sense for **points**, without choosing an origin? // 不选原点，对**点**能做哪件事？`, opts:[T`add two points // 两个点相加`,T`subtract two points and get an arrow // 两个点相减得到箭头`,T`multiply a point by $3$ // 把点乘 $3$`], ans:1, why:T`$Q-P$ is the way from $P$ to $Q$. It stays the same when the origin moves. The other two results change. // $Q-P$ 是从 $P$ 走到 $Q$ 的箭头，原点换地方它也不变。另外两个的结果会变。`, hint:T`Which result does not depend on where $(0,0)$ is? // 哪个结果和原点放在哪无关？`},
  'v14':{type:'mc', q:T`$V(x)\subset V(xy)$: a line inside two lines. What about the ideals? // 一条直线在两条直线里面。理想呢？`, opts:[T`$\langle x\rangle\subset\langle xy\rangle$`,T`$\langle x\rangle\supset\langle xy\rangle$`,T`they are equal // 相等`], ans:1, why:T`$xy=y\cdot x$ lies in $\langle x\rangle$, but $x$ is not a multiple of $xy$. Fewer points, more polynomials that are $0$ there. // 点少的那边，能为 $0$ 的多项式更多，所以方向相反。`, hint:T`Is $xy$ a multiple of $x$? Is $x$ a multiple of $xy$? // 谁是谁的倍数？`},
  'c1':{type:'mc', q:T`What is the implicit equation of $x=t^2,\ y=t^3$? // 隐式方程是？`, opts:[T`$y^2=x^3$`,T`$y^3=x^2$`,T`$y=x^2$`], ans:0, why:T`$y^2=t^6=(t^2)^3=x^3$. // 想办法让两边的 $t$ 次数一样。`, hint:T`Find powers with the same exponent of $t$. // 让两边都变成 $t^6$。`},
  'c2':{type:'num', q:T`On the unit circle, which $y$ belongs to the slope $t=\tfrac13$? // $t=\tfrac13$ 时 $y$ 是多少？`, ans:[0.6], why:T`$y=\frac{2/3}{1+1/9}=\frac{2}{3}\cdot\frac{9}{10}=\frac35$. // 对应 $(\tfrac45,\tfrac35)$，又是 $3,4,5$。`, hint:T`$y=\frac{2t}{1+t^2}$`},
  'c3':{type:'mc', q:T`Which point of the circle is not reached by the rational parametrization? // 哪个点走不到？`, opts:[T`$(1,0)$`,T`$(0,1)$`,T`$(-1,0)$`], ans:2, why:T`It would need the vertical line, which has no slope. // 需要竖直线，斜率不存在。`, hint:T`Through which point do all the lines go? // 所有直线都过哪一点？`},
  'c4':{type:'mc', q:T`What is the equation of $x=t-2,\ y=t^2+1$? // 消去 $t$，方程是？`, opts:[T`$y=(x-2)^2+1$`,T`$y=(x+2)^2+1$`,T`$y=x^2-3$`], ans:1, why:T`$t=x+2$, put into $y=t^2+1$. Check $t=0$: the point $(-2,1)$ fits. // 先解出 $t=x+2$ 再代入。用 $t=0$ 的点 $(-2,1)$ 可以检验。`, hint:T`Solve the first equation for $t$. // 先从第一个式子解出 $t$。`},
  'c5':{type:'mc', q:T`Which one is a parametrization of $y^2=x^5$? // 哪个是它的参数式？`, opts:[T`$(t^2,\ t^5)$`,T`$(t^5,\ t^2)$`,T`$(t,\ t^5)$`], ans:0, why:T`$y^2=(t^5)^2=t^{10}$ and $x^5=(t^2)^5=t^{10}$. // 代回去，两边都是 $t^{10}$。`, hint:T`Put each one into the equation. // 把每个选项代进方程检查。`},
  'c6':{type:'num', q:T`The line $y=2x$ meets $y^2=x^2-x^3$ at $(0,0)$ and at one more point. What is its $x$? // 另一个交点的 $x$ 是多少？`, ans:[-3], why:T`$4x^2=x^2-x^3$ gives $x^2(x+3)=0$. The point is $(-3,-6)$. // 提出 $x^2$，剩下 $x=-3$。也就是公式 $1-t^2$ 取 $t=2$。`, hint:T`Put $y=2x$ in and factor out $x^2$. // 代入后提出 $x^2$。`},
  'c7':{type:'mc', q:T`The points $(t^2,\ t^2)$ with $t\in\mathbb{R}$ all lie on $y=x$. Which points of this line are missing? // 实数 $t$，直线上哪些点走不到？`, opts:[T`none // 没有`,T`only $(0,0)$ // 只有原点`,T`all points with $x<0$ // 所有 $x<0$ 的点`], ans:2, why:T`$t^2$ is never negative over $\mathbb{R}$. Half of the line is missing, but $V(y-x)$ is still the smallest variety that contains the points. // 实数的平方不会是负数，所以少了半条直线。但包含这些点的最小簇仍然是整条直线。`, hint:T`Which values can $t^2$ take? // $t^2$ 能取哪些值？`}
});
}

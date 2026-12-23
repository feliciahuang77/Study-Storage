/* 主题 6：选讲应用。讲义里只有 1.2.2 的例 9（Lagrange）和例 12（机械臂），几何定理证明参考课本第 6 章。例子和计算是自己做的，用 SymPy 核对过。 */
{
const T = String.raw;

Object.assign(window.CHAPTERS, {'ch-app': {topic:'app', zh:'选讲应用', en:'Selected applications', de:'Ausgewählte Anwendungen', lessons:['l-optim','l-kinem','l-prove'],
  intro:T`
=== What is this chapter about? // 这一章讲什么？
Three problems from outside algebra. Each one becomes a system of polynomial equations, and then we use the tools we already have.
// 三个看起来和代数没有关系的问题。每个都能写成多项式方程组，然后用前面学过的工具来解。
=> The same three steps every time: **translate**, **eliminate**, **translate back**. // 每次都是三步：翻译成方程，消元求解，再翻译回原来的问题。

<div class="scrollx"><table class="map"><thead><tr><th>Problem 问题</th><th>Unknowns 未知数</th><th>Equations 方程</th><th>Tool 工具</th></tr></thead><tbody>
<tr><td>What is the largest value?<span class="zhn">最大值是多少？</span></td><td>the best point and $\lambda$<span class="zhn">最好的点，还有 $\lambda$</span></td><td>Lagrange conditions<span class="zhn">Lagrange 条件</span></td><td>elimination<span class="zhn">消元</span></td></tr>
<tr><td>How must the robot arm bend?<span class="zhn">机械臂怎么弯？</span></td><td>position of the joint<span class="zhn">关节的位置</span></td><td>lengths of the rods<span class="zhn">杆长固定</span></td><td>elimination<span class="zhn">消元</span></td></tr>
<tr><td>Is this geometry theorem true?<span class="zhn">这条几何定理对吗？</span></td><td>coordinates of the points<span class="zhn">各点的坐标</span></td><td>the assumptions<span class="zhn">已知条件</span></td><td>radical test<span class="zhn">判断在不在根理想里</span></td></tr></tbody></table></div>

!! In the oral exam it is enough to explain how the problem becomes polynomials, and which tool solves it.
// 我的判断：口试时这一章重点是讲清“怎么翻译成多项式”和“用哪个工具”，不用背长计算。这不是老师公布的要求。`}});

window.LESSONS['l-optim'] = {concept:'optim', zh:'全局优化', en:'The largest and the smallest value', minutes:15,
  goal:T`After this lesson you can turn a maximum problem into polynomial equations and find the global maximum by elimination. // 学完能把求最大值的问题写成多项式方程，并用消元找到全局最大值。`,
  steps:[
  {name:'Plain words 说人话', lvl:'use', min:5, html:T`
=== What is it? // 是什么？
We look for the largest value of $f$, but only at points that satisfy $g=0$.
// 在满足条件 $g=0$ 的点里，找 $f$ 的最大值。
=> Maximize $f(x,y)$ subject to $g(x,y)=0$. // subject to 的意思是“在……条件下”。

=== A small example // 小例子
Walk around the circle $x^2+y^2=5$. Where is $x+2y$ largest? At $(1,2)$, with value $5$.
// 沿着圆走一圈，$x+2y$ 在哪里最大？在 $(1,2)$，值是 $5$。
=> $f=x+2y$ and $g=x^2+y^2-5$.

### Try it: push the line $x+2y=c$ as far as possible // 动手：把直线 $x+2y=c$ 尽量往外推

<div data-w="touch"></div>

=== Why does the line touch? // 为什么最大值在相切的地方？
As long as the line cuts through the circle, you can push it a little further. At the last moment it only touches. There the two curves have the same direction.
// 直线还穿过圆，就还能再往外推一点。推到头的时候刚好相切，两条曲线在那里方向相同。
=> Same direction means $\nabla f=\lambda\,\nabla g$. The number $\lambda$ is the **Lagrange multiplier**. // $\nabla f$ 是梯度，由各个偏导数组成，和曲线 $f=c$ 垂直。两条曲线相切，两个梯度就平行，只差一个倍数 $\lambda$。

=== What is it for? // 有什么用？
Ordinary numerical methods climb a hill and may stop on a small one. Elimination finds **all** candidates, so we can compare them.
// 普通的数值方法像爬山，可能停在一个小山头上。消元能把所有候选点都找出来，一比就知道哪个是真正的最大值。
=> That is why it is called **global** optimization. // 所以叫“全局”优化。`},
  {name:'By hand 手算', lvl:'use', min:5, html:T`
### The recipe // 步骤

1. Write $\nabla f=\lambda\nabla g$ and $g=0$. These are polynomial equations. // 写出方程组，都是多项式。
2. Eliminate $\lambda$, then the other variables. // 先消去 $\lambda$，再消别的变量。
3. Put every **real** solution into $f$ and compare. // 把每个**实数**解代进 $f$，比大小。

### Example 1: one maximum, one minimum // 例一

$f=x+2y$ and $g=x^2+y^2-5$:
$$\begin{aligned}1&=2\lambda x\\2&=2\lambda y\\x^2+y^2&=5\end{aligned}$$
// 第一行是对 $x$ 求偏导，第二行是对 $y$ 求偏导，第三行是条件本身。

1. $\lambda\neq0$ by the first equation. Divide the second by the first: $y=2x$. // 两式相除，$\lambda$ 消掉。
2. Put it into the circle: $5x^2=5$, so $x=\pm1$. // 代入圆。
3. $f(1,2)=5$ and $f(-1,-2)=-5$. // 最大值 $5$，最小值 $-5$。

### Example 2: more candidates // 例二：候选点更多

$f=x^2+y$ on the circle $x^2+y^2=1$:
$$\begin{aligned}2x&=2\lambda x\\1&=2\lambda y\\x^2+y^2&=1\end{aligned}$$
The first equation says $x(1-\lambda)=0$: a product! So $x=0$ or $\lambda=1$.
// 第一个方程可以写成乘积等于 $0$，所以分两种情况。注意不能直接约掉 $x$，那样会丢掉 $x=0$。

<div class="scrollx"><table class="map"><thead><tr><th>Case 情况</th><th>Points 点</th><th>$f$</th><th></th></tr></thead><tbody>
<tr><td>$x=0$</td><td>$(0,1)$</td><td>$1$</td><td>smaller than $\tfrac54$, so not the maximum<br>比 $\tfrac54$ 小，不是最大</td></tr>
<tr><td>$x=0$</td><td>$(0,-1)$</td><td>$-1$</td><td><b>global minimum</b><br>全局最小</td></tr>
<tr><td>$\lambda=1$, so $y=\tfrac12$</td><td>$\big(\pm\tfrac{\sqrt3}2,\ \tfrac12\big)$</td><td>$\tfrac54$</td><td><b>global maximum</b><br>全局最大</td></tr></tbody></table></div>

**With a Gröbner basis.** Add a variable $v$ and the equation $v-f=0$. Eliminate everything except $v$:
$$(v-1)(v+1)(4v-5)=0$$
The roots $1,\ -1,\ \tfrac54$ are exactly the candidate values.
// 更聪明的做法：多加一个变量 $v$ 代表 $f$ 的值，把别的变量全消掉，剩下的方程的根就是所有候选值，直接挑最大的。

!! Translate with $\nabla f=\lambda\nabla g$, eliminate, compare **all** real candidates.
// 翻译、消元、比较全部实数候选点。

+++ Three warnings // 三个要小心的地方

- **Does a maximum exist?** On a circle yes. On $xy=1$ the sum $x+y$ has no maximum: take $(100,\tfrac1{100})$ and so on. // 先确认最大值存在。圆是有界的闭集，一定有。在双曲线上 $x+y$ 可以任意大，就没有。
- **Complex solutions.** They are solutions of the system, but not points of the real problem. Leave them out. // 消元会带出复数解，要丢掉。
- **Points with $\nabla g=0$.** They can be missed. On $y^2=x^3$ the smallest $x$ is at $(0,0)$, but there $\nabla g=0$ and the equations have no solution. Test such points separately. // 约束曲线有尖点时，尖点可能就是答案，方程却找不到它，要单独检查。

+++`},
  {name:'Practice 练习与口试', lvl:'use', min:5, html:T`
<div class="derive" data-d="o1"></div>

<div class="quiz" data-q="op1"></div>

<div class="quiz" data-q="op2"></div>

<div class="quiz" data-q="op3"></div>

### Oral question // 口试问答

+++ How do Gröbner bases help in optimization? // Gröbner 基怎么用在优化里？

The Lagrange conditions $\nabla f=\lambda\nabla g,\ g=0$ are polynomial equations if $f$ and $g$ are polynomials. A lex Gröbner basis eliminates $\lambda$ and all variables but one. So we find all candidates and compare them. That gives the global maximum, if a maximum exists.
// 条件是多项式方程，消元求出全部候选点，比较得到全局最大值。最后一句“如果存在”别忘了。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{o1:{title:T`Rectangle with perimeter $8$: what is the largest area? // 周长是 $8$ 的长方形，面积最大是多少？`, hints:[
      T`Sides $x$ and $y$. Maximize $f=xy$ with $g=x+y-4=0$. // 先翻译：周长 $8$ 就是 $x+y=4$。`,
      T`$\nabla f=(y,\ x)$ and $\nabla g=(1,\ 1)$. // 写出两个梯度。`,
      T`So $y=\lambda$ and $x=\lambda$. Eliminate $\lambda$. // 消去 $\lambda$，得到 $x=y$。`],
      done:T`<p class="en">$x=y$ and $x+y=4$ give $x=y=2$. The area is $4$: a square.<span class="zhn">正方形面积最大。最大值确实存在：$x$ 从 $0$ 到 $4$，两头面积都是 $0$。</span></p>`}},
  cards:[['op-1',T`Lagrange conditions? // Lagrange 条件？`,T`$\nabla f=\lambda\nabla g$ and $g=0$: a polynomial system. // 两个梯度平行，再加上约束。`],
    ['op-2',T`Why is elimination "global"? // 为什么说是全局的？`,T`It finds all candidates, so we can compare them all. // 全部候选点都能找到。`]]};

window.LESSONS['l-kinem'] = {concept:'kinem', zh:'机械臂运动学', en:'How must the robot arm bend?', minutes:14,
  goal:T`After this lesson you can describe a robot arm by polynomial equations and compute its joint for a given target. // 学完能用多项式方程描述机械臂，并算出手到目标点时关节在哪里。`,
  steps:[
  {name:'Plain words 说人话', lvl:'use', min:5, html:T`
=== What is it? // 是什么？
Two rods and a joint. The first rod has length $2$ and starts at $(0,0)$. The second has length $1$ and carries the hand.
// 两根杆，中间一个关节。第一根长 $2$，一端固定在原点；第二根长 $1$，末端是手。
=> Joint $(x,y)$, hand $(z,w)$: $\ x^2+y^2=4$ and $(z-x)^2+(w-y)^2=1$ (script, example 1.2.2 no. 12). // 杆长不变，用勾股定理写成两个方程。

=== What is it for? // 有什么用？
Two questions. Forward: the joint angles are known, where is the hand? Backward: the hand must go to a point, how do we bend the arm?
// 两个问题。正向：知道角度，手在哪里？反向：手要到某个点，关节怎么摆？控制机器人主要问的是反向问题。
=> Forward: put numbers in. Backward (**inverse kinematics**): solve a polynomial system. // 正向只要代入，反向要解方程组。

### Try it: move the target // 动手：移动目标点

<div data-w="arm"></div>

=== Why is this algebra? // 为什么和这门课有关？
All positions of the arm together are the solutions of two polynomial equations in four unknowns. That is an affine variety in $\mathbb{R}^4$.
// 机械臂所有可能的姿势，就是四个未知数的两个方程的解，也就是 $\mathbb{R}^4$ 里的一个仿射簇。
=> $4$ unknowns, $2$ equations: $2$ free choices, the two angles. // $4$ 减 $2$ 剩两个自由度，正好是两个关节的角度。`},
  {name:'By hand 手算', lvl:'use', min:5, html:T`
### The hand must reach $(2,1)$. Where is the joint? // 手要到 $(2,1)$，关节在哪？

Put $z=2,\ w=1$:
$$\begin{aligned}x^2+y^2&=4\\(2-x)^2+(1-y)^2&=1\end{aligned}$$
// 两个圆的交点：关节离原点 $2$，离手 $1$。

1. Expand the second equation: $5-4x-2y+x^2+y^2=1$. // 展开第二个。
2. Replace $x^2+y^2$ by $4$: $\ 4x+2y=8$, so $y=4-2x$. // 用第一个方程换掉平方项，剩下一次方程。
3. Put this into the first: $5x^2-16x+12=0$, that is $(x-2)(5x-6)=0$. // 代回去，$y$ 消掉了，只剩 $x$。
4. $x=2,\ y=0$ or $x=\tfrac65,\ y=\tfrac85$. // 两个解。

**Check.** $(\tfrac65)^2+(\tfrac85)^2=\tfrac{36+64}{25}=4$. Two answers: elbow down and elbow up.
// 两种摆法：肘在下面，肘在上面。你自己的手臂也是这样，手不动，手肘还能换位置。

**As a Gröbner basis** (lex, $y>x$): $\{\,2x+y-4,\ (x-2)(5x-6)\,\}$. The last polynomial contains only $x$.
// 用字典序 Gröbner 基得到的就是上面第 2 步和第 3 步的两个式子。

### How many solutions? // 一共有几种摆法？

Let $d$ be the distance from $(0,0)$ to the hand.
// 设手到原点的距离是 $d$。

<div class="scrollx"><table class="map"><thead><tr><th>Distance 距离</th><th>Solutions 实数解</th><th>Picture 图</th></tr></thead><tbody>
<tr><td>$1<d<3$</td><td>$2$</td><td>elbow on either side<br>肘在两边都行</td></tr>
<tr><td>$d=3$ or $d=1$</td><td>$1$</td><td>arm straight or folded back<br>完全伸直，或完全折回</td></tr>
<tr><td>$d>3$ or $d<1$</td><td>$0$</td><td>out of reach<br>够不到</td></tr></tbody></table></div>

!! Rod lengths give the equations. Reaching a point means solving them by elimination.
// 杆长给出方程，“够到某点”就是消元求解。

+++ Out of reach: what happens over $\mathbb{C}$? // 够不到的时候，复数上呢？

Target $(4,0)$: subtracting gives $x=\tfrac{19}8$. Then $y^2=4-\tfrac{361}{64}<0$, so there is no real joint, but there are two complex ones.
// 实数上无解，复数上还有两个解。所以 Gröbner 基不会是 $\{1\}$：弱零点定理只管复数解，判断机械臂够不够得到，还要看解是不是实数。

+++`},
  {name:'Practice 练习与口试', lvl:'use', min:4, html:T`
<div class="derive" data-d="k1"></div>

<div class="quiz" data-q="ki1"></div>

<div class="quiz" data-q="ki2"></div>

<div class="quiz" data-q="ki3"></div>

### Oral question // 口试问答

+++ What does a robot arm have to do with affine varieties? // 机械臂和仿射簇有什么关系？

The rods have fixed lengths. By Pythagoras this gives polynomial equations in the coordinates of the joints. The set of all states is an affine variety. Inverse kinematics means: fix the hand and solve for the joints, for example with a lex Gröbner basis.
// 杆长固定，勾股定理给出多项式方程，全部姿势是一个簇；固定手的位置去求关节，就是解方程组。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{k1:{title:T`Now the hand must reach $(0,\sqrt5)$ // 手要到 $(0,\sqrt5)$`, hints:[
      T`Equations: $x^2+y^2=4$ and $x^2+(\sqrt5-y)^2=1$. // 写出两个方程。`,
      T`Expand the second: $x^2+y^2-2\sqrt5\,y+5=1$. Replace $x^2+y^2$. // 展开，再用第一个方程换掉平方项。`,
      T`$4-2\sqrt5\,y+5=1$, so $y=\tfrac4{\sqrt5}$. // 解出 $y$。`],
      done:T`$$x^2=4-\tfrac{16}5=\tfrac45,\qquad x=\pm\tfrac2{\sqrt5}$$<p class="en">Two mirror images, left and right of the $y$-axis.<span class="zhn">左右对称的两种摆法。距离 $\sqrt5\approx2.24$ 在 $1$ 和 $3$ 之间，所以应该有两个解，对上了。</span></p>`}},
  cards:[['ki-1',T`Robot arm as equations? // 机械臂怎么写成方程？`,T`Each rod: squared distance of its ends $=$ squared length. // 每根杆：两端距离的平方等于杆长的平方。`],
    ['ki-2',T`Inverse kinematics? // 反向运动学是什么？`,T`The position of the hand is given, find the joints: solve a polynomial system. // 已知手的位置，求关节。`]]};

window.LESSONS['l-prove'] = {concept:'prove', zh:'几何定理自动证明', en:'Let the computer prove geometry', minutes:16,
  goal:T`After this lesson you can translate a geometry theorem into polynomials and explain how a Gröbner basis proves it. // 学完能把几何定理翻译成多项式，并说清 Gröbner 基怎么证明它。`,
  steps:[
  {name:'Plain words 说人话', lvl:'use', min:5, html:T`
=== What is it? // 是什么？
Give every point coordinates. Then "same length", "parallel" and "right angle" become polynomial equations.
// 给每个点取坐标。“一样长”“平行”“垂直”就都变成了多项式方程。
=> Assumptions: $h_1=0,\dots,h_s=0$. Conclusion: $g=0$. // 已知条件是几个 $h$，结论是一个 $g$。

=== A small example // 小例子
Take a triangle with corners $(-1,0),\ (1,0),\ (x,y)$ and two equal sides at the top. Claim: the top lies above the middle, so $x=0$.
// 等腰三角形，底边两端是 $(-1,0)$ 和 $(1,0)$，顶点是 $(x,y)$。要证：顶点在底边中点的正上方，也就是 $x=0$。
=> $h=(x+1)^2+y^2-(x-1)^2-y^2=4x$ and $g=x$. So $g=\tfrac14h$: proved. // 条件化简就是 $4x$，结论是它的 $\tfrac14$，证完了。

=== What is it for? // 有什么用？
No clever idea is needed. The computer only checks whether $g$ follows from $h_1,\dots,h_s$.
// 不用想辅助线。电脑只要检查结论能不能从条件推出来。
=> $g\in\langle h_1,\dots,h_s\rangle$, or more generally $g\in\sqrt{\langle h_1,\dots,h_s\rangle}$. // 在理想里就证明了；更一般地，在根理想里也行。

=== Why the radical? // 为什么是根理想？
The theorem says: wherever all $h_i$ are $0$, also $g$ is $0$. The strong Nullstellensatz says exactly when this happens.
// 定理说的是：凡是满足条件的点，结论也成立，也就是 $g$ 在所有解上为 $0$。这正是强零点定理回答的问题。
=> Over $\mathbb{C}$: $g=0$ on $V(h_1,\dots,h_s)\iff g\in\sqrt{\langle h_1,\dots,h_s\rangle}$.

### A small phrase book // 小词典

For points $A=(a_1,a_2)$, $B=(b_1,b_2)$, $C=(c_1,c_2)$, $D=(d_1,d_2)$:
// 每一条几何条件，对应一个多项式等于 $0$。

<div class="scrollx"><table class="map"><thead><tr><th>Geometry 几何</th><th>Polynomial that is $0$ 等于 $0$ 的多项式</th></tr></thead><tbody>
<tr><td>$AB$ and $CD$ are parallel<br>平行</td><td>$(b_1-a_1)(d_2-c_2)-(b_2-a_2)(d_1-c_1)$</td></tr>
<tr><td>$AB$ and $CD$ are perpendicular<br>垂直</td><td>$(b_1-a_1)(d_1-c_1)+(b_2-a_2)(d_2-c_2)$</td></tr>
<tr><td>$A,B,C$ lie on one line<br>三点共线</td><td>$(b_1-a_1)(c_2-a_2)-(b_2-a_2)(c_1-a_1)$</td></tr>
<tr><td>$|AB|=|CD|$<br>一样长</td><td>$(b_1-a_1)^2+(b_2-a_2)^2-(d_1-c_1)^2-(d_2-c_2)^2$</td></tr></tbody></table></div>

Parallel is a $2\times2$ determinant, perpendicular is a dot product.
// 平行就是行列式为 $0$，垂直就是点积为 $0$，都是线性代数里见过的。`},
  {name:'Method 方法', lvl:'use', min:6, html:T`
### Example: the diagonals of a rhombus are perpendicular // 例子：菱形的对角线垂直

1. **Coordinates.** $A=(0,0),\ B=(a,0),\ D=(b,c)$. Then $C=(a+b,\ c)$. // 取坐标。平行四边形的第四个点直接写出来。
2. **Assumption.** $|AB|=|AD|$: $\ h=b^2+c^2-a^2$. // 条件：邻边一样长。
3. **Conclusion.** $AC\perp BD$: $\ g=(a+b)(b-a)+c\cdot c$. // 结论：两条对角线的点积是 $0$。
4. **Test.** $g=b^2-a^2+c^2=h$. So $g\in\langle h\rangle$. Proved. // 展开一看，结论和条件是同一个多项式。

### The general test // 一般的检查方法

$$1\in\langle h_1,\dots,h_s,\ 1-t\,g\rangle\ ?$$

$t$ is a new variable. The equation $1-tg=0$ says "the conclusion is false". If the Gröbner basis is $\{1\}$, then "all assumptions true and conclusion false" is impossible.
// 加进来的方程说的是“结论不成立”。如果 Gröbner 基是 $\{1\}$，就说明“条件都对，结论却错”不可能发生，定理得证。这就是反证法。

!! Theorem proved $\Leftarrow$ $1\in\langle h_1,\dots,h_s,\ 1-tg\rangle$.
// 把“结论错”加进去，推出 $1=0$，就证明了定理。

+++ Degenerate cases: the triangle that is only a line // 退化情况：三角形变成了一条线

**Theorem.** The diagonals of a parallelogram cut each other in half. Take $A=(0,0),\ B=(a,0),\ C=(b,c)$, fourth point $D=(p,q)$, and $M=(r,s)$ where $AD$ meets $BC$.
// 平行四边形的对角线互相平分。

If $a=0$, then $A=B$ and there is no parallelogram. The equations allow this case, and there the conclusion can fail. So the first test does **not** give $\{1\}$.
// $a=0$ 时两个点重合，根本不是平行四边形。可是方程不知道，它把这种情况也算进来，所以第一次检查不成功。

Repair: also say that $a\neq0$ and $c\neq0$, by one more equation $1-u\,ac=0$. Now the Gröbner basis is $\{1\}$, and the theorem is proved.
// 补救：多加一个方程，说明 $a$ 和 $c$ 都不为 $0$。再算一次就得到 $\{1\}$。几何题里习惯不说的条件，对电脑必须说清楚。

+++

+++ What if the test fails? // 检查不成功，定理就是错的吗？

Not always. The test looks at complex points, but geometry is real. Example: the assumption $x^2+y^2=0$ gives $x=0$ over $\mathbb{R}$. Over $\mathbb{C}$ there is also $(1,i)$, so the test fails.
// 不一定。检查的是复数点，几何只关心实数点。实数上 $x^2+y^2=0$ 只有原点，复数上还有 $(1,i)$。所以：成功就是证明，不成功还不能下结论。

+++`},
  {name:'Practice 练习与口试', lvl:'use', min:5, html:T`
<div class="derive" data-d="p1"></div>

<div class="quiz" data-q="pr1"></div>

<div class="quiz" data-q="pr2"></div>

<div class="quiz" data-q="pr3"></div>

### Oral question // 口试问答

+++ How can a Gröbner basis prove a theorem in geometry? // Gröbner 基怎么证明几何定理？

Choose coordinates. Write the assumptions as $h_i=0$ and the conclusion as $g=0$. By the strong Nullstellensatz we test whether $g\in\sqrt{\langle h_1,\dots,h_s\rangle}$: add $1-tg$ and check whether the Gröbner basis is $\{1\}$. Degenerate cases must be excluded by extra equations.
// 取坐标，写条件和结论，用强零点定理检查，别忘了排除退化情况。

+++

<p><button class="btn main" id="addCards">加入复习并开始</button></p>`}],
  derive:{p1:{title:T`Angle in a semicircle: prove that it is $90^\circ$ // 证明半圆上的角是直角`, hints:[
      T`Take the circle $x^2+y^2=1$ with diameter from $A=(-1,0)$ to $B=(1,0)$, and $P=(x,y)$ on it. // 先取坐标。`,
      T`Assumption: $h=x^2+y^2-1$. Conclusion: $PA\perp PB$. Which polynomial is that? // 条件写好了，垂直怎么写？`,
      T`$g=(x+1)(x-1)+y\cdot y$. // 两个方向 $(x+1,y)$ 和 $(x-1,y)$ 的点积。`],
      done:T`$$g=x^2-1+y^2=h$$<p class="en">So $g\in\langle h\rangle$, and the angle at $P$ is a right angle.<span class="zhn">结论和条件是同一个多项式，一行就证完了。</span></p>`}},
  cards:[['pr-1',T`Which test proves a geometry theorem? // 用哪个检查证明几何定理？`,T`$1\in\langle h_1,\dots,h_s,\ 1-tg\rangle$. // “条件都对，结论却错”会推出 $1=0$。`],
    ['pr-2',T`The test fails. Is the theorem false? // 检查失败，定理就错了吗？`,T`Not always: degenerate cases or complex points may be the reason. // 可能是退化情况，也可能是复数点造成的。`]]};

Object.assign(window.QUIZ, {
  'op1':{type:'num', q:T`Maximize $xy$ with $x+y=6$. What is the maximum? // $x+y=6$ 时，$xy$ 最大是多少？`, ans:[9], why:T`$y=\lambda$ and $x=\lambda$ give $x=y=3$. // 两个相等时最大。`, hint:T`$\nabla(xy)=(y,x)$ and $\nabla(x+y)=(1,1)$.`},
  'op2':{type:'mc', q:T`From $2x=2\lambda x$ we conclude: // 由 $2x=2\lambda x$ 能得到什么？`, opts:[T`$\lambda=1$`,T`$x=0$`,T`$x=0$ or $\lambda=1$`], ans:2, why:T`$2x(1-\lambda)=0$ is a product. Dividing by $x$ would lose the solution $x=0$. // 写成乘积。直接约掉 $x$ 会丢解。`, hint:T`Bring everything to one side and factor. // 移项再提取公因式。`},
  'op3':{type:'mc', q:T`Elimination gives the candidate values $v=3,\ -2,\ 1+i$. The maximum exists. What is it? // 消元得到三个候选值，最大值存在，是哪个？`, opts:[T`$3$`,T`$1+i$`,T`cannot be decided // 没法判断`], ans:0, why:T`$1+i$ is not real, so it does not come from a real point. Of the real values, $3$ is the largest. // 复数值不是实数点给出的，去掉以后比较实数。`, hint:T`Can $f$ have the value $1+i$ at a real point? // 实数点上 $f$ 的值能是复数吗？`},
  'ki1':{type:'num', q:T`Rods of length $2$ and $1$, hand at $(3,0)$. How many positions of the joint? // 手在 $(3,0)$，关节有几种位置？`, ans:[1], why:T`The distance is $3=2+1$, so the arm is straight and the joint is at $(2,0)$. // 完全伸直，只有一种。`, hint:T`What is the largest distance the hand can reach? // 手最远能到多远？`},
  'ki2':{type:'mc', q:T`Which equation says that the second rod, from $(x,y)$ to $(z,w)$, has length $1$? // 哪个方程表示第二根杆长 $1$？`, opts:[T`$z^2+w^2=1$`,T`$(z-x)^2+(w-y)^2=1$`,T`$(z-x)+(w-y)=1$`], ans:1, why:T`Pythagoras with the differences of the coordinates. The first one measures from the origin. // 用坐标差做勾股定理。第一个量的是到原点的距离。`, hint:T`Length means distance between the two ends. // 长度是两端之间的距离。`},
  'ki3':{type:'mc', q:T`The target is out of reach. What is the reduced Gröbner basis? // 目标够不到时，约化 Gröbner 基是什么样？`, opts:[T`always $\{1\}$ // 一定是 $\{1\}$`,T`usually not $\{1\}$, because complex solutions exist // 通常不是 $\{1\}$，因为还有复数解`,T`empty // 空的`], ans:1, why:T`For $(4,0)$ there are two complex joints. $\{1\}$ would mean: no solution even over $\mathbb{C}$. An exception is the target $(0,0)$: subtracting the equations gives $4=1$. // 例如 $(4,0)$ 有两个复数解。例外：目标就是原点时，两式直接矛盾，基是 $\{1\}$。`, hint:T`What does $\{1\}$ mean in the weak Nullstellensatz? // 弱零点定理里 $\{1\}$ 说的是哪个域？`},
  'pr1':{type:'mc', q:T`$A=(0,0),\ B=(a,0),\ P=(x,y)$. How do you write $AP\perp AB$? // $AP$ 垂直于 $AB$ 怎么写？`, opts:[T`$ax=0$`,T`$ay=0$`,T`$x^2+y^2=a^2$`], ans:0, why:T`Dot product of $(x,y)$ and $(a,0)$. If $a\neq0$, it says $x=0$: $P$ is straight above $A$. // 点积。$a\neq0$ 时就是 $x=0$，正上方。$ay=0$ 表示平行。`, hint:T`Perpendicular: dot product $0$. // 垂直就是点积为 $0$。`},
  'pr2':{type:'mc', q:T`What does the extra equation $1-tg=0$ say? // 多加的方程 $1-tg=0$ 说的是什么？`, opts:[T`the conclusion is true // 结论成立`,T`the conclusion is false // 结论不成立`,T`the assumptions are true // 条件成立`], ans:1, why:T`It says $g\neq0$. If this leads to $1=0$, the conclusion must be true: a proof by contradiction. // 意思是 $g\neq0$。由此推出 $1=0$，就是反证法。`, hint:T`When does $g$ have an inverse $t$? // $g$ 什么时候有倒数？`},
  'pr3':{type:'mc', q:T`$h=x^2$ and $g=x$. Does $h=0$ imply $g=0$, and is $g\in\langle h\rangle$? // 条件能推出结论吗？$g$ 在理想里吗？`, opts:[T`yes, and yes // 能，在`,T`yes, but $g\notin\langle h\rangle$ // 能，但不在`,T`no // 不能`], ans:1, why:T`$x^2=0$ gives $x=0$. But $x$ is not a multiple of $x^2$. Only $g^2$ is in the ideal. That is why the radical is needed. // 所以要检查根理想，不能只看理想。`, hint:T`Think of $\langle x\rangle$ and $\langle x^2\rangle$. // 想想强零点定理的例子。`}
});
}

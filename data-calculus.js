/* 微积分（考纲一～六章）—— 内容按 2026 安徽省专升本《高等数学》考试大纲编写 */
(function () {
  var R = String.raw;
  window.AH = window.AH || { chapters: [] };

  window.AH.chapters.push({
    id: 'c1', part: 'calculus', no: '一', name: '函数、极限与连续',
    score: '约 22 分', freq: '极限计算每年必考',
    desc: '整张卷子的地基。选择填空考概念辨析（定义域、间断点类型、无穷小阶），解答题第一道几乎固定是极限计算。这一章拿满分，后面才稳。',
    syllabus: [
      '函数的概念、性质及其应用',
      '反函数、分段函数、复合函数与隐函数',
      '基本初等函数的性质与图形，初等函数的概念',
      '数列极限、函数极限的概念及性质，极限的四则运算法则',
      '无穷小量与无穷大量的概念，无穷小量的性质，无穷小量与无穷大量的关系，无穷小量的比较与等价替换',
      '极限存在准则，两个重要极限及其简单应用',
      '函数连续性的概念，函数的间断点及其类型',
      '初等函数的连续性及其应用',
      '闭区间上连续函数的性质'
    ],
    points: [
      {
        id: 'c1p1', title: '函数概念、性质与定义域', level: '掌握',
        body: R`<p><strong>函数</strong>由定义域和对应法则两件事确定，两者都相同才是同一个函数。考试里「求定义域」是送分题，规则只有四条，同时满足取交集：</p>
<ul><li>分母 $ \ne 0 $；</li><li>偶次根号下 $ \ge 0 $；</li><li>对数真数 $ > 0 $（底数 $>0$ 且 $\ne 1$）；</li><li>$\arcsin x$、$\arccos x$ 要求 $|x|\le 1$。</li></ul>
<p><strong>四大性质</strong>：奇偶性（$f(-x)=f(x)$ 偶，图象关于 $y$ 轴对称；$f(-x)=-f(x)$ 奇，关于原点对称，且奇函数若在 $0$ 有定义则 $f(0)=0$）、单调性、周期性、有界性。</p>
<p><strong>复合函数</strong> $f(g(x))$ 能复合的条件是 $g$ 的值域与 $f$ 的定义域有交集。分解复合函数是后面链式求导的前提，务必练熟「由外到内」剥层。</p>`,
        formulas: [
          { name: '常见定义域', tex: R`\ln u:\ u>0;\quad \sqrt{u}:\ u\ge 0;\quad \frac{1}{u}:\ u\ne 0` },
          { name: '奇偶性', tex: R`f(-x)=f(x)\ \text{偶};\qquad f(-x)=-f(x)\ \text{奇}` },
          { name: '反函数', tex: R`y=f(x)\ \Longleftrightarrow\ x=f^{-1}(y)` , note: '单调函数必有反函数；原函数与反函数图象关于 y=x 对称。' },
          { name: '基本初等函数', tex: R`\text{幂}\ x^{\alpha},\ \text{指}\ a^x,\ \text{对}\ \log_a x,\ \text{三角},\ \text{反三角}` }
        ],
        example: {
          q: R`求函数 $f(x)=\ln(2-x)+\sqrt{x+1}$ 的定义域。`,
          steps: [
            { why: '对数真数必须大于 0', tex: R`2-x>0\ \Longrightarrow\ x<2` },
            { why: '偶次根号下必须非负', tex: R`x+1\ge 0\ \Longrightarrow\ x\ge -1` },
            { why: '两个条件同时成立，取交集', tex: R`-1\le x<2` },
            { why: '写成区间形式', tex: R`D=[-1,\,2)`, final: true }
          ]
        },
        traps: [
          R`$\sqrt{x+1}$ 是 $\ge 0$（可以取等），$\ln(2-x)$ 是 $>0$（不能取等）。端点开闭写反直接扣分。`,
          R`$\ln x^2$ 与 $2\ln x$ 不是同一个函数：前者定义域 $x\ne 0$，后者 $x>0$。`,
          R`判断奇偶性前必须先看定义域是否关于原点对称，不对称直接非奇非偶。`
        ],
        tip: '定义域题把所有限制条件列成不等式组再取交集，不要凭感觉写。'
      },
      {
        id: 'c1p2', title: '极限的概念、性质与四则运算', level: '掌握',
        body: R`<p><strong>极限存在的充要条件</strong>：左极限与右极限都存在且相等。这是分段函数分界点、含 $|x|$、含 $e^{1/x}$ 题目的唯一判据。</p>
<p><strong>四则运算法则</strong>的前提是「参与运算的各极限都存在」，且做除法时分母极限不为 0。前提不满足时不能拆，必须先化简。</p>
<p><strong>两个基本结论</strong>：无穷小 × 有界量 = 无穷小（例如 $\lim_{x\to 0} x\sin\frac{1}{x}=0$）；有限个无穷小之和仍是无穷小。</p>`,
        formulas: [
          { name: '左右极限判据', tex: R`\lim_{x\to x_0}f(x)=A\ \Longleftrightarrow\ f(x_0^-)=f(x_0^+)=A` },
          { name: '四则运算', tex: R`\lim(u\pm v)=\lim u\pm\lim v,\quad \lim(uv)=\lim u\cdot\lim v` },
          { name: '商的法则', tex: R`\lim\frac{u}{v}=\frac{\lim u}{\lim v}\quad(\lim v\ne 0)` },
          { name: '无穷小×有界', tex: R`\lim_{x\to 0}x\sin\frac{1}{x}=0` , note: 'sin(1/x) 振荡无极限，但被无穷小 x 压住，整体趋于 0。' }
        ],
        example: {
          q: R`设 $f(x)=\begin{cases}x+1,&x<0\\ x^2,&x\ge 0\end{cases}$，讨论 $\lim_{x\to 0}f(x)$ 是否存在。`,
          steps: [
            { why: '分界点必须分别求左右极限', tex: R`f(0^-)=\lim_{x\to 0^-}(x+1)=1` },
            { why: '右极限用另一段表达式', tex: R`f(0^+)=\lim_{x\to 0^+}x^2=0` },
            { why: '左右极限不相等', tex: R`1\ne 0\ \Longrightarrow\ \lim_{x\to 0}f(x)\ \text{不存在}`, final: true }
          ]
        },
        traps: [
          R`$\lim(u+v)=\lim u+\lim v$ 只有在两者都存在时才成立。$\infty-\infty$ 不能拆成 $\infty-\infty$。`,
          R`$x\to 0$ 时 $\frac{1}{x}$ 不是无穷大：左极限 $-\infty$、右极限 $+\infty$，极限不存在。`,
          R`数列极限不能直接用洛必达（数列不可导），要先换成函数极限。`
        ],
        tip: '看到分段函数、绝对值、e 的 1/x 次方，第一反应就是「分左右」。'
      },
      {
        id: 'c1p3', title: '无穷小、无穷大与等价替换', level: '掌握',
        body: R`<p><strong>无穷小</strong>是极限为 0 的变量，不是「很小的数」；0 是唯一可以作为无穷小的常数。<strong>无穷大</strong>与无穷小互为倒数关系（在同一变化过程中，$f$ 为无穷大则 $1/f$ 为无穷小）。</p>
<p><strong>阶的比较</strong>：设 $\alpha,\beta$ 都是无穷小，看 $\lim\frac{\beta}{\alpha}$ —— 等于 0 则 $\beta$ 是 $\alpha$ 的高阶无穷小；等于 $\infty$ 则低阶；等于非零常数 $c$ 则同阶；特别地 $c=1$ 时<strong>等价</strong>，记 $\alpha\sim\beta$。</p>
<p><strong>等价替换定理</strong>：乘除因子可以整体替换，加减项里不能随便替换。这是本章最大的失分点。</p>`,
        formulas: [
          { name: '等价无穷小（一）', tex: R`\sin x\sim x,\quad \tan x\sim x,\quad \arcsin x\sim x,\quad \arctan x\sim x` },
          { name: '等价无穷小（二）', tex: R`1-\cos x\sim\frac{x^2}{2},\quad \ln(1+x)\sim x,\quad e^x-1\sim x` },
          { name: '等价无穷小（三）', tex: R`a^x-1\sim x\ln a,\quad (1+x)^{\alpha}-1\sim\alpha x,\quad \sqrt[n]{1+x}-1\sim\frac{x}{n}` },
          { name: '加减专用高阶等价', tex: R`x-\sin x\sim\frac{x^3}{6},\quad \tan x-x\sim\frac{x^3}{3},\quad \tan x-\sin x\sim\frac{x^3}{2}` , note: '这三条专门解决「加减后主部抵消」的题，背下来能省大量洛必达。' },
          { name: '阶的比较', tex: R`\lim\frac{\beta}{\alpha}=c\ne 0\ \Rightarrow\ \text{同阶};\quad c=1\ \Rightarrow\ \text{等价}` }
        ],
        example: {
          q: R`求 $\lim_{x\to 0}\frac{\tan x-\sin x}{x^3}$。`,
          steps: [
            { why: '错误做法警示：直接把 tan x、sin x 都换成 x，分子变成 0，这是错的', tex: R`\tan x-\sin x\ \ne\ x-x=0` },
            { why: '正确做法：先提公因式，把加减变成乘除', tex: R`\tan x-\sin x=\tan x(1-\cos x)` },
            { why: '现在是乘积形式，可以放心等价替换', tex: R`\tan x\sim x,\qquad 1-\cos x\sim\frac{x^2}{2}` },
            { why: '代入求值', tex: R`\lim_{x\to 0}\frac{x\cdot\frac{x^2}{2}}{x^3}=\frac{1}{2}`, final: true }
          ]
        },
        traps: [
          R`等价替换只用于乘除因子。$\lim_{x\to 0}\frac{x-\sin x}{x^3}$ 若把 $\sin x$ 换成 $x$ 得 0，正确答案是 $\frac{1}{6}$。`,
          R`$1-\cos x\sim\frac{x^2}{2}$ 而不是 $x^2$，系数 $\frac{1}{2}$ 千万别丢。`,
          R`无穷大不是「很大的数」，也不是极限存在；写 $\lim f=\infty$ 表示极限不存在的一种情形。`
        ],
        tip: '加减题先想办法因式分解或提公因式，转成乘除再替换；实在不行用泰勒或洛必达。'
      },
      {
        id: 'c1p4', title: '两个重要极限与极限存在准则', level: '掌握',
        body: R`<p><strong>第一个重要极限</strong> $\lim_{x\to 0}\frac{\sin x}{x}=1$，本质是「$\frac{\sin\text{某无穷小}}{\text{同一个无穷小}}\to 1$」，所以 $\frac{\sin 3x}{3x}\to 1$ 也成立。</p>
<p><strong>第二个重要极限</strong> $\lim_{x\to\infty}(1+\frac{1}{x})^x=e$，等价形式 $\lim_{x\to 0}(1+x)^{1/x}=e$。识别特征：<strong>$1^{\infty}$ 型</strong>，底数趋于 1、指数趋于无穷。</p>
<p><strong>两个准则</strong>：夹逼准则（$g\le f\le h$ 且 $g,h$ 极限同为 $A$，则 $f$ 极限也是 $A$，常用于 $n$ 项和的数列极限）；单调有界准则（单调递增有上界、或单调递减有下界的数列必收敛，常用于递推数列）。</p>`,
        formulas: [
          { name: '第一重要极限', tex: R`\lim_{x\to 0}\frac{\sin x}{x}=1` },
          { name: '第二重要极限', tex: R`\lim_{x\to\infty}\left(1+\frac{1}{x}\right)^{x}=e,\qquad \lim_{x\to 0}(1+x)^{\frac{1}{x}}=e` },
          { name: '1 的无穷次方通法', tex: R`\lim u^{v}=e^{\lim v(u-1)}\quad(u\to 1,\ v\to\infty)` , note: '这是第二重要极限的推广，考场上最快的一条公式。' },
          { name: '夹逼准则', tex: R`g(x)\le f(x)\le h(x),\ \lim g=\lim h=A\ \Rightarrow\ \lim f=A` },
          { name: '单调有界准则', tex: R`\text{单调递增}+\text{有上界}\ \Rightarrow\ \text{数列收敛}` }
        ],
        example: {
          q: R`求 $\lim_{x\to\infty}\left(1+\frac{2}{x}\right)^{x}$。`,
          steps: [
            { why: '识别类型：底数趋于 1，指数趋于无穷，是 1 的无穷次方型', tex: R`u=1+\frac{2}{x}\to 1,\qquad v=x\to\infty` },
            { why: '凑第二重要极限的标准形式，令 t 等于 x 除以 2', tex: R`\left(1+\frac{2}{x}\right)^{x}=\left[\left(1+\frac{1}{t}\right)^{t}\right]^{2}` },
            { why: '方括号内趋于 e', tex: R`\lim_{t\to\infty}\left(1+\frac{1}{t}\right)^{t}=e` },
            { why: '整体取平方', tex: R`\text{原式}=e^{2}`, final: true }
          ]
        },
        traps: [
          R`$\lim_{x\to\infty}\frac{\sin x}{x}=0$（有界量除以无穷大），不是 1。第一重要极限要求 $x\to 0$。`,
          R`$\lim_{x\to 0}(1+2x)^{1/x}=e^{2}$，指数上的系数要乘进去，别写成 $e$。`,
          R`用单调有界准则时，「有界」和「单调」两步都要证，只证一步不给分。`
        ],
        tip: '看到 1 的无穷次方，直接用 e 的「指数乘(底数减1)」极限，一步出答案。'
      },
      {
        id: 'c1p5', title: '连续、间断点及其类型', level: '掌握',
        body: R`<p><strong>连续的定义</strong>：$\lim_{x\to x_0}f(x)=f(x_0)$。拆开就是三件事：$f$ 在 $x_0$ 有定义、极限存在、两者相等。缺任何一条就是间断。</p>
<p><strong>间断点分类</strong>（按左右极限是否存在划分）：</p>
<ul><li><strong>第一类</strong>：左右极限都存在。相等但不等于函数值（或函数无定义）→ <strong>可去间断点</strong>；不相等 → <strong>跳跃间断点</strong>。</li>
<li><strong>第二类</strong>：左右极限至少一个不存在。趋于无穷 → <strong>无穷间断点</strong>；来回振荡 → <strong>振荡间断点</strong>。</li></ul>
<p><strong>初等函数在其定义区间内处处连续</strong>，所以求初等函数的极限可以直接代入。分段函数的分界点必须单独讨论。</p>`,
        formulas: [
          { name: '连续定义', tex: R`\lim_{x\to x_0}f(x)=f(x_0)` },
          { name: '可去间断点', tex: R`f(x_0^-)=f(x_0^+)\ne f(x_0)\ \text{或}\ f(x_0)\ \text{无定义}` },
          { name: '跳跃间断点', tex: R`f(x_0^-)\ne f(x_0^+)\quad\text{（两者都存在）}` },
          { name: '无穷间断点', tex: R`\lim_{x\to x_0}f(x)=\infty` , note: '典型例子：1/x 在 x=0，tan x 在 x=π/2。' },
          { name: '振荡间断点', tex: R`f(x)=\sin\frac{1}{x}\ \text{在}\ x=0` }
        ],
        example: {
          q: R`判断 $f(x)=\frac{x^2-1}{x-1}$ 在 $x=1$ 处的间断点类型。`,
          steps: [
            { why: 'x=1 时分母为 0，函数无定义，是间断点', tex: R`f(1)\ \text{无定义}` },
            { why: '因式分解后约分，求极限', tex: R`\lim_{x\to 1}\frac{(x-1)(x+1)}{x-1}=\lim_{x\to 1}(x+1)=2` },
            { why: '左右极限都存在且相等（等于 2），属于第一类', tex: R`f(1^-)=f(1^+)=2` },
            { why: '极限存在但函数无定义，是可去间断点', tex: R`\text{可去间断点（补充定义 }f(1)=2\text{ 即连续）}`, final: true }
          ]
        },
        traps: [
          R`可去间断点的前提是左右极限相等；只要不等就是跳跃，别混。`,
          R`$\frac{1}{x}$ 在 $x=0$ 是无穷间断点（第二类），不是跳跃。`,
          R`分段函数在分界点连续，要求「左极限 = 右极限 = 函数值」三者相等，只算两个不够。`
        ],
        tip: '判断间断点三步走：找无定义点 → 求左右极限 → 按「是否存在、是否相等」对号入座。'
      },
      {
        id: 'c1p6', title: '闭区间上连续函数的性质', level: '理解',
        body: R`<p>四个定理，是证明题「存在某个 $\xi$ 使…」的主要工具：</p>
<ul><li><strong>最值定理</strong>：闭区间上的连续函数一定取得最大值和最小值。</li>
<li><strong>有界性定理</strong>：闭区间上的连续函数一定有界。</li>
<li><strong>介值定理</strong>：连续函数能取到最大值与最小值之间的一切值。</li>
<li><strong>零点定理</strong>：若 $f(a)f(b)<0$，则 $(a,b)$ 内至少存在一点 $\xi$ 使 $f(\xi)=0$。</li></ul>
<p>注意前提都是<strong>闭区间 + 连续</strong>，开区间或不连续时结论可能不成立。零点定理是证明方程有根的标准套路。</p>`,
        formulas: [
          { name: '零点定理', tex: R`f\in C[a,b],\ f(a)f(b)<0\ \Rightarrow\ \exists\,\xi\in(a,b),\ f(\xi)=0` },
          { name: '介值定理', tex: R`f\in C[a,b],\ m\le\mu\le M\ \Rightarrow\ \exists\,\xi,\ f(\xi)=\mu` },
          { name: '最值定理', tex: R`f\in C[a,b]\ \Rightarrow\ \exists\,x_1,x_2,\ f(x_1)=m,\ f(x_2)=M` }
        ],
        example: {
          q: R`证明方程 $x^3-x-1=0$ 在区间 $(1,2)$ 内至少有一个实根。`,
          steps: [
            { why: '构造函数并说明连续性（多项式处处连续）', tex: R`f(x)=x^3-x-1\ \text{在}\ [1,2]\ \text{上连续}` },
            { why: '计算左端点函数值', tex: R`f(1)=1-1-1=-1<0` },
            { why: '计算右端点函数值', tex: R`f(2)=8-2-1=5>0` },
            { why: '两端异号，由零点定理得结论', tex: R`f(1)f(2)<0\ \Rightarrow\ \exists\,\xi\in(1,2),\ f(\xi)=0`, final: true }
          ]
        },
        traps: [
          R`零点定理只保证「至少一个」根，不能断言「恰好一个」；要证唯一性还需单调性。`,
          R`开区间上连续不一定有最值，例如 $f(x)=x$ 在 $(0,1)$。`,
          R`写证明必须先交代「f 在 [a,b] 上连续」，漏掉条件会扣步骤分。`
        ],
        tip: '证方程有根 = 移项构造 f(x) + 找两个异号点 + 引用零点定理，三步固定模板。'
      }
    ],
    drill: [
      { id: 'c1q1', type: 'choice', point: 'c1p1',
        q: R`函数 $f(x)=\ln(2-x)+\sqrt{x+1}$ 的定义域是（　）`,
        opts: [R`$[-1,2)$`, R`$(-1,2]$`, R`$[-1,2]$`, R`$(-\infty,2)$`], ans: 0,
        sol: R`对数要求 $2-x>0$ 即 $x<2$；根式要求 $x+1\ge 0$ 即 $x\ge -1$。取交集得 $[-1,2)$。注意 $-1$ 处根式为 0 可以取，$2$ 处对数无定义不能取。` },
      { id: 'c1q2', type: 'fill', point: 'c1p2',
        q: R`$\lim_{x\to 2}\frac{x^2-4}{x-2}=$ ______。`,
        ans: '4', accept: ['4'],
        sol: R`$\frac{0}{0}$ 型，先因式分解约分：$\frac{(x-2)(x+2)}{x-2}=x+2$，代入 $x=2$ 得 4。` },
      { id: 'c1q3', type: 'choice', point: 'c1p3',
        q: R`当 $x\to 0$ 时，$1-\cos x$ 是 $x^2$ 的（　）`,
        opts: [R`等价无穷小`, R`同阶但不等价无穷小`, R`高阶无穷小`, R`低阶无穷小`], ans: 1,
        sol: R`$\lim_{x\to 0}\frac{1-\cos x}{x^2}=\frac{1}{2}$，是非零常数且不等于 1，所以同阶但不等价。` },
      { id: 'c1q4', type: 'fill', point: 'c1p3',
        q: R`$\lim_{x\to 0}\frac{\sin 3x}{\tan 5x}=$ ______。`,
        ans: '3/5', accept: ['3/5', '0.6', '\\frac{3}{5}'],
        sol: R`$x\to 0$ 时 $\sin 3x\sim 3x$，$\tan 5x\sim 5x$，都是乘除因子可以替换，原式 $=\frac{3x}{5x}=\frac{3}{5}$。` },
      { id: 'c1q5', type: 'choice', point: 'c1p4',
        q: R`$\lim_{x\to\infty}\left(1+\frac{2}{x}\right)^{x}=$（　）`,
        opts: [R`$e$`, R`$e^2$`, R`$2e$`, R`$1$`], ans: 1,
        sol: R`$1^{\infty}$ 型。用公式 $e^{\lim v(u-1)}=e^{\lim x\cdot\frac{2}{x}}=e^2$。` },
      { id: 'c1q6', type: 'fill', point: 'c1p4',
        q: R`$\lim_{x\to 0}(1-3x)^{\frac{1}{x}}=$ ______。`,
        ans: 'e^(-3)', accept: ['e^(-3)', 'e^-3', 'e^{-3}', '1/e^3', 'e^(-3)'],
        sol: R`$1^{\infty}$ 型，$e^{\lim\frac{1}{x}\cdot(-3x)}=e^{-3}$。` },
      { id: 'c1q7', type: 'choice', point: 'c1p5',
        q: R`$x=1$ 是函数 $f(x)=\frac{x^2-1}{x-1}$ 的（　）`,
        opts: [R`连续点`, R`可去间断点`, R`跳跃间断点`, R`无穷间断点`], ans: 1,
        sol: R`$f(1)$ 无定义，但 $\lim_{x\to 1}f(x)=\lim_{x\to 1}(x+1)=2$ 存在，左右极限相等，故为可去间断点。` },
      { id: 'c1q8', type: 'fill', point: 'c1p3',
        q: R`$\lim_{x\to 0}\frac{\tan x-\sin x}{x^3}=$ ______。`,
        ans: '1/2', accept: ['1/2', '0.5', '\\frac{1}{2}'],
        sol: R`提公因式：$\tan x-\sin x=\tan x(1-\cos x)\sim x\cdot\frac{x^2}{2}=\frac{x^3}{2}$，故极限为 $\frac{1}{2}$。直接把两项都换成 $x$ 是典型错误。` },
      { id: 'c1q9', type: 'choice', point: 'c1p6',
        q: R`方程 $x^3-x-1=0$ 在下列哪个区间内至少有一个实根（　）`,
        opts: [R`$(-1,0)$`, R`$(0,1)$`, R`$(1,2)$`, R`$(2,3)$`], ans: 2,
        sol: R`$f(1)=-1<0$，$f(2)=5>0$，异号，由零点定理知 $(1,2)$ 内至少有一根。其余区间端点同号，无法用零点定理判定。` }
    ]
  });

  window.AH.chapters.push({
    id: 'c2', part: 'calculus', no: '二', name: '导数与微分',
    score: '约 14 分', freq: '求导是所有计算题的基本功',
    desc: '导数定义、复合求导、隐函数求导、分段点可导性是小题高频；求导能力直接决定后面积分、微分方程、多元微分能不能做对。',
    syllabus: [
      '导数的概念及其几何意义，左导数与右导数的定义，函数的可导性与连续性的关系',
      '曲线上一点处的切线方程与法线方程',
      '导数的基本公式，函数的四则运算的求导法则，复合函数的求导法则，分段函数和隐函数的导数',
      '高阶导数的概念，简单函数的高阶导数',
      '微分的概念，可微与可导的关系，基本初等函数的微分公式，函数的四则运算的微分法则，复合函数的微分法则'
    ],
    points: [
      {
        id: 'c2p1', title: '导数定义、几何意义与可导性', level: '掌握',
        body: R`<p><strong>导数定义</strong>是一个极限：$f'(x_0)=\lim_{h\to 0}\frac{f(x_0+h)-f(x_0)}{h}$。凡是「已知 $f'(a)$ 存在，求某个极限」的题，都要凑成这个定义形式，<strong>不能用洛必达</strong>（题目没给邻域可导的条件）。</p>
<p><strong>几何意义</strong>：$f'(x_0)$ 是曲线在点 $(x_0,f(x_0))$ 处切线的斜率。切线 $y-y_0=f'(x_0)(x-x_0)$；法线斜率为 $-\frac{1}{f'(x_0)}$（$f'(x_0)\ne 0$ 时）。</p>
<p><strong>可导与连续</strong>：可导 $\Rightarrow$ 连续；连续 $\nRightarrow$ 可导（反例 $y=|x|$ 在 $x=0$）。<strong>可导的充要条件</strong>是左导数与右导数都存在且相等。</p>`,
        formulas: [
          { name: '导数定义', tex: R`f'(x_0)=\lim_{h\to 0}\frac{f(x_0+h)-f(x_0)}{h}` },
          { name: '等价形式', tex: R`f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}` },
          { name: '切线方程', tex: R`y-y_0=f'(x_0)(x-x_0)` },
          { name: '法线方程', tex: R`y-y_0=-\frac{1}{f'(x_0)}(x-x_0)` },
          { name: '可导充要条件', tex: R`f'_-(x_0)=f'_+(x_0)` },
          { name: '关系链', tex: R`\text{可导}\ \Rightarrow\ \text{连续};\qquad \text{连续}\ \nRightarrow\ \text{可导}` }
        ],
        example: {
          q: R`设 $f'(1)=2$，求 $\lim_{h\to 0}\frac{f(1+2h)-f(1)}{h}$。`,
          steps: [
            { why: '题目只给了 f 在 x=1 可导，必须用定义，不能洛必达', tex: R`f'(1)=\lim_{t\to 0}\frac{f(1+t)-f(1)}{t}=2` },
            { why: '把分子凑成定义形式，配一个 2h', tex: R`\frac{f(1+2h)-f(1)}{h}=2\cdot\frac{f(1+2h)-f(1)}{2h}` },
            { why: '令 t=2h，当 h→0 时 t→0', tex: R`\lim_{h\to 0}\frac{f(1+2h)-f(1)}{2h}=f'(1)=2` },
            { why: '乘回系数 2', tex: R`\text{原式}=2\times 2=4`, final: true }
          ]
        },
        traps: [
          R`$y=|x|$ 在 $x=0$ 连续但不可导（左导数 $-1$、右导数 $1$）。`,
          R`$f'(x_0)$ 存在，不代表 $f'$ 在 $x_0$ 连续，也不代表邻域内可导。`,
          R`分段函数分界点求导必须用左右导数定义，不能对两段分别求导后代入。`
        ],
        tip: '看到「f′(a) 存在」+ 求极限，一律凑导数定义；看到分段点，一律左右导数。'
      },
      {
        id: 'c2p2', title: '求导基本公式与四则运算', level: '掌握',
        body: R`<p>16 个基本公式必须默写到不出错。四则运算里最容易错的是<strong>商的求导</strong>：分子是「上导下不导 减 上不导下导」，分母是<strong>下方的平方</strong>。</p>
<p>乘积法则 $(uv)'=u'v+uv'$，三项时 $(uvw)'=u'vw+uv'w+uvw'$。常数因子可以提到导数号外面。</p>`,
        formulas: [
          { name: '幂函数', tex: R`(x^{\alpha})'=\alpha x^{\alpha-1}` },
          { name: '指数函数', tex: R`(a^x)'=a^x\ln a,\qquad (e^x)'=e^x` },
          { name: '对数函数', tex: R`(\log_a x)'=\frac{1}{x\ln a},\qquad (\ln x)'=\frac{1}{x}` },
          { name: '正弦余弦', tex: R`(\sin x)'=\cos x,\qquad (\cos x)'=-\sin x` },
          { name: '正切余切', tex: R`(\tan x)'=\sec^2 x,\qquad (\cot x)'=-\csc^2 x` },
          { name: '正割余割', tex: R`(\sec x)'=\sec x\tan x,\qquad (\csc x)'=-\csc x\cot x` },
          { name: '反正弦反余弦', tex: R`(\arcsin x)'=\frac{1}{\sqrt{1-x^2}},\qquad (\arccos x)'=-\frac{1}{\sqrt{1-x^2}}` },
          { name: '反正切反余切', tex: R`(\arctan x)'=\frac{1}{1+x^2},\qquad (\operatorname{arccot} x)'=-\frac{1}{1+x^2}` },
          { name: '乘积法则', tex: R`(uv)'=u'v+uv'` },
          { name: '商法则', tex: R`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}` , note: '顺序不能反，分母是 v 的平方不是 v′ 的平方。' }
        ],
        example: {
          q: R`求 $y=\frac{x^2}{1+x}$ 的导数。`,
          steps: [
            { why: '用商法则，设 u=x²，v=1+x', tex: R`u'=2x,\qquad v'=1` },
            { why: '代入商法则公式', tex: R`y'=\frac{2x(1+x)-x^2\cdot 1}{(1+x)^2}` },
            { why: '展开分子并合并', tex: R`2x+2x^2-x^2=x^2+2x` },
            { why: '整理结果', tex: R`y'=\frac{x^2+2x}{(1+x)^2}`, final: true }
          ]
        },
        traps: [
          R`商法则分子顺序写反：是 $u'v-uv'$，不是 $uv'-u'v$。`,
          R`$(\cos x)'=-\sin x$ 的负号、$(\arccos x)'$ 与 $(\operatorname{arccot} x)'$ 的负号最容易丢。`,
          R`$(a^x)'=a^x\ln a$，别写成 $xa^{x-1}$（那是幂函数的公式）。`
        ],
        tip: '幂函数看「指数是常数」，指数函数看「底数是常数」，两者公式完全不同，先分清再套。'
      },
      {
        id: 'c2p3', title: '复合函数求导（链式法则）', level: '掌握',
        body: R`<p><strong>链式法则</strong>：$y=f(u)$、$u=g(x)$，则 $\frac{dy}{dx}=f'(u)\cdot g'(x)$。多层复合就一层一层往外乘，<strong>每层都要导，一个都不能漏</strong>。</p>
<p>操作口诀：<strong>由外到内，逐层求导，相乘连接</strong>。例如 $y=\sin^3(2x+1)$ 有三层：立方 → 正弦 → 线性。</p>
<p><strong>对数求导法</strong>适用于幂指函数 $u(x)^{v(x)}$ 和多因子乘积商：两边取 $\ln$ 再求导，最后乘回 $y$。</p>`,
        formulas: [
          { name: '链式法则', tex: R`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}` },
          { name: '三层复合', tex: R`\{f[g(h(x))]\}'=f'[g(h(x))]\cdot g'[h(x)]\cdot h'(x)` },
          { name: '幂指函数', tex: R`u^{v}=e^{v\ln u}\ \Rightarrow\ (u^v)'=u^v\left(v'\ln u+\frac{vu'}{u}\right)` },
          { name: '对数求导法', tex: R`\ln y=\ln f(x)\ \Rightarrow\ \frac{y'}{y}=[\ln f(x)]'` },
          { name: '常用复合', tex: R`(e^{kx})'=ke^{kx},\quad (\ln kx)'=\frac{1}{x},\quad (\sin kx)'=k\cos kx` }
        ],
        example: {
          q: R`求 $y=e^{\sin 2x}$ 的导数。`,
          steps: [
            { why: '分解三层：外层指数、中层正弦、内层 2x', tex: R`y=e^{u},\quad u=\sin v,\quad v=2x` },
            { why: '逐层求导', tex: R`\frac{dy}{du}=e^{u},\quad \frac{du}{dv}=\cos v,\quad \frac{dv}{dx}=2` },
            { why: '链式相乘', tex: R`y'=e^{u}\cdot\cos v\cdot 2` },
            { why: '回代成 x', tex: R`y'=2\cos 2x\cdot e^{\sin 2x}`, final: true }
          ]
        },
        traps: [
          R`漏掉最内层的导数：$(\sin 2x)'=2\cos 2x$，不是 $\cos 2x$。`,
          R`$(\ln 2x)'=\frac{1}{x}$ 而不是 $\frac{1}{2x}$：$\frac{1}{2x}\cdot 2=\frac{1}{x}$。`,
          R`幂指函数 $x^x$ 既不能当幂函数也不能当指数函数，必须取对数或写成 $e^{x\ln x}$。`
        ],
        tip: '求完导数检查「层数对不对」：原函数有几层复合，结果里就应该有几个因子相乘。'
      },
      {
        id: 'c2p4', title: '隐函数、参数方程与分段函数求导', level: '掌握',
        body: R`<p><strong>隐函数</strong>：方程 $F(x,y)=0$ 两边对 $x$ 求导，把 $y$ 看成 $y(x)$，凡是对 $y$ 的表达式求导都要乘 $y'$，最后解出 $y'$。</p>
<p><strong>参数方程</strong> $x=x(t),y=y(t)$：一阶导 $\frac{dy}{dx}=\frac{y'(t)}{x'(t)}$。<strong>二阶导是重灾区</strong>：$\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{x'(t)}$，必须再除一次 $x'(t)$。</p>
<p><strong>分段函数</strong>：非分界点直接求导；分界点先验连续，再用左右导数定义判断是否可导。</p>`,
        formulas: [
          { name: '隐函数求导', tex: R`F(x,y)=0\ \xrightarrow{\ \text{两边对}x\text{求导}\ }\ \text{解出}\ y'` },
          { name: '参数方程一阶', tex: R`\frac{dy}{dx}=\frac{y'(t)}{x'(t)}` },
          { name: '参数方程二阶', tex: R`\frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{x'(t)}` , note: '分子是对 t 求导，不是对 x；分母再除一次 x′(t)。' },
          { name: '反函数求导', tex: R`\frac{dy}{dx}=\frac{1}{\dfrac{dx}{dy}}` },
          { name: '左导数', tex: R`f'_-(x_0)=\lim_{h\to 0^-}\frac{f(x_0+h)-f(x_0)}{h}` }
        ],
        example: {
          q: R`设 $x^2+y^2=25$，求曲线在点 $(3,4)$ 处的切线斜率。`,
          steps: [
            { why: '方程两边对 x 求导，y 看作 x 的函数', tex: R`2x+2y\cdot y'=0` },
            { why: '解出 y′', tex: R`y'=-\frac{x}{y}` },
            { why: '代入点 (3,4)', tex: R`y'\big|_{(3,4)}=-\frac{3}{4}` },
            { why: '切线斜率即为该导数值', tex: R`k=-\frac{3}{4}`, final: true }
          ]
        },
        traps: [
          R`参数方程二阶导忘了再除 $x'(t)$，这是最常见的计算错误。`,
          R`隐函数求导时漏乘 $y'$，例如 $(y^2)'=2yy'$ 而不是 $2y$。`,
          R`分段点不连续就直接不可导，不用再算左右导数。`
        ],
        tip: '隐函数求导「见 y 就乘 y′」；参数方程二阶导「对 t 求导再除 x′(t)」。'
      },
      {
        id: 'c2p5', title: '高阶导数与微分', level: '掌握',
        body: R`<p><strong>高阶导数</strong>就是导数的导数。求 $n$ 阶导数通常先算前 3～4 阶找规律，再归纳。几个常见结论要背。</p>
<p><strong>莱布尼茨公式</strong>用于两个函数乘积的 $n$ 阶导数，形式与二项式定理完全一致。</p>
<p><strong>微分</strong>：$dy=f'(x)dx$。一元函数中<strong>可微与可导完全等价</strong>。微分用于近似计算：$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。</p>`,
        formulas: [
          { name: '指数函数 n 阶', tex: R`(e^{ax})^{(n)}=a^n e^{ax}` },
          { name: '正弦 n 阶', tex: R`(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}{2}\right)` },
          { name: '对数 n 阶', tex: R`[\ln(1+x)]^{(n)}=\frac{(-1)^{n-1}(n-1)!}{(1+x)^n}` },
          { name: '幂函数倒数 n 阶', tex: R`\left(\frac{1}{1-x}\right)^{(n)}=\frac{n!}{(1-x)^{n+1}}` },
          { name: '莱布尼茨公式', tex: R`(uv)^{(n)}=\sum_{k=0}^{n}C_n^k\,u^{(k)}v^{(n-k)}` },
          { name: '微分', tex: R`dy=f'(x)\,dx` },
          { name: '近似计算', tex: R`f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x` }
        ],
        example: {
          q: R`设 $y=x e^x$，求 $y''$ 及 $y''(0)$。`,
          steps: [
            { why: '一阶导用乘积法则', tex: R`y'=1\cdot e^x+x\cdot e^x=(x+1)e^x` },
            { why: '二阶导再用一次乘积法则', tex: R`y''=1\cdot e^x+(x+1)e^x=(x+2)e^x` },
            { why: '代入 x=0', tex: R`y''(0)=(0+2)e^0=2` },
            { why: '顺带归纳出 n 阶公式', tex: R`y^{(n)}=(x+n)e^x`, final: true }
          ]
        },
        traps: [
          R`$(uv)''\ne u''v''$，必须用莱布尼茨或逐次求导。`,
          R`微分 $dy$ 与导数 $f'(x)$ 差一个 $dx$，填空题问「微分」时别只写导数。`,
          R`$[\ln(1+x)]^{(n)}$ 的符号是 $(-1)^{n-1}$，不是 $(-1)^n$。`
        ],
        tip: '求 n 阶导先算到 3 阶找规律；乘积形式优先想莱布尼茨。'
      }
    ],
    drill: [
      { id: 'c2q1', type: 'fill', point: 'c2p1',
        q: R`曲线 $y=x^3$ 在点 $x=1$ 处的切线斜率为 ______。`,
        ans: '3', accept: ['3'],
        sol: R`$y'=3x^2$，代入 $x=1$ 得 $3$。` },
      { id: 'c2q2', type: 'choice', point: 'c2p1',
        q: R`函数 $f(x)=|x|$ 在 $x=0$ 处（　）`,
        opts: [R`不连续`, R`连续但不可导`, R`可导但不连续`, R`既连续又可导`], ans: 1,
        sol: R`$\lim_{x\to 0}|x|=0=f(0)$，连续。左导数 $=-1$，右导数 $=1$，不相等，故不可导。` },
      { id: 'c2q3', type: 'fill', point: 'c2p3',
        q: R`设 $y=\ln(2x+1)$，则 $y'(0)=$ ______。`,
        ans: '2', accept: ['2'],
        sol: R`$y'=\frac{2}{2x+1}$，代入 $x=0$ 得 $2$。注意内层导数 2 不能漏。` },
      { id: 'c2q4', type: 'choice', point: 'c2p3',
        q: R`设 $y=e^{\sin x}$，则 $y'=$（　）`,
        opts: [R`$e^{\sin x}$`, R`$e^{\cos x}$`, R`$e^{\sin x}\cos x$`, R`$\cos x\cdot e^{x}$`], ans: 2,
        sol: R`链式法则：外层 $e^u$ 导数仍是 $e^u$，内层 $\sin x$ 导数是 $\cos x$，相乘得 $e^{\sin x}\cos x$。` },
      { id: 'c2q5', type: 'fill', point: 'c2p5',
        q: R`设 $y=x^2 e^x$，则 $y''=$ ______（用含 $x$ 的式子表示）。`,
        ans: '(x^2+4x+2)e^x', accept: ['(x^2+4x+2)e^x', '(x²+4x+2)e^x', 'e^x(x^2+4x+2)', '(x^2+4x+2)e^x'],
        sol: R`$y'=(2x+x^2)e^x$；再求导 $y''=(2+2x)e^x+(2x+x^2)e^x=(x^2+4x+2)e^x$。` },
      { id: 'c2q6', type: 'fill', point: 'c2p4',
        q: R`由方程 $x^2+y^2=25$ 确定的隐函数在点 $(3,4)$ 处的导数 $\frac{dy}{dx}=$ ______。`,
        ans: '-3/4', accept: ['-3/4', '-0.75', '-\\frac{3}{4}'],
        sol: R`两边对 $x$ 求导：$2x+2yy'=0$，得 $y'=-\frac{x}{y}$，代入 $(3,4)$ 得 $-\frac{3}{4}$。` },
      { id: 'c2q7', type: 'choice', point: 'c2p5',
        q: R`设 $y=\arctan x$，则微分 $dy=$（　）`,
        opts: [R`$\frac{1}{1+x^2}$`, R`$\frac{dx}{1+x^2}$`, R`$\frac{1}{\sqrt{1-x^2}}dx$`, R`$\frac{x}{1+x^2}dx$`], ans: 1,
        sol: R`$y'=\frac{1}{1+x^2}$，微分 $dy=y'dx=\frac{dx}{1+x^2}$。选项 A 是导数不是微分，少了 $dx$。` },
      { id: 'c2q8', type: 'fill', point: 'c2p5',
        q: R`设 $f(x)=x e^x$，则 $f''(0)=$ ______。`,
        ans: '2', accept: ['2'],
        sol: R`$f'=(x+1)e^x$，$f''=(x+2)e^x$，代入 $x=0$ 得 $2$。` },
      { id: 'c2q9', type: 'fill', point: 'c2p4',
        q: R`参数方程 $x=t^2,\ y=t^3$ 在 $t=1$ 处的 $\frac{dy}{dx}=$ ______。`,
        ans: '3/2', accept: ['3/2', '1.5', '\\frac{3}{2}'],
        sol: R`$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}=\frac{3t^2}{2t}=\frac{3t}{2}$，代入 $t=1$ 得 $\frac{3}{2}$。` }
    ]
  });

  window.AH.chapters.push({
    id: 'c3', part: 'calculus', no: '三', name: '导数的应用',
    score: '约 14 分', freq: '证明题与洛必达集中在此',
    desc: '中值定理证明题、洛必达求极限、单调极值凹凸拐点。解答题里的证明题基本出自这一章，写清定理条件是拿步骤分的关键。',
    syllabus: [
      '罗尔（Rolle）中值定理、拉格朗日（Lagrange）中值定理及其应用',
      '洛必达（L’Hospital）法则及其在未定式极限计算中的应用',
      '函数的单调性的判定',
      '函数的极值和最值及其求法',
      '曲线的凹凸性与拐点的概念及判定'
    ],
    points: [
      {
        id: 'c3p1', title: '罗尔定理与拉格朗日中值定理', level: '掌握',
        body: R`<p><strong>罗尔定理</strong>三个条件：$[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$；结论：存在 $\xi\in(a,b)$ 使 $f'(\xi)=0$。</p>
<p><strong>拉格朗日中值定理</strong>去掉端点相等的条件，结论变为 $f(b)-f(a)=f'(\xi)(b-a)$。它是罗尔的推广，罗尔是它的特例。</p>
<p><strong>证明题怎么选定理</strong>：结论是 $f'(\xi)=0$ → 罗尔（需要构造辅助函数使两端值相等）；结论含 $f(b)-f(a)$ 或 $b-a$ → 拉格朗日。</p>
<p><strong>辅助函数构造</strong>是难点，记住几个常见凑法：证 $f'(\xi)+f(\xi)=0$ 用 $(e^x f(x))'$；证 $\xi f'(\xi)+f(\xi)=0$ 用 $(xf(x))'$。</p>`,
        formulas: [
          { name: '罗尔定理', tex: R`f\in C[a,b],\ f\ \text{在}(a,b)\text{可导},\ f(a)=f(b)\ \Rightarrow\ \exists\xi,\ f'(\xi)=0` },
          { name: '拉格朗日', tex: R`f(b)-f(a)=f'(\xi)(b-a),\quad \xi\in(a,b)` },
          { name: '等价形式', tex: R`f'(\xi)=\frac{f(b)-f(a)}{b-a}` },
          { name: '辅助函数 1', tex: R`f'(\xi)+f(\xi)=0\ \Longleftrightarrow\ [e^x f(x)]'_{x=\xi}=0` },
          { name: '辅助函数 2', tex: R`\xi f'(\xi)+f(\xi)=0\ \Longleftrightarrow\ [x f(x)]'_{x=\xi}=0` },
          { name: '辅助函数 3', tex: R`f'(\xi)-\lambda f(\xi)=0\ \Longleftrightarrow\ [e^{-\lambda x}f(x)]'_{x=\xi}=0` }
        ],
        example: {
          q: R`验证 $f(x)=x^2$ 在 $[1,3]$ 上满足拉格朗日中值定理，并求出 $\xi$。`,
          steps: [
            { why: '多项式在闭区间连续、开区间可导，条件满足', tex: R`f\in C[1,3],\ \text{在}(1,3)\text{内可导}` },
            { why: '计算两端函数值之差与区间长度之比', tex: R`\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4` },
            { why: '令导数等于该值', tex: R`f'(\xi)=2\xi=4` },
            { why: '解出 ξ 并检查是否在开区间内', tex: R`\xi=2\in(1,3)`, final: true }
          ]
        },
        traps: [
          R`三个条件缺一不可，写证明时必须先逐条交代，否则扣步骤分。`,
          R`$\xi$ 是「存在」的某个点，不是任意点，也不能当已知量继续运算。`,
          R`罗尔定理要求 $f(a)=f(b)$，不满足时不能直接用，要构造辅助函数。`
        ],
        tip: '证明题模板：交代条件 → 引用定理 → 写出结论式 → 化简到目标。四步都写全。'
      },
      {
        id: 'c3p2', title: '洛必达法则', level: '掌握',
        body: R`<p><strong>适用类型</strong>：只有 $\frac{0}{0}$ 与 $\frac{\infty}{\infty}$ 两种基本未定式可以直接用。其余五种要先转化：</p>
<ul><li>$0\cdot\infty$：把一个因子翻到分母，化成 $\frac{0}{0}$ 或 $\frac{\infty}{\infty}$；</li>
<li>$\infty-\infty$：通分或提公因式；</li>
<li>$1^{\infty}$、$0^0$、$\infty^0$：取对数，先求 $v\ln u$ 的极限，再取 $e$ 的幂。</li></ul>
<p><strong>使用前提</strong>：分子分母在去心邻域可导、$g'(x)\ne 0$、且<strong>导数之比的极限存在或为无穷</strong>。第三条不满足时法则失效，但原极限仍可能存在。</p>`,
        formulas: [
          { name: '洛必达法则', tex: R`\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}\quad\left(\frac{0}{0}\ \text{或}\ \frac{\infty}{\infty}\right)` },
          { name: '幂指转化', tex: R`u^{v}=e^{v\ln u}` },
          { name: '0 乘无穷', tex: R`0\cdot\infty=\frac{0}{\frac{1}{\infty}}=\frac{0}{0}` },
          { name: '1 的无穷次方', tex: R`\lim u^{v}=e^{\lim v\ln u}` }
        ],
        example: {
          q: R`求 $\lim_{x\to 0}\frac{e^x-1-x}{x^2}$。`,
          steps: [
            { why: '代入 x=0，分子分母都趋于 0，是 零比零型', tex: R`\frac{0}{0}` },
            { why: '第一次洛必达，分子分母分别求导', tex: R`\lim_{x\to 0}\frac{e^x-1}{2x}` },
            { why: '仍是 零比零型，再用一次', tex: R`\lim_{x\to 0}\frac{e^x}{2}` },
            { why: '此时可直接代入', tex: R`=\frac{e^0}{2}=\frac{1}{2}`, final: true }
          ]
        },
        traps: [
          R`不是未定式却用洛必达：$\lim_{x\to 0}\frac{\cos x}{x}$ 是 $\frac{1}{0}$，不能用法则。`,
          R`每次用完必须重新检查是否仍为未定式，已经不是就直接代入。`,
          R`导数之比极限不存在（振荡），不代表原极限不存在，要换方法。`,
          R`$\lim_{x\to\infty}\frac{x+\sin x}{x}$ 用洛必达得 $\frac{1+\cos x}{1}$ 振荡失效，但原式 $=1$。`
        ],
        tip: '洛必达前先想等价无穷小和因式分解，能一步出的别求导；用了洛必达每步都要验型。'
      },
      {
        id: 'c3p3', title: '单调性与极值', level: '掌握',
        body: R`<p><strong>单调性判定</strong>：在区间内 $f'(x)>0$ 则单调递增，$f'(x)<0$ 则单调递减。</p>
<p><strong>极值必要条件</strong>：可导函数在极值点处 $f'(x_0)=0$（驻点）。但<strong>驻点不一定是极值点</strong>（$y=x^3$ 在 $x=0$）。</p>
<p><strong>第一充分条件</strong>：$f'$ 在 $x_0$ 两侧变号 —— 左正右负为极大，左负右正为极小，不变号则不是极值。</p>
<p><strong>第二充分条件</strong>：$f'(x_0)=0$ 且 $f''(x_0)\ne 0$ —— $f''<0$ 极大，$f''>0$ 极小。$f''=0$ 时此法失效，改用第一充分条件。</p>`,
        formulas: [
          { name: '单调性', tex: R`f'(x)>0\ \Rightarrow\ \text{单调递增};\qquad f'(x)<0\ \Rightarrow\ \text{单调递减}` },
          { name: '必要条件', tex: R`\text{可导且 }x_0\text{ 为极值点}\ \Rightarrow\ f'(x_0)=0` },
          { name: '第二充分条件', tex: R`f'(x_0)=0,\ f''(x_0)<0\ \Rightarrow\ \text{极大值}` },
          { name: '第二充分条件', tex: R`f'(x_0)=0,\ f''(x_0)>0\ \Rightarrow\ \text{极小值}` },
          { name: '第一充分条件', tex: R`f'\ \text{左正右负}\Rightarrow\text{极大};\quad \text{左负右正}\Rightarrow\text{极小}` }
        ],
        example: {
          q: R`求 $f(x)=x^3-3x$ 的极值。`,
          steps: [
            { why: '求导并解驻点', tex: R`f'(x)=3x^2-3=0\ \Rightarrow\ x=\pm 1` },
            { why: '求二阶导数', tex: R`f''(x)=6x` },
            { why: '判别 x=-1', tex: R`f''(-1)=-6<0\ \Rightarrow\ x=-1\ \text{为极大值点}` },
            { why: '判别 x=1', tex: R`f''(1)=6>0\ \Rightarrow\ x=1\ \text{为极小值点}` },
            { why: '算出极值', tex: R`f(-1)=2\ \text{（极大值）},\qquad f(1)=-2\ \text{（极小值）}`, final: true }
          ]
        },
        traps: [
          R`驻点 $\ne$ 极值点。$y=x^3$ 在 $x=0$ 是驻点但不是极值点。`,
          R`极值点也可能出现在不可导点（如 $y=|x|$ 在 $x=0$ 取极小值），别只找驻点。`,
          R`极大值不一定大于极小值，极值是局部概念。`,
          R`$f''(x_0)=0$ 时第二充分条件失效，不能断言不是极值。`
        ],
        tip: '求极值三步：解 f′=0 找驻点（加上不可导点）→ 算 f″ 判号 → 代回原函数求极值。'
      },
      {
        id: 'c3p4', title: '最值与实际应用题', level: '掌握',
        body: R`<p><strong>闭区间最值求法</strong>：求出区间内所有驻点和不可导点的函数值，再算两个端点的函数值，<strong>全部比较</strong>，最大者为最大值、最小者为最小值。不需要判断极大极小。</p>
<p><strong>应用题套路</strong>：设变量 → 建立目标函数 → 确定定义域 → 求导找驻点 → 说明是唯一驻点且为极值点，故为最值。</p>
<p>开区间或无穷区间上，若函数只有一个驻点且是极大（小）值点，则它就是最大（小）值点。</p>`,
        formulas: [
          { name: '闭区间最值', tex: R`\max_{[a,b]}f=\max\{f(x_i),\ f(a),\ f(b)\}` },
          { name: '唯一驻点结论', tex: R`\text{区间内唯一驻点且为极大值点}\ \Rightarrow\ \text{即最大值点}` },
          { name: '均值不等式', tex: R`x+\frac{1}{x}\ge 2\quad(x>0),\ \text{当且仅当 }x=1\text{ 取等}` }
        ],
        example: {
          q: R`求 $f(x)=x+\frac{1}{x}$ 在 $x>0$ 上的最小值。`,
          steps: [
            { why: '求导', tex: R`f'(x)=1-\frac{1}{x^2}` },
            { why: '解驻点（注意 x>0）', tex: R`1-\frac{1}{x^2}=0\ \Rightarrow\ x=1\ (x>0)` },
            { why: '二阶导判别', tex: R`f''(x)=\frac{2}{x^3},\quad f''(1)=2>0\ \Rightarrow\ \text{极小值点}` },
            { why: '唯一驻点且为极小值点，故为最小值点', tex: R`f(1)=1+1=2`, final: true }
          ]
        },
        traps: [
          R`闭区间最值必须比较端点值，只算驻点会漏。`,
          R`应用题忘记写定义域（实际问题中长度、时间必须为正）。`,
          R`最值是整体概念，极值是局部概念，两者不能混用。`
        ],
        tip: '闭区间最值不用判极大极小，直接把所有候选点的函数值算出来比大小，最快最稳。'
      },
      {
        id: 'c3p5', title: '凹凸性与拐点', level: '掌握',
        body: R`<p><strong>凹凸性</strong>：$f''(x)>0$ 时曲线是<strong>凹的</strong>（向上弯，形如 $\cup$）；$f''(x)<0$ 时是<strong>凸的</strong>（形如 $\cap$）。</p>
<p><strong>拐点</strong>是凹凸性发生改变的点，必须是<strong>曲线上的点</strong>，写成坐标 $(x_0,f(x_0))$。判定要求 $f''$ 在该点两侧<strong>变号</strong>，$f''(x_0)=0$ 只是候选条件。</p>
<p>求拐点步骤：求 $f''$ → 解 $f''=0$ 及 $f''$ 不存在的点 → 检查两侧是否变号 → 变号则代回原函数写出坐标。</p>`,
        formulas: [
          { name: '凹的判定', tex: R`f''(x)>0\ \Rightarrow\ \text{曲线是凹的（}\cup\text{）}` },
          { name: '凸的判定', tex: R`f''(x)<0\ \Rightarrow\ \text{曲线是凸的（}\cap\text{）}` },
          { name: '拐点必要条件', tex: R`(x_0,f(x_0))\ \text{为拐点}\ \Rightarrow\ f''(x_0)=0\ \text{或不存在}` },
          { name: '拐点充分条件', tex: R`f''\ \text{在}\ x_0\ \text{两侧变号}\ \Rightarrow\ (x_0,f(x_0))\ \text{是拐点}` }
        ],
        example: {
          q: R`求曲线 $y=x^3-3x$ 的拐点。`,
          steps: [
            { why: '求一阶、二阶导数', tex: R`y'=3x^2-3,\qquad y''=6x` },
            { why: '令二阶导为 0', tex: R`6x=0\ \Rightarrow\ x=0` },
            { why: '检查两侧符号：x<0 时二阶导为负（凸），x>0 时二阶导为正（凹），变号', tex: R`y''\ \text{在}\ x=0\ \text{两侧变号}` },
            { why: '代回原函数求纵坐标，写成点的形式', tex: R`y(0)=0\ \Rightarrow\ \text{拐点为}(0,0)`, final: true }
          ]
        },
        traps: [
          R`$f''(x_0)=0$ 不一定是拐点：$y=x^4$ 在 $x=0$ 处 $f''=0$ 但两侧同为正，不是拐点。`,
          R`拐点要写坐标 $(x_0,f(x_0))$，只写 $x_0$ 会扣分。`,
          R`凹凸性与单调性无关：函数可以递增且凸，也可以递减且凹。`
        ],
        tip: '极值看 f′ 变号，拐点看 f″ 变号，两套判定完全平行，别串。'
      }
    ],
    drill: [
      { id: 'c3q1', type: 'fill', point: 'c3p2',
        q: R`$\lim_{x\to 0}\frac{e^x-1-x}{x^2}=$ ______。`,
        ans: '1/2', accept: ['1/2', '0.5', '\\frac{1}{2}'],
        sol: R`$\frac{0}{0}$ 型，洛必达两次：$\frac{e^x-1}{2x}\to\frac{e^x}{2}\to\frac{1}{2}$。` },
      { id: 'c3q2', type: 'fill', point: 'c3p3',
        q: R`函数 $f(x)=x^3-3x$ 的极小值为 ______。`,
        ans: '-2', accept: ['-2'],
        sol: R`$f'=3x^2-3=0$ 得 $x=\pm1$；$f''=6x$，$f''(1)=6>0$ 故 $x=1$ 为极小值点，$f(1)=1-3=-2$。` },
      { id: 'c3q3', type: 'choice', point: 'c3p5',
        q: R`曲线 $y=x^3-3x$ 的拐点是（　）`,
        opts: [R`$(0,0)$`, R`$(1,-2)$`, R`$(-1,2)$`, R`$(0,-3)$`], ans: 0,
        sol: R`$y''=6x=0$ 得 $x=0$，两侧变号，$y(0)=0$，拐点为 $(0,0)$。注意拐点必须写成坐标。` },
      { id: 'c3q4', type: 'choice', point: 'c3p1',
        q: R`罗尔定理的条件不包括（　）`,
        opts: [R`$f$ 在 $[a,b]$ 上连续`, R`$f$ 在 $(a,b)$ 内可导`, R`$f(a)=f(b)$`, R`$f$ 在 $(a,b)$ 内二阶可导`], ans: 3,
        sol: R`罗尔定理只要求闭区间连续、开区间一阶可导、端点值相等，不要求二阶可导。` },
      { id: 'c3q5', type: 'fill', point: 'c3p1',
        q: R`$f(x)=x^2$ 在 $[1,3]$ 上满足拉格朗日中值定理的 $\xi=$ ______。`,
        ans: '2', accept: ['2'],
        sol: R`$\frac{f(3)-f(1)}{3-1}=\frac{8}{2}=4$，令 $f'(\xi)=2\xi=4$，得 $\xi=2\in(1,3)$。` },
      { id: 'c3q6', type: 'fill', point: 'c3p2',
        q: R`$\lim_{x\to 0}\frac{1-\cos x}{x^2}=$ ______。`,
        ans: '1/2', accept: ['1/2', '0.5', '\\frac{1}{2}'],
        sol: R`等价无穷小 $1-\cos x\sim\frac{x^2}{2}$，直接得 $\frac{1}{2}$；也可洛必达两次。` },
      { id: 'c3q7', type: 'choice', point: 'c3p3',
        q: R`函数 $f(x)=x e^{-x}$ 的单调递增区间是（　）`,
        opts: [R`$(-\infty,1)$`, R`$(1,+\infty)$`, R`$(-\infty,0)$`, R`$(0,+\infty)$`], ans: 0,
        sol: R`$f'=e^{-x}(1-x)$，$e^{-x}>0$ 恒成立，故 $f'>0$ 等价于 $1-x>0$ 即 $x<1$。` },
      { id: 'c3q8', type: 'fill', point: 'c3p4',
        q: R`函数 $f(x)=x+\frac{1}{x}\ (x>0)$ 的最小值为 ______。`,
        ans: '2', accept: ['2'],
        sol: R`$f'=1-\frac{1}{x^2}=0$ 得 $x=1$（$x>0$）；$f''(1)=2>0$ 为极小值点，唯一驻点故为最小值点，$f(1)=2$。` },
      { id: 'c3q9', type: 'fill', point: 'c3p2',
        q: R`$\lim_{x\to+\infty}\frac{\ln x}{x}=$ ______。`,
        ans: '0', accept: ['0'],
        sol: R`$\frac{\infty}{\infty}$ 型，洛必达：$\frac{1/x}{1}=\frac{1}{x}\to 0$。` }
    ]
  });
})();
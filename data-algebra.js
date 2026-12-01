/* 线性代数（考纲七～九章）：行列式、矩阵、线性方程组 —— 占全卷 20% */
(function () {
  var R = String.raw;
  window.AH = window.AH || { chapters: [] };

  /* ============================ 七、行列式 ============================ */
  window.AH.chapters.push({
    id: 'c7', part: 'algebra', no: '七', name: '行列式',
    score: '约 10 分', freq: '选择填空 2～3 题',
    desc: '线性代数的入口。行列式是一个数，不是数表。二阶三阶必须口算，性质与展开定理是选择题的常客，克莱姆法则几乎每年一道小题。',
    syllabus: [
      '行列式的概念与性质',
      '行列式按行(列)展开定理',
      '克莱姆(Cramer)法则'
    ],
    points: [
      {
        id: 'c7p1', title: '行列式的概念与性质', level: '掌握',
        body: R`<p><strong>行列式是一个数</strong>（矩阵是数表，两者本质不同）。$n$ 阶行列式由 $n^2$ 个元素排成 $n$ 行 $n$ 列，用<strong>竖线</strong>括起来。</p>
<p><strong>二阶：对角线法则（必须口算）</strong></p>
<p>$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$$</p>
<p>主对角线乘积减去副对角线乘积。注意<strong>三阶及以上不能用对角线法则</strong>，必须用展开或化三角形。</p>
<p><strong>六条性质（选择题主战场）</strong>：</p>
<ol>
<li>转置不变：$|A^{T}|=|A|$，所以行的性质对列同样成立；</li>
<li><strong>互换两行（列），行列式变号</strong>；</li>
<li>某行（列）所有元素<strong>乘 k</strong>，行列式<strong>乘 k</strong>（只乘一行！）；</li>
<li>某行（列）<strong>全为 0</strong>，或<strong>两行（列）成比例</strong>，行列式为 <strong>0</strong>；</li>
<li>把某行的 $k$ 倍加到另一行，行列式<strong>不变</strong>（这是化三角形的唯一合法工具）；</li>
<li>某行元素是两数之和，可拆成两个行列式之和。</li>
</ol>
<p><strong>易混点</strong>：$|kA|=k^{n}|A|$（$n$ 阶方阵，每一行都乘了 $k$），而「某一行乘 $k$」只乘一个 $k$。</p>`,
        formulas: [
          { name: '二阶行列式', tex: R`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc` },
          { name: '转置不变', tex: R`|A^{T}|=|A|` },
          { name: '互换变号', tex: R`\text{互换两行（列）}\ \Rightarrow\ \text{行列式变号}` },
          { name: '数乘一行', tex: R`\text{某一行乘}\ k\ \Rightarrow\ \text{行列式乘}\ k` },
          { name: '数乘整个方阵', tex: R`|kA|=k^{n}|A|\quad(A\ \text{为}\ n\ \text{阶})` },
          { name: '零值情形', tex: R`\text{某行全零，或两行成比例}\ \Rightarrow\ |A|=0` },
          { name: '倍加不变', tex: R`r_i+k r_j\ \Rightarrow\ \text{行列式不变}` },
          { name: '三角形行列式', tex: R`\text{上（下）三角行列式}=\text{主对角线元素之积}` }
        ],
        example: {
          q: R`计算三阶行列式 $D=\begin{vmatrix}1&2&3\\0&1&4\\0&0&2\end{vmatrix}$。`,
          steps: [
            { why: '观察形状：主对角线下方全为 0，是上三角行列式', tex: R`\text{主对角线下方元素全为}\ 0` },
            { why: '上三角行列式等于主对角线元素之积，无需展开', tex: R`D=1\times 1\times 2` },
            { why: '得出结果', tex: R`D=2`, final: true }
          ]
        },
        traps: [
          R`三阶行列式<strong>不能</strong>套用二阶的对角线法则，那样算出来是错的。`,
          R`「某一行乘 $k$」行列式乘 $k$；「整个矩阵乘 $k$」行列式乘 $k^n$，两者差很远。`,
          R`倍加变换（$r_i+kr_j$）行列式<strong>不变</strong>，不要误以为要乘 $k$。`,
          R`行列式用竖线 $|\ |$，矩阵用方括号或圆括号，写错符号会被认为概念不清。`,
          R`两行成比例（包括相等）行列式为 0，这一条常用来快速判零。`
        ],
        tip: '算行列式的第一目标：用倍加变换把它化成三角形，然后对角线一乘就完事。'
      },
      {
        id: 'c7p2', title: '余子式、代数余子式与按行展开', level: '掌握',
        body: R`<p><strong>余子式 $M_{ij}$</strong>：划掉元素 $a_{ij}$ 所在的第 $i$ 行与第 $j$ 列，剩下的 $n-1$ 阶行列式。</p>
<p><strong>代数余子式 $A_{ij}$</strong>：$A_{ij}=(-1)^{i+j}M_{ij}$。符号只由<strong>位置下标之和</strong>决定，与元素本身的值无关。符号呈棋盘状分布，左上角为正。</p>
<p><strong>按行（列）展开定理</strong>：行列式等于任一行（列）的各元素与其代数余子式乘积之和。</p>
<p>$$D=\sum_{j=1}^{n}a_{ij}A_{ij}\quad(\text{按第}\ i\ \text{行展开})$$</p>
<p><strong>重要推论（考试常考）</strong>：某一行的元素与<strong>另一行</strong>对应元素的代数余子式乘积之和等于 <strong>0</strong>。</p>
<p><strong>实战策略</strong>：选<strong>零最多</strong>的那一行或列展开，可以少算好几项。先用倍加变换把某行造出两个 0，再展开，三阶就只剩一个二阶要算。</p>`,
        formulas: [
          { name: '代数余子式', tex: R`A_{ij}=(-1)^{i+j}M_{ij}` },
          { name: '按第 i 行展开', tex: R`D=a_{i1}A_{i1}+a_{i2}A_{i2}+\cdots+a_{in}A_{in}` },
          { name: '按第 j 列展开', tex: R`D=a_{1j}A_{1j}+a_{2j}A_{2j}+\cdots+a_{nj}A_{nj}` },
          { name: '异行展开为零', tex: R`\sum_{j=1}^{n}a_{ij}A_{kj}=0\quad(i\ne k)` },
          { name: '符号棋盘', tex: R`\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}` },
          { name: '三阶展开示例', tex: R`\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg)` }
        ],
        example: {
          q: R`按第一列展开计算 $D=\begin{vmatrix}2&1&3\\0&4&1\\0&2&5\end{vmatrix}$。`,
          steps: [
            { why: '第一列有两个 0，选它展开最省事', tex: R`\text{第一列元素为}\ 2,\ 0,\ 0` },
            { why: '按第一列展开，后两项因元素为 0 而消失', tex: R`D=2\cdot A_{11}+0+0=2A_{11}` },
            { why: 'A₁₁ 等于负一的 1 加 1 次幂乘 M₁₁，等于正 M₁₁，划掉第一行第一列', tex: R`A_{11}=+\begin{vmatrix}4&1\\2&5\end{vmatrix}` },
            { why: '算二阶：4×5 − 1×2 = 18', tex: R`A_{11}=20-2=18` },
            { why: '乘回系数 2', tex: R`D=2\times 18=36`, final: true }
          ]
        },
        traps: [
          R`代数余子式的符号 $(-1)^{i+j}$ 别漏，$A_{12}$ 前面是<strong>负号</strong>。`,
          R`余子式 $M_{ij}$ <strong>不带符号</strong>，代数余子式 $A_{ij}$ 才带，两者差一个 $(-1)^{i+j}$。`,
          R`展开时元素与代数余子式必须<strong>同一行（列）</strong>；跨行配对结果为 0。`,
          R`划掉的是<strong>整行整列</strong>，不是只划掉那个元素。`
        ],
        tip: '展开前先数零。哪行哪列零最多就展开它；零不够就用倍加变换先造零。'
      },
      {
        id: 'c7p3', title: '行列式的计算套路', level: '掌握',
        body: R`<p>考试里的行列式计算题只有三条路，按顺序尝试：</p>
<ol>
<li><strong>二阶</strong>：直接 $ad-bc$，五秒内出答案；</li>
<li><strong>有零或成比例</strong>：先判是否为 0（两行成比例、某行全零直接得 0）；</li>
<li><strong>三阶及以上</strong>：用倍加变换 $r_i+kr_j$ 化成<strong>上三角</strong>，然后主对角线相乘；或造零后按行展开降阶。</li>
</ol>
<p><strong>化三角形的标准动作</strong>：以第一行第一列的元素为主元，把第一列下方全部消成 0；再以第二行第二列为主元消第二列下方；依此类推。倍加变换<strong>不改变</strong>行列式的值，所以放心用。</p>
<p><strong>特殊结论速记</strong>：上（下）三角 = 对角线之积；对角行列式 = 对角线之积；$|E|=1$；$|A||B|=|AB|$（同阶方阵）。</p>`,
        formulas: [
          { name: '三角行列式', tex: R`\begin{vmatrix}a_{11}&*&*\\0&a_{22}&*\\0&0&a_{33}\end{vmatrix}=a_{11}a_{22}a_{33}` },
          { name: '乘积定理', tex: R`|AB|=|A|\cdot|B|\quad(A,B\ \text{同阶方阵})` },
          { name: '单位阵', tex: R`|E|=1` },
          { name: '逆阵行列式', tex: R`|A^{-1}|=\frac{1}{|A|}` },
          { name: '伴随行列式', tex: R`|A^{*}|=|A|^{n-1}` }
        ],
        example: {
          q: R`计算 $D=\begin{vmatrix}1&2&3\\2&4&1\\3&6&2\end{vmatrix}$。`,
          steps: [
            { why: '先观察：第二列恰是第一列的 2 倍（2=2×1, 4=2×2, 6=2×3）', tex: R`\text{第 2 列}=2\times\text{第 1 列}` },
            { why: '两列成比例，由性质直接判定行列式为 0，无需任何计算', tex: R`D=0`, final: true }
          ]
        },
        traps: [
          R`动手算之前先花三秒<strong>找成比例的行或列</strong>，很多题答案是 0，硬算浪费时间还容易错。`,
          R`倍加变换不改变值，但<strong>互换两行要变号</strong>，化三角过程中若换了行，最后记得补负号。`,
          R`$|AB|=|A||B|$ 只对<strong>同阶方阵</strong>成立。`,
          R`$|A+B|\ne |A|+|B|$，行列式对矩阵加法<strong>没有</strong>可加性。`
        ],
        tip: '行列式计算题的正确顺序：看比例 → 看零 → 化三角 → 展开。前三步能解决绝大多数题。'
      },
      {
        id: 'c7p4', title: '克莱姆（Cramer）法则', level: '掌握',
        body: R`<p>用来解<strong>方程个数 = 未知量个数</strong>的线性方程组。设系数行列式为 $D$：</p>
<p><strong>若 $D\ne 0$</strong>，方程组有<strong>唯一解</strong>，且 $x_j=\dfrac{D_j}{D}$，其中 $D_j$ 是把 $D$ 的<strong>第 $j$ 列换成常数项列</strong>后得到的行列式。</p>
<p><strong>齐次方程组 $Ax=0$</strong>（常数项全为 0）：</p>
<ul>
<li>$D\ne 0$ $\Rightarrow$ <strong>只有零解</strong>；</li>
<li>$D=0$ $\Rightarrow$ <strong>有非零解</strong>（无穷多解）。</li>
</ul>
<p>反过来也成立：<strong>齐次方程组有非零解 $\Longleftrightarrow$ $D=0$</strong>。这是选择题和填空题的高频考点，常以「已知方程组有非零解，求参数 $\lambda$」的形式出现——直接令 $D=0$ 解方程即可。</p>
<p>注意克莱姆法则只适用于<strong>方阵</strong>情形；方程数与未知量数不等时要用第九章的秩来判定。</p>`,
        formulas: [
          { name: '克莱姆法则', tex: R`D\ne 0\ \Rightarrow\ x_j=\frac{D_j}{D}\quad(j=1,2,\cdots,n)` },
          { name: 'D_j 的构造', tex: R`D_j=\text{把}\ D\ \text{的第}\ j\ \text{列换成常数项列}` },
          { name: '齐次只有零解', tex: R`Ax=0\ \text{只有零解}\ \Longleftrightarrow\ D\ne 0` },
          { name: '齐次有非零解', tex: R`Ax=0\ \text{有非零解}\ \Longleftrightarrow\ D=0` },
          { name: '二元示例', tex: R`\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}\quad x=\frac{\begin{vmatrix}c_1&b_1\\c_2&b_2\end{vmatrix}}{\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}}` }
        ],
        example: {
          q: R`已知方程组 $\begin{cases}2x+y=5\\x-y=1\end{cases}$，用克莱姆法则求 $x$。`,
          steps: [
            { why: '写出系数行列式 D', tex: R`D=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=2\times(-1)-1\times 1=-3` },
            { why: 'D≠0，故有唯一解，可用克莱姆法则', tex: R`D=-3\ne 0` },
            { why: 'D₁：把第一列换成常数项 (5,1)', tex: R`D_1=\begin{vmatrix}5&1\\1&-1\end{vmatrix}=5\times(-1)-1\times 1=-6` },
            { why: '相除得 x', tex: R`x=\frac{D_1}{D}=\frac{-6}{-3}=2`, final: true }
          ]
        },
        traps: [
          R`$D_j$ 换的是<strong>第 $j$ 列</strong>，不是第 $j$ 行。求 $x_2$ 就换第二列。`,
          R`$D=0$ 时<strong>不能</strong>用克莱姆法则（分母为零），此时要改用秩判定。`,
          R`齐次方程组「有非零解」对应 $D=0$，「只有零解」对应 $D\ne 0$，别记反。`,
          R`克莱姆法则要求方程数等于未知量数，否则不适用。`
        ],
        tip: '「齐次方程组有非零解，求参数」这类题，唯一动作就是令系数行列式等于 0，然后解关于参数的方程。'
      }
    ],
    drill: [
      { id: 'c7q1', type: 'fill', point: 'c7p1',
        q: R`$\begin{vmatrix}1&2\\3&4\end{vmatrix}=$ ______。`,
        ans: '-2', accept: ['-2'],
        sol: R`二阶对角线法则：$1\times 4-2\times 3=4-6=-2$。` },
      { id: 'c7q2', type: 'fill', point: 'c7p1',
        q: R`$\begin{vmatrix}2&0\\0&3\end{vmatrix}=$ ______。`,
        ans: '6', accept: ['6'],
        sol: R`对角行列式等于对角线元素之积：$2\times 3=6$。` },
      { id: 'c7q3', type: 'choice', point: 'c7p1',
        q: R`把行列式的某一行所有元素都乘以 $k$，则行列式的值（　）`,
        opts: [R`乘以 $k$`, R`乘以 $k^n$`, R`不变`, R`乘以 $-k$`], ans: 0,
        sol: R`只有一行乘 $k$，行列式乘 $k$。若是整个 $n$ 阶方阵乘 $k$（每行都乘），才是 $k^n$ 倍。` },
      { id: 'c7q4', type: 'fill', point: 'c7p3',
        q: R`$\begin{vmatrix}1&2&3\\0&1&4\\0&0&2\end{vmatrix}=$ ______。`,
        ans: '2', accept: ['2'],
        sol: R`上三角行列式等于主对角线元素之积：$1\times 1\times 2=2$。` },
      { id: 'c7q5', type: 'fill', point: 'c7p1',
        q: R`$\begin{vmatrix}1&2\\2&4\end{vmatrix}=$ ______。`,
        ans: '0', accept: ['0'],
        sol: R`第二行是第一行的 2 倍，两行成比例，行列式为 $0$。直接算也是 $4-4=0$。` },
      { id: 'c7q6', type: 'choice', point: 'c7p1',
        q: R`互换行列式的两行，行列式的值（　）`,
        opts: [R`变号`, R`不变`, R`变为原来的 2 倍`, R`变为 0`], ans: 0,
        sol: R`行列式性质：互换两行（列）行列式变号。由此可推出两行相同时行列式为 0。` },
      { id: 'c7q7', type: 'fill', point: 'c7p4',
        q: R`用克莱姆法则解方程组，若 $D=2$，$D_1=6$，则 $x_1=$ ______。`,
        ans: '3', accept: ['3'],
        sol: R`$x_1=\frac{D_1}{D}=\frac{6}{2}=3$。` },
      { id: 'c7q8', type: 'choice', point: 'c7p4',
        q: R`$n$ 元齐次线性方程组 $Ax=0$（$A$ 为 $n$ 阶方阵）有非零解的充要条件是（　）`,
        opts: [R`$|A|=0$`, R`$|A|\ne 0$`, R`$|A|=1$`, R`$A=O$`], ans: 0,
        sol: R`$|A|\ne 0$ 时只有零解；$|A|=0$ 时有非零解。这是克莱姆法则的直接推论。` },
      { id: 'c7q9', type: 'fill', point: 'c7p1',
        q: R`$\begin{vmatrix}3&1\\2&5\end{vmatrix}=$ ______。`,
        ans: '13', accept: ['13'],
        sol: R`$3\times 5-1\times 2=15-2=13$。` },
      { id: 'c7q10', type: 'choice', point: 'c7p2',
        q: R`元素 $a_{ij}$ 的代数余子式 $A_{ij}$ 与余子式 $M_{ij}$ 的关系是（　）`,
        opts: [R`$A_{ij}=(-1)^{i+j}M_{ij}$`, R`$A_{ij}=M_{ij}$`, R`$A_{ij}=(-1)^{ij}M_{ij}$`, R`$A_{ij}=-M_{ij}$`], ans: 0,
        sol: R`代数余子式比余子式多一个位置符号 $(-1)^{i+j}$，指数是下标之<strong>和</strong>而不是积。` }
    ]
  });

  /* ============================ 八、矩阵 ============================ */
  window.AH.chapters.push({
    id: 'c8', part: 'algebra', no: '八', name: '矩阵',
    score: '约 14 分', freq: '逆矩阵与秩每年必考',
    desc: '线性代数的主体。矩阵乘法不交换、逆矩阵公式、伴随矩阵、秩的求法，这四块几乎覆盖了本章全部考题。二阶逆矩阵要练到十秒内写出。',
    syllabus: [
      '矩阵的概念，几种特殊的矩阵',
      '矩阵的线性运算、乘法、转置以及它们的运算规律，方阵的幂与方阵的行列式',
      '矩阵可逆的概念和性质，矩阵可逆的判定，逆矩阵的求解，伴随矩阵的概念',
      '矩阵的秩的概念及其计算',
      '简单矩阵方程的求解',
      '矩阵初等变换与初等矩阵的概念和性质，矩阵的等价'
    ],
    points: [
      {
        id: 'c8p1', title: '矩阵概念与特殊矩阵', level: '理解',
        body: R`<p>$m\times n$ 矩阵是 $m$ 行 $n$ 列的<strong>数表</strong>，记作 $A=(a_{ij})_{m\times n}$。行数与列数相同时称为<strong>方阵</strong>，只有方阵才有行列式、幂、逆。</p>
<p><strong>必须认识的特殊矩阵</strong>：</p>
<ul>
<li><strong>零矩阵 $O$</strong>：所有元素为 0；</li>
<li><strong>单位矩阵 $E$</strong>：主对角线全 1、其余全 0，满足 $AE=EA=A$；</li>
<li><strong>对角矩阵</strong>：非对角元全 0；</li>
<li><strong>上（下）三角矩阵</strong>：主对角线下方（上方）全 0；</li>
<li><strong>对称矩阵</strong>：$A^{T}=A$，即 $a_{ij}=a_{ji}$；</li>
<li><strong>反对称矩阵</strong>：$A^{T}=-A$，主对角元必为 0。</li>
</ul>
<p><strong>矩阵相等</strong>：同型（行列数都相同）且对应元素全相等。不同型的矩阵不能比较相等，也不能相加。</p>`,
        formulas: [
          { name: '单位矩阵', tex: R`E=\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad AE=EA=A` },
          { name: '对称矩阵', tex: R`A^{T}=A\ \Longleftrightarrow\ a_{ij}=a_{ji}` },
          { name: '反对称矩阵', tex: R`A^{T}=-A\ \Rightarrow\ a_{ii}=0` },
          { name: '矩阵相等', tex: R`A=B\ \Longleftrightarrow\ \text{同型且}\ a_{ij}=b_{ij}\ (\forall i,j)` },
          { name: '二阶对角阵的幂', tex: R`\begin{pmatrix}a&0\\0&b\end{pmatrix}^{n}=\begin{pmatrix}a^n&0\\0&b^n\end{pmatrix}` }
        ],
        example: {
          q: R`设 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，求 $A^3$。`,
          steps: [
            { why: '先算 A²，按矩阵乘法逐元素计算', tex: R`A^2=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&2\\0&1\end{pmatrix}` },
            { why: '再乘一次 A', tex: R`A^3=A^2 A=\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}` },
            { why: '第一行第二列：1×1 + 2×1 = 3，其余按规则', tex: R`A^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}`, final: true }
          ]
        },
        traps: [
          R`只有<strong>方阵</strong>才谈行列式、逆矩阵与幂，非方阵问 $|A|$ 是无意义的。`,
          R`矩阵相等要求<strong>同型</strong>，$2\times 3$ 与 $3\times 2$ 即使元素一样也不相等。`,
          R`零矩阵 $O$ 与数 $0$ 不同，写答案时别混。`
        ],
        tip: '形如 [[1,1],[0,1]] 的矩阵，n 次幂的右上角就是 n。记住这个规律能秒杀填空题。'
      },
      {
        id: 'c8p2', title: '矩阵的运算与运算规律', level: '掌握',
        body: R`<p><strong>加减与数乘</strong>：同型矩阵对应元素相加减；数乘是<strong>每个元素</strong>都乘（与行列式只乘一行完全不同）。</p>
<p><strong>乘法（本章核心）</strong>：$A_{m\times s}B_{s\times n}=C_{m\times n}$。能相乘的条件是<strong>左矩阵列数 = 右矩阵行数</strong>；结果取「左行右列」。元素 $c_{ij}$ = $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列<strong>对应相乘再求和</strong>。</p>
<p><strong>三条必须牢记的「反常识」规律</strong>：</p>
<ul>
<li><strong>不满足交换律</strong>：一般 $AB\ne BA$；</li>
<li><strong>不满足消去律</strong>：$AB=AC$ 且 $A\ne O$ <strong>推不出</strong> $B=C$；</li>
<li>$AB=O$ <strong>推不出</strong> $A=O$ 或 $B=O$。</li>
</ul>
<p><strong>转置</strong>：行列互换。$(AB)^{T}=B^{T}A^{T}$，<strong>顺序要颠倒</strong>，这是选择题最爱考的点。$(A^{T})^{T}=A$，$(A+B)^{T}=A^{T}+B^{T}$，$(kA)^{T}=kA^{T}$。</p>
<p><strong>方阵的行列式</strong>：$|AB|=|A||B|$，$|kA|=k^{n}|A|$，$|A^{T}|=|A|$。</p>`,
        formulas: [
          { name: '乘法可乘条件与结果型', tex: R`A_{m\times s}B_{s\times n}=C_{m\times n}` },
          { name: '乘法元素公式', tex: R`c_{ij}=\sum_{k=1}^{s}a_{ik}b_{kj}` },
          { name: '不交换', tex: R`AB\ne BA\quad(\text{一般情形})` },
          { name: '转置反序', tex: R`(AB)^{T}=B^{T}A^{T}` },
          { name: '转置其他规律', tex: R`(A+B)^{T}=A^{T}+B^{T},\quad (kA)^{T}=kA^{T},\quad (A^{T})^{T}=A` },
          { name: '结合与分配', tex: R`(AB)C=A(BC),\quad A(B+C)=AB+AC` },
          { name: '方阵行列式', tex: R`|AB|=|A||B|,\qquad |kA|=k^{n}|A|` },
          { name: '幂', tex: R`A^{m}A^{n}=A^{m+n},\qquad (A^{m})^{n}=A^{mn}` }
        ],
        example: {
          q: R`设 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$，$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，求 $AB$ 与 $BA$，并判断是否相等。`,
          steps: [
            { why: 'AB 第一行：A 的第 1 行 (1,2) 分别点乘 B 的两列', tex: R`(AB)_{11}=1\cdot 0+2\cdot 1=2,\quad (AB)_{12}=1\cdot 1+2\cdot 0=1` },
            { why: 'AB 第二行：A 的第 2 行 (3,4) 点乘 B 的两列', tex: R`(AB)_{21}=3\cdot 0+4\cdot 1=4,\quad (AB)_{22}=3\cdot 1+4\cdot 0=3` },
            { why: '写出 AB', tex: R`AB=\begin{pmatrix}2&1\\4&3\end{pmatrix}` },
            { why: '同法算 BA', tex: R`BA=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}` },
            { why: '两者不同，验证矩阵乘法不满足交换律', tex: R`AB\ne BA`, final: true }
          ]
        },
        traps: [
          R`$(AB)^{T}=B^{T}A^{T}$，<strong>顺序颠倒</strong>；写成 $A^{T}B^{T}$ 是错的。`,
          R`$AB=O$ 不能推出 $A=O$ 或 $B=O$，矩阵有「零因子」。`,
          R`$AB=AC$ 不能约掉 $A$，除非已知 $A$ <strong>可逆</strong>。`,
          R`数乘矩阵是<strong>所有元素</strong>都乘；行列式数乘某行只影响那一行。`,
          R`乘法要求左列数 = 右行数，$2\times 3$ 乘 $2\times 3$ 是<strong>不能相乘</strong>的。`
        ],
        tip: '矩阵乘法口诀「左行点乘右列」。算完检查结果的型：左行数 × 右列数。'
      },
      {
        id: 'c8p3', title: '逆矩阵与伴随矩阵', level: '掌握',
        body: R`<p>若存在 $B$ 使 $AB=BA=E$，称 $A$ <strong>可逆</strong>，$B$ 是 $A$ 的逆矩阵，记作 $A^{-1}$（唯一）。</p>
<p><strong>可逆的充要条件（一串等价说法，选择题必考）</strong>：</p>
<p>$$A\ \text{可逆}\ \Longleftrightarrow\ |A|\ne 0\ \Longleftrightarrow\ r(A)=n\ \Longleftrightarrow\ A\ \text{的行（列）向量组线性无关}$$</p>
<p>$|A|\ne 0$ 时称<strong>非奇异</strong>（非退化）；$|A|=0$ 称<strong>奇异</strong>，不可逆。</p>
<p><strong>伴随矩阵 $A^{*}$</strong>：把每个元素换成它的<strong>代数余子式</strong>，然后<strong>转置</strong>。即 $A^{*}$ 的第 $i$ 行第 $j$ 列元素是 $A_{ji}$（下标反过来！）。</p>
<p><strong>二阶速算口诀</strong>：$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{*}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ —— <strong>主对角线对调，副对角线变号</strong>。</p>
<p><strong>求逆公式</strong>：$A^{-1}=\dfrac{1}{|A|}A^{*}$。二阶情形直接口算，务必练熟。</p>
<p><strong>逆的运算规律</strong>：$(AB)^{-1}=B^{-1}A^{-1}$（反序），$(A^{T})^{-1}=(A^{-1})^{T}$，$(A^{-1})^{-1}=A$，$(kA)^{-1}=\frac{1}{k}A^{-1}$。</p>`,
        formulas: [
          { name: '可逆充要条件', tex: R`A\ \text{可逆}\ \Longleftrightarrow\ |A|\ne 0\ \Longleftrightarrow\ r(A)=n` },
          { name: '求逆公式', tex: R`A^{-1}=\frac{1}{|A|}A^{*}` },
          { name: '二阶伴随速算', tex: R`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{*}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}` },
          { name: '二阶逆速算', tex: R`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}` },
          { name: '基本恒等式', tex: R`AA^{*}=A^{*}A=|A|E` },
          { name: '乘积的逆（反序）', tex: R`(AB)^{-1}=B^{-1}A^{-1}` },
          { name: '其他规律', tex: R`(A^{T})^{-1}=(A^{-1})^{T},\quad (A^{-1})^{-1}=A,\quad |A^{-1}|=\frac{1}{|A|}` },
          { name: '伴随的行列式', tex: R`|A^{*}|=|A|^{n-1}` }
        ],
        example: {
          q: R`设 $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$，求 $A^{-1}$。`,
          steps: [
            { why: '先算行列式，判断是否可逆', tex: R`|A|=2\times 1-1\times 1=1\ne 0\ \Rightarrow\ A\ \text{可逆}` },
            { why: '二阶伴随：主对角线对调（2↔1），副对角线变号（1→−1）', tex: R`A^{*}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}` },
            { why: '套公式：A 的逆等于伴随矩阵除以行列式，这里行列式为 1', tex: R`A^{-1}=\frac{1}{1}\begin{pmatrix}1&-1\\-1&2\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}` },
            { why: '验算 AA⁻¹ 应等于 E', tex: R`AA^{-1}=\begin{pmatrix}2-1&-2+2\\1-1&-1+2\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}\ \checkmark`, final: true }
          ]
        },
        traps: [
          R`伴随矩阵是代数余子式矩阵的<strong>转置</strong>，二阶用「主对调、副变号」口诀不会错。`,
          R`$(AB)^{-1}=B^{-1}A^{-1}$ <strong>反序</strong>，与转置规律一致。`,
          R`$|A|=0$ 时不可逆，此时不存在 $A^{-1}$，不要硬套公式。`,
          R`$(A+B)^{-1}\ne A^{-1}+B^{-1}$，逆对加法<strong>没有</strong>分配律。`,
          R`求逆后一定验算 $AA^{-1}=E$，两秒就能确认。`
        ],
        tip: '二阶求逆三步：算 |A| → 主对调副变号 → 除以 |A|。练到十秒内完成，考试稳拿分。'
      },
      {
        id: 'c8p4', title: '矩阵的秩', level: '掌握',
        body: R`<p><strong>秩 $r(A)$</strong> = 矩阵中<strong>非零子式的最高阶数</strong>，也等于行阶梯形中<strong>非零行的行数</strong>。它是矩阵「有效信息量」的度量。</p>
<p><strong>求秩的唯一实用方法：初等行变换化行阶梯形，数非零行。</strong>初等变换<strong>不改变秩</strong>，所以放心化。</p>
<p><strong>基本范围与性质</strong>：</p>
<ul>
<li>$0\le r(A_{m\times n})\le\min(m,n)$；</li>
<li>$r(A)=0\Longleftrightarrow A=O$；</li>
<li>$r(A^{T})=r(A)$；</li>
<li>$r(A)=n$（满秩，$n$ 阶方阵）$\Longleftrightarrow |A|\ne 0\Longleftrightarrow A$ 可逆；</li>
<li>$r(AB)\le\min(r(A),r(B))$；</li>
<li>$r(A+B)\le r(A)+r(B)$。</li>
</ul>
<p><strong>行阶梯形的标准</strong>：每个非零行的首个非零元（主元）所在列，严格在上一行主元列的右边；全零行都在最下方。</p>`,
        formulas: [
          { name: '秩的范围', tex: R`0\le r(A_{m\times n})\le\min(m,n)` },
          { name: '转置不变', tex: R`r(A^{T})=r(A)` },
          { name: '满秩与可逆', tex: R`r(A)=n\ \Longleftrightarrow\ |A|\ne 0\ \Longleftrightarrow\ A\ \text{可逆}` },
          { name: '乘积的秩', tex: R`r(AB)\le\min\{r(A),\ r(B)\}` },
          { name: '和的秩', tex: R`r(A+B)\le r(A)+r(B)` },
          { name: '初等变换保秩', tex: R`A\xrightarrow{\ \text{初等变换}\ }B\ \Rightarrow\ r(A)=r(B)` },
          { name: '数乘不变', tex: R`r(kA)=r(A)\quad(k\ne 0)` }
        ],
        example: {
          q: R`求 $A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix}$ 的秩。`,
          steps: [
            { why: '观察：第二行恰是第一行的 2 倍，先消掉', tex: R`r_2-2r_1:\quad \begin{pmatrix}1&2&3\\0&0&0\\1&1&1\end{pmatrix}` },
            { why: '第三行减第一行', tex: R`r_3-r_1:\quad \begin{pmatrix}1&2&3\\0&0&0\\0&-1&-2\end{pmatrix}` },
            { why: '把全零行换到最下方，得到行阶梯形', tex: R`\begin{pmatrix}1&2&3\\0&-1&-2\\0&0&0\end{pmatrix}` },
            { why: '数非零行：共 2 行', tex: R`r(A)=2`, final: true }
          ]
        },
        traps: [
          R`秩是<strong>非零行的行数</strong>，不是非零元素的个数。`,
          R`必须化到<strong>行阶梯形</strong>才能数，随便消两下就数会错。`,
          R`$r(A)\le\min(m,n)$，$3\times 4$ 矩阵的秩最大是 3，不可能是 4。`,
          R`$r(A+B)\le r(A)+r(B)$ 是不等式，不能写成等号。`
        ],
        tip: '求秩就一个动作：行变换化阶梯，数非零行。看到成比例的行先消掉，能省一半功夫。'
      },
      {
        id: 'c8p5', title: '初等变换、初等矩阵与矩阵等价', level: '理解',
        body: R`<p><strong>三种初等行变换</strong>：</p>
<ol>
<li><strong>互换</strong>两行：$r_i\leftrightarrow r_j$；</li>
<li>某行<strong>乘非零常数</strong> $k$：$kr_i$；</li>
<li>某行的 $k$ 倍<strong>加到</strong>另一行：$r_i+kr_j$。</li>
</ol>
<p>列变换同理，记作 $c_i$。<strong>三种变换都可逆</strong>，且都<strong>不改变矩阵的秩</strong>。</p>
<p><strong>初等矩阵</strong>：单位矩阵 $E$ 经过<strong>一次</strong>初等变换得到的矩阵。核心结论：<strong>左乘相当于行变换，右乘相当于列变换</strong>（「左行右列」）。初等矩阵都可逆，其逆仍是同类初等矩阵。</p>
<p><strong>矩阵等价</strong>：$A$ 经有限次初等变换变成 $B$，称 $A$ 与 $B$ 等价，记作 $A\cong B$。充要条件是<strong>同型且秩相等</strong>。等价标准形为 $\begin{pmatrix}E_r&O\\O&O\end{pmatrix}$。</p>
<p>注意区分：<strong>等价</strong>只要秩相同；<strong>相似</strong>与<strong>合同</strong>是更强的关系（本章不考）。</p>`,
        formulas: [
          { name: '三种初等行变换', tex: R`r_i\leftrightarrow r_j;\qquad kr_i\ (k\ne 0);\qquad r_i+kr_j` },
          { name: '左行右列', tex: R`\text{初等矩阵左乘}\ A\ \Rightarrow\ \text{行变换};\qquad \text{右乘}\ \Rightarrow\ \text{列变换}` },
          { name: '保秩性', tex: R`\text{初等变换不改变矩阵的秩}` },
          { name: '等价充要条件', tex: R`A\cong B\ \Longleftrightarrow\ A,B\ \text{同型且}\ r(A)=r(B)` },
          { name: '等价标准形', tex: R`A\cong\begin{pmatrix}E_r&O\\O&O\end{pmatrix},\quad r=r(A)` },
          { name: '可逆的等价刻画', tex: R`A\ \text{可逆}\ \Longleftrightarrow\ A\cong E\ \Longleftrightarrow\ A\ \text{是有限个初等矩阵之积}` }
        ],
        example: {
          q: R`用初等行变换把 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ 化为行阶梯形，并求秩。`,
          steps: [
            { why: '以 a₁₁=1 为主元，消去下方元素：第二行减 3 倍第一行', tex: R`r_2-3r_1:\quad \begin{pmatrix}1&2\\0&-2\end{pmatrix}` },
            { why: '已是行阶梯形（主元列严格右移）', tex: R`\begin{pmatrix}1&2\\0&-2\end{pmatrix}` },
            { why: '非零行有 2 行，故满秩', tex: R`r(A)=2`, final: true }
          ]
        },
        traps: [
          R`倍加变换是 $r_i+kr_j$（<strong>被变的行</strong>是 $r_i$），别把两行搞反。`,
          R`数乘变换要求 $k\ne 0$，乘 0 会把信息丢掉，不是初等变换。`,
          R`初等矩阵<strong>左乘做行变换、右乘做列变换</strong>，方向反了结果完全不同。`,
          R`矩阵等价只要求同型 + 同秩，不要求元素相同。`
        ],
        tip: '「左行右列」四个字记住，初等矩阵的题就不会错方向。'
      },
      {
        id: 'c8p6', title: '简单矩阵方程的求解', level: '掌握',
        body: R`<p>矩阵方程的解法只有一句话：<strong>用逆矩阵把系数矩阵「除」过去，注意左乘还是右乘</strong>。因为矩阵乘法不交换，位置绝不能错。</p>
<p><strong>三种基本型（$A$、$B$ 均可逆）</strong>：</p>
<ul>
<li>$AX=C$ $\Rightarrow$ 两边<strong>左乘</strong> $A^{-1}$：$X=A^{-1}C$；</li>
<li>$XA=C$ $\Rightarrow$ 两边<strong>右乘</strong> $A^{-1}$：$X=CA^{-1}$；</li>
<li>$AXB=C$ $\Rightarrow$ 左乘 $A^{-1}$、右乘 $B^{-1}$：$X=A^{-1}CB^{-1}$。</li>
</ul>
<p><strong>记忆法</strong>：系数矩阵在 $X$ 的<strong>左边</strong>，逆就<strong>左乘</strong>；在<strong>右边</strong>，逆就<strong>右乘</strong>。简称「左左右右」。</p>
<p><strong>含未知矩阵的移项型</strong>：如 $AX+A=X$，先把含 $X$ 的项移到一边并<strong>提取公因子</strong>：$AX-X=-A$，即 $(A-E)X=-A$，再左乘 $(A-E)^{-1}$。注意提取时<strong>方向</strong>要与原式一致（$X$ 在右就右提）。</p>`,
        formulas: [
          { name: '左系数型', tex: R`AX=C\ \Rightarrow\ X=A^{-1}C` },
          { name: '右系数型', tex: R`XA=C\ \Rightarrow\ X=CA^{-1}` },
          { name: '双系数型', tex: R`AXB=C\ \Rightarrow\ X=A^{-1}CB^{-1}` },
          { name: '移项提取型', tex: R`AX+A=X\ \Rightarrow\ (A-E)X=-A\ \Rightarrow\ X=-(A-E)^{-1}A` },
          { name: '转置型', tex: R`A^{T}X=C\ \Rightarrow\ X=(A^{T})^{-1}C=(A^{-1})^{T}C` }
        ],
        example: {
          q: R`设 $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$，$C=\begin{pmatrix}1\\2\end{pmatrix}$，解矩阵方程 $AX=C$。`,
          steps: [
            { why: 'A 在 X 左边，故两边左乘 A⁻¹', tex: R`X=A^{-1}C` },
            { why: '求 A⁻¹：|A|=1，伴随为主对调副变号', tex: R`A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}` },
            { why: '做乘法：第一行 1×1+(−1)×2 = −1', tex: R`X=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}` },
            { why: '第二行 (−1)×1+2×2 = 3', tex: R`X=\begin{pmatrix}-1\\3\end{pmatrix}`, final: true }
          ]
        },
        traps: [
          R`$XA=C$ 的解是 $CA^{-1}$，<strong>不是</strong> $A^{-1}C$。位置错了整个答案就错。`,
          R`不能写 $X=C/A$，矩阵<strong>没有除法</strong>。`,
          R`提取公因子时方向要保持：$AX-X=(A-E)X$，而 $XA-X=X(A-E)$。`,
          R`用逆之前必须先确认系数矩阵<strong>可逆</strong>（$|A|\ne 0$）。`
        ],
        tip: '矩阵方程口诀「左左右右」：系数在左就左乘逆，系数在右就右乘逆。写完检查型是否匹配。'
      }
    ],
    drill: [
      { id: 'c8q1', type: 'choice', point: 'c8p2',
        q: R`设 $A$ 为 $2\times 3$ 矩阵，$B$ 为 $3\times 4$ 矩阵，则 $AB$ 是（　）`,
        opts: [R`$2\times 4$ 矩阵`, R`$3\times 3$ 矩阵`, R`$4\times 2$ 矩阵`, R`不能相乘`], ans: 0,
        sol: R`左列数 3 = 右行数 3，可乘；结果取左行数 × 右列数，即 $2\times 4$。` },
      { id: 'c8q2', type: 'fill', point: 'c8p2',
        q: R`设 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$，则 $|A|=$ ______。`,
        ans: '-2', accept: ['-2'],
        sol: R`$|A|=1\times 4-2\times 3=4-6=-2$。` },
      { id: 'c8q3', type: 'choice', point: 'c8p2',
        q: R`$(AB)^{T}$ 等于（　）`,
        opts: [R`$B^{T}A^{T}$`, R`$A^{T}B^{T}$`, R`$AB^{T}$`, R`$B^{-1}A^{-1}$`], ans: 0,
        sol: R`转置的乘积规律要<strong>反序</strong>：$(AB)^{T}=B^{T}A^{T}$。逆矩阵同样反序。` },
      { id: 'c8q4', type: 'choice', point: 'c8p3',
        q: R`$n$ 阶方阵 $A$ 可逆的充要条件是（　）`,
        opts: [R`$|A|\ne 0$`, R`$|A|=0$`, R`$A\ne O$`, R`$r(A)<n$`], ans: 0,
        sol: R`$A$ 可逆 $\Longleftrightarrow |A|\ne 0\Longleftrightarrow r(A)=n$。$A\ne O$ 远远不够，例如 [[1,2],[2,4]] 非零但不可逆。` },
      { id: 'c8q5', type: 'choice', point: 'c8p3',
        q: R`设 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$，则伴随矩阵 $A^{*}=$（　）`,
        opts: [R`$\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$`, R`$\begin{pmatrix}4&2\\3&1\end{pmatrix}$`, R`$\begin{pmatrix}4&-3\\-2&1\end{pmatrix}$`, R`$\begin{pmatrix}-4&2\\3&-1\end{pmatrix}$`], ans: 0,
        sol: R`二阶伴随口诀「主对角线对调，副对角线变号」：$1\leftrightarrow 4$，$2\to -2$，$3\to -3$，得 $\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$。` },
      { id: 'c8q6', type: 'fill', point: 'c8p4',
        q: R`矩阵 $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ 的秩为 ______。`,
        ans: '1', accept: ['1'],
        sol: R`第二行是第一行的 2 倍，$r_2-2r_1$ 后得 $\begin{pmatrix}1&2\\0&0\end{pmatrix}$，非零行只有 1 行，故秩为 1。` },
      { id: 'c8q7', type: 'choice', point: 'c8p2',
        q: R`设 $A$ 为 $n$ 阶方阵，$k$ 为常数，则 $|kA|=$（　）`,
        opts: [R`$k^{n}|A|$`, R`$k|A|$`, R`$|A|$`, R`$k^{n-1}|A|$`], ans: 0,
        sol: R`数乘矩阵是每一行都乘 $k$，共 $n$ 行，每行提出一个 $k$，故 $|kA|=k^{n}|A|$。` },
      { id: 'c8q8', type: 'fill', point: 'c8p1',
        q: R`设 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，则 $A^{3}$ 的第 1 行第 2 列元素为 ______。`,
        ans: '3', accept: ['3'],
        sol: R`$A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$，$A^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}$，右上角为 3。规律：此类矩阵 $A^n$ 右上角为 $n$。` },
      { id: 'c8q9', type: 'choice', point: 'c8p6',
        q: R`设 $A$ 可逆，矩阵方程 $AX=B$ 的解为（　）`,
        opts: [R`$X=A^{-1}B$`, R`$X=BA^{-1}$`, R`$X=AB$`, R`$X=B^{-1}A$`], ans: 0,
        sol: R`$A$ 在 $X$ 左边，两边<strong>左乘</strong> $A^{-1}$ 得 $X=A^{-1}B$。若是 $XA=B$ 则为 $X=BA^{-1}$。` },
      { id: 'c8q10', type: 'choice', point: 'c8p3',
        q: R`设 $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$，则 $A^{-1}=$（　）`,
        opts: [R`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, R`$\begin{pmatrix}1&1\\1&2\end{pmatrix}$`, R`$\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$`, R`$\begin{pmatrix}-1&1\\1&-2\end{pmatrix}$`], ans: 0,
        sol: R`$|A|=2-1=1$；伴随为主对调副变号得 $\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$；除以 1 即为逆。验算 $AA^{-1}=E$ ✓。` }
    ]
  });

  /* ========================= 九、线性方程组 ========================= */
  window.AH.chapters.push({
    id: 'c9', part: 'algebra', no: '九', name: '线性方程组',
    score: '约 10 分', freq: '解的判定每年必考',
    desc: '把行列式、矩阵、秩串起来用。核心只有两张表：齐次看 r 与 n，非齐次看 r(A) 与 r(A|b)。判定的选择题几乎必出，解答题考求通解。',
    syllabus: [
      'n维向量、向量组的线性组合与线性表示的概念，向量组线性相关性的概念和性质，向量组线性相关性的判定',
      '向量组的极大线性无关组和向量组的秩的概念，矩阵的秩与其行(列)向量组的秩之间的关系',
      '齐次线性方程组有非零解的判定，非齐次线性方程组有解的判定',
      '线性方程组的解法以及解的结构'
    ],
    points: [
      {
        id: 'c9p1', title: 'n 维向量、线性组合与线性相关性', level: '掌握',
        body: R`<p>$n$ 维向量就是 $n$ 个数组成的有序组 $\alpha=(a_1,a_2,\cdots,a_n)$。运算与矩阵一致（同维才能加减）。</p>
<p><strong>线性组合</strong>：$k_1\alpha_1+k_2\alpha_2+\cdots+k_m\alpha_m$。若 $\beta$ 能写成这个形式，称 $\beta$ 可由该向量组<strong>线性表示</strong>。</p>
<p><strong>线性相关（核心定义）</strong>：存在<strong>不全为零</strong>的数 $k_1,\cdots,k_m$ 使 $k_1\alpha_1+\cdots+k_m\alpha_m=0$。</p>
<p><strong>线性无关</strong>：只有当 $k_1=\cdots=k_m=0$ 时上式才成立（即「只能全零」）。</p>
<p><strong>四条秒杀结论（选择题直接用）</strong>：</p>
<ul>
<li>含<strong>零向量</strong>的向量组<strong>必线性相关</strong>；</li>
<li><strong>两个</strong>向量相关 $\Longleftrightarrow$ 对应分量<strong>成比例</strong>；</li>
<li>向量个数 $>$ 维数（如 $n+1$ 个 $n$ 维向量）<strong>必线性相关</strong>；</li>
<li>部分组相关 $\Rightarrow$ 整体组相关；整体组无关 $\Rightarrow$ 部分组无关。</li>
</ul>
<p><strong>与秩的联系</strong>：把向量按列排成矩阵 $A$，则向量组线性无关 $\Longleftrightarrow r(A)=m$（向量个数）；相关 $\Longleftrightarrow r(A)<m$。</p>`,
        formulas: [
          { name: '线性相关定义', tex: R`\exists\ \text{不全为零的}\ k_i,\ \text{使}\ \sum_{i=1}^{m}k_i\alpha_i=0` },
          { name: '线性无关定义', tex: R`\sum_{i=1}^{m}k_i\alpha_i=0\ \Rightarrow\ k_1=\cdots=k_m=0` },
          { name: '秩判定', tex: R`\alpha_1,\cdots,\alpha_m\ \text{无关}\ \Longleftrightarrow\ r(A)=m` },
          { name: '含零向量', tex: R`\text{向量组含零向量}\ \Rightarrow\ \text{必线性相关}` },
          { name: '个数超维数', tex: R`m>n\ \Rightarrow\ n\ \text{维向量组}\ \alpha_1,\cdots,\alpha_m\ \text{必相关}` },
          { name: '两向量情形', tex: R`\alpha,\beta\ \text{相关}\ \Longleftrightarrow\ \text{对应分量成比例}` },
          { name: '部分与整体', tex: R`\text{部分相关}\Rightarrow\text{整体相关};\qquad \text{整体无关}\Rightarrow\text{部分无关}` }
        ],
        example: {
          q: R`判断 $\alpha_1=(1,2)$，$\alpha_2=(2,4)$ 的线性相关性。`,
          steps: [
            { why: '两个向量，直接看是否成比例', tex: R`\alpha_2=(2,4)=2(1,2)=2\alpha_1` },
            { why: '找到不全为零的系数使线性组合为零', tex: R`2\alpha_1-\alpha_2=0` },
            { why: '系数 (2,−1) 不全为零，符合线性相关定义', tex: R`\text{故}\ \alpha_1,\alpha_2\ \text{线性相关}`, final: true }
          ]
        },
        traps: [
          R`线性相关是「<strong>存在不全为零</strong>的系数」，不是「所有系数都不为零」。`,
          R`线性无关是「<strong>只能全为零</strong>」，不是「系数全不为零」。这两句最容易记反。`,
          R`含零向量必相关，但<strong>不含</strong>零向量未必无关。`,
          R`「个数 > 维数必相关」中，个数指向量<strong>几个</strong>，维数指每个向量<strong>几个分量</strong>。`,
          R`部分相关推整体相关，方向不能反；整体无关推部分无关。`
        ],
        tip: '判相关性先看三件事：有没有零向量、个数是否超维数、两向量是否成比例。三条都不中再算秩。'
      },
      {
        id: 'c9p2', title: '极大线性无关组与向量组的秩', level: '理解',
        body: R`<p><strong>极大线性无关组</strong>：向量组中一个<strong>无关</strong>的部分组，且再添进任何一个原向量都会变得相关。它不唯一，但所含<strong>向量个数唯一</strong>。</p>
<p><strong>向量组的秩</strong> = 极大线性无关组所含向量的个数。</p>
<p><strong>核心定理</strong>：矩阵的秩 = 其<strong>行向量组的秩</strong> = 其<strong>列向量组的秩</strong>。三者相等，这是把「向量组问题」翻译成「矩阵求秩问题」的桥梁。</p>
<p><strong>求极大无关组的操作法</strong>：把向量<strong>按列</strong>排成矩阵，作<strong>初等行变换</strong>化行阶梯形，<strong>主元所在的列</strong>对应的原向量就构成一个极大无关组。</p>
<p>注意：只能做<strong>行</strong>变换（保持列之间的线性关系），若做了列变换就不能直接读列号。</p>`,
        formulas: [
          { name: '三秩相等', tex: R`r(A)=\text{行向量组的秩}=\text{列向量组的秩}` },
          { name: '向量组秩的范围', tex: R`r(\alpha_1,\cdots,\alpha_m)\le\min(m,n)` },
          { name: '无关与秩', tex: R`\text{向量组无关}\ \Longleftrightarrow\ \text{秩}=\text{向量个数}` },
          { name: '等价向量组', tex: R`\text{两向量组可互相线性表示}\ \Rightarrow\ \text{秩相等}` }
        ],
        example: {
          q: R`求向量组 $\alpha_1=(1,2,1)$，$\alpha_2=(2,4,2)$，$\alpha_3=(1,1,1)$ 的秩与一个极大线性无关组。`,
          steps: [
            { why: '按列排成矩阵', tex: R`A=\begin{pmatrix}1&2&1\\2&4&1\\1&2&1\end{pmatrix}` },
            { why: '行变换：r₂−2r₁，r₃−r₁', tex: R`\begin{pmatrix}1&2&1\\0&0&-1\\0&0&0\end{pmatrix}` },
            { why: '主元在第 1 列与第 3 列，非零行 2 行', tex: R`r(A)=2` },
            { why: '主元列对应的原向量即为极大无关组', tex: R`\text{秩为}\ 2,\ \text{极大无关组可取}\ \alpha_1,\alpha_3`, final: true }
          ]
        },
        traps: [
          R`极大无关组<strong>不唯一</strong>，但个数（秩）唯一。选择题问「个数」时答秩。`,
          R`求极大无关组要把向量<strong>按列</strong>排，然后只做<strong>行</strong>变换。`,
          R`$\alpha_2=2\alpha_1$ 时 $\alpha_2$ 是「多余」的，不能进极大无关组。`,
          R`向量组的秩不超过向量个数，也不超过维数。`
        ],
        tip: '向量组的秩就是矩阵的秩。所有向量组的题都可以翻译成「排成矩阵求秩」来做。'
      },
      {
        id: 'c9p3', title: '齐次线性方程组：解的判定与基础解系', level: '掌握',
        body: R`<p>齐次方程组 $Ax=0$（$A$ 为 $m\times n$，$n$ 是<strong>未知量个数</strong>）<strong>永远有零解</strong>，问题只在于有没有非零解。</p>
<p><strong>判定表（背死）</strong>：</p>
<ul>
<li>$r(A)=n$ $\Rightarrow$ <strong>只有零解</strong>；</li>
<li>$r(A)<n$ $\Rightarrow$ <strong>有非零解</strong>（无穷多解）。</li>
</ul>
<p>特别地，当 $A$ 是<strong>方阵</strong>时：只有零解 $\Longleftrightarrow |A|\ne 0$；有非零解 $\Longleftrightarrow |A|=0$。</p>
<p>当<strong>方程个数 $m$ < 未知量个数 $n$</strong> 时，必有 $r(A)\le m<n$，所以<strong>一定有非零解</strong>。</p>
<p><strong>基础解系</strong>：解集的一个极大无关组，含 $\boxed{n-r(A)}$ 个解向量。通解为</p>
<p>$$x=k_1\xi_1+k_2\xi_2+\cdots+k_{n-r}\xi_{n-r}\quad(k_i\ \text{为任意常数})$$</p>
<p><strong>求基础解系步骤</strong>：化行阶梯形 → 确定 $r$ 个主变量与 $n-r$ 个<strong>自由变量</strong> → 让自由变量依次取 $(1,0,\cdots,0)$、$(0,1,\cdots,0)$… → 回代求出主变量 → 得到 $n-r$ 个解向量。</p>`,
        formulas: [
          { name: '只有零解', tex: R`Ax=0\ \text{只有零解}\ \Longleftrightarrow\ r(A)=n` },
          { name: '有非零解', tex: R`Ax=0\ \text{有非零解}\ \Longleftrightarrow\ r(A)<n` },
          { name: '方阵情形', tex: R`A\ \text{为}\ n\ \text{阶}:\quad \text{有非零解}\ \Longleftrightarrow\ |A|=0` },
          { name: '方程少于未知量', tex: R`m<n\ \Rightarrow\ Ax=0\ \text{必有非零解}` },
          { name: '基础解系个数', tex: R`\text{基础解系含}\ n-r(A)\ \text{个解向量}` },
          { name: '齐次通解', tex: R`x=k_1\xi_1+\cdots+k_{n-r}\xi_{n-r},\quad k_i\in\mathbb{R}` },
          { name: '解的封闭性', tex: R`Ax_1=0,\ Ax_2=0\ \Rightarrow\ A(k_1x_1+k_2x_2)=0` }
        ],
        example: {
          q: R`设 $A$ 为 $3\times 4$ 矩阵且 $r(A)=2$，问 $Ax=0$ 的基础解系含几个解向量？`,
          steps: [
            { why: '确定未知量个数 n：A 的列数即 n', tex: R`n=4` },
            { why: '比较秩与 n', tex: R`r(A)=2<4=n\ \Rightarrow\ \text{有非零解}` },
            { why: '基础解系个数 = n − r(A)', tex: R`n-r(A)=4-2=2`, final: true }
          ]
        },
        traps: [
          R`$n$ 是<strong>未知量个数</strong>（$A$ 的<strong>列数</strong>），不是方程个数。这是本章第一大坑。`,
          R`齐次方程组<strong>不可能无解</strong>，零解永远存在，所以「无解」选项一律排除。`,
          R`基础解系含 $n-r$ 个向量，<strong>不是</strong> $r$ 个，也不是 $m-r$ 个。`,
          R`$r(A)=n$ 是只有零解，$r(A)<n$ 才有非零解，等号位置别记错。`
        ],
        tip: '齐次组只问一句：r 和 n（列数）谁大？相等只有零解，r 小就有非零解，差几个就有几个基础解向量。'
      },
      {
        id: 'c9p4', title: '非齐次线性方程组：解的判定与结构', level: '掌握',
        body: R`<p>非齐次方程组 $Ax=b$（$b\ne 0$）可能<strong>无解</strong>，这是与齐次的根本区别。判定要比较<strong>系数矩阵的秩</strong>与<strong>增广矩阵的秩</strong>。</p>
<p><strong>判定表（三种情形，必背）</strong>：</p>
<ul>
<li>$r(A)\ne r(A\mid b)$ $\Rightarrow$ <strong>无解</strong>（此时必有 $r(A\mid b)=r(A)+1$）；</li>
<li>$r(A)=r(A\mid b)=n$ $\Rightarrow$ <strong>唯一解</strong>；</li>
<li>$r(A)=r(A\mid b)<n$ $\Rightarrow$ <strong>无穷多解</strong>。</li>
</ul>
<p><strong>解的结构定理</strong>：非齐次通解 = <strong>一个特解</strong> + <strong>对应齐次组的通解</strong>：</p>
<p>$$x=\eta_0+k_1\xi_1+\cdots+k_{n-r}\xi_{n-r}$$</p>
<p>其中 $\eta_0$ 是 $Ax=b$ 的任一特解，$\xi_i$ 是 $Ax=0$ 的基础解系。</p>
<p><strong>解的性质</strong>：两个非齐次解之<strong>差</strong>是齐次组的解；非齐次解<strong>加</strong>齐次解仍是非齐次解。但两个非齐次解之<strong>和</strong>一般<strong>不是</strong>解。</p>
<p><strong>求通解步骤</strong>：写增广矩阵 → 行变换化行最简形 → 判秩定解的情况 → 自由变量取 0 求特解 → 求齐次基础解系 → 拼装。</p>`,
        formulas: [
          { name: '无解', tex: R`r(A)\ne r(A\mid b)\ \Longleftrightarrow\ Ax=b\ \text{无解}` },
          { name: '唯一解', tex: R`r(A)=r(A\mid b)=n\ \Longleftrightarrow\ \text{唯一解}` },
          { name: '无穷多解', tex: R`r(A)=r(A\mid b)<n\ \Longleftrightarrow\ \text{无穷多解}` },
          { name: '有解的统一条件', tex: R`Ax=b\ \text{有解}\ \Longleftrightarrow\ r(A)=r(A\mid b)` },
          { name: '解的结构', tex: R`x=\eta_0+k_1\xi_1+\cdots+k_{n-r}\xi_{n-r}` },
          { name: '解的差', tex: R`A\eta_1=b,\ A\eta_2=b\ \Rightarrow\ A(\eta_1-\eta_2)=0` },
          { name: '非齐次加齐次', tex: R`A\eta=b,\ A\xi=0\ \Rightarrow\ A(\eta+\xi)=b` },
          { name: '自由变量个数', tex: R`\text{自由变量个数}=n-r(A)` }
        ],
        example: {
          q: R`讨论方程组 $\begin{cases}x+y=2\\2x+2y=4\end{cases}$ 的解的情况，并写出通解。`,
          steps: [
            { why: '写增广矩阵并行变换', tex: R`(A\mid b)=\begin{pmatrix}1&1&2\\2&2&4\end{pmatrix}\xrightarrow{r_2-2r_1}\begin{pmatrix}1&1&2\\0&0&0\end{pmatrix}` },
            { why: '读秩：r(A)=1，r(A|b)=1，未知量 n=2', tex: R`r(A)=r(A\mid b)=1<2=n` },
            { why: '判定：秩相等但小于 n，故有无穷多解', tex: R`\text{无穷多解}` },
            { why: '取自由变量 y=0 得特解', tex: R`\eta_0=(2,0)^{T}` },
            { why: '对应齐次方程 x+y=0，基础解系取 ξ=(−1,1)ᵀ', tex: R`\xi=(-1,1)^{T}` },
            { why: '拼装通解', tex: R`x=\begin{pmatrix}2\\0\end{pmatrix}+k\begin{pmatrix}-1\\1\end{pmatrix},\quad k\in\mathbb{R}`, final: true }
          ]
        },
        traps: [
          R`无解的条件是 $r(A)\ne r(A\mid b)$，<strong>不是</strong> $r(A)<n$。$r(A)<n$ 且秩相等时是无穷多解。`,
          R`唯一解要求秩<strong>等于 n</strong>，只写「秩相等」不够。`,
          R`通解必须<strong>带任意常数 k</strong>，只写特解不算通解。`,
          R`两个非齐次解相加<strong>不是</strong>解（会得到 $2b$），相减才是齐次解。`,
          R`基础解系来自<strong>齐次</strong>组 $Ax=0$，不是从 $Ax=b$ 求。`
        ],
        tip: '非齐次判定两步：先看两个秩是否相等（决定有没有解），再看秩是否等于 n（决定唯一还是无穷多）。'
      }
    ],
    drill: [
      { id: 'c9q1', type: 'choice', point: 'c9p1',
        q: R`向量组 $\alpha_1,\cdots,\alpha_m$ 线性相关的定义是（　）`,
        opts: [R`存在不全为零的 $k_i$ 使 $\sum k_i\alpha_i=0$`, R`对任意 $k_i$ 都有 $\sum k_i\alpha_i=0$`, R`所有 $k_i$ 都不为零时 $\sum k_i\alpha_i=0$`, R`只有 $k_i$ 全为零时 $\sum k_i\alpha_i=0$`], ans: 0,
        sol: R`线性相关 = <strong>存在不全为零</strong>的系数使组合为零；最后一项是线性<strong>无关</strong>的定义。` },
      { id: 'c9q2', type: 'choice', point: 'c9p1',
        q: R`向量 $\alpha_1=(1,2)$，$\alpha_2=(2,4)$ 的线性相关性是（　）`,
        opts: [R`线性相关`, R`线性无关`, R`无法判断`, R`正交`], ans: 0,
        sol: R`$\alpha_2=2\alpha_1$，对应分量成比例，故线性相关（$2\alpha_1-\alpha_2=0$，系数不全为零）。` },
      { id: 'c9q3', type: 'choice', point: 'c9p3',
        q: R`$n$ 元齐次线性方程组 $Ax=0$ 只有零解的充要条件是（　）`,
        opts: [R`$r(A)=n$`, R`$r(A)<n$`, R`$r(A)=0$`, R`$r(A)=m$`], ans: 0,
        sol: R`$r(A)=n$（列满秩）时只有零解；$r(A)<n$ 时有非零解。$n$ 是未知量个数即 $A$ 的列数。` },
      { id: 'c9q4', type: 'choice', point: 'c9p4',
        q: R`非齐次线性方程组 $Ax=b$ 有解的充要条件是（　）`,
        opts: [R`$r(A)=r(A\mid b)$`, R`$r(A)<r(A\mid b)$`, R`$r(A)=n$`, R`$|A|\ne 0$`], ans: 0,
        sol: R`有解 $\Longleftrightarrow$ 系数矩阵与增广矩阵<strong>同秩</strong>。同秩且等于 $n$ 时唯一解，同秩且小于 $n$ 时无穷多解。` },
      { id: 'c9q5', type: 'fill', point: 'c9p3',
        q: R`设 $A$ 为 $3\times 4$ 矩阵且 $r(A)=2$，则 $Ax=0$ 的基础解系含 ______ 个解向量。`,
        ans: '2', accept: ['2'],
        sol: R`未知量个数 $n=4$（列数），基础解系含 $n-r(A)=4-2=2$ 个解向量。` },
      { id: 'c9q6', type: 'choice', point: 'c9p1',
        q: R`下列说法正确的是（　）`,
        opts: [R`含零向量的向量组必线性相关`, R`不含零向量的向量组必线性无关`, R`线性无关的向量组可以含零向量`, R`两个向量线性无关当且仅当它们成比例`], ans: 0,
        sol: R`含零向量时取该向量系数为 1、其余为 0 即得零组合，故必相关。成比例是<strong>相关</strong>的条件。` },
      { id: 'c9q7', type: 'choice', point: 'c9p1',
        q: R`$n+1$ 个 $n$ 维向量组成的向量组（　）`,
        opts: [R`必线性相关`, R`必线性无关`, R`可能相关也可能无关`, R`必两两正交`], ans: 0,
        sol: R`向量个数 $n+1$ 大于维数 $n$，排成 $n\times(n+1)$ 矩阵后秩 $\le n<n+1$，故必线性相关。` },
      { id: 'c9q8', type: 'choice', point: 'c9p4',
        q: R`非齐次线性方程组 $Ax=b$ 的通解结构是（　）`,
        opts: [R`一个特解 + 对应齐次组的通解`, R`对应齐次组的通解`, R`两个特解之和`, R`任意一个解`], ans: 0,
        sol: R`解的结构定理：$x=\eta_0+\sum k_i\xi_i$，其中 $\eta_0$ 为非齐次特解，$\xi_i$ 为齐次基础解系。` },
      { id: 'c9q9', type: 'choice', point: 'c9p4',
        q: R`设 $A$ 为 $n$ 阶方阵，$Ax=b$ 有唯一解的充要条件是（　）`,
        opts: [R`$r(A)=r(A\mid b)=n$`, R`$r(A)=r(A\mid b)<n$`, R`$r(A)\ne r(A\mid b)$`, R`$r(A)<n$`], ans: 0,
        sol: R`两个秩相等保证有解，且都等于未知量个数 $n$ 时解唯一。小于 $n$ 则是无穷多解。` },
      { id: 'c9q10', type: 'choice', point: 'c9p4',
        q: R`$Ax=b$ 有无穷多解的充要条件是（　）`,
        opts: [R`$r(A)=r(A\mid b)<n$`, R`$r(A)=r(A\mid b)=n$`, R`$r(A)\ne r(A\mid b)$`, R`$r(A)=0$`], ans: 0,
        sol: R`秩相等（有解）且小于未知量个数 $n$（存在自由变量）时，有无穷多解，自由变量个数为 $n-r$。` }
    ]
  });
})();
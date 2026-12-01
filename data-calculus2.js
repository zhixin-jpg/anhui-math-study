/* 微积分（考纲四～六章）：不定积分、定积分、多元函数的微积分 */
(function () {
  var R = String.raw;
  window.AH = window.AH || { chapters: [] };

  /* ============================ 四、不定积分 ============================ */
  window.AH.chapters.push({
    id: 'c4', part: 'calculus', no: '四', name: '不定积分',
    score: '约 16 分', freq: '积分计算每年 2～3 题',
    desc: '求导的逆运算。这一章不考证明，只考「能不能算出来」。基本公式背熟 + 凑微分练熟 + 分部积分选对 u，三类题就全覆盖了。',
    syllabus: [
      '不定积分的概念与性质，原函数存在定理',
      '不定积分的基本公式',
      '第一类换元法与第二类换元法',
      '分部积分法',
      '简单有理函数的积分'
    ],
    points: [
      {
        id: 'c4p1', title: '原函数、不定积分与基本公式', level: '掌握',
        body: R`<p>若 $F'(x)=f(x)$，称 $F$ 是 $f$ 的一个<strong>原函数</strong>。原函数不唯一，彼此相差一个常数，全体原函数记作 $\int f(x)\,\mathrm{d}x=F(x)+C$。</p>
<p><strong>原函数存在定理</strong>：$f$ 在区间上<strong>连续</strong> $\Rightarrow$ $f$ 在该区间上一定存在原函数。注意反过来不成立，有原函数不一定连续。</p>
<p><strong>两条性质</strong>（考试常以选择形式出现）：求导与积分互为逆运算，但顺序不同结果差一个 $C$：</p>
<ul><li>先积后导：$\frac{\mathrm{d}}{\mathrm{d}x}\int f(x)\,\mathrm{d}x=f(x)$，<strong>没有 C</strong>；</li><li>先导后积：$\int f'(x)\,\mathrm{d}x=f(x)+C$，<strong>必须带 C</strong>。</li></ul>
<p>基本公式就是把求导公式表倒着读一遍。下面这张表必须默写到零错误，尤其是 $\frac{1}{x}$、$\frac{1}{1+x^2}$、$\frac{1}{\sqrt{1-x^2}}$ 这三个最容易记混的。</p>`,
        formulas: [
          { name: '幂函数', tex: R`\int x^{\alpha}\,\mathrm{d}x=\frac{x^{\alpha+1}}{\alpha+1}+C\quad(\alpha\ne -1)`, note: '指数加一，再除以新指数' },
          { name: '倒数', tex: R`\int\frac{1}{x}\,\mathrm{d}x=\ln|x|+C`, note: '绝对值不能丢' },
          { name: '指数', tex: R`\int e^x\,\mathrm{d}x=e^x+C;\qquad \int a^x\,\mathrm{d}x=\frac{a^x}{\ln a}+C` },
          { name: '正余弦', tex: R`\int\sin x\,\mathrm{d}x=-\cos x+C;\qquad \int\cos x\,\mathrm{d}x=\sin x+C`, note: '积 sin 出负号' },
          { name: '正切余切平方', tex: R`\int\sec^2 x\,\mathrm{d}x=\tan x+C;\qquad \int\csc^2 x\,\mathrm{d}x=-\cot x+C` },
          { name: '反正切型', tex: R`\int\frac{\mathrm{d}x}{1+x^2}=\arctan x+C;\qquad \int\frac{\mathrm{d}x}{a^2+x^2}=\frac{1}{a}\arctan\frac{x}{a}+C` },
          { name: '反正弦型', tex: R`\int\frac{\mathrm{d}x}{\sqrt{1-x^2}}=\arcsin x+C;\qquad \int\frac{\mathrm{d}x}{\sqrt{a^2-x^2}}=\arcsin\frac{x}{a}+C` },
          { name: '对数型（常用补充）', tex: R`\int\frac{\mathrm{d}x}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C` },
          { name: '线性性质', tex: R`\int[k_1 f(x)+k_2 g(x)]\,\mathrm{d}x=k_1\int f(x)\,\mathrm{d}x+k_2\int g(x)\,\mathrm{d}x` },
          { name: '互逆关系', tex: R`\frac{\mathrm{d}}{\mathrm{d}x}\int f(x)\,\mathrm{d}x=f(x);\qquad \int f'(x)\,\mathrm{d}x=f(x)+C` }
        ],
        example: {
          q: R`求 $\displaystyle\int\left(3x^2-\frac{2}{x}+e^x\right)\mathrm{d}x$。`,
          steps: [
            { why: '用线性性质拆成三项，各自套基本公式', tex: R`=3\int x^2\,\mathrm{d}x-2\int\frac{1}{x}\,\mathrm{d}x+\int e^x\,\mathrm{d}x` },
            { why: '幂函数指数加一除以新指数；倒数出 ln|x|；指数函数部分原样', tex: R`=3\cdot\frac{x^3}{3}-2\ln|x|+e^x+C` },
            { why: '合并同类系数，三个 C 合成一个 C', tex: R`=x^3-2\ln|x|+e^x+C`, final: true }
          ]
        },
        traps: [
          R`答案漏掉 $+C$ 直接扣分，这是本章最常见的失分点，写完一定回头检查。`,
          R`$\int\frac{1}{x}\mathrm{d}x=\ln|x|+C$ 的绝对值不能省，$x<0$ 时 $\ln x$ 无意义。`,
          R`$\int\sin x\,\mathrm{d}x=-\cos x+C$，负号别丢；求导才是 $(\sin x)'=\cos x$。`,
          R`$\int\frac{\mathrm{d}x}{1+x^2}$ 是 $\arctan x$，$\int\frac{\mathrm{d}x}{\sqrt{1-x^2}}$ 才是 $\arcsin x$，看有没有根号。`
        ],
        tip: '不定积分做完只有一个自检办法：把答案求导，能不能变回被积函数。三十秒就能验，务必养成习惯。'
      },
      {
        id: 'c4p2', title: '第一类换元法（凑微分）', level: '掌握',
        body: R`<p>核心思想：把被积式凑成 $f(\varphi(x))\varphi'(x)\,\mathrm{d}x$ 的形状，令 $u=\varphi(x)$ 后变成 $\int f(u)\,\mathrm{d}u$ 这个会算的积分。</p>
<p><strong>识别口诀</strong>：看到「复合函数 × 内层的导数（差个常数倍没关系）」就凑微分。常数倍可以随便提到积分号外面补。</p>
<p><strong>必须形成条件反射的十组凑法</strong>，考试 80% 的积分题都在这里面：</p>
<ul>
<li>$x\,\mathrm{d}x=\frac{1}{2}\mathrm{d}(x^2)$ —— 见到 $x$ 乘一个含 $x^2$ 的函数；</li>
<li>$\frac{\mathrm{d}x}{x}=\mathrm{d}(\ln x)$ —— 见到 $\ln x$ 与 $\frac{1}{x}$ 同时出现；</li>
<li>$\frac{\mathrm{d}x}{\sqrt{x}}=2\,\mathrm{d}(\sqrt{x})$；</li>
<li>$e^x\,\mathrm{d}x=\mathrm{d}(e^x)$；</li>
<li>$\cos x\,\mathrm{d}x=\mathrm{d}(\sin x)$，$\sin x\,\mathrm{d}x=-\mathrm{d}(\cos x)$；</li>
<li>$\sec^2 x\,\mathrm{d}x=\mathrm{d}(\tan x)$；</li>
<li>$\frac{\mathrm{d}x}{1+x^2}=\mathrm{d}(\arctan x)$；</li>
<li>$\frac{\mathrm{d}x}{\sqrt{1-x^2}}=\mathrm{d}(\arcsin x)$；</li>
<li>$\mathrm{d}x=\frac{1}{a}\mathrm{d}(ax+b)$ —— 处理 $\sin 3x$、$e^{2x}$ 这类线性内层；</li>
<li>$-\frac{\mathrm{d}x}{x^2}=\mathrm{d}\left(\frac{1}{x}\right)$。</li>
</ul>`,
        formulas: [
          { name: '第一类换元公式', tex: R`\int f(\varphi(x))\varphi'(x)\,\mathrm{d}x=\left[\int f(u)\,\mathrm{d}u\right]_{u=\varphi(x)}` },
          { name: '线性内层（最常用）', tex: R`\int f(ax+b)\,\mathrm{d}x=\frac{1}{a}F(ax+b)+C`, note: '内层是一次式，直接除以系数' },
          { name: '幂型凑法', tex: R`\int x^{n-1}f(x^n)\,\mathrm{d}x=\frac{1}{n}\int f(u)\,\mathrm{d}u\quad(u=x^n)` },
          { name: '对数凑法', tex: R`\int\frac{f(\ln x)}{x}\,\mathrm{d}x=\int f(u)\,\mathrm{d}u\quad(u=\ln x)` },
          { name: '正切积分', tex: R`\int\tan x\,\mathrm{d}x=-\ln|\cos x|+C;\qquad \int\cot x\,\mathrm{d}x=\ln|\sin x|+C` }
        ],
        example: {
          q: R`求 $\displaystyle\int x e^{x^2}\,\mathrm{d}x$。`,
          steps: [
            { why: '识别结构：外层是指数函数，内层是 x 的平方，而 x 恰好是内层导数的一半', tex: R`x\,\mathrm{d}x=\frac{1}{2}\mathrm{d}(x^2)` },
            { why: '凑微分，把 x dx 换成 d(x²) 的一半', tex: R`\int x e^{x^2}\,\mathrm{d}x=\frac{1}{2}\int e^{x^2}\,\mathrm{d}(x^2)` },
            { why: '令 u 等于 x 的平方，变成最基本的指数函数积分', tex: R`=\frac{1}{2}\int e^u\,\mathrm{d}u=\frac{1}{2}e^u+C` },
            { why: '回代 u=x²，别忘了 +C', tex: R`=\frac{1}{2}e^{x^2}+C`, final: true }
          ]
        },
        traps: [
          R`凑微分后系数要配平：$\int\cos 3x\,\mathrm{d}x=\frac{1}{3}\sin 3x+C$，不是 $\sin 3x+C$。求导验一下立刻发现。`,
          R`换元后一定要<strong>回代成 x</strong>，答案里留着 u 等于没做完。`,
          R`$\int\frac{\mathrm{d}x}{x\ln x}$ 要凑 $u=\ln x$ 而不是 $u=x$，得 $\ln|\ln x|+C$。`,
          R`$\int\sin^2 x\,\mathrm{d}x$ 不能凑微分，必须先用降幂公式 $\sin^2 x=\frac{1-\cos 2x}{2}$。`
        ],
        tip: '凑微分就是「找导数」。先问自己：式子里有没有某个东西，它的导数（差常数倍）也在式子里？有就凑它。'
      },
      {
        id: 'c4p3', title: '第二类换元法（三角代换与根式代换）', level: '掌握',
        body: R`<p>当被积函数含根式而凑微分失效时，<strong>主动设 x 等于一个新函数</strong>把根号去掉。这就是第二类换元：$x=\psi(t)$，$\mathrm{d}x=\psi'(t)\,\mathrm{d}t$。</p>
<p><strong>三种三角代换，看根号里的形状对号入座</strong>：</p>
<ul>
<li>$\sqrt{a^2-x^2}$ → 令 $x=a\sin t$，根式变 $a\cos t$；</li>
<li>$\sqrt{a^2+x^2}$ → 令 $x=a\tan t$，根式变 $a\sec t$；</li>
<li>$\sqrt{x^2-a^2}$ → 令 $x=a\sec t$，根式变 $a\tan t$。</li>
</ul>
<p><strong>简单根式代换</strong>：含 $\sqrt[n]{ax+b}$ 时直接令 $t=\sqrt[n]{ax+b}$，反解出 $x$ 再求 $\mathrm{d}x$，往往比三角代换更快。考试里出现的根式积分基本都能用这一招解决。</p>
<p>换元三件事必须同时换：<strong>被积函数、微分 dx、（定积分还要换）上下限</strong>。最后回代时可以用直角三角形辅助图找 $\sin t$、$\tan t$ 与 $x$ 的关系。</p>`,
        formulas: [
          { name: '第二类换元公式', tex: R`\int f(x)\,\mathrm{d}x=\int f(\psi(t))\psi'(t)\,\mathrm{d}t\quad(x=\psi(t))` },
          { name: '平方差型', tex: R`\sqrt{a^2-x^2}\ \Rightarrow\ x=a\sin t,\quad \mathrm{d}x=a\cos t\,\mathrm{d}t` },
          { name: '平方和型', tex: R`\sqrt{a^2+x^2}\ \Rightarrow\ x=a\tan t,\quad \mathrm{d}x=a\sec^2 t\,\mathrm{d}t` },
          { name: '根式代换', tex: R`\sqrt[n]{ax+b}\ \Rightarrow\ t=\sqrt[n]{ax+b},\quad x=\frac{t^n-b}{a}` },
          { name: '常用结论', tex: R`\int\frac{\mathrm{d}x}{\sqrt{x^2+a^2}}=\ln\left(x+\sqrt{x^2+a^2}\right)+C` }
        ],
        example: {
          q: R`求 $\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{x}}$。`,
          steps: [
            { why: '根式代换：令 t=√x，则 x=t²，dx=2t dt', tex: R`t=\sqrt{x},\quad x=t^2,\quad \mathrm{d}x=2t\,\mathrm{d}t` },
            { why: '代入后分母变成 1+t，分子是 2t，成为有理式', tex: R`\int\frac{2t}{1+t}\,\mathrm{d}t` },
            { why: '假分式化真分式：分子凑出分母', tex: R`\frac{2t}{1+t}=\frac{2(t+1)-2}{1+t}=2-\frac{2}{1+t}` },
            { why: '逐项积分', tex: R`=2t-2\ln|1+t|+C` },
            { why: '回代 t=√x（√x≥0，绝对值可去）', tex: R`=2\sqrt{x}-2\ln(1+\sqrt{x})+C`, final: true }
          ]
        },
        traps: [
          R`换元只换了被积函数、忘记换 $\mathrm{d}x$，是本章最严重的错误，结果全错。`,
          R`$\sqrt{a^2-x^2}$ 用 $x=a\sin t$，$\sqrt{x^2-a^2}$ 用 $x=a\sec t$，两者不能互换。`,
          R`回代时 $\ln|1+t|$ 里的 $t$ 要换回 $\sqrt{x}$，不能停在 $t$。`,
          R`不定积分换元<strong>不换上下限</strong>（本来就没有），只有定积分才换限，别混。`
        ],
        tip: '看到根号先想「能不能凑微分」，凑不出来再上代换。含 √x 直接令 t=√x，比三角代换省一半时间。'
      },
      {
        id: 'c4p4', title: '分部积分法', level: '掌握',
        body: R`<p>公式来自乘积求导法则的移项：$\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$。目标是<strong>把难的积分换成简单的积分</strong>。</p>
<p><strong>选 u 的顺序口诀「反 对 幂 指 三」</strong>（反三角、对数、幂函数、指数、三角）：排在前面的优先当 $u$（要留着求导的那个），排在后面的凑进 $\mathrm{d}v$。</p>
<ul>
<li>$\int x e^x\,\mathrm{d}x$：幂在指前 → $u=x$，$\mathrm{d}v=e^x\mathrm{d}x$；</li>
<li>$\int x\cos x\,\mathrm{d}x$：幂在三前 → $u=x$，$\mathrm{d}v=\cos x\,\mathrm{d}x$；</li>
<li>$\int x\ln x\,\mathrm{d}x$：对在幂前 → $u=\ln x$，$\mathrm{d}v=x\,\mathrm{d}x$；</li>
<li>$\int\ln x\,\mathrm{d}x$、$\int\arctan x\,\mathrm{d}x$：只有一个函数，直接令它为 $u$，$\mathrm{d}v=\mathrm{d}x$。</li>
</ul>
<p>幂函数乘指数或三角时，$u=x^n$ 每分部一次幂次降一，$n$ 次后归零，所以<strong>要连续分部 n 次</strong>。</p>`,
        formulas: [
          { name: '分部积分公式', tex: R`\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u` },
          { name: '展开写法', tex: R`\int u v'\,\mathrm{d}x=uv-\int u'v\,\mathrm{d}x` },
          { name: '幂乘指数', tex: R`\int x e^x\,\mathrm{d}x=(x-1)e^x+C` },
          { name: '幂乘三角', tex: R`\int x\cos x\,\mathrm{d}x=x\sin x+\cos x+C` },
          { name: '对数单独', tex: R`\int\ln x\,\mathrm{d}x=x\ln x-x+C` },
          { name: '反正切单独', tex: R`\int\arctan x\,\mathrm{d}x=x\arctan x-\frac{1}{2}\ln(1+x^2)+C` },
          { name: '二次分部', tex: R`\int x^2 e^x\,\mathrm{d}x=(x^2-2x+2)e^x+C` }
        ],
        example: {
          q: R`求 $\displaystyle\int x\ln x\,\mathrm{d}x$。`,
          steps: [
            { why: '按「反对幂指三」，对数排在幂前，取 u=ln x', tex: R`u=\ln x,\quad \mathrm{d}v=x\,\mathrm{d}x\ \Rightarrow\ v=\frac{x^2}{2}` },
            { why: '套公式 uv − ∫v du', tex: R`=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac{1}{x}\,\mathrm{d}x` },
            { why: '约分后成为最简单的幂函数积分', tex: R`=\frac{x^2}{2}\ln x-\frac{1}{2}\int x\,\mathrm{d}x` },
            { why: '积出来并补 C', tex: R`=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C`, final: true }
          ]
        },
        traps: [
          R`$u$ 选反了会越算越复杂：$\int x e^x\mathrm{d}x$ 若取 $u=e^x$，会得到 $\int x^2 e^x\mathrm{d}x$，幂次反而升高。`,
          R`公式中间是<strong>减号</strong>：$uv-\int v\,\mathrm{d}u$，写成加号全错。`,
          R`$\int\ln x\,\mathrm{d}x$ 里 $\mathrm{d}v=\mathrm{d}x$，所以 $v=x$ 而不是 $1$。`,
          R`$\int x^2 e^x\mathrm{d}x$ 要分部<strong>两次</strong>，只做一次还剩 $\int x e^x\mathrm{d}x$ 没算完。`
        ],
        tip: '分部积分做完必求导验证。以 ∫x ln x dx 为例：(x²/2·ln x − x²/4)′ = x ln x + x/2 − x/2 = x ln x ✓。'
      },
      {
        id: 'c4p5', title: '简单有理函数的积分', level: '理解',
        body: R`<p>有理函数 = 多项式 ÷ 多项式。考纲只要求「简单」情形，处理路线固定三步：</p>
<ol>
<li><strong>假分式先做除法</strong>：分子次数 ≥ 分母次数时，先化成「多项式 + 真分式」；</li>
<li><strong>分母因式分解</strong>，把真分式拆成部分分式之和；</li>
<li>每一项套 $\int\frac{\mathrm{d}x}{x-a}=\ln|x-a|+C$ 或 $\int\frac{\mathrm{d}x}{(x-a)^n}$ 的幂公式。</li>
</ol>
<p><strong>分母是两个不同一次因式</strong>时，用待定系数或「代特殊值法」快速定系数：设 $\frac{1}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}$，两边乘分母后代 $x=a$ 得 $A$，代 $x=b$ 得 $B$。</p>
<p>若分母是<strong>不可约二次式</strong> $x^2+a^2$，直接套反正切公式；若分子恰是分母的导数（差常数倍），改用凑微分出对数。</p>`,
        formulas: [
          { name: '两一次因式', tex: R`\frac{1}{(x-a)(x-b)}=\frac{1}{a-b}\left(\frac{1}{x-a}-\frac{1}{x-b}\right)` },
          { name: '标准结论', tex: R`\int\frac{\mathrm{d}x}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C` },
          { name: '重因式', tex: R`\int\frac{\mathrm{d}x}{(x-a)^n}=\frac{(x-a)^{1-n}}{1-n}+C\quad(n\ne 1)` },
          { name: '分子是分母导数', tex: R`\int\frac{f'(x)}{f(x)}\,\mathrm{d}x=\ln|f(x)|+C` },
          { name: '二次不可约', tex: R`\int\frac{\mathrm{d}x}{x^2+a^2}=\frac{1}{a}\arctan\frac{x}{a}+C` }
        ],
        example: {
          q: R`求 $\displaystyle\int\frac{\mathrm{d}x}{x^2-4}$。`,
          steps: [
            { why: '分母因式分解为两个一次因式', tex: R`x^2-4=(x-2)(x+2)` },
            { why: '拆部分分式，代 x 等于 2 得 A 等于四分之一，代 x 等于负 2 得 B 等于负四分之一', tex: R`\frac{1}{(x-2)(x+2)}=\frac{1}{4}\left(\frac{1}{x-2}-\frac{1}{x+2}\right)` },
            { why: '两项各自积出对数', tex: R`=\frac{1}{4}\ln|x-2|-\frac{1}{4}\ln|x+2|+C` },
            { why: '对数相减合并成商', tex: R`=\frac{1}{4}\ln\left|\frac{x-2}{x+2}\right|+C`, final: true }
          ]
        },
        traps: [
          R`$\int\frac{\mathrm{d}x}{x^2-4}$ 出<strong>对数</strong>，$\int\frac{\mathrm{d}x}{x^2+4}$ 出<strong>反正切</strong>，一个减号决定两条路。`,
          R`$\frac{1}{2a}$ 里的 $a$ 是 $a^2=4$ 的 $a=2$，所以系数是 $\frac{1}{4}$，不是 $\frac{1}{2}$。`,
          R`分子次数不低于分母时必须先做多项式除法，直接拆部分分式会错。`,
          R`对数结果的绝对值不能省。`
        ],
        tip: '分母含 x² 时先看符号：加号走 arctan，减号走 ln。这一条判断能省掉整道题的推导。'
      }
    ],
    drill: [
      { id: 'c4q1', type: 'fill', point: 'c4p1',
        q: R`$\displaystyle\int x^3\,\mathrm{d}x=$ ______（含常数 $C$）。`,
        ans: 'x^4/4+C', accept: ['x^4/4+c', 'x^4/4', '\\frac{x^4}{4}+C', '(1/4)x^4+C'],
        sol: R`幂函数公式：指数加一得 $4$，再除以 $4$，$\int x^3\mathrm{d}x=\frac{x^4}{4}+C$。求导验证：$\left(\frac{x^4}{4}\right)'=x^3$ ✓。` },
      { id: 'c4q2', type: 'fill', point: 'c4p2',
        q: R`$\displaystyle\int\cos 3x\,\mathrm{d}x=$ ______。`,
        ans: '(1/3)sin3x+C', accept: ['(1/3)sin3x+c', 'sin3x/3+c', '\\frac{1}{3}\\sin 3x+C'],
        sol: R`线性内层凑微分：$\mathrm{d}x=\frac{1}{3}\mathrm{d}(3x)$，故 $=\frac{1}{3}\sin 3x+C$。求导验证：$\frac{1}{3}\cdot 3\cos 3x=\cos 3x$ ✓。` },
      { id: 'c4q3', type: 'fill', point: 'c4p2',
        q: R`$\displaystyle\int x e^{x^2}\,\mathrm{d}x=$ ______。`,
        ans: '(1/2)e^(x^2)+C', accept: ['(1/2)e^(x^2)+c', 'e^(x^2)/2+c', '\\frac{1}{2}e^{x^2}+C'],
        sol: R`$x\,\mathrm{d}x=\frac{1}{2}\mathrm{d}(x^2)$，凑微分得 $\frac{1}{2}\int e^{x^2}\mathrm{d}(x^2)=\frac{1}{2}e^{x^2}+C$。求导验证 ✓。` },
      { id: 'c4q4', type: 'choice', point: 'c4p1',
        q: R`$\displaystyle\int\frac{\mathrm{d}x}{1+x^2}=$（　）`,
        opts: [R`$\arctan x+C$`, R`$\arcsin x+C$`, R`$\ln(1+x^2)+C$`, R`$\frac{1}{2}\ln(1+x^2)+C$`], ans: 0,
        sol: R`分母无根号且为 $1+x^2$，套反正切公式得 $\arctan x+C$。若分母是 $\sqrt{1-x^2}$ 才是 $\arcsin x+C$。` },
      { id: 'c4q5', type: 'fill', point: 'c4p4',
        q: R`$\displaystyle\int x e^x\,\mathrm{d}x=$ ______。`,
        ans: '(x-1)e^x+C', accept: ['(x-1)e^x+c', 'xe^x-e^x+c', '(x-1)e^{x}+C'],
        sol: R`分部积分，$u=x$，$\mathrm{d}v=e^x\mathrm{d}x$：$=xe^x-\int e^x\mathrm{d}x=xe^x-e^x+C=(x-1)e^x+C$。求导验证：$e^x+(x-1)e^x=xe^x$ ✓。` },
      { id: 'c4q6', type: 'fill', point: 'c4p4',
        q: R`$\displaystyle\int\ln x\,\mathrm{d}x=$ ______。`,
        ans: 'xlnx-x+C', accept: ['xlnx-x+c', 'x\\ln x-x+C', 'xln(x)-x+c'],
        sol: R`令 $u=\ln x$，$\mathrm{d}v=\mathrm{d}x$ 则 $v=x$：$=x\ln x-\int x\cdot\frac{1}{x}\mathrm{d}x=x\ln x-x+C$。求导验证：$\ln x+1-1=\ln x$ ✓。` },
      { id: 'c4q7', type: 'choice', point: 'c4p5',
        q: R`$\displaystyle\int\frac{\mathrm{d}x}{x^2-4}=$（　）`,
        opts: [R`$\frac{1}{4}\ln\left|\frac{x-2}{x+2}\right|+C$`, R`$\frac{1}{2}\arctan\frac{x}{2}+C$`, R`$\frac{1}{2}\ln\left|\frac{x-2}{x+2}\right|+C$`, R`$\ln|x^2-4|+C$`], ans: 0,
        sol: R`$a=2$，套 $\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|$ 得系数 $\frac{1}{4}$。分母是减号所以出对数，不是 arctan。` },
      { id: 'c4q8', type: 'choice', point: 'c4p1',
        q: R`下列等式正确的是（　）`,
        opts: [R`$\frac{\mathrm{d}}{\mathrm{d}x}\int f(x)\,\mathrm{d}x=f(x)$`, R`$\frac{\mathrm{d}}{\mathrm{d}x}\int f(x)\,\mathrm{d}x=f(x)+C$`, R`$\int f'(x)\,\mathrm{d}x=f(x)$`, R`$\int f(x)\,\mathrm{d}x=f'(x)+C$`], ans: 0,
        sol: R`先积后导相互抵消，结果<strong>不带 C</strong>；先导后积 $\int f'(x)\mathrm{d}x=f(x)+C$ <strong>必须带 C</strong>。故只有第一项正确。` },
      { id: 'c4q9', type: 'fill', point: 'c4p2',
        q: R`$\displaystyle\int\tan x\,\mathrm{d}x=$ ______。`,
        ans: '-ln|cosx|+C', accept: ['-ln|cosx|+c', '-\\ln|\\cos x|+C', 'ln|secx|+c'],
        sol: R`$\tan x=\frac{\sin x}{\cos x}$，$\sin x\,\mathrm{d}x=-\mathrm{d}(\cos x)$，故 $=-\int\frac{\mathrm{d}(\cos x)}{\cos x}=-\ln|\cos x|+C$。` },
      { id: 'c4q10', type: 'fill', point: 'c4p1',
        q: R`$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{1-x^2}}=$ ______。`,
        ans: 'arcsinx+C', accept: ['arcsinx+c', '\\arcsin x+C', 'arcsin(x)+c'],
        sol: R`有根号且为 $1-x^2$，套反正弦公式得 $\arcsin x+C$。求导验证：$(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$ ✓。` }
    ]
  });

  /* ============================ 五、定积分 ============================ */
  window.AH.chapters.push({
    id: 'c5', part: 'calculus', no: '五', name: '定积分',
    score: '约 20 分', freq: '变上限求导 + 面积体积几乎必考',
    desc: '本章两个必考大题：变上限积分求导（常与极限结合）、平面图形的面积与旋转体体积。再加上对称性和广义积分两个小题，分值很集中。',
    syllabus: [
      '定积分的概念与性质',
      '变上限积分函数及其导数，微积分基本定理',
      '定积分的换元积分法与分部积分法',
      '无穷区间上的广义积分',
      '定积分的应用：平面图形的面积及平面图形绕坐标轴旋转一周所得旋转体的体积的计算'
    ],
    points: [
      {
        id: 'c5p1', title: '定积分的概念与性质', level: '掌握',
        body: R`<p>定积分 $\int_a^b f(x)\,\mathrm{d}x$ 是一个<strong>数</strong>（不是函数族，不带 C），几何上表示曲线与 $x$ 轴之间的<strong>代数面积</strong>：$x$ 轴上方计正，下方计负。</p>
<p><strong>必背性质</strong>：</p>
<ul>
<li>$\int_a^a f=0$；$\int_a^b f=-\int_b^a f$（交换上下限变号）；</li>
<li>线性：$\int_a^b(k_1f+k_2g)=k_1\int_a^b f+k_2\int_a^b g$；</li>
<li>区间可加：$\int_a^b=\int_a^c+\int_c^b$，$c$ 可以在区间外；</li>
<li>保号性：$f\ge 0$ 则 $\int_a^b f\ge 0$（$a<b$）；$f\le g$ 则积分也 $\le$；</li>
<li>估值：$m(b-a)\le\int_a^b f\le M(b-a)$；</li>
<li>积分中值定理：$f$ 连续则存在 $\xi\in[a,b]$ 使 $\int_a^b f=f(\xi)(b-a)$。</li>
</ul>
<p><strong>可积性</strong>：闭区间上连续 $\Rightarrow$ 可积；有界且只有有限个间断点 $\Rightarrow$ 可积。可积不一定连续。</p>`,
        formulas: [
          { name: '上下限', tex: R`\int_a^a f(x)\,\mathrm{d}x=0;\qquad \int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x` },
          { name: '区间可加', tex: R`\int_a^b f=\int_a^c f+\int_c^b f` },
          { name: '估值定理', tex: R`m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)` },
          { name: '积分中值定理', tex: R`\int_a^b f(x)\,\mathrm{d}x=f(\xi)(b-a),\quad \xi\in[a,b]` },
          { name: '几何意义', tex: R`\int_a^b f(x)\,\mathrm{d}x=\text{代数面积（上正下负）}` }
        ],
        example: {
          q: R`利用几何意义求 $\displaystyle\int_{-1}^{1}\sqrt{1-x^2}\,\mathrm{d}x$。`,
          steps: [
            { why: '识别曲线：y=√(1−x²) 即 x²+y²=1 的上半部分（y≥0）', tex: R`y=\sqrt{1-x^2}\ \Rightarrow\ x^2+y^2=1,\ y\ge 0` },
            { why: '积分区间 [−1,1] 恰好覆盖整个上半圆', tex: R`\text{图形为单位圆的上半圆}` },
            { why: '定积分等于该图形面积，半圆面积等于圆周率乘半径平方再除以二，半径为 1', tex: R`=\frac{1}{2}\pi\cdot 1^2=\frac{\pi}{2}`, final: true }
          ]
        },
        traps: [
          R`定积分是一个<strong>数</strong>，答案里出现 $+C$ 就是概念错误。`,
          R`$\int_a^b f$ 是代数面积，$f$ 有负值部分时<strong>不等于</strong>几何面积；求面积要 $\int|f|$。`,
          R`交换上下限必须变号，$\int_1^0=-\int_0^1$。`,
          R`可积 $\nRightarrow$ 连续；连续 $\Rightarrow$ 可积。方向别反。`
        ],
        tip: '被积函数是圆、直线这类熟悉图形时，先用几何意义秒杀，比硬算快得多。'
      },
      {
        id: 'c5p2', title: '变上限积分函数与微积分基本定理', level: '掌握',
        body: R`<p>把上限换成变量 $x$，$\Phi(x)=\int_a^x f(t)\,\mathrm{d}t$ 就成了一个<strong>函数</strong>。它是本章最高频考点。</p>
<p><strong>核心结论</strong>：$f$ 连续时 $\Phi'(x)=f(x)$。也就是说变上限积分正是 $f$ 的一个原函数——这就是<strong>原函数存在定理</strong>的来源。</p>
<p><strong>三层推广，考试就考后两层</strong>：</p>
<ul>
<li>上限是函数：$\frac{\mathrm{d}}{\mathrm{d}x}\int_a^{\varphi(x)}f(t)\,\mathrm{d}t=f(\varphi(x))\cdot\varphi'(x)$（<strong>链式，别漏乘导数</strong>）；</li>
<li>上下限都是函数：$\frac{\mathrm{d}}{\mathrm{d}x}\int_{\psi(x)}^{\varphi(x)}f(t)\,\mathrm{d}t=f(\varphi(x))\varphi'(x)-f(\psi(x))\psi'(x)$；</li>
<li>被积函数含 $x$：<strong>不能直接套公式</strong>，必须先把 $x$ 提到积分号外或换元清掉。</li>
</ul>
<p><strong>牛顿–莱布尼茨公式</strong>：$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$，其中 $F$ 是任一原函数。这是所有定积分计算题的落点。</p>
<p>常与洛必达结合出 $\frac{0}{0}$ 型极限：分子是 $\int_0^x f$，求导后变 $f(x)$。</p>`,
        formulas: [
          { name: '基本求导', tex: R`\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(t)\,\mathrm{d}t=f(x)` },
          { name: '上限为函数', tex: R`\frac{\mathrm{d}}{\mathrm{d}x}\int_a^{\varphi(x)}f(t)\,\mathrm{d}t=f(\varphi(x))\varphi'(x)` },
          { name: '上下限均为函数', tex: R`\frac{\mathrm{d}}{\mathrm{d}x}\int_{\psi(x)}^{\varphi(x)}f(t)\,\mathrm{d}t=f(\varphi(x))\varphi'(x)-f(\psi(x))\psi'(x)` },
          { name: '牛顿–莱布尼茨', tex: R`\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)=\left[F(x)\right]_a^b` },
          { name: '与洛必达结合', tex: R`\lim_{x\to 0}\frac{\int_0^x f(t)\,\mathrm{d}t}{x}=\lim_{x\to 0}f(x)=f(0)` }
        ],
        example: {
          q: R`求 $\displaystyle\lim_{x\to 0}\frac{\int_0^{x}\sin t^2\,\mathrm{d}t}{x^3}$。`,
          steps: [
            { why: '判型：x 趋近 0 时分子分母都趋于 0，属零比零型，可用洛必达', tex: R`\frac{0}{0}\ \text{型}` },
            { why: '分子用变上限求导（上限就是 x，不用额外乘）', tex: R`\left(\int_0^x\sin t^2\,\mathrm{d}t\right)'=\sin x^2` },
            { why: '分母求导得 3x²，代回极限', tex: R`=\lim_{x\to 0}\frac{\sin x^2}{3x^2}` },
            { why: '等价无穷小 sin(x²) ~ x²', tex: R`=\lim_{x\to 0}\frac{x^2}{3x^2}=\frac{1}{3}`, final: true }
          ]
        },
        traps: [
          R`上限是 $x^2$ 时<strong>必须乘 $2x$</strong>：$\frac{\mathrm{d}}{\mathrm{d}x}\int_0^{x^2}\sin t\,\mathrm{d}t=2x\sin(x^2)$，漏乘是最常见错误。`,
          R`下限含 $x$ 时那一项<strong>带负号</strong>。`,
          R`$\int_0^x x f(t)\,\mathrm{d}t$ 中被积函数含 $x$，要先把 $x$ 提出来变成 $x\int_0^x f(t)\mathrm{d}t$，再用乘积求导。`,
          R`$\int_a^x f(t)\mathrm{d}t$ 里的积分变量是 $t$，求导后要把 $t$ 换成 $x$，不能留 $f(t)$。`
        ],
        tip: '变上限求导只有一句话：把上限代进被积函数，再乘上限的导数；下限那项同样处理但取负。'
      },
      {
        id: 'c5p3', title: '定积分的换元法、分部积分与对称性', level: '掌握',
        body: R`<p><strong>换元必换限</strong>：令 $x=\psi(t)$ 后，上下限也要换成对应的 $t$ 值，换完直接算，<strong>不用回代</strong>。这是定积分换元比不定积分省事的地方。</p>
<p><strong>分部积分</strong>：$\int_a^b u\,\mathrm{d}v=[uv]_a^b-\int_a^b v\,\mathrm{d}u$，选 $u$ 的顺序仍是「反对幂指三」。</p>
<p><strong>对称区间上的奇偶性（送分技巧，务必优先检查）</strong>：在 $[-a,a]$ 上，</p>
<ul>
<li>$f$ 为<strong>奇</strong>函数 $\Rightarrow \int_{-a}^{a}f=0$；</li>
<li>$f$ 为<strong>偶</strong>函数 $\Rightarrow \int_{-a}^{a}f=2\int_0^a f$。</li>
</ul>
<p>看到上下限互为相反数，第一反应就是拆奇偶。像 $\int_{-1}^{1}(x^3+x^2)\mathrm{d}x$，奇部 $x^3$ 直接归零，只剩 $\int_{-1}^1 x^2\mathrm{d}x=\frac{2}{3}$。</p>
<p>另一个常用结论：$\int_0^{\pi/2}\sin^n x\,\mathrm{d}x=\int_0^{\pi/2}\cos^n x\,\mathrm{d}x$。</p>`,
        formulas: [
          { name: '换元换限', tex: R`\int_a^b f(x)\,\mathrm{d}x=\int_{\alpha}^{\beta}f(\psi(t))\psi'(t)\,\mathrm{d}t,\quad \psi(\alpha)=a,\ \psi(\beta)=b` },
          { name: '分部积分', tex: R`\int_a^b u\,\mathrm{d}v=\left[uv\right]_a^b-\int_a^b v\,\mathrm{d}u` },
          { name: '奇函数', tex: R`f(-x)=-f(x)\ \Rightarrow\ \int_{-a}^{a}f(x)\,\mathrm{d}x=0` },
          { name: '偶函数', tex: R`f(-x)=f(x)\ \Rightarrow\ \int_{-a}^{a}f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x` },
          { name: '半周期互换', tex: R`\int_0^{\pi/2}\sin^n x\,\mathrm{d}x=\int_0^{\pi/2}\cos^n x\,\mathrm{d}x` }
        ],
        example: {
          q: R`求 $\displaystyle\int_0^1 x e^x\,\mathrm{d}x$。`,
          steps: [
            { why: '幂在指前，取 u 等于 x，dv 为指数函数，则 v 仍为指数函数', tex: R`u=x,\quad v=e^x` },
            { why: '套定积分分部公式', tex: R`=\left[x e^x\right]_0^1-\int_0^1 e^x\,\mathrm{d}x` },
            { why: '前项代限：1·e − 0·1 = e', tex: R`[xe^x]_0^1=e-0=e` },
            { why: '后项积出指数函数再代限', tex: R`\int_0^1 e^x\,\mathrm{d}x=[e^x]_0^1=e-1` },
            { why: '相减，e 抵消', tex: R`=e-(e-1)=1`, final: true }
          ]
        },
        traps: [
          R`定积分换元<strong>必须换上下限</strong>；换了限就不用回代，回代反而容易错。`,
          R`奇偶性只在<strong>对称区间</strong> $[-a,a]$ 上才能用，$[0,1]$ 上不能乱用。`,
          R`$x^3+1$ 整体既非奇也非偶，要<strong>拆开</strong>：奇部归零，常数部照算。`,
          R`分部积分的 $[uv]_a^b$ 要代两个限相减，只代上限会漏项。`
        ],
        tip: '拿到定积分先扫三件事：限是否对称（用奇偶）、被积函数是否有根号（换元）、是否幂乘指数或三角（分部）。'
      },
      {
        id: 'c5p4', title: '无穷区间上的广义积分', level: '掌握',
        body: R`<p>上限为 $+\infty$ 时，定积分定义为极限：$\int_a^{+\infty}f=\lim_{b\to+\infty}\int_a^b f$。极限存在称<strong>收敛</strong>，否则<strong>发散</strong>。</p>
<p><strong>必须背死的 p 判别法</strong>（考试选择题直接考）：</p>
<ul>
<li>$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^p}$：$p>1$ <strong>收敛</strong>，$p\le 1$ <strong>发散</strong>；</li>
<li>（对照记忆）$\displaystyle\int_0^{1}\frac{\mathrm{d}x}{x^p}$：$p<1$ 收敛，$p\ge 1$ 发散——方向<strong>相反</strong>。</li>
</ul>
<p>计算套路：先按普通定积分求出原函数，再把上限换成 $b$ 取极限。常用极限 $\lim_{b\to+\infty}\frac{1}{b}=0$、$\lim_{b\to+\infty}e^{-b}=0$、$\lim_{b\to+\infty}\arctan b=\frac{\pi}{2}$。</p>`,
        formulas: [
          { name: '定义', tex: R`\int_a^{+\infty}f(x)\,\mathrm{d}x=\lim_{b\to+\infty}\int_a^b f(x)\,\mathrm{d}x` },
          { name: 'p 判别（无穷区间）', tex: R`\int_1^{+\infty}\frac{\mathrm{d}x}{x^p}\ \text{收敛}\ \Longleftrightarrow\ p>1` },
          { name: '标准例一', tex: R`\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}=\left[-\frac{1}{x}\right]_1^{+\infty}=1` },
          { name: '标准例二', tex: R`\int_0^{+\infty}e^{-x}\,\mathrm{d}x=\left[-e^{-x}\right]_0^{+\infty}=1` },
          { name: '标准例三', tex: R`\int_0^{+\infty}\frac{\mathrm{d}x}{1+x^2}=\left[\arctan x\right]_0^{+\infty}=\frac{\pi}{2}` },
          { name: '发散例', tex: R`\int_1^{+\infty}\frac{\mathrm{d}x}{x}=\lim_{b\to+\infty}\ln b=+\infty\quad(\text{发散})` }
        ],
        example: {
          q: R`判断 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}$ 的敛散性，收敛则求值。`,
          steps: [
            { why: '按定义写成有限上限的极限', tex: R`=\lim_{b\to+\infty}\int_1^b x^{-2}\,\mathrm{d}x` },
            { why: '求原函数：指数 −2 加一得 −1，除以 −1', tex: R`\int x^{-2}\,\mathrm{d}x=-x^{-1}=-\frac{1}{x}` },
            { why: '代限', tex: R`=\lim_{b\to+\infty}\left(-\frac{1}{b}+\frac{1}{1}\right)` },
            { why: 'b 趋近正无穷时，b 分之一趋近 0，极限存在故收敛', tex: R`=0+1=1\quad(\text{收敛})`, final: true }
          ]
        },
        traps: [
          R`$p=1$ 时 $\int_1^{+\infty}\frac{\mathrm{d}x}{x}$ <strong>发散</strong>，边界值归到发散一侧，这是最常考的陷阱。`,
          R`$\int_1^{+\infty}$ 与 $\int_0^1$ 的 $p$ 判别方向相反，别记串。`,
          R`不能直接把 $+\infty$ 当数代入原函数，必须写成极限过程。`,
          R`$\int_{-\infty}^{+\infty}$ 要拆成两段<strong>分别</strong>判敛，两段都收敛才收敛。`
        ],
        tip: 'p 判别记一句话：无穷远处要「衰减得够快」，p>1 才收敛；0 附近要「爆得不够狠」，p<1 才收敛。'
      },
      {
        id: 'c5p5', title: '定积分的几何应用：面积与旋转体体积', level: '掌握',
        body: R`<p>这是解答题的固定题型，步骤高度模板化，练熟就能拿满分。</p>
<p><strong>一、平面图形面积</strong></p>
<ol>
<li>画图或至少判明交点：解方程组求交点横坐标；</li>
<li>确定积分区间 $[a,b]$ 与上下曲线；</li>
<li>$S=\int_a^b[\,\text{上曲线}-\text{下曲线}\,]\,\mathrm{d}x$。<strong>上减下</strong>保证被积式非负。</li>
</ol>
<p>若左右关系更清楚，也可以对 $y$ 积分：$S=\int_c^d[\,\text{右曲线}-\text{左曲线}\,]\,\mathrm{d}y$。</p>
<p><strong>二、绕 x 轴旋转的体积（圆盘法）</strong>：$V_x=\pi\int_a^b y^2\,\mathrm{d}x$。注意是 $y$ 的<strong>平方</strong>再积分，前面有 $\pi$。</p>
<p><strong>三、绕 y 轴旋转的体积</strong>：把 $x$ 表示成 $y$ 的函数，$V_y=\pi\int_c^d x^2\,\mathrm{d}y$。</p>
<p>若图形夹在两条曲线之间绕 $x$ 轴转，用<strong>垫圈法</strong>：$V_x=\pi\int_a^b(y_{\text{外}}^2-y_{\text{内}}^2)\,\mathrm{d}x$。</p>`,
        formulas: [
          { name: '面积（对 x）', tex: R`S=\int_a^b\left[f_{\text{上}}(x)-g_{\text{下}}(x)\right]\mathrm{d}x` },
          { name: '面积（对 y）', tex: R`S=\int_c^d\left[x_{\text{右}}(y)-x_{\text{左}}(y)\right]\mathrm{d}y` },
          { name: '绕 x 轴体积', tex: R`V_x=\pi\int_a^b y^2\,\mathrm{d}x` },
          { name: '绕 y 轴体积', tex: R`V_y=\pi\int_c^d x^2\,\mathrm{d}y` },
          { name: '垫圈法', tex: R`V_x=\pi\int_a^b\left(y_{\text{外}}^2-y_{\text{内}}^2\right)\mathrm{d}x` },
          { name: '常用结论一', tex: R`y=x^2\ \text{与}\ y=x\ \text{围成面积}=\int_0^1(x-x^2)\,\mathrm{d}x=\frac{1}{6}` },
          { name: '常用结论二', tex: R`y=x^2\ (0\le x\le 1)\ \text{绕}\ x\ \text{轴}:\ V=\pi\int_0^1 x^4\,\mathrm{d}x=\frac{\pi}{5}` }
        ],
        example: {
          q: R`求由 $y=x^2$ 与 $y=x$ 围成的图形面积，以及该图形绕 $x$ 轴旋转一周所得旋转体的体积。`,
          steps: [
            { why: '求交点：令 x²=x', tex: R`x^2=x\ \Rightarrow\ x(x-1)=0\ \Rightarrow\ x=0,\ 1` },
            { why: '判上下：在 (0,1) 内取 x=0.5，x=0.5 > x²=0.25，故 y=x 在上', tex: R`\text{上曲线}\ y=x,\quad \text{下曲线}\ y=x^2` },
            { why: '面积 = 上减下在 [0,1] 上积分', tex: R`S=\int_0^1(x-x^2)\,\mathrm{d}x=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}` },
            { why: '绕 x 轴用垫圈法：外半径 y=x，内半径 y=x²', tex: R`V=\pi\int_0^1\left[x^2-(x^2)^2\right]\mathrm{d}x=\pi\int_0^1(x^2-x^4)\,\mathrm{d}x` },
            { why: '逐项积分并代限', tex: R`=\pi\left[\frac{x^3}{3}-\frac{x^5}{5}\right]_0^1=\pi\left(\frac{1}{3}-\frac{1}{5}\right)=\frac{2\pi}{15}`, final: true }
          ]
        },
        traps: [
          R`面积必须<strong>上减下</strong>（或右减左），减反了得负数，面积不能为负。`,
          R`体积公式里 $y$ 要<strong>平方</strong>：$V=\pi\int y^2\mathrm{d}x$，写成 $\pi\int y\,\mathrm{d}x$ 是常见错误。`,
          R`绕 $y$ 轴旋转要把函数改写成 $x=x(y)$ 并<strong>换积分变量与上下限</strong>。`,
          R`两曲线围成的图形绕轴旋转要用垫圈法（外²−内²），不能只算外圈。`,
          R`前面的 $\pi$ 别丢，答案里没有 $\pi$ 一定错了。`
        ],
        tip: '面积体积题按「求交点 → 判上下 → 写积分 → 算」四步走，每步写清楚，阅卷有步骤分。'
      }
    ],
    drill: [
      { id: 'c5q1', type: 'fill', point: 'c5p2',
        q: R`$\displaystyle\int_0^1 x^2\,\mathrm{d}x=$ ______。`,
        ans: '1/3', accept: ['1/3', '\\frac{1}{3}'],
        sol: R`$\left[\frac{x^3}{3}\right]_0^1=\frac{1}{3}-0=\frac{1}{3}$。` },
      { id: 'c5q2', type: 'fill', point: 'c5p2',
        q: R`设 $F(x)=\displaystyle\int_0^{x^2}\sin t\,\mathrm{d}t$，则 $F'(x)=$ ______。`,
        ans: '2xsin(x^2)', accept: ['2xsin(x^2)', '2x\\sin(x^2)', '2xsinx^2'],
        sol: R`上限为 $x^2$，把上限代入被积函数再乘上限导数：$\sin(x^2)\cdot 2x=2x\sin(x^2)$。漏乘 $2x$ 是最常见错误。` },
      { id: 'c5q3', type: 'fill', point: 'c5p3',
        q: R`$\displaystyle\int_{-1}^{1}x^3\,\mathrm{d}x=$ ______。`,
        ans: '0', accept: ['0'],
        sol: R`$x^3$ 是奇函数，积分区间 $[-1,1]$ 对称，故积分为 $0$。` },
      { id: 'c5q4', type: 'fill', point: 'c5p3',
        q: R`$\displaystyle\int_0^{\pi/2}\sin x\,\mathrm{d}x=$ ______。`,
        ans: '1', accept: ['1'],
        sol: R`$[-\cos x]_0^{\pi/2}=-\cos\frac{\pi}{2}+\cos 0=0+1=1$。` },
      { id: 'c5q5', type: 'fill', point: 'c5p4',
        q: R`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}=$ ______。`,
        ans: '1', accept: ['1'],
        sol: R`$\lim_{b\to+\infty}\left[-\frac{1}{x}\right]_1^b=\lim_{b\to+\infty}\left(1-\frac{1}{b}\right)=1$，收敛。` },
      { id: 'c5q6', type: 'choice', point: 'c5p4',
        q: R`广义积分 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^p}$ 收敛的充要条件是（　）`,
        opts: [R`$p>1$`, R`$p\ge 1$`, R`$p<1$`, R`$p>0$`], ans: 0,
        sol: R`$p>1$ 收敛，$p\le 1$ 发散。$p=1$ 时为 $\ln b\to+\infty$，发散，边界归发散一侧。` },
      { id: 'c5q7', type: 'fill', point: 'c5p5',
        q: R`由 $y=x^2$ 与 $y=x$ 围成的平面图形的面积为 ______。`,
        ans: '1/6', accept: ['1/6', '\\frac{1}{6}'],
        sol: R`交点 $x=0,1$，$(0,1)$ 内 $x>x^2$，$S=\int_0^1(x-x^2)\mathrm{d}x=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}$。` },
      { id: 'c5q8', type: 'fill', point: 'c5p5',
        q: R`曲线 $y=x^2\ (0\le x\le 1)$ 与 $x$ 轴、直线 $x=1$ 围成的图形绕 $x$ 轴旋转一周，体积为 ______。`,
        ans: 'π/5', accept: ['π/5', 'pi/5', '\\frac{\\pi}{5}', 'π/5'],
        sol: R`$V=\pi\int_0^1(x^2)^2\mathrm{d}x=\pi\int_0^1 x^4\mathrm{d}x=\pi\cdot\frac{1}{5}=\frac{\pi}{5}$。注意 $y$ 要平方。` },
      { id: 'c5q9', type: 'fill', point: 'c5p3',
        q: R`$\displaystyle\int_0^1 x e^x\,\mathrm{d}x=$ ______。`,
        ans: '1', accept: ['1'],
        sol: R`分部积分：$[xe^x]_0^1-\int_0^1 e^x\mathrm{d}x=e-(e-1)=1$。` },
      { id: 'c5q10', type: 'choice', point: 'c5p1',
        q: R`关于定积分 $\displaystyle\int_a^b f(x)\,\mathrm{d}x$，下列说法正确的是（　）`,
        opts: [R`它是一个确定的数`, R`它是一族函数，需加常数 $C$`, R`它恒等于图形的几何面积`, R`它与上下限的次序无关`], ans: 0,
        sol: R`定积分是一个数，不带 $C$；它表示代数面积（上正下负），$f$ 有负值时不等于几何面积；交换上下限要变号。` }
    ]
  });

  /* ==================== 六、多元函数的微积分 ==================== */
  window.AH.chapters.push({
    id: 'c6', part: 'calculus', no: '六', name: '多元函数的微积分',
    score: '约 18 分', freq: '偏导、全微分、二重积分每年必考',
    desc: '把一元的求导与积分搬到二维。偏导数就是「冻住其他变量的一元求导」，二重积分就是「化两次定积分」。掌握这两句话，本章不难。',
    syllabus: [
      '多元函数的概念，二元函数的极限、连续的概念及其基本性质',
      '多元函数的一阶、二阶偏导数',
      '多元函数的全微分',
      '多元复合函数的求导法则与隐函数的求导公式',
      '二重积分的概念与性质',
      '直角坐标系下与极坐标系下二重积分的计算'
    ],
    points: [
      {
        id: 'c6p1', title: '多元函数概念、二元极限与连续', level: '理解',
        body: R`<p>二元函数 $z=f(x,y)$ 的定义域是<strong>平面上的点集</strong>（不再是区间），求定义域的规则与一元完全一致：分母非零、偶次根号非负、对数真数为正、$\arcsin$ 的自变量绝对值不超过 1，只是现在要画出平面区域。</p>
<p><strong>二元极限</strong> $\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A$ 要求<strong>沿任何路径</strong>趋近都得到同一个 $A$。这比一元严格得多——一元只有左右两个方向，二元有无穷多条路径。</p>
<p><strong>证明极限不存在的标准方法</strong>：找两条路径得到不同的值。常取 $y=kx$，若结果依赖 $k$，则极限不存在。</p>
<p><strong>连续</strong>：$\lim_{(x,y)\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。多元初等函数在其定义区域内连续。</p>
<p>有界闭区域上的连续函数同样有最大值最小值定理与介值定理。</p>`,
        formulas: [
          { name: '二元极限定义要点', tex: R`\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A\ \text{要求沿一切路径极限均为}\ A` },
          { name: '否定法', tex: R`\text{沿}\ y=kx\ \text{所得极限依赖}\ k\ \Rightarrow\ \text{二重极限不存在}` },
          { name: '连续定义', tex: R`\lim_{(x,y)\to(x_0,y_0)}f(x,y)=f(x_0,y_0)` },
          { name: '典型反例', tex: R`f(x,y)=\frac{xy}{x^2+y^2}\ \text{在}(0,0)\ \text{处极限不存在}` }
        ],
        example: {
          q: R`讨论 $f(x,y)=\dfrac{xy}{x^2+y^2}$ 在 $(0,0)$ 处的二重极限是否存在。`,
          steps: [
            { why: '沿直线路径 y=kx 趋近原点', tex: R`f(x,kx)=\frac{x\cdot kx}{x^2+k^2x^2}=\frac{kx^2}{(1+k^2)x^2}` },
            { why: '约去 x²，得到只与 k 有关的常数', tex: R`=\frac{k}{1+k^2}` },
            { why: 'k 等于 0 时得 0，k 等于 1 时得二分之一，两条路径结果不同', tex: R`k=0:\ 0;\qquad k=1:\ \frac{1}{2}` },
            { why: '不同路径极限不同，故二重极限不存在', tex: R`\text{二重极限不存在}`, final: true }
          ]
        },
        traps: [
          R`沿两条坐标轴方向极限相同<strong>不能</strong>说明二重极限存在，必须所有路径。`,
          R`二元函数偏导数存在<strong>推不出</strong>连续，这与一元「可导必连续」完全不同。`,
          R`定义域要写成平面点集，如 $\{(x,y)\mid x^2+y^2<1\}$，不能写成区间。`
        ],
        tip: '判断二重极限不存在，固定套路就是令 y=kx，看结果是否含 k。含 k 就直接下结论。'
      },
      {
        id: 'c6p2', title: '一阶与二阶偏导数', level: '掌握',
        body: R`<p><strong>核心一句话</strong>：对 $x$ 求偏导，就把 $y$ <strong>当常数</strong>，然后按一元求导法则算；对 $y$ 求偏导反之。</p>
<p>记号：$\frac{\partial z}{\partial x}=z_x=f_x(x,y)$，$\frac{\partial z}{\partial y}=z_y=f_y(x,y)$。注意用 $\partial$ 而不是 $\mathrm{d}$。</p>
<p><strong>二阶偏导共四个</strong>：$z_{xx}$、$z_{xy}$、$z_{yx}$、$z_{yy}$。其中 $z_{xy}=\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)$ 表示<strong>先对 x 再对 y</strong>。</p>
<p><strong>混合偏导相等定理</strong>：若 $z_{xy}$ 与 $z_{yx}$ 都连续，则 $z_{xy}=z_{yx}$。考试里遇到的初等函数都满足，所以算一个即可，也可用来验算。</p>
<p>求某点处的偏导值：先求出偏导函数，再代点。不要先代点再求导（那样会得到 0）。</p>`,
        formulas: [
          { name: '对 x 偏导', tex: R`\frac{\partial z}{\partial x}=\lim_{\Delta x\to 0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}` },
          { name: '二阶偏导', tex: R`\frac{\partial^2 z}{\partial x^2},\quad \frac{\partial^2 z}{\partial x\partial y},\quad \frac{\partial^2 z}{\partial y\partial x},\quad \frac{\partial^2 z}{\partial y^2}` },
          { name: '混合偏导相等', tex: R`z_{xy},\ z_{yx}\ \text{连续}\ \Rightarrow\ z_{xy}=z_{yx}` },
          { name: '幂型示例', tex: R`z=x^2 y+x y^2\ \Rightarrow\ \frac{\partial z}{\partial x}=2xy+y^2,\quad \frac{\partial z}{\partial y}=x^2+2xy` },
          { name: '指数型示例', tex: R`z=e^{xy}\ \Rightarrow\ \frac{\partial z}{\partial x}=y e^{xy},\quad \frac{\partial z}{\partial y}=x e^{xy}` },
          { name: '幂指型示例', tex: R`z=x^y\ \Rightarrow\ \frac{\partial z}{\partial x}=y x^{y-1},\quad \frac{\partial z}{\partial y}=x^y\ln x` }
        ],
        example: {
          q: R`设 $z=x^2 y+x y^2$，求 $\dfrac{\partial z}{\partial x}$、$\dfrac{\partial z}{\partial y}$ 与 $\dfrac{\partial^2 z}{\partial x\partial y}$。`,
          steps: [
            { why: '对 x 求偏导：把 y 视为常数，逐项用幂函数法则', tex: R`\frac{\partial z}{\partial x}=2xy+y^2` },
            { why: '对 y 求偏导：把 x 视为常数', tex: R`\frac{\partial z}{\partial y}=x^2+2xy` },
            { why: '混合偏导：先对 x 求偏导，再关于 y 求导，此时 x 是常数', tex: R`\frac{\partial^2 z}{\partial x\partial y}=\frac{\partial}{\partial y}(2xy+y^2)=2x+2y` },
            { why: '验算：先对 y 求偏导，再关于 x 求导，结果应相同', tex: R`\frac{\partial}{\partial x}(x^2+2xy)=2x+2y\ \checkmark`, final: true }
          ]
        },
        traps: [
          R`对 $x$ 求偏导时 $y$ 是常数，$xy^2$ 的偏导是 $y^2$（不是 $2xy$）。`,
          R`$z=x^y$ 对 $x$ 是<strong>幂函数</strong>（$y x^{y-1}$），对 $y$ 是<strong>指数函数</strong>（$x^y\ln x$），两者形式完全不同。`,
          R`求某点偏导要<strong>先求偏导函数再代点</strong>，先代点会得到 0。`,
          R`偏导符号是 $\partial$，写成 $\mathrm{d}$ 不规范。`
        ],
        tip: '偏导就是「盖住另一个字母」。用手遮住 y，剩下的式子怎么对 x 求导就怎么求。'
      },
      {
        id: 'c6p3', title: '全微分', level: '掌握',
        body: R`<p>全微分把两个方向的偏导合成一个式子：$\mathrm{d}z=\frac{\partial z}{\partial x}\mathrm{d}x+\frac{\partial z}{\partial y}\mathrm{d}y$。它是「多元的微分」，考试常要求求某点处的全微分。</p>
<p><strong>三个概念的关系（选择题高频）</strong>：</p>
<ul>
<li><strong>可微 $\Rightarrow$ 偏导存在</strong>，且 $\Rightarrow$ 函数连续；</li>
<li><strong>偏导存在 $\nRightarrow$ 可微</strong>，也 $\nRightarrow$ 连续；</li>
<li><strong>偏导连续 $\Rightarrow$ 可微</strong>（这是最常用的充分条件）。</li>
</ul>
<p>记忆图：偏导连续 → 可微 → （偏导存在 且 连续），箭头<strong>不可逆</strong>。</p>
<p>求某点全微分的步骤：求两个偏导函数 → 代点得两个数 → 写成 $A\,\mathrm{d}x+B\,\mathrm{d}y$。</p>`,
        formulas: [
          { name: '全微分公式', tex: R`\mathrm{d}z=\frac{\partial z}{\partial x}\,\mathrm{d}x+\frac{\partial z}{\partial y}\,\mathrm{d}y` },
          { name: '三元推广', tex: R`\mathrm{d}u=u_x\,\mathrm{d}x+u_y\,\mathrm{d}y+u_z\,\mathrm{d}z` },
          { name: '可微的必要条件', tex: R`\text{可微}\ \Rightarrow\ \text{偏导存在且函数连续}` },
          { name: '可微的充分条件', tex: R`\text{偏导数连续}\ \Rightarrow\ \text{可微}` },
          { name: '不可逆', tex: R`\text{偏导存在}\ \nRightarrow\ \text{可微};\qquad \text{偏导存在}\ \nRightarrow\ \text{连续}` },
          { name: '近似计算', tex: R`\Delta z\approx \mathrm{d}z=f_x\Delta x+f_y\Delta y` }
        ],
        example: {
          q: R`设 $z=x^2+y^2$，求在点 $(1,2)$ 处的全微分。`,
          steps: [
            { why: '求两个一阶偏导函数', tex: R`\frac{\partial z}{\partial x}=2x,\qquad \frac{\partial z}{\partial y}=2y` },
            { why: '代入点 (1,2)', tex: R`z_x(1,2)=2,\qquad z_y(1,2)=4` },
            { why: '写全微分表达式', tex: R`\mathrm{d}z\big|_{(1,2)}=2\,\mathrm{d}x+4\,\mathrm{d}y`, final: true }
          ]
        },
        traps: [
          R`全微分是 $\mathrm{d}z=A\mathrm{d}x+B\mathrm{d}y$，<strong>不是</strong> $A+B$，$\mathrm{d}x$、$\mathrm{d}y$ 不能丢。`,
          R`「偏导存在」推不出「可微」，也推不出「连续」，这是一元没有的坑。`,
          R`求点处全微分要先求偏导函数再代点，顺序不能反。`,
          R`答案里 $\mathrm{d}x$ 与 $\mathrm{d}y$ 的系数分别对应 $z_x$ 与 $z_y$，别写反。`
        ],
        tip: '全微分题就是求两个偏导再拼起来，属于送分题，务必保证零失误。'
      },
      {
        id: 'c6p4', title: '多元复合函数与隐函数求导', level: '掌握',
        body: R`<p><strong>链式法则（画「树形图」不会错）</strong>：设 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$，则</p>
<p>$$\frac{\partial z}{\partial x}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x}$$</p>
<p>口诀：<strong>分路相乘，多路相加</strong>。从 $z$ 到 $x$ 有几条通路，就有几项。</p>
<p><strong>隐函数求导公式</strong>：由 $F(x,y,z)=0$ 确定 $z=z(x,y)$，则</p>
<p>$$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}\quad(F_z\ne 0)$$</p>
<p>注意<strong>前面有负号</strong>，且分母是对「因变量」的那个偏导。一元情形 $F(x,y)=0$ 给出 $\frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{F_x}{F_y}$。</p>
<p>也可以不用公式，直接<strong>方程两边对 x 求导</strong>，把 $z$ 看作 $x,y$ 的函数（遇到 $z$ 就乘 $\frac{\partial z}{\partial x}$），再解出来。两种方法结果一致，公式法更快。</p>`,
        formulas: [
          { name: '复合函数链式法则', tex: R`\frac{\partial z}{\partial x}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x}` },
          { name: '一元隐函数', tex: R`F(x,y)=0\ \Rightarrow\ \frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{F_x}{F_y}` },
          { name: '二元隐函数', tex: R`F(x,y,z)=0\ \Rightarrow\ \frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\quad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}` },
          { name: '球面示例', tex: R`x^2+y^2+z^2=1\ \Rightarrow\ \frac{\partial z}{\partial x}=-\frac{x}{z},\quad \frac{\partial z}{\partial y}=-\frac{y}{z}` },
          { name: '全导数（一元中间变量）', tex: R`z=f(u(t),v(t))\ \Rightarrow\ \frac{\mathrm{d}z}{\mathrm{d}t}=f_u u'(t)+f_v v'(t)` }
        ],
        example: {
          q: R`设 $x^2+y^2+z^2=1$ 确定 $z=z(x,y)$，求 $\dfrac{\partial z}{\partial x}$。`,
          steps: [
            { why: '构造 F，把方程移项成 F=0 的形式', tex: R`F(x,y,z)=x^2+y^2+z^2-1` },
            { why: '求 F 对 x 的偏导（y、z 都当常数）', tex: R`F_x=2x` },
            { why: '求 F 对 z 的偏导（x、y 都当常数）', tex: R`F_z=2z` },
            { why: '套隐函数公式，注意负号', tex: R`\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}=-\frac{2x}{2z}=-\frac{x}{z}`, final: true }
          ]
        },
        traps: [
          R`隐函数公式<strong>带负号</strong>：$-\frac{F_x}{F_z}$，漏负号是最高频错误。`,
          R`分母是 $F_z$（对因变量求偏导），不是 $F_x$，别写倒。`,
          R`链式法则要<strong>数清通路条数</strong>，两条通路就要加两项，漏一项结果错。`,
          R`用「两边求导」法时，遇到 $z$ 必须乘 $\frac{\partial z}{\partial x}$，把 $z$ 当常数就错了。`
        ],
        tip: '隐函数求导背死一个式子：负的「对谁求导的偏导」除以「对因变量的偏导」。负号写在最前面。'
      },
      {
        id: 'c6p5', title: '二重积分的概念、性质与计算', level: '掌握',
        body: R`<p>$\iint_D f(x,y)\,\mathrm{d}\sigma$ 表示以 $D$ 为底、曲面 $z=f(x,y)$ 为顶的曲顶柱体体积（$f\ge 0$ 时）。特别地 $\iint_D 1\,\mathrm{d}\sigma$ 就是<strong>区域 D 的面积</strong>。</p>
<p><strong>一、直角坐标：化成两次定积分（累次积分）</strong></p>
<p>X 型区域（先 $y$ 后 $x$）：$D:\ a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)$，</p>
<p>$$\iint_D f\,\mathrm{d}\sigma=\int_a^b\mathrm{d}x\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\mathrm{d}y$$</p>
<p><strong>关键规则：外层限必须是常数，内层限可以含外层变量。</strong>算内层时把 $x$ 当常数。</p>
<p><strong>二、交换积分次序</strong>（常考小题）：先由原限画出区域 $D$，再按另一方向重新写限。例如 $\int_0^1\mathrm{d}x\int_0^x f\,\mathrm{d}y=\int_0^1\mathrm{d}y\int_y^1 f\,\mathrm{d}x$。</p>
<p><strong>三、极坐标</strong>：区域是圆、圆环、扇形，或被积函数含 $x^2+y^2$ 时用极坐标。代换三件套：</p>
<p>$$x=r\cos\theta,\quad y=r\sin\theta,\quad \mathrm{d}x\,\mathrm{d}y=r\,\mathrm{d}r\,\mathrm{d}\theta$$</p>
<p><strong>那个多出来的 $r$ 千万不能丢</strong>，这是本章第一大失分点。圆心在原点半径 $a$ 的圆盘：$0\le\theta\le 2\pi$，$0\le r\le a$。</p>`,
        formulas: [
          { name: '面积的积分表示', tex: R`\iint_D 1\,\mathrm{d}\sigma=\text{区域}\ D\ \text{的面积}` },
          { name: 'X 型（先 y 后 x）', tex: R`\iint_D f\,\mathrm{d}\sigma=\int_a^b\mathrm{d}x\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\mathrm{d}y` },
          { name: 'Y 型（先 x 后 y）', tex: R`\iint_D f\,\mathrm{d}\sigma=\int_c^d\mathrm{d}y\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,\mathrm{d}x` },
          { name: '矩形区域可分离', tex: R`\int_a^b\!\!\int_c^d g(x)h(y)\,\mathrm{d}y\,\mathrm{d}x=\left(\int_a^b g\right)\left(\int_c^d h\right)` },
          { name: '极坐标代换', tex: R`x=r\cos\theta,\quad y=r\sin\theta,\quad \mathrm{d}x\,\mathrm{d}y=r\,\mathrm{d}r\,\mathrm{d}\theta` },
          { name: '极坐标计算式', tex: R`\iint_D f\,\mathrm{d}\sigma=\int_{\alpha}^{\beta}\mathrm{d}\theta\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r` },
          { name: '圆盘面积', tex: R`\iint_{x^2+y^2\le a^2}1\,\mathrm{d}\sigma=\pi a^2` },
          { name: '交换次序示例', tex: R`\int_0^1\mathrm{d}x\int_0^x f\,\mathrm{d}y=\int_0^1\mathrm{d}y\int_y^1 f\,\mathrm{d}x` }
        ],
        example: {
          q: R`计算 $\displaystyle\iint_D (x^2+y^2)\,\mathrm{d}x\,\mathrm{d}y$，其中 $D:\ x^2+y^2\le 1$。`,
          steps: [
            { why: '区域是单位圆盘、被积函数含 x²+y²，判定用极坐标', tex: R`x=r\cos\theta,\ y=r\sin\theta,\ x^2+y^2=r^2` },
            { why: '写出极坐标下的范围与面积元（别丢 r）', tex: R`0\le\theta\le 2\pi,\quad 0\le r\le 1,\quad \mathrm{d}x\mathrm{d}y=r\,\mathrm{d}r\,\mathrm{d}\theta` },
            { why: '代入被积函数，r² 乘面积元的 r 得 r³', tex: R`=\int_0^{2\pi}\mathrm{d}\theta\int_0^1 r^2\cdot r\,\mathrm{d}r=\int_0^{2\pi}\mathrm{d}\theta\int_0^1 r^3\,\mathrm{d}r` },
            { why: '内层积分', tex: R`\int_0^1 r^3\,\mathrm{d}r=\left[\frac{r^4}{4}\right]_0^1=\frac{1}{4}` },
            { why: '外层积分，被积式已是常数', tex: R`=\frac{1}{4}\int_0^{2\pi}\mathrm{d}\theta=\frac{1}{4}\cdot 2\pi=\frac{\pi}{2}`, final: true }
          ]
        },
        traps: [
          R`极坐标面积元是 $r\,\mathrm{d}r\,\mathrm{d}\theta$，<strong>漏掉 $r$</strong> 是本章最常见错误，结果会差一个量级。`,
          R`累次积分<strong>外层限必须是常数</strong>，若外层限含变量说明次序写反了。`,
          R`算内层积分时外层变量当常数，$\int_0^x xy\,\mathrm{d}y=x\cdot\frac{x^2}{2}$，不是 $\frac{x^2}{2}$。`,
          R`交换积分次序必须<strong>先画区域</strong>再重写限，凭感觉换限一定错。`,
          R`$x^2+y^2$ 在极坐标下是 $r^2$，不是 $r$。`
        ],
        tip: '二重积分三步：画区域 → 选坐标（有圆用极坐标）→ 写限（外常数内变量）。极坐标记得乘 r。'
      }
    ],
    drill: [
      { id: 'c6q1', type: 'fill', point: 'c6p2',
        q: R`设 $z=x^2 y+x y^2$，则 $\dfrac{\partial z}{\partial x}=$ ______。`,
        ans: '2xy+y^2', accept: ['2xy+y^2', 'y^2+2xy'],
        sol: R`把 $y$ 当常数：$(x^2y)'_x=2xy$，$(xy^2)'_x=y^2$，故 $=2xy+y^2$。` },
      { id: 'c6q2', type: 'fill', point: 'c6p2',
        q: R`设 $z=x^2 y$，则 $\dfrac{\partial^2 z}{\partial x\partial y}=$ ______。`,
        ans: '2x', accept: ['2x'],
        sol: R`先对 $x$：$z_x=2xy$；再对 $y$（$x$ 当常数）：$z_{xy}=2x$。` },
      { id: 'c6q3', type: 'fill', point: 'c6p3',
        q: R`设 $z=x^2+y^2$，则在点 $(1,2)$ 处 $\mathrm{d}z=$ ______。`,
        ans: '2dx+4dy', accept: ['2dx+4dy', '2\\mathrm{d}x+4\\mathrm{d}y'],
        sol: R`$z_x=2x$，$z_y=2y$，代 $(1,2)$ 得 $2$ 与 $4$，故 $\mathrm{d}z=2\mathrm{d}x+4\mathrm{d}y$。` },
      { id: 'c6q4', type: 'fill', point: 'c6p2',
        q: R`设 $z=e^{xy}$，则 $\dfrac{\partial z}{\partial x}=$ ______。`,
        ans: 'ye^(xy)', accept: ['ye^(xy)', 'y e^{xy}', 'ye^{xy}'],
        sol: R`把 $y$ 当常数，复合求导：$e^{xy}\cdot(xy)'_x=y e^{xy}$。` },
      { id: 'c6q5', type: 'fill', point: 'c6p4',
        q: R`由 $x^2+y^2+z^2=1$ 确定 $z=z(x,y)$，则 $\dfrac{\partial z}{\partial x}=$ ______。`,
        ans: '-x/z', accept: ['-x/z', '-\\frac{x}{z}'],
        sol: R`$F=x^2+y^2+z^2-1$，$F_x=2x$，$F_z=2z$，$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}=-\frac{x}{z}$。注意负号。` },
      { id: 'c6q6', type: 'fill', point: 'c6p5',
        q: R`设 $D:\ 0\le x\le 1,\ 0\le y\le 2$，则 $\displaystyle\iint_D \mathrm{d}x\,\mathrm{d}y=$ ______。`,
        ans: '2', accept: ['2'],
        sol: R`被积函数为 1 时二重积分等于区域面积，矩形面积 $=1\times 2=2$。` },
      { id: 'c6q7', type: 'fill', point: 'c6p5',
        q: R`$\displaystyle\int_0^1\mathrm{d}x\int_0^x \mathrm{d}y=$ ______。`,
        ans: '1/2', accept: ['1/2', '0.5'],
        sol: R`内层 $\int_0^x\mathrm{d}y=x$，外层 $\int_0^1 x\,\mathrm{d}x=\frac{1}{2}$。几何上是直角三角形面积。` },
      { id: 'c6q8', type: 'choice', point: 'c6p5',
        q: R`化二重积分为极坐标形式时，面积元 $\mathrm{d}x\,\mathrm{d}y$ 应换成（　）`,
        opts: [R`$r\,\mathrm{d}r\,\mathrm{d}\theta$`, R`\mathrm{d}r\,\mathrm{d}\theta$`, R`$r^2\,\mathrm{d}r\,\mathrm{d}\theta$`, R`\frac{1}{r}\,\mathrm{d}r\,\mathrm{d}\theta$`], ans: 0,
        sol: R`极坐标面积元为 $r\,\mathrm{d}r\,\mathrm{d}\theta$，多出的因子 $r$ 来自雅可比行列式，漏掉它是最常见错误。` },
      { id: 'c6q9', type: 'fill', point: 'c6p5',
        q: R`$\displaystyle\iint_{x^2+y^2\le 1}(x^2+y^2)\,\mathrm{d}x\,\mathrm{d}y=$ ______。`,
        ans: 'π/2', accept: ['π/2', 'pi/2', '\\frac{\\pi}{2}'],
        sol: R`极坐标：$\int_0^{2\pi}\mathrm{d}\theta\int_0^1 r^2\cdot r\,\mathrm{d}r=2\pi\cdot\frac{1}{4}=\frac{\pi}{2}$。` },
      { id: 'c6q10', type: 'choice', point: 'c6p3',
        q: R`关于二元函数 $z=f(x,y)$ 在点 $P_0$ 处的性质，下列推断正确的是（　）`,
        opts: [R`可微 $\Rightarrow$ 偏导数存在`, R`偏导数存在 $\Rightarrow$ 可微`, R`偏导数存在 $\Rightarrow$ 连续`, R`连续 $\Rightarrow$ 偏导数存在`], ans: 0,
        sol: R`可微是最强的条件，可微推出偏导存在且连续；反向都不成立。偏导连续才是可微的充分条件。` }
    ]
  });
})();
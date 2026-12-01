/* 概率论（考纲十～十一章）：随机事件及其概率、随机变量及其数字特征 —— 占全卷 20% */
(function () {
  var R = String.raw;
  window.AH = window.AH || { chapters: [] };

  /* ====================== 十、随机事件及其概率 ====================== */
  window.AH.chapters.push({
    id: 'c10', part: 'probability', no: '十', name: '随机事件及其概率',
    score: '约 16 分', freq: '全概率与贝叶斯几乎必考一道大题',
    desc: '概率论的前半部分。加法公式、条件概率、独立性是小题常客；全概率公式与贝叶斯公式是解答题的固定题型，套模板就能拿分。',
    syllabus: [
      '样本空间与随机事件的概念',
      '不可能事件与必然事件，事件之间的关系和运算',
      '概率的统计定义和基本性质，概率的加法公式',
      '古典概型的定义与事件的概率',
      '条件概率的定义，概率的乘法公式、全概率公式与贝叶斯(Bayes)公式',
      '事件的独立性'
    ],
    points: [
      {
        id: 'c10p1', title: '样本空间、事件关系与运算', level: '理解',
        body: R`<p><strong>样本空间 $\Omega$</strong>：随机试验所有可能结果的集合，每个结果叫<strong>样本点</strong>。<strong>随机事件</strong>是 $\Omega$ 的子集。</p>
<p><strong>两个特殊事件</strong>：必然事件 $\Omega$（一定发生，$P=1$）；不可能事件 $\varnothing$（一定不发生，$P=0$）。</p>
<p><strong>事件关系与运算（对照集合记）</strong>：</p>
<ul>
<li><strong>和（并）$A\cup B$</strong>：$A$、$B$ <strong>至少一个</strong>发生；</li>
<li><strong>积（交）$A\cap B$ 或 $AB$</strong>：$A$、$B$ <strong>同时</strong>发生；</li>
<li><strong>差 $A-B$</strong>：$A$ 发生而 $B$ 不发生，$A-B=A\bar{B}$；</li>
<li><strong>对立（逆）$\bar{A}$</strong>：$A$ 不发生，满足 $A\cup\bar{A}=\Omega$，$A\bar{A}=\varnothing$；</li>
<li><strong>互斥（互不相容）</strong>：$AB=\varnothing$，不能同时发生；</li>
<li><strong>包含 $A\subset B$</strong>：$A$ 发生必导致 $B$ 发生。</li>
</ul>
<p><strong>德摩根律（考试常考）</strong>：$\overline{A\cup B}=\bar{A}\cap\bar{B}$，$\overline{A\cap B}=\bar{A}\cup\bar{B}$。口诀：<strong>「长杠变短杠，并交互换」</strong>。</p>
<p><strong>互斥与对立的区别</strong>：对立一定互斥，互斥不一定对立（互斥只要求不同时发生，对立还要求必有一个发生）。</p>`,
        formulas: [
          { name: '对立事件', tex: R`A\cup\bar{A}=\Omega,\qquad A\bar{A}=\varnothing,\qquad P(\bar{A})=1-P(A)` },
          { name: '差事件', tex: R`A-B=A\bar{B},\qquad P(A-B)=P(A)-P(AB)` },
          { name: '德摩根律', tex: R`\overline{A\cup B}=\bar{A}\cap\bar{B},\qquad \overline{A\cap B}=\bar{A}\cup\bar{B}` },
          { name: '互斥', tex: R`A,B\ \text{互斥}\ \Longleftrightarrow\ AB=\varnothing` },
          { name: '包含关系', tex: R`A\subset B\ \Rightarrow\ P(A)\le P(B)` },
          { name: '分配律', tex: R`A\cap(B\cup C)=(A\cap B)\cup(A\cap C)` }
        ],
        example: {
          q: R`掷一枚骰子，$A$ =「点数为偶数」，$B$ =「点数大于 3」。写出 $A$、$B$、$AB$、$A\cup B$。`,
          steps: [
            { why: '样本空间为 1 到 6', tex: R`\Omega=\{1,2,3,4,5,6\}` },
            { why: 'A 取偶数点', tex: R`A=\{2,4,6\}` },
            { why: 'B 取大于 3 的点', tex: R`B=\{4,5,6\}` },
            { why: '积事件取公共元素', tex: R`AB=\{4,6\}` },
            { why: '和事件取全部出现过的元素', tex: R`A\cup B=\{2,4,5,6\}`, final: true }
          ]
        },
        traps: [
          R`互斥 $\ne$ 对立。互斥只要求 $AB=\varnothing$；对立还要求 $A\cup B=\Omega$。`,
          R`$P(A)=0$ 推不出 $A$ 是不可能事件（连续型情形），但考试范围内一般不涉及。`,
          R`德摩根律要<strong>同时</strong>换杠与换运算，只换一个是错的。`,
          R`$A-B$ 是 $A\bar{B}$，不是 $A\cup\bar{B}$。`
        ],
        tip: '事件运算完全按集合来想：并=或，交=且，对立=非。画个韦恩图什么都清楚了。'
      },
      {
        id: 'c10p2', title: '概率的性质与加法公式', level: '掌握',
        body: R`<p><strong>基本性质</strong>：$0\le P(A)\le 1$；$P(\Omega)=1$；$P(\varnothing)=0$。</p>
<p><strong>加法公式（一般情形，必背）</strong>：</p>
<p>$$P(A\cup B)=P(A)+P(B)-P(AB)$$</p>
<p>减去 $P(AB)$ 是因为公共部分被加了两次。<strong>互斥时</strong> $P(AB)=0$，退化为 $P(A\cup B)=P(A)+P(B)$。</p>
<p><strong>三个事件</strong>：$P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(AB)-P(AC)-P(BC)+P(ABC)$。</p>
<p><strong>对立事件法（最重要的解题技巧）</strong>：题目出现「<strong>至少一个</strong>」「至多」时，正面算很麻烦，改用</p>
<p>$$P(\text{至少一个})=1-P(\text{一个都没有})$$</p>
<p><strong>差事件</strong>：$P(A-B)=P(A)-P(AB)$；若 $B\subset A$ 则 $=P(A)-P(B)$。</p>`,
        formulas: [
          { name: '加法公式', tex: R`P(A\cup B)=P(A)+P(B)-P(AB)` },
          { name: '互斥时', tex: R`AB=\varnothing\ \Rightarrow\ P(A\cup B)=P(A)+P(B)` },
          { name: '对立事件', tex: R`P(\bar{A})=1-P(A)` },
          { name: '至少一个', tex: R`P(\text{至少一个发生})=1-P(\text{全不发生})` },
          { name: '差事件', tex: R`P(A-B)=P(A)-P(AB)` },
          { name: '三事件加法', tex: R`P(A\cup B\cup C)=\sum P(A)-\sum P(AB)+P(ABC)` },
          { name: '单调性', tex: R`A\subset B\ \Rightarrow\ P(A)\le P(B)` }
        ],
        example: {
          q: R`已知 $P(A)=0.6$，$P(B)=0.5$，$P(AB)=0.3$，求 $P(A\cup B)$ 与 $P(\bar{A}\bar{B})$。`,
          steps: [
            { why: '套一般加法公式', tex: R`P(A\cup B)=0.6+0.5-0.3=0.8` },
            { why: '用德摩根律把 Ā B̄ 转成并事件的对立', tex: R`\bar{A}\bar{B}=\overline{A\cup B}` },
            { why: '用对立事件公式', tex: R`P(\bar{A}\bar{B})=1-P(A\cup B)=1-0.8=0.2`, final: true }
          ]
        },
        traps: [
          R`一般情形<strong>必须减</strong> $P(AB)$，只有确认互斥才能直接相加。`,
          R`$P(A\cup B)$ 不能写成 $P(A)+P(B)$ 除非互斥，这是最高频错误。`,
          R`「至少一个」用对立事件算，正面分类讨论容易漏情况。`,
          R`$P(\bar{A}\bar{B})=1-P(A\cup B)$，<strong>不是</strong> $1-P(AB)$。`
        ],
        tip: '看到「至少」两个字，立刻写 1 减去「全都不」。这一招能省掉大量分类讨论。'
      },
      {
        id: 'c10p3', title: '古典概型', level: '掌握',
        body: R`<p><strong>古典概型两个条件</strong>：样本点<strong>有限</strong>个；每个样本点<strong>等可能</strong>。此时</p>
<p>$$P(A)=\frac{A\ \text{包含的样本点数}}{\Omega\ \text{的样本点总数}}=\frac{m}{n}$$</p>
<p><strong>常用计数工具</strong>：</p>
<ul>
<li><strong>排列</strong>（有序）：$A_n^k=n(n-1)\cdots(n-k+1)$；</li>
<li><strong>组合</strong>（无序）：$C_n^k=\dfrac{n!}{k!(n-k)!}$，且 $C_n^k=C_n^{n-k}$；</li>
<li>常用值：$C_5^2=10$，$C_3^2=3$，$C_4^2=6$，$C_6^2=15$。</li>
</ul>
<p><strong>摸球模型（考试最常见）</strong>：袋中 $a$ 红 $b$ 白，任取 $k$ 个，恰有 $i$ 个红的概率为 $\dfrac{C_a^i C_b^{k-i}}{C_{a+b}^k}$。</p>
<p><strong>注意</strong>：「不放回」用组合；「有放回」每次独立，用乘法（二项分布）。</p>`,
        formulas: [
          { name: '古典概型公式', tex: R`P(A)=\frac{m}{n}=\frac{\text{有利样本点数}}{\text{样本点总数}}` },
          { name: '组合数', tex: R`C_n^k=\frac{n!}{k!(n-k)!},\qquad C_n^k=C_n^{n-k}` },
          { name: '排列数', tex: R`A_n^k=\frac{n!}{(n-k)!}` },
          { name: '摸球模型', tex: R`P(\text{恰}\ i\ \text{红})=\frac{C_a^i\,C_b^{k-i}}{C_{a+b}^{k}}` },
          { name: '骰子模型', tex: R`\text{掷两枚骰子}:\ n=36;\qquad P(\text{点数和}=7)=\frac{6}{36}=\frac{1}{6}` }
        ],
        example: {
          q: R`袋中有 3 个红球、2 个白球，任取 2 个，求两个都是红球的概率。`,
          steps: [
            { why: '样本点总数：从 5 个球中任取 2 个（无序，用组合）', tex: R`n=C_5^2=\frac{5\times 4}{2}=10` },
            { why: '有利样本点数：从 3 个红球中取 2 个', tex: R`m=C_3^2=3` },
            { why: '相除得概率', tex: R`P=\frac{3}{10}=0.3`, final: true }
          ]
        },
        traps: [
          R`「任取」是<strong>无序</strong>用组合 $C$；「依次取且排顺序」才用排列 $A$。分子分母必须<strong>同一口径</strong>。`,
          R`$C_5^2=10$ 不是 20，别忘了除以 $2!$。`,
          R`有放回抽取每次概率不变（独立），不放回则要用组合或条件概率。`,
          R`分子分母都用排列或都用组合，混用会算错。`
        ],
        tip: '古典概型只问两件事：总共多少种？有利的多少种？分子分母保持同样的「有序/无序」口径。'
      },
      {
        id: 'c10p4', title: '条件概率、乘法公式与独立性', level: '掌握',
        body: R`<p><strong>条件概率</strong>：在 $A$ 已发生的条件下 $B$ 发生的概率，</p>
<p>$$P(B\mid A)=\frac{P(AB)}{P(A)}\quad(P(A)>0)$$</p>
<p>直观理解：样本空间<strong>缩小</strong>到 $A$，所以分母是 $P(A)$。</p>
<p><strong>乘法公式</strong>（由定义移项）：$P(AB)=P(A)P(B\mid A)=P(B)P(A\mid B)$。</p>
<p><strong>独立性</strong>：$A$、$B$ 独立 $\Longleftrightarrow$ $P(AB)=P(A)P(B)$。此时 $P(B\mid A)=P(B)$，即 $A$ 的发生不影响 $B$。</p>
<p><strong>独立的重要推论</strong>：$A$ 与 $B$ 独立 $\Rightarrow$ $A$ 与 $\bar{B}$、$\bar{A}$ 与 $B$、$\bar{A}$ 与 $\bar{B}$ 都独立。</p>
<p><strong>互斥与独立的区别（必考辨析）</strong>：</p>
<ul>
<li><strong>互斥</strong>：$AB=\varnothing$，$P(AB)=0$，是<strong>事件关系</strong>；</li>
<li><strong>独立</strong>：$P(AB)=P(A)P(B)$，是<strong>概率关系</strong>；</li>
<li>若 $P(A)>0$、$P(B)>0$，则互斥与独立<strong>不能同时成立</strong>（互斥时 $P(AB)=0\ne P(A)P(B)>0$）。</li>
</ul>`,
        formulas: [
          { name: '条件概率', tex: R`P(B\mid A)=\frac{P(AB)}{P(A)},\quad P(A)>0` },
          { name: '乘法公式', tex: R`P(AB)=P(A)P(B\mid A)=P(B)P(A\mid B)` },
          { name: '三事件乘法', tex: R`P(ABC)=P(A)P(B\mid A)P(C\mid AB)` },
          { name: '独立定义', tex: R`A,B\ \text{独立}\ \Longleftrightarrow\ P(AB)=P(A)P(B)` },
          { name: '独立的等价刻画', tex: R`A,B\ \text{独立}\ \Longleftrightarrow\ P(B\mid A)=P(B)` },
          { name: '独立的传递', tex: R`A,B\ \text{独立}\ \Rightarrow\ A,\bar{B}\ \text{及}\ \bar{A},\bar{B}\ \text{均独立}` },
          { name: '互斥与独立', tex: R`P(A)>0,P(B)>0\ \Rightarrow\ \text{互斥与独立不可兼得}` }
        ],
        example: {
          q: R`已知 $P(A)=0.5$，$P(B\mid A)=0.4$，求 $P(AB)$；若又知 $P(B)=0.4$，判断 $A$、$B$ 是否独立。`,
          steps: [
            { why: '用乘法公式', tex: R`P(AB)=P(A)P(B\mid A)=0.5\times 0.4=0.2` },
            { why: '算 P(A)P(B) 作为独立的判据', tex: R`P(A)P(B)=0.5\times 0.4=0.2` },
            { why: '两者相等，符合独立定义', tex: R`P(AB)=P(A)P(B)\ \Rightarrow\ A,B\ \text{独立}`, final: true }
          ]
        },
        traps: [
          R`$P(B\mid A)$ 的分母是<strong>条件</strong>那个事件的概率 $P(A)$，别写倒。`,
          R`互斥与独立是<strong>两回事</strong>：互斥看 $AB$ 是否为空，独立看概率能否相乘。`,
          R`$P(A)>0,P(B)>0$ 时互斥<strong>一定不独立</strong>，这是常考的判断题。`,
          R`独立可以传递到对立事件，互斥<strong>不能</strong>。`
        ],
        tip: '条件概率就是「缩小样本空间」。分母永远是「已经发生」的那个事件的概率。'
      },
      {
        id: 'c10p5', title: '全概率公式与贝叶斯公式', level: '掌握',
        body: R`<p>这是概率论<strong>最重要的解答题题型</strong>，题目结构高度固定：几个「来源、车间或盒子」，各自占比已知，各自的次品率（或某特征比例）已知，问总次品率或反查来源。</p>
<p><strong>完备事件组</strong>：$B_1,\cdots,B_n$ 两两互斥且并为 $\Omega$，$P(B_i)>0$。</p>
<p><strong>全概率公式（由因求果）</strong>：</p>
<p>$$P(A)=\sum_{i=1}^{n}P(B_i)P(A\mid B_i)$$</p>
<p>口诀：<strong>「各来源占比 × 各来源条件下的概率，再求和」</strong>。</p>
<p><strong>贝叶斯公式（由果溯因）</strong>：</p>
<p>$$P(B_k\mid A)=\frac{P(B_k)P(A\mid B_k)}{\sum_{i=1}^{n}P(B_i)P(A\mid B_i)}=\frac{P(B_k)P(A\mid B_k)}{P(A)}$$</p>
<p>口诀：<strong>「分子是所求那一项，分母是全概率的结果」</strong>。所以<strong>先算全概率，再算贝叶斯</strong>，第二问直接用第一问的答案。</p>
<p><strong>标准解题四步</strong>：① 设 $B_i$ 为「取自第 $i$ 个来源」，$A$ 为「取到次品」；② 列出 $P(B_i)$ 与 $P(A\mid B_i)$；③ 全概率求 $P(A)$；④ 贝叶斯求 $P(B_k\mid A)$。</p>`,
        formulas: [
          { name: '全概率公式', tex: R`P(A)=\sum_{i=1}^{n}P(B_i)P(A\mid B_i)` },
          { name: '两来源情形', tex: R`P(A)=P(B_1)P(A\mid B_1)+P(B_2)P(A\mid B_2)` },
          { name: '贝叶斯公式', tex: R`P(B_k\mid A)=\frac{P(B_k)P(A\mid B_k)}{P(A)}` },
          { name: '完备事件组条件', tex: R`B_iB_j=\varnothing\ (i\ne j),\quad \bigcup_{i=1}^{n}B_i=\Omega,\quad P(B_i)>0` },
          { name: '先验与后验', tex: R`P(B_k)\ \text{为先验概率},\quad P(B_k\mid A)\ \text{为后验概率}` }
        ],
        example: {
          q: R`某厂三条流水线产量占比为 50%、30%、20%，次品率分别为 2%、3%、5%。求：(1) 任取一件是次品的概率；(2) 已知取到次品，它来自第一条线的概率。`,
          steps: [
            { why: '设事件：Bᵢ 为「来自第 i 条线」，A 为「取到次品」', tex: R`P(B_1)=0.5,\ P(B_2)=0.3,\ P(B_3)=0.2` },
            { why: '列出各条件概率', tex: R`P(A\mid B_1)=0.02,\ P(A\mid B_2)=0.03,\ P(A\mid B_3)=0.05` },
            { why: '全概率公式：占比乘次品率再求和', tex: R`P(A)=0.5\times 0.02+0.3\times 0.03+0.2\times 0.05` },
            { why: '逐项算出', tex: R`=0.010+0.009+0.010=0.029` },
            { why: '贝叶斯：分子取第一条线那一项，分母用上一问结果', tex: R`P(B_1\mid A)=\frac{0.5\times 0.02}{0.029}=\frac{0.010}{0.029}` },
            { why: '化简为分数', tex: R`=\frac{10}{29}\approx 0.345`, final: true }
          ]
        },
        traps: [
          R`全概率的权重是<strong>来源占比</strong> $P(B_i)$，不是次品率，两者不能乘反或漏项。`,
          R`各 $P(B_i)$ 之和必须为 <strong>1</strong>，算完检查一下，能立刻发现漏项。`,
          R`贝叶斯的分母是<strong>全概率 $P(A)$</strong>，不是 $P(B_k)$。`,
          R`题目问「已知次品，来自哪条线」是<strong>贝叶斯</strong>（由果溯因），问「次品率」是<strong>全概率</strong>，别搞反。`,
          R`百分数要先化成小数再算，$2\%=0.02$。`
        ],
        tip: '全概率与贝叶斯是同一道题的两问：第一问算出的 P(A) 就是第二问的分母。先做全概率，永远不吃亏。'
      }
    ],
    drill: [
      { id: 'c10q1', type: 'fill', point: 'c10p2',
        q: R`已知 $P(A)=0.6$，$P(B)=0.5$，$P(AB)=0.3$，则 $P(A\cup B)=$ ______。`,
        ans: '0.8', accept: ['0.8', '.8', '4/5'],
        sol: R`加法公式：$P(A\cup B)=P(A)+P(B)-P(AB)=0.6+0.5-0.3=0.8$。` },
      { id: 'c10q2', type: 'fill', point: 'c10p3',
        q: R`掷一枚均匀骰子，点数为偶数的概率为 ______。`,
        ans: '1/2', accept: ['1/2', '0.5', '3/6'],
        sol: R`样本点 6 个，偶数点为 $\{2,4,6\}$ 共 3 个，$P=\frac{3}{6}=\frac{1}{2}$。` },
      { id: 'c10q3', type: 'choice', point: 'c10p2',
        q: R`若 $A$ 与 $B$ 互斥，则（　）`,
        opts: [R`$P(A\cup B)=P(A)+P(B)$`, R`$P(AB)=P(A)P(B)$`, R`$P(A\cup B)=P(A)+P(B)-P(AB)$ 中 $P(AB)>0$`, R`$A$ 与 $B$ 一定独立`], ans: 0,
        sol: R`互斥即 $AB=\varnothing$，$P(AB)=0$，加法公式退化为直接相加。互斥一般<strong>不</strong>独立。` },
      { id: 'c10q4', type: 'fill', point: 'c10p4',
        q: R`已知 $P(A)=0.5$，$P(B\mid A)=0.4$，则 $P(AB)=$ ______。`,
        ans: '0.2', accept: ['0.2', '.2', '1/5'],
        sol: R`乘法公式：$P(AB)=P(A)P(B\mid A)=0.5\times 0.4=0.2$。` },
      { id: 'c10q5', type: 'fill', point: 'c10p3',
        q: R`袋中 3 红 2 白共 5 球，任取 2 个，两球全红的概率为 ______。`,
        ans: '3/10', accept: ['3/10', '0.3'],
        sol: R`$P=\frac{C_3^2}{C_5^2}=\frac{3}{10}$。分子分母都用组合（无序）。` },
      { id: 'c10q6', type: 'choice', point: 'c10p4',
        q: R`事件 $A$ 与 $B$ 相互独立的充要条件是（　）`,
        opts: [R`$P(AB)=P(A)P(B)$`, R`$AB=\varnothing$`, R`$P(A\cup B)=P(A)+P(B)$`, R`$A\cup B=\Omega$`], ans: 0,
        sol: R`独立的定义是概率可乘。$AB=\varnothing$ 是<strong>互斥</strong>，与独立不同；$P(A),P(B)>0$ 时互斥必不独立。` },
      { id: 'c10q7', type: 'fill', point: 'c10p2',
        q: R`已知 $P(A)=0.7$，则 $P(\bar{A})=$ ______。`,
        ans: '0.3', accept: ['0.3', '.3', '3/10'],
        sol: R`对立事件公式：$P(\bar{A})=1-P(A)=1-0.7=0.3$。` },
      { id: 'c10q8', type: 'fill', point: 'c10p5',
        q: R`三条流水线产量占比 $0.5,0.3,0.2$，次品率分别为 $0.02,0.03,0.05$，则任取一件为次品的概率为 ______。`,
        ans: '0.029', accept: ['0.029', '.029', '29/1000'],
        sol: R`全概率公式：$0.5\times 0.02+0.3\times 0.03+0.2\times 0.05=0.010+0.009+0.010=0.029$。` },
      { id: 'c10q9', type: 'fill', point: 'c10p5',
        q: R`承上题，已知取到的是次品，则它来自第一条流水线的概率为 ______（用最简分数）。`,
        ans: '10/29', accept: ['10/29'],
        sol: R`贝叶斯公式：$\frac{0.5\times 0.02}{0.029}=\frac{0.010}{0.029}=\frac{10}{29}$。分母就是上一问的全概率结果。` },
      { id: 'c10q10', type: 'fill', point: 'c10p3',
        q: R`同时掷两枚均匀骰子，点数之和为 7 的概率为 ______。`,
        ans: '1/6', accept: ['1/6', '6/36'],
        sol: R`样本点共 $36$ 个；和为 7 的有 $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ 共 6 个，$P=\frac{6}{36}=\frac{1}{6}$。` }
    ]
  });

  /* ================== 十一、随机变量及其数字特征 ================== */
  window.AH.chapters.push({
    id: 'c11', part: 'probability', no: '十一', name: '随机变量及其数字特征',
    score: '约 14 分', freq: '期望方差每年必考',
    desc: '概率论的后半部分。离散型写分布列求期望方差，连续型用密度函数积分。常见分布的 E 与 D 直接背表，选择填空能秒杀。',
    syllabus: [
      '随机变量以及随机变量分布函数的概念和性质，简单随机变量的分布函数',
      '离散型随机变量及其概率分布',
      '连续型随机变量及其概率分布',
      '一维随机变量的数字特征(数学期望、方差)的定义、性质及其求法'
    ],
    points: [
      {
        id: 'c11p1', title: '随机变量与分布函数', level: '理解',
        body: R`<p><strong>随机变量 $X$</strong>：把样本点映射成实数的函数，用大写 $X,Y$ 表示，取值用小写 $x,y$。</p>
<p><strong>分布函数</strong>：$F(x)=P(X\le x)$，定义域为全体实数。它完整刻画了随机变量的概率规律。</p>
<p><strong>四条性质（选择题必考）</strong>：</p>
<ol>
<li>$0\le F(x)\le 1$；</li>
<li><strong>单调不减</strong>：$x_1<x_2\Rightarrow F(x_1)\le F(x_2)$；</li>
<li>$F(-\infty)=0$，$F(+\infty)=1$；</li>
<li><strong>右连续</strong>：$F(x+0)=F(x)$。</li>
</ol>
<p><strong>用分布函数算概率</strong>：</p>
<ul>
<li>$P(a<X\le b)=F(b)-F(a)$；</li>
<li>$P(X>a)=1-F(a)$；</li>
<li>$P(X=a)=F(a)-F(a-0)$（连续型恒为 0）。</li>
</ul>
<p><strong>连续型的重要特点</strong>：$P(X=a)=0$，所以 $P(a<X<b)=P(a\le X\le b)$，端点取不取都一样。离散型则完全不同，端点必须算清。</p>`,
        formulas: [
          { name: '分布函数定义', tex: R`F(x)=P(X\le x),\quad x\in\mathbb{R}` },
          { name: '四条性质', tex: R`0\le F\le 1;\quad \text{单调不减};\quad F(-\infty)=0,\ F(+\infty)=1;\quad \text{右连续}` },
          { name: '区间概率', tex: R`P(a<X\le b)=F(b)-F(a)` },
          { name: '尾部概率', tex: R`P(X>a)=1-F(a)` },
          { name: '单点概率', tex: R`P(X=a)=F(a)-F(a-0)` },
          { name: '连续型单点', tex: R`X\ \text{连续型}\ \Rightarrow\ P(X=a)=0` },
          { name: '与密度的关系', tex: R`F(x)=\int_{-\infty}^{x}f(t)\,\mathrm{d}t,\qquad F'(x)=f(x)` }
        ],
        example: {
          q: R`设 $X$ 的分布函数为 $F(x)=\begin{cases}0,&x<0\\x^2,&0\le x<1\\1,&x\ge 1\end{cases}$，求 $P(0.5<X\le 0.8)$。`,
          steps: [
            { why: '用区间概率公式', tex: R`P(0.5<X\le 0.8)=F(0.8)-F(0.5)` },
            { why: '两点都落在 [0,1) 段，用 F(x)=x²', tex: R`F(0.8)=0.64,\qquad F(0.5)=0.25` },
            { why: '相减', tex: R`=0.64-0.25=0.39`, final: true }
          ]
        },
        traps: [
          R`分布函数是<strong>右连续</strong>，不是左连续，这是常考的性质辨析。`,
          R`$F(x)=P(X\le x)$ 带<strong>等号</strong>，写成 $P(X<x)$ 在离散型会出错。`,
          R`$F(-\infty)=0$、$F(+\infty)=1$，两个极限别记反。`,
          R`连续型 $P(X=a)=0$，但离散型一般不为 0，端点要区分。`
        ],
        tip: '分布函数四条性质：有界、不减、两端 0 和 1、右连续。选择题就考这四条。'
      },
      {
        id: 'c11p2', title: '离散型随机变量及其分布', level: '掌握',
        body: R`<p><strong>分布列（概率分布）</strong>：列出 $X$ 的所有可能取值 $x_i$ 及对应概率 $p_i=P(X=x_i)$。</p>
<p><strong>两条必须满足的条件</strong>：$p_i\ge 0$；$\sum_i p_i=1$。<strong>「概率和为 1」是求未知参数的唯一方程</strong>，考试常以此设问。</p>
<p><strong>常见离散分布</strong>：</p>
<ul>
<li><strong>两点分布（0-1 分布）</strong>：$P(X=1)=p$，$P(X=0)=1-p$；$E=p$，$D=p(1-p)$；</li>
<li><strong>二项分布 $X\sim B(n,p)$</strong>：$n$ 次独立重复试验中成功次数，$P(X=k)=C_n^k p^k(1-p)^{n-k}$；$E=np$，$D=np(1-p)$；</li>
<li><strong>泊松分布 $X\sim P(\lambda)$</strong>：$P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}$；$E=D=\lambda$（<strong>期望方差相等</strong>，这是识别标志）。</li>
</ul>
<p><strong>求分布列的步骤</strong>：确定 $X$ 的所有取值 → 逐个算概率（用古典概型或独立性）→ 列表 → <strong>验算概率和为 1</strong>。</p>`,
        formulas: [
          { name: '分布列条件', tex: R`p_i\ge 0,\qquad \sum_{i}p_i=1` },
          { name: '两点分布', tex: R`P(X=1)=p,\ P(X=0)=1-p;\quad E=p,\ D=p(1-p)` },
          { name: '二项分布', tex: R`P(X=k)=C_n^k p^k(1-p)^{n-k},\quad k=0,1,\cdots,n` },
          { name: '二项分布特征数', tex: R`X\sim B(n,p):\quad E(X)=np,\quad D(X)=np(1-p)` },
          { name: '泊松分布', tex: R`P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\quad k=0,1,2,\cdots` },
          { name: '泊松特征数', tex: R`X\sim P(\lambda):\quad E(X)=D(X)=\lambda` },
          { name: '离散型期望', tex: R`E(X)=\sum_i x_i p_i` }
        ],
        example: {
          q: R`设 $X$ 的分布列为 $P(X=0)=0.3$，$P(X=1)=0.5$，$P(X=2)=0.2$，求 $E(X)$ 与 $D(X)$。`,
          steps: [
            { why: '先验算概率和', tex: R`0.3+0.5+0.2=1\ \checkmark` },
            { why: '期望 = 取值乘概率再求和', tex: R`E(X)=0\times 0.3+1\times 0.5+2\times 0.2=0.9` },
            { why: '算 E(X²)：取值平方乘概率', tex: R`E(X^2)=0^2\times 0.3+1^2\times 0.5+2^2\times 0.2=1.3` },
            { why: '用方差公式 D(X)=E(X²)−[E(X)]²', tex: R`D(X)=1.3-0.9^2=1.3-0.81=0.49`, final: true }
          ]
        },
        traps: [
          R`算方差用 $D(X)=E(X^2)-[E(X)]^2$，<strong>不是</strong> $E(X^2)-E(X)$，平方别漏。`,
          R`$E(X^2)\ne [E(X)]^2$，必须先平方取值再加权。`,
          R`二项分布 $D=np(1-p)$，别写成 $np$；泊松才是 $E=D=\lambda$。`,
          R`分布列概率和必须为 1，算完一定验算。`
        ],
        tip: '离散型三件套：分布列 → E(X)=Σxᵢpᵢ → D(X)=E(X²)−[E(X)]²。按顺序算不会乱。'
      },
      {
        id: 'c11p3', title: '连续型随机变量与概率密度', level: '掌握',
        body: R`<p><strong>概率密度 $f(x)$</strong> 满足两条：$f(x)\ge 0$；$\displaystyle\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=1$。<strong>「全积分为 1」是求待定常数的方程</strong>。</p>
<p><strong>概率 = 密度在区间上的积分</strong>：$P(a<X\le b)=\int_a^b f(x)\,\mathrm{d}x$。注意 $f(x)$ 本身<strong>不是概率</strong>，可以大于 1。</p>
<p><strong>常见连续分布</strong>：</p>
<ul>
<li><strong>均匀分布 $X\sim U(a,b)$</strong>：$f(x)=\dfrac{1}{b-a}$（$a<x<b$）；$E=\dfrac{a+b}{2}$，$D=\dfrac{(b-a)^2}{12}$；</li>
<li><strong>指数分布 $X\sim E(\lambda)$</strong>：$f(x)=\lambda e^{-\lambda x}$（$x>0$）；$E=\dfrac{1}{\lambda}$，$D=\dfrac{1}{\lambda^2}$；</li>
<li><strong>正态分布 $X\sim N(\mu,\sigma^2)$</strong>：$E=\mu$，$D=\sigma^2$；密度关于 $x=\mu$ 对称；标准化 $Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$。</li>
</ul>
<p><strong>注意</strong>：$N(\mu,\sigma^2)$ 的第二个参数是<strong>方差</strong>不是标准差。$N(2,9)$ 表示 $\mu=2$、$\sigma=3$。</p>`,
        formulas: [
          { name: '密度两条性质', tex: R`f(x)\ge 0,\qquad \int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=1` },
          { name: '区间概率', tex: R`P(a<X\le b)=\int_a^b f(x)\,\mathrm{d}x` },
          { name: '均匀分布', tex: R`X\sim U(a,b):\quad E=\frac{a+b}{2},\quad D=\frac{(b-a)^2}{12}` },
          { name: '指数分布', tex: R`X\sim E(\lambda):\quad f(x)=\lambda e^{-\lambda x}\ (x>0),\quad E=\frac{1}{\lambda},\quad D=\frac{1}{\lambda^2}` },
          { name: '正态分布', tex: R`X\sim N(\mu,\sigma^2):\quad E=\mu,\quad D=\sigma^2` },
          { name: '标准化', tex: R`Z=\frac{X-\mu}{\sigma}\sim N(0,1)` },
          { name: '连续型期望', tex: R`E(X)=\int_{-\infty}^{+\infty}x f(x)\,\mathrm{d}x` },
          { name: '分布函数与密度', tex: R`F(x)=\int_{-\infty}^{x}f(t)\,\mathrm{d}t,\qquad f(x)=F'(x)` }
        ],
        example: {
          q: R`设 $X$ 的密度为 $f(x)=\begin{cases}2x,&0<x<1\\0,&\text{其他}\end{cases}$，求 $E(X)$。`,
          steps: [
            { why: '先验证是合法密度：全积分应为 1', tex: R`\int_0^1 2x\,\mathrm{d}x=[x^2]_0^1=1\ \checkmark` },
            { why: '连续型期望公式：x 乘密度再积分', tex: R`E(X)=\int_0^1 x\cdot 2x\,\mathrm{d}x=\int_0^1 2x^2\,\mathrm{d}x` },
            { why: '求原函数并代限', tex: R`=\left[\frac{2x^3}{3}\right]_0^1=\frac{2}{3}`, final: true }
          ]
        },
        traps: [
          R`$f(x)$ 是<strong>密度</strong>不是概率，可以大于 1；概率必须积分后才得到。`,
          R`$N(\mu,\sigma^2)$ 第二个参数是<strong>方差</strong>，$N(2,9)$ 的 $\sigma=3$ 不是 9。`,
          R`均匀分布方差是 $\frac{(b-a)^2}{12}$，分母 12 别记成 4 或 3。`,
          R`指数分布 $E=\frac{1}{\lambda}$、$D=\frac{1}{\lambda^2}$，两个指数不同。`,
          R`积分区间要按密度的<strong>非零段</strong>来写，其余段为 0 不用积。`
        ],
        tip: '连续型题目第一步永远是「用全积分等于 1 定常数」，第二步才是算概率或期望。'
      },
      {
        id: 'c11p4', title: '数学期望与方差的定义、性质', level: '掌握',
        body: R`<p><strong>数学期望 $E(X)$</strong>：取值的加权平均，权重是概率。离散型 $\sum x_ip_i$，连续型 $\int xf(x)\mathrm{d}x$。</p>
<p><strong>方差 $D(X)$</strong>：刻画取值的<strong>离散程度</strong>，定义为 $D(X)=E\{[X-E(X)]^2\}$，实用公式：</p>
<p>$$D(X)=E(X^2)-[E(X)]^2$$</p>
<p><strong>标准差</strong> $\sigma(X)=\sqrt{D(X)}$，与 $X$ 同量纲。</p>
<p><strong>期望的性质（线性，最重要）</strong>：</p>
<ul>
<li>$E(C)=C$；</li>
<li>$E(aX+b)=aE(X)+b$；</li>
<li>$E(X+Y)=E(X)+E(Y)$（<strong>无需独立</strong>）；</li>
<li>$X,Y$ <strong>独立</strong>时 $E(XY)=E(X)E(Y)$。</li>
</ul>
<p><strong>方差的性质（注意系数要平方）</strong>：</p>
<ul>
<li>$D(C)=0$；</li>
<li>$D(X+C)=D(X)$（<strong>平移不改变离散程度</strong>）；</li>
<li>$D(aX)=a^2D(X)$；</li>
<li>$D(aX+b)=a^2D(X)$（<strong>加常数不影响，乘系数要平方</strong>）；</li>
<li>$X,Y$ 独立时 $D(X\pm Y)=D(X)+D(Y)$（<strong>相减也是加</strong>）。</li>
</ul>
<p>另外恒有 $D(X)\ge 0$，故 $E(X^2)\ge[E(X)]^2$。</p>`,
        formulas: [
          { name: '期望定义（离散）', tex: R`E(X)=\sum_i x_i p_i` },
          { name: '期望定义（连续）', tex: R`E(X)=\int_{-\infty}^{+\infty}x f(x)\,\mathrm{d}x` },
          { name: '方差实用公式', tex: R`D(X)=E(X^2)-[E(X)]^2` },
          { name: '期望线性', tex: R`E(aX+b)=aE(X)+b` },
          { name: '和的期望', tex: R`E(X+Y)=E(X)+E(Y)\quad(\text{无需独立})` },
          { name: '方差平移不变', tex: R`D(X+C)=D(X),\qquad D(C)=0` },
          { name: '方差数乘', tex: R`D(aX+b)=a^2 D(X)` },
          { name: '独立时的和差方差', tex: R`X,Y\ \text{独立}\ \Rightarrow\ D(X\pm Y)=D(X)+D(Y)` },
          { name: '独立时的积期望', tex: R`X,Y\ \text{独立}\ \Rightarrow\ E(XY)=E(X)E(Y)` },
          { name: '非负性', tex: R`D(X)\ge 0\ \Rightarrow\ E(X^2)\ge[E(X)]^2` }
        ],
        example: {
          q: R`已知 $E(X)=2$，$D(X)=3$，求 $E(2X+3)$ 与 $D(2X+3)$。`,
          steps: [
            { why: '期望是线性的，系数与常数都照搬', tex: R`E(2X+3)=2E(X)+3=2\times 2+3=7` },
            { why: '方差：加常数不影响，乘系数要平方', tex: R`D(2X+3)=2^2 D(X)=4\times 3` },
            { why: '得出结果', tex: R`D(2X+3)=12`, final: true }
          ]
        },
        traps: [
          R`$D(aX+b)=a^2D(X)$，系数<strong>要平方</strong>，常数<strong>直接消失</strong>。写成 $aD(X)+b$ 是最高频错误。`,
          R`$D(X-Y)=D(X)+D(Y)$（独立时），<strong>不是</strong>相减。`,
          R`$E(X+Y)=E(X)+E(Y)$ <strong>不需要</strong>独立；但 $E(XY)=E(X)E(Y)$ <strong>需要</strong>独立。`,
          R`$D(X)=E(X^2)-[E(X)]^2$，是期望的<strong>平方</strong>，不是平方的期望。`,
          R`$D(C)=0$ 而 $E(C)=C$，常数的两个特征数不同。`
        ],
        tip: '期望「照搬」，方差「平方且丢常数」。记住 D(2X+3)=4D(X) 这一个例子就够用了。'
      },
      {
        id: 'c11p5', title: '常见分布特征数速查与综合题', level: '掌握',
        body: R`<p>考试里选择填空常直接给分布类型问 $E$、$D$，<strong>背表就能秒杀</strong>，不必推导。下面这张表是本章最高性价比的记忆内容。</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>分布</th><th>记号</th><th>期望 E(X)</th><th>方差 D(X)</th></tr></thead><tbody>
<tr><td class="k">两点分布</td><td>$X\sim B(1,p)$</td><td>$p$</td><td>$p(1-p)$</td></tr>
<tr><td class="k">二项分布</td><td>$X\sim B(n,p)$</td><td>$np$</td><td>$np(1-p)$</td></tr>
<tr><td class="k">泊松分布</td><td>$X\sim P(\lambda)$</td><td>$\lambda$</td><td>$\lambda$</td></tr>
<tr><td class="k">均匀分布</td><td>$X\sim U(a,b)$</td><td>$\frac{a+b}{2}$</td><td>$\frac{(b-a)^2}{12}$</td></tr>
<tr><td class="k">指数分布</td><td>$X\sim E(\lambda)$</td><td>$\frac{1}{\lambda}$</td><td>$\frac{1}{\lambda^2}$</td></tr>
<tr><td class="k">正态分布</td><td>$X\sim N(\mu,\sigma^2)$</td><td>$\mu$</td><td>$\sigma^2$</td></tr>
</tbody></table></div>
<p><strong>识别技巧</strong>：$E=D$ 是<strong>泊松</strong>的标志；$D$ 的分母有 12 是<strong>均匀</strong>；$E$ 与 $D$ 是倒数关系（$D=E^2$）是<strong>指数</strong>。</p>
<p><strong>综合题套路</strong>：先由「概率和为 1」或「密度全积分为 1」定参数 → 再求 $E$、$D$ → 最后用线性性质求 $E(aX+b)$、$D(aX+b)$。</p>`,
        formulas: [
          { name: '二项分布', tex: R`X\sim B(n,p):\quad E=np,\quad D=np(1-p)` },
          { name: '泊松分布', tex: R`X\sim P(\lambda):\quad E=D=\lambda` },
          { name: '均匀分布', tex: R`X\sim U(a,b):\quad E=\frac{a+b}{2},\quad D=\frac{(b-a)^2}{12}` },
          { name: '指数分布', tex: R`X\sim E(\lambda):\quad E=\frac{1}{\lambda},\quad D=\frac{1}{\lambda^2}` },
          { name: '正态分布', tex: R`X\sim N(\mu,\sigma^2):\quad E=\mu,\quad D=\sigma^2` },
          { name: '标准正态', tex: R`X\sim N(0,1):\quad E=0,\quad D=1` },
          { name: '线性变换', tex: R`E(aX+b)=aE(X)+b,\qquad D(aX+b)=a^2D(X)` }
        ],
        example: {
          q: R`设 $X\sim B(10,\ 0.3)$，求 $E(X)$、$D(X)$ 与 $D(2X+3)$。`,
          steps: [
            { why: '识别为二项分布，n=10，p=0.3，直接套表', tex: R`E(X)=np=10\times 0.3=3` },
            { why: '方差公式 np(1−p)', tex: R`D(X)=np(1-p)=10\times 0.3\times 0.7=2.1` },
            { why: '线性变换：系数平方，常数丢弃', tex: R`D(2X+3)=4D(X)=4\times 2.1=8.4`, final: true }
          ]
        },
        traps: [
          R`$X\sim B(10,0.3)$ 的方差是 $2.1$ 不是 $3$，别把 $E$ 当 $D$。`,
          R`$U(0,4)$ 的方差是 $\frac{16}{12}=\frac{4}{3}$，不是 $\frac{4}{12}$，分子要<strong>平方</strong>。`,
          R`$N(\mu,\sigma^2)$ 中 $\sigma^2$ 已是方差，不要再平方一次。`,
          R`泊松分布 $E=D=\lambda$，若题目给 $E=2$ 则 $D$ 也是 2。`
        ],
        tip: '把上面那张六行表默写三遍，本章一半的小题就能直接报答案。'
      }
    ],
    drill: [
      { id: 'c11q1', type: 'fill', point: 'c11p2',
        q: R`设 $P(X=0)=0.3$，$P(X=1)=0.5$，$P(X=2)=0.2$，则 $E(X)=$ ______。`,
        ans: '0.9', accept: ['0.9', '.9', '9/10'],
        sol: R`$E(X)=0\times 0.3+1\times 0.5+2\times 0.2=0.5+0.4=0.9$。` },
      { id: 'c11q2', type: 'fill', point: 'c11p4',
        q: R`承上题，$D(X)=$ ______。`,
        ans: '0.49', accept: ['0.49', '.49', '49/100'],
        sol: R`$E(X^2)=0+1\times 0.5+4\times 0.2=1.3$，$D(X)=E(X^2)-[E(X)]^2=1.3-0.81=0.49$。` },
      { id: 'c11q3', type: 'choice', point: 'c11p1',
        q: R`关于分布函数 $F(x)$，下列说法<strong>错误</strong>的是（　）`,
        opts: [R`$F(x)$ 左连续`, R`$F(x)$ 单调不减`, R`$F(-\infty)=0$，$F(+\infty)=1$`, R`$0\le F(x)\le 1`], ans: 0,
        sol: R`分布函数是<strong>右连续</strong>，不是左连续。其余三条都是分布函数的基本性质。` },
      { id: 'c11q4', type: 'fill', point: 'c11p5',
        q: R`设 $X\sim B(10,\ 0.3)$，则 $E(X)=$ ______。`,
        ans: '3', accept: ['3'],
        sol: R`二项分布 $E(X)=np=10\times 0.3=3$。` },
      { id: 'c11q5', type: 'fill', point: 'c11p5',
        q: R`设 $X\sim B(10,\ 0.3)$，则 $D(X)=$ ______。`,
        ans: '2.1', accept: ['2.1', '21/10'],
        sol: R`$D(X)=np(1-p)=10\times 0.3\times 0.7=2.1$。注意不是 $np$。` },
      { id: 'c11q6', type: 'fill', point: 'c11p5',
        q: R`设 $X\sim P(2)$（泊松分布），则 $D(X)=$ ______。`,
        ans: '2', accept: ['2'],
        sol: R`泊松分布的期望与方差相等，都等于 $\lambda$，故 $D(X)=2$。` },
      { id: 'c11q7', type: 'choice', point: 'c11p3',
        q: R`概率密度函数 $f(x)$ 必须满足（　）`,
        opts: [R`$f(x)\ge 0$ 且 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=1$`, R`$0\le f(x)\le 1$`, R`$f(x)$ 单调不减`, R`$\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=0$`], ans: 0,
        sol: R`密度非负且全积分为 1。密度值<strong>可以大于 1</strong>，它本身不是概率。` },
      { id: 'c11q8', type: 'fill', point: 'c11p5',
        q: R`设 $X\sim U(0,4)$（均匀分布），则 $D(X)=$ ______（用最简分数）。`,
        ans: '4/3', accept: ['4/3', '16/12'],
        sol: R`$D(X)=\frac{(b-a)^2}{12}=\frac{(4-0)^2}{12}=\frac{16}{12}=\frac{4}{3}$。分子要平方。` },
      { id: 'c11q9', type: 'fill', point: 'c11p3',
        q: R`设 $X$ 的密度为 $f(x)=2x\ (0<x<1)$，其余为 0，则 $E(X)=$ ______（用最简分数）。`,
        ans: '2/3', accept: ['2/3'],
        sol: R`$E(X)=\int_0^1 x\cdot 2x\,\mathrm{d}x=\int_0^1 2x^2\mathrm{d}x=\left[\frac{2x^3}{3}\right]_0^1=\frac{2}{3}$。` },
      { id: 'c11q10', type: 'choice', point: 'c11p4',
        q: R`设 $D(X)$ 存在，则 $D(2X+3)=$（　）`,
        opts: [R`$4D(X)$`, R`$2D(X)+3$`, R`$4D(X)+3$`, R`$2D(X)$`], ans: 0,
        sol: R`$D(aX+b)=a^2D(X)$：系数平方得 4，加常数 3 对方差<strong>无影响</strong>。` }
    ]
  });
})();
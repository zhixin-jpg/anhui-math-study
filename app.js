/* 徽墨演算 · 安徽专升本高等数学 —— 全部交互逻辑（离线、无依赖、file:// 可直接打开） */
(function () {
  'use strict';

  var MT = window.MathTex;
  var CH = window.AH.chapters;
  var KEY = 'anhui-math.v1';

  var PARTS = [
    { key: 'calculus', name: '微积分', weight: 60, range: '考纲一～六章', color: 'var(--calculus)', chip: 'azure', icon: 'chart' },
    { key: 'algebra', name: '线性代数', weight: 20, range: '考纲七～九章', color: 'var(--algebra)', chip: 'teal', icon: 'layers' },
    { key: 'probability', name: '概率论', weight: 20, range: '考纲十～十一章', color: 'var(--probability)', chip: 'violet', icon: 'target' }
  ];
  var CH_COLOR = ['var(--azure)', 'var(--teal)', 'var(--violet)', 'var(--rose)', 'var(--amber)', 'var(--celadon)',
    'var(--teal)', 'var(--azure)', 'var(--violet)', 'var(--amber)', 'var(--rose)'];
  var TABS = [
    { key: 'points', name: '讲解', icon: 'book' },
    { key: 'formulas', name: '公式', icon: 'list' },
    { key: 'examples', name: '例题', icon: 'cap' },
    { key: 'quiz', name: '自测', icon: 'target' },
    { key: 'syllabus', name: '考纲', icon: 'flag' }
  ];
  var FLASH = [
    ['c1p3', 0], ['c1p4', 0], ['c1p4', 1], ['c2p2', 8], ['c2p2', 9], ['c2p3', 0],
    ['c3p2', 0], ['c3p3', 2], ['c4p1', 0], ['c4p2', 1], ['c4p4', 0], ['c5p2', 1],
    ['c5p2', 3], ['c5p3', 2], ['c5p3', 3], ['c5p4', 1], ['c5p5', 2], ['c6p3', 0],
    ['c6p4', 2], ['c6p5', 4], ['c7p1', 0], ['c7p4', 3], ['c8p2', 3], ['c8p3', 3],
    ['c9p3', 4], ['c9p4', 2], ['c10p2', 0], ['c10p4', 0], ['c10p5', 0], ['c10p5', 2],
    ['c11p4', 2], ['c11p4', 6], ['c11p5', 0], ['c11p5', 2]
  ];

  var byId = {}, pointById = {}, qById = {};
  CH.forEach(function (c, i) {
    c.color = CH_COLOR[i % CH_COLOR.length];
    c.partInfo = PARTS.filter(function (p) { return p.key === c.part; })[0];
    byId[c.id] = c;
    c.points.forEach(function (p) { p.chapter = c; pointById[p.id] = p; });
    c.drill.forEach(function (q) { q.chapter = c; qById[q.id] = q; });
  });
  var ALL_POINTS = CH.reduce(function (a, c) { return a.concat(c.points); }, []);
  var ALL_Q = CH.reduce(function (a, c) { return a.concat(c.drill); }, []);
  var ALL_FX = ALL_POINTS.reduce(function (a, p) {
    return a.concat(p.formulas.map(function (f, i) { return { f: f, i: i, p: p }; }));
  }, []);

  /* ---------------- 工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function ic(n, s) { s = s || 15; return '<svg width="' + s + '" height="' + s + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function rich(s) { return MT.rich(s); }
  function tex(s) { return MT.inline(s); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function $(id) { return document.getElementById(id); }
  function norm(s) {
    var t = String(s == null ? '' : s).trim().toLowerCase();
    t = t.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
    t = t.replace(/π/g, 'pi').replace(/−/g, '-').replace(/[（]/g, '(').replace(/[）]/g, ')');
    t = t.replace(/\\/g, '').replace(/\s+/g, '');
    t = t.replace(/left|right|mathrm|mathbb|text|dfrac|tfrac|cdot|times/g, '');
    t = t.replace(/[{}*·,;]/g, '');
    return t;
  }
  function numOf(s) {
    var t = norm(s);
    var m = t.match(/^\(?(-?[\d.]+)\)?\/\(?(-?[\d.]+)\)?$/);
    if (m) { var d = parseFloat(m[2]); return d ? parseFloat(m[1]) / d : null; }
    if (/^-?[\d.]+$/.test(t)) return parseFloat(t);
    return null;
  }
  var ANSWER_TEX = {
    c6q1: '2xy+y^{2}', c6q7: '\\frac{1}{2}',
    c10q2: '\\frac{1}{2}', c10q5: '\\frac{3}{10}', c10q9: '\\frac{10}{29}', c10q10: '\\frac{1}{6}',
    c11q8: '\\frac{4}{3}', c11q9: '\\frac{2}{3}'
  };
  function answerTex(q) {
    if (ANSWER_TEX[q.id]) return ANSWER_TEX[q.id];
    var list = q.accept || [];
    for (var i = 0; i < list.length; i++) if (/[\\{]/.test(String(list[i]))) return list[i];
    return q.ans;
  }
  function ansMatch(given, q) {
    var g = norm(given);
    if (!g) return false;
    var list = (q.accept || []).concat([q.ans]);
    for (var i = 0; i < list.length; i++) if (norm(list[i]) === g) return true;
    var a = numOf(given), b = numOf(q.ans);
    return a !== null && b !== null && Math.abs(a - b) < 1e-9;
  }
  function fmtTime(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    return s < 60 ? s + ' 秒' : Math.floor(s / 60) + ' 分 ' + (s % 60) + ' 秒';
  }
  function daysTo(dateStr) {
    if (!dateStr) return null;
    var d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return null;
    var now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.round((d - now) / 86400000);
  }
  function dateKey(d) {
    d = d || new Date();
    var y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }
  function addDaysKey(key, n) {
    var d = new Date(key + 'T00:00:00');
    d.setDate(d.getDate() + n);
    return dateKey(d);
  }
  function shortDate(key) {
    if (!key) return '—';
    var p = key.split('-');
    return Number(p[1]) + '月' + Number(p[2]) + '日';
  }

  /* ---------------- 状态 ---------------- */
  var DEF = {
    theme: 'ink', fs: 0, density: 'comfortable',
    mode: 'learn', chapter: 'c1', tab: 'points',
    open: { c1p1: true }, mastery: {}, syl: {}, wrong: {},
    memorize: false, stepwise: true, randomQuiz: false,
    examDate: '2027-04-17',
    diagnostics: [],
    plans: {}, planDone: {},
    stats: { answered: 0, correct: 0, byCh: {} },
    drillCfg: { scope: 'all', count: 10, random: true },
    flashSeed: 1, flashOpen: {}, trapOpen: {}
  };
  var S = JSON.parse(JSON.stringify(DEF));
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var saved = JSON.parse(raw);
      Object.keys(DEF).forEach(function (k) { if (saved[k] !== undefined) S[k] = saved[k]; });
      S.open = saved.open || { c1p1: true };
      S.stats = saved.stats || { answered: 0, correct: 0, byCh: {} };
      S.drillCfg = saved.drillCfg || DEF.drillCfg;
      S.diagnostics = Array.isArray(saved.diagnostics) ? saved.diagnostics : [];
      S.plans = saved.plans && typeof saved.plans === 'object' ? saved.plans : {};
      S.planDone = saved.planDone && typeof saved.planDone === 'object' ? saved.planDone : {};
    }
  } catch (e) { /* 隐私模式或 file:// 限制时退化为内存态 */ }
  Object.keys(S.wrong).forEach(function (id) {
    var w = S.wrong[id];
    if (!w || w.due) return;
    w.stage = 0; w.first = w.last || Date.now(); w.reviews = [];
    w.due = addDaysKey(dateKey(new Date(w.last || Date.now())), 1);
  });
  if (!byId[S.chapter]) S.chapter = 'c1';
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
    }, 220);
  }

  var sess = { quiz: {}, drill: null };
  var searchState = { q: '', items: [], active: 0, open: false };

  /* ---------------- 进度统计 ---------------- */
  function chMastery(c) {
    var n = 0; c.points.forEach(function (p) { if (S.mastery[p.id]) n++; });
    return { done: n, total: c.points.length, pct: pct(n, c.points.length) };
  }
  function partStat(key) {
    var cs = CH.filter(function (c) { return c.part === key; });
    var done = 0, total = 0, sylDone = 0, sylTotal = 0;
    cs.forEach(function (c) {
      var m = chMastery(c); done += m.done; total += m.total;
      sylTotal += c.syllabus.length;
      sylDone += (S.syl[c.id] || []).length;
    });
    return { done: done, total: total, pct: pct(done, total), sylDone: sylDone, sylTotal: sylTotal, chapters: cs };
  }
  function chAcc(cid) {
    var s = S.stats.byCh[cid];
    return s && s.a ? { a: s.a, c: s.c, pct: pct(s.c, s.a) } : null;
  }
  function totalMastery() {
    var n = 0; ALL_POINTS.forEach(function (p) { if (S.mastery[p.id]) n++; });
    return { done: n, total: ALL_POINTS.length, pct: pct(n, ALL_POINTS.length) };
  }
  function wrongList() {
    return Object.keys(S.wrong).map(function (id) { return qById[id]; })
      .filter(Boolean)
      .sort(function (a, b) {
        var wa = S.wrong[a.id], wb = S.wrong[b.id];
        return String(wa.due || '').localeCompare(String(wb.due || '')) || (wb.n || 1) - (wa.n || 1);
      });
  }
  function dueWrongList() {
    var today = dateKey();
    return wrongList().filter(function (q) { return !S.wrong[q.id].due || S.wrong[q.id].due <= today; });
  }
  function addWrong(q) {
    var w = S.wrong[q.id];
    if (!w) {
      w = { n: 0, cid: q.chapter.id, pid: q.point, first: Date.now(), stage: 0, reviews: [] };
      S.wrong[q.id] = w;
    }
    w.n++; w.last = Date.now(); w.stage = 0; w.due = addDaysKey(dateKey(), 1);
    w.reviews = w.reviews || []; w.reviews.push({ ts: Date.now(), ok: false });
  }
  function passWrong(q) {
    var w = S.wrong[q.id];
    if (!w) return null;
    w.reviews = w.reviews || []; w.reviews.push({ ts: Date.now(), ok: true }); w.lastReview = Date.now();
    if ((w.stage || 0) >= 2) { delete S.wrong[q.id]; return { done: true }; }
    w.stage = (w.stage || 0) + 1;
    w.due = addDaysKey(dateKey(), w.stage === 1 ? 2 : 4);
    return { done: false, stage: w.stage, due: w.due };
  }
  function wrongStageText(w) {
    if (!w) return '';
    var due = w.due || addDaysKey(dateKey(), 1);
    if (due <= dateKey()) return '今日到期';
    if ((w.stage || 0) === 0) return shortDate(due) + ' 复习';
    if ((w.stage || 0) === 1) return shortDate(due) + ' 二轮';
    return shortDate(due) + ' 三轮';
  }
  function weakness() {
    return CH.map(function (c) {
      var m = chMastery(c), acc = chAcc(c.id);
      var gap = (1 - m.pct / 100) * 0.62 + (1 - (acc ? acc.pct : 55) / 100) * 0.38;
      return { c: c, m: m, acc: acc, gap: gap };
    }).sort(function (a, b) { return b.gap - a.gap; });
  }

  /* ---------------- 提示 / 弹层 ---------------- */
  function toast(msg, kind, actionLabel, action) {
    var box = $('toasts');
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || 'ok');
    el.innerHTML = ic(kind === 'err' ? 'alert' : kind === 'warn' ? 'alert' : 'check') +
      '<span>' + esc(msg) + '</span>' + (actionLabel ? '<button type="button">' + esc(actionLabel) + '</button>' : '');
    box.appendChild(el);
    var btn = el.querySelector('button');
    var killed = false;
    function kill() {
      if (killed) return; killed = true;
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }
    if (btn) btn.addEventListener('click', function () { action && action(); kill(); });
    setTimeout(kill, actionLabel ? 6000 : 2600);
    while (box.children.length > 3) box.removeChild(box.firstChild);
  }
  function modal(title, bodyHTML, buttons) {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = bodyHTML;
    var foot = $('modalFoot'); foot.innerHTML = '';
    (buttons || [{ label: '知道了', cls: 'btn-primary', act: 'close' }]).forEach(function (b) {
      var el = document.createElement('button');
      el.className = 'btn ' + (b.cls || 'btn-ghost');
      el.textContent = b.label;
      el.addEventListener('click', function () {
        if (b.act === 'close' || b.keep !== true) closeModal();
        b.fn && b.fn();
      });
      foot.appendChild(el);
    });
    $('modal').classList.add('on');
    var first = foot.querySelector('button'); first && first.focus();
  }
  function closeModal() { $('modal').classList.remove('on'); }
  function openSettings() {
    modal('学习设置', '<div style="display:flex;flex-direction:column;gap:12px">' +
      '<div><div class="tb-lbl" style="margin-bottom:5px">主题</div><div class="seg" style="width:100%"><button data-act="theme-set" data-v="ink" aria-selected="' + (S.theme === 'ink') + '" style="flex:1">墨夜</button><button data-act="theme-set" data-v="paper" aria-selected="' + (S.theme === 'paper') + '" style="flex:1">宣纸</button></div></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between"><span class="tb-lbl">字号</span><span class="stepper"><button data-act="fs" data-v="-1">−</button><span class="fs-val">' + ['标准', '大', '特大'][S.fs] + '</span><button data-act="fs" data-v="1">+</button></span></div>' +
      '<label class="switch"><input type="checkbox" data-act="density"' + (S.density === 'compact' ? ' checked' : '') + '><i></i>紧凑排版</label>' +
      '<label class="switch"><input type="checkbox" data-act="memorize"' + (S.memorize ? ' checked' : '') + '><i></i>公式默写（遮住公式）</label>' +
      '<label class="switch"><input type="checkbox" data-act="stepwise"' + (S.stepwise ? ' checked' : '') + '><i></i>例题分步显示</label>' +
      '<label class="switch"><input type="checkbox" data-act="randomQuiz"' + (S.randomQuiz ? ' checked' : '') + '><i></i>自测随机题序</label>' +
      '<div><div class="tb-lbl" style="margin-bottom:5px">目标考试日</div><input type="date" data-act="examDate" value="' + esc(S.examDate) + '" style="width:100%"></div>' +
      '<div style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm" data-act="print">' + ic('print', 13) + '打印讲义</button><button class="btn btn-danger btn-sm" data-act="reset">' + ic('refresh', 13) + '重置记录</button></div>' +
      '</div>', [{ label: '完成', cls: 'btn-primary' }]);
    $('scrim').classList.add('on');
  }

  /* ---------------- 侧栏 / 右栏 ---------------- */
  function navHTML() {
    var out = '';
    PARTS.forEach(function (pt) {
      var st = partStat(pt.key);
      out += '<div class="part">' +
        '<div class="part-head"><span class="part-dot" style="background:' + pt.color + '"></span>' +
        '<span class="part-name">' + pt.name + '</span><span class="part-weight">' + pt.weight + '% · ' + st.pct + '%</span></div>' +
        '<div class="part-bar"><i style="width:' + st.pct + '%;background:' + pt.color + '"></i></div><ul class="navlist">';
      st.chapters.forEach(function (c) {
        var m = chMastery(c);
        out += '<li><button class="navitem" data-act="chapter" data-id="' + c.id + '" style="--nav-c:' + c.color + '"' +
          (S.chapter === c.id && S.mode === 'learn' ? ' aria-current="true"' : '') + '>' +
          '<span class="nav-num">' + c.no + '</span>' +
          '<span class="nav-txt"><span class="nav-name">' + esc(c.name) + '</span>' +
          '<span class="nav-meta"><span class="nav-mini"><i style="width:' + m.pct + '%"></i></span>' +
          '<span class="nav-pct">' + m.done + '/' + m.total + '</span>' +
          (m.pct === 100 ? '<span class="nav-check">' + ic('check', 13) + '</span>' : '') +
          '</span></span></button></li>';
      });
      out += '</ul></div>';
    });
    return out;
  }
  function syncSidebar() {
    var html = navHTML();
    $('sideNav').innerHTML = html;
    $('drawerNav').innerHTML = html;
    var tm = totalMastery();
    var C = 2 * Math.PI * 18;
    $('ringFg').setAttribute('stroke-dashoffset', String(C * (1 - tm.pct / 100)));
    $('overallNum').textContent = tm.pct + '%';
    $('overallSub').textContent = tm.done + ' / ' + tm.total + ' 个知识点';
    $('overallAcc').textContent = S.stats.answered ? '正确率 ' + pct(S.stats.correct, S.stats.answered) + '%' : '正确率 —';
    $('wrongCount').textContent = String(Object.keys(S.wrong).length);
  }
  function settingsHTML() {
    return '<div class="rail-sec"><div class="rail-title">' + ic('gear', 13) + '学习设置</div>' +
      '<div style="display:flex;flex-direction:column;gap:11px">' +
      '<div><div class="tb-lbl" style="margin-bottom:5px">主题</div>' +
      '<div class="seg" style="width:100%"><button data-act="theme-set" data-v="ink" aria-selected="' + (S.theme === 'ink') + '" style="flex:1">墨夜</button>' +
      '<button data-act="theme-set" data-v="paper" aria-selected="' + (S.theme === 'paper') + '" style="flex:1">宣纸</button></div></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tb-lbl">字号</span>' +
      '<span class="stepper"><button data-act="fs" data-v="-1" aria-label="减小字号">−</button><span class="fs-val">' + ['标准', '大', '特大'][S.fs] + '</span><button data-act="fs" data-v="1" aria-label="增大字号">+</button></span></div>' +
      '<label class="switch"><input type="checkbox" data-act="density"' + (S.density === 'compact' ? ' checked' : '') + '><i></i>紧凑排版</label>' +
      '<label class="switch"><input type="checkbox" data-act="memorize"' + (S.memorize ? ' checked' : '') + '><i></i>公式默写（遮住）</label>' +
      '<label class="switch"><input type="checkbox" data-act="stepwise"' + (S.stepwise ? ' checked' : '') + '><i></i>例题分步显示</label>' +
      '<label class="switch"><input type="checkbox" data-act="randomQuiz"' + (S.randomQuiz ? ' checked' : '') + '><i></i>自测随机题序</label>' +
      '<div><div class="tb-lbl" style="margin-bottom:5px">目标考试日</div>' +
      '<input type="date" data-act="examDate" value="' + esc(S.examDate) + '" style="width:100%"></div>' +
      '<button class="btn btn-ghost btn-sm" data-act="print">' + ic('print') + '打印当前讲义</button>' +
      '<button class="btn btn-danger btn-sm" data-act="reset">' + ic('refresh') + '重置全部学习记录</button>' +
      '</div></div>';
  }
  function keysHTML() {
    var rows = [['/', '聚焦搜索'], ['Esc', '关闭弹层'], ['← →', '上/下一章'], ['T', '切换昼夜'], ['M', '公式默写'], ['1–5', '切换本章标签']];
    return '<div class="rail-sec"><div class="rail-title">' + ic('key', 13) + '快捷键</div>' +
      '<div style="display:flex;flex-direction:column;gap:5px">' + rows.map(function (r) {
        return '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--fg-3)">' +
          '<span class="search-kbd" style="position:static;transform:none">' + esc(r[0]) + '</span><span>' + r[1] + '</span></div>';
      }).join('') + '</div></div>';
  }
  function renderRail() {
    var out = '';
    if (S.mode === 'learn') {
      var c = byId[S.chapter];
      out += '<div class="rail-sec"><div class="rail-title">' + ic('list', 13) + '本章知识点<span class="spacer"></span>' +
        '<span style="font-size:11px;color:var(--fg-4)">' + chMastery(c).done + '/' + c.points.length + '</span></div>' +
        '<div style="display:flex;flex-direction:column;gap:3px">' + c.points.map(function (p, i) {
          return '<button class="sr-item" data-act="jump-point" data-id="' + p.id + '" style="padding:6px 8px">' +
            '<span class="nav-num" style="--nav-c:' + c.color + ';width:20px;height:20px;font-size:10.5px">' + (i + 1) + '</span>' +
            '<span class="sr-t" style="font-size:12.4px">' + esc(p.title) + '</span>' +
            (S.mastery[p.id] ? '<span class="sr-c" style="color:var(--success)">' + ic('check', 13) + '</span>' : '') + '</button>';
        }).join('') + '</div></div>';
    } else if (S.mode === 'sprint') {
      var d = daysTo(S.examDate);
      out += '<div class="rail-sec"><div class="rail-title">' + ic('clock', 13) + '倒计时</div>' +
        '<div class="exam-days">' + (d === null ? '—' : d) + '<small>天</small></div>' +
        '<div style="font-size:11.5px;color:var(--fg-3);margin-top:6px">目标日 ' + esc(S.examDate) + '（可在下方修改）</div></div>';
    } else if (S.mode === 'wrong') {
      out += '<div class="rail-sec"><div class="rail-title">' + ic('flag', 13) + '错题本</div>' +
        '<div class="stat-val" style="font-size:24px">' + Object.keys(S.wrong).length + '</div>' +
        '<div style="font-size:11.5px;color:var(--fg-3)">道题待清理 · ' + dueWrongList().length + ' 道今日到期</div></div>';
    }
    out += settingsHTML() + keysHTML();
    $('rail').innerHTML = out;
  }

  /* ---------------- 组件 ---------------- */
  function fxRow(f, i, p, idPrefix) {
    var id = (idPrefix || 'fx') + '-' + p.id + '-' + i;
    var hidden = S.memorize;
    return '<div class="fx' + (hidden ? ' hidden-answer' : '') + '" id="' + id + '" data-fx="' + id + '">' +
      '<div class="fx-name">' + esc(f.name) + '</div>' +
      '<div class="fx-tex" data-act="fx-reveal" data-id="' + id + '" role="button" tabindex="0" aria-label="点击显示或遮住公式">' + tex(f.tex) + '</div>' +
      '<div class="fx-act"><button class="btn btn-ghost btn-sm btn-icon" data-act="fx-reveal" data-id="' + id + '" title="显示/遮住" aria-label="显示或遮住公式">' + ic(hidden ? 'eyeoff' : 'eye', 13) + '</button></div>' +
      (f.note ? '<div class="fx-note">' + esc(f.note) + '</div>' : '') + '</div>';
  }
  function exampleHTML(p, idPrefix) {
    var id = (idPrefix || 'ex') + '-' + p.id;
    var st = exState[p.id] || { shown: S.stepwise ? 1 : p.example.steps.length };
    if (!S.stepwise) st.shown = p.example.steps.length;
    var steps = p.example.steps.slice(0, st.shown);
    var done = st.shown >= p.example.steps.length;
    return '<div class="example" id="' + id + '">' +
      '<div class="example-q"><span class="q-label">例题 · ' + esc(p.title) + '</span>' + rich(p.example.q) + '</div>' +
      '<div class="steps">' + steps.map(function (s, i) {
        return '<div class="step' + (s.final ? ' step-final' : '') + '" style="animation-delay:' + (i * 45) + 'ms">' +
          '<span class="step-n">' + (i + 1) + '</span><span class="step-c">' +
          '<span class="step-why">' + esc(s.why) + '</span>' +
          '<span class="step-math">' + tex(s.tex) + '</span></span></div>';
      }).join('') + '</div>' +
      '<div class="example-foot">' +
      (done ? '<span class="chip chip-celadon">' + ic('check', 12) + ' 完整解答</span>' :
        '<button class="btn btn-primary btn-sm" data-act="ex-next" data-id="' + p.id + '">' + ic('play', 13) + '显示下一步</button>') +
      (done ? '' : '<button class="btn btn-ghost btn-sm" data-act="ex-all" data-id="' + p.id + '">一次看全部</button>') +
      '<button class="btn btn-ghost btn-sm" data-act="ex-reset" data-id="' + p.id + '">' + ic('refresh', 13) + '重新分步</button>' +
      '<span class="spacer"></span><span class="step-count">' + st.shown + ' / ' + p.example.steps.length + ' 步</span>' +
      '</div></div>';
  }
  var exState = {};
  function trapsHTML(p) {
    return '<div class="traps">' + p.traps.map(function (t) {
      return '<div class="trap">' + ic('alert') + '<div>' + rich(t) + '</div></div>';
    }).join('') + '</div>';
  }
  function tipHTML(p) {
    return '<div class="tip tip-amber">' + ic('bulb') + '<div><strong>记忆抓手：</strong>' + esc(p.tip) + '</div></div>';
  }
  function levelChip(lv) {
    return '<span class="chip ' + (lv === '掌握' ? 'chip-vermilion' : 'chip-azure') + '">' + esc(lv) + '</span>';
  }

  /* ---------------- 学习模式 ---------------- */
  function chapHead(c) {
    var m = chMastery(c), acc = chAcc(c.id);
    return '<div class="chaphead">' +
      '<div class="chap-eyebrow"><span class="chip" style="background:color-mix(in srgb,' + c.color + ' 15%,transparent);color:' + c.color + ';border-color:color-mix(in srgb,' + c.color + ' 34%,transparent)">第' + c.no + '章</span>' +
      '<span class="chip chip-mute">' + c.partInfo.name + ' · ' + c.partInfo.weight + '%</span>' +
      '<span class="chip chip-amber">' + esc(c.freq) + '</span></div>' +
      '<h1 class="chap-title">' + esc(c.name) + '</h1>' +
      '<p class="chap-desc">' + esc(c.desc) + '</p>' +
      '<div class="chap-stats">' +
      '<div class="chap-stat"><b>' + esc(c.score) + '</b><span>预计分值</span></div>' +
      '<div class="chap-stat"><b>' + c.points.length + '</b><span>知识点</span></div>' +
      '<div class="chap-stat"><b>' + c.points.reduce(function (a, p) { return a + p.formulas.length; }, 0) + '</b><span>必背公式</span></div>' +
      '<div class="chap-stat"><b>' + c.drill.length + '</b><span>自测题</span></div>' +
      '<div class="chap-stat"><b style="color:' + (m.pct === 100 ? 'var(--success)' : c.color) + '">' + m.pct + '%</b><span>已掌握 ' + m.done + '/' + m.total + '</span></div>' +
      '<div class="chap-stat"><b>' + (acc ? acc.pct + '%' : '—') + '</b><span>本章正确率' + (acc ? '（' + acc.a + ' 题）' : '') + '</span></div>' +
      '</div></div>';
  }
  function toolbarHTML() {
    var allOpen = byId[S.chapter].points.every(function (p) { return S.open[p.id]; });
    return '<div class="toolbar">' +
      '<button class="btn btn-ghost btn-sm" data-act="expand-all">' + ic('chev', 13) + (allOpen ? '收起全部' : '展开全部') + '</button>' +
      '<span class="tb-sep"></span>' +
      '<label class="switch"><input type="checkbox" data-act="memorize"' + (S.memorize ? ' checked' : '') + '><i></i>公式默写</label>' +
      '<label class="switch"><input type="checkbox" data-act="stepwise"' + (S.stepwise ? ' checked' : '') + '><i></i>例题分步</label>' +
      '<label class="switch"><input type="checkbox" data-act="density"' + (S.density === 'compact' ? ' checked' : '') + '><i></i>紧凑</label>' +
      '<span class="tb-sep"></span>' +
      '<span class="tb-lbl">字号</span><span class="stepper"><button data-act="fs" data-v="-1" aria-label="减小字号">−</button><span class="fs-val">' + ['标准', '大', '特大'][S.fs] + '</span><button data-act="fs" data-v="1" aria-label="增大字号">+</button></span>' +
      '<span class="spacer"></span>' +
      '<button class="btn btn-ghost btn-sm" data-act="mark-all">' + ic('check', 13) + '本章标记已掌握</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="print">' + ic('print', 13) + '打印</button>' +
      '</div>';
  }
  function tabsHTML(c) {
    var counts = {
      points: c.points.length,
      formulas: c.points.reduce(function (a, p) { return a + p.formulas.length; }, 0),
      examples: c.points.length, quiz: c.drill.length, syllabus: c.syllabus.length
    };
    return '<div class="tabs" role="tablist">' + TABS.map(function (t, i) {
      return '<button class="tab" role="tab" data-act="tab" data-tab="' + t.key + '" aria-selected="' + (S.tab === t.key) + '">' +
        ic(t.icon, 14) + t.name + '<span class="tab-n">' + counts[t.key] + '</span></button>';
    }).join('') + '</div>';
  }
  function pointsTab(c) {
    return c.points.map(function (p, i) {
      var open = !!S.open[p.id], mastered = !!S.mastery[p.id];
      return '<article class="kp' + (open ? ' open' : '') + (mastered ? ' mastered' : '') + '" id="kp-' + p.id + '" style="--kp-c:' + c.color + ';--i:' + i + '">' +
        '<div class="kp-head" data-act="kp-toggle" data-id="' + p.id + '" role="button" tabindex="0" aria-expanded="' + open + '">' +
        '<span class="kp-idx">' + (i + 1) + '</span>' +
        '<span class="kp-titles"><h2 class="kp-title">' + esc(p.title) + '</h2>' +
        '<span class="kp-tags">' + levelChip(p.level) +
        '<span class="chip chip-mute">' + p.formulas.length + ' 公式</span>' +
        '<span class="chip chip-mute">1 例题</span>' +
        '<span class="chip chip-mute">' + p.traps.length + ' 易错</span>' +
        (mastered ? '<span class="chip chip-celadon">' + ic('check', 11) + ' 已掌握</span>' : '') +
        '</span></span>' +
        '<span class="kp-toggle">' +
        '<button class="check" data-act="mastery" data-id="' + p.id + '" aria-pressed="' + mastered + '" aria-label="标记为已掌握" title="标记为已掌握">' + ic('check', 12) + '</button>' +
        '<span class="kp-caret">' + ic('chev', 20) + '</span></span></div>' +
        '<div class="kp-body">' +
        '<div class="prose">' + rich(p.body) + '</div>' +
        '<div class="subhead">' + ic('list', 13) + '必背公式</div>' +
        '<div class="fx-list">' + p.formulas.map(function (f, j) { return fxRow(f, j, p); }).join('') + '</div>' +
        '<div class="subhead">' + ic('cap', 13) + '典型例题（分步）</div>' + exampleHTML(p) +
        '<div class="subhead">' + ic('alert', 13) + '易错点</div>' + trapsHTML(p) +
        '<div style="margin-top:10px">' + tipHTML(p) + '</div>' +
        '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn btn-ghost btn-sm" data-act="practice-point" data-id="' + p.id + '">' + ic('target', 13) + '练这个知识点的题</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="mastery" data-id="' + p.id + '">' + ic('check', 13) + (mastered ? '取消已掌握' : '标记已掌握') + '</button>' +
        '</div></div></article>';
    }).join('<div style="height:12px"></div>');
  }
  function formulasTab(c) {
    var out = '<div class="tip" style="margin-bottom:14px">' + ic('bulb') +
      '<div>打开工具栏的<strong>「公式默写」</strong>会把下面所有公式遮住，点一下才显示——这是检验记忆最有效的用法。共 ' +
      c.points.reduce(function (a, p) { return a + p.formulas.length; }, 0) + ' 条。</div></div>';
    c.points.forEach(function (p) {
      out += '<div class="panel" style="margin-bottom:14px"><div class="panel-head">' +
        '<h3>' + esc(p.title) + '</h3>' + levelChip(p.level) +
        '<span style="flex:1"></span><button class="btn btn-ghost btn-sm" data-act="jump-point" data-id="' + p.id + '">看讲解' + ic('right', 12) + '</button></div>' +
        '<div class="panel-body" style="padding:0"><div class="fx-list" style="border:0;border-radius:0">' +
        p.formulas.map(function (f, j) { return fxRow(f, j, p, 'fxT'); }).join('') + '</div></div></div>';
    });
    return out;
  }
  function examplesTab(c) {
    return c.points.map(function (p) {
      return '<div class="panel" style="margin-bottom:14px"><div class="panel-head"><h3>' + esc(p.title) + '</h3>' +
        '<span style="flex:1"></span><button class="btn btn-ghost btn-sm" data-act="jump-point" data-id="' + p.id + '">看讲解' + ic('right', 12) + '</button></div>' +
        '<div class="panel-body">' + exampleHTML(p, 'exT') +
        '<div style="margin-top:12px">' + trapsHTML(p) + '</div></div></div>';
    }).join('');
  }
  function syllabusTab(c) {
    var checked = S.syl[c.id] || [];
    return '<div class="tip tip-celadon" style="margin-bottom:14px">' + ic('flag') +
      '<div>下面是<strong>官方考试大纲原文</strong>逐条列出。学完一条就勾一条，勾选进度会同步到冲刺页的「考纲覆盖率」。本章已勾 ' +
      checked.length + ' / ' + c.syllabus.length + ' 条。</div></div>' +
      '<div class="panel"><div class="panel-head"><h3>考纲条目 · ' + esc(c.name) + '</h3>' +
      '<span style="flex:1"></span><button class="btn btn-ghost btn-sm" data-act="syl-all">' + (checked.length === c.syllabus.length ? '全部取消' : '全部勾选') + '</button></div>' +
      '<div class="panel-body"><ul class="syl">' + c.syllabus.map(function (s, i) {
        var on = checked.indexOf(i) >= 0;
        return '<li><button class="check" data-act="syl-check" data-i="' + i + '" aria-pressed="' + on + '" aria-label="勾选考纲条目">' + ic('check', 12) + '</button>' +
          '<span class="syl-t"><span class="syl-n">' + (i + 1) + '.</span> ' + esc(s) + '</span></li>';
      }).join('') + '</ul></div></div>' +
      '<div class="panel" style="margin-top:14px"><div class="panel-head"><h3>本章考点 → 知识点对照</h3></div>' +
      '<div class="panel-body" style="padding:0"><div class="tbl-wrap" style="border:0;border-radius:0"><table class="tbl">' +
      '<thead><tr><th>知识点</th><th>要求</th><th>公式</th><th>自测题</th><th>掌握</th></tr></thead><tbody>' +
      c.points.map(function (p) {
        var n = c.drill.filter(function (q) { return q.point === p.id; }).length;
        return '<tr><td class="k"><button class="btn btn-ghost btn-sm" data-act="jump-point" data-id="' + p.id + '" style="height:auto;padding:2px 6px">' + esc(p.title) + '</button></td>' +
          '<td>' + levelChip(p.level) + '</td><td>' + p.formulas.length + '</td><td>' + n + '</td>' +
          '<td>' + (S.mastery[p.id] ? '<span style="color:var(--success)">' + ic('check', 14) + '</span>' : '<span style="color:var(--fg-4)">—</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div></div></div>';
  }
  function renderLearn() {
    var c = byId[S.chapter];
    var body = S.tab === 'points' ? pointsTab(c) : S.tab === 'formulas' ? formulasTab(c) :
      S.tab === 'examples' ? examplesTab(c) : S.tab === 'syllabus' ? syllabusTab(c) : quizTab(c);
    var idx = CH.indexOf(c);
    return chapHead(c) + tabsHTML(c) +
      (S.tab === 'quiz' ? '' : toolbarHTML()) +
      '<div id="tabBody">' + body + '</div>' +
      '<div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap;align-items:center">' +
      '<button class="btn btn-ghost" data-act="chapter-step" data-v="-1"' + (idx === 0 ? ' disabled' : '') + '>' + ic('left') + '上一章' + (idx > 0 ? '：' + esc(CH[idx - 1].name) : '') + '</button>' +
      '<span style="flex:1"></span>' +
      '<button class="btn btn-primary" data-act="chapter-step" data-v="1"' + (idx === CH.length - 1 ? ' disabled' : '') + '>' + (idx < CH.length - 1 ? '下一章：' + esc(CH[idx + 1].name) : '已是最后一章') + ic('right') + '</button>' +
      '</div>';
  }

  /* ---------------- 题目引擎 ---------------- */
  function getQuizSess(c) {
    var k = c.id;
    if (!sess.quiz[k]) {
      var qs = S.randomQuiz ? shuffle(c.drill) : c.drill.slice();
      sess.quiz[k] = { kind: 'quiz', qs: qs, idx: 0, pending: null, answers: {}, t0: Date.now(), finished: false, scope: k };
    }
    return sess.quiz[k];
  }
  function questionCard(so, showNav) {
    var q = so.qs[so.idx];
    if (!q) return '';
    var a = so.answers[q.id];
    var answered = !!a;
    var p = pointById[q.point];
    var head = '<div class="quiz-head">' +
      '<span class="chip chip-azure">第 ' + (so.idx + 1) + ' / ' + so.qs.length + ' 题</span>' +
      '<span class="chip chip-mute">' + esc(q.chapter.name) + '</span>' +
      (p ? '<span class="chip chip-mute">' + esc(p.title) + '</span>' : '') +
      (so.diagnostic ? '<span class="chip chip-amber" id="diagTimer">剩余 ' + diagClock(diagRemaining(so)) + '</span>' : '') +
      '<span style="flex:1"></span>' +
      '<span class="chip ' + (q.type === 'choice' ? 'chip-violet' : 'chip-teal') + '">' + (q.type === 'choice' ? '选择题' : '填空题') + '</span></div>';
    var body = '<div class="quiz-q">' + rich(q.q) + '</div>';
    if (q.type === 'choice') {
      body += '<div class="opts">' + q.opts.map(function (o, i) {
        var cls = 'opt';
        if (answered) {
          if (so.diagnostic) {
            if (i === a.given) cls += ' sel';
            else cls += ' dim';
          } else {
            if (i === q.ans) cls += ' right';
            else if (i === a.given) cls += ' wrong';
            else cls += ' dim';
          }
        } else if (so.pending === i) cls += ' sel';
        return '<button class="' + cls + '" data-act="pick" data-i="' + i + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="opt-k">' + 'ABCD'[i] + '</span><span>' + rich(o) + '</span></button>';
      }).join('') + '</div>';
    } else {
      body += '<div class="fillrow"><input type="text" id="fillInput" placeholder="写出答案，例如 1/2、2x、π/5、(x-1)e^x+C"' +
        (answered ? ' value="' + esc(a.given) + '" disabled' : '') + ' aria-label="填空答案">' +
        (answered ? '' : '<button class="btn btn-primary" data-act="submit">' + ic('check') + '提交</button>') + '</div>' +
        '<div style="font-size:11.5px;color:var(--fg-4);margin-top:7px">支持 1/2、0.5、pi/5、x^2 等写法；判定只看数学等价，写法不同也算对。</div>';
    }
    if (answered) {
      if (so.diagnostic) {
        body += '<div class="verdict ok">' + ic('check', 16) + '<span>答案已记录，交卷后统一查看对错与解析。</span></div>';
      } else {
        body += '<div class="verdict ' + (a.ok ? 'ok' : 'no') + '">' + ic(a.ok ? 'check' : 'alert', 16) +
          '<span>' + (a.ok ? '答对了' : '答错了') + (q.type === 'fill' ? '　正确答案：' + tex(answerTex(q)) : '　正确答案：' + 'ABCD'[q.ans]) + '</span></div>';
        if (q.type === 'fill' && !a.ok && !a.overridden) {
          body += '<div style="margin-top:8px"><button class="btn btn-ghost btn-sm" data-act="fill-override">' + ic('check', 13) + '我的写法其实等价，判我对</button></div>';
        }
        body += '<div class="solution"><div class="subhead" style="margin-top:0">' + ic('bulb', 13) + '解析</div>' +
          '<div class="prose">' + rich(q.sol) + '</div>' +
          (p ? '<div style="margin-top:10px"><button class="btn btn-ghost btn-sm" data-act="jump-point" data-id="' + p.id + '">' + ic('book', 13) + '回到知识点「' + esc(p.title) + '」</button></div>' : '') +
          '</div>';
      }
    }
    var foot = '<div class="quiz-foot">';
    if (!answered) {
      if (q.type === 'choice') foot += '<button class="btn btn-primary" data-act="submit"' + (so.pending === null ? ' disabled' : '') + '>' + ic('check') + '提交答案</button>';
      foot += '<button class="btn btn-ghost" data-act="skip">' + ic('right') + (so.diagnostic ? '不会，先跳过' : '不会，看解析') + '</button>';
    } else {
      var last = so.idx >= so.qs.length - 1;
      foot += '<button class="btn btn-primary" data-act="next">' + (last ? (so.diagnostic ? '交卷并看报告' : '查看成绩') : '下一题') + ic('right') + '</button>';
      if (so.idx > 0) foot += '<button class="btn btn-ghost" data-act="prev">' + ic('left') + '上一题</button>';
    }
    foot += '<span style="flex:1"></span>';
    if (so.diagnostic) foot += '<button class="btn btn-ghost btn-sm" data-act="diag-submit">' + ic('flag', 13) + '提前交卷</button>';
    if (showNav) foot += '<button class="btn btn-ghost btn-sm" data-act="quit-session">' + ic('close', 13) + '退出本组</button>';
    foot += '</div>';
    return '<div class="quiz" id="qcard">' + head + '<div class="quiz-body">' + body + '</div>' + foot + '</div>';
  }
  function grade(so, given) {
    var q = so.qs[so.idx];
    var ok = q.type === 'choice' ? given === q.ans : ansMatch(given, q);
    so.answers[q.id] = { given: given, ok: ok, ts: Date.now() };
    so.pending = null;
    S.stats.answered++; if (ok) S.stats.correct++;
    var bs = S.stats.byCh[q.chapter.id] || (S.stats.byCh[q.chapter.id] = { a: 0, c: 0 });
    bs.a++; if (ok) bs.c++;
    if (ok) {
      var passed = passWrong(q);
      if (passed && !so.diagnostic) toast(passed.done ? '已完成 3 轮复习，错题正式移除' : '本轮复习通过，' + shortDate(passed.due) + ' 再复习', 'ok');
    } else {
      addWrong(q);
    }
    save();
    return ok;
  }
  function sessionStats(so) {
    var done = 0, n = 0, skip = 0;
    so.qs.forEach(function (q) {
      var a = so.answers[q.id];
      if (!a) return;
      if (a.skipped) { skip++; return; }
      done++; if (a.ok) n++;
    });
    if (so.diagnostic) return { done: done, ok: n, skip: skip + (so.qs.length - done - skip), total: so.qs.length, pct: pct(n, so.qs.length) };
    return { done: done, ok: n, skip: skip, total: so.qs.length, pct: pct(n, done || 1) };
  }
  function resultsHTML(so) {
    var st = sessionStats(so);
    var wrongs = so.diagnostic ? so.qs.filter(function (q) { return !so.answers[q.id] || !so.answers[q.id].ok; }) : so.qs.filter(function (q) { return so.answers[q.id] && !so.answers[q.id].ok; });
    var skipped = so.qs.filter(function (q) { return !so.answers[q.id] || so.answers[q.id].skipped; });
    var extra = so.diagnostic ? diagnosticResultExtra(so) : '';
    var byCh = {};
    so.qs.forEach(function (q) {
      var b = byCh[q.chapter.id] || (byCh[q.chapter.id] = { name: q.chapter.name, a: 0, c: 0 });
      if (so.answers[q.id] && !so.answers[q.id].skipped) { b.a++; if (so.answers[q.id].ok) b.c++; }
    });
    var grade = st.pct >= 90 ? '稳了，这个范围可以过' : st.pct >= 75 ? '基本掌握，错题再过一遍' : st.pct >= 60 ? '及格线附近，重点补错题' : '还没吃透，回去看讲解再来';
    return '<div class="panel"><div class="result-hero">' +
      '<div class="result-score">' + st.pct + '%</div>' +
      '<div class="result-sub">答对 ' + st.ok + ' / ' + (so.diagnostic ? st.total : st.done) + ' 题' + (skipped.length ? '（' + (so.diagnostic ? '未答 ' : '跳过 ') + skipped.length + '）' : '') +
      ' · 用时 ' + fmtTime((so.endAt || Date.now()) - so.t0) + '</div>' +
      '<div style="margin-top:12px"><span class="chip ' + (st.pct >= 75 ? 'chip-celadon' : st.pct >= 60 ? 'chip-amber' : 'chip-vermilion') + '">' + grade + '</span></div>' +
      '<div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-top:18px">' +
      '<button class="btn btn-primary" data-act="drill-again">' + ic('refresh') + '再来一组</button>' +
      (wrongs.length ? '<button class="btn btn-ghost" data-act="drill-wrong-only">' + ic('flag') + '只练这 ' + wrongs.length + ' 道错题</button>' : '') +
      '<button class="btn btn-ghost" data-act="mode" data-mode="learn">' + ic('book') + '回去看讲解</button>' +
      '</div></div></div>' + extra +
      (Object.keys(byCh).length > 1 ? '<div class="panel" style="margin-top:14px"><div class="panel-head"><h3>分章表现</h3></div>' +
        '<div class="panel-body" style="padding:0"><div class="tbl-wrap" style="border:0"><table class="tbl"><thead><tr><th>章节</th><th>答题</th><th>答对</th><th>正确率</th></tr></thead><tbody>' +
        Object.keys(byCh).map(function (k) {
          var b = byCh[k];
          return '<tr><td class="k">' + esc(b.name) + '</td><td>' + b.a + '</td><td>' + b.c + '</td><td>' +
            (b.a ? '<span style="color:' + (pct(b.c, b.a) >= 75 ? 'var(--success)' : 'var(--danger)') + '">' + pct(b.c, b.a) + '%</span>' : '—') + '</td></tr>';
        }).join('') + '</tbody></table></div></div></div>' : '') +
      (wrongs.length ? '<div class="panel" style="margin-top:14px"><div class="panel-head"><h3>' + ic('flag', 14) + '本组错题（已存入错题本）</h3></div><div class="panel-body">' +
        wrongs.map(function (q, i) {
          return '<div style="padding:11px 0;border-bottom:1px dashed var(--line-1)">' +
            '<div style="font-size:11.5px;color:var(--fg-4);margin-bottom:5px">' + (i + 1) + '. ' + esc(q.chapter.name) + ' · ' + esc((pointById[q.point] || {}).title || '') + '</div>' +
            '<div class="prose" style="margin-bottom:7px">' + rich(q.q) + '</div>' +
            '<div class="prose" style="color:var(--fg-3)">' + rich(q.sol) + '</div></div>';
        }).join('') + '</div></div>' : '<div class="tip tip-celadon" style="margin-top:14px">' + ic('check') + '<div>本组零错题，全部答对。</div></div>');
  }
  function quizTab(c) {
    var so = getQuizSess(c);
    if (so.finished) return resultsHTML(so) + '<div style="margin-top:14px"><button class="btn btn-ghost" data-act="quiz-restart">' + ic('refresh') + '重新测本章</button></div>';
    var st = sessionStats(so);
    return '<div class="drill-bar">' +
      '<span class="chip chip-azure">本章自测</span>' +
      '<span class="chip chip-mute">' + c.drill.length + ' 题</span>' +
      '<label class="switch"><input type="checkbox" data-act="randomQuiz"' + (S.randomQuiz ? ' checked' : '') + '><i></i>随机题序</label>' +
      '<span style="flex:1"></span>' +
      '<button class="btn btn-ghost btn-sm" data-act="quiz-restart">' + ic('refresh', 13) + '重新开始</button></div>' +
      '<div class="drill-progress"><i style="width:' + pct(so.idx, so.qs.length) + '%"></i></div>' +
      '<div class="drill-meta"><span>已答 <b>' + st.done + '</b></span><span>答对 <b>' + st.ok + '</b></span><span>正确率 <b>' + (st.done ? st.pct + '%' : '—') + '</b></span></div>' +
      questionCard(so, false);
  }

  /* ---------------- 刷题模式 ---------------- */
  function poolFor(scope) {
    if (scope === 'all') return ALL_Q.slice();
    if (scope === 'wrong') return wrongList();
    if (scope === 'calculus' || scope === 'algebra' || scope === 'probability')
      return ALL_Q.filter(function (q) { return q.chapter.part === scope; });
    if (scope === 'weak') {
      var w = weakness().slice(0, 3).map(function (x) { return x.c.id; });
      return ALL_Q.filter(function (q) { return w.indexOf(q.chapter.id) >= 0; });
    }
    return byId[scope] ? byId[scope].drill.slice() : ALL_Q.slice();
  }
  var SCOPES = [
    { k: 'all', n: '全部 11 章' }, { k: 'calculus', n: '微积分' }, { k: 'algebra', n: '线性代数' },
    { k: 'probability', n: '概率论' }, { k: 'weak', n: '薄弱三章' }, { k: 'wrong', n: '错题本' }
  ];
  function renderDrill() {
    var so = sess.drill;
    if (so && so.finished) return resultsHTML(so);
    if (so) {
      var st = sessionStats(so);
      return '<div class="chaphead"><div class="chap-eyebrow"><span class="chip chip-violet">' + (so.diagnostic ? '限时诊断' : '刷题模式') + '</span>' +
        '<span class="chip chip-mute">' + esc(so.label) + '</span></div>' +
        '<h1 class="chap-title">' + (so.diagnostic ? '先摸底，再决定学哪里' : '专注刷题') + '</h1><p class="chap-desc">' +
        (so.diagnostic ? '22 题覆盖全部 11 章，限时 30 分钟。作答时不显示对错，交卷后生成薄弱章节专项路线。' : '答错自动进错题本，按第 1／3／7 天复习；连续答对 3 轮后移出。做完一组给出成绩与逐题解析。') + '</p></div>' +
        '<div class="drill-progress"><i style="width:' + pct(so.idx, so.qs.length) + '%"></i></div>' +
        '<div class="drill-meta"><span>进度 <b>' + (so.idx + 1) + '/' + so.qs.length + '</b></span><span>已答 <b>' + st.done + '</b></span>' +
        '<span>答对 <b>' + st.ok + '</b></span><span>正确率 <b>' + (st.done ? st.pct + '%' : '—') + '</b></span>' +
        (so.diagnostic ? '<span>剩余 <b id="diagTimerMeta">' + diagClock(diagRemaining(so)) + '</b></span>' : '<span>用时 <b>' + fmtTime(Date.now() - so.t0) + '</b></span>') + '</div>' +
        questionCard(so, true);
    }
    var cfg = S.drillCfg;
    var pool = poolFor(cfg.scope);
    var avail = pool.length;
    var counts = SCOPES.map(function (s) { return { k: s.k, n: s.n, c: poolFor(s.k).length }; });
    var chOpts = CH.map(function (c) { return { k: c.id, n: '第' + c.no + '章 ' + c.name, c: c.drill.length }; });
    return '<div class="chaphead"><div class="chap-eyebrow"><span class="chip chip-violet">刷题模式</span>' +
      '<span class="chip chip-mute">共 ' + ALL_Q.length + ' 道题</span></div>' +
      '<h1 class="chap-title">组一组题，马上开练</h1>' +
      '<p class="chap-desc">选范围、选题量、选顺序，点开始。所有题目答案都经过逐题验算，解析里写清了每一步的依据。</p></div>' +
      '<div class="panel" style="margin-bottom:16px;border-color:color-mix(in srgb,var(--amber) 38%,var(--line-1))"><div class="panel-head"><h3>' + ic('bolt', 14) + '先做限时诊断卷</h3>' +
      '<span class="chip chip-amber">22 题 · 30 分钟</span><span style="flex:1"></span>' +
      '<button class="btn btn-primary btn-sm" data-act="diag-start">' + ic('play', 13) + '开始诊断</button></div>' +
      '<div class="panel-body"><div style="font-size:13px;color:var(--fg-2);line-height:1.75">覆盖全部 11 章，交卷后自动定位薄弱三章，并生成「看讲解 → 专项练 → 模拟验证」的提分路线。' +
      (S.diagnostics.length ? '你已经完成 <b>' + S.diagnostics.length + '</b> 次诊断，上次成绩 <b>' + S.diagnostics[S.diagnostics.length - 1].score + '%</b>。' : '这是你第一次诊断，先摸清水平再安排学习。') +
      '</div></div></div>' +
      '<div class="panel"><div class="panel-head"><h3>' + ic('target', 14) + '本组设置</h3></div><div class="panel-body">' +
      '<div class="subhead" style="margin-top:0">范围</div>' +
      '<div class="seg" style="flex-wrap:wrap;border-radius:var(--r-md)">' + counts.map(function (s) {
        return '<button data-act="scope" data-v="' + s.k + '" aria-selected="' + (cfg.scope === s.k) + '">' + s.n + '<span class="tab-n">' + s.c + '</span></button>';
      }).join('') + '</div>' +
      '<div style="margin-top:10px"><select data-act="scope-select" style="width:100%;height:36px" aria-label="按章节选择">' +
      '<option value="">— 或指定某一章 —</option>' + chOpts.map(function (o) {
        return '<option value="' + o.k + '"' + (cfg.scope === o.k ? ' selected' : '') + '>' + esc(o.n) + '（' + o.c + ' 题）</option>';
      }).join('') + '</select></div>' +
      '<div class="subhead">题量</div>' +
      '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
      '<span class="stepper"><button data-act="count" data-v="-5" aria-label="减少题量">−</button><span>' + (cfg.count === 0 ? '全部' : cfg.count) + '</span><button data-act="count" data-v="5" aria-label="增加题量">+</button></span>' +
      '<div class="seg">' + [5, 10, 20, 0].map(function (n) {
        return '<button data-act="count-set" data-v="' + n + '" aria-selected="' + (cfg.count === n) + '">' + (n === 0 ? '全部' : n + ' 题') + '</button>';
      }).join('') + '</div>' +
      '<span style="font-size:12px;color:var(--fg-3)">本范围可用 <b style="color:var(--fg-1)">' + avail + '</b> 题</span></div>' +
      '<div class="subhead">顺序与反馈</div>' +
      '<div style="display:flex;gap:16px;flex-wrap:wrap">' +
      '<label class="switch"><input type="checkbox" data-act="drill-random"' + (cfg.random ? ' checked' : '') + '><i></i>随机打乱</label>' +
      '<label class="switch"><input type="checkbox" data-act="stepwise"' + (S.stepwise ? ' checked' : '') + '><i></i>解析分步</label>' +
      '</div>' +
      '<div style="margin-top:18px;display:flex;gap:9px;flex-wrap:wrap">' +
      '<button class="btn btn-primary" data-act="drill-start"' + (avail ? '' : ' disabled') + '>' + ic('play') + '开始刷题（' + (cfg.count === 0 ? avail : Math.min(cfg.count, avail)) + ' 题）</button>' +
      '<button class="btn btn-ghost" data-act="mode" data-mode="learn">' + ic('book') + '先去看讲解</button>' +
      '</div>' + (avail ? '' : '<div class="tip tip-amber" style="margin-top:14px">' + ic('alert') + '<div>这个范围还没有题目。错题本为空时先去刷题或自测，答错的题会自动收进来。</div></div>') +
      '</div></div>' +
      '<div class="sprint-grid" style="margin-top:18px">' +
      statCard('累计答题', S.stats.answered, '道题', 'var(--azure)', 'chart') +
      statCard('累计正确率', S.stats.answered ? pct(S.stats.correct, S.stats.answered) + '%' : '—', '答对 ' + S.stats.correct + ' 题', 'var(--celadon)', 'check') +
      statCard('错题本', Object.keys(S.wrong).length, '道待清理 · ' + dueWrongList().length + ' 道到期', 'var(--vermilion)', 'flag') +
      statCard('已掌握知识点', totalMastery().done + '/' + ALL_POINTS.length, totalMastery().pct + '% 覆盖', 'var(--violet)', 'cap') +
      '</div>';
  }
  function statCard(lbl, val, note, color, iconName) {
    return '<div class="stat-card" style="--sc-c:' + color + '"><div class="stat-lbl">' + ic(iconName, 13) + lbl + '</div>' +
      '<div class="stat-val">' + val + '</div><div class="stat-note">' + note + '</div></div>';
  }
  function startDrill(scope, count, random, label, fixedQs) {
    var pool = fixedQs || poolFor(scope);
    if (!pool.length) { toast('这个范围没有题目', 'warn'); return; }
    var qs = random ? shuffle(pool) : pool.slice();
    if (count && count > 0) qs = qs.slice(0, count);
    sess.drill = { kind: 'drill', qs: qs, idx: 0, pending: null, answers: {}, t0: Date.now(), finished: false, scope: scope, label: label || scope };
    S.mode = 'drill'; save(); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function diagnosticQuestions() {
    var qs = [];
    CH.forEach(function (c) { qs = qs.concat(shuffle(c.drill).slice(0, 2)); });
    return shuffle(qs);
  }
  function startDiagnostic(label) {
    sess.drill = {
      kind: 'diagnostic', diagnostic: true, qs: diagnosticQuestions(), idx: 0, pending: null,
      answers: {}, t0: Date.now(), deadline: Date.now() + 30 * 60 * 1000,
      finished: false, scope: 'all', label: label || '限时诊断卷'
    };
    S.mode = 'drill'; save(); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast('诊断卷共 22 题，限时 30 分钟；交卷后统一看解析', 'ok');
  }
  function diagRemaining(so) { return Math.max(0, (so.deadline || 0) - Date.now()); }
  function diagClock(ms) {
    var s = Math.ceil(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function diagnosticReport(so) {
    var rows = CH.map(function (c) {
      var qs = so.qs.filter(function (q) { return q.chapter.id === c.id; });
      var ok = qs.filter(function (q) { return so.answers[q.id] && so.answers[q.id].ok; }).length;
      var m = chMastery(c);
      return { c: c, a: qs.length, ok: ok, pct: qs.length ? pct(ok, qs.length) : 0, m: m, gap: (100 - (qs.length ? pct(ok, qs.length) : 0)) * 0.72 + (100 - m.pct) * 0.28 };
    });
    var weak = rows.slice().sort(function (a, b) { return b.gap - a.gap; }).slice(0, 3);
    var st = sessionStats(so);
    return { rows: rows, weak: weak, score: st.pct, ok: st.ok, total: so.qs.length };
  }
  function finishDiagnostic() {
    var so = sess.drill;
    if (!so || so.kind !== 'diagnostic' || so.finished) return;
    so.finished = true; so.endAt = Date.now();
    so.qs.forEach(function (q) {
      if (so.answers[q.id]) return;
      addWrong(q);
    });
    var rep = diagnosticReport(so);
    S.diagnostics.push({ ts: Date.now(), score: rep.score, ok: rep.ok, total: rep.total, duration: so.endAt - so.t0, byCh: rep.rows.map(function (r) { return { cid: r.c.id, pct: r.pct, ok: r.ok, a: r.a }; }) });
    S.diagnostics = S.diagnostics.slice(-8);
    save(); render();
    toast('诊断完成，已生成薄弱章节专项建议', 'ok');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function diagnosticResultExtra(so) {
    var rep = diagnosticReport(so);
    var prev = S.diagnostics.length > 1 ? S.diagnostics[S.diagnostics.length - 2] : null;
    var diff = prev ? rep.score - prev.score : null;
    return '<div class="panel" style="margin-top:14px"><div class="panel-head"><h3>' + ic('target', 14) + '诊断报告与提分路线</h3>' +
      (prev ? '<span class="chip ' + (diff >= 0 ? 'chip-celadon' : 'chip-amber') + '">较上次 ' + (diff >= 0 ? '+' : '') + diff + ' 分</span>' : '<span class="chip chip-mute">首次诊断</span>') +
      '</div><div class="panel-body">' +
      '<div class="tip tip-celadon" style="margin-bottom:13px">' + ic('check') + '<div>先补下面三章，再做一组专项题，最后用新的模拟卷验证。诊断结果已保存，下次可看到分数变化。</div></div>' +
      '<div style="display:flex;flex-direction:column;gap:9px">' + rep.weak.map(function (w, i) {
        return '<div style="display:flex;gap:11px;align-items:center;flex-wrap:wrap;padding:11px 12px;border:1px solid var(--line-1);border-radius:var(--r-md);background:var(--bg-3)">' +
          '<span class="kp-idx" style="--kp-c:' + w.c.color + '">' + (i + 1) + '</span>' +
          '<span style="flex:1;min-width:170px"><b style="font-size:13.5px">第' + w.c.no + '章 ' + esc(w.c.name) + '</b>' +
          '<span style="display:block;font-size:12px;color:var(--fg-3);margin-top:2px">诊断正确率 ' + w.pct + '% · 掌握度 ' + w.m.pct + '% · ' + esc(w.c.freq) + '</span></span>' +
          '<button class="btn btn-ghost btn-sm" data-act="chapter" data-id="' + w.c.id + '">' + ic('book', 13) + '看讲解</button>' +
          '<button class="btn btn-primary btn-sm" data-act="diag-practice-ch" data-id="' + w.c.id + '">' + ic('target', 13) + '专项练</button></div>';
      }).join('') + '</div>' +
      '<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:15px">' +
      '<button class="btn btn-primary" data-act="diag-practice-weak">' + ic('play') + '把薄弱三章一起练</button>' +
      '<button class="btn btn-ghost" data-act="diag-retest">' + ic('refresh') + '开始模拟验证卷</button>' +
      '<button class="btn btn-ghost" data-act="mode" data-mode="sprint">' + ic('bolt') + '去冲刺页</button></div></div></div>';
  }

  /* ---------------- 错题本 ---------------- */
  function renderWrong() {
    var list = wrongList();
    if (!list.length) {
      return '<div class="chaphead"><div class="chap-eyebrow"><span class="chip chip-vermilion">错题本</span></div>' +
        '<h1 class="chap-title">错题本</h1><p class="chap-desc">答错的题会自动收进来，按第 1／3／7 天复习；连续答对 3 轮后移出。</p></div>' +
        '<div class="empty">' + ic('check', 42) + '<h4>错题本是空的</h4><p>说明你目前做过的题都答对了。去刷一组题检验一下。</p>' +
        '<button class="btn btn-primary" data-act="mode" data-mode="drill">' + ic('target') + '去刷题</button></div>';
    }
    var byCh = {};
    list.forEach(function (q) { (byCh[q.chapter.id] = byCh[q.chapter.id] || []).push(q); });
    return '<div class="chaphead"><div class="chap-eyebrow"><span class="chip chip-vermilion">错题本</span>' +
      '<span class="chip chip-mute">' + list.length + ' 道</span></div>' +
      '<h1 class="chap-title">把错的题吃干净</h1>' +
      '<p class="chap-desc">按复习日期排序：初错后第 1 天复习，再第 3 天、第 7 天各复习一次；连续答对 3 轮才正式移出。</p></div>' +
      '<div class="toolbar"><button class="btn btn-primary btn-sm" data-act="wrong-retry-due"' + (dueWrongList().length ? '' : ' disabled') + '>' + ic('play', 13) + '重练今日到期 ' + dueWrongList().length + ' 题</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="wrong-retry">' + ic('refresh', 13) + '重练全部 ' + list.length + ' 题</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="wrong-retry-top">' + ic('bolt', 13) + '只练错得最多的 10 题</button>' +
      '<span class="spacer"></span>' +
      '<button class="btn btn-danger btn-sm" data-act="wrong-clear">' + ic('trash', 13) + '清空错题本</button></div>' +
      Object.keys(byCh).map(function (cid) {
        var c = byId[cid], qs = byCh[cid];
        return '<div class="panel" style="margin-bottom:14px"><div class="panel-head">' +
          '<span class="part-dot" style="background:' + c.color + '"></span><h3>第' + c.no + '章 ' + esc(c.name) + '</h3>' +
          '<span class="chip chip-mute">' + qs.length + ' 题</span><span style="flex:1"></span>' +
          '<button class="btn btn-ghost btn-sm" data-act="wrong-retry-ch" data-id="' + cid + '">重练本章</button></div>' +
          '<div class="panel-body">' + qs.map(function (q) {
            var w = S.wrong[q.id], p = pointById[q.point];
            return '<div class="quiz" style="margin-bottom:11px;box-shadow:none">' +
              '<div class="quiz-head"><span class="chip chip-vermilion">错 ' + w.n + ' 次</span>' +
              '<span class="chip ' + ((w.due || '') <= dateKey() ? 'chip-amber' : 'chip-mute') + '">' + wrongStageText(w) + '</span>' +
              '<span class="chip ' + (q.type === 'choice' ? 'chip-violet' : 'chip-teal') + '">' + (q.type === 'choice' ? '选择题' : '填空题') + '</span>' +
              (p ? '<span class="chip chip-mute">' + esc(p.title) + '</span>' : '') + '<span style="flex:1"></span>' +
              '<button class="btn btn-ghost btn-sm btn-icon" data-act="wrong-remove" data-id="' + q.id + '" title="移出错题本" aria-label="移出错题本">' + ic('trash', 13) + '</button></div>' +
              '<div class="quiz-body"><div class="quiz-q">' + rich(q.q) + '</div>' +
              (q.type === 'choice' ? '<div class="opts">' + q.opts.map(function (o, i) {
                return '<div class="opt' + (i === q.ans ? ' right' : ' dim') + '" style="cursor:default"><span class="opt-k">' + 'ABCD'[i] + '</span><span>' + rich(o) + '</span></div>';
              }).join('') + '</div>' : '<div class="tip tip-celadon">' + ic('check') + '<div>正确答案：<strong>' + tex(answerTex(q)) + '</strong></div></div>') +
              '<div class="solution"><div class="subhead" style="margin-top:0">' + ic('bulb', 13) + '解析</div><div class="prose">' + rich(q.sol) + '</div>' +
              (p ? '<div style="margin-top:9px"><button class="btn btn-ghost btn-sm" data-act="jump-point" data-id="' + p.id + '">' + ic('book', 13) + '看知识点讲解</button></div>' : '') +
              '</div></div></div>';
          }).join('') + '</div></div>';
      }).join('');
  }

  /* ---------------- 冲刺模式 ---------------- */
  function flashDeck() {
    var all = FLASH.map(function (pair) {
      var p = pointById[pair[0]];
      if (!p || !p.formulas[pair[1]]) return null;
      return { p: p, f: p.formulas[pair[1]], key: pair[0] + ':' + pair[1] };
    }).filter(Boolean);
    var seed = S.flashSeed;
    var arr = all.slice();
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }
  function renderSprint() {
    var d = daysTo(S.examDate);
    var tm = totalMastery();
    var sylDone = 0, sylTotal = 0;
    CH.forEach(function (c) { sylTotal += c.syllabus.length; sylDone += (S.syl[c.id] || []).length; });
    var deck = flashDeck();
    var weak = weakness().slice(0, 3);
    var trapTotal = ALL_POINTS.reduce(function (a, p) { return a + p.traps.length; }, 0);
    return '<div class="chaphead"><div class="chap-eyebrow"><span class="chip chip-amber">考前冲刺</span>' +
      '<span class="chip chip-mute">' + esc(window.AH.meta.edition) + '</span></div>' +
      '<h1 class="chap-title">冲刺：只抓最能提分的事</h1>' +
      '<p class="chap-desc">倒计时、必背公式默写、全书易错点总清单、薄弱章节定位——四件事做完，进考场心里有底。</p></div>' +
      '<div class="exam-strip">' + ic('clock', 22) +
      '<div><div class="exam-days">' + (d === null ? '—' : d) + '<small>天后考试</small></div>' +
      '<div style="font-size:11.5px;color:var(--fg-3);margin-top:3px">目标考试日（可自行修改）</div></div>' +
      '<input type="date" data-act="examDate" value="' + esc(S.examDate) + '" aria-label="目标考试日">' +
      '<span style="flex:1"></span>' +
      '<div style="font-size:12.5px;color:var(--fg-2);max-width:34ch">' +
      (d === null ? '设置一个目标日期开始倒计时。' : d > 60 ? '时间充裕，按章节顺序把讲解过一遍，每章配 10 题自测。' :
        d > 21 ? '进入强化期：优先补薄弱三章，每天一组 20 题。' :
          d > 7 ? '最后一轮：公式默写 + 错题重练 + 易错清单，不要再啃新内容。' :
            d >= 0 ? '临考阶段：只看必背公式和自己的错题本，保证会做的不丢分。' : '目标日已过，可在上方重新设置。') +
      '</div></div>' +
      '<div class="sprint-grid">' +
      statCard('知识点覆盖', tm.pct + '%', tm.done + ' / ' + tm.total + ' 已掌握', 'var(--azure)', 'cap') +
      statCard('考纲覆盖率', pct(sylDone, sylTotal) + '%', sylDone + ' / ' + sylTotal + ' 条已勾', 'var(--teal)', 'flag') +
      statCard('累计正确率', S.stats.answered ? pct(S.stats.correct, S.stats.answered) + '%' : '—', '共答 ' + S.stats.answered + ' 题', 'var(--celadon)', 'chart') +
      statCard('待清错题', Object.keys(S.wrong).length, '道 · ' + dueWrongList().length + ' 道今日到期', 'var(--vermilion)', 'flag') +
      '</div>' +
      planPanel(dateKey()) + weekPlanHTML() +
      '<div class="panel" style="margin-bottom:16px"><div class="panel-head"><h3>' + ic('bolt', 14) + '必背公式速记（' + deck.length + ' 张）</h3>' +
      '<span style="flex:1"></span>' +
      '<button class="btn btn-ghost btn-sm" data-act="flash-all">' + ic('eye', 13) + '全部显示</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="flash-hide">' + ic('eyeoff', 13) + '全部遮住</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="flash-shuffle">' + ic('refresh', 13) + '换一批顺序</button></div>' +
      '<div class="panel-body"><div class="tip" style="margin-bottom:12px">' + ic('bulb') +
      '<div>默认全部遮住。先在心里默写，再点卡片对照——想不起来的立刻点「看讲解」回去补。这 ' + deck.length + ' 条覆盖了全卷最高频的公式。</div></div>' +
      '<div class="flash-grid">' + deck.map(function (d2) {
        var open = !!S.flashOpen[d2.key];
        return '<div class="flash' + (open ? '' : ' hide') + '" data-act="flash-toggle" data-id="' + d2.key + '" role="button" tabindex="0">' +
          '<div class="flash-name">' + esc(d2.f.name) + ' <span style="color:var(--fg-4)">· ' + esc(d2.p.chapter.name) + '</span></div>' +
          '<div class="flash-body">' + tex(d2.f.tex) + '</div>' +
          '<div class="flash-hint">' + (open ? '点击遮住' : '想好了吗？点击对照') + '</div></div>';
      }).join('') + '</div></div></div>' +
      '<div class="panel" style="margin-bottom:16px"><div class="panel-head"><h3>' + ic('target', 14) + '薄弱章节定位</h3>' +
      '<span style="flex:1"></span><button class="btn btn-ghost btn-sm" data-act="diag-start">' + ic('bolt', 13) + '先做诊断卷</button>' +
      '<button class="btn btn-primary btn-sm" data-act="drill-weak">' + ic('play', 13) + '直接练薄弱三章</button></div>' +
      '<div class="panel-body" style="padding:0"><div class="tbl-wrap" style="border:0"><table class="tbl">' +
      '<thead><tr><th>章节</th><th>掌握度</th><th>正确率</th><th>建议</th><th></th></tr></thead><tbody>' +
      weak.map(function (w) {
        return '<tr><td class="k">第' + w.c.no + '章 ' + esc(w.c.name) + '</td>' +
          '<td><span style="color:' + w.c.color + '">' + w.m.pct + '%</span> <span style="color:var(--fg-4)">(' + w.m.done + '/' + w.m.total + ')</span></td>' +
          '<td>' + (w.acc ? w.acc.pct + '% <span style="color:var(--fg-4)">(' + w.acc.a + ' 题)</span>' : '未测') + '</td>' +
          '<td style="color:var(--fg-3)">' + (w.m.pct < 50 ? '先过讲解，再做自测' : w.acc && w.acc.pct < 70 ? '重练错题，回看易错点' : '保持手感，隔天一组题') + '</td>' +
          '<td><button class="btn btn-ghost btn-sm" data-act="chapter" data-id="' + w.c.id + '">进入' + ic('right', 12) + '</button></td></tr>';
      }).join('') + '</tbody></table></div></div></div>' +
      '<div class="panel"><div class="panel-head"><h3>' + ic('alert', 14) + '全书易错点总清单（' + trapTotal + ' 条）</h3>' +
      '<span style="flex:1"></span><button class="btn btn-ghost btn-sm" data-act="trap-all">全部展开</button></div>' +
      '<div class="panel-body">' + CH.map(function (c) {
        var open = !!S.trapOpen[c.id];
        var n = c.points.reduce(function (a, p) { return a + p.traps.length; }, 0);
        return '<div style="border:1px solid var(--line-1);border-radius:var(--r-md);margin-bottom:8px;overflow:hidden">' +
          '<button class="part-head" data-act="trap-toggle" data-id="' + c.id + '" style="width:100%;border:0;background:var(--bg-3);cursor:pointer;font:inherit">' +
          '<span class="part-dot" style="background:' + c.color + '"></span>' +
          '<span class="part-name">第' + c.no + '章 ' + esc(c.name) + '</span>' +
          '<span class="part-weight">' + n + ' 条</span>' +
          '<span class="kp-caret" style="width:16px;height:16px;transform:rotate(' + (open ? 180 : 0) + 'deg)">' + ic('chev', 16) + '</span></button>' +
          (open ? '<div style="padding:11px 13px;display:flex;flex-direction:column;gap:10px">' + c.points.map(function (p) {
            return '<div><div style="font-size:12px;color:var(--fg-3);margin-bottom:5px;font-weight:600">' + esc(p.title) + '</div>' + trapsHTML(p) + '</div>';
          }).join('') + '</div>' : '') + '</div>';
      }).join('') + '</div></div>';
  }

  /* ---------------- 每日计划 ---------------- */
  function ensurePlan(key) {
    if (S.plans[key]) return S.plans[key];
    var offset = Math.round((new Date(key + 'T00:00:00') - new Date(dateKey() + 'T00:00:00')) / 86400000);
    var weak = weakness().slice(0, 3);
    var focus = weak[Math.abs(offset) % weak.length].c;
    var second = weak[(Math.abs(offset) + 1) % weak.length].c;
    var due = key === dateKey() ? dueWrongList().length : 0;
    var items = [
      { key: 'learn', type: 'learn', cid: focus.id, title: '学习第' + focus.no + '章 ' + focus.name, detail: '看讲解、公式和例题，约 25 分钟' },
      { key: 'formula', type: 'formula', cid: focus.id, title: '公式默写', detail: '遮住第' + focus.no + '章公式，先写再看，约 10 分钟' },
      { key: 'review', type: 'review', title: '错题复习', detail: due ? '今天有 ' + due + ' 道错题到期，按 1／3／7 天节奏复习' : '没有到期错题就做 10 题保持手感' },
      { key: 'practice', type: 'practice', cid: second.id, title: '专项练习', detail: '练第' + second.no + '章 ' + second.name + '，约 15 分钟' }
    ];
    var d = daysTo(S.examDate);
    if (d !== null && d <= 7) items = [items[1], items[2], items[3]];
    else if (d !== null && d <= 21) items = [items[0], items[2], items[3]];
    S.plans[key] = items; save();
    return items;
  }
  function planProgress(key) {
    var items = ensurePlan(key), done = S.planDone[key] || [];
    var n = items.filter(function (it) { return done.indexOf(it.key) >= 0; }).length;
    return { done: n, total: items.length, pct: pct(n, items.length) };
  }
  function planItem(date, key) {
    return ensurePlan(date).filter(function (it) { return it.key === key; })[0];
  }
  function weekday(key) {
    return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(key + 'T00:00:00').getDay()];
  }
  function planPanel(key) {
    var items = ensurePlan(key), pr = planProgress(key), done = S.planDone[key] || [];
    var labels = { learn: '去学习', formula: '去默写', review: '开始复习', practice: '去练习' };
    return '<div class="panel" style="margin-bottom:16px"><div class="panel-head"><h3>' + ic('check', 14) + (key === dateKey() ? '今日学习计划' : shortDate(key) + ' 学习计划') + '</h3>' +
      '<span class="chip ' + (pr.pct === 100 ? 'chip-celadon' : 'chip-azure') + '">' + pr.done + ' / ' + pr.total + ' 完成</span></div>' +
      '<div class="panel-body"><div style="display:flex;flex-direction:column;gap:9px">' + items.map(function (it) {
        var on = done.indexOf(it.key) >= 0;
        return '<div style="display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border:1px solid var(--line-1);border-radius:var(--r-md);background:' + (on ? 'color-mix(in srgb,var(--celadon) 8%,var(--bg-3))' : 'var(--bg-3)') + '">' +
          '<button class="check" data-act="plan-check" data-date="' + key + '" data-key="' + it.key + '" aria-pressed="' + on + '" aria-label="完成计划项" style="margin-top:2px;flex:0 0 auto">' + ic('check', 12) + '</button>' +
          '<span style="flex:1;min-width:150px"><b style="font-size:13.3px;' + (on ? 'text-decoration:line-through;color:var(--fg-3)' : '') + '">' + esc(it.title) + '</b>' +
          '<span style="display:block;font-size:12px;color:var(--fg-3);margin-top:3px;line-height:1.55">' + esc(it.detail) + '</span></span>' +
          '<button class="btn btn-ghost btn-sm" data-act="plan-' + it.type + '" data-date="' + key + '" data-key="' + it.key + '">' + labels[it.type] + ic('right', 12) + '</button></div>';
      }).join('') + '</div></div></div>';
  }
  function weekPlanHTML() {
    var rows = '';
    for (var i = 0; i < 7; i++) {
      var key = addDaysKey(dateKey(), i), items = ensurePlan(key), pr = planProgress(key);
      var focus = items.filter(function (it) { return it.type === 'learn'; })[0] || items[0];
      rows += '<div style="display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px dashed var(--line-1)">' +
        '<span style="width:74px;flex:0 0 auto"><b style="font-size:12.5px">' + (i === 0 ? '今天' : shortDate(key)) + '</b><span style="display:block;font-size:11px;color:var(--fg-4)">' + weekday(key) + '</span></span>' +
        '<span style="flex:1;min-width:140px;font-size:12.5px;color:var(--fg-2)">' + esc(focus.title) + '</span>' +
        '<span class="chip chip-mute">' + pr.done + '/' + pr.total + '</span></div>';
    }
    return '<div class="panel" style="margin-bottom:16px"><div class="panel-head"><h3>' + ic('clock', 14) + '未来 7 天安排</h3>' +
      '<span style="flex:1"></span><span class="chip chip-mute">随薄弱章节动态生成</span></div>' +
      '<div class="panel-body">' + rows + '</div></div>';
  }

  /* ---------------- 总览 ---------------- */
  function donutHTML() {
    var r = 54, C = 2 * Math.PI * r, acc = 0;
    var segs = PARTS.map(function (p) {
      var len = C * p.weight / 100, off = -acc; acc += len;
      return '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="' + p.color + '" stroke-width="17" ' +
        'stroke-dasharray="' + (len - 2.5) + ' ' + (C - len + 2.5) + '" stroke-dashoffset="' + off + '" transform="rotate(-90 70 70)"/>';
    }).join('');
    return '<div style="text-align:center"><svg width="150" height="150" viewBox="0 0 140 140" role="img" aria-label="分值分布：微积分 60%，线性代数 20%，概率论 20%">' +
      '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="var(--bg-4)" stroke-width="17"/>' + segs +
      '<text x="70" y="66" text-anchor="middle" style="fill:var(--fg-1);font-size:22px;font-weight:600">150</text>' +
      '<text x="70" y="84" text-anchor="middle" style="fill:var(--fg-3);font-size:11px">满分 · 120 分钟</text></svg>' +
      '<div style="display:flex;flex-direction:column;gap:4px;margin-top:8px">' + PARTS.map(function (p) {
        return '<div style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--fg-2)">' +
          '<span style="width:9px;height:9px;border-radius:2px;background:' + p.color + ';transform:rotate(45deg)"></span>' +
          p.name + '<b style="margin-left:auto;color:var(--fg-1)">' + p.weight + '%</b></div>';
      }).join('') + '</div></div>';
  }
  function renderHome() {
    var tm = totalMastery(), weak = weakness().slice(0, 3);
    var lastC = byId[S.chapter];
    return '<div class="hero"><div class="hero-in"><div class="hero-txt">' +
      '<h1>打开就能学，知识点已经替你排好了</h1>' +
      '<p>按 <strong>2026 安徽省专升本《高等数学》考试大纲</strong>逐条编排：微积分 60% + 线性代数 20% + 概率论 20%，共 <strong>11 章 ' +
      ALL_POINTS.length + ' 个知识点</strong>、' + ALL_FX.length + ' 条必背公式、' + ALL_POINTS.length + ' 道分步例题、' + ALL_Q.length +
      ' 道自测题。每个知识点都配「讲解 → 公式 → 例题 → 易错点 → 记忆抓手」，不用自己找资料。</p>' +
      '<div class="hero-cta">' +
      '<button class="btn btn-primary" data-act="chapter" data-id="' + lastC.id + '">' + ic('play') + '继续学习：第' + lastC.no + '章 ' + esc(lastC.name) + '</button>' +
      '<button class="btn btn-ghost" data-act="diag-start">' + ic('target') + '先做诊断卷</button>' +
      '<button class="btn btn-ghost" data-act="mode" data-mode="drill">' + ic('target') + '刷一组题</button>' +
      '<button class="btn btn-ghost" data-act="mode" data-mode="sprint">' + ic('bolt') + '考前冲刺</button>' +
      '</div></div><div class="hero-chart">' + donutHTML() + '</div></div></div>' +
      '<div class="sprint-grid">' +
      statCard('已掌握知识点', tm.done + ' / ' + tm.total, tm.pct + '% 覆盖', 'var(--azure)', 'cap') +
      statCard('累计答题', S.stats.answered, '答对 ' + S.stats.correct + ' 题', 'var(--teal)', 'chart') +
      statCard('正确率', S.stats.answered ? pct(S.stats.correct, S.stats.answered) + '%' : '—', S.stats.answered ? '基于全部作答记录' : '还没做过题', 'var(--celadon)', 'check') +
      statCard('错题待清', Object.keys(S.wrong).length, '道 · ' + dueWrongList().length + ' 道今日到期', 'var(--vermilion)', 'flag') +
      '</div>' +
      planPanel(dateKey()) +
      '<div class="dash-grid">' + PARTS.map(function (pt) {
        var st = partStat(pt.key);
        return '<div class="part-card" style="--pc-c:' + pt.color + '"><div class="part-card-head">' +
          '<h3><span class="part-dot" style="background:' + pt.color + '"></span>' + pt.name + '<span style="margin-left:auto;font-size:12px;color:var(--fg-3)">' + pt.weight + '%</span></h3>' +
          '<div class="pc-meta">' + pt.range + ' · ' + st.chapters.length + ' 章 · 掌握 ' + st.done + '/' + st.total + ' · 考纲 ' + st.sylDone + '/' + st.sylTotal + '</div></div>' +
          '<div class="part-card-body"><div class="part-bar" style="margin:0 0 9px"><i style="width:' + st.pct + '%;background:' + pt.color + '"></i></div>' +
          '<div style="display:flex;flex-direction:column;gap:2px">' + st.chapters.map(function (c) {
            var m = chMastery(c);
            return '<button class="sr-item" data-act="chapter" data-id="' + c.id + '" style="padding:6px 8px">' +
              '<span class="nav-num" style="--nav-c:' + c.color + ';width:21px;height:21px;font-size:10.5px">' + c.no + '</span>' +
              '<span style="min-width:0;flex:1"><span class="sr-t" style="display:block;font-size:12.8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(c.name) + '</span>' +
              '<span class="sr-s">' + m.done + '/' + m.total + ' 掌握 · ' + c.drill.length + ' 题</span></span>' +
              '<span class="sr-c" style="font-size:11px;color:' + (m.pct === 100 ? 'var(--success)' : 'var(--fg-4)') + '">' + m.pct + '%</span></button>';
          }).join('') + '</div></div></div>';
      }).join('') + '</div>' +
      '<div class="panel" style="margin-bottom:16px"><div class="panel-head"><h3>' + ic('bulb', 14) + '现在最该做的三件事</h3></div><div class="panel-body">' +
      '<div style="display:flex;flex-direction:column;gap:9px">' + weak.map(function (w, i) {
        return '<div style="display:flex;gap:11px;align-items:center;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--line-1);border-radius:var(--r-md);background:var(--bg-3)">' +
          '<span class="kp-idx" style="--kp-c:' + w.c.color + '">' + (i + 1) + '</span>' +
          '<span style="flex:1;min-width:180px"><b style="font-size:13.5px">第' + w.c.no + '章 ' + esc(w.c.name) + '</b>' +
          '<span style="display:block;font-size:12px;color:var(--fg-3);margin-top:2px">掌握 ' + w.m.pct + '% · ' +
          (w.acc ? '正确率 ' + w.acc.pct + '%' : '尚未自测') + ' · ' + esc(w.c.freq) + '</span></span>' +
          '<button class="btn btn-ghost btn-sm" data-act="chapter" data-id="' + w.c.id + '">' + ic('book', 13) + '学这章</button>' +
          '<button class="btn btn-primary btn-sm" data-act="drill-ch" data-id="' + w.c.id + '">' + ic('target', 13) + '练这章</button></div>';
      }).join('') + '</div></div></div>' +
      '<div class="panel"><div class="panel-head"><h3>' + ic('flag', 14) + '考试信息与题型分布</h3></div>' +
      '<div class="panel-body" style="padding:0"><div class="tbl-wrap" style="border:0"><table class="tbl">' +
      '<thead><tr><th>项目</th><th>内容</th></tr></thead><tbody>' +
      '<tr><td class="k">科目</td><td>《高等数学》（公共课，闭卷笔试）</td></tr>' +
      '<tr><td class="k">满分 / 时长</td><td>150 分 / 120 分钟</td></tr>' +
      '<tr><td class="k">内容占比</td><td>微积分 60% · 线性代数 20% · 概率论 20%</td></tr>' +
      '<tr><td class="k">选择题</td><td>12 小题 × 4 分 = 48 分</td></tr>' +
      '<tr><td class="k">填空题</td><td>6 小题 × 4 分 = 24 分</td></tr>' +
      '<tr><td class="k">解答题</td><td>7 小题，共 78 分</td></tr>' +
      '<tr><td class="k">范围提醒</td><td>2026 大纲<strong>不含</strong>微分方程与无穷级数，本站主线也不收录，避免浪费时间。</td></tr>' +
      '</tbody></table></div></div></div>';
  }

  /* ---------------- 搜索 ---------------- */
  var INDEX = [];
  (function buildIndex() {
    CH.forEach(function (c) {
      INDEX.push({ kind: '章节', cid: c.id, title: '第' + c.no + '章 ' + c.name, sub: c.partInfo.name + ' · ' + c.score, text: (c.name + ' ' + c.desc + ' ' + c.syllabus.join(' ')).toLowerCase() });
      c.points.forEach(function (p) {
        INDEX.push({ kind: '知识点', cid: c.id, pid: p.id, title: p.title, sub: c.name + ' · ' + p.level, text: (p.title + ' ' + MT.strip(p.body) + ' ' + p.tip + ' ' + p.traps.join(' ')).toLowerCase() });
        p.formulas.forEach(function (f, i) {
          INDEX.push({ kind: '公式', cid: c.id, pid: p.id, fi: i, title: f.name, sub: c.name + ' · ' + p.title, text: (f.name + ' ' + MT.plain(f.tex) + ' ' + (f.note || '')).toLowerCase() });
        });
        INDEX.push({ kind: '例题', cid: c.id, pid: p.id, title: '例题 · ' + p.title, sub: MT.strip(p.example.q).slice(0, 60), text: (p.title + ' ' + MT.strip(p.example.q) + ' ' + p.example.steps.map(function (s) { return s.why + ' ' + MT.plain(s.tex); }).join(' ')).toLowerCase() });
        p.traps.forEach(function (t, i) {
          INDEX.push({ kind: '易错点', cid: c.id, pid: p.id, title: MT.strip(t).slice(0, 52), sub: c.name + ' · ' + p.title, text: MT.strip(t).toLowerCase() });
        });
      });
      c.drill.forEach(function (q, i) {
        INDEX.push({ kind: '题目', cid: c.id, qid: q.id, qi: i, title: MT.strip(q.q).slice(0, 56), sub: c.name + ' · ' + (q.type === 'choice' ? '选择题' : '填空题'), text: (MT.strip(q.q) + ' ' + MT.strip(q.sol) + ' ' + (q.opts || []).map(function (o) { return MT.strip(o); }).join(' ')).toLowerCase() });
      });
    });
  })();
  function doSearch(q) {
    var t = q.trim().toLowerCase();
    if (!t) return [];
    var terms = t.split(/\s+/).filter(Boolean);
    var hits = [];
    INDEX.forEach(function (it) {
      var title = it.title.toLowerCase(), score = 0;
      terms.forEach(function (w) {
        if (title.indexOf(w) >= 0) score += 12;
        else if (it.text.indexOf(w) >= 0) score += 4;
        else score -= 100;
      });
      if (score > 0) hits.push({ it: it, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    return hits.slice(0, 40).map(function (h) { return h.it; });
  }
  function hl(text, q) {
    var t = String(text);
    var terms = q.trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return esc(t);
    var re = new RegExp('(' + terms.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'ig');
    return esc(t).replace(re, '<mark class="hit">$1</mark>');
  }
  function renderSearch() {
    var panel = $('searchPanel');
    if (!searchState.open || !searchState.q.trim()) { panel.classList.remove('open'); panel.innerHTML = ''; return; }
    var items = searchState.items;
    if (!items.length) {
      panel.innerHTML = '<div class="sr-empty">没有找到「' + esc(searchState.q) + '」。<br>试试「洛必达」「分部积分」「伴随矩阵」「全概率」「方差」。</div>';
    } else {
      var groups = {}, order = [];
      items.forEach(function (it) { if (!groups[it.kind]) { groups[it.kind] = []; order.push(it.kind); } groups[it.kind].push(it); });
      var n = 0, html = '';
      order.forEach(function (g) {
        html += '<div class="sr-group">' + g + ' · ' + groups[g].length + '</div>';
        groups[g].forEach(function (it) {
          html += '<div class="sr-item' + (n === searchState.active ? ' active' : '') + '" data-act="search-go" data-n="' + n + '" role="option" aria-selected="' + (n === searchState.active) + '">' +
            '<span style="min-width:0;flex:1"><span class="sr-t" style="display:block">' + hl(it.title, searchState.q) + '</span>' +
            '<span class="sr-s">' + esc(it.sub) + '</span></span>' +
            '<span class="sr-c chip chip-mute">' + it.kind + '</span></div>';
          n++;
        });
      });
      panel.innerHTML = html;
    }
    panel.classList.add('open');
    $('search').setAttribute('aria-expanded', 'true');
  }
  function closeSearch() {
    searchState.open = false;
    $('searchPanel').classList.remove('open');
    $('search').setAttribute('aria-expanded', 'false');
  }
  function gotoSearch(n) {
    var it = searchState.items[n];
    if (!it) return;
    closeSearch();
    $('search').blur();
    S.mode = 'learn'; S.chapter = it.cid;
    if (it.kind === '公式') S.tab = 'formulas';
    else if (it.kind === '例题') S.tab = 'examples';
    else if (it.kind === '题目') S.tab = 'quiz';
    else S.tab = 'points';
    if (it.pid && S.tab === 'points') S.open[it.pid] = true;
    if (it.kind === '题目') {
      var c = byId[it.cid];
      sess.quiz[c.id] = { kind: 'quiz', qs: c.drill.slice(), idx: it.qi, pending: null, answers: {}, t0: Date.now(), finished: false, scope: c.id };
    }
    save(); render();
    setTimeout(function () {
      var target = null;
      if (it.kind === '公式') target = $('fxT-' + it.pid + '-' + it.fi);
      else if (it.kind === '例题') target = $('exT-' + it.pid);
      else if (it.pid) target = $('kp-' + it.pid);
      else target = $('main');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('jump-flash');
        setTimeout(function () { target.classList.remove('jump-flash'); }, 1800);
      }
    }, 60);
  }

  /* ---------------- 渲染调度 ---------------- */
  function render() {
    var m = S.mode;
    $('main').innerHTML = m === 'home' ? renderHome() : m === 'learn' ? renderLearn() :
      m === 'drill' ? renderDrill() : m === 'wrong' ? renderWrong() : renderSprint();
    syncChrome();
    save();
  }
  function syncChrome() {
    document.documentElement.setAttribute('data-theme', S.theme);
    document.documentElement.setAttribute('data-fs', String(S.fs));
    document.documentElement.setAttribute('data-density', S.density);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', S.theme === 'ink' ? '#0b0f16' : '#f7f2e8');
    $('themeBtn').innerHTML = ic(S.theme === 'ink' ? 'sun' : 'moon');
    $('themeBtn').setAttribute('title', S.theme === 'ink' ? '切换到宣纸（浅色）主题' : '切换到墨夜（深色）主题');
    Array.prototype.forEach.call(document.querySelectorAll('[data-mode]'), function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-mode') === S.mode));
    });
    $('wrongBtn').classList.toggle('btn-primary', S.mode === 'wrong');
    $('wrongBtn').classList.toggle('btn-ghost', S.mode !== 'wrong');
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="theme-set"]'), function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-v') === S.theme));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.fs-val'), function (s) {
      s.textContent = ['标准', '大', '特大'][S.fs];
    });
    syncSidebar();
    renderRail();
  }
  function goMode(m) {
    S.mode = m; save(); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeDrawer();
  }
  function goChapter(id, tab) {
    if (!byId[id]) return;
    S.chapter = id; S.mode = 'learn';
    if (tab) S.tab = tab;
    save(); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeDrawer();
  }
  function openDrawer() { $('drawer').classList.add('on'); $('scrim').classList.add('on'); $('drawer').setAttribute('aria-hidden', 'false'); $('menuBtn').setAttribute('aria-expanded', 'true'); }
  function closeDrawer() { $('drawer').classList.remove('on'); $('drawer').setAttribute('aria-hidden', 'true'); $('menuBtn').setAttribute('aria-expanded', 'false'); if (!$('modal').classList.contains('on')) $('scrim').classList.remove('on'); }

  /* ---------------- 事件 ---------------- */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var modeEl = e.target.closest('[data-mode]');
    if (modeEl) { goMode(modeEl.getAttribute('data-mode')); return; }
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    var v = el.getAttribute('data-v');
    var so = S.mode === 'drill' ? sess.drill : (S.mode === 'learn' && S.tab === 'quiz' ? getQuizSess(byId[S.chapter]) : null);

    switch (act) {
      case 'mode': goMode(el.getAttribute('data-mode')); break;
      case 'chapter': goChapter(id); break;
      case 'chapter-step': {
        var i = CH.indexOf(byId[S.chapter]) + parseInt(v, 10);
        if (CH[i]) goChapter(CH[i].id);
        break;
      }
      case 'tab': S.tab = el.getAttribute('data-tab'); save(); render(); break;
      case 'jump-point': {
        var p = pointById[id]; if (!p) break;
        S.open[id] = true; goChapter(p.chapter.id, 'points');
        setTimeout(function () {
          var t = $('kp-' + id);
          if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('jump-flash'); setTimeout(function () { t.classList.remove('jump-flash'); }, 1800); }
        }, 80);
        break;
      }
      case 'kp-toggle': {
        if (e.target.closest('[data-act="mastery"]')) break;
        S.open[id] = !S.open[id]; save();
        var card = $('kp-' + id);
        if (card) {
          card.classList.toggle('open', !!S.open[id]);
          card.querySelector('.kp-head').setAttribute('aria-expanded', String(!!S.open[id]));
        }
        break;
      }
      case 'mastery': {
        var on = !S.mastery[id];
        if (on) S.mastery[id] = Date.now(); else delete S.mastery[id];
        save(); render();
        toast(on ? '已标记掌握：' + pointById[id].title : '已取消掌握标记', on ? 'ok' : 'warn');
        break;
      }
      case 'mark-all': {
        var c = byId[S.chapter], allOn = c.points.every(function (p) { return S.mastery[p.id]; });
        c.points.forEach(function (p) { if (allOn) delete S.mastery[p.id]; else S.mastery[p.id] = Date.now(); });
        save(); render();
        toast(allOn ? '已取消本章全部掌握标记' : '本章 ' + c.points.length + ' 个知识点已标记掌握', allOn ? 'warn' : 'ok');
        break;
      }
      case 'expand-all': {
        var c2 = byId[S.chapter], allOpen = c2.points.every(function (p) { return S.open[p.id]; });
        c2.points.forEach(function (p) { S.open[p.id] = !allOpen; });
        save(); render();
        break;
      }
      case 'fx-reveal': {
        var row = document.querySelector('[data-fx="' + id + '"]');
        if (row) {
          var hidden = row.classList.contains('hidden-answer');
          row.classList.toggle('hidden-answer', !hidden);
          row.classList.toggle('revealed', hidden);
          var btn = row.querySelector('.fx-act use');
          if (btn) btn.setAttribute('href', hidden ? '#i-eye' : '#i-eyeoff');
        }
        break;
      }
      case 'ex-next': {
        var pp = pointById[id], st = exState[id] || { shown: S.stepwise ? 1 : pp.example.steps.length };
        st.shown = Math.min(pp.example.steps.length, st.shown + 1); exState[id] = st;
        render(); break;
      }
      case 'ex-all': { var p2 = pointById[id]; exState[id] = { shown: p2.example.steps.length }; render(); break; }
      case 'ex-reset': { exState[id] = { shown: 1 }; if (!S.stepwise) { S.stepwise = true; save(); } render(); break; }
      case 'syl-check': {
        var cid = S.chapter, i2 = parseInt(el.getAttribute('data-i'), 10);
        var arr = S.syl[cid] || (S.syl[cid] = []);
        var k = arr.indexOf(i2);
        if (k >= 0) arr.splice(k, 1); else arr.push(i2);
        save(); render(); break;
      }
      case 'syl-all': {
        var c3 = byId[S.chapter];
        S.syl[c3.id] = (S.syl[c3.id] || []).length === c3.syllabus.length ? [] : c3.syllabus.map(function (_, i) { return i; });
        save(); render(); break;
      }
      case 'pick': {
        if (!so || so.answers[so.qs[so.idx].id]) break;
        so.pending = parseInt(el.getAttribute('data-i'), 10);
        Array.prototype.forEach.call(document.querySelectorAll('#qcard .opt'), function (b, i) {
          b.classList.toggle('sel', i === so.pending);
        });
        var sb = document.querySelector('#qcard [data-act="submit"]');
        if (sb) sb.removeAttribute('disabled');
        break;
      }
      case 'submit': {
        if (!so) break;
        var q = so.qs[so.idx];
        if (so.answers[q.id]) break;
        var given = q.type === 'choice' ? so.pending : ($('fillInput') ? $('fillInput').value : '');
        if (given === null || given === undefined || String(given).trim() === '') { toast('先选一个选项或写出答案', 'warn'); break; }
        var ok = grade(so, given);
        render();
        if (!ok && !so.diagnostic) toast('答错了，已收入错题本', 'err');
        break;
      }
      case 'fill-override': {
        if (!so) break;
        var q2 = so.qs[so.idx], a2 = so.answers[q2.id];
        if (!a2 || a2.ok) break;
        a2.ok = true; a2.overridden = true;
        S.stats.correct++;
        var bs2 = S.stats.byCh[q2.chapter.id]; if (bs2) bs2.c++;
        var passed2 = passWrong(q2);
        save(); render(); toast(passed2 ? (passed2.done ? '已判为正确，错题完成复习' : '已判为正确，进入下一轮复习') : '已判为正确', 'ok');
        break;
      }
      case 'skip': {
        if (!so) break;
        var q3 = so.qs[so.idx];
        so.answers[q3.id] = { given: null, ok: false, skipped: true, ts: Date.now() };
        addWrong(q3);
        save(); render(); if (!so.diagnostic) toast('已看解析，并收入错题本', 'warn');
        break;
      }
      case 'next': {
        if (!so) break;
        if (so.idx >= so.qs.length - 1) {
          if (so.diagnostic) finishDiagnostic();
          else { so.finished = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
        }
        else { so.idx++; so.pending = null; render(); }
        break;
      }
      case 'prev': { if (so && so.idx > 0) { so.idx--; so.pending = null; render(); } break; }
      case 'quit-session': { sess.drill = null; render(); break; }
      case 'quiz-restart': { delete sess.quiz[S.chapter]; render(); break; }
      case 'practice-point': {
        var p3 = pointById[id];
        var qs = p3.chapter.drill.filter(function (q) { return q.point === id; });
        if (!qs.length) { toast('这个知识点暂无专属题目，去刷本章自测', 'warn'); break; }
        startDrill(p3.chapter.id, 0, true, '知识点 · ' + p3.title, qs);
        break;
      }
      case 'scope': S.drillCfg.scope = v; save(); render(); break;
      case 'count': {
        var n = S.drillCfg.count + parseInt(v, 10);
        S.drillCfg.count = n <= 0 ? 0 : clamp(n, 5, 100);
        save(); render(); break;
      }
      case 'count-set': S.drillCfg.count = parseInt(v, 10); save(); render(); break;
      case 'drill-start': {
        var cfg = S.drillCfg;
        var label = (SCOPES.filter(function (s) { return s.k === cfg.scope; })[0] || {}).n || ('第' + (byId[cfg.scope] || {}).no + '章 ' + (byId[cfg.scope] || {}).name);
        startDrill(cfg.scope, cfg.count, cfg.random, label);
        break;
      }
      case 'diag-start': startDiagnostic('限时诊断卷'); break;
      case 'diag-retest': startDiagnostic('模拟验证卷'); break;
      case 'diag-submit': {
        if (!so || !so.diagnostic || so.finished) break;
        var left = so.qs.filter(function (q) { return !so.answers[q.id]; }).length;
        if (!left) finishDiagnostic();
        else modal('提前交卷？', '<p>还有 <strong>' + left + '</strong> 题未作答，交卷后这些题按错误计入诊断成绩。确定现在查看报告吗？</p>', [
          { label: '继续作答', cls: 'btn-ghost' },
          { label: '确认交卷', cls: 'btn-primary', fn: finishDiagnostic }
        ]);
        $('scrim').classList.add('on');
        break;
      }
      case 'diag-practice-ch': { var dc = byId[id]; if (dc) startDrill(id, 0, true, '诊断专项 · ' + dc.name); break; }
      case 'diag-practice-weak': {
        if (!so || !so.diagnostic) break;
        var ids = diagnosticReport(so).weak.map(function (w) { return w.c.id; });
        var qs = ALL_Q.filter(function (q) { return ids.indexOf(q.chapter.id) >= 0; });
        startDrill('weak', 20, true, '诊断后专项 · 薄弱三章', qs);
        break;
      }
      case 'drill-again': {
        if (so && so.diagnostic) startDiagnostic('模拟验证卷');
        else if (S.mode === 'learn') { delete sess.quiz[S.chapter]; render(); }
        else if (so) startDrill(so.scope, S.drillCfg.count, S.drillCfg.random, so.label);
        else { sess.drill = null; render(); }
        break;
      }
      case 'drill-wrong-only': {
        var qs2 = so ? so.qs.filter(function (q) { return so.answers[q.id] && !so.answers[q.id].ok; }) : [];
        if (qs2.length) startDrill('wrong', 0, true, '本组错题重练', qs2);
        break;
      }
      case 'drill-weak': startDrill('weak', 20, true, '薄弱三章'); break;
      case 'drill-ch': { var c4 = byId[id]; startDrill(id, 0, true, '第' + c4.no + '章 ' + c4.name); break; }
      case 'wrong-retry': startDrill('wrong', 0, true, '错题本全部'); break;
      case 'wrong-retry-due': { var dueQs = dueWrongList(); if (dueQs.length) startDrill('wrong', 0, true, '今日到期错题', dueQs); break; }
      case 'wrong-retry-top': { var topQs = wrongList().slice().sort(function (a, b) { return (S.wrong[b.id].n || 1) - (S.wrong[a.id].n || 1); }).slice(0, 10); if (topQs.length) startDrill('wrong', 0, false, '错题本 · 错得最多', topQs); break; }
      case 'wrong-retry-ch': {
        var qs3 = wrongList().filter(function (q) { return q.chapter.id === id; });
        if (qs3.length) startDrill(id, 0, true, '错题 · ' + byId[id].name, qs3);
        break;
      }
      case 'wrong-remove': {
        var backup = S.wrong[id];
        delete S.wrong[id]; save(); render();
        toast('已移出错题本', 'warn', '撤销', function () { S.wrong[id] = backup; save(); render(); });
        break;
      }
      case 'wrong-clear': {
        modal('清空错题本？', '<p>将删除全部 <strong>' + Object.keys(S.wrong).length + '</strong> 道错题记录。累计答题统计与知识点掌握标记不受影响。此操作可在提示条里撤销一次。</p>', [
          { label: '取消', cls: 'btn-ghost' },
          { label: '确认清空', cls: 'btn-danger', fn: function () { var bk = S.wrong; S.wrong = {}; save(); render(); toast('错题本已清空', 'warn', '撤销', function () { S.wrong = bk; save(); render(); }); } }
        ]);
        $('scrim').classList.add('on');
        break;
      }
      case 'flash-toggle': { S.flashOpen[id] = !S.flashOpen[id]; save(); var f = document.querySelector('[data-act="flash-toggle"][data-id="' + id + '"]'); if (f) { f.classList.toggle('hide', !S.flashOpen[id]); f.querySelector('.flash-hint').textContent = S.flashOpen[id] ? '点击遮住' : '想好了吗？点击对照'; } break; }
      case 'flash-all': { flashDeck().forEach(function (d) { S.flashOpen[d.key] = true; }); save(); render(); break; }
      case 'flash-hide': { S.flashOpen = {}; save(); render(); break; }
      case 'flash-shuffle': { S.flashSeed = Math.floor(Math.random() * 100000) + 1; S.flashOpen = {}; save(); render(); toast('已换一批顺序', 'ok'); break; }
      case 'trap-toggle': { S.trapOpen[id] = !S.trapOpen[id]; save(); render(); break; }
      case 'trap-all': {
        var allOpen2 = CH.every(function (c) { return S.trapOpen[c.id]; });
        CH.forEach(function (c) { S.trapOpen[c.id] = !allOpen2; });
        save(); render(); break;
      }
      case 'plan-check': {
        var pd = el.getAttribute('data-date'), pk = el.getAttribute('data-key');
        var arr = S.planDone[pd] || (S.planDone[pd] = []), at = arr.indexOf(pk);
        if (at >= 0) arr.splice(at, 1); else arr.push(pk);
        save(); render(); break;
      }
      case 'plan-learn': { var pi = planItem(el.getAttribute('data-date'), el.getAttribute('data-key')); if (pi && pi.cid) goChapter(pi.cid, 'points'); break; }
      case 'plan-formula': { var pf = planItem(el.getAttribute('data-date'), el.getAttribute('data-key')); if (pf && pf.cid) { S.memorize = true; goChapter(pf.cid, 'formulas'); } break; }
      case 'plan-review': {
        var prq = dueWrongList();
        if (prq.length) startDrill('wrong', 0, true, '每日错题复习', prq);
        else startDrill('all', 10, true, '每日保持手感');
        break;
      }
      case 'plan-practice': { var pp = planItem(el.getAttribute('data-date'), el.getAttribute('data-key')); if (pp && pp.cid) startDrill(pp.cid, 10, true, '每日专项 · ' + byId[pp.cid].name); break; }
      case 'theme': S.theme = S.theme === 'ink' ? 'paper' : 'ink'; save(); syncChrome(); break;
      case 'theme-set': S.theme = v; save(); syncChrome(); break;
      case 'fs': S.fs = clamp(S.fs + parseInt(v, 10), 0, 2); save(); syncChrome(); break;
      case 'print': window.print(); break;
      case 'reset': {
        modal('重置全部学习记录？', '<p>将清空：知识点掌握标记、考纲勾选、错题复习记录、每日计划、诊断历史、累计答题统计、公式默写与例题进度。主题与字号设置保留。此操作不可撤销。</p>', [
          { label: '取消', cls: 'btn-ghost' },
          { label: '确认重置', cls: 'btn-danger', fn: function () { var th = S.theme, fs = S.fs, de = S.density, ed = S.examDate; S = JSON.parse(JSON.stringify(DEF)); S.theme = th; S.fs = fs; S.density = de; S.examDate = ed; sess = { quiz: {}, drill: null }; exState = {}; save(); render(); toast('学习记录已重置', 'ok'); } }
        ]);
        $('scrim').classList.add('on');
        break;
      }
      case 'search-go': gotoSearch(parseInt(el.getAttribute('data-n'), 10)); break;
      case 'settings': openSettings(); break;
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'memorize') { S.memorize = el.checked; save(); render(); }
    else if (act === 'stepwise') { S.stepwise = el.checked; if (!el.checked) exState = {}; save(); render(); }
    else if (act === 'density') { S.density = el.checked ? 'compact' : 'comfortable'; save(); syncChrome(); }
    else if (act === 'randomQuiz') { S.randomQuiz = el.checked; delete sess.quiz[S.chapter]; save(); render(); }
    else if (act === 'drill-random') { S.drillCfg.random = el.checked; save(); render(); }
    else if (act === 'examDate') { S.examDate = el.value || DEF.examDate; S.plans = {}; save(); render(); }
    else if (act === 'scope-select') { if (el.value) { S.drillCfg.scope = el.value; save(); render(); } }
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (e.key === 'Escape') {
      if ($('modal').classList.contains('on')) { closeModal(); $('scrim').classList.remove('on'); return; }
      if (searchState.open) { closeSearch(); return; }
      if ($('drawer').classList.contains('on')) { closeDrawer(); $('scrim').classList.remove('on'); return; }
    }
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault(); $('search').focus(); $('search').select(); return;
    }
    if (searchState.open && !typing) {
      if (e.key === 'ArrowDown') { e.preventDefault(); searchState.active = Math.min(searchState.items.length - 1, searchState.active + 1); renderSearch(); scrollActive(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); searchState.active = Math.max(0, searchState.active - 1); renderSearch(); scrollActive(); return; }
      if (e.key === 'Enter') { e.preventDefault(); gotoSearch(searchState.active); return; }
    }
    if (searchState.open && typing && e.target.id === 'search') {
      if (e.key === 'ArrowDown') { e.preventDefault(); searchState.active = Math.min(searchState.items.length - 1, searchState.active + 1); renderSearch(); scrollActive(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); searchState.active = Math.max(0, searchState.active - 1); renderSearch(); scrollActive(); return; }
      if (e.key === 'Enter') { e.preventDefault(); gotoSearch(searchState.active); return; }
    }
    if (typing) {
      if (e.key === 'Enter' && e.target.id === 'fillInput') {
        e.preventDefault();
        var sb = document.querySelector('#qcard [data-act="submit"]');
        if (sb) sb.click();
      }
      return;
    }
    if (e.key.toLowerCase() === 't') { S.theme = S.theme === 'ink' ? 'paper' : 'ink'; save(); syncChrome(); return; }
    if (e.key.toLowerCase() === 'm') { S.memorize = !S.memorize; save(); render(); toast(S.memorize ? '公式默写已开启' : '公式默写已关闭', 'ok'); return; }
    if (S.mode === 'learn') {
      if (e.key === 'ArrowLeft') { var i = CH.indexOf(byId[S.chapter]); if (CH[i - 1]) goChapter(CH[i - 1].id); return; }
      if (e.key === 'ArrowRight') { var j = CH.indexOf(byId[S.chapter]); if (CH[j + 1]) goChapter(CH[j + 1].id); return; }
      if (/^[1-5]$/.test(e.key)) { S.tab = TABS[parseInt(e.key, 10) - 1].key; save(); render(); return; }
    }
    if (e.key === 'Enter' || e.key === ' ') {
      var f = document.activeElement;
      if (f && f.getAttribute && (f.getAttribute('data-act') === 'kp-toggle' || f.getAttribute('data-act') === 'flash-toggle' || f.getAttribute('data-act') === 'fx-reveal')) {
        e.preventDefault(); f.click();
      }
    }
  });
  function scrollActive() {
    var a = document.querySelector('#searchPanel .sr-item.active');
    if (a) a.scrollIntoView({ block: 'nearest' });
  }

  $('search').addEventListener('input', function () {
    var q = this.value;
    searchState.q = q;
    searchState.items = doSearch(q);
    searchState.active = 0;
    searchState.open = !!q.trim();
    $('searchwrap').classList.toggle('has-q', !!q);
    renderSearch();
  });
  $('search').addEventListener('focus', function () {
    if (this.value.trim()) { searchState.open = true; renderSearch(); }
  });
  $('searchClear').addEventListener('click', function () {
    $('search').value = ''; searchState.q = ''; searchState.items = []; searchState.open = false;
    $('searchwrap').classList.remove('has-q'); renderSearch(); $('search').focus();
  });
  document.addEventListener('click', function (e) {
    if (searchState.open && !e.target.closest('#searchPanel') && !e.target.closest('#searchwrap')) closeSearch();
  });
  $('menuBtn').addEventListener('click', function () {
    if ($('drawer').classList.contains('on')) { closeDrawer(); $('scrim').classList.remove('on'); }
    else openDrawer();
  });
  $('drawerClose').addEventListener('click', function () { closeDrawer(); $('scrim').classList.remove('on'); });
  $('scrim').addEventListener('click', function () {
    if ($('modal').classList.contains('on')) closeModal();
    closeDrawer(); this.classList.remove('on');
  });
  $('themeBtn').addEventListener('click', function () { S.theme = S.theme === 'ink' ? 'paper' : 'ink'; save(); syncChrome(); });
  $('settingsBtn').addEventListener('click', openSettings);
  $('wrongBtn').addEventListener('click', function () { goMode('wrong'); });
  $('sidePrint').addEventListener('click', function () { window.print(); });
  $('sideSprint').addEventListener('click', function () { goMode('sprint'); });
  $('brandLink').addEventListener('click', function (e) { e.preventDefault(); goMode('home'); });

  /* ---------------- 启动 ---------------- */
  setInterval(function () {
    var so = sess.drill;
    if (!so || so.kind !== 'diagnostic' || so.finished) return;
    var left = diagRemaining(so);
    var label = diagClock(left);
    var a = $('diagTimer'), b = $('diagTimerMeta');
    if (a) a.textContent = '剩余 ' + label;
    if (b) b.textContent = label;
    if (left <= 0) finishDiagnostic();
  }, 1000);
  render();
  if (!S.stats.answered && !Object.keys(S.mastery).length) {
    setTimeout(function () { toast('已按 2026 考纲排好 11 章，直接从第一章开始学', 'ok'); }, 700);
  }
})();
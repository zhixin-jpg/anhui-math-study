/* 离线数学排版引擎：把 LaTeX 子集渲染成 HTML，无任何外部依赖。 */
(function (global) {
  'use strict';

  var GREEK = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ',
    lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', varrho: 'ϱ',
    sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ',
    chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π',
    Sigma: 'Σ', Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω'
  };

  var REL = {
    le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈',
    equiv: '≡', sim: '∼', simeq: '≃', cong: '≅', propto: '∝', ll: '≪', gg: '≫',
    to: '→', rightarrow: '→', Rightarrow: '⇒', leftarrow: '←', Leftarrow: '⇐',
    leftrightarrow: '↔', Leftrightarrow: '⇔', mapsto: '↦', implies: '⇒', iff: '⇔',
    nRightarrow: '⇏', nLeftarrow: '⇍', nleftrightarrow: '⇎',
    Longleftrightarrow: '⟺', Longrightarrow: '⟹', Longleftarrow: '⟸',
    longleftrightarrow: '⟷', longrightarrow: '⟶', longleftarrow: '⟵',
    uparrow: '↑', downarrow: '↓', nearrow: '↗', searrow: '↘',
    perp: '⊥', parallel: '∥', mid: '∣', nmid: '∤',
    subset: '⊂', subseteq: '⊆', supset: '⊃', supseteq: '⊇',
    sqsubseteq: '⊑', prec: '≺', succ: '≻', asymp: '≍', doteq: '≐'
  };

  var BIN = {
    cdot: '·', times: '×', div: '÷', pm: '±', mp: '∓', ast: '∗', star: '⋆',
    circ: '∘', bullet: '∙', oplus: '⊕', ominus: '⊖', otimes: '⊗', odot: '⊙',
    cup: '∪', cap: '∩', setminus: '∖', wedge: '∧', vee: '∨', land: '∧', lor: '∨',
    triangleleft: '◁', triangleright: '▷', amalg: '⨿'
  };

  var ORD = {
    infty: '∞', partial: '∂', nabla: '∇', emptyset: '∅', varnothing: '∅',
    forall: '∀', exists: '∃', nexists: '∄', neg: '¬', lnot: '¬',
    in: '∈', notin: '∉', ni: '∋', angle: '∠', triangle: '△', square: '□',
    therefore: '∴', because: '∵', ell: 'ℓ', hbar: 'ℏ', imath: 'ı', jmath: 'ȷ',
    Re: 'ℜ', Im: 'ℑ', aleph: 'ℵ', wp: '℘', degree: '°', deg: '°',
    ldots: '…', cdots: '⋯', vdots: '⋮', ddots: '⋱', dots: '…', dotsb: '⋯',
    prime: '′', backprime: '‵', langle: '⟨', rangle: '⟩',
    lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', vert: '|', Vert: '‖',
    lvert: '|', rvert: '|', lVert: '‖', rVert: '‖', backslash: '\\',
    colon: ':', surd: '√', top: '⊤', bot: '⊥', models: '⊨', vdash: '⊢',
    checkmark: '✓', maltese: '✠', dag: '†', ddag: '‡', S: '§', P: '¶',
    copyright: '©', pounds: '£', yen: '¥', euro: '€', cent: '¢',
    hslash: 'ℏ', complement: '∁', eth: 'ð', Finv: 'Ⅎ', Game: '⅁'
  };

  var BIG = {
    sum: { g: '∑', limits: 'above' }, prod: { g: '∏', limits: 'above' },
    coprod: { g: '∐', limits: 'above' }, bigcup: { g: '⋃', limits: 'above' },
    bigcap: { g: '⋂', limits: 'above' }, bigvee: { g: '⋁', limits: 'above' },
    bigwedge: { g: '⋀', limits: 'above' }, bigoplus: { g: '⨁', limits: 'above' },
    bigotimes: { g: '⨂', limits: 'above' }, bigodot: { g: '⨀', limits: 'above' },
    biguplus: { g: '⨄', limits: 'above' },
    int: { g: '∫', limits: 'side' }, iint: { g: '∬', limits: 'side' },
    iiint: { g: '∭', limits: 'side' }, oint: { g: '∮', limits: 'side' },
    oiint: { g: '∯', limits: 'side' }, intop: { g: '∫', limits: 'above' }
  };

  var FUNC = {
    sin: 1, cos: 1, tan: 1, cot: 1, sec: 1, csc: 1,
    arcsin: 1, arccos: 1, arctan: 1, arccot: 1, arcsec: 1, arccsc: 1,
    sinh: 1, cosh: 1, tanh: 1, coth: 1, sech: 1, csch: 1,
    ln: 1, log: 1, lg: 1, lb: 1, exp: 1, det: 1, dim: 1, ker: 1, deg: 1,
    gcd: 1, hom: 1, arg: 1, rank: 1, tr: 1, trace: 1, sgn: 1, sign: 1,
    mod: 1, bmod: 1, pmod: 1, Pr: 1, min: 2, max: 2, lim: 2, limsup: 2,
    liminf: 2, sup: 2, inf: 2, injlim: 2, projlim: 2
  };

  var SPACE = {
    ',': '0.1667em', ':': '0.2222em', ';': '0.2778em', ' ': '0.25em',
    quad: '1em', qquad: '2em', '!': '-0.1667em', enspace: '0.5em',
    thinspace: '0.1667em', medspace: '0.2222em', thickspace: '0.2778em',
    nobreakspace: '0.25em', space: '0.25em'
  };

  var ACCENT = {
    hat: '^', widehat: '^', check: 'ˇ', tilde: '~', widetilde: '~',
    acute: '´', grave: '`', dot: '˙', ddot: '¨', breve: '˘', bar: '‾',
    overline: '‾', vec: '→', overrightarrow: '→', overleftarrow: '←',
    mathring: '˚', overbrace: '︷', underbrace: '︸'
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function P(s) { this.s = String(s == null ? '' : s); this.i = 0; }

  P.prototype.rawGroup = function () {
    while (this.s[this.i] === ' ') this.i++;
    if (this.s[this.i] !== '{') {
      if (this.s[this.i] === '\\') {
        var st = this.i; this.i++;
        while (/[a-zA-Z]/.test(this.s[this.i] || '')) this.i++;
        return this.s.slice(st, this.i);
      }
      return this.s[this.i++] || '';
    }
    this.i++;
    var depth = 1, start = this.i;
    while (this.i < this.s.length && depth > 0) {
      var c = this.s[this.i];
      if (c === '\\') { this.i += 2; continue; }
      if (c === '{') depth++;
      else if (c === '}') { depth--; if (!depth) break; }
      this.i++;
    }
    var out = this.s.slice(start, this.i);
    this.i++;
    return out;
  };

  P.prototype.arg = function () {
    while (this.s[this.i] === ' ' || this.s[this.i] === '\n') this.i++;
    if (this.s[this.i] === '{') { this.i++; var b = nodes(this); if (this.s[this.i] === '}') this.i++; return { t: 'grp', body: b }; }
    if (this.s[this.i] === '\\') { var n = command(this); return n || { t: 'ord', v: '' }; }
    if (this.i < this.s.length) return charNode(this.s[this.i++]);
    return { t: 'ord', v: '' };
  };

  function charNode(c) {
    if (/[0-9.]/.test(c)) return { t: 'num', v: c };
    if (/[a-zA-Z]/.test(c)) return { t: 'var', v: c };
    if (c === '+' || c === '−') return { t: 'bin', v: c === '−' ? '−' : '+' };
    if (c === '-') return { t: 'bin', v: '−' };
    if (c === '*') return { t: 'bin', v: '∗' };
    if (c === '=') return { t: 'rel', v: '=' };
    if (c === '<' || c === '>') return { t: 'rel', v: c };
    if (c === '(' || c === '[') return { t: 'open', v: c };
    if (c === ')' || c === ']') return { t: 'close', v: c };
    if (c === '|') return { t: 'ord', v: '|' };
    if (c === ',' || c === ';') return { t: 'punct', v: c };
    if (c === '!') return { t: 'close', v: '!' };
    if (c === '/') return { t: 'bin', v: '∕' };
    if (c === '\'') return { t: 'sup-raw', v: '′' };
    if (c === '%') return { t: 'num', v: '%' };
    return { t: 'ord', v: c };
  }

  function attach(node, kind, arg) {
    if (node.t === 'big' || node.t === 'func') {
      if (node.limits === 'above') {
        if (kind === '^') node.over = arg; else node.under = arg;
        return;
      }
    }
    if (kind === '^') node.sup = arg; else node.sub = arg;
  }

  function starts(p, str) { return p.s.indexOf(str, p.i) === p.i; }

  function nodes(p, stop) {
    var out = [];
    while (p.i < p.s.length) {
      if (stop && stop(p)) break;
      var c = p.s[p.i];
      if (c === '}' || c === '&') break;
      if (starts(p, '\\\\')) break;
      if (c === '\\') { var n = command(p); if (n) out.push(n); continue; }
      if (c === '{') { p.i++; var b = nodes(p); if (p.s[p.i] === '}') p.i++; out.push({ t: 'grp', body: b }); continue; }
      if (c === '^' || c === '_') {
        p.i++;
        var a = p.arg();
        var last = out[out.length - 1];
        if (!last) { last = { t: 'ord', v: '' }; out.push(last); }
        if (last.t === 'sup-raw') { last = { t: 'ord', v: '′' }; out[out.length - 1] = last; }
        attach(last, c, a);
        continue;
      }
      if (c === ' ' || c === '\n' || c === '\t' || c === '\r') { p.i++; continue; }
      if (c === '~') { p.i++; out.push({ t: 'space', w: '0.25em' }); continue; }
      p.i++;
      out.push(charNode(c));
    }
    return out;
  }

  function command(p) {
    p.i++;
    var c = p.s[p.i];
    if (c && !/[a-zA-Z]/.test(c)) {
      p.i++;
      if (c === '\\') return { t: 'rowbreak' };
      if (SPACE[c]) return { t: 'space', w: SPACE[c] };
      if (c === '{' || c === '}' || c === '&' || c === '%' || c === '#' || c === '_' || c === '$') return { t: 'ord', v: c };
      if (ACCENT[c]) return { t: 'accent', g: ACCENT[c], body: p.arg() };
      return { t: 'ord', v: c };
    }
    var st = p.i;
    while (p.i < p.s.length && /[a-zA-Z]/.test(p.s[p.i])) p.i++;
    var name = p.s.slice(st, p.i);
    if (!name) return null;

    if (name === 'frac' || name === 'dfrac' || name === 'tfrac' || name === 'cfrac') {
      var a = p.arg(), b = p.arg();
      return { t: 'frac', num: a, den: b, small: name === 'tfrac' };
    }
    if (name === 'sqrt') {
      var idx = null;
      while (p.s[p.i] === ' ') p.i++;
      if (p.s[p.i] === '[') {
        p.i++;
        var ib = nodes(p, function (q) { return q.s[q.i] === ']'; });
        if (p.s[p.i] === ']') p.i++;
        idx = ib;
      }
      return { t: 'sqrt', idx: idx, body: p.arg() };
    }
    if (name === 'text' || name === 'textrm' || name === 'mbox' || name === 'mathrm' ||
        name === 'operatorname' || name === 'textnormal' || name === 'textsf') {
      return { t: 'text', v: p.rawGroup(), bold: false };
    }
    if (name === 'textbf' || name === 'mathbf' || name === 'bm' || name === 'boldsymbol') {
      var raw = p.rawGroup();
      if (name === 'mathbf' || name === 'bm' || name === 'boldsymbol') return { t: 'bold', body: nodes(new P(raw)) };
      return { t: 'text', v: raw, bold: true };
    }
    if (name === 'mathit' || name === 'mathsf' || name === 'mathtt' || name === 'mathcal' || name === 'mathbb' || name === 'mathfrak') {
      var raw2 = p.rawGroup();
      return { t: 'style', cls: name, body: nodes(new P(raw2)) };
    }
    if (name === 'left') {
      var l = delimChar(p);
      var body = nodes(p, function (q) { return starts(q, '\\right'); });
      var r = '.';
      if (starts(p, '\\right')) { p.i += 6; r = delimChar(p); }
      return { t: 'fence', l: l, r: r, body: body };
    }
    if (name === 'right') { p.i++; return null; }
    if (name === 'begin') {
      var env = p.rawGroup();
      return matrix(p, env);
    }
    if (name === 'end') { p.rawGroup(); return null; }
    if (name === 'limits') { var lv = lastBig; if (lv) lv.limits = 'above'; return null; }
    if (name === 'nolimits') { var ln = lastBig; if (ln) ln.limits = 'side'; return null; }
    if (name === 'displaystyle' || name === 'textstyle' || name === 'scriptstyle') return null;
    if (name === 'big' || name === 'Big' || name === 'bigg' || name === 'Bigg' ||
        name === 'bigl' || name === 'bigr' || name === 'Bigl' || name === 'Bigr' ||
        name === 'biggl' || name === 'biggr' || name === 'Biggl' || name === 'Biggr') return null;
    if (name === 'xrightarrow' || name === 'xleftarrow') {
      var over = null;
      while (p.s[p.i] === ' ') p.i++;
      if (p.s[p.i] === '[') { while (p.i < p.s.length && p.s[p.i] !== ']') p.i++; p.i++; }
      over = p.arg();
      return { t: 'frac', num: over, den: { t: 'rel', v: name === 'xrightarrow' ? '→' : '←' }, stack: true };
    }
    if (name === 'substack') { var sb = nodes(new P(p.rawGroup())); return { t: 'grp', body: sb }; }
    if (name === 'overline' || name === 'bar' || name === 'vec' || name === 'hat' ||
        name === 'widehat' || name === 'tilde' || name === 'widetilde' || name === 'dot' ||
        name === 'ddot' || name === 'check' || name === 'acute' || name === 'grave' ||
        name === 'breve' || name === 'mathring' || name === 'overrightarrow' || name === 'overleftarrow') {
      return { t: 'accent', g: ACCENT[name] || '‾', body: p.arg(), wide: name === 'overline' || name === 'widehat' || name === 'widetilde' || name === 'overrightarrow' || name === 'overleftarrow' };
    }
    if (name === 'underline') return { t: 'accent', g: '_', body: p.arg(), under: true };
    if (name === 'boxed') return { t: 'boxed', body: p.arg() };
    if (name === 'color' || name === 'textcolor') { p.rawGroup(); return { t: 'grp', body: nodes(new P(p.rawGroup())) }; }
    if (name === 'not') { var nx = p.arg(); return { t: 'not', body: nx }; }
    if (name === 'stackrel') { var o = p.arg(), u = p.arg(); return { t: 'frac', num: o, den: u, stack: true }; }
    if (name === 'overset') { var o2 = p.arg(), u2 = p.arg(); return { t: 'frac', num: o2, den: u2, stack: true }; }
    if (name === 'underset') { var o3 = p.arg(), u3 = p.arg(); return { t: 'frac', num: u3, den: o3, stack: true }; }
    if (SPACE[name]) return { t: 'space', w: SPACE[name] };
    if (GREEK[name]) return { t: 'var', v: GREEK[name], italic: /^[a-z]/.test(name) && name !== 'pi' };
    if (BIG[name]) { var bn = { t: 'big', v: BIG[name].g, limits: BIG[name].limits }; lastBig = bn; return bn; }
    if (REL[name]) return { t: 'rel', v: REL[name] };
    if (BIN[name]) return { t: 'bin', v: BIN[name] };
    if (ORD[name]) return { t: 'ord', v: ORD[name] };
    if (FUNC[name]) { var fn = { t: 'func', v: name, limits: FUNC[name] === 2 ? 'above' : 'side' }; lastBig = fn; return fn; }
    if (name === 'mathring') return { t: 'accent', g: '˚', body: p.arg() };
    return { t: 'text', v: name, bold: false };
  }

  var lastBig = null;

  function delimChar(p) {
    while (p.s[p.i] === ' ') p.i++;
    if (p.s[p.i] === '\\') {
      p.i++;
      var st = p.i;
      while (/[a-zA-Z]/.test(p.s[p.i] || '')) p.i++;
      var nm = p.s.slice(st, p.i);
      if (!nm) { var ch = p.s[p.i++]; return ch === '{' ? '{' : ch === '}' ? '}' : ch; }
      if (nm === 'lbrace') return '{';
      if (nm === 'rbrace') return '}';
      if (nm === 'lbrack') return '[';
      if (nm === 'rbrack') return ']';
      if (nm === 'vert' || nm === 'lvert' || nm === 'rvert') return '|';
      if (nm === 'Vert' || nm === 'lVert' || nm === 'rVert') return '‖';
      if (nm === 'langle') return '⟨';
      if (nm === 'rangle') return '⟩';
      if (nm === 'lfloor') return '⌊';
      if (nm === 'rfloor') return '⌋';
      if (nm === 'lceil') return '⌈';
      if (nm === 'rceil') return '⌉';
      if (ORD[nm]) return ORD[nm];
      return '.';
    }
    var c = p.s[p.i++];
    return c || '.';
  }

  function matrix(p, env) {
    var rows = [], row = [];
    var guard = 0;
    while (p.i < p.s.length && guard++ < 4000) {
      var cell = nodes(p, function (q) {
        return q.s[q.i] === '&' || starts(q, '\\\\') || starts(q, '\\end');
      });
      row.push(cell);
      if (p.s[p.i] === '&') { p.i++; continue; }
      if (starts(p, '\\\\')) {
        p.i += 2;
        while (p.s[p.i] === ' ') p.i++;
        if (p.s[p.i] === '[') { while (p.i < p.s.length && p.s[p.i] !== ']') p.i++; p.i++; }
        rows.push(row); row = [];
        continue;
      }
      if (starts(p, '\\end')) { p.i += 4; p.rawGroup(); rows.push(row); break; }
      if (p.s[p.i] === '}') { p.i++; rows.push(row); break; }
      if (p.i >= p.s.length) { rows.push(row); break; }
      p.i++;
    }
    while (rows.length && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0].length === 0) rows.pop();
    return { t: 'matrix', env: env, rows: rows };
  }

  /* ---------- 渲染 ---------- */

  function fenceHTML(ch, side) {
    if (!ch || ch === '.') return '';
    if (ch === '(' || ch === ')') return '<i class="mx-fence mx-paren mx-' + side + '"></i>';
    if (ch === '[' || ch === ']') return '<i class="mx-fence mx-brack mx-' + side + '"></i>';
    if (ch === '{' || ch === '}') return '<i class="mx-fence mx-brace mx-' + side + '"></i>';
    if (ch === '|') return '<i class="mx-fence mx-bar"></i>';
    if (ch === '‖') return '<i class="mx-fence mx-bar mx-double"></i>';
    if (ch === '⟨' || ch === '⟩') return '<i class="mx-fence mx-ang mx-' + side + '"></i>';
    return '<span class="mx-ord">' + esc(ch) + '</span>';
  }

  function scriptsHTML(n) {
    var sup = n.sup ? render(n.sup) : '';
    var sub = n.sub ? render(n.sub) : '';
    if (n.t === 'sup-raw') return '<span class="mx-prime">′</span>';
    if (sup && sub) return '<span class="mx-ss"><span class="mx-ss-up">' + sup + '</span><span class="mx-ss-dn">' + sub + '</span></span>';
    if (sup) return '<span class="mx-up">' + sup + '</span>';
    if (sub) return '<span class="mx-dn">' + sub + '</span>';
    return '';
  }

  function renderNodes(list) {
    var out = '';
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      var prev = null;
      for (var j = i - 1; j >= 0; j--) { if (list[j].t !== 'space') { prev = list[j]; break; } }
      out += renderNode(n, prev);
    }
    return out;
  }

  function render(n) {
    if (!n) return '';
    if (Array.isArray(n)) return renderNodes(n);
    return renderNode(n, null);
  }

  function renderNode(n, prev) {
    var inner = '', sc = scriptsHTML(n);
    switch (n.t) {
      case 'num': inner = '<span class="mx-num">' + esc(n.v) + '</span>'; break;
      case 'var': inner = '<span class="mx-var' + (n.italic === false ? ' mx-upright' : '') + '">' + esc(n.v) + '</span>'; break;
      case 'ord': inner = '<span class="mx-ord">' + esc(n.v) + '</span>'; break;
      case 'punct': inner = '<span class="mx-punct">' + esc(n.v) + '</span>'; break;
      case 'open': inner = '<span class="mx-open">' + esc(n.v) + '</span>'; break;
      case 'close': inner = '<span class="mx-close">' + esc(n.v) + '</span>'; break;
      case 'sup-raw': inner = '<span class="mx-prime">′</span>'; break;
      case 'bin': {
        var unary = !prev || prev.t === 'bin' || prev.t === 'rel' || prev.t === 'open' || prev.t === 'punct' || prev.t === 'big' || (prev.t === 'func');
        inner = '<span class="' + (unary ? 'mx-ord mx-unary' : 'mx-bin') + '">' + esc(n.v) + '</span>';
        break;
      }
      case 'rel': inner = '<span class="mx-rel">' + esc(n.v) + '</span>'; break;
      case 'space': return '<span class="mx-sp" style="width:' + n.w + '"></span>';
      case 'rowbreak': return '<span class="mx-br"></span>';
      case 'grp': inner = '<span class="mx-grp">' + renderNodes(n.body) + '</span>'; break;
      case 'text': inner = '<span class="mx-text' + (n.bold ? ' mx-b' : '') + '">' + esc(n.v) + '</span>'; break;
      case 'bold': inner = '<span class="mx-b">' + renderNodes(n.body) + '</span>'; break;
      case 'style': inner = '<span class="mx-' + n.cls + '">' + renderNodes(n.body) + '</span>'; break;
      case 'boxed': inner = '<span class="mx-boxed">' + render(n.body) + '</span>'; break;
      case 'not': inner = '<span class="mx-not">' + render(n.body) + '<i class="mx-slash"></i></span>'; break;
      case 'frac': {
        if (n.stack) {
          inner = '<span class="mx-stack"><span class="mx-stack-up">' + render(n.num) + '</span><span class="mx-stack-dn">' + render(n.den) + '</span></span>';
        } else {
          inner = '<span class="mx-frac' + (n.small ? ' mx-tfrac' : '') + '"><span class="mx-fnum">' + render(n.num) + '</span><span class="mx-fden">' + render(n.den) + '</span></span>';
        }
        break;
      }
      case 'sqrt': {
        var idx = n.idx ? '<span class="mx-rootidx">' + renderNodes(n.idx) + '</span>' : '';
        inner = '<span class="mx-sqrt">' + idx +
          '<svg class="mx-rad" viewBox="0 0 12 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
          '<path d="M0.7 13.6 L3.5 13.6 L6.3 22.4 L11.3 1.1" /></svg>' +
          '<span class="mx-rad-body">' + render(n.body) + '</span></span>';
        break;
      }
      case 'big': {
        if (n.limits === 'above' && (n.over || n.under)) {
          inner = '<span class="mx-bigop">' +
            '<span class="mx-big-up">' + (n.over ? render(n.over) : '') + '</span>' +
            '<span class="mx-big-g">' + esc(n.v) + '</span>' +
            '<span class="mx-big-dn">' + (n.under ? render(n.under) : '') + '</span></span>';
          sc = '';
        } else {
          inner = '<span class="mx-intg">' + esc(n.v) + '</span>';
        }
        break;
      }
      case 'func': {
        if (n.limits === 'above' && (n.over || n.under)) {
          inner = '<span class="mx-bigop mx-fnlim">' +
            '<span class="mx-big-up">' + (n.over ? render(n.over) : '') + '</span>' +
            '<span class="mx-fn">' + esc(n.v) + '</span>' +
            '<span class="mx-big-dn">' + (n.under ? render(n.under) : '') + '</span></span>';
          sc = '';
        } else {
          inner = '<span class="mx-fn">' + esc(n.v) + '</span>';
        }
        break;
      }
      case 'fence': {
        inner = '<span class="mx-fences">' + fenceHTML(n.l, 'l') +
          '<span class="mx-fbody">' + renderNodes(n.body) + '</span>' +
          fenceHTML(n.r, 'r') + '</span>';
        break;
      }
      case 'accent': {
        var b = render(n.body);
        if (n.under) inner = '<span class="mx-acc mx-acc-under"><span class="mx-acc-b">' + b + '</span><i class="mx-acc-g">' + esc(n.g) + '</i></span>';
        else if (n.wide) inner = '<span class="mx-acc mx-acc-wide"><i class="mx-acc-g">' + esc(n.g === '‾' ? '' : n.g) + '</i><span class="mx-acc-b' + (n.g === '‾' ? ' mx-overline' : '') + '">' + b + '</span></span>';
        else inner = '<span class="mx-acc"><i class="mx-acc-g">' + esc(n.g) + '</i><span class="mx-acc-b">' + b + '</span></span>';
        break;
      }
      case 'matrix': {
        var env = n.env || 'matrix';
        var cols = 0, i, j;
        for (i = 0; i < n.rows.length; i++) cols = Math.max(cols, n.rows[i].length);
        var isCases = env === 'cases' || env === 'dcases';
        var l = env === 'pmatrix' ? '(' : env === 'bmatrix' ? '[' : env === 'Bmatrix' ? '{' :
                env === 'vmatrix' ? '|' : env === 'Vmatrix' ? '‖' : isCases ? '{' : '';
        var r = env === 'pmatrix' ? ')' : env === 'bmatrix' ? ']' : env === 'Bmatrix' ? '}' :
                env === 'vmatrix' ? '|' : env === 'Vmatrix' ? '‖' : '';
        var cells = '';
        for (i = 0; i < n.rows.length; i++) {
          for (j = 0; j < cols; j++) {
            cells += '<span class="mx-cell">' + (n.rows[i][j] ? renderNodes(n.rows[i][j]) : '') + '</span>';
          }
        }
        inner = '<span class="mx-matrix' + (isCases ? ' mx-cases' : '') + '">' + fenceHTML(l, 'l') +
          '<span class="mx-mgrid" style="grid-template-columns:repeat(' + Math.max(cols, 1) + ',auto)">' +
          cells + '</span>' + fenceHTML(r, 'r') + '</span>';
        break;
      }
      default: inner = '<span class="mx-ord">' + esc(n.v || '') + '</span>';
    }
    return inner + sc;
  }

  function toPlain(tex) {
    return String(tex || '')
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/[{}\\]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function renderTex(tex, display) {
    lastBig = null;
    var p = new P(tex);
    var list = nodes(p);
    var html = renderNodes(list);
    return '<span class="mx' + (display ? ' mx-display' : '') + '" role="math" aria-label="' +
      esc(toPlain(tex)) + '">' + html + '</span>';
  }

  global.MathTex = {
    render: renderTex,
    inline: function (tex) { return renderTex(tex, false); },
    display: function (tex) { return renderTex(tex, true); },
    plain: toPlain,
    /* 纯文本转义（不含任何标签与公式） */
    text: function (src) { return esc(String(src == null ? '' : src)); },
    /* 把 $...$ / $$...$$ 渲染成公式，保留 authored HTML 标签，其余文本转义 */
    rich: function (src) {
      var s = String(src == null ? '' : src);
      var tagRe = /<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s[^<>]*)?\/?>/;
      var out = '', i = 0;
      while (i < s.length) {
        var m = s.indexOf('$', i);
        var t = -1, tl = 0;
        var mm = s.slice(i).match(tagRe);
        if (mm) { t = i + mm.index; tl = mm[0].length; }
        if (m < 0 && t < 0) { out += esc(s.slice(i)); break; }
        if (t >= 0 && (m < 0 || t < m)) {
          out += esc(s.slice(i, t)) + s.substr(t, tl);
          i = t + tl;
          continue;
        }
        out += esc(s.slice(i, m));
        if (s.substr(m, 2) === '$$') {
          var e = s.indexOf('$$', m + 2);
          if (e < 0) { out += esc(s.slice(m)); break; }
          out += renderTex(s.slice(m + 2, e), true);
          i = e + 2;
        } else {
          var e2 = s.indexOf('$', m + 1);
          if (e2 < 0) { out += esc(s.slice(m)); break; }
          out += renderTex(s.slice(m + 1, e2), false);
          i = e2 + 1;
        }
      }
      return out;
    },
    /* 去掉 HTML 标签与公式标记，得到可搜索的纯文本 */
    strip: function (src) {
      return String(src == null ? '' : src)
        .replace(/\$\$?/g, ' ')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\\[a-zA-Z]+/g, ' ')
        .replace(/[{}\\]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
  };
})(typeof window !== 'undefined' ? window : this);
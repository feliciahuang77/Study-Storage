/* 📝 Notes (注释框) + 🤖 Ask AI — shared by the whole Study-Storage site (from the Algebra pages' version).
   Select any text (formulas too) -> toolbar: 📝 注释 / ChatGPT / Claude / 复制.
   Use:  <link rel="stylesheet" href="assets/notes.css">
         <script src="assets/notes.js" defer data-key="ics-ex-notes" data-katex="ICS/assets/" data-course="…"></script>
     data-key     localStorage key of this page's notes (default "ss-notes"); notes are never moved or deleted by the site
     data-katex   folder with katex.min.js / katex.css (default: this script's folder)
     data-course  one sentence about the course, put in front of "ask AI" prompts
     data-root    selector of the content to annotate (default "main")
     data-math    "off" = this subject needs no formulas: no KaTeX, no symbol bar, $ stays a plain dollar sign (default on).
                  The ∑ button in the 📝 panel overrides it per subject (localStorage "ss-math:" + data-key); notes are never changed.
   A page that swaps its content (tabs) sets window.SSNotesPage = function(){ return "file.html#tab" } and calls SSNotes.paint() after each swap.
   Site switch: the home page's "📝 注释框" sets localStorage "ss-notes-ui" = "off" → html.notes-off hides the toolbar,
   highlights, badges and the 📝 button. Turning it back on shows everything again; saved notes are untouched. */
(function(){
  if (window.__ssNotes) return; window.__ssNotes = true;
  var ME = document.currentScript || document.querySelector('script[src*="notes.js"]');
  var CFG = (ME && ME.dataset) || {};
  var KEY = CFG.key || 'ss-notes', UIKEY = 'ss-notes-ui', MATHKEY = 'ss-math:' + KEY;
  function mathOn(){ try { var v = localStorage.getItem(MATHKEY); if (v === 'on' || v === 'off') return v === 'on'; } catch(e){} return CFG.math !== 'off'; }
  var main = document.querySelector(CFG.root || 'main');
  if (!main) return;
  var FILE = (location.pathname.split('/').pop() || 'index.html');
  var page = FILE;
  function pageId(){ return (window.SSNotesPage && window.SSNotesPage()) || FILE; }
  function uiOff(){ try { return localStorage.getItem(UIKEY) === 'off'; } catch(e){ return false; } }
  function applyUI(){ document.documentElement.classList.toggle('notes-off', uiOff()); if (uiOff()) { bar.hidden = true; panel.hidden = true; } }
  function load(){ try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch(e){ return []; } }
  function save(a){ try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch(e){ alertBox('保存失败：浏览器不允许本地存储（可能是无痕模式）。'); return false; } }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // ---------- LaTeX in notes: $...$ inline, $$...$$ display (KaTeX, loaded on first use) ----------
  var katexP = null;
  function needKatex(){
    if (window.katex) return Promise.resolve(window.katex);
    if (katexP) return katexP;
    var base = CFG.katex || (ME ? ME.getAttribute('src').replace(/notes\.js.*$/, '') : 'assets/');
    if (!document.querySelector('link[href*="katex"]')) { var kl = document.createElement('link'); kl.rel = 'stylesheet'; kl.href = base + 'katex.css'; document.head.appendChild(kl); }
    katexP = new Promise(function(res, rej){
      var sc = document.createElement('script'); sc.src = base + 'katex.min.js?v=0.16.11';
      sc.onload = function(){ res(window.katex); }; sc.onerror = function(){ katexP = null; rej(); };
      document.head.appendChild(sc);
    });
    return katexP;
  }
  function hasMath(t){ if (!mathOn()) return false; return /\$[^$]/.test(t || '') || /\\\(|\\\[/.test(t || ''); }
  // text -> HTML with formulas typeset; plain text is escaped, newlines kept
  function mathHTML(t){
    t = t || '';
    if (!mathOn()) return esc(t).replace(/\n/g, '<br>');
    var out = '', re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$((?:\\\$|[^$\n])+?)\$|\\\(([\s\S]+?)\\\)/g, last = 0, m;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index)).replace(/\n/g, '<br>');
      var tex = m[1] || m[2] || m[3] || m[4], disp = !!(m[1] || m[2]);
      if (window.katex) {
        try { out += window.katex.renderToString(tex, { displayMode: disp, throwOnError: true, strict: 'ignore' }); }
        catch (e) { out += '<span class="nerr" title="' + esc(String(e.message || e).replace(/^KaTeX parse error:\s*/, '')) + '">' + esc(m[0]) + '</span>'; }
      } else out += esc(m[0]);
      last = re.lastIndex;
    }
    return out + esc(t.slice(last)).replace(/\n/g, '<br>');
  }
  // fill an element with rendered note text (renders plain first, then typesets once KaTeX is there)
  function renderInto(node, t){
    node.innerHTML = mathHTML(t);
    if (hasMath(t) && !window.katex) needKatex().then(function(){ node.innerHTML = mathHTML(t); }).catch(function(){});
  }

  // ---------- text helpers ----------
  // readable text of a fragment: KaTeX -> $TeX$, drop hidden duplicates and our own UI
  function readable(node){
    var c = node.cloneNode(true);
    if (c.querySelectorAll) {
      c.querySelectorAll('.katex').forEach(function(k){
        var a = k.querySelector('annotation[encoding="application/x-tex"]');
        k.replaceWith(document.createTextNode(a ? ' $' + a.textContent.trim() + '$ ' : k.textContent));
      });
      c.querySelectorAll('.katex-html,.tts,.ttsbar,.nbadge,.anote-ui').forEach(function(x){ x.remove(); });
    }
    return (c.textContent || '').replace(/[ \t ]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
  }
  function rangeReadable(r){
    var f = r.cloneContents(), d = document.createElement('div'); d.appendChild(f);
    // a selection that starts inside a formula has lost the .katex wrapper: use the annotation if we can find it
    var k = (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement).closest('.katex');
    if (k && k === (r.endContainer.nodeType === 1 ? r.endContainer : r.endContainer.parentElement).closest('.katex')) {
      var a = k.querySelector('annotation[encoding="application/x-tex"]'); if (a) return '$' + a.textContent.trim() + '$';
    }
    return readable(d);
  }
  // where are we: box title, else section heading, plus unit title
  function context(node){
    var e = node.nodeType === 1 ? node : node.parentElement;
    var box = e && e.closest('[id^="b-"]');
    var sec = null, h;
    if (box) { h = box.querySelector('.bh'); sec = { id: box.id, title: h ? readable(h) : '' }; }
    if (!sec) {
      var hs = main.querySelectorAll('h2[id],section[id] > h2, [id^="s-"]'), last = null;
      hs.forEach(function(x){ if (x.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) last = x; });
      if (last) { var t = last.id ? last : last.closest('[id]'); sec = { id: t ? t.id : '', title: readable(last.querySelector ? (last.querySelector('h2') || last) : last).split('\n')[0] }; }
    }
    var unit = document.title.replace(/^\W+\s*/, '');
    return { id: sec ? sec.id : '', title: sec ? sec.title.split('\n')[0].slice(0, 120) : '', unit: unit };
  }
  // anchor element for storing a note: nearest box/section with id, else main
  function anchorOf(node){
    var e = node.nodeType === 1 ? node : node.parentElement;
    return (e && e.closest('[id^="b-"],[id^="s-"],[id^="g-"],section[id],div[id].gterm')) || main;
  }
  // plain text nodes of an element in document order (skip KaTeX MathML copy and our UI)
  function textNodes(root){
    var out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function(n){
      var p = n.parentElement; if (!p) return NodeFilter.FILTER_REJECT;
      if (p.closest('.katex-mathml,.anote-ui,.nbadge,script,style,.tts,.ttsbar')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT; } });
    var n; while ((n = w.nextNode())) out.push(n);
    return out;
  }
  function flatText(nodes){ var s = '', map = []; nodes.forEach(function(n){ map.push(s.length); s += n.nodeValue; }); return { s: s, map: map }; }
  function offsetOf(nodes, flat, node, off){
    var i = nodes.indexOf(node);
    if (i < 0) { // container node: find first text node inside / after
      var probe = document.createRange(); probe.setStart(node, off);
      for (var j = 0; j < nodes.length; j++) { var r2 = document.createRange(); r2.selectNodeContents(nodes[j]); if (probe.compareBoundaryPoints(Range.START_TO_START, r2) <= 0) return flat.map[j]; }
      return flat.s.length;
    }
    return flat.map[i] + off;
  }
  function norm(s){ return s.replace(/\s+/g, ' '); }

  // ---------- highlighting ----------
  function wrap(root, start, end, note){
    var nodes = textNodes(root), flat = flatText(nodes), marks = [];
    nodes.forEach(function(n, i){
      var a = flat.map[i], b = a + n.nodeValue.length;
      var s = Math.max(start, a), e = Math.min(end, b);
      if (s >= e || !n.nodeValue.slice(s - a, e - a).trim()) return;
      var r = document.createRange(); r.setStart(n, s - a); r.setEnd(n, e - a);
      var m = el('mark', 'anote'); m.dataset.nid = note.id; m.title = note.note || '';
      try { r.surroundContents(m); marks.push(m); } catch(err){}
    });
    if (marks.length) {
      var last = marks[marks.length - 1];
      var b = el('button', 'nbadge', '📝'); b.type = 'button'; b.dataset.nid = note.id; b.title = note.note || '注释';
      b.setAttribute('aria-label', '查看注释');
      last.after(b);
      marks.forEach(function(m){ m.addEventListener('click', function(e){ if (!window.getSelection().isCollapsed) return; e.preventDefault(); openNote(note.id); }); });
      b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); openNote(note.id); });
    }
    return marks.length > 0;
  }
  function locate(note){
    var root = (note.anchor && document.getElementById(note.anchor)) || main;
    var nodes = textNodes(root), flat = flatText(nodes);
    var hay = flat.s, q = note.quote;
    var cands = [], i = -1;
    while ((i = hay.indexOf(q, i + 1)) >= 0) cands.push(i);
    if (!cands.length) return null;
    // choose the candidate whose surroundings match best
    var best = cands[0], bestScore = -1;
    cands.forEach(function(c){
      var sc = 0, pre = hay.slice(Math.max(0, c - 40), c), suf = hay.slice(c + q.length, c + q.length + 40);
      if (note.pre && pre.endsWith(note.pre.slice(-20))) sc += 2;
      if (note.suf && suf.startsWith(note.suf.slice(0, 20))) sc += 2;
      if (Math.abs(c - (note.at || 0)) < 5) sc += 1;
      if (sc > bestScore) { bestScore = sc; best = c; }
    });
    return { root: root, start: best, end: best + q.length };
  }
  function clearMarks(){
    document.querySelectorAll('.nbadge').forEach(function(b){ b.remove(); });
    document.querySelectorAll('mark.anote').forEach(function(m){ var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); });
  }
  function paint(){
    clearMarks();
    load().filter(function(n){ return n.page === pageId(); }).forEach(function(n){ var L = locate(n); if (L) wrap(L.root, L.start, L.end, n); n._lost = !L; });
    updateCount();
  }

  // ---------- AI links ----------
  function prompt(text, ctx, mine){
    var where = [ctx.unit, ctx.title].filter(Boolean).join(' · ');
    return (CFG.course || '我在学一门英文授课的大学课程。') +
      (where ? '\n下面这段来自我的学习笔记「' + where + '」：' : '\n下面是我笔记里的一段：') +
      '\n\n"""\n' + text.slice(0, 1800) + '\n"""\n\n' +
      (mine ? '我的问题 / 注释：' + mine + '\n\n' : '') +
      '请用中英双语解释：它是什么意思、为什么重要、给一个具体的小例子，并说明它在课程主线里起什么作用。公式请用 LaTeX。';
  }
  function aiUrl(which, text){
    var q = encodeURIComponent(text);
    return which === 'claude' ? 'https://claude.ai/new?q=' + q : 'https://chatgpt.com/?q=' + q;
  }
  function openAI(which, text, ctx, mine){
    // a real link click: works with iOS popup blocking and in sandboxed viewers where window.open fails
    var a = document.createElement('a'); a.href = aiUrl(which, prompt(text, ctx, mine)); a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); }, 0);
  }

  // ---------- selection toolbar ----------
  var bar = el('div', 'anote-ui nbar', '');
  bar.setAttribute('role', 'toolbar');
  bar.innerHTML = '<button type="button" data-a="note">📝 注释</button><button type="button" data-a="chatgpt">ChatGPT</button><button type="button" data-a="claude">Claude</button><button type="button" data-a="copy">复制</button>';
  bar.hidden = true; document.body.appendChild(bar);
  var cur = null; // {range, text, ctx}
  function selInfo(){
    var s = window.getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return null;
    var r = s.getRangeAt(0);
    if (!main.contains(r.commonAncestorContainer)) return null;
    if ((r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).closest('.anote-ui,input,textarea')) return null;
    var text = rangeReadable(r); if (!text || text.length < 1) return null;
    return { range: r.cloneRange(), text: text, ctx: context(r.startContainer) };
  }
  var showTimer = null;
  function placeBar(){
    clearTimeout(showTimer);
    showTimer = setTimeout(function(){
      cur = uiOff() ? null : selInfo();
      if (!cur) { bar.hidden = true; return; }
      var vw = document.documentElement.clientWidth, vh = window.innerHeight;
      var rects = Array.prototype.filter.call(cur.range.getClientRects(), function(r){ return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh; });
      var rc = rects.length ? rects[rects.length - 1] : cur.range.getBoundingClientRect();
      bar.hidden = false;
      var bw = bar.offsetWidth, bh = bar.offsetHeight;
      // below the selection (iOS shows its own menu above it), always kept on screen
      var top = rc.bottom + 10; if (top + bh > vh - 8) top = rc.top - bh - 10;
      top = Math.min(Math.max(top, 60), vh - bh - 8);
      var left = Math.min(Math.max(8, rc.left + rc.width / 2 - bw / 2), vw - bw - 8);
      bar.style.top = top + 'px'; bar.style.left = left + 'px';
    }, 180);
  }
  document.addEventListener('selectionchange', placeBar);
  window.addEventListener('scroll', function(){ if (!bar.hidden) placeBar(); }, { passive: true });
  bar.addEventListener('mousedown', function(e){ e.preventDefault(); }); // keep the selection on desktop
  bar.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b || !cur) return;
    var a = b.dataset.a, info = cur;
    if (a === 'chatgpt' || a === 'claude') openAI(a, info.text, info.ctx);
    else if (a === 'copy') { copy(info.text); flash(b, '已复制'); return; }
    else if (a === 'note') { bar.hidden = true; newNote(info); }
  });
  function copy(t){ if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function(){}); }
  function flash(b, t){ var o = b.textContent; b.textContent = t; setTimeout(function(){ b.textContent = o; }, 900); }

  // ---------- note editor ----------
  var modal = el('div', 'anote-ui nmodal', '');
  modal.hidden = true; document.body.appendChild(modal);
  function closeModal(){ modal.hidden = true; modal.innerHTML = ''; document.body.classList.remove('nmodal-open'); }
  modal.addEventListener('click', function(e){ if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  // [label, TeX]; ¦ marks where the cursor goes
  var SYMS = [
    ['$', ''], ['x²', '^{¦}'], ['xᵢ', '_{¦}'], ['a/b', '\\frac{¦}{}'], ['√', '\\sqrt{¦}'],
    ['∈', '\\in '], ['∉', '\\notin '], ['⊆', '\\subseteq '], ['⊊', '\\subsetneq '], ['⟨⟩', '\\langle ¦ \\rangle'],
    ['⇒', '\\Rightarrow '], ['⇔', '\\Leftrightarrow '], ['≠', '\\neq '], ['≤', '\\leq '], ['∣', '\\mid '],
    ['·', '\\cdot '], ['…', '\\dots '], ['∩', '\\cap '], ['∪', '\\cup '], ['∅', '\\emptyset '],
    ['⊕', '\\oplus '], ['‖', '\\parallel '], ['mod', '\\bmod '], ['≡', '\\equiv '], ['→', '\\to '],
    ['ℤₙ', '\\mathbb{Z}_{¦}'], ['{0,1}ⁿ', '\\{0,1\\}^{¦}'], ['⌈⌉', '\\lceil ¦ \\rceil'], ['≈', '\\approx '], ['α', '\\alpha ']
  ];
  function editor(opts){
    // opts: {title, quote, ctx, text, onSave, onDelete, onAsk}
    modal.innerHTML = '<div class="anbox" role="dialog" aria-modal="true" aria-label="注释">' +
      '<div class="nhead"><b>' + esc(opts.title) + '</b><button type="button" class="nx" aria-label="关闭">✕</button></div>' +
      (opts.ctx && (opts.ctx.title || opts.ctx.unit) ? '<div class="nwhere">' + esc([opts.ctx.unit, opts.ctx.title].filter(Boolean).join(' · ')) + '</div>' : '') +
      '<blockquote class="nquote">' + esc(opts.quote.length > 400 ? opts.quote.slice(0, 400) + '…' : opts.quote) + '</blockquote>' +
      (mathOn() ? '<div class="nsym" aria-label="插入符号">' + SYMS.map(function(x, i){ return '<button type="button" data-i="' + i + '" title="' + esc(x[1].replace('¦', '') || '$…$') + '">' + x[0] + '</button>'; }).join('') + '</div>' : '') +
      '<textarea rows="4" placeholder="写下你的理解、疑问或提醒…' + (mathOn() ? '  公式用 $...$，例如 $2^{128}$' : '') + '"></textarea>' +
      '<div class="nprev" aria-live="polite"></div>' +
      '<div class="nbtns"><button type="button" class="pri" data-a="save">保存</button>' +
      '<button type="button" data-a="chatgpt">问 ChatGPT</button><button type="button" data-a="claude">问 Claude</button>' +
      (opts.onDelete ? '<button type="button" class="del" data-a="del">删除</button>' : '') + '</div>' +
      '<div class="nhint">问 AI 时会把这段内容、所在章节和你写的注释一起带过去。</div></div>';
    var ta = modal.querySelector('textarea'); ta.value = opts.text || '';
    var prev = modal.querySelector('.nprev');
    function upd(){ var v = ta.value; prev.hidden = !hasMath(v); if (!prev.hidden) renderInto(prev, v); }
    ta.addEventListener('input', upd); upd();
    if (mathOn()) needKatex().then(upd).catch(function(){});
    var symBar = modal.querySelector('.nsym') || document.createElement('div');
    symBar.addEventListener('mousedown', function(e){ e.preventDefault(); });
    symBar.onclick = function(e){
      var b = e.target.closest('button'); if (!b) return;
      var sn = SYMS[+b.dataset.i][1], st = ta.selectionStart, en = ta.selectionEnd, v = ta.value;
      // inside $...$ already? then insert bare TeX, otherwise wrap it in $...$
      var inMath = (v.slice(0, st).replace(/\\\$/g, '').split('$').length - 1) % 2 === 1;
      var ins, caret;
      if (!sn) { ins = inMath ? '$' : '$$'; caret = 1; }
      else {
        ins = inMath ? sn : '$' + sn + '$';
        var k = ins.indexOf('¦'); ins = ins.replace('¦', ''); caret = k >= 0 ? k : ins.length;
      }
      ta.value = v.slice(0, st) + ins + v.slice(en);
      ta.focus(); ta.setSelectionRange(st + caret, st + caret); upd();
    };
    modal.hidden = false; document.body.classList.add('nmodal-open');
    setTimeout(function(){ ta.focus(); }, 50);
    modal.querySelector('.nx').onclick = closeModal;
    modal.querySelector('.nbtns').onclick = function(e){
      var b = e.target.closest('button'); if (!b) return;
      var a = b.dataset.a;
      if (a === 'save') { opts.onSave(ta.value.trim()); closeModal(); }
      else if (a === 'del') { opts.onDelete(); closeModal(); }
      else { openAI(a, opts.quote, opts.ctx || {}, ta.value.trim()); }
    };
  }
  function newNote(info){
    var anchor = anchorOf(info.range.startContainer);
    var nodes = textNodes(anchor), flat = flatText(nodes);
    var s = offsetOf(nodes, flat, info.range.startContainer, info.range.startOffset);
    var e = offsetOf(nodes, flat, info.range.endContainer, info.range.endOffset);
    var quote = flat.s.slice(s, e);
    if (!quote.trim()) return;
    var note = { id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), page: pageId(), anchor: anchor.id || '',
      quote: quote, pre: flat.s.slice(Math.max(0, s - 30), s), suf: flat.s.slice(e, e + 30), at: s,
      text: info.text, ctx: info.ctx, note: '', time: Date.now() };
    editor({ title: '📝 新注释', quote: info.text, ctx: info.ctx, text: '', onSave: function(t){
      note.note = t; var all = load(); all.push(note); if (save(all)) { window.getSelection().removeAllRanges(); paint(); }
    } });
  }
  function openNote(id){
    var all = load(), n = all.find(function(x){ return x.id === id; }); if (!n) return;
    editor({ title: '📝 注释', quote: n.text || n.quote, ctx: n.ctx, text: n.note, onSave: function(t){
      var a = load(), x = a.find(function(y){ return y.id === id; }); if (x) { x.note = t; x.edited = Date.now(); save(a); paint(); }
    }, onDelete: function(){ save(load().filter(function(y){ return y.id !== id; })); paint(); } });
  }
  function alertBox(msg){ var t = el('div', 'anote-ui ntoast', esc(msg)); document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 3500); }

  // ---------- "my notes" panel ----------
  var topin = document.querySelector('header.top .topin, header.top .bar');
  var nbtn = el('button', 'btn anote-ui', '📝<span class="ncount"></span>'); nbtn.type = 'button'; nbtn.id = 'notesBtn'; nbtn.setAttribute('aria-label', '我的注释 My notes');
  var theme = document.getElementById('themeBtn');
  if (topin) { var seg = topin.querySelector('.seg'); if (theme) topin.insertBefore(nbtn, theme); else if (seg) topin.insertBefore(nbtn, seg); else topin.appendChild(nbtn); }
  else { nbtn.classList.add('nfloat'); document.body.appendChild(nbtn); }
  function updateCount(){ var n = load().length; var c = nbtn.querySelector('.ncount'); if (c) c.textContent = n ? ' ' + n : ''; }
  var panel = el('div', 'anote-ui npanel', ''); panel.hidden = true; document.body.appendChild(panel);
  function renderPanel(){
    var all = load().slice().sort(function(a, b){ return (a.page > b.page) - (a.page < b.page) || a.time - b.time; });
    var h = '<div class="nhead"><b>📝 我的注释 My notes</b><button type="button" class="nx" aria-label="关闭">✕</button></div>' +
      '<div class="ntools"><button type="button" data-a="math" title="这门课的注释里要不要渲染 LaTeX 公式（只影响显示，不改注释）">∑ 数学公式：' + (mathOn() ? '开' : '关') + '</button><button type="button" data-a="export">导出 Export</button><label class="nimp">导入 Import<input type="file" accept="application/json,.json" hidden></label></div>' +
      '<div class="nhint">选中笔记里的任意文字即可加注释或问 AI。注释只保存在这台设备的这个浏览器里；换设备请用导出 / 导入。</div>';
    if (!all.length) h += '<p class="nempty">还没有注释。</p>';
    var lastPage = null;
    all.forEach(function(n){
      if (n.page !== lastPage) { h += '<h4>' + esc((n.ctx && n.ctx.unit) || n.page) + '</h4>'; lastPage = n.page; }
      h += '<a class="nitem" data-nid="' + esc(n.id) + '" href="' + esc(n.page.indexOf('#') < 0 ? n.page + '#note-' + n.id : n.page) + '"><span class="nq">' + esc((n.text || n.quote).slice(0, 120)) + '</span>' +
        (n.note ? '<span class="nn">' + mathHTML(n.note) + '</span>' : '') +
        '<small>' + esc((n.ctx && n.ctx.title) || '') + (n.page === pageId() && n._lost ? ' · ⚠️ 原文已改动，找不到位置' : '') + '</small></a>';
    });
    panel.innerHTML = '<div class="anbox">' + h + '</div>';
    if (!window.katex && all.some(function(n){ return hasMath(n.note); })) needKatex().then(function(){ if (!panel.hidden) renderPanel(); }).catch(function(){});
    panel.querySelector('.nx').onclick = function(){ panel.hidden = true; };
    panel.querySelector('[data-a="export"]').onclick = exportNotes;
    panel.querySelector('[data-a="math"]').onclick = function(){ try { localStorage.setItem(MATHKEY, mathOn() ? 'off' : 'on'); } catch(e){} paint(); renderPanel(); };
    panel.querySelector('input[type=file]').onchange = function(e){ importNotes(e.target.files[0]); };
    panel.querySelectorAll('.nitem').forEach(function(a){ a.addEventListener('click', function(){ panel.hidden = true; try { sessionStorage.setItem('ss-notes-jump', a.dataset.nid); } catch(e){} setTimeout(jump, 60); }); });
  }
  nbtn.onclick = function(){ if (panel.hidden) { var all = load(); all.forEach(function(n){ if (n.page === pageId()) { var L = locate(n); n._lost = !L; } }); renderPanel(); panel.hidden = false; } else panel.hidden = true; };
  panel.addEventListener('click', function(e){ if (e.target === panel) panel.hidden = true; });
  function exportNotes(){
    var data = JSON.stringify({ app: KEY, v: 1, exported: new Date().toISOString(), notes: load() }, null, 1);
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    a.download = KEY + '-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function importNotes(file){
    if (!file) return;
    var fr = new FileReader();
    fr.onload = function(){
      try {
        var d = JSON.parse(fr.result), list = Array.isArray(d) ? d : d.notes;
        if (!Array.isArray(list)) throw 0;
        var all = load(), ids = {}; all.forEach(function(n){ ids[n.id] = 1; });
        var added = 0; list.forEach(function(n){ if (n && n.id && n.quote && n.page && !ids[n.id]) { all.push(n); added++; } });
        save(all); paint(); renderPanel(); alertBox('导入了 ' + added + ' 条注释');
      } catch(e){ alertBox('这个文件不是注释导出文件'); }
    };
    fr.readAsText(file);
  }

  // jump to a note from the list (page#note-<id>)
  function jump(){
    var m = location.hash.match(/^#note-(.+)$/), id = m && m[1];
    if (!id) { try { id = sessionStorage.getItem('ss-notes-jump'); } catch(e){} }
    if (!id) return;
    var all = document.querySelectorAll('mark.anote[data-nid="' + id.replace(/"/g, '') + '"]');
    if (all.length) { try { sessionStorage.removeItem('ss-notes-jump'); } catch(e){} }
    var mk = Array.prototype.find.call(all, function(x){ var r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0; }) || all[0];
    if (mk) {
      var d = mk.closest('details'); if (d) d.open = true;
      mk.scrollIntoView({ block: 'center' });
      document.querySelectorAll('mark.anote[data-nid="' + mk.dataset.nid + '"]').forEach(function(x){ x.classList.add('flash'); setTimeout(function(){ x.classList.remove('flash'); }, 1800); });
    }
  }
  function start(){ paint(); jump(); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  window.addEventListener('hashchange', jump);
  window.addEventListener('storage', function(e){ if (e.key === KEY || e.key === MATHKEY) paint(); if (e.key === UIKEY) applyUI(); });
  applyUI();
  window.SSNotes = { paint: function(){ paint(); jump(); } };
})();

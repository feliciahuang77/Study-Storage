/*fold*/(function(){var V='20261223f';var me=document.querySelector('script[src*="assets/algebra.js"]');var b=me?me.getAttribute('src').replace(/algebra\.js.*$/,''):'assets/';var l=document.createElement('link');l.rel='stylesheet';l.href=b+'fold.css?v='+V;document.head.appendChild(l);var s=document.createElement('script');s.src=b+'fold.js?v='+V;s.defer=true;document.head.appendChild(s);})();/*/fold*/
/*terms*/(function(){var V='20261221t';var me=document.querySelector('script[src*="assets/algebra.js"]');var b=me?me.getAttribute('src').replace(/algebra\.js.*$/,''):'assets/';var l=document.createElement('link');l.rel='stylesheet';l.href=b+'terms.css?v='+V;document.head.appendChild(l);var s=document.createElement('script');s.src=b+'terms.js?v='+V;s.defer=true;document.head.appendChild(s);})();/*/terms*/
/* load 📝 notes + 🤖 ask-AI add-on (assets/notes.js / notes.css) */
(function(){
  var V = '20261210n';
  var me = document.querySelector('script[src*="assets/algebra.js"]');
  var base = me ? me.getAttribute('src').replace(/algebra\.js.*$/, '') : 'assets/';
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + 'notes.css?v=' + V; document.head.appendChild(l);
  var s = document.createElement('script'); s.src = base + 'notes.js?v=' + V; s.defer = true; document.head.appendChild(s);
})();

(function(){
  var store = { get:function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set:function(k,v){ try { localStorage.setItem(k,v); } catch(e){} } };
  var root = document.documentElement, body = document.body;
  var A = window.ALG || { sections: [], page: '' };

  // language
  function setLang(l){
    body.classList.toggle('only-en', l === 'en');
    body.classList.toggle('only-zh', l === 'zh');
    document.querySelectorAll('[data-lang]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.lang === l); });
    store.set('alg-lang', l);
  }
  document.querySelectorAll('[data-lang]').forEach(function(b){ b.onclick = function(){ setLang(b.dataset.lang); }; });
  setLang(store.get('alg-lang') || 'both');

  // theme
  var t = store.get('alg-theme'); if (t) root.dataset.theme = t;
  var tb = document.getElementById('themeBtn');
  if (tb) tb.onclick = function(){
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark'; store.set('alg-theme', root.dataset.theme);
  };

  // 🧠 Socratic "think first, then read" mode: box bodies stay hidden until revealed
  (function(){
    var boxes = document.querySelectorAll('main .box'); if (!boxes.length) return;
    var ex0 = document.getElementById('expandAll');
    var sb = document.createElement('button'); sb.className = 'btn'; sb.id = 'socBtn';
    sb.title = 'Socratic mode: think first, then read · 先想后看'; sb.textContent = '🧠';
    if (ex0) ex0.parentNode.insertBefore(sb, ex0);
    boxes.forEach(function(b){
      var after = b.querySelector(':scope > .soc-think') || b.querySelector(':scope > .bh'); if (!after) return;
      var r = document.createElement('button'); r.className = 'soc-reveal'; r.type = 'button';
      r.textContent = '👀 I have thought about it, show the text · 想好了，显示内容';
      r.onclick = function(){ b.classList.add('soc-open'); };
      after.parentNode.insertBefore(r, after.nextSibling);
    });
    function setSoc(on){ body.classList.toggle('soc-mode', on); sb.setAttribute('aria-pressed', on); sb.textContent = '🧠'; store.set('alg-soc', on ? '1' : '0'); }
    sb.onclick = function(){ setSoc(!body.classList.contains('soc-mode')); };
    setSoc(store.get('alg-soc') === '1');
    function openHash(){ var id = decodeURIComponent(location.hash.slice(1)); if (!id) return; var el = document.getElementById(id); var b = el && el.closest ? el.closest('.box') : null; if (b) b.classList.add('soc-open'); }
    window.addEventListener('hashchange', openHash); openHash();
  })();

  // expand all details
  var ex = document.getElementById('expandAll'), open = false;
  if (ex) ex.onclick = function(){ open = !open; document.querySelectorAll('main details').forEach(function(d){ d.open = open; }); ex.textContent = open ? '收起 ❓' : '展开 ❓'; };

  // toc drawer
  var toc = document.getElementById('toc');
  var tocBtn = document.getElementById('tocBtn');
  var hdr = document.querySelector('header.top');
  function setHdr(){ if (hdr) document.documentElement.style.setProperty('--hdr', Math.round(hdr.getBoundingClientRect().height) + 'px'); }
  setHdr(); window.addEventListener('resize', setHdr); window.addEventListener('orientationchange', setHdr);
  function toggleToc(){ setHdr(); body.classList.toggle('toc-open'); if (body.classList.contains('toc-open')) requestAnimationFrame(scrollTocToActive); }
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') body.classList.remove('toc-open'); });
  if (tocBtn) tocBtn.onclick = toggleToc;
  if (toc) toc.addEventListener('click', function(e){ if (e.target.closest('a')) body.classList.remove('toc-open'); });

  // search filters
  document.querySelectorAll('input.search').forEach(function(inp){
    inp.addEventListener('input', function(){
      var q = inp.value.trim().toLowerCase();
      document.querySelectorAll(inp.dataset.items).forEach(function(el){ el.style.display = !q || el.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
      document.querySelectorAll(inp.dataset.groups || '.none').forEach(function(g){
        var any = [].some.call(g.querySelectorAll(inp.dataset.items), function(el){ return el.style.display !== 'none'; });
        g.style.display = any ? '' : 'none';
      });
    });
  });

  // sections on this page
  var here = A.sections.map(function(s, i){ return { s: s, i: i }; }).filter(function(o){ return o.s.u === A.page; });
  var tocLinks = toc ? [].slice.call(toc.querySelectorAll('a[href^="#"]')) : [];
  var targets = tocLinks.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });

  function curIndex(){
    if (!here.length) return -1;
    var best = here[0].i, y = 90;
    here.forEach(function(o){ var el = document.getElementById(o.s.id); if (el && el.getBoundingClientRect().top <= y) best = o.i; });
    return best;
  }
  function href(s){ return (s.u === A.page ? '' : s.u) + '#' + s.id; }
  var rp = document.getElementById('railPrev'), rn = document.getElementById('railNext'), rc = document.getElementById('railCur');
  function setRail(a, s, fallbackHref, fallbackLabel){
    if (!a) return;
    if (s){ a.href = href(s); a.querySelector('small').textContent = s.n; a.title = s.t; a.classList.remove('disabled'); }
    else if (fallbackHref){ a.href = fallbackHref; a.querySelector('small').textContent = fallbackLabel; a.title = fallbackLabel; a.classList.remove('disabled'); }
    else { a.classList.add('disabled'); a.querySelector('small').textContent = ''; }
  }
  function update(){
    var ci = curIndex();
    if (ci < 0){
      // pages without sections: index → first section; others → back to index
      setRail(rp, null, A.page === 'index.html' ? null : 'index.html', '目录');
      setRail(rn, A.page === 'index.html' ? A.sections[0] : null, null, '');
      if (rc) rc.textContent = '';
    } else {
      setRail(rp, A.sections[ci - 1], ci === 0 ? 'index.html' : null, '目录');
      setRail(rn, A.sections[ci + 1], null, '');
      if (rc) rc.textContent = A.sections[ci].n;
    }
    // toc highlight
    var active = -1;
    targets.forEach(function(el, k){ if (el && el.getBoundingClientRect().top <= 100) active = k; });
    tocLinks.forEach(function(a, k){ a.classList.toggle('on', k === active); });
  }
  function scrollTocToActive(){
    var a = toc && (toc.querySelector('a.on') || toc.querySelector('.tunit.cur'));
    if (!a) return;
    // scroll only the TOC box (scrollIntoView would also move the page on iOS Safari)
    var tr = toc.getBoundingClientRect(), ar = a.getBoundingClientRect();
    toc.scrollTop += (ar.top - tr.top) - (toc.clientHeight - ar.height) / 2;
  }
  var ticking = false;
  window.addEventListener('scroll', function(){ if (!ticking){ ticking = true; requestAnimationFrame(function(){ update(); ticking = false; }); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
  if (toc && window.innerWidth > 900) setTimeout(scrollTocToActive, 50);
  var rt = document.getElementById('railToc');
  if (rt) rt.onclick = function(){ if (window.innerWidth <= 900) toggleToc(); else scrollTocToActive(); };
})();

// ---- glossary read-aloud 术语朗读 (Web Speech API; works offline on iOS / macOS / Android / Chrome) ----
(function(){
  var terms = document.querySelectorAll('.gterm');
  var synth = window.speechSynthesis;
  if (!terms.length || !synth || !window.SpeechSynthesisUtterance) return;
  var st = { get:function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set:function(k,v){ try { localStorage.setItem(k,v); } catch(e){} } };
  var rate = parseFloat(st.get('alg-tts-rate')) || 0.9;
  var MAP_EN = [[/∈/g,' in '],[/∉/g,' not in '],[/⊆|⊂/g,' contained in '],[/⊇/g,' contains '],[/→|↦/g,' maps to '],[/⇒/g,' implies '],[/⇔/g,' if and only if '],
    [/≤/g,' less or equal '],[/≥/g,' greater or equal '],[/≠/g,' not equal '],[/=/g,' equals '],[/×/g,' times '],[/·|⋅/g,' times '],[/…|⋯/g,' and so on '],
    [/\+/g,' plus '],[/∩/g,' intersect '],[/∪/g,' union '],[/∅/g,' empty set '],[/√/g,' root of '],[/\^/g,' to the '],[/[{}]/g,' ']];
  var MAP_ZH = [[/∈/g,'属于'],[/∉/g,'不属于'],[/⊆|⊂/g,'包含于'],[/⊇/g,'包含'],[/→|↦/g,'映到'],[/⇒/g,'推出'],[/⇔/g,'当且仅当'],
    [/≤/g,'小于等于'],[/≥/g,'大于等于'],[/≠/g,'不等于'],[/=/g,'等于'],[/×|·|⋅/g,'乘'],[/…|⋯/g,'等等'],[/∩/g,'交'],[/∪/g,'并'],[/∅/g,'空集'],[/[{}]/g,' ']];
  // text of an element with formulas replaced by their plain (MathML) reading
  function speakable(el, zh){
    var c = el.cloneNode(true);
    c.querySelectorAll('.katex').forEach(function(k){
      var m = k.querySelector('.katex-mathml math');
      var t = m ? m.textContent : k.textContent;
      (zh ? MAP_ZH : MAP_EN).forEach(function(p){ t = t.replace(p[0], p[1]); });
      k.replaceWith(document.createTextNode(' ' + t + ' '));
    });
    c.querySelectorAll('.tts').forEach(function(b){ b.remove(); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  var voices = [];
  function loadVoices(){ voices = synth.getVoices() || []; }
  loadVoices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
  function pick(lang){
    var pref = lang === 'en' ? /Samantha|Google US English|Microsoft (Aria|Jenny)|Daniel|Karen/i : /Tingting|Ting-Ting|Google 普通话|Xiaoxiao|Meijia/i;
    var cand = voices.filter(function(v){ return v.lang && v.lang.replace('_','-').toLowerCase().indexOf(lang === 'en' ? 'en' : 'zh') === 0; });
    if (lang === 'zh') { var cn = cand.filter(function(v){ return /cn|hans/i.test(v.lang); }); if (cn.length) cand = cn; }
    return cand.filter(function(v){ return pref.test(v.name); })[0] || cand[0] || null;
  }
  var current = null;
  function stop(){ synth.cancel(); if (current) current.classList.remove('on'); current = null; }
  function say(text, lang, btn){
    var same = current === btn; stop(); if (same || !text) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'zh-CN'; u.rate = rate;
    var v = pick(lang); if (v) u.voice = v;
    u.onend = u.onerror = function(){ if (current === btn) stop(); };
    current = btn; btn.classList.add('on'); synth.speak(u);
  }
  function mk(label, title, fn){
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tts'; b.textContent = label; b.title = title; b.setAttribute('aria-label', title);
    b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); fn(b); }; return b;
  }
  function cls(c, b){ b.classList.add(c); return b; }
  terms.forEach(function(g){
    var gh = g.querySelector('.gh'), en = g.querySelector(':scope > .en'), zh = g.querySelector(':scope > .zh'), ex = g.querySelector('.gex'), zhn = gh && gh.querySelector('.zhn');
    if (!gh) return;
    var word = (function(){ var c = gh.cloneNode(true); var z = c.querySelector('.zhn'); if (z) z.remove(); return speakable(c, false); })();
    var bar = document.createElement('div'); bar.className = 'ttsbar';
    var big = mk('🔊', 'Read the term aloud 朗读术语', function(b){ say(word, 'en', b); }); big.classList.add('word');
    gh.insertBefore(big, gh.firstChild);
    if (en) bar.appendChild(cls('en', mk('▶ EN 解释', 'Read the English explanation 朗读英文解释', function(b){ say(word + '. ' + speakable(en, false).replace(/[.\s]+$/, '') + (ex ? '. For example: ' + speakable(ex, false).replace(/^e\.g\.\s*/, '') : ''), 'en', b); })));
    if (zh) bar.appendChild(cls('zh', mk('▶ 中文解释', 'Read the Chinese explanation 朗读中文解释', function(b){ say((zhn ? zhn.textContent + '。' : '') + speakable(zh, true), 'zh', b); })));
    if (bar.children.length) g.appendChild(bar);
    gh.style.cursor = 'pointer'; gh.title = '点击朗读 Tap to hear';
    gh.addEventListener('click', function(e){ if (!e.target.closest('a,button')) say(word, 'en', big); });
  });
  // speed control, placed under the search box
  var s = document.querySelector('main input.search');
  if (s) {
    var box = document.createElement('div'); box.className = 'ttsrate';
    box.innerHTML = '<span>🔊 朗读速度 Speed</span>';
    [['0.7','慢 slow'],['0.9','中 normal'],['1.1','快 fast']].forEach(function(r){
      var b = document.createElement('button'); b.type = 'button'; b.textContent = r[1]; b.setAttribute('aria-pressed', String(parseFloat(r[0]) === rate));
      b.onclick = function(){ rate = parseFloat(r[0]); st.set('alg-tts-rate', r[0]); box.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed', String(x === b)); }); };
      box.appendChild(b);
    });
    var tip = document.createElement('small'); tip.textContent = '点术语或 🔊 听发音；▶ 读解释，再点一次停止。'; box.appendChild(tip);
    s.insertAdjacentElement('afterend', box);
  }
  window.addEventListener('pagehide', stop);
})();

/* wrap inline formulas that are wider than their box, so the page never gets wider than the screen */
(function(){
  function fitMath(){
    document.querySelectorAll('main .mscroll').forEach(function(w){ var k = w.firstChild; if (k && w.parentNode) { w.parentNode.insertBefore(k, w); w.remove(); } });
    document.querySelectorAll('main .katex').forEach(function(k){
      if (k.closest('.katex-display,.mscroll,.tbl,pre')) return;
      // measure against the nearest block box: inline parents (span.zh, .nobr, mark…) report clientWidth 0
      var p = k.parentElement;
      while (p && p !== document.body && /^inline/.test(getComputedStyle(p).display) && getComputedStyle(p).display !== 'inline-block') p = p.parentElement;
      if (!p) return;
      var cs = getComputedStyle(p), avail = p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (avail > 0 && k.getBoundingClientRect().width > avail + 1){
        var w = document.createElement('span'); w.className = 'mscroll';
        k.parentNode.insertBefore(w, k); w.appendChild(k);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fitMath); else fitMath();
  window.addEventListener('load', fitMath);
  window.addEventListener('resize', fitMath);
  window.addEventListener('orientationchange', function(){ setTimeout(fitMath, 300); });
})();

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

  // expand all details
  var ex = document.getElementById('expandAll'), open = false;
  if (ex) ex.onclick = function(){ open = !open; document.querySelectorAll('main details').forEach(function(d){ d.open = open; }); ex.textContent = open ? '收起 ❓' : '展开 ❓'; };

  // toc drawer
  var toc = document.getElementById('toc');
  var tocBtn = document.getElementById('tocBtn');
  function toggleToc(){ body.classList.toggle('toc-open'); if (body.classList.contains('toc-open')) scrollTocToActive(); }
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
    if (a) a.scrollIntoView({ block: 'center' });
  }
  var ticking = false;
  window.addEventListener('scroll', function(){ if (!ticking){ ticking = true; requestAnimationFrame(function(){ update(); ticking = false; }); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
  if (toc && window.innerWidth > 900) setTimeout(scrollTocToActive, 50);
  var rt = document.getElementById('railToc');
  if (rt) rt.onclick = function(){ if (window.innerWidth <= 900) toggleToc(); else scrollTocToActive(); };
})();

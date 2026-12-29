/* ▾ every box folds/unfolds by clicking its title; the 🗣 一句话 line stays visible (supplement boxes keep their own toggle) */
(function(){
  var main = document.querySelector('main'); if (!main) return;
  [].forEach.call(main.querySelectorAll('.box'), function(b){
    var bh = b.querySelector(':scope > .bh'); if (!bh) return;
    bh.classList.add('bh-fold');
    bh.addEventListener('click', function(ev){
      if (ev.target.closest('a,button,input,summary,details')) return;
      if (b.classList.contains('supp')) return;          // handled by the supplement toggle
      b.classList.toggle('box-folded');
    });
  });
})();
/* ⚡ 速读: only titles + 🗣 一句话 lines (localStorage alg-quick); shown only on pages that have plain lines */
(function(){
  if (!document.querySelector('.plain')) return;
  var topin = document.querySelector('header.top .topin'), theme = document.getElementById('themeBtn'); if (!topin) return;
  var b = document.createElement('button'); b.className = 'btn'; b.id = 'quickBtn'; b.type = 'button'; b.textContent = '⚡速读';
  b.title = 'Quick read: titles + one-line summaries · 速读：只看标题和一句话';
  if (theme) topin.insertBefore(b, theme); else topin.appendChild(b);
  function set(on){ document.body.classList.toggle('quick', on); b.setAttribute('aria-pressed', on); try { localStorage.setItem('alg-quick', on ? '1' : '0'); } catch(e){} }
  b.onclick = function(){ set(!document.body.classList.contains('quick')); };
  var v = null; try { v = localStorage.getItem('alg-quick'); } catch(e){} set(v === '1');
})();
/* 🗂 sidebar weight: theorems bold, definitions normal, remarks/examples faded, ★ highlighted */
(function(){
  [].forEach.call(document.querySelectorAll('nav.toc a.tbox'), function(a){
    var t = a.textContent.replace(/^[\s★]+/, '').replace(/^[\d.\s–-]+/, '');
    var k = /^(Theorem|Proposition|Lemma|Corollary|Algorithm|Multivariate Division|定理|命题|引理|推论)/i.test(t) ? 'thm'
          : /^(Definition|定义)/i.test(t) ? 'def' : 'minor';
    a.classList.add('tk-' + k);
    if (a.querySelector('.star')) a.classList.add('tk-key');
  });
})();
/* 📎 Supplements folded by default: boxes that are not lecture/notes boxes (textbook 📘/📗, comparisons, worked examples)
   and "🔍 In more detail" blocks. Lecture boxes have numbered ids (b-1-2-3, b-n1-…); everything else counts as supplement.
   Header 📎 button shows / hides all supplements (remembered in localStorage alg-supp). */
(function(){
  var main = document.querySelector('main'); if (!main) return;
  var page = location.pathname.split('/').pop() || 'index.html';
  if (!/^u\d\d/.test(page) || /^u00/.test(page)) return;   // unit pages only; Unit 00 basics stay open
  var isSupp = function(b){
    if (/^b-(\d|n\d|n-)/.test(b.id || '')) return false;                 // numbered lecture / notes boxes stay open
    if (b.classList.contains('topic') || /^b-worked/.test(b.id || '')) return true;
    var src = b.querySelector('.src'); return !!(src && /📘|📗/.test(src.textContent));
  };
  var boxes = [].slice.call(main.querySelectorAll('.box')).filter(isSupp);
  var ideas = [].slice.call(main.querySelectorAll('.idea')).filter(function(d){ var t = d.firstElementChild; return t && t.tagName === 'B' && /^🔍/.test(t.textContent); });
  if (!boxes.length && !ideas.length) return;
  boxes.forEach(function(b){
    b.classList.add('supp');
    var bh = b.querySelector(':scope > .bh'); if (!bh) return;
    var tag = document.createElement('span'); tag.className = 'supp-tag'; tag.textContent = '📎 补充 Supplement'; bh.appendChild(tag);
    bh.addEventListener('click', function(ev){ if (ev.target.closest('a')) return; b.classList.toggle('supp-open'); });
  });
  ideas.forEach(function(d){
    d.classList.add('supp-idea');
    d.firstElementChild.addEventListener('click', function(){ d.classList.toggle('supp-open'); });
  });
  function openFor(el){ while (el && el !== main) { if (el.classList && (el.classList.contains('supp') || el.classList.contains('supp-idea'))) el.classList.add('supp-open'); el = el.parentNode; } }
  function onHash(){ var id = decodeURIComponent(location.hash.slice(1)); if (!id) return; var el = document.getElementById(id); if (el) { openFor(el); } }
  window.addEventListener('hashchange', onHash); onHash();
  var st = { get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set: function(k, v){ try { localStorage.setItem(k, v); } catch(e){} } };
  var topin = document.querySelector('header.top .topin'), theme = document.getElementById('themeBtn');
  var btn = document.createElement('button'); btn.className = 'btn'; btn.id = 'suppBtn'; btn.type = 'button'; btn.textContent = '📎';
  btn.title = 'Show all supplements · 展开全部补充内容（单个补充点标题即可展开）';
  if (topin) { if (theme) topin.insertBefore(btn, theme); else topin.appendChild(btn); }
  function setAll(on){ document.body.classList.toggle('supp-all', on); btn.setAttribute('aria-pressed', on); st.set('alg-supp', on ? '1' : '0'); }
  btn.onclick = function(){ setAll(!document.body.classList.contains('supp-all')); };
  setAll(st.get('alg-supp') === '1');
})();

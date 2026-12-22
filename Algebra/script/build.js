/* 把 src/*.md（德语讲义的英文译文）转成网页。用法：node build.js
   输出：sec-<id>.js（嵌进知识点里）、index.js（目录）、../script-en.html（整本）。
   写法：# <id> | 标题；@def|thm|lem|prop|cor|ex|rem|exr|alg 编号 标题 开始一个框，@end 结束；@proof … @qed；
   {p53} 原讲义页码；!! 开头的一段是译者注；公式 $…$ 和 $$…$$。 */
const fs = require('fs'), path = require('path'), katex = require('../assets/katex.min.js');
const NAMES = {def:'Definition', thm:'Theorem', lem:'Lemma', prop:'Proposition', cor:'Corollary', ex:'Example', rem:'Remark', exr:'Exercises', alg:'Algorithm'};
const CLS = {exr:'topic'};
let bad = 0;
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function inline(s) {
  const keep = [];
  const hold = h => `\u0001${keep.push(h) - 1}\u0002`;
  const tex = (m, d) => { try { return hold(katex.renderToString(m, {displayMode: d, throwOnError: true, strict: false, output: 'html'})); } catch (e) { bad++; console.error(e.message.slice(0, 200)); return esc(m); } };
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$]+?)\$/g, (_, m) => tex(m, false)).replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`));
  s = esc(s).replace(/\{p(\d+)\}/g, '<span class="pg" title="Page $1 of the German script">p. $1</span>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>');
  while (/\u0001/.test(s)) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
  return s;
}
function body(lines) {
  let out = '', para = [], list = null;
  const flush = () => { if (para.length) { out += `<p>${inline(para.join('\n'))}</p>`; para = []; } };
  const endList = () => { if (list) { out += `<${list.t}${list.t === 'ol' ? ` start="${list.s}"` : ''}>${list.i.map(x => `<li>${inline(x.join('\n'))}</li>`).join('')}</${list.t}>`; list = null; } };
  const end = () => { flush(); endList(); };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]; let m;
    if (l.startsWith('```')) { end(); const c = []; while (!lines[++i].startsWith('```')) c.push(lines[i]); out += `<pre><code>${esc(c.join('\n'))}</code></pre>`; }
    else if ((m = l.match(/^@(\w+)\s*(.*)$/))) {
      end(); const [, k, r] = m;
      if (k === 'end') out += '</div>'; else if (k === 'proof') out += `<div class="prf"><b>Proof${r ? ' ' + inline(r) : ''}.</b>`; else if (k === 'qed') out += '<div class="qed">∎</div></div>';
      else { if (!NAMES[k]) throw Error('unknown @' + k); const [, n, t] = r.match(/^(\S*)\s*(.*)$/); out += `<div class="box ${CLS[k] || k}"${n ? ` id="t${n.replace(/\./g, '-')}"` : ''}><div class="bh"><span class="pill ${CLS[k] || k}">${NAMES[k]}</span>${n}${t ? ' ' + inline(t) : ''}</div>`; }
    }
    else if ((m = l.match(/^(#{2,3}) (.*)/))) { end(); out += `<h3>${inline(m[2])}</h3>`; }
    else if (l.startsWith('!! ')) { end(); const c = [l.slice(3)]; while (lines[i + 1]) c.push(lines[++i]); out += `<p class="tn"><b>Translator’s note.</b> ${inline(c.join('\n'))}</p>`; }
    else if (l.startsWith('|')) { end(); const r = [l]; while ((lines[i + 1] || '').startsWith('|')) r.push(lines[++i]); out += `<div class="tbl"><table>${r.filter(x => !/^\|[-| ]+\|$/.test(x)).map((x, j) => '<tr>' + x.slice(1, -1).split(' | ').map(c => `<${j ? 'td' : 'th'}>${inline(c.trim())}</${j ? 'td' : 'th'}>`).join('') + '</tr>').join('')}</table></div>`; }
    else if ((m = l.match(/^(?:(\d+)\.|-) (.*)/))) { flush(); const t = m[1] ? 'ol' : 'ul'; if (list && list.t !== t) endList(); if (!list) list = {t, s: m[1], i: []}; list.i.push([m[2]]); }
    else if (list && /^\s{2,}\S/.test(l)) list.i[list.i.length - 1].push(l);
    else if (!l.trim()) { flush(); if (list && !/^(\s{2,}\S|\d+\. |- )/.test(lines[i + 1] || '')) endList(); }
    else { endList(); para.push(l); }
  }
  end(); return out;
}
const here = __dirname, secs = [];
for (const f of fs.readdirSync(path.join(here, 'src')).filter(f => f.endsWith('.md')).sort()) {
  let cur = null;
  for (const l of fs.readFileSync(path.join(here, 'src', f), 'utf8').split('\n')) {
    const m = l.match(/^# (\S+) \| (.*)$/);
    if (m) secs.push(cur = {id: m[1], t: m[2], l: []}); else if (cur) cur.l.push(l);
  }
}
for (const s of secs) {
  s.h = body(s.l);
  const o = (s.h.match(/<div\b/g) || []).length, c = (s.h.match(/<\/div>/g) || []).length; if (o !== c) { bad++; console.error(`${s.id}: <div> ${o} open, ${c} closed`); }
  fs.writeFileSync(path.join(here, `sec-${s.id}.js`), `(window.SCRIPT_EN=window.SCRIPT_EN||{})[${JSON.stringify(s.id)}]=${JSON.stringify(s.h)};\n`);
}
fs.writeFileSync(path.join(here, 'index.js'), `window.SCRIPT_INDEX=${JSON.stringify(Object.fromEntries(secs.map(s => [s.id, s.t])))};\n`);
fs.writeFileSync(path.join(here, '..', 'script-en.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Algebra A4 script in English</title><meta name="description" content="English translation of the German lecture script Algebra A4.">
<link rel="stylesheet" href="assets/katex.css"><link rel="stylesheet" href="assets/algebra.css?v=20261222"><link rel="stylesheet" href="script/script.css">
<script>try{var t=localStorage.getItem('alg-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script></head><body>
<header class="top"><div class="topin"><a class="brand" href="index.html">Algebra · 代数复习站</a><a class="btn" href="learn/index.html">闯关课</a></div></header>
<div class="wrap"><nav class="toc" aria-label="Contents">${secs.map(s => `<a class="tsec" href="#s${s.id}">${inline(s.t)}</a>`).join('')}</nav>
<main><div class="hero"><h1>Lecture script “Algebra A4” in English</h1><div class="h1zh">德语讲义英文全译</div>
<p>Original: Gennadiy Averkov, <i>Algebra A: Algebraische Strukturen, Algebraische Mengen, Algorithmen, Anwendungen</i>, BTU Cottbus-Senftenberg, version of 2 December 2025, 107 pages. This is an unofficial study translation, not checked by the author. Page marks such as <span class="pg">p. 53</span> refer to the German PDF. Slips in the original are pointed out in translator’s notes.</p></div>
<details class="mtoc"><summary>Contents 目录</summary>${secs.map(s => `<a href="#s${s.id}">${inline(s.t)}</a>`).join('')}</details>
${secs.map(s => `<section class="scr" id="s${s.id}"><h2>${inline(s.t)}</h2>${s.h}</section>`).join('\n')}</main></div></body></html>\n`);
console.log(secs.length, 'sections,', bad, 'problems'); process.exit(bad ? 1 : 0);

/* 守住金库：首页、关卡、模拟考、复习、错题。进度存在 db（私有），本机 localStorage 作备份。 */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), KEY = 'vault-v1', GAP = [1, 3, 7, 14, 30];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const R = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };

/* ---------- 进度 ----------
   q[id] = {n: 第几格, due, ok, bad: 错几次, t: 时间}; st[关卡] = 星数; vault = 模拟考最好成绩; ep = 清空过几次 */
const blank = () => ({ep: 0, q: {}, st: {}, vault: null, nozh: 0, zt: 0});
const clean = o => { const b = blank(); if (!o || typeof o !== 'object') return b; for (const k in b) if (o[k] != null) b[k] = o[k]; return b; };
function merge(a, b) {
  if (a.ep !== b.ep) return a.ep > b.ep ? a : b;
  const o = {...a, q: {...a.q}, st: {...a.st}};
  for (const k in b.q) if (!o.q[k] || b.q[k].t > o.q[k].t) o.q[k] = b.q[k];
  for (const k in b.st) o.st[k] = Math.max(o.st[k] || 0, b.st[k]);
  if (b.vault && (!a.vault || b.vault.ok > a.vault.ok)) o.vault = b.vault;
  if (b.zt > a.zt) { o.zt = b.zt; o.nozh = b.nozh; }
  return o;
}
let S = blank(), ref = null, ready = false, busy = false, dirty = false, lastSent = '';
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => x < y ? -1 : 1)) : v);
function local() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} badges(); }
async function push() {
  if (!ref || !ready) return; if (busy) { dirty = true; return; }
  if (canon(S) === lastSent) return;
  busy = true;
  try {
    const cur = await ref.get(); if (cur.exists) { S = merge(S, clean(JSON.parse(JSON.stringify(cur.data())))); local(); }   // 先并入别的设备刚存的
    const c = canon(S); await ref.set(JSON.parse(c)); lastSent = c; sync('进度已保存到你的账号，换设备也能接着玩。'); } catch (e) { sync('这次没能存到账号，进度先留在这台设备上。'); }
  busy = false; if (dirty) { dirty = false; push(); }
}
const save = () => { local(); push(); };
let syncMsg = '进度目前存在这台设备的浏览器里。';
const sync = m => { syncMsg = m; const e = $('#sync'); if (e) e.textContent = m; };
async function connect() {
  try {
    const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    ref = db.doc('data/users/' + id + '/vault');
    ref.onSnapshot(s => {
      if (s.exists) { const d = clean(JSON.parse(JSON.stringify(s.data()))); lastSent = s.metadata?.fromCache ? '' : canon(d); S = merge(S, d); local(); if (view.v === 'home') home(); }
      if (!s.metadata?.fromCache) { ready = true; push(); if (canon(S) === lastSent) sync('进度已保存到你的账号，换设备也能接着玩。'); }
    }, () => sync('账号存储暂时连不上，进度先留在这台设备上。'));
  } catch (e) {}
}
const due = () => Object.keys(S.q).filter(k => QB[k] && S.q[k].due && S.q[k].due <= day());
const bad = () => Object.keys(S.q).filter(k => QB[k] && !S.q[k].ok);
function badges() { $('#nDue').textContent = due().length || ''; $('#nBad').textContent = bad().length || ''; }
function record(id, ok) {
  const o = S.q[id], w = {...(o || {n: 0, bad: 0}), t: Date.now(), ok};
  if (!ok) { w.n = 0; w.bad++; w.due = day(1); }
  else if (!o) { w.n = 2; w.due = day(3); }                                   // 第一次就对：3 天后再见
  else if (!o.ok) { w.n = 1; w.due = day(1); }                                // 错题改对：明天再确认一次
  else if (o.due <= day()) { w.due = day(GAP[Math.min(w.n, 4)]); w.n++; }     // 到期复习又对：间隔拉长
  S.q[id] = w; save();
}

/* ---------- 画 ---------- */
const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" fill="${on ? '#d93a1f' : 'none'}" stroke="${on ? '#d93a1f' : 'currentColor'}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} 星">${[1, 2, 3].map(i => star(i <= n)).join('')}</span>`;
// 小偷：条纹衫、眼罩、背着袋子
const THIEF = `<ellipse cx="60" cy="150" rx="42" ry="5" fill="#10292d" opacity=".25"/>
<path d="M12 78C2 98 10 122 34 122c20 0 26-20 20-38-3-9-12-15-10-24l-14-2c2 8-13 10-18 20z" fill="#b98a4a"/><path d="M12 78C2 98 10 122 34 122c-14-6-18-26-8-44 5-8 8-12 8-19l-4-1c2 8-13 10-18 20z" fill="#94692f"/>
<path d="M52 118l-4 30h15l5-24 9 24h15l-9-34z" fill="#23393d"/><path d="M42 148h22v5H40c0-3 1-5 2-5zM74 148h22c2 1 4 3 4 5H75z" fill="#10292d"/>
<path d="M48 72c10-8 30-8 38 0 6 14 5 34 2 48H48c-4-16-5-34 0-48z" fill="#fff6de"/><path d="M46 80h43l1 8H45zM45 96h46v8H45zM46 112h44l-1 8H48z" fill="#10292d"/>
<path d="M50 76c-10 2-18-2-22-12l8-4c4 6 10 6 18 6z" fill="#fff6de"/><circle cx="33" cy="60" r="6" fill="#10292d"/>
<path d="M84 76c8 8 14 12 24 8l3 8c-14 6-24 2-30-4z" fill="#fff6de"/><circle cx="112" cy="87" r="6" fill="#10292d"/>
<circle cx="68" cy="46" r="24" fill="#f0b58c"/><path d="M50 62c8 9 28 9 37-1-2 7-9 10-18 10s-16-3-19-9z" fill="#cf8c63"/>
<path d="M43 38c0-18 12-26 26-26s25 8 25 25c-16-5-36-5-51 1z" fill="#10292d"/><path d="M43 38c15-6 35-6 51-1l1 7c-17-5-36-4-53 1z" fill="#d93a1f"/>
<path d="M45 47c14-5 34-5 47-1 1 9-4 12-10 12-6 0-7-5-10-5s-5 5-12 5c-8 0-14-4-15-11z" fill="#10292d"/><circle cx="62" cy="51" r="4.5" fill="#fff"/><circle cx="83" cy="50" r="4.5" fill="#fff"/><circle cx="64" cy="51" r="2" fill="#10292d"/><circle cx="85" cy="50" r="2" fill="#10292d"/>
<path d="M66 66c5 2 10 1 14-2" stroke="#10292d" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
const dial = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#8fa9a8"/><path d="M${-r} 0A${r} ${r} 0 0 0 ${r} 0Z" fill="#6f8c8c"/><circle r="${r * .84}" fill="#c4d3cf"/><circle r="${r * .84}" fill="none" stroke="#10292d" stroke-width="${r * .05}"/>${[...Array(8)].map((_, i) => `<circle cx="${Math.cos(i * .785 + .39) * r * .68}" cy="${Math.sin(i * .785 + .39) * r * .68}" r="${r * .06}" fill="#10292d"/>`).join('')}<circle r="${r * .4}" fill="#ffcd38"/><path d="M${-r * .4} 0A${r * .4} ${r * .4} 0 0 0 ${r * .4} 0Z" fill="#c9912b"/>${[0, 60, 120].map(a => `<rect x="${-r * .52}" y="${-r * .05}" width="${r * 1.04}" height="${r * .1}" rx="${r * .05}" fill="#10292d" transform="rotate(${a})"/>`).join('')}<circle r="${r * .13}" fill="#d93a1f"/></g>`;
const ART = {
 plan: '<path d="M16 24h108v62H16z" fill="#2f7fb5"/><path d="M28 74V38h34v20h26V38h24v36z" fill="none" stroke="#fff" stroke-width="3"/><path d="M62 38v10M88 66v8" stroke="#2f7fb5" stroke-width="5"/><path d="M8 92h124v7H8zM24 99h8v17h-8zM108 99h8v17h-8z" fill="#c9912b"/><path d="M100 84l22-54 8 3-22 54-9 6z" fill="#d93a1f"/><path d="M99 93l1-9 8 3z" fill="#fff6de"/>',
 cams: [[10, 20], [54, 20], [98, 20], [10, 54], [54, 54], [98, 54]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="38" height="29" rx="3" fill="#10292d"/><rect x="${x + 3}" y="${y + 3}" width="32" height="23" fill="${i === 4 ? '#d93a1f' : '#7fc4bd'}"/>${i === 4 ? `<circle cx="${x + 19}" cy="${y + 12}" r="5" fill="#10292d"/><path d="M${x + 9} ${y + 26}c0-12 20-12 20 0z" fill="#10292d"/>` : `<path d="M${x + 3} ${y + 26}l12-12 8 7 5-4 7 9z" fill="#3b8d86"/>`}`).join('') + '<path d="M4 92h132v8H4z" fill="#c9912b"/><path d="M52 116c0-22 36-22 36 0z" fill="#fff6de"/><circle cx="70" cy="90" r="10" fill="#f0b58c"/><path d="M58 88c2-14 22-14 24 0z" fill="#2f7fb5"/>',
 desk: '<path d="M10 70h120v46H10z" fill="#c9912b"/><path d="M10 70h120v9H10z" fill="#ffe08a"/><path d="M22 12h96v58H22z" fill="#bfe0db"/><path d="M36 12v58M52 12v58M68 12v58M84 12v58M100 12v58" stroke="#c9912b" stroke-width="3"/><path d="M50 70c0-22 38-22 38 0z" fill="#d93a1f"/><circle cx="69" cy="40" r="11" fill="#f0b58c"/><path d="M57 39c0-17 25-17 25 1-6-6-18-7-25-1z" fill="#10292d"/><path d="M92 62h22v8H92z" fill="#4c9f70"/><path d="M96 56h22v8H96z" fill="#6fbf8f"/>',
 book: '<path d="M12 104h116v8H12z" fill="#c9912b"/>' + [['#d93a1f', 18, 40], ['#ffe08a', 36, 52], ['#2f7fb5', 52, 34], ['#fff6de', 72, 46]].map(([c, x, y]) => `<path d="M${x} ${y}h14v${104 - y}H${x}z" fill="${c}"/><path d="M${x} ${y + 10}h14v5H${x}z" fill="#10292d" opacity=".5"/>`).join('') + '<path d="M92 104l14-54 16 4-14 50z" fill="#7fc4bd"/><path d="M40 20h60v10H40z" fill="#fff6de"/><path d="M70 6v14" stroke="#fff6de" stroke-width="3"/>',
 door: '<path d="M22 12h96v104H22z" fill="#0b464d"/><path d="M30 20h38v96H30zM72 20h38v96H72z" fill="#bfe0db"/><path d="M30 60l38-30v22L30 82zM72 60l38-30v22L72 82z" fill="#fff" opacity=".6"/><path d="M60 62h5v24h-5zM75 62h5v24h-5z" fill="#c9912b"/><path d="M12 112h116v6H12z" fill="#ffe08a"/>'
};
const PAGE = {I: 'ch1-introduction', II: 'ch2-principles', III: 'ch3-common-vulnerabilities', IV: 'ch4-detecting-vulnerabilities', V: 'ch5-preventing-vulnerabilities'}, notes = ch => `../${PAGE[ch]}.html`;
const art = k => `<svg class="art" viewBox="0 0 140 122" aria-hidden="true">${ART[k]}</svg>`;

/* ---------- 首页 ---------- */
let view = {v: 'home'}, run = null;
const nLv = l => l.q.filter(q => S.q[q.id]).length;
function home() {
  view = {v: 'home'}; run = null;
  const nx = LEVELS.find(l => !S.st[l.id]), d = due().length, tot = Object.values(S.st).reduce((a, b) => a + b, 0);
  app.innerHTML = `<section class="intro"><div><h1>守住金库</h1><p>你是这家银行的安全负责人，小偷已经上了屋顶。每层楼是一章课，答对就能把他挡在门外，答错他就撞开一道门。</p>
  <div class="row">${nx ? `<button class="btn" data-l="${nx.id}">${tot ? '继续' : '开始'}：${nx.zh}</button>` : '<button class="btn" data-vault>去金库模拟考</button>'}${d ? `<button class="btn alt" data-rev>今天要复习 ${d} 题</button>` : ''}</div></div>
  <svg class="thief" viewBox="0 0 122 156" role="img" aria-label="戴眼罩、背着袋子的小偷">${THIEF}</svg></section>
  <svg class="roof" viewBox="0 0 1000 92" aria-hidden="true"><path d="M0 92V66L500 2l500 64v26z" fill="var(--wall2)"/><path d="M500 2l500 64v26H760z" fill="#10292d" opacity=".18"/><path d="M330 30h340v44H330z" fill="#d93a1f"/><text x="500" y="63" text-anchor="middle" font-size="33" font-weight="700" fill="#fff6de" font-family="Barlow,sans-serif">SECURE BANK</text></svg>
  <div class="bank">${FLOORS.map(f => `<section class="floor">${art(f.art)}<div><h2>第 ${f.ch} 章　${f.zh}<small>${f.en}</small>${f.isNew ? '<span class="new">新讲义 12 月 14 日</span>' : ''}<a class="read" href="${notes(f.ch)}">看讲义</a></h2>
  <div class="doors">${f.levels.map(l => `<button data-l="${l.id}" class="${l === nx ? 'next' : ''}"><span>${l.zh}</span>${S.st[l.id] ? stars(S.st[l.id]) : `<span class="stars">${nLv(l) ? '做过 ' + nLv(l) + ' / ' : ''}${l.q.length} 题</span>`}</button>`).join('')}</div></div></section>`).join('')}
  <section class="vault"><svg viewBox="0 0 200 200" role="img" aria-label="圆形金库门">${dial(100, 100, 96)}</svg><div><h2>地下金库：模拟考</h2><p>从所有章节抽 15 题，做错过的和没做过的优先。只有一次机会，中途不给解析，最后按章给成绩。${S.vault ? `<br>最好成绩：<b>${S.vault.ok} / ${S.vault.of}</b>` : ''}</p><button class="btn" data-vault>打开金库</button></div></section></div>
  <section class="under"><div class="row"><span>共 ${Object.keys(QB).length} 题，已经做过 ${Object.keys(S.q).filter(k => QB[k]).length} 题，拿到 ${tot} / ${LEVELS.length * 3} 颗星。</span><button class="btn alt" id="wipe">清空进度</button></div>
  <p class="small" id="sync" role="status"></p><p class="small">题目根据 Software Security 讲义（WiSe 2026/27，slides 1–433）编写，解析后附页码。标着“参考答案”的是课堂讨论题，讲义没有给出官方答案。</p></section>`;
  sync(syncMsg);
  let arm = 0; $('#wipe').onclick = e => { if (!arm) { arm = 1; e.target.textContent = '再点一次，全部清空'; return; } S = {...blank(), ep: S.ep + 1}; save(); home(); };
}
app.addEventListener('click', e => {
  const b = e.target.closest('[data-l],[data-vault],[data-rev],[data-home],[data-badrun]'); if (!b) return;
  if (b.dataset.l) startLevel(b.dataset.l); else if ('vault' in b.dataset) startVault(); else if ('rev' in b.dataset) review(); else if ('badrun' in b.dataset) startSet(bad(), '错题'); else { home(); snap(); }
});

/* ---------- 一轮 ---------- */
function begin(o) { run = {i: 0, doors: 3, miss: 0, slip: 0, wrong: [], res: [], ...o}; view = {v: 'run'}; snap(); ask(); }
const startLevel = id => { const l = LEVELS.find(l => l.id === id); begin({mode: 'level', lv: id, name: l.zh, q: l.q.map(q => q.id)}); };
const startSet = (ids, name) => ids.length ? begin({mode: 'rev', name, q: mix(ids).sort((a, b) => S.q[a].due < S.q[b].due ? -1 : 1).slice(0, 12)}) : mistakes();
function startVault() {
  const w = q => { const s = S.q[q.id]; return Math.random() + (!s ? .5 : !s.ok ? .9 : s.bad ? .3 : 0); };
  const pick = FLOORS.flatMap((f, n) => f.levels.flatMap(l => l.q).filter(q => q.t !== 'say').sort((a, b) => w(b) - w(a)).slice(0, [5, 4, 3, 2, 1][n]));
  begin({mode: 'vault', name: '金库模拟考', q: mix(pick).map(q => q.id)});
}
function track() {
  if (run.mode !== 'level') return '';
  const x = [30, 232, 452, 690][3 - run.doors];
  return `<svg class="track" viewBox="0 0 1000 150" role="img" aria-label="还剩 ${run.doors} 道门"><path d="M0 128h1000v22H0z" fill="var(--wall2)"/><path d="M0 0h1000v12H0z" fill="var(--wall2)"/>
  ${[60, 280, 500, 720].map(x => `<path d="M${x + 60} 12l-46 116h120L${x + 88} 12z" fill="#ffe08a" opacity=".16"/><path d="M${x + 54} 12h40v7H${x + 54}z" fill="#ffe08a"/>`).join('')}
  ${[[190, 3], [410, 2], [630, 1]].map(([x, n]) => run.doors >= n ? `<path d="M${x} 26h46v102H${x}z" fill="#c9912b"/><path d="M${x + 5} 32h36v96H${x + 5}z" fill="#ffcd38"/><path d="M${x + 11} 40h24v28H${x + 11}zM${x + 11} 76h24v42H${x + 11}z" fill="#c9912b"/><circle cx="${x + 35}" cy="72" r="4" fill="#10292d"/>` : `<path d="M${x} 26h46v102h-6V32H${x + 6}v96H${x}z" fill="#c9912b"/><path d="M${x + 4} 128l60-10 6 10z" fill="#ffcd38"/>`).join('')}
  ${dial(912, 72, 54)}<g id="thief" style="transform:translate(${x}px,14px)"><g transform="scale(.76)">${THIEF}</g></g></svg>`;
}
function ask() {
  const q = QB[run.q[run.i]], n = run.q.length, vault = run.mode === 'vault';
  let tries = 0, hinted = false;
  document.body.classList.toggle('nozh', !!S.nozh);
  app.innerHTML = `${track()}<article class="card ${run.mode === 'level' ? '' : 'solo'}"><div class="meta"><span>${run.name} · 第 ${run.i + 1} / ${n} 题${run.mode === 'level' ? '' : ' · 第 ' + q.l.f.ch + ' 章'}</span><span class="row"><button id="zh">${S.nozh ? '显示' : '隐藏'}中文提示</button><button data-home>退出</button></span></div>
  <h1 class="q" tabindex="-1">${R(q.q)}</h1><p class="z">${R(q.z)}</p><div class="body"></div><div class="row ctl"></div><div id="fb" role="status"></div></article>`;
  const box = $('.body'), ctl = $('.ctl'), fb = $('#fb');
  $('#zh').onclick = e => { S.nozh = S.nozh ? 0 : 1; S.zt = Date.now(); save(); document.body.classList.toggle('nozh', !!S.nozh); e.target.textContent = (S.nozh ? '显示' : '隐藏') + '中文提示'; };
  const T = TYPES[q.t](box, q, () => check());
  ctl.innerHTML = `${T.auto ? '' : `<button class="btn" id="chk">${T.label || '检查'}</button>`}${q.h && !vault ? '<button class="btn alt" id="hint">提示</button>' : ''}`;
  if ($('#chk')) $('#chk').onclick = () => check();
  if ($('#hint')) $('#hint').onclick = e => { hinted = true; fb.innerHTML = `<div class="fb tip">${R(q.h)}</div>`; e.target.disabled = true; };
  function check() {
    const m = T.missing && T.missing();
    if (m) { fb.innerHTML = `<div class="fb tip">${m}</div>`; return; }
    const r = T.grade();                                            // {ok, bad: 错几处, multi: 能不能再改一次}
    if (!r.ok && r.multi && !tries && !vault) { tries = 1; T.flag(); fb.innerHTML = `<div class="fb no">有 ${r.bad} 处不对，已经标出来了。再改一次，还来得及。</div>`; return; }
    T.show(); done(r.ok);
  }
  function done(ok) {
    record(q.id, ok); run.res.push([q.id, ok]);
    if (ok) { if (tries || hinted) run.slip++; }
    else { run.miss++; if (!run.wrong.includes(q.id)) run.wrong.push(q.id); if (run.mode === 'level') run.doors--; if (run.mode !== 'vault') run.q.push(q.id); }
    const dead = run.mode === 'level' && run.doors <= 0; run.i++;
    snap();
    const last = dead || run.i >= run.q.length;
    ctl.innerHTML = `<button class="btn" id="nx">${dead ? '看看哪里失守' : last ? '看结果' : '下一题'}</button>`;
    if (vault) { fb.innerHTML = `<div class="fb tip">已记录。</div>`; $$('.right,.wrong,.r,.w', box).forEach(e => e.classList.remove('right', 'wrong', 'r', 'w')); $$('.fix', box).forEach(e => e.remove()); }
    else {
      fb.innerHTML = `<div class="fb ${ok ? '' : 'no'}"><b class="v">${ok ? (tries ? '改对了，门守住了' : '守住了') : dead ? '小偷进了金库' : run.mode === 'level' ? '一道门被撞开了' : '还不对'}</b><p>${R(q.y)}</p><p class="small">${q.ref ? '参考答案，讲义没有给官方答案。' : ''}<a href="${notes(q.l.f.ch)}">讲义第 ${q.l.f.ch} 章</a>，slides ${q.s}${ok ? '' : dead ? '' : '。这道题稍后会再出现一次。'}</p></div>`;
      if (!ok && run.mode === 'level') { const t = $('.track'); t.outerHTML = track(); $('.track').classList.add('shake'); }
    }
    $('#nx').onclick = () => { if (last) finish(dead); else ask(); scrollTo(0, 0); }; $('#nx').focus({preventScroll: true});
    if (!vault) fb.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  }
}
const wrongList = ids => ids.length ? `<ul class="list">${ids.map(k => `<li><b>${R(QB[k].q)}</b><br>${R(QB[k].y)} <span class="small">slides ${QB[k].s}</span></li>`).join('')}</ul>` : '';
function finish(dead) {
  const r = run; run = null; view = {v: 'end'}; let h;
  if (r.mode === 'level') {
    const st = dead ? 0 : r.miss ? (r.miss > 1 ? 1 : 2) : r.slip ? 2 : 3, i = LEVELS.findIndex(l => l.id === r.lv), nx = LEVELS[i + 1];
    if (st) { S.st[r.lv] = Math.max(S.st[r.lv] || 0, st); save(); }
    h = dead ? `<h1>金库失守</h1><p>三道门都被撞开了。看完下面这几题，再来一次。</p><div class="row"><button class="btn" data-l="${r.lv}">再守一次</button><button class="btn alt" data-home>回到银行</button></div>`
      : `<h1>${r.name}，守住了</h1>${stars(st)}<p>${st === 3 ? '全对，没用提示。' : st === 2 ? '只差一点，三颗星需要一次全对、不看提示。' : '过关了，错的题会进复习。'}</p><div class="row">${nx ? `<button class="btn" data-l="${nx.id}">下一关：${nx.zh}</button>` : '<button class="btn" data-vault>去金库模拟考</button>'}${st < 3 ? `<button class="btn alt" data-l="${r.lv}">再来一次</button>` : ''}<button class="btn alt" data-home>回到银行</button></div>`;
  } else if (r.mode === 'vault') {
    const ok = r.res.filter(x => x[1]).length, of = r.res.length;
    if (!S.vault || ok > S.vault.ok) { S.vault = {ok, of, d: day()}; save(); }
    h = `<h1>${ok} / ${of}</h1><p>${ok === of ? '一题没错，金库安全。' : '下面是每章的情况，再往下是错题解析。'}</p><div class="bars">${FLOORS.map(f => { const a = r.res.filter(x => QB[x[0]].l.f === f), k = a.filter(x => x[1]).length; return a.length ? `<div><span>第 ${f.ch} 章</span><i><u style="width:${k / a.length * 100}%"></u></i><span>${k} / ${a.length}</span></div>` : ''; }).join('')}</div><div class="row"><button class="btn" data-vault>再考一次</button><button class="btn alt" data-home>回到银行</button></div>`;
  } else h = `<h1>巡逻结束</h1><p>${r.wrong.length ? `有 ${r.wrong.length} 题一开始没答对，明天会再来。` : '全部答对。'}</p><div class="row"><button class="btn" data-home>回到银行</button></div>`;
  app.innerHTML = `<article class="card solo end">${h}${wrongList(r.wrong)}</article>`; snap(); $('h1').tabIndex = -1; $('h1').focus({preventScroll: true});
}

/* ---------- 复习与错题 ---------- */
function review() {
  if (due().length) return startSet(due(), '巡逻复习');
  view = {v: 'rev'}; run = null; const nx = Object.keys(S.q).filter(k => QB[k]).map(k => S.q[k].due).sort()[0];
  app.innerHTML = `<article class="card solo"><h1>今天没有要复习的</h1><p>${nx ? `下一次是 ${nx}。` : '做过的题会自动排进来。'}答对的题隔 1、3、7、14、30 天再出现，间隔越来越长；答错就从头开始。</p><button class="btn" data-home>回到银行</button></article>`;
}
function mistakes() {
  view = {v: 'bad'}; run = null; const b = bad();
  app.innerHTML = `<article class="card solo"><h1>错题</h1><p>${b.length ? `还有 ${b.length} 题没改对，重做答对后就会从这里消失。` : '现在没有错题。'}</p><div class="row">${b.length ? '<button class="btn" data-badrun>重做错题</button>' : ''}<button class="btn alt" data-home>回到银行</button></div>${b.length ? `<ul class="list">${b.map(k => `<li><b>${R(QB[k].q)}</b><br><span class="small">第 ${QB[k].l.f.ch} 章 · ${QB[k].l.zh} · 错过 ${S.q[k].bad} 次 · slides ${QB[k].s}</span></li>`).join('')}</ul>` : ''}</article>`;
}

/* ---------- 题型 ----------
   每个题型返回 {grade, show, flag?, missing?, auto?}。grade 只判断，show 显示正确答案并锁住，flag 只标出错的地方。 */
const lock = box => $$('button,select,input', box).forEach(b => b.disabled = true);
const TYPES = {
  mc(box, q, go) {
    let sel = -1; const o = mix(q.o.map((t, i) => [t, i]));
    box.innerHTML = `<div class="opts">${o.map(([t, i]) => `<button class="opt" data-i="${i}">${R(t)}</button>`).join('')}</div>`;
    box.onclick = e => { const b = e.target.closest('.opt'); if (b && !b.disabled) { sel = +b.dataset.i; b.setAttribute('aria-pressed', true); go(); } };
    return {auto: 1, grade: () => ({ok: sel === 0}), show() { $('[data-i="0"]', box).classList.add('right'); if (sel) $(`[data-i="${sel}"]`, box).classList.add('wrong'); lock(box); }};
  },
  ms(box, q) {
    const o = mix(q.ok.map(t => [t, 1]).concat(q.no.map(t => [t, 0])));
    box.innerHTML = `<div class="opts">${o.map(([t]) => `<button class="opt" aria-pressed="false">${R(t)}</button>`).join('')}</div>`;
    const B = $$('.opt', box), on = b => b.getAttribute('aria-pressed') === 'true';
    B.forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', !on(b)); b.classList.remove('wrong'); });
    const off = () => B.filter((b, i) => on(b) !== !!o[i][1]);
    return {missing: () => B.some(on) ? '' : '至少选一个。', grade: () => ({ok: !off().length, bad: off().length}), show() { B.forEach((b, i) => { if (o[i][1]) b.classList.add('right'); else if (on(b)) b.classList.add('wrong'); }); lock(box); }};
  },
  sort(box, q) {
    const it = mix(q.i.map(([t, b], k) => ({t, b, k, at: -1}))); let sel = it[0].k, mark = false, end = false;
    const chip = x => `<button class="chip ${x.k === sel && !end ? 'sel' : ''} ${mark && x.at >= 0 ? (x.at === x.b ? (end ? 'right' : '') : 'wrong') : ''}" data-k="${x.k}">${R(x.t)}${end && x.at !== x.b ? `<span class="fix"><br>应为 ${R(q.b[x.b])}</span>` : ''}</button>`;
    const draw = f => {
      box.innerHTML = `<div class="pool">${it.filter(x => x.at < 0).map(chip).join('') || (end ? '' : '<span class="small">都放好了。点一张卡片，再点另一个框，可以换位置。</span>')}</div><div class="bins">${q.b.map((b, i) => `<div class="bin" data-b="${i}"><button class="bh" data-b="${i}">${R(b)}</button>${it.filter(x => x.at === i).map(chip).join('')}</div>`).join('')}</div>`;
      if (end) lock(box); else if (f) { const e = $(f, box); if (e) e.focus({preventScroll: true}); }
    };
    box.onclick = e => {
      if (end) return; const c = e.target.closest('.chip'), b = e.target.closest('[data-b]');
      if (c) { sel = +c.dataset.k; draw(`[data-k="${sel}"]`); }
      else if (b && sel != null) { it.find(x => x.k === sel).at = +b.dataset.b; mark = false; const n = it.find(x => x.at < 0); sel = n ? n.k : null; draw(n ? `[data-k="${sel}"]` : `.bh[data-b="${b.dataset.b}"]`); }
    };
    draw(); const off = () => it.filter(x => x.at !== x.b).length;
    return {missing: () => it.some(x => x.at < 0) ? '还有卡片没放：先点卡片，再点框。' : '', grade: () => ({ok: !off(), bad: off(), multi: 1}), flag() { mark = true; draw(); }, show() { mark = end = true; draw(); }};
  },
  order(box, q) {
    let a = mix(q.i.map((_, i) => i)), got = [], end = false; if (a.every((x, i) => x === i)) a.reverse();
    const draw = () => { box.innerHTML = `<ol class="ord">${got.map((k, i) => `<li><button data-x="${i}" class="${end ? (k === i ? 'right' : 'wrong') : ''}">${R(q.i[k])}</button></li>`).join('')}</ol><div class="pool">${a.filter(k => !got.includes(k)).map(k => `<button class="chip" data-k="${k}">${R(q.i[k])}</button>`).join('')}</div>${end && got.some((k, i) => k !== i) ? `<p class="fix">正确顺序：${q.i.map(R).join(' → ')}</p>` : end ? '' : '<p class="small">按顺序点。点已经排好的可以拿回来。</p>'}`; if (end) lock(box); };
    box.onclick = e => { if (end) return; const k = e.target.closest('[data-k]'), x = e.target.closest('[data-x]'); if (k) got.push(+k.dataset.k); else if (x) got.splice(+x.dataset.x, 1); else return; draw(); };
    draw(); return {missing: () => got.length < q.i.length ? '还没有排完。' : '', grade: () => ({ok: got.every((k, i) => k === i)}), show() { end = true; draw(); }};
  },
  fill(box, q) {
    const r = mix(q.r);
    box.innerHTML = `<div class="fills">${r.map(([t], i) => `<label><span>${R(t)}</span><select id="f${i}"><option value="">选一个</option>${q.op.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`).join('')}</div>`;
    const L = $$('label', box), s = $$('select', box), off = () => s.filter((e, i) => e.value !== r[i][1]).length;
    s.forEach((e, i) => e.onchange = () => L[i].classList.remove('wrong'));
    const flag = () => L.forEach((l, i) => l.classList.toggle('wrong', s[i].value !== r[i][1]));
    return {missing: () => s.some(e => !e.value) ? '还有空没填。' : '', grade: () => ({ok: !off(), bad: off(), multi: q.op.length > 2}), flag, show() { flag(); L.forEach((l, i) => { if (s[i].value === r[i][1]) l.classList.add('right'); else l.insertAdjacentHTML('beforeend', `<span class="fix">应为 ${R(r[i][1])}</span>`); }); lock(box); }};
  },
  line(box, q, go) {
    let sel = -1; box.innerHTML = `<div class="codebox">${q.c.map((c, i) => `<button data-i="${i}">${esc(c)}</button>`).join('')}</div>`;
    box.onclick = e => { const b = e.target.closest('[data-i]'); if (b && !b.disabled) { sel = +b.dataset.i; go(); } };
    return {auto: 1, grade: () => ({ok: sel === q.a}), show() { $(`[data-i="${q.a}"]`, box).classList.add('right'); if (sel !== q.a) $(`[data-i="${sel}"]`, box).classList.add('wrong'); lock(box); }};
  },
  /* 攻击树：第一次用讲义里的数值，之后每次随机出新的 */
  tree(box, q) {
    const first = !S.q[q.id], poss = q.m === 'poss', L = (n, p, c) => ({n, v: poss ? (first ? p : Math.random() < .42 ? 'P' : 'I') : first ? c : rnd(1, 14) * 10});
    const eav = {n: 'Eavesdrop', and: 1, k: [L('Listen to conversation', 'P', 20), L('Get target to state combo', 'I', 40)]};
    const get = {n: 'Get combo from target', k: [L('Threaten', 'I', 60), L('Blackmail', 'I', 100), eav, L('Bribe', 'P', 20)]};
    const learn = {n: 'Learn combo', k: [L('Find written combo', 'I', 75), get]};
    const root = {n: 'Open safe', k: [L('Pick lock', 'I', 30), learn, L('Cut open safe', 'P', 10), L('Install improperly', 'I', 100)]};
    const inner = [root, learn, get, eav];
    const calc = n => { if (n.k) { const v = n.k.map(calc); n.v = poss ? ((n.and ? v.every(x => x === 'P') : v.includes('P')) ? 'P' : 'I') : n.and ? v[0] + v[1] : Math.min(...v); } return n.v; };
    calc(root); const f = v => poss ? v : '$' + v + 'K', pick = q.m === 'pick';
    // 选攻击时：叶子可选，Eavesdrop 整个算一种攻击
    const can = n => pick && (n === eav || (!n.k && !eav.k.includes(n))), list = [];
    const node = n => { const i = list.push(n) - 1; return `<li>${can(n) ? `<button class="node pick" aria-pressed="false" data-n="${i}">${n.n}${n.and ? '<i>AND</i>' : `<span class="val">${f(n.v)}</span>`}</button>` : `<span class="node ${n.k ? 'in' : ''}" data-n="${i}">${n.n}${n.k ? `<i>${n.and ? 'AND' : 'OR'}</i>${pick ? '' : poss ? `<button class="tg" aria-label="${n.n}">?</button>` : `<span class="amt">$<input type="text" inputmode="numeric" id="t${i}" autocomplete="off" aria-label="${n.n}，千美元">K</span>`}` : `<span class="val">${f(n.v)}</span>`}</span>`}${n.k ? `<ul>${n.k.map(node).join('')}</ul>` : ''}</li>`; };
    box.innerHTML = `<ul class="tree">${node(root)}</ul>${first ? '' : '<p class="small">这次的数值是随机的，和讲义不同。</p>'}`;
    const el = n => $(`[data-n="${list.indexOf(n)}"]`, box), items = pick ? list.filter(can) : inner;
    if (pick) items.forEach(n => el(n).onclick = () => el(n).setAttribute('aria-pressed', el(n).getAttribute('aria-pressed') !== 'true'));
    else inner.forEach(n => { if (poss) $('.tg', el(n)).onclick = e => { const b = e.currentTarget; b.textContent = b.textContent === 'P' ? 'I' : 'P'; el(n).classList.remove('wrong'); }; else $('input', el(n)).oninput = () => el(n).classList.remove('wrong'); });
    const got = n => pick ? el(n).getAttribute('aria-pressed') === 'true' : poss ? $('.tg', el(n)).textContent : $('input', el(n)).value.trim() === '' ? '' : +$('input', el(n)).value.replace(/[$kK\s]/g, '');
    const want = n => pick ? n.v < 100 : n.v, off = () => items.filter(n => got(n) !== want(n)), flag = () => items.forEach(n => el(n).classList.toggle('wrong', got(n) !== want(n)));
    return {missing: () => pick ? '' : items.some(n => got(n) === '?' || got(n) === '') ? '四个内部节点都要填。' : '', grade: () => ({ok: !off().length, bad: off().length, multi: 1}), flag,
      show() { flag(); items.forEach(n => { if (got(n) === want(n)) { if (!pick || want(n)) el(n).classList.add('right'); } else el(n).insertAdjacentHTML('afterend', `<span class="fix"> ${pick ? (want(n) ? '应选，' : '不该选，') + f(n.v) : '应为 ' + f(n.v)}</span>`); }); lock(box); }};
  },
  dfd(box, q) {
    const N = {users: 'Users', libs: 'Librarians', b1: 'User / web server boundary', b2: 'Web server / database boundary', site: 'Library website', db: 'Library database', pages: 'Web pages', files: 'Database files'};
    const g = (k, s) => `<g data-e="${k}" role="button" tabindex="0" aria-pressed="false" aria-label="${N[k]}">${s}</g>`, circ = (y, a, b) => `<circle class="sh" cx="225" cy="${y}" r="47"/><circle cx="225" cy="${y}" r="40" fill="none" stroke="var(--ink)" stroke-width="2"/><text class="in" x="225" y="${y - 2}">${a}</text><text class="in" x="225" y="${y + 16}">${b}</text>`;
    const store = (x, y, a, b) => `<path class="sh" style="stroke:none" d="M${x} ${y - 24}h92v48h-92z"/><path d="M${x} ${y - 24}h92M${x} ${y + 24}h92" stroke="var(--ink)" stroke-width="3"/><text class="in" x="${x + 46}" y="${y - 2}">${a}</text><text class="in" x="${x + 46}" y="${y + 16}">${b}</text>`;
    box.innerHTML = `<svg class="dfd" viewBox="0 0 420 420" role="group" aria-label="大学图书馆网站的数据流图"><defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--dim)"/></marker></defs>
    <g class="fl" marker-end="url(#ar)">${['M92 56L188 157', 'M200 148L112 56', 'M330 56L254 146', 'M264 156L352 56', 'M106 186H176', 'M212 233V304', 'M240 304V233', 'M271 342H318', 'M320 360H270'].map(d => `<path d="${d}" marker-end="url(#ar)"/>`).join('')}</g>
    ${g('b1', '<path class="bd" d="M4 100H416"/><path class="hit" d="M4 100H416"/>')}${g('b2', '<path class="bd" d="M4 268H416"/><path class="hit" d="M4 268H416"/>')}
    <text x="225" y="88" style="font-size:15px">Requests / responses</text><text x="318" y="258" style="font-size:15px">SQL query calls, data</text>
    ${g('users', '<rect class="sh" x="30" y="10" width="124" height="46"/><text class="in" x="92" y="39">Users</text>')}${g('libs', '<rect class="sh" x="284" y="10" width="124" height="46"/><text class="in" x="346" y="39">Librarians</text>')}
    ${g('site', circ(186, 'Library', 'website'))}${g('db', circ(351, 'Library', 'database'))}${g('pages', store(12, 186, 'Web', 'pages'))}${g('files', store(320, 351, 'Database', 'files'))}</svg><p class="small" id="pk">点图里的元素选中，再点一次取消。</p>`;
    let end = false; const G = $$('[data-e]', box), on = e => e.getAttribute('aria-pressed') === 'true', off = () => G.filter(e => on(e) !== q.a.includes(e.dataset.e));
    const tap = e => { if (end) return; e.setAttribute('aria-pressed', !on(e)); e.classList.remove('w'); $('#pk', box).textContent = '已选：' + (G.filter(on).map(e => N[e.dataset.e]).join('、') || '无'); };
    G.forEach(e => { e.onclick = () => tap(e); e.onkeydown = k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); tap(e); } }; });
    return {missing: () => G.some(on) ? '' : '先在图上点选。', grade: () => ({ok: !off().length, bad: off().length}), show() { end = true; G.forEach(e => e.classList.add(q.a.includes(e.dataset.e) ? 'r' : on(e) ? 'w' : 'n')); }};
  },
  say(box, q) {
    let open = false; const T = {label: '我答完了，对要点', missing() { if (open) return ''; open = true; box.innerHTML = `<p>你的答案里提到了哪几点？勾上。漏一点也算过。</p><div class="pts">${q.p.map((p, i) => `<label for="p${i}"><input type="checkbox" id="p${i}">${R(p)}</label>`).join('')}</div>`; $('#chk').textContent = '勾好了'; return '对自己诚实一点，考试时没有提示。'; },
      grade: () => ({ok: $$('input:checked', box).length >= q.p.length - 1}), show() { lock(box); }};
    box.innerHTML = '<p class="small">用英文说出来或写在纸上，再点下面的按钮。</p>'; return T;
  }
};

/* ---------- 启动 ---------- */
// 一关没做完就去看讲义，回来接着做
const hot = window.claude?.hot, snap = () => { hot?.snapshot?.(() => ({view, run})); try { run ? sessionStorage.setItem('vault-run', JSON.stringify({run})) : sessionStorage.removeItem('vault-run'); } catch (e) {} };
$('#home').onclick = () => { home(); snap(); }; $('#navRev').onclick = review; $('#navBad').onclick = mistakes;
const start = d => { badges(); if (!d?.run) try { d = JSON.parse(sessionStorage.getItem('vault-run')) || d; } catch (e) {} if (d?.run?.q?.every(k => QB[k]) && d.run.i < d.run.q.length && !(d.run.mode === 'level' && d.run.doors < 1)) { run = d.run; view = {v: 'run'}; ask(); } else home(); snap(); connect(); };
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}

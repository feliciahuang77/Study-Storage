"use strict";
/* =========================================================
   ⚔️ 代数地牢 Algebra Dungeon。玩法和 IT-Law 的法条地牢一样：
   每题一只怪，5 点灵火，连对 5 题回 1 点，最后一题是 Boss（×2 分）；
   错题存在 localStorage（alg_dg_wrong），复仇时连对 2 次移出。
   题库：bank.js 由 build_bank.py 从网站自动导出；traps.js 手写；calc.js 现场随机出题。
   每道题都能由一个字符串 key 重新生成（make），错题本只存 key，所以网站更新后错题也跟着更新。
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const arR=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- 文字 → HTML ---------- */
const H=s=>String(s||"").replace(/⟦(\d+)⟧/g,(_,n)=>BANK.F[n]);                       // 网站导出的 HTML
const tex=(s,d)=>katex.renderToString(s,{displayMode:d,throwOnError:false});
const R=s=>String(s||"").replace(/\s?\/\/ ([\s\S]+)$/,(_,z)=>`<span class="zhn">${z}</span>`)   // 带 $TeX$ 的文字，“ // ”后面是中文
  .replace(/\$\$([\s\S]+?)\$\$/g,(_,m)=>tex(m,true)).replace(/\$([^$]+?)\$/g,(_,m)=>tex(m,false)).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");
const zhn=s=>s?`<span class="zhn">${s}</span>`:"";
const duo=(en,zh)=>H(en)+zhn(H(zh));

/* ---------- 楼层（出题范围） ---------- */
const FLOORS=[["0","0 群环域"],["1a","1.1–1.3 多项式与簇"],["1b","1.4–1.5 理想"],["2a","2.1–2.2 序与除法"],["2b","2.3–2.4 Hilbert"],["2c","2.5–2.6 Buchberger"],["3a","3.1–3.2 消元与结式"],["E","数学英语"],
  ["3b","3.3 延拓",1],["4","4–5 零点定理与应用",1],["L","线性代数工具",1],["C","密码学",1]];   // 第三项 1 = 还没讲到或选学，默认不出题
const FNAME=Object.fromEntries(FLOORS),ALL=FLOORS.map(f=>f[0]),DONE=FLOORS.filter(f=>!f[2]).map(f=>f[0]);

/* =========================================================
   题目：key → 题。type: mc 选择 / num 填数 / self 自己打分
   ========================================================= */
const by=a=>Object.fromEntries(a.map(x=>[x.k,x]));
const T=by(BANK.term),S=by(BANK.sym),P=by(BANK.proof),SE=by(BANK.self),MI=by(BANK.mine),QZ=by(BANK.quiz),TR=by(TRAPS),TO=by(TOOLS);
const plain=h=>String(h).replace(/⟦\d+⟧/g,"◆").replace(/<[^>]+>/g," ").replace(/&\w+;/g," ").replace(/\s+/g," ").trim();
const parts=s=>plain(s).toLowerCase().split(/[\/、,，;；()（）]|\bor\b/).map(x=>x.trim()).filter(x=>x.length>1);
const alike=(a,b)=>{const p=[...parts(a.en),...parts(a.zh)],q=new Set([...parts(b.en),...parts(b.zh)]);return p.some(x=>q.has(x))};
/* 定义里如果直接出现了这个词，就挖掉，免得送分 */
function mask(h,t){const E=parts(t.en).filter(x=>/^[a-z][\w' -]+$/.test(x)),Z=parts(t.zh).filter(x=>/^[\u4e00-\u9fff]{2,}$/.test(x));
  E.sort((a,b)=>b.length-a.length).forEach(x=>{h=h.replace(new RegExp("\\b"+x.replace(/ /g,"\\s")+"(s|es)?\\b(?![^<]*>)","gi"),"＿＿")});Z.sort((a,b)=>b.length-a.length).forEach(x=>{h=h.split(x).join("＿＿")});return h}
const first=s=>{const i=s.indexOf("。");return i>=10?s.slice(0,i+1):s};
/* 从 pool 里挑 n 个干扰项：先挑 near 的，文字不能重复 */
function others(pool,near,txt,ans,n=3){const o=[],seen=new Set([txt(ans)]);for(const x of [...shuffle(pool.filter(near)),...shuffle(pool)]){if(o.length>=n)break;const t=txt(x);if(!t||seen.has(t))continue;seen.add(t);o.push(x)}return o}
const mc=(ans,wrong,h)=>[{h:h(ans),ok:1},...wrong.map(x=>({h:h(x)}))];
const thm=p=>THM[p.k]?`${H(p.t).replace(/ 引理 [\d.]+$| 命题 [\d.]+$/,"")}${zhn(THM[p.k])}`:H(p.t);
/* 标题里只有编号的定理，补一句它说了什么 */
const THM={"b-1-1-9":"$f=g$ 作为多项式 ⇔ 作为函数处处相等（$k$ 无限）","b-1-4-3":"$\\langle f_1,\\dots,f_s\\rangle$ 确实是理想","b-1-4-6":"生成同一个理想 ⇒ 簇相同","b-1-4-8":"$I(X)$ 是理想","b-1-4-11":"簇越小，理想越大；$I(V)=I(W)$ ⇒ $V=W$",
  "b-1-5-3":"$n$ 次多项式最多有 $n$ 个根","b-1-5-9":"多个多项式的 $\\gcd$","b-2-1-6":"lex、grlex、grevlex 是单项式序","b-2-1-8":"乘积与和的多重次数","b-2-3-6":"两个单项式理想什么时候相同","b-2-4-3":"$\\langle\\mathrm{LT}(I)\\rangle$ 由有限个首项生成","b-2-4-17":"多项式映射在 Zariski 拓扑下连续"};
for(const k in THM)THM[k]=R(THM[k]);
const nextable=p=>p.st.map((s,i)=>i).filter(i=>i&&p.st[i][0]==="⇒"&&plain(p.st[i][1]).length>=5);

const GEN={
 term:{tag:"📖 术语",ks:()=>BANK.term,make(id){const t=T[id];if(!t)return;
   return{c:t.c,p:`<div>${mask(H(t.d),t)}</div>`,sub:"这句英文定义说的是哪个词？",type:"mc",opts:mc(t,others(BANK.term.filter(x=>!alike(x,t)),x=>x.g===t.g,x=>plain(x.en),t),x=>duo(x.en,x.zh)),show:duo(t.en,t.zh),why:`<p>${H(t.dz)}</p>${t.ex?`<p>${H(t.ex)}</p>`:""}`,u:t.u}}},
 rterm:{tag:"📖 术语",ks:()=>BANK.term,make(id){const t=T[id];if(!t)return;const h=x=>mask(H(first(x.dz)),x);
   return{c:t.c,p:`<div>${H(t.en)}</div>`,sub:"这个英文词是什么意思？",type:"mc",long:1,opts:mc(t,others(BANK.term.filter(x=>!alike(x,t)),x=>x.g===t.g,x=>plain(first(x.dz)),t),h),show:duo(t.en,t.zh),why:`<p>${H(t.d)}</p><p>${H(t.dz)}</p>${t.ex?`<p>${H(t.ex)}</p>`:""}`,u:t.u}}},
 sym:{tag:"🔣 符号",ks:()=>BANK.sym,make(id){const s=S[id];if(!s)return;
   return{c:s.c,p:`<span class="symbig">${H(s.s)}</span>`,sub:"这个符号是什么意思？",type:"mc",long:1,opts:mc(s,others(BANK.sym.filter(x=>x.s!==s.s),x=>x.g===s.g,x=>H(x.zh),s),x=>H(x.zh)),show:H(s.zh),why:`<p>读作 <b>${H(s.r)}</b></p>${s.ex?`<p>例：${H(s.ex)}</p>`:""}`,u:s.u}}},
 rsym:{tag:"🔣 符号",ks:()=>BANK.sym,make(id){const s=S[id];if(!s)return;
   return{c:s.c,p:`<div>${H(s.r)}${zhn(H(s.zh))}</div>`,sub:"该写哪个符号？",type:"mc",opts:mc(s,others(BANK.sym.filter(x=>H(x.zh)!==H(s.zh)),x=>x.g===s.g,x=>H(x.s),s),x=>H(x.s)),show:H(s.s),why:s.ex?`<p>例：${H(s.ex)}</p>`:"",u:s.u}}},
 pw:{tag:"🧭 证明思路",ks:()=>BANK.proof,make(id){const p=P[id];if(!p)return;
   return{c:p.c,p:`<div>${H(p.zh)}</div>`,sub:"这是哪个定理的证明思路？",type:"mc",long:1,opts:mc(p,others(BANK.proof,x=>x.c===p.c,x=>x.t,p),thm),show:thm(p),why:`<p>${H(p.en)}</p>`,u:p.u}}},
 pn:{tag:"🧭 证明下一步",ks:()=>BANK.proof.flatMap(p=>nextable(p).map(i=>({k:p.k+"~"+i,c:p.c}))),make(id){const [k,n]=id.split("~"),p=P[k],i=+n;if(!p||!nextable(p).includes(i))return;
   const pool=BANK.proof.filter(x=>x.k!==k).flatMap(x=>nextable(x).map(j=>({c:x.c,h:x.st[j][1]}))),a={h:p.st[i][1]},L=a.h.length;
   return{c:p.c,p:`<div>${thm(p)}</div><ul class="steps">${p.st.slice(Math.max(0,i-3),i).map(s=>`<li>${s[0]==="⇒"?"⇒ ":""}${H(s[1])}</li>`).join("")}<li class="next">⇒ ？</li></ul>`,sub:"证明的下一步是什么？",type:"mc",long:1,opts:mc(a,others(pool,x=>x.c===p.c&&Math.abs(x.h.length-L)<25,x=>x.h,a),x=>H(x.h)),show:H(a.h),why:`<p>${H(p.zh)}</p><p>${H(p.en)}</p>`,u:p.u}}},
 po:{tag:"🎤 口试 · 证明",ks:()=>BANK.proof,make(id){const p=P[id];if(!p)return;return{c:p.c,p:`<div>${thm(p)}</div>`,sub:"像口试一样，用英语大声讲出证明思路，再对答案",type:"self",show:thm(p),why:`<p>${H(p.en)}</p><p>${H(p.zh)}</p>`,u:p.u}}},
 self:{tag:"🎤 口试 · 自测题",ks:()=>BANK.self,make(id){const q=SE[id];if(!q)return;return{c:q.c,p:`<div>${duo(q.q,q.qz)}</div>`,sub:"先自己说出答案，再对照、打分",type:"self",show:H(q.q),why:`<p>${H(q.a)}</p><p>${H(q.az)}</p>`,u:q.u}}},
 mine:{tag:"❓ 你问过的问题",ks:()=>BANK.mine,make(id){const q=MI[id];if(!q)return;return{c:q.c,tag:`❓ 你问过的问题 ${q.n}`,p:`<div>${duo(q.q,q.qz)}</div>`,sub:"现在你能自己答上来了吗？",type:"self",show:H(q.q),why:`${H(q.az)}<details><summary>English</summary>${H(q.a)}</details>`,u:q.u}}},
 quiz:{tag:"✏️ 小题",ks:()=>BANK.quiz,make(id){const q=QZ[id];if(!q)return;const b={c:q.c,p:`<div>${R(q.q)}</div>`,why:`<p>${R(q.w)}</p>`,u:q.u};
   if(q.t==="num")return Object.assign(b,{type:"num",ans:q.a,show:q.a.map(frac).join(",　")});
   return Object.assign(b,{type:"mc",opts:q.o.map((o,i)=>({h:R(o),ok:+(i===q.a)})),show:R(q.o[q.a])})}},
 trap:{tag:"⚠️ 陷阱判断",ks:()=>TRAPS,make(id){const x=TR[id];if(!x)return;return{c:x.c,p:`<div>${R(x.s)}</div>`,sub:"对还是错？",type:"mc",fixed:1,two:1,opts:[{h:"✓ 对",ok:x.a},{h:"✗ 错",ok:+!x.a}],show:x.a?"对":"错",why:`<p>${R(x.why)}</p>`}}},
 tool:{tag:"🛠️ 用哪个工具",ks:()=>TOOLS,make(id){const x=TO[id];if(!x)return;return{c:x.c,p:`<div>${R(x.q)}</div>`,type:"mc",long:1,opts:x.o.map((o,i)=>({h:R(o),ok:+!i})),show:R(x.o[0]),why:`<p>${R(x.why)}</p>`}}},
 calc:{tag:"🧮 算一算",ks:()=>Object.keys(CALC).map(n=>({k:n+"~"+(1+Math.floor(Math.random()*99999)),c:CALC[n].c})),make(id){const [n,s]=id.split("~");if(!CALC[n])return;const q=CALC[n].make(+s),b={c:CALC[n].c,p:`<div>${R(q.q)}</div>`,why:`<p>${R(q.why)}</p>`};
   if(q.ans)return Object.assign(b,{type:"num",ans:q.ans,show:q.ans.join(", ")});return Object.assign(b,{type:"mc",fixed:q.fixed,opts:q.opts.map(o=>({h:R(o),ok:+(o===q.a)})),show:R(q.a)})}}
};
const frac=a=>{for(let d=1;d<20;d++)if(Math.abs(a*d-Math.round(a*d))<1e-9)return d===1?String(a):`${Math.round(a*d)}/${d}`;return String(a)};
function make(key){const i=key.indexOf(":"),g=key.slice(0,i);const G=GEN[g];const q=G&&G.make(key.slice(i+1));if(!q)return null;q.k=key;q.g=g;q.tag=q.tag||G.tag;if(q.opts&&!q.fixed)q.opts=shuffle(q.opts);return q}
const inLes=c=>AR.les.includes(c);

const AR_MODES={
 mix:{e:"⚔️",t:"混合试炼",d:"定义 · 符号 · 证明 · 计算 · 陷阱 · 小题，什么都有一点",g:{term:2,rterm:2,sym:1,rsym:1,pw:2,pn:2,quiz:5,trap:3,tool:2,calc:4,self:1}},
 defn:{e:"📖",t:"定义与符号",d:"看英文定义认词，看词选意思，认符号",g:{term:3,rterm:3,sym:2,rsym:2}},
 proof:{e:"🧭",t:"证明试炼",d:"认出这是谁的证明，选出下一步，决定用哪个工具",g:{pw:3,pn:4,tool:2}},
 calc:{e:"🧮",t:"动手算",d:"首项、lcm、S-多项式、余数、结式……随机出题，每轮都是新题",g:{calc:7,quiz:2}},
 trap:{e:"⚠️",t:"陷阱判断",d:"看起来对的话，哪里错了？附反例",g:{trap:1}},
 oral:{e:"🎤",t:"口试演练",d:"自测题、你问过的问题、讲证明：先大声说，再对答案自己打分",g:{self:3,mine:2,po:3}},
 review:{e:"📕",t:"错题复仇",d:"只打你做错过的题，连对 2 次就移出错题本"}};

/* =========================================================
   状态 · 错题本
   ========================================================= */
const AR={mode:"mix",len:20,q:[],i:0,hp:5,combo:0,maxc:0,pts:0,ok:0,miss:[],answered:false,review:false,tm:[],vvRaf:0,cur:null,quit:0,les:null,view:"home"};
AR.les=(l=>Array.isArray(l)&&l.filter(x=>ALL.includes(x)).length?l.filter(x=>ALL.includes(x)):DONE.slice())(store.get("alg_dg_les",null));
AR.len=store.get("alg_dg_len",20);
const AR_HP=5;
function arLater(f,ms){AR.tm.push(setTimeout(f,ms))}
function arClear(){AR.tm.forEach(clearTimeout);AR.tm=[]}
const arLog=()=>store.get("alg_dg_wrong",{});
const arLogSave=l=>store.set("alg_dg_wrong",l);
function arLogAdd(q){const l=arLog(),e=l[q.k]||{n:0};e.n++;e.s=0;e.t=Date.now();l[q.k]=e;arLogSave(l)}
function arLogHit(q){const l=arLog(),e=l[q.k];if(!e)return false;e.s=(e.s||0)+1;const gone=e.s>=2;if(gone)delete l[q.k];arLogSave(l);return gone}
/* 还能生成的错题，错得多的在前 */
function arLogList(){const l=arLog();return Object.keys(l).map(k=>({k,n:l[k].n,s:l[k].s,t:l[k].t,q:make(k)})).filter(e=>e.q).sort((a,b)=>b.n-a.n||b.t-a.t)}
const arStats=()=>store.get("alg_dg_stats",{best:0,runs:0,wins:0});

function arBuild(mode,len){
  if(mode==="review")return shuffle(arLogList().slice(0,Math.max(len,40))).slice(0,len).map(e=>e.q);
  const g=AR_MODES[mode].g,out=[],seen=new Set(),old=shuffle(arLogList().filter(e=>g[e.q.g]&&inLes(e.q.c))).slice(0,Math.min(3,Math.floor(len/7)));
  const subj=k=>k.replace(/^(r?term|r?sym|p[won]):/,m=>m.includes("term")?"T":m.includes("sym")?"S":"P").replace(/^(P.*)~\d+$/,"$1");   // 同一个词、同一个证明一轮只考一次
  old.forEach(e=>{seen.add(subj(e.k));e.q.old=1;out.push(e.q)});
  const pool={};for(const k in g)if(k!=="calc")pool[k]=shuffle(GEN[k].ks().filter(x=>inLes(x.c)).map(x=>k+":"+x.k));
  const bag=()=>Object.keys(g).filter(k=>k==="calc"?GEN.calc.ks().some(x=>inLes(x.c)):pool[k].length).flatMap(k=>Array(g[k]).fill(k));
  let b=bag();while(out.length<len&&b.length){const k=arR(b);let key;
    if(k==="calc")key="calc:"+arR(GEN.calc.ks().filter(x=>inLes(x.c))).k;else{key=pool[k].pop();if(!pool[k].length)b=bag()}
    if(seen.has(subj(key)))continue;const q=make(key);if(!q)continue;seen.add(subj(key));out.push(q)}
  const r=shuffle(out),i=r.findIndex(q=>["pn","pw","tool","po"].includes(q.g));if(i>=0)r.push(r.splice(i,1)[0]);   // Boss 是口试官：尽量留一道证明题
  return r}

/* =========================================================
   视口 · 打开
   ========================================================= */
function arVV(){cancelAnimationFrame(AR.vvRaf);AR.vvRaf=requestAnimationFrame(()=>{const vv=window.visualViewport,h=vv?vv.height:innerHeight,t=vv?Math.max(0,vv.offsetTop):0,r=document.documentElement.style;r.setProperty("--vvh",Math.round(h)+"px");r.setProperty("--vvt",Math.round(t)+"px");
  $("#arena").classList.toggle("kb",!!vv&&(innerHeight-h>120||(document.activeElement===$("#arIn")&&matchMedia("(pointer:coarse)").matches&&h<innerHeight*.8)))})}
if(window.visualViewport){visualViewport.addEventListener("resize",arVV);visualViewport.addEventListener("scroll",arVV)}addEventListener("resize",arVV);
function arSet(s){const el=$("#arena");el.dataset.s=s;el.classList.toggle("review",s==="play"&&AR.review);$("#arMain").scrollTop=0;AR.view=s}
window.SSNotesPage=()=>"index.html#"+AR.view;
function notesPaint(){try{window.SSNotes&&window.SSNotes.paint()}catch(e){}}

function arInit(){const d=$("#arena");document.documentElement.classList.add("ar-lock");d.classList.add("open");
  $("#arBg").innerHTML=Array.from({length:16},(_,k)=>`<i class="ar-ember" style="left:${(k*61)%100}%;--dx:${(k%2?1:-1)*(10+k*3)}px;animation-duration:${7+(k*37)%9}s;animation-delay:${-(k*1.7)%9}s;transform:scale(${.5+(k%4)*.25})"></i>`).join("");
  $("#arX").onclick=()=>{const s=d.dataset.s;if(s==="play"&&AR.i>0&&Date.now()-AR.quit>3000){AR.quit=Date.now();arBanner("再按一次 ✕ 离开");return}if(s==="home")location.href="../index.html";else arHome()};
  $("#arForm").onsubmit=e=>{e.preventDefault();if(AR.answered)arNextQ();else arCheckIn()};
  $("#arIn").addEventListener("focus",()=>{arVV();setTimeout(arVV,350)});$("#arIn").addEventListener("blur",()=>setTimeout(arVV,100));
  $("#arNext").onclick=()=>arNextQ();
  document.addEventListener("keydown",e=>{if(d.dataset.s!=="play"||e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.closest&&e.target.closest("textarea,input,summary,a,.npanel,.nmodal"))return;
    if(AR.answered){if(e.key==="Enter"||e.key===" "){e.preventDefault();arNextQ()}return}const k=+e.key;if(k>=1&&k<=6){const b=$$("#arOpts .ar-opt")[k-1];b&&b.click()}});
  arVV()}

/* ---------- 营地（主页） ---------- */
const sameSet=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const lesOn=v=>v==="done"?sameSet(AR.les,DONE):v==="all"?AR.les.length===ALL.length:!sameSet(AR.les,DONE)&&AR.les.length<ALL.length&&inLes(v);
function lesSeg(root,after){root.innerHTML=[["done","✓ 已讲过的"],["all","全部"],...FLOORS].map(([v,n,pre])=>`<button data-l="${v}"${pre?' class="pre"':""}>${esc(n)}</button>`).join("");
  const paint=()=>{$$("[data-l]",root).forEach(b=>{const on=lesOn(b.dataset.l);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});after()};
  $$("[data-l]",root).forEach(b=>b.onclick=()=>{const v=b.dataset.l;if(v==="done"||v==="all")AR.les=(v==="all"?ALL:DONE).slice();else if(lesOn("done")||lesOn("all"))AR.les=[v];else{AR.les=inLes(v)?AR.les.filter(x=>x!==v):[...AR.les,v];if(!AR.les.length)AR.les=DONE.slice()}store.set("alg_dg_les",AR.les);paint()});paint()}
const bankSize=()=>Object.keys(GEN).filter(k=>k!=="calc").reduce((s,k)=>s+GEN[k].ks().filter(x=>inLes(x.c)).length,0);
function arHome(){arClear();$("#arIn").blur();arSet("home");const st=arStats(),lc=arLogList().length;
  $("#arMain").innerHTML=`<div class="ar-wrap"><div class="ar-title">${arGateSvg}<h2>Algebra Dungeon</h2><p>代数地牢 · 每题一只怪，5 点灵火，连对 5 题回 1 点，最后是口试官</p></div>
  <div class="ar-modes">${Object.keys(AR_MODES).map(k=>{const m=AR_MODES[k],dis=k==="review"&&!lc;return `<button class="ar-mode ${k==="mix"?"main":""}" data-am="${k}"${dis?" disabled":""}><span class="e">${m.e}</span><b>${m.t}</b><small>${dis?"还没有错题，先去打几轮":m.d}</small>${k==="review"&&lc?`<span class="cnt">${lc}</span>`:""}</button>`}).join("")}</div>
  <div class="ar-h">每轮题数</div><div class="ar-seg" id="arLen">${[10,20,30].map(n=>`<button class="${AR.len===n?"on":""}" data-n="${n}">${n} 题</button>`).join("")}</div>
  <div class="ar-h">出题范围</div><div class="ar-seg les" id="arLes"></div><p class="ar-stat" id="arBank" style="margin-top:8px"></p>
  <div class="ar-links3"><button class="ar-link" data-v="codex">📚 知识卷轴 <small>先看再打</small></button><button class="ar-link" data-v="log">📕 错题本 <small>${lc?`${lc} 道待复仇`:"空空如也"}</small></button><button class="ar-link" data-v="snd">${SND.on()?"🔊":"🔇"} 音效 <small>${SND.on()?"开":"关"}</small></button></div>
  <div class="ar-stat"><span>最高分 <b>${st.best}</b></span><span>已闯 <b>${st.runs}</b> 轮</span><span>全通关 <b>${st.wins}</b> 次</span></div>
  <p class="ar-stat" style="margin-top:6px">电脑上可以按数字键选答案，Enter 继续 · 选中文字可以写 📝 注释</p>
  <div class="ar-foot"><a href="../index.html">🧮 代数目录</a><a href="../learn/index.html">🎓 代数闯关课</a><a href="../questions.html">❓ 我的问题集</a><a href="../../index.html">🏠 首页</a></div></div>`;
  $$("#arMain .ar-mode").forEach(b=>b.onclick=()=>{AR.mode=b.dataset.am;arStart(AR.mode)});
  $$("#arLen button").forEach(b=>b.onclick=()=>{AR.len=+b.dataset.n;store.set("alg_dg_len",AR.len);$$("#arLen button").forEach(x=>x.classList.toggle("on",x===b))});
  lesSeg($("#arLes"),()=>{$("#arBank").innerHTML=`这个范围有 <b>${bankSize()}</b> 题，外加无限的随机计算题。虚线框是还没讲到或选学的内容。`});
  $$("#arMain .ar-link").forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(v==="log")arLogView();else if(v==="codex")arCodex();else{store.set("alg_dg_snd",!SND.on());arHome()}});
  notesPaint()}

/* ---------- 一轮 ---------- */
function arStart(mode){arClear();AR.review=mode==="review";AR.q=arBuild(mode,AR.len);if(!AR.q.length){arHome();arBanner(mode==="review"?"错题本是空的":"这个范围没有这类题");return}
  Object.assign(AR,{i:0,hp:AR_HP,combo:0,maxc:0,pts:0,ok:0,miss:[],answered:false});arSet("play");
  $("#arMain").innerHTML=`<div class="ar-scene"><div class="ar-foe" id="arFoe"></div><div class="ar-shadow"></div><div class="ar-foename" id="arFoeName"></div></div><div class="ar-card" id="arCard"></div>`;
  arBanner(AR.review?"Revenge!":"Round 1");arShow()}
function arBanner(t){const b=document.createElement("div");b.className="ar-banner";b.textContent=t;$("#arena").appendChild(b);setTimeout(()=>b.remove(),1400)}
function arHud(lostAt,gain){const hp=$("#arHp");hp.setAttribute("aria-label",`灵火 ${AR.hp} / ${AR_HP}`);hp.innerHTML=Array.from({length:AR_HP},(_,k)=>arFlame(k<AR.hp)).join("");const hs=$$("svg",hp);if(lostAt!=null&&hs[lostAt])hs[lostAt].classList.add("lost");if(gain&&hs[AR.hp-1])hs[AR.hp-1].classList.add("gain");
  $("#arBar").style.width=((AR.i+(AR.answered?1:0))/AR.q.length*100)+"%";$("#arRoom").textContent=`Room ${AR.i+1} / ${AR.q.length}`;$("#arPts").textContent=AR.pts;
  const c=$("#arCombo"),t=AR.combo>=3?"🔥 ×"+AR.combo:"";if(c.textContent!==t){c.textContent=t;c.classList.remove("big");void c.offsetWidth;if(t)c.classList.add("big")}}
const arIsBoss=()=>!AR.review&&AR.i===AR.q.length-1;
function arShow(){const q=AR.q[AR.i];AR.cur=q;AR.answered=false;arHud();const boss=arIsBoss();
  const f=boss?AR_BOSS:AR_FOES[(AR.i*3+AR.q.length)%AR_FOES.length],fe=$("#arFoe");fe.className="ar-foe in"+(boss?" boss":"");fe.innerHTML=arFoeSvg(f)+`<svg class="ar-slash" viewBox="0 0 100 100"><path d="M10 20 L90 80"/><path d="M90 25 L15 85"/></svg>`;
  const fn=$("#arFoeName");fn.className="ar-foename"+(boss?" boss":"");fn.textContent=`${f[0]} · ${f[1]}${boss?" · Boss ×2":""}`;if(boss)arBanner("Boss!");
  const card=$("#arCard");card.className="ar-card";void card.offsetWidth;card.classList.add("in");
  card.innerHTML=`<div class="ar-tag"><span>${esc(q.tag)}</span><span>${esc(FNAME[q.c])}</span>${q.old?'<span class="old">🩸 旧敌（错过的题）</span>':""}</div><div class="ar-p">${q.p}</div>${q.sub?`<div class="ar-sub">${q.sub}</div>`:""}`;
  $("#arMain").scrollTop=0;$("#arVerdict").hidden=true;$("#arNext").hidden=true;$("#arMsg").hidden=true;const opts=$("#arOpts"),row=$("#arInRow"),inp=$("#arIn");
  if(q.type==="num"){opts.hidden=true;opts.innerHTML="";row.hidden=false;inp.value="";inp.className="";inp.placeholder=q.ans.length>1?`填 ${q.ans.length} 个数，用逗号隔开`:"填一个数，例如 -3 或 1/2";if(matchMedia("(pointer:fine)").matches)inp.focus({preventScroll:true})}
  else{row.hidden=true;if(document.activeElement===inp)inp.blur();opts.hidden=false;
    if(q.type==="self"){card.insertAdjacentHTML("beforeend",'<textarea class="ar-self" placeholder="（可选）在这里写下要点，写完再看答案"></textarea>');opts.className="ar-opts long";opts.innerHTML='<button type="button" class="ar-opt" style="text-align:center;padding-left:10px">👀 想好了，看答案</button>';
      $(".ar-opt",opts).onclick=()=>{card.appendChild(arWhy(q,`<span class="ans">参考答案</span>`));arScroll();
        opts.className="ar-opts two";opts.innerHTML='<button type="button" class="ar-opt"><i>1</i>✓ 答到了要点</button><button type="button" class="ar-opt"><i>2</i>✗ 没答全</button>';
        $$(".ar-opt",opts).forEach((b,k)=>b.onclick=()=>{if(AR.answered)return;b.classList.add(k?"bad":"ok");$$(".ar-opt",opts)[1-k].classList.add("dim");arResolve(!k,true)});notesPaint()}}
    else{const len=Math.max(...q.opts.map(o=>plain(o.h.replace(/<span class="katex">[\s\S]*?<\/span><\/span><\/span>/g,"◆◆◆")).length));opts.className="ar-opts"+(q.two?" two":q.long||len>34?" long":"");
      opts.innerHTML=q.opts.map((o,k)=>`<button type="button" class="ar-opt"><i>${k+1}</i><span>${o.h}</span></button>`).join("");
      const bs=$$(".ar-opt",opts);bs.forEach((b,k)=>b.onclick=()=>{if(AR.answered)return;const good=!!q.opts[k].ok;bs.forEach((x,j)=>x.classList.add(q.opts[j].ok?"ok":j===k?"bad":"dim"));arResolve(good)});arFit(opts,bs)}}}
/* 两列放不下（公式太宽）就改成一列 */
function arFit(opts,bs){if(!opts.classList.contains("long")&&bs.some(b=>$("span",b).scrollWidth>$("span",b).clientWidth+1))opts.className="ar-opts long"}
function arWhy(q,head){const w=document.createElement("div");w.className="ar-why";w.innerHTML=head+(q.why||"")+(q.u?`<span class="srcl"><a class="sl" href="${esc(q.u)}" target="_blank" rel="noopener">↪ 回到原文</a></span>`:"");return w}
function arScroll(){setTimeout(()=>{const m=$("#arMain"),w=$(".ar-why",m);if(w)m.scrollTo({top:w.offsetTop+$("#arCard").offsetTop-12,behavior:"smooth"})},60)}
/* 填数题：允许逗号、分数、x=3 这样的写法 */
const nums=s=>s.replace(/[，、；;\s]+/g,",").replace(/[−–－]/g,"-").split(",").filter(Boolean).map(t=>{const m=t.replace(/^.*=/,"").match(/^([+-]?\d*\.?\d+)(?:\/(\d+))?$/);return m?m[1]/(m[2]||1):NaN});
function arCheckIn(){const q=AR.cur,inp=$("#arIn"),msg=$("#arMsg"),v=nums(inp.value.trim()),up=(a,b)=>a-b;
  if(!v.length||v.some(x=>!Number.isFinite(x))||v.length!==q.ans.length){msg.textContent=v.length&&v.every(Number.isFinite)?`这题要填 ${q.ans.length} 个数。`:"请填数字，例如 3, -2 或 1/2。";msg.hidden=false;inp.classList.remove("bad");void inp.offsetWidth;inp.classList.add("bad");return}
  msg.hidden=true;const a=q.ans.slice().sort(up),good=v.sort(up).every((x,i)=>Math.abs(x-a[i])<1e-9);inp.classList.remove("bad");inp.classList.add(good?"ok":"bad");inp.blur();arResolve(good)}
function arResolve(good,shown){const q=AR.cur;AR.answered=true;const boss=arIsBoss(),fe=$("#arFoe"),v=$("#arVerdict");let gain=false,mastered=false;
  if(good){AR.ok++;AR.combo++;AR.maxc=Math.max(AR.maxc,AR.combo);let g=10+Math.min(AR.combo-1,10)*2;if(boss)g*=2;if(q.old||AR.review)g+=5;AR.pts+=g;
    $(".ar-slash",fe).classList.add("go");fe.classList.remove("in");void fe.offsetWidth;fe.classList.add("hit");arDmg("+"+g);SND.hit();
    if(!AR.review&&AR.combo%5===0&&AR.hp<AR_HP){AR.hp++;gain=true}
    mastered=arLogHit(q);arLater(()=>{fe.classList.add("dead");arBurst()},260);
    v.className="ar-verdict ok";v.textContent=`✓ Correct!${gain?" 🔥 连对 5 题，恢复 1 点灵火":""}${mastered?" 📕 已掌握，移出错题本":""}`;arHud(null,gain)}
  else{AR.combo=0;if(!AR.review)AR.hp--;arLogAdd(q);AR.miss.push(q);SND.hurt();fe.classList.remove("in","taunt");void fe.offsetWidth;fe.classList.add("taunt");
    const ar=$("#arena");ar.classList.remove("hurt");void ar.offsetWidth;ar.classList.add("hurt");arHud(AR.review?null:AR.hp);
    v.className="ar-verdict bad";v.textContent=shown?"没关系，已记入错题本 📕，下次再练":"✗ 答错了 · 已记入错题本 📕"}
  v.hidden=false;if(!shown){$("#arCard").appendChild(arWhy(q,`<span class="ans ${good?"":"bad"}">${good?"✓":"正确答案："} ${q.show}</span>`));arScroll()}
  const n=$("#arNext");n.hidden=false;n.textContent=(AR.i>=AR.q.length-1||(!AR.review&&AR.hp<=0))?"查看战果 ▶":"继续 ▶";notesPaint()}
function arDmg(t){const d=document.createElement("div");d.className="ar-dmg";d.textContent=t;$("#arFoe").appendChild(d);setTimeout(()=>d.remove(),950)}
function arBurst(){const fe=$("#arFoe");if(!fe||matchMedia("(prefers-reduced-motion: reduce)").matches)return;for(let k=0;k<14;k++){const p=document.createElement("i");p.className="ar-burst";const a=k/14*Math.PI*2;p.style.setProperty("--bx",Math.cos(a)*(50+Math.random()*30)+"px");p.style.setProperty("--by",Math.sin(a)*(50+Math.random()*30)+"px");fe.appendChild(p);setTimeout(()=>p.remove(),750)}}
function arNextQ(){if(!AR.answered)return;arClear();if(!AR.review&&AR.hp<=0)return arEnd(true);AR.i++;if(AR.i>=AR.q.length)return arEnd(false);arShow()}

/* ---------- 战果 ---------- */
const brief=q=>`<div class="ar-row"><span class="t"><small>${esc(q.tag)} · ${esc(FNAME[q.c])}</small><span style="display:block;margin:2px 0">${q.p}</span>${q.type==="self"?"":`<b>→ ${q.show}</b>`}</span></div>`;
function arEnd(fell){arClear();$("#arIn").blur();arSet("end");const n=fell?AR.i+1:AR.q.length,acc=Math.round(AR.ok/n*100);
  const rank=fell?"✝":acc>=95?"S":acc>=85?"A":acc>=70?"B":acc>=50?"C":"D",st=arStats(),nb=AR.pts>st.best;st.best=Math.max(st.best,AR.pts);st.runs++;if(!fell&&!AR.review)st.wins++;store.set("alg_dg_stats",st);const lc=arLogList().length;
  $("#arMain").innerHTML=`<div class="ar-wrap ar-end"><div class="ar-rank ${fell?"fall":""}">${rank}</div><h2>${fell?"You have fallen…":AR.review?"Revenge taken!":"Victory!"}</h2><p style="color:var(--a-dim);margin:0">${fell?"灵火熄灭了。看看打倒你的题，下次一定能过":AR.review?"错题复仇完成":`${n} 个房间全部通关`}${nb?" · 🏆 新纪录！":""}</p>
  <div class="ar-kpis"><div><b>${AR.ok}/${n}</b><small>答对</small></div><div><b>${acc}%</b><small>正确率</small></div><div><b>${AR.maxc}</b><small>最高连击</small></div><div><b>${AR.pts}</b><small>得分</small></div></div>
  ${AR.miss.length?`<div class="ar-h" style="text-align:left">这轮的错题（已记入错题本）</div><div class="ar-list">${AR.miss.map(brief).join("")}</div>`:`<p style="color:var(--a-ok)">一题没错，完美！</p>`}
  <div class="ar-btns"><button class="ar-btn" id="arAgain">⚔️ 再来一轮（新题）</button>${lc?`<button class="ar-btn ghost" id="arRev">📕 错题复仇（${lc}）</button>`:""}<button class="ar-btn ghost" id="arHomeB">🏕️ 回营地</button></div></div>`;
  $("#arAgain").onclick=()=>arStart(AR.mode=AR.mode==="review"?"mix":AR.mode);const rv=$("#arRev");if(rv)rv.onclick=()=>arStart(AR.mode="review");$("#arHomeB").onclick=arHome;
  if(!fell&&acc>=85){SND.win();confetti()}notesPaint()}

/* ---------- 错题本 ---------- */
function arLogView(){arClear();arSet("log");const l=arLogList();
  $("#arMain").innerHTML=`<div class="ar-wrap cdx"><div class="ar-title"><h2 style="font-size:2.3rem">Book of Errors</h2><p>错题本 · 自动记在这台设备上；复仇时连对 2 次就移出</p></div>
  ${l.length?`<div class="ar-btns" style="margin:12px 0"><button class="ar-btn" id="arRevAll">📕 开始错题复仇（${Math.min(l.length,AR.len)} 题）</button></div>
  ${l.map(e=>`<div class="it"><span class="st">×${e.n}${e.s?` · 已连对 ${e.s}`:""} <button data-rm="${esc(e.k)}" aria-label="移出错题本" style="color:var(--a-dim)">✕</button></span><small>${esc(e.q.tag)} · ${esc(FNAME[e.q.c])}</small><div>${e.q.p}</div>${e.q.type==="self"?"":`<div class="cq">→ ${e.q.show}</div>`}</div>`).join("")}`
  :`<div class="ar-empty"><div style="font-size:3rem">🕯️</div>还没有错题。去打一轮吧！<div class="ar-btns"><button class="ar-btn" id="arGo2">⚔️ 混合试炼</button></div></div>`}</div>`;
  const on=(s,f)=>{const b=$(s,$("#arMain"));if(b)b.onclick=f};on("#arRevAll",()=>arStart(AR.mode="review"));on("#arGo2",()=>arStart(AR.mode="mix"));
  $$("[data-rm]",$("#arMain")).forEach(b=>b.onclick=()=>{const l=arLog();delete l[b.dataset.rm];arLogSave(l);arLogView()});notesPaint()}

/* ---------- 知识卷轴：按楼层先看一遍 ---------- */
let cdxTab=null;
function arCodex(){arClear();arSet("codex");const L=cdxTab||(cdxTab=lesOn("done")||lesOn("all")?"1a":AR.les[0]),f=a=>a.filter(x=>x.c===L);
  const grp=(t,a,h)=>a.length?`<details class="grp"${a.length<16?" open":""}><summary>${t}（${a.length}）</summary>${a.map(x=>`<div class="it">${h(x)}</div>`).join("")}</details>`:"";
  $("#arMain").innerHTML=`<div class="ar-wrap cdx"><div class="ar-title"><h2 style="font-size:2.2rem">Scroll of Knowledge</h2><p>知识卷轴 · 先看一遍，再去打怪</p></div>
  <div class="tabs">${FLOORS.map(([l,n])=>`<button data-t="${l}" class="${l===L?"on":""}">${esc(n)}</button>`).join("")}</div>
  <div class="ar-btns" style="margin:10px 0"><button class="ar-btn" id="cdxGo">⚔️ 只打这一层</button></div>
  ${grp("🧭 证明思路",f(BANK.proof),x=>`<b class="c">${thm(x)}</b><small>${H(x.en)}</small><small>${H(x.zh)}</small>`)}
  ${grp("⚠️ 陷阱",f(TRAPS),x=>`${x.a?"✓":"✗"} ${R(x.s)}<small>${R(x.why)}</small>`)}
  ${grp("🛠️ 用哪个工具",f(TOOLS),x=>`${R(x.q)}<div class="cq">→ ${R(x.o[0])}</div><small>${R(x.why)}</small>`)}
  ${grp("📖 术语",f(BANK.term),x=>`<b class="c">${H(x.en)}</b> ${H(x.zh)}<small>${H(x.d)}</small><small>${H(x.dz)}</small>`)}
  ${grp("🔣 符号",f(BANK.sym),x=>`<b class="c">${H(x.s)}</b>　${H(x.zh)}<small>${H(x.r)}</small>`)}</div>`;
  $$(".cdx .tabs button").forEach(b=>b.onclick=()=>{cdxTab=b.dataset.t;arCodex()});
  $("#cdxGo").onclick=()=>{AR.les=[L];store.set("alg_dg_les",AR.les);arStart(AR.mode="mix")};notesPaint()}

arInit();arHome();
/* 📝 按钮放进顶栏，免得挡住答案按钮 */
function moveNotesBtn(tries){const nb=$("#notesBtn");if(nb){nb.classList.remove("nfloat");nb.classList.add("ar-nb");$(".ar-top").appendChild(nb);return}if(tries<40)setTimeout(()=>moveNotesBtn(tries+1),150)}
document.addEventListener("DOMContentLoaded",()=>moveNotesBtn(0));

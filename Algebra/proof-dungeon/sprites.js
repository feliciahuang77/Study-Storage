/* 角色和场景：全部用几何图形拼成。每个怪物画在 120×120 的格子里，脚踩在 y=116。 */
{
const B = '#1f57d6', R = '#cf3426', Y = '#ffd02e', K = '#1b1f2a', W = '#ffffff', P = '#c9d3e8', D = '#8b99b8', O = '#ef7d1a', G = '#1a8f8a';
const eye = (x, y, r = 7, dx = -2, w = W, k = K) => `<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="${w}"/><circle cx="${x + dx}" cy="${y + 1}" r="${r * .48}" fill="${k}"/></g>`;
const shadow = (w = 40) => `<ellipse cx="60" cy="116" rx="${w}" ry="5" fill="#0003"/>`;
const crown = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-18 0L-18-16L-9-7L0-20L9-7L18-16L18 0Z" fill="${Y}"/>`;
const cells = (x, y, n, m, z = 14, g = 3, f = () => P) => { let o = ''; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) o += `<rect x="${x + j * (z + g)}" y="${y + i * (z + g)}" width="${z}" height="${z}" rx="2" fill="${f(i, j)}"/>`; return o; };
const stairs = (c1, c2) => `<path d="M18 114V40H42V62H64V84H86V100H104V114Z" fill="${c1}"/><path d="M42 40V62H52V72H42V114H18V104H42" fill="${c2}" opacity=".0"/><path d="M18 40H42V46H18ZM42 62H64V68H42ZM64 84H86V90H64ZM86 100H104V105H86Z" fill="${c2}"/>`;

window.SPR = {
hero: `<ellipse cx="60" cy="116" rx="30" ry="5" fill="#0003"/>
 <g class="cape"><path d="M60 40L92 112H28Z" fill="${W}"/><path d="M60 40L92 112H60Z" fill="${P}"/></g>
 <path d="M48 112h10v4H46zM64 112h10v4H64z" fill="${K}"/>
 <circle cx="60" cy="34" r="18" fill="${W}"/><path d="M42 34a18 18 0 0 1 36 0z" fill="${B}"/><path d="M36 32h48v5H36z" fill="${K}"/>
 ${eye(67, 42, 0, 0)}<circle cx="66" cy="43" r="2.6" fill="${K}"/><circle cx="74" cy="43" r="2.6" fill="${K}"/>
 <path d="M46 74l12 14m0-14l-12 14" stroke="${R}" stroke-width="5" stroke-linecap="round"/>
 <g class="lamp"><path d="M80 66l16-6" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M97 58v8" stroke="${K}" stroke-width="3"/><path d="M89 66h16l-3 20H92z" fill="${Y}"/><path d="M97 66h8l-3 20h-5z" fill="#e0ad00"/></g>`,

/* 线性代数 */
linA: `${shadow(38)}<path d="M30 28H20V108H30M90 28h10v80H90" fill="none" stroke="${K}" stroke-width="8"/>${cells(34, 36, 3, 4, 14, 5, (i, j) => i === 3 ? K : (i + j) % 2 ? B : R)}${eye(47, 56, 9)}${eye(73, 56, 9)}<path d="M44 80h32" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`,
linB: `<ellipse cx="60" cy="116" rx="26" ry="4" fill="#0002"/><path class="flo" d="M26 60a34 34 0 0 1 68 0v44l-11-9-11 9-12-9-12 9-11-9-11 9z" fill="${W}"/><path d="M60 26a34 34 0 0 1 34 34v44l-11-9-11 9-12-9z" fill="${P}"/>${eye(48, 54, 8)}${eye(72, 54, 8)}<ellipse cx="60" cy="80" rx="9" ry="12" fill="none" stroke="${R}" stroke-width="5"/>`,
linZ: `${shadow(48)}<path d="M22 114L44 52H76L98 114Z" fill="${B}"/><path d="M60 52H76L98 114H60Z" fill="#143c97"/><path d="M6 70L30 58L36 72L14 86ZM114 70L90 58L84 72L106 86Z" fill="${K}"/><path d="M60 2L82 30H70V54H50V30H38Z" fill="${R}"/><path d="M60 2L82 30H70V54H60Z" fill="#9d2218"/>${eye(48, 74, 10)}${eye(72, 74, 10)}<path d="M50 104L60 90l10 14" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
/* 环 */
ringA: `${shadow(44)}<path d="M56 34v78A39 39 0 0 1 56 34Z" fill="${Y}"/><path d="M64 34v78A39 39 0 0 0 64 34Z" fill="${R}"/>${eye(38, 66, 9)}${eye(82, 66, 9, 2)}<path d="M28 90h20M72 90h20" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M42 30l-8-16M78 30l8-16" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`,
ringB: `${shadow(42)}<circle cx="60" cy="72" r="33" fill="none" stroke="${Y}" stroke-width="18"/><path d="M60 30a42 42 0 0 1 0 84v-18a24 24 0 0 0 0-48z" fill="#e0ad00"/><circle cx="32" cy="46" r="17" fill="${R}"/>${eye(26, 43, 7)}${eye(40, 43, 7)}<path d="M20 56l5 6 5-6 5 6 5-6" fill="none" stroke="${W}" stroke-width="3"/>`,
ringZ: `${shadow(50)}<path d="M14 114V58a46 46 0 0 1 92 0v56Z" fill="${R}"/><path d="M60 12a46 46 0 0 1 46 46v56H60Z" fill="#9d2218"/><path d="M26 74h68v20a34 18 0 0 1-68 0z" fill="${K}"/><path d="M26 74h68l-8 12-9-12-9 12-8-12-9 12-9-12-8 12z" fill="${W}"/>${eye(42, 50, 12)}${eye(78, 50, 12)}<circle cx="60" cy="100" r="7" fill="${Y}"/>${crown(60, 16, .9)}`,
/* 簇 */
varA: `${shadow(34)}<path d="M20 20C52 44 66 62 100 64C66 66 52 84 20 112C34 86 40 76 40 66C40 54 34 44 20 20Z" transform="rotate(180 60 66)" fill="${W}"/><path d="M100 112C68 88 54 70 20 66H80C80 78 86 88 100 112Z" fill="${P}"/>${eye(62, 58, 8)}<path d="M52 78l10 6" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M8 60l14 6-14 6z" fill="${Y}"/>`,
varB: `<ellipse cx="60" cy="116" rx="24" ry="4" fill="#0002"/><g class="flo"><path d="M6 22C46 34 50 52 50 64C50 76 46 92 6 104C20 80 20 46 6 22Z" fill="${K}"/><path d="M114 22C74 34 70 52 70 64C70 76 74 92 114 104C100 80 100 46 114 22Z" fill="${K}"/><circle cx="60" cy="62" r="20" fill="${Y}"/>${eye(53, 59, 6)}${eye(67, 59, 6)}<path d="M52 72h16l-4 6-4-6-4 6z" fill="${W}"/><path d="M48 46l-4-14 12 8zM72 46l4-14-12 8z" fill="${Y}"/></g>`,
varZ: `${shadow(46)}<path d="M4 60h112M60 6v108" stroke="${K}" stroke-width="6"/><path d="M116 60l-10-7v14zM60 0l-7 11h14z" fill="${K}"/><circle cx="60" cy="62" r="44" fill="${W}"/><path d="M60 18a44 44 0 0 1 0 88z" fill="${P}"/><path d="M20 62Q60 24 100 62Q60 100 20 62Z" fill="${B}"/><circle cx="60" cy="62" r="17" fill="${Y}"/><circle class="eye" cx="56" cy="62" r="8" fill="${K}"/>`,
/* Gröbner */
groA: `${shadow(46)}${stairs(Y, '#fff2b8')}${eye(32, 62, 8)}${eye(52, 80, 8)}<path d="M28 96h30" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
groB: `${shadow(40)}<path d="M36 40C36 74 84 66 84 92C84 108 60 112 42 110" fill="none" stroke="${W}" stroke-width="16" stroke-linecap="round"/><path d="M84 40C84 74 36 66 36 92C36 104 50 110 66 111" fill="none" stroke="${R}" stroke-width="16" stroke-linecap="round"/><circle cx="34" cy="34" r="19" fill="${W}"/><circle cx="86" cy="34" r="19" fill="${R}"/>${eye(28, 31, 6.5)}${eye(80, 31, 6.5)}<path d="M18 42h-10m2-4-3 4 3 4M68 42l-8 2" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
groZ: `${shadow(52)}<path d="M8 114V92H28V70H46V46H74V70H92V92H112V114Z" fill="${W}"/><path d="M60 46H74V70H92V92H112V114H60Z" fill="${P}"/><path d="M8 92H28V98H8ZM28 70H46V76H28ZM74 70H92V76H74ZM92 92H112V98H92Z" fill="${Y}"/><circle cx="60" cy="36" r="24" fill="${R}"/><path d="M60 12a24 24 0 0 1 0 48z" fill="#9d2218"/>${eye(51, 36, 8)}${eye(69, 36, 8)}<path d="M50 50h20" stroke="${W}" stroke-width="4" stroke-linecap="round"/>${crown(60, 16)}<path d="M50 84h20v30H50z" fill="${K}"/>`,
/* 消元 */
eliA: `<path d="M20 112L60 104L112 114Z" fill="#0005"/><path d="M60 16C84 16 88 40 82 58L92 108H28L38 58C32 40 36 16 60 16Z" fill="${B}"/><path d="M60 16C84 16 88 40 82 58L92 108H60Z" fill="#143c97"/><path d="M10 114L38 98H92L116 114Z" fill="${R}" opacity=".85"/>${eye(50, 42, 8, -2, Y)}${eye(72, 42, 8, -2, Y)}<path d="M30 70L8 62M90 70l22-8" stroke="${B}" stroke-width="8" stroke-linecap="round"/>`,
eliB: `${shadow(44)}<path d="M20 34L32 24H100V104L88 114H20Z" fill="${D}"/><path d="M20 34H88V114H20Z" fill="${P}"/>${cells(27, 40, 3, 4, 14, 5, (i, j) => (i === j || i === j + 1) ? R : (i < 3 && j === 2) ? B : W)}${eye(42, 58, 9)}${eye(68, 58, 9)}`,
eliZ: `${shadow(50)}<path d="M14 114V20H28V114ZM92 114V20H106V114Z" fill="${D}"/><path d="M8 10H112V24H8Z" fill="${Y}"/><path class="flo" d="M28 34H92V60L28 78Z" fill="${W}"/><path class="flo" d="M60 34H92V60L60 69Z" fill="${P}"/>${eye(48, 48, 9)}${eye(74, 48, 9)}<path d="M28 96H92V114H28Z" fill="${R}"/><path d="M52 96a8 8 0 0 1 16 0z" fill="${K}"/>`,
/* 零点定理 */
nulA: `<ellipse cx="60" cy="116" rx="26" ry="4" fill="#0002"/><g class="flo"><circle cx="60" cy="60" r="34" fill="${W}" stroke="${R}" stroke-width="13"/><path d="M22 102L98 18" stroke="${R}" stroke-width="13" stroke-linecap="round"/>${eye(44, 52, 8)}${eye(76, 68, 8)}</g>`,
nulB: `${shadow(46)}<path d="M8 66H24L38 108L60 18H112V32H72L46 116H30L14 78H8Z" fill="${R}"/><path d="M62 48H106V104H66Z" fill="${W}"/><path d="M84 48H106V104H84Z" fill="${P}"/>${eye(75, 66, 8)}${eye(94, 66, 8)}<path d="M72 88h26l-5 7-5-7-5 7-5-7z" fill="${K}"/>`,
nulZ: `${shadow(46)}<path d="M60 14C92 14 104 42 104 66S90 114 60 114S16 92 16 66S28 14 60 14Z" fill="${B}"/><path d="M60 14C92 14 104 42 104 66S90 114 60 114Z" fill="#143c97"/><ellipse cx="60" cy="64" rx="27" ry="35" fill="${W}"/><path d="M34 64Q60 40 86 64Q60 88 34 64Z" fill="${Y}"/><circle class="eye" cx="57" cy="64" r="10" fill="${K}"/><path d="M60 0l6 10h-12zM10 22l12 4-9 8zM110 22l-12 4 9 8z" fill="${R}"/>`,
/* 应用 */
appA: `${shadow(40)}<path d="M30 114V96H78V114Z" fill="${K}"/><path d="M54 98L34 56" stroke="${B}" stroke-width="15" stroke-linecap="round"/><path d="M34 56L78 34" stroke="${W}" stroke-width="13" stroke-linecap="round"/><circle cx="54" cy="98" r="11" fill="${Y}"/><circle cx="34" cy="56" r="13" fill="${R}"/>${eye(32, 55, 8)}<path d="M74 36L88 18M80 34l22 4" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`,
appB: `${shadow(44)}<path d="M12 110L60 20L108 110Z" fill="${B}"/><path d="M60 20L108 110H60Z" fill="#143c97"/><path d="M12 110H28V96H19Z" fill="${Y}"/>${eye(50, 72, 8)}${eye(70, 72, 8)}<path d="M46 94l28-6" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`,
appZ: `${shadow(54)}<path d="M4 114L36 44L52 74L76 14L116 114Z" fill="${W}"/><path d="M76 14L116 114H76Z" fill="${P}"/><path d="M76 14L88 44L78 38L70 46L64 44Z" fill="${B}"/><path d="M36 44L43 57L36 62L30 57Z" fill="${B}"/>${eye(66, 74, 10)}${eye(90, 74, 10)}<path d="M62 98h32l-6 9-5-9-5 9-5-9-5 9z" fill="${K}"/><path d="M76 14V0h18l-5 5 5 5H79" fill="${R}"/>`
};

/* 七章：颜色、怪物、首领 */
window.REALM = {
  linalg:   {n:'线性代数', full:'工具箱：线性代数', c:['#f2bd1d', '#d99f00', '#a87600'], m:[['linA', '奇异矩阵'], ['linB', '零空间幽灵']], z:['linZ', '特征值巨人'], pat:0},
  ring:     {n:'环与理想', full:'交换环与理想', c:['#2a62dc', '#1c4bb8', '#12337f'], m:[['ringA', '零因子双子'], ['ringB', '绕圈环虫']], z:['ringZ', '理想吞噬者'], pat:1},
  variety:  {n:'仿射簇', full:'仿射簇', c:['#d44334', '#b22c1f', '#7c1b11'], m:[['varA', '尖点刺客'], ['varB', '双曲蝠']], z:['varZ', '簇之眼'], pat:2},
  groebner: {n:'Gröbner 基', full:'Gröbner 基与希尔伯特基定理', c:['#17827f', '#0e6664', '#084442'], m:[['groA', '楼梯怪'], ['groB', 'S-对双头蛇']], z:['groZ', '首项之王'], pat:3},
  elim:     {n:'消元与结式', full:'消元与结式', c:['#59647f', '#434d66', '#2a3145'], m:[['eliA', '投影影子'], ['eliB', '结式石像']], z:['eliZ', '消元巨闸'], pat:4},
  null:     {n:'零点定理', full:'希尔伯特零点定理', c:['#9fb0d2', '#8295bd', '#5c6f98'], m:[['nulA', '空集幽灵'], ['nulB', '根号兽']], z:['nulZ', '零点先知'], pat:5},
  app:      {n:'应用', full:'选讲应用', c:['#ee8430', '#d0680f', '#944604'], m:[['appA', '失控机械臂'], ['appB', '退化三角']], z:['appZ', '极值山怪'], pat:6}
};

const PAT = [
  c => `<path d="M0 0h20v20H0zM20 20h20v20H20z" fill="${c}"/>`,
  c => `<circle cx="20" cy="20" r="13" fill="none" stroke="${c}" stroke-width="6"/>`,
  c => `<path d="M0 40Q20-20 40 40" fill="none" stroke="${c}" stroke-width="6"/>`,
  c => `<path d="M0 0H12V14H26V28H40V40H0Z" fill="${c}"/>`,
  c => `<path d="M0 8H40M0 28H40" stroke="${c}" stroke-width="7"/>`,
  c => `<path d="M20 4L36 20L20 36L4 20Z" fill="${c}"/>`,
  c => `<path d="M0 40L20 6L40 40Z" fill="${c}"/>`];

/* 地牢大厅：后墙、拱门、柱子、火把、地面 */
window.hall = (ch, seed = 0) => {
  const r = REALM[ch], [a, b, d] = r.c, id = 'p' + ch;
  const arch = (x, w, h) => `<path d="M${x} 214V${214 - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V214Z" fill="${d}"/><path d="M${x + 12} 214V${214 - h + w / 2 + 4}a${w / 2 - 12} ${w / 2 - 12} 0 0 1 ${w - 24} 0V214Z" fill="url(#${id})"/>`;
  const col = x => `<path d="M${x} 214V34H${x + 34}V214Z" fill="${b}"/><path d="M${x + 20} 214V34H${x + 34}V214Z" fill="${d}"/><path d="M${x - 8} 34h50v-14h-50zM${x - 8} 214h50v-12h-50z" fill="${b}"/>`;
  const torch = x => `<g class="torch"><path d="M${x - 5} 112h10l-3 26h-4z" fill="#1b1f2a"/><path class="fl" d="M${x} 78q17 22 0 36q-17-14 0-36z" fill="#ffd02e"/><path class="fl" d="M${x} 92q9 13 0 21q-9-8 0-21z" fill="#fff"/></g>`;
  let tiles = ''; for (let i = -9; i < 10; i++) tiles += `<path d="M${500 + i * 62} 214L${500 + (i + 1) * 62} 214L${500 + (i + 1) * 104} 300L${500 + i * 104} 300Z" fill="${i % 2 ? b : a}"/>`;
  return `<svg class="hall" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${d}"/><g opacity=".55">${PAT[r.pat](b)}</g></pattern></defs>
  <rect width="1000" height="300" fill="${a}"/>${arch(-40, 200, 170)}${arch(236, 160, 150)}${arch(420, 160, 178)}${arch(604, 160, 150)}${arch(840, 200, 170)}${col(180)}${col(786)}${torch(408)}${torch(592)}
  ${tiles}<path d="M-60 214H1060V220H-60Z" fill="${d}"/><path d="M0 0H1000V20H0Z" fill="${d}"/></svg>`;
};
window.sprite = (k, cls = '') => `<svg class="spr ${cls}" viewBox="0 0 120 120" aria-hidden="true">${SPR[k]}</svg>`;

/* 小图标，单色，跟着文字颜色走 */
const I = p => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
window.IC = {
  fight: I('<path d="M4 3l9 9-2 2-9-9zM20 3l-9 9 2 2 9-9zM5 14l5 5-2 2-2-2-3 3-2-2 3-3-1-2zM19 14l-5 5 2 2 2-2 3 3 2-2-3-3 1-2z"/>'),
  proof: I('<path d="M5 2h11l4 4v16H5zM8 9v2h8V9zm0 4v2h8v-2zm0 4v2h5v-2z" fill-rule="evenodd"/>'),
  boss: I('<path d="M2 20V6l6 6 4-9 4 9 6-6v14z"/>'),
  rest: I('<path d="M12 2q8 9 3 14a5 5 0 0 1-6 0Q4 11 12 2zM3 19h18v3H3z"/>'),
  shop: I('<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5l5 5-5 5-5-5z" fill-rule="evenodd"/>'),
  event: I('<path d="M4 22V9a8 8 0 0 1 16 0v13zM11 16v3h2v-3zM9 9h2a1 1 0 1 1 2 0c0 1.500-2 2-2 5h2c0-2 2-2.500 2-5a3 3 0 0 0-6 0z" fill-rule="evenodd"/>'),
  heart: I('<path d="M12 21L3 12a5.500 5.500 0 0 1 9-6 5.500 5.500 0 0 1 9 6z"/>'),
  coin: I('<circle cx="12" cy="12" r="9"/>'), spark: I('<path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>'),
  lock: I('<path d="M6 10V8a6 6 0 0 1 12 0v2h2v12H4V10zm3 0h6V8a3 3 0 0 0-6 0z" fill-rule="evenodd"/>'), ok: I('<path d="M3 12l3-3 4 4 8-9 3 3L10 20z"/>')
};
}

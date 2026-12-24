#!/usr/bin/env python3
"""从代数网站自动导出「代数地牢」的题库 bank.js。

用法（网站内容更新后重新跑一次就行，结果可重复）：
    pip install beautifulsoup4 lxml
    python3 Algebra/dungeon/build_bank.py

来源：glossary.html（术语）、symbols.html（符号）、u*.html 的 🧭 证明思路和 ✅ 课前自测、
questions.html（我的问题集）、learn/*.js（闯关课小题，需要 node）。
手写的陷阱判断题在 traps.js，随机计算题在 calc.js，都不经过这里。

页面里的公式是渲染好的 KaTeX HTML（没有 TeX 源码），所以去重后存进 F，正文里用 ⟦编号⟧ 引用。
每题的 k 由页面 id 或题目文字算出，不依赖顺序：重新导出后，错题本里的旧题仍然对得上。
"""
import hashlib, json, re, subprocess, sys
from pathlib import Path
from bs4 import BeautifulSoup, Comment, NavigableString

HERE = Path(__file__).resolve().parent
ALG = HERE.parent

# 单元 → 地牢楼层（楼层名字在 game.js 的 FLOORS）
UNIT = {'u00': '0', 'u01': '1a', 'u02': '1b', 'u03': '2a', 'u04': '2b', 'u05': '2c', 'u06': '3a',
        'u07': '3b', 'u08': '4', 'u09': '4', 'u10': '4', 'u11': '4', 'u12': 'C'}
# 闯关课：按概念的章节号；线性代数和应用单独处理
SEC = {'0': '0', '工具': '1a', '1.1': '1a', '1.2': '1a', '1.3': '1a', '1.4': '1b', '1.5': '1b', '2.1': '2a',
       '2.2': '2a', '2.3': '2b', '2.4': '2b', '2.5': '2c', '2.6': '2c', '3.1': '3a', '3.2': '3a', '3.3': '3b'}

F, FI = [], {}


def soup(name):
    s = BeautifulSoup((ALG / name).read_text('utf-8'), 'lxml')
    for c in s.find_all(string=lambda t: isinstance(t, Comment)):
        c.extract()
    for k in s.select('.katex'):
        if k.find_parent(class_='katex'):
            continue
        h = str(k)
        if h not in FI:
            FI[h] = len(F)
            F.append(h)
        k.replace_with(NavigableString(f'⟦{FI[h]}⟧'))
    return s


KEEP = {'b', 'strong', 'i', 'em', 'br', 'ul', 'ol', 'li', 'p', 'a', 'code', 'pre', 'sub', 'sup',
        'table', 'thead', 'tbody', 'tr', 'th', 'td', 'div'}


def clean(node):
    """只留简单标签；相对链接改成从 dungeon/ 出发。"""
    if node is None:
        return ''
    n = BeautifulSoup(node.decode_contents(), 'lxml')
    n = n.body or n
    for t in n.find_all(True):
        if t.name in ('script', 'style', 'svg', 'button'):
            t.decompose()
        elif t.name not in KEEP:
            t.unwrap()
        else:
            href = t.get('href')
            t.attrs = {}
            if t.name == 'a':
                if href:
                    t['href'] = href if re.match(r'\w+:', href) else '../' + href
                    t['target'] = '_blank'
                    t['rel'] = 'noopener'
                else:
                    t.unwrap()
    return re.sub(r'\s+', ' ', n.decode_contents()).strip()


def key(*parts):
    """文字的短指纹；公式按内容算，不用编号。"""
    s = '|'.join(re.sub(r'⟦(\d+)⟧', lambda m: BeautifulSoup(F[int(m[1])], 'lxml').get_text(), p) for p in parts)
    return hashlib.sha1(re.sub(r'\s+', '', s).encode()).hexdigest()[:10]


def floor(href, default):
    m = re.search(r'(u\d\d)-', href or '')
    return UNIT.get(m[1], default) if m else default


def terms():
    s, out, seen = soup('glossary.html'), [], set()
    for g in s.select('.gl-group'):
        eng = 'Mathematical English' in g.h2.get_text()
        for t in g.select('.gterm'):
            a, h = t.select_one('.gs a'), t.select_one('.gh')
            zh = h.select_one('.zhn').extract()
            k = t['id'][2:]
            if k in seen:                        # 数学英语表里有和正文同名的词条
                k += '@' + g.h2.get('id', '')
            seen.add(k)
            out.append({'k': k, 'c': 'E' if eng else floor(a and a['href'], '0'), 'g': g.h2.get('id', ''),
                        'en': clean(h), 'zh': clean(zh), 'd': clean(t.select_one('.en')), 'dz': clean(t.select_one('.zh')),
                        'ex': clean(t.select_one('.gex')), 'u': '../glossary.html#' + t['id']})
    return out


def symbols():
    s, out = soup('symbols.html'), []
    for g in s.select('.symgrp'):
        gid = g.h2['id']
        for r in g.select('tbody tr'):
            td = r.find_all('td', recursive=False)
            if len(td) != 5 or 'zh-cell' not in (td[2].get('class') or []):
                continue
            for st in td[0].select('.star'):
                st.decompose()
            for x in td[2].select('details'):
                x.decompose()
            sy, zh = clean(td[0]), clean(td[2])
            if not zh or '⟦' not in sy:
                continue
            a = td[4].a
            out.append({'k': key(sy, zh), 'c': floor(a and a['href'], '0'), 'g': gid, 's': sy, 'r': clean(td[1]),
                        'zh': zh, 'ex': clean(td[3]), 'u': '../' + a['href'] if a else '../symbols.html#' + gid})
    return out


def split_steps(zh):
    """把一段证明思路切成一步一步：句号、分号、⇒ 都是分界；（⇒）里的箭头不切。"""
    t = re.sub(r'（(⇒|⇐|ii ⇐)）', lambda m: '（' + {'⇒': '\1', '⇐': '\2'}.get(m[1], 'ii \2') + '）', zh)
    back = lambda x: x.replace('\1', '⇒').replace('\2', '⇐').strip()
    out = []                                     # [连接符, 文字]
    for i, p in enumerate(re.split(r'(\s*⇒\s*|[；。])', t)):
        if i % 2 == 0 and back(p):
            j = re.split(r'(\s*⇒\s*|[；。])', t)[i - 1].strip() if i else ''
            out.append([j, back(p)])
    return out


def units():
    proofs, self_ = [], []
    for f in sorted(p.name for p in ALG.glob('u[0-9][0-9]-*.html')):
        c = UNIT.get(f[:3])
        if not c:
            continue
        s = soup(f)
        for p in s.select('.box > .pidea'):
            box = p.parent
            h = BeautifulSoup(str(box.select_one('.bh')), 'lxml')
            for x in h.select('.pill,.star,.lab,.ndate'):
                x.decompose()
            zh = clean(p.select_one('.zh'))
            proofs.append({'k': box['id'], 'c': c, 't': clean(h.select_one('.bh')).lstrip('★ ').strip(), 'en': clean(p.select_one('.en')), 'zh': zh,
                           'st': split_steps(zh), 'u': f'../{f}#{box["id"]}'})
        for w in s.select('.wrapup'):
            h2 = w.find_previous('h2')
            for q in w.select('details.q'):
                su = q.summary.extract()
                e, z = clean(su.select_one('.en')), clean(su.select_one('.zh'))
                self_.append({'k': key(e or z), 'c': c, 'q': e, 'qz': z,
                              'a': ' '.join(clean(x) for x in q.select('.en')), 'az': ' '.join(clean(x) for x in q.select('.zh')),
                              'u': f'../{f}' + (f'#{h2["id"]}' if h2 is not None and h2.get('id') else '')})
    return proofs, self_


def mine():
    out = []
    for b in soup('questions.html').select('.qbox'):
        h, a = b.select_one('.bh'), b.select_one('.qjump a')
        out.append({'k': b['id'], 'c': floor(a and a['href'], '1a'), 'n': h.select_one('.qn').get_text(),
                    'q': clean(h.select_one('.en')), 'qz': clean(h.select_one('.zh')),
                    'a': ''.join(f'<p>{clean(p)}</p>' for p in b.select('p.en')), 'az': ''.join(f'<p>{clean(p)}</p>' for p in b.select('p.zh')),
                    'u': f'../questions.html#{b["id"]}'})
    return out


QUIZ_JS = r'''
const fs=require('fs'),p=process.argv[1]+'/';globalThis.window=globalThis;
const html=fs.readFileSync(p+'index.html','utf8');
for(const m of html.matchAll(/<script src="([^"]+)"/g)){const f=m[1];if(/katex|script\/index|app\.js$/.test(f)&&!/lesson-/.test(f)||/widgets/.test(f))continue;(0,eval)(fs.readFileSync(p+f,'utf8'))}
const by=Object.fromEntries(CONCEPTS.map(c=>[c.id,c])),out=[],seen=new Set;
for(const l in LESSONS)for(const m of JSON.stringify(LESSONS[l]).matchAll(/data-q=\\+"([\w-]+)/g)){const id=m[1],q=QUIZ[id];
  if(!q||seen.has(id))continue;seen.add(id);const c=by[LESSONS[l].concept];out.push({k:id,l,topic:c.topic,sec:String(c.sec),...q})}
process.stdout.write(JSON.stringify(out));
'''


def quiz():
    raw = json.loads(subprocess.run(['node', '-e', QUIZ_JS, str(ALG / 'learn')], check=True, capture_output=True, text=True).stdout)
    out = []
    for q in raw:
        if q['type'] == 'mat':                   # 填矩阵留在闯关课里做
            continue
        c = 'L' if q['topic'] == 'linalg' else SEC.get(q['sec'], '4')
        out.append({'k': q['k'], 'c': c, 't': q['type'], 'q': q['q'], 'o': q.get('opts'), 'a': q['ans'], 'w': q['why'],
                    'u': '../learn/index.html#' + q['l']})
    return out


def main():
    p, s = units()
    bank = {'term': terms(), 'sym': symbols(), 'proof': p, 'self': s, 'mine': mine(), 'quiz': quiz()}
    for name, rows in bank.items():
        ks = [r['k'] for r in rows]
        dup = {k for k in ks if ks.count(k) > 1}
        if dup or not rows:
            sys.exit(f'{name}: 没有导出内容或题号重复 {dup}')
        print(f'{name}: {len(rows)}')
    bank['F'] = F
    used = {int(n) for n in re.findall(r'⟦(\d+)⟧', json.dumps({k: v for k, v in bank.items() if k != 'F'}, ensure_ascii=False))}
    ren = {o: n for n, o in enumerate(sorted(used))}
    bank['F'] = [F[o] for o in sorted(used)]
    body = json.dumps({k: v for k, v in bank.items() if k != 'F'}, ensure_ascii=False, separators=(',', ':'))
    body = re.sub(r'⟦(\d+)⟧', lambda m: f'⟦{ren[int(m[1])]}⟧', body)
    js = '/* 由 build_bank.py 自动生成，不要手改 */\nwindow.BANK=' + body + ';\nBANK.F=' + json.dumps(bank['F'], ensure_ascii=False, separators=(',', ':')) + ';\n'
    (HERE / 'bank.js').write_text(js, 'utf-8')
    print(f'formulas: {len(bank["F"])}, bank.js {len(js) // 1024} KB')


if __name__ == '__main__':
    main()

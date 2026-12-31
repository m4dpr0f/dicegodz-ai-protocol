// A paper, read: Markdown to blocks, blocks to a page and to plain text for the search. Everything a paper says is escaped; no markup of its
// own is let through, and only https addresses become links. Adapted from the reader Carrel Cloverjasper wrote for the studio's closed reading rooms.
import { escape as e } from '../lib/figure.js'
// a run of text is a list: a string, ['b', ...], ['i', ...], ['c', 'code'] or ['a', 'https://...', ...]
const squeeze = (out) => out.reduce((L, x) => { if (typeof x === 'string' && typeof L[L.length - 1] === 'string') L[L.length - 1] += x; else if (x !== '') L.push(x); return L }, [])
const past = (s, i) => { const k = s.indexOf('`', i + 1); return k < 0 ? i : k }
function closing(s, from, mark) { // where the star or stars opened before `from` are closed; what stands in `code` closes nothing
  for (let i = from; i < s.length; i++) {
    if (s[i] === '`') { i = past(s, i); continue }
    if (s[i] !== '*' || /\s/.test(s[i - 1]) || i === from) continue
    let n = 1; while (s[i + n] === '*') n++
    if (mark === 2 ? n >= 2 : n !== 2) return mark === 2 ? i + n - 2 : i
    i += n - 1 }
  return -1 }
export function inline(s, inLink) { const out = []; let at = 0, i = 0; const put = (node, to) => { out.push(s.slice(at, i), node); i = at = to }
  while (i < s.length) { const c = s[i]
    if (c === '`') { const k = s.indexOf('`', i + 1); if (k > i + 1) { put(['c', s.slice(i + 1, k)], k + 1); continue } }
    if (c === '*') { const n = s[i + 1] === '*' ? 2 : 1, k = /\S/.test(s[i + n] || '') ? closing(s, i + n, n) : -1; if (k > 0) { put([n === 2 ? 'b' : 'i', ...inline(s.slice(i + n, k), inLink)], k + n); continue } i += n; continue }
    if (!inLink && c === '[') { const m = /^\[([^\]]+)\]\(([^\s)]+)\)/.exec(s.slice(i)); if (m) { put(['a', m[2], ...inline(m[1], true)], i + m[0].length); continue } }
    if (!inLink && c === 'h') { const m = /^https:\/\/[^\s<>"'|*`]+/.exec(s.slice(i)); if (m) { let u = m[0].replace(/[.,;:!?]+$/, ''); while (u.endsWith(')') && !u.includes('(')) u = u.slice(0, -1).replace(/[.,;:!?]+$/, ''); put(['a', u, u], i + u.length); continue } }
    i++ }
  out.push(s.slice(at)); return squeeze(out) }
export const plain = (L) => L.map((x) => (typeof x === 'string' ? x : plain(x.slice(x[0] === 'a' ? 2 : 1)))).join('')
export const slugOf = (s) => (s.normalize('NFD').replace(/[\u0300-\u036f\u02bb\u2018\u2019'"“”]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/, '')) || 'part'
// blocks: ['h', level, id, ...text], ['p', ...text], ['q', [text], ...], ['l', first number or 0, [{ p: [[text]], l: [lists] }]], ['t', [head], [[cells]]], ['pre', text]
export function blocks(md) {
  const lines = md.replace(/\r/g, '').split('\n'), out = [], ids = new Set(); let buf = [], i = 0, title = null, subtitle = null
  const flush = () => { if (buf.length) { out.push(['p', ...inline(buf.join(' '))]); buf = [] } }
  const MARK = /^(\s*)([-*]|\d+\.)\s+(.*)$/, HEAD = /^(#{1,6})\s+(.*?)\s*#*$/, ROW = /^\s*\|.*\|\s*$/, FENCE = /^\s*```/
  const cells = (l) => l.trim().slice(1, -1).split(/(?<!\\)\|/).map((x) => x.trim().replace(/\\\|/g, '|'))
  while (i < lines.length) { const l = lines[i]; let m
    if (FENCE.test(l)) { flush(); const b = []; i++; while (i < lines.length && !FENCE.test(lines[i])) b.push(lines[i++]); i++; out.push(['pre', b.join('\n')]); continue }
    if (!l.trim() || /^\s*(-{3,}|\*{3,})\s*$/.test(l)) { flush(); i++; continue }
    if ((m = HEAD.exec(l))) { flush(); i++
      if (!title && m[1].length === 1) { title = inline(m[2]); continue }
      if (title && !subtitle && !out.length) { let j = i; while (j < lines.length && !lines[j].trim()) j++; if (!HEAD.test(lines[j] || '') && !/^\d/.test(m[2])) { const more = lines.slice(j).some((x) => /^#{1,2} /.test(x)), next = lines[j] || ''; if (more && /^(\*\*|By |Written|First|Second|\w+ version)/.test(next)) { subtitle = inline(m[2]); continue } } }
      const text = inline(m[2]), base = slugOf(plain(text)); let id = base, n = 2; while (ids.has(id) || /^p-\d+$/.test(id)) id = base + '-' + n++
      ids.add(id); out.push(['h', m[1].length, id, ...text]); continue }
    if (ROW.test(l)) { flush(); const rows = []; let ruled = false; while (i < lines.length && ROW.test(lines[i])) { const c = cells(lines[i++]); if (c.every((x) => /^:?-+:?$/.test(x))) ruled = true; else rows.push(c.map((x) => inline(x))) } out.push(['t', ruled ? rows[0] : [], rows.slice(ruled ? 1 : 0)]); continue }
    if (/^>/.test(l)) { flush(); const q = []; while (i < lines.length && /^>/.test(lines[i])) { const t = lines[i++].replace(/^>\s?/, ''); if (t.trim()) q.push(inline(t)) } out.push(['q', ...q]); continue }
    if (MARK.test(l)) { flush(); const root = [], open = []
      while (i < lines.length && (m = MARK.exec(lines[i]))) { const depth = m[1].length, no = /\d/.test(m[2]) ? parseInt(m[2], 10) : 0, words = [[m[3]]]; i++
        while (i < lines.length && lines[i].trim() && !MARK.test(lines[i]) && !HEAD.test(lines[i]) && !ROW.test(lines[i]) && !/^>/.test(lines[i]) && !FENCE.test(lines[i])) { const t = lines[i++]; if (/^\s+\*\*/.test(t)) words.push([t.trim()]); else words[words.length - 1].push(t.trim()) }
        while (open.length && open[open.length - 1].in > depth) open.pop()
        let top = open[open.length - 1]
        if (!top || top.in < depth || !!top.list[1] !== !!no) { if (top && top.in === depth) open.pop(); const list = ['l', no, []], under = open[open.length - 1]; if (under) { const it = under.list[2][under.list[2].length - 1]; (it.l = it.l || []).push(list) } else root.push(list); top = { in: depth, list }; open.push(top) }
        top.list[2].push({ p: words.map((w) => inline(w.join(' '))) }) }
      out.push(...root); continue }
    buf.push(l.trim()); i++ }
  flush()
  const least = Math.min(...out.filter((b) => b[0] === 'h').map((b) => b[1])); for (const b of out) if (b[0] === 'h') b[1] = Math.min(4, b[1] - least + 2) // the page's own title is the first level
  return { title, subtitle, blocks: out, ids }
}
// render(doc, link) -> { html, texts: [[id, words]], heads: [[level, id, words]] }. link(address) gives where a link may go, or null for plain words
export function render(doc, link = () => null) {
  const texts = [], heads = []; let n = 0
  const go = (u) => (/^https:\/\//.test(u) ? link(u) || u : u[0] === '#' && doc.ids.has(u.slice(1)) ? u : link(u))
  const put = (L) => L.map((x) => { if (typeof x === 'string') return e(x); const [k, ...r] = x; if (k === 'c') { const to = link(r[0]); return to ? `<a href="${e(to)}"><code>${e(r[0])}</code></a>` : `<code>${e(r[0])}</code>` } if (k === 'a') { const to = go(r[0]); return to ? `<a href="${e(to)}">${put(r.slice(1))}</a>` : put(r.slice(1)) } return `<${k === 'b' ? 'strong' : 'em'}>${put(r)}</${k === 'b' ? 'strong' : 'em'}>` }).join('')
  const mark = (words) => { const id = 'p-' + ++n; texts.push([id, words]); return id }
  const list = (b) => { const tag = b[1] ? 'ol' : 'ul'; return `<${tag}${b[1] > 1 ? ` start="${b[1]}"` : ''}>${b[2].map((it) => `<li id="${mark(it.p.map(plain).join(' '))}">${it.p.map((p, i) => (i ? '<br>' : '') + put(p)).join('')}${(it.l || []).map(list).join('')}</li>`).join('')}</${tag}>` }
  const html = doc.blocks.map((b) => { const [k, ...r] = b
    if (k === 'h') { const words = plain(b.slice(3)); texts.push([b[2], words]); heads.push([b[1], b[2], words]); return `<h${b[1]} id="${b[2]}">${put(b.slice(3))} <a class="here" href="#${b[2]}" aria-label="Link to this part">#</a></h${b[1]}>` }
    if (k === 'p') return `<p id="${mark(plain(r))}">${put(r)}</p>`
    if (k === 'q') return `<blockquote id="${mark(r.map(plain).join(' '))}">${r.map((x) => `<p>${put(x)}</p>`).join('')}</blockquote>`
    if (k === 'pre') return `<pre id="${mark(r[0])}" tabindex="0">${e(r[0])}</pre>`
    if (k === 'l') return list(b)
    const head = r[0].some((c) => c.length) ? `<thead><tr id="${mark(r[0].map(plain).join(' · '))}">${r[0].map((c) => `<th scope="col">${put(c)}</th>`).join('')}</tr></thead>` : ''
    return `<div class="wide" tabindex="0" role="region" aria-label="Table"><table>${head}<tbody>${r[1].map((c) => `<tr id="${mark(c.map(plain).join(' · '))}">${c.map((x) => `<td>${put(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` }).join('\n')
  return { html, texts, heads, title: doc.title && plain(doc.title), subtitle: doc.subtitle && put(doc.subtitle) }
}
// whether a paper says of itself, near its beginning or its end, that nobody has checked it
export const unchecked = (md) => /\bno (person|human|human being) (has|had) (yet |ever )?(checked|read|reviewed)|\b(nothing|none|not|neither)\b[^.]{0,80}\b(read|checked|reviewed) by (a|any) (person|human)|checked by: no person|\b(unread|unchecked) by (a|any) person|\bno person yet\b/i.test((md.slice(0, 5000) + '\n' + md.slice(-2500)).replace(/[*_]/g, '').replace(/\s+/g, ' '))

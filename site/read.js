// A paper's page. Without this script the page is whole; it only marks the words a search found, opens the contents where there is room, and takes a
// reader back to the list as they left it. It keeps nothing.
import { terms, foldAt } from '/papers/find.js'
const paper = document.querySelector('.paper'), box = document.querySelector('.contents'); if (box && innerWidth >= 1080) box.open = true
if (box) box.addEventListener('click', (e) => { if (e.target.closest('a') && innerWidth < 1080) box.open = false })
const up = document.getElementById('to-contents'); if (up && box) up.addEventListener('click', () => { box.open = true })
// back to the list: the last list this tab was on, with its search and its place, if the browser can say; else the paper's own place in the whole list
const isList = (u) => { try { return /^\/([a-z]{2}\/)?papers\/$/.test(new URL(u).pathname) } catch { return false } }
for (const a of document.querySelectorAll('a[href^="/papers/#"]')) a.onclick = (e) => { const n = window.navigation; if (!n || !n.entries || !n.currentEntry || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return
  const was = n.entries().slice(0, n.currentEntry.index).reverse().find((x) => isList(x.url)); if (was) { e.preventDefault(); n.traverseTo(was.key) } }
const q = (new URLSearchParams(location.search).get('find') || '').slice(0, 200), T = terms(q)
if (T.length) { const nodes = [], walk = document.createTreeWalker(paper, NodeFilter.SHOW_TEXT); while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('.here')) nodes.push(walk.currentNode)
  const spots = (inside) => { const out = []; for (const node of nodes) { const f = foldAt(node.data), hay = ' ' + f.t + ' ', cuts = []; for (const t of T) { const w = inside ? t : ' ' + t + (t.length < 3 ? ' ' : ''); let i = -1; while ((i = hay.indexOf(w, i + 1)) >= 0) { const s = inside ? i - 1 : i; if (s < 0) continue; let b = f.at[s + t.length - 1] + 1; while (b < node.data.length && /[\p{M}\udc00-\udfff]/u.test(node.data[b])) b++; cuts.push([f.at[s], b]) } } if (cuts.length) out.push([node, cuts.sort((x, y) => x[0] - y[0])]) } return out }
  let found = spots(false); if (!found.length) found = spots(true)
  const marks = []; for (const [node, cuts] of found) { const bits = document.createDocumentFragment(); let at = 0; for (const [a, b] of cuts) { if (a < at) continue; bits.append(node.data.slice(at, a)); const m = document.createElement('mark'); m.textContent = node.data.slice(a, b); bits.append(m); marks.push(m); at = b } bits.append(node.data.slice(at)); node.replaceWith(bits) }
  if (marks.length) { const start = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null; let i = start ? marks.findIndex((m) => start.contains(m)) : -1
    const bar = document.createElement('div'), where = document.createElement('span'), btn = (t, name, go) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', name); b.onclick = go; return b }
    const go = (n, move) => { if (marks[i]) marks[i].classList.remove('on'); i = (n + marks.length) % marks.length; marks[i].classList.add('on'); where.textContent = `“${q}”: ${i + 1} of ${marks.length}`; if (move) marks[i].scrollIntoView({ block: 'center' }) }
    bar.className = 'marks'; where.setAttribute('role', 'status'); bar.append(where, btn('↑', 'The place before', () => go(i - 1, true)), btn('↓', 'The next place', () => go(i + 1, true)), btn('×', 'Take the marks away', () => { for (const m of marks) m.replaceWith(m.textContent); bar.remove(); history.replaceState(history.state, '', location.pathname + location.hash) })); document.body.append(bar); go(Math.max(0, i), true) } }

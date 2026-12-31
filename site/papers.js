// The list of papers: search, topics and kinds. Without this script the list is whole and plain. Nothing typed ever becomes markup,
// and what is typed is not sent anywhere: the text of the papers is fetched once, when somebody first types, and searched on this device.
import { fill, LANGS } from '/lib/names.js'
import { terms, prepare, find } from '/papers/find.js'
const lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en', S = (await import(`/lib/lang/${lang}.js`)).default.S, home = lang === 'en' ? '/' : `/${lang}/`
const $ = (id) => document.getElementById(id), list = document.querySelector('.papers'), items = [...list.children], form = $('find'), box = $('q'), count = $('count'), also = $('also')
const el = (tag, cls, ...kids) => { const x = document.createElement(tag); if (cls) x.className = cls; x.append(...kids); return x }
const info = items.map((li) => ({ li, slug: li.id, title: li.querySelector('.t').textContent, about: li.querySelector('.about').textContent, by: li.dataset.by, kind: li.dataset.kind, topics: li.dataset.topics.split('|').join(' · '), all: li.dataset.topics.split('|') })), bySlug = new Map(info.map((x) => [x.slug, x]))
for (const x of info) { x.hits = el('div', 'hits'); x.hits.lang = 'en'; x.hits.dir = 'ltr'; x.li.append(x.hits) }
const from = new URLSearchParams(location.search), at = { topic: from.get('topic') || '', kind: from.get('kind') || '' }; box.value = (from.get('q') || '').slice(0, 200)
let ready = prepare(info), people = [], state = 'none' // none, loading, here, failed
const load = async () => { if (state !== 'none') return; state = 'loading'; draw()
  try { const r = await fetch('/papers/search.json'); if (!r.ok) throw new Error(String(r.status)); const d = await r.json(); ready = prepare(info, d.papers); people = prepare(d.authors.map(([title, path, kind]) => ({ slug: path, title, kind }))).map((p, i) => ({ ...p, name: d.authors[i][0], kind: d.authors[i][2], f: p.f.slice(0, 1) })); state = 'here' } catch { state = 'failed' }
  draw() }
const say = (t) => { if (count.textContent !== t) count.textContent = t }
function draw() { const q = box.value.trim(), asked = terms(q).length > 0, found = asked ? find(ready, q) : info.map((x) => ({ slug: x.slug, places: 0, hits: [] })), on = new Map(found.map((f) => [f.slug, f]))
  let n = 0; const order = []
  for (const x of info) { const f = on.get(x.slug), here = !!f && (!at.topic || x.all.includes(at.topic)) && (!at.kind || x.kind === at.kind); x.li.hidden = !here; if (here) n++; x.hits.replaceChildren()
    if (here && f.hits.length) { const to = `/papers/${x.slug}/?find=${encodeURIComponent(q)}`; for (const h of f.hits) { const a = el('a', 'hit', h.before, el('mark', '', h.hit), h.after); a.href = `${to}#${h.id}`; x.hits.append(a) } if (f.places > f.hits.length) { const a = el('a', 'more', fill(S.morePlaces, { n: f.places - f.hits.length })); a.href = to; a.lang = lang; a.dir = document.documentElement.dir; x.hits.append(a) } } }
  for (const f of found) order.push(bySlug.get(f.slug).li); for (const x of info) if (!on.has(x.slug)) order.push(x.li); if (order.some((li, i) => list.children[i] !== li)) list.append(...order)
  say(asked && state === 'loading' && !n ? S.looking : fill(S.count, { n, all: info.length }) + (asked && state === 'loading' ? ' · ' + S.looking : ''))
  also.replaceChildren()
  if (asked && state === 'failed') also.append(el('p', 'seal', S.unloaded))
  const them = asked && people.length ? find(people, q).slice(0, 6) : []
  if (them.length) { const ul = el('ul', 'people'); for (const t of them) { const p = people.find((x) => x.slug === t.slug), a = el('a', '', p.name); a.href = home + p.slug; ul.append(el('li', '', a, p.kind === 'machine' ? ` (${S.aMachine})` : p.kind === 'human' ? ` (${S.aPerson})` : '')) } also.append(el('h2', '', S.authorsNamed), ul) }
  if (!n && !(asked && state === 'loading')) { const b = el('button', '', S.clear); b.type = 'button'; b.onclick = () => { box.value = ''; at.topic = at.kind = ''; change(); box.focus() }; also.append(el('p', 'nothing', fill(S.nothing, { q: [q, at.topic, at.kind].filter(Boolean).join(' · ') })), el('p', '', S.nothingText), b) }
  $('chosen').textContent = [at.topic, at.kind].filter(Boolean).join(' · ')
  for (const g of [['topics', 'topic'], ['kinds', 'kind']]) for (const b of $(g[0]).children) b.setAttribute('aria-pressed', String(b.value === at[g[1]])) }
// the address keeps the search, so that it can be shared and so that Back finds it again
const keep = () => { const p = new URLSearchParams(); if (box.value.trim()) p.set('q', box.value.trim()); for (const k of ['topic', 'kind']) if (at[k]) p.set(k, at[k]); const t = p.toString(); history.replaceState(history.state, '', location.pathname + (t ? '?' + t : '') + (t ? '' : location.hash)) }
let later; const change = () => { clearTimeout(later); keep(); draw() }
const chips = (id, key, all) => { const n = new Map(); for (const v of all) if (v) n.set(v, (n.get(v) || 0) + 1); if (at[key] && !n.has(at[key])) at[key] = ''
  for (const [v, k] of [['', info.length], ...[...n].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))]) { const b = el('button', 'chip', v ? `${v} ` : S.any + ' ', el('small', '', String(k))); b.type = 'button'; b.value = v; if (v) b.lang = 'en'; b.onclick = () => { at[key] = at[key] === v ? '' : v; change() }; $(id).append(b) } }
chips('topics', 'topic', info.flatMap((x) => x.all)); chips('kinds', 'kind', info.map((x) => x.kind))
if (innerWidth > 700) $('narrow').open = true
box.oninput = () => { if (box.value.trim()) load(); clearTimeout(later); later = setTimeout(change, 140) }
form.onsubmit = (e) => { e.preventDefault(); if (box.value.trim()) load(); change(); if (innerWidth < 700) box.blur() }
form.hidden = false
// coming back: the same place in the list, once the list is as it was left
addEventListener('click', (e) => { if (e.target.closest && e.target.closest('main a')) history.replaceState({ y: scrollY }, '') }, true)
const y = history.state && history.state.y, back = (performance.getEntriesByType('navigation')[0] || {}).type !== 'navigate'
if (box.value.trim()) await load(); else draw()
if (back && y) requestAnimationFrame(() => scrollTo(0, y)); else if (location.hash.length > 1 && !box.value) { const x = $(location.hash.slice(1)); if (x) x.scrollIntoView() }

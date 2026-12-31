// The library and the site: built into a folder of their own and read back. Called by test/run.mjs with its is(what, true or false).
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, readdirSync, existsSync, rmSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { blocks, render } from '../bin/paper.mjs'
import { unfit, NEVER, FOOT, DOORS, desk } from '../bin/library.mjs'
import { fold, foldAt, prepare, find } from '../site/find.js'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), SITE = 'https://auth.timeknot.com'
const json = (p) => JSON.parse(readFileSync(p, 'utf8')), run = (...a) => spawnSync(process.execPath, a, { encoding: 'utf8' })
const under = (d, at = '') => readdirSync(join(d, at)).flatMap((f) => (statSync(join(d, at, f)).isDirectory() ? under(d, at + f + '/') : [at + f]))

export default async function (is) {
  const box = mkdtempSync(join(tmpdir(), 'library-test-'))
  try { desks(is, box); reader(is); site(is, box) } finally { rmSync(box, { recursive: true, force: true }) } }

// each thing that may never be public, made up here in pieces so that this file does not hold one itself
const at = '@', BAD = { 'an email address': [`write to a.person${at}example.org`, 'mail' + 'to:x'], 'a path on a computer': ['see C:' + '\\Users\\x\\y', 'in C:' + '/Users/x', 'in /c/' + 'Users/x', 'in ~' + '/.ssh/x'], 'a long key': ['the key 0a1b2c3d4e5f' + '60718293a4b5c6d7e8f90011', 'Zk3' + 'Qm8vT1xW5yB7nC2pD4rF6sG9hJ0kL3aE8uI5oP1t'], 'a key by its first letters': ['sk-' + 'abcdefghijklmnop', 'ghp_' + 'abcdefghijklmnopqrst'],
  'the number of a session': ['session' + 'Id', 'session id: ' + 'abc', '01234567-89ab-' + '4def-8123-456789abcdef'], 'a password with its value': ['the pass' + 'word: hunter', 'pass' + 'word is "moth"'], 'a secret with its value': ['MAIL_' + 'KEY=abcdef123'], 'a phone number': ['(555) 555-' + '0123', '+1 555 555 ' + '0123'], 'a card or account number': ['4111 1111 ' + '1111 1111'] }

function desks(is, box) { const from = join(box, 'studio'), to = join(box, 'public'); let n = 0
  mkdirSync(join(from, 'studies'), { recursive: true }); mkdirSync(join(to, 'papers'), { recursive: true }); const put = (f, t) => writeFileSync(join(from, f), t), copy = (f) => readFileSync(join(to, 'papers', f), 'utf8')
  const card = (o) => ({ file: 'studies/a-v2.md', verdict: 'public', slug: 'a', title: 'A paper', about: 'What it asks.', by: [{ name: 'Tapper Mossworth', part: 'wrote it' }], when: '2026-12-31', kind: 'study', topics: ['the game'], cut: [], earlier: ['studies/a-v1.md'], ...o }), take = (...c) => desk({ from, to, docx: 'none' }).take(c), empty = () => !existsSync(join(to, 'papers.json')) && !readdirSync(join(to, 'papers')).length
  for (const [what, list] of Object.entries(BAD)) for (const t of list) { is('told: ' + what, unfit('a line\n' + t).some((x) => x.what === what && x.line === 2)); put('studies/a-v2.md', `# A paper\n\nQuiet words.\n\n${t}\n`); const r = take(card()); is('refused: ' + what, r.faults.length === 1 && empty()); is('and not repeated: ' + what, !JSON.stringify([r.faults, r.notes]).includes(t)); n++ }
  is('every kind of forbidden thing is tried', NEVER.every(([w]) => BAD[w])); is('refused on the card too', (put('studies/a-v2.md', '# A\n\nx\n'), take(card({ about: `ask a${at}example.org` })).faults.length === 1 && empty()))
  is('ordinary words pass', !unfit('The password is kept by its scribe. Read https://example.org/d/0123456789abcdef0123456789abcdef and [this](https://rts.timeknot.com/explore/staves/). A session id is never written here. 2026-12-31, 1,200,300.').length)
  const text = '# A paper\n\nKeep this. SECRET WORDS here.\n\nSee [b](b-v3.md), [code](../scripts/x.mjs) and [out](https://example.org/x).\n\nTwice. Twice.\n'; put('studies/a-v2.md', text); put('studies/b-v3.md', '# B\n\nWords.\n')
  for (const cut of [{ find: 'NOT THERE', put: '' }, { find: 'Twice.', put: '' }, { find: '', put: '' }]) { const r = take(card({ verdict: 'public after cuts', cut: [cut] })); is('a cut must be found exactly once', r.faults.length === 1 && empty()) }
  const r = take(card({ verdict: 'public after cuts', cut: [{ find: ' SECRET WORDS here.', put: '', why: 'x' }] }), card({ slug: 'b', file: 'studies/b-v3.md', title: 'B' }), card({ slug: 'c', file: 'studies/story-of-gangs-of-no-v1.md', verdict: 'title only (closed edition)', title: 'C' }), card({ slug: 'd', file: 'nowhere.md', verdict: 'hold' })), all = json(join(to, 'papers.json')), a = all.find((x) => x.slug === 'a')
  is('taken in', !r.faults.length && all.length === 3 && a.file === 'a-v2' && a.cut === 1 && a.earlier.join() === 'a-v1'); is('what was cut is gone, and the page says that something was', !copy('a-v2.md').includes('SECRET') && copy('a-v2.md').includes(FOOT)); is('nothing cut, nothing said', !copy('b-v3.md').includes(FOOT))
  is('a private file is named in plain words; a paper here is a link', copy('a-v2.md').includes(`[b](${SITE}/papers/b/), code and [out](https://example.org/x)`)); is('a closed paper has no copy, only its door', all.find((x) => x.slug === 'c').closed === DOORS.no && !readdirSync(join(to, 'papers')).some((f) => /^[cd]-/.test(f)))
  put('studies/a-v3.md', '# A paper, again\n\nNew.\n'); take(card({ file: 'studies/a-v3.md', earlier: [] })); is('a new number keeps the old one', json(join(to, 'papers.json')).find((x) => x.slug === 'a').earlier.includes('a-v2') && existsSync(join(to, 'papers', 'a-v2.md')))
  is('one paper has one slug', take(card({ slug: 'another', file: 'studies/a-v3.md' })).faults.length === 1)
  put('studies/one-more-v1.md', '# One more\n\nBy Tapper Mossworth, a machine, 31 December 2026.\n'); const o = run(join(ROOT, 'bin/library.mjs'), 'add', 'studies/one-more-v1.md', '--about', 'One more.', '--from', from, '--to', to, '--docx', 'none'), one = json(join(to, 'papers.json')).find((x) => x.slug === 'one-more')
  is('one paper is one command', o.status === 0 && one && one.title === 'One more' && one.by[0].name === 'Tapper Mossworth' && one.when === '2026-12-31')
  is('nothing forbidden stands in what is public', !desk({ from: null, to: ROOT, docx: 'none' }).look().length) }

function reader(is) { const h = render(blocks('# T\n\nA <script>x</script> [b](javascript:x) [c](https://example.org/"x) `d<e`\n\n## One\n\n| a | b |\n|---|---|\n| <i>1 | 2 |\n\n## One\n\n- x\n  - y\n'), () => null).html
  is('a paper is only words', !/<script|<i>|javascript:[^<]*"|href="javascript/.test(h) && h.includes('&lt;script&gt;')); is('two headings alike have two addresses', new Set([...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])).size === [...h.matchAll(/ id="/g)].length); is('a table scrolls by itself', h.includes('<div class="wide"'))
  for (const t of ['ʻŌlelo Noʻeau', 'CAFÉ “x”', 'pixie-led', 'Straße 中文 العربية']) is('folded alike', fold(t) === foldAt(t).t) }

function site(is, box) { const out = join(box, 'dist'), made = run(join(ROOT, 'bin/site.mjs'), out); is('the site is built', made.status === 0); if (made.status) { console.log(made.stderr); return }
  const files = new Set(under(out)), pages = [...files].filter((f) => f.endsWith('.html')), text = new Map(pages.map((f) => [f, readFileSync(join(out, f), 'utf8')])), ids = new Map([...text].map(([f, t]) => [f, new Set([...t.matchAll(/ id="([^"]*)"/g)].map((m) => m[1]))])), cat = json(join(ROOT, 'papers.json'))
  // every link inside leads somewhere, and to a place that is there
  const lost = new Set(); for (const [f, t] of text) for (const m of t.matchAll(/ (?:href|src)="([^"]*)"/g)) { let u = m[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'"); if (u.startsWith(SITE)) u = u.slice(SITE.length) || '/'; if (/^https:\/\//.test(u)) continue; const [p, id] = u.replace(/\?[^#]*/, '').split('#'), to = !p ? f : p.startsWith('/') ? (p.slice(1) + (p.endsWith('/') ? 'index.html' : '')) : null; if (!to || !files.has(to)) lost.add(`${f}: ${u}`); else if (id && !(ids.get(to) || new Set()).has(decodeURIComponent(id))) lost.add(`${f}: ${u}`) }
  if (lost.size) console.log([...lost].slice(0, 8).join('\n')); is('every link leads somewhere', !lost.size)
  // the strict policy: no script, style or handler in a page's own markup, and no address said twice
  const tags = (t) => t.match(/<[a-z][^>]*>/gi) || []; is('no script or style in a page', [...text.values()].every((t) => !/<script(?![^>]* src="\/)|<script[^>]*>[^<]|<style|<iframe|<base/i.test(t) && tags(t).every((g) => !/\s(on\w+|style)\s*=(?=(?:[^"]*"[^"]*")*[^"]*$)|href="javascript:/i.test(g))))
  is('no id twice', [...text].every(([, t]) => { const l = [...t.matchAll(/ id="([^"]*)"/g)].map((m) => m[1]); return new Set(l).size === l.length })); is('the policy stands', readFileSync(join(out, '_headers'), 'utf8').includes("script-src 'self'; style-src 'self'"))
  is('every page has a title and a description', [...text.values()].every((t) => /<title>[^<]+<\/title>/.test(t) && /name="description" content="[^"]+"/.test(t)))
  // people and machines
  const old = text.get('tapper-mossworth/index.html'); for (const s of readdirSync(join(ROOT, 'authors'))) { const c = join(ROOT, 'authors', s, 'companies'); if (!existsSync(c)) continue; for (const f of readdirSync(c).filter((f) => f.endsWith('.json'))) for (const m of json(join(c, f)).members || []) { const p = `${s}/${f.slice(0, -5)}/${m.key}/index.html`, t = text.get(p); is('a page for ' + m.name, !!t && t.includes('a machine: ') && t.includes('What they made')); if (s === 'tapper-mossworth') is('the old address of ' + m.name, ids.get('tapper-mossworth/index.html').has(`${f.slice(0, -5)}-${m.key}`) && old.includes(`href="/${p.slice(0, -10)}"`)) } }
  const work = json(join(ROOT, 'made.json')); for (const k of work) { const c = json(join(ROOT, 'authors', k.of, 'companies', k.run + '.json')), keys = new Set(c.members.map((m) => m.key)); is('made.json names only helpers there are: ' + k.run, [...Object.keys(k.helpers || {}), ...Object.values(k.papersFor || {}).flat()].every((x) => keys.has(x))) }
  // the papers
  const list = text.get('papers/index.html'), S = json(join(out, 'papers/search.json')); is('the list is whole with no script', cat.every((x) => ids.get('papers/index.html').has(x.slug)) && !cat.some((x) => !x.closed && !list.includes(`href="/papers/${x.slug}/"`))); is('Papers comes first in every menu', [...text.values()].every((t) => /<header><nav><a href="\/(\w\w\/)?papers\/"/.test(t)))
  const names = new Set(cat.map((x) => x.slug)); is('every file in papers/ is in the catalogue', readdirSync(join(ROOT, 'papers')).every((f) => names.has(f.replace(/-v\d+\.(md|docx)$/, '')))); is('every slug once', names.size === cat.length)
  for (const x of cat) { if (x.closed) { is('closed: ' + x.slug, !files.has(`papers/${x.slug}/index.html`) && !S.papers[x.slug] && Object.values(DOORS).includes(x.closed)); continue } is('a page for ' + x.slug, files.has(`papers/${x.slug}/index.html`) && S.papers[x.slug].length > 0 && S.papers[x.slug].every(([id]) => ids.get(`papers/${x.slug}/index.html`).has(id))) }
  const cards = cat.map((x) => ({ slug: x.slug, title: x.title, about: x.about, by: x.by.map((b) => b.name).join(', '), kind: x.kind, topics: x.topics.join(' ') })), ready = prepare(cards, S.papers), has = (q, slug) => find(ready, q).find((r) => r.slug === slug)
  for (const [q, slug] of [['knockers', 'the-wedding-and-the-chip'], ['KNÓCKERS', 'the-wedding-and-the-chip'], ['fugitive', 'the-satchel-the-stick-and-the-flag'], ['Kestrel Dreamcaper', 'eight-seats-at-broken-crown'], ['nexus', 'hearts-and-hearths']]) { const r = has(q, slug); is(`"${q}" finds ${slug}`, !!r); if (r && q === 'knockers') is('with the sentence and the place', r.hits.length > 0 && fold(r.hits[0].hit).startsWith('knocker') && ids.get(`papers/${slug}/index.html`).has(r.hits[0].id)) }
  is('nothing is found for nonsense', !find(ready, 'zzqxv').length); const map = readFileSync(join(out, 'sitemap.xml'), 'utf8'); is('the map of the site', cat.every((x) => x.closed || map.includes(`<loc>${SITE}/papers/${x.slug}/</loc>`)) && [...map.matchAll(/<loc>([^<]+)/g)].every((m) => files.has(m[1].slice(SITE.length + 1) + 'index.html')) && readFileSync(join(out, 'robots.txt'), 'utf8').includes('sitemap.xml'))
}

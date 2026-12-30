import * as R from '../lib/record.js'
const out = document.getElementById('out'), RULES = ['sha256.js', 'words.js', 'phenomena.js', 'sphere.js', 'record.js']
const get = async (u) => { const r = await fetch(u, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw new Error(`answer ${r.status}`); return r.json() }
const line = (tag, text, cls) => { const x = document.createElement(tag); x.textContent = text; if (cls) x.className = cls; return x }
async function check(load) {
  out.replaceChildren(line('p', 'Checking…'))
  try { const r = await load(), v = await R.verify(r, { beacon: get, issue: get })
    if (r.announcement) { const t = (await Promise.all(RULES.map(async (f) => (await fetch('../lib/' + f)).text()))).join('\n'), h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((x) => x.toString(16).padStart(2, '0')).join(''); v.push(r.version === R.VERSION ? { what: 'The rules are the ones announced', ok: h === r.announcement.rules, note: h.slice(0, 12) } : { what: 'The rules are the ones announced', ok: null, note: 'made under another version of the protocol' }) }
    const ul = document.createElement('ul'); ul.className = 'checks'; for (const x of v) ul.append(line('li', `${x.ok === null ? 'Cannot say' : x.ok ? 'Yes' : 'NO'}: ${x.what}.${x.note ? ' (' + x.note + ')' : ''}`, x.ok === null ? 'dunno' : x.ok ? 'yes' : 'no'))
    const bad = v.filter((x) => x.ok === false).length; out.replaceChildren(line('h2', String((r.identity && r.identity.name) || 'A record')), ul, line('p', bad ? `${bad} checks failed. Do not trust this record.` : 'Nothing failed.', bad ? 'no' : 'yes'))
  } catch (e) { out.replaceChildren(line('p', 'That could not be read as a record: ' + e.message, 'no')) }
}
const slug = (s) => check(() => get(`../${s}/record.json`))
for (const b of document.querySelectorAll('button[data-who]')) b.onclick = () => slug(b.dataset.who)
document.querySelector('input[type=file]').onchange = (e) => { const f = e.target.files[0]; if (f && f.size < 2e6) check(async () => JSON.parse(await f.text())) }
const w = new URLSearchParams(location.search).get('who'); if (w && /^[a-z0-9-]{1,61}$/.test(w)) slug(w)

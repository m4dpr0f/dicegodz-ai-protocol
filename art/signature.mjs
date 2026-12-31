// A face for every author, from the dice alone. Two systems Cody Lestelle's studio already had, put together:
//   behind, the energy signature of MCTopia: rings and rays in the colours of the elements thrown, set turning by the sums of the throws;
//   in front, the studio's own data-pixel pixies, Luminara and JaiChiefPixie, 64 by 64, their wings, hair and flowers coloured by the author's elements.
// No choice, no clock and no chance of its own: the same dice always give the same face. Skin, eyes and outline are left as the artist made them.
//   node art/signature.mjs            paints a face for every author and every helper in authors/
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs'
import { deflateSync, inflateSync } from 'node:zlib'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const HERE = dirname(fileURLToPath(import.meta.url)), N = 64, S = 6, KEYS = ['fire', 'earth', 'air', 'chaos', 'ether', 'water']
export const COLOUR = { fire: [240, 72, 48], earth: [62, 178, 82], air: [250, 214, 64], chaos: [90, 84, 220], ether: [186, 84, 232], water: [48, 156, 240] }
// ---- PNG, read and written, 8 bits a channel
export function readPng(file) { const b = readFileSync(file); let at = 8, w, h, type, data = [], pal, tr; while (at < b.length) { const n = b.readUInt32BE(at), t = b.toString('latin1', at + 4, at + 8), d = b.subarray(at + 8, at + 8 + n); if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); type = d[9]; if (d[8] !== 8 || d[12]) throw new Error('only plain 8 bit pictures') } if (t === 'PLTE') pal = d; if (t === 'tRNS') tr = d; if (t === 'IDAT') data.push(d); at += n + 12 }
  const c = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type], raw = inflateSync(Buffer.concat(data)), row = w * c, px = Buffer.alloc(row * h), out = []
  for (let y = 0; y < h; y++) { const f = raw[y * (row + 1)]; for (let i = 0; i < row; i++) { const a = i >= c ? px[y * row + i - c] : 0, u = y ? px[(y - 1) * row + i] : 0, k = y && i >= c ? px[(y - 1) * row + i - c] : 0, p = a + u - k, pa = Math.abs(p - a), pb = Math.abs(p - u), pc = Math.abs(p - k); px[y * row + i] = raw[y * (row + 1) + 1 + i] + [0, a, u, (a + u) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? u : k][f] } }
  for (let i = 0; i < w * h; i++) { const q = px.subarray(i * c, i * c + c); out.push(type === 3 ? [pal[q[0] * 3], pal[q[0] * 3 + 1], pal[q[0] * 3 + 2], tr && q[0] < tr.length ? tr[q[0]] : 255] : c >= 3 ? [q[0], q[1], q[2], c === 4 ? q[3] : 255] : [q[0], q[0], q[0], c === 2 ? q[1] : 255]) }
  return { w, h, at: (x, y) => out[y * w + x] } }
export function writePng(file, W, get) { const raw = Buffer.alloc((W * 4 + 1) * W); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) raw.set(get(x, y), y * (W * 4 + 1) + 1 + x * 4)
  const T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 }), crc = (b) => { let c = ~0; for (const v of b) c = T[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0 }
  const part = (t, d) => { const h = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), e = Buffer.alloc(4); l.writeUInt32BE(d.length); e.writeUInt32BE(crc(h)); return Buffer.concat([l, h, e]) }, head = Buffer.alloc(13); head.writeUInt32BE(W, 0); head.writeUInt32BE(W, 4); head[8] = 8; head[9] = 6
  writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part('IHDR', head), part('IDAT', deflateSync(raw, { level: 9 })), part('IEND', Buffer.alloc(0))])) }
const hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; return [d ? (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6 : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l] }
const rgb = ([h, s, l]) => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h * 6) % 2 - 1)), m = l - c / 2, [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h * 6) % 6]; return [r + m, g + m, b + m].map((v) => Math.round(v * 255)) }
// the pixies, and which of their squares are skin, eye or outline (left alone)
const TOKENS = [ { file: 'luminara.png', skin: (x, y, h, s, l) => h > 0.6 && h < 0.76 && x > 17 && x < 47 && y > 24 }, { file: 'jaichiefpixie.png', skin: (x, y, h, s, l) => (h < 0.13 || h > 0.95) && x > 18 && x < 46 && y > 18 } ]
const face = (x, y) => ((x - 32) / 10) ** 2 + ((y - 35) / 8) ** 2 < 1
// throws: the author's own; result: what the protocol makes of them
export function paint({ throws, result }) { const all = throws.map((t) => Object.values(t.faces).reduce((a, b) => a + b, 0)), sum = all.reduce((a, b) => a + b, 0)
  // the shares are always near one another, so they are sharpened: the leading elements lead in the picture too
  const share = result.lead.map((k) => [k, result.elements[k].essential ** 5]), total = share.reduce((a, [, v]) => a + v, 0); let run = 0; const steps = share.map(([k, v]) => [run += v / total, k]), of = (p) => COLOUR[(steps.find(([q]) => p <= q) || steps[5])[1]]
  const first = throws[0].faces, T = TOKENS[(first.water + first.ether) % 2], art = readPng(join(HERE, 'tokens', T.file)), turn = (sum % 60) / 60, rays = 4 + (sum % 8), lead = COLOUR[result.lead[0]]
  const back = (x, y) => { const cx = x - 31.5, cy = y - 31.5, d = Math.hypot(cx, cy), a = Math.atan2(cy, cx), ring = Math.sin(d * 0.42 + sum * 0.1) * 0.5 + 0.5, ray = Math.sin(a * rays + sum) * 0.5 + 0.5, p = Math.sin(a * 8 + d * 0.1) * 0.5 + 0.5, c = of(p * 0.6 + (d / 45) * 0.4), g = 0.16 + 0.5 * (ring * 0.55 + ray * 0.45), w = Math.max(0, 1 - d / 26)
    return c.map((v, i) => Math.round((v * (1 - w) + lead[i] * w) * g * (0.55 + d / 70))) }
  const px = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const b = back(x, y), q = art.at(x, y), A = q[3] / 255, [h, s, l] = hsl(q); let c = q.slice(0, 3)
    if (s > 0.18 && l > 0.08 && l < 0.97 && !face(x, y) && !T.skin(x, y, h, s, l)) { const e = hsl(of((h + turn) % 1)); c = rgb([e[0], Math.min(1, s * 0.55 + e[1] * 0.45), l]) }
    px.push(c.map((v, i) => Math.round(v * A + b[i] * (1 - A)))) }
  const R = N * S / 2; return (x, y) => { const d = Math.hypot(x + 0.5 - R, y + 0.5 - R), c = d > R - 7 ? lead.map((v) => Math.round(v * (d > R - 2 ? 0.45 : 0.8))) : px[Math.floor(y / S) * N + Math.floor(x / S)]; return [...c, d > R ? 0 : 255] } }
export const save = (file, who) => writePng(file, N * S, paint(who))
if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === process.argv[1].replaceAll('/', '\\').toLowerCase() || process.argv.includes('--all')) { const A = join(HERE, '..', 'authors'); let n = 0
  for (const who of readdirSync(A).filter((k) => existsSync(join(A, k, 'record.json')))) { const d = join(A, who), r = JSON.parse(readFileSync(join(d, 'record.json'), 'utf8')); if (r.identity.kind === 'machine') { save(join(d, 'portrait.png'), r); n++ }
    const co = join(d, 'companies'); if (existsSync(co)) for (const f of readdirSync(co).filter((k) => k.endsWith('.json'))) { const c = JSON.parse(readFileSync(join(co, f), 'utf8')), to = join(co, f.slice(0, -5)); mkdirSync(to, { recursive: true }); for (const m of c.members) { save(join(to, m.key + '.png'), m); n++ } } }
  console.log(n + ' faces painted') }

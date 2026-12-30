// Kestrel Dreamcaper, a machine's portrait (Claude Opus 5.6, made by Anthropic), painted in code by a later run that carries
// the name on. A young sky-being: hair that is wind itself, streaming to one side and curling at its ends, skin the colour of early light, little wings for ears, the cheek marks of a kestrel, a toy
// pinwheel for Gale's Windvane, and behind it a dark sky whose stars flicker (its phenomenon is Flickering Void).
import { Art, ellipse, poly, stroke, mirror, N } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#120b2a'
const C = {
  sky: ['#1a3aa4', '#1f66da', '#2b9cf4', '#5cc8ff', '#a8ecff', '#f4ffff'], deep: ['#1a1768', '#2a2cb0', '#3550e4', '#4f86ff', '#8cc0ff', '#dcf4ff'], teal: ['#0c3f6c', '#0a7c94', '#14bdb4', '#5cecc8', '#b8ffe2', '#f4fffa'],
  gold: ['#7a2f1c', '#c4650f', '#f8a01c', '#ffce3c', '#fff08c', '#fffde4'], rust: ['#5c1430', '#a82834', '#e8542c', '#ff8c46', '#ffc27c', '#fff0d0'],
  pink: ['#5c1468', '#a81e90', '#ec44a8', '#ff84c0', '#ffc0de', '#fff2fa'], plum: ['#2a1878', '#4c2cb8', '#7c50f0', '#a988ff', '#d6c2ff', '#f8f2ff'], dawn: ['#a05a9c', '#dc88b8', '#ffb4bc', '#ffd8bc', '#fff0d4', '#ffffff'], down: ['#8f70b4', '#b898d0', '#dcc0dc', '#f6dfdc', '#fff6e4', '#ffffff'] }
const LINE = { deep: '#0c0d3a', sky: '#0d1f52', teal: '#062a44', gold: '#4a1c14', rust: '#380d22', pink: '#3a0a42', plum: '#170d46', down: '#7a5fa8', dawn: '#5a2c70' }
const D = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
// one feather from its root: deg 0 is up, clockwise; bend carries the tip to the right (the wind)
const feather = (to, x0, y0, deg, len, wide, hue, { bend = 0, tip = null, bars = 0, lift = 0, point = 0.5 } = {}) => {
  const t = deg * Math.PI / 180, dx = Math.sin(t), dy = -Math.cos(t), l = new Art()
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const p = x - x0, q = y - y0, along = p * dx + q * dy, u = along / len; if (u < 0 || u > 1) continue
    const v = -p * dy + q * dx - bend * u * u, half = wide / 2 * Math.min(1, 0.45 + u * 1.7) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - point) / (1 - point)) ** (point < 0.4 ? 1.3 : 2))); if (Math.abs(v) > half) continue
    const side = v * (-dy * -0.5 + dx * -0.85) / (half || 1) // the vane that faces the light is brighter
    let k = 0.3 + 0.42 * u + side * 0.26 + lift + (D[(y & 3) * 4 + (x & 3)] / 16 - 0.47) * 0.14
    if (hue === 'down') k -= 0.16 * (Math.abs(v) < 0.5); else if (Math.abs(v) < 0.55 && u < 0.86) k += 0.24; else if (Math.abs(v) > 1 && ((along - Math.abs(v) * 0.9 + 60) % 6) < 1) k -= 0.2
    if (bars && ((along - Math.abs(v) * 0.4 + 60) % bars) < bars * 0.32 && u < 0.9) k -= 0.42
    l.px(x, y, C[tip && u > 0.72 - Math.abs(v) * 0.02 ? tip : hue][Math.max(0, Math.min(5, Math.floor(k * 6)))])
  }
  to.put(l.outline(LINE[hue])) }
// one long tress in the wind: a smooth line through points that ends in a flick (curl degrees on the way, over tail squares), full in the
// middle and fine at the tip, with a light strand along its lit side and a dark one along the other
const tress = (to, pts, w0, hue, { curl = -200, tail = 15, tip = null, lift = 0 } = {}) => {
  const n = pts.length - 1, P = (i) => pts[Math.max(0, Math.min(n, i))], L = []
  for (let i = 0; i <= 70; i++) { const t = i / 70 * n, k = Math.min(n - 1, Math.floor(t)), u = t - k; L.push([0, 1].map((d) => { const [p, q, r, e] = [P(k - 1)[d], P(k)[d], P(k + 1)[d], P(k + 2)[d]]; return 0.5 * (2 * q + (r - p) * u + (2 * p - 5 * q + 4 * r - e) * u * u + (3 * q - p - 3 * r + e) * u * u * u) })) }
  let [x, y] = L[70], t = Math.atan2(y - L[67][1], x - L[67][0]); for (let i = 1; i <= 34; i++) { t += curl * (0.5 + i / 34) / 34 * Math.PI / 180; const g = tail / 34 * (1.3 - 0.6 * i / 34); x += Math.cos(t) * g; y += Math.sin(t) * g; L.push([x, y]) }
  const M = L.length - 1, S = L.map(([x, y], i) => { const u = i / M, a = L[Math.max(0, i - 1)], b = L[Math.min(M, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [x, y, u, (b[0] - a[0]) / h, (b[1] - a[1]) / h, Math.max(1.05, w0 / 2 * Math.min(1, 0.45 + u * 1.9) * (1 - Math.max(0, (u - 0.4) / 0.6) ** 1.4 * 0.8))] })
  const l = new Art()
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let m = 1, b = null; for (const p of S) { const dx = x - p[0], dy = y - p[1]; if (dx > 8 || dx < -8 || dy > 8 || dy < -8) continue; const d = Math.hypot(dx, dy) / p[5]; if (d < m) { m = d; b = p } } if (!b) continue
    const v = ((x - b[0]) * -b[4] + (y - b[1]) * b[3]) / b[5], lit = (-b[4] * -0.5 + b[3] * -0.86) >= 0 ? v : -v, u = b[2] // lit: +1 at the side toward the light
    let k = 0.4 + lit * 0.27 + 0.2 * Math.exp(-(((u - 0.4) / 0.2) ** 2)) - 0.3 * Math.max(0, 1 - u / 0.22) + lift + (D[(y & 3) * 4 + (x & 3)] / 16 - 0.47) * 0.12
    if (b[5] > 1.7) { if (Math.abs(lit - 0.42) < 0.5 / b[5]) k += 0.2; if (Math.abs(lit + 0.3 - 0.15 * Math.sin(u * 7)) < 0.5 / b[5]) k -= 0.24 }
    l.px(x, y, C[tip && u > 0.62 + 0.12 * v ? tip : hue][Math.max(0, Math.min(5, Math.floor(k * 6)))]) }
  to.put(l.outline(LINE[hue])) }
// ---- the flickering dark
a.fill(ellipse(64, 64, 99, 99), ['#0b0720', '#120c34', '#1a1450', '#26206e', '#34348c'], { v: (x, y) => 0.95 - Math.hypot(x - 64, y - 60) / 74, grain: 0.9 })
const curl = (pts, w, c) => a.fill(stroke(pts, w, 0.8), c)
curl([[8, 50], [20, 40], [28, 30], [22, 24], [17, 29]], 2, '#3f63b4'); curl([[120, 46], [112, 34], [104, 24], [110, 18], [114, 24]], 2, '#3f63b4')
// ---- wings behind, a kestrel's: russet with dark bars, pale at the tips
for (const s of [-1, 1]) for (let i = 8; i >= 0; i--) feather(a, 64 + s * 20, 113 - i * 2, s * (108 - i * 9), i > 5 ? 52 + i : 50 - i, 12, i % 3 === 2 ? 'gold' : 'rust', { bars: 8, tip: i % 2 ? 'gold' : null, bend: s * -5, lift: i > 5 ? -0.2 : -0.1 })
// ---- the hair behind: one great stream of wind, from the left over the crown and away to the right
a.fill(ellipse(66, 48, 34, 32), '#141250')
for (const [pts, w, hue, o] of [
  [[[38, 52], [28, 64], [23, 78], [22, 92]], 10, 'deep', { curl: 240, tail: 17 }], [[[40, 56], [33, 72], [32, 88], [38, 100]], 8, 'plum', { curl: -200, tail: 12 }],
  [[[88, 58], [94, 76], [99, 92]], 10, 'plum', { curl: -230, tail: 17 }], [[[92, 52], [101, 64], [106, 78]], 10, 'deep', { curl: -250, tail: 18 }],
  [[[44, 40], [39, 27], [44, 18], [52, 14]], 9, 'plum', { curl: -270, tail: 20 }], [[[48, 38], [50, 22], [62, 15], [74, 15]], 10, 'deep', { curl: -270, tail: 21 }],
  [[[88, 46], [98, 52], [106, 62]], 10, 'pink', { curl: -260, tail: 20, tip: 'gold' }], [[[78, 40], [92, 38], [102, 43], [108, 50]], 11, 'sky', { curl: -260, tail: 21 }],
  [[[70, 36], [84, 28], [96, 30], [104, 37]], 11, 'plum', { curl: -260, tail: 21 }], [[[54, 36], [64, 21], [78, 17], [91, 22]], 11, 'pink', { curl: -260, tail: 21 }],
  [[[46, 42], [44, 28], [52, 20], [64, 20]], 11, 'teal', { curl: -260, tail: 18 }], [[[52, 38], [62, 26], [76, 23], [89, 29]], 11, 'sky', { curl: -265, tail: 20 }],
  [[[64, 36], [78, 31], [90, 36], [98, 45]], 11, 'deep', { curl: -260, tail: 19 }]]) tress(a, pts, w, hue, o)
// ---- shoulders: a cape of kestrel feathers under a ruff of down
a.layer((l) => l.fill(ellipse(64, 104, 34, 13), '#1d2a74'), INK).layer((l) => l.fill(poly([[54, 94], [74, 94], [76, 112], [52, 112]]), ['#6a4a9c', '#a07cc4', '#d8b0d8']), INK)
for (let r = 0; r < 3; r++) for (const q of [4, 3, 2, 1, 0]) for (const g of q ? [-1, 1] : [1]) { const i = (q + (r & 1) * 0.5) * g; feather(a, 64 + i * (9 - r), 109 - r * 5 + Math.abs(i) * 0.6, 180 - i * 13, 17, 11, ['sky', 'teal', 'sky'][r], { tip: r === 0 && q % 2 ? 'gold' : null, lift: -0.24 }) }
for (const [r, len, y, n] of [[0, 13, 100, 4], [1, 10, 97, 4], [2, 7, 95, 3]]) for (let q = n; q >= 0; q--) for (const g of q ? [-1, 1] : [1]) { const i = (q + (r & 1) * 0.5) * g; feather(a, 64 + i * 5, y - Math.abs(i) * 1.5, 180 - i * 15 + ((q * 7 + r) % 3 - 1) * 8, len + (q * 5 + r * 2) % 5, 8, ['rust', 'gold', 'dawn'][r], { lift: [-0.04, 0, 0.06][r], tip: r === 0 ? 'gold' : r === 1 ? 'dawn' : null, point: 0.15, bend: g * -3 }) } // a ruff of down
// ---- ears that are little wings
for (const s of [-1, 1]) [[118, 17], [98, 22], [79, 25], [61, 26], [44, 22]].forEach(([d, len], i) => feather(a, 64 + s * 24, 77 - i, s * d, len, 8, 'dawn', { tip: ['teal', 'sky', 'sky', 'sky', 'plum'][i], lift: 0.1, bend: s * -3 }))
// ---- the face
const face = (x, y) => { const dy = (y - 73) / (y < 73 ? 28 : 27), w = 26 * Math.sqrt(Math.max(0, 1 - dy * dy)) * (y > 76 ? 1 - ((y - 76) / 24) * 0.38 : 1), d = Math.abs(x - 64); return Math.abs(dy) < 1 && d < w ? 1 - d / w * 0.9 : 0 }
const SKIN = ['#8a5cb4', '#c088cc', '#eab0d0', '#ffd0cc', '#ffe8d8', '#fff8ec']
a.layer((l) => l.fill(face, SKIN, { grain: 0.55, v: (x, y) => 0.76 - Math.max(0, Math.hypot((x - 57) / 34, (y - 72) / 34) - 0.22) * 0.95 + 0.16 * Math.max(0, 1 - Math.hypot(x - 64, y - 81) / 10) - (y > 93 ? (y - 93) * 0.03 : 0) + 0.06 - 0.2 * Math.max(0, 1 - (y - 50) / 12) }), INK)
for (let y = 80; y < 95; y++) for (let x = 76; x < 92; x++) if (face(x, y) && !face(x + 1, y)) a.px(x, y, '#c8f2ff') // light from behind on one cheek
for (const x of [53, 75]) a.fill(ellipse(x, 87.4, 5.2, 3.3), ['#ffd0cc', '#ffbcc4', '#ffa8b8', '#ff9cb0'], { v: (i, j) => 1.15 - Math.hypot((i - x) / 4.6, (j - 87.4) / 2.8) })
// the cheek marks of a kestrel: one soft dark plume under each eye
for (const m of [(p) => p, mirror]) a.fill(stroke(m([[45, 82], [45.6, 87], [48.4, 92]]), 3.4, 1.2), '#4a2a8c')
// ---- eyes
const eye = (cx, s) => { const cy = 74, white = ellipse(cx, cy, 9, 7.8, s * 0.14), low = (x, y) => y > cy - 4.8 - (x - cx) * s * 0.14 + ((x - cx) / 9) ** 2 * 3 ? white(x, y) : 0, w = new Art()
  a.layer((l) => l.fill(low, ['#8a7cd0', '#c9c4f4', '#f8f6ff', '#ffffff'], { v: (x, y) => 0.05 + (y - cy + 6) / 10, grain: 0.5 }), '#5a3078'); w.fill(low, '#000')
  const ix = cx - s * 0.4, iy = cy + 0.4
  a.fill(ellipse(ix, iy, 7.4, 8.4), '#4a0f3a', { only: w }); a.fill(ellipse(ix, iy, 6.4, 7.4), ['#6a1a5c', '#b82a4c', '#f0582a', '#ff9a28', '#ffd048', '#fff6a0'], { only: w, grain: 0.6, v: (x, y) => 0.42 + (y - iy) / 12 + 0.07 * Math.sin(Math.atan2(y - iy, x - ix) * 10) })
  a.fill(ellipse(ix, iy - 0.2, 3.1, 4), '#1a0722', { only: w }); a.fill(ellipse(ix - 2.4, iy - 2.4, 2.4, 2.4), '#ffffff').fill(ellipse(ix + 2.8, iy + 3, 1.5, 1.5), '#fffbe0')
  a.fill(stroke([[cx - s * 9, cy - 0.5], [cx - s * 6, cy - 4.6], [cx, cy - 6.6], [cx + s * 6, cy - 5.6], [cx + s * 10.5, cy - 1.5]], 2, 3.6), '#1a1040')
  a.fill(stroke([[cx + s * 8, cy - 4], [cx + s * 13.5, cy - 7]], 2.2, 0.8), '#1a1040').fill(stroke([[cx + s * 9, cy - 2], [cx + s * 14, cy - 3.5]], 2, 0.8), '#1a1040')
  a.fill(stroke([[cx - s * 5, cy - 8.4], [cx + s * 1, cy - 9.8], [cx + s * 7, cy - 8.4]], 1.2), '#b07cc8') // the lid
  a.fill(stroke([[cx - s * 6, cy - 12.4], [cx - s * 1, cy - 15.6], [cx + s * 7, cy - 13.6]], 2.4, 1.2), '#3c40b0') }
eye(50.5, -1); eye(77.5, 1)
// ---- nose and a small smile
a.row(61, 82, '.lll..', { l: '#fffaf0' }).row(61, 83, 'lLLld.', { l: '#fff0e4', L: '#ffffff', d: '#c890bc' }).row(61, 84, 'd.ddDd', { d: '#d09cc0', D: '#9c64a8' })
a.row(57, 88, 'd.............d', { d: '#b0689c' }).row(58, 89, 'd...........d', { d: '#8a3a6c' }).row(59, 90, 'ddd.....ddd', { d: '#7a2450' }).row(61, 91, 'ddddddd', { d: '#7a2450' }).row(61, 92, 'pwwwwwp', { p: '#c04c80', w: '#fff4f8' }).row(62, 93, 'ppppp', { p: '#e87098' }).row(62, 94, '.rrr.', { r: '#ffa8bc' }).row(63, 96, 'sss', { s: '#d49cc4' })
// ---- the fringe: swept from a parting on the left, off the brow and away
for (const [pts, w, hue, o] of [[[[49, 36], [40, 42], [36, 52], [37, 60]], 8, 'deep', { curl: 300, tail: 17 }],
  [[[74, 38], [86, 44], [92, 54], [94, 62]], 9, 'deep', { curl: -290, tail: 18 }], [[[62, 36], [78, 40], [86, 47], [89, 54]], 9, 'pink', { curl: -290, tail: 16 }],
  [[[50, 36], [62, 42], [72, 50], [78, 56]], 9, 'sky', { curl: -200, tail: 9 }], [[[48, 36], [55, 43], [61, 51]], 8, 'deep', { curl: -150, tail: 8 }], [[[47, 36], [46, 44], [49, 52]], 7, 'sky', { curl: -170, tail: 8 }],
  [[[47, 35], [62, 34], [78, 37], [92, 44]], 11, 'sky', { curl: -300, tail: 20 }], [[[46, 34], [58, 29], [74, 31], [86, 38]], 7, 'gold', { curl: -300, tail: 17 }], [[[46, 34], [52, 25], [64, 22], [77, 25]], 9, 'deep', { curl: -300, tail: 19 }]]) tress(a, pts, w, hue, { lift: 0.04, ...o })
// ---- a pinwheel tucked in the crest
const pin = (cx, cy, r) => { a.layer((l) => ['rust', 'gold', 'pink', 'teal'].forEach((h, i) => { const t = i * Math.PI / 2 + 0.2, p = (k, q) => [cx + Math.cos(t + q) * r * k, cy + Math.sin(t + q) * r * k]
  l.fill(poly([[cx, cy], p(1, 0), p(1.12, 0.5), p(0.62, 1.05)]), C[h].slice(1, 5), { grain: 0.5, v: (x, y) => 0.25 + Math.hypot(x - cx, y - cy) / r * 0.7 }); l.fill(poly([[cx, cy], p(1.12, 0.5), p(0.62, 1.05)]), C[h].slice(0, 3), { grain: 0.5, v: (x, y) => 0.1 + Math.hypot(x - cx, y - cy) / r * 0.8 }); l.fill(stroke([[cx, cy], p(1, 0)], 1), INK) }), INK); a.layer((l) => l.fill(ellipse(cx, cy, 2.8, 2.8), ['#f8a01c', '#fff08c', '#ffffff']), INK) }
pin(33, 38, 13)
// ---- small lights
const star = (x, y, c, r = 1) => { for (let i = -r; i <= r; i++) a.px(x + i, y, c).px(x, y + i, c); a.px(x, y, '#ffffff') }
star(27, 24, '#ffaad4'); star(103, 22, '#8cf3da', 2); star(12, 55, '#c2abff'); star(118, 60, '#a8e3ff', 2); star(50, 12, '#ffe378')
a.save(process.argv[2] || new URL('./air.png', import.meta.url))

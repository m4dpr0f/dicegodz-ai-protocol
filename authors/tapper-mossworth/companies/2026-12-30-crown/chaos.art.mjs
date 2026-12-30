// Jinx Vigileddy, a machine's portrait: a sly, kind sprite of the Veil who keeps one small vigil flame in a sea-coloured flower
// tucked in its hair. One eye is teal and one amber (water and fire); a small sprite of mist sleeps on its curls (its phenomenon is
// Misty Mirage); its cloak is eddies of fog. Two earlier runs drew the sketch and the first painting; another run finished it.
import { Art, N, ellipse, poly, stroke, mirror } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#1a0628'
const R = {
  mag: ['#3d0a55', '#7d1492', '#c226b6', '#f24ccf', '#ff97e6', '#ffe2fb'], vio: ['#240f5c', '#4a209f', '#7738df', '#a56dff', '#d6b6ff'],
  teal: ['#083a5e', '#0b7a97', '#17bdc0', '#78f0d6', '#e2fff4'], org: ['#7c1a3e', '#d63f31', '#ff8729', '#ffc248', '#fff1a3'],
  blue: ['#161a63', '#2340b8', '#2f7bf0', '#6bc3ff', '#d2f4ff'], pink: ['#6d0f4e', '#c81f7c', '#ff4c9a', '#ff9ac2', '#ffe2ec'], gold: ['#9a3a1c', '#ee8a1e', '#ffc933', '#ffef8a', '#fffbe0'],
}
const SK = ['#3f1470', '#5c2390', '#7f38ac', '#a24fc4', '#c069d8', '#d886e4', '#eaa2ea', '#f8bfee', '#ffdcf4']
const FL = [94, 33] // where the flame burns
// ---- helpers: a soft light laid over what is there, a lock, and a lock that ends in a curl
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mix = (p, q, t) => { const A = rgb(p), B = rgb(q); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('') }
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => BAY[(y & 3) * 4 + (x & 3)] / 16
const veil = (f, c, steps = 14) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (!a.b[i]) continue; const t = Math.min(1, Math.floor(Math.max(0, f(x, y)) * steps + bay(x, y)) / steps); if (t > 0) a.b[i] = mix(a.b[i], c, t) } }
const G = (x, y, cx, cy, rx, ry = rx) => Math.exp(-(((x - cx) / rx) ** 2) - ((y - cy) / ry) ** 2)
// one lock of hair: lit from above, streaked with strands, a sheen across its bends, turning from one colour to another along its length
const smooth = (pts, m = 90) => Array.from({ length: m + 1 }, (_, i) => { const n = pts.length - 1, t = i / m * n, k = Math.min(n - 1, Math.floor(t)), u = t - k, p = (j) => pts[Math.max(0, Math.min(n, j))]; return [0, 1].map((d) => { const [A, b, c, e] = [p(k - 1)[d], p(k)[d], p(k + 1)[d], p(k + 2)[d]]; return 0.5 * (2 * b + (c - A) * u + (2 * A - 5 * b + 4 * c - e) * u * u + (3 * b - A - 3 * c + e) * u * u * u) }) })
const hair = (l, pts, w0, w1, c, c2 = c, lift = 0) => {
  const S = smooth(pts), m = S.length - 1, W = S.map((_, i) => { const t = i / m; return Math.max(0.8, (w0 + (w1 - w0) * t) / 2 * Math.min(1, 0.55 + t * 4)) }), X = S.map((p) => p[0]), Y = S.map((p) => p[1]), pad = Math.max(w0, w1)
  let len = 0; for (let i = 1; i <= m; i++) len += Math.hypot(X[i] - X[i - 1], Y[i] - Y[i - 1])
  for (let y = Math.max(0, Math.floor(Math.min(...Y) - pad)); y <= Math.min(N - 1, Math.max(...Y) + pad); y++) for (let x = Math.max(0, Math.floor(Math.min(...X) - pad)); x <= Math.min(N - 1, Math.max(...X) + pad); x++) {
    let best = 1, k = -1; for (let i = 0; i <= m; i++) { const d = Math.hypot(x - X[i], y - Y[i]) / W[i]; if (d <= best) { best = d; k = i } } if (k < 0) continue
    const i = Math.max(1, Math.min(m, k)), dx = X[i] - X[i - 1], dy = Y[i] - Y[i - 1], h = Math.hypot(dx, dy) || 1, nx = (x - X[k]) / W[k], ny = (y - Y[k]) / W[k], u = (-dy * nx + dx * ny) / h, t = k / m, s = t * len
    const v = 0.46 + lift - 0.2 * nx - 0.34 * ny + 0.1 * Math.cos(u * W[k] * 2.1) + 0.17 * Math.cos(s / 4.6 + u * 0.9 + X[0]) * (1 - best * 0.5) - 0.12 * (t < 0.12 ? 1 - t / 0.12 : 0) + (bay(x, y) - 0.5) * 0.12, r = R[t * 1.5 - 0.25 + (bay(y, x) - 0.5) * 0.13 > 0.5 ? c2 : c]
    l.px(x, y, r[Math.max(0, Math.min(r.length - 1, Math.floor(v * r.length)))])
  } }
const lock = (pts, w0, w1, c, c2, lift) => a.layer((l) => hair(l, pts, w0, w1, c, c2, lift), INK)
const spiral = (x, y, r, from, turns, end = 1) => Array.from({ length: 10 }, (_, i) => { const t = i / 9, g = from + turns * Math.PI * 2 * t, q = r + (end - r) * t; return [x + Math.cos(g) * q, y + Math.sin(g) * q] })
const curl = (lead, x, y, r, c, from, dir = 1, w = 7, c2 = c) => a.layer((l) => { l.fill(ellipse(x, y, r * 0.8, r * 0.8), R[c2][0]); hair(l, [...lead, ...spiral(x, y, r, from, 1.15 * dir)], w, w * 0.4, c, c2, 0.05) }, INK)
const spark = (x, y, c, big) => { a.px(x, y, '#ffffff'); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { a.px(x + i, y + j, c); if (big) a.px(x + 2 * i, y + 2 * j, c) } }
// ---- night, warm where the flame is, with bands of fog
a.fill(ellipse(64, 64, 99, 99), ['#0f0726', '#170b38', '#22104d', '#321663', '#4a1e78', '#6b2a8a', '#933a92'], { v: (x, y) => 0.1 + 0.75 * Math.max(0, 1 - Math.hypot(x - FL[0], y - FL[1]) / 70) + 0.09 * Math.sin((y + 5 * Math.sin(x / 11)) / 5) })
// ---- the small mist sprite asleep on the hair: a round cloud with two soft ears, a smile and folded paws
const MIST = ['#143a6c', '#1d5684', '#2b7a9c', '#45a3b2', '#74cbc6', '#b4eedc']
veil((x, y) => 0.45 * G(x, y, 25, 43, 20), '#3a7cc0')
a.layer((l) => { l.fill(ellipse(20, 36, 3.6, 5.5, -0.3), MIST, { lift: 0.1 }); l.fill(ellipse(30, 35.5, 3.6, 5.5, 0.3), MIST, { lift: -0.05 }) }, '#0f1c4c')
a.fill(ellipse(20.2, 36.4, 1.6, 3.2, -0.3), '#d878b8').fill(ellipse(29.8, 36, 1.6, 3.2, 0.3), '#d878b8')
a.layer((l) => { for (const [x, y, q] of [[17, 57, 5.5], [32, 57, 6], [25, 58, 7], [15, 48, 6], [35, 47, 6]]) l.fill(ellipse(x, y, q, q), MIST, { lift: -0.12 }); l.fill(ellipse(25.5, 46.5, 11, 9.5), MIST, { lift: 0.14 }) }, '#0f1c4c')
for (const x of [18, 27]) a.row(x, 45, 'k..k', { k: '#0f1c4c' }).row(x + 1, 46, 'kk', { k: '#0f1c4c' })
a.row(23, 47, 'k..k', { k: '#0f1c4c' }).row(24, 48, 'kk', { k: '#0f1c4c' }).row(17, 48, 'ppp', { p: '#ff9ccc' }).row(28, 48, 'ppp', { p: '#ff9ccc' })
// ---- back hair: smoke that falls to both sides
for (const [lead, x, y, r, c, f, d, w, c2] of [
  [[[42, 74], [30, 78]], 25, 88, 6, 'vio', -1.6, -1, 9, 'blue'], [[[88, 74], [98, 78]], 104, 87, 6, 'mag', -1.6, 1, 9, 'vio'],
  [[[42, 80], [30, 88]], 28, 101, 6.5, 'mag', -1.6, -1, 10, 'vio'], [[[88, 80], [98, 88]], 101, 101, 6.5, 'vio', -1.6, 1, 10, 'blue'],
  [[[42, 72], [34, 78]], 33, 90, 6.5, 'pink', -1.6, -1, 9, 'mag'], [[[88, 72], [94, 78]], 95, 90, 6.5, 'org', -1.6, 1, 9, 'pink'],
  [[[46, 80], [38, 92]], 40, 103, 5.5, 'vio', 3.1, -1, 8, 'teal'], [[[84, 80], [90, 92]], 89, 103, 5.5, 'mag', 0, 1, 8, 'org']]) curl(lead, x, y, r, c, f, d, w, c2)
for (const [x, y, r, c, f, d, w, c2] of [[19, 92, 4.5, 'blue', -1.4, -1, 6, 'teal'], [109, 92, 4.5, 'vio', -1.6, 1, 6, 'blue'], [31, 82, 4.5, 'pink', -1.4, -1, 7, 'org'], [97, 82, 4.5, 'pink', -1.6, 1, 7, 'mag'], [34, 96, 5, 'mag', -1.6, -1, 7, 'pink'], [94, 96, 5, 'teal', -1.6, 1, 7, 'blue'], [22, 103, 4.5, 'pink', -1.6, -1, 6, 'mag'], [106, 103, 4.5, 'mag', -1.6, 1, 6, 'pink']]) curl([], x, y, r, c, f, d, w, c2)
// ---- ears
for (const [m, warm] of [[(p) => p, 0], [mirror, 1]]) a.layer((l) => {
  l.fill(poly(m([[44, 64], [34, 59], [22, 55], [10, 54], [15, 63], [23, 72], [32, 78], [44, 82]])), SK.slice(2), { lift: 0.12 }); l.fill(poly(m([[40, 68], [30, 64], [17, 58], [24, 67], [32, 73], [40, 76]])), warm ? ['#8f2a80', '#d64a8c', '#ff7d92', '#ffb09a'] : ['#4a1a80', '#8a2a98', '#c840a8', '#ee68bc'], { light: [0, 1] })
}, INK)
a.layer((l) => l.fill(ellipse(100, 78, 2.6, 2.6), R.teal), INK); a.px(99, 77, '#ffffff')
// ---- neck and cloak of eddies
a.layer((l) => l.fill(poly([[55, 92], [73, 92], [77, 114], [51, 114]]), SK, { v: (x, y) => 0.08 + (y - 96) / 32 + (x - 54) / 90 }), INK)
a.layer((l) => l.fill(poly([[14, 128], [22, 110], [42, 104], [55, 107], [64, 112], [73, 107], [86, 104], [106, 110], [114, 128]]), R.teal, { lift: -0.2 }), INK)
for (const [lead, x, y, r, c, f, d, c2] of [[[[18, 128], [22, 112]], 34, 111, 7, 'blue', 3.6, 1, 'teal'], [[[110, 128], [106, 112]], 94, 111, 7, 'blue', -0.4, -1, 'teal'], [[[36, 132], [39, 120]], 50, 113, 6.5, 'teal', 3.6, 1, 'teal'], [[[92, 132], [89, 120]], 78, 113, 6.5, 'teal', -0.4, -1, 'teal']]) curl(lead, x, y, r, c, f, d, 7, c2)
a.layer((l) => l.fill(poly([[64, 107], [70, 114], [64, 122], [58, 114]]), R.gold, { v: (x, y) => 0.95 - Math.abs(x - 62) / 9 - Math.abs(y - 112) / 14 }), INK)
// ---- face
const wide = (y) => y < 72 ? 26 * Math.sqrt(Math.max(0, 1 - ((72 - y) / 36) ** 2)) : 26 * Math.pow(Math.max(0, 1 - ((y - 72) / 31) ** 1.9), 0.72)
const head = (x, y) => { const w = wide(y); return w > 0 && Math.abs(x - 64) < w ? 0.5 : 0 }
a.layer((l) => l.fill(head, SK, { grain: 0.6, v: (x, y) => { const e = (x - 64) / wide(y); return 0.75 - 0.36 * e * e + 0.1 * e - 0.26 * Math.max(0, (y - 88) / 14) ** 2 + 0.14 * G(x, y, 47, 86, 8, 6) + 0.16 * G(x, y, 82, 85, 9, 6) + 0.16 * G(x, y, 64, 79, 3, 9) + 0.12 * G(x, y, 64, 98, 6, 3) - 0.4 * G(x, y, 60, 46, 40, 14) - 0.16 * G(x, y, 51, 70, 12, 11) - 0.1 * G(x, y, 77, 70, 12, 11) } }), INK)
for (let y = 72; y < 99; y++) { const w = wide(y); a.px(64 + w - 1, y, '#ffd0a8'); if (y > 74 && y < 94) a.px(64 + w - 2, y, '#ffb6c0') }
veil((x, y) => head(x, y) ? 0.6 * G(x, y, 45, 87, 6, 4) + 0.7 * G(x, y, 84, 86, 6, 4) : 0, '#ff5a8c')
// ---- eyes
const eye = (cx, cy, m, C, t) => {
  const rx = 9.6, ry = 10.5, inn = (x, y) => { const u = (x - cx) * m, v = y - cy + u * 0.16; return (u / rx) ** 2 + (v / (v < 0 ? ry : ry * 0.88)) ** 2 }
  a.layer((l) => { for (let y = cy - 14; y < cy + 14; y++) for (let x = cx - 13; x < cx + 14; x++) if (inn(x, y) < 1) l.px(x, y, y < cy - 5 ? '#b49be0' : (y < cy - 2 ? '#e2d4ff' : '#fffaff')) }, INK)
  const ix = cx - m * 1, iy = cy + 0.4
  for (let y = cy - 12; y < cy + 12; y++) for (let x = cx - 12; x < cx + 13; x++) { if (inn(x, y) >= 1) continue; const u = (x - ix) / 8.6, v = (y - iy) / 9.6, d = Math.hypot(u, v); if (d > 1) continue
    const p = (Math.abs((x - ix) / 4.4) ** 1.6 + Math.abs((y - iy) / 6) ** 1.6), k = 0.4 + v * 0.52 + 0.1 * Math.cos(Math.atan2(v, u) * 9) * (d > 0.4 ? 1 : 0) + (bay(x, y) - 0.5) * 0.16; a.px(x, y, d > 0.86 ? C[0] : p < 1 ? '#14041f' : C[Math.max(1, Math.min(C.length - 1, 1 + Math.floor(k * (C.length - 1))))]) }
  for (const [x, y] of [[-4, -5], [-3, -5], [-2, -5], [-4, -4], [-3, -4], [-2, -4], [-4, -3], [-3, -3], [-3, -6], [3, 4], [4, 4], [3, 5], [4, 3]]) a.px(Math.round(ix) + x, Math.round(iy) + y, y > 0 ? t : '#ffffff')
  a.fill(stroke([[cx - m * 9, cy + 1], [cx - m * 7, cy - 7], [cx, cy - 11], [cx + m * 7, cy - 9.5], [cx + m * 11, cy - 6]], 2, 2.6), INK)
  a.fill(stroke([[cx + m * 9, cy - 6], [cx + m * 13, cy - 9.5]], 2, 1), INK).fill(stroke([[cx + m * 9.5, cy - 3], [cx + m * 12.5, cy - 4.5]], 1.6, 0.8), INK)
}
eye(51, 72, -1, ['#0a2f5a', '#0d5f8c', '#149db0', '#2fd6c6', '#8cf7dc', '#e8fff2'], '#e8fff6'); eye(77, 72, 1, ['#6a1630', '#b23418', '#ee7a16', '#ffae22', '#ffda50', '#fff6b0'], '#fffbe0')
// ---- nose, lips, freckles
a.row(61, 83, '.sLLs.', { s: '#c25fca', L: '#ffd8ee' }).row(61, 84, 'dsLLsd', { d: '#7a2f9f', s: '#e08fdc', L: '#ffe6f4' })
a.fill(poly([[56, 89.5], [64, 91], [73, 88], [70.5, 92.6], [65, 95], [59.5, 93]]), '#6a0f3e'); a.fill(ellipse(65, 94, 3.6, 1.8), ['#ff5a86', '#ff8fa6'])
a.fill(stroke([[54, 88], [59, 90], [64, 90.4], [70, 89], [74.5, 86]], 1.5), '#5a0f46').row(68, 90, 'ww', { w: '#ffffff' }).px(68, 91, '#ffffff')
a.fill(stroke([[61, 97.4], [65, 97.8], [69, 97]], 1), '#ffb8e0')
for (const [x, y, c] of [[42, 86, '#8cf7dc'], [45, 89, '#8cf7dc'], [48, 86, '#8cf7dc'], [81, 87, '#ffe27a'], [84, 84, '#ffe27a'], [86, 88, '#ffe27a']]) a.px(x, y, c)
// ---- the great curl: ribbons that rise from the left temple and cross the crown
veil((x, y) => 0.75 * Math.exp(-((Math.hypot(x - FL[0], y - FL[1]) / 17) ** 2)), '#a838c8')
// ---- licks of smoke that leave the outside of the sweep
for (const [lead, x, y, r, c, f, d, w, c2] of [[[[39, 66], [36, 63]], 33, 69, 4.5, 'mag', -1.4, -1, 9, 'vio'], [[[42, 53], [39, 50]], 34, 57, 5, 'vio', -1.4, -1, 10, 'pink'], [[[54, 42], [46, 35]], 41, 42, 5.5, 'blue', -1.4, -1, 11, 'teal'], [[[66, 30], [55, 21]], 46, 29, 6.5, 'pink', -1.4, -1, 11, 'org'], [[[80, 26], [69, 17]], 57, 20, 5, 'vio', -1.4, -1, 9, 'blue'], [[[94, 22], [85, 15]], 74, 16, 4, 'blue', -1.4, -1, 7, 'teal']]) curl(lead, x, y, r, c, f, d, w, c2)
const spine = [[40, 78], [38, 64], [40, 48], [48, 34], [62, 23], [79, 16.5], [96, 16], [108, 25], [109.5, 39], [100, 49], [87, 47], [81, 38]], girth = [2, 6, 15, 23, 26, 23, 14, 9, 8, 7, 5, 3]
const along = (f) => spine.map(([x, y], i) => { const p = spine[Math.max(0, i - 1)], q = spine[Math.min(spine.length - 1, i + 1)], dx = q[0] - p[0], dy = q[1] - p[1], h = Math.hypot(dx, dy); return [x - dy / h * f * girth[i], y + dx / h * f * girth[i]] })
a.layer((l) => l.fill(poly([...along(0).slice(0, 7), ...along(1).slice(1, 6).reverse()]), '#2a0b52'), INK)
for (const [f, c, w0, w1, n, c2] of [[0.98, 'vio', 6, 6, 4, 'mag'], [0.8, 'pink', 7, 7, 7, 'mag'], [0.62, 'vio', 7, 7, 7, 'mag'], [0.43, 'blue', 7, 6, 8, 'teal'], [0.22, 'blue', 8, 6, 8, 'vio'], [0, 'mag', 8, 7, 8, 'pink']]) lock(along(f).slice(f > 0.3 ? 2 : f > 0.1 ? 1 : 0, f > 0.9 ? 6 : n), w0, w1, c, c2, -0.1)
// ---- fringe: four broad locks that lie along the brow, and their shadow on it
const FR = [[[[82, 35], [89, 42], [93, 53], [93, 66], [90, 78]], 9, 'mag', 'vio'], [[[78, 32], [62, 34], [47, 43], [39, 56], [38, 72]], 10, 'mag', 'vio'], [[[81, 33], [87, 40], [89, 48], [88, 56]], 9, 'pink', 'mag'], [[[82, 33], [70, 37], [57, 44], [48, 52], [43, 61]], 11, 'pink', 'mag'], [[[83, 34], [77, 41], [69, 48], [61, 53], [54, 55]], 8, 'teal', 'teal']]
for (const [p, w] of FR) { const s = stroke(p.map(([x, y]) => [x + 1, y + 3]), w, 4); veil((x, y) => head(x, y) && s(x, y) > 0 ? 0.55 : 0, '#7c48a8') }
for (const [p, w, c, c2] of FR) lock(p, w, 2, c, c2, -0.1)
a.fill(stroke([[45, 60], [50, 58], [57, 59.4]], 2, 1.6), '#3a0e60').fill(stroke([[71, 58.6], [79, 56], [86, 59]], 1.6, 2), '#3a0e60')
// ---- the vigil flame, violet and pink, kept in a sea-coloured flower tucked in the hair
// a pointed petal from its foot (bx, by) to its tip (tx, ty), with a pale midrib
const petal = (bx, by, tx, ty, wd, lift = 0) => { const dx = tx - bx, dy = ty - by, h = Math.hypot(dx, dy), nx = -dy / h, ny = dx / h, half = (s) => wd * Math.sin(Math.PI * Math.pow(s, 0.75)) + 0.4, loc = (x, y) => [((x - bx) * dx + (y - by) * dy) / h / h, (x - bx) * nx + (y - by) * ny]
  a.layer((l) => l.fill((x, y) => { const [s, u] = loc(x, y); return s >= 0 && s <= 1 && Math.abs(u) <= half(s) ? 0.5 : 0 }, R.teal, { v: (x, y) => { const [s, u] = loc(x, y); return 0.28 + 0.6 * s - 0.07 * Math.abs(u) + (Math.abs(u) < 0.6 && s < 0.8 ? 0.2 : 0) + lift } }), INK) }
petal(91, 45, 79, 24, 5, -0.12); petal(99, 45, 111, 27, 5, -0.18)
a.layer((l) => l.fill(ellipse(95, 34, 9.5, 12), ['#2a0b52', '#4c1468', '#7a2098', '#b030b8'], { v: (x, y) => 1.05 - Math.hypot(x - 95, y - 36) / 12 }), INK)
a.layer((l) => l.fill(poly([[97, 18], [97.5, 24], [101.5, 30], [101.5, 37], [98, 43], [92, 43], [88.5, 38], [88.5, 32], [92, 28], [93, 23]]), ['#8a2ee0', '#d83fe0', '#ff70d0', '#ffb0e4', '#fff0fa', '#ffffff'], { v: (x, y) => 1.14 - Math.hypot((x - 95) / 8, (y - 37.5) / 18) }), '#5a1aa8')
petal(94, 50, 76, 38, 5); petal(96, 50, 113, 40, 5, -0.08); petal(93, 51, 85, 35, 4.6, 0.04); petal(97, 51, 105, 36, 4.6, -0.02); petal(95, 52, 95, 37, 5.2, 0.08)
veil((x, y) => 0.16 * Math.exp(-((Math.hypot(x - FL[0], y - FL[1]) / 18) ** 2)), '#ff9ae8')
// ---- sparkles
for (const [x, y, c, b] of [[14, 80, '#78f0d6', 0], [115, 56, '#ffef8a', 1], [54, 30, '#ffe2fb', 1], [76, 20, '#ffffff', 0], [113, 72, '#ff97e6', 0]]) spark(x, y, c, b)
a.save(new URL('./chaos.png', import.meta.url))

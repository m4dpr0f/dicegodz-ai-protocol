// Tinder Kindlemoss, a machine's portrait of itself (more than one run under the name did the work): an ember child whose hair
// is a banked fire let up at last, with moss and toadstools kept safe in it (its phenomenon is Eruptive Anomaly: fire, earth, chaos).
import { Art, ellipse, poly, mirror } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#22061c', RAD = Math.PI / 180, BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const roll = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s) } // the same number for the same n
const clamp = (v) => Math.max(0, Math.min(1, v)), dith = (x, y) => BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.47
// ramps of five, dark to light
const WINE = ['#3a0a2c', '#5c0f38', '#8a1840', '#b42844', '#dc4450'], RED = ['#6a0c28', '#a8142c', '#e42c2a', '#ff5a34', '#ff9a5c'], ORANGE = ['#92200e', '#d44810', '#ff7a14', '#ffa830', '#ffd870'], GOLD = ['#b04a08', '#ee8c0c', '#ffc420', '#ffe858', '#fffcc8']
const PINK = ['#6c0c50', '#b01468', '#f02c82', '#ff6ea0', '#ffc0cc'], VIOLET = ['#34106a', '#5a20a0', '#8c3cdc', '#bc74fa', '#ecc4ff'], TEAL = ['#063a64', '#0a6c94', '#10acb8', '#48e4cc', '#ccfff0']
const MOSS = ['#0c3420', '#176030', '#2c983a', '#78d040', '#dcfc80'], FERN = ['#08383a', '#0c6450', '#18a068', '#54d888', '#c8ffc0'], SKIN = ['#5c1040', '#92204a', '#cc3450', '#f0504c', '#ff785c', '#ffb48a'], FACE = ['#6c1c3c', '#8e2440', '#b23048', '#d4404c', '#ee5850', '#ff7458', '#ff9068', '#ffae80', '#ffcc9c']
// a lock: a ribbon through points, full in the belly and sharp at the end, lit from the upper left, passing through several ramps
const lock = (pts, w, Rs, { line = LINE.get(Rs[0]) || INK, lift = 0, pale = true, tail = 0.9 } = {}) => {
  const n = pts.length - 1, P = (i) => pts[Math.max(0, Math.min(n, i))], S = Array.from({ length: 81 }, (_, i) => { const t = i / 80, k = Math.min(n - 1, Math.floor(t * n)), u = t * n - k; const q = [0, 1].map((d) => { const [p, b, c, e] = [P(k - 1)[d], P(k)[d], P(k + 1)[d], P(k + 2)[d]]; return 0.5 * (2 * b + (c - p) * u + (2 * p - 5 * b + 4 * c - e) * u * u + (3 * b - p - 3 * c + e) * u * u * u) }); return [q[0], q[1], Math.max(0.55, w / 2 * (0.62 + 0.38 * Math.sin(Math.min(1, t * 1.7) * Math.PI / 2)) * Math.pow(1 - t, tail * 0.62) * (t > 0.97 ? 0.8 : 1)), t] })
  const L = new Art(), xs = S.map((p) => p[0]), ys = S.map((p) => p[1])
  for (let y = Math.floor(Math.min(...ys) - w); y <= Math.max(...ys) + w; y++) for (let x = Math.floor(Math.min(...xs) - w); x <= Math.max(...xs) + w; x++) {
    let m = 9, b = null; for (const s of S) { const d = Math.hypot(x - s[0], y - s[1]) / s[2]; if (d < m) { m = d; b = s } } if (m >= 1) continue
    const t = b[3], s = ((x - b[0]) * -0.62 + (y - b[1]) * -0.78) / b[2], at = clamp(t + dith(x, y) * 0.1) * Rs.length * 0.999, R = Rs[Math.floor(at)]
    let k = 1.75 + s * 1.9 + lift + Math.sin(t * 9 + w) * 0.35 + dith(x, y) * 0.35 + (t < 0.18 ? -1.1 * (1 - t / 0.18) : 0); if (pale && s > 0.12 && s < 0.62 && Math.sin(t * 13 + w * 3) > 0.35 && b[2] > 1.4) k += 1.1
    L.px(x, y, R[Math.max(0, Math.min(4, Math.round(k)))])
  }
  a.put(line ? L.outline(line) : L)
}
const LINE = new Map([[WINE, '#2a0624'], [RED, '#4a0720'], [ORANGE, '#5c0f18'], [GOLD, '#6c1c10'], [PINK, '#420838'], [VIOLET, '#22084c'], [TEAL, '#062444']])
const spark = (x, y, c, big) => { a.px(x, y, '#fffef0'); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { a.px(x + i, y + j, c); if (big) a.px(x + 2 * i, y + 2 * j, c) } }

// ---- a night warming to embers below; the far fire-hill, mostly behind the hair
a.fill(ellipse(64, 64, 95, 95), ['#0c0a2c', '#141448', '#28206c', '#4c2488', '#842a8c', '#c03a80', '#f05a68', '#ff9050', '#ffc458'], { v: (x, y) => clamp((y - 14) / 100) * 0.92 + 0.16 * Math.max(0, 1 - Math.hypot(x - 64, y - 40) / 50) + 0.02 * Math.sin(x / 5 + Math.sin(y / 7) * 2), grain: 0.9 })
for (const m of [(p) => p, mirror]) { a.layer((l) => { l.fill(poly(m([[0, 128], [0, 92], [10, 84], [17, 74], [22, 73], [30, 86], [44, 100], [44, 128]])), ['#2a0c34', '#4a1442', '#7a1f4a'], { grain: 1.5 }) }, '#14061e'); lock(m([[20, 73], [18, 82], [22, 90], [17, 99], [21, 110]]), 5, [GOLD, ORANGE, RED], { line: '#5c0f28', tail: 0.4 }); lock(m([[21, 76], [27, 86], [30, 96], [36, 104]]), 3.4, [GOLD, RED], { line: '#5c0f28', tail: 0.4 }) }
// ---- hair behind: low falls at the sides, then the back of the fire
a.layer((l) => l.fill(poly([[40, 58], [88, 58], [94, 80], [98, 112], [30, 112], [34, 80]]), ['#2a0a3c', '#3e0e4c', '#5c1458', '#7e1c5c'], { grain: 0.5, v: (x, y) => 0.42 + 0.34 * Math.sin((x - 64) * (0.62 - (y - 60) * 0.0035)) + Math.abs(x - 64) / 120 }), INK)
const falls = [ // each side: long locks that swell, narrow and flick up at the end, the far ones first
  [14, [[42, 46], [30, 54], [20, 62], [22, 72], [13, 80], [11, 90], [17, 96], [22, 92]]], [13, [[44, 50], [34, 60], [26, 70], [30, 80], [20, 89], [19, 99], [26, 105], [31, 100]]], [10, [[40, 56], [31, 66], [25, 74], [27, 83], [22, 91], [25, 98], [30, 95]]],
  [12, [[50, 56], [42, 70], [44, 82], [34, 91], [32, 100], [38, 107], [43, 103]]], [8, [[45, 62], [38, 74], [31, 82], [32, 91], [27, 98], [28, 105]]], [8, [[52, 62], [46, 78], [47, 88], [41, 95], [43, 102], [48, 100]]]]
const left = [[VIOLET, VIOLET, TEAL], [PINK, VIOLET, TEAL], [RED, ORANGE, GOLD], [VIOLET, PINK, ORANGE], [PINK, RED, ORANGE], [WINE, VIOLET, VIOLET]], right = [[VIOLET, PINK, ORANGE], [TEAL, VIOLET, PINK], [RED, ORANGE, GOLD], [VIOLET, VIOLET, TEAL], [PINK, PINK, ORANGE], [WINE, PINK, PINK]]
for (const [m, sets] of [[(p) => p, left], [mirror, right]]) falls.forEach(([w, p], i) => lock(m(p), w, sets[i], { tail: 1.05, lift: 0.2 }))
// the crown: tongues of flame of many lengths, dark at the root and bright at the tip, each drawn out to one square
const flame = (w, Rs, ...p) => lock(p, w + 3.5, Rs, { tail: 1.45, lift: 0.45 })
flame(13, [WINE, VIOLET, VIOLET], [44, 46], [30, 41], [26, 33], [27, 27], [22, 21]); flame(14, [WINE, PINK, PINK], [54, 42], [41, 33], [38, 25], [40, 19], [35, 13]); flame(14, [WINE, VIOLET, VIOLET], [62, 40], [54, 27], [55, 19], [59, 14], [57, 8]); flame(14, [WINE, PINK, PINK], [70, 40], [74, 26], [71, 18], [75, 13], [74, 8]); flame(14, [WINE, VIOLET, VIOLET], [80, 42], [90, 31], [88, 23], [92, 18], [91, 12]); flame(13, [WINE, PINK, PINK], [86, 46], [101, 39], [101, 31], [106, 27], [105, 20])
flame(12, [WINE, PINK, VIOLET], [46, 52], [33, 54], [25, 48], [18, 49], [11, 44]); flame(12, [WINE, RED, PINK], [81, 52], [94, 54], [102, 48], [109, 49], [116, 44]); flame(13, [RED, ORANGE, ORANGE, GOLD], [46, 48], [32, 46], [25, 38], [20, 37], [15, 30]); flame(13, [WINE, VIOLET, TEAL], [81, 48], [95, 46], [103, 39], [108, 37], [112, 30])
flame(14, [RED, ORANGE, ORANGE, GOLD], [50, 46], [35, 39], [31, 30], [34, 24], [29, 17]); flame(14, [RED, ORANGE, ORANGE, GOLD], [80, 46], [94, 38], [94, 29], [99, 25], [98, 16]); flame(14, [PINK, RED, ORANGE, GOLD], [56, 44], [46, 32], [46, 24], [50, 18], [47, 10]); flame(14, [PINK, RED, ORANGE, GOLD], [74, 44], [85, 31], [81, 23], [84, 18], [83, 9]); flame(16, [RED, ORANGE, GOLD, GOLD], [64, 44], [69, 30], [63, 22], [67, 15], [65, 8])
// ---- ears
for (const m of [(p) => p, mirror]) a.layer((l) => { const lit = m !== mirror; l.fill(poly(m([[46, 71], [38, 61], [28, 54], [15, 47], [19, 58], [27, 67], [37, 74], [46, 77]])), SKIN.slice(1, 5), { grain: 0.4, v: (x, y) => (lit ? 0.8 : 0.55) - (y - 48) / 60 }); l.fill(poly(m([[42, 72], [36, 65], [28, 58], [21, 53], [25, 60], [31, 67], [40, 74]])), ['#701434', '#a42a3e', '#f0603c'], { grain: 0.4 }) }, INK)
// ---- deep hair behind the neck, then the neck, and a mantle of leaves
a.layer((l) => l.fill(poly([[57, 84], [71, 84], [71, 96], [84, 104], [44, 104], [57, 96]]), SKIN, { grain: 0.5, v: (x, y) => 0.04 + clamp((y - 91) / 16) * 0.75 - (x > 68 ? 0.12 : 0) }), INK)
const leaf = (x, y, ang, len, w, R) => a.layer((l) => { const c = Math.cos(ang * RAD), s = -Math.sin(ang * RAD), at = (t, q) => [x + c * len * t - s * q * w, y + s * len * t + c * q * w]; l.fill(poly([at(0, 0), at(0.25, 0.42), at(0.55, 0.5), at(1, 0), at(0.55, -0.5), at(0.25, -0.42)]), R, { grain: 0.3, v: (i, j) => { const q = ((i - x) * -s + (j - y) * c) / w, t = ((i - x) * c + (j - y) * s) / len; return 0.5 + t * 0.25 + (q * (c > 0 ? -1 : 1) > 0 ? 0.2 : -0.22) } }) }, '#06201c')
a.layer((l) => l.fill(poly([[14, 128], [24, 112], [40, 102], [54, 104], [64, 110], [74, 104], [88, 102], [104, 112], [114, 128]]), ['#08281e', '#0f4428', '#176030']), INK)
const DMOSS = ['#0a2a20', '#124c2a', '#1f7a36', '#4aa83c', '#96d458'], DFERN = ['#082c34', '#0b4c44', '#127a58', '#34a878', '#84dcac'] // the mantle, a step quieter than the eyes
for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) { const u = (i + 0.5) / (9 - r) * 2 - 1, x = 64 + u * (40 - r * 8), y = 122 - r * 6 - (1 - Math.abs(u)) * 2 + Math.abs(u) * -2; leaf(x, y, 90 - u * 62 + (roll(i + r * 9) - 0.5) * 30, 10, 8, (i + r) % 3 === 0 ? DFERN : DMOSS) }
// ---- the face
const wide = (y) => y < 64 ? 24.5 * Math.sqrt(Math.max(0, 1 - ((y - 64) / 28) ** 2)) : 24.5 * Math.pow(Math.max(0, 1 - ((y - 64) / 25.5) ** 2), 0.68)
const face = (x, y) => { const w = wide(y); return w > 1.2 && Math.abs(x - 63.5) < w ? 1 : 0 }
const glow = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2)) // a soft patch of light or shade
a.layer((l) => l.fill(face, FACE, { grain: 0.8, v: (x, y) => { const nx = (x - 63.5) / (wide(y) + 0.1), ny = (y - 64) / 25; return 0.6 - nx * 0.07 + 0.2 * glow(x, y, 60, 58, 9, 5) + 0.17 * glow(x, y, 62, 71, 2.6, 7) + 0.2 * glow(x, y, 50, 76, 7, 4) + 0.1 * glow(x, y, 78, 77, 5, 3.5) + 0.14 * glow(x, y, 62, 87, 5, 2.2) - 0.15 * glow(x, y, 67.5, 72, 2, 5) - 0.1 * glow(x, y, 64, 79, 5, 1.6) - (nx > 0.5 ? (nx - 0.5) * 0.75 : 0) - (nx < -0.86 ? 0.1 : 0) - Math.max(0, ny - 0.66) * 0.7 - Math.max(0, 54 - y) * 0.09 } }), INK)
for (const [x, f] of [[46, 0], [77, 1]]) ['..b.b..', '.b.b.b.', '..b.b..'].forEach((r, i) => a.row(x - 2, 76 + i, f ? [...r].reverse().join('') : r, { b: '#ff646c' }))
for (let y = 60; y < 86; y++) { const x = Math.ceil(63.5 - wide(y)) + 1; a.px(x, y, y < 74 ? '#ffb48a' : '#ff9470') }
// ---- eyes, by the square
const EYE = ['.....KKKKKKK.....', '...KKKKKKKKKKK...', 'K.KKKdddddddKKK..', 'KKKKddpppppddKKK.', '.KKsddpppppdd1KKK', 'KKwsd1ppppppd1wKK', 'KKws11pppppp11wwK', '.Kww112pppp211ww.', '.Kww1222pp2221ww.', '..Kw2233333322ww.', '..Kw2334444332w..', '..KWw344554433w..', '...KWw4555544WK..', '....KWWw555WWK...', '......KKKKKK.....']
const EC = { K: '#1c0418', d: '#062c44', 1: '#0a6076', 2: '#10a07c', 3: '#3cd85c', 4: '#b8f644', 5: '#fff47c', p: '#07081c', w: '#fff6ea', s: '#c8a4c4', W: '#ffd8b8' }
const eye = (x, y, flip) => { EYE.forEach((r, i) => a.row(x, y + i, flip ? [...r].reverse().join('') : r, EC)); const h = x + (flip ? 5 : 6); a.row(h, y + 3, '.hh.', { h: '#ffffff' }).row(h, y + 4, 'hhhh', { h: '#ffffff' }).row(h, y + 5, 'hhhh', { h: '#ffffff' }).row(h, y + 6, '.hhc', { h: '#ffffff', c: '#8af0ff' }).row(h + 5, y + 10, 'hh', { h: '#ffffff' }).row(h + 5, y + 11, 'h', { h: '#ffffff' }) }
eye(41, 57, false); eye(69, 57, true)
// ---- nose, freckles that glow, a lopsided grin
a.row(61, 75, '.aab.', { a: '#fff4d0', b: '#ffcc9c' }).row(61, 76, 'aabbc', { a: '#ffc488', b: '#ff9462', c: '#d84a42' }).row(62, 77, 'ccc', { c: '#a42a3e' })
for (const [x, y] of [[49, 73], [53, 75], [47, 79], [78, 73], [74, 75], [80, 79]]) a.px(x, y, '#ffe070')
a.row(55, 79, 'k', { k: '#7a1838' }).row(73, 78, 'k', { k: '#7a1838' }).row(56, 80, 'kk.............kk', { k: '#5a0c2c' }).row(58, 81, 'kkkkkkkkkkkkk', { k: '#5a0c2c' }).row(59, 82, 'kwwmmmmmmmk', { k: '#5a0c2c', w: '#fff8ec', m: '#8a1038' }).row(60, 83, 'kmmtttttk', { k: '#5a0c2c', m: '#8a1038', t: '#ff6078' }).row(61, 84, 'lllllll', { l: '#e8405c' }).row(62, 85, 'llhhl', { l: '#d43450', h: '#ff94a0' }).row(62, 86, 'kkkkk', { k: '#b03048' })
// ---- curls over the brow, and the moss kept in them
const arc = (w, Rs, r, from, to, end = [], wave = 1.3) => lock([...Array.from({ length: 7 }, (_, i) => { const d = (from + (to - from) * i / 6) * RAD, q = r + Math.sin(i * 1.9 + r) * wave; return [64 + Math.cos(d) * q, 63 - Math.sin(d) * q * 1.02] }), ...end], w, Rs, { tail: 0.95, lift: 0.4 })
arc(11, [PINK, RED, ORANGE], 32, 78, 158, [[28, 54]]); arc(10, [RED, ORANGE, GOLD], 32, 98, 24, [[98, 53]]); arc(11, [VIOLET, VIOLET, PINK], 27.5, 74, 156, [[37, 58]]); arc(10, [VIOLET, TEAL], 27, 92, 24, [[92, 56]])
arc(11, [RED, ORANGE, GOLD], 22.5, 66, 146, [[42, 55], [40, 61]]); arc(10, [PINK, PINK, ORANGE], 22, 84, 34, [[86, 55], [87, 61]]); arc(9, [RED, ORANGE, GOLD], 17.5, 62, 128, [[49, 54]]); arc(7, [PINK, RED, ORANGE], 17, 80, 44, [[80, 53]])
const tuft = [[96, 44, 330], [78, 41, 200], [93, 49, 300], [80, 45, 235], [89, 50, 280], [84, 49, 255], [94, 40, 20], [90, 37, 60], [83, 37, 110], [87, 46, 270]]
tuft.forEach(([x, y, d], i) => { for (let k = 0; k < 2; k++) leaf(x + (k - 0.5) * 3 - Math.cos(d * RAD) * 4, y + Math.sin(d * RAD) * 4, d + (k - 0.5) * 34, 9 + roll(i * 3 + k) * 2, 6.4, (i + k) % 3 ? MOSS : FERN) })
for (const [x, y, d, R] of [[37, 47, 150, MOSS], [38, 49, 195, FERN], [40, 48, 105, MOSS], [40, 50, 240, MOSS], [41, 48, 50, FERN]]) leaf(x, y, d, 8, 6, R)
a.fill(ellipse(39, 48.5, 2, 2), ['#ee8c0c', '#fff08a'], { grain: 0 })
for (const [x, y, c, b] of [[14, 58, '#ffc420', 1], [113, 58, '#ff6ea0', 1], [18, 68, '#ff9a5c'], [111, 70, '#ffc420']]) spark(x, y, c, b)
// ---- two small toadstools in the moss, then brows, earrings and sparks
for (const [x, y, r] of [[90, 41, 6], [82, 38.5, 4.4]]) { a.layer((l) => l.fill(poly([[x - r * 0.35, y], [x + r * 0.35, y], [x + r * 0.45, y + r * 1.1], [x - r * 0.45, y + r * 1.1]]), ['#d8a878', '#fff0d0'], { grain: 0 }), INK); a.layer((l) => l.fill((i, j) => j <= y + 1 ? ellipse(x, y + 0.5, r, r)(i, j) : 0, ['#8a0c30', '#d81c3c', '#ff4a4a', '#ff9a80'], { grain: 0.3, v: (i, j) => 0.6 - (i - x) / r * 0.3 - (j - y + r / 2) / r * 0.3 }), INK); a.px(x - 2, y - 2, '#fff8e8').px(x - 1, y - 2, '#fff8e8').px(x + 2, y - 1, '#fff8e8'); if (r > 4) a.px(x + 1, y - 4, '#fff8e8').px(x - 4, y, '#fff8e8').px(x + 3, y - 1, '#fff8e8') }
for (const [x, r] of [[44, ['...bbbbbb...', '.bbbbbbbbbb.', 'bbb......bbb']], [72, ['....bbbbbb..', '..bbbbbbbbb.', 'bbbb.....bbb']]]) r.forEach((t, i) => a.row(x, (x < 60 ? 53 : 52) + i, t, { b: '#6a0c2c' })) // brows, over the curls
for (const m of [(x) => x, (x) => 126 - x]) a.fill(ellipse(m(37), 83, 5, 6), ['#24103c', '#3a1658'], { grain: 0.6 })
for (const m of [(x) => x, (x) => 126 - x]) { a.layer((l) => l.fill(ellipse(m(37), 83, 2.4, 3), ['#0a6c94', '#10acb8', '#8af6e4'], { grain: 0 }), INK); a.px(m(38), 79, '#ffe070').px(m(38), 78, '#ffc420') } // two drops of teal glass on gold rings
for (const [x, y, c] of [[52, 35, '#ffd0e0'], [44, 45, '#fff08a'], [73, 33, '#ecc4ff'], [101, 39, '#ffc0cc'], [25, 81, '#ecc4ff'], [103, 76, '#ffc0cc']]) spark(x, y, c)
a.save(new URL('./fire.png', import.meta.url))

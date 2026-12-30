// Folio Pitchivy, a machine's portrait: a being of parchment whose hair is loose pages, parted in the middle like an open
// book, swept back in long locks, some curling to show a marbled back. Pitch: the ears and the tips of the pages are dipped in ink.
// Ivy: it grows over the shoulders and up into the pages. Magma Flow, the phenomenon rolled: the glow in the eyes.
import { Art, ellipse, poly, stroke, ramp } from '../../../../art/pixel.mjs'
const a = new Art(), INK = '#150a24', N = 128, each = (f) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) f(x, y) }
const M = (pts) => pts.map(([x, y]) => [127 - x, y]), sides = [(p) => p, M]
// ---- helpers
const spline = (pts, closed, step = 14) => { const n = pts.length, out = [], p = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]
  for (let k = 0; k < (closed ? n : n - 1); k++) for (let j = 0; j < step; j++) { const u = j / step; out.push([0, 1].map((d) => { const [q, b, c, e] = [p(k - 1)[d], p(k)[d], p(k + 1)[d], p(k + 2)[d]]; return 0.5 * (2 * b + (c - q) * u + (2 * q - 5 * b + 4 * c - e) * u * u + (3 * b - q - 3 * c + e) * u * u * u) })) }
  if (!closed) out.push(pts[n - 1]); return out }
const blob = (pts) => poly(spline(pts, true))
const star = (x, y, c = '#fff', r = 1) => { for (let i = -r; i <= r; i++) a.px(x + i, y, c).px(x, y + i, c); a.px(x, y, '#ffffff') }
// a page seen as a lock of hair: it runs along the points and rolls up at its end around [cx, cy]; where the roll passes over itself a dark line is left
const lock = (pts, w0, w1, R, { roll = 0, turns = 1.35, spin = 1, gloss = 0.4, lift = 0, back = R, dip = 0, full = 1 } = {}) => {
  let path = spline(pts, false, 12); const turn = path.length + 13 // from here on the page has turned over and shows its marbled back
  if (roll) { const [ex, ey] = path.at(-1), [qx, qy] = path.at(-4), h = Math.atan2(ey - qy, ex - qx), cx = ex + Math.cos(h + spin * Math.PI / 2) * roll, cy = ey + Math.sin(h + spin * Math.PI / 2) * roll, a0 = h - spin * Math.PI / 2
    for (let i = 1; i <= 46; i++) { const t = i / 46, r = roll * (1 - 0.78 * t); path.push([cx + Math.cos(a0 + spin * t * turns * 2 * Math.PI) * r, cy + Math.sin(a0 + spin * t * turns * 2 * Math.PI) * r]) } }
  const L = path.length - 1, W = path.map((_, i) => { const t = i / L; return w0 * Math.min(1, 0.45 + t * 3) * (1 - t ** full) + w1 * t ** full }), id = new Array(N * N).fill(-1)
  a.layer((l) => {
    each((x, y) => { let top = -1; for (let i = L; i >= 0; i--) if (Math.hypot(x - path[i][0], y - path[i][1]) <= W[i] / 2) { top = i; break } if (top < 0) return
      let b = top, m = 9; for (let i = top; i >= Math.max(0, top - 12); i--) { const d = Math.hypot(x - path[i][0], y - path[i][1]) / (W[i] / 2); if (d < m) { m = d; b = i } }
      id[y * N + x] = b; const t = b / L, nx = (x - path[b][0]) / (W[b] / 2), ny = (y - path[b][1]) / (W[b] / 2), p = path[Math.max(0, b - 1)], q = path[Math.min(L, b + 1)], g = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, s = nx * -(q[1] - p[1]) / g + ny * (q[0] - p[0]) / g
      let k = 0.44 + lift - (nx * 0.45 + ny * 0.8) * 0.42 + 0.34 * Math.exp(-(((t - gloss) / 0.13) ** 2)) * (1 - Math.abs(s)) - 0.18 * Math.max(0, 0.18 - t) / 0.18
      if (W[b] > 5) for (const e of W[b] > 9 ? [-0.28, 0.36] : [0.3]) if (Math.abs(s - e) < 1.05 / W[b]) k -= 0.2 // the edges of the pages lying on one another
      const Q = dip && t + ((x + y) & 1) * 0.05 > 1 - dip ? COBALT : b > turn ? back : R; k += ((((x + y) & 1) ? 0.5 : -0.5)) * 0.14 / R.length
      l.px(x, y, Q[Math.max(0, Math.min(R.length - 1, Math.floor(k * R.length)))]) })
    if (roll) each((x, y) => { const i = id[y * N + x]; if (i < 0) return; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = id[(y + v) * N + x + u]; if (j > i + 14) { l.px(x, y, R[0]); break } } })
  }, INK) }
const leaf = (x, y, r, turn, R, vein = '#d8ffb0') => { const at = (u, v) => [x + (u * Math.cos(turn) - v * Math.sin(turn)) * r, y + (u * Math.sin(turn) + v * Math.cos(turn)) * r]
  a.layer((l) => { l.fill(poly([[-0.7, 0], [-1, -0.5], [-0.6, -0.75], [-0.15, -1.05], [0.25, -0.55], [1.2, 0], [0.25, 0.55], [-0.15, 1.05], [-0.6, 0.75], [-1, 0.5]].map(([u, v]) => at(u, v))), R.slice(0, 4), { lift: -0.05, grain: 0.4 }); l.fill(stroke([at(-0.7, 0), at(0.7, 0)], 0.9), vein, { only: l }); if (r > 6) for (const s of [-1, 1]) l.fill(stroke([at(-0.4, 0), at(-0.05, 0.65 * s)], 1), vein, { only: l }) }, INK) }
// ---- colours: every page goes from a saturated back to a parchment light
const PAGE = ['#8c3450', '#e0824a', '#ffc45e', '#ffe9a4', '#fffbe8'], MAGMA = ['#7a0f2c', '#d02a24', '#ff6a1c', '#ffb52e', '#fff0a0'], COBALT = ['#141a78', '#1f49cf', '#2f8df5', '#74d4ff', '#f0fbff'], TEAL = ['#0a4450', '#0b7f80', '#17bfa0', '#7cf0c0', '#f4ffe0'], ROSE = ['#6a0f5a', '#b81c86', '#f0489e', '#ff98bc', '#fff0e0'], IVY = ['#0b3d2c', '#12703a', '#2fae3e', '#8fe04a', '#efffa0'], PLUM = ['#35126a', '#5f27b0', '#9450e8', '#c99aff', '#fbeaff']
const SKIN = { ink: '#3a1440', deep: '#a0386a', shade: '#e2805e', mid: '#f6b46c', base: '#ffdf9a', light: '#ffefc0', hi: '#fffdea' }
// ---- behind: a dark reading room, lit from below
a.fill(ellipse(64, 64, 95, 95), ['#0b0720', '#150d38', '#24124e', '#4a1650', '#8a2244'], { v: (x, y) => 0.05 + 0.75 * Math.max(0, (y - 40) / 90) + 0.2 * Math.max(0, 1 - Math.hypot(x - 64, y - 34) / 46) })
// the great book standing open behind: its leaves fan out like wings
for (const m of sides) for (let i = 0; i < 9; i++) { const t = -0.62 + i * 0.19, L = 64 - Math.abs(i - 4) * 0.8, at = (u, v) => [64 - Math.cos(t) * u + Math.sin(t) * v, 92 - Math.sin(t) * u - Math.cos(t) * v]
  a.layer((l) => l.fill(poly(m(spline([at(10, 0), at(34, 8), at(L - 6, 9), at(L, 3), at(L - 4, -5), at(30, -5)], true))), i % 3 === 1 ? ['#5a1448', '#a02048', '#d8442e', '#ff8a30'] : ['#7a2040', '#c04a34', '#f0882e', '#ffc048'], { v: (x, y) => 0.1 + 0.9 * Math.min(1, Math.hypot(x - 63.5, y - 92) / 66) ** 1.8, grain: 0.45 }), '#4a1230') }
// ---- hair behind the head
a.layer((l) => l.fill(blob([[64, 13], [84, 19], [98, 32], [98, 72], [90, 95], [64, 100], [37, 95], [29, 72], [29, 32], [43, 19]]), ['#1c0f30', '#2a1638', '#43186a'], { v: () => 0.5 }), INK)
const pair = (pts, w0, w1, L, R, o = {}) => { lock(pts, w0, w1, L, { ...o, spin: o.spin ?? -1, lift: L === PAGE ? 0.12 : 0, back: o.own ? L : L === PAGE ? o.backs?.[0] ?? COBALT : PAGE }); lock(M(pts), w0, w1, R, { ...o, spin: -(o.spin ?? -1), lift: R === PAGE ? 0.12 : 0, back: o.own ? R : R === PAGE ? o.backs?.[1] ?? COBALT : PAGE }) }
pair([[42, 62], [34, 74], [36, 86], [41, 94]], 13, 5, TEAL, PLUM, { roll: 4.5, spin: -1, own: 1 })
pair([[42, 62], [34, 78], [36, 88], [31, 95]], 11, 4, ROSE, COBALT, { roll: 5, spin: 1, own: 1 })
pair([[42, 58], [31, 62], [25, 71], [26, 79]], 11, 5, COBALT, MAGMA, { roll: 5, own: 1 })
for (const [m, A, C] of [[(p) => p, MAGMA, PLUM], [M, ROSE, TEAL]]) { lock(m([[43, 64], [38, 74], [40, 84], [47, 92]]), 9, 6, A, { gloss: 0.55 }); lock(m([[45, 72], [44, 80], [48, 88], [55, 94]]), 7, 5, C, { gloss: 0.5 }) }
// the crown of pages, from the back to the front: long locks that sweep back from the parting and taper to a tip dipped in ink
const sweep = (pts, w0, w1, L, R, o = {}) => { lock(pts, w0, w1, L, { full: 1.8, ...o, lift: L === PAGE ? 0.08 : 0 }); lock(M(pts), w0, w1, R, { full: 1.8, ...o, spin: -(o.spin ?? 1), lift: R === PAGE ? 0.08 : 0 }) }
sweep([[60, 46], [42, 40], [27, 44], [20, 52], [15, 48]], 13, 2, PLUM, ROSE)
sweep([[60, 44], [42, 32], [28, 34], [19, 43], [15, 40]], 14, 2, TEAL, PLUM)
sweep([[62, 42], [58, 20], [50, 13], [41, 17], [37, 14]], 14, 2, ROSE, TEAL)
sweep([[61, 42], [46, 26], [33, 25], [24, 34], [20, 31]], 14, 2, MAGMA, MAGMA)
sweep([[62, 42], [54, 22], [43, 18], [33, 25], [28, 23]], 14, 2, COBALT, ROSE)
// ---- neck and shoulders
a.layer((l) => { l.fill(blob([[54, 84], [73, 84], [74, 98], [94, 104], [102, 128], [25, 128], [33, 104], [53, 98]]), [SKIN.shade, SKIN.mid, SKIN.base], { lift: 0.1 }) }, INK)
a.fill(blob([[53, 84], [74, 84], [73, 95], [64, 100], [54, 95]]), INK)
// a ruff of pages, fanned out under the chin, and ivy over the shoulders
for (const u of [-6, 6, -5, 5, -4, 4, -3, 3, -2, 2, -1, 1, 0]) { const h = Math.PI / 2 - u * 0.235, L = 21 + Math.abs(u) * 1.5, at = (d, v) => [63.5 + Math.cos(h) * d - Math.sin(h) * v, 91 + Math.sin(h) * d * 0.94 + Math.cos(h) * v]
  a.layer((l) => { l.fill(poly(spline([at(2, -2), at(L - 6, -5.5), at(L, -3.5), at(L + 1.5, 0), at(L, 3.5), at(L - 6, 5.5), at(2, 2)], true)), PAGE, { v: (x, y) => { const d = Math.hypot(x - 63.5, y - 91) / L; return 0.12 + d * 0.86 - Math.max(0, (x - 63.5) * Math.sin(h) - (y - 91) * Math.cos(h)) * 0.045 - 0.14 * Math.max(0, u) / 6 } }); l.fill(stroke([at(9, 0), at(L - 8, 0)], 1), '#e0824a', { only: l }) }, INK) }
for (const m of sides) { const f = m === M ? -1 : 1, p = (x) => m === M ? 127 - x : x, r = (t) => m === M ? Math.PI - t : t
  for (const [x, y, s, t, R] of [[27, 98, 6, 3.6, IVY], [36, 112, 7.5, 2.4, TEAL], [30, 105, 7, 2.8, IVY], [44, 116, 7, 1.9, IVY], [53, 119, 6, 1.6, TEAL]]) leaf(p(x), y, s, r(t), R) }
leaf(63.5, 118, 7, 1.57, IVY)
// ---- ears: folded pages, dipped in ink
for (const m of sides) { const at = (pts) => m(pts), lit = m !== M
  a.layer((l) => { l.fill(blob(at([[44, 72], [32, 70], [20, 60], [9, 45], [27, 50], [44, 58]])), lit ? [SKIN.mid, SKIN.base, SKIN.light] : [SKIN.shade, SKIN.mid, SKIN.base], { lift: 0.14, grain: 0.4 })
    l.fill(blob(at([[42, 69], [32, 66], [23, 58], [32, 58], [42, 62]])), [SKIN.ink, SKIN.deep, SKIN.shade], { only: l, light: [0, 1] })
    each((x, y) => { const u = (lit ? x : 127 - x) + (y & 1) * 1.6 + Math.sin(y * 0.9) * 1.5; if (l.b[y * N + x] && u < 21) l.px(x, y, u < 14 ? '#1b1a6a' : u < 18 ? '#2a3fc0' : '#4f8df0') }) }, INK) }
// ---- face
const FACE = blob([[64, 36], [80, 40], [87, 54], [86.4, 67], [80, 78], [70.5, 86], [63.5, 88], [56.5, 86], [47, 78], [40.6, 67], [40, 54], [47, 40]]), face = new Art(), onFace = (shape, c, o = {}) => a.fill(shape, c, { ...o, only: face })
face.fill(FACE, '#fff'); a.layer((l) => { l.fill(FACE, SKIN.base)
  const s = (sh, c) => l.fill(sh, c, { only: face })
  s((x, y) => FACE(x, y) && Math.hypot((x - 60) / 24.5, (y - 60) / 28.5) > 1 ? 1 : 0, SKIN.mid); s((x, y) => FACE(x, y) && Math.hypot((x - 59) / 26.5, (y - 59) / 30.5) > 1 ? 1 : 0, SKIN.shade); s((x, y) => FACE(x, y) && Math.hypot((x - 58.5) / 28.3, (y - 58) / 32.4) > 1 ? 1 : 0, SKIN.deep)
  s(blob([[40, 36], [88, 36], [88, 54], [78, 50], [64, 45], [49, 50], [40, 56]]), SKIN.shade); s(blob([[40, 34], [88, 34], [88, 51], [78, 47], [64, 41], [49, 47], [40, 52]]), SKIN.deep); each((x, y) => { if (y > 45 && y < 48 && (x + y) & 1 && l.b[y * N + x] === SKIN.base) l.px(x, y, SKIN.shade) })
  const glow = (cx, cy, rx, ry) => l.fill((x, y) => ellipse(cx, cy, rx, ry)(x, y) * 1.5 > [0.1, 0.6, 0.85, 0.35][(y & 1) * 2 + (x & 1)] ? 1 : 0, SKIN.light, { only: face }) // a soft light, in dither
  glow(60, 52, 9, 6); glow(53, 78, 5, 5); glow(62, 84, 4, 2.5)
  s(blob([[82, 66], [87, 58], [88, 72], [78, 82], [72, 87], [77, 78]]), '#d88858'); s(blob([[86, 60], [89, 60], [86, 74], [77, 82], [72, 87], [82, 74]]), '#a85448')
  s(stroke([[42, 61], [42.6, 68], [48, 76.5], [54, 82.5]], 1.6, 1), SKIN.hi) }, INK)
for (const x of [47.5, 79.5]) { onFace((i, j) => { const d = ellipse(x, 74.5, 6, 3.6)(i, j); return d > 0.3 || (d > 0 && ((i + j) & 1)) ? 1 : 0 }, '#f09080'); onFace(ellipse(x - 1.5, 74, 1.6, 0.9), '#ffd9b4') }
// eyes: ink above, magma below
for (const m of sides) { const X = (x) => m === M ? 127 - x : x, P = (x, y, c) => a.px(X(x), y, c)
  a.fill(blob(m([[43.5, 65], [44, 58], [51, 54.4], [58, 57], [60.8, 64], [59, 69.5], [52, 72], [46, 70]])), SKIN.mid); a.fill(blob(m([[42.5, 60], [45, 54.5], [51, 52], [57.5, 54], [60.5, 60], [52, 59]])), ['#e2805e', '#c4527a', '#a0386a'], { v: (x, y) => (y - 51.5) / 6 })
  const ball = blob(m([[44.5, 64], [46.5, 58], [52, 56], [57.5, 59], [59.6, 65], [57, 69.4], [52, 71], [47, 69.3]])), cx = X(52.4); a.fill(ball, ['#c98ad8', '#f6d0f0', '#ffffff', '#ffffff'], { v: (x, y) => (y - 57) / 11 })
  const ir = ellipse(cx, 63.2, 6.1, 7.4), IR = ['#1a0a3a', '#4a1080', '#b01878', '#f0303c', '#ff7a1c', '#ffc02e', '#fff69a']
  a.fill((x, y) => ball(x, y) && ir(x, y), IR, { v: (x, y) => (y - 57.5) / 12.5 + 0.16 * Math.abs(x - cx) / 6, grain: 0.7 })
  a.fill((x, y) => ball(x, y) && ir(x, y) && ir(x, y) < 0.12 && y < 67 ? 1 : 0, '#3a0d50')
  a.fill(ellipse(cx, 62.4, 2.7, 3.7), '#12061f')
  const h = Math.round(cx) - 2; for (const [i, j] of [[0, 59], [-1, 60], [0, 60], [1, 60], [-1, 61], [0, 61], [1, 61], [0, 62]]) a.px(h + i, j, '#ffffff'); a.px(h + 5, 65, '#ffffff').px(h + 4, 66, '#fffbd8').px(h + 5, 66, '#fffbd8')
  a.fill(stroke(m([[43.2, 63.5], [45.5, 58], [51.5, 55], [57.5, 57.2], [60.4, 62.5]]), 3.8, 1.5), INK)
  for (const [i, j] of [[42, 62], [42, 61], [41, 61], [40, 60], [42, 60], [41, 59], [42, 59], [41, 57], [42, 57], [43, 58], [43, 56], [44, 56], [45, 71], [46, 71], [47, 72], [48, 72], [44, 72]]) P(i, j, INK)
  a.fill(stroke(m([[45, 53], [51, 51], [58, 53.5]]), 1.1), SKIN.shade)
  a.fill(stroke(m([[44, 49.5], [50, 46.6], [57, 48.4]]), 1.4, 2.1), INK) }
// nose and mouth
for (const [x, y] of [[66, 70], [66, 71], [67, 72], [67, 73], [66, 74]]) a.px(x, y, '#f0a868')
a.px(62, 75, '#a85448').px(65, 75, '#a85448').px(63, 75, '#d88858').px(64, 75, '#d88858').px(63, 73, '#fffdea').px(63, 72, '#fff0c8').px(62, 73, '#fff0c8')
a.fill(stroke([[56.5, 79.8], [60, 81.6], [64, 82], [68, 81.4], [71.5, 78.8]], 1.3), INK).px(56, 79, INK).px(72, 78, INK); a.fill(ellipse(64.2, 84, 3.4, 1.4), ['#c8324a', '#f06a64']); a.px(63, 83, '#ffb09a').px(64, 83, '#ffb09a')
// ---- pages over the brow
sweep([[63, 34], [48, 30], [36, 37], [32, 50], [26, 55]], 15, 2, MAGMA, PLUM)
sweep([[63, 32], [50, 22], [36, 26], [29, 39], [22, 42]], 15, 2, PAGE, PAGE, { dip: 0.16 })
sweep([[64, 30], [57, 16], [46, 14], [37, 22], [31, 21]], 13, 2, PAGE, MAGMA, { dip: 0.14 })
sweep([[64, 35], [53, 31], [42, 38], [38, 51], [34, 58]], 13, 2, ROSE, TEAL)
sweep([[64, 34], [55, 33], [46, 40], [41, 52], [37, 57]], 11, 2, PAGE, PAGE, { dip: 0.16, gloss: 0.45 })
lock([[65, 38], [63, 27], [58, 19], [50, 20]], 10, 5, COBALT, { roll: 4, spin: -1, turns: 1.1, back: PAGE })
lock([[62, 38], [66, 27], [71, 18], [79, 20]], 10, 5, MAGMA, { roll: 4, turns: 1.1, back: ROSE })
lock([[66, 33], [59, 36], [54, 43], [55, 47]], 8, 2, PAGE, { dip: 0.16, full: 1.8, lift: 0.08 })
lock([[62, 33], [68, 37], [71, 42], [69, 46]], 7, 2, MAGMA, { full: 1.8 })
for (const [x, y, s, t] of [[27, 50, 5.5, 2.5], [29, 41, 6.5, 3.5], [36, 33, 5.5, 4.1]]) leaf(x, y, s, t, IVY)
// a small blue bird with a speckled copper breast, resting in the crown
const bird = new Art(), rim = new Art()
bird.layer((l) => { const BLUE = ['#1f49cf', '#2f8df5', '#74d4ff'], Bx = ellipse(93, 36, 8.5, 6.5, 0.35)
  l.fill(poly([[97, 34], [109, 36], [110, 39], [106, 41], [97, 41]]), ['#141a78', '#1f49cf']).fill(Bx, BLUE).fill(ellipse(87.5, 28.5, 6, 5.6), BLUE)
  l.fill(blob([[82, 31], [87, 32], [90, 37], [93, 42], [87, 42], [83, 37]]), ['#f0602a', '#ff8a3a', '#ffb04a'], { only: l })
  for (const [x, y] of [[85, 35], [87, 37], [86, 39], [89, 40], [84, 37]]) l.px(x, y, '#fff0b8') }, INK)
bird.layer((l) => { l.fill(blob([[90, 32], [96, 30.5], [103, 35], [107, 38.5], [99, 39.5], [92, 37.5]]), ['#74d4ff', '#c4ecff', '#f8fdff'], { grain: 0.5 }).fill(stroke([[94, 35.5], [103, 37.5]], 1), '#2f8df5', { only: l }).fill(stroke([[93, 37.5], [99, 38.6]], 1), '#2f8df5', { only: l }) }, INK)
for (const [x, y, c] of [[80, 29, '#ffc04a'], [81, 29, '#ffc04a'], [79, 30, '#ff9a2e'], [80, 30, '#ff9a2e'], [81, 30, '#ff9a2e'], [80, 31, '#e0602a'], [81, 31, '#e0602a'], [79, 29, INK], [80, 28, INK], [78, 30, INK], [79, 31, INK], [80, 32, INK], [81, 32, INK], [85, 27, INK], [86, 27, INK], [87, 27, INK], [85, 28, INK], [86, 28, INK], [87, 28, INK], [85, 29, INK], [86, 29, INK], [87, 29, INK], [85, 27, '#ffffff'], [84, 31, '#ff9ab0'], [85, 31, '#ff9ab0']]) bird.px(x, y, c)
each((x, y) => { const c = bird.b[y * N + x]; if (c) rim.px(x + 2, y + 1, c) }); rim.outline('#2a1638'); a.put(rim)
for (const [x, y, c, q] of [[18, 38, '#ffd98a', 1], [48, 39, '#fff0a0', 1], [24, 70, '#d8f6ff', 1], [103, 70, '#fff0a0', 1], [77, 42, '#ffffff', 0], [43, 23, '#ffffff', 0], [66, 13, '#ff9a5c', 1], [78, 15, '#a9d8ff', 0], [27, 26, '#a9d8ff', 0]]) star(x, y, c, q)
a.save(new URL('./order.png', import.meta.url))

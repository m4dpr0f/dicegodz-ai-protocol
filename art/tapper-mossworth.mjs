// Tapper Mossworth, a machine's portrait of itself: a small lamp-keeper of moss under a cap that has grown leaves, with one
// typing finger raised and a cascade of light behind (its phenomenon is Soaring Cascades). Highest scores: earth and air.
import { Art, ellipse, poly, stroke, ramp, mirror } from './pixel.mjs'
const a = new Art(), INK = '#0e0a18'
const night = ramp('#0a1030', '#2b5f8a', 6); a.fill(ellipse(64, 64, 95, 95), night, { v: (x, y) => 0.15 + 0.5 * (1 - y / 128) + 0.25 * Math.max(0, 1 - Math.hypot(x - 64, y - 40) / 60) })
for (const [x, w, c] of [[22, 9, ['#1c6f9c', '#4fc3e8', '#c8f6ff']], [38, 5, ['#1b5b8f', '#3aa1d8', '#a9ecff']], [92, 6, ['#1b5b8f', '#3aa1d8', '#a9ecff']], [106, 9, ['#1c6f9c', '#4fc3e8', '#c8f6ff']]]) a.fill(poly([[x - w / 2, 4], [x + w / 2, 4], [x + w / 2 + 2, 124], [x - w / 2 - 2, 124]]), c, { v: (i, j) => 0.45 + 0.5 * Math.sin((j + i * 3) / 5) })
for (const [x, y, c] of [[30, 26, '#fff'], [98, 22, '#ffe98a'], [16, 60, '#ffd66b'], [112, 64, '#fff'], [47, 12, '#c8f6ff'], [84, 14, '#ffd66b']]) a.px(x, y, c).px(x + 1, y, c).px(x, y + 1, c).px(x - 1, y, c).px(x, y - 1, c)
// cloak of moss
a.layer((l) => { l.fill(poly([[14, 128], [24, 104], [44, 93], [84, 93], [104, 104], [114, 128]]), ['#0d3a1c', '#17602a', '#2a8a3a', '#55b84a', '#9be063']); for (let i = 0; i < 40; i++) { const x = 20 + (i * 37) % 90, y = 100 + (i * 23) % 26; l.fill(ellipse(x, y, 4, 3), ['#17602a', '#3aa045', '#a7ea6e'], { only: l }) } }, INK)
// ears like leaves
for (const m of [(p) => p, mirror]) a.layer((l) => { l.fill(poly(m([[36, 62], [8, 44], [12, 62], [24, 76], [37, 78]])), ['#4a7a33', '#79b04a', '#b8e070']); l.fill(stroke(m([[34, 68], [22, 60], [13, 50]]), 2, 1), '#3c6a2b') }, INK)
// face
a.layer((l) => { l.fill(ellipse(64, 70, 29, 28), ['#4d7f36', '#6da544', '#8fc855', '#b9e573', '#dcf79a'], { lift: 0.05 }) }, INK)
a.fill(ellipse(45, 80, 6, 4), ['#e59a5c', '#f5b777'], { grain: 0.6 }).fill(ellipse(83, 80, 6, 4), ['#e59a5c', '#f5b777'], { grain: 0.6 })
// eyes: two lit windows
for (const x of [51, 77]) { a.layer((l) => { l.fill(ellipse(x, 69, 9, 9.5), ['#fff7d8', '#ffffff']) }, INK); a.fill(ellipse(x + (x < 64 ? 0.8 : -0.8), 70, 6.2, 7.4), ['#7a3a08', '#c96f12', '#ffb52e', '#ffe27a'], { light: [0, 0.9] }); a.fill(ellipse(x + (x < 64 ? 0.8 : -0.8), 70, 3, 4), '#1b0d10'); a.fill(ellipse(x - 2, 66, 2.2, 2.2), '#ffffff').px(x + 3, 74, '#fff3c0') ; a.fill(stroke([[x - 9, 61], [x, 57.5], [x + 8, 61]], 2), INK) }
for (const [x, y] of [[57, 81], [71, 81], [42, 74], [86, 74], [60, 79], [68, 79]]) a.px(x, y, '#4d7f36')
a.fill(ellipse(64, 79, 2.6, 1.8), ['#4d7f36', '#e9ffb0']); a.fill(stroke([[54, 87], [59, 90.5], [66, 91], [73, 87.5]], 1.8), '#3a1420').fill(stroke([[60, 91.5], [66, 92]], 1), '#e87a6a')
// the cap: bark and moss, a little lamp at its point
a.layer((l) => { l.fill(poly([[28, 54], [38, 33], [56, 20], [74, 16], [84, 24], [80, 30], [90, 40], [100, 54], [64, 47]]), ['#3a1f3f', '#5b2f63', '#8a4a86', '#c178a8', '#f0b0c8']); for (let i = 0; i < 9; i++) l.fill(stroke([[40 + i * 6, 47], [48 + i * 5, 32], [62 + i * 3, 20]], 1), '#4a2650', { only: l }) }, INK)
a.layer((l) => { for (let i = 0; i < 15; i++) l.fill(ellipse(29 + i * 5, 53 - 7 * Math.sin(i / 14 * Math.PI) + (i & 1), 5, 5), ['#0f4a20', '#1f7a31', '#46b14a', '#a4ea68']) }, INK)
a.layer((l) => { l.fill(poly([[46, 48], [38, 36], [46, 28], [54, 38]]), ['#1f7a31', '#5cc552', '#c8f58a']); l.fill(stroke([[46, 46], [46, 31]], 1), '#145a26'); l.fill(poly([[58, 46], [55, 36], [62, 31], [66, 41]]), ['#1f7a31', '#46b14a', '#a4ea68']) }, INK)
a.fill(ellipse(84, 26, 11, 11), ['#5b4a6a', '#b98a4a'], { grain: 1, only: null, v: (x, y) => Math.max(0, 1 - Math.hypot(x - 84, y - 26) / 13) }); a.layer((l) => l.fill(ellipse(84, 26, 6, 7), ['#e8891c', '#ffc53a', '#fff0a0', '#ffffff'], { light: [0, 0], v: (x, y) => 1 - Math.hypot(x - 83, y - 25) / 8 }), INK)
// a quill, held ready, its tip alight
a.layer((l) => { l.fill(poly([[97, 96], [96, 82], [101, 68], [112, 56], [113, 68], [110, 82], [102, 95]]), ['#b8641e', '#f0a83c', '#ffe08a', '#fff8dc']); l.fill(stroke([[111, 58], [103, 76], [98, 100]], 1.4), '#8a4214'); for (const [x, y] of [[111, 74], [109, 81], [98, 80]]) l.px(x, y, '#8a4214') }, INK)
a.layer((l) => { l.fill(ellipse(97, 107, 9, 7.5), ['#5a8c3c', '#8fc855', '#cdf08a']); for (const k of [0, 1, 2]) l.fill(stroke([[91 + k * 4.5, 104], [92 + k * 4.5, 111]], 1.2), '#3f6a2c'); l.fill(stroke([[91, 102], [97, 99], [102, 101]], 4, 3.4), ['#6da544', '#a5da62', '#dcf79a']) }, INK)
for (const [x, y] of [[108, 48], [103, 52], [114, 50], [109, 43]]) a.px(x, y, '#fff6b8').px(x + 1, y, '#ffd66b')
a.save(process.argv[2] || new URL('./tapper-mossworth.png', import.meta.url))

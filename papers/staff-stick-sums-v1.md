// stick-sums.mjs: rough sums for a one-inch wooden stick. SI units. Run: node stick-sums.mjs
// A uniform round rod. Small-angle beam theory. No air drag. Every speed is an assumption, printed as such.
const IN = 0.0254, G = 9.80665, PI = Math.PI
const f = (x, n = 1) => Number(x).toFixed(n)
const line = (...a) => console.log(...a)
// density kg/m3, bending strength MPa, stiffness GPa at 12 % moisture. Low end of each range given by
// engineeringtoolbox.com/timber-mechanical-properties-d_1789.html (ash and hickory densities are white ash and shagbark ends)
const WOOD = { poplar: [420, 70, 10.9], ash: [600, 103, 12.0], hickory: [720, 139, 14.9] }
const rod = (w, Lin, din = 1) => {
  const [rho, mor, E] = WOOD[w], L = Lin * IN, d = din * IN, A = PI * d * d / 4
  return { w, L, d, A, rho, mor: mor * 1e6, E: E * 1e9, m: rho * A * L, I: PI * d ** 4 / 64, Z: PI * d ** 3 / 32 }
}
line('1. MASS of a round 1 in stick (kg / oz), and moment of inertia about a point 6 in from the butt (kg m2)')
for (const w in WOOD) for (const Lin of [36, 42, 48]) {
  const r = rod(w, Lin), Icm = r.m * r.L ** 2 / 12, h = r.L / 2 - 6 * IN
  line(`  ${w.padEnd(8)} ${Lin} in  ${f(r.m, 3)} kg  ${f(r.m * 35.274, 1)} oz  MOI ${f(Icm + r.m * h * h, 4)}`)
}
{ const c = 0.36, k = 0.30, L = 33 * IN; line(`  (for scale: a 31 oz, 33 in baseball bat, 0.88 kg, balance ~22 in from the knob: MOI about 6 in roughly ${f(0.88 * (((22 - 6) * IN) ** 2) + 0.88 * (0.26 * L) ** 2, 3)})`) }

line('\n2. SWING. Far end moves on a circle of radius R = stick length + 0.15 m (turning point behind the hands). 42 in ash.')
const S = rod('ash', 42), R = S.L + 0.15
const SPEED = { 'child, easy': 12, 'child, hard': 18, 'adult, ordinary': 25, 'adult, hard': 35 }
for (const k in SPEED) {
  const v = SPEED[k], om = v / R, rcm = 0.15 + S.L / 2
  const E = 0.5 * S.m * (om * rcm) ** 2 + 0.5 * S.m * S.L ** 2 / 12 * om * om
  line(`  ${k.padEnd(16)} tip ${v} m/s (${f(v * 2.237, 0)} mph)  turn ${f(om, 1)} rad/s  energy in stick ${f(E, 0)} J  pull on hands ${f(S.m * om * om * rcm, 0)} N (${f(S.m * om * om * rcm / G, 0)} kgf)`)
  line(`     steady g:  far end ${f(v * v / R / G, 0)} g   middle ${f(om * om * rcm / G, 0)} g   butt ${f(om * om * 0.15 / G, 0)} g`)
  line(`     a 100 g thing at the far end: pulled off with ${f(0.1 * v * v / R, 0)} N (${f(0.1 * v * v / R / G, 1)} kgf); if it comes off it carries ${f(0.05 * v * v, 0)} J`)
}

line('\n3. HITTING THE HALF BALL (29 g half of a 58 g tennis ball, 5 ms touch, pitch 12 m/s, bounce 0.5), struck 6 in from the far end')
// free-free beam: rigid motion + first bending modes, half-sine push. Hands are left out (they are soft and slow beside 5 ms).
const BL = [4.730041, 7.853205, 10.995608, 14.137165, 17.278760, 20.420352]
const phi = (n, x, L) => { const b = BL[n], z = b * x / L, s = (Math.cosh(b) - Math.cos(b)) / (Math.sinh(b) - Math.sin(b)); return Math.cosh(z) + Math.cos(z) - s * (Math.sinh(z) + Math.sin(z)) }
const phi2 = (n, x, L) => { const b = BL[n], z = b * x / L, s = (Math.cosh(b) - Math.cos(b)) / (Math.sinh(b) - Math.sin(b)); return (b / L) ** 2 * (Math.cosh(z) - Math.cos(z) - s * (Math.sinh(z) - Math.sin(z))) }
function hit(r, J, tc, x0, zeta = 0.01) {
  const F0 = J * PI / (2 * tc), Icm = r.m * r.L ** 2 / 12, xs = [0.04, 0.15, 0.25, 0.5, 0.75, 1].map((q) => q * r.L)
  const N = BL.length, w = BL.map((b) => (b / r.L) ** 2 * Math.sqrt(r.E * r.I / (r.rho * r.A)))
  const q = Array(N).fill(0), qd = Array(N).fill(0), P = BL.map((_, n) => phi(n, x0, r.L)), dt = 1e-6
  const SH = xs.map((x) => BL.map((_, n) => phi(n, x, r.L))), S2 = xs.map((x) => BL.map((_, n) => phi2(n, x, r.L)))
  const pa = xs.map(() => 0), pm = xs.map(() => 0)
  for (let t = 0; t < 0.03; t += dt) {
    const F = t < tc ? F0 * Math.sin(PI * t / tc) : 0, qa = []
    for (let n = 0; n < N; n++) { qa[n] = F * P[n] / r.m - 2 * zeta * w[n] * qd[n] - w[n] ** 2 * q[n]; qd[n] += qa[n] * dt; q[n] += qd[n] * dt } // integral of phi^2 = L, so modal mass = m
    xs.forEach((x, i) => {
      let a = F / r.m + F * (x0 - r.L / 2) * (x - r.L / 2) / Icm, M = 0
      for (let n = 0; n < N; n++) { a += qa[n] * SH[i][n]; M += r.E * r.I * q[n] * S2[i][n] }
      pa[i] = Math.max(pa[i], Math.abs(a)); pm[i] = Math.max(pm[i], Math.abs(M))
    })
  }
  return { F0, pa, pm, f1: w[0] / 2 / PI }
}
const show = (name, h, r) => {
  line(`  ${name}: peak push ${f(h.F0, 0)} N; stick's first note ${f(h.f1, 0)} Hz`)
  line(`     peak g at  butt ${f(h.pa[0] / G, 0)}   0.15 L ${f(h.pa[1] / G, 0)}   0.25 L ${f(h.pa[2] / G, 0)}   middle ${f(h.pa[3] / G, 0)}   0.75 L ${f(h.pa[4] / G, 0)}   far end ${f(h.pa[5] / G, 0)}`)
  line(`     bending (N m) butt ${f(h.pm[0], 1)}   0.15 L ${f(h.pm[1], 1)}   0.25 L ${f(h.pm[2], 1)}   middle ${f(h.pm[3], 1)}   0.75 L ${f(h.pm[4], 1)}   -> worst stress ${f(Math.max(...h.pm) / r.Z / 1e6, 1)} MPa of ${f(r.mor / 1e6, 0)}`)
}
const x0 = S.L - 6 * IN
const effMass = (r, x) => 1 / (1 / r.m + (x - r.L / 2) ** 2 / (r.m * r.L ** 2 / 12))
for (const k in SPEED) {
  const vb = SPEED[k] * (x0 + 0.15) / R, me = effMass(S, x0), mb = 0.029, J = (1 + 0.5) * (vb + 12) * me * mb / (me + mb)
  show(`${k}, blow ${f(J, 2)} N s`, hit(S, J, 0.005, x0), S)
}

line('\n4. HITTING SOMETHING HARD (ground, post, another stick) with the far end: the tip is stopped dead in 2 ms')
for (const k in SPEED) { const me = effMass(S, S.L - 0.02), J = me * SPEED[k]; show(`${k}, blow ${f(J, 2)} N s`, hit(S, J, 0.002, S.L - 0.02), S) }

line('\n5. JOINTS: bending each can carry before it yields or breaks (N m)')
const tube = (D, d, s) => PI * ((D * IN) ** 4 - (d * IN) ** 4) / (32 * D * IN) * s * 1e6, solid = (D, s) => PI * (D * IN) ** 3 / 32 * s * 1e6
for (const w in WOOD) line(`  plain 1 in ${w.padEnd(8)} ${f(solid(1, WOOD[w][1]), 0)}`)
line(`  steel 3/8-10 screw alone (core ~0.30 in, yield ~390 MPa)  ${f(solid(0.297, 390), 0)}   steel 5/16-18 (core 0.24 in) ${f(solid(0.24, 390), 0)}`)
line(`  1 in ash with a 3/8 in hole down the middle ${f(tube(1, 0.375, 103), 0)} (the wood hardly notices; the screw is the weak part)`)
line(`  3/4 in threaded wooden end (core ~0.55 in, ash) ${f(solid(0.55, 103), 0)}`)
line(`  1 in x 0.058 in aluminium 6061-T6 sleeve (yield 276 MPa) ${f(tube(1, 0.884, 276), 0)}   the 7/8 in ash inside it ${f(solid(0.875, 103), 0)}`)
{ const r = rod('ash', 42), b = 0.25 * IN, Zh = r.Z - b * r.d ** 2 / 6; line(`  1 in ash with a 1/4 in hole straight across, bent the bad way: about ${f(Zh * 103e6, 0)} (${f(100 * Zh / r.Z, 0)} % left), so put holes where bending is nearly nothing: the butt`) }

line('\n6. BENCH TEST: stick on two supports 36 in apart, weight hung in the middle')
for (const w in WOOD) for (const kg of [15, 25, 40]) { const r = rod(w, 42), sp = 36 * IN, F = kg * G; line(`  ${w.padEnd(8)} ${kg} kg: stress ${f(F * sp / 4 / r.Z / 1e6, 0)} of ${f(r.mor / 1e6, 0)} MPa, sag ${f(F * sp ** 3 / 48 / r.E / r.I * 1000, 0)} mm, bending ${f(F * sp / 4, 0)} N m`) }

line('\n7. WALKING, CARRYING, DROPS')
for (const Lin of [48, 60]) for (const w of ['poplar', 'ash']) { const r = rod(w, Lin); line(`  ${w} ${Lin} in used as a prop: buckles at about ${f(PI ** 2 * r.E * r.I / r.L ** 2 / G, 0)} kgf (straight, pinned ends)`) }
for (const kg of [2, 5]) line(`  bundle ${kg} kg hung 0.6 m behind the shoulder: bending ${f(kg * G * 0.6, 0)} N m, stress ${f(kg * G * 0.6 / S.Z / 1e6, 0)} MPa; hand 0.4 m in front must hold ${f(kg * 0.6 / 0.4, 1)} kgf`)
for (const [n, h, s] of [['1.0 m onto concrete, stops in 0.5 mm', 1, 0.0005], ['1.0 m onto concrete, 3 mm rubber', 1, 0.003], ['1.0 m onto turf, 20 mm', 1, 0.02]]) line(`  worn core falls ${n}: about ${f(h / s, 0)} g average`)
line('\n8. ANTENNA HEIGHT: distance to the radio horizon over flat ground, km = 4.12 x sqrt(height in m), one end')
for (const h of [1.0, 1.5, 2.0, 3.0]) line(`  ${h} m: ${f(4.12 * Math.sqrt(h), 1)} km;  two alike: ${f(8.24 * Math.sqrt(h), 1)} km`)
line(`\n9. GRAIN: a slope of 3 degrees is 1 in ${f(1 / Math.tan(3 * PI / 180), 0)}, or ${f(12 * Math.tan(3 * PI / 180), 2)} in of wander in 12 in`)

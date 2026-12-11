/* Motion law of the team's SolidWorks playback (Cam timer.SLDASM, profile75.py + player75.py), ported line for line. */
(function (root) {
  const R = Math.PI / 180, D = 180 / Math.PI;
  const REST = -D * Math.asin(0.5 / 63.6);
  const turn = ([x, y], a, xc = 0, yc = 0) => { x -= xc; y -= yc; return [xc + x * Math.cos(a) - y * Math.sin(a), yc + x * Math.sin(a) + y * Math.cos(a)]; };
  const cam = a => [[22.8, -1.8], [27.2, -1.8], [27.2, 1.8], [22.8, 1.8]].map(p => turn(p, a * R));
  const shoe = h => [[1.94, 25.8], [11, 25.8], [11, 28.3], [1.94, 28.3]].map(p => turn(p, h * R, -32.5, 26.6));
  function conflict(a, h) {
    const t = cam(a), s = shoe(h);
    for (const b of [a, h, a + 90, h + 90]) {
      const u = Math.cos(b * R), v = Math.sin(b * R);
      const x = t.map(([i, j]) => i * u + j * v), y = s.map(([i, j]) => i * u + j * v);
      if (Math.min(...x) >= Math.max(...y) || Math.min(...y) >= Math.max(...x)) return false;
    }
    return true;
  }
  function lift(a) {
    if (a < 60 || !conflict(a, REST)) return REST;
    let lo = REST, hi = 4;
    for (let k = 0; k < 25; k++) { const mid = (hi + lo) / 2; if (conflict(a, mid)) lo = mid; else hi = mid; }
    return hi;
  }
  /* Shaft angles in degrees about +Z for playback time t (s). a = main shaft / knob angle. */
  const RATIO = { main: 1, A: -4, B: 32 / 3, C: -32, D: 96 };
  const AXES = { main: [0, 0], A: [22.2739, 22.2739], B: [20, 2.6049], C: [20, -18.9951], D: [-1.6, -18.9951], E: [0, 0], Es: [0, 0], H: [-21.3068, -3.5467], hammer: [-32.5, 26.6] };
  function pose(t, ticking) {
    let a;
    if (ticking) { // escape wheel released half a tooth (12 deg) at each balance zero crossing, every 0.25 s
      const n = Math.floor(t / 0.25), f = Math.min(1, (t - n * 0.25) / 0.045);
      const e = 1 - Math.pow(1 - f, 3);
      a = (-24 + 12 * (n + e)) / 96;
    } else a = 0.5 * t - 0.25;
    const run = t < 180;
    const E = run ? 6.4 * Math.sin(4 * Math.PI * t) : 0;
    return { a, main: a, A: RATIO.A * a, B: RATIO.B * a, C: RATIO.C * a, D: RATIO.D * a, E, Es: E * 0.5, H: -E / 2, hammer: lift(a) };
  }
  // first moment the cam lets the hammer fall (bisection on t, smooth law)
  function releaseTime() {
    let lo = 170, hi = 180; // lifted at lo, resting at hi
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (lift(0.5 * m - 0.25) > REST + 1e-9) lo = m; else hi = m; }
    return hi;
  }
  function liftStart() { let lo = 100, hi = 170; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (lift(0.5 * m - 0.25) > REST + 1e-9) hi = m; else lo = m; } return hi; }
  root.TimerMotion = { REST, lift, pose, AXES, RATIO, releaseTime, liftStart };
})(typeof window !== 'undefined' ? window : globalThis);

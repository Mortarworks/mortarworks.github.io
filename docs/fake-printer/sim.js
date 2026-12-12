// Fake Forge Printer, browser-only: stands in for the little Python server (fake_printer.py) so the page
// can live on a static website. Answers the same /sim/* and Moonraker-style calls by overriding fetch.
(() => {
  const SPEEDUP = 3, ZMAX = 214, TOUCH_G = 1500;
  const S = { gap: 214, x: 110, y: 110, kz: 0, homed: '', nozzle: 25, bed: 25, tn: 0, tb: 0, load: 0, log: [], error: null, mesh: [],
    busy: false, rel: false, layer: 0, file: '', pstate: 'idle', progress: 0, speed: 100, sim_t: 0, est: 0, print_id: 0, mirror: false };
  let segs = null, n = 0, total = 0, list = null;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const log = m => { S.log.push({ t: Date.now() / 1000, m }); S.log = S.log.slice(-200); };
  class GErr extends Error {}

  let last = performance.now();
  setInterval(() => {   // heaters, load cell, and the print clock
    const now = performance.now(), dt = (now - last) / 1000; last = now;
    for (const [k, t, r] of [['nozzle', 'tn', 6], ['bed', 'tb', 1.5]]) { const g = S[t] > 0 ? S[t] : 25, s = r * SPEEDUP * dt; S[k] += Math.max(-s, Math.min(s, g - S[k])); }
    S.load = S.gap <= 0 ? TOUCH_G : 0;
    if (segs && S.pstate === 'printing') {
      S.sim_t += dt * S.speed;
      while (n < total && segs[n * 6 + 5] <= S.sim_t) n++;
      if (n) { const o = (n - 1) * 6; S.x = segs[o + 2]; S.y = segs[o + 3]; S.gap = S.layer = segs[o + 4]; }
      S.progress = total ? n / total : 1;
      if (n >= total) { S.pstate = 'done'; S.progress = 1; S.tn = S.tb = 0; log('--- print done ---'); }
    } else if (S.pstate === 'stopping') { S.pstate = 'stopped'; S.tn = S.tb = 0; }
  }, 50);

  async function bedTo(target, speed) {
    target = Math.max(-0.4, Math.min(ZMAX, target));
    while (Math.abs(S.gap - target) > 0.01) {
      const step = speed * SPEEDUP * 0.02, ng = S.gap + Math.max(-step, Math.min(step, target - S.gap));
      S.kz += ng - S.gap; S.gap = ng; await sleep(20);
    }
  }
  async function headTo(x, y, speed = 100) {
    const cx = S.x, cy = S.y, d = Math.hypot(x - cx, y - cy), steps = Math.max(1, Math.round(d / (speed * SPEEDUP * 0.02)));
    for (let i = 1; i <= steps; i++) { S.x = cx + (x - cx) * i / steps; S.y = cy + (y - cy) * i / steps; await sleep(20); }
  }
  async function probe(speed) { await bedTo(0, speed); if (speed >= 10) S.gap = -0.3; }
  function range(nk) { if (nk > ZMAX + 1e-6 || nk < -10) throw new GErr(`Move out of range: 0.000 0.000 ${nk.toFixed(3)} [0.000]`); }
  async function g28() {
    log('G28: home X/Y'); await headTo(0, 220, 150); await headTo(0, 0, 150); S.homed = 'xy'; S.kz = 214;
    log('SET_KINEMATIC_POSITION Z=214 (assumes the bed is at the bottom)');
    log('LOAD_CELL_TARE; PROBE PROBE_SPEED=20 (bed UP fast until the nozzle is felt)');
    await probe(20); const nk = S.kz + 3; log('G91; G1 Z3 (back off 3 mm)'); range(nk);
    await bedTo(3, 20); log('LOAD_CELL_TARE; PROBE (slow)'); await probe(5); S.gap = 0; S.kz = -2.54;
    await bedTo(5, 10); S.homed = 'xyz'; log(`homed, Z=${S.kz.toFixed(2)}`);
  }
  async function mesh() {
    if (S.homed !== 'xyz') throw new GErr('Must home axis first');
    const pts = [];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
      await headTo(15 + i * 47.5, 15 + j * 47.5, 120); await probe(5); S.gap = 0;
      pts.push(+(-2.4 + 0.1 * ((i - 2) * 0.3 + (j - 2) * 0.2)).toFixed(3)); await bedTo(5, 10); S.mesh = pts.slice();
    }
    log('Mesh Bed Leveling Complete');
  }
  async function runGcode(script) {
    for (const line of script.split('\n')) {
      const c = line.trim(); if (!c) continue; log('>> ' + c);
      const w = c.toUpperCase().split(/\s+/), k = w[0], a = {};
      for (const t of w.slice(1)) if (t.length > 1 && 'XYZSF'.includes(t[0]) && !isNaN(+t.slice(1))) a[t[0]] = +t.slice(1);
      if (k === 'M104') S.tn = a.S || 0;
      else if (k === 'M140') S.tb = a.S || 0;
      else if (k === 'G28') await g28();
      else if (k === 'BED_MESH_CALIBRATE') await mesh();
      else if (k === 'G91') S.rel = true;
      else if (k === 'G90') S.rel = false;
      else if ((k === 'G1' || k === 'G0') && 'Z' in a) { const dz = S.rel ? a.Z : a.Z - S.kz; range(S.kz + dz); await bedTo(S.gap + dz, (a.F || 600) / 60); }
      else if (k === 'M112') throw new GErr('Emergency stop');
      else log(`(fake printer ignores ${k})`);
    }
  }
  async function files() { if (!list) list = await (await realFetch('prints/list.json')).json(); return list; }
  async function startPrint(path) {
    const f = (await files()).find(e => e.path === path); if (!f) return;
    S.pstate = 'stopped';
    segs = new Float32Array(await (await realFetch(f.path)).arrayBuffer()); total = segs.length / 6; n = 0;
    Object.assign(S, { layer: 0, file: f.name, pstate: 'printing', progress: 0, sim_t: 0, est: f.est, print_id: S.print_id + 1, tn: f.tn, tb: f.tb });
    log('--- fake print: ' + f.name + ' ---');
  }

  const realFetch = window.fetch.bind(window);
  const J = (o, code = 200) => new Response(JSON.stringify(o), { status: code, headers: { 'Content-Type': 'application/json' } });
  window.fetch = async (url, opt) => {
    const u = new URL(url, location.href), q = u.searchParams, p = u.pathname.replace(/^.*\/(sim|printer|server)\//, '/$1/');
    if (p === '/sim/state') { const d = { ...S }; d.segs = n; d.est = S.est; return J(d); }
    if (p === '/sim/path') { const i = +(q.get('from') || 0), out = []; for (let k = i; k < Math.min(n, i + 30000); k++) { const o = k * 6; out.push([segs[o], segs[o + 1], segs[o + 2], segs[o + 3], segs[o + 4], segs[o + 5]]); } return J({ from: i, segs: out, print_id: S.print_id }); }
    if (p === '/sim/files') return J(await files());
    if (p === '/sim/ctl') {
      const d = q.get('do'); if (q.has('speed')) S.speed = Math.max(1, Math.min(5000, +q.get('speed')));
      if (d === 'pause' && S.pstate === 'printing') S.pstate = 'paused';
      if (d === 'resume' && S.pstate === 'paused') S.pstate = 'printing';
      if (d === 'stop' && (S.pstate === 'printing' || S.pstate === 'paused')) S.pstate = 'stopping';
      return J({ result: 'ok' });
    }
    if (p === '/sim/reset') { Object.assign(S, { gap: +(q.get('gap') || 214), x: 110, y: 110, kz: 0, homed: '', tn: 0, tb: 0, nozzle: 25, bed: 25, load: 0, error: null, mesh: [], rel: false, log: [] }); log(`--- reset: bed ${S.gap.toFixed(0)} mm below the nozzle ---`); return J({ result: 'ok' }); }
    if (p === '/sim/print') { startPrint(q.get('file')); return J({ result: 'ok' }); }
    if (p === '/sim/mirror') return J({ result: 'ok' });
    if (p === '/printer/gcode/script') {
      S.busy = true;
      try { await runGcode(q.get('script') || ''); return J({ result: 'ok' }); }
      catch (e) { log('!! ERROR: ' + e.message); S.error = e.message; return J({ error: { code: 400, message: e.message } }, 400); }
      finally { S.busy = false; }
    }
    return realFetch(url, opt);
  };
  log('fake printer up (runs in your browser), bed 214 mm below the nozzle');
})();

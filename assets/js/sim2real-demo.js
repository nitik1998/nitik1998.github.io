/*
 * Sim2Real demo: a small standalone simulation for this website.
 * A car-like vehicle plans with Hybrid A*, then drives the plan on a "real" plant whose
 * steering lags, is biased and slips. Click the floor to set a goal.
 */
(function () {
  "use strict";

  const WORLD = { w: 24, h: 13.5 };
  // Obstacles: [x, y, width, height] in metres
  const BLOCKS = [
    [3.6, 2.6, 4.2, 1.5],
    [3.6, 6.0, 4.2, 1.5],
    [3.6, 9.4, 4.2, 1.5],
    [11.0, 2.6, 4.2, 1.5],
    [11.0, 6.0, 4.2, 1.5],
    [11.0, 9.4, 4.2, 1.5],
    [18.4, 2.6, 2.4, 3.2],
    [18.4, 7.7, 2.4, 3.2],
  ];
  const CAR = { base: 1.05, front: 1.35, back: 0.55, half: 0.42, maxSteer: 1.05 };
  const DISC = { r: 0.55, at: [-0.15, 0.4, 0.95] };
  const TOUR = [
    [21.9, 11.6],
    [9.4, 5.0],
    [22.1, 1.5],
    [2.0, 12.0],
    [16.8, 6.7],
    [1.9, 1.6],
  ];

  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

  function blockDistance(x, y) {
    let d = Math.min(x, y, WORLD.w - x, WORLD.h - y);
    for (const [bx, by, bw, bh] of BLOCKS) {
      const dx = Math.max(bx - x, 0, x - bx - bw);
      const dy = Math.max(by - y, 0, y - by - bh);
      d = Math.min(d, Math.hypot(dx, dy));
    }
    return d;
  }

  function isFree(x, y, th, margin) {
    const c = Math.cos(th);
    const s = Math.sin(th);
    return DISC.at.every((o) => blockDistance(x + o * c, y + o * s) > DISC.r + margin);
  }

  class Heap {
    constructor() {
      this.a = [];
    }
    get size() {
      return this.a.length;
    }
    push(f, v) {
      const a = this.a;
      let i = a.length;
      a.push([f, v]);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (a[p][0] <= a[i][0]) break;
        [a[p], a[i]] = [a[i], a[p]];
        i = p;
      }
    }
    pop() {
      const a = this.a;
      const top = a[0];
      const last = a.pop();
      if (a.length) {
        a[0] = last;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1;
          let m = i;
          if (l < a.length && a[l][0] < a[m][0]) m = l;
          if (l + 1 < a.length && a[l + 1][0] < a[m][0]) m = l + 1;
          if (m === i) break;
          [a[m], a[i]] = [a[i], a[m]];
          i = m;
        }
      }
      return top[1];
    }
  }

  const CELL = 0.4;
  const NX = Math.ceil(WORLD.w / CELL);
  const NY = Math.ceil(WORLD.h / CELL);
  const NT = 24;

  // Distance to the goal around obstacles, used as the search heuristic
  function costToGo(gx, gy) {
    const dist = new Float64Array(NX * NY).fill(Infinity);
    const heap = new Heap();
    const start = Math.floor(gy / CELL) * NX + Math.floor(gx / CELL);
    dist[start] = 0;
    heap.push(0, start);
    while (heap.size) {
      const k = heap.pop();
      const i = k % NX;
      const j = (k - i) / NX;
      for (let di = -1; di <= 1; di++) {
        for (let dj = -1; dj <= 1; dj++) {
          const ni = i + di;
          const nj = j + dj;
          if ((!di && !dj) || ni < 0 || nj < 0 || ni >= NX || nj >= NY) continue;
          if (blockDistance((ni + 0.5) * CELL, (nj + 0.5) * CELL) < DISC.r) continue;
          const d = dist[k] + CELL * Math.hypot(di, dj);
          const n = nj * NX + ni;
          if (d < dist[n] - 1e-9) {
            dist[n] = d;
            heap.push(d, n);
          }
        }
      }
    }
    return dist;
  }

  // Hybrid A*: returns [{x, y, th, k, dir}] every few centimetres, or null
  function plan(start, goal) {
    const togo = costToGo(goal.x, goal.y);
    const h = (n) => togo[Math.floor(n.y / CELL) * NX + Math.floor(n.x / CELL)];
    const key = (n) => {
      const t = Math.round((wrap(n.th) + Math.PI) / ((2 * Math.PI) / NT)) % NT;
      return (Math.floor(n.y / CELL) * NX + Math.floor(n.x / CELL)) * NT + t;
    };
    const STEP = 0.66;
    const SUB = 6;
    const heap = new Heap();
    const best = new Map();
    const root = { x: start.x, y: start.y, th: start.th, g: 0, k: 0, dir: 0, parent: null, pts: [] };
    best.set(key(root), 0);
    heap.push(h(root), root);
    let expanded = 0;
    while (heap.size && expanded < 40000) {
      const n = heap.pop();
      if (n.g > best.get(key(n)) + 1e-9) continue;
      expanded++;
      if (Math.hypot(n.x - goal.x, n.y - goal.y) < 0.45) {
        const out = [];
        for (let q = n; q.parent; q = q.parent) out.unshift(...q.pts);
        return out;
      }
      for (const dir of [1, -1]) {
        for (const u of [-1, -0.45, 0, 0.45, 1]) {
          const k = Math.tan(u * CAR.maxSteer * 0.8) / CAR.base;
          let { x, y, th } = n;
          const pts = [];
          let ok = true;
          for (let i = 0; i < SUB && ok; i++) {
            const ds = (dir * STEP) / SUB;
            x += ds * Math.cos(th + (ds * k) / 2);
            y += ds * Math.sin(th + (ds * k) / 2);
            th = wrap(th + ds * k);
            ok = isFree(x, y, th, 0.12);
            pts.push({ x, y, th, k, dir });
          }
          if (!ok) continue;
          const turn = 0.25 * Math.abs(u) + 0.2 * Math.abs(k - n.k) * CAR.base * 0.3;
          const g = n.g + STEP * (dir > 0 ? 1 : 1.8) + turn * STEP + (n.dir && n.dir !== dir ? 2.5 : 0);
          const m = { x, y, th, g, k, dir, parent: n, pts };
          const id = key(m);
          if (best.has(id) && best.get(id) <= g) continue;
          const rest = h(m);
          if (!isFinite(rest)) continue;
          best.set(id, g);
          heap.push(g + rest, m);
        }
      }
    }
    return null;
  }

  // The "real" vehicle: tracks the plan while gap (0 to 1) adds steering lag, bias and slip
  class Vehicle {
    constructor(x, y, th) {
      Object.assign(this, { x, y, th, v: 0, steer: 0, path: null, i: 0, err: 0, trail: [] });
    }
    follow(path) {
      Object.assign(this, { path, i: 0, v: 0, trail: [] });
    }
    get done() {
      return !this.path;
    }
    step(dt, gap) {
      if (!this.path) return;
      const p = this.path;
      let end = this.i;
      while (end + 1 < p.length && p[end + 1].dir === p[this.i].dir) end++;
      let near = this.i;
      let nd = Infinity;
      for (let j = this.i; j <= Math.min(end, this.i + 14); j++) {
        const d = Math.hypot(p[j].x - this.x, p[j].y - this.y);
        if (d < nd) {
          nd = d;
          near = j;
        }
      }
      this.i = near;
      const r = p[near];
      const last = p[end];
      const past = ((this.x - last.x) * Math.cos(last.th) + (this.y - last.y) * Math.sin(last.th)) * last.dir;
      if (near >= end - 1 && past > -0.03) {
        this.v = 0;
        if (end + 1 >= p.length) this.path = null;
        else this.i = end + 1;
        return;
      }
      const lateral = -(this.x - r.x) * Math.sin(r.th) + (this.y - r.y) * Math.cos(r.th);
      const heading = wrap(this.th - r.th);
      this.err = Math.abs(lateral);
      const ahead = p[Math.min(end, near + 2)].k;
      const k = ahead - 1.6 * lateral - r.dir * 2.2 * heading;
      const want = Math.max(-CAR.maxSteer, Math.min(CAR.maxSteer, Math.atan(k * CAR.base)));
      const lag = 0.03 + 0.17 * gap;
      this.steer += ((want - this.steer) * dt) / (lag + dt);
      const left = Math.hypot(last.x - this.x, last.y - this.y);
      const target = r.dir * Math.min(1.7, 0.35 + 1.1 * left);
      this.v += Math.max(-3 * dt, Math.min(3 * dt, target - this.v));
      const real = this.steer * (1 - 0.06 * gap) + 0.045 * gap;
      const v = this.v * (1 - 0.05 * gap);
      this.x += v * Math.cos(this.th) * dt;
      this.y += v * Math.sin(this.th) * dt;
      this.th = wrap(this.th + ((v * Math.tan(real)) / CAR.base) * dt);
      const t = this.trail[this.trail.length - 1];
      if (!t || Math.hypot(t[0] - this.x, t[1] - this.y) > 0.08) this.trail.push([this.x, this.y]);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { plan, Vehicle, isFree, blockDistance, WORLD, TOUR };
    return;
  }

  function mount(root) {
    const canvas = root.querySelector("canvas");
    const status = root.querySelector("[data-status]");
    const slider = root.querySelector("input[type=range]");
    const ctx = canvas.getContext("2d");
    const car = new Vehicle(1.9, 1.6, 0);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let goal = null;
    let route = null;
    let tour = 0;
    let wait = 0.4;
    let visible = true;
    let worst = 0;
    let started = !still;
    let before = 0;
    let noteUntil = 0;

    function setGoal(x, y) {
      const path = blockDistance(x, y) > DISC.r + 0.1 ? plan(car, { x, y }) : null;
      if (!path || !path.length) {
        status.textContent = "No room there. Try open floor.";
        noteUntil = performance.now() + 2000;
        return false;
      }
      goal = { x, y };
      route = path;
      worst = 0;
      car.follow(path);
      return true;
    }

    canvas.addEventListener("click", (e) => {
      const b = canvas.getBoundingClientRect();
      started = true;
      wait = 6;
      setGoal(((e.clientX - b.left) / b.width) * WORLD.w, ((e.clientY - b.top) / b.height) * WORLD.h);
    });

    function line(points, color, width, dash) {
      if (points.length < 2) return;
      ctx.beginPath();
      ctx.setLineDash(dash || []);
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function draw() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * ratio);
      const hgt = Math.round((w * WORLD.h) / WORLD.w);
      if (canvas.width !== w || canvas.height !== hgt) {
        canvas.width = w;
        canvas.height = hgt;
      }
      const s = w / WORLD.w;
      ctx.setTransform(s, 0, 0, s, 0, 0);
      ctx.fillStyle = "#0b0e14";
      ctx.fillRect(0, 0, WORLD.w, WORLD.h);
      ctx.strokeStyle = "rgba(130,160,200,0.09)";
      ctx.lineWidth = 0.03;
      ctx.beginPath();
      for (let x = 1; x < WORLD.w; x++) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, WORLD.h);
      }
      for (let y = 1; y < WORLD.h; y++) {
        ctx.moveTo(0, y);
        ctx.lineTo(WORLD.w, y);
      }
      ctx.stroke();
      for (const [x, y, bw, bh] of BLOCKS) {
        ctx.fillStyle = "#1d2636";
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeStyle = "#3a4a66";
        ctx.lineWidth = 0.06;
        ctx.strokeRect(x, y, bw, bh);
      }
      if (route) line(route.map((q) => [q.x, q.y]), "#5b9bf0", 0.1, [0.3, 0.22]);
      line(car.trail, "#3ddc97", 0.13);
      if (goal) {
        ctx.beginPath();
        ctx.arc(goal.x, goal.y, 0.42, 0, 7);
        ctx.strokeStyle = "#f2b84b";
        ctx.lineWidth = 0.1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(goal.x, goal.y, 0.12, 0, 7);
        ctx.fillStyle = "#f2b84b";
        ctx.fill();
      }
      ctx.save();
      ctx.translate(car.x, car.y);
      ctx.rotate(car.th);
      ctx.fillStyle = "#e8edf5";
      ctx.fillRect(-CAR.back, -CAR.half, CAR.front + CAR.back - 0.65, CAR.half * 2);
      ctx.fillStyle = "#f2b84b";
      ctx.fillRect(CAR.front - 0.65, -0.3, 0.75, 0.16);
      ctx.fillRect(CAR.front - 0.65, 0.14, 0.75, 0.16);
      ctx.fillStyle = "#0b0e14";
      ctx.fillRect(0.2, -0.26, 0.28, 0.52);
      ctx.restore();
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - before) / 1000 || 0);
      before = now;
      if (visible && started) {
        const gap = slider ? slider.value / 100 : 0.5;
        if (car.done) {
          wait -= dt;
          if (wait <= 0) {
            setGoal(...TOUR[tour++ % TOUR.length]);
            wait = 1.2;
          }
        }
        for (let i = 0; i < 4; i++) car.step(dt / 2.5, gap);
        if (!car.done) {
          worst = Math.max(worst, car.err);
          if (now > noteUntil) status.textContent = `Off plan by ${Math.round(car.err * 100)} cm now, ${Math.round(worst * 100)} cm at most`;
        }
        draw();
      }
      window.requestAnimationFrame(frame);
    }

    new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(canvas);
    if (still) status.textContent = "Click the floor to send the robot there.";
    draw();
    window.requestAnimationFrame(frame);
  }

  document.querySelectorAll("[data-sim2real]").forEach(mount);
})();

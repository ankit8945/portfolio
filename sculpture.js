/* Parametric trefoil. Rotate a fixed surface in 3D and use a depth map to shade the mesh. */
(() => {
  const canvas = document.getElementById('knot'),
    ctx = canvas.getContext('2d'),
    toggle = document.querySelector('.motion');
  if (!ctx) {
    toggle.hidden = true;
    document.querySelector('.motion-label').hidden = true;
    return;
  }
  const {
      PI,
      sin,
      cos,
      hypot
    } = Math,
    tau = PI * 2;
  const compact = canvas.parentElement.dataset.compact === 'true';
  const rows = compact ? 128 : 276,
    cols = compact ? 42 : 88,
    n = rows * cols;
  const buf = () => new Float32Array(n),
    x = buf(),
    y = buf(),
    z = buf(),
    nx = buf(),
    ny = buf(),
    nz = buf(),
    X = buf(),
    Y = buf(),
    Z = buf(),
    light = buf();
  const norm = (a, b, c) => {
    const l = hypot(a, b, c);
    return [a / l, b / l, c / l];
  };
  const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
  const curve = t => [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.16 * sin(3 * t)];
  for (let r = 0; r < rows; r++) {
    const t = tau * r / rows,
      center = curve(t),
      T = norm(cos(t) + 4 * cos(2 * t), -sin(t) + 4 * sin(2 * t), -3.48 * cos(3 * t));
    const A = norm(T[1], -T[0], 0),
      B = cross(T, A);
    for (let j = 0; j < cols; j++) {
      const i = r * cols + j,
        a = tau * j / cols + t * 2,
        cosine = cos(a),
        sine = sin(a);
      nx[i] = A[0] * cosine + B[0] * sine;
      ny[i] = A[1] * cosine + B[1] * sine;
      nz[i] = A[2] * cosine + B[2] * sine;
      x[i] = center[0] + .735 * nx[i];
      y[i] = center[1] + .735 * ny[i];
      z[i] = center[2] + .735 * nz[i];
    }
  }
  let seed = 108;
  const random = () => {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
  const dust = Array.from({
    length: compact ? 260 : 620
  }, () => [random() - .5, random() - .5, random(), random()]);
  const size = 150,
    depth = new Float32Array(size * size),
    offset = new Int32Array(n);
  const bins = Array.from({
    length: 25
  }, () => []);
  let angle = .35,
    tilt = -.25,
    turn = .23,
    drag = null,
    visible = true,
    raf = 0,
    scale = 1,
    w,
    h,
    dirty = true;
  let playing = !document.documentElement.classList.contains('paused-effects');

  function paint() {
    const lightTheme = document.documentElement.dataset.theme === 'light';
    ctx.clearRect(0, 0, w, h);
    const cx = w * .5,
      cy = h * .5;
    ctx.fillStyle = lightTheme ? '#4c58a1' : '#bcff62';
    for (const [dx, dy, k, s] of dust) {
      const fade = Math.max(0, 1 - 3.1 * (dx * dx + dy * dy));
      ctx.globalAlpha = fade * (.2 + k * .86);
      const d = (.55 + s * 1.45) * scale;
      ctx.fillRect(cx + dx * w + cos(angle + k * 40) * 7, cy + dy * h + sin(angle + s * 40) * 8, d, d);
    }
    ctx.globalAlpha = 1;
    const a = cos(tilt),
      b = sin(tilt),
      c = cos(turn),
      d = sin(turn),
      e = cos(angle),
      f = sin(angle);
    const m00 = e * c - f * b * d,
      m01 = -f * a,
      m02 = e * d + f * b * c,
      m10 = f * c + e * b * d,
      m11 = e * a,
      m12 = f * d - e * b * c,
      m20 = -a * d,
      m21 = b,
      m22 = a * c;
    depth.fill(-10);
    let minx = 10,
      maxx = -10,
      miny = 10,
      maxy = -10;
    for (let i = 0; i < n; i++) {
      const u = m00 * x[i] + m01 * y[i] + m02 * z[i],
        v = m10 * x[i] + m11 * y[i] + m12 * z[i],
        q = m20 * x[i] + m21 * y[i] + m22 * z[i];
      X[i] = u;
      Y[i] = v;
      Z[i] = q;
      if (u < minx) minx = u;
      if (u > maxx) maxx = u;
      if (v < miny) miny = v;
      if (v > maxy) maxy = v;
      const j = offset[i] = (u * 17 + 75 | 0) + (v * 17 + 75 | 0) * size;
      if (q > depth[j]) depth[j] = q;
      const vx = m00 * nx[i] + m01 * ny[i] + m02 * nz[i],
        vy = m10 * nx[i] + m11 * ny[i] + m12 * nz[i],
        vz = m20 * nx[i] + m21 * ny[i] + m22 * nz[i];
      light[i] = vz > -.04 ? .36 + .18 * q + .41 * Math.max(0, -.68 * vy - .35 * vx + vz * .57) + .34 * (1 - vz) ** 3 : .08;
    }
    // Keep the entire rotation clear of the instruction and pause button.
    const mx = (maxx + minx) * .5,
      my = (maxy + miny) * .5;
    let radiusSquared = 0;
    for (let i = 0; i < n; i++) radiusSquared = Math.max(radiusSquared, (X[i] - mx) ** 2 + (Y[i] - my) ** 2);
    const unit = Math.min(w / 8.4, h / 8.82, h * (compact ? .37 : .38) / Math.sqrt(radiusSquared));
    const ox = cx - unit * mx,
      oy = cy - unit * my;
    for (const bin of bins) bin.length = 0;
    for (let i = 0; i < n; i++) {
      const j = offset[i],
        gap = Math.max(depth[j], depth[j - 1], depth[j + 1], depth[j - size], depth[j + size]) - Z[i];
      let l = light[i];
      if (gap > .48) l *= .045;else if (gap > .31) l *= .38;
      X[i] = ox + X[i] * unit;
      Y[i] = oy + Y[i] * unit;
      bins[Math.max(0, Math.min(24, Math.round(l * 20)))].push(i);
    }
    const base = unit / (compact ? 49 : 60);
    for (let k = 1; k <= 24; k++) {
      const power = k / 24;
      ctx.strokeStyle = lightTheme ? k > 17 ? '#1a2466' : k > 10 ? '#313d93' : '#5663b3' : k > 18 ? '#beff62' : '#8fef2c';
      ctx.globalAlpha = lightTheme ? .16 + .83 * power : .05 + .66 * power;
      ctx.lineWidth = base * (.46 + .33 * power);
      ctx.beginPath();
      for (const i of bins[k]) {
        const j = i % cols === cols - 1 ? i - cols + 1 : i + 1,
          r = i + cols < n ? i + cols : i + cols - n;
        if (i % cols % 2 === 0) {
          ctx.moveTo(X[i], Y[i]);
          ctx.lineTo(X[r], Y[r]);
        }
        if ((i / cols | 0) % 2 === 0) {
          ctx.moveTo(X[i], Y[i]);
          ctx.lineTo(X[j], Y[j]);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = .16 + .84 * power;
      ctx.fillStyle = lightTheme ? k > 15 ? '#192064' : '#3543a1' : k >= 20 ? '#d6ff95' : '#aaff3d';
      const radius = base * (.5 + 1.05 * power);
      for (const i of bins[k]) ctx.fillRect(X[i] - radius * .5, Y[i] - radius * .5, radius, radius);
    }
    ctx.globalAlpha = 1;
  }
  // Rotate the cached canvas between redraws to avoid a per-frame JavaScript loop.
  const visual = canvas.parentElement,
    stage = document.querySelector('.mesh-stage');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const modal = document.querySelector('dialog');
  const period = compact ? 42000 : 72000;
  const rotation = canvas.animate([{
    transform: 'rotate(0turn)'
  }, {
    transform: 'rotate(1turn)'
  }], {
    duration: period,
    iterations: Infinity,
    easing: 'linear'
  });
  rotation.pause();

  function redraw() {
    dirty = true;
    if (!visible || document.hidden || modal.open || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (!dirty || !visible || document.hidden || modal.open) return;
      dirty = false;
      const ratio = Math.min(compact ? 1.5 : 1.75, Math.max(1.25, devicePixelRatio || 1));
      const width = Math.round(canvas.clientWidth * ratio),
        height = Math.round(canvas.clientHeight * ratio);
      if (width !== w || height !== h) {
        w = canvas.width = width;
        h = canvas.height = height;
        scale = ratio;
      }
      paint();
      stage.classList.add('rendered');
    });
  }

  function sync() {
    const on = playing && !modal.open && !document.hidden;
    document.documentElement.classList.toggle('paused-effects', !on);
    if (on && visible && !drag) rotation.play();else rotation.pause();
    if (dirty) redraw();
  }

  function controls() {
    toggle.innerHTML = icon(playing ? 'pause' : 'play');
    toggle.title = playing ? 'Pause rotation' : 'Start rotation';
    toggle.setAttribute('aria-label', toggle.title);
    sync();
  }
  toggle.onclick = () => {
    playing = !playing;
    controls();
  };
  motionPreference.addEventListener('change', e => {
    playing = !e.matches;
    controls();
  });
  stage.onpointerdown = ev => {
    if (!ev.isPrimary || ev.button !== 0) return;
    stage.setPointerCapture(ev.pointerId);
    const phi = (rotation.currentTime || 0) * tau / period;
    drag = [ev.clientX, ev.clientY, cos(phi), sin(phi)];
    sync();
  };
  stage.onpointermove = ev => {
    if (!drag || !ev.isPrimary) return;
    const dx = ev.clientX - drag[0],
      dy = ev.clientY - drag[1];
    turn += (dx * drag[2] + dy * drag[3]) * .009;
    tilt -= (dy * drag[2] - dx * drag[3]) * .009;
    drag[0] = ev.clientX;
    drag[1] = ev.clientY;
    redraw();
  };
  stage.onlostpointercapture = () => {
    drag = null;
    sync();
  };
  stage.onkeydown = ev => {
    if (ev.key === ' ') {
      ev.preventDefault();
      toggle.click();
      return;
    }
    if (!ev.key.startsWith('Arrow')) return;
    ev.preventDefault();
    if (ev.key === 'ArrowLeft') turn -= .18;
    if (ev.key === 'ArrowRight') turn += .18;
    if (ev.key === 'ArrowUp') tilt += .18;
    if (ev.key === 'ArrowDown') tilt -= .18;
    redraw();
  };
  let initialSize = true;
  new ResizeObserver(() => {
    if (!initialSize) redraw();
    initialSize = false;
  }).observe(visual);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(visual);
  new MutationObserver(sync).observe(modal, {
    attributes: true,
    attributeFilter: ['open']
  });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('palette', redraw);
  controls();
})();

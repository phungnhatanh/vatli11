/* Các thí nghiệm mô phỏng (canvas) – phong cách tương tác như PhET */
const PAL = () => {
  const d = document.documentElement.dataset.theme === 'dark';
  return { ink: d ? '#e8ecf8' : '#1c2333', mute: d ? '#9aa6c4' : '#6b7794', grid: d ? '#2a3555' : '#d5deee', blue: '#3b82f6', red: '#ef4444', green: '#16a34a', amber: '#f59e0b', purple: '#8b5cf6', teal: '#0ea5a4', dark: d };
};
const sci = (x, dp = 2) => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / Math.pow(10, e); return (e > -3 && e < 4) ? (+x.toPrecision(3)).toString().replace('.', ',') : m.toFixed(dp).replace('.', ',') + '·10<sup>' + e + '</sup>'; };
const nf = (x, dp = 2) => (+x).toFixed(dp).replace('.', ',');

function mkSim(el, cfg) {
  el.innerHTML = `<div class="sim"><canvas></canvas><div class="sim-btns"></div><div class="sim-panel"></div><div class="sim-info"></div></div>`;
  const cv = $('canvas', el), g = cv.getContext('2d'), panel = $('.sim-panel', el), info = $('.sim-info', el), btns = $('.sim-btns', el);
  const S = { t: 0, p: {}, w: 700, h: cfg.h || 300, playing: cfg.static ? false : true, speed: 1, aux: {} };
  function size() {
    const w = Math.max(300, el.clientWidth || 700), dpr = window.devicePixelRatio || 1;
    S.w = w; cv.width = w * dpr; cv.height = S.h * dpr; cv.style.height = S.h + 'px'; g.setTransform(dpr, 0, 0, dpr, 0, 0); S.dirty = true;
  }
  size(); window.addEventListener('resize', size);
  cfg.params.forEach(p => {
    S.p[p.k] = p.v; const c = document.createElement('div'); c.className = 'ctl';
    if (p.opts) {
      c.innerHTML = `<label>${LB(p.l)}</label><select>${p.opts.map(o => `<option value="${o[0]}" ${o[0] == p.v ? 'selected' : ''}>${LB(o[1])}</option>`).join('')}</select>`;
      $('select', c).onchange = e => { S.p[p.k] = isNaN(+e.target.value) ? e.target.value : +e.target.value; cfg.onChange && cfg.onChange(S); upd(); };
    } else {
      c.innerHTML = `<label>${LB(p.l)}<span>${nf(p.v, p.d || 0)} ${p.u || ''}</span></label><input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.v}">`;
      $('input', c).oninput = e => { S.p[p.k] = +e.target.value; $('span', c).textContent = nf(+e.target.value, p.d || 0) + ' ' + (p.u || ''); cfg.onChange && cfg.onChange(S); upd(); };
    }
    panel.appendChild(c);
  });
  if (!cfg.static) {
    btns.innerHTML = `<button class="btn sm" data-a="play">${LB('⏸ Tạm dừng')}</button><button class="btn sm ghost" data-a="reset">${LB('↺ Làm lại')}</button><button class="btn sm ghost" data-a="slow">${LB('🐢 Chậm ×0,5')}</button>`;
    btns.onclick = e => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === 'play') { S.playing = !S.playing; e.target.textContent = LB(S.playing ? '⏸ Tạm dừng' : '▶ Tiếp tục'); }
      if (a === 'reset') { S.t = 0; cfg.onReset && cfg.onReset(S); }
      if (a === 'slow') { S.speed = S.speed === 1 ? 0.5 : 1; e.target.textContent = LB(S.speed === 1 ? '🐢 Chậm ×0,5' : '🐇 Bình thường'); }
    };
  } else btns.remove();
  if (cfg.onClick) cv.onclick = e => { const r = cv.getBoundingClientRect(); cfg.onClick(S, e.clientX - r.left, e.clientY - r.top); upd(); };
  if (cfg.onClick) cv.style.cursor = 'crosshair';
  const skey = window.__simKey;
  function upd() { g.clearRect(0, 0, S.w, S.h); cfg.draw(g, S, PAL()); info.innerHTML = cfg.info(S) + (isBi() && INFO_EN[skey] ? `<div class="en2">${INFO_EN[skey](S)}</div>` : ''); }
  let last = performance.now(), alive = true;
  function loop(now) {
    if (!cv.isConnected) { window.removeEventListener('resize', size); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (S.playing) S.t += dt * S.speed;
    if (el.clientWidth && Math.abs(el.clientWidth - S.w) > 2) size();
    if (S.playing || S.dirty) { upd(); S.dirty = false; }
    requestAnimationFrame(loop);
  }
  upd(); requestAnimationFrame(loop);
  window.__S = S;
  return S;
}

/* tiện ích vẽ */
function arrow(g, x1, y1, x2, y2, col, lw = 2, hs = 8) {
  const a = Math.atan2(y2 - y1, x2 - x1); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hs * Math.cos(a - .4), y2 - hs * Math.sin(a - .4)); g.lineTo(x2 - hs * Math.cos(a + .4), y2 - hs * Math.sin(a + .4)); g.closePath(); g.fill();
}
function txt(g, s, x, y, col, size = 13, al = 'left', w = '600') { g.fillStyle = col; g.font = `${w} ${size}px 'Be Vietnam Pro','Segoe UI',sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function dot(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function line(g, x1, y1, x2, y2, col, lw = 1, dash) { g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
function zigzag(g, x1, y, x2, col, n = 10, amp = 11) {
  g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x1, y); const L = x2 - x1;
  for (let i = 1; i <= n; i++) g.lineTo(x1 + L * (i - .5) / n, y + (i % 2 ? -amp : amp)); g.lineTo(x2, y); g.stroke();
}
function graphAxes(g, x0, y0, w, h, c, xl, yl) { line(g, x0, y0 + h / 2, x0 + w, y0 + h / 2, c.mute, 1.5); line(g, x0, y0, x0, y0 + h, c.mute, 1.5); txt(g, xl, x0 + w, y0 + h / 2 + 14, c.mute, 12, 'right'); txt(g, yl, x0 + 6, y0 + 4, c.mute, 12, 'left'); }

const SIMS = {};

/* 1. Hình chiếu chuyển động tròn đều ↔ DĐĐH */
SIMS.circle = { title: 'Dao động điều hòa – hình chiếu chuyển động tròn', icon: '🎡', desc: 'Vectơ quay và đồ thị li độ theo thời gian', phet: ['masses-and-springs', 'Masses & Springs'],
  build(el) { mkSim(el, { h: 310, params: [{ k: 'A', l: 'Biên độ A', min: 2, max: 10, step: .5, v: 8, u: 'cm', d: 1 }, { k: 'T', l: 'Chu kì T', min: .5, max: 4, step: .1, v: 2, u: 's', d: 1 }, { k: 'ph', l: 'Pha ban đầu φ', min: 0, max: 360, step: 15, v: 0, u: '°' }],
    draw(g, S, c) { const { A, T, ph } = S.p, w = 2 * Math.PI / T, s = 11, cx = 120, cy = 160, th = w * S.t + ph * Math.PI / 180;
      g.strokeStyle = c.grid; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, A * s, 0, 7); g.stroke(); line(g, cx - 120, cy, cx + 120, cy, c.grid); line(g, cx, cy - 125, cx, cy + 125, c.grid);
      const px = cx + A * s * Math.sin(th), py = cy - A * s * Math.cos(th); arrow(g, cx, cy, px, py, c.purple, 3); dot(g, px, py, 7, c.red);
      txt(g, 'x (cm)', cx + 6, 20, c.mute, 12); const gx = 290, gw = S.w - gx - 20, W = 6;
      graphAxes(g, gx, 30, gw, 260, c, 't (s)', 'x'); for (let i = 1; i <= 6; i++) { line(g, gx + gw * i / W, 160, gx + gw * i / W, 166, c.mute); txt(g, i, gx + gw * i / W, 178, c.mute, 11, 'center'); }
      g.strokeStyle = c.blue; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i <= 200; i++) { const tt = W * i / 200, x = A * Math.cos(w * tt + ph * Math.PI / 180); const X = gx + gw * i / 200, Y = cy - x * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
      const tm = S.t % W, X = gx + gw * tm / W, x = A * Math.cos(th); line(g, px, py, X, cy - x * s, c.red, 1, [4, 4]); dot(g, X, cy - x * s, 6, c.red); line(g, X, cy, X, cy - x * s, c.red, 1, [2, 3]); },
    info(S) { const { A, T, ph } = S.p, w = 2 * Math.PI / T, th = w * S.t + ph * Math.PI / 180, x = A * Math.cos(th); return `ω = 2π/T = <b>${nf(w, 2)} rad/s</b> · f = <b>${nf(1 / T, 2)} Hz</b> · x = <b>${nf(x, 1)} cm</b> · v = <b>${nf(-w * A * Math.sin(th), 1)} cm/s</b> · a = <b>${nf(-w * w * x, 1)} cm/s²</b> · v<sub>max</sub> = ${nf(w * A, 1)} cm/s`; } }); } };

/* 2. Con lắc lò xo */
SIMS.spring = { title: 'Con lắc lò xo', icon: '🔩', desc: 'Thay đổi m, k, A và xem chu kì', phet: ['masses-and-springs', 'Masses & Springs'],
  build(el) { mkSim(el, { h: 320, params: [{ k: 'm', l: 'Khối lượng m', min: .1, max: 2, step: .1, v: .5, u: 'kg', d: 1 }, { k: 'k', l: 'Độ cứng k', min: 10, max: 200, step: 5, v: 50, u: 'N/m' }, { k: 'A', l: 'Biên độ A', min: 2, max: 10, step: .5, v: 8, u: 'cm', d: 1 }],
    draw(g, S, c) { const { m, k, A } = S.p, w = Math.sqrt(k / m), x = A * Math.cos(w * S.t), sc = 11, gx = 50, gw = S.w - 90, W = 4;
      graphAxes(g, gx, 12, gw, 130, c, 't', 'x'); g.strokeStyle = c.blue; g.lineWidth = 2.2; g.beginPath(); for (let i = 0; i <= 240; i++) { const tt = S.t - W + W * i / 240, xx = A * Math.cos(w * tt); const X = gx + gw * i / 240, Y = 77 - xx * 6; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
      const cy = 240, x0 = S.w / 2, bx = x0 + x * sc * 1.5 / 1.1; line(g, 20, cy + 32, S.w - 20, cy + 32, c.mute, 3); g.fillStyle = c.mute; g.fillRect(20, cy - 40, 12, 72);
      zigzag(g, 32, cy, bx - 28, c.mute, 12); g.fillStyle = c.amber; g.fillRect(bx - 28, cy - 28, 56, 56); txt(g, 'm', bx, cy, '#fff', 15, 'center', '800');
      line(g, x0, cy - 50, x0, cy + 40, c.red, 1, [4, 4]); txt(g, 'VTCB', x0, cy - 58, c.red, 12, 'center'); arrow(g, bx, cy + 52, bx + (x > 0 ? 1 : -1) * Math.min(60, Math.abs(x) * 6), cy + 52, c.green, 3, 7); txt(g, 'F kéo về', bx, cy + 68, c.green, 11, 'center'); },
    info(S) { const { m, k, A } = S.p, w = Math.sqrt(k / m); return `T = 2π√(m/k) = <b>${nf(2 * Math.PI / w, 3)} s</b> · f = <b>${nf(w / 2 / Math.PI, 2)} Hz</b> · ω = ${nf(w, 2)} rad/s · v<sub>max</sub> = <b>${nf(w * A / 100, 2)} m/s</b> · <i>T không phụ thuộc A</i>`; } }); } };

/* 3. Con lắc đơn */
SIMS.pend = { title: 'Con lắc đơn', icon: '🕰', desc: 'Chiều dài, gia tốc g (Trái Đất, Mặt Trăng, sao Hỏa…)', phet: ['pendulum-lab', 'Pendulum Lab'],
  build(el) { mkSim(el, { h: 330, params: [{ k: 'l', l: 'Chiều dài l', min: .2, max: 2, step: .1, v: 1, u: 'm', d: 1 }, { k: 'g', l: 'Nơi đặt con lắc', v: 9.8, opts: [[9.8, 'Trái Đất (g = 9,8)'], [1.62, 'Mặt Trăng (g = 1,62)'], [3.7, 'Sao Hỏa (g = 3,7)'], [24.8, 'Sao Mộc (g = 24,8)']] }, { k: 'a0', l: 'Góc lệch ban đầu', min: 2, max: 20, step: 1, v: 10, u: '°' }],
    draw(g, S, c) { const { l, g: gg, a0 } = S.p, w = Math.sqrt(gg / l), th = a0 * Math.PI / 180 * Math.cos(w * S.t), px = S.w / 2, py = 30, L = l * 125;
      const bx = px + L * Math.sin(th), by = py + L * Math.cos(th); line(g, px - 60, py, px + 60, py, c.mute, 5); line(g, px, py, bx, by, c.ink, 2); line(g, px, py, px, py + L + 20, c.red, 1, [4, 4]);
      g.strokeStyle = c.grid; g.lineWidth = 2; g.beginPath(); g.arc(px, py, L, Math.PI / 2 - a0 * Math.PI / 180, Math.PI / 2 + a0 * Math.PI / 180); g.stroke(); dot(g, bx, by, 16, c.purple); dot(g, bx - 5, by - 5, 4, '#fff6'); txt(g, `l = ${nf(l, 1)} m`, px + 14, py + L / 2, c.mute, 13); txt(g, `θ = ${nf(th * 180 / Math.PI, 1)}°`, px + 40, py + 30, c.red, 13); },
    info(S) { const { l, g: gg } = S.p; return `T = 2π√(l/g) = <b>${nf(2 * Math.PI * Math.sqrt(l / gg), 3)} s</b> · f = <b>${nf(1 / (2 * Math.PI * Math.sqrt(l / gg)), 3)} Hz</b> · <i>không phụ thuộc khối lượng và (góc nhỏ) biên độ</i>`; } }); } };

/* 4. Năng lượng */
SIMS.energy = { title: 'Năng lượng của con lắc lò xo', icon: '🔋', desc: 'Động năng, thế năng, cơ năng theo li độ', phet: ['masses-and-springs', 'Masses & Springs'],
  build(el) { mkSim(el, { h: 360, params: [{ k: 'k', l: 'Độ cứng k', min: 20, max: 200, step: 10, v: 100, u: 'N/m' }, { k: 'A', l: 'Biên độ A', min: 2, max: 10, step: .5, v: 8, u: 'cm', d: 1 }, { k: 'm', l: 'Khối lượng m', min: .1, max: 2, step: .1, v: .5, u: 'kg', d: 1 }],
    draw(g, S, c) { const { k, A, m } = S.p, w = Math.sqrt(k / m), x = A * Math.cos(w * S.t), cy = 70, x0 = S.w / 2 - 60, bx = x0 + x * 9;
      g.fillStyle = c.mute; g.fillRect(20, cy - 36, 12, 72); line(g, 20, cy + 30, S.w - 20, cy + 30, c.mute, 3); zigzag(g, 32, cy, bx - 26, c.mute, 12, 10); g.fillStyle = c.amber; g.fillRect(bx - 26, cy - 26, 52, 52);
      const gx = 60, gy = 130, gw = S.w - 260, gh = 210, W = .5 * k * (A / 100) ** 2, Wmax = W * 1.2; const Y = Wv => gy + gh - 20 - (Wv / Wmax) * (gh - 40), X = xx => gx + gw / 2 + xx * gw / (2.5 * A);
      line(g, gx, gy + 10, gx, gy + gh - 20, c.mute, 1.5); line(g, gx, gy + gh - 20, gx + gw, gy + gh - 20, c.mute, 1.5); txt(g, 'W (J)', gx + 6, gy + 6, c.mute, 12); txt(g, 'x (cm)', gx + gw, gy + gh - 4, c.mute, 12, 'right'); line(g, X(0), gy + gh - 24, X(0), gy + gh - 16, c.mute, 1.5); txt(g, '0', X(0), gy + gh - 6, c.mute, 11, 'center'); txt(g, '−A', X(-A), gy + gh - 6, c.mute, 11, 'center'); txt(g, 'A', X(A), gy + gh - 6, c.mute, 11, 'center');
      const curve = (f, col) => { g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i <= 120; i++) { const xx = -A + 2 * A * i / 120; i ? g.lineTo(X(xx), Y(f(xx))) : g.moveTo(X(xx), Y(f(xx))); } g.stroke(); };
      line(g, X(-A), Y(W), X(A), Y(W), c.mute, 2, [6, 4]); curve(xx => .5 * k * (xx / 100) ** 2, c.blue); curve(xx => W - .5 * k * (xx / 100) ** 2, c.red); dot(g, X(x), Y(.5 * k * (x / 100) ** 2), 6, c.blue); dot(g, X(x), Y(W - .5 * k * (x / 100) ** 2), 6, c.red);
      line(g, X(x), gy + 10, X(x), gy + gh - 20, c.grid, 1, [3, 3]); txt(g, 'W', X(A) + 6, Y(W) - 8, c.mute, 12); txt(g, 'Wt', X(A) + 6, Y(W) + 8, c.blue, 12, 'left', '800'); txt(g, 'Wđ', X(0) + 8, Y(W) + 10, c.red, 12, 'left', '800');
      // thanh năng lượng
      const bx0 = S.w - 150, Wt = .5 * k * (x / 100) ** 2, Wd = W - Wt, hh = 190, scl = hh / Wmax; txt(g, 'Thanh năng lượng', bx0 + 55, 126, c.ink, 12, 'center');
      [[Wd, c.red, 'Wđ'], [Wt, c.blue, 'Wt'], [W, c.purple, 'W']].forEach((a, i) => { const bxx = bx0 + i * 38; g.fillStyle = a[1]; g.fillRect(bxx, 150 + hh - a[0] * scl, 28, a[0] * scl); txt(g, a[2], bxx + 14, 150 + hh + 14, c.ink, 12, 'center'); });
    },
    info(S) { const { k, A, m } = S.p, w = Math.sqrt(k / m), x = A * Math.cos(w * S.t), W = .5 * k * (A / 100) ** 2, Wt = .5 * k * (x / 100) ** 2; return `W = ½kA² = <b>${nf(W, 3)} J</b> · W<sub>t</sub> = <b>${nf(Wt, 3)} J</b> · W<sub>đ</sub> = <b>${nf(W - Wt, 3)} J</b> · x = ${nf(x, 1)} cm · v = ${nf(Math.sqrt(2 * (W - Wt) / m), 2)} m/s`; } }); } };

/* 5. Cộng hưởng */
SIMS.reso = { title: 'Dao động cưỡng bức và cộng hưởng', icon: '📻', desc: 'Kéo tần số ngoại lực đến tần số riêng', phet: ['resonance', 'Resonance'],
  build(el) { mkSim(el, { h: 320, params: [{ k: 'f0', l: 'Tần số riêng f₀', min: 1, max: 5, step: .5, v: 3, u: 'Hz', d: 1 }, { k: 'f', l: 'Tần số ngoại lực f', min: .5, max: 6, step: .1, v: 1.5, u: 'Hz', d: 1 }, { k: 'b', l: 'Lực cản', min: .2, max: 3, step: .1, v: 1, d: 1 }],
    draw(g, S, c) { const { f0, f, b } = S.p, amp = ff => 1 / Math.sqrt((f0 * f0 - ff * ff) ** 2 + (b * ff) ** 2); let mx = 0; for (let ff = .5; ff <= 6; ff += .02) mx = Math.max(mx, amp(ff));
      const gx = 50, gy = 20, gw = S.w * .55, gh = 250, X = ff => gx + (ff - .5) / 5.5 * gw, Y = a => gy + gh - a / mx * (gh - 20);
      line(g, gx, gy + gh, gx + gw, gy + gh, c.mute, 1.5); line(g, gx, gy, gx, gy + gh, c.mute, 1.5); txt(g, 'f (Hz)', gx + gw, gy + gh + 16, c.mute, 12, 'right'); txt(g, 'Biên độ A', gx + 6, gy + 4, c.mute, 12);
      for (let i = 1; i <= 6; i++) txt(g, i, X(i), gy + gh + 14, c.mute, 11, 'center'); line(g, X(f0), gy, X(f0), gy + gh, c.green, 1.5, [5, 4]); txt(g, 'f₀', X(f0), gy - 2, c.green, 13, 'center', '800');
      g.strokeStyle = c.blue; g.lineWidth = 2.6; g.beginPath(); for (let ff = .5; ff <= 6.001; ff += .05) { ff === .5 ? g.moveTo(X(ff), Y(amp(ff))) : g.lineTo(X(ff), Y(amp(ff))); } g.stroke(); dot(g, X(f), Y(amp(f)), 8, c.red);
      const rel = amp(f) / mx, cx = S.w * .55 + 150, top = 20, y = 150 + rel * 70 * Math.sin(2 * Math.PI * f * S.t) * .9; line(g, cx - 50, top, cx + 50, top, c.mute, 5); zigzag(g, cx, top, cx, c.mute, 1);
      g.strokeStyle = c.mute; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx, top); for (let i = 1; i <= 12; i++) g.lineTo(cx + (i % 2 ? -10 : 10), top + (y - 28 - top) * (i - .5) / 12); g.lineTo(cx, y - 28); g.stroke(); g.fillStyle = Math.abs(f - f0) < .15 ? c.red : c.amber; g.fillRect(cx - 28, y - 28, 56, 56); txt(g, 'm', cx, y, '#fff', 15, 'center', '800');
      if (Math.abs(f - f0) < .15) txt(g, 'CỘNG HƯỞNG!', cx, 300, c.red, 16, 'center', '800'); },
    info(S) { const { f0, f, b } = S.p, amp = ff => 1 / Math.sqrt((f0 * f0 - ff * ff) ** 2 + (b * ff) ** 2); let mx = 0; for (let ff = .5; ff <= 6; ff += .02) mx = Math.max(mx, amp(ff)); return `f = <b>${nf(f, 1)} Hz</b> · f₀ = <b>${nf(f0, 1)} Hz</b> · biên độ tương đối = <b>${nf(amp(f) / mx * 100, 0)}%</b> ${Math.abs(f - f0) < .15 ? '→ <b style="color:#dc2626">cộng hưởng</b>' : ''} · <i>lực cản càng nhỏ, đỉnh càng cao và nhọn</i>`; } }); } };

/* 6. Sóng cơ */
SIMS.wave = { title: 'Sóng cơ – sóng ngang và sóng dọc', icon: '🌊', desc: 'Bước sóng, tần số, tốc độ truyền sóng', phet: ['wave-on-a-string', 'Wave on a String'],
  build(el) { mkSim(el, { h: 300, params: [{ k: 'lam', l: 'Bước sóng λ', min: 1, max: 5, step: .5, v: 3, u: 'm', d: 1 }, { k: 'f', l: 'Tần số f', min: .2, max: 1.5, step: .1, v: .5, u: 'Hz', d: 1 }, { k: 'A', l: 'Biên độ A', min: .1, max: .8, step: .1, v: .5, u: 'm', d: 1 }, { k: 'ty', l: 'Loại sóng', v: 'n', opts: [['n', 'Sóng ngang'], ['d', 'Sóng dọc']] }],
    draw(g, S, c) { const { lam, f, A, ty } = S.p, sc = 60, x0 = 30, cy = 130, k = 2 * Math.PI / lam, w = 2 * Math.PI * f, N = Math.floor((S.w - 60) / sc / .25);
      line(g, x0, cy, S.w - 20, cy, c.grid, 1);
      if (ty === 'n') { for (let i = 0; i <= N; i++) { const xi = i * .25, y = A * Math.sin(k * xi - w * S.t); dot(g, x0 + xi * sc, cy - y * sc, i === 20 ? 7 : 4, i === 20 ? c.red : c.blue); }
        g.strokeStyle = c.blue + '88'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= N * 2; i++) { const xi = i * .125, y = A * Math.sin(k * xi - w * S.t); i ? g.lineTo(x0 + xi * sc, cy - y * sc) : g.moveTo(x0 + xi * sc, cy - y * sc); } g.stroke();
        let xc = lam * (.25 + f * S.t) % lam; while (xc < .3) xc += lam; const X1 = x0 + xc * sc, X2 = X1 + lam * sc; if (X2 < S.w - 20) { const yy = cy - A * sc - 22; line(g, X1, yy, X2, yy, c.green, 2); line(g, X1, yy - 5, X1, yy + 5, c.green, 2); line(g, X2, yy - 5, X2, yy + 5, c.green, 2); txt(g, 'λ = ' + nf(lam, 1) + ' m', (X1 + X2) / 2, yy - 12, c.green, 13, 'center', '800'); }
        arrow(g, S.w - 120, 40, S.w - 40, 40, c.ink, 2); txt(g, 'phương truyền', S.w - 80, 24, c.ink, 12, 'center'); }
      else { for (let r = -1; r <= 1; r++) for (let i = 0; i <= N; i++) { const xi = i * .25, d = A * Math.sin(k * xi - w * S.t), hi = i === 20 && r === 0; dot(g, x0 + (xi + d) * sc, cy + r * 36, hi ? 7 : 4.5, hi ? c.red : c.blue); }
        txt(g, 'Các phần tử dao động CÙNG phương truyền: chỗ dày (nén) – chỗ thưa (dãn)', 30, 40, c.ink, 13); arrow(g, S.w - 120, 70, S.w - 40, 70, c.ink, 2); }
      const t1 = 1 / f; g.fillStyle = c.mute; txt(g, `Chấm đỏ dao động quanh vị trí cân bằng (T = ${nf(t1, 2)} s) – nó không chạy theo sóng!`, 30, 250, c.mute, 13); },
    info(S) { const { lam, f } = S.p; return `λ = <b>${nf(lam, 1)} m</b> · f = <b>${nf(f, 1)} Hz</b> · T = <b>${nf(1 / f, 2)} s</b> · v = λf = <b>${nf(lam * f, 2)} m/s</b>`; } }); } };

/* 7. Thang sóng điện từ */
SIMS.em = { title: 'Thang sóng điện từ', icon: '📡', desc: 'Chọn bước sóng, xem tần số và ứng dụng', phet: ['radio-waves', 'Radio Waves & Electromagnetic Fields'],
  build(el) {
    const B = [['Sóng vô tuyến', -3, 4, '#ef4444', 'phát thanh, truyền hình, điện thoại, radar, wifi'], ['Hồng ngoại', -6.12, -3, '#f97316', 'điều khiển từ xa, camera đêm, sưởi ấm'], ['Ánh sáng nhìn thấy', -6.42, -6.12, '#22c55e', 'mắt người nhìn thấy: đỏ → tím (0,38–0,76 µm)'], ['Tử ngoại', -8, -6.42, '#6366f1', 'diệt khuẩn, nhận biết tiền giả, tạo vitamin D'], ['Tia X', -11, -8, '#8b5cf6', 'chụp X-quang y tế, kiểm tra hành lí'], ['Tia gamma', -14, -11, '#a21caf', 'xạ trị ung thư, khử trùng, vật lí hạt nhân']];
    el.innerHTML = `<div class="sim"><div style="padding:16px 18px"><div class="spec">${B.map((b, i) => `<button data-i="${i}" style="background:${b[3]}">${b[0]}</button>`).join('')}</div><div class="ctl"><label>Bước sóng λ (log)<span id="emv"></span></label><input id="emr" type="range" min="-13" max="4" step="0.05" value="-0.5"></div></div><div class="sim-info" id="emi"></div></div>`;
    const r = $('#emr', el), spec = $$('.spec button', el);
    function up() { const e = +r.value, lam = Math.pow(10, e), f = 3e8 / lam; let bi = B.findIndex(b => e >= b[1] && e < b[2]); if (bi < 0) bi = e < -14 ? 5 : 0; $('#emv', el).innerHTML = sci(lam) + ' m'; spec.forEach((s, i) => s.classList.toggle('on', i === bi));
      $('#emi', el).innerHTML = `λ = <b>${sci(lam)} m</b> · f = c/λ = <b>${sci(f)} Hz</b> · Vùng: <b style="color:${B[bi][3]}">${B[bi][0]}</b> · Ứng dụng: ${B[bi][4]}`; }
    r.oninput = up; spec.forEach((s, i) => s.onclick = () => { r.value = ((B[i][1] + B[i][2]) / 2).toFixed(2); up(); }); up(); } };

/* 8. Giao thoa sóng nước */
SIMS.interf = { title: 'Giao thoa sóng nước', icon: '💧', desc: 'Hai nguồn kết hợp cùng pha – cực đại, cực tiểu', phet: ['wave-interference', 'Wave Interference'],
  build(el) { mkSim(el, { h: 330, params: [{ k: 'd', l: 'Khoảng cách hai nguồn', min: 2, max: 10, step: .5, v: 6, u: 'cm', d: 1 }, { k: 'lam', l: 'Bước sóng λ', min: .5, max: 3, step: .1, v: 1.5, u: 'cm', d: 1 }, { k: 'mode', l: 'Chế độ hiển thị', v: 'wave', opts: [['wave', 'Sóng đang lan truyền'], ['fringe', 'Hình giao thoa (biên độ)']] }],
    onClick(S, x, y) { S.aux.probe = [x, y]; },
    draw(g, S, c) { const { d, lam, mode } = S.p, sc = 50, cx = S.w / 2, cy = S.h / 2, cs = 6, k = 2 * Math.PI / lam, w = 2 * Math.PI * .8;
      for (let X = 0; X < S.w; X += cs) for (let Y = 0; Y < S.h; Y += cs) { const px = (X + cs / 2 - cx) / sc, py = (Y + cs / 2 - cy) / sc, d1 = Math.hypot(px + d / 2, py), d2 = Math.hypot(px - d / 2, py); let v;
        if (mode === 'wave') { v = (Math.sin(k * d1 - w * S.t) + Math.sin(k * d2 - w * S.t)) / 2; const a = Math.min(1, Math.abs(v)); g.fillStyle = v > 0 ? `rgba(37,99,235,${a})` : `rgba(239,68,68,${a})`; }
        else { v = Math.abs(Math.cos(k * (d2 - d1) / 2)); g.fillStyle = c.dark ? `rgba(120,200,255,${v})` : `rgba(20,90,200,${v * .9})`; } g.fillRect(X, Y, cs, cs); }
      [[-d / 2, 'S₁'], [d / 2, 'S₂']].forEach(a => { dot(g, cx + a[0] * sc, cy, 8, '#f59e0b'); txt(g, a[1], cx + a[0] * sc, cy - 18, c.ink, 13, 'center', '800'); });
      if (S.aux.probe) { const [x, y] = S.aux.probe, px = (x - cx) / sc, py = (y - cy) / sc, d1 = Math.hypot(px + d / 2, py), d2 = Math.hypot(px - d / 2, py); line(g, cx - d / 2 * sc, cy, x, y, c.ink, 1, [4, 3]); line(g, cx + d / 2 * sc, cy, x, y, c.ink, 1, [4, 3]); g.strokeStyle = '#16a34a'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 8, 0, 7); g.stroke(); S.aux.pr = [d1, d2]; } },
    info(S) { const { d, lam } = S.p, N = d / lam; let mx = 0, mn = 0; for (let k = -30; k <= 30; k++) { if (Math.abs(k) < N) mx++; if (Math.abs(k + .5) < N) mn++; } let s = `Số cực đại trên S₁S₂: <b>${mx}</b> · Số cực tiểu: <b>${mn}</b> · khoảng cách hai cực đại liền kề trên S₁S₂ = λ/2 = <b>${nf(lam / 2, 2)} cm</b>`;
      if (S.aux.pr) { const [d1, d2] = S.aux.pr, q = (d2 - d1) / lam; const kk = Math.round(q), isMax = Math.abs(q - kk) < .08, isMin = Math.abs(Math.abs(q - Math.floor(q)) - .5) < .08; s += `<br>Điểm đã chọn: d₁ = ${nf(d1, 2)} cm, d₂ = ${nf(d2, 2)} cm → (d₂ − d₁)/λ = <b>${nf(q, 2)}</b> ${isMax ? '→ <b style="color:#2563eb">cực đại</b>' : isMin ? '→ <b style="color:#dc2626">cực tiểu</b>' : ''}`; } else s += '<br><i>Nhấn vào một điểm trên hình để kiểm tra hiệu đường đi.</i>'; return s; } }); } };

/* 9. Sóng dừng */
SIMS.standing = { title: 'Sóng dừng trên dây', icon: '🎸', desc: 'Nút, bụng và các họa âm', phet: ['wave-on-a-string', 'Wave on a String'],
  build(el) { mkSim(el, { h: 300, params: [{ k: 'n', l: 'Số bụng sóng', min: 1, max: 6, step: 1, v: 3 }, { k: 'mode', l: 'Kiểu dây', v: 'fixed', opts: [['fixed', 'Hai đầu cố định'], ['free', 'Một đầu cố định – một đầu tự do']] }, { k: 'v', l: 'Tốc độ truyền sóng v', min: 5, max: 40, step: 1, v: 20, u: 'm/s' }],
    draw(g, S, c) { const { n, mode, v } = S.p, l = 1, lam = mode === 'fixed' ? 2 * l / n : 4 * l / (2 * n - 1), k = 2 * Math.PI / lam, x0 = 40, L = S.w - 120, cy = 150, A = 55, ph = Math.cos(2 * Math.PI * .7 * S.t);
      const X = x => x0 + x / l * L; g.fillStyle = c.mute; g.fillRect(x0 - 12, cy - 50, 10, 100); if (mode === 'fixed') g.fillRect(x0 + L + 2, cy - 50, 10, 100); else { g.strokeStyle = c.mute; g.lineWidth = 2; g.beginPath(); g.arc(X(l), cy, 7, 0, 7); g.stroke(); }
      g.strokeStyle = c.grid; g.lineWidth = 1.5; [1, -1].forEach(sg => { g.beginPath(); for (let i = 0; i <= 200; i++) { const x = l * i / 200, y = sg * A * Math.abs(Math.sin(k * x)); i ? g.lineTo(X(x), cy - y) : g.moveTo(X(x), cy - y); } g.stroke(); });
      g.strokeStyle = c.blue; g.lineWidth = 3.2; g.beginPath(); for (let i = 0; i <= 300; i++) { const x = l * i / 300, y = A * Math.sin(k * x) * ph; i ? g.lineTo(X(x), cy - y) : g.moveTo(X(x), cy - y); } g.stroke();
      for (let m = 0; m * Math.PI / k <= l + 1e-6; m++) { const x = m * Math.PI / k; dot(g, X(x), cy, 6, c.red); txt(g, 'N', X(x), cy + 80, c.red, 13, 'center', '800'); }
      for (let m = 0; (m + .5) * Math.PI / k <= l + 1e-6; m++) { const x = (m + .5) * Math.PI / k; txt(g, 'B', X(x), cy - A - 18, c.green, 13, 'center', '800'); }
      txt(g, 'N: nút (đứng yên)   B: bụng (biên độ cực đại)', 40, 20, c.mute, 13); },
    info(S) { const { n, mode, v } = S.p, lam = mode === 'fixed' ? 2 / n : 4 / (2 * n - 1), nut = mode === 'fixed' ? n + 1 : n; return `l = 1 m · ${mode === 'fixed' ? 'l = kλ/2' : 'l = (2k+1)λ/4'} ⇒ λ = <b>${nf(lam, 3)} m</b> · f = v/λ = <b>${nf(v / lam, 1)} Hz</b> · ${n} bụng, ${nut} nút (kể cả đầu dây) · hai nút liền kề cách λ/2 = ${nf(lam / 2, 3)} m`; } }); } };

/* 10. Định luật Coulomb */
SIMS.coulomb = { title: 'Định luật Coulomb', icon: '🧲', desc: 'Lực hút – đẩy giữa hai điện tích', phet: ['coulombs-law', "Coulomb's Law"],
  build(el) { mkSim(el, { h: 260, static: true, params: [{ k: 'q1', l: 'Điện tích q₁', min: -5, max: 5, step: .5, v: 2, u: 'µC', d: 1 }, { k: 'q2', l: 'Điện tích q₂', min: -5, max: 5, step: .5, v: -3, u: 'µC', d: 1 }, { k: 'r', l: 'Khoảng cách r', min: 10, max: 100, step: 5, v: 30, u: 'cm' }],
    draw(g, S, c) { const { q1, q2, r } = S.p, sc = (S.w - 200) / 100, x1 = 100, x2 = x1 + r * sc, cy = 110, F = 9e9 * Math.abs(q1 * q2) * 1e-12 / ((r / 100) ** 2);
      line(g, x1, cy + 50, x2, cy + 50, c.mute, 1.5); line(g, x1, cy + 44, x1, cy + 56, c.mute); line(g, x2, cy + 44, x2, cy + 56, c.mute); txt(g, `r = ${r} cm`, (x1 + x2) / 2, cy + 70, c.mute, 14, 'center');
      [[x1, q1, 'q₁'], [x2, q2, 'q₂']].forEach(a => { const col = a[1] > 0 ? c.red : a[1] < 0 ? c.blue : c.mute; dot(g, a[0], cy, 16 + Math.abs(a[1]) * 2, col); txt(g, a[1] > 0 ? '+' : a[1] < 0 ? '−' : '0', a[0], cy, '#fff', 22, 'center', '800'); txt(g, a[2], a[0], cy - 48, c.ink, 14, 'center', '800'); });
      if (F > 0) { const len = 22 + 28 * Math.log10(1 + F * 100), rep = q1 * q2 > 0; if (rep) { arrow(g, x1, cy - 10 - 0, x1 - len, cy - 10, c.green, 4, 11); arrow(g, x2, cy - 10, x2 + len, cy - 10, c.green, 4, 11); } else { arrow(g, x1, cy - 10, x1 + len, cy - 10, c.green, 4, 11); arrow(g, x2, cy - 10, x2 - len, cy - 10, c.green, 4, 11); } txt(g, 'F', rep ? x1 - len - 12 : x1 + len + 12, cy - 22, c.green, 14, 'center', '800'); txt(g, 'F', rep ? x2 + len + 12 : x2 - len - 12, cy - 22, c.green, 14, 'center', '800'); } },
    info(S) { const { q1, q2, r } = S.p, F = 9e9 * Math.abs(q1 * q2) * 1e-12 / ((r / 100) ** 2); return q1 * q2 === 0 ? 'Một điện tích bằng 0 nên không có lực tương tác.' : `F = k|q₁q₂|/r² = <b>${sci(F)} N</b> · hai điện tích <b>${q1 * q2 > 0 ? 'cùng dấu → đẩy nhau' : 'trái dấu → hút nhau'}</b> · thử tăng r gấp đôi: F giảm 4 lần.`; } }); } };

/* 11. Điện trường – đường sức */
SIMS.efield = { title: 'Điện trường và đường sức', icon: '✨', desc: 'Nhấn vào hình để đo E tại một điểm', phet: ['charges-and-fields', 'Charges and Fields'],
  build(el) { mkSim(el, { h: 360, static: true, params: [{ k: 'q1', l: 'Điện tích q₁', min: -3, max: 3, step: 1, v: 2, u: 'nC' }, { k: 'q2', l: 'Điện tích q₂', min: -3, max: 3, step: 1, v: -2, u: 'nC' }, { k: 's', l: 'Khoảng cách hai điện tích', min: .6, max: 2.4, step: .2, v: 1.6, u: 'm', d: 1 }],
    onClick(S, x, y) { S.aux.pr = [x, y]; },
    draw(g, S, c) { const { q1, q2, s } = S.p, sc = 140, cx = S.w / 2, cy = S.h / 2, ch = [[cx - s / 2 * sc, cy, q1], [cx + s / 2 * sc, cy, q2]];
      const E = (x, y) => { let ex = 0, ey = 0; ch.forEach(a => { const dx = (x - a[0]) / sc, dy = (y - a[1]) / sc, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2); ex += 9 * a[2] * dx / r / r2; ey += 9 * a[2] * dy / r / r2; }); return [ex, ey]; };
      for (let X = 20; X < S.w; X += 38) for (let Y = 20; Y < S.h; Y += 38) { if (ch.some(a => Math.hypot(X - a[0], Y - a[1]) < 24)) continue; const [ex, ey] = E(X, Y), m = Math.hypot(ex, ey); if (m < 1e-9) continue; const al = Math.min(1, .25 + Math.log10(1 + m) / 2.2); g.globalAlpha = al; arrow(g, X - ex / m * 8, Y - ey / m * 8, X + ex / m * 8, Y + ey / m * 8, c.mute, 1.6, 5); g.globalAlpha = 1; }
      g.lineWidth = 1.6; ch.forEach(a => { if (!a[2]) return; const sg = a[2] > 0 ? 1 : -1; for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * Math.PI; let x = a[0] + 18 * Math.cos(an), y = a[1] + 18 * Math.sin(an); g.strokeStyle = c.amber; g.beginPath(); g.moveTo(x, y); for (let n = 0; n < 700; n++) { const [ex, ey] = E(x, y), m = Math.hypot(ex, ey); if (!m) break; x += sg * ex / m * 3; y += sg * ey / m * 3; g.lineTo(x, y); if (x < 0 || y < 0 || x > S.w || y > S.h || ch.some(b => b !== a && Math.hypot(x - b[0], y - b[1]) < 14)) break; } g.stroke(); } });
      ch.forEach((a, i) => { const col = a[2] > 0 ? c.red : a[2] < 0 ? c.blue : c.mute; dot(g, a[0], a[1], 15, col); txt(g, a[2] > 0 ? '+' : a[2] < 0 ? '−' : '0', a[0], a[1], '#fff', 20, 'center', '800'); });
      if (S.aux.pr) { const [x, y] = S.aux.pr, [ex, ey] = E(x, y), m = Math.hypot(ex, ey); dot(g, x, y, 5, c.green); if (m) { const L = Math.min(90, 20 + 22 * Math.log10(1 + m)); arrow(g, x, y, x + ex / m * L, y + ey / m * L, c.green, 3.5, 10); } S.aux.E = m; } },
    info(S) { return S.aux.E !== undefined ? `Tại điểm đã chọn: E = <b>${nf(S.aux.E, 1)} V/m</b> (mũi tên xanh lá chỉ chiều E; q < 0 sẽ chịu lực ngược chiều).` : '<i>Nhấn vào bất kì điểm nào trên hình để xem vectơ cường độ điện trường E. Đường sức màu vàng đi ra từ điện tích dương, đi vào điện tích âm.</i>'; } }); } };

/* 12. Công của lực điện */
SIMS.plates = { title: 'Điện trường đều và công của lực điện', icon: '🔋', desc: 'A = qEd, U = Ed', phet: ['charges-and-fields', 'Charges and Fields'],
  build(el) { mkSim(el, { h: 280, params: [{ k: 'q', l: 'Điện tích q', min: -5, max: 5, step: 1, v: 2, u: 'µC' }, { k: 'E', l: 'Cường độ điện trường E', min: 100, max: 1000, step: 100, v: 500, u: 'V/m' }, { k: 'd', l: 'Khoảng cách hai bản d', min: 1, max: 10, step: 1, v: 5, u: 'cm' }],
    draw(g, S, c) { const { q, E, d } = S.p, px1 = 90, px2 = S.w - 90, top = 40, bot = 230; g.fillStyle = c.red; g.fillRect(px1 - 10, top, 10, bot - top); g.fillStyle = c.blue; g.fillRect(px2, top, 10, bot - top); txt(g, '+', px1 - 5, top - 14, c.red, 22, 'center', '800'); txt(g, '−', px2 + 5, top - 14, c.blue, 22, 'center', '800');
      for (let y = top + 20; y < bot; y += 30) arrow(g, px1 + 10, y, px2 - 10, y, c.amber + 'aa', 1.6, 8); txt(g, 'E', S.w / 2, top + 10, c.amber, 16, 'center', '800');
      const T = 2.2, tt = S.t % (T + .9), pr = q === 0 ? 0 : Math.min(1, (tt / T) ** 2), fwd = q > 0, xp = fwd ? px1 + 30 + pr * (px2 - px1 - 60) : px2 - 30 - pr * (px2 - px1 - 60), yp = (top + bot) / 2;
      dot(g, xp, yp, 13, q > 0 ? c.red : q < 0 ? c.blue : c.mute); txt(g, q > 0 ? '+' : q < 0 ? '−' : '0', xp, yp, '#fff', 18, 'center', '800'); if (q) arrow(g, xp, yp + 28, xp + (fwd ? 40 : -40), yp + 28, c.green, 3, 9);
      line(g, px1, bot + 20, px2, bot + 20, c.mute, 1.5); txt(g, `d = ${d} cm`, S.w / 2, bot + 36, c.mute, 14, 'center'); const W = Math.abs(q) * 1e-6 * E * d / 100; g.fillStyle = c.green; g.fillRect(S.w - 40, bot - 130 * pr, 14, 130 * pr); txt(g, 'A', S.w - 33, bot + 12, c.green, 12, 'center'); },
    info(S) { const { q, E, d } = S.p, U = E * d / 100, A = Math.abs(q) * 1e-6 * U; return `U = Ed = <b>${nf(U, 1)} V</b> · A = |q|Ed = |q|U = <b>${sci(A)} J</b> (lực điện sinh công dương khi điện tích chuyển động theo chiều lực) · ${q > 0 ? 'q > 0: đi cùng chiều E' : q < 0 ? 'q < 0: đi ngược chiều E' : 'q = 0: không có lực'}`; } }); } };

/* 13. Tụ điện */
SIMS.cap = { title: 'Tụ điện phẳng', icon: '🪫', desc: 'Điện dung phụ thuộc S, d, ε', phet: ['capacitor-lab-basics', 'Capacitor Lab: Basics'],
  build(el) { mkSim(el, { h: 300, static: true, params: [{ k: 'S', l: 'Diện tích bản S', min: 10, max: 200, step: 10, v: 100, u: 'cm²' }, { k: 'd', l: 'Khoảng cách d', min: .5, max: 5, step: .5, v: 2, u: 'mm', d: 1 }, { k: 'eps', l: 'Chất điện môi', v: 1, opts: [[1, 'Không khí (ε = 1)'], [2.1, 'Nhựa (ε ≈ 2,1)'], [4.5, 'Thủy tinh (ε ≈ 4,5)'], [81, 'Nước (ε ≈ 81)']] }, { k: 'U', l: 'Hiệu điện thế U', min: 1, max: 20, step: 1, v: 10, u: 'V' }],
    draw(g, S, c) { const { S: ar, d, eps, U } = S.p, C = eps * 8.85e-12 * ar * 1e-4 / (d * 1e-3), Q = C * U, w = 80 + Math.sqrt(ar) * 14, gap = 14 + d * 12, cx = S.w / 2, cy = 140, y1 = cy - gap / 2, y2 = cy + gap / 2;
      g.fillStyle = `rgba(59,130,246,${Math.min(.5, .06 + Math.log(eps + 1) / 10)})`; g.fillRect(cx - w / 2, y1, w, gap); g.fillStyle = c.red; g.fillRect(cx - w / 2, y1 - 8, w, 8); g.fillStyle = c.blue; g.fillRect(cx - w / 2, y2, w, 8);
      const n = Math.max(2, Math.min(24, Math.round(3 + 3.2 * Math.log10(Q / 1e-11 + 1)))); for (let i = 0; i < n; i++) { const x = cx - w / 2 + (i + .5) * w / n; txt(g, '+', x, y1 - 18, c.red, 15, 'center', '800'); txt(g, '−', x, y2 + 20, c.blue, 15, 'center', '800'); }
      line(g, cx + w / 2 + 20, y1 - 4, cx + w / 2 + 20, y1 - 40, c.ink, 2); line(g, cx - w / 2 - 20, y2 + 4, cx - w / 2 - 20, y2 + 40, c.ink, 2); line(g, cx - w / 2 - 20, y2 + 40, cx - 20, y2 + 40, c.ink, 2); line(g, cx + w / 2 + 20, y1 - 40, cx + 20, y1 - 40, c.ink, 2); txt(g, `U = ${U} V`, cx, y1 - 52, c.ink, 14, 'center', '800'); txt(g, `d = ${d} mm`, cx + w / 2 + 40, cy, c.mute, 13); txt(g, `S = ${ar} cm²`, cx, y2 + 62, c.mute, 13, 'center'); },
    info(S) { const { S: ar, d, eps, U } = S.p, C = eps * 8.85e-12 * ar * 1e-4 / (d * 1e-3), Q = C * U; return `C = εε₀S/d = <b>${sci(C * 1e12)} pF</b> · Q = CU = <b>${sci(Q * 1e9)} nC</b> · W = ½CU² = <b>${sci(.5 * C * U * U * 1e9)} nJ</b> · <i>C tăng khi S tăng, ε tăng hoặc d giảm</i>`; } }); } };

window.SIMS = SIMS;

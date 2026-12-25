/* Khung game theo bài: nhiều màn, sao, thanh trượt, vẽ vectơ.
   Mỗi game: GAMES.key = { title, icon, desc, best:'sao', lesson:'1.1', levels:[...], play(lv, ui) , build(el){ GK.shell(el, this, key) } } */
/* Bài giảng song ngữ (PowerPoint) theo bài */
const LECT = {};
['1.1','1.2','1.3','1.4','2.1','2.2','2.3','2.4','3.1','3.2','3.3','3.4','4.1','4.2','4.3','4.4'].forEach(id => { const [a, b] = id.split('.'); LECT[id] = `bai_giang/Chuong${a}_Bai${b}_song_ngu.pptx`; });
/* Khối 10: Chương I–III, mã bài '101.1' … '103.10' */
[[101, 3], [102, 9], [103, 10], [104, 5], [105, 3], [106, 2], [107, 2]].forEach(([c, n]) => { for (let b = 1; b <= n; b++) LECT[`${c}.${b}`] = `bai_giang/K10_Chuong${c - 100}_Bai${b}_song_ngu.pptx`; });
/* Khối 12: Chương I, mã bài '121.1' … '121.7' */
for (let b = 1; b <= 7; b++) LECT[`121.${b}`] = `bai_giang/K12_Chuong1_Bai${b}_song_ngu.pptx`;
for (let b = 1; b <= 6; b++) LECT[`122.${b}`] = `bai_giang/K12_Chuong2_Bai${b}_song_ngu.pptx`;
  for (let b = 1; b <= 7; b++) LECT[`123.${b}`] = `bai_giang/K12_Chuong3_Bai${b}_song_ngu.pptx`;
  for (let b = 1; b <= 5; b++) LECT[`124.${b}`] = `bai_giang/K12_Chuong4_Bai${b}_song_ngu.pptx`;
/* Chuyên đề Vật lí 10: mã bài '111.1' … '113.4' */
[[111, 3], [112, 3], [113, 4]].forEach(([c, n]) => { for (let b = 1; b <= n; b++) LECT[`${c}.${b}`] = `bai_giang/K10_ChuyenDe${c - 110}_Bai${b}_song_ngu.pptx`; });
/* Chuyên đề Vật lí 12: mã bài '131.x' */
for (let b = 1; b <= 4; b++) LECT[`131.${b}`] = `bai_giang/K12_ChuyenDe1_Bai${b}_song_ngu.pptx`;
for (let b = 1; b <= 4; b++) LECT[`132.${b}`] = `bai_giang/K12_ChuyenDe2_Bai${b}_song_ngu.pptx`;
for (let b = 1; b <= 4; b++) LECT[`133.${b}`] = `bai_giang/K12_ChuyenDe3_Bai${b}_song_ngu.pptx`;
const GK = {
  F: '"Be Vietnam Pro",system-ui,sans-serif',
  fmt(x, d = 2) { if (!isFinite(x)) return '–'; return String(Number((+x).toFixed(d))).replace('-', '−').replace('.', ','); },
  sup(n) { const m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(n).split('').map(c => m[c] || c).join(''); },
  sci(x, d = 2) {
    if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e <= 3) return GK.fmt(x, d);
    let m = x / Math.pow(10, e); m = Number(m.toFixed(d)); if (Math.abs(m) >= 10) return GK.sci(x, d - 1);
    return (m === 1 ? '' : GK.fmt(m, d) + '·') + '10' + GK.sup(e);
  },
  txt(c, t, x, y, o = {}) { c.save(); c.font = `${o.b ? '700 ' : '500 '}${o.s || 18}px ${GK.F}`; c.fillStyle = o.c || '#1c2333'; c.textAlign = o.a || 'left'; c.textBaseline = o.bl || 'alphabetic'; c.fillText(t, x, y); c.restore(); },
  arrow(c, x, y, dx, dy, col, lab, w = 3) {
    const L = Math.hypot(dx, dy); if (L < 3) return; const a = Math.atan2(dy, dx), h = Math.min(14, L * .45);
    c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx - h * .7 * Math.cos(a), y + dy - h * .7 * Math.sin(a)); c.stroke();
    c.beginPath(); c.moveTo(x + dx, y + dy); c.lineTo(x + dx - h * Math.cos(a - .42), y + dy - h * Math.sin(a - .42)); c.lineTo(x + dx - h * Math.cos(a + .42), y + dy - h * Math.sin(a + .42)); c.closePath(); c.fill();
    if (lab) { c.font = `700 18px ${GK.F}`; c.fillText(lab, x + dx + 8 * Math.cos(a) + 4, y + dy + 8 * Math.sin(a) + 6); }
    c.restore();
  },
  line(c, pts, col, w = 2, dash) { c.save(); c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore(); },
  circ(c, x, y, r, fill, stroke, w = 2) { c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(); } c.restore(); },
  rect(c, x, y, w, h, fill, stroke, r = 0, lw = 2) { c.save(); c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } c.restore(); },
  bg(c, W, H, a = '#f4f9ff', b = '#e6f1ff') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); },
  spring(c, x1, y1, x2, y2, n = 12, amp = 10, col = '#475569') {
    const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1); c.save(); c.translate(x1, y1); c.rotate(a); c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 0);
    const s = L * .1; c.lineTo(s, 0); for (let i = 0; i < n; i++) c.lineTo(s + (L - 2 * s) * (i + .5) / n, (i % 2 ? -amp : amp)); c.lineTo(L - s, 0); c.lineTo(L, 0); c.stroke(); c.restore();
  },
  // vẽ cả bảng mạch song song (dùng cho ghép tụ, ghép điện trở)
  stars(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }
};

GK.shell = function (el, G, key) {
  const L = G.levels; let tok = 0;
  const arr = () => (Store.d.games['lv_' + key] = Store.d.games['lv_' + key] || []);
  function save(i, s) { const a = arr(); if (!(a[i] >= s)) a[i] = s; Store.d.games[key] = a.reduce((p, c) => p + (c || 0), 0); Store.save(); }
  function open(i) {
    const my = ++tok, lv = L[i], a = arr(); let tries = 0, won = false;
    el.innerHTML = `<div class="hud gk-lv">${L.map((_, j) => { const ok = j === 0 || a[j - 1] > 0 || a[j] > 0; return `<button class="btn sm ${j === i ? '' : 'ghost'}" data-j="${j}" ${ok ? '' : 'disabled'}>${bl('Màn', 'Level')} ${j + 1}${a[j] ? ' ' + '★'.repeat(a[j]) : ''}</button>`; }).join('')}<span class="pill">${bl('Tổng sao', 'Stars')}: ${Store.d.games[key] || 0}/${L.length * 3}</span></div>
      <div class="gk-mis"><b>🎯 ${bl('Nhiệm vụ', 'Mission')} ${i + 1}:</b> ${lv.vi}${lv.en ? enl(lv.en) : ''}</div>
      <div class="gk-wrap"><canvas width="960" height="480"></canvas></div>
      <div class="gk-ctl"></div><div class="gk-msg"></div>
      ${G.tip ? `<details class="gk-tip"><summary>💡 ${bl('Kiến thức dùng trong game', 'Physics behind the game')}</summary>${G.tip}</details>` : ''}`;
    $$('.gk-lv button[data-j]', el).forEach(b => b.onclick = () => open(+b.dataset.j));
    const cv = $('canvas', el), ctx = cv.getContext('2d');
    const ui = {
      cv, ctx, W: 960, H: 480, ctl: $('.gk-ctl', el), lv, i, _l: 0,
      alive: () => my === tok && cv.isConnected,
      loop(fn) { const id = ++ui._l; let last = performance.now(); const f = () => { if (!ui.alive() || id !== ui._l) return; const now = performance.now(), dt = Math.min(.05, Math.max(0, now - last) / 1000); last = now; fn(dt); requestAnimationFrame(f); }; requestAnimationFrame(f); },
      stop() { ui._l++; },
      msg(h, cls = '') { $('.gk-msg', el).innerHTML = h ? `<div class="gk-note ${cls}">${h}</div>` : ''; },
      attempt() { return ++tries; },
      get tries() { return tries; },
      get won() { return won; },
      win(vi, en, s) {
        if (won) return; won = true; s = s || (tries <= 1 ? 3 : tries <= 3 ? 2 : 1); save(i, s); Music.beep(true);
        const nx = i + 1 < L.length;
        ui.msg(`<div class="gk-win"><span class="gk-st">${GK.stars(s)}</span><div><b>${bl('Hoàn thành!', 'Well done!')}</b> ${vi}${en ? enl(en) : ''}</div>${nx ? `<button class="btn sm" id="gkNext">${bl('Màn tiếp', 'Next level')} →</button>` : `<span class="chip">${bl('Đã xong mọi màn', 'All levels cleared')} 🎉</span>`}</div>`, 'ok');
        const b = $('#gkNext', el); if (b) b.onclick = () => open(i + 1);
        $$('.gk-lv button[data-j]', el).forEach(b => { const j = +b.dataset.j; if (j === i + 1) b.disabled = false; });
      },
      lose(vi, en) { Music.beep(false); ui.msg(`❌ ${vi}${en ? enl(en) : ''}`, 'bad'); },
      info(vi, en) { ui.msg(`${vi}${en ? enl(en) : ''}`, ''); },
      slider(label, min, max, step, val, unit, show, cb) {
        const w = document.createElement('label'); w.className = 'gk-sl';
        const fm = show || (v => GK.fmt(v, 3));
        w.innerHTML = `<span>${label}: <b></b> ${unit || ''}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
        const inp = $('input', w), b = $('b', w); const upd = () => { b.textContent = fm(+inp.value); if (cb) cb(+inp.value); };
        inp.oninput = upd; b.textContent = fm(+inp.value); ui.ctl.appendChild(w);
        return { get v() { return +inp.value; }, set(v) { inp.value = v; b.textContent = fm(+inp.value); }, el: w, inp, dis(d) { inp.disabled = d; w.style.opacity = d ? .5 : 1; } };
      },
      btn(label, cb, cls = '') { const b = document.createElement('button'); b.className = 'btn ' + cls; b.innerHTML = label; b.onclick = cb; ui.ctl.appendChild(b); return b; },
      pt(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 960 / r.width, (e.clientY - r.top) * 480 / r.height]; },
      key(fn) { const h = e => { if (!ui.alive()) return document.removeEventListener('keydown', h); fn(e); }; document.addEventListener('keydown', h); }
    };
    G.play(lv, ui);
  }
  const a = arr(); let s = 0; while (s < L.length - 1 && a[s] > 0) s++; open(s);
};
const gk = (key, o) => { o.best = 'tổng số sao'; o.build = function (el) { GK.shell(el, this, key); }; GAMES[key] = o; if (o.en) GAME_EN[key] = o.en; };
const PI6 = k => { const m = { 0: '0', 1: 'π/6', 2: 'π/3', 3: 'π/2', 4: '2π/3', 5: '5π/6', 6: 'π' }; return (k < 0 ? '−' : '') + m[Math.abs(k)]; };

/* =================== CHƯƠNG I. DAO ĐỘNG =================== */

/* Bài 1 – Bắt nhịp dao động: chỉnh A, T, φ cho trùng đồ thị mẫu */
gk('g11', { lesson: '1.1', icon: '〰️', title: 'Bắt nhịp dao động', desc: 'Chỉnh biên độ, chu kì, pha ban đầu để đồ thị li độ của em trùng đồ thị bí ẩn.',
  en: ['Match the oscillation', 'Tune amplitude, period and initial phase to match the mystery x–t graph.'],
  tip: '<p>x = A cos(ωt + φ), ω = 2π/T. A là li độ cực đại; T là thời gian một dao động; φ cho biết trạng thái lúc t = 0: φ = 0 vật ở biên dương, φ = −π/2 vật qua VTCB theo chiều dương, φ = π/2 qua VTCB theo chiều âm.</p><p class="en2">x = A cos(ωt + φ), ω = 2π/T. φ fixes the state at t = 0.</p>',
  levels: [
    { A: 6, T: 2, k: 0, free: 'A', vi: 'Chỉnh <b>biên độ A</b> để đồ thị của em (nét liền) trùng đồ thị mẫu (nét đứt), rồi bấm <b>Chạy thử</b>.', en: 'Tune the amplitude A so your graph matches the dashed one.' },
    { A: 4, T: 1, k: 0, free: 'AT', vi: 'Chỉnh <b>A và chu kì T</b> cho trùng đồ thị mẫu.', en: 'Tune A and the period T.' },
    { A: 8, T: 2, k: 3, free: 'ATP', vi: 'Chỉnh cả <b>A, T và pha ban đầu φ</b>.', en: 'Tune A, T and the initial phase φ.' },
    { A: 5, T: 1.5, k: -2, free: 'ATP', vi: 'Đồ thị mẫu khó hơn: chú ý lúc t = 0 vật ở đâu và đang đi về phía nào.', en: 'Look carefully at where the object is at t = 0 and where it is heading.' },
    { A: 7, T: 2, k: -3, free: 'ATP', hide: 1, vi: 'Không có đồ thị mẫu! Vật dao động với biên độ 7 cm, mỗi giây thực hiện 0,5 dao động; lúc t = 0 vật qua VTCB theo chiều dương.', en: 'No graph! A = 7 cm, 0.5 oscillations per second; at t = 0 it passes equilibrium in the positive direction.' },
    { A: 3, T: 1, k: -4, free: 'ATP', hide: 1, vi: 'Không có đồ thị mẫu! Phương trình: x = 3cos(2πt − 2π/3) cm.', en: 'No graph! x = 3cos(2πt − 2π/3) cm.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0, run = false;
    const sA = ui.slider('A', 1, 10, 1, lv.free.includes('A') ? 3 : lv.A, 'cm', v => GK.fmt(v));
    const sT = ui.slider('T', .5, 4, .25, lv.free.includes('T') ? 3 : lv.T, 's', v => GK.fmt(v));
    const sP = ui.slider('φ', -6, 6, 1, lv.free.includes('P') ? 0 : lv.k, 'rad', PI6);
    if (!lv.free.includes('T')) sT.dis(true); if (!lv.free.includes('P')) sP.dis(true);
    ui.btn('▶ ' + bl('Chạy thử', 'Run'), () => { t = 0; run = true; ui.attempt(); ui.msg(''); });
    const X = (A, T, k, tt) => A * Math.cos(2 * Math.PI / T * tt + k * Math.PI / 6);
    const gx = 330, gw = 600, cy = 240, sx = gw / 4, sy = 18;
    function draw() {
      GK.bg(c, W, H);
      // vòng tròn pha
      const ox = 165, R0 = 13;
      GK.line(c, [[20, cy], [310, cy]], '#94a3b8', 1.5); GK.txt(c, 'x', 300, cy - 8, { c: '#64748b' });
      const ph = (A, T, k, col, dash) => { const th = 2 * Math.PI / T * t + k * Math.PI / 6, r = A * R0; GK.circ(c, ox, cy, r, null, col + '55', 1.5); const px = ox + r * Math.cos(th), py = cy - r * Math.sin(th);
        GK.line(c, [[ox, cy], [px, py]], col, 3, dash); GK.line(c, [[px, py], [px, cy]], col, 1, [4, 4]); GK.circ(c, px, cy, 8, col); };
      if (!lv.hide) ph(lv.A, lv.T, lv.k, '#94a3b8', [6, 5]);
      if (run || t === 0) ph(sA.v, sT.v, sP.v, '#e11d48');
      GK.txt(c, bl('Vectơ quay', 'Phasor'), ox, 40, { a: 'center', b: 1, c: '#334155' });
      // đồ thị
      GK.rect(c, gx - 10, 30, gw + 30, 420, '#fff', '#dbe4f0', 12);
      for (let i = -10; i <= 10; i += 2) { GK.line(c, [[gx, cy - i * sy], [gx + gw, cy - i * sy]], i ? '#eef2f7' : '#94a3b8', i ? 1 : 1.5); if (i && i % 4 === 0) GK.txt(c, GK.fmt(i), gx - 6, cy - i * sy + 5, { a: 'right', s: 13, c: '#64748b' }); }
      for (let s = 0; s <= 4; s += .5) { GK.line(c, [[gx + s * sx, 45], [gx + s * sx, 435]], '#eef2f7', 1); GK.txt(c, GK.fmt(s), gx + s * sx, cy + 20, { a: 'center', s: 13, c: '#64748b' }); }
      GK.txt(c, 'x (cm)', gx + 6, 58, { s: 14, b: 1, c: '#334155' }); GK.txt(c, 't (s)', gx + gw - 4, cy - 8, { a: 'right', s: 14, b: 1, c: '#334155' });
      const curve = (A, T, k, t1, col, w, dash) => { const p = []; for (let s = 0; s <= t1; s += .01) p.push([gx + s * sx, cy - X(A, T, k, s) * sy]); GK.line(c, p, col, w, dash); };
      if (!lv.hide) curve(lv.A, lv.T, lv.k, 4, '#64748b', 3, [8, 6]);
      curve(sA.v, sT.v, sP.v, run ? t : 0.001, '#e11d48', 3.5);
      GK.txt(c, `x = ${sA.v}cos(${GK.fmt(2 / sT.v, 2)}πt ${sP.v < 0 ? '− ' + PI6(-sP.v) : '+ ' + PI6(sP.v)}) cm`, gx + 14, 440, { s: 16, c: '#e11d48', b: 1 });
    }
    ui.loop(dt => {
      if (run) { t += dt; if (t >= 4) { t = 4; run = false; check(); } }
      draw();
    });
    function check() {
      const okA = sA.v === lv.A, okT = sT.v === lv.T, dk = ((sP.v - lv.k) % 12 + 12) % 12, okP = dk === 0;
      if (okA && okT && okP) return ui.win(`x = ${lv.A}cos(${GK.fmt(2 / lv.T)}πt ${lv.k < 0 ? '− ' + PI6(-lv.k) : '+ ' + PI6(lv.k)}) cm.`);
      const h = []; if (!okA) h.push(bl('Biên độ chưa khớp: so độ cao đỉnh', 'Amplitude is off')); if (!okT) h.push(bl('Chu kì chưa khớp: đếm khoảng giữa hai đỉnh', 'Period is off')); if (okA && okT && !okP) h.push(bl('Pha ban đầu chưa đúng: xem lúc t = 0', 'Initial phase is off'));
      ui.lose(h.join(' · '));
    }
  } });

/* Bài 2 – Đồng hồ quả lắc */
gk('g12', { lesson: '1.2', icon: '🕰️', title: 'Thợ sửa đồng hồ', desc: 'Chỉnh chiều dài con lắc đơn hoặc khối lượng con lắc lò xo để đồng hồ gõ đúng nhịp, cả trên Mặt Trăng.',
  en: ['Clock fixer', 'Adjust the pendulum length or the spring mass so the clock ticks in time – even on the Moon.'],
  tip: '<p>Con lắc đơn: T = 2π√(ℓ/g). Con lắc lò xo: T = 2π√(m/k), không phụ thuộc g.</p><p class="en2">Pendulum T = 2π√(ℓ/g); spring T = 2π√(m/k), independent of g.</p>',
  levels: [
    { ty: 'p', g: 9.8, T0: 2, vi: 'Đồng hồ trên Trái Đất (g = 9,8 m/s²) cần chu kì <b>T = 2 s</b>. Chỉnh chiều dài ℓ để quả lắc chớp sáng cùng lúc với đèn nhịp.', en: 'On Earth (g = 9.8 m/s²) the clock needs T = 2 s. Adjust ℓ.' },
    { ty: 'p', g: 9.8, T0: 1.2, vi: 'Đồng hồ nhỏ cần <b>T = 1,2 s</b>.', en: 'A small clock needs T = 1.2 s.' },
    { ty: 's', k: 40, g: 9.8, T0: .8, vi: 'Đồng hồ dùng con lắc lò xo k = 40 N/m, cần <b>T = 0,8 s</b>. Chỉnh khối lượng m.', en: 'A spring clock (k = 40 N/m) needs T = 0.8 s. Adjust the mass m.' },
    { ty: 'p', g: 1.62, T0: 3, vi: 'Mang con lắc đơn lên <b>Mặt Trăng</b> (g = 1,62 m/s²), cần T = 3 s.', en: 'Pendulum on the Moon (g = 1.62 m/s²), T = 3 s.' },
    { ty: 's', k: 40, g: 1.62, T0: .8, vi: 'Mang con lắc lò xo k = 40 N/m lên Mặt Trăng, vẫn cần T = 0,8 s. Phải chỉnh m thế nào?', en: 'Spring clock (k = 40 N/m) on the Moon, still T = 0.8 s.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, P = lv.ty === 'p'; let t = 0;
    const s = P ? ui.slider('ℓ', 10, 250, .5, 60, 'cm', v => GK.fmt(v, 1)) : ui.slider('m', 50, 2000, 10, 200, 'g', v => GK.fmt(v));
    const per = () => P ? 2 * Math.PI * Math.sqrt(s.v / 100 / lv.g) : 2 * Math.PI * Math.sqrt(s.v / 1000 / lv.k);
    s.inp.addEventListener('input', () => { t = 0; });
    ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => {
      ui.attempt(); const T = per(), e = (T - lv.T0) / lv.T0;
      if (Math.abs(e) < .005) ui.win(`T = ${GK.fmt(T, 3)} s ≈ ${GK.fmt(lv.T0)} s.`, `T = ${GK.fmt(T, 3)} s.`);
      else ui.lose(`${bl('Chu kì hiện tại', 'Current period')} T = ${GK.fmt(T, 3)} s: ${e > 0 ? bl('đồng hồ chạy CHẬM, cần giảm T', 'too SLOW') : bl('đồng hồ chạy NHANH, cần tăng T', 'too FAST')}.`);
    });
    ui.loop(dt => {
      t += dt; const T = per(); GK.bg(c, W, H, lv.g < 5 ? '#1e293b' : '#f4f9ff', lv.g < 5 ? '#334155' : '#e6f1ff'); const dark = lv.g < 5, ink = dark ? '#e2e8f0' : '#1c2333';
      if (dark) { GK.circ(c, 860, 80, 40, '#e2e8f0'); GK.circ(c, 848, 70, 8, '#cbd5e1'); GK.circ(c, 872, 92, 6, '#cbd5e1'); }
      // đèn nhịp mẫu
      const beat = (t % lv.T0) < .12; GK.circ(c, 120, 120, 46, beat ? '#22c55e' : (dark ? '#475569' : '#d1fae5'), '#16a34a', 3);
      GK.txt(c, bl('Nhịp mẫu', 'Target'), 120, 200, { a: 'center', b: 1, c: ink }); GK.txt(c, `T₀ = ${GK.fmt(lv.T0)} s`, 120, 226, { a: 'center', c: ink });
      const tick = (t % T) < .12;
      GK.circ(c, 120, 330, 46, tick ? '#f59e0b' : (dark ? '#475569' : '#fef3c7'), '#d97706', 3);
      GK.txt(c, bl('Đồng hồ của em', 'Your clock'), 120, 410, { a: 'center', b: 1, c: ink });
      GK.txt(c, `g = ${GK.fmt(lv.g)} m/s²`, 940, 460, { a: 'right', c: ink });
      if (P) {
        const ox = 520, oy = 40, Lp = s.v * 1.6, th = .22 * Math.cos(2 * Math.PI * t / T);
        GK.rect(c, ox - 90, oy - 14, 180, 14, '#64748b'); const bx = ox + Lp * Math.sin(th), by = oy + Lp * Math.cos(th);
        GK.line(c, [[ox, oy], [ox, oy + Lp]], '#94a3b8', 1, [5, 5]); GK.line(c, [[ox, oy], [bx, by]], ink, 2); GK.circ(c, bx, by, 16, tick ? '#f59e0b' : '#e11d48', '#7f1d1d');
        GK.txt(c, `ℓ = ${GK.fmt(s.v, 1)} cm`, ox + 24, oy + 30, { c: ink, b: 1 });
      } else {
        const ox = 520, oy = 30, L0 = 150, y = L0 + 50 * Math.cos(2 * Math.PI * t / T), sz = 30 + Math.sqrt(s.v) * .9;
        GK.rect(c, ox - 90, oy - 10, 180, 12, '#64748b'); GK.spring(c, ox, oy, ox, oy + y, 14, 12, ink);
        GK.rect(c, ox - sz / 2, oy + y, sz, sz, tick ? '#f59e0b' : '#3b82f6', '#1e3a8a', 6); GK.txt(c, `m = ${s.v} g`, ox + sz / 2 + 12, oy + y + sz / 2, { c: ink, b: 1 });
        GK.txt(c, `k = ${lv.k} N/m`, ox + 24, oy + 40, { c: ink });
      }
      GK.txt(c, bl('Hai đèn chớp cùng lúc mãi mãi = đúng nhịp', 'Both lamps flashing together = in time'), 700, 300, { c: ink, s: 15, a: 'center' });
    });
  } });

/* Bài 3 – Bệ phóng lò xo */
gk('g13', { lesson: '1.3', icon: '🚀', title: 'Bệ phóng lò xo', desc: 'Nén lò xo vừa đủ để viên bi leo dốc và dừng đúng vùng vàng. Theo dõi các cột năng lượng.',
  en: ['Spring launcher', 'Compress the spring just enough for the ball to stop in the golden zone. Watch the energy bars.'],
  tip: '<p>Bỏ qua ma sát, cơ năng bảo toàn: ½kx² = ½mv² = mgh ⇒ h = kx²/(2mg).</p><p class="en2">No friction: ½kx² = ½mv² = mgh.</p>',
  levels: [
    { k: 100, m: .1, z: [.8, 1], vi: 'Lò xo k = 100 N/m, bi m = 100 g. Nén lò xo một đoạn x để bi dừng trong <b>vùng vàng</b> cao 0,8 m – 1,0 m.', en: 'k = 100 N/m, m = 100 g. Stop the ball between 0.8 m and 1.0 m high.' },
    { k: 200, m: .2, z: [.5, .6], vi: 'k = 200 N/m, m = 200 g, vùng vàng cao 0,5 m – 0,6 m.', en: 'k = 200 N/m, m = 200 g, zone 0.5–0.6 m.' },
    { k: 50, m: .05, z: [1.5, 1.6], vi: 'k = 50 N/m, m = 50 g, vùng vàng hẹp: 1,5 m – 1,6 m.', en: 'k = 50 N/m, m = 50 g, narrow zone 1.5–1.6 m.' },
    { k: 400, m: .5, z: [.3, .34], vi: 'Lò xo cứng k = 400 N/m, bi nặng m = 500 g, vùng vàng 0,30 m – 0,34 m.', en: 'Stiff spring k = 400 N/m, heavy ball 500 g, zone 0.30–0.34 m.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, g = 9.8, al = Math.PI / 6;
    const sx = ui.slider(bl('Độ nén x', 'Compression x'), 1, 30, .5, 5, 'cm', v => GK.fmt(v, 1));
    let st = 0, tt = 0, s = 0, v = 0, hmax = 0; // st: 0 chờ, 1 bung, 2 chạy, 3 xong
    const sc = 260 / (lv.z[1] * 1.5), x0 = 230, Lh = 1;
    ui.btn('🚀 ' + bl('Phóng', 'Launch'), () => { if (st === 1 || st === 2) return; ui.attempt(); st = 1; tt = 0; s = 0; hmax = 0; v = sx.v / 100 * Math.sqrt(lv.k / lv.m); ui.msg(''); });
    ui.loop(dt => {
      GK.bg(c, W, H); const X = sx.v / 100, E = .5 * lv.k * X * X;
      const by = 420; // nền
      let comp = st === 0 ? X : 0, pos, h = 0, vv = 0;
      if (st === 1) { tt += dt; comp = X * Math.max(0, 1 - tt / .15); if (tt >= .15) { st = 2; s = 0; } }
      if (st === 2) { const a = g * Math.sin(al); // quãng đường dọc dốc
        s += dt * 1.0; }
      // quỹ đạo: đoạn ngang Lh rồi dốc
      const v0 = X * Math.sqrt(lv.k / lv.m), tFlat = Lh / Math.max(v0, 1e-6), a = g * Math.sin(al), tUp = v0 / a;
      let path = 0, dir = 1;
      if (st === 2) { const T = s; if (T < tFlat) { path = v0 * T; vv = v0; } else { const u = T - tFlat; if (u < 2 * tUp) { const d = v0 * u - .5 * a * u * u; path = Lh + d; vv = Math.abs(v0 - a * u); h = d * Math.sin(al); } else { st = 3; result(); } } }
      if (st === 3) { path = Lh; vv = v0; }
      // vẽ dốc
      const px = m => x0 + m * sc, fx = px(Lh);
      c.save(); c.fillStyle = '#cbd5e1'; c.beginPath(); c.moveTo(0, by); c.lineTo(fx, by); const top = (W - fx) * Math.tan(al); c.lineTo(W, by - top); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.restore();
      const zx = h1 => fx + (h1 / Math.tan(al)) * sc, zy = h1 => by - h1 * sc;
      GK.line(c, [[zx(lv.z[0]), zy(lv.z[0])], [zx(lv.z[1]), zy(lv.z[1])]], '#f59e0b', 12);
      [lv.z[0], lv.z[1]].forEach(hh => { GK.line(c, [[px(0), zy(hh)], [zx(hh), zy(hh)]], '#f59e0b', 1, [5, 5]); GK.txt(c, `${GK.fmt(hh)} m`, px(0) + 4, zy(hh) - 4, { s: 13, c: '#b45309' }); });
      // lò xo + bi
      const wall = 40, rest = x0 - 14, sl = rest - wall - comp * 600 / 30 * 3;
      GK.rect(c, wall - 16, by - 70, 16, 70, '#475569');
      let bx, byy;
      if (st === 2 && path > Lh) { const d = path - Lh; bx = fx + d * Math.cos(al) * sc; byy = by - d * Math.sin(al) * sc; } else { bx = st === 2 ? px(path) : wall + sl + 14; byy = by; }
      GK.spring(c, wall, by - 16, st === 2 ? rest : wall + sl, by - 16, 12, 10);
      const bxx = bx + (st === 2 && path > Lh ? -14 * Math.sin(al) : 0), byc = byy - 14 - (st === 2 && path > Lh ? 14 * (Math.cos(al) - 1) : 0);
      GK.circ(c, bxx, byc, 14, '#e11d48', '#7f1d1d');
      if (st === 2) { hmax = Math.max(hmax, h); GK.arrow(c, bxx, byc, (path > Lh ? Math.cos(al) : 1) * vv * 14 * (s - tFlat > tUp ? -1 : 1), (path > Lh ? -Math.sin(al) : 0) * vv * 14 * (s - tFlat > tUp ? -1 : 1), '#2563eb', 'v'); }
      // cột năng lượng
      const bx0 = 40, bw = 46, bh = 180, y0 = 230; const Wd = st === 2 ? .5 * lv.m * vv * vv : 0, Wt = st === 2 ? lv.m * g * h : 0, Wdh = st === 2 ? 0 : (st === 1 ? .5 * lv.k * comp * comp : (st === 3 ? 0 : E));
      const tot = Math.max(E, 1e-9);
      [[bl('W đh', 'Elastic'), Wdh, '#8b5cf6'], [bl('W đ', 'Kinetic'), st === 3 ? E : Wd, '#2563eb'], [bl('W t', 'Gravit.'), Wt, '#16a34a']].forEach(([n, val, col], k) => {
        const x = bx0 + k * (bw + 18); GK.rect(c, x, y0 - bh, bw, bh, '#fff', '#cbd5e1', 6); const hh = bh * Math.min(1, val / tot); GK.rect(c, x, y0 - hh, bw, hh, col, null, 6); GK.txt(c, n, x + bw / 2, y0 + 20, { a: 'center', s: 14, b: 1 });
      });
      GK.txt(c, `W = ½kx² = ${GK.fmt(E, 3)} J`, bx0, 30, { b: 1 }); GK.txt(c, `k = ${lv.k} N/m · m = ${lv.m * 1000} g`, bx0, 280, { s: 15 });
      if (st >= 2) GK.txt(c, `h = ${GK.fmt(st === 3 ? hmax : h, 3)} m`, 700, 40, { b: 1, s: 22, c: '#16a34a' });
    });
    function result() {
      const X = sx.v / 100, h = lv.k * X * X / (2 * lv.m * g);
      if (h >= lv.z[0] && h <= lv.z[1]) ui.win(`h = kx²/(2mg) = ${GK.fmt(h, 3)} m.`); else ui.lose(`h = ${GK.fmt(h, 3)} m – ${h < lv.z[0] ? bl('chưa tới vùng vàng, nén thêm', 'too low') : bl('vượt quá vùng vàng, nén ít lại', 'too high')}.`);
    }
  } });

/* Bài 4 – Xích đu cộng hưởng */
gk('g14', { lesson: '1.4', icon: '🎠', title: 'Đẩy xích đu', desc: 'Đẩy đúng nhịp để xích đu lên cao dù có lực cản; màn cuối chọn tần số lực cưỡng bức để cộng hưởng.',
  en: ['Swing pusher', 'Push in rhythm to swing higher against damping; then pick the driving frequency for resonance.'],
  tip: '<p>Lực cản làm dao động tắt dần. Đẩy cùng chiều chuyển động, mỗi chu kì một lần, là bù năng lượng (dao động duy trì). Lực cưỡng bức có tần số bằng tần số riêng f₀ = (1/2π)√(g/ℓ) thì biên độ lớn nhất: cộng hưởng.</p><p class="en2">Push once per cycle in the direction of motion. Driving at the natural frequency gives resonance.</p>',
  levels: [
    { b: .03, goal: 30, time: 40, vi: 'Bấm <b>Đẩy</b> (hoặc phím cách) để đưa xích đu lên tới góc <b>30°</b> trong 40 s. Đẩy khi xích đu đang đi ra xa em!', en: 'Press Push (or Space) to reach 30° in 40 s. Push when the swing moves away from you!' },
    { b: .1, goal: 33, time: 45, vi: 'Lực cản lớn hơn. Đạt góc <b>33°</b> trong 45 s.', en: 'More damping. Reach 33° in 45 s.' },
    { b: .15, goal: 28, time: 50, vi: 'Lực cản rất lớn. Đạt <b>28°</b> trong 50 s: chỉ đẩy đúng lúc mới kịp.', en: 'Heavy damping. Reach 28° in 50 s.' },
    { b: .1, goal: 25, time: 70, drive: 1, vi: 'Máy đẩy tự động với lực tuần hoàn. Chọn <b>tần số lực cưỡng bức</b> để xích đu đạt 25° (ℓ = 2,5 m, g = 9,8 m/s²).', en: 'An automatic periodic push. Choose the driving frequency to reach 25° (ℓ = 2.5 m).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, w0 = Math.sqrt(9.8 / 2.5); let th = .06, om = 0, t = 0, amp = 0, done = false, cool = 0, flash = 0; const hist = [];
    let sf = null; if (lv.drive) { sf = ui.slider(bl('Tần số lực', 'Driving frequency'), .1, .6, .01, .2, 'Hz', v => GK.fmt(v)); sf.inp.addEventListener('input', () => ui.attempt()); ui.attempt(); }
    const push = () => { if (done || cool > 0 || lv.drive) return; om += .25; cool = .35; flash = .25; };
    if (!lv.drive) { ui.btn('👐 ' + bl('Đẩy', 'Push'), push); ui.key(e => { if (e.code === 'Space') { e.preventDefault(); push(); } }); ui.cv.onclick = push; }
    ui.btn('↺ ' + bl('Làm lại', 'Restart'), () => { th = .06; om = 0; t = 0; amp = 0; done = false; hist.length = 0; ui.msg(''); if (!lv.drive) ui.attempt(); }, 'ghost');
    ui.loop(dt => {
      if (!done) {
        for (let k = 0; k < 10; k++) { const h = dt / 10; const F = lv.drive ? .13 * Math.cos(2 * Math.PI * sf.v * t) : 0; om += (-w0 * w0 * Math.sin(th) - lv.b * om + F) * h; th += om * h; t += h; }
        cool -= dt; flash -= dt; hist.push([t, th]); while (hist.length && hist[0][0] < t - 20) hist.shift();
        amp = Math.max(...hist.filter(p => p[0] > t - 3.3).map(p => Math.abs(p[1]))) * 180 / Math.PI;
        if (amp >= lv.goal) { done = true; ui.win(`${bl('Biên độ', 'Amplitude')} ${GK.fmt(amp, 1)}° ${bl('sau', 'after')} ${GK.fmt(t, 1)} s.`, null, lv.drive ? (ui.tries <= 3 ? 3 : ui.tries <= 8 ? 2 : 1) : (t < lv.time * .6 ? 3 : t < lv.time * .85 ? 2 : 1)); }
        else if (t > lv.time) { done = true; ui.lose(bl(`Hết giờ! Biên độ lớn nhất ${GK.fmt(amp, 1)}°. Bấm Làm lại.`, `Time is up! Max ${GK.fmt(amp, 1)}°.`)); }
      }
      GK.bg(c, W, H, '#e0f2fe', '#f0fdf4');
      const ox = 520, oy = 40, Lp = 230, bx = ox + Lp * Math.sin(th), by = oy + Lp * Math.cos(th);
      GK.rect(c, ox - 160, oy - 12, 320, 12, '#78350f'); GK.line(c, [[ox - 150, oy], [ox - 190, 330]], '#78350f', 8); GK.line(c, [[ox + 150, oy], [ox + 190, 330]], '#78350f', 8);
      GK.line(c, [[ox, oy], [bx, by]], '#334155', 3); GK.rect(c, bx - 26, by - 4, 52, 10, '#b45309');
      GK.circ(c, bx, by - 30, 14, '#fde68a', '#92400e'); GK.line(c, [[bx, by - 16], [bx, by]], '#2563eb', 6);
      // người đẩy
      const px = ox - 150; GK.circ(c, px - 40, 210, 14, '#fecaca', '#7f1d1d'); GK.line(c, [[px - 40, 224], [px - 40, 290]], '#7f1d1d', 5); GK.line(c, [[px - 40, 290], [px - 55, 330]], '#7f1d1d', 5); GK.line(c, [[px - 40, 290], [px - 25, 330]], '#7f1d1d', 5);
      GK.line(c, [[px - 40, 240], [px - 10 + (flash > 0 ? 30 : 0), 245]], '#7f1d1d', 5);
      if (flash > 0) GK.txt(c, '👐', px + 10, 250, { s: 26 });
      if (Math.abs(om) > .05) GK.arrow(c, bx, by + 22, om * 40, 0, '#16a34a', 'v');
      // thước góc mục tiêu
      const gr = lv.goal * Math.PI / 180; GK.line(c, [[ox, oy], [ox + (Lp + 20) * Math.sin(gr), oy + (Lp + 20) * Math.cos(gr)]], '#f59e0b', 2, [6, 5]); GK.line(c, [[ox, oy], [ox - (Lp + 20) * Math.sin(gr), oy + (Lp + 20) * Math.cos(gr)]], '#f59e0b', 2, [6, 5]);
      GK.txt(c, `${lv.goal}°`, ox + (Lp + 30) * Math.sin(gr), oy + (Lp + 30) * Math.cos(gr), { c: '#b45309', b: 1 });
      // đồ thị
      GK.rect(c, 20, 350, 920, 120, '#fff', '#cbd5e1', 10); GK.line(c, [[30, 410], [930, 410]], '#cbd5e1', 1);
      GK.line(c, hist.map(p => [930 - (t - p[0]) * 45, 410 - p[1] * 75]), '#e11d48', 2.5);
      GK.txt(c, `${bl('Thời gian', 'Time')}: ${GK.fmt(t, 1)} / ${lv.time} s`, 30, 30, { b: 1 }); GK.txt(c, `${bl('Biên độ', 'Amplitude')}: ${GK.fmt(amp, 1)}°`, 30, 58, { b: 1, c: '#e11d48' });
      GK.txt(c, `f₀ = ? · ℓ = 2,5 m`, 940, 30, { a: 'right', s: 15 });
      if (lv.drive) GK.txt(c, `f = ${GK.fmt(sf.v)} Hz`, 940, 58, { a: 'right', b: 1, c: '#2563eb' });
    });
  } });

/* Thí nghiệm mô phỏng cho Chuyên đề học tập Vật lí 11 */
const NF = (x, d = 2) => nf(x, d);
function boxT(g, x, y, w, h, label, col, tc) { // khối chức năng có chữ
  g.fillStyle = col; g.globalAlpha = .16; g.fillRect(x, y, w, h); g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(x, y, w, h);
  txt(g, label, x + w / 2, y + h / 2, tc, 12, 'center', '700');
}

/* ===== 1. Đại bác Newton: chuyển động trong trường hấp dẫn của Trái Đất ===== */
const V1E = 7.9, RE = 6400;
function orbitCalc(p) {
  const r0 = 1 + p.h / RE, u0 = p.v / V1E, vc = V1E / Math.sqrt(r0), ve = vc * Math.SQRT2, e = u0 * u0 / 2 - 1 / r0, hh = r0 * u0, ecc = Math.sqrt(Math.max(0, 1 + 2 * e * hh * hh));
  let cls, rp = null, ra = null, T = null;
  if (e >= -1e-6) cls = 'escape';
  else { const a = -1 / (2 * e); rp = a * (1 - ecc); ra = a * (1 + ecc); T = 2 * Math.PI * Math.pow(a, 1.5) * 807 / 60; cls = rp < 0.995 ? 'crash' : (ecc < 0.03 ? 'circle' : 'ellipse'); }
  return { r0, u0, vc, ve, e, ecc, cls, rp, ra, T };
}
const ORB_TXT = { crash: 'v < v₁: viên đạn rơi xuống mặt đất', circle: 'v = v₁: bay tròn quanh Trái Đất', ellipse: 'v₁ < v < v₂: quỹ đạo elip', escape: 'v ≥ v₂: thoát khỏi Trái Đất' };
SIMS.orbit = { title: 'Đại bác Newton – chuyển động trong trường hấp dẫn', icon: '🛰', desc: 'Thay tốc độ phóng: rơi xuống, bay tròn, quỹ đạo elip hay thoát ra xa',
  build(el) { mkSim(el, { h: 360, params: [{ k: 'v', l: 'Tốc độ phóng v', min: 3, max: 12, step: .1, v: 7.9, u: 'km/s', d: 1 }, { k: 'h', l: 'Độ cao phóng h', min: 0, max: 6400, step: 400, v: 0, u: 'km' }],
    draw(g, S, c) {
      const P = orbitCalc(S.p), a = S.aux, sig = S.p.v + '|' + S.p.h;
      if (a.sig !== sig || (a.lastS !== undefined && S.t < a.lastS - 1e-9)) { a.sig = sig; a.off = S.t; a.t = 0; a.x = 0; a.y = P.r0; a.vx = P.u0; a.vy = 0; a.trail = [[0, P.r0]]; a.st = 'fly'; a.n = 0; }
      a.lastS = S.t; const T = S.t - a.off, dt = .004; let guard = 0;
      while (a.t < T && a.st === 'fly' && guard++ < 6000) {
        let r = Math.hypot(a.x, a.y), ax = -a.x / (r * r * r), ay = -a.y / (r * r * r);
        a.x += a.vx * dt + .5 * ax * dt * dt; a.y += a.vy * dt + .5 * ay * dt * dt; r = Math.hypot(a.x, a.y);
        const bx = -a.x / (r * r * r), by = -a.y / (r * r * r); a.vx += .5 * (ax + bx) * dt; a.vy += .5 * (ay + by) * dt; a.t += dt;
        if (++a.n % 6 === 0) { a.trail.push([a.x, a.y]); if (a.trail.length > 2600) a.trail.shift(); }
        if (r < .985) { a.st = 'crash'; a.trail.push([a.x, a.y]); } else if (r > 13) a.st = 'gone';
      }
      const rv = (P.cls === 'ellipse' || P.cls === 'circle') ? Math.min(8, Math.max(1.3, P.ra * 1.06)) : (P.cls === 'crash' ? Math.max(1.4, P.r0 * 1.15) : 3);
      const U = Math.min(54, (S.h / 2 - 22) / rv, S.w / 2 / (rv + .3)), cx = S.w / 2, cy = S.h / 2 + 4, X = x => cx + x * U, Y = y => cy - y * U;
      // Trái Đất
      const gr = g.createRadialGradient(X(-.3), Y(.3), 4, cx, cy, U); gr.addColorStop(0, '#7dd3fc'); gr.addColorStop(1, '#2563eb'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, U, 0, 7); g.fill();
      g.fillStyle = '#22c55e'; g.beginPath(); g.ellipse(cx - U * .3, cy - U * .2, U * .3, U * .2, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx + U * .35, cy + U * .35, U * .22, U * .15, -.4, 0, 7); g.fill();
      txt(g, 'Trái Đất', cx, cy + U + 14, c.mute, 12, 'center');
      // quỹ đạo tham chiếu (tròn tại độ cao phóng)
      g.strokeStyle = c.grid; g.lineWidth = 1; g.setLineDash([4, 5]); g.beginPath(); g.arc(cx, cy, P.r0 * U, 0, 7); g.stroke(); g.setLineDash([]);
      // vết
      g.strokeStyle = a.st === 'crash' ? c.red : c.amber; g.lineWidth = 2.5; g.beginPath(); a.trail.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.stroke();
      // vật
      dot(g, X(a.x), Y(a.y), 6, a.st === 'crash' ? c.red : '#f97316'); g.strokeStyle = c.ink; g.lineWidth = 1.5; g.beginPath(); g.arc(X(a.x), Y(a.y), 6, 0, 7); g.stroke();
      if (a.st === 'fly') { const r = Math.hypot(a.x, a.y), sp = Math.hypot(a.vx, a.vy); arrow(g, X(a.x), Y(a.y), X(a.x) + a.vx / sp * 34, Y(a.y) - a.vy / sp * 34, c.green, 2.5, 8); arrow(g, X(a.x), Y(a.y), X(a.x) - a.x / r * 30, Y(a.y) + a.y / r * 30, c.red, 2.5, 8); txt(g, 'v', X(a.x) + a.vx / sp * 40, Y(a.y) - a.vy / sp * 40 - 4, c.green, 12, 'center', '800'); txt(g, 'F', X(a.x) - a.x / r * 38, Y(a.y) + a.y / r * 38, c.red, 12, 'center', '800'); }
      txt(g, ORB_TXT[P.cls], 14, 20, P.cls === 'crash' ? c.red : c.blue, 14, 'left', '800');
      txt(g, 'đường đứt nét: quỹ đạo tròn ở độ cao phóng', 14, S.h - 14, c.mute, 11);
    },
    info(S) { const P = orbitCalc(S.p); return `Tốc độ vũ trụ cấp 1 ở độ cao này v₁ = <b>${NF(P.vc, 2)} km/s</b> · cấp 2 v₂ = √2·v₁ = <b>${NF(P.ve, 2)} km/s</b> · v phóng = <b>${NF(S.p.v, 1)} km/s</b> ⇒ ${ORB_TXT[P.cls]}${P.T && P.cls !== 'crash' ? ` · chu kì ≈ <b>${NF(P.T, 0)} phút</b>` : ''}. Lực hấp dẫn đóng vai trò lực hướng tâm.`; } }); } };

/* ===== 2. Cường độ trường hấp dẫn ===== */
SIMS.gfield = { title: 'Cường độ trường hấp dẫn của thiên thể', icon: '🌍', desc: 'g = GM/r²: thay hành tinh, khoảng cách và khối lượng thử',
  build(el) { mkSim(el, { h: 300, static: true, params: [{ k: 'g0', l: 'Thiên thể', v: 9.81, opts: [[9.81, 'Trái Đất (g = 9,81)'], [1.62, 'Mặt Trăng (g = 1,62)'], [3.71, 'Hỏa tinh (g = 3,71)'], [24.79, 'Mộc tinh (g = 24,79)']] }, { k: 'r', l: 'Khoảng cách r tới tâm', min: 1, max: 5, step: .1, v: 2, u: 'R', d: 1 }, { k: 'm', l: 'Khối lượng thử m', min: 1, max: 100, step: 1, v: 10, u: 'kg' }],
    draw(g, S, c) {
      const { g0, r, m } = S.p, gg = g0 / (r * r), Lw = S.w * .5, cx = Lw / 2, cy = S.h / 2, U = Math.min(30, (Lw / 2 - 24) / 5, (S.h / 2 - 22) / 5), X = r * U;
      for (let i = 0; i < 16; i++) { const th = i / 16 * 6.283; line(g, cx + Math.cos(th) * 5.2 * U, cy + Math.sin(th) * 5.2 * U, cx + Math.cos(th) * U, cy + Math.sin(th) * U, c.grid, 1); }
      const gr = g.createRadialGradient(cx - U * .3, cy - U * .3, 3, cx, cy, U); gr.addColorStop(0, '#93c5fd'); gr.addColorStop(1, '#2563eb'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, U, 0, 7); g.fill();
      g.strokeStyle = c.amber; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.beginPath(); g.arc(cx, cy, X, 0, 7); g.stroke(); g.setLineDash([]);
      for (let i = 0; i < 12; i++) { const th = i / 12 * 6.283, L = 6 + 20 * Math.min(1, gg / g0), px = cx + Math.cos(th) * X, py = cy + Math.sin(th) * X; arrow(g, px, py, px - Math.cos(th) * L, py - Math.sin(th) * L, c.red, 2, 7); }
      dot(g, cx + X, cy, 8, '#f97316'); txt(g, 'm', cx + X + 12, cy - 12, c.ink, 12, 'left', '800');
      txt(g, 'các vectơ g hướng vào tâm', cx, S.h - 12, c.mute, 11, 'center');
      // đồ thị g(r)
      const gx = Lw + 40, gy = 34, gw = S.w - gx - 24, gh = S.h - 86; line(g, gx, gy + gh, gx + gw, gy + gh, c.mute, 1.5); line(g, gx, gy, gx, gy + gh, c.mute, 1.5); txt(g, 'r (R)', gx + gw / 2, gy + gh + 30, c.mute, 12, 'center'); txt(g, 'g (N/kg)', gx + 4, gy - 10, c.mute, 12);
      const GX = rr => gx + (rr - 1) / 4 * gw, GY = v => gy + gh - v / g0 * gh; g.strokeStyle = c.blue; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 80; i++) { const rr = 1 + i / 20; i ? g.lineTo(GX(rr), GY(g0 / (rr * rr))) : g.moveTo(GX(rr), GY(g0)); } g.stroke();
      line(g, GX(r), GY(gg), GX(r), gy + gh, c.red, 1, [3, 3]); line(g, gx, GY(gg), GX(r), GY(gg), c.red, 1, [3, 3]); dot(g, GX(r), GY(gg), 7, c.red); txt(g, `g = ${NF(gg, 2)}`, GX(r) + 10, GY(gg) - 12, c.red, 13, 'left', '800');
      for (let k = 1; k <= 5; k++) txt(g, String(k), GX(k), gy + gh + 12, c.mute, 11, 'center');
    },
    info(S) { const { g0, r, m } = S.p, gg = g0 / (r * r); return `g = GM/r² = g₀/(r/R)² = <b>${NF(gg, 2)} N/kg</b> · lực hấp dẫn lên vật m = ${m} kg: F = mg = <b>${NF(m * gg, 1)} N</b> · tăng r gấp đôi thì g giảm 4 lần · ở bề mặt (r = R): g₀ = ${NF(g0, 2)} N/kg`; } }); } };

/* ===== 3. Biến điệu AM – FM ===== */
SIMS.modul = { title: 'Biến điệu biên độ (AM) và biến điệu tần số (FM)', icon: '📻', desc: 'Sóng mang, sóng âm tần và sóng đã biến điệu',
  build(el) { mkSim(el, { h: 360, params: [{ k: 'mode', l: 'Kiểu biến điệu', v: 'am', opts: [['am', 'AM – biến điệu biên độ'], ['fm', 'FM – biến điệu tần số']] }, { k: 'm', l: 'Độ sâu biến điệu m', min: .1, max: 1, step: .05, v: .7, d: 2 }, { k: 'N', l: 'Chu kì sóng mang / 1 chu kì âm tần', min: 6, max: 24, step: 1, v: 14 }, { k: 'fm', l: 'Tần số âm tần f_m', min: 1, max: 5, step: .5, v: 3, u: 'kHz', d: 1 }],
    draw(g, S, c) {
      const { mode, m, N } = S.p, x0 = 70, w = S.w - x0 - 20, rh = 92, beta = 8 * m, ph = S.t * .25;
      const rows = [{ y: 26, t: 'Tín hiệu âm tần', col: c.green }, { y: 26 + rh + 18, t: 'Sóng mang', col: c.blue }, { y: 26 + 2 * (rh + 18), t: mode === 'am' ? 'Sóng AM (đã biến điệu)' : 'Sóng FM (đã biến điệu)', col: c.red }];
      rows.forEach(r => { line(g, x0, r.y + rh / 2, x0 + w, r.y + rh / 2, c.grid, 1); line(g, x0, r.y, x0, r.y + rh, c.mute, 1); txt(g, r.t, x0 + 6, r.y - 6, r.col, 12, 'left', '800'); });
      const msg = u => Math.sin(2 * Math.PI * u), P = 2, pts = 480; // 2 chu kì âm tần trong khung hình
      const plot = (y0, fn, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (let i = 0; i <= pts; i++) { const u = i / pts * P + ph, v = fn(u); const X = x0 + i / pts * w, Y = y0 + rh / 2 - v * (rh / 2 - 8); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); };
      plot(rows[0].y, u => m * msg(u), c.green, 2.5);
      plot(rows[1].y, u => Math.cos(2 * Math.PI * N * u), c.blue, 1.5);
      if (mode === 'am') {
        g.setLineDash([5, 4]); plot(rows[2].y, u => (1 + m * msg(u)) / (1 + m), c.amber, 1.5); plot(rows[2].y, u => -(1 + m * msg(u)) / (1 + m), c.amber, 1.5); g.setLineDash([]);
        plot(rows[2].y, u => (1 + m * msg(u)) / (1 + m) * Math.cos(2 * Math.PI * N * u), c.red, 1.5);
        txt(g, 'đường bao = sóng âm tần', x0 + w - 6, rows[2].y - 6, c.amber, 11, 'right');
      } else plot(rows[2].y, u => Math.cos(2 * Math.PI * N * u + beta * (1 - Math.cos(2 * Math.PI * u))), c.red, 1.5);
      txt(g, 't', x0 + w, rows[2].y + rh + 10, c.mute, 12, 'right');
    },
    info(S) { const { mode, m, fm } = S.p, b = 8 * m; return mode === 'am' ? `AM: biên độ sóng mang thay đổi theo sóng âm tần (độ sâu ${NF(m, 2)}), tần số sóng mang giữ nguyên · băng thông B = 2f<sub>m</sub> = <b>${NF(2 * fm, 1)} kHz</b>` : `FM: tần số sóng mang thay đổi theo sóng âm tần, biên độ không đổi · lấy b ≈ ${NF(b, 1)} thì B = 2(1 + b)f<sub>m</sub> ≈ <b>${NF(2 * (1 + b) * fm, 1)} kHz</b> (rộng hơn AM nhiều lần, đổi lại ít nhiễu)`; } }); } };

/* ===== 4. Lấy mẫu và lượng tử hóa (ADC) ===== */
SIMS.adc = { title: 'Chuyển đổi tương tự – số (ADC)', icon: '🎚', desc: 'Lấy mẫu, lượng tử hóa và mã hóa thành các bit',
  build(el) { mkSim(el, { h: 360, static: true, params: [{ k: 'n', l: 'Số bit mỗi mẫu n', min: 1, max: 5, step: 1, v: 3 }, { k: 'N', l: 'Số mẫu trong mỗi chu kì', min: 4, max: 24, step: 1, v: 12 }],
    draw(g, S, c) {
      const { n, N } = S.p, L = 1 << n, x0 = 50, w = S.w - x0 - 20, y0 = 18, ph = 190, P = 2, my = y0 + ph / 2, A = ph / 2 - 8, sig = u => Math.sin(2 * Math.PI * u + .35);
      const q = v => { const k = Math.round((v + 1) / 2 * (L - 1)); return { k, v: -1 + 2 * k / (L - 1) }; };
      for (let k = 0; k < L; k++) { const v = -1 + 2 * k / (L - 1), y = my - v * A; line(g, x0, y, x0 + w, y, c.grid, 1, [2, 3]); if (L <= 16) txt(g, String(k), x0 - 8, y, c.mute, 10, 'right'); }
      line(g, x0, y0, x0, y0 + ph, c.mute, 1.5); txt(g, 'mức', x0 - 8, y0 - 6, c.mute, 11, 'right');
      g.strokeStyle = c.blue; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i <= 400; i++) { const u = i / 400 * P, X = x0 + i / 400 * w, Y = my - sig(u) * A; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
      const total = Math.round(N * P); g.strokeStyle = c.red; g.lineWidth = 2; g.beginPath(); let bits = '';
      for (let j = 0; j < total; j++) { const u0 = j / N, u1 = (j + 1) / N, qq = q(sig(u0)), X0 = x0 + u0 / P * w, X1 = x0 + Math.min(u1, P) / P * w, Y = my - qq.v * A; j ? g.lineTo(X0, Y) : g.moveTo(X0, Y); g.lineTo(X1, Y); line(g, X0, my - sig(u0) * A, X0, Y, c.amber, 1.5); dot(g, X0, my - sig(u0) * A, 3.5, c.amber); if (j < N) bits += qq.k.toString(2).padStart(n, '0'); }
      g.stroke(); txt(g, 'tín hiệu tương tự', x0 + 8, y0 + ph - 26, c.blue, 12, 'left', '800'); txt(g, 'sau lấy mẫu và lượng tử hóa', x0 + 8, y0 + ph - 10, c.red, 12, 'left', '800');
      // dãy bit của chu kì đầu
      const by = y0 + ph + 34; txt(g, 'tín hiệu số của chu kì đầu:', x0, by - 14, c.mute, 12, 'left'); const maxb = Math.min(bits.length, Math.floor(w / 13)), cw = w / Math.max(maxb, 1);
      g.strokeStyle = c.green; g.lineWidth = 2.5; g.beginPath(); let py = null; for (let i = 0; i < maxb; i++) { const hi = bits[i] === '1', Y = by + (hi ? 10 : 34), X0 = x0 + i * cw, X1 = X0 + cw; if (py === null) g.moveTo(X0, Y); else if (py !== Y) g.lineTo(X0, Y); g.lineTo(X1, Y); py = Y; txt(g, bits[i], X0 + cw / 2, by + 52, c.mute, 10, 'center'); } g.stroke();
      if (maxb < bits.length) txt(g, '…', x0 + w, by + 20, c.mute, 14, 'right');
    },
    info(S) { const { n, N } = S.p, L = 1 << n; return `Số mức L = 2<sup>${n}</sup> = <b>${L}</b> · mỗi mẫu mã hóa <b>${n} bit</b> · nếu tín hiệu 1 kHz thì f<sub>s</sub> = ${N} kHz ⇒ tốc độ bit = <b>${n * N} kbit/s</b> · sai số lượng tử tối đa ≈ <b>${NF(1 / (L - 1), 3)}</b> (so với biên độ 1). Tăng n hoặc số mẫu thì tín hiệu số bám sát tín hiệu gốc hơn nhưng cần nhiều băng thông hơn.`; } }); } };

/* ===== 5. Suy giảm tín hiệu ===== */
SIMS.atten = { title: 'Suy giảm tín hiệu và decibel', icon: '📉', desc: 'Công suất tín hiệu giảm dọc theo cáp, vai trò trạm khuếch đại',
  build(el) { mkSim(el, { h: 340, static: true, params: [{ k: 'L', l: 'Chiều dài tuyến L', min: 1, max: 100, step: 1, v: 60, u: 'km' }, { k: 'al', l: 'Hệ số suy hao α', min: .1, max: 1, step: .05, v: .3, u: 'dB/km', d: 2 }, { k: 'P', l: 'Công suất vào P₁', min: 1, max: 100, step: 1, v: 10, u: 'mW' }, { k: 'sp', l: 'Bộ khuếch đại', v: 0, opts: [[0, 'Không có bộ khuếch đại'], [20, 'Trạm lặp cách nhau 20 km'], [30, 'Trạm lặp cách nhau 30 km']] }],
    draw(g, S, c) {
      const { L, al, P, sp } = S.p, x0 = 60, w = S.w - x0 - 24, pin = 10 * Math.log10(P), TH = -30, seg = sp ? al * Math.min(sp, L) : al * L, loss = sp ? al * (L - sp * (Math.ceil(L / sp) - 1)) : al * L;
      const worst = Math.max(10, Math.ceil((sp ? al * sp : al * L) / 10) * 10 + 10), ytop = 60, gh = 190, Y = d => ytop + (pin + 3 - d) / (worst + 3) * gh, X = l => x0 + l / L * w;
      // cáp
      line(g, x0, 34, x0 + w, 34, c.ink, 4); txt(g, 'máy phát', x0, 14, c.mute, 11, 'left'); txt(g, 'máy thu', x0 + w, 14, c.mute, 11, 'right');
      if (sp) for (let l = sp; l < L; l += sp) { const x = X(l); g.fillStyle = c.green; g.beginPath(); g.moveTo(x - 7, 24); g.lineTo(x - 7, 44); g.lineTo(x + 8, 34); g.closePath(); g.fill(); }
      // trục
      line(g, x0, ytop, x0, ytop + gh, c.mute, 1.5); line(g, x0, ytop + gh, x0 + w, ytop + gh, c.mute, 1.5); txt(g, 'P (dBm)', x0 - 6, ytop - 8, c.mute, 11, 'left'); txt(g, 'khoảng cách (km)', x0 + w / 2, ytop + gh + 30, c.mute, 11, 'center');
      for (let d = Math.ceil(pin / 10) * 10; d >= pin - worst; d -= 10) { const y = Y(d); if (y > ytop - 2 && y < ytop + gh) { line(g, x0, y, x0 + w, y, c.grid, 1, [2, 4]); txt(g, String(d), x0 - 6, y, c.mute, 10, 'right'); } }
      if (TH >= pin - worst) { line(g, x0, Y(TH), x0 + w, Y(TH), c.amber, 1.5, [6, 4]); txt(g, 'ngưỡng thu giả định −30 dBm', x0 + w - 4, Y(TH) - 8, c.amber, 11, 'right'); }
      g.strokeStyle = c.red; g.lineWidth = 3; g.beginPath(); const step = sp || L; let first = true;
      for (let s = 0; s * step < L; s++) { const a = s * step, b = Math.min(L, a + step); if (!first) { } g.moveTo(X(a), Y(pin)); g.lineTo(X(b), Y(pin - al * (b - a))); first = false; } g.stroke();
      const pout = pin - loss; dot(g, X(L), Y(pout), 7, c.red); txt(g, `${NF(pout, 1)} dBm`, X(L) - 10, Y(pout) - 14, c.red, 13, 'right', '800');
      for (let l = 0; l <= L; l += Math.max(10, Math.round(L / 6 / 10) * 10)) txt(g, String(l), X(l), ytop + gh + 12, c.mute, 10, 'center');
    },
    info(S) { const { L, al, P, sp } = S.p, loss = sp ? al * (L - sp * (Math.ceil(L / sp) - 1)) : al * L, pin = 10 * Math.log10(P), pout = pin - loss, pm = P * Math.pow(10, -loss / 10); return `Suy giảm trên đoạn cuối = α·l = <b>${NF(loss, 1)} dB</b> (P giảm ${NF(Math.pow(10, loss / 10), 1)} lần) · P₁ = ${P} mW = ${NF(pin, 1)} dBm ⇒ P₂ = P₁·10<sup>−dB/10</sup> = <b>${NF(pm, 4)} mW</b> = <b>${NF(pout, 1)} dBm</b> · ${pout < -30 ? 'tín hiệu quá yếu (dưới ngưỡng thu giả định): cần thêm bộ khuếch đại' : 'tín hiệu còn đủ mạnh để thu'}`; } }); } };

/* ===== 6. Cảm biến điện trở + mạch chia áp ===== */
const sensorR = (type, x) => type === 'ldr' ? 1000 * Math.pow(Math.max(1, x), -1.5) : type === 'ntc' ? 10 * Math.exp(3950 * (1 / (x + 273.15) - 1 / 298.15)) : .5 * Math.exp(x / 25);
SIMS.sensor = { title: 'Cảm biến điện trở và mạch chia áp', icon: '🌡', desc: 'Quang điện trở, NTC, PTC: điện trở đổi thành điện áp',
  build(el) { mkSim(el, { h: 330, static: true, params: [{ k: 'type', l: 'Loại cảm biến', v: 'ldr', opts: [['ldr', 'Quang điện trở (LDR)'], ['ntc', 'Nhiệt điện trở NTC'], ['ptc', 'Nhiệt điện trở PTC']] }, { k: 'x', l: 'Cường độ sáng (%) hoặc nhiệt độ (°C)', min: 1, max: 100, step: 1, v: 40 }, { k: 'R', l: 'Điện trở R nối tiếp', min: 1, max: 100, step: 1, v: 10, u: 'kΩ' }, { k: 'E', l: 'Nguồn ℰ', min: 3, max: 12, step: 1, v: 5, u: 'V' }],
    draw(g, S, c) {
      const { type, x, R, E } = S.p, RS = sensorR(type, x), UR = E * R / (R + RS), US = E - UR, ldr = type === 'ldr';
      const x0 = 40, x1 = Math.min(230, S.w * .42), y0 = 60, y1 = 250; g.strokeStyle = c.mute; g.lineWidth = 3; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
      g.fillStyle = '#fff'; g.fillRect(x0 - 14, (y0 + y1) / 2 - 22, 28, 44); g.strokeStyle = '#1c2333'; g.lineWidth = 2; g.strokeRect(x0 - 14, (y0 + y1) / 2 - 22, 28, 44); txt(g, `${E} V`, x0, (y0 + y1) / 2, '#1c2333', 11, 'center', '700');
      g.fillStyle = '#fff'; g.fillRect((x0 + x1) / 2 - 30, y0 - 13, 60, 26); g.strokeRect((x0 + x1) / 2 - 30, y0 - 13, 60, 26); txt(g, `R = ${R} kΩ`, (x0 + x1) / 2, y0, '#1c2333', 11, 'center', '700');
      g.fillStyle = ldr ? '#fef3c7' : '#fee2e2'; g.fillRect((x0 + x1) / 2 - 36, y1 - 13, 72, 26); g.strokeRect((x0 + x1) / 2 - 36, y1 - 13, 72, 26); txt(g, (ldr ? 'LDR ' : type === 'ntc' ? 'NTC ' : 'PTC ') + NF(RS, RS < 10 ? 2 : 1), (x0 + x1) / 2, y1, '#1c2333', 11, 'center', '700');
      txt(g, ldr ? '☀' : '🌡', (x0 + x1) / 2 + 52, y1, c.amber, 20, 'center');
      txt(g, `U_R = ${NF(UR, 2)} V`, (x0 + x1) / 2, y0 + 30, c.blue, 13, 'center', '800'); txt(g, `U_RS = ${NF(US, 2)} V`, (x0 + x1) / 2, y1 - 30, c.red, 13, 'center', '800');
      // đồ thị R_S theo x (log)
      const gx = x1 + 70, gy = 40, gw = S.w - gx - 24, gh = 220; if (gw < 80) return;
      let lo = 1e9, hi = 0; for (let i = 1; i <= 100; i++) { const r = sensorR(type, i); lo = Math.min(lo, r); hi = Math.max(hi, r); } const ll = Math.log10(lo), lh = Math.log10(hi);
      line(g, gx, gy + gh, gx + gw, gy + gh, c.mute, 1.5); line(g, gx, gy, gx, gy + gh, c.mute, 1.5); txt(g, 'R_S (kΩ, thang log)', gx + 4, gy - 10, c.mute, 12); txt(g, ldr ? 'ánh sáng (%)' : 'nhiệt độ (°C)', gx + gw, gy + gh + 14, c.mute, 12, 'right');
      const GX = i => gx + (i - 1) / 99 * gw, GY = r => gy + gh - (Math.log10(r) - ll) / (lh - ll) * gh; g.strokeStyle = c.purple; g.lineWidth = 3; g.beginPath(); for (let i = 1; i <= 100; i++) i > 1 ? g.lineTo(GX(i), GY(sensorR(type, i))) : g.moveTo(GX(i), GY(sensorR(type, i))); g.stroke();
      line(g, GX(x), GY(RS), GX(x), gy + gh, c.red, 1, [3, 3]); line(g, gx, GY(RS), GX(x), GY(RS), c.red, 1, [3, 3]); dot(g, GX(x), GY(RS), 7, c.red);
    },
    info(S) { const { type, x, R, E } = S.p, RS = sensorR(type, x), UR = E * R / (R + RS); const t = type === 'ldr' ? 'Ánh sáng càng mạnh thì R<sub>S</sub> càng nhỏ' : type === 'ntc' ? 'NTC: nhiệt độ tăng thì R<sub>S</sub> giảm' : 'PTC: nhiệt độ tăng thì R<sub>S</sub> tăng'; return `R<sub>S</sub> = <b>${NF(RS, 2)} kΩ</b> · U<sub>R</sub> = ℰR/(R + R<sub>S</sub>) = <b>${NF(UR, 2)} V</b> · U<sub>RS</sub> = <b>${NF(E - UR, 2)} V</b> · ${t}. Mỗi giá trị kích thích cho một điện áp ra khác nhau (đồ thị mô hình minh họa, không phải số liệu của linh kiện cụ thể).`; } }); } };

/* ===== 7. Op-amp so sánh và thiết bị đầu ra ===== */
const VCC = 12;
SIMS.opamp = { title: 'Op-amp làm bộ so sánh và thiết bị đầu ra', icon: '🔺', desc: 'So sánh U₊ với U₋, điều khiển relay hoặc LED',
  build(el) { mkSim(el, { h: 330, static: true, params: [{ k: 'up', l: 'Điện áp chân vào không đảo U₊', min: -10, max: 10, step: .1, v: 3, u: 'V', d: 1 }, { k: 'un', l: 'Điện áp chân vào đảo U₋ (ngưỡng U₀)', min: -10, max: 10, step: .1, v: 2, u: 'V', d: 1 }, { k: 'dev', l: 'Thiết bị đầu ra', v: 'rd', opts: [['rd', 'Relay có diode'], ['r', 'Relay không diode'], ['led', 'LED nối tiếp điện trở 500 Ω']] }],
    draw(g, S, c) {
      const { up, un, dev } = S.p, d = up - un, Ur = Math.max(-VCC, Math.min(VCC, 1e5 * d)), x0 = 130, y0 = 140;
      // tam giác op-amp
      g.fillStyle = c.purple; g.globalAlpha = .12; g.beginPath(); g.moveTo(x0 + 40, y0 - 70); g.lineTo(x0 + 40, y0 + 70); g.lineTo(x0 + 190, y0); g.closePath(); g.fill(); g.globalAlpha = 1; g.strokeStyle = c.purple; g.lineWidth = 3; g.stroke();
      txt(g, '−', x0 + 52, y0 - 38, c.ink, 20, 'left', '800'); txt(g, '+', x0 + 52, y0 + 38, c.ink, 20, 'left', '800');
      line(g, x0 - 20, y0 - 38, x0 + 40, y0 - 38, c.ink, 2); line(g, x0 - 20, y0 + 38, x0 + 40, y0 + 38, c.ink, 2); line(g, x0 + 190, y0, x0 + 240, y0, c.ink, 2);
      txt(g, `U₋ = ${NF(un, 1)} V`, x0 - 24, y0 - 38, c.blue, 12, 'right', '800'); txt(g, `U₊ = ${NF(up, 1)} V`, x0 - 24, y0 + 38, c.blue, 12, 'right', '800');
      txt(g, `+V_cc = ${VCC} V`, x0 + 100, y0 - 82, c.mute, 11, 'center'); txt(g, `−V_cc = −${VCC} V`, x0 + 100, y0 + 86, c.mute, 11, 'center');
      const hi = Ur > 0; txt(g, `U_ra = ${NF(Ur, 1)} V`, x0 + 215, y0 + 24, hi ? c.green : (Ur < 0 ? c.red : c.mute), 13, 'center', '800');
      txt(g, d > 0 ? 'U₊ > U₋ ⇒ đầu ra mức cao' : d < 0 ? 'U₊ < U₋ ⇒ đầu ra mức thấp' : 'U₊ = U₋ ⇒ U_ra = 0', x0 + 100, 22, d > 0 ? c.green : d < 0 ? c.red : c.mute, 13, 'center', '800');
      // thiết bị đầu ra
      const dx = x0 + 330, dy = y0;
      if (dev === 'led') {
        const I = Math.max(0, (Ur - 2) / .5), on = Ur > 2; // mA
        line(g, x0 + 240, y0, dx, y0, c.ink, 2); g.fillStyle = '#fff'; g.fillRect(dx - 30, y0 - 11, 60, 22); g.strokeStyle = '#1c2333'; g.lineWidth = 2; g.strokeRect(dx - 30, y0 - 11, 60, 22); txt(g, '500 Ω', dx, y0, '#1c2333', 11, 'center', '700');
        line(g, dx + 30, y0, dx + 60, y0, c.ink, 2); if (on) { const gr = g.createRadialGradient(dx + 80, y0, 3, dx + 80, y0, 44); gr.addColorStop(0, 'rgba(239,68,68,.7)'); gr.addColorStop(1, 'rgba(239,68,68,0)'); g.fillStyle = gr; g.beginPath(); g.arc(dx + 80, y0, 44, 0, 7); g.fill(); }
        dot(g, dx + 80, y0, 15, on ? '#ef4444' : '#cbd5e1'); g.strokeStyle = c.ink; g.lineWidth = 2; g.beginPath(); g.arc(dx + 80, y0, 15, 0, 7); g.stroke(); txt(g, 'LED', dx + 80, y0 + 30, c.mute, 11, 'center');
        txt(g, on ? `LED sáng, I ≈ ${NF(I, 0)} mA` : 'LED tắt', dx + 20, y0 + 62, on ? c.green : c.mute, 13, 'center', '800');
      } else {
        const closed = dev === 'rd' ? Ur > 1 : Math.abs(Ur) > 1;
        line(g, x0 + 240, y0, dx - 40, y0, c.ink, 2); if (dev === 'rd') { g.fillStyle = c.ink; g.beginPath(); g.moveTo(dx - 40, y0 - 9); g.lineTo(dx - 40, y0 + 9); g.lineTo(dx - 24, y0); g.closePath(); g.fill(); line(g, dx - 24, y0 - 9, dx - 24, y0 + 9, c.ink, 2.5); line(g, dx - 24, y0, dx - 12, y0, c.ink, 2); txt(g, 'diode', dx - 32, y0 - 20, c.mute, 10, 'center'); } else line(g, dx - 40, y0, dx - 12, y0, c.ink, 2);
        g.fillStyle = closed ? '#bbf7d0' : '#e2e8f0'; g.fillRect(dx - 12, y0 - 14, 50, 28); g.strokeStyle = c.ink; g.lineWidth = 2; g.strokeRect(dx - 12, y0 - 14, 50, 28); txt(g, 'cuộn dây', dx + 13, y0, '#1c2333', 10, 'center', '700');
        // tiếp điểm + đèn tải
        const sx = dx + 20, sy = y0 + 66; line(g, sx - 20, sy, sx - 6, sy, c.ink, 2); line(g, sx + 26, sy, sx + 50, sy, c.ink, 2); line(g, sx - 6, sy, closed ? sx + 26 : sx + 22, closed ? sy : sy - 22, closed ? c.green : c.red, 3); bulb(g, sx + 66, sy, closed ? 1 : 0, c); txt(g, 'tiếp điểm relay', sx + 4, sy + 24, c.mute, 10, 'center');
        txt(g, closed ? 'relay đóng ⇒ đèn sáng' : 'relay ngắt ⇒ đèn tắt', dx + 40, y0 + 130, closed ? c.green : c.mute, 13, 'center', '800');
      }
    },
    info(S) { const { up, un, dev } = S.p, d = up - un, Ur = Math.max(-VCC, Math.min(VCC, 1e5 * d)); const dv = dev === 'rd' ? 'relay chỉ đóng khi U_ra dương' : dev === 'r' ? 'không có diode nên U_ra âm hay dương đều làm relay đóng' : 'điện trở nối tiếp giới hạn dòng qua LED còn khoảng (12 − 2)/500 = 20 mA'; return `Với K = 10<sup>5</sup>: K(U₊ − U₋) = <b>${NF(1e5 * d, 0)} V</b> ⇒ bị giới hạn bởi nguồn nên U<sub>ra</sub> = <b>${NF(Ur, 1)} V</b> · chỉ cần U₊ lệch U₋ cỡ 0,1 mV là đầu ra đã bão hòa · ${dv}.`; } }); } };

/* ===== 8. Mạch tự động dùng cảm biến ===== */
const APPS = {
  light: { name: 'đèn', Rs: x => 1000 * Math.pow(Math.max(1, x), -1.5), Us: (E, R, Rs) => E * Rs / (R + Rs), q: x => `ánh sáng ${NF(Math.max(1, x), 0)} %` },
  gas: { name: 'còi', Rs: x => 40 / Math.pow(1 + x * 10 / 100, 1.5), Us: (E, R, Rs) => E * R / (Rs + R), q: x => `khí ${NF(x * 10, 0)} ppm` },
  heat: { name: 'lò sưởi', Rs: x => 10 * Math.exp(3950 * (1 / (x * .4 + 273.15) - 1 / 298.15)), Us: (E, R, Rs) => E * Rs / (R + Rs), q: x => `nhiệt độ ${NF(x * .4, 1)} °C` }
};
SIMS.auto = { title: 'Mạch tự động: đèn, báo khí, lò sưởi', icon: '🏠', desc: 'Cảm biến → op-amp so sánh với ngưỡng U₀ → relay/còi → thiết bị',
  build(el) { mkSim(el, { h: 360, static: true, params: [{ k: 'app', l: 'Ứng dụng', v: 'light', opts: [['light', 'Tự động chiếu sáng (quang điện trở thay R₂)'], ['gas', 'Cảnh báo rò rỉ khí (cảm biến khí thay R₁)'], ['heat', 'Tự bật lò sưởi (NTC thay R₂)']] }, { k: 'x', l: 'Kích thích (ánh sáng / nồng độ khí / nhiệt độ)', min: 0, max: 100, step: 1, v: 15 }, { k: 'U0', l: 'Ngưỡng U₀ (đặt bằng biến trở)', min: .5, max: 11.5, step: .1, v: 6, u: 'V', d: 1 }],
    draw(g, S, c) {
      const { app, x, U0 } = S.p, A = APPS[app], E = 12, R = 10, Rs = A.Rs(x), Us = A.Us(E, R, Rs), on = Us > U0, bw = Math.max(86, Math.min(130, (S.w - 60) / 4 - 22)), gap = (S.w - 40 - 4 * bw) / 3, by = 26, bh = 56;
      const labels = [app === 'gas' ? 'Cảm biến khí' : app === 'light' ? 'Quang điện trở' : 'NTC', 'Op-amp so sánh', app === 'gas' ? 'Còi' : 'Relay', app === 'light' ? 'Bóng đèn' : app === 'gas' ? 'Báo động' : 'Lò sưởi'], cols = [c.amber, c.purple, c.blue, on ? c.green : c.mute];
      labels.forEach((t, i) => { const bx = 20 + i * (bw + gap); boxT(g, bx, by, bw, bh, t, cols[i], c.ink); if (i < 3) arrow(g, bx + bw + 2, by + bh / 2, bx + bw + gap - 2, by + bh / 2, c.mute, 2, 7); });
      txt(g, `R_S = ${NF(Rs, 1)} kΩ`, 20 + bw / 2, by + bh + 14, c.amber, 12, 'center', '800'); txt(g, `U_s = ${NF(Us, 2)} V`, 20 + (bw + gap) + bw / 2, by + bh + 14, c.purple, 12, 'center', '800'); txt(g, `U₀ = ${NF(U0, 1)} V`, 20 + (bw + gap) + bw / 2, by + bh + 30, c.blue, 12, 'center', '800');
      txt(g, on ? 'U_s > U₀ ⇒ U_ra mức cao' : 'U_s < U₀ ⇒ U_ra mức thấp', 20 + 2 * (bw + gap) + bw / 2, by + bh + 14, on ? c.green : c.red, 12, 'center', '800');
      // hình thiết bị
      const dx = 20 + 3 * (bw + gap) + bw / 2, dy = by + bh + 80;
      if (app === 'light') { bulb(g, dx, dy, on ? 1 : 0, c); } else if (app === 'gas') { dot(g, dx, dy, 16, on ? '#ef4444' : '#cbd5e1'); if (on) for (let k = 1; k <= 3; k++) { g.strokeStyle = '#ef4444'; g.globalAlpha = 1 - k * .22; g.lineWidth = 2.5; g.beginPath(); g.arc(dx, dy, 16 + k * 11, -.9, .9); g.stroke(); g.beginPath(); g.arc(dx, dy, 16 + k * 11, 3.14 - .9, 3.14 + .9); g.stroke(); } g.globalAlpha = 1; }
      else { g.fillStyle = on ? '#f97316' : '#cbd5e1'; g.fillRect(dx - 26, dy - 16, 52, 32); g.strokeStyle = c.ink; g.lineWidth = 2; g.strokeRect(dx - 26, dy - 16, 52, 32); for (let k = -2; k <= 2; k++) line(g, dx + k * 9, dy - 12, dx + k * 9, dy + 12, c.ink, 1.5); if (on) for (let k = -1; k <= 1; k++) line(g, dx + k * 14, dy - 22, dx + k * 14 + 4, dy - 34, '#f97316', 2.5); }
      txt(g, `${A.q(x)}`, 20 + bw / 2, dy + 8, c.ink, 12, 'center', '800');
      // đồ thị U_s theo kích thích
      const gx = 60, gy = by + bh + 130, gw = S.w - gx - 30, gh = S.h - gy - 28; if (gh < 50) return; line(g, gx, gy + gh, gx + gw, gy + gh, c.mute, 1.5); line(g, gx, gy, gx, gy + gh, c.mute, 1.5); txt(g, 'U_s (V)', gx + 4, gy - 8, c.mute, 11); txt(g, 'kích thích →', gx + gw, gy + gh + 14, c.mute, 11, 'right');
      const GX = i => gx + i / 100 * gw, GY = v => gy + gh - v / E * gh; g.strokeStyle = c.purple; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 100; i++) { const v = A.Us(E, R, A.Rs(i)); i ? g.lineTo(GX(i), GY(v)) : g.moveTo(GX(i), GY(v)); } g.stroke();
      line(g, gx, GY(U0), gx + gw, GY(U0), c.blue, 1.5, [6, 4]); txt(g, 'U₀', gx + gw - 4, GY(U0) - 8, c.blue, 12, 'right', '800'); dot(g, GX(x), GY(Us), 7, on ? c.green : c.red);
    },
    info(S) { const { app, x, U0 } = S.p, A = APPS[app], Rs = A.Rs(x), Us = A.Us(12, 10, Rs), on = Us > U0; const dev = app === 'light' ? 'đèn' : app === 'gas' ? 'còi' : 'lò sưởi'; return `ℰ = 12 V, R = 10 kΩ · ${A.q(x)} ⇒ R<sub>S</sub> = ${NF(Rs, 1)} kΩ ⇒ U<sub>s</sub> = <b>${NF(Us, 2)} V</b> ${on ? '&gt;' : '&lt;'} U₀ = ${NF(U0, 1)} V ⇒ <b>${dev} ${on ? 'BẬT' : 'TẮT'}</b>. Kéo thanh trượt để tìm điểm chuyển, rồi đổi ngưỡng U₀ để thấy mạch đổi trạng thái sớm hay muộn hơn.`; } }); } };

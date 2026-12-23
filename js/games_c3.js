/* =================== CHƯƠNG III. ĐIỆN TRƯỜNG =================== */

/* Bài 1 – Bi-a điện tích */
gk('g31', { lesson: '3.1', icon: '🎱', title: 'Bi-a điện tích', desc: 'Đặt các điện tích cố định để lực Coulomb bẻ cong đường đi của viên bi mang điện vào lỗ.',
  en: ['Charge billiards', 'Place fixed charges so the Coulomb force curves the charged puck into the hole.'],
  tip: '<p>F = k|q₁q₂|/r². Cùng dấu thì đẩy, trái dấu thì hút; lực giảm nhanh khi khoảng cách tăng (tỉ lệ nghịch với r²).</p><p class="en2">Like charges repel, unlike attract; F ∝ 1/r².</p>',
  levels: [
    { q: 1, goal: [820, 110], walls: [], max: 2, vi: 'Viên bi mang điện <b>dương</b> lăn sang phải. Đặt tối đa 2 điện tích để bi vào lỗ ở góc trên. Chọn dấu điện tích rồi bấm lên bàn để đặt.', en: 'The puck is positive. Place up to 2 charges to steer it into the hole.' },
    { q: 1, goal: [820, 380], walls: [[560, 300, 30, 180]], max: 2, vi: 'Lỗ ở dưới, có bức tường chắn. Đừng để bi chạm tường!', en: 'The hole is low and a wall blocks the way. Do not hit the wall!' },
    { q: -1, goal: [840, 240], walls: [[470, 150, 30, 180]], max: 3, vi: 'Bi mang điện <b>âm</b>. Bức tường chắn ngay giữa: hãy cho bi vòng qua.', en: 'The puck is negative. Curve it around the wall in the middle.' },
    { q: 1, goal: [140, 90], walls: [[380, 0, 30, 200]], max: 3, vi: 'Lỗ nằm ở <b>phía sau</b> điểm xuất phát. Phải làm bi quay đầu.', en: 'The hole is behind the start. Make the puck turn back.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, K = 3.2e6, start = [90, 240], v0 = [170, 0]; let Qs = [], sign = 1, run = false, P, V, tr = [], tt = 0;
    const bP = ui.btn('⊕ ' + bl('Đặt dương', 'Place +'), () => { sign = 1; bP.classList.remove('ghost'); bN.classList.add('ghost'); });
    const bN = ui.btn('⊖ ' + bl('Đặt âm', 'Place −'), () => { sign = -1; bN.classList.remove('ghost'); bP.classList.add('ghost'); }, 'ghost');
    ui.btn('🗑 ' + bl('Xóa hết', 'Clear'), () => { Qs = []; run = false; tr = []; ui.msg(''); }, 'ghost');
    ui.btn('▶ ' + bl('Bắn', 'Shoot'), () => { if (run) return; ui.attempt(); run = true; P = start.slice(); V = v0.slice(); tr = []; tt = 0; ui.msg(''); });
    ui.cv.onclick = e => { if (run || ui.won) return; const p = ui.pt(e); const hit = Qs.findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 20); if (hit >= 0) { Qs.splice(hit, 1); return; } if (Qs.length >= lv.max) return ui.info(bl(`Chỉ được đặt ${lv.max} điện tích. Bấm vào điện tích để gỡ.`, `Max ${lv.max} charges. Click one to remove it.`)); Qs.push([p[0], p[1], sign]); };
    const acc = p => { let ax = 0, ay = 0; Qs.forEach(q => { const dx = p[0] - q[0], dy = p[1] - q[1], r2 = dx * dx + dy * dy + 400, r = Math.sqrt(r2), f = K * lv.q * q[2] / r2; ax += f * dx / r; ay += f * dy / r; }); return [ax, ay]; };
    const inWall = p => lv.walls.some(w => p[0] > w[0] - 10 && p[0] < w[0] + w[2] + 10 && p[1] > w[1] - 10 && p[1] < w[1] + w[3] + 10);
    ui.loop(dt => {
      if (run) {
        for (let k = 0; k < 20; k++) { const h = dt / 20, a = acc(P); V[0] += a[0] * h; V[1] += a[1] * h; const sp = Math.hypot(V[0], V[1]); if (sp > 900) { V[0] *= 900 / sp; V[1] *= 900 / sp; } P[0] += V[0] * h; P[1] += V[1] * h; tt += h;
          if (Math.hypot(P[0] - lv.goal[0], P[1] - lv.goal[1]) < 26) { run = false; ui.win(bl(`Vào lỗ với ${Qs.length} điện tích!`, `In with ${Qs.length} charge(s)!`)); break; }
          if (inWall(P) || P[0] < 0 || P[0] > W || P[1] < 0 || P[1] > H || tt > 14) { run = false; ui.lose(bl('Trượt rồi! Thử đổi vị trí hoặc dấu điện tích.', 'Missed! Move the charges or change their signs.')); break; }
          if (Qs.some(q => Math.hypot(q[0] - P[0], q[1] - P[1]) < 16)) { run = false; ui.lose(bl('Bi va vào điện tích cố định.', 'The puck hit a fixed charge.')); break; } }
        tr.push(P.slice()); if (tr.length > 1500) tr.shift();
      }
      GK.bg(c, W, H, '#14532d', '#166534'); GK.rect(c, 6, 6, W - 12, H - 12, null, '#713f12', 0, 12);
      // trường: mũi tên nhỏ chỉ lực lên bi tại lưới
      if (Qs.length) for (let x = 40; x < W; x += 60) for (let y = 40; y < H; y += 60) { const a = acc([x, y]), m = Math.hypot(a[0], a[1]); if (m < 1) continue; const L = Math.min(24, 6 + Math.log(1 + m) * 2.2); GK.arrow(c, x, y, a[0] / m * L, a[1] / m * L, '#bbf7d088', null, 1.5); }
      lv.walls.forEach(w => GK.rect(c, w[0], w[1], w[2], w[3], '#a16207', '#713f12', 4));
      GK.circ(c, lv.goal[0], lv.goal[1], 26, '#020617', '#fde047', 3);
      if (tr.length > 1) GK.line(c, tr, '#fde04799', 2);
      Qs.forEach(q => { GK.circ(c, q[0], q[1], 16, q[2] > 0 ? '#ef4444' : '#3b82f6', '#fff', 2); GK.txt(c, q[2] > 0 ? '+' : '−', q[0], q[1] + 8, { a: 'center', b: 1, s: 24, c: '#fff' }); });
      const p = run ? P : start, col = lv.q > 0 ? '#fca5a5' : '#93c5fd'; GK.circ(c, p[0], p[1], 13, col, '#fff', 2); GK.txt(c, lv.q > 0 ? '+' : '−', p[0], p[1] + 6, { a: 'center', b: 1, s: 18, c: '#7f1d1d' });
      const a = acc(p); const m = Math.hypot(a[0], a[1]); if (m > 1) GK.arrow(c, p[0], p[1], a[0] / m * Math.min(90, 20 + m / 15), a[1] / m * Math.min(90, 20 + m / 15), '#fde047', 'F');
      if (!run) GK.arrow(c, start[0] + 16, start[1], 50, 0, '#e2e8f0', 'v₀');
      GK.txt(c, `${bl('Điện tích đã đặt', 'Charges')}: ${Qs.length}/${lv.max}`, 24, 34, { b: 1, c: '#f0fdf4' });
    });
  } });

/* Bài 2 – Giữ giọt dầu (thí nghiệm Millikan) */
gk('g32', { lesson: '3.2', icon: '💧', title: 'Giữ giọt dầu lơ lửng', desc: 'Chỉnh hiệu điện thế giữa hai bản để lực điện cân bằng trọng lực, giữ giọt dầu đứng yên.',
  en: ['Hover the oil drop', 'Adjust the plate voltage so the electric force balances gravity.'],
  tip: '<p>E = U/d, lực điện F = |q|E. Giọt dầu cân bằng khi |q|U/d = mg ⇒ U = mgd/|q|. Điện tích âm cần đổi cực hai bản.</p><p class="en2">qE = mg with E = U/d ⇒ U = mgd/|q|.</p>',
  levels: [
    { n: 2, vi: 'Giọt dầu m = 3,2·10⁻¹⁵ kg mang điện tích q = +2e. Hai bản cách nhau d = 1 cm. Chỉnh U để giữ giọt dầu trong <b>vùng xanh</b> liên tục 4 s.', en: 'm = 3.2·10⁻¹⁵ kg, q = +2e, d = 1 cm. Keep the drop in the green band for 4 s.' },
    { n: 5, vi: 'Giọt dầu khác: q = +5e (m như cũ).', en: 'Another drop: q = +5e.' },
    { n: -3, vi: 'Giọt dầu mang điện <b>âm</b> q = −3e. Nhớ đổi dấu U (bản trên dương).', en: 'A negative drop q = −3e. Reverse the polarity.' },
    { n: 4, n2: 3, vi: 'q = +4e. Giữa chừng giọt dầu sẽ <b>bắt thêm một electron</b>. Phản ứng kịp để giữ nó!', en: 'q = +4e, but midway it captures an electron. React fast!' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, m = 3.2e-15, g = 9.8, d = .01, e = 1.6e-19; let y = 0, vy = 0, n = lv.n, hold = 0, t = 0, changed = false, over = false, flash = 0;
    const sU = ui.slider(bl('U (bản dưới so với bản trên)', 'U (bottom minus top plate)'), -2000, 2000, 10, 0, 'V', v => GK.fmt(v));
    ui.btn('↺ ' + bl('Thả giọt mới', 'New drop'), () => { y = 0; vy = 0; hold = 0; t = 0; n = lv.n; changed = false; over = false; ui.attempt(); ui.msg(''); }, 'ghost'); ui.attempt();
    ui.loop(dt => {
      const top = 80, bot = 400, cy = 240;
      if (!over) {
        t += dt; if (lv.n2 && !changed && t > 7) { changed = true; n = lv.n2; flash = 1.5; hold = 0; }
        const Fe = n * e * sU.v / d, a = 120 * (1 - Fe / (m * g)); vy += (a - 2.5 * vy) * dt; y += vy * dt;
        if (Math.abs(y) < 28) hold += dt; else hold = 0; flash -= dt;
        const need = lv.n2 && !changed ? 99 : 4;
        if (hold >= need) { over = true; ui.win(`U = ${sU.v} V ≈ mgd/|q| = ${GK.fmt(m * g * d / (Math.abs(n) * e), 0)} V.`, null, t < 12 + (lv.n2 ? 7 : 0) ? 3 : t < 25 + (lv.n2 ? 7 : 0) ? 2 : 1); }
        if (cy + y > bot - 12 || cy + y < top + 12) { over = true; ui.lose(bl('Giọt dầu chạm bản kim loại. Bấm "Thả giọt mới".', 'The drop hit a plate. Press "New drop".')); }
      }
      GK.bg(c, W, H, '#f8fafc', '#eef2ff');
      const pos = sU.v >= 0; // bản dưới dương
      GK.rect(c, 200, top - 22, 560, 22, '#94a3b8', '#475569', 4); GK.rect(c, 200, bot, 560, 22, '#94a3b8', '#475569', 4);
      GK.txt(c, sU.v === 0 ? '' : (pos ? '− − − − − − −' : '+ + + + + + +'), 480, top - 5, { a: 'center', b: 1, c: pos ? '#2563eb' : '#dc2626', s: 18 });
      GK.txt(c, sU.v === 0 ? '' : (pos ? '+ + + + + + +' : '− − − − − − −'), 480, bot + 17, { a: 'center', b: 1, c: pos ? '#dc2626' : '#2563eb', s: 18 });
      GK.rect(c, 200, cy - 28, 560, 56, '#bbf7d088');
      if (sU.v !== 0) for (let x = 240; x < 760; x += 80) GK.arrow(c, x, pos ? bot - 10 : top + 10, 0, pos ? -50 : 50, '#a78bfa', null, 1.5);
      const py = cy + y; GK.circ(c, 480, py, 12, flash > 0 ? '#f97316' : '#eab308', '#854d0e', 2); GK.txt(c, n > 0 ? '+' : '−', 480, py + 6, { a: 'center', b: 1, s: 16 });
      const Fe = n * e * sU.v / d, sc = 70 / (m * g);
      GK.arrow(c, 500, py, 0, 70, '#16a34a', 'P'); if (Math.abs(Fe) > 1e-20) GK.arrow(c, 460, py, 0, -Fe * sc, '#e11d48', 'F');
      GK.txt(c, `q = ${n > 0 ? '+' : '−'}${Math.abs(n)}e`, 40, 60, { b: 1, s: 20 }); GK.txt(c, 'm = 3,2·10⁻¹⁵ kg', 40, 90); GK.txt(c, 'd = 1 cm', 40, 118);
      GK.txt(c, `E = U/d = ${GK.sci(Math.abs(sU.v) / d, 2)} V/m`, 40, 146);
      GK.txt(c, `${bl('Giữ được', 'Held')}: ${GK.fmt(hold, 1)} s`, 800, 60, { b: 1, c: '#16a34a' }); GK.txt(c, `t = ${GK.fmt(t, 1)} s`, 800, 90);
      if (flash > 0) GK.txt(c, bl('+1 electron!', '+1 electron!'), 520, py - 20, { b: 1, c: '#f97316', s: 20 });
    });
  } });

/* Bài 3 – Bắn electron */
gk('g33', { lesson: '3.3', icon: '⚡', title: 'Súng bắn electron', desc: 'Chọn hiệu điện thế tăng tốc và hiệu điện thế làm lệch để electron trúng hồng tâm trên màn.',
  en: ['Electron gun', 'Choose the accelerating and deflecting voltages to hit the bullseye on the screen.'],
  tip: '<p>Tăng tốc: eU₁ = ½mv². Giữa hai bản lệch (dài ℓ, cách d) electron bị kéo về bản dương; độ lệch trên màn Y = U₂ℓ(ℓ/2 + D)/(2dU₁). Công lực điện A = qU.</p><p class="en2">eU₁ = ½mv²; deflection Y = U₂ℓ(ℓ/2 + D)/(2dU₁).</p>',
  levels: [
    { u1: 1000, u2: null, Y: 3, vi: 'U₁ = 1000 V cố định. Chỉnh <b>U₂</b> để electron trúng hồng tâm ở Y = +3 cm.', en: 'U₁ = 1000 V. Tune U₂ to hit Y = +3 cm.' },
    { u1: null, u2: 120, Y: 2.4, vi: 'U₂ = 120 V cố định. Chỉnh <b>U₁</b> để trúng hồng tâm ở Y = +2,4 cm.', en: 'U₂ = 120 V. Tune U₁ to hit Y = +2.4 cm.' },
    { u1: null, u2: null, Y: -3.6, vmin: 2.5e7, vi: 'Trúng hồng tâm ở Y = −3,6 cm, đồng thời electron phải bay với tốc độ <b>ít nhất 2,5·10⁷ m/s</b>.', en: 'Hit Y = −3.6 cm with speed at least 2.5·10⁷ m/s.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, l = 8, d = 2, D = 14, S = 30, me = 9.1e-31, e = 1.6e-19; let run = false, s = 0;
    const s1 = ui.slider('U₁', 300, 3000, 50, lv.u1 || 1500, 'V', v => GK.fmt(v)); if (lv.u1) s1.dis(true);
    const s2 = ui.slider(bl('U₂ (bản trên so với bản dưới)', 'U₂ (top minus bottom)'), -500, 500, 5, lv.u2 || 0, 'V', v => GK.fmt(v)); if (lv.u2) s2.dis(true);
    ui.btn('⚡ ' + bl('Bắn', 'Fire'), () => { ui.attempt(); run = true; s = 0; ui.msg(''); });
    const traj = () => { const U1 = s1.v, U2 = s2.v, k = U2 / (4 * d * U1); const yex = k * l * l, tan = 2 * k * l; return { yex, tan, Y: yex + tan * D, hit: Math.abs(yex) >= d / 2 }; };
    const x0 = 160, xp = 230, yc = 230, xs = xp + D * S + l * S;
    ui.loop(dt => {
      GK.bg(c, W, H, '#0b1020', '#111827'); const T = traj(), v = Math.sqrt(2 * e * s1.v / me);
      GK.rect(c, 30, yc - 30, 120, 60, '#334155', '#64748b', 8); GK.txt(c, 'U₁', 90, yc + 6, { a: 'center', b: 1, c: '#e2e8f0' });
      GK.rect(c, xp, yc - d / 2 * S - 10, l * S, 10, s2.v > 0 ? '#ef4444' : s2.v < 0 ? '#3b82f6' : '#64748b'); GK.rect(c, xp, yc + d / 2 * S, l * S, 10, s2.v < 0 ? '#ef4444' : s2.v > 0 ? '#3b82f6' : '#64748b');
      GK.txt(c, s2.v > 0 ? '+' : s2.v < 0 ? '−' : '', xp + l * S / 2, yc - d / 2 * S - 16, { a: 'center', b: 1, c: '#fff', s: 20 });
      GK.rect(c, xs, 20, 12, 420, '#1e293b', '#475569'); const ty = yc - lv.Y * S;
      [18, 12, 6].forEach((r, i) => GK.circ(c, xs + 6, ty, r, ['#fde047', '#f97316', '#dc2626'][i]));
      for (let k = -6; k <= 6; k += 2) GK.txt(c, `${k > 0 ? '+' : ''}${k}`, xs + 22, yc - k * S + 5, { s: 12, c: '#94a3b8' });
      GK.txt(c, 'Y (cm)', xs - 10, 450, { a: 'right', s: 13, c: '#94a3b8' });
      const yAt = x => { const u = (x - xp) / S; if (u <= 0) return 0; if (u <= l) return (s2.v / (4 * d * s1.v)) * u * u; return T.yex + T.tan * (u - l); };
      const xEnd = T.hit ? xp + Math.sqrt(d / 2 / Math.abs(s2.v / (4 * d * s1.v))) * S : xs;
      GK.line(c, [[x0 - 10, yc], ...Array.from({ length: 80 }, (_, i) => { const x = x0 + (xEnd - x0) * i / 79; return [x, yc - yAt(x) * S]; })], '#38bdf855', 1.5, [5, 5]);
      if (run) { s += dt * 400; const x = Math.min(x0 + s, xEnd), y = yc - yAt(x) * S; GK.circ(c, x, y, 7, '#38bdf8', '#e0f2fe');
        if (x > xp && x < xp + l * S && s2.v !== 0) GK.arrow(c, x, y, 0, -Math.sign(s2.v) * 40, '#f472b6', 'F');
        if (x >= xEnd) { run = false; res(T, v); } }
      GK.txt(c, `v = √(2eU₁/m) = ${GK.sci(v, 2)} m/s`, 30, 40, { b: 1, c: '#e2e8f0' }); GK.txt(c, `ℓ = ${l} cm · d = ${d} cm · D = ${D} cm`, 30, 70, { c: '#94a3b8', s: 15 });
      GK.txt(c, `${bl('Hồng tâm', 'Target')}: Y = ${GK.fmt(lv.Y)} cm`, 30, 460, { b: 1, c: '#fde047' });
    });
    function res(T, v) {
      if (T.hit) return ui.lose(bl('Electron đập vào bản lệch! Giảm U₂ hoặc tăng U₁.', 'The electron hit a plate!'));
      if (lv.vmin && v < lv.vmin) return ui.lose(bl(`Tốc độ ${GK.sci(v, 2)} m/s còn nhỏ hơn yêu cầu.`, 'Too slow.'));
      Math.abs(T.Y - lv.Y) <= .15 ? ui.win(`Y = ${GK.fmt(T.Y, 2)} cm.`) : ui.lose(`Y = ${GK.fmt(T.Y, 2)} cm – ${bl('chưa trúng', 'missed')}.`);
    }
  } });

/* Bảng ghép song song – nối tiếp (dùng cho tụ điện và điện trở) */
GK.board = function (ui, o) {
  // o: { tray:[giá trị], unit, kind:'C'|'R', onChange(total, used) }
  const { ctx: c } = ui; const B = [[], [], []]; const used = o.tray.map(() => false); let sel = -1;
  const rows = [150, 240, 330], xL = 300, xR = 900;
  const total = () => { const br = B.filter(b => b.length).map(b => b.map(i => o.tray[i])); if (!br.length) return 0; if (o.kind === 'C') return br.reduce((s, b) => s + 1 / b.reduce((p, v) => p + 1 / v, 0), 0); return 1 / br.reduce((s, b) => s + 1 / b.reduce((p, v) => p + v, 0), 0); };
  ui.cv.onclick = e => {
    if (ui.won) return; const [x, y] = ui.pt(e);
    if (y > 405) { const i = Math.floor((x - 30) / 110); if (i >= 0 && i < o.tray.length && !used[i]) sel = sel === i ? -1 : i; return; }
    for (let r = 0; r < 3; r++) if (Math.abs(y - rows[r]) < 40 && x > xL - 20 && x < xR) {
      const hit = B[r].findIndex((_, j) => Math.abs(x - pos(r, j)) < 40);
      if (hit >= 0 && sel < 0) { used[B[r][hit]] = false; B[r].splice(hit, 1); }
      else if (sel >= 0 && B[r].length < 3) { B[r].push(sel); used[sel] = true; sel = -1; }
      o.onChange && o.onChange(total(), used.filter(Boolean).length); return;
    }
  };
  const pos = (r, j) => { const n = B[r].length; return xL + (xR - xL) * (j + 1) / (n + 1); };
  const sym = (x, y, v, hl) => {
    if (o.kind === 'C') { GK.rect(c, x - 14, y - 26, 28, 52, hl ? '#fef08a' : '#f8fafc'); GK.line(c, [[x - 6, y - 22], [x - 6, y + 22]], '#0f172a', 4); GK.line(c, [[x + 6, y - 22], [x + 6, y + 22]], '#0f172a', 4); }
    else GK.rect(c, x - 30, y - 12, 60, 24, hl ? '#fef08a' : '#fde68a', '#0f172a', 3, 2.5);
    GK.txt(c, `${GK.fmt(v)} ${o.unit}`, x, y - 30, { a: 'center', b: 1, s: 15 });
  };
  return {
    total, used: () => used.filter(Boolean).length, all: () => used.every(Boolean),
    draw() {
      GK.line(c, [[xL - 20, rows[0]], [xL - 20, rows[2]]], '#0f172a', 3); GK.line(c, [[xR, rows[0]], [xR, rows[2]]], '#0f172a', 3);
      rows.forEach((y, r) => { GK.line(c, [[xL - 20, y], [xR, y]], B[r].length ? '#0f172a' : '#cbd5e1', B[r].length ? 3 : 2, B[r].length ? null : [6, 6]); B[r].forEach((i, j) => sym(pos(r, j), y, o.tray[i])); if (!B[r].length) GK.txt(c, bl(`Nhánh ${r + 1} (trống)`, `Branch ${r + 1} (empty)`), (xL + xR) / 2, y - 8, { a: 'center', s: 13, c: '#94a3b8' }); });
      GK.circ(c, xL - 20, 240, 6, '#0f172a'); GK.circ(c, xR, 240, 6, '#0f172a');
      GK.rect(c, 20, 395, 920, 80, '#f1f5f9', '#cbd5e1', 10); GK.txt(c, bl('Khay linh kiện', 'Parts tray'), 30, 389, { s: 13, b: 1, c: '#64748b' });
      o.tray.forEach((v, i) => { const x = 85 + i * 110; if (!used[i]) { if (sel === i) GK.rect(c, x - 45, 418, 90, 52, '#fde047aa', '#ca8a04', 8); sym(x, 448, v); } });
    }
  };
};

/* Bài 4 – Ghép tụ điện */
gk('g34', { lesson: '3.4', icon: '🔋', title: 'Kĩ sư ghép tụ', desc: 'Ghép các tụ điện song song, nối tiếp để được đúng điện dung hoặc đúng năng lượng yêu cầu.',
  en: ['Capacitor engineer', 'Combine capacitors in series and parallel to get the required capacitance or energy.'],
  tip: '<p>Nối tiếp: 1/C = 1/C₁ + 1/C₂ + … Song song: C = C₁ + C₂ + … Năng lượng tụ W = ½CU².</p><p class="en2">Series: 1/C = Σ1/Cᵢ; parallel: C = ΣCᵢ; W = ½CU².</p>',
  levels: [
    { tray: [2, 3, 6], C: 1, all: 1, vi: 'Dùng <b>cả ba</b> tụ 2 µF, 3 µF, 6 µF để được bộ tụ <b>1 µF</b>. Chọn tụ ở khay rồi bấm vào một nhánh để lắp. Các tụ cùng nhánh ghép nối tiếp, các nhánh ghép song song.', en: 'Use all three capacitors to get 1 µF. Same branch = series; different branches = parallel.' },
    { tray: [2, 2, 4], C: 5, all: 1, vi: 'Dùng cả ba tụ để được <b>5 µF</b>.', en: 'Use all three to get 5 µF.' },
    { tray: [3, 6, 4, 12], C: 5, all: 1, vi: 'Dùng cả bốn tụ để được <b>5 µF</b>.', en: 'Use all four to get 5 µF.' },
    { tray: [10, 10, 3, 6], W: 360, U: 12, vi: 'Đèn flash cần năng lượng <b>W = 360 µJ</b> khi nạp ở U = 12 V. Lắp bộ tụ phù hợp (không bắt buộc dùng hết).', en: 'A flash needs W = 360 µJ at U = 12 V. Build a suitable bank (you need not use all).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui;
    const bd = GK.board(ui, { tray: lv.tray, unit: 'µF', kind: 'C' });
    ui.btn('🔌 ' + bl('Kiểm tra', 'Check'), () => {
      ui.attempt(); const C = bd.total(); if (!C) return ui.lose(bl('Chưa lắp tụ nào.', 'No capacitor yet.'));
      if (lv.all && !bd.all()) return ui.lose(bl('Phải dùng tất cả các tụ.', 'Use all capacitors.'));
      if (lv.W) { const Wj = .5 * C * lv.U * lv.U; Math.abs(Wj - lv.W) < 1 ? ui.win(`C = ${GK.fmt(C, 3)} µF, W = ½CU² = ${GK.fmt(Wj, 1)} µJ.`) : ui.lose(`C = ${GK.fmt(C, 3)} µF ⇒ W = ${GK.fmt(Wj, 1)} µJ.`); return; }
      Math.abs(C - lv.C) < .005 ? ui.win(`C = ${GK.fmt(C, 3)} µF.`) : ui.lose(`C = ${GK.fmt(C, 3)} µF ≠ ${lv.C} µF.`);
    });
    ui.loop(() => {
      GK.bg(c, W, H, '#f8fafc', '#f1f5f9'); bd.draw();
      const C = bd.total(); GK.rect(c, 20, 60, 220, 300, '#fff', '#cbd5e1', 12);
      GK.txt(c, bl('Bộ tụ', 'Bank'), 130, 95, { a: 'center', b: 1 }); GK.txt(c, `C = ${GK.fmt(C, 3)} µF`, 130, 150, { a: 'center', b: 1, s: 24, c: '#2563eb' });
      GK.txt(c, lv.W ? `${bl('Cần', 'Need')} W = ${lv.W} µJ` : `${bl('Cần', 'Need')} ${lv.C} µF`, 130, 200, { a: 'center', c: '#b45309', b: 1 });
      if (lv.W) GK.txt(c, `W = ½CU² = ${GK.fmt(.5 * C * lv.U * lv.U, 1)} µJ`, 130, 240, { a: 'center', s: 15 });
      GK.txt(c, bl('Bấm tụ đã lắp để gỡ', 'Click a fitted part to remove'), 130, 330, { a: 'center', s: 13, c: '#64748b' });
    });
  } });

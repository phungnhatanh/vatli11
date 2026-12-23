/* =================== CHƯƠNG IV. DÒNG ĐIỆN, MẠCH ĐIỆN =================== */

/* Bài 1 – Dòng hạt electron */
gk('g41', { lesson: '4.1', icon: '🔬', title: 'Dòng hạt electron', desc: 'Điều khiển tốc độ trôi, tiết diện dây, số electron để ampe kế chỉ đúng cường độ dòng điện.',
  en: ['Electron stream', 'Control drift speed, wire cross-section and charge to make the ammeter read the right current.'],
  tip: '<p>I = Δq/Δt; I = nSve (n: mật độ electron, S: tiết diện, v: tốc độ trôi). Chiều dòng điện ngược chiều chuyển động của electron. Điện lượng q = It.</p><p class="en2">I = Δq/Δt = nSve. Current flows opposite to electron motion.</p>',
  levels: [
    { ty: 'v', S: 1, I: 2, vi: 'Dây đồng (n = 8,5·10²⁸ m⁻³) tiết diện S = 1 mm². Chỉnh <b>tốc độ trôi v</b> của electron để dòng điện <b>I = 2 A</b> (sai số 3%).', en: 'Copper wire, S = 1 mm². Set the drift speed for I = 2 A.' },
    { ty: 'vS', I: 5, vi: 'Chọn <b>tiết diện S và tốc độ v</b> để có I = 5 A, nhưng tốc độ trôi <b>không quá 0,3 mm/s</b>.', en: 'Choose S and v for I = 5 A with v ≤ 0.3 mm/s.' },
    { ty: 'q', N: 2.5e19, t: 2, vi: 'Trong 2 s có 2,5·10¹⁹ electron đi qua tiết diện dây. Chỉnh kim <b>ampe kế</b> về đúng giá trị I.', en: '2.5·10¹⁹ electrons pass in 2 s. Set the ammeter to the right current.' },
    { ty: 't', Q: 2, I: .5, vi: 'Pin sạc dự phòng chứa điện lượng <b>2 A·h</b>, quạt mini dùng dòng 0,5 A. Chọn <b>thời gian</b> quạt chạy cho tới khi hết pin.', en: 'A 2 A·h power bank runs a 0.5 A fan. How long does it last?' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, n = 8.5e28, e = 1.6e-19; let t = 0; const dots = Array.from({ length: 120 }, () => [Math.random(), Math.random()]);
    let sv, sS, sI, st;
    if (lv.ty === 'v' || lv.ty === 'vS') sv = ui.slider('v', .01, 1, .01, .05, 'mm/s', x => GK.fmt(x));
    if (lv.ty === 'vS') sS = ui.slider('S', .5, 2.5, .5, .5, 'mm²', x => GK.fmt(x));
    if (lv.ty === 'q') sI = ui.slider('I', 0, 5, .1, 1, 'A', x => GK.fmt(x, 1));
    if (lv.ty === 't') st = ui.slider('t', .5, 10, .5, 1, bl('giờ', 'h'), x => GK.fmt(x, 1));
    const cur = () => { if (sv) return n * e * ((sS ? sS.v : lv.S) * 1e-6) * sv.v * 1e-3; if (sI) return sI.v; return lv.I; };
    ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => {
      ui.attempt(); const I = cur();
      if (lv.ty === 'v') return Math.abs(I - lv.I) / lv.I < .03 ? ui.win(`I = nSve = ${GK.fmt(I, 2)} A.`) : ui.lose(`I = ${GK.fmt(I, 2)} A.`);
      if (lv.ty === 'vS') return sv.v > .3 ? ui.lose(bl('Tốc độ trôi vượt 0,3 mm/s.', 'Drift speed above 0.3 mm/s.')) : (Math.abs(I - lv.I) / lv.I < .03 ? ui.win(`I = ${GK.fmt(I, 2)} A.`) : ui.lose(`I = ${GK.fmt(I, 2)} A.`));
      if (lv.ty === 'q') { const I0 = lv.N * e / lv.t; return Math.abs(sI.v - I0) < .05 ? ui.win(`I = Ne/t = ${GK.fmt(I0, 2)} A.`) : ui.lose(bl('Chưa đúng. Tính điện lượng q = Ne trước.', 'Not yet. Find q = Ne first.')); }
      const t0 = lv.Q / lv.I; return Math.abs(st.v - t0) < .01 ? ui.win(`t = q/I = ${GK.fmt(t0)} h.`) : ui.lose(bl('Chưa đúng. Nhớ q = It.', 'Not yet. Remember q = It.'));
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#fffbeb', '#fef3c7'); const I = cur(); const Sx = sS ? sS.v : (lv.S || 1); const hh = 60 + Sx * 40, yc = 200;
      GK.rect(c, 40, yc - hh / 2 - 8, 880, hh + 16, '#fb923c', '#9a3412', hh / 2); GK.rect(c, 40, yc - hh / 2, 880, hh, '#fed7aa', null, hh / 2);
      const sp = (sv ? sv.v : (I / 3)) * 260; dots.forEach(d => { d[0] -= sp * dt / 880; if (d[0] < 0) d[0] += 1; GK.circ(c, 50 + d[0] * 860, yc - hh / 2 + 8 + d[1] * (hh - 16), 5, '#2563eb'); });
      GK.line(c, [[480, yc - hh / 2 - 14], [480, yc + hh / 2 + 14]], '#dc2626', 2, [6, 4]); GK.txt(c, bl('tiết diện S', 'cross-section S'), 480, yc + hh / 2 + 34, { a: 'center', s: 14, c: '#dc2626' });
      GK.arrow(c, 600, yc - hh / 2 - 30, 120, 0, '#dc2626', 'I'); GK.arrow(c, 360, yc - hh / 2 - 30, -120, 0, '#2563eb', 'e⁻');
      // ampe kế
      const ax = 780, ay = 390; GK.circ(c, ax, ay, 70, '#fff', '#334155', 4); for (let k = 0; k <= 5; k++) { const a = Math.PI * (1 - k / 5); GK.txt(c, k, ax + 54 * Math.cos(a), ay - 54 * Math.sin(a) + 6, { a: 'center', s: 13 }); }
      const an = Math.PI * (1 - Math.min(I, 5.2) / 5); GK.line(c, [[ax, ay], [ax + 50 * Math.cos(an), ay - 50 * Math.sin(an)]], '#dc2626', 3); GK.txt(c, 'A', ax, ay + 30, { a: 'center', b: 1, s: 22 });
      GK.txt(c, lv.ty === 'q' || lv.ty === 't' ? '' : `I = nSve = ${GK.fmt(I, 2)} A`, 40, 40, { b: 1, s: 20 });
      if (lv.ty === 't') GK.txt(c, `q = 2 A·h · I = 0,5 A`, 40, 40, { b: 1, s: 20 });
      if (lv.ty === 'q') GK.txt(c, `N = 2,5·10¹⁹ e · Δt = 2 s · e = 1,6·10⁻¹⁹ C`, 40, 40, { b: 1, s: 18 });
      GK.txt(c, 'n = 8,5·10²⁸ m⁻³', 40, 380, { s: 16 });
    });
  } });

/* Bài 2 – Thắp sáng đèn: ghép điện trở */
gk('g42', { lesson: '4.2', icon: '💡', title: 'Thắp đèn đúng độ sáng', desc: 'Ghép các điện trở nối tiếp với đèn để đèn sáng bình thường, không tối, không cháy.',
  en: ['Light it right', 'Combine resistors in series with the lamp so it glows normally – not dim, not burnt.'],
  tip: '<p>Đèn (U_đm – P_đm) có R_đ = U²/P, I_đm = P/U. Định luật Ohm: I = U/(R_đ + R_x). Nối tiếp: R = R₁ + R₂; song song: 1/R = 1/R₁ + 1/R₂.</p><p class="en2">R_lamp = U²/P; I = U/(R_lamp + R_x).</p>',
  levels: [
    { U: 12, Ud: 6, Pd: 3, tray: [4, 8, 6, 3], vi: 'Nguồn U = 12 V, đèn 6 V – 3 W. Lắp bộ điện trở R_x (mắc nối tiếp với đèn) để đèn <b>sáng bình thường</b>. Cùng nhánh là nối tiếp, khác nhánh là song song.', en: 'U = 12 V, lamp 6 V – 3 W. Build R_x so the lamp glows normally.' },
    { U: 9, Ud: 6, Pd: 6, tray: [6, 6, 2], vi: 'Nguồn 9 V, đèn 6 V – 6 W.', en: 'U = 9 V, lamp 6 V – 6 W.' },
    { U: 12, Ud: 3, Pd: 1.5, tray: [3, 30, 3, 36], all: 1, vi: 'Nguồn 12 V, đèn 3 V – 1,5 W. Phải dùng <b>tất cả</b> điện trở.', en: 'U = 12 V, lamp 3 V – 1.5 W. Use all resistors.' },
    { U: 24, Ud: 12, Pd: 6, tray: [24, 2, 36, 2, 36], all: 1, vi: 'Nguồn 24 V, đèn 12 V – 6 W. Dùng <b>tất cả</b> điện trở.', en: 'U = 24 V, lamp 12 V – 6 W. Use all resistors.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, Rd = lv.Ud * lv.Ud / lv.Pd, Id = lv.Pd / lv.Ud; let on = false, glow = 0, t = 0;
    const bd = GK.board(ui, { tray: lv.tray, unit: 'Ω', kind: 'R', onChange: () => { on = false; } });
    ui.btn('🔌 ' + bl('Đóng khóa K', 'Close switch'), () => {
      ui.attempt(); on = true; const Rx = bd.total(); const I = lv.U / (Rd + Rx), r = I / Id;
      if (lv.all && !bd.all()) { on = false; return ui.lose(bl('Phải dùng tất cả điện trở.', 'Use all resistors.')); }
      if (Math.abs(r - 1) < .01) ui.win(`R_x = ${GK.fmt(Rx, 2)} Ω, I = ${GK.fmt(I, 3)} A = I_đm.`);
      else ui.lose(`R_x = ${GK.fmt(Rx, 2)} Ω, I = ${GK.fmt(I, 3)} A ${r > 1 ? bl('> I_đm: đèn quá sáng, có thể cháy!', '> rated: too bright!') : bl('< I_đm: đèn sáng yếu.', '< rated: dim.')}`);
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#f8fafc', '#f1f5f9'); bd.draw(); const Rx = bd.total(), I = lv.U / (Rd + Rx), r = on ? I / Id : 0;
      // nguồn + đèn bên trái
      GK.rect(c, 20, 40, 240, 340, '#fff', '#cbd5e1', 12);
      const burnt = on && r > 1.25, lit = on && !burnt; glow += ((lit ? Math.min(r, 1.3) : 0) - glow) * .1;
      if (lit) { const g = c.createRadialGradient(140, 150, 5, 140, 150, 110 * glow); g.addColorStop(0, '#fde047'); g.addColorStop(1, '#fde04700'); c.fillStyle = g; c.fillRect(20, 40, 240, 240); }
      GK.circ(c, 140, 150, 40, burnt ? '#57534e' : lit ? '#fef9c3' : '#e5e7eb', '#334155', 3); GK.line(c, [[125, 165], [133, 135], [147, 165], [155, 135]], burnt ? '#000' : '#b45309', 2);
      if (burnt) GK.txt(c, '💥', 175, 120, { s: 28 });
      GK.txt(c, `${bl('Đèn', 'Lamp')} ${GK.fmt(lv.Ud)} V – ${GK.fmt(lv.Pd)} W`, 140, 220, { a: 'center', b: 1 }); GK.txt(c, `R_đ = ${GK.fmt(Rd, 2)} Ω · I_đm = ${GK.fmt(Id, 3)} A`, 140, 246, { a: 'center', s: 14 });
      GK.txt(c, `${bl('Nguồn', 'Source')} U = ${lv.U} V`, 140, 290, { a: 'center', b: 1, c: '#2563eb' }); GK.txt(c, `R_x = ${GK.fmt(Rx, 2)} Ω`, 140, 325, { a: 'center', b: 1, s: 20, c: '#7c3aed' });
      if (on) GK.txt(c, `I = ${GK.fmt(I, 3)} A`, 140, 360, { a: 'center', b: 1, c: '#dc2626' });
      GK.txt(c, bl('Bộ điện trở R_x (mắc nối tiếp với đèn)', 'Resistor bank R_x (in series with the lamp)'), 600, 60, { a: 'center', b: 1, s: 16 });
    });
  } });

/* Bài 3 – Bộ pin */
gk('g43', { lesson: '4.3', icon: '🔋', title: 'Bậc thầy bộ pin', desc: 'Ghép pin và chọn điện trở mạch ngoài để đạt đúng dòng điện, điện áp hoặc công suất lớn nhất.',
  en: ['Battery master', 'Stack cells and choose the load to reach a target current, voltage or maximum power.'],
  tip: '<p>Định luật Ohm toàn mạch: I = ℰ/(R + r). Điện áp hai cực U = ℰ − Ir. n pin giống nhau ghép nối tiếp: ℰ_b = nℰ, r_b = nr. Công suất mạch ngoài lớn nhất khi R = r_b.</p><p class="en2">I = ℰ/(R + r), U = ℰ − Ir; series cells: nℰ, nr; max load power when R = r.</p>',
  levels: [
    { n: 1, R: null, goal: 'I', val: .25, vi: 'Một pin ℰ = 1,5 V, r = 0,5 Ω. Chọn điện trở R để dòng điện <b>I = 0,25 A</b>.', en: 'One cell (1.5 V, 0.5 Ω). Choose R for I = 0.25 A.' },
    { n: null, R: 8, goal: 'I', val: .6, vi: 'Bóng đèn coi như điện trở R = 8 Ω. Ghép bao nhiêu pin nối tiếp để <b>I = 0,6 A</b>?', en: 'A lamp R = 8 Ω. How many cells in series for I = 0.6 A?' },
    { n: 2, R: null, goal: 'P', vi: 'Bộ 2 pin nối tiếp. Chọn R để <b>công suất tỏa nhiệt trên R lớn nhất</b>.', en: 'Two cells in series. Choose R for maximum power in R.' },
    { n: 3, R: null, goal: 'U', val: 4, vi: 'Bộ 3 pin nối tiếp. Chọn R để vôn kế (mắc hai cực bộ pin) chỉ <b>U = 4 V</b>.', en: 'Three cells in series. Choose R so the terminal voltage is 4 V.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, E = 1.5, r = .5; let on = false, t = 0;
    const sN = ui.slider(bl('Số pin nối tiếp n', 'Cells in series n'), 1, 6, 1, lv.n || 1, '', x => GK.fmt(x)); if (lv.n) sN.dis(true);
    const sR = ui.slider('R', .5, 20, .5, lv.R || 10, 'Ω', x => GK.fmt(x, 1)); if (lv.R) sR.dis(true);
    [sN, sR].forEach(s => s.inp.addEventListener('input', () => on = false));
    ui.btn('🔌 ' + bl('Đóng khóa K', 'Close switch'), () => {
      ui.attempt(); on = true; const Eb = E * sN.v, rb = r * sN.v, R = sR.v, I = Eb / (R + rb), U = Eb - I * rb, P = I * I * R;
      const s = `ℰ_b = ${GK.fmt(Eb)} V, r_b = ${GK.fmt(rb)} Ω, I = ${GK.fmt(I, 3)} A, U = ${GK.fmt(U, 2)} V, P = ${GK.fmt(P, 3)} W`;
      let ok; if (lv.goal === 'I') ok = Math.abs(I - lv.val) < .005; else if (lv.goal === 'U') ok = Math.abs(U - lv.val) < .01; else ok = Math.abs(R - rb) < .01;
      ok ? ui.win(s) : ui.lose(s + (R < rb * .6 ? bl(' · R quá nhỏ, pin nóng lên nhanh (gần đoản mạch)!', ' · R is tiny – near short circuit!') : ''));
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#f0fdf4', '#ecfeff'); const n = sN.v, Eb = E * n, rb = r * n, R = sR.v, I = Eb / (R + rb), U = Eb - I * rb;
      // mạch
      const L = 140, Rt = 760, T = 110, B = 360; GK.line(c, [[L, T], [Rt, T], [Rt, B], [L, B], [L, T]], '#0f172a', 3);
      GK.rect(c, L - 40, 160, 80, 160, '#fff', '#fff'); for (let k = 0; k < n; k++) { const y = 175 + k * (130 / Math.max(n, 1)); GK.line(c, [[L - 26, y], [L + 26, y]], '#0f172a', 3); GK.line(c, [[L - 14, y + 10], [L + 14, y + 10]], '#0f172a', 6); }
      GK.txt(c, `ℰ_b = ${GK.fmt(Eb)} V`, L + 50, 200, { b: 1 }); GK.txt(c, `r_b = ${GK.fmt(rb)} Ω`, L + 50, 228);
      GK.rect(c, 400, T - 16, 120, 32, '#fde68a', '#0f172a', 3, 2.5); GK.txt(c, `R = ${GK.fmt(R, 1)} Ω`, 460, T - 26, { a: 'center', b: 1 });
      GK.circ(c, Rt, 235, 30, '#fff', '#0f172a', 3); GK.txt(c, 'A', Rt, 243, { a: 'center', b: 1, s: 22 }); GK.txt(c, on ? `${GK.fmt(I, 3)} A` : '— A', Rt + 40, 243, { b: 1, c: '#dc2626' });
      GK.line(c, [[L, 400], [L, 430], [460 - 30, 430]], '#64748b', 2); GK.line(c, [[460 + 30, 430], [Rt - 300, 430]], '#64748b', 2); GK.circ(c, 460, 430, 28, '#fff', '#64748b', 3); GK.txt(c, 'V', 460, 438, { a: 'center', b: 1 }); GK.line(c, [[L, B], [L, 400]], '#64748b', 2, [4, 4]); GK.line(c, [[L, T], [80, T], [80, 430], [L, 430]], '#64748b', 2, [4, 4]);
      GK.txt(c, on ? `U = ${GK.fmt(U, 2)} V` : 'U = — V', 510, 438, { b: 1, c: '#2563eb' });
      if (on) { const ph = (t * 80) % 40; for (let x = L + ph; x < Rt; x += 40) GK.circ(c, x, T, 4, '#f59e0b'); }
      GK.rect(c, 800, 300, 140, 150, '#fff', '#cbd5e1', 10); GK.txt(c, bl('Mỗi pin', 'Each cell'), 870, 330, { a: 'center', b: 1 }); GK.txt(c, 'ℰ = 1,5 V', 870, 360, { a: 'center' }); GK.txt(c, 'r = 0,5 Ω', 870, 388, { a: 'center' });
      if (on && R < rb * .6) GK.txt(c, '🔥', L + 40, 250, { s: 34 });
    });
  } });

/* Bài 4 – Cầu chì nhà em */
const APPL = [['🍚', 'Nồi cơm điện', 'Rice cooker', 700], ['🫖', 'Ấm siêu tốc', 'Kettle', 1800], ['❄️', 'Máy lạnh', 'Air conditioner', 1100], ['🧊', 'Tủ lạnh', 'Fridge', 150], ['🌀', 'Quạt', 'Fan', 60], ['📺', 'Tivi', 'TV', 120], ['🧺', 'Máy giặt', 'Washing machine', 500], ['👔', 'Bàn là', 'Iron', 1000], ['🍲', 'Lò vi sóng', 'Microwave', 1200], ['💡', 'Đèn LED (cả nhà)', 'LED lights', 80]];
gk('g44', { lesson: '4.4', icon: '🏠', title: 'Cầu chì nhà em', desc: 'Bật thiết bị sao cho dùng điện nhiều nhất mà không cháy cầu chì; tính điện năng tiêu thụ.',
  en: ['Home fuse challenge', 'Switch on appliances for the most power without blowing the fuse; work out the energy used.'],
  tip: '<p>Công suất P = UI ⇒ I = P/U (U = 220 V). Các thiết bị trong nhà mắc song song: P = P₁ + P₂ + … Điện năng A = Pt (1 kWh = 3,6·10⁶ J).</p><p class="en2">I = P/U; total power is the sum; energy A = Pt.</p>',
  levels: [
    { fuse: 10, req: [0, 3, 5, 4], vi: 'Cầu chì 10 A, điện áp 220 V. Nồi cơm, tủ lạnh, tivi, quạt đang chạy. Bật thêm thiết bị để <b>tổng công suất lớn nhất có thể</b> mà cầu chì không đứt.', en: 'Fuse 10 A, 220 V. Some appliances are on. Switch on more for the largest total power without blowing the fuse.' },
    { fuse: 5, req: [3], vi: 'Nhà trọ có cầu chì <b>5 A</b>. Tủ lạnh luôn chạy. Đạt tổng công suất lớn nhất có thể.', en: 'Fuse 5 A, fridge always on. Reach the largest possible total power.' },
    { fuse: 16, req: [1, 2], vi: 'Cầu chì 16 A. Ấm siêu tốc và máy lạnh đang chạy. Đạt tổng công suất lớn nhất có thể.', en: 'Fuse 16 A. Kettle and air conditioner on. Reach the largest total power.' },
    { fuse: 20, kwh: 3.2, hrs: 2, req: [], vi: 'Bật các thiết bị trong <b>2 giờ</b> sao cho điện năng tiêu thụ đúng <b>3,2 kWh</b> (cầu chì 20 A).', en: 'Run appliances for 2 h using exactly 3.2 kWh (fuse 20 A).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, U = 220, on = APPL.map((_, i) => lv.req.includes(i)); let blown = 0;
    const tot = () => APPL.reduce((s, a, i) => s + (on[i] ? a[3] : 0), 0);
    let best = 0; if (!lv.kwh) for (let m = 0; m < 1024; m++) { if (lv.req.some(i => !(m >> i & 1))) continue; let s = 0; for (let i = 0; i < 10; i++) if (m >> i & 1) s += APPL[i][3]; if (s / U <= lv.fuse && s > best) best = s; }
    ui.cv.onclick = e => { if (ui.won) return; const [x, y] = ui.pt(e); const i = Math.floor((x - 20) / 186) + 5 * Math.floor((y - 20) / 150); if (x < 20 || y < 20 || y > 320 || i < 0 || i > 9) return; if (lv.req.includes(i)) return ui.info(bl('Thiết bị này bắt buộc phải bật.', 'This appliance must stay on.')); on[i] = !on[i];
      if (tot() / U > lv.fuse) { blown = 1.2; on[i] = false; ui.attempt(); ui.lose(bl(`Cháy cầu chì! I = ${GK.fmt((tot() + APPL[i][3]) / U, 2)} A > ${lv.fuse} A.`, 'Fuse blown!')); } };
    ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => {
      ui.attempt(); const P = tot();
      if (lv.kwh) { const A = P * lv.hrs / 1000; return Math.abs(A - lv.kwh) < 1e-6 ? ui.win(`P = ${P} W, A = Pt = ${GK.fmt(A, 2)} kWh.`) : ui.lose(`A = P·t = ${GK.fmt(P / 1000, 3)} kW × ${lv.hrs} h = ${GK.fmt(A, 2)} kWh.`); }
      P === best ? ui.win(`P = ${P} W, I = P/U = ${GK.fmt(P / U, 2)} A ≤ ${lv.fuse} A.`) : ui.lose(bl(`P = ${P} W. Vẫn còn cách bật để dùng nhiều điện hơn mà không cháy cầu chì.`, `P = ${P} W. A better combination exists.`));
    });
    ui.loop(dt => {
      GK.bg(c, W, H, '#fff7ed', '#ffedd5'); blown -= dt; const P = tot(), I = P / U;
      APPL.forEach((a, i) => { const x = 20 + (i % 5) * 186, y = 20 + Math.floor(i / 5) * 150; GK.rect(c, x + 4, y, 176, 140, on[i] ? '#dcfce7' : '#fff', lv.req.includes(i) ? '#16a34a' : on[i] ? '#22c55e' : '#e2e8f0', 14, 3);
        GK.txt(c, a[0], x + 92, y + 52, { a: 'center', s: 38 }); GK.txt(c, isBi() ? a[2] : a[1], x + 92, y + 88, { a: 'center', b: 1, s: 15 }); GK.txt(c, `${a[3]} W`, x + 92, y + 112, { a: 'center', s: 15, c: '#64748b' }); GK.txt(c, on[i] ? 'ON' : 'OFF', x + 92, y + 133, { a: 'center', b: 1, s: 13, c: on[i] ? '#16a34a' : '#94a3b8' }); });
      GK.rect(c, 20, 340, 920, 125, '#fff', '#fed7aa', 12);
      GK.txt(c, `P = ${P} W`, 40, 380, { b: 1, s: 22 }); GK.txt(c, `I = P/U = ${GK.fmt(I, 2)} A`, 40, 415, { b: 1, s: 20, c: '#dc2626' }); GK.txt(c, `U = 220 V · ${bl('Cầu chì', 'Fuse')} ${lv.fuse} A`, 40, 448, { s: 16 });
      const bw = 520, fr = Math.min(1, I / lv.fuse); GK.rect(c, 380, 380, bw, 30, '#f1f5f9', '#cbd5e1', 8); GK.rect(c, 380, 380, bw * fr, 30, fr > .9 ? '#ef4444' : fr > .7 ? '#f59e0b' : '#22c55e', null, 8);
      GK.txt(c, `${GK.fmt(fr * 100, 0)}% ${bl('sức chịu cầu chì', 'of fuse rating')}`, 380, 440, { s: 15 });
      if (lv.kwh) GK.txt(c, `A = P·t = ${GK.fmt(P * lv.hrs / 1000, 2)} kWh (t = ${lv.hrs} h)`, 640, 440, { b: 1, c: '#7c3aed' });
      if (blown > 0) GK.txt(c, '💥 ' + bl('CHÁY CẦU CHÌ', 'FUSE BLOWN'), 480, 250, { a: 'center', b: 1, s: 44, c: '#dc2626' });
    });
  } });

/* =================== CHƯƠNG II. SÓNG =================== */

/* Bài 1 – Phao trên sóng */
gk('g21', { lesson: '2.1', icon: '🛟', title: 'Phao nhấp nhô', desc: 'Chọn tần số nguồn sóng để các phao cùng lên đỉnh sóng hoặc dao động ngược nhau.',
  en: ['Bobbing buoys', 'Choose the source frequency so the buoys move in phase or in antiphase.'],
  tip: '<p>λ = v/f. Hai điểm cách nhau d dao động cùng pha khi d = kλ, ngược pha khi d = (k + ½)λ. Độ lệch pha Δφ = 2πd/λ.</p><p class="en2">λ = v/f; in phase when d = kλ, antiphase when d = (k + ½)λ.</p>',
  levels: [
    { v: 2, B: [.4, 1.2], r: ['s'], f: [.5, 6, .5], L: 1.6, vi: 'Sóng truyền với v = 2 m/s. Chọn tần số f để phao B luôn <b>cùng pha</b> với phao A (cùng lên đỉnh, cùng xuống đáy).', en: 'v = 2 m/s. Choose f so buoy B is always in phase with buoy A.' },
    { v: 1.5, B: [.2, .8, 1.7], r: ['s', 's'], f: [.5, 8, .5], L: 2, vi: 'v = 1,5 m/s. Ba phao A, B, C phải <b>cùng pha</b> với nhau.', en: 'v = 1.5 m/s. Buoys A, B and C must all be in phase.' },
    { v: 1.2, B: [.3, 1.2], r: ['o'], f: [.5, 8, .5], L: 1.6, vi: 'v = 1,2 m/s. Phao B phải dao động <b>ngược pha</b> với phao A (A lên đỉnh thì B xuống đáy).', en: 'v = 1.2 m/s. Buoy B must be in antiphase with A.' },
    { v: .8, B: [.2, .6, 1], r: ['o', 's'], f: [.5, 8, .5], L: 1.3, vi: 'v = 0,8 m/s. B <b>ngược pha</b> với A, còn C <b>cùng pha</b> với A.', en: 'v = 0.8 m/s. B in antiphase with A, C in phase with A.' },
    { v: 340, B: [.3, 2], r: ['s'], f: [100, 1000, 50], L: 2.4, doc: 1, vi: '<b>Sóng âm</b> (sóng dọc) trong không khí, v = 340 m/s. Chọn f để lớp khí ở B dao động cùng pha lớp khí ở A.', en: 'Sound (longitudinal) in air, v = 340 m/s. Make the air at B oscillate in phase with A.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0;
    const sf = ui.slider('f', lv.f[0], lv.f[1], lv.f[2], lv.f[0], 'Hz', v => GK.fmt(v));
    ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => {
      ui.attempt(); const lam = lv.v / sf.v; let ok = true; const out = [];
      lv.B.slice(1).forEach((x, i) => { const d = x - lv.B[0], q = d / lam, fr = q - Math.floor(q), same = fr < .02 || fr > .98, opp = Math.abs(fr - .5) < .02; if (lv.r[i] === 's' ? !same : !opp) ok = false; out.push(`${'BC'[i]}: d = ${GK.fmt(d)} m = ${GK.fmt(q, 2)}λ`); });
      const s = `λ = v/f = ${GK.fmt(lam, 3)} m · ${out.join(' · ')}`;
      ok ? ui.win(s) : ui.lose(s);
    });
    const x0 = 60, sc = (W - 120) / lv.L, yc = 250;
    ui.loop(dt => {
      const f = sf.v, lam = lv.v / f, ts = Math.min(1, .7 / f); t += dt * ts;
      GK.bg(c, W, H, lv.doc ? '#f8fafc' : '#e0f2fe', lv.doc ? '#eef2ff' : '#bae6fd');
      const ph = x => 2 * Math.PI * (f * t - x / lam);
      if (!lv.doc) {
        const p = []; for (let px = 0; px <= W; px += 3) { const x = (px - x0) / sc; p.push([px, yc - 40 * Math.cos(ph(x))]); }
        c.save(); c.fillStyle = '#38bdf8aa'; c.beginPath(); c.moveTo(0, H); p.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(W, H); c.fill(); c.restore(); GK.line(c, p, '#0369a1', 3);
      } else {
        for (let x = -.05; x <= lv.L + .05; x += lv.L / 160) { const u = .35 * Math.min(lam, .3) * Math.cos(ph(x)); const px = x0 + (x + u * .25) * sc; GK.line(c, [[px, 150], [px, 350]], '#64748b', 1.5); }
      }
      lv.B.forEach((x, i) => {
        const col = ['#e11d48', '#f59e0b', '#16a34a'][i], px = lv.doc ? x0 + (x + .35 * Math.min(lam, .3) * Math.cos(ph(x)) * .25) * sc : x0 + x * sc, py = lv.doc ? 250 : yc - 40 * Math.cos(ph(x));
        if (lv.doc) { GK.line(c, [[px, 140], [px, 360]], col, 5); } else { GK.circ(c, px, py - 12, 16, col, '#1f2937'); GK.line(c, [[px, py - 28], [px, py - 50]], '#1f2937', 2); }
        GK.txt(c, 'ABC'[i], px, lv.doc ? 130 : py - 58, { a: 'center', b: 1, s: 20, c: col });
        GK.line(c, [[x0 + x * sc, 420], [x0 + x * sc, 430]], '#334155', 2); GK.txt(c, `${GK.fmt(x)} m`, x0 + x * sc, 450, { a: 'center', s: 14 });
      });
      GK.line(c, [[x0, 425], [x0 + lv.L * sc, 425]], '#334155', 2);
      GK.txt(c, `v = ${GK.fmt(lv.v)} m/s · f = ${GK.fmt(f)} Hz · λ = ${GK.fmt(lam, 3)} m`, 20, 34, { b: 1 });
      if (lam * sc < W) { GK.arrow(c, x0, 70, lam * sc, 0, '#7c3aed'); GK.arrow(c, x0 + lam * sc, 70, -lam * sc, 0, '#7c3aed'); GK.txt(c, 'λ', x0 + lam * sc / 2, 62, { a: 'center', b: 1, c: '#7c3aed' }); }
      if (ts < 1) GK.txt(c, bl('(chiếu chậm)', '(slow motion)'), W - 20, 34, { a: 'right', s: 14, c: '#64748b' });
    });
  } });

/* Bài 2 – Trạm sóng điện từ */
const EMB = [[-99, -11, 'Tia gamma', 'Gamma rays', '#7c3aed'], [-11, -8, 'Tia X', 'X-rays', '#6366f1'], [-8, Math.log10(3.8e-7), 'Tử ngoại', 'Ultraviolet', '#8b5cf6'], [Math.log10(3.8e-7), Math.log10(7.6e-7), 'Ánh sáng nhìn thấy', 'Visible light', '#22c55e'], [Math.log10(7.6e-7), -3, 'Hồng ngoại', 'Infrared', '#ef4444'], [-3, 99, 'Sóng vô tuyến', 'Radio waves', '#f59e0b']];
const embOf = e => EMB.find(b => e >= b[0] && e < b[1]);
gk('g22', { lesson: '2.2', icon: '📡', title: 'Trạm sóng điện từ', desc: 'Chọn đúng bước sóng cho từng nhiệm vụ: điều khiển tivi, chụp X-quang, phát FM, lò vi sóng…',
  en: ['EM wave station', 'Pick the right wavelength for each job: TV remote, X-ray, FM radio, microwave oven…'],
  tip: '<p>Mọi sóng điện từ truyền trong chân không với c = 3·10⁸ m/s, λ = c/f. Thang sóng: vô tuyến (λ > 1 mm), hồng ngoại, ánh sáng nhìn thấy (380 – 760 nm), tử ngoại, tia X, tia gamma.</p><p class="en2">c = 3·10⁸ m/s, λ = c/f.</p>',
  levels: [
    { m: [['b', 'Hồng ngoại', 'Phát tín hiệu từ <b>điều khiển tivi</b>.', 'TV remote control'], ['b', 'Tia X', '<b>Chụp X-quang</b> xương tay.', 'Taking an X-ray of a hand'], ['b', 'Sóng vô tuyến', 'Gọi <b>điện thoại di động</b>.', 'A mobile phone call']], vi: 'Kéo thanh bước sóng tới đúng <b>vùng sóng</b> cho từng việc, rồi bấm Phát.', en: 'Slide to the right band for each job, then press Transmit.' },
    { m: [['b', 'Tử ngoại', '<b>Đèn diệt khuẩn</b> trong bệnh viện.', 'Germicidal lamp'], ['b', 'Hồng ngoại', '<b>Camera ảnh nhiệt</b> tìm người trong đêm.', 'Thermal camera at night'], ['b', 'Tia gamma', '<b>Xạ trị</b> tiêu diệt tế bào ung thư.', 'Radiotherapy for cancer']], vi: 'Thêm ba nhiệm vụ nữa: chọn đúng vùng sóng.', en: 'Three more jobs: choose the right band.' },
    { m: [['n', 3, 'Đài <b>FM 100 MHz</b>: chỉnh đúng bước sóng.', 'FM station 100 MHz'], ['n', .1224, '<b>Lò vi sóng</b> f = 2,45 GHz.', 'Microwave oven 2.45 GHz'], ['n', 5.5e-7, '<b>Ánh sáng xanh lục</b> f = 5,45·10¹⁴ Hz.', 'Green light 5.45·10¹⁴ Hz']], vi: 'Tính λ = c/f và chỉnh thanh trượt tới đúng bước sóng (sai số dưới 7%).', en: 'Compute λ = c/f and set the exact wavelength (within 7%).' },
    { m: [['n', .03, '<b>Radar</b> tàu biển f = 10 GHz.', 'Ship radar 10 GHz'], ['n', 1e-10, '<b>Tia X</b> f = 3·10¹⁸ Hz.', 'X-ray 3·10¹⁸ Hz'], ['n', 500, 'Đài <b>AM 600 kHz</b>.', 'AM station 600 kHz']], vi: 'Nhiệm vụ khó: tính λ = c/f với số mũ lớn.', en: 'Hard: compute λ = c/f with big powers of ten.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let k = 0, t = 0;
    const s = ui.slider('log₁₀ λ', -13, 3, .01, 0, '', v => `λ = ${GK.sci(Math.pow(10, v), 3)} m`);
    const go = ui.btn('📡 ' + bl('Phát', 'Transmit'), () => {
      const m = lv.m[k]; ui.attempt(); let ok;
      if (m[0] === 'b') ok = embOf(s.v)[2] === m[1]; else ok = Math.abs(s.v - Math.log10(m[1])) < .03;
      if (ok) { Music.beep(true); k++; if (k >= lv.m.length) ui.win(bl('Mọi nhiệm vụ đã hoàn thành.', 'All jobs done.')); else ui.info(`✅ ${bl('Đúng! Nhiệm vụ tiếp theo.', 'Correct! Next job.')}`); }
      else ui.lose(m[0] === 'b' ? bl(`Đây là vùng ${embOf(s.v)[2]}, chưa đúng.`, `That is ${embOf(s.v)[3]}.`) : `${bl('Chưa đúng', 'Not yet')}: f = c/λ = ${GK.sci(3e8 / Math.pow(10, s.v), 3)} Hz.`);
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#0f172a', '#1e293b'); const m = lv.m[Math.min(k, lv.m.length - 1)];
      const x0 = 40, x1 = 920, ex = e => x0 + (e + 13) / 16 * (x1 - x0);
      EMB.forEach(b => { const a = ex(Math.max(b[0], -13)), z = ex(Math.min(b[1], 3)); GK.rect(c, a, 300, z - a, 50, b[4] + 'cc'); const vis = b[2] === 'Ánh sáng nhìn thấy'; GK.txt(c, isBi() ? b[3] : b[2], (a + z) / 2, vis ? 290 : 375, { a: 'center', s: 13, c: vis ? '#86efac' : '#e2e8f0', b: 1 }); });
      const vg = c.createLinearGradient(ex(-6.42), 0, ex(-6.12), 0); ['#8b00ff', '#0000ff', '#00ff00', '#ffff00', '#ff0000'].forEach((q, i) => vg.addColorStop(i / 4, q)); c.fillStyle = vg; c.fillRect(ex(-6.42), 300, ex(-6.12) - ex(-6.42), 50);
      for (let e = -12; e <= 3; e += 3) GK.txt(c, `10${GK.sup(e)} m`, ex(e), 400, { a: 'center', s: 13, c: '#94a3b8' });
      const px = ex(s.v); GK.line(c, [[px, 285], [px, 360]], '#fff', 3); GK.circ(c, px, 285, 7, '#fff');
      // sóng minh họa
      const e = s.v, per = 24 + (e + 13) / 16 * 260, col = embOf(e)[4], p = [];
      for (let x = 40; x <= 920; x += 2) p.push([x, 190 + 50 * Math.sin(2 * Math.PI * (x - t * 120) / per)]);
      GK.line(c, p, col, 3);
      GK.txt(c, `λ = ${GK.sci(Math.pow(10, e), 3)} m   ·   f = c/λ = ${GK.sci(3e8 / Math.pow(10, e), 3)} Hz`, 40, 60, { b: 1, s: 20, c: '#f8fafc' });
      GK.txt(c, `${bl('Vùng', 'Band')}: ${isBi() ? embOf(e)[3] : embOf(e)[2]}`, 40, 92, { s: 17, c: col, b: 1 });
      if (k < lv.m.length) { GK.txt(c, `${bl('Nhiệm vụ', 'Job')} ${k + 1}/${lv.m.length}: `, 40, 455, { b: 1, c: '#fbbf24' }); GK.txt(c, (isBi() ? m[3] : m[2].replace(/<[^>]+>/g, '')), 200, 455, { c: '#f8fafc' }); }
    });
  } });

/* Bài 3 – Vùng lặng sóng */
gk('g23', { lesson: '2.3', icon: '🦆', title: 'Vịt con tìm chỗ lặng', desc: 'Hai nguồn sóng giao thoa trên mặt nước. Đặt vịt con đúng vân cực tiểu (nước lặng) hoặc cực đại.',
  en: ['Duckling in calm water', 'Two sources interfere. Place the duckling on a calm (minimum) or strongest (maximum) fringe.'],
  tip: '<p>Cực đại: d₂ − d₁ = kλ. Cực tiểu: d₂ − d₁ = (k + ½)λ. Đường trung trực S₁S₂ là cực đại bậc 0.</p><p class="en2">Maximum: d₂ − d₁ = kλ; minimum: d₂ − d₁ = (k + ½)λ.</p>',
  levels: [
    { lam: 2, ty: 'max', k: 1, vi: 'λ = 2 cm. Đặt vịt (bấm lên mặt nước) tại một điểm thuộc <b>vân cực đại bậc 1</b>.', en: 'λ = 2 cm. Click to put the duck on a 1st-order maximum.' },
    { lam: 2, ty: 'min', k: 0, vi: 'Đặt vịt vào chỗ <b>nước lặng</b> gần đường trung trực nhất (cực tiểu thứ nhất).', en: 'Put the duck in the calm water nearest the bisector (first minimum).' },
    { lam: 1.6, ty: 'min', k: 2, vi: 'λ = 1,6 cm. Đặt vịt trên <b>cực tiểu thứ ba</b> tính từ trung trực.', en: 'λ = 1.6 cm. Third minimum from the bisector.' },
    { lam: 1.5, ty: 'max', k: 3, vi: 'λ = 1,5 cm. Đặt vịt trên <b>cực đại bậc 3</b>.', en: 'λ = 1.5 cm. 3rd-order maximum.' },
    { tune: 1, v: 30, vi: 'Vịt đã nằm cố định tại M. Tốc độ sóng v = 30 cm/s. Chỉnh <b>tần số f</b> để M nằm trên một <b>vân cực tiểu</b> (vịt ngồi yên).', en: 'The duck sits at M; v = 30 cm/s. Tune f so M lies on a minimum.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, PX = 30, S1 = [380, 300], S2 = [580, 300]; let t = 0, duck = null;
    let sf = null, M = null;
    if (lv.tune) { // tìm M phía trên có d1 - d2 = 4,5 cm
      let a = 480, b = 900; for (let i = 0; i < 60; i++) { const m = (a + b) / 2, d = Math.hypot(m - S1[0], 120 - S1[1]) - Math.hypot(m - S2[0], 120 - S2[1]); if (d < 135) a = m; else b = m; } M = [(a + b) / 2, 120]; duck = M;
      sf = ui.slider('f', 2, 20, .5, 4, 'Hz', v => GK.fmt(v));
      ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => { ui.attempt(); const lam = lv.v / sf.v, q = 4.5 / lam, fr = q - Math.floor(q); const s = `λ = ${GK.fmt(lam, 3)} cm · d₁ − d₂ = 4,5 cm = ${GK.fmt(q, 2)}λ`; Math.abs(fr - .5) < .03 ? ui.win(s) : ui.lose(s + bl(' – chưa phải cực tiểu.', ' – not a minimum.')); });
    } else {
      ui.info(bl('Bấm lên mặt nước để đặt vịt.', 'Click on the water to place the duck.'));
      ui.cv.onclick = e => {
        if (ui.won) return; const p = ui.pt(e); if (p[1] > 440) return; duck = p; ui.attempt();
        const d1 = Math.hypot(p[0] - S1[0], p[1] - S1[1]) / PX, d2 = Math.hypot(p[0] - S2[0], p[1] - S2[1]) / PX, q = Math.abs(d2 - d1) / lv.lam, tg = lv.ty === 'max' ? lv.k : lv.k + .5;
        const s = `d₁ = ${GK.fmt(d1, 2)} cm, d₂ = ${GK.fmt(d2, 2)} cm, |d₂ − d₁| = ${GK.fmt(q, 2)}λ`;
        Math.abs(q - tg) < .12 ? ui.win(s) : ui.lose(s + bl(` – cần ${GK.fmt(tg, 1)}λ.`, ` – need ${GK.fmt(tg, 1)}λ.`));
      };
    }
    const R = 8, cols = Math.ceil(W / R), rows = Math.ceil(450 / R), img = c.createImageData(cols, rows), off = document.createElement('canvas'); off.width = cols; off.height = rows; const oc = off.getContext('2d');
    ui.loop(dt => {
      t += dt; const lam = (lv.tune ? lv.v / sf.v : lv.lam) * PX, w = 2 * Math.PI * 1.2 * t;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * R + R / 2, y = j * R + R / 2, d1 = Math.hypot(x - S1[0], y - S1[1]), d2 = Math.hypot(x - S2[0], y - S2[1]);
        const u = (Math.cos(w - 2 * Math.PI * d1 / lam) + Math.cos(w - 2 * Math.PI * d2 / lam)) / 2, q = (j * cols + i) * 4;
        img.data[q] = 30 + 90 * (u + 1); img.data[q + 1] = 120 + 60 * (u + 1); img.data[q + 2] = 200 + 27 * (u + 1); img.data[q + 3] = 255;
      }
      oc.putImageData(img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(off, 0, 0, cols * R, rows * R);
      GK.rect(c, 0, 450, W, 30, '#f8fafc');
      [S1, S2].forEach((s, i) => { GK.circ(c, s[0], s[1], 9, '#e11d48', '#fff', 2); GK.txt(c, `S${'₁₂'[i]}`, s[0], s[1] + 30, { a: 'center', b: 1, c: '#fff', s: 18 }); });
      GK.line(c, [[480, 0], [480, 450]], '#ffffff88', 1.5, [6, 6]);
      if (duck) { GK.line(c, [S1, duck], '#fde047', 2); GK.line(c, [S2, duck], '#fb923c', 2); const bob = lv.tune ? 0 : 0; GK.txt(c, '🦆', duck[0], duck[1] + 10 + bob, { a: 'center', s: 32 }); if (M) GK.txt(c, 'M', M[0] + 22, M[1] - 10, { b: 1, c: '#fff' }); }
      GK.txt(c, `λ = ${GK.fmt(lam / PX, 2)} cm · S₁S₂ = ${GK.fmt(200 / PX, 2)} cm`, 12, 472, { s: 15, b: 1 });
    });
  } });

/* Bài 4 – Dây đàn sóng dừng */
gk('g24', { lesson: '2.4', icon: '🎸', title: 'Lên dây sóng dừng', desc: 'Chỉnh tần số hoặc bấm phím đàn để tạo sóng dừng đúng số bó, đúng vị trí nút.',
  en: ['Standing-wave tuner', 'Tune the frequency or fret the string to get the right standing wave.'],
  tip: '<p>Hai đầu cố định: ℓ = nλ/2 ⇒ f = nv/(2ℓ), có n bó sóng. Một đầu tự do: ℓ = (2k + 1)λ/4.</p><p class="en2">Both ends fixed: ℓ = nλ/2. One free end: ℓ = (2k + 1)λ/4.</p>',
  levels: [
    { L: 1.2, v: 24, n: 3, f: [5, 80, 1], vi: 'Dây dài 1,2 m hai đầu cố định, v = 24 m/s. Chỉnh f để trên dây có đúng <b>3 bó sóng</b>.', en: 'String 1.2 m, both ends fixed, v = 24 m/s. Get exactly 3 loops.' },
    { L: .9, v: 36, n: 3, pegs: [.3, .6], f: [5, 120, 1], vi: 'Dây 0,9 m, v = 36 m/s. Hai điểm cách đầu dây 30 cm và 60 cm phải là <b>nút</b>, dây có <b>ít bó nhất</b>.', en: 'String 0.9 m, v = 36 m/s. Points at 30 cm and 60 cm must be nodes, with the fewest loops.' },
    { L: 1, v: 20, free: 1, nodes: 4, f: [2, 60, 1], vi: 'Dây 1 m, <b>đầu B tự do</b>, v = 20 m/s. Tạo sóng dừng có <b>4 nút</b> (kể cả đầu A cố định).', en: 'String 1 m with a free end B, v = 20 m/s. Make a standing wave with 4 nodes (including A).' },
    { fret: 1, v: 286, ft: 440, vi: 'Dây đàn ghi-ta dài 65 cm, v = 286 m/s. <b>Bấm phím</b> (chọn chiều dài phần dây rung) để âm cơ bản là nốt La 440 Hz.', en: 'Guitar string 65 cm, v = 286 m/s. Fret it so the fundamental is A4 = 440 Hz.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0;
    const s = lv.fret ? ui.slider(bl('Chiều dài dây rung', 'Vibrating length'), 20, 65, .5, 60, 'cm', v => GK.fmt(v, 1)) : ui.slider('f', lv.f[0], lv.f[1], lv.f[2], lv.f[0] + 3, 'Hz', v => GK.fmt(v));
    const geo = () => { const L = lv.fret ? s.v / 100 : lv.L, f = lv.fret ? lv.v / (2 * L) : s.v, lam = lv.v / f; let m; if (lv.free) m = 4 * L / lam; else m = 2 * L / lam; return { L, f, lam, m }; };
    ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => {
      ui.attempt(); const g = geo(); let ok = false, s2 = '';
      if (lv.fret) { ok = Math.abs(g.f - lv.ft) / lv.ft < .005; s2 = `f₁ = v/(2ℓ) = ${GK.fmt(g.f, 1)} Hz`; }
      else if (lv.free) { const k = (g.m - 1) / 2; ok = Math.abs(k - Math.round(k)) < .01 && Math.round(k) + 1 === lv.nodes; s2 = `ℓ = ${GK.fmt(g.m, 2)}·λ/4`; }
      else { const n = g.m; ok = Math.abs(n - Math.round(n)) < .01 && Math.round(n) === lv.n; s2 = `ℓ = ${GK.fmt(n, 2)}·λ/2`; }
      ok ? ui.win(s2) : ui.lose(s2 + bl(' – chưa đúng yêu cầu.', ' – not the required pattern.'));
    });
    ui.loop(dt => {
      t += dt; const g = geo(), x0 = 80, len = lv.fret ? 800 * g.L / .65 : 800, yc = 220;
      // độ gần cộng hưởng
      let res, mm = g.m; if (lv.free) { const k = Math.round((mm - 1) / 2); res = Math.exp(-Math.pow((mm - (2 * k + 1)) * 6, 2)); } else res = lv.fret ? 1 : Math.exp(-Math.pow((mm - Math.round(mm)) * 6, 2));
      const A = 15 + 75 * res, ws = Math.min(1, 1.5 / g.f * 6), om = 2 * Math.PI * 2.2 * t;
      GK.bg(c, W, H, '#fff7ed', '#fef3c7');
      if (lv.fret) { GK.rect(c, 70, yc - 60, 820, 120, '#92400e'); for (let i = 1; i < 14; i++) { const fx = 80 + 800 * (1 - Math.pow(2, -i / 12)); GK.line(c, [[fx, yc - 60], [fx, yc + 60]], '#d6d3d1', 3); } }
      const kk = 2 * Math.PI / (g.lam) * (lv.fret ? 1 : 1), p1 = [], p2 = [];
      for (let i = 0; i <= 300; i++) { const x = i / 300 * g.L, px = x0 + i / 300 * len; const y = lv.free ? Math.sin(kk * x) : Math.sin(kk * x); const a = (lv.fret ? A * Math.sin(Math.PI * x / g.L) / 1 : A * y) * Math.cos(om); p1.push([px, yc - a]); p2.push([px, yc + a * .999]); }
      GK.line(c, p2, '#fca5a5', 1.5); GK.line(c, p1, '#dc2626', 3.5);
      GK.rect(c, x0 - 16, yc - 70, 16, 140, '#475569');
      if (!lv.free) GK.rect(c, x0 + len, yc - 70, 16, 140, '#475569'); else { GK.line(c, [[x0 + len + 10, yc - 90], [x0 + len + 10, yc + 90]], '#475569', 3); GK.circ(c, x0 + len, p1[300][1], 6, '#475569'); }
      if (lv.pegs) lv.pegs.forEach(q => { const px = x0 + q / lv.L * len; GK.line(c, [[px, yc + 70], [px, yc + 95]], '#2563eb', 3); GK.txt(c, '▲', px, yc + 92, { a: 'center', c: '#2563eb' }); GK.txt(c, `${GK.fmt(q * 100)} cm`, px, yc + 118, { a: 'center', s: 14 }); });
      GK.txt(c, 'A', x0 - 8, yc + 95, { a: 'center', b: 1 }); GK.txt(c, 'B', x0 + len + 8, yc + 95, { a: 'center', b: 1 });
      GK.txt(c, `f = ${GK.fmt(g.f, 1)} Hz · λ = ${GK.fmt(g.lam * 100, 1)} cm · ℓ = ${GK.fmt(g.L * 100, 1)} cm · v = ${lv.v} m/s`, 30, 40, { b: 1 });
      GK.txt(c, res > .9 ? bl('Sóng dừng rõ nét!', 'Clear standing wave!') : bl('Dây rung yếu – chưa có sóng dừng', 'Weak vibration – no standing wave'), 30, 70, { c: res > .9 ? '#16a34a' : '#b45309', b: 1 });
      GK.rect(c, 30, 400, 900, 60, '#ffffffcc', '#fed7aa', 10);
      GK.txt(c, lv.free ? bl('Đầu tự do là bụng sóng.', 'A free end is an antinode.') : bl('Hai đầu cố định luôn là nút sóng.', 'Fixed ends are always nodes.'), 50, 437, { s: 16 });
    });
  } });

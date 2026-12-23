/* =================== CHUYÊN ĐỀ 11 (12/2026) =================== */
['5', '6', '7'].forEach(a => ['1', '2', '3'].forEach(b => { LECT[`${a}.${b}`] = `bai_giang/ChuyenDe${a - 4}_Bai${b}_song_ngu.pptx`; }));
const CD = {
  G: 6.67e-11,
  chk(ui, fn) { return ui.btn('✔ ' + bl('Kiểm tra', 'Check'), () => { ui.attempt(); fn(); }); },
  near(x, y, tol) { return Math.abs(x - y) <= tol; },
  panel(c, x, y, w, h) { GK.rect(c, x, y, w, h, '#ffffffee', '#cbd5e1', 12); }
};

/* ---------- CĐ I – Bài 1: Khẩu pháo của Newton ---------- */
gk('g51', { lesson: '5.1', icon: '🏔️', title: 'Khẩu pháo của Newton', desc: 'Chọn tốc độ bắn ngang từ đỉnh núi cao để đạn trúng đích, bay vòng quanh Trái Đất hay thoát ra vũ trụ.',
  en: ['Newton’s cannon', 'Pick the horizontal launch speed from a high mountain to hit a target, orbit the Earth or escape.'],
  tip: '<p>Lực hấp dẫn F = GMm/r² đóng vai trò lực hướng tâm. Bắn càng nhanh, đạn rơi càng xa; ở độ cao h, tốc độ quỹ đạo tròn v = √(GM/(R + h)) ≈ 7,8 km/s; tốc độ thoát v = √(2GM/(R + h)).</p><p class="en2">Gravity provides the centripetal force: v_orbit = √(GM/r), v_escape = √(2GM/r).</p>',
  levels: [
    { ty: 'hit', ang: 20, vi: 'Núi cao h = 100 km. Chọn tốc độ bắn để đạn rơi trúng thành phố cách <b>20°</b> (theo cung tròn Trái Đất), sai số ±2°.', en: 'Mountain 100 km high. Hit the city 20° away (±2°).' },
    { ty: 'hit', ang: 45, vi: 'Bắn trúng thành phố xa hơn, cách <b>45°</b> (một phần tám vòng Trái Đất), sai số ±2°.', en: 'Hit the city 45° away (±2°).' },
    { ty: 'orb', vi: 'Đưa đạn vào <b>quỹ đạo gần tròn</b> quanh Trái Đất (độ cao luôn trong khoảng 100 ± 15 km).', en: 'Put the shell into a near-circular orbit (height 100 ± 15 km).' },
    { ty: 'esc', vi: 'Bắn đạn <b>thoát khỏi Trái Đất</b> với tốc độ nhỏ nhất có thể (không quá tốc độ thoát 0,1 km/s).', en: 'Make the shell escape with the smallest possible speed (within 0.1 km/s of escape speed).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, R = 6.37e6, GM = 9.81 * R * R, h0 = 1e5, r0 = R + h0, vc = Math.sqrt(GM / r0), ve = Math.sqrt(2 * GM / r0);
    const sv = ui.slider('v', 1, 12, .01, lv.ty === 'hit' ? 4 : 7, 'km/s', x => GK.fmt(x));
    let path = [], k = 0, res = null; const cx = 330, cy = 250, sc = 150 / R;
    function sim(v) {
      let x = 0, y = r0, vx = v * 1000, vy = 0, dt = 2, pts = [[x, y]], ang = 0, rmin = r0, rmax = r0, t = 0, out = 'none';
      const esc = (v * 1000) ** 2 / 2 - GM / r0 >= 0, acc = () => { const r = Math.hypot(x, y), a = -GM / (r * r * r); return [a * x, a * y]; }; let [ax, ay] = acc();
      for (let i = 0; i < 80000; i++) {
        vx += ax * dt / 2; vy += ay * dt / 2; x += vx * dt; y += vy * dt; [ax, ay] = acc(); vx += ax * dt / 2; vy += ay * dt / 2; t += dt;
        const rr = Math.hypot(x, y); rmin = Math.min(rmin, rr); rmax = Math.max(rmax, rr);
        let th = Math.atan2(x, y); if (th < 0) th += 2 * Math.PI; if (i % 12 === 0) pts.push([x, y]);
        if (rr <= R) { out = 'hit'; ang = th * 180 / Math.PI; pts.push([x, y]); break; }
        if (rr > 12 * R) { out = esc ? 'esc' : 'far'; break; }
        if (t > 200 && th > 2 * Math.PI - .01) { out = 'orbit'; break; }
      }
      return { pts, out, ang, rmin, rmax };
    }
    CD.chk(ui, () => {
      res = sim(sv.v); path = res.pts; k = 0;
      if (lv.ty === 'hit') {
        if (res.out !== 'hit') return ui.lose(bl('Đạn không rơi xuống đất – bắn chậm lại.', 'The shell never lands – slow down.'));
        return CD.near(res.ang, lv.ang, 2) ? ui.win(`${bl('Đạn rơi ở', 'Landed at')} ${GK.fmt(res.ang, 1)}°.`) : ui.lose(`${bl('Đạn rơi ở', 'Landed at')} ${GK.fmt(res.ang, 1)}° – ${res.ang < lv.ang ? bl('bắn nhanh hơn', 'faster') : bl('bắn chậm hơn', 'slower')}.`);
      }
      if (lv.ty === 'orb') {
        const ok = res.out === 'orbit' && res.rmin > R + 85e3 && res.rmax < R + 115e3;
        return ok ? ui.win(`v ≈ √(GM/r) = ${GK.fmt(vc / 1000)} km/s.`) : ui.lose(`${bl('Độ cao dao động', 'Height range')} ${GK.fmt((res.rmin - R) / 1000, 0)} – ${GK.fmt((res.rmax - R) / 1000, 0)} km.`);
      }
      if (res.out !== 'esc') return ui.lose(bl('Đạn vẫn quay về – chưa đủ tốc độ thoát.', 'It comes back – below escape speed.'));
      return sv.v * 1000 - ve <= 100 ? ui.win(`v_thoát = √(2GM/r) = ${GK.fmt(ve / 1000)} km/s.`) : ui.lose(bl('Thoát được nhưng tốn quá nhiều năng lượng – giảm tốc độ.', 'It escapes, but too fast – reduce speed.'));
    });
    ui.loop(() => {
      GK.bg(c, W, H, '#0b1530', '#13244d');
      for (let i = 0; i < 60; i++) GK.circ(c, (i * 157) % W, (i * 89) % H, 1, '#ffffff88');
      GK.circ(c, cx, cy, R * sc, '#2563eb', '#93c5fd', 2); GK.circ(c, cx, cy, R * sc * .55, '#16a34a55');
      GK.rect(c, cx - 6, cy - R * sc - 14, 12, 16, '#a16207');
      if (lv.ty === 'hit') { const a = lv.ang * Math.PI / 180; GK.txt(c, '🏙️', cx + R * sc * Math.sin(a) - 10, cy - R * sc * Math.cos(a) + 8, { s: 22 }); }
      if (path.length) { k = Math.min(path.length, k + 6); GK.line(c, path.slice(0, k).map(p => [cx + p[0] * sc, cy - p[1] * sc]), '#fbbf24', 2); const p = path[k - 1]; GK.circ(c, cx + p[0] * sc, cy - p[1] * sc, 4, '#f87171'); }
      CD.panel(c, 640, 30, 300, 170);
      GK.txt(c, `v = ${GK.fmt(sv.v)} km/s`, 660, 66, { b: 1, s: 22 });
      GK.txt(c, `R = 6370 km · h = 100 km`, 660, 100, { s: 16 });
      GK.txt(c, `g₀ = 9,81 m/s²`, 660, 128, { s: 16 });
      GK.txt(c, bl('Gợi ý: GM = g₀R²', 'Hint: GM = g₀R²'), 660, 160, { s: 15, c: '#475569' });
    });
  } });

/* ---------- CĐ I – Bài 2: Cân hành tinh ---------- */
gk('g52', { lesson: '5.2', icon: '🪐', title: 'Cân hành tinh', desc: 'Dùng cường độ trường hấp dẫn để "cân" khối lượng hành tinh, tìm độ cao và điểm cân bằng Trái Đất – Mặt Trăng.',
  en: ['Weigh a planet', 'Use gravitational field strength to "weigh" planets, find heights and the Earth–Moon balance point.'],
  tip: '<p>Cường độ trường hấp dẫn g = GM/r². Ở bề mặt: g₀ = GM/R² ⇒ M = g₀R²/G. Ở độ cao h: g = g₀R²/(R + h)². Tại điểm trường của Trái Đất và Mặt Trăng triệt tiêu: GM/x² = Gm/(d − x)².</p><p class="en2">g = GM/r²; M = g₀R²/G; balance point: M/x² = m/(d − x)².</p>',
  levels: [
    { ty: 'M', R: 6400, g: 9.8, lo: 1, hi: 10, step: .01, vi: 'Hành tinh bán kính R = 6400 km có g₀ = 9,8 N/kg. Chỉnh <b>khối lượng M</b> cho đúng (sai số 1%).', en: 'R = 6400 km, g₀ = 9.8 N/kg. Find the mass M (±1%).' },
    { ty: 'M', R: 3390, g: 3.7, lo: .1, hi: 2, step: .001, vi: 'Hỏa tinh: R = 3390 km, g₀ = 3,7 N/kg. Tìm <b>khối lượng M</b> (sai số 1%).', en: 'Mars: R = 3390 km, g₀ = 3.7 N/kg. Find M (±1%).' },
    { ty: 'h', vi: 'Trái Đất R = 6400 km, g₀ = 9,8 N/kg. Đặt vệ tinh ở <b>độ cao h</b> sao cho g = 4,9 N/kg (sai số 1%).', en: 'Find the height h where g = 4.9 N/kg (±1%).' },
    { ty: 'x', vi: 'Trái Đất – Mặt Trăng cách nhau 384 000 km, M = 81m. Đặt tàu tại <b>điểm trường hấp dẫn bằng 0</b> (sai số ±1000 km).', en: 'Earth–Moon 384 000 km apart, M = 81m. Put the probe where the field is zero (±1000 km).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, G = CD.G; let s;
    if (lv.ty === 'M') s = ui.slider('M', lv.lo, lv.hi, lv.step, (lv.lo + lv.hi) / 2, '×10²⁴ kg', x => GK.fmt(x, 3));
    if (lv.ty === 'h') s = ui.slider('h', 0, 10000, 10, 1000, 'km', x => GK.fmt(x, 0));
    if (lv.ty === 'x') s = ui.slider('x', 200, 380, .1, 300, bl('nghìn km', 'thousand km'), x => GK.fmt(x, 1));
    const gNow = () => { if (lv.ty === 'M') return G * s.v * 1e24 / (lv.R * 1e3) ** 2; if (lv.ty === 'h') return 9.8 * (6400 / (6400 + s.v)) ** 2; const x = s.v * 1e3, d = 384e3; return 81 / (x * x) - 1 / ((d - x) ** 2); };
    CD.chk(ui, () => {
      const g = gNow();
      if (lv.ty === 'M') { const M0 = lv.g * (lv.R * 1e3) ** 2 / G / 1e24; return Math.abs(g - lv.g) / lv.g < .01 ? ui.win(`M = g₀R²/G ≈ ${GK.fmt(M0, 3)}·10²⁴ kg.`) : ui.lose(`g = ${GK.fmt(g, 2)} N/kg ${g > lv.g ? bl('– quá lớn, giảm M', '– too big') : bl('– quá nhỏ, tăng M', '– too small')}.`); }
      if (lv.ty === 'h') return Math.abs(g - 4.9) / 4.9 < .01 ? ui.win(`h = R(√2 − 1) ≈ 2651 km.`) : ui.lose(`g = ${GK.fmt(g, 2)} N/kg.`);
      return CD.near(s.v, 345.6, 1) ? ui.win(`x = 0,9d = 345,6 ${bl('nghìn km', 'thousand km')}.`) : ui.lose(g > 0 ? bl('Trái Đất còn kéo mạnh hơn – dịch về phía Mặt Trăng.', 'Earth still wins – move toward the Moon.') : bl('Mặt Trăng kéo mạnh hơn – dịch về phía Trái Đất.', 'The Moon wins – move toward the Earth.'));
    });
    ui.loop(() => {
      GK.bg(c, W, H, '#0f172a', '#1e293b');
      if (lv.ty === 'x') {
        const x0 = 90, x1 = 870, X = x0 + (x1 - x0) * s.v / 384; GK.circ(c, x0, 240, 50, '#2563eb'); GK.circ(c, x1, 240, 14, '#cbd5e1');
        GK.txt(c, bl('Trái Đất', 'Earth'), x0, 320, { a: 'center', c: '#fff' }); GK.txt(c, bl('Mặt Trăng', 'Moon'), x1, 280, { a: 'center', c: '#fff' });
        const gE = 81 / (s.v ** 2), gM = 1 / ((384 - s.v) ** 2), k = 60 / Math.max(gE, gM);
        GK.txt(c, '🛰️', X - 12, 250, { s: 26 }); GK.arrow(c, X, 200, -gE * k, 0, '#60a5fa', 'g_E'); GK.arrow(c, X, 200, gM * k, 0, '#f1f5f9', 'g_M');
        GK.txt(c, `x = ${GK.fmt(s.v, 1)} ${bl('nghìn km', 'thousand km')}`, 480, 420, { a: 'center', b: 1, s: 22, c: '#fde68a' }); return;
      }
      const Rpx = lv.ty === 'h' ? 90 : 120, cx = 260, cy = 250; GK.circ(c, cx, cy, Rpx, lv.R === 3390 ? '#c2410c' : '#2563eb', '#93c5fd');
      if (lv.ty === 'h') { const r = Rpx * (6400 + s.v) / 6400; GK.circ(c, cx, cy, r, null, '#fde68a55', 1); GK.txt(c, '🛰️', cx + r * .7 - 12, cy - r * .7 + 10, { s: 24 }); }
      const g = gNow(); CD.panel(c, 560, 60, 360, 220);
      GK.txt(c, `g = ${GK.fmt(g, 2)} N/kg`, 580, 110, { b: 1, s: 26 });
      GK.txt(c, lv.ty === 'M' ? `M = ${GK.fmt(s.v, 3)}·10²⁴ kg` : `h = ${GK.fmt(s.v, 0)} km`, 580, 160, { s: 20 });
      GK.txt(c, `G = 6,67·10⁻¹¹ N·m²/kg²`, 580, 200, { s: 16, c: '#475569' });
      GK.txt(c, `${bl('Mục tiêu', 'Target')}: g = ${GK.fmt(lv.ty === 'h' ? 4.9 : lv.g)} N/kg`, 580, 240, { s: 18, c: '#16a34a', b: 1 });
      const bw = Math.min(330, g / 10 * 330); GK.rect(c, 580, 300, 330, 18, '#334155', null, 9); GK.rect(c, 580, 300, bw, 18, '#fbbf24', null, 9);
    });
  } });

/* ---------- CĐ I – Bài 3: Phóng vệ tinh ---------- */
gk('g53', { lesson: '5.3', icon: '🛰️', title: 'Phóng vệ tinh', desc: 'Đặt vệ tinh vào quỹ đạo địa tĩnh, tính tốc độ quỹ đạo và tốc độ thoát của Trái Đất, Mặt Trăng.',
  en: ['Satellite launcher', 'Put a satellite in geostationary orbit; find orbital and escape speeds.'],
  tip: '<p>Vệ tinh bay tròn: v = √(GM/r), T = 2πr/v ⇒ r³ = GMT²/(4π²). Địa tĩnh: T = 24 h ⇒ r ≈ 42 200 km. Tốc độ thoát: ½mv² − GMm/R = 0 ⇒ v = √(2GM/R).</p><p class="en2">v = √(GM/r), r³ = GMT²/4π², v_esc = √(2GM/R).</p>',
  levels: [
    { ty: 'geo', vi: 'Chọn <b>bán kính quỹ đạo r</b> để vệ tinh <b>địa tĩnh</b> (chu kì 24 h, luôn ở trên cùng một điểm). GM = 3,98·10¹⁴ m³/s².', en: 'Choose r for a geostationary orbit (T = 24 h). GM = 3.98·10¹⁴ m³/s².' },
    { ty: 'v', h: 400, vi: 'Trạm vũ trụ bay tròn ở độ cao <b>400 km</b> (R = 6370 km). Chọn <b>tốc độ</b> để quỹ đạo tròn (±0,05 km/s).', en: 'Station at 400 km. Choose the circular-orbit speed (±0.05 km/s).' },
    { ty: 'e', GM: 3.98e14, R: 6.37e6, vi: 'Chọn <b>tốc độ thoát</b> khỏi bề mặt <b>Trái Đất</b> (±0,1 km/s).', en: 'Escape speed from the Earth’s surface (±0.1 km/s).' },
    { ty: 'e', GM: 6.67e-11 * 7.35e22, R: 1.74e6, vi: 'Chọn <b>tốc độ thoát</b> khỏi <b>Mặt Trăng</b>: M = 7,35·10²² kg, R = 1740 km (±0,05 km/s).', en: 'Escape speed from the Moon (±0.05 km/s).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, GM = 3.98e14; let t = 0;
    const s = lv.ty === 'geo' ? ui.slider('r', 7, 60, .05, 20, bl('nghìn km', 'thousand km'), x => GK.fmt(x, 2)) : ui.slider('v', .5, 14, .01, lv.ty === 'v' ? 5 : 6, 'km/s', x => GK.fmt(x));
    const target = () => lv.ty === 'v' ? Math.sqrt(GM / (6.77e6)) / 1000 : Math.sqrt(2 * lv.GM / lv.R) / 1000;
    CD.chk(ui, () => {
      if (lv.ty === 'geo') { const T = 2 * Math.PI * Math.sqrt((s.v * 1e6) ** 3 / GM) / 3600; return CD.near(T, 24, .2) ? ui.win(`r ≈ ${GK.fmt(s.v, 1)} ${bl('nghìn km', 'thousand km')}, T = ${GK.fmt(T, 2)} h.`) : ui.lose(`T = ${GK.fmt(T, 2)} h ${T < 24 ? bl('– quá nhanh, tăng r', '– too fast, raise r') : bl('– quá chậm, giảm r', '– too slow, lower r')}.`); }
      const v0 = target(), tol = lv.ty === 'e' && lv.R < 2e6 ? .05 : lv.ty === 'e' ? .1 : .05;
      return CD.near(s.v, v0, tol) ? ui.win(`v = ${GK.fmt(v0)} km/s.`) : ui.lose(s.v < v0 ? bl('Chưa đủ nhanh.', 'Too slow.') : bl('Quá nhanh.', 'Too fast.'));
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#020617', '#0f172a'); const cx = 300, cy = 240;
      const moon = lv.ty === 'e' && lv.R < 2e6; GK.circ(c, cx, cy, lv.ty === 'geo' ? 25 : moon ? 50 : 60, moon ? '#9ca3af' : '#2563eb', '#93c5fd');
      if (lv.ty === 'geo') {
        const rp = 25 * s.v / 6.37, T = 2 * Math.PI * Math.sqrt((s.v * 1e6) ** 3 / GM) / 3600, ws = 2 * Math.PI / 24, wsat = 2 * Math.PI / T;
        GK.circ(c, cx, cy, rp, null, '#64748b', 1); const ae = t * ws, as = t * wsat;
        GK.line(c, [[cx, cy], [cx + 25 * Math.cos(ae), cy - 25 * Math.sin(ae)]], '#fde047', 3); GK.txt(c, '🛰️', cx + rp * Math.cos(as) - 12, cy - rp * Math.sin(as) + 8, { s: 22 });
        CD.panel(c, 590, 60, 350, 160); GK.txt(c, `T = ${GK.fmt(T, 2)} h`, 610, 110, { b: 1, s: 26 }); GK.txt(c, 'Vạch vàng: điểm trên mặt đất', 610, 142, { s: 14 }); if (isBi()) GK.txt(c, 'Yellow: a point on the ground', 610, 162, { s: 14, c: '#475569' }); GK.txt(c, `r = ${GK.fmt(s.v, 2)}·10⁶ m`, 610, 200, { s: 18 });
      } else {
        const v0 = target(), k = s.v / v0, rp = 90; const path = []; let x = rp, y = 0, vx = 0, vy = Math.sqrt(1 / rp) * k * (lv.ty === 'e' ? Math.SQRT2 * 1 : 1) * 30, mu = 900 * rp / rp;
        // mô phỏng định tính bằng đơn vị không thứ nguyên
        let X = 1, Y = 0, VX = 0, VY = k * (lv.ty === 'e' ? Math.SQRT2 : 1);
        for (let i = 0; i < 1600; i++) { const r = Math.hypot(X, Y), a = -1 / (r * r * r); VX += a * X * .01; VY += a * Y * .01; X += VX * .01; Y += VY * .01; path.push([cx + X * rp, cy - Y * rp]); if (r < (lv.ty === 'e' ? .5 : .66) || r > 8) break; }
        GK.line(c, path, '#fbbf24', 2); GK.txt(c, '🚀', cx + rp - 10, cy + 6, { s: 20 });
        CD.panel(c, 620, 60, 310, 160); GK.txt(c, `v = ${GK.fmt(s.v)} km/s`, 640, 110, { b: 1, s: 26 });
        GK.txt(c, lv.ty === 'v' ? `r = 6370 + 400 km` : (moon ? 'M = 7,35·10²² kg, R = 1740 km' : 'GM = 3,98·10¹⁴ m³/s², R = 6370 km'), 640, 150, { s: 15 });
      }
    });
  } });

/* ---------- CĐ II – Bài 1: Dò đài radio ---------- */
gk('g61', { lesson: '6.1', icon: '📻', title: 'Dò đài radio', desc: 'Xoay núm dò đài theo bước sóng, chọn tần số âm thanh vừa khít một kênh AM, phân biệt sóng AM và FM.',
  en: ['Radio tuner', 'Tune by wavelength, fit audio into an AM channel and tell AM from FM.'],
  tip: '<p>λ = c/f với c = 3·10⁸ m/s. Biến điệu biên độ (AM): biên độ sóng mang thay đổi theo âm thanh, băng thông B = 2fₘ. Biến điệu tần số (FM): tần số sóng mang thay đổi, biên độ không đổi.</p><p class="en2">λ = c/f; AM bandwidth = 2fₘ; FM keeps the amplitude constant.</p>',
  levels: [
    { ty: 'am', vi: 'Một đài AM phát sóng bước sóng <b>λ = 427 m</b>. Xoay núm dò tới đúng tần số (±4 kHz).', en: 'An AM station broadcasts at λ = 427 m. Tune to its frequency (±4 kHz).' },
    { ty: 'fm_m', vi: 'Kênh AM rộng <b>9 kHz</b>. Chọn tần số âm thanh lớn nhất fₘ <b>cao nhất có thể</b> mà không lấn kênh bên cạnh.', en: 'AM channels are 9 kHz wide. Choose the highest audio frequency that still fits.' },
    { ty: 'fm', vi: 'Đài FM có bước sóng <b>λ = 3,00 m</b>. Dò tới đúng tần số (±0,2 MHz).', en: 'An FM station has λ = 3.00 m. Tune to it (±0.2 MHz).' },
    { ty: 'id', vi: 'Quan sát dạng sóng trên màn hình và cho biết đây là sóng <b>AM</b> hay <b>FM</b>. Trả lời đúng 3 lần liên tiếp.', en: 'Look at the waveform: AM or FM? Get 3 in a row.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0, s, kind = Math.random() < .5 ? 'AM' : 'FM', streak = 0;
    if (lv.ty === 'am') s = ui.slider('f', 526, 1606, 1, 900, 'kHz', x => GK.fmt(x, 0));
    if (lv.ty === 'fm') s = ui.slider('f', 88, 108, .1, 95, 'MHz', x => GK.fmt(x, 1));
    if (lv.ty === 'fm_m') s = ui.slider('fₘ', .5, 10, .1, 2, 'kHz', x => GK.fmt(x, 1));
    if (lv.ty === 'id') {
      const ans = k => { ui.attempt(); if (k === kind) { streak++; if (streak >= 3) return ui.win(bl('AM: biên độ thay đổi; FM: tần số thay đổi.', 'AM varies amplitude; FM varies frequency.')); ui.info(`✔ ${bl('Đúng', 'Correct')} (${streak}/3)`); } else { streak = 0; ui.lose(kind === 'AM' ? bl('Biên độ thay đổi ⇒ AM.', 'Amplitude varies ⇒ AM.') : bl('Biên độ không đổi, các gợn sóng dày thưa ⇒ FM.', 'Constant amplitude, varying spacing ⇒ FM.')); } kind = Math.random() < .5 ? 'AM' : 'FM'; };
      ui.btn('AM', () => ans('AM')); ui.btn('FM', () => ans('FM'));
    } else CD.chk(ui, () => {
      if (lv.ty === 'am') { const f0 = 3e8 / 427 / 1e3; return CD.near(s.v, f0, 4) ? ui.win(`f = c/λ ≈ ${GK.fmt(f0, 0)} kHz.`) : ui.lose(bl('Chỉ nghe tiếng rè…', 'Only static…')); }
      if (lv.ty === 'fm') return CD.near(s.v, 100, .2) ? ui.win(`f = c/λ = 100 MHz.`) : ui.lose(bl('Chỉ nghe tiếng rè…', 'Only static…'));
      const B = 2 * s.v; return CD.near(s.v, 4.5, .05) ? ui.win(`B = 2fₘ = 9 kHz.`) : ui.lose(B > 9 ? `B = 2fₘ = ${GK.fmt(B, 1)} kHz > 9 kHz – ${bl('lấn kênh bên cạnh', 'overlaps the next channel')}.` : `B = ${GK.fmt(B, 1)} kHz – ${bl('còn có thể tăng fₘ', 'you can go higher')}.`);
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#fff7ed', '#ffedd5');
      if (lv.ty === 'id') {
        const pts = []; for (let x = 0; x < 880; x += 2) { const u = x / 880 * 6 * Math.PI, m = Math.sin(u * .5 + t); const y = kind === 'AM' ? (1 + .6 * m) * Math.sin(u * 12) : Math.sin(u * 12 + 3 * Math.sin(u * .8 + t)); pts.push([40 + x, 220 - 110 * y]); }
        GK.rect(c, 30, 70, 900, 300, '#022c22', '#16a34a', 10); GK.line(c, pts, '#4ade80', 2); GK.txt(c, `${bl('Chuỗi đúng', 'Streak')}: ${streak}/3`, 40, 420, { b: 1, s: 22 }); return;
      }
      GK.rect(c, 60, 60, 840, 300, '#7c2d12', '#431407', 24); GK.rect(c, 100, 100, 760, 110, '#fef3c7', '#92400e', 8);
      if (lv.ty === 'fm_m') {
        for (let k = 0; k < 5; k++) { const x = 140 + k * 150; GK.rect(c, x, 120, 140, 70, k === 2 ? '#fde68a' : '#e5e7eb', '#92400e', 4); GK.txt(c, bl('kênh', 'ch.') + ' ' + (k + 1), x + 70, 205, { a: 'center', s: 13 }); }
        const w = 2 * s.v / 9 * 140; GK.rect(c, 440 + 70 - w / 2, 135, w, 40, (2 * s.v > 9 ? '#ef4444' : '#2563eb') + 'aa', null, 4);
        GK.txt(c, `B = 2fₘ = ${GK.fmt(2 * s.v, 1)} kHz`, 480, 290, { a: 'center', b: 1, s: 26, c: '#fff' }); return;
      }
      const lo = lv.ty === 'am' ? 526 : 88, hi = lv.ty === 'am' ? 1606 : 108; for (let k = 0; k <= 10; k++) { const x = 120 + k * 72; GK.line(c, [[x, 110], [x, 130]], '#92400e', 2); GK.txt(c, GK.fmt(lo + (hi - lo) * k / 10, 0), x, 150, { a: 'center', s: 13 }); }
      const nx = 120 + 720 * (s.v - lo) / (hi - lo); GK.line(c, [[nx, 105], [nx, 205]], '#dc2626', 4);
      const f0 = lv.ty === 'am' ? 702.6 : 100, d = Math.abs(s.v - f0) / (lv.ty === 'am' ? 30 : 1.5), q = Math.max(0, 1 - d);
      GK.txt(c, `${GK.fmt(s.v, lv.ty === 'am' ? 0 : 1)} ${lv.ty === 'am' ? 'kHz' : 'MHz'} · λ = ${GK.fmt(3e8 / (s.v * (lv.ty === 'am' ? 1e3 : 1e6)), lv.ty === 'am' ? 0 : 2)} m`, 480, 262, { a: 'center', b: 1, s: 26, c: '#fff' });
      for (let k = 0; k < 20; k++) GK.rect(c, 300 + k * 18, 345, 12, -(5 + 40 * (q * Math.abs(Math.sin(t * 6 + k)) + (1 - q) * Math.random() * .3)), q > .7 ? '#4ade80' : '#fbbf24');
    });
  } });

/* ---------- CĐ II – Bài 2: Số hóa âm thanh ---------- */
gk('g62', { lesson: '6.2', icon: '🎚️', title: 'Số hóa âm thanh', desc: 'Chọn số bit và tần số lấy mẫu để chuyển tín hiệu tương tự thành tín hiệu số đủ mịn mà không tốn băng thông.',
  en: ['Digitise the sound', 'Choose bits and sampling rate to digitise a signal finely without wasting bit rate.'],
  tip: '<p>n bit biểu diễn được 2ⁿ mức. Tần số lấy mẫu phải ít nhất gấp đôi tần số cao nhất của tín hiệu (fₛ ≥ 2f_max). Tốc độ bit = fₛ × n (× số kênh).</p><p class="en2">2ⁿ levels; f_s ≥ 2f_max; bit rate = f_s × n.</p>',
  levels: [
    { ty: 'n', vi: 'Cần phân biệt ít nhất <b>50 mức điện áp</b>. Chọn <b>số bit nhỏ nhất</b>.', en: 'At least 50 voltage levels are needed. Choose the fewest bits.' },
    { ty: 'fs', vi: 'Tín hiệu thoại có tần số cao nhất <b>4 kHz</b>. Chọn <b>tần số lấy mẫu nhỏ nhất</b> vẫn khôi phục được tín hiệu.', en: 'Speech up to 4 kHz. Choose the lowest usable sampling rate.' },
    { ty: 'br', vi: 'Lấy mẫu 8 kHz, đường truyền <b>64 kbit/s</b>. Chọn <b>số bit mỗi mẫu</b> dùng hết đường truyền.', en: 'Sampling at 8 kHz on a 64 kbit/s line. Choose bits per sample to use it fully.' },
    { ty: 'bud', vi: 'Điện áp 0 – 5 V cần bước lượng tử <b>≤ 0,05 V</b>, lấy mẫu 8 kHz, tốc độ bit <b>≤ 64 kbit/s</b>. Chọn số bit phù hợp.', en: '0–5 V with step ≤ 0.05 V, 8 kHz, bit rate ≤ 64 kbit/s. Choose the bits.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0;
    const sn = lv.ty !== 'fs' ? ui.slider('n', 1, 10, 1, 3, 'bit', x => GK.fmt(x, 0)) : null;
    const sf = lv.ty === 'fs' ? ui.slider('fₛ', 1, 20, .5, 3, 'kHz', x => GK.fmt(x, 1)) : null;
    CD.chk(ui, () => {
      if (lv.ty === 'n') return sn.v === 6 ? ui.win('2⁶ = 64 ≥ 50 > 2⁵ = 32.') : ui.lose(2 ** sn.v < 50 ? `2^${sn.v} = ${2 ** sn.v} < 50.` : bl('Đủ mức nhưng chưa phải ít bit nhất.', 'Enough, but not the fewest.'));
      if (lv.ty === 'fs') return sf.v === 8 ? ui.win('fₛ = 2f_max = 8 kHz.') : ui.lose(sf.v < 8 ? bl('Lấy mẫu quá thưa – tín hiệu bị méo.', 'Too few samples – the signal is distorted.') : bl('Được, nhưng chưa nhỏ nhất.', 'Works, but not the lowest.'));
      if (lv.ty === 'br') return sn.v === 8 ? ui.win('8 kHz × 8 bit = 64 kbit/s.') : ui.lose(`${8 * sn.v} kbit/s.`);
      const step = 5 / (2 ** sn.v - 1), br = 8 * sn.v; return step <= .05 && br <= 64 ? ui.win(`${bl('Bước', 'Step')} ${GK.fmt(step, 3)} V · ${br} kbit/s.`) : ui.lose(step > .05 ? `${bl('Bước', 'Step')} ${GK.fmt(step, 3)} V > 0,05 V.` : `${br} kbit/s > 64 kbit/s.`);
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#f5f3ff', '#ede9fe'); const x0 = 60, x1 = 900, y0 = 380, A = 140;
      GK.line(c, [[x0, y0 - A], [x0, y0 + 10]], '#334155', 2); GK.line(c, [[x0, y0], [x1, y0]], '#334155', 2);
      const f = 4, dur = 1, sig = x => .5 + .45 * Math.sin(2 * Math.PI * f * x) * Math.cos(2 * Math.PI * 1.3 * x);
      const pts = []; for (let i = 0; i <= 400; i++) { const x = i / 400; pts.push([x0 + x * (x1 - x0), y0 - 2 * A * sig(x) / 1.1]); } GK.line(c, pts, '#7c3aed', 2);
      const n = sn ? sn.v : 8, L = 2 ** n, fs = sf ? sf.v : 40, st = []; for (let x = 0; x <= dur; x += 1 / (fs * 1.25)) { const q = Math.round(sig(x) * (L - 1)) / (L - 1); st.push([x0 + x * (x1 - x0), y0 - 2 * A * q / 1.1]); }
      const step = []; st.forEach((p, i) => { step.push(p); if (st[i + 1]) step.push([st[i + 1][0], p[1]]); }); GK.line(c, step, '#f97316', 3); st.forEach(p => GK.circ(c, p[0], p[1], 3, '#ea580c'));
      CD.panel(c, 560, 20, 360, 110);
      GK.txt(c, `n = ${n} bit → 2ⁿ = ${L} ${bl('mức', 'levels')}`, 580, 60, { b: 1, s: 20 });
      GK.txt(c, sf ? `fₛ = ${GK.fmt(fs, 1)} kHz (f_max = 4 kHz)` : `${bl('Tốc độ bit', 'Bit rate')} = 8 kHz × ${n} = ${8 * n} kbit/s`, 580, 100, { s: 18 });
    });
  } });

/* ---------- CĐ II – Bài 3: Kéo cáp quang ---------- */
gk('g63', { lesson: '6.3', icon: '🔦', title: 'Kéo cáp quang', desc: 'Tính suy giảm theo đêxiben, đặt bộ khuếch đại đúng chỗ để tín hiệu tới máy thu không quá yếu, không quá mạnh.',
  en: ['Lay the fibre', 'Use decibels and place amplifiers so the signal arrives neither too weak nor too strong.'],
  tip: '<p>Mức công suất: P(dBm) = 10 lg(P/1 mW). Suy giảm (dB) = 10 lg(P_vào/P_ra) = hệ số suy hao × chiều dài. Bộ khuếch đại 20 dB cộng thêm 20 dB vào mức tín hiệu.</p><p class="en2">dBm = 10 lg(P/1 mW); loss = α·L; a 20 dB amplifier adds 20 dB.</p>',
  levels: [
    { ty: 'L', vi: 'Tín hiệu vào <b>10 dBm</b>, sợi quang suy hao <b>0,2 dB/km</b>, máy thu cần ít nhất <b>−20 dBm</b>. Kéo cáp <b>dài nhất có thể</b> (±2 km).', en: 'Input 10 dBm, 0.2 dB/km, receiver ≥ −20 dBm. Longest possible cable (±2 km).' },
    { ty: 'A1', vi: 'Cáp dài <b>200 km</b>. Đặt <b>một bộ khuếch đại 20 dB</b>: tín hiệu vào nó phải ≥ −20 dBm và ra không quá <b>10 dBm</b> (quá tải).', en: '200 km cable, one 20 dB amplifier: input ≥ −20 dBm, output ≤ 10 dBm.' },
    { ty: 'A2', vi: 'Cáp dài <b>300 km</b>, đặt <b>hai bộ khuếch đại 20 dB</b> với cùng điều kiện; máy thu cuối cần ≥ −20 dBm.', en: '300 km cable, two 20 dB amplifiers, same rules; receiver ≥ −20 dBm.' },
    { ty: 'P', vi: 'Tín hiệu <b>2 mW</b> qua <b>5 km</b> cáp suy hao 0,3 dB/km. Chọn <b>công suất ra</b> (±0,02 mW).', en: '2 mW through 5 km at 0.3 dB/km. Choose the output power (±0.02 mW).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui, a = .2; let s1, s2;
    if (lv.ty === 'L') s1 = ui.slider('L', 10, 300, 1, 60, 'km', x => GK.fmt(x, 0));
    if (lv.ty === 'A1') s1 = ui.slider(bl('Vị trí khuếch đại', 'Amplifier at'), 0, 200, 1, 40, 'km', x => GK.fmt(x, 0));
    if (lv.ty === 'A2') { s1 = ui.slider(bl('Khuếch đại 1', 'Amp 1'), 0, 300, 1, 60, 'km', x => GK.fmt(x, 0)); s2 = ui.slider(bl('Khuếch đại 2', 'Amp 2'), 0, 300, 1, 160, 'km', x => GK.fmt(x, 0)); }
    if (lv.ty === 'P') s1 = ui.slider('P_ra', .5, 2, .01, 1, 'mW', x => GK.fmt(x));
    const Ltot = () => lv.ty === 'L' ? s1.v : lv.ty === 'A1' ? 200 : 300;
    const amps = () => lv.ty === 'A1' ? [s1.v] : lv.ty === 'A2' ? [s1.v, s2.v].sort((p, q) => p - q) : [];
    function profile() { const pts = [], ev = []; let lvl = 10, xp = 0; for (const x of amps()) { lvl -= a * (x - xp); ev.push([x, lvl, lvl + 20]); lvl += 20; xp = x; } lvl -= a * (Ltot() - xp); return { ev, end: lvl }; }
    CD.chk(ui, () => {
      if (lv.ty === 'P') { const P0 = 2 * 10 ** (-.15); return CD.near(s1.v, P0, .02) ? ui.win(`${bl('Suy giảm', 'Loss')} 1,5 dB ⇒ P = 2·10^(−0,15) ≈ ${GK.fmt(P0)} mW.`) : ui.lose(bl('Chưa đúng – tính suy giảm theo dB trước.', 'Not yet – find the loss in dB first.')); }
      const p = profile();
      if (lv.ty === 'L') return CD.near(s1.v, 150, 2) ? ui.win('L = (10 − (−20))/0,2 = 150 km.') : ui.lose(p.end < -20 ? `${bl('Máy thu chỉ nhận', 'Receiver gets')} ${GK.fmt(p.end, 1)} dBm.` : bl('Vẫn kéo dài thêm được.', 'You can go further.'));
      for (const [x, pin, pout] of p.ev) { if (pin < -20) return ui.lose(`${bl('Tín hiệu vào khuếch đại tại', 'Signal into amp at')} ${x} km = ${GK.fmt(pin, 1)} dBm < −20 dBm.`); if (pout > 10) return ui.lose(`${bl('Khuếch đại tại', 'Amp at')} ${x} km ${bl('quá tải', 'overloads')}: ${GK.fmt(pout, 1)} dBm.`); }
      if (p.end < -20) return ui.lose(`${bl('Máy thu', 'Receiver')}: ${GK.fmt(p.end, 1)} dBm.`);
      ui.win(`${bl('Máy thu nhận', 'Receiver gets')} ${GK.fmt(p.end, 1)} dBm.`);
    });
    ui.loop(() => {
      GK.bg(c, W, H, '#ecfeff', '#cffafe'); const x0 = 70, x1 = 900, L = lv.ty === 'P' ? 5 : Ltot(), sx = (x1 - x0) / Math.max(L, lv.ty === 'L' ? 300 : L);
      const Y = db => 260 - db * 5; [10, 0, -10, -20, -30].forEach(d => { GK.line(c, [[x0, Y(d)], [x1, Y(d)]], d === -20 || d === 10 ? '#ef4444' : '#cbd5e1', 1, [4, 4]); GK.txt(c, d + ' dBm', 10, Y(d) + 5, { s: 13 }); });
      if (lv.ty === 'P') { GK.rect(c, x0, 400, x1 - x0, 14, '#0891b2', null, 7); GK.txt(c, '2 mW → 5 km · 0,3 dB/km → ?', 480, 120, { a: 'center', b: 1, s: 26 }); GK.txt(c, `P_ra = ${GK.fmt(s1.v)} mW = ${GK.fmt(10 * Math.log10(s1.v), 2)} dBm`, 480, 180, { a: 'center', s: 22 }); return; }
      GK.rect(c, x0, 400, L * sx, 14, '#0891b2', null, 7);
      const p = profile(), pts = [[x0, Y(10)]]; let lvl = 10, xp = 0; for (const [x, pin, pout] of p.ev) { pts.push([x0 + x * sx, Y(pin)]); pts.push([x0 + x * sx, Y(pout)]); GK.rect(c, x0 + x * sx - 10, 392, 20, 30, '#f59e0b', '#92400e', 4); xp = x; }
      pts.push([x0 + L * sx, Y(p.end)]); GK.line(c, pts, '#0e7490', 3); GK.txt(c, '📡', x0 + L * sx - 12, 395, { s: 24 });
      GK.txt(c, `${bl('Máy thu', 'Receiver')}: ${GK.fmt(p.end, 1)} dBm`, 600, 60, { b: 1, s: 22, c: p.end >= -20 ? '#16a34a' : '#dc2626' });
    });
  } });

/* ---------- CĐ III – Bài 1: Đèn đường thông minh ---------- */
gk('g71', { lesson: '7.1', icon: '🌆', title: 'Đèn đường thông minh', desc: 'Chọn điện trở trong mạch chia áp với quang điện trở, nhiệt điện trở để đèn tự bật đúng lúc.',
  en: ['Smart street light', 'Choose resistors in LDR and thermistor dividers so the light switches at the right moment.'],
  tip: '<p>Mạch chia áp: U₂ = U·R₂/(R₁ + R₂). Quang điện trở (LDR): trời càng tối, điện trở càng lớn. Nhiệt điện trở NTC: nhiệt độ càng cao, điện trở càng nhỏ.</p><p class="en2">U₂ = U·R₂/(R₁ + R₂); LDR resistance rises in the dark; NTC resistance falls when hot.</p>',
  levels: [
    { ty: 'R1', Rl: 40, vi: 'Nguồn 9 V, R₁ (trên) nối tiếp LDR (dưới). Đèn bật khi điện áp trên LDR đạt <b>6,0 V</b>. Lúc chạng vạng LDR = <b>40 kΩ</b>. Chọn <b>R₁</b>.', en: '9 V, R₁ on top, LDR below. The light turns on at 6.0 V across the LDR. At dusk LDR = 40 kΩ. Choose R₁.' },
    { ty: 'R1', Rl: 20, vi: 'Như trên nhưng LDR lúc chạng vạng = <b>20 kΩ</b>. Chọn <b>R₁</b>.', en: 'Same, but LDR = 20 kΩ at dusk. Choose R₁.' },
    { ty: 'R2', vi: 'Báo nóng: NTC ở trên (10 kΩ ở nhiệt độ báo động), điện trở R₂ ở dưới, nguồn 9 V. Báo động khi U trên R₂ đạt <b>3,0 V</b>. Chọn <b>R₂</b>.', en: 'Heat alarm: NTC on top (10 kΩ at alarm temperature), R₂ below, 9 V. Alarm at 3.0 V across R₂. Choose R₂.' },
    { ty: 'E', vi: 'R₁ = 10 kΩ, ngưỡng 6,0 V, LDR có R = 500/E^0,9 kΩ (E: độ rọi, lux). Đèn bật ở <b>độ rọi</b> bao nhiêu? (±1,5 lux)', en: 'R₁ = 10 kΩ, threshold 6.0 V, LDR R = 500/E^0.9 kΩ. At what illuminance does it switch? (±1.5 lux)' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let s;
    if (lv.ty === 'R1') s = ui.slider('R₁', 1, 100, 1, 50, 'kΩ', x => GK.fmt(x, 0));
    if (lv.ty === 'R2') s = ui.slider('R₂', 1, 30, .5, 15, 'kΩ', x => GK.fmt(x, 1));
    if (lv.ty === 'E') s = ui.slider('E', 1, 200, .5, 100, 'lux', x => GK.fmt(x, 1));
    const U = () => { if (lv.ty === 'R1') return 9 * lv.Rl / (s.v + lv.Rl); if (lv.ty === 'R2') return 9 * s.v / (10 + s.v); const R = 500 / s.v ** .9; return 9 * R / (10 + R); };
    CD.chk(ui, () => {
      const u = U();
      if (lv.ty === 'R1') { const R0 = lv.Rl / 2; return s.v === R0 ? ui.win(`9·${lv.Rl}/(R₁ + ${lv.Rl}) = 6 ⇒ R₁ = ${R0} kΩ.`) : ui.lose(`U_LDR = ${GK.fmt(u, 2)} V ${u > 6 ? bl('– đèn bật quá sớm', '– switches too early') : bl('– đèn bật quá muộn', '– switches too late')}.`); }
      if (lv.ty === 'R2') return s.v === 5 ? ui.win('9R₂/(10 + R₂) = 3 ⇒ R₂ = 5 kΩ.') : ui.lose(`U₂ = ${GK.fmt(u, 2)} V.`);
      const E0 = 25 ** (1 / .9); return CD.near(s.v, E0, 1.5) ? ui.win(`R_LDR = 20 kΩ ⇒ E = 25^(1/0,9) ≈ ${GK.fmt(E0, 1)} lux.`) : ui.lose(`U_LDR = ${GK.fmt(u, 2)} V ${u > 6 ? bl('(đèn đang bật)', '(light on)') : bl('(đèn đang tắt)', '(light off)')}.`);
    });
    ui.loop(() => {
      const u = U(), on = lv.ty === 'R2' ? u >= 3 : u >= 6; const dark = lv.ty === 'E' ? Math.max(0, 1 - s.v / 150) : .5;
      GK.bg(c, W, H, `rgb(${30 + 200 * (1 - dark)},${40 + 190 * (1 - dark)},${90 + 140 * (1 - dark)})`, '#1e293b');
      GK.rect(c, 40, 380, 500, 60, '#334155'); GK.line(c, [[200, 380], [200, 160], [260, 160]], '#475569', 8);
      if (on && lv.ty !== 'R2') { const g = c.createRadialGradient(270, 180, 5, 270, 260, 160); g.addColorStop(0, '#fde047cc'); g.addColorStop(1, '#fde04700'); c.fillStyle = g; c.fillRect(100, 160, 340, 230); }
      GK.circ(c, 270, 172, 16, on ? '#fde047' : '#9ca3af'); if (lv.ty === 'R2' && on) GK.txt(c, '🚨', 320, 190, { s: 36 });
      CD.panel(c, 580, 40, 350, 380); const X = 700;
      GK.line(c, [[X, 70], [X, 400]], '#334155', 3); GK.txt(c, '+9 V', X + 10, 75, { s: 16, b: 1 }); GK.txt(c, '0 V', X + 10, 405, { s: 16, b: 1 });
      GK.rect(c, X - 18, 110, 36, 100, '#fff', '#334155'); GK.rect(c, X - 18, 260, 36, 100, '#fff', '#334155');
      const top = lv.ty === 'R2' ? 'NTC 10 kΩ' : `R₁ = ${GK.fmt(lv.ty === 'E' ? 10 : s.v, 0)} kΩ`, bot = lv.ty === 'R2' ? `R₂ = ${GK.fmt(s.v, 1)} kΩ` : `LDR ${GK.fmt(lv.ty === 'E' ? 500 / s.v ** .9 : lv.Rl, 1)} kΩ`;
      GK.txt(c, top, X - 26, 165, { a: 'right', s: 16 }); GK.txt(c, bot, X - 26, 315, { a: 'right', s: 16 });
      GK.line(c, [[X, 235], [X + 60, 235]], '#334155', 2); GK.txt(c, `U = ${GK.fmt(u, 2)} V`, X + 66, 241, { b: 1, s: 20, c: on ? '#16a34a' : '#dc2626' });
      if (lv.ty === 'E') GK.txt(c, `E = ${GK.fmt(s.v, 1)} lux`, 60, 60, { b: 1, s: 24, c: '#fff' });
    });
  } });

/* ---------- CĐ III – Bài 2: Khuếch đại vừa đủ ---------- */
gk('g72', { lesson: '7.2', icon: '🔊', title: 'Khuếch đại vừa đủ', desc: 'Chọn hệ số khuếch đại không để op-amp bão hòa, chọn điện trở cho LED và điện áp cho relay.',
  en: ['Just enough gain', 'Choose a gain that avoids saturation, a resistor for the LED and a voltage for the relay.'],
  tip: '<p>U_r = K·U_v nhưng không vượt điện áp nguồn (bão hòa). LED cần điện trở nối tiếp R = (U_r − U_LED)/I. Relay đóng khi dòng qua cuộn dây đủ lớn: I = (U − U_điốt)/R_cuộn.</p><p class="en2">U_out = K·U_in up to the supply; R = (U_out − U_LED)/I; relay current I = (U − U_diode)/R_coil.</p>',
  levels: [
    { ty: 'K', vi: 'Tín hiệu vào <b>0,5 V</b>, cần ra <b>10 V</b> (nguồn ±12 V). Chọn <b>K</b>.', en: 'Input 0.5 V, need 10 V out (supply ±12 V). Choose K.' },
    { ty: 'Kmax', vi: 'Nguồn <b>±9 V</b>, tín hiệu vào biên độ <b>0,5 V</b>. Chọn <b>K lớn nhất</b> mà đỉnh sóng không bị cắt.', en: 'Supply ±9 V, input amplitude 0.5 V. Largest K without clipping.' },
    { ty: 'R', vi: 'Lối ra 9,0 V, LED đỏ cần <b>2,0 V và 20 mA</b>. Chọn <b>điện trở nối tiếp</b>.', en: 'Output 9.0 V, LED needs 2.0 V and 20 mA. Choose the series resistor.' },
    { ty: 'U', vi: 'Cuộn relay <b>450 Ω</b> nối tiếp điốt <b>0,7 V</b>; relay đóng khi dòng ≥ <b>20 mA</b>. Chọn <b>điện áp ra nhỏ nhất</b> đủ đóng relay.', en: 'Relay coil 450 Ω with a 0.7 V diode; closes at ≥ 20 mA. Choose the smallest output voltage.' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0, s;
    if (lv.ty === 'K' || lv.ty === 'Kmax') s = ui.slider('K', 1, 40, 1, 5, '', x => GK.fmt(x, 0));
    if (lv.ty === 'R') s = ui.slider('R', 50, 1000, 10, 200, 'Ω', x => GK.fmt(x, 0));
    if (lv.ty === 'U') s = ui.slider('U_r', 5, 12, .1, 7, 'V', x => GK.fmt(x, 1));
    const sup = lv.ty === 'K' ? 12 : 9;
    CD.chk(ui, () => {
      if (lv.ty === 'K') return s.v === 20 ? ui.win('K = 10/0,5 = 20.') : ui.lose(`U_r = ${GK.fmt(Math.min(12, .5 * s.v), 1)} V.`);
      if (lv.ty === 'Kmax') return s.v === 18 ? ui.win('K·0,5 = 9 V ⇒ K = 18.') : ui.lose(.5 * s.v > 9 ? bl('Đỉnh sóng bị cắt – bão hòa!', 'Clipped – saturated!') : bl('Chưa bão hòa, còn tăng được.', 'No clipping yet – go higher.'));
      if (lv.ty === 'R') { const I = (9 - 2) / s.v * 1000; return s.v === 350 ? ui.win('R = (9 − 2)/0,020 = 350 Ω.') : ui.lose(`I = ${GK.fmt(I, 1)} mA ${I > 20 ? bl('– LED có thể cháy', '– LED may burn') : bl('– LED sáng yếu', '– LED is dim')}.`); }
      const I = (s.v - .7) / 450 * 1000; return CD.near(s.v, 9.7, .05) ? ui.win('U = 0,7 + 0,020·450 = 9,7 V.') : ui.lose(`I = ${GK.fmt(I, 1)} mA ${I < 20 ? bl('– relay chưa đóng', '– relay stays open') : bl('– đóng được nhưng chưa nhỏ nhất', '– closes, but not the smallest')}.`);
    });
    ui.loop(dt => {
      t += dt; GK.bg(c, W, H, '#f0fdf4', '#dcfce7');
      if (lv.ty === 'K' || lv.ty === 'Kmax') {
        const y0 = 240, k = 16; GK.line(c, [[40, y0], [920, y0]], '#94a3b8', 1); [sup, -sup].forEach(v => GK.line(c, [[40, y0 - v * k], [920, y0 - v * k]], '#ef4444', 2, [6, 4]));
        GK.txt(c, `+${sup} V`, 44, y0 - sup * k - 6, { s: 14, c: '#ef4444' }); GK.txt(c, `−${sup} V`, 44, y0 + sup * k + 18, { s: 14, c: '#ef4444' });
        const pi = [], po = []; for (let x = 0; x <= 880; x += 3) { const v = .5 * Math.sin(x / 50 + t * 2); pi.push([40 + x, y0 - v * k]); po.push([40 + x, y0 - Math.max(-sup, Math.min(sup, s.v * v)) * k]); }
        GK.line(c, pi, '#2563eb', 2); GK.line(c, po, '#16a34a', 3); GK.txt(c, `U_v (${bl('xanh dương', 'blue')}) · U_r = K·U_v (${bl('xanh lá', 'green')})`, 480, 460, { a: 'center', s: 16 }); return;
      }
      CD.panel(c, 120, 60, 720, 360); GK.rect(c, 180, 180, 110, 110, '#1e293b', null, 8); GK.txt(c, 'op-amp', 235, 242, { a: 'center', c: '#fff', b: 1 });
      GK.line(c, [[290, 235], [420, 235]], '#334155', 3);
      if (lv.ty === 'R') {
        const I = 7 / s.v * 1000; GK.rect(c, 420, 220, 120, 30, '#fff', '#334155'); GK.txt(c, `${GK.fmt(s.v, 0)} Ω`, 480, 241, { a: 'center', s: 15 }); GK.line(c, [[540, 235], [620, 235]], '#334155', 3);
        const b = Math.min(1, I / 20); GK.circ(c, 650, 235, 26, I > 26 ? '#57534e' : `rgba(239,68,68,${.25 + .75 * b})`, '#7f1d1d', 3); if (I > 26) GK.txt(c, '💥', 676, 215, { s: 26 });
        GK.txt(c, `I = ${GK.fmt(I, 1)} mA`, 480, 340, { a: 'center', b: 1, s: 24 });
      } else {
        const I = (s.v - .7) / 450 * 1000, on = I >= 20; GK.rect(c, 420, 200, 120, 70, '#fde68a', '#92400e', 6); GK.txt(c, 'relay 450 Ω', 480, 240, { a: 'center', s: 15 });
        GK.line(c, [[560, 200], on ? [640, 200] : [630, 170]], '#334155', 4); GK.txt(c, on ? '💡' : '⚫', 660, 210, { s: 30 });
        GK.txt(c, `U_r = ${GK.fmt(s.v, 1)} V · I = ${GK.fmt(I, 1)} mA`, 480, 340, { a: 'center', b: 1, s: 24, c: on ? '#16a34a' : '#dc2626' });
      }
    });
  } });

/* ---------- CĐ III – Bài 3: Nhà thông minh ---------- */
gk('g73', { lesson: '7.3', icon: '🏠', title: 'Nhà thông minh', desc: 'Chỉnh điện áp ngưỡng của mạch so sánh để đèn, chuông báo gas, máy sưởi và quạt tự bật đúng lúc.',
  en: ['Smart home', 'Set the comparator thresholds so the light, gas alarm, heater and fan switch at the right time.'],
  tip: '<p>Mạch so sánh dùng op-amp: U_s > U₀ thì lối ra bão hòa dương (thiết bị bật), U_s < U₀ thì bão hòa âm. U_s lấy từ mạch chia áp có cảm biến. NTC: R = R₂₅·e^(B(1/T − 1/298)).</p><p class="en2">Comparator: output high when U_s > U₀. NTC: R = R₂₅·e^(B(1/T − 1/298)).</p>',
  levels: [
    { ty: 'light', vi: 'Nguồn 9 V, R₁ = 10 kΩ ở trên, LDR ở dưới (U_s lấy trên LDR). Đèn phải bật khi LDR <b>≥ 20 kΩ</b>. Chọn <b>U₀</b>.', en: '9 V, R₁ = 10 kΩ on top, LDR below. The light must turn on when LDR ≥ 20 kΩ. Choose U₀.' },
    { ty: 'gas', vi: 'Cảm biến gas R₁ ở trên (sạch 40 kΩ, có gas 5 kΩ), R₂ = 10 kΩ ở dưới, nguồn 9 V. Chọn U₀ để <b>chỉ báo khi có gas</b>.', en: 'Gas sensor on top (40 kΩ clean, 5 kΩ with gas), R₂ = 10 kΩ, 9 V. Alarm only with gas.' },
    { ty: 'heat', vi: 'Máy sưởi: R₁ = 10 kΩ ở trên, NTC (10 kΩ ở 25 °C) ở dưới. Máy sưởi bật khi lạnh <b>dưới 25 °C</b>. Chọn <b>U₀</b>.', en: 'Heater: R₁ = 10 kΩ on top, NTC (10 kΩ at 25 °C) below. Heater on below 25 °C. Choose U₀.' },
    { ty: 'fan', vi: 'Quạt: NTC (10 kΩ ở 25 °C, B = 3500 K) ở trên, R₂ = 10 kΩ ở dưới, nguồn 9 V. Quạt bật khi nóng <b>trên 35 °C</b>. Chọn <b>U₀</b> (±0,05 V).', en: 'Fan: NTC (10 kΩ at 25 °C, B = 3500 K) on top, R₂ = 10 kΩ below. Fan on above 35 °C. Choose U₀ (±0.05 V).' }
  ],
  play(lv, ui) {
    const { ctx: c, W, H } = ui; let t = 0;
    const s = ui.slider('U₀', 0, 9, .01, 1, 'V', x => GK.fmt(x));
    const ntc = T => 10 * Math.exp(3500 * (1 / (T + 273.15) - 1 / 298.15));
    let env = lv.ty === 'light' ? 20 : lv.ty === 'gas' ? 0 : 25;
    const sEnv = lv.ty === 'light' ? ui.slider('LDR', 1, 80, 1, 10, 'kΩ', x => GK.fmt(x, 0), v => env = v) : lv.ty === 'gas' ? ui.slider(bl('Có gas', 'Gas'), 0, 1, 1, 0, '', x => x ? bl('có', 'yes') : bl('không', 'no'), v => env = v) : ui.slider('T', 0, 50, .5, 25, '°C', x => GK.fmt(x, 1), v => env = v);
    env = sEnv.v;
    const Us = () => { if (lv.ty === 'light') return 9 * env / (10 + env); if (lv.ty === 'gas') return 9 * 10 / ((env ? 5 : 40) + 10); if (lv.ty === 'heat') { const R = ntc(env); return 9 * R / (10 + R); } const R = ntc(env); return 9 * 10 / (R + 10); };
    CD.chk(ui, () => {
      const u = s.v;
      if (lv.ty === 'light') return CD.near(u, 6, .05) ? ui.win('U_s = 9·20/30 = 6,0 V ⇒ U₀ = 6,0 V.') : ui.lose(u < 6 ? bl('Đèn bật cả khi trời còn sáng.', 'The light turns on too early.') : bl('Trời đã tối (20 kΩ) mà đèn chưa bật.', 'Dark enough (20 kΩ) but still off.'));
      if (lv.ty === 'gas') return u > 1.8 && u < 6 ? ui.win(`${bl('Sạch', 'Clean')}: 1,8 V · gas: 6,0 V ⇒ 1,8 V < U₀ < 6,0 V.`) : ui.lose(u <= 1.8 ? bl('Báo động giả cả khi không khí sạch!', 'False alarm in clean air!') : bl('Có gas mà chuông không kêu!', 'Gas present but no alarm!'));
      if (lv.ty === 'heat') return CD.near(u, 4.5, .05) ? ui.win('NTC = 10 kΩ ở 25 °C ⇒ U₀ = 4,5 V.') : ui.lose(bl('Máy sưởi chưa chuyển trạng thái đúng ở 25 °C.', 'The heater does not switch at 25 °C.'));
      const u0 = 90 / (ntc(35) + 10); return CD.near(u, u0, .05) ? ui.win(`R_NTC(35 °C) ≈ ${GK.fmt(ntc(35), 2)} kΩ ⇒ U₀ = ${GK.fmt(u0)} V.`) : ui.lose(bl('Quạt chưa bật đúng ở 35 °C. Tính R_NTC ở 35 °C.', 'The fan does not switch at 35 °C. Find R_NTC at 35 °C.'));
    });
    ui.loop(dt => {
      t += dt; const u = Us(), on = u > s.v; GK.bg(c, W, H, lv.ty === 'light' ? `rgb(${255 - env * 2.5},${255 - env * 2.5},${255 - env * 1.5})` : '#f8fafc', '#e2e8f0');
      GK.line(c, [[80, 220], [260, 80], [440, 220]], '#7c2d12', 10); GK.rect(c, 110, 220, 300, 200, '#fef3c7', '#92400e', 4);
      const icon = { light: on ? '💡' : '⚫', gas: on ? '🚨' : '🔕', heat: on ? '🔥' : '❄️', fan: on ? '🌀' : '⏸️' }[lv.ty];
      GK.txt(c, icon, 225, 340, { s: 64 }); if (lv.ty === 'gas' && env) GK.txt(c, '💨', 150, 280, { s: 30 });
      CD.panel(c, 520, 50, 400, 360);
      GK.txt(c, `U_s = ${GK.fmt(u)} V`, 540, 100, { b: 1, s: 26 }); GK.txt(c, `U₀ = ${GK.fmt(s.v)} V`, 540, 145, { b: 1, s: 26, c: '#7c3aed' });
      GK.txt(c, on ? bl('U_s > U₀ ⇒ BẬT', 'U_s > U₀ ⇒ ON') : bl('U_s < U₀ ⇒ TẮT', 'U_s < U₀ ⇒ OFF'), 540, 195, { b: 1, s: 22, c: on ? '#16a34a' : '#dc2626' });
      if (lv.ty === 'heat' || lv.ty === 'fan') GK.txt(c, `R_NTC = ${GK.fmt(ntc(env), 2)} kΩ`, 540, 240, { s: 18 });
      const bw = 340; GK.rect(c, 540, 300, bw, 20, '#e2e8f0', null, 10); GK.rect(c, 540, 300, bw * u / 9, 20, '#38bdf8', null, 10); GK.line(c, [[540 + bw * s.v / 9, 290], [540 + bw * s.v / 9, 330]], '#7c3aed', 4);
      GK.txt(c, '0 V', 540, 350, { s: 14 }); GK.txt(c, '9 V', 540 + bw, 350, { a: 'right', s: 14 });
    });
  } });

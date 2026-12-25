/* Game Vật lí 12 – Chương I (khóa h11…h17, bài 121.1 … 121.7). */
(function () {
  const g = 9.8, fm = (x, d = 2) => GK.fmt(x, d);

  /* ---- Khung 1: chỉnh thanh trượt rồi kiểm tra ---- */
  function mk(key, o) {
    o.play = function (lv, ui) {
      const { ctx: c, W, H } = ui; let p = null, res = null;
      const S = o.sl(lv).map(s => ui.slider(s[0], s[1], s[2], s[3], s[4], s[5], v => fm(v)));
      const val = () => S.map(s => s.v);
      S.forEach(s => s.inp.addEventListener('input', () => { p = null; res = null; }));
      ui.btn((o.act || '✔ ' + bl('Kiểm tra', 'Check')), () => { if (res && p < 1) return; ui.attempt(); ui.msg(''); res = o.judge(lv, val()); p = 0; });
      ui.loop(dt => {
        if (res && p < 1) { p = Math.min(1, p + dt / (o.dur || .4)); if (p >= 1) res.ok ? ui.win(res.vi, res.en) : ui.lose(res.vi, res.en); }
        GK.bg(c, W, H); o.draw(c, lv, val(), p);
      });
    };
    gk(key, o);
  }

  /* ---- Khung 2: phân loại thẻ ---- */
  function wrap(c, text, x, y, maxW, lh, o) {
    c.save(); c.font = `700 ${o.s}px ${GK.F}`; const words = text.split(' '), lines = []; let cur = '';
    words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    lines.push(cur); c.restore();
    lines.forEach((l, i) => GK.txt(c, l, x, y + (i - (lines.length - 1) / 2) * lh, o));
    return lines.length;
  }
  function sorter(key, o) {
    o.play = function (lv, ui) {
      const { ctx: c, W, H } = ui; const items = shuffle(lv.items); let k = 0, wrong = 0, flash = '';
      const draw = () => {
        GK.bg(c, W, H); GK.txt(c, `${Math.min(k + 1, items.length)} / ${items.length}`, 40, 50, { s: 22, b: 1, c: '#475569' });
        GK.txt(c, `${bl('Sai', 'Wrong')}: ${wrong}`, 920, 50, { a: 'right', s: 22, b: 1, c: '#e11d48' });
        GK.rect(c, 130, 110, 700, 270, '#fff', flash === 'no' ? '#e11d48' : flash === 'ok' ? '#16a34a' : '#93c5fd', 22, 5);
        if (k < items.length) { wrap(c, items[k][0], 480, 225, 620, 46, { a: 'center', s: 36, b: 1 }); if (items[k][2]) wrap(c, items[k][2], 480, 325, 620, 28, { a: 'center', s: 22, c: '#2563eb' }); }
        else GK.txt(c, '🎉', 480, 270, { a: 'center', s: 90 });
      };
      lv.cats.forEach((name, j) => ui.btn(name, () => {
        if (k >= items.length) return;
        if (items[k][1] === j) { flash = 'ok'; Music.beep(true); k++; ui.msg(''); if (k === items.length) { ui.attempt(); ui.win(bl(`Phân loại đúng hết, sai ${wrong} lần.`, `All sorted, ${wrong} mistakes.`), null, wrong === 0 ? 3 : wrong <= 2 ? 2 : 1); } }
        else { flash = 'no'; wrong++; ui.lose(bl('Chưa đúng nhóm, thử lại.', 'Wrong group, try again.')); }
        draw();
      }));
      draw();
    };
    gk(key, o);
  }

  function calc(key, o) {
    o.sl = lv => [[lv.u[0], lv.u[1], lv.u[2], lv.u[3], lv.u[1], lv.u[4]]];
    o.judge = (lv, v) => { const d = v[0] - lv.sol[0], ok = Math.abs(d) <= lv.tol + 1e-9;
      return { ok, vi: ok ? `${lv.u[0]} = ${fm(v[0])} ${lv.u[4]} – chính xác!` : `${lv.u[0]} đang ${d > 0 ? 'lớn' : 'nhỏ'} quá.`, en: ok ? 'Correct.' : (d > 0 ? 'Too large.' : 'Too small.') }; };
    mk(key, o);
  }
  const head = (c, t) => GK.txt(c, t, 30, 44, { s: 25, b: 1 });
  const big = (c, lv, v, x = 480, y = 455) => GK.txt(c, `${lv.u[0]} = ${fm(v[0])} ${lv.u[4]}`, x, y, { a: 'center', s: 34, b: 1, c: '#e11d48' });

  const thermoDraw = (c, lv, v, p) => { const q = p === null ? 0 : p; head(c, lv.t);
    GK.rect(c, 455, 80, 50, 300, '#fff', '#475569', 24, 4); GK.rect(c, 468, 360 - 60 - 180 * q, 24, 80 + 180 * q, '#e11d48'); GK.circ(c, 480, 385, 36, '#e11d48', '#7f1d1d', 4);
    for (let i = 0; i <= 10; i++) GK.line(c, [[505, 100 + i * 25], [525, 100 + i * 25]], '#475569', 3); big(c, lv, v); };
  const pistonDraw = (c, lv, v, p) => { const q = p === null ? 0 : p; head(c, lv.t); const y = 230 - 50 * q;
    GK.rect(c, 360, 90, 240, 300, '#fff', '#334155', 8, 6); GK.rect(c, 366, y + 26, 228, 384 - y - 26, '#fed7aa'); GK.rect(c, 366, y, 228, 26, '#64748b', '#334155'); GK.rect(c, 468, y - 80, 24, 80, '#94a3b8', '#334155');
    for (let i = 0; i < 14; i++) GK.circ(c, 385 + (i * 53) % 190, y + 45 + (i * 37) % Math.max(20, 325 - y), 6, '#ea580c');
    GK.txt(c, '🔥', 480, 425, { a: 'center', s: 36 }); big(c, lv, v, 480, 465); };
  const potDraw = (icon, extra) => (c, lv, v, p) => { const q = p === null ? 0 : p; head(c, lv.t);
    GK.rect(c, 340, 160, 280, 210, '#fff', '#334155', 18, 6); GK.rect(c, 346, 200, 268, 164, q > .9 ? '#93c5fd' : '#bae6fd');
    GK.txt(c, icon, 480, 310, { a: 'center', s: 72 }); if (q > .2) for (let i = 0; i < 3; i++) GK.txt(c, extra, 410 + i * 70, 145 - 45 * q, { a: 'center', s: 38 });
    GK.txt(c, '🔥', 480, 415, { a: 'center', s: 40 }); big(c, lv, v, 480, 465); };

  sorter('h11', { lesson: '121.1', icon: '🧊', title: 'Thám tử chuyển thể', desc: 'Nhận ra thể của chất và quá trình chuyển thể.',
    en: ['Phase detective', 'Spot the state of matter and the phase change.'],
    tip: '<p>Rắn: phân tử dao động quanh vị trí cố định. Lỏng: vị trí cân bằng di chuyển. Khí: chuyển động hỗn loạn, rất xa nhau.</p>',
    levels: [
      { vi: 'Mô tả này thuộc <b>thể nào</b>?', en: 'Which state?', cats: ['Rắn', 'Lỏng', 'Khí'], items: [['Phân tử dao động quanh vị trí cố định', 0], ['Dễ nén nhất', 2], ['Có thể tích riêng, hình dạng theo bình', 1], ['Chiếm đầy bình chứa', 2], ['Phân tử sắp xếp có trật tự', 0], ['Chảy được, rất khó nén', 1]] },
      { vi: 'Đây là quá trình <b>nào</b>?', en: 'Which change?', cats: ['Nóng chảy', 'Ngưng tụ', 'Thăng hoa', 'Đông đặc'], items: [['Sương đọng trên lá', 1], ['Đá tan trong cốc', 0], ['Băng phiến nhỏ dần trong tủ', 2], ['Làm kem trong tủ đông', 3], ['Đá khô bốc “khói”', 2], ['Kính mờ khi hà hơi', 1], ['Nến đang chảy', 0], ['Đúc tượng đồng nguội đi', 3]] },
      { vi: '<b>Bay hơi</b> hay <b>sôi</b>?', en: 'Evaporation or boiling?', cats: ['Bay hơi', 'Sôi'], items: [['Xảy ra ở mọi nhiệt độ', 0], ['Có bọt khí trong lòng chất lỏng', 1], ['Chỉ ở mặt thoáng', 0], ['Nhiệt độ không đổi trong suốt quá trình', 1], ['Quần áo ướt khô dần', 0], ['Làm mát cơ thể bằng mồ hôi', 0]] }
    ] });

  calc('h12', { lesson: '121.2', icon: '⚖️', title: 'Cân bằng năng lượng', desc: 'Dùng ΔU = A + Q với đúng quy ước dấu.', en: ['Energy balance', 'Use ΔU = A + Q.'], act: '🔥 Kiểm tra / Check', dur: 1.2,
    tip: '<p><b>ΔU = A + Q</b>. Hệ nhận nhiệt: Q &gt; 0; nhận công: A &gt; 0. Cho đi thì âm.</p>',
    levels: [
      { vi: 'Khí nhận 100 J nhiệt, sinh công 70 J. ΔU = ?', en: '100 J heat in, 70 J work out.', t: 'Q nhận 100 J · khí sinh công 70 J', u: ['ΔU', -200, 200, 5, 'J'], sol: [30], tol: 0 },
      { vi: 'Khí nhận công 150 J và toả 95 J nhiệt. ΔU = ?', en: '150 J work in, 95 J heat out.', t: 'nhận công 150 J · toả nhiệt 95 J', u: ['ΔU', -200, 200, 5, 'J'], sol: [55], tol: 0 },
      { vi: 'Khí toả 120 J và sinh công 30 J. ΔU = ?', en: 'Gas loses heat and does work.', t: 'toả nhiệt 120 J · sinh công 30 J', u: ['ΔU', -200, 200, 5, 'J'], sol: [-150], tol: 0 },
      { vi: 'ΔU = +40 J khi khí nhận công 100 J. Q = ?', en: 'Find Q.', t: 'ΔU = +40 J · A = +100 J', u: ['Q', -200, 200, 5, 'J'], sol: [-60], tol: 0 },
      { vi: 'Nhận 25 J nhiệt, pit-tông đi 10 cm, ma sát 20 N. ΔU = ?', en: 'Piston with friction.', t: 'Q = 25 J · s = 10 cm · F = 20 N', u: ['ΔU', -50, 50, 1, 'J'], sol: [23], tol: 0 }
    ], draw: pistonDraw });

  calc('h13', { lesson: '121.3', icon: '🌡️', title: 'Nhiệt kế thần tốc', desc: 'Đổi giữa thang Celsius, Kelvin và Fahrenheit.', en: ['Quick thermometer', 'Convert between scales.'], act: '🌡 Đo / Measure', dur: 1.2,
    tip: '<p><b>T = t + 273</b>; <b>t(°F) = 32 + 1,8t</b>.</p>',
    levels: [
      { vi: '27 °C bằng bao nhiêu kelvin?', en: '27 °C in K?', t: 't = 27 °C', u: ['T', 0, 500, 1, 'K'], sol: [300], tol: 0 },
      { vi: '77 K bằng bao nhiêu °C?', en: '77 K in °C?', t: 'T = 77 K', u: ['t', -273, 100, 1, '°C'], sol: [-196], tol: 0 },
      { vi: '98,6 °F bằng bao nhiêu °C?', en: '98.6 °F in °C?', t: 't = 98,6 °F', u: ['t', 0, 100, 1, '°C'], sol: [37], tol: 0 },
      { vi: 'Nhiệt độ nào °F và °C cùng số chỉ?', en: 'Same reading?', t: 't(°F) = t(°C)', u: ['t', -100, 100, 1, '°C'], sol: [-40], tol: 0 },
      { vi: 'Thang Z: đá tan −5 °Z, nước sôi 105 °Z. 61 °Z = ? °C', en: 'Scale Z.', t: '61 °Z', u: ['t', 0, 100, 1, '°C'], sol: [60], tol: 0 }
    ], draw: thermoDraw });

  calc('h14', { lesson: '121.4', icon: '🍲', title: 'Đầu bếp nhiệt dung', desc: 'Vận dụng Q = mcΔT khi đun và pha nước.', en: ['Heat chef', 'Use Q = mcΔT.'], act: '🔥 Đun / Heat', dur: 1.6,
    tip: '<p><b>Q = mcΔt</b>, nước c = 4200 J/(kg·K). Toả = thu.</p>',
    levels: [
      { vi: 'Đun 2 kg nước từ 20 °C lên 30 °C cần bao nhiêu kJ?', en: '2 kg water, +10 °C.', t: 'm = 2 kg · Δt = 10 °C', u: ['Q', 0, 300, 2, 'kJ'], sol: [84], tol: 0 },
      { vi: 'Pha 2 ca nước sôi với 3 ca nước 20 °C. t = ?', en: 'Mix 2 boiling + 3 at 20 °C.', t: '2 ca 100 °C + 3 ca 20 °C', u: ['t', 0, 100, 1, '°C'], sol: [52], tol: 0 },
      { vi: 'Đun 20 L nước 20→70 °C, công suất có ích 2000 W. Mấy phút?', en: 'Heating time in minutes.', t: 'm = 20 kg · Δt = 50 °C · 2000 W', u: ['τ', 0, 60, 1, 'phút'], sol: [35], tol: 0 },
      { vi: '15 W đun 0,2 kg chất lỏng tăng 9 °C trong 300 s. c = ?', en: 'Find c.', t: '15 W · 300 s · 0,2 kg · 9 °C', u: ['c', 500, 5000, 50, 'J/(kg·K)'], sol: [2500], tol: 0 },
      { vi: 'Miếng đồng 2 kg nhận 7,6 kJ. Tăng bao nhiêu °C? (c = 380)', en: 'Temperature rise of copper.', t: 'm = 2 kg · Q = 7,6 kJ', u: ['Δt', 0, 50, 1, '°C'], sol: [10], tol: 0 }
    ], draw: potDraw('🥘', '♨️') });

  calc('h15', { lesson: '121.5', icon: '🏭', title: 'Lò nấu kim loại', desc: 'Tính nhiệt lượng làm nóng chảy bằng Q = λm.', en: ['Metal furnace', 'Use Q = λm.'], act: '🔥 Nung / Melt', dur: 1.8,
    tip: '<p><b>Q = λm</b> ở nhiệt độ nóng chảy. Nước đá 334 kJ/kg; đồng 180 kJ/kg; sắt 277 kJ/kg.</p>',
    levels: [
      { vi: 'Làm tan 0,5 kg nước đá ở 0 °C cần bao nhiêu kJ?', en: 'Melt 0.5 kg ice.', t: 'λ = 334 kJ/kg · m = 0,5 kg', u: ['Q', 0, 400, 1, 'kJ'], sol: [167], tol: 0 },
      { vi: 'Cần 90 kJ để làm chảy 0,5 kg đồng đang ở t nóng chảy. λ = ?', en: 'Find λ.', t: 'Q = 90 kJ · m = 0,5 kg', u: ['λ', 0, 400, 5, 'kJ/kg'], sol: [180], tol: 0 },
      { vi: '668 kJ làm tan được bao nhiêu kg nước đá?', en: 'Mass of ice melted.', t: 'Q = 668 kJ', u: ['m', 0, 5, .5, 'kg'], sol: [2], tol: 0 },
      { vi: '1 kg đá −10 °C thành nước 20 °C cần bao nhiêu kJ?', en: 'Three stages.', t: 'c đá 2100 · λ 334 kJ/kg · c nước 4200', u: ['Q', 0, 600, 1, 'kJ'], sol: [439], tol: 0 },
      { vi: 'Lò 10 kW (có ích) nấu chảy 2 kg đồng từ 30 °C (1161 kJ). Mấy giây?', en: 'Furnace time.', t: 'Q ≈ 1161 kJ · P = 10 kW', u: ['τ', 0, 200, 1, 's'], sol: [116], tol: 0 }
    ], draw: potDraw('🧱', '✨') });

  calc('h16', { lesson: '121.6', icon: '🫖', title: 'Ấm nước sôi', desc: 'Tính nhiệt hoá hơi và thời gian đun.', en: ['Boiling kettle', 'Latent heat of vaporisation.'], act: '🔥 Đun / Boil', dur: 1.8,
    tip: '<p><b>Q = Lm</b>; nước: L = 2,26·10⁶ J/kg = 2260 kJ/kg.</p>',
    levels: [
      { vi: 'Hoá hơi 0,2 kg nước ở 100 °C cần bao nhiêu kJ?', en: '0.2 kg to steam.', t: 'm = 0,2 kg · L = 2260 kJ/kg', u: ['Q', 0, 1000, 2, 'kJ'], sol: [452], tol: 0 },
      { vi: 'Ấm 1000 W đun 300 g nước từ 20 °C. Sau mấy giây thì sôi? (làm tròn)', en: 'Time to boil.', t: 'P = 1000 W · 0,3 kg · 80 °C', u: ['τ', 0, 300, 1, 's'], sol: [101], tol: 0 },
      { vi: 'Sôi thêm 2 phút ở 1000 W. Bao nhiêu gam nước hoá hơi?', en: 'Mass boiled off.', t: 'P = 1000 W · 120 s', u: ['m', 0, 100, 1, 'g'], sol: [53], tol: 0 },
      { vi: '15 W làm nước sôi giảm 2 g trong 300 s. L = ? (MJ/kg)', en: 'Find L.', t: '15 W · 300 s · 2 g', u: ['L', 1, 3, .05, 'MJ/kg'], sol: [2.25], tol: 0 },
      { vi: 'Đun 1 kg nước 20 °C đến hoá hơi hết cần bao nhiêu MJ?', en: 'Heat then boil.', t: '1 kg · 20 °C → hơi 100 °C', u: ['Q', 0, 5, .05, 'MJ'], sol: [2.6], tol: .001 }
    ], draw: potDraw('💧', '☁️') });

  calc('h17', { lesson: '121.7', icon: '🛠️', title: 'Kĩ sư nhiệt', desc: 'Giải bài toán tổng hợp về nhiệt.', en: ['Thermal engineer', 'Mixed thermal problems.'], act: '✅ Chạy thử / Run', dur: 1.5,
    tip: '<p>Chia giai đoạn: đổi nhiệt độ dùng mcΔt, đổi thể dùng λm hoặc Lm; hiệu suất H = Q có ích / điện năng.</p>',
    levels: [
      { vi: 'Cần bao nhiêu lít nước sôi pha với nước 10 °C để được 30 L ở 40 °C?', en: 'Litres of boiling water.', t: '30 L ở 40 °C từ 100 °C và 10 °C', u: ['V', 0, 30, 1, 'L'], sol: [10], tol: 0 },
      { vi: '2 kg đá 0 °C thành nước 50 °C cần bao nhiêu kJ?', en: 'Ice to warm water.', t: 'm = 2 kg · 0 °C → 50 °C', u: ['Q', 0, 2000, 2, 'kJ'], sol: [1088], tol: 0 },
      { vi: 'Ấm 1500 W, H = 80% đun 2 L nước từ 30 °C đến sôi. Mấy giây?', en: 'Kettle time.', t: '1500 W · 80% · 2 kg · 70 °C', u: ['τ', 0, 900, 5, 's'], sol: [490], tol: 0 },
      { vi: 'Đạn chì bay 200 m/s va vào tường, c = 130. Nóng thêm bao nhiêu °C?', en: 'Bullet heating.', t: 'v = 200 m/s · c = 130', u: ['Δt', 0, 300, 1, '°C'], sol: [154], tol: 0 },
      { vi: 'Đun 72 L nước 25→100 °C bằng ấm H = 90%. Tốn bao nhiêu kWh?', en: 'Electric energy.', t: '72 L · 75 °C · H = 90%', u: ['A', 0, 20, .5, 'kWh'], sol: [7], tol: 0 }
    ], draw: potDraw('⚙️', '♨️') });

  window.K12_GAMES = ['h11', 'h12', 'h13', 'h14', 'h15', 'h16', 'h17'];
  window.K12_SELFTEST = () => window.K12_GAMES.map(k => { const G = GAMES[k]; const r = G.levels.map(lv => lv.items ? (lv.items.every(i => i[1] >= 0 && i[1] < lv.cats.length) ? 1 : 0) : (G.judge(lv, lv.sol).ok && G.sl(lv).every((s, i) => { const x = lv.sol[i]; return x >= s[1] && x <= s[2] && Math.abs((x - s[1]) / s[3] - Math.round((x - s[1]) / s[3])) < 1e-6; }) ? 1 : 0)); return k + ':' + r.join(''); });
})();

/* Game Vật lí 12 – 4 chương (h11…h45, bài 121.x–124.x) và chuyên đề (hc.., bài 131.x–133.x). */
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

  /* ===== Chương II – Khí lí tưởng (h21…h26, bài 122.1 … 122.6) ===== */
  sorter('h21', { lesson: '122.1', icon: '💨', title: 'Thám tử chất khí', desc: 'Nhận ra đặc điểm của phân tử khí và khí lí tưởng.',
    en: ['Gas detective', 'Spot the features of gas molecules.'],
    tip: '<p>Phân tử khí rất nhỏ, ở xa nhau, chuyển động hỗn loạn không ngừng; va vào thành bình gây áp suất.</p>',
    levels: [
      { vi: 'Phát biểu này <b>đúng</b> hay <b>sai</b>?', en: 'True or false?', cats: ['Đúng', 'Sai'], items: [['Phân tử khí chuyển động không ngừng', 0], ['Phân tử khí đứng yên khi bình đứng yên', 1], ['Khí chiếm toàn bộ thể tích bình', 0], ['Khí chỉ gây áp suất lên đáy bình', 1], ['Nhiệt độ cao thì phân tử chạy nhanh hơn', 0], ['Lực liên kết ở thể khí mạnh hơn thể rắn', 1]] },
      { vi: 'Đặc điểm này của <b>khí lí tưởng</b> hay <b>không</b>?', en: 'Ideal gas or not?', cats: ['Khí lí tưởng', 'Không phải'], items: [['Phân tử là chất điểm', 0], ['Va chạm hoàn toàn đàn hồi', 0], ['Phân tử hút nhau mạnh khi ở xa', 1], ['Chỉ tương tác khi va chạm', 0], ['Có thể hoá lỏng khi làm lạnh', 1], ['Thể tích phân tử đáng kể', 1]] },
      { vi: 'Hiện tượng này do <b>chuyển động</b> phân tử hay <b>khoảng cách</b> lớn?', en: 'Motion or spacing?', cats: ['Chuyển động', 'Khoảng cách lớn'], items: [['Mùi nước hoa lan khắp phòng', 0], ['Khí rất dễ nén', 1], ['Hạt khói chuyển động Brown', 0], ['Khối lượng riêng khí rất nhỏ', 1], ['Hai khí tự trộn vào nhau', 0], ['Bơm thêm được nhiều khí vào lốp', 1]] }
    ] });

  calc('h22', { lesson: '122.2', icon: '🗜️', title: 'Nén khí Boyle', desc: 'Vận dụng p₁V₁ = p₂V₂.', en: ['Boyle compressor', 'Use p₁V₁ = p₂V₂.'], act: '🗜 Nén / Compress', dur: 1.4,
    tip: '<p>Đẳng nhiệt: <b>p₁V₁ = p₂V₂</b>. Dưới nước: p = p₀ + ρgh.</p>',
    levels: [
      { vi: '10 L khí ở 1 atm nén đẳng nhiệt còn 2 L. Áp suất?', en: '10 L at 1 atm to 2 L.', t: '10 L · 1 atm → 2 L', u: ['p', 0, 10, .5, 'atm'], sol: [5], tol: 0 },
      { vi: '6 L ở 2·10⁵ Pa. Khi p = 3·10⁵ Pa thì V = ?', en: 'Find V.', t: '6 L · 2·10⁵ Pa → 3·10⁵ Pa', u: ['V', 0, 10, .5, 'L'], sol: [4], tol: 0 },
      { vi: 'Quả bóng 0,04 m³ ở 120 kPa nén còn 0,025 m³. p = ?', en: 'Squeeze the ball.', t: '0,04 m³ · 120 kPa → 0,025 m³', u: ['p', 0, 300, 2, 'kPa'], sol: [192], tol: 0 },
      { vi: 'Bọt khí 2 cm³ ở độ sâu 20 m nổi lên mặt nước (p₀ = 10⁵ Pa). V = ?', en: 'Rising bubble.', t: '2 cm³ · sâu 20 m → mặt nước', u: ['V', 0, 12, .5, 'cm³'], sol: [6], tol: 0 },
      { vi: 'Nén 9 L → 6 L thì p tăng thêm 0,5·10⁵ Pa. p đầu = ? (10⁵ Pa)', en: 'Find the initial p.', t: '9 L → 6 L · Δp = 0,5·10⁵ Pa', u: ['p', 0, 3, .1, '·10⁵ Pa'], sol: [1], tol: .001 }
    ], draw: pistonDraw });

  calc('h23', { lesson: '122.3', icon: '🎈', title: 'Khinh khí cầu', desc: 'Vận dụng V/T = hằng số.', en: ['Hot-air balloon', 'Use V/T = constant.'], act: '🔥 Đốt / Heat', dur: 1.6,
    tip: '<p>Đẳng áp: <b>V₁/T₁ = V₂/T₂</b>, T = t + 273.</p>',
    levels: [
      { vi: '5 L khí ở 250 K đun đẳng áp đến 400 K. V = ?', en: 'Find V.', t: '5 L · 250 K → 400 K', u: ['V', 0, 15, .5, 'L'], sol: [8], tol: 0 },
      { vi: '4 L ở 27 °C đun đẳng áp đến 177 °C. V = ?', en: 'Mind the kelvin.', t: '4 L · 27 °C → 177 °C', u: ['V', 0, 15, .5, 'L'], sol: [6], tol: 0 },
      { vi: '9 L ở 27 °C làm lạnh còn 6 L. t = ?', en: 'Find t.', t: '9 L · 27 °C → 6 L', u: ['t', -200, 100, 1, '°C'], sol: [-73], tol: 0 },
      { vi: 'Đun tăng 30 K thì V tăng 10%. T ban đầu = ?', en: 'Initial temperature.', t: 'ΔT = 30 K · V tăng 10%', u: ['T', 100, 500, 5, 'K'], sol: [300], tol: 0 },
      { vi: 'V tăng 1,5 lần từ 7 °C. t cuối = ?', en: 'Final temperature.', t: '7 °C · V × 1,5', u: ['t', 0, 300, 1, '°C'], sol: [147], tol: 0 }
    ], draw: thermoDraw });

  calc('h24', { lesson: '122.4', icon: '🧮', title: 'Bậc thầy pV = nRT', desc: 'Vận dụng phương trình trạng thái.', en: ['Ideal gas master', 'Use pV = nRT.'], act: '✅ Kiểm tra / Check', dur: 1.3,
    tip: '<p><b>pV = nRT</b>, R = 8,31; <b>p₁V₁/T₁ = p₂V₂/T₂</b>.</p>',
    levels: [
      { vi: 'Số mol khí: V = 16,62 L, t = 27 °C, p = 3·10⁵ Pa?', en: 'Moles of gas.', t: '16,62 L · 300 K · 3·10⁵ Pa', u: ['n', 0, 5, .5, 'mol'], sol: [2], tol: 0 },
      { vi: 'Bình kín 3 atm ở 27 °C, đun đến 127 °C. p = ?', en: 'Constant volume.', t: '3 atm · 27 °C → 127 °C', u: ['p', 0, 10, .5, 'atm'], sol: [4], tol: 0 },
      { vi: 'Khí 100 cm³, 300 K, 1 atm nén còn 20 cm³, 312 K. p = ?', en: 'Combined law.', t: '100 cm³ → 20 cm³ · 300 K → 312 K', u: ['p', 0, 10, .1, 'atm'], sol: [5.2], tol: .001 },
      { vi: 'Bình 2 kg khí ở 10⁷ Pa, xả đến 2,5·10⁶ Pa. Lấy ra mấy kg?', en: 'Mass removed.', t: '2 kg · 10⁷ → 2,5·10⁶ Pa', u: ['Δm', 0, 2, .1, 'kg'], sol: [1.5], tol: .001 },
      { vi: 'Khối lượng helium trong 24,93 L ở 27 °C, 2·10⁵ Pa?', en: 'Mass of helium.', t: '24,93 L · 300 K · 2·10⁵ Pa', u: ['m', 0, 20, 1, 'g'], sol: [8], tol: 0 }
    ], draw: potDraw('🫙', '💨') });

  calc('h25', { lesson: '122.5', icon: '🏎️', title: 'Đua phân tử', desc: 'Liên hệ động năng, tốc độ và nhiệt độ.', en: ['Molecular race', 'Energy, speed, temperature.'], act: '🏁 Xuất phát / Go', dur: 1.4,
    tip: '<p><b>E = (3/2)kT</b>; tốc độ căn quân phương tỉ lệ √(T/M).</p>',
    levels: [
      { vi: 'H₂ (M = 2) nhanh gấp mấy lần O₂ (M = 32) ở cùng T?', en: 'H₂ vs O₂.', t: 'cùng nhiệt độ', u: ['k', 1, 16, 1, 'lần'], sol: [4], tol: 0 },
      { vi: 'T tăng từ 300 K đến bao nhiêu thì tốc độ gấp đôi?', en: 'Double the speed.', t: '300 K → ?', u: ['T', 300, 2000, 50, 'K'], sol: [1200], tol: 0 },
      { vi: 'E ở 300 K là 6,21·10⁻²¹ J. Ở 600 K là x·10⁻²¹ J, x = ?', en: 'Energy at 600 K.', t: '300 K → 600 K', u: ['x', 0, 20, .01, ''], sol: [12.42], tol: .001 },
      { vi: 'μ = 3·10²⁵ m⁻³, E = 6·10⁻²¹ J. p = x·10⁵ Pa, x = ?', en: 'Pressure.', t: 'p = (2/3)μE', u: ['x', 0, 3, .1, ''], sol: [1.2], tol: .001 },
      { vi: 'Tốc độ căn quân phương của N₂ ở 300 K (làm tròn chục m/s)?', en: 'r.m.s. speed of N₂.', t: 'M = 0,028 kg/mol · 300 K', u: ['v', 0, 1000, 10, 'm/s'], sol: [520], tol: 0 }
    ], draw: potDraw('⚛️', '💨') });

  calc('h26', { lesson: '122.6', icon: '🔧', title: 'Kĩ sư chất khí', desc: 'Giải bài toán tổng hợp về khí.', en: ['Gas engineer', 'Mixed gas problems.'], act: '✅ Chạy thử / Run', dur: 1.5,
    tip: '<p>Hỏi trước: lượng khí có đổi không? thông số nào không đổi?</p>',
    levels: [
      { vi: 'Nắp 0,02 m² chịu chênh áp 3·10⁴ Pa. Lực = ?', en: 'Force on the lid.', t: 'F = Δp·S', u: ['F', 0, 1000, 10, 'N'], sol: [600], tol: 0 },
      { vi: '40 atm, xả 1/4 lượng khí, T không đổi. p = ?', en: 'Gas escapes.', t: '40 atm · còn 3/4', u: ['p', 0, 50, 1, 'atm'], sol: [30], tol: 0 },
      { vi: '12 L, 300 K, 1 atm → 4 L, 3,5 atm. T = ?', en: 'Find T.', t: '12 L → 4 L · 1 → 3,5 atm', u: ['T', 100, 600, 5, 'K'], sol: [350], tol: 0 },
      { vi: '40 atm, 27 °C; T còn 12 °C và một nửa khí thoát ra. p = ?', en: 'Two changes.', t: '27 °C → 12 °C · còn 1/2', u: ['p', 0, 50, 1, 'atm'], sol: [19], tol: 0 },
      { vi: 'Bình 20 L, 100 atm bơm được mấy quả bóng 5 L, 2 atm?', en: 'How many balloons?', t: 'bình còn lại 2 atm', u: ['N', 0, 300, 1, 'quả'], sol: [196], tol: 0 }
    ], draw: potDraw('🛢️', '💨') });

  /* ===== Chương III – Từ trường (h31…h37, bài 123.1 … 123.7) ===== */
  const magDraw = icon => (c, lv, v, p) => { const q = p === null ? 0 : p; head(c, lv.t);
    for (let i = 0; i < 5; i++) { const y = 140 + i * 50; GK.line(c, [[250, y], [710, y]], '#93c5fd', 4); GK.txt(c, '›', 300 + ((q * 340 + i * 60) % 340), y - 2, { a: 'center', s: 34, b: 1, c: '#1d4ed8' }); }
    GK.rect(c, 395, 190, 170, 120, '#fff', '#334155', 20, 6); GK.txt(c, icon, 480, 275, { a: 'center', s: 70 }); big(c, lv, v, 480, 455); };

  sorter('h31', { lesson: '123.1', icon: '🧲', title: 'Thám tử từ trường', desc: 'Nhận ra tương tác từ và đường sức từ.',
    en: ['Field detective', 'Spot magnetic interactions and field lines.'],
    tip: '<p>Cùng cực đẩy, khác cực hút. Hai dòng cùng chiều hút nhau. Đường sức ngoài nam châm đi từ N sang S.</p>',
    levels: [
      { vi: 'Cặp này <b>hút</b> hay <b>đẩy</b> nhau?', en: 'Attract or repel?', cats: ['Hút', 'Đẩy'], items: [['Cực N và cực S', 0], ['Cực N và cực N', 1], ['Hai dây song song, dòng cùng chiều', 0], ['Hai dây song song, dòng ngược chiều', 1], ['Cực S và cực S', 1], ['Nam châm và đinh sắt', 0]] },
      { vi: 'Phát biểu <b>đúng</b> hay <b>sai</b>?', en: 'True or false?', cats: ['Đúng', 'Sai'], items: [['Đường sức từ không cắt nhau', 0], ['Đường sức dày thì từ trường yếu', 1], ['Ngoài nam châm, đường sức đi từ N sang S', 0], ['Từ trường chỉ có quanh nam châm', 1], ['Trong ống dây dài từ trường gần đều', 0], ['Điện tích đứng yên tạo ra từ trường', 1]] },
      { vi: 'Đường sức có dạng <b>nào</b>?', en: 'Which pattern?', cats: ['Đường tròn', 'Song song cách đều', 'Ra cực N, vào cực S'], items: [['Quanh dây dẫn thẳng dài', 0], ['Trong lòng ống dây dài', 1], ['Ngoài nam châm thẳng', 2], ['Giữa hai cực nam châm chữ U', 1], ['Quanh dòng điện thẳng đứng', 0], ['Bên ngoài ống dây có dòng điện', 2]] }
    ] });

  calc('h32', { lesson: '123.2', icon: '⚡', title: 'Bệ phóng lực từ', desc: 'Vận dụng F = BILsinα.', en: ['Force launcher', 'Use F = BIL sin α.'], act: '🚀 Phóng / Launch', dur: 1.4,
    tip: '<p><b>F = BILsinα</b>, α là góc giữa dây dẫn và B.</p>',
    levels: [
      { vi: 'B = 0,2 T, I = 5 A, L = 0,4 m, vuông góc. F = ?', en: 'Find F.', t: 'B 0,2 T · I 5 A · L 0,4 m · 90°', u: ['F', 0, 1, .05, 'N'], sol: [.4], tol: .001 },
      { vi: 'F = 0,06 N, I = 3 A, L = 10 cm, vuông góc. B = ?', en: 'Find B.', t: 'F 0,06 N · I 3 A · L 0,1 m', u: ['B', 0, 1, .05, 'T'], sol: [.2], tol: .001 },
      { vi: 'B = 0,5 T, I = 4 A, L = 0,3 m, α = 30°. F = ?', en: 'With an angle.', t: 'B 0,5 T · I 4 A · L 0,3 m · 30°', u: ['F', 0, 1, .05, 'N'], sol: [.3], tol: .001 },
      { vi: 'Thanh 20 g, dài 25 cm, B = 0,4 T. I để lực từ bằng trọng lực?', en: 'Balance the weight.', t: 'm 20 g · L 25 cm · B 0,4 T · g 9,8', u: ['I', 0, 4, .02, 'A'], sol: [1.96], tol: .001 },
      { vi: 'F = 0,15 N, B = 0,3 T, I = 2 A, L = 0,5 m. α = ?', en: 'Find the angle.', t: 'F 0,15 N · B 0,3 T · I 2 A · L 0,5 m', u: ['α', 0, 90, 5, '°'], sol: [30], tol: 0 }
    ], draw: magDraw('➰') });

  calc('h33', { lesson: '123.3', icon: '🔄', title: 'Thợ săn từ thông', desc: 'Tính từ thông và suất điện động cảm ứng.', en: ['Flux hunter', 'Flux and induced e.m.f.'], act: '🧲 Thử / Test', dur: 1.4,
    tip: '<p><b>Φ = BScosα</b>; |e| = N|ΔΦ|/Δt; thanh chuyển động e = Blv.</p>',
    levels: [
      { vi: 'S = 200 cm², B = 0,05 T vuông góc mặt khung. Φ = ?', en: 'Find Φ.', t: 'S 200 cm² · B 0,05 T', u: ['Φ', 0, 5, .5, 'mWb'], sol: [1], tol: 0 },
      { vi: '100 vòng, Φ mỗi vòng đổi 3 mWb trong 0,02 s. |e| = ?', en: 'Find e.', t: 'N 100 · ΔΦ 3 mWb · 0,02 s', u: ['e', 0, 30, 1, 'V'], sol: [15], tol: 0 },
      { vi: 'Thanh 40 cm chạy 5 m/s vuông góc B = 0,5 T. |e| = ?', en: 'Moving rod.', t: 'l 0,4 m · v 5 m/s · B 0,5 T', u: ['e', 0, 5, .1, 'V'], sol: [1], tol: .001 },
      { vi: '200 vòng, S = 25 cm², B tăng 0 → 0,4 T trong 0,1 s. |e| = ?', en: 'Rising field.', t: 'N 200 · S 25 cm² · 0,4 T/0,1 s', u: ['e', 0, 10, .5, 'V'], sol: [2], tol: 0 },
      { vi: '500 vòng, S = 20 cm², |e| = 4 V. B đổi bao nhiêu T/s?', en: 'Rate of change of B.', t: 'N 500 · S 20 cm² · e 4 V', u: ['ΔB/Δt', 0, 10, .5, 'T/s'], sol: [4], tol: 0 }
    ], draw: magDraw('💡') });

  calc('h34', { lesson: '123.4', icon: '🌀', title: 'Trạm phát điện', desc: 'Máy phát điện và giá trị hiệu dụng.', en: ['Power station', 'Generators and r.m.s. values.'], act: '⚙ Phát điện / Run', dur: 1.6,
    tip: '<p>E₀ = NBSω; I = I₀/√2; f = số vòng quay mỗi giây (một cặp cực).</p>',
    levels: [
      { vi: 'i = 3√2cos(100πt) A. Cường độ hiệu dụng?', en: 'r.m.s. current?', t: 'i = 3√2·cos100πt', u: ['I', 0, 6, .5, 'A'], sol: [3], tol: 0 },
      { vi: 'N = 50, B = 0,2 T, S = 0,01 m², ω = 100 rad/s. E₀ = ?', en: 'Peak e.m.f.?', t: 'N 50 · B 0,2 · S 0,01 · ω 100', u: ['E₀', 0, 30, 1, 'V'], sol: [10], tol: 0 },
      { vi: 'Rôto một cặp cực quay 3000 vòng/phút. f = ?', en: 'Frequency?', t: '3000 vòng/phút', u: ['f', 0, 100, 5, 'Hz'], sol: [50], tol: 0 },
      { vi: 'Mạng điện 220 V hiệu dụng. Điện áp cực đại?', en: 'Peak voltage?', t: 'U = 220 V', u: ['U₀', 0, 450, 1, 'V'], sol: [311], tol: 1 },
      { vi: 'Dòng hiệu dụng 2 A qua 25 Ω trong 1 phút. Q = ?', en: 'Heat?', t: 'I 2 A · R 25 Ω · 60 s', u: ['Q', 0, 20, .5, 'kJ'], sol: [6], tol: 0 }
    ], draw: magDraw('⚙️') });

  calc('h35', { lesson: '123.5', icon: '🔌', title: 'Kĩ sư biến áp', desc: 'Máy biến áp và truyền tải điện.', en: ['Transformer engineer', 'Transformers and transmission.'], act: '🔌 Đóng điện / Switch on', dur: 1.4,
    tip: '<p>U₁/U₂ = N₁/N₂; lí tưởng: U₁I₁ = U₂I₂; hao phí = RP²/U² (cos φ = 1).</p>',
    levels: [
      { vi: 'N₁ = 1100, N₂ = 55, U₁ = 220 V. U₂ = ?', en: 'Find U₂.', t: 'N₁ 1100 · N₂ 55 · 220 V', u: ['U₂', 0, 50, 1, 'V'], sol: [11], tol: 0 },
      { vi: 'Hạ 220 V xuống 6 V, N₁ = 1100. N₂ = ?', en: 'Find N₂.', t: '220 V → 6 V · N₁ 1100', u: ['N₂', 0, 100, 1, 'vòng'], sol: [30], tol: 0 },
      { vi: 'Lí tưởng 220 V → 11 V, I₂ = 4 A. I₁ = ?', en: 'Find I₁.', t: '220 V → 11 V · I₂ 4 A', u: ['I₁', 0, 2, .05, 'A'], sol: [.2], tol: .001 },
      { vi: 'Truyền 200 kW ở 20 kV, dây 10 Ω. Hao phí = ?', en: 'Line loss?', t: 'P 200 kW · U 20 kV · R 10 Ω', u: ['P', 0, 10, .5, 'kW'], sol: [1], tol: 0 },
      { vi: 'Hao phí 40 kW ở 10 kV. Nâng lên 40 kV thì còn?', en: 'Raise the voltage.', t: '10 kV → 40 kV', u: ['P', 0, 20, .5, 'kW'], sol: [2.5], tol: 0 }
    ], draw: magDraw('🔌') });

  calc('h36', { lesson: '123.6', icon: '📡', title: 'Đài phát sóng', desc: 'Vận dụng λ = c/f.', en: ['Radio station', 'Use λ = c/f.'], act: '📡 Phát / Transmit', dur: 1.4,
    tip: '<p><b>λ = c/f</b>, c = 3·10⁸ m/s. Radar: d = ct/2.</p>',
    levels: [
      { vi: 'Sóng FM 100 MHz có bước sóng bao nhiêu?', en: 'FM wavelength?', t: 'f = 100 MHz', u: ['λ', 0, 10, .5, 'm'], sol: [3], tol: 0 },
      { vi: 'λ = 0,5 m ứng với tần số nào?', en: 'Frequency?', t: 'λ = 0,5 m', u: ['f', 0, 1000, 10, 'MHz'], sol: [600], tol: 0 },
      { vi: 'Tín hiệu đến vệ tinh cách 36 000 km mất bao lâu?', en: 'Time?', t: 'd = 36 000 km', u: ['t', 0, 1, .01, 's'], sol: [.12], tol: .001 },
      { vi: 'Radar nhận sóng phản xạ sau 40 µs. Vật cách bao xa?', en: 'Radar range.', t: 'Δt = 40 µs', u: ['d', 0, 20, .5, 'km'], sol: [6], tol: 0 },
      { vi: 'Wi-Fi 5 GHz có bước sóng bao nhiêu cm?', en: 'Wi-Fi wavelength?', t: 'f = 5 GHz', u: ['λ', 0, 20, .5, 'cm'], sol: [6], tol: 0 }
    ], draw: magDraw('📻') });

  calc('h37', { lesson: '123.7', icon: '🧭', title: 'Kĩ sư từ trường', desc: 'Bài toán tổng hợp về từ trường.', en: ['Magnetics engineer', 'Mixed magnetism problems.'], act: '✅ Chạy thử / Run', dur: 1.5,
    tip: '<p>Đổi đơn vị, xác định đúng góc α rồi mới thay số.</p>',
    levels: [
      { vi: 'Dây 10 cm, I = 10 A vuông góc B = 0,05 T. F = ?', en: 'Find F.', t: 'L 0,1 m · I 10 A · B 0,05 T', u: ['F', 0, .2, .005, 'N'], sol: [.05], tol: .0001 },
      { vi: 'Vòng 40 cm², B = 0,1 T, mặt vòng hợp B góc 30°. Φ = ?', en: 'Mind the angle.', t: 'S 40 cm² · B 0,1 T · 30°', u: ['Φ', 0, 1, .05, 'mWb'], sol: [.2], tol: .001 },
      { vi: 'Φ tăng 0 → 6 mWb trong 0,1 s (một vòng). |e| = ?', en: 'Gradient.', t: '6 mWb · 0,1 s', u: ['e', 0, 100, 5, 'mV'], sol: [60], tol: 0 },
      { vi: 'Cân: dây 4 cm, I = 3 A, F = 0,015 N. B = ?', en: 'Balance data.', t: 'L 4 cm · I 3 A · F 0,015 N', u: ['B', 0, .5, .005, 'T'], sol: [.125], tol: .0001 },
      { vi: 'Máy lí tưởng cấp đèn 24 W từ 220 V. I₁ = ?', en: 'Primary current.', t: 'P 24 W · U₁ 220 V', u: ['I₁', 0, 1, .01, 'A'], sol: [.11], tol: .005 }
    ], draw: magDraw('🛠️') });

  /* ===== Chương IV – Vật lí hạt nhân (h41…h45, bài 124.1 … 124.5) ===== */
  const nucDraw = icon => (c, lv, v, p) => { const q = p === null ? 0 : p; head(c, lv.t);
    for (let i = 0; i < 14; i++) { const a = i * 2.4, d = 14 * Math.sqrt(i); c.beginPath(); c.arc(480 + d * Math.cos(a), 260 + d * Math.sin(a), 17, 0, 7); c.fillStyle = i % 2 ? '#2563eb' : '#e11d48'; c.fill(); }
    for (let i = 0; i < 3; i++) { const a = -2.6 + i * 1.3, d = 90 + q * 170; GK.txt(c, '✦', 480 + d * Math.cos(a), 260 + d * Math.sin(a), { a: 'center', s: 30, c: '#f59e0b' }); }
    GK.txt(c, icon, 790, 290, { a: 'center', s: 70 }); big(c, lv, v, 480, 455); };

  sorter('h41', { lesson: '124.1', icon: '⚛️', title: 'Thợ xếp hạt nhân', desc: 'Nhận biết nucleon, đồng vị, kí hiệu hạt nhân.',
    en: ['Nucleus sorter', 'Nucleons, isotopes and notation.'],
    tip: '<p>Hạt nhân gồm Z proton và A − Z neutron. Đồng vị: cùng Z, khác A.</p>',
    levels: [
      { vi: 'Hạt này là <b>nucleon</b> hay không?', en: 'Nucleon or not?', cats: ['Nucleon', 'Không phải'], items: [['proton', 0], ['neutron', 0], ['electron', 1], ['photon', 1], ['positron', 1]] },
      { vi: 'Cặp này là <b>đồng vị</b>?', en: 'Isotopes?', cats: ['Đồng vị', 'Không'], items: [['¹²C và ¹⁴C', 0], ['¹H và ³H', 0], ['¹⁴C và ¹⁴N', 1], ['²³⁵U và ²³⁸U', 0], ['⁴He và ³H', 1], ['³⁵Cl và ³⁷Cl', 0]] },
      { vi: 'Hạt nhân có bao nhiêu <b>neutron</b>?', en: 'How many neutrons?', cats: ['6', '8', '146'], items: [['¹²C (Z = 6)', 0], ['¹⁴C (Z = 6)', 1], ['²³⁸U (Z = 92)', 2], ['¹⁶O (Z = 8)', 1], ['¹¹B (Z = 5)', 0]] }
    ] });

  calc('h42', { lesson: '124.2', icon: '💥', title: 'Lò năng lượng', desc: 'Độ hụt khối, năng lượng liên kết.', en: ['Energy forge', 'Mass defect and binding energy.'], act: '🔥 Phản ứng / React', dur: 1.5,
    tip: '<p>E = Δm × 931,5 MeV (Δm tính bằng amu). Năng lượng liên kết riêng = E/A.</p>',
    levels: [
      { vi: 'Δm = 0,02 amu. E = ?', en: 'Find E.', t: 'Δm = 0,02 amu', u: ['E', 0, 40, .1, 'MeV'], sol: [18.6], tol: .11 },
      { vi: 'E liên kết = 28,3 MeV, A = 4. Năng lượng liên kết riêng?', en: 'Per nucleon?', t: '28,3 MeV · A = 4', u: ['ε', 0, 10, .1, 'MeV'], sol: [7.1], tol: .11 },
      { vi: '²³⁵U + n → ¹⁴⁴Ba + ⁸⁹Kr + y n. y = ?', en: 'Balance A.', t: '235 + 1 = 144 + 89 + y', u: ['y', 0, 8, 1, ''], sol: [3], tol: 0 },
      { vi: '²⁷₁₃Al + α → X + n. Số proton của X?', en: 'Balance Z.', t: '13 + 2 = Z + 0', u: ['Z', 0, 30, 1, ''], sol: [15], tol: 0 },
      { vi: 'Phân hạch 20 hạt ²³⁵U, mỗi hạt 200 MeV. Tổng năng lượng?', en: 'Total energy.', t: '20 × 200 MeV', u: ['E', 0, 10, .5, 'GeV'], sol: [4], tol: 0 }
    ], draw: nucDraw('🔋') });

  calc('h43', { lesson: '124.3', icon: '☢️', title: 'Đồng hồ phóng xạ', desc: 'Định luật phóng xạ và chu kì bán rã.', en: ['Decay clock', 'Half-life problems.'], act: '⏱ Chờ / Wait', dur: 1.6,
    tip: '<p>Sau mỗi chu kì T, số hạt còn lại một nửa. N = N₀·2^(−t/T).</p>',
    levels: [
      { vi: 'T = 5 ngày. Sau 20 ngày còn bao nhiêu %?', en: 'Percent left?', t: 'T = 5 d · t = 20 d', u: ['còn', 0, 100, .25, '%'], sol: [6.25], tol: .001 },
      { vi: 'Độ phóng xạ 800 → 100 Bq sau 30 phút. T = ?', en: 'Half-life?', t: '800 → 100 Bq · 30 min', u: ['T', 0, 30, 1, 'phút'], sol: [10], tol: 0 },
      { vi: '¹⁴C còn 25 % (T = 5 730 năm). Tuổi mẫu?', en: 'Age of the sample.', t: 'còn 25 % · T 5 730 năm', u: ['t', 0, 20000, 10, 'năm'], sol: [11460], tol: 0 },
      { vi: '²²⁶Ra phân rã α. Số khối hạt nhân con?', en: 'Daughter A.', t: '²²⁶Ra → X + α', u: ['A', 200, 240, 1, ''], sol: [222], tol: 0 },
      { vi: '16 triệu hạt, T = 2 h. Sau 8 h đã phân rã bao nhiêu triệu?', en: 'Decayed?', t: '16·10⁶ · T 2 h · 8 h', u: ['ΔN', 0, 16, 1, 'triệu'], sol: [15], tol: 0 }
    ], draw: nucDraw('⏳') });

  calc('h44', { lesson: '124.4', icon: '🏭', title: 'Kĩ sư hạt nhân', desc: 'Nhà máy điện và an toàn bức xạ.', en: ['Nuclear engineer', 'Power stations and safety.'], act: '⚙ Vận hành / Run', dur: 1.6,
    tip: '<p>Hiệu suất = công suất điện / công suất nhiệt. Cường độ tỉ lệ nghịch bình phương khoảng cách.</p>',
    levels: [
      { vi: 'Nhiệt 3 000 MW, điện 1 050 MW. Hiệu suất?', en: 'Efficiency?', t: '1 050 / 3 000', u: ['H', 0, 100, 1, '%'], sol: [35], tol: 0 },
      { vi: 'Cường độ ở 2 m là 36 đơn vị. Ở 6 m là?', en: 'Inverse square.', t: '2 m → 6 m', u: ['I', 0, 40, 1, ''], sol: [4], tol: 0 },
      { vi: 'Lớp chì giảm một nửa dày 1,5 cm. Để còn 1/8 cần dày?', en: 'Shielding.', t: '1/8 = (1/2)³', u: ['d', 0, 10, .5, 'cm'], sol: [4.5], tol: .001 },
      { vi: 'Đồng vị T = 6 giờ. Sau 24 giờ còn bao nhiêu %?', en: 'Tracer left?', t: 'T 6 h · t 24 h', u: ['còn', 0, 100, .25, '%'], sol: [6.25], tol: .001 },
      { vi: 'Lò dùng 3 kg ²³⁵U mỗi ngày. Trong 30 ngày dùng?', en: 'Fuel used.', t: '3 kg/ngày × 30', u: ['m', 0, 200, 5, 'kg'], sol: [90], tol: 0 }
    ], draw: nucDraw('🏭') });

  calc('h45', { lesson: '124.5', icon: '🧪', title: 'Thử thách hạt nhân', desc: 'Bài toán tổng hợp về hạt nhân.', en: ['Nuclear challenge', 'Mixed nuclear problems.'], act: '🚀 Kiểm tra / Test', dur: 1.5,
    tip: '<p>Cân bằng A, Z; xét t/T trước; 1 amu ↔ 931,5 MeV.</p>',
    levels: [
      { vi: '⁶₃Li + n → ³₁H + X. Số nucleon của X?', en: 'Find A of X.', t: '6 + 1 = 3 + A', u: ['A', 0, 10, 1, ''], sol: [4], tol: 0 },
      { vi: '40 g chất phóng xạ, T = 8 ngày. Sau 32 ngày còn?', en: 'Mass left.', t: '40 g · 4 chu kì', u: ['m', 0, 40, .5, 'g'], sol: [2.5], tol: .001 },
      { vi: '²³⁸U → ²⁰⁶Pb. Số phân rã α?', en: 'Alpha decays.', t: '(238 − 206) / 4', u: ['α', 0, 12, 1, ''], sol: [8], tol: 0 },
      { vi: 'Tiếp theo (Z: 92 → 82), số phân rã β⁻?', en: 'Beta decays.', t: '82 = 92 − 2·8 + x', u: ['β', 0, 12, 1, ''], sol: [6], tol: 0 },
      { vi: 'Độ phóng xạ còn 1/32 sau 50 phút. T = ?', en: 'Half-life?', t: '1/32 = (1/2)⁵ · 50 min', u: ['T', 0, 30, 1, 'phút'], sol: [10], tol: 0 }
    ], draw: nucDraw('🎯') });

  /* ===== Chuyên đề I – Dòng điện xoay chiều (hc11…hc14, bài 131.1 … 131.4) ===== */
  const waveDraw = icon => (c, lv, v, p) => { const q = p === null ? 0 : p; head(c, lv.t);
    GK.line(c, [[120, 240], [840, 240]], '#94a3b8', 2);
    const pts = []; for (let x = 0; x <= 720; x += 8) pts.push([120 + x, 240 - 110 * Math.sin(x / 57 - q * 6)]); GK.line(c, pts, '#2563eb', 5);
    GK.txt(c, icon, 860, 110, { a: 'center', s: 60 }); big(c, lv, v, 480, 440); };

  calc('hc11', { lesson: '131.1', icon: '〰️', title: 'Thợ đo dòng xoay chiều', desc: 'Giá trị hiệu dụng, tần số, công suất.', en: ['AC meter', 'RMS values, frequency and power.'], act: '📏 Đo / Measure', dur: 1.4,
    tip: '<p>U = U₀/√2; f = ω/2π; P = RI² = RI₀²/2.</p>',
    levels: [
      { vi: 'u = 220√2 cos100πt (V). Vôn kế chỉ?', en: 'Meter reading?', t: 'u = 220√2 cos100πt', u: ['U', 0, 400, 5, 'V'], sol: [220], tol: 0 },
      { vi: 'i = 2 cos120πt (A). Tần số?', en: 'Frequency?', t: 'ω = 120π rad/s', u: ['f', 0, 120, 5, 'Hz'], sol: [60], tol: 0 },
      { vi: 'I₀ = 2 A, R = 50 Ω. Công suất trung bình?', en: 'Mean power.', t: 'I₀ 2 A · R 50 Ω', u: ['P', 0, 300, 10, 'W'], sol: [100], tol: 0 },
      { vi: 'Bếp 1100 W, 220 V. Cường độ hiệu dụng?', en: 'RMS current.', t: '1100 W · 220 V', u: ['I', 0, 10, .5, 'A'], sol: [5], tol: 0 },
      { vi: 'f = 50 Hz. Trong 1 s dòng đổi chiều mấy lần?', en: 'Reversals per second.', t: '50 chu kì mỗi giây', u: ['n', 0, 200, 10, 'lần'], sol: [100], tol: 0 }
    ], draw: waveDraw('⚡') });

  calc('hc12', { lesson: '131.2', icon: '📻', title: 'Chỉnh mạch RLC', desc: 'Tổng trở, định luật Ohm, cộng hưởng.', en: ['RLC tuner', 'Impedance, Ohm’s law and resonance.'], act: '🎚 Dò sóng / Tune', dur: 1.4,
    tip: '<p>Z = √(R² + (Z_L − Z_C)²); cộng hưởng khi Z_L = Z_C.</p>',
    levels: [
      { vi: 'R = 30, Z_L = 60, Z_C = 20 (Ω). Z = ?', en: 'Find Z.', t: 'R 30 · Z_L 60 · Z_C 20', u: ['Z', 0, 120, 5, 'Ω'], sol: [50], tol: 0 },
      { vi: 'U = 100 V, Z = 50 Ω. I = ?', en: 'Find I.', t: '100 V · 50 Ω', u: ['I', 0, 5, .1, 'A'], sol: [2], tol: .001 },
      { vi: 'Z_L = 80 Ω. Chỉnh Z_C để cộng hưởng.', en: 'Tune to resonance.', t: 'Z_L = 80 Ω', u: ['Z_C', 0, 200, 5, 'Ω'], sol: [80], tol: 0 },
      { vi: 'U_R = 30, U_L = 80, U_C = 40 (V). U = ?', en: 'Total voltage.', t: '30 · 80 · 40', u: ['U', 0, 160, 5, 'V'], sol: [50], tol: 0 },
      { vi: 'Cộng hưởng: U = 200 V, R = 100 Ω. Công suất?', en: 'Power at resonance.', t: '200 V · 100 Ω', u: ['P', 0, 800, 20, 'W'], sol: [400], tol: 0 }
    ], draw: waveDraw('📻') });

  calc('hc13', { lesson: '131.3', icon: '🔌', title: 'Trạm biến áp', desc: 'Tỉ số vòng dây và hao phí truyền tải.', en: ['Substation', 'Turns ratio and line losses.'], act: '⚙ Đóng điện / Switch on', dur: 1.4,
    tip: '<p>U₁/U₂ = N₁/N₂; ΔP = RI² với I = P/U.</p>',
    levels: [
      { vi: 'N₁ = 1000, U₁ = 220 V, cần U₂ = 11 V. N₂ = ?', en: 'Secondary turns.', t: '1000 vòng · 220 → 11 V', u: ['N₂', 0, 200, 5, 'vòng'], sol: [50], tol: 0 },
      { vi: 'Máy lí tưởng: N₂/N₁ = 1/20, I₂ = 2 A. I₁ = ?', en: 'Primary current.', t: 'N₂/N₁ = 1/20', u: ['I₁', 0, 1, .05, 'A'], sol: [.1], tol: .001 },
      { vi: 'Truyền 1 MW ở 10 kV, R = 5 Ω. Hao phí?', en: 'Line loss.', t: '1 MW · 10 kV · 5 Ω', u: ['ΔP', 0, 100, 1, 'kW'], sol: [50], tol: 0 },
      { vi: 'Tăng lên 100 kV. Hao phí còn?', en: 'At 100 kV.', t: '100 kV · 5 Ω', u: ['ΔP', 0, 10, .1, 'kW'], sol: [.5], tol: .001 },
      { vi: 'Hao phí 50 kW trên 1000 kW. Hiệu suất?', en: 'Efficiency.', t: '(1000 − 50)/1000', u: ['H', 0, 100, 1, '%'], sol: [95], tol: 0 }
    ], draw: waveDraw('🗼') });

  sorter('hc14', { lesson: '131.4', icon: '🔋', title: 'Gác cổng diode', desc: 'Dòng nào qua được diode, mạch nào chỉnh lưu.',
    en: ['Diode gatekeeper', 'What passes the diode and how rectifiers work.'],
    tip: '<p>Diode cho dòng đi từ anode sang cathode. Cầu 4 diode chỉnh lưu cả chu kì.</p>',
    levels: [
      { vi: 'Đèn nối tiếp diode: <b>sáng</b> hay <b>tắt</b>?', en: 'Lamp on or off?', cats: ['Sáng', 'Tắt'], items: [['Anode nối cực dương, cathode nối cực âm', 0], ['Anode nối cực âm, cathode nối cực dương', 1], ['Phân cực thuận đủ lớn', 0], ['Phân cực ngược', 1], ['Cathode thấp hơn anode 1 V', 0]] },
      { vi: 'Thuộc mạch chỉnh lưu nào?', en: 'Which rectifier?', cats: ['Nửa chu kì', 'Cả chu kì'], items: [['1 diode nối tiếp tải', 0], ['Cầu 4 diode', 1], ['Nguồn 50 Hz, ra 50 xung mỗi giây', 0], ['Nguồn 50 Hz, ra 100 xung mỗi giây', 1], ['Mỗi nửa chu kì có 2 diode dẫn', 1]] },
      { vi: 'Làm độ gợn <b>giảm</b> hay <b>tăng</b>?', en: 'Ripple down or up?', cats: ['Giảm', 'Tăng'], items: [['Thêm tụ lọc song song với tải', 0], ['Dùng tụ có điện dung lớn hơn', 0], ['Tải lấy dòng lớn hơn', 1], ['Đổi từ 1 diode sang cầu 4 diode', 0], ['Tháo tụ lọc', 1]] }
    ] });

  /* ===== Chuyên đề II – Vật lí chẩn đoán y học (hc21…hc24, bài 132.1 … 132.4) ===== */
  calc('hc21', { lesson: '132.1', icon: '☢️', title: 'Phòng phát tia X', desc: 'Cao áp, công suất, sự suy giảm.', en: ['X-ray room', 'Tube voltage, power and attenuation.'], act: '⚡ Phát tia / Expose', dur: 1.4,
    tip: '<p>Photon lớn nhất bằng eU; P = UI; mỗi bề dày một nửa làm cường độ giảm một nửa.</p>',
    levels: [
      { vi: 'Ống tia X đặt ở 80 kV. Năng lượng lớn nhất của photon?', en: 'Maximum photon energy?', t: 'U = 80 kV', u: ['E', 0, 160, 5, 'keV'], sol: [80], tol: 0 },
      { vi: 'U = 50 kV, I = 30 mA. Công suất điện?', en: 'Electric power.', t: '50 kV · 30 mA', u: ['P', 0, 3000, 100, 'W'], sol: [1500], tol: 0 },
      { vi: 'Công suất 2000 W, 1% thành tia X. Công suất nhiệt?', en: 'Heating power.', t: '2000 W · 99%', u: ['P', 0, 2000, 20, 'W'], sol: [1980], tol: 0 },
      { vi: 'I₀ = 40 W/m². Qua 3 bề dày một nửa, còn lại?', en: 'After 3 half-thicknesses.', t: '40 · (1/2)³', u: ['I', 0, 40, 1, 'W/m²'], sol: [5], tol: 0 },
      { vi: 'Bề dày một nửa 2 mm. Để còn 1/4 cần dày?', en: 'Thickness for 1/4.', t: '1/4 = (1/2)²', u: ['d', 0, 10, .5, 'mm'], sol: [4], tol: .001 }
    ], draw: waveDraw('☢️') });

  sorter('hc22', { lesson: '132.2', icon: '🩻', title: 'Đọc phim X-quang', desc: 'Sáng – tối, làm ảnh nét, X-quang hay CT.',
    en: ['Film reader', 'Bright or dark, sharper images, X-ray or CT.'],
    tip: '<p>Nơi hấp thụ mạnh hiện sáng. Nguồn hẹp, phim sát người thì ảnh nét.</p>',
    levels: [
      { vi: 'Trên phim, vùng này <b>sáng</b> hay <b>tối</b>?', en: 'Bright or dark?', cats: ['Sáng', 'Tối'], items: [['Xương đùi', 0], ['Phổi chứa khí', 1], ['Đinh kim loại trong xương', 0], ['Vùng không có vật chắn', 1], ['Dạ dày đã uống bari', 0]] },
      { vi: 'Ảnh <b>nét hơn</b> hay <b>mờ hơn</b>?', en: 'Sharper or blurrier?', cats: ['Nét hơn', 'Mờ hơn'], items: [['Thu nhỏ vùng phát tia', 0], ['Người bệnh cử động', 1], ['Đặt phim sát người', 0], ['Thêm lưới chống tán xạ', 0], ['Dùng vùng phát tia rộng', 1]] },
      { vi: 'Đặc điểm của <b>X-quang thường</b> hay <b>CT</b>?', en: 'Plain X-ray or CT?', cats: ['X-quang', 'CT'], items: [['Ống tia quay quanh người', 1], ['Một ảnh bóng phẳng', 0], ['Máy tính dựng lát cắt', 1], ['Liều tia thường nhỏ hơn', 0], ['Dựng được ảnh 3D', 1]] }
    ] });

  calc('hc23', { lesson: '132.3', icon: '🦇', title: 'Thợ săn tiếng vọng', desc: 'Bước sóng và độ sâu từ thời gian dội.', en: ['Echo hunter', 'Wavelength and depth from echo time.'], act: '📡 Phát xung / Ping', dur: 1.4,
    tip: '<p>λ = v/f; d = v·Δt/2. Trong mô mềm lấy v = 1500 m/s.</p>',
    levels: [
      { vi: 'v = 1500 m/s, f = 1 MHz. Bước sóng?', en: 'Wavelength.', t: '1500 m/s · 1 MHz', u: ['λ', 0, 5, .1, 'mm'], sol: [1.5], tol: .001 },
      { vi: 'Tiếng vọng về sau 100 μs. Độ sâu?', en: 'Depth.', t: 'Δt = 100 μs', u: ['d', 0, 30, .5, 'cm'], sol: [7.5], tol: .001 },
      { vi: 'Ranh giới sâu 3 cm. Thời gian dội?', en: 'Echo time.', t: 'd = 3 cm', u: ['Δt', 0, 100, 5, 'μs'], sol: [40], tol: 0 },
      { vi: 'Hai đỉnh cách nhau 20 μs. Bề dày cơ quan?', en: 'Thickness.', t: 'Δt = 20 μs', u: ['d', 0, 6, .1, 'cm'], sol: [1.5], tol: .001 },
      { vi: 'Xương: v = 4000 m/s, hai vọng cách 10 μs. Bề dày?', en: 'Bone thickness.', t: '4000 m/s · 10 μs', u: ['d', 0, 6, .1, 'cm'], sol: [2], tol: .001 }
    ], draw: waveDraw('🦇') });

  calc('hc24', { lesson: '132.4', icon: '🧲', title: 'Chỉnh máy cộng hưởng từ', desc: 'Tần số Larmor và từ trường.', en: ['MRI tuner', 'Larmor frequency and magnetic field.'], act: '🧲 Quét / Scan', dur: 1.4,
    tip: '<p>Với proton: f ≈ 42,6 MHz cho mỗi tesla.</p>',
    levels: [
      { vi: 'B = 1 T. Tần số Larmor?', en: 'Frequency at 1 T.', t: '42,6 MHz/T · 1 T', u: ['f', 0, 150, .2, 'MHz'], sol: [42.6], tol: .001 },
      { vi: 'B = 3 T. Cần phát sóng tần số?', en: 'Frequency at 3 T.', t: '42,6 MHz/T · 3 T', u: ['f', 0, 150, .2, 'MHz'], sol: [127.8], tol: .001 },
      { vi: 'f = 63,9 MHz. Từ trường của máy?', en: 'Find B.', t: '63,9 / 42,6', u: ['B', 0, 4, .1, 'T'], sol: [1.5], tol: .001 },
      { vi: 'B tăng từ 1 T lên 3 T. Tần số tăng mấy lần?', en: 'Frequency ratio.', t: 'f tỉ lệ với B', u: ['k', 0, 9, .5, 'lần'], sol: [3], tol: 0 },
      { vi: 'B chênh 0,010 T giữa hai đầu. Tần số chênh?', en: 'Gradient difference.', t: '42,6 · 0,010', u: ['Δf', 0, 1000, 2, 'kHz'], sol: [426], tol: 0 }
    ], draw: waveDraw('🧲') });

  /* ===== Chuyên đề III – Vật lí lượng tử (hc31…hc34, bài 133.1 … 133.4) ===== */
  calc('hc31', { lesson: '133.1', icon: '💡', title: 'Săn quang electron', desc: 'Photon, công thoát, giới hạn quang điện.', en: ['Photoelectron hunter', 'Photons, work function and threshold.'], act: '🔦 Chiếu sáng / Shine', dur: 1.4,
    tip: '<p>ε = hc/λ, lấy hc = 1242 eV·nm; hf = A + động năng cực đại.</p>',
    levels: [
      { vi: 'Photon λ = 414 nm có năng lượng?', en: 'Photon energy.', t: '1242 / 414', u: ['ε', 0, 10, .1, 'eV'], sol: [3], tol: .001 },
      { vi: 'Công thoát A = 4,14 eV. Giới hạn quang điện?', en: 'Threshold wavelength.', t: '1242 / 4,14', u: ['λ₀', 0, 600, 10, 'nm'], sol: [300], tol: 0 },
      { vi: 'ε = 3,0 eV, A = 2,3 eV. Động năng cực đại?', en: 'Maximum KE.', t: '3,0 − 2,3', u: ['Wđ', 0, 5, .1, 'eV'], sol: [.7], tol: .001 },
      { vi: 'Động năng cực đại 1,5 eV. Hiệu điện thế hãm?', en: 'Stopping potential.', t: 'eUₕ = 1,5 eV', u: ['Uₕ', 0, 5, .1, 'V'], sol: [1.5], tol: .001 },
      { vi: 'Dòng bão hoà 2 μA. Tăng cường độ chùm sáng 4 lần, dòng là?', en: 'Saturation current.', t: '2 μA · 4', u: ['I', 0, 20, 1, 'μA'], sol: [8], tol: 0 }
    ], draw: waveDraw('💡') });

  calc('hc32', { lesson: '133.2', icon: '🌀', title: 'Sóng của hạt', desc: 'Bước sóng de Broglie.', en: ['Matter waves', 'The de Broglie wavelength.'], act: '🎯 Bắn hạt / Fire', dur: 1.4,
    tip: '<p>λ = h/(mv). Qua hiệu điện thế U thì λ tỉ lệ nghịch với căn bậc hai của U.</p>',
    levels: [
      { vi: 'h = 6,6·10⁻³⁴, p = 3,3·10⁻²⁴ (SI). λ = ? (×10⁻¹⁰ m)', en: 'λ in 10⁻¹⁰ m.', t: 'λ = h / p', u: ['λ', 0, 10, .5, '·10⁻¹⁰ m'], sol: [2], tol: .001 },
      { vi: 'Tốc độ electron tăng 2 lần, λ ban đầu 6 nm. λ mới?', en: 'Speed doubled.', t: 'λ ~ 1/v', u: ['λ', 0, 20, .5, 'nm'], sol: [3], tol: .001 },
      { vi: 'U tăng từ 1 kV lên 4 kV, λ ban đầu 40 pm. λ mới?', en: 'Voltage x4.', t: 'λ ~ 1/√U', u: ['λ', 0, 80, 2, 'pm'], sol: [20], tol: 0 },
      { vi: 'Electron tăng tốc qua 5000 V. Động năng?', en: 'Kinetic energy.', t: 'Wđ = eU', u: ['Wđ', 0, 10, .5, 'keV'], sol: [5], tol: .001 },
      { vi: 'Proton và hạt α cùng tốc độ (mα = 4mp). λp gấp mấy lần λα?', en: 'Ratio.', t: 'λ ~ 1/m', u: ['k', 0, 8, 1, 'lần'], sol: [4], tol: 0 }
    ], draw: waveDraw('🌀') });

  calc('hc33', { lesson: '133.3', icon: '🌈', title: 'Bậc thang năng lượng', desc: 'Chuyển mức và quang phổ vạch.', en: ['Energy ladder', 'Transitions and line spectra.'], act: '⬇ Chuyển mức / Jump', dur: 1.4,
    tip: '<p>Hydrogen: E₁ = −13,6; E₂ = −3,4; E₃ = −1,51; E₄ = −0,85 (eV).</p>',
    levels: [
      { vi: 'Electron rơi từ n = 2 về n = 1. Photon?', en: '2 → 1', t: '13,6 − 3,4', u: ['ε', 0, 15, .1, 'eV'], sol: [10.2], tol: .001 },
      { vi: 'Từ n = 3 về n = 2. Photon?', en: '3 → 2', t: '3,40 − 1,51', u: ['ε', 0, 5, .01, 'eV'], sol: [1.89], tol: .001 },
      { vi: 'Ion hoá từ trạng thái n = 2 cần?', en: 'Ionise from n = 2.', t: '0 − (−3,4)', u: ['E', 0, 15, .1, 'eV'], sol: [3.4], tol: .001 },
      { vi: 'Nhiều nguyên tử ở n = 4 trở về. Số vạch nhiều nhất?', en: 'Number of lines.', t: '4 · 3 / 2', u: ['N', 0, 12, 1, 'vạch'], sol: [6], tol: 0 },
      { vi: 'ΔE = 2,07 eV. Bước sóng?', en: 'Wavelength.', t: '1242 / 2,07', u: ['λ', 0, 800, 10, 'nm'], sol: [600], tol: 0 }
    ], draw: waveDraw('🌈') });

  sorter('hc34', { lesson: '133.4', icon: '🧱', title: 'Phân loại vật liệu', desc: 'Kim loại, bán dẫn, điện môi.',
    en: ['Band sorter', 'Metals, semiconductors and insulators.'],
    tip: '<p>Vùng cấm: kim loại không có, bán dẫn hẹp, điện môi rộng.</p>',
    levels: [
      { vi: 'Vật liệu thuộc loại nào?', en: 'Which kind?', cats: ['Kim loại', 'Bán dẫn', 'Điện môi'], items: [['Đồng', 0], ['Silicon', 1], ['Thuỷ tinh', 2], ['Germanium', 1], ['Nhôm', 0], ['Kim cương', 2]] },
      { vi: 'Đặc điểm của <b>kim loại</b> hay <b>bán dẫn</b>?', en: 'Metal or semiconductor?', cats: ['Kim loại', 'Bán dẫn'], items: [['Nóng lên thì điện trở tăng', 0], ['Nóng lên thì điện trở giảm', 1], ['Có vùng cấm hẹp', 1], ['Luôn có sẵn electron dẫn', 0], ['Dẫn bằng electron và lỗ trống', 1]] },
      { vi: 'Số hạt tải <b>tăng rõ</b> hay <b>gần như không đổi</b>?', en: 'More carriers?', cats: ['Tăng rõ', 'Gần không đổi'], items: [['Chiếu sáng quang điện trở', 0], ['Đun nóng dây đồng', 1], ['Đun nóng nhiệt điện trở bán dẫn', 0], ['Chiếu đèn vào dây nhôm', 1]] }
    ] });

  window.K12_GAMES = ['h11', 'h12', 'h13', 'h14', 'h15', 'h16', 'h17', 'h21', 'h22', 'h23', 'h24', 'h25', 'h26', 'h31', 'h32', 'h33', 'h34', 'h35', 'h36', 'h37', 'h41', 'h42', 'h43', 'h44', 'h45', 'hc11', 'hc12', 'hc13', 'hc14', 'hc21', 'hc22', 'hc23', 'hc24', 'hc31', 'hc32', 'hc33', 'hc34'];
  window.K12_SELFTEST = () => window.K12_GAMES.map(k => { const G = GAMES[k]; const r = G.levels.map(lv => lv.items ? (lv.items.every(i => i[1] >= 0 && i[1] < lv.cats.length) ? 1 : 0) : (G.judge(lv, lv.sol).ok && G.sl(lv).every((s, i) => { const x = lv.sol[i]; return x >= s[1] && x <= s[2] && Math.abs((x - s[1]) / s[3] - Math.round((x - s[1]) / s[3])) < 1e-6; }) ? 1 : 0)); return k + ':' + r.join(''); });
})();

/* Game Vật lí 10 (khóa k11…k72, bài '101.1' … '107.2'). Mỗi màn có `sol` = đáp án mẫu để tự kiểm tra. */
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

  sorter('k11', { lesson: '101.1', icon: '🔎', title: 'Thám tử Vật lí', desc: 'Xếp hiện tượng, phương pháp và phát minh vào đúng nhóm.',
    en: ['Physics detective', 'Sort phenomena, methods and inventions into the right groups.'],
    tip: '<p>Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng. Hai phương pháp chính: thực nghiệm và mô hình (lí thuyết).</p>',
    levels: [
      { vi: 'Mỗi hiện tượng thuộc <b>lĩnh vực</b> nào?', en: 'Which branch of physics?', cats: ['Cơ học', 'Nhiệt học', 'Điện học', 'Quang học'],
        items: [['Ô tô phanh gấp', 0, 'A car brakes'], ['Nước đang sôi', 1, 'Boiling water'], ['Sấm sét', 2, 'Lightning'], ['Cầu vồng sau mưa', 3, 'A rainbow'], ['Ném bóng vào rổ', 0, 'A basketball shot'], ['Nước đá tan chảy', 1, 'Melting ice'], ['Bóng đèn trong mạch kín', 2, 'A lamp in a circuit'], ['Đọc chữ qua kính lúp', 3, 'A magnifying glass']] },
      { vi: 'Cách làm nào là <b>phương pháp thực nghiệm</b>, cách nào là <b>phương pháp mô hình</b>?', en: 'Experimental or modelling method?', cats: ['Thực nghiệm', 'Mô hình'],
        items: [['Galilei cho bi lăn trên máng nghiêng và đo thời gian', 0], ['Coi ô tô là một chất điểm để tính đường đi', 1], ['Đo chu kì con lắc với nhiều chiều dài dây', 0], ['Biểu diễn tia sáng bằng đường thẳng có mũi tên', 1], ['Faraday di chuyển nam châm qua cuộn dây', 0], ['Dùng quả địa cầu để nghiên cứu Trái Đất', 1]] },
      { vi: 'Thành tựu thuộc <b>cuộc cách mạng công nghiệp</b> nào?', en: 'Which industrial revolution?', cats: ['Lần 1', 'Lần 2', 'Lần 3', 'Lần 4'],
        items: [['Máy hơi nước', 0, 'Steam engine'], ['Đèn điện và dây chuyền chạy điện', 1, 'Electric power'], ['Máy tính điện tử, tự động hoá', 2, 'Computers'], ['Trí tuệ nhân tạo, Internet vạn vật', 3, 'AI and IoT'], ['Robot lắp ráp điều khiển bằng máy tính', 2, 'Computer-controlled robots'], ['Máy dệt cơ khí', 0, 'Mechanical loom']] }
    ] });

  sorter('k12', { lesson: '101.2', icon: '🦺', title: 'Đội an toàn phòng thí nghiệm', desc: 'Nhận biết việc nên làm, biển báo và cách xử lí sự cố.',
    en: ['Lab safety team', 'Spot safe actions, safety signs and emergency responses.'],
    tip: '<p>Đọc kĩ hướng dẫn, kiểm tra dụng cụ trước khi cắm điện, báo ngay cho giáo viên khi có sự cố.</p>',
    levels: [
      { vi: 'Việc nào <b>an toàn</b>, việc nào <b>nguy hiểm</b>?', en: 'Safe or dangerous?', cats: ['An toàn', 'Nguy hiểm'],
        items: [['Đọc kĩ hướng dẫn trước khi làm thí nghiệm', 0], ['Cắm phích điện khi tay còn ướt', 1], ['Tắt nguồn trước khi tháo lắp mạch', 0], ['Để dây điện vắt ngang lối đi', 1], ['Đeo kính bảo hộ khi đun chất lỏng', 0], ['Nhìn thẳng vào chùm laser', 1], ['Chọn đúng thang đo trước khi đo', 0], ['Rút phích bằng cách giật dây điện', 1]] },
      { vi: 'Biển báo thuộc nhóm nào?', en: 'What kind of sign?', cats: ['Cấm', 'Cảnh báo', 'Bắt buộc thực hiện'],
        items: [['Không dùng lửa', 0, 'No open flames'], ['Chất độc', 1, 'Toxic'], ['Điện áp cao', 1, 'High voltage'], ['Đeo kính bảo hộ', 2, 'Wear goggles'], ['Đeo găng tay', 2, 'Wear gloves'], ['Không được uống nước này', 0, 'Do not drink'], ['Bề mặt nóng', 1, 'Hot surface']] },
      { vi: 'Khi có sự cố: việc nào <b>làm ngay</b>, việc nào <b>không được làm</b>?', en: 'Do it, or never do it?', cats: ['Làm ngay', 'Không được làm'],
        items: [['Ngắt cầu dao khi chập điện', 0], ['Dội nước vào thiết bị điện đang cháy', 1], ['Dùng tay trần kéo người đang bị điện giật', 1], ['Dùng vật cách điện khô tách dây điện ra khỏi người', 0], ['Báo giáo viên khi nhiệt kế thuỷ ngân bị vỡ', 0], ['Nhặt thuỷ ngân bằng tay không', 1]] }
    ] });

  const DATA13 = 'l (cm): 20,1 · 20,3 · 20,2 · 20,2';
  mk('k13', { lesson: '101.3', icon: '📏', title: 'Bậc thầy sai số', desc: 'Tính giá trị trung bình và sai số của phép đo.',
    en: ['Error master', 'Find the mean and the uncertainty of measurements.'],
    tip: '<p>Δ = sai số ngẫu nhiên trung bình + sai số dụng cụ; δ = Δ / giá trị trung bình · 100%.</p>',
    levels: [
      { vi: 'Bốn lần đo chiều dài. Tính <b>giá trị trung bình</b>.', en: 'Find the mean length.', d: DATA13, u: ['l̄', 19.5, 21, .05, 'cm'], sol: [20.2], tol: .001 },
      { vi: 'Tính <b>sai số tuyệt đối trung bình</b> của bốn lần đo.', en: 'Find the mean absolute deviation.', d: DATA13, u: ['Δl̄', 0, .3, .01, 'cm'], sol: [.05], tol: .001 },
      { vi: 'Thước có sai số dụng cụ 0,05 cm. Tính <b>sai số tuyệt đối</b> Δl.', en: 'Instrument error 0.05 cm. Find Δl.', d: DATA13, u: ['Δl', 0, .3, .01, 'cm'], sol: [.1], tol: .001 },
      { vi: 'l = 20,2 ± 0,1 cm. Tính <b>sai số tỉ đối</b> (làm tròn 1 chữ số thập phân).', en: 'Find the percentage uncertainty.', d: 'l = 20,2 ± 0,1 cm', u: ['δl', 0, 3, .1, '%'], sol: [.5], tol: .001 },
      { vi: 'g = 2h/t². Biết δh = 0,5% và δt = 1%. Tính <b>δg</b>.', en: 'g = 2h/t², δh = 0.5%, δt = 1%. Find δg.', d: 'g = 2h / t²', u: ['δg', 0, 5, .1, '%'], sol: [2.5], tol: .001 }
    ],
    sl: lv => [[lv.u[0], lv.u[1], lv.u[2], lv.u[3], lv.u[1], lv.u[4]]],
    judge: (lv, v) => { const ok = Math.abs(v[0] - lv.sol[0]) <= lv.tol; return { ok, vi: ok ? `${lv.u[0]} = ${fm(v[0])} ${lv.u[4]}` : 'Chưa đúng, tính lại nhé.', en: ok ? 'Correct.' : 'Not yet.' }; },
    draw: (c, lv, v) => { GK.rect(c, 80, 60, 800, 130, '#fff', '#93c5fd', 16); GK.txt(c, lv.d, 480, 138, { a: 'center', s: 34, b: 1 });
      GK.rect(c, 80, 250, 800, 90, '#fde68a', '#b45309', 8); for (let i = 0; i <= 40; i++) { const x = 100 + i * 19; GK.line(c, [[x, 250], [x, 250 + (i % 4 ? 18 : 32)]], '#78350f', 1.5); if (i % 4 === 0) GK.txt(c, String(i / 2), x, 305, { a: 'center', s: 16 }); }
      GK.txt(c, `${lv.u[0]} = ${fm(v[0])} ${lv.u[4]}`, 480, 420, { a: 'center', s: 40, b: 1, c: '#e11d48' }); } });

  mk('k21', { lesson: '102.1', icon: '📮', title: 'Người đưa thư', desc: 'Đi đúng đường để có độ dịch chuyển và quãng đường yêu cầu.',
    en: ['The postman', 'Walk so that displacement and distance match the mission.'], act: '🚶 Đi / Go', dur: 2.2,
    tip: '<p>Quãng đường s là tổng độ dài đường đi. Độ dịch chuyển d là vectơ nối điểm đầu với điểm cuối.</p>',
    levels: [
      { vi: 'Giao thư tới nhà ở vị trí <b>3 đơn vị về Đông, 4 đơn vị về Bắc</b>.', en: 'Deliver to the house 3 east, 4 north.', t: [3, 4], sol: [3, 4, 0] },
      { vi: 'Tới nhà đó nhưng phải đi <b>quãng đường đúng 11</b>.', en: 'Reach it with distance exactly 11.', t: [3, 4], s: 11, sol: [5, 4, -2] },
      { vi: 'Đi <b>quãng đường 10</b> nhưng <b>độ dịch chuyển bằng 0</b>.', en: 'Distance 10, zero displacement.', t: [0, 0], s: 10, sol: [5, 0, -5] },
      { vi: 'Độ dịch chuyển có <b>độ lớn 5</b>, quãng đường <b>7</b>.', en: 'Displacement magnitude 5, distance 7.', d: 5, s: 7, sol: [3, 4, 0] },
      { vi: 'Tới điểm <b>4 về Tây, 3 về Bắc</b> với quãng đường <b>13</b>.', en: 'Reach 4 west, 3 north with distance 13.', t: [-4, 3], s: 13, sol: [-7, 3, 3] }
    ],
    sl: () => [['Đông (+)/Tây (−) lần 1', -7, 7, 1, 0, ''], ['Bắc (+)/Nam (−)', -5, 5, 1, 0, ''], ['Đông/Tây lần 2', -7, 7, 1, 0, '']],
    judge: (lv, v) => { const x = v[0] + v[2], y = v[1], s = Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2]), d = Math.hypot(x, y);
      const ok = (lv.t ? x === lv.t[0] && y === lv.t[1] : Math.abs(d - lv.d) < .01) && (lv.s === undefined || s === lv.s);
      return { ok, vi: `s = ${s}; d = ${fm(d)}`, en: ok ? 'Delivered!' : 'Not yet.' }; },
    draw: (c, lv, v, p) => { const u = 40, ox = 480, oy = 240;
      for (let i = -10; i <= 10; i++) GK.line(c, [[ox + i * u, 20], [ox + i * u, 460]], '#dbe4f0', 1); for (let j = -5; j <= 5; j++) GK.line(c, [[60, oy - j * u], [900, oy - j * u]], '#dbe4f0', 1);
      GK.circ(c, ox, oy, 9, '#334155'); if (lv.t) GK.txt(c, '🏠', ox + lv.t[0] * u, oy - lv.t[1] * u + 10, { a: 'center', s: 30 });
      const P = [[0, 0], [v[0], 0], [v[0], v[1]], [v[0] + v[2], v[1]]].map(q => [ox + q[0] * u, oy - q[1] * u]);
      GK.line(c, P, '#2563eb', 4, [9, 6]); const E = P[3]; GK.arrow(c, ox, oy, E[0] - ox, E[1] - oy, '#e11d48', 'd', 4);
      let pos = P[3]; if (p !== null && p < 1) { const len = [Math.abs(v[0]), Math.abs(v[1]), Math.abs(v[2])], L = len[0] + len[1] + len[2]; let r = p * L; for (let i = 0; i < 3; i++) { if (r <= len[i]) { const f = len[i] ? r / len[i] : 0; pos = [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; break; } r -= len[i]; } }
      GK.txt(c, '🚶', pos[0], pos[1] + 10, { a: 'center', s: 30 });
      GK.txt(c, `s = ${Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2])}`, 70, 45, { s: 24, b: 1, c: '#2563eb' }); GK.txt(c, `d = ${fm(Math.hypot(v[0] + v[2], v[1]))}`, 70, 78, { s: 24, b: 1, c: '#e11d48' }); } });

  const boatX = (lv, th) => { const a = th * Math.PI / 180; return (lv.w - lv.u * Math.sin(a)) * 120 / (lv.u * Math.cos(a)); };
  mk('k22', { lesson: '102.2', icon: '⛵', title: 'Lái đò qua sông', desc: 'Chọn hướng mũi thuyền để cập đúng bến khi nước chảy.',
    en: ['River ferry', 'Choose the heading so the boat lands at the right spot.'], act: '⛵ Qua sông / Cross', dur: 2.5,
    tip: '<p>Vận tốc tổng hợp: v = v(thuyền so với nước) + v(nước so với bờ). Góc θ > 0 là hướng mũi ngược dòng.</p>',
    levels: [
      { vi: 'Nước đứng yên, thuyền 4 m/s. Cập bến <b>đối diện</b>.', en: 'Still water: land straight across.', u: 4, w: 0, x: 0, sol: [0] },
      { vi: 'Nước chảy 2 m/s, thuyền 4 m/s. Vẫn cập bến <b>đối diện</b>.', en: 'Current 2 m/s: land straight across.', u: 4, w: 2, x: 0, sol: [30] },
      { vi: 'Nước chảy 3 m/s, thuyền 5 m/s. Cập bến <b>đối diện</b>.', en: 'Current 3 m/s, boat 5 m/s.', u: 5, w: 3, x: 0, sol: [37] },
      { vi: 'Nước chảy 3 m/s, thuyền 4 m/s. Cập bến cách điểm đối diện <b>60 m về phía hạ lưu</b>.', en: 'Land 60 m downstream.', u: 4, w: 3, x: 60, sol: [16] }
    ],
    sl: () => [['Góc hướng mũi θ', -60, 60, 1, -20, '°']],
    judge: (lv, v) => { const x = boatX(lv, v[0]), ok = Math.abs(x - lv.x) <= 3; return { ok, vi: `Thuyền cập bờ cách điểm đối diện ${fm(x, 1)} m.`, en: `Landing offset ${fm(x, 1)} m.` }; },
    draw: (c, lv, v, p) => { GK.rect(c, 0, 90, 960, 300, '#bae6fd'); const ox = 300, sy = 390, ey = 90, sc = 2.5;
      GK.txt(c, '⚓', ox, 430, { a: 'center', s: 30 }); GK.txt(c, '🚩', ox + lv.x * sc, 75, { a: 'center', s: 32 });
      GK.line(c, [[ox, sy], [ox, ey]], '#64748b', 2, [6, 6]); const f = p === null ? 0 : p, X = boatX(lv, v[0]);
      const bx = ox + X * sc * f, by = sy - 300 * f; if (f > 0) GK.line(c, [[ox, sy], [bx, by]], '#e11d48', 3);
      const a = v[0] * Math.PI / 180; GK.arrow(c, bx, by, -lv.u * Math.sin(a) * 22, -lv.u * Math.cos(a) * 22, '#2563eb', 'thuyền'); if (lv.w) GK.arrow(c, bx, by, lv.w * 22, 0, '#16a34a', 'nước');
      GK.circ(c, bx, by, 13, '#f59e0b', '#78350f'); GK.txt(c, `Sông rộng 120 m · nước ${lv.w} m/s · thuyền ${lv.u} m/s`, 24, 40, { s: 22, b: 1 }); } });

  mk('k23', { lesson: '102.3', icon: '⏱️', title: 'Cổng quang điện', desc: 'Đọc số đo rồi tính tốc độ của xe.',
    en: ['Light gate', 'Read the timer and find the speed.'], dur: 1.2,
    tip: '<p>Tốc độ = quãng đường / thời gian. Tấm chắn dài d che cổng trong Δt: v ≈ d/Δt. 1 m/s = 3,6 km/h.</p>',
    levels: [
      { vi: 'Tấm chắn dài 5 cm che cổng trong 0,025 s. Tốc độ bằng bao nhiêu?', en: '5 cm card, 0.025 s. Speed?', r: 'd = 5 cm · Δt = 0,025 s', sol: [2] },
      { vi: 'Tấm chắn dài 3 cm che cổng trong 0,012 s.', en: '3 cm card, 0.012 s.', r: 'd = 3 cm · Δt = 0,012 s', sol: [2.5] },
      { vi: 'Hai cổng cách nhau 60 cm, đồng hồ chỉ 0,40 s.', en: 'Gates 60 cm apart, 0.40 s.', r: 's = 60 cm · t = 0,40 s', sol: [1.5] },
      { vi: 'Quãng đường 50 cm, ba lần đo: 0,21 s; 0,20 s; 0,19 s. Tính tốc độ trung bình.', en: '50 cm; 0.21, 0.20, 0.19 s.', r: 't: 0,21 · 0,20 · 0,19 s', sol: [2.5] },
      { vi: 'Xe ô tô chạy 72 km/h. Đổi ra m/s.', en: 'Convert 72 km/h to m/s.', r: '72 km/h', sol: [20] }
    ],
    sl: () => [['v', 0, 25, .1, 0, 'm/s']],
    judge: (lv, v) => { const ok = Math.abs(v[0] - lv.sol[0]) < .05; return { ok, vi: ok ? `v = ${fm(v[0])} m/s` : 'Chưa đúng. Nhớ đổi đơn vị.', en: ok ? 'Correct.' : 'Check the units.' }; },
    draw: (c, lv, v, p) => { GK.line(c, [[40, 340], [920, 340]], '#475569', 8); [330, 630].forEach(x => { GK.rect(c, x - 8, 210, 16, 130, '#334155'); GK.rect(c, x - 22, 196, 44, 22, '#f59e0b', '#78350f', 6); });
      const x = 60 + (p === null ? 0 : p) * 780; GK.rect(c, x, 270, 110, 50, '#3b82f6', '#1e3a8a', 8); GK.rect(c, x + 38, 232, 34, 38, '#0f172a'); GK.circ(c, x + 25, 328, 12, '#111827'); GK.circ(c, x + 85, 328, 12, '#111827');
      GK.rect(c, 230, 40, 500, 90, '#0f172a', '#334155', 12); GK.txt(c, lv.r, 480, 98, { a: 'center', s: 30, b: 1, c: '#86efac' });
      GK.txt(c, `v = ${fm(v[0])} m/s`, 480, 420, { a: 'center', s: 36, b: 1, c: '#e11d48' }); } });

  /* Đồ thị ghép 3 đoạn, mỗi đoạn 2 s: y(t) = y0 + tích phân của giá trị chọn */
  function graph(c, lv, v, p, unit) {
    const x0 = 110, xs = 130, yc = lv.yc, ys = lv.ys;
    GK.rect(c, 60, 20, 880, 440, '#fff', '#cbd5e1', 12);
    for (let t = 0; t <= 6; t++) { GK.line(c, [[x0 + t * xs, 30], [x0 + t * xs, 440]], '#eef2f7', 1); GK.txt(c, t + '', x0 + t * xs, yc + 20, { a: 'center', s: 15, c: '#64748b' }); }
    for (let y = -40; y <= 40; y += lv.gy) { const py = yc - y * ys; if (py < 30 || py > 440) continue; GK.line(c, [[x0, py], [x0 + 6 * xs, py]], y ? '#eef2f7' : '#64748b', y ? 1 : 2); if (y) GK.txt(c, fm(y), x0 - 8, py + 5, { a: 'right', s: 15, c: '#64748b' }); }
    const pts = a => { let y = lv.y0; const r = [[x0, yc - y * ys]]; a.forEach((q, i) => { y += q * 2; r.push([x0 + (i + 1) * 2 * xs, yc - y * ys]); }); return r; };
    GK.line(c, pts(lv.sol), '#64748b', 5, [10, 7]); GK.line(c, pts(v), '#e11d48', 3.5); pts(v).forEach(q => GK.circ(c, q[0], q[1], 6, '#e11d48'));
    GK.txt(c, unit, x0 + 8, 44, { s: 18, b: 1 }); GK.txt(c, 't (s)', 935, yc - 8, { a: 'right', s: 16, b: 1 });
  }
  const same = (lv, v) => v.every((q, i) => Math.abs(q - lv.sol[i]) < .01);
  mk('k24', { lesson: '102.4', icon: '📈', title: 'Đi theo đồ thị', desc: 'Chọn vận tốc từng chặng để đồ thị d – t trùng đường mẫu.',
    en: ['Follow the graph', 'Choose velocities so your d–t graph matches.'],
    tip: '<p>Độ dốc của đồ thị độ dịch chuyển – thời gian cho biết vận tốc: dốc lên v > 0, nằm ngang v = 0, dốc xuống v < 0.</p>',
    levels: [
      { vi: 'Đi <b>thẳng đều</b>: chọn vận tốc 3 chặng (mỗi chặng 2 s).', en: 'Uniform motion.', y0: 0, sol: [2, 2, 2], yc: 250, ys: 16, gy: 4 },
      { vi: 'Đi nhanh, <b>nghỉ</b>, rồi đi chậm.', en: 'Fast, stop, slow.', y0: 0, sol: [3, 0, 1], yc: 340, ys: 30, gy: 2 },
      { vi: 'Đi, nghỉ, rồi <b>quay về</b>.', en: 'Go, rest, return.', y0: 0, sol: [4, 0, -2], yc: 390, ys: 40, gy: 2 },
      { vi: 'Lộ trình khó: chú ý dấu của vận tốc.', en: 'Watch the signs.', y0: 0, sol: [1.5, -3, 2.5], yc: 240, ys: 30, gy: 2 }
    ],
    sl: () => [1, 2, 3].map(i => ['v' + i, -4, 4, .5, 0, 'm/s']),
    judge: (lv, v) => { const ok = same(lv, v); return { ok, vi: ok ? 'Đồ thị trùng khít!' : 'Chưa trùng: xem độ dốc từng đoạn.', en: ok ? 'Perfect match.' : 'Check each slope.' }; },
    draw: (c, lv, v, p) => graph(c, lv, v, p, 'd (m)') });

  mk('k25', { lesson: '102.5', icon: '🏎️', title: 'Chân ga, chân phanh', desc: 'Chọn gia tốc từng chặng để đồ thị v – t trùng đường mẫu.',
    en: ['Gas and brake', 'Choose accelerations so your v–t graph matches.'],
    tip: '<p>a = Δv / Δt là độ dốc của đồ thị vận tốc – thời gian.</p>',
    levels: [
      { vi: 'Xuất phát từ nghỉ: <b>tăng tốc</b> rồi chạy đều.', en: 'Speed up, then cruise.', y0: 0, sol: [2, 0, 0], yc: 380, ys: 45, gy: 2 },
      { vi: 'Tăng tốc, chạy đều, rồi <b>phanh dừng</b>.', en: 'Speed up, cruise, brake.', y0: 0, sol: [3, 0, -3], yc: 390, ys: 45, gy: 2 },
      { vi: 'Đang chạy 8 m/s. Chọn gia tốc từng chặng.', en: 'Start at 8 m/s.', y0: 8, sol: [-2, -2, 1], yc: 400, ys: 38, gy: 2 },
      { vi: 'Đang chạy 2 m/s. Chú ý dấu của gia tốc.', en: 'Start at 2 m/s.', y0: 2, sol: [1.5, -2.5, .5], yc: 260, ys: 36, gy: 2 }
    ],
    sl: () => [1, 2, 3].map(i => ['a' + i, -4, 4, .5, 0, 'm/s²']),
    judge: (lv, v) => { const ok = same(lv, v); return { ok, vi: ok ? 'Đồ thị trùng khít!' : 'Chưa trùng: a = Δv/Δt của từng đoạn.', en: ok ? 'Perfect match.' : 'a = Δv/Δt.' }; },
    draw: (c, lv, v, p) => graph(c, lv, v, p, 'v (m/s)') });

  const stopS = (lv, a) => lv.v * lv.tr + lv.v * lv.v / (2 * a);
  mk('k26', { lesson: '102.6', icon: '🛑', title: 'Phanh đúng vạch', desc: 'Chọn độ lớn gia tốc phanh để xe dừng trong vùng xanh.',
    en: ['Stop in the zone', 'Choose the braking deceleration to stop in the green zone.'], act: '🚗 Chạy / Drive', dur: 2.5,
    tip: '<p>Quãng đường dừng = quãng đường phản ứng v₀·t + quãng đường phanh v₀²/(2a).</p>',
    levels: [
      { vi: 'v₀ = 10 m/s, phanh ngay. Dừng trong khoảng <b>24 – 26 m</b>.', en: 'Stop between 24 and 26 m.', v: 10, tr: 0, z: [24, 26], sol: [2] },
      { vi: 'v₀ = 20 m/s. Dừng trong khoảng <b>39 – 41 m</b>.', en: 'Stop between 39 and 41 m.', v: 20, tr: 0, z: [39, 41], sol: [5] },
      { vi: 'v₀ = 15 m/s, <b>thời gian phản ứng 0,6 s</b>. Dừng trong 31 – 32 m.', en: 'Reaction time 0.6 s.', v: 15, tr: .6, z: [31, 32], sol: [5] },
      { vi: 'v₀ = 25 m/s, phản ứng 0,8 s. Dừng trong <b>58,5 – 59,5 m</b>.', en: 'Reaction time 0.8 s.', v: 25, tr: .8, z: [58.5, 59.5], sol: [8] }
    ],
    sl: () => [['|a|', 1, 10, .5, 3.5, 'm/s²']],
    judge: (lv, v) => { const s = stopS(lv, v[0]), ok = s >= lv.z[0] && s <= lv.z[1]; return { ok, vi: `Xe dừng ở ${fm(s, 1)} m.`, en: `Stopped at ${fm(s, 1)} m.` }; },
    draw: (c, lv, v, p) => { const sc = 840 / (lv.z[1] * 1.6), x0 = 60, X = m => x0 + m * sc; GK.rect(c, 0, 230, 960, 130, '#475569'); GK.line(c, [[0, 295], [960, 295]], '#fde047', 3, [24, 18]);
      GK.rect(c, X(lv.z[0]), 230, (lv.z[1] - lv.z[0]) * sc, 130, '#22c55ecc');
      for (let m = 0; X(m) < 940; m += 10) GK.txt(c, m + ' m', X(m), 390, { a: 'center', s: 15 });
      let s = 0; if (p !== null) { const a = v[0], T = lv.tr + lv.v / a, t = p * T; s = t < lv.tr ? lv.v * t : lv.v * lv.tr + lv.v * (t - lv.tr) - a * (t - lv.tr) ** 2 / 2; }
      GK.txt(c, '🚗', X(s), 290, { a: 'center', s: 44 });
      GK.txt(c, `v₀ = ${lv.v} m/s · phản ứng ${fm(lv.tr)} s · |a| = ${fm(v[0])} m/s²`, 40, 80, { s: 26, b: 1 }); if (p !== null) GK.txt(c, `s = ${fm(s, 1)} m`, 40, 130, { s: 26, b: 1, c: '#e11d48' }); } });

  const cartAt = (lv, tau) => lv.c * (tau + Math.sqrt(2 * lv.h / g));
  mk('k27', { lesson: '102.7', icon: '🎈', title: 'Thả trúng xe', desc: 'Chờ đúng lúc rồi thả vật rơi tự do trúng xe đang chạy.',
    en: ['Drop on target', 'Release at the right moment to hit the moving cart.'], act: '⬇ Bắt đầu / Start', dur: 3,
    tip: '<p>Thời gian rơi t = √(2h/g), lấy g = 9,8 m/s². Trong thời gian chờ và rơi, xe đi thêm v·(τ + t).</p>',
    levels: [
      { vi: 'h = 4,9 m. Xe cách vạch rơi 10 m, chạy 4 m/s. Chờ bao lâu (τ) rồi thả?', en: 'Choose the waiting time τ.', h: 4.9, D: 10, c: 4, sol: [1.5] },
      { vi: 'h = 19,6 m. Xe cách 15 m, chạy 5 m/s.', en: 'h = 19.6 m.', h: 19.6, D: 15, c: 5, sol: [1] },
      { vi: 'h = 44,1 m. Xe cách 30 m, chạy 6 m/s.', en: 'h = 44.1 m.', h: 44.1, D: 30, c: 6, sol: [2] },
      { vi: 'h = 10 m. Xe cách 12 m, chạy 3 m/s.', en: 'h = 10 m.', h: 10, D: 12, c: 3, sol: [2.55] }
    ],
    sl: () => [['Thời gian chờ τ', 0, 5, .05, 0, 's']],
    judge: (lv, v) => { const e = cartAt(lv, v[0]) - lv.D, ok = Math.abs(e) <= .3; return { ok, vi: ok ? 'Trúng xe!' : `Xe ${e > 0 ? 'đã chạy qua' : 'chưa tới'}, lệch ${fm(Math.abs(e), 2)} m.`, en: ok ? 'Hit!' : 'Missed.' }; },
    draw: (c, lv, v, p) => { const X0 = 700, sc = 560 / lv.D, gy = 400; GK.line(c, [[0, gy], [960, gy]], '#475569', 5); GK.line(c, [[X0, 60], [X0, gy]], '#f59e0b', 2, [8, 8]);
      const tf = Math.sqrt(2 * lv.h / g), T = v[0] + tf, t = p === null ? 0 : p * T, cx = X0 - lv.D * sc + lv.c * t * sc, fall = Math.max(0, t - v[0]);
      const by = 80 + (gy - 40 - 80) * Math.min(1, g * fall * fall / 2 / lv.h);
      GK.txt(c, '🚁', X0, 62, { a: 'center', s: 46 }); GK.circ(c, X0, by, 14, '#e11d48', '#7f1d1d'); GK.rect(c, cx - 40, gy - 34, 80, 24, '#3b82f6', '#1e3a8a', 6); GK.circ(c, cx - 22, gy - 8, 9, '#111827'); GK.circ(c, cx + 22, gy - 8, 9, '#111827');
      GK.txt(c, `h = ${fm(lv.h)} m · xe cách ${lv.D} m · ${lv.c} m/s`, 24, 40, { s: 24, b: 1 }); GK.txt(c, `t = ${fm(t, 2)} s`, 24, 75, { s: 22, c: '#2563eb' }); } });

  mk('k28', { lesson: '102.8', icon: '🧪', title: 'Đo gia tốc rơi tự do', desc: 'Từ số liệu thí nghiệm, tìm g.',
    en: ['Measure g', 'Find g from experimental data.'],
    tip: '<p>s = gt²/2 ⇒ g = 2s/t². Đồ thị s theo t² có hệ số góc bằng g/2.</p>',
    levels: [
      { vi: 'Trụ thép rơi 0,200 m trong 0,202 s. g = ?', en: '0.200 m in 0.202 s.', r: 's = 0,200 m · t = 0,202 s', sol: [9.8] },
      { vi: 'Trụ thép rơi 0,500 m trong 0,320 s. g = ?', en: '0.500 m in 0.320 s.', r: 's = 0,500 m · t = 0,320 s', sol: [9.77] },
      { vi: 'Đồ thị s theo t² có hệ số góc 4,89 m/s². g = ?', en: 'Gradient of s against t² is 4.89.', r: 'hệ số góc = 4,89 m/s²', sol: [9.78] },
      { vi: 'Trên Mặt Trăng, búa rơi 0,81 m trong 1,00 s. g = ?', en: 'On the Moon: 0.81 m in 1.00 s.', r: 's = 0,81 m · t = 1,00 s', sol: [1.62] }
    ],
    sl: () => [['g', 1, 11, .01, 5, 'm/s²']],
    judge: (lv, v) => { const ok = Math.abs(v[0] - lv.sol[0]) <= .03; return { ok, vi: ok ? `g ≈ ${fm(lv.sol[0])} m/s²` : `g ${v[0] > lv.sol[0] ? 'đang lớn quá' : 'đang nhỏ quá'}.`, en: ok ? 'Correct.' : 'Not yet.' }; },
    draw: (c, lv, v) => { GK.rect(c, 170, 30, 30, 400, '#94a3b8', '#334155'); GK.rect(c, 110, 430, 150, 22, '#334155'); GK.rect(c, 200, 60, 60, 30, '#e11d48'); GK.rect(c, 218, 90, 24, 56, '#64748b'); GK.rect(c, 196, 330, 80, 28, '#f59e0b', '#78350f', 4);
      GK.rect(c, 380, 90, 520, 100, '#0f172a', '#334155', 12); GK.txt(c, lv.r, 640, 152, { a: 'center', s: 30, b: 1, c: '#86efac' });
      GK.txt(c, `g = ${fm(v[0])} m/s²`, 640, 300, { a: 'center', s: 48, b: 1, c: '#e11d48' }); } });

  /* Ném: v0, góc a (độ), độ cao H -> thời gian bay, tầm xa */
  const fly = (lv, v0, a) => { const r = a * Math.PI / 180, vy = v0 * Math.sin(r), vx = v0 * Math.cos(r), T = (vy + Math.sqrt(vy * vy + 2 * g * lv.H)) / g; return { vx, vy, T, L: vx * T, y: t => lv.H + vy * t - g * t * t / 2 }; };
  mk('k29', { lesson: '102.9', icon: '🎯', title: 'Ném trúng đích', desc: 'Chọn vận tốc và góc ném để trúng mục tiêu.',
    en: ['Hit the target', 'Choose speed and angle to hit the target.'], act: '🚀 Ném / Launch', dur: 2.2,
    tip: '<p>Phương ngang chuyển động đều, phương thẳng đứng có gia tốc g = 9,8 m/s². Ném ngang: L = v₀√(2H/g). Ném xiên từ mặt đất: L = v₀² sin2α / g.</p>',
    levels: [
      { vi: '<b>Ném ngang</b> từ độ cao 19,6 m, trúng đích cách 30 m.', en: 'Horizontal throw, target at 30 m.', H: 19.6, x: 30, fa: 0, sol: [15, 0] },
      { vi: '<b>Ném ngang</b> từ độ cao 44,1 m, đích cách 36 m.', en: 'Target at 36 m.', H: 44.1, x: 36, fa: 0, sol: [12, 0] },
      { vi: 'Từ mặt đất, v₀ = 20 m/s. Chọn <b>góc</b> để trúng đích cách 35,3 m.', en: 'v₀ = 20 m/s, choose the angle.', H: 0, x: 35.3, fv: 20, sol: [20, 30] },
      { vi: 'v₀ = 15 m/s. Trúng đích <b>xa nhất có thể</b>: 23 m.', en: 'Maximum range.', H: 0, x: 23, fv: 15, sol: [15, 45] },
      { vi: 'Đích cách 30 m, ở giữa có <b>bức tường cao 8 m</b> cách 15 m.', en: 'Clear the 8 m wall.', H: 0, x: 30, wall: [15, 8], sol: [18.5, 60] }
    ],
    sl: lv => [['v₀', lv.fv === undefined ? 5 : lv.fv, lv.fv === undefined ? 30 : lv.fv, .5, lv.fv === undefined ? 8 : lv.fv, 'm/s'], ['Góc α', 0, lv.fa === undefined ? 75 : lv.fa, 1, lv.fa === undefined ? 15 : lv.fa, '°']],
    judge: (lv, v) => { const f = fly(lv, v[0], v[1]); const hit = lv.wall && f.y(lv.wall[0] / f.vx) <= lv.wall[1] && lv.wall[0] < f.L; const ok = !hit && Math.abs(f.L - lv.x) <= 1;
      return { ok, vi: hit ? 'Vướng tường rồi!' : `Tầm xa ${fm(f.L, 1)} m.`, en: hit ? 'Hit the wall.' : `Range ${fm(f.L, 1)} m.` }; },
    draw: (c, lv, v, p) => { const sc = Math.min(14, 820 / (lv.x * 1.35), 380 / Math.max(lv.H * 1.1, 20)), X = m => 70 + m * sc, Y = m => 430 - m * sc; GK.line(c, [[0, 430], [960, 430]], '#475569', 4);
      if (lv.H) GK.rect(c, 20, Y(lv.H), 50, lv.H * sc, '#d6d3d1', '#78716c');
      if (lv.wall) { GK.rect(c, X(lv.wall[0]) - 6, Y(lv.wall[1]), 12, lv.wall[1] * sc, '#b45309'); GK.txt(c, '8 m', X(lv.wall[0]), Y(lv.wall[1]) - 8, { a: 'center', s: 16, b: 1 }); }
      GK.txt(c, '🎯', X(lv.x), 436, { a: 'center', s: 34 }); GK.txt(c, `${fm(lv.x)} m`, X(lv.x), 466, { a: 'center', s: 18, b: 1 });
      const f = fly(lv, v[0], v[1]); GK.arrow(c, X(0), Y(lv.H), f.vx * 4, -f.vy * 4, '#2563eb', 'v₀');
      if (p !== null) { const T = p * f.T, pts = []; for (let i = 0; i <= 60; i++) { const t = T * i / 60; pts.push([X(f.vx * t), Y(f.y(t))]); } GK.line(c, pts, '#e11d48', 3, [7, 6]); GK.circ(c, pts[60][0], pts[60][1], 11, '#e11d48', '#7f1d1d'); }
      else GK.circ(c, X(0), Y(lv.H), 11, '#e11d48', '#7f1d1d');
      GK.txt(c, `H = ${fm(lv.H)} m · v₀ = ${fm(v[0])} m/s · α = ${fm(v[1])}°`, 24, 36, { s: 22, b: 1 }); } });

  /* ======== Chương III – Động lực học (k31…k40, bài '103.1' … '104.5') ======== */
  const D2R = Math.PI / 180;
  /* Khung tính một đại lượng: lv.u = [nhãn, min, max, bước, đơn vị], lv.sol = [đáp án], lv.tol = sai lệch cho phép */
  function calc(key, o) {
    o.sl = lv => [[lv.u[0], lv.u[1], lv.u[2], lv.u[3], lv.u[1], lv.u[4]]];
    o.judge = (lv, v) => { const d = v[0] - lv.sol[0], ok = Math.abs(d) <= lv.tol + 1e-9;
      return { ok, vi: ok ? `${lv.u[0]} = ${fm(v[0])} ${lv.u[4]} – chính xác!` : `${lv.u[0]} đang ${d > 0 ? 'lớn' : 'nhỏ'} quá.`, en: ok ? 'Correct.' : (d > 0 ? 'Too large.' : 'Too small.') }; };
    mk(key, o);
  }
  const head = (c, t) => GK.txt(c, t, 30, 44, { s: 25, b: 1 });
  const big = (c, lv, v, x = 480, y = 455) => GK.txt(c, `${lv.u[0]} = ${fm(v[0])} ${lv.u[4]}`, x, y, { a: 'center', s: 34, b: 1, c: '#e11d48' });
  const vec = (c, x, y, deg, len, col, lab) => { if (len <= 2) return; const co = Math.cos(deg * D2R), si = Math.sin(deg * D2R); GK.arrow(c, x, y, len * co, -len * si, col, '', 5);
    GK.txt(c, lab, x + (len + 14) * co, y - (len + 14) * si + 8 - (Math.abs(si) < .2 ? 20 : 0), { a: co > .3 ? 'left' : co < -.3 ? 'right' : 'center', s: 24, b: 1, c: col }); };

  const net = (lv, F, a) => { let x = F * Math.cos(a * D2R), y = F * Math.sin(a * D2R); lv.f.forEach(q => { x += q[0] * Math.cos(q[1] * D2R); y += q[0] * Math.sin(q[1] * D2R); }); return [x, y]; };
  mk('k31', { lesson: '103.1', icon: '🪢', title: 'Giữ vòng cân bằng', desc: 'Chọn lực thứ ba để vòng đứng yên.',
    en: ['Balance the ring', 'Add one force so that the ring stays at rest.'], dur: 1,
    tip: '<p>Vật cân bằng khi hợp lực bằng 0: lực cần thêm ngược hướng và cùng độ lớn với hợp lực của các lực còn lại. Góc đo từ trục Ox (sang phải), ngược chiều kim đồng hồ.</p>',
    levels: [
      { vi: 'F₁ = 6 N hướng phải, F₂ = 8 N hướng trái. Thêm lực nào?', en: 'Two forces on one line.', f: [[6, 0], [8, 180]], sol: [2, 0] },
      { vi: 'F₁ = 30 N (0°), F₂ = 40 N (90°).', en: 'Perpendicular forces.', f: [[30, 0], [40, 90]], sol: [50, 233] },
      { vi: 'F₁ = 10 N (0°), F₂ = 10 N (120°).', en: '120° apart.', f: [[10, 0], [10, 120]], sol: [10, 240] },
      { vi: 'F₁ = 20 N (30°), F₂ = 20 N (150°).', en: 'Symmetric forces.', f: [[20, 30], [20, 150]], sol: [20, 270] },
      { vi: 'Ba lực: 50 N (0°), 30 N (90°), 20 N (180°).', en: 'Three forces.', f: [[50, 0], [30, 90], [20, 180]], sol: [42.5, 225] }
    ],
    sl: () => [['F', 0, 60, .5, 0, 'N'], ['Góc', 0, 359, 1, 90, '°']],
    judge: (lv, v) => { const r = Math.hypot(...net(lv, v[0], v[1])), ok = r <= .8; return { ok, vi: ok ? 'Vòng đứng yên – cân bằng!' : `Còn hợp lực ${fm(r, 1)} N nên vòng bị kéo đi.`, en: ok ? 'Balanced.' : 'Not balanced yet.' }; },
    draw: (c, lv, v, p) => { const big_ = Math.max(lv.sol[0], ...lv.f.map(q => q[0])), k = 170 / big_, n = net(lv, v[0], v[1]), m = p === null ? 0 : p;
      const x = 480 + n[0] * k * m * .6, y = 250 - n[1] * k * m * .6;
      GK.circ(c, 480, 250, 6, '#94a3b8'); lv.f.forEach((q, i) => vec(c, x, y, q[1], q[0] * k, ['#2563eb', '#16a34a', '#7c3aed'][i], `F${'₁₂₃'[i]} = ${q[0]} N`));
      vec(c, x, y, v[1], Math.min(195, v[0] * k), '#e11d48', 'F'); GK.circ(c, x, y, 16, '#fde68a', '#b45309', 4);
      head(c, `F = ${fm(v[0])} N · góc ${fm(v[1])}°`); } });

  sorter('k32', { lesson: '103.2', icon: '🚌', title: 'Chuyến xe quán tính', desc: 'Nhận biết quán tính và định luật 1 Newton.',
    en: ['Inertia ride', 'Spot inertia and Newton’s first law.'],
    tip: '<p>Vật không chịu lực hoặc chịu các lực cân bằng thì giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều. Quán tính là xu hướng bảo toàn vận tốc.</p>',
    levels: [
      { vi: 'Trên xe buýt, hành khách bị <b>xô về phía nào</b>?', en: 'Which way do passengers lurch?', cats: ['Về trước', 'Về sau', 'Sang trái', 'Sang phải'],
        items: [['Xe đang đứng yên bỗng chuyển bánh tới trước', 1], ['Xe đang chạy thì phanh gấp', 0], ['Xe đang chạy rẽ sang phải', 2], ['Xe đang chạy rẽ sang trái', 3], ['Xe đang chạy bỗng tăng ga', 1], ['Xe đang lùi thì phanh gấp', 1]] },
      { vi: 'Hiện tượng nào <b>do quán tính</b>?', en: 'Caused by inertia?', cats: ['Do quán tính', 'Không do quán tính'],
        items: [['Giũ quần áo cho bụi văng ra', 0], ['Gõ cán búa xuống đất để đầu búa lắp chặt', 0], ['Quả táo rụng từ trên cây xuống', 1], ['Vận động viên chạy đà trước khi nhảy xa', 0], ['Nam châm hút đinh sắt', 1], ['Rút nhanh tờ giấy, cốc nước vẫn đứng yên', 0], ['Lò xo bị kéo dãn rồi co lại', 1]] },
      { vi: 'Phát biểu <b>đúng</b> hay <b>sai</b>?', en: 'True or false?', cats: ['Đúng', 'Sai'],
        items: [['Vật đang chuyển động thì chắc chắn có lực tác dụng theo hướng chuyển động', 1], ['Vật chịu các lực cân bằng có thể chuyển động thẳng đều', 0], ['Khối lượng càng lớn thì quán tính càng lớn', 0], ['Không còn lực tác dụng thì vật đang chạy dừng lại ngay', 1], ['Vật đứng yên vẫn có thể đang chịu nhiều lực', 0], ['Quán tính là một loại lực', 1]] }
    ] });

  const cartA = (lv, v) => lv.a !== undefined ? lv.a : v[0];
  calc('k33', { lesson: '103.3', icon: '🛒', title: 'Đẩy xe đúng gia tốc', desc: 'Vận dụng a = F/m để tìm lực, khối lượng, gia tốc.',
    en: ['Push the cart', 'Use a = F/m to find force, mass or acceleration.'], act: '🛒 Đẩy / Push', dur: 1.6,
    tip: '<p>Định luật 2 Newton: <b>F = m·a</b>, trong đó F là hợp lực tác dụng lên vật.</p>',
    levels: [
      { vi: 'Xe 2 kg cần gia tốc 3 m/s². Hợp lực F = ?', en: 'm = 2 kg, a = 3 m/s². F = ?', t: 'm = 2 kg · a = 3 m/s²', u: ['F', 0, 20, .5, 'N'], sol: [6], tol: 0 },
      { vi: 'Hợp lực 20 N tác dụng lên xe 5 kg. a = ?', en: 'F = 20 N, m = 5 kg. a = ?', t: 'F = 20 N · m = 5 kg', u: ['a', 0, 10, .5, 'm/s²'], sol: [4], tol: 0 },
      { vi: 'Lực 12 N gây gia tốc 1,5 m/s². Khối lượng m = ?', en: 'F = 12 N, a = 1.5 m/s². m = ?', t: 'F = 12 N · a = 1,5 m/s²', u: ['m', 1, 20, .5, 'kg'], sol: [8], tol: 0 },
      { vi: 'Ô tô 1 000 kg tăng tốc từ 0 đến 20 m/s trong 10 s. F = ?', en: '1000 kg car, 0 to 20 m/s in 10 s.', t: 'm = 1000 kg · 0 → 20 m/s trong 10 s', u: ['F', 0, 4000, 100, 'N'], sol: [2000], tol: 0 },
      { vi: 'Lực kéo 10 N, lực cản 4 N, m = 2 kg. a = ?', en: 'Pull 10 N, resistance 4 N, m = 2 kg.', t: 'F kéo = 10 N · F cản = 4 N · m = 2 kg', u: ['a', 0, 10, .5, 'm/s²'], sol: [3], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const ok = p !== null && Math.abs(v[0] - lv.sol[0]) < 1e-9, q = p === null ? 0 : p, x = 120 + (p === null ? 0 : (ok ? 560 : 560 * Math.min(1.25, Math.max(.15, v[0] / lv.sol[0])))) * q * q;
      GK.line(c, [[0, 360], [960, 360]], '#475569', 5); GK.line(c, [[745, 180], [745, 360]], '#16a34a', 4, [10, 8]); GK.txt(c, '🏁 đúng đích', 745, 165, { a: 'center', s: 20, b: 1, c: '#16a34a' });
      GK.rect(c, x - 60, 270, 130, 62, '#60a5fa', '#1e3a8a', 10); GK.circ(c, x - 32, 345, 15, '#111827'); GK.circ(c, x + 42, 345, 15, '#111827'); GK.arrow(c, x + 70, 300, 90, 0, '#e11d48', 'F', 6);
      head(c, lv.t); big(c, lv, v); } });

  sorter('k34', { lesson: '103.4', icon: '🤝', title: 'Lực và phản lực', desc: 'Phân biệt cặp lực – phản lực với hai lực cân bằng.',
    en: ['Action and reaction', 'Tell a third-law pair from balanced forces.'],
    tip: '<p>Cặp lực – phản lực: cùng độ lớn, ngược chiều, cùng loại, đặt vào <b>hai vật khác nhau</b>. Hai lực cân bằng: cùng đặt vào <b>một vật</b>.</p>',
    levels: [
      { vi: 'Hai lực này là <b>cặp lực – phản lực</b> hay <b>hai lực cân bằng</b>?', en: 'Third-law pair or balanced forces?', cats: ['Lực – phản lực', 'Hai lực cân bằng'],
        items: [['Trọng lực của sách và lực đỡ của bàn lên sách', 1], ['Búa đóng vào đinh và đinh tác dụng lại búa', 0], ['Trái Đất hút quả táo và quả táo hút Trái Đất', 0], ['Lực căng dây và trọng lực của đèn đang treo', 1], ['Chân đẩy lùi mặt đường và mặt đường đẩy chân tới', 0], ['Sách ép xuống bàn và bàn đỡ sách', 0], ['Lực kéo và lực ma sát khi thùng trượt đều', 1]] },
      { vi: 'Phản lực của lực đã cho là lực nào?', en: 'Who does the reaction force act on?', cats: ['Lên Trái Đất', 'Lên nước / không khí', 'Lên mặt đường / bàn'],
        items: [['Phản lực của trọng lực tác dụng lên em', 0], ['Người bơi nhận lực đẩy tới của nước', 1], ['Cánh quạt máy bay được không khí đẩy tới', 1], ['Bánh xe được mặt đường đẩy tới', 2], ['Phản lực của trọng lực lên Mặt Trăng', 0], ['Cốc nước được mặt bàn đỡ lên', 2]] },
      { vi: 'Phát biểu <b>đúng</b> hay <b>sai</b>?', en: 'True or false?', cats: ['Đúng', 'Sai'],
        items: [['Lực và phản lực xuất hiện và mất đi đồng thời', 0], ['Lực và phản lực triệt tiêu nhau vì ngược chiều', 1], ['Xe tải đâm xe con thì xe tải chịu lực nhỏ hơn', 1], ['Hai người trượt băng đẩy nhau, người nhẹ có gia tốc lớn hơn', 0], ['Lực và phản lực luôn cùng loại', 0], ['Ngựa kéo xe được vì lực ngựa kéo xe lớn hơn lực xe kéo ngựa', 1]] }
    ] });

  calc('k35', { lesson: '103.5', icon: '🏮', title: 'Treo đèn an toàn', desc: 'Tính trọng lượng và lực căng dây.',
    en: ['Hang the lamp', 'Find weight and tension.'], act: '🏮 Treo / Hang', dur: .8,
    tip: '<p>P = m·g. Vật treo đứng yên: tổng lực bằng 0. Hai dây đối xứng hợp với phương ngang góc θ: <b>2T·sinθ = P</b>.</p>',
    levels: [
      { vi: 'Vật 2 kg treo vào một sợi dây (g = 9,8). T = ?', en: '2 kg on one string. T = ?', m: 'm = 2 kg · g = 9,8 m/s²', th: 90, u: ['T', 0, 40, .2, 'N'], sol: [19.6], tol: .001 },
      { vi: 'Trên Mặt Trăng g = 1,6 m/s². Vật 10 kg có P = ?', en: 'Moon: g = 1.6, m = 10 kg. W = ?', m: 'm = 10 kg · g = 1,6 m/s²', th: 90, u: ['P', 0, 100, 1, 'N'], sol: [16], tol: 0 },
      { vi: 'Đèn P = 20 N treo bằng hai dây hợp với phương ngang 30°. T mỗi dây = ?', en: 'Two strings at 30°.', m: 'P = 20 N · θ = 30°', th: 30, u: ['T', 0, 40, .5, 'N'], sol: [20], tol: 0 },
      { vi: 'Đèn P = 40 N, hai dây hợp phương ngang 60°. T = ?', en: 'Two strings at 60°.', m: 'P = 40 N · θ = 60°', th: 60, u: ['T', 0, 40, .1, 'N'], sol: [23.1], tol: .11 },
      { vi: 'Đèn P = 30 N, hai dây gần căng ngang, θ = 10°. T = ?', en: 'Nearly horizontal strings.', m: 'P = 30 N · θ = 10°', th: 10, u: ['T', 0, 100, .5, 'N'], sol: [86.5], tol: .5 }
    ],
    draw: (c, lv, v) => { GK.rect(c, 120, 70, 720, 22, '#92400e'); const bx = 480, by = 260;
      if (lv.th === 90) GK.line(c, [[bx, 92], [bx, by]], '#334155', 5); else { const dx = Math.min(330, (by - 92) / Math.tan(lv.th * D2R)); GK.line(c, [[bx - dx, lv.th === 10 ? 200 : 92], [bx, by], [bx + dx, lv.th === 10 ? 200 : 92]], '#334155', 5);
        if (lv.th === 10) { GK.line(c, [[bx - dx, 92], [bx - dx, 200]], '#92400e', 14); GK.line(c, [[bx + dx, 92], [bx + dx, 200]], '#92400e', 14); } }
      GK.circ(c, bx, by + 45, 46, '#f87171', '#7f1d1d', 4); GK.txt(c, '🏮', bx, by + 62, { a: 'center', s: 48 }); GK.arrow(c, bx, by + 91, 0, 50, '#7c3aed', 'P', 6);
      head(c, lv.m); big(c, lv, v, 190, 420); } });

  calc('k36', { lesson: '103.6', icon: '📦', title: 'Thợ đẩy thùng', desc: 'Tính lực đẩy và hệ số ma sát.',
    en: ['Crate mover', 'Find the push and the friction coefficient.'], act: '💪 Đẩy / Push', dur: 1.5,
    tip: '<p>Trên sàn ngang, lực đẩy ngang: N = m·g, ma sát trượt <b>F_ms = μ·N</b>. Ma sát nghỉ cực đại xấp xỉ μₙ·N. Lấy g = 9,8 m/s².</p>',
    levels: [
      { vi: 'm = 10 kg, μ = 0,3. Đẩy lực bao nhiêu để thùng <b>trượt đều</b>?', en: 'Uniform motion: F = ?', t: 'm = 10 kg · μ = 0,3', u: ['F', 0, 60, .2, 'N'], sol: [29.4], tol: .001 },
      { vi: 'm = 20 kg, μ = 0,25. Lực đẩy để trượt đều?', en: 'm = 20 kg, μ = 0.25.', t: 'm = 20 kg · μ = 0,25', u: ['F', 0, 80, 1, 'N'], sol: [49], tol: 0 },
      { vi: 'm = 5 kg trượt đều khi đẩy 15 N. μ = ?', en: '5 kg moves uniformly with 15 N. μ = ?', t: 'm = 5 kg · F = 15 N · trượt đều', u: ['μ', 0, 1, .01, ''], sol: [.31], tol: .001 },
      { vi: 'm = 10 kg, μ = 0,2. Muốn a = 1 m/s² thì F = ?', en: 'a = 1 m/s²: F = ?', t: 'm = 10 kg · μ = 0,2 · a = 1 m/s²', u: ['F', 0, 60, .2, 'N'], sol: [29.6], tol: .001 },
      { vi: 'm = 5 kg, μₙ = 0,4. Đẩy tối đa bao nhiêu mà thùng <b>chưa trượt</b>?', en: 'Largest push before sliding.', t: 'm = 5 kg · μₙ = 0,4', u: ['F', 0, 40, .2, 'N'], sol: [19.6], tol: .001 }
    ],
    draw: (c, lv, v, p) => { const ok = p !== null && Math.abs(v[0] - lv.sol[0]) <= lv.tol + 1e-9, x = 330 + (ok ? 260 * p : 0);
      GK.line(c, [[0, 350], [960, 350]], '#475569', 5); for (let i = 0; i < 32; i++) GK.line(c, [[i * 30 + 20, 350], [i * 30 + 2, 366]], '#94a3b8', 2);
      GK.rect(c, x, 230, 150, 120, '#fcd34d', '#92400e', 8, 4); GK.txt(c, '📦', x + 75, 310, { a: 'center', s: 62 }); GK.txt(c, '🧍', x - 110, 335, { a: 'center', s: 90 });
      GK.arrow(c, x - 80, 280, 75, 0, '#e11d48', 'F', 7); GK.arrow(c, x + 120, 392, -100, 0, '#2563eb', '', 6); GK.txt(c, 'lực ma sát', x + 135, 400, { s: 22, b: 1, c: '#2563eb' });
      head(c, lv.t); big(c, lv, v); } });

  const vg = (m, k) => Math.sqrt(m * g / k);
  calc('k37', { lesson: '103.7', icon: '🪂', title: 'Nhảy dù an toàn', desc: 'Lực cản, lực nâng và vận tốc giới hạn.',
    en: ['Safe skydive', 'Drag, lift and terminal speed.'], act: '🪂 Kiểm tra / Jump', dur: 1.5,
    tip: '<p>Vật đạt <b>vận tốc giới hạn</b> khi lực cản bằng trọng lực: F_cản = m·g. Trong game này F_cản = k·v². Máy bay bay ngang đều: lực nâng = trọng lực, lực đẩy = lực cản.</p>',
    levels: [
      { vi: 'Người 80 kg chưa mở dù, F_cản = 0,25·v². Vận tốc giới hạn v = ?', en: 'Terminal speed before opening.', t: 'm = 80 kg · F cản = 0,25·v²', u: ['v', 0, 70, .5, 'm/s'], sol: [56], tol: 0 },
      { vi: 'Đã mở dù: F_cản = 20·v². Vận tốc giới hạn mới?', en: 'Canopy open.', t: 'm = 80 kg · F cản = 20·v²', u: ['v', 0, 20, .1, 'm/s'], sol: [6.3], tol: .001 },
      { vi: 'Muốn tiếp đất với v = 5 m/s thì dù phải có hệ số k = ?', en: 'Find k for 5 m/s.', t: 'm = 80 kg · v = 5 m/s', u: ['k', 1, 50, .2, ''], sol: [31.4], tol: .41 },
      { vi: 'Máy bay 1 000 kg bay ngang đều. Lực nâng bằng bao nhiêu kN?', en: 'Lift on a 1000 kg plane in level flight.', t: 'Máy bay m = 1000 kg · bay ngang đều', u: ['Lực nâng', 0, 20, .2, 'kN'], sol: [9.8], tol: .001 },
      { vi: 'Ô tô chạy đều, lực kéo của động cơ 2 000 N. Tổng lực cản = ?', en: 'Constant speed: total resistance?', t: 'Ô tô chạy thẳng đều · F kéo = 2000 N', u: ['F cản', 0, 4000, 100, 'N'], sol: [2000], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const y = 180 + (p === null ? 0 : 60 * p); GK.rect(c, 0, 390, 960, 40, '#86efac');
      const icon = /Máy bay/.test(lv.t) ? '✈️' : /Ô tô/.test(lv.t) ? '🚗' : /k = |v = 5|20·v/.test(lv.t + lv.vi) ? '🪂' : '🤸';
      GK.txt(c, icon, 480, y + 40, { a: 'center', s: 110 });
      if (/Ô tô/.test(lv.t)) { GK.arrow(c, 560, y + 10, 130, 0, '#e11d48', 'F kéo', 6); GK.arrow(c, 400, y + 10, -130, 0, '#2563eb', 'F cản', 6); }
      else { GK.arrow(c, 480, y - 75, 0, -70, '#2563eb', /Máy bay/.test(lv.t) ? 'F nâng' : 'F cản', 6); GK.arrow(c, 480, y + 62, 0, 70, '#7c3aed', 'P', 6); }
      head(c, lv.t); big(c, lv, v); } });

  calc('k38', { lesson: '103.8', icon: '⛷️', title: 'Chinh phục mặt dốc', desc: 'Giải bài toán động lực học trên sàn và dốc.',
    en: ['Slope master', 'Solve dynamics problems on floors and slopes.'], act: '⛷️ Thử / Try', dur: 1.6,
    tip: '<p>Vẽ lực, chọn trục, áp dụng F = ma. Trên dốc: <b>a = g(sinα − μcosα)</b>. Sàn ngang: F = m(a + μg). g = 9,8 m/s².</p>',
    levels: [
      { vi: 'Dốc nhẵn góc 30°. Gia tốc trượt a = ?', en: 'Frictionless 30° slope.', t: 'α = 30° · μ = 0', al: 30, u: ['a', 0, 10, .1, 'm/s²'], sol: [4.9], tol: .001 },
      { vi: 'Dốc 30°, μ = 0,2. a = ?', en: '30° slope, μ = 0.2.', t: 'α = 30° · μ = 0,2', al: 30, u: ['a', 0, 10, .1, 'm/s²'], sol: [3.2], tol: .001 },
      { vi: 'μ = 0,2. Góc nghiêng nhỏ nhất để vật trượt đều α = ?', en: 'Angle for uniform sliding.', t: 'μ = 0,2 · trượt đều', al: 11, u: ['α', 0, 45, .1, '°'], sol: [11.3], tol: .11 },
      { vi: 'Sàn ngang: m = 50 kg, μ = 0,25, a = 1,15 m/s². Lực đẩy F = ?', en: 'Level floor: F = ?', t: 'm = 50 kg · μ = 0,25 · a = 1,15 m/s²', al: 0, u: ['F', 0, 300, 1, 'N'], sol: [180], tol: 1 },
      { vi: 'Vật 5 kg và 10 kg nối dây; kéo vật 10 kg bằng 45 N, μ = 0,2. Lực căng T = ?', en: 'Two blocks: tension?', t: 'm₁ = 5 kg · m₂ = 10 kg · F = 45 N · μ = 0,2', al: 0, two: 1, u: ['T', 0, 45, .5, 'N'], sol: [15], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const ok = p !== null && Math.abs(v[0] - lv.sol[0]) <= lv.tol + 1e-9, q = ok ? p : 0;
      if (lv.al) { const a = lv.al * D2R, L = 620, x0 = 150, y0 = 390 - L * Math.sin(a) * .9, x1 = x0 + L * Math.cos(a), y1 = 390 + 0;
        GK.line(c, [[x0, y0], [x1, y1], [x0, y1], [x0, y0]], '#475569', 4); const t = .12 + .6 * q, bx = x0 + (x1 - x0) * t, by = y0 + (y1 - y0) * t;
        c.save(); c.translate(bx, by); c.rotate(Math.atan2(y1 - y0, x1 - x0)); GK.rect(c, -40, -52, 80, 50, '#fcd34d', '#92400e', 6, 4); c.restore(); GK.txt(c, 'α', x1 - 90, y1 - 10, { s: 24, b: 1 }); }
      else { GK.line(c, [[0, 350], [960, 350]], '#475569', 5); const x = 250 + 180 * q;
        if (lv.two) { GK.rect(c, x, 285, 90, 65, '#93c5fd', '#1e3a8a', 6); GK.txt(c, 'm₁', x + 45, 325, { a: 'center', s: 24, b: 1 }); GK.line(c, [[x + 90, 318], [x + 200, 318]], '#334155', 4); GK.rect(c, x + 200, 255, 130, 95, '#fcd34d', '#92400e', 6); GK.txt(c, 'm₂', x + 265, 310, { a: 'center', s: 26, b: 1 }); GK.arrow(c, x + 330, 300, 100, 0, '#e11d48', 'F', 7); }
        else { GK.rect(c, x, 250, 140, 100, '#fcd34d', '#92400e', 8, 4); GK.arrow(c, x - 110, 300, 100, 0, '#e11d48', 'F', 7); } }
      head(c, lv.t); big(c, lv, v); } });

  const tilt = (lv, v) => { const X = v[0]; let L = 0, R = 0; lv.L.forEach(q => L += (q[0] === null ? X : q[0]) * (q[1] === null ? X : q[1])); lv.R.forEach(q => R += (q[0] === null ? X : q[0]) * (q[1] === null ? X : q[1])); return R - L; };
  calc('k39', { lesson: '103.9', icon: '⚖️', title: 'Bập bênh cân bằng', desc: 'Áp dụng quy tắc moment.',
    en: ['Balance the seesaw', 'Use the principle of moments.'], act: '⚖️ Thả tay / Release', dur: 1,
    tip: '<p>Moment M = F·d. Cân bằng khi tổng moment bên trái bằng tổng moment bên phải.</p>',
    levels: [
      { vi: 'Bên phải: 300 N cách trục 1 m. Người 200 N bên trái ngồi cách trục d = ?', en: '300 N at 1 m; where for 200 N?', L: [[200, null]], R: [[300, 1]], u: ['d', 0, 3, .1, 'm'], sol: [1.5], tol: .001 },
      { vi: 'Bên trái: 400 N cách 1,5 m. Người 500 N bên phải ngồi cách d = ?', en: '400 N at 1.5 m; 500 N where?', L: [[400, 1.5]], R: [[500, null]], u: ['d', 0, 3, .1, 'm'], sol: [1.2], tol: .001 },
      { vi: 'Trái: 300 N cách 2 m. Phải: 200 N cách 1 m và 400 N cách d = ?', en: 'Two loads on the right.', L: [[300, 2]], R: [[200, 1], [400, null]], u: ['d', 0, 3, .1, 'm'], sol: [1], tol: .001 },
      { vi: 'Người bên phải nặng 500 N cách 0,8 m. Người bên trái cách 2 m có trọng lượng P = ?', en: 'Find the unknown weight.', L: [[null, 2]], R: [[500, .8]], u: ['P', 0, 600, 10, 'N'], sol: [200], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const m = tilt(lv, v), q = p === null ? 0 : p, a = Math.max(-.16, Math.min(.16, m / 900)) * q, cx = 480, cy = 300;
      GK.line(c, [[cx, cy], [cx - 45, cy + 90], [cx + 45, cy + 90], [cx, cy]], '#78350f', 6); c.save(); c.translate(cx, cy); c.rotate(a);
      GK.rect(c, -420, -14, 840, 16, '#2dd4bf', '#0f766e', 6);
      [[lv.L, -1], [lv.R, 1]].forEach(([arr, s]) => arr.forEach(w => { const P = w[0] === null ? v[0] : w[0], d = w[1] === null ? v[0] : w[1], x = s * d * 130;
        GK.rect(c, x - 36, -76, 72, 60, w[0] === null || w[1] === null ? '#fb923c' : '#818cf8', '#312e81', 8); GK.txt(c, `${fm(P)} N`, x, -40, { a: 'center', s: 20, b: 1 }); GK.txt(c, `${fm(d)} m`, x, 26, { a: 'center', s: 18, b: 1 }); }));
      c.restore(); head(c, 'M = F·d  ·  trái = phải'); big(c, lv, v); } });

  calc('k40', { lesson: '104.5', icon: '🔬', title: 'Phòng thực hành lực', desc: 'Tổng hợp lực đồng quy và lực song song.',
    en: ['Force lab', 'Combine concurrent and parallel forces.'], act: '🔬 Đối chiếu / Check', dur: .8,
    tip: '<p>Đồng quy: <b>F = √(F₁² + F₂² + 2F₁F₂cosα)</b>. Song song cùng chiều: F = F₁ + F₂ và F₁·OA = F₂·OB.</p>',
    levels: [
      { vi: 'F₁ = 3 N, F₂ = 4 N vuông góc. Hợp lực F = ?', en: 'Perpendicular: F = ?', f1: 3, f2: 4, al: 90, u: ['F', 0, 8, .1, 'N'], sol: [5], tol: .001 },
      { vi: 'F₁ = F₂ = 3 N, α = 60°. F = ?', en: '3 N and 3 N at 60°.', f1: 3, f2: 3, al: 60, u: ['F', 0, 8, .1, 'N'], sol: [5.2], tol: .001 },
      { vi: 'F₁ = 2 N, F₂ = 2,5 N, α = 70°. F = ?', en: 'At 70°.', f1: 2, f2: 2.5, al: 70, u: ['F', 0, 8, .1, 'N'], sol: [3.7], tol: .001 },
      { vi: 'Song song: 1 N tại A, 3 N tại B, AB = 40 cm. OA = ?', en: 'Parallel forces: OA = ?', f1: 1, f2: 3, AB: 40, u: ['OA', 0, 40, 1, 'cm'], sol: [30], tol: 0 },
      { vi: 'Song song: 0,5 N tại A, 1 N tại B, AB = 30 cm. OA = ?', en: 'OA = ?', f1: .5, f2: 1, AB: 30, u: ['OA', 0, 30, 1, 'cm'], sol: [20], tol: 0 }
    ],
    draw: (c, lv, v) => { if (lv.AB) { const A = 180, B = 780, x = A + (B - A) * v[0] / lv.AB, k = 130 / Math.max(lv.f1 + lv.f2, 1);
          GK.rect(c, 140, 160, 680, 18, '#eab308', '#854d0e', 4); GK.arrow(c, A, 178, 0, lv.f1 * k + 20, '#e11d48', `${fm(lv.f1)} N`, 6); GK.arrow(c, B, 178, 0, lv.f2 * k + 20, '#2563eb', `${fm(lv.f2)} N`, 6);
          GK.arrow(c, x, 178, 0, 170, '#7c3aed', 'F', 7); GK.txt(c, 'A', A, 145, { a: 'center', s: 26, b: 1 }); GK.txt(c, 'B', B, 145, { a: 'center', s: 26, b: 1 }); GK.txt(c, 'O', x, 145, { a: 'center', s: 26, b: 1 });
          head(c, `AB = ${lv.AB} cm · hai lực song song cùng chiều`); }
        else { const k = 55, cx = 330, cy = 360, a = lv.al * D2R, x2 = lv.f2 * Math.cos(a), y2 = lv.f2 * Math.sin(a), sx = lv.f1 + x2;
          vec(c, cx, cy, 0, lv.f1 * k, '#e11d48', 'F₁'); vec(c, cx, cy, lv.al, lv.f2 * k, '#2563eb', 'F₂');
          GK.line(c, [[cx + lv.f1 * k, cy], [cx + sx * k, cy - y2 * k], [cx + x2 * k, cy - y2 * k]], '#94a3b8', 2, [8, 6]);
          vec(c, cx, cy, Math.atan2(y2, sx) / D2R, v[0] * k, '#7c3aed', 'F'); GK.circ(c, cx + sx * k, cy - y2 * k, 8, '#16a34a'); head(c, `F₁ = ${fm(lv.f1)} N · F₂ = ${fm(lv.f2)} N · α = ${lv.al}°`); }
        big(c, lv, v); } });

  /* ---- Chương IV ---- */
  calc('k41', { lesson: '104.1', icon: '📦', title: 'Thợ kéo hàng', desc: 'Tính công A = F·s·cos α.',
    en: ['Cargo puller', 'Work done by a force: A = F s cos α.'], act: '📦 Kéo / Pull', dur: 1.4,
    tip: '<p><b>A = F·s·cos α</b>. Lực vuông góc chuyển động không sinh công; lực ngược chiều sinh công âm.</p>',
    levels: [
      { vi: 'Lực 40 N cùng hướng chuyển động, đi 5 m. Công A = ?', en: '40 N along 5 m.', F: 40, s: 5, al: 0, u: ['A', 0, 500, 10, 'J'], sol: [200], tol: 0 },
      { vi: 'Lực 100 N hợp góc 60°, đi 10 m. A = ?', en: '100 N at 60°, 10 m.', F: 100, s: 10, al: 60, u: ['A', 0, 1000, 10, 'J'], sol: [500], tol: 0 },
      { vi: 'Nâng đều thùng 20 kg lên cao 1,5 m (g = 10). Công tối thiểu A = ?', en: 'Lift 20 kg by 1.5 m.', F: 200, s: 1.5, al: 90, up: 1, u: ['A', 0, 600, 10, 'J'], sol: [300], tol: 0 },
      { vi: 'Lực 50 N cùng hướng, thực hiện công 600 J. Quãng đường s = ?', en: '600 J with 50 N: find s.', F: 50, s: null, al: 0, u: ['s', 0, 30, 1, 'm'], sol: [12], tol: 0 },
      { vi: 'Lực ma sát 50 N, vật trượt 40 m. Công của ma sát A = ?', en: 'Friction 50 N over 40 m.', F: 50, s: 40, al: 180, u: ['A', -3000, 3000, 100, 'J'], sol: [-2000], tol: 0 },
      { vi: 'Lực 80 N kéo vật đi 5 m, công 200 J. Góc α = ?', en: '80 N, 5 m, 200 J: find the angle.', F: 80, s: 5, al: null, u: ['α', 0, 180, 5, '°'], sol: [60], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, al = lv.al === null ? v[0] : lv.al, x = 250 + 320 * q;
      GK.line(c, [[0, 350], [960, 350]], '#475569', 5); GK.rect(c, x - 70, 270 - (lv.up ? 130 * q : 0), 140, 80, '#fbbf24', '#92400e', 10);
      const y = 310 - (lv.up ? 130 * q : 0); vec(c, x, y, al, 170, '#e11d48', 'F'); GK.arrow(c, 250, 385, 300, 0, '#2563eb', '', 5); GK.txt(c, lv.up ? 'độ dịch chuyển thẳng đứng' : 's', 570, 393, { s: 22, b: 1, c: '#2563eb' });
      if (lv.up) GK.arrow(c, 120, 350, 0, -130, '#2563eb', 's', 5);
      head(c, `F = ${fm(lv.F)} N` + (lv.s === null ? '' : ` · s = ${fm(lv.s)} m`) + (lv.al === null ? ' · A = 200 J' : lv.up ? '' : ` · α = ${lv.al}°`)); big(c, lv, v); } });

  calc('k42', { lesson: '104.2', icon: '🛗', title: 'Thang máy công suất', desc: 'Vận dụng P = A/t và P = F·v.',
    en: ['Power lift', 'Use P = A/t and P = Fv.'], act: '🛗 Chạy / Run', dur: 1.6,
    tip: '<p><b>P = A/t</b>; khi lực cùng hướng chuyển động: <b>P = F·v</b>. 1 kW = 1000 W.</p>',
    levels: [
      { vi: 'Công 600 J trong 3 s. Công suất P = ?', en: '600 J in 3 s.', t: 'A = 600 J · t = 3 s', u: ['P', 0, 500, 10, 'W'], sol: [200], tol: 0 },
      { vi: 'Nâng đều vật 50 kg lên 2 m trong 5 s (g = 10). P = ?', en: '50 kg, 2 m, 5 s.', t: 'm = 50 kg · h = 2 m · t = 5 s', u: ['P', 0, 500, 10, 'W'], sol: [200], tol: 0 },
      { vi: 'Ô tô chạy đều 20 m/s, lực kéo 2000 N. P = ? (kW)', en: '2000 N at 20 m/s.', t: 'F = 2000 N · v = 20 m/s', u: ['P', 0, 100, 1, 'kW'], sol: [40], tol: 0 },
      { vi: 'Thang máy trọng lượng 20 000 N lên đều 18 m trong 10 s. P = ? (kW)', en: '20 000 N, 18 m, 10 s.', t: 'P thang = 20 000 N · h = 18 m · t = 10 s', u: ['P', 0, 60, 1, 'kW'], sol: [36], tol: 0 },
      { vi: 'Động cơ 6 kW, xe chạy đều 15 m/s. Lực kéo F = ?', en: '6 kW at 15 m/s.', t: 'P = 6 kW · v = 15 m/s', u: ['F', 0, 1000, 10, 'N'], sol: [400], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, r = p === null ? 0 : Math.min(1.2, Math.max(.15, v[0] / lv.sol[0])), y = 320 - 200 * Math.min(1, q * r);
      GK.line(c, [[380, 70], [380, 410]], '#94a3b8', 6); GK.line(c, [[580, 70], [580, 410]], '#94a3b8', 6); GK.line(c, [[480, 70], [480, y]], '#334155', 3);
      GK.rect(c, 400, y, 160, 90, '#bfdbfe', '#1e3a8a', 8); GK.txt(c, '🧍🧍', 480, y + 60, { a: 'center', s: 36 }); GK.rect(c, 430, 50, 100, 34, '#fdba74', '#9a3412', 6);
      GK.line(c, [[590, 120], [720, 120]], '#16a34a', 4, [10, 8]); GK.txt(c, '🏁', 730, 130, { s: 30 }); head(c, lv.t); big(c, lv, v); } });

  calc('k43', { lesson: '104.3', icon: '🔨', title: 'Búa đóng cọc', desc: 'Tính động năng và thế năng.',
    en: ['Pile driver', 'Kinetic and gravitational potential energy.'], act: '🔨 Thả búa / Drop', dur: 1.2,
    tip: '<p><b>W_đ = m·v²/2</b>; <b>W_t = m·g·h</b> (mốc đã chọn). Lấy g = 10 m/s².</p>',
    levels: [
      { vi: 'Vật 2 kg chuyển động 3 m/s. Động năng W_đ = ?', en: '2 kg at 3 m/s.', t: 'm = 2 kg · v = 3 m/s', u: ['Wđ', 0, 30, 1, 'J'], sol: [9], tol: 0 },
      { vi: 'Búa 500 kg cao 10 m so với đầu cọc (g = 10). W_t = ? (kJ)', en: '500 kg, 10 m.', t: 'm = 500 kg · h = 10 m', u: ['Wt', 0, 100, 1, 'kJ'], sol: [50], tol: 0 },
      { vi: 'Ô tô 1000 kg chạy 20 m/s. W_đ = ? (kJ)', en: '1000 kg at 20 m/s.', t: 'm = 1000 kg · v = 20 m/s', u: ['Wđ', 0, 500, 10, 'kJ'], sol: [200], tol: 0 },
      { vi: 'Vật 2 kg có thế năng 100 J (g = 10). Độ cao h = ?', en: 'PE = 100 J: find h.', t: 'm = 2 kg · Wt = 100 J', u: ['h', 0, 20, .5, 'm'], sol: [5], tol: 0 },
      { vi: 'Vật 4 kg có động năng 50 J. Tốc độ v = ?', en: 'KE = 50 J: find v.', t: 'm = 4 kg · Wđ = 50 J', u: ['v', 0, 20, .5, 'm/s'], sol: [5], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, ok = Math.abs(v[0] - lv.sol[0]) < 1e-9, y = 90 + 150 * q * q, sink = p === 1 ? (ok ? 45 : 10) : 0;
      GK.line(c, [[0, 370], [960, 370]], '#475569', 5); GK.line(c, [[400, 70], [400, 370]], '#64748b', 6); GK.line(c, [[560, 70], [560, 370]], '#64748b', 6);
      GK.rect(c, 455, 300 + sink, 50, 100, '#a16207', '#451a03', 4); GK.rect(c, 415, Math.min(y, 240 + sink), 130, 60, '#475569', '#0f172a', 8);
      GK.txt(c, p === 1 ? (ok ? '💥 cọc lún sâu' : 'cọc gần như không lún') : '', 600, 340, { s: 26, b: 1 }); head(c, lv.t); big(c, lv, v); } });

  calc('k44', { lesson: '104.4', icon: '🎢', title: 'Tàu lượn bảo toàn', desc: 'Dùng định luật bảo toàn cơ năng.',
    en: ['Roller coaster', 'Use conservation of mechanical energy.'], act: '🎢 Thả tàu / Release', dur: 1.8,
    tip: '<p>Không ma sát: <b>m·v²/2 + m·g·h = hằng số</b>. Khối lượng được giản ước. Lấy g = 10 m/s².</p>',
    levels: [
      { vi: 'Thả từ độ cao 20 m. Tốc độ ở chân dốc v = ?', en: 'From 20 m.', t: 'h = 20 m → v ở chân dốc?', h: 20, u: ['v', 0, 40, 1, 'm/s'], sol: [20], tol: 0 },
      { vi: 'Ở chân dốc có v = 10 m/s. Leo lên cao nhất h = ?', en: 'At 10 m/s, how high?', t: 'v = 10 m/s → h lớn nhất?', h: 5, u: ['h', 0, 20, .5, 'm'], sol: [5], tol: 0 },
      { vi: 'Thả từ 45 m. Tốc độ ở chân dốc v = ?', en: 'From 45 m.', t: 'h = 45 m → v ở chân dốc?', h: 45, u: ['v', 0, 40, 1, 'm/s'], sol: [30], tol: 0 },
      { vi: 'Thả từ 20 m. Tốc độ khi ở độ cao 15 m: v = ?', en: 'From 20 m, speed at 15 m.', t: 'từ 20 m, đang ở 15 m → v?', h: 20, u: ['v', 0, 40, 1, 'm/s'], sol: [10], tol: 0 },
      { vi: 'Con lắc lên cao 0,8 m so với điểm thấp nhất. Tốc độ lớn nhất v = ?', en: 'A pendulum rising 0.8 m.', t: 'con lắc lên cao 0,8 m → v lớn nhất?', h: .8, u: ['v', 0, 10, .5, 'm/s'], sol: [4], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, path = [];
      const yy = x => 370 - 250 * Math.pow((x - 480) / 380, 2);
      for (let x = 100; x <= 860; x += 20) path.push([x, yy(x)]); GK.line(c, path, '#b45309', 7);
      const x = 120 + 720 * (.5 - .5 * Math.cos(Math.PI * q)); GK.circ(c, x, yy(x) - 18, 18, '#ef4444', '#7f1d1d', 4);
      head(c, lv.sol[0] === v[0] && p === 1 ? 'Cơ năng được bảo toàn!' : lv.t); big(c, lv, v); } });

  calc('k45', { lesson: '104.5', icon: '💡', title: 'Kĩ sư tiết kiệm', desc: 'Tính hiệu suất và năng lượng có ích.',
    en: ['Energy saver', 'Efficiency and useful energy.'], act: '💡 Đóng điện / Switch on', dur: 1,
    tip: '<p><b>H = W_ci / W_tp · 100%</b>. Phần còn lại là năng lượng hao phí.</p>',
    levels: [
      { vi: 'Máy nhận 500 J, sinh công có ích 400 J. H = ?', en: '400 J of 500 J.', t: 'W_tp = 500 J · W_ci = 400 J', pc: 80, u: ['H', 0, 100, 1, '%'], sol: [80], tol: 0 },
      { vi: 'Động cơ 5 kW, hiệu suất 90%. Công suất có ích = ?', en: '90% of 5 kW.', t: 'P_tp = 5 kW · H = 90%', pc: 90, u: ['Pci', 0, 5, .1, 'kW'], sol: [4.5], tol: .001 },
      { vi: 'H = 60%, cần công có ích 300 J. Năng lượng toàn phần = ?', en: 'H = 60%, 300 J useful.', t: 'H = 60% · W_ci = 300 J', pc: 60, u: ['Wtp', 0, 1000, 10, 'J'], sol: [500], tol: 0 },
      { vi: 'Nâng 100 kg lên 10 m tốn 12,5 kJ (g = 10). H = ?', en: 'Lift 100 kg 10 m using 12.5 kJ.', t: 'm = 100 kg · h = 10 m · W_tp = 12,5 kJ', pc: 80, u: ['H', 0, 100, 1, '%'], sol: [80], tol: 0 },
      { vi: 'Đốt 2 kg xăng (46 MJ/kg), H = 25%. Công có ích = ?', en: '2 kg petrol, 25%.', t: '2 kg xăng · 46 MJ/kg · H = 25%', pc: 25, u: ['A', 0, 92, 1, 'MJ'], sol: [23], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const ok = Math.abs(v[0] - lv.sol[0]) < 1e-3, q = p === null ? 0 : p;
      GK.rect(c, 90, 170, 260, 170, '#fde68a', '#b45309', 8); GK.txt(c, '⚡ vào 100%', 220, 265, { a: 'center', s: 30, b: 1 });
      GK.rect(c, 380, 225, 150, 70, '#cbd5e1', '#334155', 12); GK.txt(c, '⚙️', 455, 275, { a: 'center', s: 42 });
      if (p === 1 && ok) { const h = 170 * lv.pc / 100; GK.rect(c, 570, 300 - h, 250, h, '#86efac', '#166534', 6); GK.txt(c, `có ích ${lv.pc}%`, 695, 330, { a: 'center', s: 26, b: 1, c: '#166534' });
        GK.txt(c, `hao phí ${100 - lv.pc}% 🔥`, 695, 90, { a: 'center', s: 26, b: 1, c: '#ea580c' }); }
      else GK.txt(c, p === 1 ? '❓' : '', 690, 275, { a: 'center', s: 60 });
      head(c, lv.t); big(c, lv, v); } });

  calc('k51', { lesson: '105.1', icon: '🧤', title: 'Thủ môn xung lượng', desc: 'Tính động lượng, xung lượng và lực.',
    en: ['Impulse keeper', 'Momentum, impulse and force.'], act: '⚽ Sút / Kick', dur: 1.2,
    tip: '<p><b>p = m·v</b>; <b>F·Δt = Δp</b>. Thời gian chạm càng dài, lực càng nhỏ.</p>',
    levels: [
      { vi: 'Bóng 0,4 kg bay 20 m/s. Động lượng p = ?', en: '0.4 kg at 20 m/s.', t: 'm = 0,4 kg · v = 20 m/s', u: ['p', 0, 20, 1, 'kg·m/s'], sol: [8], tol: 0 },
      { vi: 'Lực 100 N đá bóng trong 0,05 s. Xung lượng = ?', en: '100 N for 0.05 s.', t: 'F = 100 N · Δt = 0,05 s', u: ['F·Δt', 0, 20, 1, 'N·s'], sol: [5], tol: 0 },
      { vi: 'Thủ môn bắt dính bóng có p = 8 kg·m/s trong 0,1 s. Lực F = ?', en: 'Stop p = 8 in 0.1 s.', t: 'p = 8 kg·m/s · Δt = 0,1 s', u: ['F', 0, 200, 5, 'N'], sol: [80], tol: 0 },
      { vi: 'Bóng 0,2 kg đập tường 10 m/s, bật lại 8 m/s. |Δp| = ?', en: 'Rebound: |Δp|.', t: 'm = 0,2 kg · v: 10 → −8 m/s', u: ['|Δp|', 0, 6, .2, 'kg·m/s'], sol: [3.6], tol: 0 },
      { vi: 'Người 60 kg dừng từ 15 m/s. Lực lên người chỉ được 3000 N thì Δt = ?', en: 'Find the contact time.', t: 'm = 60 kg · v = 15 m/s · F = 3000 N', u: ['Δt', 0, 1, .05, 's'], sol: [.3], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, x = 150 + 560 * q;
      GK.line(c, [[0, 370], [960, 370]], '#475569', 5); GK.txt(c, '🥅', 780, 340, { s: 120 }); GK.txt(c, '🧤', 750, 300, { s: 60 });
      GK.txt(c, '⚽', Math.min(x, 700), 360 - 120 * Math.sin(Math.PI * q * .8), { s: 52 }); head(c, lv.t); big(c, lv, v); } });

  calc('k52', { lesson: '105.2', icon: '💥', title: 'Phá đề va chạm', desc: 'Bảo toàn động lượng.',
    en: ['Collision solver', 'Conservation of momentum.'], act: '💥 Va chạm / Collide', dur: 1.6,
    tip: '<p>Hệ kín: tổng động lượng không đổi. Va chạm mềm: <b>V = m₁v₁/(m₁+m₂)</b> (vật 2 đứng yên).</p>',
    levels: [
      { vi: 'Xe 1 kg chạy 3 m/s va mềm vào xe 2 kg đứng yên. V = ?', en: 'Sticking collision.', t: 'm₁ = 1 kg · v₁ = 3 m/s · m₂ = 2 kg', u: ['V', 0, 5, .5, 'm/s'], sol: [1], tol: 0 },
      { vi: 'Xe 2 kg chạy 6 m/s va mềm vào xe 4 kg đứng yên. V = ?', en: 'Sticking collision.', t: 'm₁ = 2 kg · v₁ = 6 m/s · m₂ = 4 kg', u: ['V', 0, 6, .5, 'm/s'], sol: [2], tol: 0 },
      { vi: 'Lò xo đẩy hai xe đứng yên; xe 3 kg chạy 2 m/s. Tốc độ xe 2 kg?', en: 'Recoil: the 2 kg cart.', t: 'M = 3 kg · V = 2 m/s · m = 2 kg', u: ['v', 0, 8, .5, 'm/s'], sol: [3], tol: 0 },
      { vi: 'Súng 5 kg bắn đạn 0,02 kg với 500 m/s. Tốc độ súng giật?', en: 'Rifle recoil speed.', t: 'm = 0,02 kg · v = 500 m/s · M = 5 kg', u: ['V', 0, 10, .5, 'm/s'], sol: [2], tol: 0 },
      { vi: 'Người 50 kg chạy 4 m/s nhảy lên xe trượt 30 kg đứng yên. V = ?', en: 'Jump onto a sled.', t: '50 kg · 4 m/s · xe 30 kg', u: ['V', 0, 6, .5, 'm/s'], sol: [2.5], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, a = 150 + 300 * Math.min(1, 2 * q), b = 520, d = q > .5 ? (q - .5) * 260 : 0;
      GK.line(c, [[0, 350], [960, 350]], '#475569', 5); GK.rect(c, a + d, 270, 130, 70, '#93c5fd', '#1e3a8a', 10); GK.rect(c, b + d * 1.2, 270, 130, 70, '#fdba74', '#9a3412', 10);
      GK.txt(c, q > .48 && q < .62 ? '💥' : '', 565, 260, { s: 60 }); head(c, lv.t); big(c, lv, v); } });

  calc('k53', { lesson: '105.3', icon: '⏱️', title: 'Phòng thí nghiệm đệm khí', desc: 'Đọc cổng quang, tính động lượng.',
    en: ['Air track lab', 'Light gates and momentum.'], act: '⏱️ Đo / Measure', dur: 1.6,
    tip: '<p><b>v = d/t</b>; <b>p = m·v</b>. Nhớ đổi cm ra m.</p>',
    levels: [
      { vi: 'Tấm chắn 5 cm che cổng quang 0,1 s. v = ?', en: 'd = 5 cm, t = 0.1 s.', t: 'd = 5 cm · t = 0,100 s', u: ['v', 0, 2, .1, 'm/s'], sol: [.5], tol: 0 },
      { vi: 'd = 5 cm, t = 0,125 s. v = ?', en: 't = 0.125 s.', t: 'd = 5 cm · t = 0,125 s', u: ['v', 0, 2, .1, 'm/s'], sol: [.4], tol: 0 },
      { vi: 'Xe 0,3 kg chạy 0,4 m/s. Động lượng p = ?', en: '0.3 kg at 0.4 m/s.', t: 'm = 0,3 kg · v = 0,4 m/s', u: ['p', 0, .5, .01, 'kg·m/s'], sol: [.12], tol: 0 },
      { vi: 'm₁ = 0,2 kg (0,5 m/s) dính vào m₂ = 0,3 kg đứng yên. V = ?', en: 'Common velocity.', t: '0,2 kg · 0,5 m/s + 0,3 kg', u: ['V', 0, 1, .05, 'm/s'], sol: [.2], tol: 0 },
      { vi: 'Hai xe dính nhau chạy 0,2 m/s, d = 5 cm. Thời gian che cổng t = ?', en: 'Predict the time.', t: 'V = 0,2 m/s · d = 5 cm', u: ['t', 0, 1, .05, 's'], sol: [.25], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, x = 90 + 620 * q;
      GK.rect(c, 60, 300, 840, 30, '#cbd5e1', '#475569', 6); [330, 640].forEach(g => { GK.line(c, [[g - 25, 300], [g - 25, 190], [g + 25, 190], [g + 25, 300]], '#111827', 7); });
      GK.rect(c, x, 262, 120, 36, '#93c5fd', '#1e3a8a', 6); GK.rect(c, x + 40, 215, 40, 30, '#111827', '#000', 3); GK.line(c, [[x + 60, 245], [x + 60, 262]], '#111827', 4); head(c, lv.t); big(c, lv, v); } });

  calc('k61', { lesson: '106.1', icon: '🎡', title: 'Vòng quay may mắn', desc: 'Góc rađian, tốc độ góc, chu kì.',
    en: ['Spinning wheel', 'Radians, angular speed, period.'], act: '🎡 Quay / Spin', dur: 1.8,
    tip: '<p><b>θ = s/r</b>; <b>ω = θ/t</b>; <b>v = ω·r</b>; <b>f = 1/T</b>.</p>',
    levels: [
      { vi: 'Cung dài 5 m, bán kính 2 m. Góc θ = ? (rad)', en: 'Arc 5 m, radius 2 m.', t: 's = 5 m · r = 2 m', u: ['θ', 0, 6, .5, 'rad'], sol: [2.5], tol: 0 },
      { vi: 'ω = 4 rad/s, r = 0,5 m. Tốc độ v = ?', en: 'v = ωr.', t: 'ω = 4 rad/s · r = 0,5 m', u: ['v', 0, 10, .5, 'm/s'], sol: [2], tol: 0 },
      { vi: 'Quạt quay 300 vòng/phút. Tần số f = ?', en: '300 rev/min.', t: '300 vòng/phút', u: ['f', 0, 20, 1, 'Hz'], sol: [5], tol: 0 },
      { vi: 'Vật quay 4 vòng mỗi giây. Chu kì T = ?', en: '4 rev/s.', t: 'f = 4 Hz', u: ['T', 0, 1, .05, 's'], sol: [.25], tol: 0 },
      { vi: 'Kim phút dài 5 cm, kim giờ 4 cm. Đầu kim phút nhanh gấp mấy lần đầu kim giờ?', en: 'Ratio of tip speeds.', t: 'r phút = 5 cm · r giờ = 4 cm', u: ['tỉ số', 0, 30, 1, 'lần'], sol: [15], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, a = q * Math.PI * 4;
      for (let i = 0; i < 8; i++) { const t = a + i * Math.PI / 4; GK.line(c, [[480, 260], [480 + 140 * Math.cos(t), 260 + 140 * Math.sin(t)]], '#94a3b8', 4); GK.txt(c, '●', 480 + 140 * Math.cos(t), 270 + 140 * Math.sin(t), { a: 'center', s: 30, c: i % 2 ? '#e11d48' : '#2563eb' }); }
      GK.txt(c, '▼', 480, 105, { a: 'center', s: 36, c: '#16a34a' }); head(c, lv.t); big(c, lv, v); } });

  calc('k62', { lesson: '106.2', icon: '🏎️', title: 'Tay đua vào cua', desc: 'Lực và gia tốc hướng tâm.',
    en: ['Cornering racer', 'Centripetal force and acceleration.'], act: '🏎️ Vào cua / Turn', dur: 1.8,
    tip: '<p><b>a = v²/r = ω²r</b>; <b>F = m·a</b>. Lấy g = 10 m/s².</p>',
    levels: [
      { vi: 'v = 6 m/s, r = 3 m. Gia tốc hướng tâm a = ?', en: 'v = 6, r = 3.', t: 'v = 6 m/s · r = 3 m', u: ['a', 0, 30, 1, 'm/s²'], sol: [12], tol: 0 },
      { vi: 'm = 0,2 kg, ω = 5 rad/s, r = 0,8 m. F = ?', en: 'F = mω²r.', t: 'm = 0,2 kg · ω = 5 rad/s · r = 0,8 m', u: ['F', 0, 20, 1, 'N'], sol: [4], tol: 0 },
      { vi: 'Xe 1000 kg chạy 20 m/s vào cua r = 100 m. Lực hướng tâm F = ? (kN)', en: '1000 kg, 20 m/s, 100 m.', t: 'm = 1000 kg · v = 20 m/s · r = 100 m', u: ['F', 0, 20, 1, 'kN'], sol: [4], tol: 0 },
      { vi: 'Xe 1200 kg qua cầu vồng R = 50 m với 10 m/s. Áp lực N = ? (N)', en: 'Hump bridge.', t: 'm = 1200 kg · v = 10 m/s · R = 50 m', u: ['N', 0, 15000, 100, 'N'], sol: [9600], tol: 0 },
      { vi: 'Đỉnh cầu R = 40 m: tốc độ bằng bao nhiêu thì xe “nhẹ bỗng” (N = 0)?', en: 'Speed for N = 0.', t: 'R = 40 m · g = 10 m/s²', u: ['v', 0, 30, 1, 'm/s'], sol: [20], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, a = Math.PI * (1 - .85 * q), x = 480 + 280 * Math.cos(a), y = 390 - 240 * Math.sin(a);
      const pts = []; for (let i = 0; i <= 30; i++) { const t = Math.PI * i / 30; pts.push([480 + 280 * Math.cos(t), 390 - 240 * Math.sin(t)]); }
      GK.line(c, pts, '#475569', 10); GK.txt(c, '🏎️', x, y - 5, { a: 'center', s: 48 }); GK.txt(c, '✚', 480, 395, { a: 'center', s: 30 }); head(c, lv.t); big(c, lv, v); } });

  calc('k71', { lesson: '107.1', icon: '🌀', title: 'Thợ chỉnh lò xo', desc: 'Định luật Hooke F = kΔl.',
    en: ['Spring tuner', 'Hooke’s law.'], act: '🌀 Treo / Hang', dur: 1.4,
    tip: '<p><b>F = k·Δl</b> (Δl đổi ra mét). Lấy g = 10 m/s².</p>',
    levels: [
      { vi: 'k = 100 N/m, dãn 4 cm. Lực đàn hồi F = ?', en: '100 N/m, 4 cm.', t: 'k = 100 N/m · Δl = 4 cm', u: ['F', 0, 20, 1, 'N'], sol: [4], tol: 0 },
      { vi: 'Lực 12 N làm dãn 3 cm. Độ cứng k = ?', en: '12 N, 3 cm.', t: 'F = 12 N · Δl = 3 cm', u: ['k', 0, 800, 20, 'N/m'], sol: [400], tol: 0 },
      { vi: 'k = 250 N/m treo vật 1 kg. Độ dãn Δl = ? (cm)', en: '1 kg on 250 N/m.', t: 'k = 250 N/m · m = 1 kg', u: ['Δl', 0, 15, 1, 'cm'], sol: [4], tol: 0 },
      { vi: 'l₀ = 20 cm, k = 125 N/m, kéo 10 N. Chiều dài l = ? (cm)', en: 'Find the length.', t: 'l₀ = 20 cm · k = 125 N/m · F = 10 N', u: ['l', 0, 50, 1, 'cm'], sol: [28], tol: 0 },
      { vi: 'Treo vật lò xo dài 17 cm, đặt vật lên trên dài 13 cm. l₀ = ?', en: 'Natural length.', t: 'l treo = 17 cm · l nén = 13 cm', u: ['l₀', 0, 30, 1, 'cm'], sol: [15], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p, L = 130 + 110 * q + (p === 1 ? 0 : 0), n = 14, pts = [[480, 60]];
      for (let i = 0; i < n; i++) pts.push([480 + (i % 2 ? 36 : -36), 60 + L * (i + .5) / n]); pts.push([480, 60 + L]);
      GK.line(c, [[360, 60], [600, 60]], '#334155', 10); GK.line(c, pts, '#475569', 5); GK.rect(c, 435, 60 + L, 90, 80, '#fdba74', '#9a3412', 8); head(c, lv.t); big(c, lv, v); } });

  calc('k72', { lesson: '107.2', icon: '🤿', title: 'Thợ lặn thám hiểm', desc: 'Áp suất và khối lượng riêng.',
    en: ['Deep diver', 'Pressure and density.'], act: '🤿 Lặn / Dive', dur: 1.8,
    tip: '<p><b>p = F/S</b>; <b>Δp = ρ·g·Δh</b>; nước: ρ = 1000 kg/m³, g = 10 m/s².</p>',
    levels: [
      { vi: 'Áp lực 600 N lên diện tích 0,03 m². p = ? (kPa)', en: '600 N on 0.03 m².', t: 'F = 600 N · S = 0,03 m²', u: ['p', 0, 50, 1, 'kPa'], sol: [20], tol: 0 },
      { vi: 'Khối sắt 39 kg, thể tích 0,005 m³. ρ = ?', en: 'Density.', t: 'm = 39 kg · V = 0,005 m³', u: ['ρ', 0, 12000, 100, 'kg/m³'], sol: [7800], tol: 0 },
      { vi: 'Áp suất do nước ở độ sâu 5 m? (kPa)', en: 'Water pressure at 5 m.', t: 'h = 5 m', u: ['p', 0, 200, 5, 'kPa'], sol: [50], tol: 0 },
      { vi: 'Áp suất toàn phần ở độ sâu 20 m (pₐ = 100 kPa)?', en: 'Total pressure at 20 m.', t: 'h = 20 m · pₐ = 100 kPa', u: ['p', 0, 500, 10, 'kPa'], sol: [300], tol: 0 },
      { vi: 'Áp suất nước tăng thêm 150 kPa thì lặn sâu thêm bao nhiêu mét?', en: 'Find Δh.', t: 'Δp = 150 kPa', u: ['Δh', 0, 30, 1, 'm'], sol: [15], tol: 0 }
    ],
    draw: (c, lv, v, p) => { const q = p === null ? 0 : p;
      GK.rect(c, 250, 90, 460, 310, '#bae6fd', '#0369a1', 6); GK.txt(c, '🤿', 480, 140 + 220 * q, { a: 'center', s: 70 }); GK.txt(c, '🐠', 300, 260, { s: 36 }); GK.txt(c, '🐙', 640, 370, { s: 40 }); head(c, lv.t); big(c, lv, v); } });

  /* Chuyên đề học tập Vật lí 10 */
  sorter("kc11", {"lesson": "111.1", "icon": "⏳", "title": "Cỗ máy thời gian", "desc": "Xếp thành tựu vào đúng thời kì và ngành.", "en": ["Time machine", "Sort achievements by era and branch."], "tip": "<p>Ba chặng: quan sát – suy luận; thực nghiệm; hiện đại.</p>", "levels": [{"vi": "Thành tựu thuộc <b>thời kì</b> nào?", "en": "Which era?", "cats": ["Cổ đại", "Cổ điển", "Hiện đại"], "items": [["Aristotle hệ thống hoá tri thức", 0], ["Ba định luật Newton", 1], ["Thuyết lượng tử của Planck", 2], ["Faraday tìm ra cảm ứng điện từ", 1], ["Thuyết tương đối của Einstein", 2], ["Pythagoras nghiên cứu âm của dây đàn", 0]]}, {"vi": "Thành tựu thuộc <b>nhánh</b> nào?", "en": "Which branch?", "cats": ["Cơ học", "Điện từ học", "Nhiệt học"], "items": [["Định luật vạn vật hấp dẫn", 0], ["Máy hơi nước của Watt", 2], ["Dòng điện cảm ứng", 1], ["Quỹ đạo vệ tinh", 0], ["Pin Volta", 1], ["Định luật nhiệt động lực học", 2]]}, {"vi": "Công nghiệp <b>lần mấy</b>?", "en": "Which industrial revolution?", "cats": ["Lần 1", "Lần 2", "Lần 3", "Lần 4"], "items": [["Máy hơi nước", 0], ["Điện khí hoá", 1], ["Máy tính điện tử", 2], ["Trí tuệ nhân tạo", 3], ["Internet vạn vật", 3], ["Dây chuyền sản xuất chạy điện", 1]]}]});
  sorter("kc12", {"lesson": "111.2", "icon": "🔬", "title": "Phòng nghiên cứu", "desc": "Đưa đề tài vào đúng lĩnh vực Vật lí.", "en": ["Research lab", "Assign topics to research fields."], "tip": "<p>Từ hạt quark đến thiên hà, mỗi lĩnh vực có đối tượng riêng.</p>", "levels": [{"vi": "Đề tài thuộc <b>lĩnh vực</b> nào?", "en": "Which field?", "cats": ["Vũ trụ", "Hạt cơ bản", "Nano"], "items": [["Sự giãn nở của vũ trụ", 0], ["Hạt Higgs", 1], ["Hạt nano bạc diệt khuẩn", 2], ["Quark trong proton", 1], ["Tiến hoá của các sao", 0], ["Dẫn thuốc bằng hạt siêu nhỏ", 2]]}, {"vi": "Ứng dụng của <b>laser</b> hay <b>bán dẫn</b>?", "en": "Laser or semiconductor?", "cats": ["Laser", "Bán dẫn"], "items": [["Phẫu thuật mắt", 0], ["Vi mạch máy tính", 1], ["Đọc mã vạch", 0], ["Pin Mặt Trời", 1], ["Cắt kim loại", 0], ["Đèn LED", 1]]}, {"vi": "Kích thước này thuộc <b>thang</b> nào?", "en": "Which scale?", "cats": ["Nhỏ hơn 100 nm", "Cỡ con người", "Thiên văn"], "items": [["Một phân tử nước", 0], ["Một hạt nano vàng", 0], ["Một quyển sách", 1], ["Một học sinh", 1], ["Khoảng cách đến sao", 2], ["Đường kính thiên hà", 2]]}]});
  sorter("kc13", {"lesson": "111.3", "icon": "💼", "title": "Hướng nghiệp Vật lí", "desc": "Chọn đúng nghề và đúng nguyên lí.", "en": ["Physics careers", "Match jobs with physics principles."], "tip": "<p>Gần như nghề nào cũng dùng kiến thức Vật lí.</p>", "levels": [{"vi": "Thiết bị thuộc <b>ngành</b> nào?", "en": "Which sector?", "cats": ["Quân sự", "Truyền thông", "Nông nghiệp"], "items": [["Tàu ngầm", 0], ["Cáp quang", 1], ["Cảm biến độ ẩm đất", 2], ["Ra đa cảnh giới", 0], ["Vệ tinh VINASAT", 1], ["Máy bay phun thuốc không người lái", 2]]}, {"vi": "Nguyên lí nào làm thiết bị <b>hoạt động</b>?", "en": "Which principle?", "cats": ["Bảo toàn động lượng", "Lực đẩy Archimedes", "Phản xạ sóng"], "items": [["Súng giật khi bắn", 0], ["Tên lửa bay lên", 0], ["Tàu ngầm nổi lên", 1], ["Phao cứu sinh", 1], ["Ra đa đo khoảng cách", 2], ["Sonar đo độ sâu", 2]]}, {"vi": "<b>Phân hạch</b>, <b>nhiệt hạch</b> hay không phải hạt nhân?", "en": "Fission, fusion or neither?", "cats": ["Phân hạch", "Nhiệt hạch", "Không phải"], "items": [["Lò phản ứng Obninsk", 0], ["Năng lượng Mặt Trời", 1], ["Nhà máy điện hạt nhân dùng uranium", 0], ["Ghép hạt nhân hydrogen", 1], ["Đốt than đá", 2], ["Pin hoá học", 2]]}]});
  sorter("kc21", {"lesson": "112.1", "icon": "🧭", "title": "Người đi biển", "desc": "Nhận chòm sao và tìm hướng.", "en": ["The navigator", "Use stars to find directions."], "tip": "<p>Nhìn thẳng sao Bắc Cực: Bắc phía trước, Đông bên phải.</p>", "levels": [{"vi": "Đặc điểm của chòm sao <b>nào</b>?", "en": "Which constellation?", "cats": ["Gấu Lớn", "Gấu Nhỏ", "Thiên Hậu"], "items": [["Chứa nhóm Bắc Đẩu", 0], ["Có sao Bắc Cực", 1], ["Hình chữ W hoặc M", 2], ["Dễ thấy vào mùa xuân", 0], ["Thấy rõ từ mùa thu", 2], ["Cái gàu nhỏ", 1]]}, {"vi": "Đang nhìn sao Bắc Cực, hướng đó là?", "en": "Facing Polaris, which way?", "cats": ["Bắc", "Nam", "Đông", "Tây"], "items": [["Phía trước", 0], ["Sau lưng", 1], ["Tay phải", 2], ["Tay trái", 3], ["Nơi sao Bắc Cực", 0], ["Nơi Mặt Trời mọc ngày phân", 2]]}, {"vi": "Câu nào <b>đúng</b>, câu nào <b>sai</b>?", "en": "True or false?", "cats": ["Đúng", "Sai"], "items": [["Cách 1: kéo dài β α 5 lần", 0], ["Sao Bắc Cực sáng nhất bầu trời", 1], ["Độ cao sao Bắc Cực gần bằng vĩ độ", 0], ["Các sao quay quanh sao Bắc Cực", 0], ["Bầu trời có 12 chòm sao", 1], ["Cách 2 dùng chòm Thiên Hậu", 0]]}]});
  sorter("kc22", {"lesson": "112.2", "icon": "🌓", "title": "Theo dấu Mặt Trăng", "desc": "Nhận pha trăng, thiên thể và mô hình.", "en": ["Moon tracker", "Phases, planets and models."], "tip": "<p>Pha trăng do vị trí Mặt Trời – Trái Đất – Mặt Trăng.</p>", "levels": [{"vi": "Hành tinh <b>đá</b> hay <b>khổng lồ</b>?", "en": "Rocky or giant?", "cats": ["Hành tinh đá", "Hành tinh khổng lồ"], "items": [["Thuỷ tinh", 0], ["Mộc tinh", 1], ["Kim tinh", 0], ["Thổ tinh", 1], ["Hoả tinh", 0], ["Hải Vương tinh", 1], ["Trái Đất", 0], ["Thiên Vương tinh", 1]]}, {"vi": "Pha trăng vào <b>khi nào</b>?", "en": "Which phase?", "cats": ["Trăng non", "Trăng tròn", "Bán nguyệt"], "items": [["Mặt Trăng gần Mặt Trời trên trời", 0], ["Mọc lúc khoảng 18 h", 1], ["Đầu tháng âm lịch mùng 1", 0], ["Ngày rằm", 1], ["Sáng đúng một nửa", 2], ["Quanh mùng 7 – 8", 2]]}, {"vi": "Thuộc mô hình <b>nào</b>?", "en": "Which model?", "cats": ["Địa tâm", "Nhật tâm"], "items": [["Ptolemy", 0], ["Copernicus", 1], ["Trái Đất đứng yên ở tâm", 0], ["Các hành tinh quay quanh Mặt Trời", 1], ["Galilei ủng hộ", 1], ["Mặt Trời quay quanh Trái Đất", 0]]}]});
  sorter("kc23", {"lesson": "112.3", "icon": "🌘", "title": "Thợ săn thiên thực", "desc": "Phân biệt nhật thực, nguyệt thực và thuỷ triều.", "en": ["Eclipse hunter", "Eclipses and tides."], "tip": "<p>Nhật thực ngày không trăng, nguyệt thực đêm rằm.</p>", "levels": [{"vi": "Hiện tượng <b>nào</b>?", "en": "Which eclipse?", "cats": ["Nhật thực", "Nguyệt thực"], "items": [["Mặt Trăng ở giữa", 0], ["Trái Đất ở giữa", 1], ["Thấy vành nhật hoa", 0], ["Trăng đỏ nâu", 1], ["Ngày không trăng", 0], ["Đêm trăng tròn", 1], ["Cần kính lọc để quan sát", 0], ["Cả nửa Trái Đất đang đêm thấy được", 1]]}, {"vi": "<b>Triều cường</b> hay <b>triều kém</b>?", "en": "Spring or neap tide?", "cats": ["Triều cường", "Triều kém"], "items": [["Ngày rằm", 0], ["Trăng non", 0], ["Trăng bán nguyệt đầu tháng", 1], ["Ba thiên thể gần thẳng hàng", 0], ["Hai lực gần vuông góc", 1], ["Trăng bán nguyệt cuối tháng", 1]]}, {"vi": "<b>Toàn phần</b>, <b>một phần</b> hay <b>hình khuyên</b>?", "en": "Which kind?", "cats": ["Toàn phần", "Một phần", "Hình khuyên"], "items": [["Đứng trong vùng bóng tối", 0], ["Đứng trong vùng nửa tối", 1], ["Mặt Trăng ở xa, còn vòng sáng", 2], ["Nhìn rõ nhật hoa", 0], ["Chỉ khuyết một góc", 1], ["“Vòng lửa”", 2]]}]});
  sorter("kc31", {"lesson": "113.1", "icon": "🌱", "title": "Đội bảo vệ rừng", "desc": "Phân loại môi trường và hành động.", "en": ["Forest guardians", "Environment and actions."], "tip": "<p>Giảm – tái sử dụng – tái chế.</p>", "levels": [{"vi": "Thành phần <b>môi trường</b> nào?", "en": "Which part?", "cats": ["Tự nhiên", "Nhân tạo"], "items": [["Sông suối", 0], ["Nhà máy", 1], ["Không khí", 0], ["Đường sá", 1], ["Rừng nguyên sinh", 0], ["Cầu cống", 1]]}, {"vi": "Việc <b>nên</b> hay <b>không nên</b>?", "en": "Good or bad?", "cats": ["Nên làm", "Không nên"], "items": [["Phân loại rác", 0], ["Đốt rác nhựa", 1], ["Đi xe buýt", 0], ["Để đèn sáng cả ngày", 1], ["Trồng cây", 0], ["Vứt pin vào thùng rác sinh hoạt", 1], ["Mang bình nước cá nhân", 0], ["Chặt phá rừng", 1]]}, {"vi": "<b>Nguyên nhân</b> hay <b>hậu quả</b> của biến đổi khí hậu?", "en": "Cause or effect?", "cats": ["Nguyên nhân", "Hậu quả"], "items": [["Đốt than, dầu", 0], ["Nước biển dâng", 1], ["Phá rừng", 0], ["Băng tan", 1], ["Khí thải xe cộ", 0], ["Bão lũ cực đoan hơn", 1]]}]});
  sorter("kc32", {"lesson": "113.2", "icon": "💡", "title": "Nhà quản lí năng lượng", "desc": "Phân loại nguồn và chọn cách tiết kiệm.", "en": ["Energy manager", "Sources and saving."], "tip": "<p>Dùng điện thông minh: tắt khi không dùng, đặt máy lạnh khoảng 26 °C.</p>", "levels": [{"vi": "<b>Tái tạo</b> hay <b>không tái tạo</b>?", "en": "Renewable?", "cats": ["Tái tạo", "Không tái tạo"], "items": [["Than đá", 1], ["Gió", 0], ["Dầu mỏ", 1], ["Ánh sáng Mặt Trời", 0], ["Khí thiên nhiên", 1], ["Địa nhiệt", 0], ["Nước chảy", 0], ["Uranium", 1]]}, {"vi": "Cách nào <b>tiết kiệm</b>?", "en": "Saves or wastes?", "cats": ["Tiết kiệm", "Lãng phí"], "items": [["Đặt máy lạnh 26 °C", 0], ["Mở cửa khi bật máy lạnh", 1], ["Chọn thiết bị nhiều sao", 0], ["Sạc điện thoại qua đêm mỗi ngày", 1], ["Đun nước vừa đủ", 0], ["Bật bình nóng lạnh suốt ngày", 1]]}, {"vi": "<b>Hoá thạch</b> hay <b>khác</b>?", "en": "Fossil or not?", "cats": ["Hoá thạch", "Khác"], "items": [["Xăng", 0], ["Thuỷ điện", 1], ["Gas", 0], ["Pin mặt trời", 1], ["Dầu diesel", 0], ["Biogas", 1]]}]});
  sorter("kc33", {"lesson": "113.3", "icon": "☣️", "title": "Truy tìm chất ô nhiễm", "desc": "Ghép chất ô nhiễm, hậu quả và công ước.", "en": ["Pollution detective", "Pollutants, effects and treaties."], "tip": "<p>CFC phá ozone; CO₂ gây nóng lên; SO₂, NOₓ gây mưa acid.</p>", "levels": [{"vi": "Chất nào gây <b>vấn đề</b> gì?", "en": "Which problem?", "cats": ["Mưa acid", "Nóng lên", "Thủng ozone"], "items": [["SO₂", 0], ["CO₂", 1], ["CFC", 2], ["NOₓ", 0], ["CH₄", 1], ["Khí halon chứa brom", 2]]}, {"vi": "Công ước <b>nào</b>?", "en": "Which treaty?", "cats": ["Montreal", "Kyoto", "Rio 1992"], "items": [["Bảo vệ tầng ozone", 0], ["Cắt giảm khí nhà kính (1997)", 1], ["Công ước khung về khí hậu", 2], ["Hạn chế CFC", 0], ["Việt Nam phê chuẩn năm 2002", 1], ["Hội nghị Trái Đất", 2]]}, {"vi": "<b>An toàn</b> hay <b>nguy hiểm</b>?", "en": "Safe or risky?", "cats": ["An toàn", "Nguy hiểm"], "items": [["Lọc khói nhà máy", 0], ["Chất thải phóng xạ bỏ bãi", 1], ["Đeo khẩu trang khi bụi mịn cao", 0], ["Đổ dầu thải xuống cống", 1], ["Kho chứa phóng xạ có che chắn", 0], ["Nhìn thẳng nguồn phóng xạ không bảo hộ", 1]]}]});
  sorter("kc34", {"lesson": "113.4", "icon": "🌬️", "title": "Kĩ sư xanh", "desc": "Chọn công nghệ và nguyên lí.", "en": ["Green engineer", "Technology and principle."], "tip": "<p>Công suất gió tăng theo lập phương của tốc độ.</p>", "levels": [{"vi": "Thiết bị dùng nguồn <b>nào</b>?", "en": "Which source?", "cats": ["Mặt Trời", "Gió", "Nước"], "items": [["Pin quang điện", 0], ["Tua-bin trục đứng", 1], ["Đập thuỷ điện", 2], ["Bếp gương lõm", 0], ["Cánh quạt trên đồi", 1], ["Nhà máy điện thuỷ triều", 2]]}, {"vi": "Nguyên lí <b>chính</b> là gì?", "en": "Which principle?", "cats": ["Cảm ứng điện từ", "Quang điện", "Nhiệt, đối lưu"], "items": [["Máy phát của tua-bin gió", 0], ["Pin mặt trời", 1], ["Máy nước nóng ống chân không", 2], ["Máy phát thuỷ điện", 0], ["Tấm pin trên mái", 1], ["Bếp năng lượng mặt trời", 2]]}, {"vi": "Câu nào <b>đúng</b>?", "en": "True or false?", "cats": ["Đúng", "Sai"], "items": [["Gió nhanh gấp đôi, công suất gấp 8", 0], ["Biogas chủ yếu là CH₄", 0], ["Pin mặt trời phát điện ban đêm", 1], ["Địa nhiệt lấy nhiệt từ lòng đất", 0], ["Than là năng lượng tái tạo", 1], ["Nước nóng nhẹ hơn nên đi lên", 0]]}]});

  window.K10_GAMES = ['k11', 'k12', 'k13', 'k21', 'k22', 'k23', 'k24', 'k25', 'k26', 'k27', 'k28', 'k29', 'k31', 'k32', 'k33', 'k34', 'k35', 'k36', 'k37', 'k38', 'k39', 'k40', 'k41', 'k42', 'k43', 'k44', 'k45', 'k51', 'k52', 'k53', 'k61', 'k62', 'k71', 'k72', 'kc11', 'kc12', 'kc13', 'kc21', 'kc22', 'kc23', 'kc31', 'kc32', 'kc33', 'kc34'];
  /* Dùng cho kiểm tra tự động: đáp án mẫu của mọi màn phải được chấm đúng */
  window.K10_SELFTEST = () => window.K10_GAMES.map(k => { const G = GAMES[k]; const r = G.levels.map(lv => lv.items ? (lv.items.every(i => i[1] >= 0 && i[1] < lv.cats.length) ? 1 : 0) : (G.judge(lv, lv.sol).ok && G.sl(lv).every((s, i) => { const x = lv.sol[i]; return x >= s[1] && x <= s[2] && Math.abs((x - s[1]) / s[3] - Math.round((x - s[1]) / s[3])) < 1e-6; }) ? 1 : 0)); return k + ':' + r.join(''); });
})();

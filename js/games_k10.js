/* Game Vật lí 10 (khóa k11…k29, bài '101.1' … '102.9'). Mỗi màn có `sol` = đáp án mẫu để tự kiểm tra. */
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

  window.K10_GAMES = ['k11', 'k12', 'k13', 'k21', 'k22', 'k23', 'k24', 'k25', 'k26', 'k27', 'k28', 'k29'];
  /* Dùng cho kiểm tra tự động: đáp án mẫu của mọi màn phải được chấm đúng */
  window.K10_SELFTEST = () => window.K10_GAMES.map(k => { const G = GAMES[k]; const r = G.levels.map(lv => lv.items ? (lv.items.every(i => i[1] >= 0 && i[1] < lv.cats.length) ? 1 : 0) : (G.judge(lv, lv.sol).ok && G.sl(lv).every((s, i) => { const x = lv.sol[i]; return x >= s[1] && x <= s[2] && Math.abs((x - s[1]) / s[3] - Math.round((x - s[1]) / s[3])) < 1e-6; }) ? 1 : 0)); return k + ':' + r.join(''); });
})();

/* ĐẤU TRƯỜNG – 3 trò chơi thi đua trên điện thoại
   1) gv : Ôn phương pháp đánh giá PISA cho giáo viên (10 câu)
   2) hs : Thi cá nhân học sinh – chương Dao động (10 câu)
   3) doi: Leo núi tri thức – 4 đội đối kháng, 4 vòng (10 câu)
   Chơi một mình / một máy: chạy ở mọi nơi. Thi trực tiếp nhiều điện thoại: dùng Firebase Realtime Database
   (chỉ chạy ở bản app GitHub Pages; trang claude.ai chặn kết nối ra ngoài). */
const THI_DB = 'https://vatli11-game-default-rtdb.asia-southeast1.firebasedatabase.app';
const THI_APP = 'https://phungnhatanh.github.io/vatli11/';
const THI_LIVE = location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const escT = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const THI = {
  gv: {
    icon: '👩‍🏫', title: 'Ôn PISA cho giáo viên', desc: '10 câu về cách soạn câu hỏi, mã hóa và quy điểm theo hướng PISA. Có tính giờ, điểm tốc độ, chuỗi đúng.', T: 25,
    qs: [
      Q('PISA đánh giá học sinh ở độ tuổi nào?', ['12 tuổi', '15 tuổi', '16 tuổi', '18 tuổi'], 1, 'PISA đánh giá học sinh 15 tuổi, độ tuổi sắp kết thúc giáo dục bắt buộc ở nhiều nước.'),
      Q('Ba lĩnh vực chính PISA đánh giá là gì?', ['Toán, Khoa học, Đọc hiểu', 'Toán, Vật lí, Hóa học', 'Khoa học, Tin học, Ngoại ngữ', 'Đọc hiểu, Lịch sử, Địa lí'], 0, 'PISA đánh giá Toán, Khoa học và Đọc hiểu.'),
      Q('Một câu hỏi PISA được gắn đủ bốn nhãn. Nhãn nào KHÔNG thuộc bốn nhãn đó?', ['Bối cảnh', 'Năng lực', 'Loại kiến thức', 'Số trang sách giáo khoa'], 3, 'Bốn nhãn: bối cảnh, năng lực, loại kiến thức, dạng câu hỏi.'),
      Q('Loại kiến thức trả lời câu hỏi “Vì sao tin được?” là:', ['Kiến thức nội dung', 'Kiến thức quy trình', 'Kiến thức nhận thức luận', 'Kiến thức thực tế'], 2, 'Nhận thức luận: hiểu vì sao một kết luận khoa học đáng tin, ví dụ “hai lần đo chưa đủ để kết luận chung”.'),
      Q('Bước đầu tiên khi soạn một bộ câu hỏi theo hướng PISA là:', ['Viết 4 phương án trắc nghiệm', 'Chọn yêu cầu cần đạt và viết biểu hiện', 'Viết hướng dẫn mã hóa', 'Chấm thử với học sinh'], 1, 'Lộ trình 6 bước bắt đầu từ yêu cầu cần đạt và biểu hiện quan sát được.'),
      Q('Trong hướng dẫn mã hóa câu mở, mã 9 nghĩa là:', ['Trả lời đầy đủ', 'Đạt một phần', 'Trả lời sai', 'Không trả lời (để trống)'], 3, 'Mã 2: đạt đầy đủ · mã 1: đạt một phần · mã 0: không đạt · mã 9: không trả lời.'),
      Q('Ở câu mở, học sinh được mã 1. Mã này được tính là:', ['1 điểm trên thang 10', '1 phần', '0,5 điểm', '0 phần'], 1, 'Mã 1 là 1 phần (câu mở tối đa 2 phần), không phải 1 điểm.'),
      Q('Câu đúng/sai có 4 ý, học sinh đúng 3 ý. Số phần đạt được là:', ['0,75 phần', '0,5 phần', '0,25 phần', '1 phần'], 1, 'Quy ước: đúng 4 ý: 1 · 3 ý: 0,5 · 2 ý: 0,25 · 1 ý: 0,1 · 0 ý: 0.'),
      Q('Bộ 7 câu (2 nhiều lựa chọn, 2 đúng/sai, 1 trả lời ngắn, 2 câu mở) có tổng số phần tối đa là:', ['7 phần', '9 phần', '10 phần', '11 phần'], 1, '5 câu đóng × 1 phần + 2 câu mở × 2 phần = 9 phần.'),
      Q('Học sinh đạt 6,5 phần trên tối đa 9 phần. Điểm thang 10 là:', ['6,5', '6,8', '7,2', '7,5'], 2, 'Điểm = 6,5 ÷ 9 × 10 ≈ 7,2 (Mức 3 – Đạt tốt).')
    ]
  },
  hs: {
    icon: '🧑‍🎓', title: 'Thi cá nhân: Dao động', desc: '10 câu chương Dao động (Vật lí 11). Trả lời đúng và nhanh để leo bảng xếp hạng.', T: 25,
    qs: [
      Q('Vật dao động điều hòa theo phương trình x = 5cos(4πt) cm. Biên độ dao động là:', ['4 cm', '5 cm', '10 cm', '4π cm'], 1, 'x = A cos(ωt + φ) nên A = 5 cm.'),
      Q('Với x = 5cos(4πt) cm, tần số dao động là:', ['2 Hz', '4 Hz', '0,5 Hz', '4π Hz'], 0, 'ω = 4π rad/s ⇒ f = ω/2π = 2 Hz.'),
      Q('Tại vị trí cân bằng, vật dao động điều hòa có:', ['Tốc độ bằng 0, gia tốc cực đại', 'Tốc độ cực đại, gia tốc bằng 0', 'Tốc độ và gia tốc đều cực đại', 'Tốc độ và gia tốc đều bằng 0'], 1, 'Ở vị trí cân bằng x = 0 nên a = −ω²x = 0, còn tốc độ lớn nhất.'),
      Q('Chiều dài con lắc đơn tăng 4 lần thì chu kì:', ['Tăng 4 lần', 'Tăng 2 lần', 'Giảm 2 lần', 'Không đổi'], 1, 'T = 2π√(l/g) ⇒ T tỉ lệ với √l, l tăng 4 lần thì T tăng 2 lần.'),
      Q('Con lắc đơn dài 1,00 m tại nơi g = 9,8 m/s². Chu kì gần nhất với:', ['1,0 s', '2,0 s', '3,1 s', '6,3 s'], 1, 'T = 2π√(1,00/9,8) ≈ 2,01 s.'),
      Q('Con lắc lò xo có m = 100 g, k = 40 N/m. Chu kì dao động là:', ['0,10 s', '0,31 s', '0,63 s', '3,1 s'], 1, 'T = 2π√(m/k) = 2π√(0,1/40) = 2π · 0,05 ≈ 0,31 s.'),
      Q('Vật dao động điều hòa với biên độ 8 cm, chu kì 1 s. Tốc độ cực đại gần nhất với:', ['8 cm/s', '16 cm/s', '25 cm/s', '50 cm/s'], 3, 'v_max = ωA = 2π · 8 ≈ 50 cm/s.'),
      Q('Tăng biên độ dao động của con lắc lò xo lên gấp đôi thì cơ năng:', ['Tăng gấp đôi', 'Tăng gấp 4', 'Giảm một nửa', 'Không đổi'], 1, 'W = ½kA², A gấp đôi thì W gấp 4.'),
      Q('Mùa hè, đồng hồ quả lắc (thanh treo bằng kim loại) chạy chậm vì:', ['Quả nặng nặng hơn', 'Thanh treo dãn nở, chiều dài tăng nên chu kì tăng', 'Gia tốc trọng trường tăng', 'Không khí loãng hơn'], 1, 'Nhiệt độ tăng ⇒ l tăng ⇒ T tăng ⇒ mỗi giờ đếm ít dao động hơn ⇒ đồng hồ chậm.'),
      Q('Hiện tượng cộng hưởng xảy ra khi:', ['Lực cản rất lớn', 'Tần số ngoại lực bằng tần số riêng của hệ', 'Biên độ ngoại lực bằng 0', 'Vật dao động tắt dần'], 1, 'Khi tần số lực cưỡng bức bằng tần số riêng, biên độ dao động cưỡng bức đạt cực đại.')
    ]
  },
  doi: {
    icon: '⛰️', title: 'Leo núi tri thức – 4 đội', desc: '4 đội thi đối kháng qua 4 vòng: Khởi động, Vượt chướng ngại (có từ khóa), Tăng tốc, Về đích (chọn gói điểm). Đội nào lên đỉnh?', T: 20,
    qs: [
      Q('Đơn vị của tần số góc ω là:', ['Hz', 'rad/s', 's', 'm/s'], 1, 'ω đo bằng rad/s.'),
      Q('Đồ thị li độ theo thời gian của dao động điều hòa có dạng:', ['Đường thẳng', 'Đường parabol', 'Đường hình sin', 'Đường tròn'], 2, 'x = A cos(ωt + φ) là một đường hình sin.'),
      Q('Một vật thực hiện 20 dao động trong 10 s. Chu kì dao động là:', ['0,5 s', '2 s', '10 s', '200 s'], 0, 'T = 10/20 = 0,5 s.'),
      Q('Lò xo có k = 100 N/m, vật dao động với biên độ 5 cm. Cơ năng của con lắc là:', ['0,125 J', '0,25 J', '1,25 J', '250 J'], 0, 'W = ½kA² = ½ · 100 · 0,05² = 0,125 J.'),
      Q('Pha ban đầu của dao động x = 4cos(2πt + π/3) cm là:', ['2π rad', '4 rad', 'π/3 rad', '2πt rad'], 2, 'φ = π/3 rad.'),
      Q('Trong dao động điều hòa, gia tốc của vật luôn:', ['Cùng chiều vận tốc', 'Hướng về vị trí cân bằng', 'Hướng ra xa vị trí cân bằng', 'Bằng 0'], 1, 'a = −ω²x nên gia tốc luôn hướng về vị trí cân bằng.'),
      Q('Con lắc đơn có chu kì 2,0 s trên Trái Đất (g = 9,8 m/s²). Đưa lên Mặt Trăng (g = 1,63 m/s²), chu kì gần nhất với:', ['0,8 s', '2,0 s', '4,9 s', '12 s'], 2, 'T tỉ lệ 1/√g ⇒ T′ = 2,0 · √(9,8/1,63) ≈ 4,9 s.'),
      Q('Vật dao động theo x = 10cos(πt) cm. Li độ tại t = 1 s là:', ['10 cm', '0 cm', '5 cm', '−10 cm'], 3, 'x = 10cos(π) = −10 cm.'),
      Q('Vật dao động điều hòa với biên độ 4 cm. Quãng đường vật đi được trong một chu kì là:', ['4 cm', '8 cm', '16 cm', '32 cm'], 2, 'Một chu kì vật đi được 4A = 16 cm.'),
      Q('Tăng khối lượng vật của con lắc lò xo lên 4 lần thì tần số dao động:', ['Tăng 2 lần', 'Giảm 2 lần', 'Tăng 4 lần', 'Không đổi'], 1, 'f = (1/2π)√(k/m) ⇒ m tăng 4 lần thì f giảm 2 lần.')
    ]
  }
};
/* Vòng thi của trò 4 đội */
const ROUNDS = [
  { id: 'kd', name: 'Vòng 1 · Khởi động', rule: 'Mỗi câu đúng +10. Đội đúng nhanh nhất +5.', qs: [0, 1, 2], T: 15 },
  { id: 'cn', name: 'Vòng 2 · Vượt chướng ngại', rule: 'Mỗi câu đúng +10. Sau mỗi câu mở một gợi ý; cuối vòng đoán từ khóa: đúng +30.', qs: [3, 4, 5], T: 20 },
  { id: 'tt', name: 'Vòng 3 · Tăng tốc', rule: 'Đúng nhanh nhất +40, rồi +30, +20, +10.', qs: [6, 7], T: 30 },
  { id: 'vd', name: 'Vòng 4 · Về đích', rule: 'Chọn gói 10, 20 hoặc 30 điểm. Ngôi sao hy vọng (1 lần): đúng nhân đôi, sai bị trừ.', qs: [8, 9], T: 30 }
];
const KW = { ans: 'CỘNG HƯỞNG', key: 'CONGHUONG', len: '2 tiếng, 9 chữ cái', hints: ['Gợi ý 1: Đoàn quân bước đều qua cầu có thể làm cầu dao động rất mạnh.', 'Gợi ý 2: Khi đó biên độ dao động cưỡng bức đạt giá trị lớn nhất.', 'Gợi ý 3: Xảy ra khi tần số ngoại lực bằng tần số riêng của hệ.'] };
const TEAMS = [{ n: 'Đội Đỏ', c: '#e11d48' }, { n: 'Đội Lam', c: '#2563eb' }, { n: 'Đội Vàng', c: '#d97706' }, { n: 'Đội Lục', c: '#16a34a' }];
const OPC = ['#e11d48', '#2563eb', '#d97706', '#16a34a'];
const roundOf = i => ROUNDS.find(r => r.qs.includes(i));

/* ---------- Kết nối Firebase Realtime Database qua REST + EventSource ---------- */
const Net = {
  url: p => `${THI_DB}/rooms/${p}.json`,
  async put(p, v) { const r = await fetch(Net.url(p), { method: 'PUT', body: JSON.stringify(v) }); if (!r.ok) throw new Error('Lỗi máy chủ ' + r.status); },
  async get(p) { const r = await fetch(Net.url(p)); if (!r.ok) throw new Error('Lỗi máy chủ ' + r.status); return r.json(); },
  listen(pin, onData) {
    let tree = {};
    const setAt = (path, v) => {
      const k = path.split('/').filter(Boolean);
      if (!k.length) { tree = v && typeof v === 'object' ? v : {}; return; }
      let o = tree; for (let i = 0; i < k.length - 1; i++) { if (typeof o[k[i]] !== 'object' || o[k[i]] === null) o[k[i]] = {}; o = o[k[i]]; }
      if (v === null) delete o[k[k.length - 1]]; else o[k[k.length - 1]] = v;
    };
    const es = new EventSource(Net.url(pin));
    es.addEventListener('put', e => { const d = JSON.parse(e.data); setAt(d.path, d.data); onData(tree); });
    es.addEventListener('patch', e => { const d = JSON.parse(e.data); Object.entries(d.data || {}).forEach(([k, v]) => setAt(d.path.replace(/\/$/, '') + '/' + k, v)); onData(tree); });
    es.onerror = () => { const s = document.getElementById('netst'); if (s) s.textContent = '⚠ Mất kết nối, đang thử lại…'; };
    es.onopen = () => { const s = document.getElementById('netst'); if (s) s.textContent = ''; };
    return () => es.close();
  }
};

/* ---------- Tiện ích chung ---------- */
let thiStop = () => {};
const thiClean = () => { try { thiStop(); } catch (e) {} thiStop = () => {}; };
window.addEventListener('hashchange', () => { if (!/^#\/?thi/.test(location.hash)) thiClean(); });
const pts = (ok, ms, T, streak) => ok ? Math.round(600 + 400 * Math.max(0, 1 - ms / (T * 1000))) + (streak >= 2 ? 100 * (Math.min(streak, 4) - 1) : 0) : 0;
const SS = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
const optBtns = (q, pick, cls = '') => `<div class="th-opts ${cls}">${q.o.map((o, j) => `<button class="th-opt" data-o="${j}" style="--oc:${OPC[j]}"${pick !== undefined ? ' disabled' : ''}><b>${'ABCD'[j]}</b><span>${o}</span></button>`).join('')}</div>`;
const tbar = () => `<div class="th-tbar"><i id="tbar"></i></div>`;
function runTimer(T, onEnd, t0 = Date.now()) {
  const h = setInterval(() => { const left = T * 1000 - (Date.now() - t0); const b = document.getElementById('tbar'), c = document.getElementById('tsec'); if (b) b.style.width = Math.max(0, left / (T * 10)) + '%'; if (c) c.textContent = Math.max(0, Math.ceil(left / 1000)); if (left <= 0) { clearInterval(h); onEnd(); } }, 200);
  return () => clearInterval(h);
}
const head = (g, sub) => `<div class="crumb"><a href="#/games">Trò chơi</a> › <a href="#/thi">Đấu trường</a> › ${g.title}</div><h1>${g.icon} ${g.title}</h1>${sub ? `<p style="color:var(--mute);margin-top:-6px">${sub}</p>` : ''}`;
const liveNote = () => `<div class="note">Thi trực tiếp nhiều điện thoại chỉ chạy trong <b>app</b>. Mở <a href="${THI_APP}#thi" target="_blank" rel="noopener">${THI_APP}</a> trên điện thoại hoặc máy chiếu rồi vào <b>Trò chơi → Đấu trường</b>.</div>`;
const newPid = () => Math.random().toString(36).slice(2, 10);

/* ---------- Trang chính Đấu trường ---------- */
function pageThi() {
  thiClean();
  const [, a, b] = location.hash.replace(/^#\/?/, '').split(/[\/-]/);
  if (a === 'vao') return thiJoin(b || '');
  if (THI[a] && b === 'solo') return thiSolo(a);
  if (THI[a] && b === 'host') return thiHost(a, true);
  if (a === 'doi' && b === 'mot') return thiHost('doi', false);
  render(`<div class="crumb"><a href="#/games">Trò chơi</a> › Đấu trường</div><h1>🏆 Đấu trường</h1>
  <p style="color:var(--mute)">Ba trò chơi thi đua chơi trên điện thoại: tính giờ, trả lời nhanh được thêm điểm, có bảng xếp hạng. Người tổ chức mở phòng, người chơi nhập mã PIN để vào.</p>
  <div class="card th-join"><b>Vào phòng thi</b><input id="jpin" class="fld" inputmode="numeric" maxlength="6" placeholder="Mã PIN"><button class="btn" id="jgo">Vào</button></div>
  <div class="grid g3" style="margin-top:16px">${['gv', 'hs', 'doi'].map(k => { const g = THI[k]; return `<div class="card th-card"><span class="ic">${g.icon}</span><h3>${g.title}</h3><p>${g.desc}</p><div class="th-btns">${k === 'doi'
    ? `<a class="btn" href="#/thi/doi/mot">Chơi trên 1 máy (quản trò bấm điểm)</a><a class="btn ghost" href="#/thi/doi/host">Thi trực tiếp: mỗi đội 1 điện thoại</a>`
    : `<a class="btn" href="#/thi/${k}/solo">Chơi một mình</a><a class="btn ghost" href="#/thi/${k}/host">Tổ chức thi trực tiếp</a>`}</div>${k !== 'doi' && Store.d.games['thi_' + k] ? `<span class="chip">Kỉ lục: ${Store.d.games['thi_' + k]} điểm</span>` : ''}</div>`; }).join('')}</div>
  ${THI_LIVE ? '' : liveNote()}`);
  $('#jgo').onclick = () => { const p = $('#jpin').value.trim(); if (/^\d{4,6}$/.test(p)) go('/thi/vao/' + p); };
  $('#jpin').onkeydown = e => { if (e.key === 'Enter') $('#jgo').click(); };
}

/* ---------- 1. Chơi một mình (gv, hs) ---------- */
function thiSolo(k) {
  const g = THI[k]; let i = 0, score = 0, streak = 0, right = 0, stopT = () => {}; const log = [];
  thiStop = () => stopT();
  function show() {
    const q = g.qs[i], t0 = Date.now();
    render(`${head(g)}<div class="card th-play"><div class="th-hud"><span>Câu ${i + 1}/${g.qs.length}</span><span>⏱ <b id="tsec">${g.T}</b> s</span><span>🔥 ${streak}</span><span>⭐ ${score}</span></div>${tbar()}<div class="th-q">${q.q}</div>${optBtns(q)}<div id="fb"></div></div>`);
    const done = c => {
      stopT(); const ms = Date.now() - t0, ok = c === q.a; streak = ok ? streak + 1 : 0; const p = pts(ok, ms, g.T, streak); score += p; if (ok) right++; log.push({ c, ok });
      $$('.th-opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); else if (j === c) b.classList.add('wrong'); });
      $('#fb').innerHTML = `<div class="th-fb ${ok ? 'ok' : 'bad'}"><b>${ok ? `Chính xác! +${p}` : c === -1 ? 'Hết giờ!' : 'Chưa đúng'}</b>${ok && streak >= 2 ? ` · chuỗi ${streak} câu đúng 🔥` : ''}<p>${q.e}</p></div><button class="btn" id="nx">${i + 1 < g.qs.length ? 'Câu tiếp →' : 'Xem kết quả'}</button>`;
      $('#nx').onclick = () => { i++; i < g.qs.length ? show() : end(); };
    };
    $$('.th-opt').forEach(b => b.onclick = () => done(+b.dataset.o));
    stopT = runTimer(g.T, () => done(-1), t0);
  }
  function end() {
    const key = 'thi_' + k, best = Store.d.games[key] || 0, rec = score > best; if (rec) { Store.d.games[key] = score; Store.save(); }
    render(`${head(g)}<div class="card th-end"><div class="th-big">${score}</div><p>điểm · đúng <b>${right}/${g.qs.length}</b> câu${rec ? ' · <b style="color:var(--ok)">Kỉ lục mới!</b>' : ` · kỉ lục: ${best}`}</p>
    <ol class="th-rev">${g.qs.map((q, j) => `<li class="${log[j].ok ? 'ok' : 'bad'}">${q.q}<br><small>Đáp án: <b>${'ABCD'[q.a]}. ${q.o[q.a]}</b> · ${q.e}</small></li>`).join('')}</ol>
    <div class="pager"><a class="btn ghost" href="#/thi">← Đấu trường</a><button class="btn" id="again">Chơi lại</button></div></div>`);
    $('#again').onclick = () => thiSolo(k);
  }
  show();
}

/* ---------- Tính điểm ---------- */
function soloBoard(R, g) { // gv, hs: điểm từng người
  const pl = R.pl || {}, sc = {}; Object.keys(pl).forEach(p => sc[p] = 0);
  Object.values(R.a || {}).forEach(qa => Object.entries(qa || {}).forEach(([p, v]) => { if (p in sc) sc[p] += v.p || 0; }));
  return Object.entries(sc).map(([p, s]) => ({ p, n: pl[p].n, s })).sort((x, y) => y.s - x.s);
}
function teamAns(R, i) { // câu trả lời đầu tiên của mỗi đội
  const out = {}; Object.entries((R.a || {})[i] || {}).forEach(([p, v]) => { const tm = (R.pl || {})[p]?.tm; if (tm === undefined) return; if (!out[tm] || v.ms < out[tm].ms) out[tm] = v; }); return out;
}
function teamScores(R, upto) { // điểm 4 đội và chi tiết từng câu (tính đến câu upto, đã công bố)
  const sc = [0, 0, 0, 0], det = {}; const q = THI.doi.qs;
  for (let i = 0; i <= upto; i++) {
    const r = roundOf(i), A = teamAns(R, i), d = [0, 0, 0, 0];
    const ok = [0, 1, 2, 3].filter(t => A[t] && A[t].c === q[i].a).sort((x, y) => A[x].ms - A[y].ms);
    if (r.id === 'kd') { ok.forEach(t => d[t] += 10); if (ok.length) d[ok[0]] += 5; }
    if (r.id === 'cn') ok.forEach(t => d[t] += 10);
    if (r.id === 'tt') ok.forEach((t, j) => d[t] += [40, 30, 20, 10][j]);
    if (r.id === 'vd') [0, 1, 2, 3].forEach(t => { const s = ((R.stk || {})[i] || {})[t] || { v: 10, s: false }; if (ok.includes(t)) d[t] += s.v * (s.s ? 2 : 1); else if (s.s) d[t] -= s.v; });
    d.forEach((x, t) => sc[t] += x); det[i] = d;
    if (i === 5 && R.kwok) [0, 1, 2, 3].forEach(t => { if (R.kwok[t]) { sc[t] += 30; det.kw = det.kw || [0, 0, 0, 0]; det.kw[t] = 30; } });
  }
  return { sc, det };
}
const MAXH = 290;
function mountain(sc) { // ngọn núi với 4 người leo
  const P = [[20, 225], [110, 200], [80, 165], [190, 140], [150, 105], [250, 80], [215, 48], [300, 22]];
  const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(l); tot += l; }
  const at = f => { let d = Math.max(0, Math.min(1, f)) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const u = d / L[i]; return [P[i][0] + u * (P[i + 1][0] - P[i][0]), P[i][1] + u * (P[i + 1][1] - P[i][1])]; } d -= L[i]; } return P[P.length - 1]; };
  return `<svg class="th-mt" viewBox="0 0 400 240" role="img" aria-label="Ngọn núi và vị trí 4 đội">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#eef7ff"/></linearGradient></defs>
  <rect width="400" height="240" fill="url(#sky)"/><circle cx="352" cy="44" r="20" fill="#fde68a"/>
  <polygon points="0,240 300,14 400,240" fill="#64748b"/><polygon points="300,14 262,52 282,48 300,62 318,46 334,56" fill="#fff"/>
  <polygon points="0,240 120,150 220,240" fill="#475569" opacity=".55"/><rect y="226" width="400" height="14" fill="#65a30d"/>
  <polyline points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fef3c7" stroke-width="3" stroke-dasharray="6 5"/>
  <line x1="300" y1="22" x2="300" y2="2" stroke="#1e293b" stroke-width="2"/><polygon points="300,2 322,8 300,14" fill="#facc15"/>
  ${sc.map((s, t) => { const [x, y] = at(s / MAXH); const dx = (t - 1.5) * 9; return `<g transform="translate(${x + dx},${y - 6})"><circle r="9" fill="${TEAMS[t].c}" stroke="#fff" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${t + 1}</text></g>`; }).join('')}</svg>`;
}
const teamTable = (sc, d) => `<div class="th-teams">${TEAMS.map((T, t) => `<div style="--tc:${T.c}"><b>${T.n}</b><span>${sc[t]}</span>${d ? `<small>${d[t] > 0 ? '+' : ''}${d[t]}</small>` : ''}</div>`).join('')}</div>`;

/* ---------- 2. Người tổ chức (phòng thi) ---------- */
async function thiHost(k, live) {
  const g = THI[k], team = k === 'doi';
  if (live && !THI_LIVE) { render(head(g) + liveNote() + `<a class="btn ghost" href="#/thi">← Đấu trường</a>`); return; }
  let R = {}, pin = '', stopT = () => {}, unl = () => {}, timerFor = '', drawn = '';
  thiStop = () => { stopT(); unl(); };
  // ghi dữ liệu: trực tiếp -> lên máy chủ; một máy -> vào bộ nhớ rồi vẽ lại
  const set = async (path, v) => {
    if (live) { try { await Net.put(pin + '/' + path, v); } catch (e) { const s = $('#netst'); if (s) s.textContent = '⚠ ' + e.message; } }
    else { const ks = path.split('/'); let o = R; ks.slice(0, -1).forEach(x => { o[x] = o[x] && typeof o[x] === 'object' ? o[x] : {}; o = o[x]; }); if (v === null) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = v; draw(); }
  };
  const players = () => Object.entries(R.pl || {});
  const expected = () => team ? new Set(players().map(([, v]) => v.tm)).size : players().length;
  const answered = i => team ? Object.keys(teamAns(R, i)).length : Object.keys((R.a || {})[i] || {}).length;
  const start = i => { const r = team ? roundOf(i) : null; if (team && r.id === 'vd' && !(R.stk || {})[i]) return set('st', { ph: 'stk', i }); set('st', { ph: 'q', i, t: Date.now() }); };
  function next() {
    const i = R.st.i;
    if (team && i === 5 && !R.kwdone) { set('kwdone', true); return set('st', { ph: 'kw', i }); }
    if (i + 1 >= g.qs.length) return set('st', { ph: 'end', i });
    const r = team && roundOf(i + 1); if (team && roundOf(i) !== r) return set('st', { ph: 'round', i: i + 1 });
    start(i + 1);
  }
  function draw() {
    const st = R.st || { ph: 'lobby', i: 0 }, i = st.i, q = g.qs[i];
    if (timerFor !== st.ph + i) { stopT(); stopT = () => {}; }
    let body = '';
    if (st.ph === 'lobby') {
      const ps = players();
      body = live ? `<div class="th-pin"><small>Mã PIN</small><b>${pin}</b><span>Mở app → Trò chơi → Đấu trường → nhập mã PIN<br><code>${THI_APP}#thi-vao-${pin}</code></span></div>
        <p><b>${ps.length}</b> ${team ? 'điện thoại đã vào' : 'người chơi đã vào'}:</p><div class="th-names">${ps.map(([, v]) => `<span${team ? ` style="background:${TEAMS[v.tm].c};color:#fff"` : ''}>${escT(v.n)}${team ? ` · ${TEAMS[v.tm].n}` : ''}</span>`).join('') || '<i>Đang chờ…</i>'}</div>`
        : `<p>4 đội ngồi theo nhóm. Quản trò đọc câu hỏi, các đội giơ thẻ hoặc hô đáp án; quản trò bấm đáp án của từng đội <b>theo thứ tự đội trả lời trước</b>.</p>${teamTable([0, 0, 0, 0])}`;
      body += team ? `<div class="th-rules">${ROUNDS.map(r => `<p><b>${r.name}</b> (câu ${r.qs[0] + 1}–${r.qs[r.qs.length - 1] + 1}): ${r.rule}</p>`).join('')}</div>` : '';
      body += `<button class="btn" id="go"${live && !ps.length ? ' disabled' : ''}>Bắt đầu ▶</button>`;
    }
    else if (st.ph === 'round') { const r = roundOf(i); body = `<div class="th-round"><h2>${r.name}</h2><p>${r.rule}</p></div>${mountain(teamScores(R, i - 1).sc)}<button class="btn" id="go2">Bắt đầu vòng ▶</button>`; }
    else if (st.ph === 'stk') {
      const S = (R.stk || {})[i] || {}, used = t => Object.entries(R.stk || {}).some(([j, s]) => +j !== i && s[t] && s[t].s);
      body = `<div class="th-round"><h2>${roundOf(i).name} · Câu ${i + 1}</h2><p>Mỗi đội chọn gói điểm${live ? ' trên điện thoại của đội' : ''}. Ngôi sao hy vọng: đúng nhân đôi, sai bị trừ điểm gói.</p></div>
      <div class="th-stk">${TEAMS.map((T, t) => { const s = S[t] || {}; return `<div style="--tc:${T.c}"><b>${T.n}</b>${live ? `<span>${s.v ? `Gói ${s.v}${s.s ? ' ⭐' : ''}` : 'đang chọn…'}</span>` : `${[10, 20, 30].map(v => `<button class="btn sm${s.v === v ? '' : ' ghost'}" data-t="${t}" data-v="${v}">${v}</button>`).join('')}<button class="btn sm${s.s ? '' : ' ghost'}" data-t="${t}" data-s="1"${used(t) ? ' disabled title="Đã dùng ngôi sao"' : ''}>⭐</button>`}</div>`; }).join('')}</div>
      <button class="btn" id="go3">Hiện câu hỏi ▶</button>`;
    }
    else if (st.ph === 'q') {
      const r = team ? roundOf(i) : null, T = team ? r.T : g.T, A = team ? teamAns(R, i) : null;
      body = `<div class="th-hud"><span>${team ? r.name + ' · ' : ''}Câu ${i + 1}/${g.qs.length}</span><span>⏱ <b id="tsec">${T}</b> s</span><span>✋ ${answered(i)}/${expected() || (team ? 4 : 0)}</span></div>${tbar()}<div class="th-q">${q.q}</div>${optBtns(q, 0, 'show')}`;
      if (!live) body += `<div class="th-tap">${TEAMS.map((Tm, t) => `<div style="--tc:${Tm.c}"><b>${Tm.n}</b>${A[t] ? `<span>${'ABCD'[A[t].c]} · ${(A[t].ms / 1000).toFixed(1).replace('.', ',')} s</span>` : [0, 1, 2, 3].map(c => `<button class="btn sm ghost" data-t="${t}" data-c="${c}">${'ABCD'[c]}</button>`).join('')}</div>`).join('')}</div>`;
      body += `<button class="btn ghost" id="stop">Dừng, xem đáp án</button>`;
      if (timerFor !== st.ph + i) { timerFor = st.ph + i; stopT = runTimer(T + (live ? 1 : 0), () => { if (R.st.ph === 'q' && R.st.i === i) set('st', { ph: 'rev', i }); }, st.t || Date.now()); }
      if (live && expected() && answered(i) >= expected()) setTimeout(() => { if (R.st.ph === 'q' && R.st.i === i) set('st', { ph: 'rev', i }); }, 600);
    }
    else if (st.ph === 'rev') {
      const qa = (R.a || {})[i] || {}, cnt = [0, 0, 0, 0]; Object.values(team ? teamAns(R, i) : qa).forEach(v => { if (v.c >= 0) cnt[v.c]++; });
      const tot = Math.max(1, cnt.reduce((s, x) => s + x, 0));
      body = `<div class="th-q">${q.q}</div><div class="th-dist">${q.o.map((o, j) => `<div class="${j === q.a ? 'ok' : ''}"><span style="--oc:${OPC[j]}"><b>${'ABCD'[j]}</b> ${o}${j === q.a ? ' ✓' : ''}</span><i style="width:${cnt[j] / tot * 100}%;background:${OPC[j]}"></i><em>${cnt[j]}</em></div>`).join('')}</div><p class="th-expl">${q.e}</p>`;
      if (team) { const { sc, det } = teamScores(R, i); body += mountain(sc) + teamTable(sc, det[i]); }
      else body += `<h3>Bảng xếp hạng</h3><ol class="th-lb">${soloBoard(R, g).slice(0, 8).map(x => `<li><span>${escT(x.n)}</span><b>${x.s}</b></li>`).join('')}</ol>`;
      body += `<button class="btn" id="nx">${i + 1 < g.qs.length || (team && i === 5 && !R.kwdone) ? 'Tiếp tục ▶' : 'Kết thúc 🏁'}</button>`;
      if (team && i >= 3 && i <= 5) body += `<div class="note tip">🔑 Mở ${KW.hints[i - 3]}</div>`;
    }
    else if (st.ph === 'kw') {
      const G = R.kw || {}, ok = R.kwok || {};
      body = `<div class="th-round"><h2>🔑 Đoán từ khóa</h2><p>Từ khóa gồm ${KW.len}. Đoán đúng +30 điểm.</p>${KW.hints.map(h => `<p class="note tip" style="margin:6px 0">${h}</p>`).join('')}</div>
      <div class="th-stk">${TEAMS.map((T, t) => { const gu = Object.entries(G).filter(([p]) => (R.pl[p] || {}).tm === t).map(([, v]) => v)[0]; return `<div style="--tc:${T.c}"><b>${T.n}</b>${live ? `<span>${gu ? escT(gu) + (ok[t] ? ' ✓' : ' ✗') : 'đang nghĩ…'}</span>` : `<button class="btn sm${ok[t] ? '' : ' ghost'}" data-k="${t}">${ok[t] ? 'Đúng ✓' : 'Bấm nếu đoán đúng'}</button>`}</div>`; }).join('')}</div>
      <button class="btn" id="kwend">Công bố từ khóa ▶</button>`;
    }
    else if (st.ph === 'kwrev') { const { sc } = teamScores(R, 5); body = `<div class="th-round"><h2>Từ khóa: ${KW.ans}</h2></div>${mountain(sc)}${teamTable(sc, teamScores(R, 5).det.kw || [0, 0, 0, 0])}<button class="btn" id="nx2">Tiếp tục ▶</button>`; }
    else if (st.ph === 'end') {
      if (team) { const { sc } = teamScores(R, g.qs.length - 1), rk = [0, 1, 2, 3].sort((x, y) => sc[y] - sc[x]); body = `<div class="th-round"><h2>🏁 ${TEAMS[rk[0]].n} chinh phục đỉnh núi!</h2></div>${mountain(sc)}<ol class="th-lb">${rk.map(t => `<li style="--tc:${TEAMS[t].c}"><span>${TEAMS[t].n}</span><b>${sc[t]}</b></li>`).join('')}</ol>`; }
      else { const B = soloBoard(R, g); body = `<div class="th-podium">${[1, 0, 2].map(j => B[j] ? `<div class="p${j + 1}"><span>${escT(B[j].n)}</span><b>${B[j].s}</b><i>${j + 1}</i></div>` : '').join('')}</div><ol class="th-lb">${B.map(x => `<li><span>${escT(x.n)}</span><b>${x.s}</b></li>`).join('')}</ol>`; }
      body += `<a class="btn ghost" href="#/thi">← Đấu trường</a>`;
    }
    const ae = document.activeElement && document.activeElement.id, y = scrollY, same = drawn === st.ph + i; drawn = st.ph + i;
    render(`${head(g, live ? `Phòng ${pin} · người tổ chức` : 'Chơi trên 1 máy')}<div class="card th-play" id="host">${body}<p id="netst" class="th-net"></p></div>`);
    if (same) scrollTo(0, y);
    if (ae && $('#' + ae)) $('#' + ae).focus();
    const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
    on('go', () => team ? set('st', { ph: 'round', i: 0 }) : start(0));
    on('go2', () => start(i));
    on('go3', () => { if (!live) { const S = (R.stk || {})[i] || {}; TEAMS.forEach((T, t) => { if (!S[t]) S[t] = { v: 10, s: false }; }); R.stk = R.stk || {}; R.stk[i] = S; set('stk/' + i, S); } set('st', { ph: 'q', i, t: Date.now() }); });
    on('stop', () => set('st', { ph: 'rev', i }));
    on('nx', next);
    on('nx2', () => { set('st', { ph: 'round', i: 6 }); });
    on('kwend', () => set('st', { ph: 'kwrev', i }));
    $$('#host [data-c]').forEach(b => b.onclick = () => set(`a/${i}/t${b.dataset.t}`, { c: +b.dataset.c, ms: Date.now() - (R.st.t || Date.now()) }));
    $$('#host [data-v]').forEach(b => b.onclick = () => { const t = b.dataset.t, s = ((R.stk || {})[i] || {})[t] || { v: 10, s: false }; set(`stk/${i}/${t}`, { v: +b.dataset.v, s: !!s.s }); });
    $$('#host [data-s]').forEach(b => b.onclick = () => { const t = b.dataset.t, s = ((R.stk || {})[i] || {})[t] || { v: 10, s: false }; set(`stk/${i}/${t}`, { v: s.v, s: !s.s }); });
    $$('#host [data-k]').forEach(b => b.onclick = () => { const t = b.dataset.k; set('kwok/' + t, !(R.kwok || {})[t]); });
  }
  if (live) {
    render(head(g) + '<div class="card">Đang tạo phòng…</div>');
    try {
      for (let n = 0; n < 5; n++) { const p = String(100000 + Math.floor(Math.random() * 900000)); if (!(await Net.get(p + '/meta'))) { pin = p; break; } }
      if (!pin) throw new Error('Không tạo được mã phòng');
      await Net.put(pin, { meta: { g: k, at: Date.now() }, st: { ph: 'lobby', i: 0 } });
    } catch (e) { render(head(g) + `<div class="card"><p>Không kết nối được máy chủ trò chơi: ${escT(e.message)}</p><a class="btn" href="#/thi">← Đấu trường</a></div>`); return; }
    unl = Net.listen(pin, t => { R = t; draw(); });
  } else {
    R = { meta: { g: k }, st: { ph: 'lobby', i: 0 }, pl: Object.fromEntries(TEAMS.map((T, t) => ['t' + t, { n: T.n, tm: t }])) };
    draw();
  }
}

/* ---------- 3. Người chơi vào phòng bằng điện thoại ---------- */
function thiJoin(pin) {
  if (!THI_LIVE) { render(`<div class="crumb"><a href="#/thi">Đấu trường</a> › Vào phòng</div><h1>🎮 Vào phòng thi</h1>${liveNote()}`); return; }
  const me = SS.get('thi_' + pin);
  if (!pin || !me) return joinForm(pin);
  let R = {}, unl = () => {}, stopT = () => {}, seen = '', t0 = 0, kwSent = false, drawn = '';
  thiStop = () => { unl(); stopT(); };
  render(`<div class="card">Đang kết nối phòng ${pin}…</div>`);
  unl = Net.listen(pin, t => { R = t; draw(); });
  function draw() {
    const k = (R.meta || {}).g, g = THI[k]; if (!g) { render(`<div class="card">Không tìm thấy phòng ${escT(pin)}. <a href="#/thi">Quay lại</a></div>`); return; }
    const P = (R.pl || {})[me]; if (!P) return;
    const team = k === 'doi', st = R.st || {}, i = st.i, q = g.qs[i], key = st.ph + i;
    if (seen !== key) { seen = key; stopT(); stopT = () => {}; t0 = Date.now(); }
    const tag = team ? `<span class="th-tag" style="background:${TEAMS[P.tm].c}">${TEAMS[P.tm].n}</span>` : `<span class="th-tag">${escT(P.n)}</span>`;
    const myA = ((R.a || {})[i] || {})[me], tA = team ? teamAns(R, i)[P.tm] : myA;
    let my = 0; if (!team) my = Object.values(R.a || {}).reduce((s, qa) => s + ((qa || {})[me]?.p || 0), 0);
    const sc = team ? teamScores(R, st.ph === 'q' || st.ph === 'stk' ? i - 1 : i).sc : null;
    let body = '';
    if (st.ph === 'lobby') body = `<div class="th-wait">✅ Đã vào phòng <b>${escT(pin)}</b><br>Chờ người tổ chức bắt đầu…</div>`;
    else if (st.ph === 'round') { const r = roundOf(i); body = `<div class="th-round"><h2>${r.name}</h2><p>${r.rule}</p></div>`; }
    else if (st.ph === 'stk') {
      const S = ((R.stk || {})[i] || {})[P.tm], used = Object.entries(R.stk || {}).some(([j, s]) => +j !== i && s[P.tm] && s[P.tm].s);
      body = `<div class="th-round"><h2>Câu ${i + 1}: chọn gói điểm</h2></div><div class="th-pick">${[10, 20, 30].map(v => `<button class="btn${S && S.v === v ? '' : ' ghost'}" data-v="${v}">${v}</button>`).join('')}</div>
      <button class="btn${S && S.s ? '' : ' ghost'}" id="star"${used ? ' disabled' : ''}>⭐ Ngôi sao hy vọng${used ? ' (đã dùng)' : ''}</button>`;
    }
    else if (st.ph === 'q') {
      const T = team ? roundOf(i).T : g.T;
      body = tA ? `<div class="th-wait">✋ ${team && !myA ? 'Đồng đội đã trả lời' : 'Đã gửi đáp án'}: <b>${'ABCD'[tA.c]}</b><br>Chờ công bố…</div>`
        : `<div class="th-hud"><span>Câu ${i + 1}/${g.qs.length}</span><span>⏱ <b id="tsec">${T}</b> s</span></div>${tbar()}<div class="th-q">${q.q}</div>${optBtns(q)}`;
      if (!tA && !stopT.on) { stopT = runTimer(T, () => {}, t0); stopT.on = 1; }
    }
    else if (st.ph === 'rev' || st.ph === 'end' || st.ph === 'kwrev') {
      if (st.ph === 'rev') { const ok = tA && tA.c === q.a; body = `<div class="th-fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Chính xác!' : tA ? 'Chưa đúng' : 'Không trả lời'}</b>${!team && myA ? ` +${myA.p}` : ''}<p>Đáp án: <b>${'ABCD'[q.a]}. ${q.o[q.a]}</b><br>${q.e}</p></div>`; }
      if (st.ph === 'kwrev') body = `<div class="th-round"><h2>Từ khóa: ${KW.ans}</h2><p>${(R.kwok || {})[P.tm] ? 'Đội em đoán đúng, +30!' : 'Đội em chưa đoán đúng.'}</p></div>`;
      if (st.ph === 'end') body = `<div class="th-round"><h2>🏁 Kết thúc</h2></div>`;
      if (team) body += mountain(sc) + teamTable(sc);
      else { const B = soloBoard(R, g), rk = B.findIndex(x => x.p === me) + 1; body += `<div class="th-me"><span>Điểm của em</span><b>${my}</b><span>Hạng <b>${rk}</b>/${B.length}</span></div>`; }
    }
    else if (st.ph === 'kw') {
      const mine = Object.entries(R.kw || {}).find(([p]) => (R.pl[p] || {}).tm === P.tm);
      body = `<div class="th-round"><h2>🔑 Đoán từ khóa</h2><p>${KW.len}</p>${KW.hints.map(h => `<p class="note tip" style="margin:6px 0">${h}</p>`).join('')}</div>` + (mine || kwSent ? `<div class="th-wait">Đội đã gửi: <b>${escT(mine ? mine[1] : '')}</b></div>` : `<input id="kwin" class="fld" maxlength="30" placeholder="Từ khóa"><button class="btn" id="kwgo">Gửi</button>`);
    }
    const typed = $('#kwin') ? $('#kwin').value : '', foc = document.activeElement && document.activeElement.id === 'kwin', y = scrollY, same = drawn === key; drawn = key;
    render(`<div class="th-phone">${tag}<p id="netst" class="th-net"></p>${body}</div>`);
    if (same) scrollTo(0, y);
    if ($('#kwin')) { $('#kwin').value = typed; if (foc) $('#kwin').focus(); }
    $$('.th-opt').forEach(b => b.onclick = async () => {
      if (((R.a || {})[i] || {})[me]) return; const c = +b.dataset.o, ms = Date.now() - t0, ok = c === q.a;
      let streak = 0; for (let j = i - 1; j >= 0; j--) { const v = ((R.a || {})[j] || {})[me]; if (v && v.c === g.qs[j].a) streak++; else break; }
      $$('.th-opt').forEach(x => x.disabled = true); b.classList.add('sel');
      try { await Net.put(`${pin}/a/${i}/${me}`, { c, ms, p: team ? 0 : pts(ok, ms, g.T, ok ? streak + 1 : 0) }); } catch (e) { $('#netst').textContent = '⚠ Gửi chưa được, bấm lại'; $$('.th-opt').forEach(x => x.disabled = false); }
    });
    $$('.th-pick [data-v]').forEach(b => b.onclick = () => { const S = ((R.stk || {})[i] || {})[P.tm] || { s: false }; Net.put(`${pin}/stk/${i}/${P.tm}`, { v: +b.dataset.v, s: !!S.s }); });
    const sb = $('#star'); if (sb) sb.onclick = () => { const S = ((R.stk || {})[i] || {})[P.tm] || { v: 10, s: false }; Net.put(`${pin}/stk/${i}/${P.tm}`, { v: S.v || 10, s: !S.s }); };
    const kg = $('#kwgo'); if (kg) kg.onclick = async () => {
      const v = $('#kwin').value.trim(); if (!v) return; kwSent = true;
      const norm = v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'D').replace(/[^a-z]/gi, '').toUpperCase();
      await Net.put(`${pin}/kw/${me}`, v); if (norm === KW.key) await Net.put(`${pin}/kwok/${P.tm}`, true); draw();
    };
  }
}
async function joinForm(pin) {
  render(`<div class="crumb"><a href="#/thi">Đấu trường</a> › Vào phòng</div><h1>🎮 Vào phòng thi</h1><div class="card th-phone">
  <label class="pf"><span>Mã PIN</span><input id="jp" class="fld" inputmode="numeric" maxlength="6" value="${escT(pin)}"></label>
  <label class="pf"><span>Biệt danh</span><input id="jn" class="fld" maxlength="20" placeholder="Tên hiển thị trên bảng xếp hạng"></label>
  <div id="jt"></div><button class="btn" id="jok">Vào phòng</button><p id="jerr" style="color:var(--bad)"></p></div>`);
  let tm = -1;
  const check = async () => {
    const p = $('#jp').value.trim(); if (!/^\d{6}$/.test(p)) { $('#jt').innerHTML = ''; return null; }
    try { const m = await Net.get(p + '/meta'); if (!m) { $('#jerr').textContent = 'Không có phòng này.'; return null; } $('#jerr').textContent = '';
      if (m.g === 'doi' && !$('#jt').innerHTML) { $('#jt').innerHTML = `<p style="margin:8px 0 4px"><b>Chọn đội</b></p><div class="th-pick">${TEAMS.map((T, t) => `<button class="btn ghost" data-tm="${t}" style="border-color:${T.c};color:${T.c}">${T.n}</button>`).join('')}</div>`; $$('[data-tm]').forEach(b => b.onclick = () => { tm = +b.dataset.tm; $$('[data-tm]').forEach(x => { x.style.background = x === b ? TEAMS[tm].c : ''; x.style.color = x === b ? '#fff' : TEAMS[+x.dataset.tm].c; }); }); }
      return m; } catch (e) { $('#jerr').textContent = 'Không kết nối được máy chủ.'; return null; }
  };
  $('#jp').oninput = check; if (pin) check();
  $('#jok').onclick = async () => {
    const m = await check(); const n = $('#jn').value.trim(); if (!m) return; if (!n) { $('#jerr').textContent = 'Em nhập biệt danh.'; return; }
    if (m.g === 'doi' && tm < 0) { $('#jerr').textContent = 'Em chọn đội.'; return; }
    const p = $('#jp').value.trim(), id = newPid();
    try { await Net.put(`${p}/pl/${id}`, m.g === 'doi' ? { n, tm } : { n }); SS.set('thi_' + p, id); go('/thi/vao/' + p); } catch (e) { $('#jerr').textContent = 'Chưa vào được, thử lại.'; }
  };
}

/* ---------- Giao diện ---------- */
(function () {
  const s = document.createElement('style');
  s.textContent = `.th-card{display:flex;flex-direction:column;gap:8px}.th-card .ic{font-size:38px}.th-card h3{margin:0}.th-card p{margin:0;color:var(--mute);font-size:14px;flex:1}
.th-btns{display:flex;flex-direction:column;gap:8px}.th-btns .btn{justify-content:center}
.th-join{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.th-join input{max-width:160px;font-size:20px;letter-spacing:3px;text-align:center}
.th-play,.th-phone{max-width:760px;margin:0 auto}.th-phone{padding:14px}
.th-hud{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:700;color:var(--mute)}
.th-tbar{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:8px 0 14px}.th-tbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#f59e0b,#16a34a);transition:width .2s linear}
.th-q{font-size:clamp(19px,4.6vw,26px);font-weight:700;line-height:1.35;margin:6px 0 16px}
.th-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:520px){.th-opts{grid-template-columns:1fr}}
.th-opt{display:flex;gap:10px;align-items:center;min-height:64px;padding:12px 14px;border:0;border-radius:14px;background:var(--oc);color:#fff;font:inherit;font-size:17px;font-weight:600;text-align:left;cursor:pointer;box-shadow:0 4px 0 #0003}
.th-opt b{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:10px;background:#fff3}
.th-opt:disabled{cursor:default;opacity:.55}.th-opt.right{opacity:1;outline:4px solid #22c55e}.th-opt.wrong{opacity:1;outline:4px solid #111;filter:grayscale(.6)}.th-opt.sel{opacity:1;outline:4px solid #fff;box-shadow:0 0 0 7px var(--oc)}
.th-opts.show .th-opt{opacity:1}
.th-fb{margin:14px 0;padding:12px 14px;border-radius:12px}.th-fb.ok{background:var(--okbg)}.th-fb.bad{background:var(--badbg)}.th-fb b{font-size:20px}.th-fb p{margin:6px 0 0}
.th-end{text-align:center}.th-big{font-size:64px;font-weight:800;color:var(--brand);line-height:1}
.th-rev{text-align:left;padding-left:20px}.th-rev li{margin:8px 0}.th-rev li.ok::marker{color:var(--ok)}.th-rev li.bad::marker{color:var(--bad)}.th-rev small{color:var(--mute)}
.th-pin{text-align:center;padding:16px;border-radius:16px;background:linear-gradient(135deg,var(--brand),var(--brand2));color:#fff}.th-pin b{display:block;font-size:clamp(44px,12vw,72px);letter-spacing:8px;line-height:1.1}.th-pin code{color:#fff;word-break:break-all;font-size:13px}
.th-names{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}.th-names span{padding:4px 10px;border-radius:99px;background:var(--line);font-weight:600}
.th-rules{font-size:14px;color:var(--mute);margin:10px 0}.th-rules p{margin:4px 0}
.th-round{text-align:center}.th-round h2{margin:6px 0}.th-round p{color:var(--mute)}
.th-mt{display:block;width:100%;max-width:560px;margin:10px auto;border-radius:14px}
.th-teams{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:8px 0 14px}.th-teams div{border-radius:12px;background:var(--tc);color:#fff;padding:8px;text-align:center}.th-teams b{display:block;font-size:13px}.th-teams span{font-size:26px;font-weight:800}.th-teams small{display:block}
.th-tap,.th-stk{display:grid;gap:8px;margin:14px 0}.th-tap>div,.th-stk>div{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px;border-left:6px solid var(--tc);border-radius:10px;background:var(--bg)}.th-tap b,.th-stk b{min-width:84px}.th-tap .btn,.th-stk .btn{min-width:44px;justify-content:center}
.th-dist div{display:grid;grid-template-columns:minmax(0,1fr) 30%;gap:8px;align-items:center;margin:6px 0;position:relative}.th-dist span{font-weight:600}.th-dist span b{color:var(--oc)}.th-dist i{height:22px;border-radius:6px;display:block;min-width:3px}.th-dist em{position:absolute;right:4px;font-style:normal;font-weight:800}.th-dist .ok span{color:var(--ok)}
.th-expl{color:var(--mute)}
.th-lb{padding-left:22px}.th-lb li{display:flex;justify-content:space-between;padding:6px 10px;margin:4px 0;border-radius:10px;background:var(--bg);border-left:6px solid var(--tc,var(--brand))}
.th-podium{display:flex;justify-content:center;align-items:flex-end;gap:8px;margin:10px 0}.th-podium div{display:flex;flex-direction:column;align-items:center;width:30%;max-width:150px}.th-podium span{font-weight:700;text-align:center;word-break:break-word}.th-podium i{display:grid;place-items:center;width:100%;color:#fff;font-style:normal;font-size:28px;font-weight:800;border-radius:10px 10px 0 0}
.th-podium .p1 i{height:120px;background:#eab308}.th-podium .p2 i{height:86px;background:#94a3b8}.th-podium .p3 i{height:60px;background:#b45309}
.th-tag{display:inline-block;padding:4px 12px;border-radius:99px;background:var(--brand);color:#fff;font-weight:700;margin-bottom:8px}
.th-wait{text-align:center;font-size:20px;padding:30px 10px}
.th-me{display:flex;justify-content:space-around;align-items:center;gap:8px;padding:14px;border-radius:14px;background:var(--bg);text-align:center}.th-me b{font-size:30px;color:var(--brand)}
.th-pick{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.th-pick .btn{flex:1;justify-content:center;min-height:48px;font-size:18px}
.th-phone .fld{font-size:16px;width:100%;margin:6px 0 10px}.th-net{color:var(--bad);font-size:13px;min-height:1em;margin:4px 0}
@media (prefers-reduced-motion:reduce){.th-tbar i{transition:none}}`;
  document.head.appendChild(s);
})();

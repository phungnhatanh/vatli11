/* Trang Ôn tập & đề kiểm tra: làm bài trực tuyến, chấm tự động, lời giải; tài liệu tải về; bài tóm tắt AI tiêu biểu (ẩn danh). */
const EXSHORT = { on1: 'Ôn 1', on2: 'Ôn 2', th1: 'Ôn TH 1', th2: 'Ôn TH 2', tt01: 'Thử TT01' };
const exName = id => { const e = EXAMS.find(x => 'ex:' + x.id === id); return e ? 'Đề ' + (EXSHORT[e.id] || e.id) : id; };
const DOCS = [
  { f: 'docs/on_de1.pdf', t: 'Đề ôn tập cuối HK1 – Đề số 1 (bản in cho học sinh)', k: 'PDF' },
  { f: 'docs/on_de2.pdf', t: 'Đề ôn tập cuối HK1 – Đề số 2 (bản in cho học sinh)', k: 'PDF' },
  { f: 'docs/th_de1.pdf', t: 'Ôn tập cuối HK1 lớp tích hợp – Đề 1 (bản in cho học sinh)', k: 'PDF' },
  { f: 'docs/th_de2.pdf', t: 'Ôn tập cuối HK1 lớp tích hợp – Đề 2 (bản in cho học sinh)', k: 'PDF' },
  { f: 'docs/kttx_8de.pdf', t: '8 đề kiểm tra thường xuyên HK1 (mã đề 2301–2308) kèm hướng dẫn tự sửa bài', k: 'PDF' },
  { f: 'docs/ai_huongdan.pdf', t: 'Hướng dẫn làm bài: dùng AI tóm tắt kiến thức Vật lí 11', k: 'PDF' }
];
/* Bài tóm tắt kiến thức bằng AI tiêu biểu (đã xóa họ tên, lớp, số thứ tự và điểm của học sinh). */
const AIEX = [
  { f: 'docs/ai_b1.pdf', les: '1.1', t: 'Bài 1: Dao động điều hòa' },
  { f: 'docs/ai_b3.pdf', les: '1.1', t: 'Bài 3: Vận tốc, gia tốc trong dao động điều hòa' },
  { f: 'docs/ai_b5.pdf', les: '1.3', t: 'Bài 5: Động năng, thế năng. Chuyển hóa năng lượng' },
  { f: 'docs/ai_b6.pdf', les: '1.4', t: 'Bài 6: Dao động tắt dần, cưỡng bức, cộng hưởng' },
  { f: 'docs/ai_b8.pdf', les: '2.1', t: 'Bài 8: Mô tả sóng' },
  { f: 'docs/ai_b11.pdf', les: '2.2', t: 'Bài 11: Sóng điện từ' },
  { f: 'docs/ai_b12.pdf', les: '2.3', t: 'Bài 12: Giao thoa sóng' },
  { f: 'docs/ai_b13.pdf', les: '2.4', t: 'Bài 13: Sóng dừng' }
];
function aiBlock(lessonId) {
  const xs = AIEX.filter(x => x.les === lessonId); if (!xs.length) return '';
  return `<section class="sec" id="sai"><div class="card ai-box"><h3 style="margin-top:0">⭐ Bài tóm tắt kiến thức bằng AI tiêu biểu</h3><p style="color:var(--mute);margin:4px 0 10px">Bài làm điểm cao của học sinh khối 11 (đã ẩn tên). Em xem để học cách tóm tắt: khái niệm, công thức, đồ thị, lỗi hay gặp, ví dụ.</p>${xs.map(x => `<a class="btn sm ghost" target="_blank" rel="noopener" href="${x.f}">📄 ${x.t}</a>`).join(' ')}</div></section>`;
}
const exCount = e => `${e.p1.length} trắc nghiệm · ${e.p2.length} đúng/sai · ${e.p3.length} ${e.p3.some(c => c.ans) ? 'trả lời ngắn' : 'tự luận'}`;
const exMax = e => e.p1.length * 0.25 + e.p2.length * 1 + e.p3.filter(c => c.ans).length * 0.5;
const tfPts = n => [0, 0.1, 0.25, 0.5, 1][n];
const nl = s => escH(s).replace(/\n/g, '<br>');
const num = s => { const v = parseFloat(String(s).trim().replace(/\s/g, '').replace(',', '.')); return isNaN(v) ? null : v; };
const saOk = (inp, ans) => { const x = num(inp), a = num(ans); if (x === null || a === null) return false; const m = /[.,](\d+)$/.exec(String(ans).trim()), d = m ? m[1].length : 0; return Math.abs(x - a) <= 0.5 * Math.pow(10, -d) + 1e-9; };
const fmt = x => String(Math.round(x * 100) / 100).replace('.', ',');

function pageExams() {
  const groups = [...new Set(EXAMS.map(e => e.grp))];
  const last = id => Store.d.tests.filter(t => t.ch === 'ex:' + id).slice(-1)[0];
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › Ôn tập & đề kiểm tra</div>
  <div class="lhead" style="--cc:#7c3aed"><h1>📝 Ôn tập & đề kiểm tra</h1><p>Các đề ôn tập và đề kiểm tra của thầy. Làm trực tuyến có tính giờ, hệ thống chấm phần trắc nghiệm và đúng/sai ngay; phần tự luận có lời giải chi tiết sau khi nộp.</p></div>
  ${groups.map(g => `<div class="sec-title"><h2>${g}</h2></div><div class="grid g2">${EXAMS.filter(e => e.grp === g).map(e => { const l = last(e.id); return `<div class="card ch-card" style="--cc:#7c3aed"><h3 style="margin:0">${e.title}</h3><p style="color:var(--mute);margin:6px 0">${exCount(e)} · ${e.time} phút</p>${l ? `<p style="margin:0 0 8px">Lần gần nhất: <b>${fmt(l.score)}/10</b> (đúng ${l.right}/${l.n} ý)</p>` : ''}<a class="btn" href="#/exam/${e.id}">${l ? 'Làm lại' : 'Bắt đầu làm bài'}</a></div>`; }).join('')}</div>`).join('')}
  ${typeof phieuSection === 'function' ? phieuSection() : ''}
  <div class="sec-title"><h2>📥 Tài liệu tải về</h2></div>
  <div class="card"><ul class="doclist">${DOCS.map(d => `<li><a target="_blank" rel="noopener" href="${d.f}">📄 ${d.t}</a> <small>(${d.k})</small></li>`).join('')}</ul></div>
  <div class="sec-title"><h2>⭐ Bài tóm tắt kiến thức bằng AI tiêu biểu</h2></div>
  <div class="card"><p style="color:var(--mute);margin-top:0">Mỗi bài học một bài có điểm cao nhất của học sinh khối 11. Đã xóa họ tên, lớp, số thứ tự và điểm. Các bài này cũng nằm trong trang bài học tương ứng.</p><ul class="doclist">${AIEX.map(x => `<li><a target="_blank" rel="noopener" href="${x.f}">📄 ${x.t}</a> <small>· <a href="#/lesson/${x.les}">Bài ${x.les}</a></small></li>`).join('')}</ul></div>`);
}

function pageExam(id) {
  const e = EXAMS.find(x => x.id === id); if (!e) return pageExams();
  const hist = Store.d.tests.filter(t => t.ch === 'ex:' + id).slice(-5).reverse();
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › <a href="#/exams">Ôn tập & đề kiểm tra</a> › ${e.title}</div>
  <div class="lhead" style="--cc:#7c3aed"><h1>📝 ${e.title}</h1><p>${exCount(e)} · ${e.time} phút</p></div>
  <div class="card" style="margin-top:18px"><h3>Lưu ý</h3><ul><li>Đồng hồ đếm ngược bắt đầu khi em bấm “Bắt đầu”. Hết giờ hệ thống tự nộp bài.</li><li><b>Cách tính điểm:</b> trắc nghiệm 0,25 điểm/câu; đúng/sai: đúng 1 ý được 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1,0 điểm${e.p3.some(c => c.ans) ? '; trả lời ngắn 0,5 điểm/câu' : ''}. Tổng điểm tự chấm tối đa <b>${fmt(exMax(e))}</b>.</li>${e.p3.some(c => c.ans) ? '' : '<li>Phần tự luận không chấm tự động: em làm ra giấy rồi đối chiếu lời giải sau khi nộp.</li>'}<li>Sau khi nộp em xem được đáp án và giải thích của từng câu.</li></ul><button class="btn" id="go">▶ Bắt đầu làm bài</button></div>
  ${hist.length ? `<div class="card" style="margin-top:16px"><h3>Các lần làm gần đây</h3><table class="hist"><tr><th>Thời điểm</th><th>Điểm (thang 10)</th><th>Đúng</th></tr>${hist.map(h => `<tr><td>${new Date(h.at).toLocaleString('vi-VN')}</td><td><b>${fmt(h.score)}</b></td><td>${h.right}/${h.n}</td></tr>`).join('')}</table></div>` : ''}`);
  $('#go').onclick = () => { if (profDone()) runExam(e); else profForm(() => runExam(e)); };
}

function exBody(e, st, rv) {
  const im = c => c.im ? `<img class="exim" src="${c.im}" alt="Hình minh họa" loading="lazy">` : '';
  const p1 = e.p1.map((c, i) => {
    const ok = rv && st.a1[i] === c.a;
    return `<div class="quiz-q ${rv ? (ok ? 'qok' : 'qno') : ''}" data-p="1" data-i="${i}"><div class="qt">Câu ${i + 1}. ${escH(c.q)}</div>${im(c)}<div class="opts">${c.o.map((o, j) => `<${rv ? 'div' : 'button'} class="opt ${rv ? (j === c.a ? 'right' : (j === st.a1[i] ? 'wrong' : '')) : (st.a1[i] === j ? 'sel' : '')}" data-j="${j}"><span class="k">${'ABCD'[j]}.</span><span>${escH(o)}${rv && j === c.a ? ' ✔' : (rv && j === st.a1[i] ? ' ✘ (em chọn)' : '')}</span></${rv ? 'div' : 'button'}>`).join('')}</div>${rv ? `<div class="expl show ${ok ? '' : 'bad'}">${st.a1[i] < 0 ? '⚠ Em chưa trả lời. ' : ''}<b>Giải thích:</b> ${escH(c.e)}</div>` : ''}</div>`;
  }).join('');
  const p2 = e.p2.map((c, i) => `<div class="quiz-q" data-p="2" data-i="${i}"><div class="qt">Câu ${i + 1}. ${escH(c.q)}</div>${im(c)}${c.s.map((s, j) => { const v = st.a2[i][j], ok = rv && v === s.a; return `<div class="tf-row ${rv ? (ok ? 'qok' : 'qno') : ''}" data-j="${j}"><div class="tf-t"><b>${'abcd'[j]})</b> ${escH(s.t)}</div><div class="tf-b">${[true, false].map(b => `<${rv ? 'span' : 'button'} class="opt tf ${rv ? (b === s.a ? 'right' : (v === b ? 'wrong' : '')) : (v === b ? 'sel' : '')}" data-v="${b ? 1 : 0}">${b ? 'Đúng' : 'Sai'}</${rv ? 'span' : 'button'}>`).join('')}</div>${rv ? `<div class="expl show ${ok ? '' : 'bad'}"><b>${s.a ? 'Đúng' : 'Sai'}.</b> ${v === null ? '⚠ Em chưa chọn. ' : ''}${escH(s.e)}</div>` : ''}</div>`; }).join('')}</div>`).join('');
  const sa = e.p3.some(c => c.ans);
  const p3 = e.p3.map((c, i) => {
    const solved = rv ? `<div class="expl show"><b>${c.ans ? 'Đáp án: ' + escH(c.ans) + '.' : 'Lời giải:'}</b> ${c.sol.map(x => `<div>${escH(x)}</div>`).join('')}</div>` : '';
    const field = c.ans ? (rv ? `<div class="tf-row ${saOk(st.a3[i], c.ans) ? 'qok' : 'qno'}">Em trả lời: <b>${escH(st.a3[i] || '(bỏ trống)')}</b></div>` : `<input class="fld sa" data-i="${i}" inputmode="decimal" placeholder="Nhập đáp án số…" value="${escH(st.a3[i])}">`) : '';
    return `<div class="quiz-q" data-p="3" data-i="${i}"><div class="qt">Câu ${i + 1}. ${nl(c.q)}</div>${im(c)}${field}${solved}</div>`;
  }).join('');
  return `<div class="sec-title"><h2>PHẦN I. Trắc nghiệm nhiều lựa chọn</h2></div>${p1}<div class="sec-title"><h2>PHẦN II. Trắc nghiệm đúng – sai</h2></div>${p2}<div class="sec-title"><h2>PHẦN III. ${sa ? 'Trả lời ngắn' : 'Tự luận'}</h2></div>${p3}`;
}

function runExam(e) {
  const st = { a1: e.p1.map(() => -1), a2: e.p2.map(() => [null, null, null, null]), a3: e.p3.map(() => '') };
  let left = e.time * 60, finished = false; const total = left;
  render(`<div class="timer"><span>⏱</span><span class="clock" id="clk"></span><span id="cnt" style="flex:1;color:var(--mute);font-size:14px"></span><button class="btn sm" id="sub">Nộp bài</button></div><div id="exbody">${exBody(e, st, false)}</div>`);
  const answered = () => st.a1.filter(x => x >= 0).length + st.a2.flat().filter(x => x !== null).length + st.a3.filter(x => x.trim()).length;
  const totalQ = () => e.p1.length + e.p2.length * 4 + e.p3.filter(c => c.ans).length;
  const cnt = () => { const c = $('#cnt'); if (c) c.textContent = `Đã trả lời ${answered()}/${totalQ() + (e.p3.some(c => c.ans) ? 0 : 0)} ý`; };
  const clock = () => { const m = Math.floor(left / 60), s = left % 60, el = $('#clk'); if (!el) return; el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); el.classList.toggle('low', left <= 60); };
  const body = $('#exbody');
  body.onclick = ev => {
    const o = ev.target.closest('.opt'); if (!o) return; const q = o.closest('.quiz-q'); if (!q) return; const i = +q.dataset.i;
    if (q.dataset.p === '1') { st.a1[i] = +o.dataset.j; $$('.opt', q).forEach(b => b.classList.toggle('sel', b === o)); }
    else if (q.dataset.p === '2') { const row = o.closest('.tf-row'), j = +row.dataset.j; st.a2[i][j] = o.dataset.v === '1'; $$('.opt', row).forEach(b => b.classList.toggle('sel', b === o)); }
    cnt();
  };
  body.oninput = ev => { const f = ev.target.closest('.sa'); if (f) { st.a3[+f.dataset.i] = f.value; cnt(); } };
  function finish(auto, forced) {
    if (finished) return;
    const miss = totalQ() - answered();
    if (!auto && !forced && miss > 0) { askYN(`Em còn ${miss} ý chưa trả lời. Vẫn nộp bài?`, () => finish(false, true)); return; }
    finished = true; clearInterval(timerHandle);
    let pts = 0, right = 0, n = 0;
    e.p1.forEach((c, i) => { n++; if (st.a1[i] === c.a) { pts += 0.25; right++; } });
    e.p2.forEach((c, i) => { let k = 0; c.s.forEach((s, j) => { n++; if (st.a2[i][j] === s.a) { k++; right++; } }); pts += tfPts(k); });
    e.p3.forEach((c, i) => { if (c.ans) { n++; if (saOk(st.a3[i], c.ans)) { pts += 0.5; right++; } } });
    const max = exMax(e), score = Math.round(pts / max * 1000) / 100, used = total - left;
    Store.d.tests.push({ ch: 'ex:' + e.id, score, right, n, at: Date.now(), used }); Store.save();
    render(`<div class="lhead" style="--cc:#7c3aed"><h1>${auto ? '⏰ Hết giờ! ' : ''}Kết quả: ${fmt(pts)}/${fmt(max)} điểm</h1><p>Đúng ${right}/${n} ý · quy về thang 10: <b>${fmt(score)}</b> · Thời gian làm bài ${Math.floor(used / 60)} phút ${used % 60} giây${Store.d.name ? ' · ' + escH(Store.d.name) : ''}</p>${e.p3.some(c => c.ans) ? '' : '<p>Phần tự luận không tính vào điểm tự chấm. Em đối chiếu lời giải ở Phần III bên dưới.</p>'}</div>
    <div class="card" style="margin:16px 0"><h3>📤 Gửi kết quả cho thầy</h3>${codeBox()}</div>${exBody(e, st, true)}
    <div class="pager"><a class="btn ghost" href="#/exams">← Các đề khác</a><button class="btn" onclick="go('/exam/${e.id}')">Làm lại</button></div>`); wireCode();
    Music.beep(score >= 5);
  }
  $('#sub').onclick = () => finish(false); clock(); cnt();
  timerHandle = setInterval(() => { left--; clock(); if (left <= 0) finish(true); }, 1000);
}

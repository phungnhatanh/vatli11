/* Đánh giá theo hướng PISA: hướng dẫn giáo viên + bộ câu hỏi PISA cho từng bài học Vật lí 11 (thang điểm 10). */
const PCOL = '#0d9488';
const COMP = { A: 'Giải thích hiện tượng', B: 'Thiết kế, đánh giá tìm hiểu & diễn giải dữ liệu', C: 'Tìm kiếm, đánh giá & dùng thông tin để quyết định' };
const CDO = { 1: 'Cấp độ 1: xác định vấn đề khoa học', 2: 'Cấp độ 2: giải thích hiện tượng', 3: 'Cấp độ 3: sử dụng bằng chứng khoa học' };
const KIND = { mc: 'Trắc nghiệm nhiều lựa chọn', cx: 'Trắc nghiệm phức hợp (đúng/sai)', sa: 'Trả lời ngắn (đóng)', op: 'Trả lời mở' };
const WT = { mc: 1, cx: 1, sa: 1, op: 2 };
const pisaName = id => 'PISA ' + String(id).replace(/^pisa:/, '');
const pisaLessonOf = id => { for (const c of CH) { const l = c.lessons.find(x => x.id === id); if (l) return { c, l }; } return null; };
const pisaLast = id => Store.d.tests.filter(t => t.ch === 'pisa:' + id).slice(-1)[0];
const pisaLevel = s => s >= 8.5 ? ['Mức 4 – Thành thạo', '#16a34a'] : s >= 7 ? ['Mức 3 – Đạt tốt', '#2563eb'] : s >= 5 ? ['Mức 2 – Đạt cơ bản', '#d97706'] : ['Mức 1 – Chưa đạt', '#dc2626'];
const pisaNum = (inp, ans) => { const x = num(inp); if (x === null) return false; return Math.abs(x - ans) <= Math.max(0.02 * Math.abs(ans), 0.005); };
const pisaMax = t => t.items.reduce((s, q) => s + WT[q.k], 0);
const pisaPts = (t, q) => fmt(WT[q.k] * 10 / pisaMax(t));
/* Tiêu chí rubric (4 tiêu chí) suy ra từ nhãn của từng câu: cấp độ 1 → TC1; năng lực A → TC2; năng lực C → TC4; B cấp độ 2 → TC1; B cấp độ 3 → TC3. */
const PTC = { 1: 'Đọc, diễn giải dữ liệu', 2: 'Giải thích bằng kiến thức vật lí', 3: 'Dùng bằng chứng để lập luận', 4: 'Vận dụng, ra quyết định' };
const pisaTC = q => q.cd === 1 ? 1 : q.c === 'C' ? 4 : q.c === 'A' ? 2 : q.cd === 2 ? 1 : 3;
const pisaTCmax = t => { const m = [0, 0, 0, 0]; t.items.forEach(q => m[pisaTC(q) - 1] += WT[q.k]); return m; };
const pisaTCpts = (t, ip) => { const s = [0, 0, 0, 0]; t.items.forEach((q, i) => s[pisaTC(q) - 1] += (ip[i] || 0)); return s; };
const pisaTCmuc = p => p >= 85 ? 4 : p >= 70 ? 3 : p >= 50 ? 2 : 1;
const pisaCodes = q => q.codes || { 2: 'Nêu đủ các ý khóa: ' + q.key.join('; ') + '.', 1: 'Nêu đúng một phần (ít nhất một ý khóa) nhưng thiếu ý, thiếu số liệu hoặc thiếu lập luận.', 0: 'Sai, lạc đề hoặc chỉ nhắc lại đề bài.' };

function pisaLink(lessonId) {
  const t = PISA.find(x => x.id === lessonId); if (!t) return '';
  const l = pisaLast(lessonId);
  return `<section class="sec" id="spisa"><div class="card ai-box" style="border-color:${PCOL}"><h3 style="margin-top:0">🌏 Bộ câu hỏi PISA: ${t.title}</h3><p style="color:var(--mute);margin:4px 0 10px">Một tình huống thực tế kèm số liệu, ${t.items.length} câu hỏi (trắc nghiệm, đúng/sai, trả lời ngắn, trả lời mở), thang điểm 10, 25 phút.${l ? ` Lần gần nhất: <b>${fmt(l.score)}/10</b>.` : ''}</p><a class="btn sm" style="background:${PCOL}" href="#/pisat/${lessonId}">Làm bài PISA bài này</a></div></section>`;
}

function pisaCdHtml(blocks) {
  const q = x => escH(x).replace(/\n/g, '<br>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  let hi = 0;
  return (blocks || PISA_CD.blocks).map(b => {
    const k = Object.keys(b)[0], v = b[k];
    if (k === 'h') return `<h2 class="pcd-h" id="pcd${hi++}">${q(v)}</h2>`;
    if (k === 'h3') return `<h3 class="pcd-h3">${q(v)}</h3>`;
    if (k === 'p') return `<p>${q(v)}</p>`;
    if (k === 'box') return `<div class="pcd-box">★ ${q(v)}</div>`;
    if (k === 'tip') return `<div class="pcd-tip">💡 ${q(v)}</div>`;
    if (k === 'warn') return `<div class="pcd-warn">⚠ ${q(v)}</div>`;
    if (k === 'ex') return `<div class="pcd-ex">${q(v)}</div>`;
    if (k === 'ul') return `<ul>${v.map(x => `<li>${q(x)}</li>`).join('')}</ul>`;
    if (k === 'ol') return `<ol>${v.map(x => `<li>${q(x)}</li>`).join('')}</ol>`;
    if (k === 'tbl') return `<div class="pcd-tw"><table class="pcd-t">${v.map((r, i) => `<tr>${r.map(c => i === 0 ? `<th>${q(c)}</th>` : `<td>${q(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
    return '';
  }).join('');
}

function pagePisaCd() {
  const hs = PISA_CD.blocks.filter(b => b.h).map(b => b.h);
  render(`<div class="crumb noprint"><a href="#/">Trang chủ</a> › <a href="#/pisa">Đánh giá theo hướng PISA</a> › Dành cho giáo viên</div>
  <div class="lhead" style="--cc:${PCOL}"><h1>📘 ${escH(PISA_CD.title)}</h1><p>${escH(PISA_CD.sub)}</p></div>
  <div class="card noprint" style="margin:16px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><a class="btn" style="background:${PCOL}" target="_blank" rel="noopener" href="docs/chuyen_de_pisa_vat_li_11.pdf">📥 Tải bản PDF để chia sẻ</a><button class="btn ghost" id="pr">🖨 In</button><a class="btn ghost" href="#/pisa">🌏 Các bộ câu hỏi PISA cho học sinh</a><a class="btn ghost" href="#/pisat/1.4">Xem bộ câu hỏi mẫu (Bài 1.4)</a></div>
  <div class="card noprint"><h3 style="margin-top:0">Mục lục</h3><ol class="pcd-toc">${hs.map((h, i) => `<li><a href="javascript:void(0)" data-go="pcd${i}">${escH(h.replace(/^\d+\.\s*/, ''))}</a></li>`).join('')}</ol></div>
  <div class="card pcd">${pisaCdHtml()}</div>
  <div class="pager noprint"><a class="btn ghost" href="#/pisa">← Đánh giá theo hướng PISA</a><a class="btn" style="background:${PCOL}" href="#/pisat/1.4">Xem bộ câu hỏi mẫu (Bài 1.4) →</a></div>`);
  $('#pr').onclick = () => window.print();
  $$('[data-go]').forEach(a => a.onclick = () => { const e = document.getElementById(a.dataset.go); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
}

function pagePisa() {
  const groups = CH.map(c => ({ c, ts: c.lessons.map(l => PISA.find(t => t.id === l.id)).filter(Boolean) }));
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › Đánh giá theo hướng PISA</div>
  <div class="lhead" style="--cc:${PCOL}"><h1>🌏 Đánh giá theo hướng PISA</h1><p>Tình huống thực tế · dùng số liệu làm bằng chứng · giải thích, đánh giá, quyết định. ${PISA.length} bộ câu hỏi cho ${PISA.length} bài học Vật lí 11, thang điểm 10.</p></div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card ch-card" style="--cc:${PCOL}"><h3 style="margin:0">👩‍🏫 Dành cho giáo viên</h3><p style="color:var(--mute);margin:6px 0">Hướng dẫn từng bước cho thầy cô chưa biết gì về PISA: hiểu PISA là gì, cách soạn một bộ câu hỏi, cách mã hóa và chấm, cách dùng kết quả. Có ví dụ Vật lí 11 và bản PDF để chia sẻ.</p><a class="btn" style="background:${PCOL}" href="#/pisacd">Đọc hướng dẫn</a></div>
    <div class="card ch-card" style="--cc:${PCOL}"><h3 style="margin:0">🎓 Dành cho học sinh</h3><p style="color:var(--mute);margin:6px 0">Mỗi bài 6–7 câu, 25 phút: trắc nghiệm, đúng/sai, trả lời ngắn và trả lời mở. Câu mở em tự chấm theo mã 2 – 1 – 0 sau khi xem mẫu. Điểm quy về thang 10.</p><p style="color:var(--mute);margin:0">Làm xong được xếp mức 1 đến 4 và gửi mã kết quả cho thầy.</p></div>
  </div>
  ${groups.map(g => `<div class="sec-title"><h2>${g.c.icon} ${cname(g.c)}: ${g.c.title}</h2></div><div class="grid g3">${g.ts.map(t => { const l = pisaLast(t.id); const lv = l ? pisaLevel(l.score) : null; return `<a class="card lab-card" href="#/pisat/${t.id}" style="color:var(--ink)"><span class="ic">🌏</span><b>Bài ${t.id}. ${t.title}</b><span style="color:var(--mute);font-size:13px">Bối cảnh: ${t.ctx} · ${t.items.length} câu</span>${l ? `<span style="font-size:13px"><b>${fmt(l.score)}/10</b> · <span style="color:${lv[1]}">${lv[0]}</span></span>` : '<span style="font-size:13px;color:var(--mute)">Chưa làm</span>'}</a>`; }).join('')}</div>`).join('')}`);
}

function pisaStim(t) {
  return `<div class="card pisa-stim"><div class="pst">📖 Tình huống</div><p>${escH(t.stim)}</p>${(t.tbls || []).map(tb => `<div class="pcd-tw"><table class="pcd-t">${tb.map((r, i) => `<tr>${r.map((c, j) => i === 0 || j === 0 ? `<th>${escH(c)}</th>` : `<td>${escH(c)}</td>`).join('')}</tr>`).join('')}</table></div>`).join('')}</div>`;
}
const pTag = q => `<span class="ptag">${q.c} · ${COMP[q.c]}</span><span class="ptag lv">Cấp độ ${q.cd}</span>`;

function pisaStart(q) { return q.k === 'mc' ? -1 : q.k === 'cx' ? [null, null, null, null] : ''; }

function pisaBody(t, st, rv) {
  const out = t.items.map((q, i) => {
    const head = `<div class="qt">Câu ${i + 1} (${pisaPts(t, q)} điểm) ${pTag(q)}<br>${escH(q.q)}</div>`;
    const v = st.a[i];
    if (q.k === 'mc') {
      const ok = rv && v === q.a;
      return `<div class="quiz-q ${rv ? (ok ? 'qok' : 'qno') : ''}" data-i="${i}">${head}<div class="opts">${q.o.map((o, j) => `<${rv ? 'div' : 'button'} class="opt ${rv ? (j === q.a ? 'right' : (j === v ? 'wrong' : '')) : (v === j ? 'sel' : '')}" data-j="${j}"><span class="k">${'ABCD'[j]}.</span><span>${escH(o)}${rv && j === q.a ? ' ✔' : (rv && j === v ? ' ✘ (em chọn)' : '')}</span></${rv ? 'div' : 'button'}>`).join('')}</div>${rv ? `<div class="expl show ${ok ? '' : 'bad'}">${v < 0 ? '⚠ Em chưa trả lời. ' : ''}<b>Giải thích:</b> ${escH(q.e)}</div>` : ''}</div>`;
    }
    if (q.k === 'cx') {
      return `<div class="quiz-q" data-i="${i}">${head}${q.s.map((s, j) => { const x = v[j], ok = rv && x === s.a; return `<div class="tf-row ${rv ? (ok ? 'qok' : 'qno') : ''}" data-j="${j}"><div class="tf-t"><b>${'abcd'[j]})</b> ${escH(s.t)}</div><div class="tf-b">${[true, false].map(b => `<${rv ? 'span' : 'button'} class="opt tf ${rv ? (b === s.a ? 'right' : (x === b ? 'wrong' : '')) : (x === b ? 'sel' : '')}" data-v="${b ? 1 : 0}">${b ? 'Đúng' : 'Sai'}</${rv ? 'span' : 'button'}>`).join('')}</div>${rv ? `<div class="expl show ${ok ? '' : 'bad'}"><b>${s.a ? 'Đúng' : 'Sai'}.</b> ${x === null ? '⚠ Em chưa chọn. ' : ''}${escH(s.e)}</div>` : ''}</div>`; }).join('')}</div>`;
    }
    if (q.k === 'sa') {
      const ok = rv && pisaNum(v, q.ans);
      return `<div class="quiz-q" data-i="${i}">${head}${rv ? `<div class="tf-row ${ok ? 'qok' : 'qno'}">Em trả lời: <b>${escH(v || '(bỏ trống)')}</b></div><div class="expl show"><b>Đáp án: ${escH(String(q.ans).replace('.', ','))} ${escH(q.u)}.</b> ${escH(q.sol)}</div>` : `<input class="fld sa" data-i="${i}" inputmode="decimal" placeholder="Nhập đáp án số (${escH(q.u)})…" value="${escH(v)}"><small style="color:var(--mute)">Sai số cho phép ±2 %.</small>`}</div>`;
    }
    return `<div class="quiz-q" data-i="${i}">${head}${rv ? `<div class="tf-row">Bài làm của em:<br><i>${v.trim() ? nl(v) : '(bỏ trống)'}</i></div>` : `<textarea class="fld p4" data-i="${i}" rows="5" placeholder="Viết câu trả lời: nêu số liệu làm căn cứ, giải thích bằng kiến thức vật lí, nêu kết luận…">${escH(v)}</textarea><small style="color:var(--mute)">Câu mở: sau khi nộp em xem mẫu và tự chấm theo mã 2 – 1 – 0.</small>`}</div>`;
  }).join('');
  return pisaStim(t) + out;
}

function pisaPhieu(t) {
  const ans = q => q.k === 'mc' ? 'Đáp án ' + 'ABCD'[q.a] : q.k === 'cx' ? q.s.map(s => s.a ? 'Đ' : 'S').join(' – ') + ' (mã 1 khi đúng cả 4 ý; chấm từng ý khi dùng thang điểm)' : q.k === 'sa' ? 'Đáp án ' + String(q.ans).replace('.', ',') + ' ' + q.u + ' (sai số ±2 %)' : 'Mã 2 / 1 / 0 / 9 (xem hướng dẫn mã hóa)';
  return `<div class="pcd-tw"><table class="pcd-t"><tr><th>Câu</th><th>Dạng câu hỏi</th><th>Năng lực (2025)</th><th>Cấp độ</th><th>Kiến thức</th><th>Tiêu chí rubric</th><th>Đáp án / mã</th></tr>${t.items.map((q, i) => `<tr><td>${i + 1}</td><td>${KIND[q.k]}</td><td>${q.c}: ${COMP[q.c]}</td><td>${q.cd}</td><td>${KNN[q.kn || 'ND']}</td><td>TC${pisaTC(q)}: ${PTC[pisaTC(q)]}</td><td>${escH(ans(q))}</td></tr>`).join('')}</table></div>
  <p style="margin:8px 0"><b>Bối cảnh:</b> ${t.ctx} · <b>Điểm:</b> trắc nghiệm, đúng/sai, trả lời ngắn mỗi câu 1 phần; trả lời mở 2 phần (mã 2 = 2 phần, mã 1 = 1 phần, mã 0 và 9 = 0); tổng ${pisaMax(t)} phần quy về thang 10.</p>
  ${t.items.filter(q => q.k === 'op').map(q => { const c = pisaCodes(q); return `<div class="card" style="margin:8px 0"><b>Hướng dẫn mã hóa – ${escH(q.q)}</b><ul><li><b>Mã 2:</b> ${escH(c[2])}</li><li><b>Mã 1:</b> ${escH(c[1])}</li><li><b>Mã 0:</b> ${escH(c[0])}</li><li><b>Mã 9:</b> Không trả lời.</li></ul><i>Mẫu trả lời: ${escH(q.model)}</i></div>`; }).join('')}`;
}

function pagePisaTest(id) {
  const t = PISA.find(x => x.id === id); if (!t) return pagePisa();
  const lc = pisaLessonOf(id), hist = Store.d.tests.filter(x => x.ch === 'pisa:' + id).slice(-5).reverse();
  const cnt = k => t.items.filter(q => q.k === k).length;
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › <a href="#/pisa">Đánh giá theo hướng PISA</a> › Bài ${id}</div>
  <div class="lhead" style="--cc:${PCOL}"><h1>🌏 PISA – Bài ${id}: ${t.title}</h1><p>${lc ? lc.l.title + ' · ' : ''}Bối cảnh ${t.ctx.toLowerCase()} · ${t.items.length} câu · 25 phút · thang điểm 10</p></div>
  <div class="card" style="margin-top:18px"><h3>Lưu ý</h3><ul><li>Đọc kĩ tình huống và số liệu, rồi trả lời ${t.items.length} câu: ${cnt('mc')} trắc nghiệm, ${cnt('cx')} đúng/sai, ${cnt('sa')} trả lời ngắn, ${cnt('op')} trả lời mở.</li><li><b>Cách tính điểm:</b> mỗi câu trắc nghiệm, đúng/sai, trả lời ngắn được 1 phần (đúng/sai: mỗi ý đúng được tính theo tỉ lệ ý đúng), mỗi câu mở được tối đa 2 phần. Tổng ${pisaMax(t)} phần được quy về <b>thang 10</b>. Số điểm từng câu ghi ngay đầu câu.</li><li>Câu mở em tự chấm theo mã: <b>mã 2</b> (đầy đủ), <b>mã 1</b> (một phần), <b>mã 0</b> (chưa đạt). Dùng số liệu của tình huống làm căn cứ.</li></ul>${Store.d.pisaRead ? '<p style="color:#16a34a;margin:0 0 8px">✔ Em đã đọc hướng dẫn làm bài PISA.</p>' : '<div class="pcd-warn">⚠ Em cần đọc <a href="#/pisahs">hướng dẫn làm bài PISA</a> và hoàn thành 4 câu kiểm tra nhanh trước khi làm bài.</div>'}<button class="btn" style="background:${PCOL}" id="go">▶ Bắt đầu làm bài</button> <a class="btn ghost" href="#/pisahs">📗 Hướng dẫn làm bài</a> <button class="btn ghost" id="ph">👩‍🏫 Xem phiếu biên soạn (cho giáo viên)</button><div id="phbox" style="display:none;margin-top:14px"></div></div>
  ${hist.length ? `<div class="card" style="margin-top:16px"><h3>Các lần làm gần đây</h3><table class="hist"><tr><th>Thời điểm</th><th>Điểm (thang 10)</th><th>Mức</th></tr>${hist.map(h => `<tr><td>${new Date(h.at).toLocaleString('vi-VN')}</td><td><b>${fmt(h.score)}</b></td><td>${pisaLevel(h.score)[0]}</td></tr>`).join('')}</table></div>` : ''}
  <div class="pager"><a class="btn ghost" href="#/pisa">← Các bộ câu hỏi PISA</a>${lc ? `<a class="btn ghost" href="#/lesson/${id}">Về bài học ${id}</a>` : ''}</div>`);
  $('#go').onclick = () => { if (!Store.d.pisaRead) { Store.d.pisaBack = id; Store.save(); go('/pisahs'); return; } if (profDone()) runPisa(t); else profForm(() => runPisa(t)); };
  $('#ph').onclick = () => { const b = $('#phbox'); if (!b.innerHTML) b.innerHTML = '<h3>Phiếu biên soạn câu hỏi theo hướng PISA</h3>' + pisaPhieu(t); b.style.display = b.style.display === 'none' ? 'block' : 'none'; };
}

function runPisa(t) {
  const st = { a: t.items.map(pisaStart) };
  let left = 25 * 60, finished = false; const total = left, N = t.items.length;
  render(`<div class="timer"><span>⏱</span><span class="clock" id="clk"></span><span id="cnt" style="flex:1;color:var(--mute);font-size:14px"></span><button class="btn sm" id="sub">Nộp bài</button></div><div id="exbody">${pisaBody(t, st, false)}</div>`);
  const done = (q, v) => q.k === 'mc' ? v >= 0 : q.k === 'cx' ? v.every(x => x !== null) : String(v).trim() !== '';
  const answered = () => t.items.filter((q, i) => done(q, st.a[i])).length;
  const cnt = () => { const c = $('#cnt'); if (c) c.textContent = `Đã trả lời ${answered()}/${N} câu`; };
  const clock = () => { const m = Math.floor(left / 60), s = left % 60, el = $('#clk'); if (!el) return; el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); el.classList.toggle('low', left <= 60); };
  const body = $('#exbody');
  body.onclick = ev => {
    const o = ev.target.closest('.opt'); if (!o) return; const q = o.closest('.quiz-q'); if (!q) return; const i = +q.dataset.i;
    if (t.items[i].k === 'mc') { st.a[i] = +o.dataset.j; $$('.opt', q).forEach(b => b.classList.toggle('sel', b === o)); }
    else if (t.items[i].k === 'cx') { const row = o.closest('.tf-row'), j = +row.dataset.j; st.a[i][j] = o.dataset.v === '1'; $$('.opt', row).forEach(b => b.classList.toggle('sel', b === o)); }
    cnt();
  };
  body.oninput = ev => { const f = ev.target; if (f.dataset && f.dataset.i !== undefined && (f.classList.contains('sa') || f.classList.contains('p4'))) { st.a[+f.dataset.i] = f.value; cnt(); } };
  function finish(auto, forced) {
    if (finished) return;
    const miss = N - answered();
    if (!auto && !forced && miss > 0) { askYN(`Em còn ${miss} câu chưa trả lời đủ. Vẫn nộp bài?`, () => finish(false, true)); return; }
    finished = true; clearInterval(timerHandle);
    const used = total - left; let pts = 0, right = 0, n = 0; const ip = [];
    t.items.forEach((q, i) => {
      const v = st.a[i]; let p = 0;
      if (q.k === 'mc') { n++; if (v === q.a) { p = 1; right++; } }
      else if (q.k === 'cx') { let k = 0; q.s.forEach((s, j) => { n++; if (v[j] === s.a) { k++; right++; } }); p = tfPts(k); }
      else if (q.k === 'sa') { n++; if (pisaNum(v, q.ans)) { p = 1; right++; } }
      pts += p; ip.push(p);
    });
    pisaSelf(t, st, pts, right, n, used, auto, ip);
  }
  $('#sub').onclick = () => finish(false); clock(); cnt();
  timerHandle = setInterval(() => { left--; clock(); if (left <= 0) finish(true); }, 1000);
}

/* Bước 2: xem đáp án phần tự động, tự mã hóa các câu mở (2 – 1 – 0) rồi chốt điểm. */
function pisaSelf(t, st, autoPts, right, n, used, timeout, ip0) {
  const ops = t.items.map((q, i) => ({ q, i })).filter(x => x.q.k === 'op'), code = {}, max = pisaMax(t);
  const blk = ({ q, i }) => { const c = pisaCodes(q); const blank = !st.a[i].trim(); return `<div class="rb"><b>Câu ${i + 1}</b> – ${escH(q.q)}<div class="expl show"><b>Mẫu trả lời:</b> ${escH(q.model)}</div><p style="margin:8px 0 4px"><b>Các ý khóa:</b></p><ul>${q.key.map(k => `<li>${escH(k)}</li>`).join('')}</ul><p style="margin:8px 0 4px"><b>Em đối chiếu bài làm và chọn mã:</b></p><div class="rbo" data-i="${i}">${blank ? `<button class="opt sel" data-v="0"><span class="k">Mã 9</span><span>Em không trả lời (0 phần)</span></button>` : [2, 1, 0].map(v => `<button class="opt" data-v="${v}"><span class="k">Mã ${v}</span><span>${escH(c[v])}</span></button>`).join('')}</div></div>`; };
  ops.forEach(x => { if (!st.a[x.i].trim()) code[x.i] = 0; });
  render(`<div class="lhead" style="--cc:${PCOL}"><h1>${timeout ? '⏰ Hết giờ! ' : ''}Kết quả phần tự động: ${fmt(autoPts)} / ${fmt(max - ops.length * 2)} phần</h1><p>Bước tiếp theo: xem mẫu trả lời và tự mã hóa các câu mở (mã 2 – 1 – 0).</p></div>
  ${pisaBody(t, st, true)}
  <div class="card ai-box" style="border-color:${PCOL};margin-top:16px"><h3 style="margin-top:0">✍ Tự mã hóa câu trả lời mở</h3>${ops.map(blk).join('')}
    <p id="selfmsg" style="color:var(--mute)">Chọn mã cho từng câu mở rồi bấm “Chốt điểm”.</p><button class="btn" style="background:${PCOL}" id="fin">✔ Chốt điểm và lưu kết quả</button></div>`);
  $$('.rbo').forEach(g => g.onclick = ev => { const b = ev.target.closest('.opt'); if (!b) return; code[+g.dataset.i] = +b.dataset.v; $$('.opt', g).forEach(x => x.classList.toggle('sel', x === b)); });
  $('#fin').onclick = () => {
    if (ops.some(x => code[x.i] === undefined)) { $('#selfmsg').textContent = 'Em cần chọn mã cho tất cả các câu mở.'; $('#selfmsg').style.color = '#dc2626'; return; }
    const openPts = ops.reduce((s, x) => s + code[x.i], 0), score = Math.round((autoPts + openPts) / max * 1000) / 100;
    const auto10 = Math.round(autoPts / max * 1000) / 100, open10 = Math.round(openPts / max * 1000) / 100;
    const ip = t.items.map((q, i) => q.k === 'op' ? code[i] : ((ip0 || [])[i] || 0));
    const ans = ops.map(x => String(st.a[x.i] || '').replace(/\s+/g, ' ').trim().slice(0, 600));
    Store.d.tests.push({ ch: 'pisa:' + t.id, score, right, n, at: Date.now(), used, auto: auto10, open: open10, ip, ans }); Store.save();
    const lv = pisaLevel(score);
    render(`<div class="lhead" style="--cc:${PCOL}"><h1>Kết quả PISA Bài ${t.id}: ${fmt(score)}/10</h1><p>Phần tự động ${fmt(auto10)} + phần trả lời mở ${fmt(open10)} · <b style="color:${lv[1]}">${lv[0]}</b> · Thời gian ${Math.floor(used / 60)} phút ${used % 60} giây${Store.d.name ? ' · ' + escH(Store.d.name) : ''}</p></div>
    <div class="card" style="margin:16px 0"><h3>Nhận xét theo thang đo</h3><ul><li>Phần trắc nghiệm, đúng/sai, trả lời ngắn: ${fmt(auto10)} điểm${right < n * 0.6 ? ' – em nên xem lại khái niệm và cách đọc số liệu.' : ' – tốt.'}</li><li>Phần trả lời mở (giải thích, đánh giá, quyết định): ${fmt(open10)} điểm${open10 < (ops.length * 2 / max * 10) * 0.6 ? ' – luyện thêm cách nêu số liệu làm bằng chứng, giải thích và kết luận rõ ràng.' : ' – lập luận tốt.'}</li><li>Gợi ý: đối chiếu từng ý khóa của câu mở với bài làm của em.</li></ul></div>
    <div class="card" style="margin:16px 0"><h3>📤 Gửi kết quả cho thầy</h3>${codeBox()}</div>
    <div class="pager"><a class="btn ghost" href="#/pisa">← Các bộ câu hỏi PISA</a><button class="btn" style="background:${PCOL}" onclick="go('/pisat/${t.id}')">Làm lại</button></div>`); wireCode();
    Music.beep(score >= 5);
  };
  Music.beep(autoPts >= max / 4);
}

/* Hướng dẫn học sinh (bắt buộc đọc trước khi làm bài PISA) */
function pagePisaHs() {
  const hs = PISA_HS.blocks.filter(b => b.h).map(b => b.h), Q = PISA_HS.quiz, ans = Q.map(() => -1);
  render(`<div class="crumb noprint"><a href="#/">Trang chủ</a> › <a href="#/pisa">Đánh giá theo hướng PISA</a> › Hướng dẫn cho học sinh</div>
  <div class="lhead" style="--cc:${PCOL}"><h1>📗 ${escH(PISA_HS.title)}</h1><p>${escH(PISA_HS.sub)}</p></div>
  ${Store.d.pisaRead ? '<div class="card" style="margin-top:16px;border-color:#16a34a">✔ Em đã hoàn thành phần hướng dẫn này. Em có thể đọc lại bất cứ lúc nào.</div>' : ''}
  <div class="card noprint" style="margin-top:16px"><h3 style="margin-top:0">Mục lục</h3><ol class="pcd-toc">${hs.map((h, i) => `<li><a href="javascript:void(0)" data-go="pcd${i}">${escH(h.replace(/^\d+\.\s*/, ''))}</a></li>`).join('')}<li><a href="javascript:void(0)" data-go="hsquiz">Kiểm tra nhanh trước khi làm bài</a></li></ol></div>
  <div class="card pcd">${pisaCdHtml(PISA_HS.blocks)}</div>
  <div class="card" id="hsquiz" style="margin-top:16px"><h2 style="margin-top:0">✅ Kiểm tra nhanh (4 câu)</h2><p style="color:var(--mute)">Trả lời đúng ít nhất 3/4 câu để bắt đầu làm bài PISA.</p>${Q.map((q, i) => `<div class="quiz-q" data-i="${i}"><div class="qt">Câu ${i + 1}. ${escH(q.q)}</div><div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}"><span class="k">${'ABCD'[j]}.</span><span>${escH(o)}</span></button>`).join('')}</div><div class="expl"></div></div>`).join('')}<p id="hsmsg" style="color:var(--mute)"></p><button class="btn" style="background:${PCOL}" id="hsok">Nộp phần kiểm tra</button></div>
  <div class="pager noprint"><a class="btn ghost" href="#/pisa">← Các bộ câu hỏi PISA</a></div>`);
  $$('[data-go]').forEach(a => a.onclick = () => { const e = document.getElementById(a.dataset.go); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $$('#hsquiz .quiz-q').forEach(qq => qq.onclick = ev => { const o = ev.target.closest('.opt'); if (!o || qq.dataset.done) return; ans[+qq.dataset.i] = +o.dataset.j; $$('.opt', qq).forEach(b => b.classList.toggle('sel', b === o)); });
  $('#hsok').onclick = () => {
    if (ans.some(x => x < 0)) { $('#hsmsg').textContent = 'Em cần trả lời cả 4 câu.'; $('#hsmsg').style.color = '#dc2626'; return; }
    let r = 0; $$('#hsquiz .quiz-q').forEach((qq, i) => { const q = Q[i], ok = ans[i] === q.a; if (ok) r++; qq.dataset.done = 1; $$('.opt', qq).forEach((b, j) => { b.classList.toggle('right', j === q.a); b.classList.toggle('wrong', j === ans[i] && !ok); }); const ex = $('.expl', qq); ex.className = 'expl show ' + (ok ? '' : 'bad'); ex.innerHTML = '<b>Giải thích:</b> ' + escH(q.e); });
    const m = $('#hsmsg'), b = $('#hsok');
    if (r >= 3) { Store.d.pisaRead = Date.now(); Store.save(); m.style.color = '#16a34a'; m.textContent = `Em trả lời đúng ${r}/4 câu. Em đã sẵn sàng làm bài PISA!`; b.outerHTML = `<a class="btn" style="background:${PCOL}" href="#/${Store.d.pisaBack ? 'pisat/' + Store.d.pisaBack : 'pisa'}">▶ ${Store.d.pisaBack ? 'Làm bài PISA bài ' + Store.d.pisaBack : 'Chọn bài PISA'}</a>`; }
    else { m.style.color = '#dc2626'; m.textContent = `Em đúng ${r}/4 câu. Em đọc lại hướng dẫn rồi làm lại phần kiểm tra nhé.`; b.textContent = 'Làm lại phần kiểm tra'; b.onclick = () => pagePisaHs(); }
  };
}

/* ---------- Phân tích dữ liệu PISA cho giáo viên (dùng ở trang #teacher) ---------- */
const pisaOf = ch => /^pisa:/.test(String(ch)) ? PISA.find(x => x.id === String(ch).slice(5)) : null;
const pisaFmt1 = v => String(Math.round(v * 10) / 10).replace('.', ',');
function pisaRowCols(r) {
  const t = pisaOf(r.ch), e = new Array(15).fill('');
  if (!t || !r.ip || r.ip.length !== t.items.length) return e;
  const o = e.slice(); r.ip.forEach((v, i) => { o[i] = String(v).replace('.', ','); });
  const s = pisaTCpts(t, r.ip), m = pisaTCmax(t); s.forEach((v, k) => { o[7 + k] = m[k] ? pisaFmt1(v / m[k] * 100) : ''; });
  (r.ans || []).slice(0, 2).forEach((x, k) => { o[11 + k] = String(x).replace(/\s+/g, ' '); });
  return o;
}
function pisaAnalysis(rows) {
  const ids = [...new Set(rows.map(r => String(r.ch)).filter(c => pisaOf(c)))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));
  if (!ids.length) return '';
  const agg = { s: [0, 0, 0, 0], m: [0, 0, 0, 0], lv: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], n: 0 };
  const blocks = ids.map(c => {
    const t = pisaOf(c), rs = rows.filter(r => r.ch === c && r.ip && r.ip.length === t.items.length);
    if (!rs.length) return `<h3>${escH(pisaName(c))}: ${escH(t.title)}</h3><p style="color:var(--mute)">Các mã kết quả của bộ này chưa có dữ liệu từng câu (học sinh làm trước khi trang được cập nhật).</p>`;
    const mean = rs.reduce((s, r) => s + r.sc, 0) / rs.length, mx = pisaTCmax(t), N = rs.length;
    const lvc = [0, 0, 0, 0]; rs.forEach(r => { const k = r.sc >= 8.5 ? 3 : r.sc >= 7 ? 2 : r.sc >= 5 ? 1 : 0; lvc[k]++; });
    const tr = t.items.map((q, i) => { const sum = rs.reduce((s, r) => s + r.ip[i], 0), p = sum / (N * WT[q.k]) * 100; let ex = ''; if (q.k === 'op') { const c2 = rs.filter(r => r.ip[i] === 2).length, c1 = rs.filter(r => r.ip[i] === 1).length; ex = `mã 2: ${c2} · mã 1: ${c1} · mã 0/9: ${N - c1 - c2}`; } return `<tr><td>${i + 1}</td><td>${KIND[q.k]}</td><td>${q.c}</td><td>${q.cd}</td><td>${q.kn || 'ND'}</td><td>TC${pisaTC(q)}</td><td><b>${pisaFmt1(p)} %</b></td><td>${ex}</td></tr>`; }).join('');
    rs.forEach(r => { const s = pisaTCpts(t, r.ip); agg.n++; s.forEach((v, k) => { if (!mx[k]) return; agg.s[k] += v; agg.m[k] += mx[k]; agg.lv[k][pisaTCmuc(v / mx[k] * 100) - 1]++; }); });
    return `<h3>${escH(pisaName(c))}: ${escH(t.title)} <small style="font-weight:400">(n = ${N}, điểm trung bình ${pisaFmt1(mean)}/10)</small></h3><p style="margin:4px 0">Số học sinh theo mức điểm: Mức 4: ${lvc[3]} · Mức 3: ${lvc[2]} · Mức 2: ${lvc[1]} · Mức 1: ${lvc[0]}</p><table class="hist"><tr><th>Câu</th><th>Dạng</th><th>Năng lực</th><th>Cấp độ</th><th>Kiến thức</th><th>Tiêu chí</th><th>% điểm đạt</th><th>Phân bố mã (câu mở)</th></tr>${tr}</table>`;
  }).join('');
  const tcrows = [0, 1, 2, 3].map(k => { if (!agg.m[k]) return ''; const cnt = agg.lv[k], tot = cnt.reduce((a, b) => a + b, 0); const pc = v => pisaFmt1(v / tot * 100); return `<tr><td>TC${k + 1}. ${PTC[k + 1]}</td><td>${pc(cnt[3])}</td><td>${pc(cnt[2])}</td><td>${pc(cnt[1])}</td><td>${pc(cnt[0])}</td><td><b>${pc(cnt[3] + cnt[2])}</b></td><td>${pisaFmt1(agg.s[k] / agg.m[k] * 100)}</td></tr>`; }).join('');
  const ansRows = rows.filter(r => r.ans && pisaOf(r.ch) && r.ip && r.ip.length === pisaOf(r.ch).items.length).map(r => { const t = pisaOf(r.ch), ops = t.items.map((q, i) => i).filter(i => t.items[i].k === 'op'); return ops.map((qi, k) => `<tr><td>${escH(r.p[3])} · ${escH(r.p[6])} · ${escH(r.p[4])}</td><td>${escH(pisaName(r.ch))} – câu ${qi + 1}</td><td><b>${r.ip[qi]}</b></td><td style="text-align:left">${escH((r.ans[k] || '(bỏ trống)'))}</td></tr>`).join(''); }).join('');
  return `<div class="card" style="margin-top:16px"><h2 style="margin-top:0">📊 Phân tích kết quả PISA theo câu và theo tiêu chí</h2><p style="color:var(--mute)">Mỗi dòng là một học sinh (nếu chọn “chỉ giữ lần cao nhất”). Mức của từng tiêu chí: Mức 4 từ 85 %, Mức 3 từ 70 %, Mức 2 từ 50 % số điểm của các câu thuộc tiêu chí; dưới 50 % là Mức 1. Bảng chép (TSV) có thêm điểm từng câu và % từng tiêu chí để phân tích trong Excel.</p>${blocks}${ansRows ? `<h3>Bài làm các câu trả lời mở (mã do học sinh tự chọn; giáo viên đối chiếu và có thể chấm lại)</h3><table class="hist"><tr><th>Lớp · STT · Họ tên</th><th>Câu</th><th>Mã HS</th><th>Nội dung bài làm</th></tr>${ansRows}</table>` : ''}${tcrows ? `<h3>Gộp các bộ đã chọn: tỉ lệ học sinh theo mức của từng tiêu chí (Biểu mẫu 2)</h3><table class="hist"><tr><th>Tiêu chí</th><th>Mức 4 (%)</th><th>Mức 3 (%)</th><th>Mức 2 (%)</th><th>Mức 1 (%)</th><th>M3 + M4 (%)</th><th>% điểm trung bình</th></tr>${tcrows}</table>` : ''}</div>`;
}

/* Bộ định tuyến và các trang */
const app = $('#app');
/* điều hướng bằng hash phẳng, ví dụ #lesson-1_1 (chạy được cả khi nhúng trong khung bảo vệ) */
const go = path => { const h = path.replace(/^\//, '').replace(/\//g, '-').replace(/\./g, '_') || 'home'; if (location.hash === '#' + h) route(); else location.hash = h; };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (a) { e.preventDefault(); go(a.getAttribute('href').slice(1)); } });
function askYN(msg, yes) {
  const o = document.createElement('div'); o.className = 'modal'; o.innerHTML = `<div class="modal-box"><p>${msg}</p><div class="modal-btns"><button class="btn ghost" data-n>Không</button><button class="btn" data-y>Đồng ý</button></div></div>`;
  document.body.appendChild(o); o.onclick = e => { if (e.target.dataset.y !== undefined) { o.remove(); yes(); } else if (e.target.dataset.n !== undefined || e.target === o) o.remove(); };
}
const CAN_EMBED = location.protocol === 'file:' || location.protocol === 'http:' || /^https:\/\/(?!.*claude)/.test(location.href) && false;

const allLessons = () => CH.flatMap(c => c.lessons.map(l => ({ ...l, ch: c })));
const findLesson = id => allLessons().find(l => l.id === id);
const chProg = c => { const n = c.lessons.filter(l => Store.d.done[l.id]).length; return [n, c.lessons.length]; };
const bi = () => document.body.classList.contains('bi');
const cname = c => c.kind === 'cd' ? 'Chuyên đề ' + c.rn : 'Chương ' + (c.n || c.id);
const lno = l => l.ch.kind === 'cd' ? l.no : l.ch.n ? l.ch.n + '.' + l.id.split('.')[1] : l.id;
/* Khối lớp đang xem (10, 11 hoặc 12); chương không ghi grade là khối 11 */
const gradeOf = c => c.grade || 11;
const curGrade = () => Store.d.grade || 11;
const setGrade = g => { if (Store.d.grade !== g) { Store.d.grade = g; Store.save(); } };
const cshort = id => { if (typeof id === 'string' && id.startsWith('ex:')) return exName(id); if (typeof id === 'string' && id.startsWith('pisa:')) return pisaName(id); const c = CH.find(x => x.id === id); return c && c.kind === 'cd' ? (c.grade !== 11 && c.grade ? 'K' + c.grade + ' · ' : '') + 'CĐ ' + c.rn : c && c.n ? 'K' + c.grade + ' · Ch. ' + c.n : String(id); };
const chCard = c => { const [n, m] = chProg(c); return `<a class="card ch-card" style="--cc:${c.color};color:var(--ink)" href="#/ch/${c.id}"><span class="num">${cname(c).toUpperCase()}</span><h3>${c.icon} ${c.title}</h3>${en(c.en)}<p style="margin:0;color:var(--mute);font-size:14px">${c.desc}</p><div class="bar"><i style="width:${n / m * 100}%"></i></div><small>${n}/${m} bài · 1 bài kiểm tra ${c.kind === 'cd' ? 'chuyên đề' : 'chương'}</small></a>`; };
const en = (t) => `<div class="en">${t}</div>`;
let timerHandle = null;

function render(html) { app.innerHTML = html; window.scrollTo(0, 0); }
function route() {
  clearInterval(timerHandle);
  const raw = location.hash.replace(/^#/, ''); let h = raw.startsWith('/') ? raw.slice(1) : raw.replace(/-/g, '/').replace(/_/g, '.'); if (h === 'home') h = ''; const [p, a] = h.split('/');
  $$('#nav a').forEach(x => x.classList.toggle('on', x.dataset.r === (p || 'home') || (p === 'lesson' && x.dataset.r === 'home') || (p === 'ch' && x.dataset.r === 'home') || (p === 'test' && x.dataset.r === 'home') || (p === 'exam' && x.dataset.r === 'exams') || (p === 'thi' && x.dataset.r === 'games') || ((p === 'pisacd' || p === 'pisat' || p === 'pisahs') && x.dataset.r === 'pisa')));
  try {
    if (!p) pageHome(); else if (p === 'ch') pageChapter(+a); else if (p === 'lesson') pageLesson(a); else if (p === 'test') pageTest(+a); else if (p === 'exams') pageExams(); else if (p === 'exam') pageExam(a);
    else if (p === 'pisa') pagePisa(); else if (p === 'pisacd') pagePisaCd(); else if (p === 'pisat') pagePisaTest(a); else if (p === 'pisahs') pagePisaHs();
    else if (p === 'lab') pageLab(a); else if (p === 'games') pageGames(a); else if (p === 'thi') pageThi(); else if (p === 'progress') pageProgress(); else if (p === 'teacher') pageTeacher(); else pageHome();
  } catch (e) { console.error(e); render(`<div class="card"><h2>Có lỗi xảy ra</h2><pre>${e.message}</pre><a class="btn" href="#/">Về trang chủ</a></div>`); window.__err = e.message; }
}

/* ---------- Mô phỏng PhET (nhúng trực tiếp) ---------- */
const PHET = { 'masses-and-springs': 'Khối lượng và lò xo', 'pendulum-lab': 'Con lắc', 'wave-on-a-string': 'Sóng trên dây', 'wave-interference': 'Giao thoa sóng', 'waves-intro': 'Sóng – giới thiệu', 'coulombs-law': 'Định luật Coulomb', 'charges-and-fields': 'Điện tích và điện trường', 'capacitor-lab-basics': 'Tụ điện (cơ bản)', 'ohms-law': 'Định luật Ohm', 'circuit-construction-kit-dc': 'Lắp mạch điện một chiều' };
const SIM_PHET = { circle: 'masses-and-springs', spring: 'masses-and-springs', pend: 'pendulum-lab', energy: 'masses-and-springs', reso: 'masses-and-springs', wave: 'wave-on-a-string', em: 'waves-intro', interf: 'wave-interference', standing: 'wave-on-a-string', coulomb: 'coulombs-law', efield: 'charges-and-fields', plates: 'charges-and-fields', cap: 'capacitor-lab-basics', current: 'circuit-construction-kit-dc', ohm: 'ohms-law', source: 'circuit-construction-kit-dc', power: 'circuit-construction-kit-dc' };
const phetBtns = s => `<div class="phet-btns">${CAN_EMBED ? `<button class="btn sm" data-phet="${s}">▶ Mở ngay trong trang</button> ` : ''}<a class="btn sm ${CAN_EMBED ? 'ghost' : ''}" target="_blank" rel="noopener" href="${phetUrl(s)}">${CAN_EMBED ? 'Mở ở tab mới ↗' : '▶ Mở mô phỏng PhET ↗'}</a></div>`;
const phetUrl = s => `https://phet.colorado.edu/sims/html/${s}/latest/${s}_vi.html`;
function phetBlock(simKey) {
  const s = SIM_PHET[simKey]; if (!s) return '';
  return `<div class="card phet-box" style="margin-top:14px"><b>🌐 Thử thêm với mô phỏng PhET (Đại học Colorado): ${PHET[s]}</b>${phetBtns(s)}<div class="phet-frame"></div><small style="color:var(--mute)">Cần kết nối Internet. Giao diện tiếng Việt do PhET cung cấp.</small></div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-phet]'); if (!b) return; const box = b.closest('.phet-box'), fr = $('.phet-frame', box);
  if (fr.firstChild) { fr.innerHTML = ''; b.textContent = '▶ Mở ngay trong trang'; return; }
  fr.innerHTML = `<iframe src="${phetUrl(b.dataset.phet)}" allowfullscreen loading="lazy" style="width:100%;height:560px;border:0;border-radius:12px;margin-top:10px;background:#000" title="PhET"></iframe>`; b.textContent = '✕ Đóng mô phỏng';
});

/* ---------- Mã kết quả (học sinh gửi cho thầy) và trang giáo viên ---------- */
const hash8 = s => { let h = 2166136261; const t = s + 'vl11-nhatanh'; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
const b64 = s => btoa(unescape(encodeURIComponent(s))), unb64 = s => decodeURIComponent(escape(atob(s)));
/* ---------- Thông tin học sinh (điền trước khi làm bài kiểm tra) ---------- */
const escH = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PF = ['tp', 'tr', 'nh', 'lop', 'ten', 'ns', 'stt'];
const schoolYears = () => { const t = new Date(), y = t.getMonth() >= 7 ? t.getFullYear() : t.getFullYear() - 1; return [y - 1, y, y + 1].map(a => a + '-' + (a + 1)); };
const prof = () => { const p = Store.d.prof || {}; return { tp: p.tp || '', tr: p.tr || '', nh: p.nh || '', lop: p.lop || Store.d.cls || '', ten: p.ten || Store.d.name || '', ns: p.ns || '', stt: p.stt || '' }; };
const inApp = () => !!window.APP;
const profMissing = () => { const p = prof(); return PF.filter(k => (k !== 'ns' || !inApp()) && !String(p[k]).trim()); };
const profDone = () => profMissing().length === 0;
const fmtDate = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : (s || ''); };
const TRUONG_CUM = [['Cụm 10', ['THPT chuyên Trần Đại Nghĩa', 'THPT Giồng Ông Tố', 'THPT Thủ Thiêm', 'THPT Nguyễn Huệ', 'THPT Nguyễn Văn Tăng', 'THPT Long Trường', 'THPT Phước Long', 'Tiểu học, THCS và THPT Ngô Thời Nhiệm', 'THCS và THPT Hoa Sen', 'THPT Dương Văn Thì', 'THPT An Dương Vương', 'THPT Nguyễn Hữu Huân', 'THPT Thủ Đức']], ['Cụm 9', ['Tiểu học, THCS và THPT Việt Anh 2', 'Tiểu học, THCS-THPT Phan Chu Trinh', 'THPT Dĩ An', 'THPT Nguyễn An Ninh- Bình Dương', 'THPT Bình An', 'Tiểu học, THCS và THPT B.School', 'Tiểu học, THCS và THPT Emasi Vạn Phúc', 'THCS và THPT Nguyễn Khuyến', 'THPT Bách Việt', 'THPT Hiệp Bình', 'PT năng khiếu thể thao Olympic', 'THPT Đào Sơn Tây', 'THPT Linh Trung', 'THPT Bình Chiểu', 'THPT Tam Phú', 'Tiểu học, THCS và THPT Hoa Sen', 'THPT Nguyễn Thị Minh Khai- Bình Dương']]];
function trField(cur) {
  const all = TRUONG_CUM.flatMap(g => g[1]), other = !!cur && !all.includes(cur);
  return `<select class="fld" name="trsel"><option value="">— Chọn trường —</option>${TRUONG_CUM.map(g => `<optgroup label="${g[0]}">${g[1].map(n => `<option ${n === cur ? 'selected' : ''}>${escH(n)}</option>`).join('')}</optgroup>`).join('')}<option value="__other" ${other ? 'selected' : ''}>Trường khác (tự nhập)</option></select><input class="fld" name="tr" maxlength="80" placeholder="Nhập tên trường" style="margin-top:6px" value="${escH(other ? cur : '')}">`;
}
function profForm(onSave) {
  const p = prof(), yrs = schoolYears(), nh = p.nh || yrs[1];
  const row = (k, vi, enl, input) => `<label class="pf"><span>${vi}<span class="en2">${enl}</span></span>${input}</label>`;
  const o = document.createElement('div'); o.className = 'modal';
  o.innerHTML = `<form class="modal-box wide" autocomplete="off"><h3 style="margin-top:0">📝 Thông tin học sinh</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">Em điền đầy đủ và chính xác để thầy ghi nhận điểm. Thông tin chỉ lưu trên thiết bị này và trong mã kết quả em gửi cho thầy.</p>
  ${row('tp', 'Tỉnh/Thành phố', 'Province / City', `<input class="fld" name="tp" required maxlength="60" placeholder="Ví dụ: TP. Hồ Chí Minh" value="${escH(p.tp || 'TP. Hồ Chí Minh')}">`)}
  ${row('tr', 'Trường THPT', 'High school', trField(p.tr))}
  ${row('nh', 'Năm học', 'School year', `<select class="fld" name="nh">${yrs.map(y => `<option ${y === nh ? 'selected' : ''}>${y}</option>`).join('')}</select>`)}
  ${row('lop', 'Lớp', 'Class', `<input class="fld" name="lop" required maxlength="15" placeholder="Ví dụ: 11A3" value="${escH(p.lop)}">`)}
  ${row('ten', 'Họ và tên', 'Full name', `<input class="fld" name="ten" required maxlength="60" placeholder="Ví dụ: Nguyễn Văn An" value="${escH(p.ten)}">`)}
  ${row('ns', 'Ngày tháng năm sinh', 'Date of birth', `<input class="fld" type="date" name="ns" required min="1990-01-01" max="${new Date().getFullYear() - 10}-12-31" value="${escH(p.ns)}">`)}
  ${row('stt', 'Số thứ tự trong danh sách lớp', 'Roll number', `<input class="fld" type="number" name="stt" required min="1" max="99" step="1" inputmode="numeric" placeholder="Ví dụ: 12" value="${escH(p.stt)}">`)}
  <p id="pferr" style="color:var(--bad);margin:8px 0 0;min-height:1.2em"></p>
  <div class="modal-btns"><button type="button" class="btn ghost" data-n>Để sau</button><button class="btn" type="submit">Lưu thông tin</button></div></form>`;
  document.body.appendChild(o);
  const f = $('form', o); { const sl = f.elements.trsel, ti = f.elements.tr; const sync = () => { ti.style.display = sl.value === '__other' ? '' : 'none'; }; sl.onchange = sync; sync(); }
  o.onclick = e => { if (e.target === o || e.target.dataset.n !== undefined) o.remove(); };
  f.onsubmit = e => {
    e.preventDefault(); { const sl = f.elements.trsel; if (sl && sl.value !== '__other') f.elements.tr.value = sl.value; } const v = {}; PF.forEach(k => v[k] = f.elements[k].value.trim().replace(/\s+/g, ' '));
    const bad = PF.filter(k => !v[k]); if (bad.length) { $('#pferr', o).textContent = 'Em cần điền đầy đủ tất cả các mục.'; f.elements[bad[0]].focus(); return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.ns) || new Date(v.ns) > new Date()) { $('#pferr', o).textContent = 'Ngày sinh chưa hợp lệ.'; return; }
    const s = +v.stt; if (!(s >= 1 && s <= 99) || s !== Math.floor(s)) { $('#pferr', o).textContent = 'Số thứ tự phải là số nguyên từ 1 đến 99.'; return; }
    v.lop = v.lop.toUpperCase(); Store.d.prof = v; Store.d.name = v.ten; Store.d.cls = v.lop; Store.save(); o.remove(); if (onSave) onSave(); };
  setTimeout(() => { const first = PF.map(k => f.elements[k]).find(x => !x.value) || f.elements.tp; first.focus(); }, 30);
}
function profCard() {
  const p = prof();
  if (!profDone()) return `<p style="color:#b45309;margin:6px 0">⚠ Em chưa điền <b>thông tin học sinh</b>. Cần điền trước khi làm bài kiểm tra.</p><button class="btn sm" id="pfbtn">📝 Điền thông tin</button> `;
  return `<table class="hist pfs"><tr><td>Họ và tên</td><td><b>${escH(p.ten)}</b></td></tr><tr><td>Lớp · STT</td><td>${escH(p.lop)} · số ${escH(p.stt)}</td></tr><tr><td>Ngày sinh</td><td>${fmtDate(p.ns)}</td></tr><tr><td>Trường</td><td>${escH(p.tr)}, ${escH(p.tp)}</td></tr><tr><td>Năm học</td><td>${escH(p.nh)}</td></tr></table><button class="btn ghost sm" id="pfbtn" style="margin-top:8px">✏ Sửa thông tin</button> `;
}
/* ---------- Trong app: kết quả tự lưu vào tài khoản (js/auth.js cung cấp window.APP) ---------- */
const sendStatus = () => window.APP ? APP.status() : '';
document.addEventListener('click', e => { if (e.target.id === 'resend' && window.APP) APP.sync(); });
function makeCode(tl) {
  const d = Store.d, p = prof(), body = JSON.stringify({ n: p.ten, c: p.lop, p: PF.map(k => p[k]), t: (tl || d.tests).map(t => t.ip ? [t.ch, t.score, t.right, t.n, t.used || 0, t.at, t.ip, t.ans || []] : [t.ch, t.score, t.right, t.n, t.used || 0, t.at]), l: Object.keys(d.done).length });
  return b64(body) + '.' + hash8(body);
}
function readCode(code) {
  try { const [a, h] = code.trim().split('.'); const body = unb64(a), o = JSON.parse(body); o.ok = hash8(body) === h; return o; } catch (e) { return null; }
}
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfdotTXQrXgz9aZS_uipB78kep3RcmbibIPTVt4hMYVYd8OLA/viewform?usp=pp_url&entry.730519287=';
/* Google Forms báo "Bad Request – Error 400" khi đường liên kết quá dài (đo được: ~8 000 kí tự là lỗi;
   trình duyệt đã đăng nhập Google còn gửi kèm cookie nên ngưỡng thực tế thấp hơn). Vì vậy:
   mã ngắn (≤ FORM_LIM) → điền sẵn vào biểu mẫu; mã dài → tự sao chép mã, mở biểu mẫu trống, học sinh dán rồi bấm Gửi. */
const FORM_LIM = 1800;
function copyNow(txt) {
  let ok = false;
  try { const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); } catch (e) { }
  try { navigator.clipboard.writeText(txt).catch(() => { }); } catch (e) { }
  return ok;
}
function formBtns() {
  const n = Store.d.tests.length, todo = Store.d.tests.filter(t => !t.sub), done = n - todo.length;
  if (!n) return '';
  const resub = done ? '<button class="btn ghost sm" id="resub">Nộp lại tất cả các bài</button>' : '';
  if (!todo.length) return `<div id="formbtns"><p>✅ Em đã mở biểu mẫu nộp cho tất cả ${n} bài. Nếu chưa bấm <b>Gửi</b> ở biểu mẫu, em bấm nút dưới để nộp lại.</p><p>${resub}</p></div>`;
  const enc = encodeURIComponent(makeCode(todo)), ats = todo.map(t => t.at).join(',');
  if (enc.length <= FORM_LIM) return `<div id="formbtns"><p>Còn <b>${todo.length}</b> bài chưa nộp.</p><p><a class="btn" target="_blank" rel="noopener" data-ats="${ats}" style="margin:0 6px 6px 0" href="${FORM_URL}${enc}">📤 Nộp kết quả (${todo.length} bài)</a>${resub}</p></div>`;
  return `<div id="formbtns"><p>Còn <b>${todo.length}</b> bài chưa nộp. Mã kết quả của em dài (có bài làm câu mở) nên không điền sẵn vào biểu mẫu được. Em làm 3 bước:</p><ol><li>Bấm nút <b>“Sao chép mã và mở biểu mẫu”</b>: mã được sao chép tự động, biểu mẫu mở ra.</li><li>Ở biểu mẫu, bấm vào ô <b>Mã kết quả</b> rồi <b>Dán</b> (điện thoại: giữ ngón tay trên ô → Dán; máy tính: Ctrl+V).</li><li>Bấm <b>Gửi</b> ở cuối biểu mẫu.</li></ol><p><a class="btn" target="_blank" rel="noopener" data-ats="${ats}" data-copy="1" style="margin:0 6px 6px 0" href="${FORM_URL}">📋 Sao chép mã và mở biểu mẫu (${todo.length} bài)</a>${resub}</p><p id="fcmsg" style="color:var(--ok)"></p></div>`;
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-ats]');
  if (a) {
    const ats = a.dataset.ats.split(',');
    if (a.dataset.copy) { const code = makeCode(Store.d.tests.filter(t => ats.includes(String(t.at)))); copyNow(code); }
    Store.d.tests.forEach(t => { if (ats.includes(String(t.at))) t.sub = 1; }); Store.save();
    setTimeout(() => { const b = $('#formbtns'); if (b) b.outerHTML = formBtns(); const m = $('#fcmsg') || $('#formbtns p'); if (a.dataset.copy && m) m.insertAdjacentHTML('afterend', '<p style="color:var(--ok)">📋 Đã sao chép mã. Nếu biểu mẫu không dán được, em bấm “Sao chép mã” ở ô bên dưới rồi dán lại.</p>'); }, 400);
    return;
  }
  if (e.target.id === 'resub') { Store.d.tests.forEach(t => { delete t.sub; }); Store.save(); const b = $('#formbtns'); if (b) b.outerHTML = formBtns(); }
});
function codeBox() {
  if (!Store.d.tests.length) return '<p style="color:var(--mute)">Làm ít nhất một bài kiểm tra chương để tạo mã kết quả.</p>';
  const miss = !profDone() ? '<p style="color:#b45309">⚠ Em chưa điền đủ <b>thông tin học sinh</b>. <button class="btn sm" id="pfbtn2">📝 Điền thông tin</button> rồi quay lại lấy mã.</p>' : '';
  if (inApp()) return `${miss}<p id="sendst" style="font-weight:600">${sendStatus()}</p><p>Dự phòng: nếu thầy báo chưa nhận được kết quả, em sao chép mã dưới đây và gửi cho thầy (Zalo, email, …).</p><textarea class="code" readonly rows="3" id="mycode">${makeCode()}</textarea><p><button class="btn sm" id="cpy">📋 Sao chép mã</button> <span id="cpmsg" style="color:var(--ok)"></span></p>`;
  return `${miss}<p><b>Cách nộp kết quả cho thầy:</b> bấm nút bên dưới, biểu mẫu sẽ mở ra với mã của em đã điền sẵn, em chỉ cần bấm <b>Gửi</b> ở cuối biểu mẫu.</p>${formBtns()}<p>Nếu biểu mẫu không tự điền mã, em sao chép mã dưới đây, dán vào ô “Mã kết quả” của biểu mẫu (hoặc gửi cho thầy qua Zalo, email). Mã chứa thông tin học sinh và toàn bộ điểm kiểm tra của em.</p><textarea class="code" readonly rows="3" id="mycode">${makeCode()}</textarea><p><button class="btn sm" id="cpy">📋 Sao chép mã</button> <span id="cpmsg" style="color:var(--ok)"></span></p>`;
}
function wireCode(redo) {
  const pb = $('#pfbtn2'); if (pb) pb.onclick = () => profForm(redo || (() => route()));
  const b = $('#cpy'); if (!b) return; const ta = $('#mycode');
  ta.onclick = () => ta.select();
  b.onclick = () => { ta.select(); const ok = () => $('#cpmsg').textContent = 'Đã sao chép!'; try { navigator.clipboard.writeText(ta.value).then(ok, () => { try { document.execCommand('copy'); ok(); } catch (e) { $('#cpmsg').textContent = 'Hãy bấm vào ô mã rồi nhấn Ctrl+C.'; } }); } catch (e) { $('#cpmsg').textContent = 'Hãy bấm vào ô mã rồi nhấn Ctrl+C.'; } };
}
/* Tạo file .xlsx tối thiểu (không cần thư viện): rows là mảng 2 chiều, dòng đầu là tiêu đề. */
function makeXlsx(rows, sheetName) {
  const enc = new TextEncoder();
  const xe = s => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const col = n => { let s = ''; n++; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const isNum = v => /^-?\d+(,\d+)?$/.test(v) && !/^0\d/.test(v);
  const ncol = Math.max(...rows.map(r => r.length));
  const widths = Array.from({ length: ncol }, (_, j) => Math.min(60, Math.max(8, ...rows.slice(0, 60).map(r => String(r[j] || '').length + 2))));
  const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' + widths.map((w, j) => `<col min="${j + 1}" max="${j + 1}" width="${w}" customWidth="1"/>`).join('') + '</cols><sheetData>' +
    rows.map((r, i) => `<row r="${i + 1}">` + r.map((v, j) => { v = String(v == null ? '' : v); if (v === '') return ''; const ref = col(j) + (i + 1); if (i > 0 && isNum(v)) return `<c r="${ref}"><v>${v.replace(',', '.')}</v></c>`; return `<c r="${ref}" t="inlineStr"${i === 0 ? ' s="1"' : ''}><is><t xml:space="preserve">${xe(v)}</t></is></c>`; }).join('') + '</row>').join('') + '</sheetData></worksheet>';
  const files = [
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xe(sheetName || 'Dữ liệu')}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ['xl/worksheets/sheet1.xml', sheet]
  ];
  const T = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
  const crc = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const parts = [], cen = []; let off = 0;
  const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
  files.forEach(([name, text]) => {
    const nb = enc.encode(name), data = enc.encode(text), c = crc(data);
    const lh = new Uint8Array([0x50, 0x4b, 3, 4, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(c), ...u32(data.length), ...u32(data.length), ...u16(nb.length), 0, 0]);
    parts.push(lh, nb, data);
    cen.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(c), ...u32(data.length), ...u32(data.length), ...u16(nb.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...u32(off)]), nb);
    off += lh.length + nb.length + data.length;
  });
  const cl = cen.reduce((s, x) => s + x.length, 0);
  const end = new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(cl), ...u32(off), 0, 0]);
  return new Blob([...parts, ...cen, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function pageTeacher() {
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › Dành cho giáo viên</div><h1>👩‍🏫 Thu thập điểm của học sinh</h1>
  <div class="card" id="srvbox" style="margin-bottom:16px;${inApp() ? '' : 'display:none'}"><h3 style="margin-top:0">☁ Kết quả từ tài khoản học sinh</h3><p>Mọi bài học sinh làm trong app được lưu tự động. Bấm nút để tải về, xem phân tích và tải Excel.</p><p><button class="btn" id="srv">☁ Tải kết quả của tất cả học sinh</button> <span id="srvmsg" style="color:var(--mute)"></span></p></div><div class="card"><ol><li>Học sinh làm bài kiểm tra chương, rồi vào <b>Kết quả của tôi</b> (hoặc cuối bài kiểm tra) để sao chép <b>mã kết quả</b> và gửi cho thầy/cô.</li><li>Dán các mã vào ô dưới (mỗi mã một dòng) rồi bấm “Đọc kết quả”.</li><li>Bấm “Sao chép bảng” và dán vào Excel/Google Sheets.</li></ol>
  <textarea class="code" id="tin" rows="7" placeholder="Dán mã kết quả của học sinh vào đây, mỗi mã một dòng…">${escH(LS.get('vl11_tcodes') || '')}</textarea>
  <p><label><input type="checkbox" id="best" checked> Chỉ giữ lần làm điểm cao nhất của mỗi học sinh ở mỗi chương</label></p>
  <p><button class="btn" id="rd">Đọc kết quả</button> <button class="btn ghost" id="cp" disabled>📋 Sao chép bảng</button> <button class="btn ghost" id="xl" disabled>⬇ Tải file Excel (.xlsx)</button> <span id="tmsg" style="color:var(--ok)"></span></p><p style="color:var(--mute);font-size:14px;margin:0">Các mã đã dán được lưu trên trình duyệt của máy này để lần sau chỉ cần dán thêm mã mới rồi bấm “Đọc kết quả”. <button class="btn ghost sm" id="clr">Xóa mã đã lưu</button></p></div><div id="tres"></div>`);
  let tsv = '';
  const show = (rows, bad) => {
    if ($('#best').checked) { const m = new Map(); rows.forEach(r => { const k = r.who + '|' + r.ch; if (!m.has(k) || m.get(k).sc < r.sc) m.set(k, r); }); rows = [...m.values()]; }
    rows.sort((a, b) => a.p[1].localeCompare(b.p[1], 'vi') || a.p[2].localeCompare(b.p[2]) || a.p[3].localeCompare(b.p[3], 'vi', { numeric: true }) || (+a.p[6] || 0) - (+b.p[6] || 0) || a.p[4].localeCompare(b.p[4], 'vi') || String(a.ch).localeCompare(String(b.ch), 'vi', { numeric: true }));
    const dt = t => new Date(t).toLocaleString('vi-VN');
    tsv = 'Tỉnh/TP\tTrường\tNăm học\tLớp\tSTT\tHọ và tên\tNgày sinh / SĐT\tChương/Chuyên đề\tĐiểm\tSố câu đúng\tTổng số câu\tThời gian làm (phút)\tThời điểm nộp\tCâu 1\tCâu 2\tCâu 3\tCâu 4\tCâu 5\tCâu 6\tCâu 7\tTC1 (%)\tTC2 (%)\tTC3 (%)\tTC4 (%)\tCâu mở 1 (nội dung)\tCâu mở 2 (nội dung)\tMã GV câu mở 1\tMã GV câu mở 2\n' + rows.map(r => [r.p[0], r.p[1], r.p[2], r.p[3], r.p[6], r.p[4], fmtDate(r.p[5]), cshort(r.ch), String(r.sc).replace('.', ','), r.r, r.q, String(r.m).replace('.', ','), dt(r.at), ...pisaRowCols(r)].join('\t')).join('\n');
    const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    $('#tres').innerHTML = `<div class="card" style="margin-top:16px"><p>Đọc được <b>${rows.length}</b> kết quả${bad ? ` · <span style="color:var(--bad)">${bad} mã không đọc được</span>` : ''}${rows.some(r => !r.ok) ? ' · <span style="color:var(--bad)">có mã bị chỉnh sửa (đánh dấu ⚠)</span>' : ''}.</p><table class="hist"><tr><th>Trường</th><th>Năm học</th><th>Lớp</th><th>STT</th><th>Họ và tên</th><th>Ngày sinh / SĐT</th><th>Chương / CĐ</th><th>Điểm</th><th>Đúng</th><th>Phút</th><th>Thời điểm</th><th></th></tr>${rows.map(r => `<tr><td>${esc(r.p[1])}<br><small>${esc(r.p[0])}</small></td><td>${esc(r.p[2])}</td><td>${esc(r.p[3])}</td><td>${esc(r.p[6])}</td><td>${esc(r.p[4])}</td><td>${esc(fmtDate(r.p[5]))}</td><td>${esc(cshort(r.ch))}</td><td><b>${esc(r.sc)}</b></td><td>${esc(r.r)}/${esc(r.q)}</td><td>${esc(r.m)}</td><td>${dt(r.at)}</td><td>${r.ok ? '' : '⚠'}</td></tr>`).join('')}</table></div>`;
    $('#tres').innerHTML += pisaAnalysis(rows);
    $('#cp').disabled = !rows.length; $('#xl').disabled = !rows.length;
  };
  $('#srv').onclick = () => { const m = $('#srvmsg'); if (!window.APP || !APP.isTeacher()) { m.textContent = 'Chỉ tài khoản giáo viên mới tải được.'; return; } m.textContent = 'Đang tải…'; APP.loadAll().then(rows => { m.textContent = 'Đã tải ' + rows.length + ' bài làm.'; show(rows, 0); }, e => { m.textContent = 'Không tải được: ' + (e && e.message || e); }); };
  $('#rd').onclick = () => {
    const lines = $('#tin').value.split(/\s+/).filter(Boolean); LS.set('vl11_tcodes', [...new Set(lines)].join('\n')); let rows = [], bad = 0, seen = new Set();
    lines.forEach(l => { const o = readCode(l); if (!o) { bad++; return; } const p = o.p || ['', '', '', o.c, o.n, '', '']; const who = p.join('|'); o.t.forEach(t => { const key = who + '|' + t[5]; if (seen.has(key)) return; seen.add(key); rows.push({ p, who, ch: t[0], sc: t[1], r: t[2], q: t[3], m: Math.round(t[4] / 60 * 10) / 10, at: t[5], ip: t[6] || null, ans: t[7] || null, ok: o.ok }); }); });
    show(rows, bad);
  };
  $('#xl').onclick = () => {
    try {
      const d = new Date(), pad = n => String(n).padStart(2, '0'), name = `ket-qua-hoc-sinh-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.xlsx`;
      const blob = makeXlsx(tsv.split('\n').map(l => l.split('\t')), 'Kết quả'), url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
      $('#tmsg').textContent = 'Đã tạo file ' + name + '. Nếu trình duyệt không tải, dùng “Sao chép bảng” rồi dán vào Excel.';
    } catch (e) { $('#tmsg').textContent = 'Không tải được file, hãy dùng “Sao chép bảng” rồi dán vào Excel.'; }
  };
  $('#clr').onclick = () => askYN('Xóa các mã kết quả đã lưu trên trình duyệt này?', () => { LS.set('vl11_tcodes', ''); $('#tin').value = ''; $('#tmsg').textContent = 'Đã xóa mã đã lưu.'; });
  $('#cp').onclick = () => { const ok = () => $('#tmsg').textContent = 'Đã sao chép bảng!'; try { navigator.clipboard.writeText(tsv).then(ok, () => $('#tmsg').textContent = 'Không sao chép tự động được, hãy bôi đen bảng và nhấn Ctrl+C.'); } catch (e) { $('#tmsg').textContent = 'Không sao chép tự động được, hãy bôi đen bảng và nhấn Ctrl+C.'; } };
}

/* ---------- Trang chủ ---------- */
function pageHome() {
  const G = curGrade(), mine = allLessons().filter(l => gradeOf(l.ch) === G), tot = mine.length, done = mine.filter(l => Store.d.done[l.id]).length;
  const chs = CH.filter(c => gradeOf(c) === G);
  render(`
  <section class="hero"><div class="orb">⚛</div>
    <h1>Học Vật lí với thầy Phùng Nhật Anh</h1>
    ${en('Learn Physics with Mr. Phung Nhat Anh')}
    <p>Bài giảng ngắn gọn, ví dụ có hướng dẫn, thí nghiệm ảo, trò chơi và bài kiểm tra tính giờ cho Vật lí 10, 11 và 12 (chương trình GDPT 2018). Em đang xem khối ${G}${chs.some(c => c.kind === 'cd') ? `, kèm ${chs.filter(c => c.kind === 'cd').length} chuyên đề học tập` : ''}.</p>
    <a class="btn white" href="#/ch/${chs[0].id}">Bắt đầu học →</a>${curGrade() !== 11 ? '' : ' <a class="btn white" style="background:#ffffff33;color:#fff" href="#/lab">🔬 Vào phòng thí nghiệm</a>'}
  </section>
  ${gradeTabs(G)}
  <div class="grid g2" style="margin-top:20px">
    <div class="school"><img src="images/truong.jpg" alt="Trường THPT Nguyễn Hữu Huân" onerror="this.parentNode.classList.add('nophoto');this.remove()"><div class="cap">🏫 Phối cảnh Trường THPT Nguyễn Hữu Huân – TP. Hồ Chí Minh</div></div>
    <div class="card"><h2>Tiến độ của bạn</h2><div class="bar" style="--cc:var(--brand)"><i style="width:${done / tot * 100}%"></i></div><p>Đã hoàn thành <b>${done}/${tot}</b> bài học. ${Store.d.name ? 'Chào ' + Store.d.name + '!' : ''}</p>
    ${profCard()}<a class="btn ghost sm" href="#/progress">Xem kết quả của tôi</a></div>
  </div>
  <div class="sec-title"><h2>📚 Các chương học</h2></div>
  <div class="grid g3">${chs.filter(c => c.kind !== 'cd').map(chCard).join('')}
</div>
  ${chs.some(c => c.kind === 'cd') ? `<div class="sec-title"><h2>🧩 Chuyên đề học tập</h2></div>
  <div class="grid g3">${chs.filter(c => c.kind === 'cd').map(chCard).join('')}</div>` : ''}
  ${G === 11 ? `<div class="sec-title"><h2>📝 Ôn tập & đề kiểm tra</h2></div>
  <div class="grid g3"><a class="card lab-card" href="#/exams"><span class="ic">📝</span><b>Đề ôn tập cuối học kì I</b><span style="color:var(--mute);font-size:14px">${EXAMS.length} đề làm trực tuyến, có tính giờ, chấm tự động và lời giải chi tiết.</span></a><a class="card lab-card" href="#/exams"><span class="ic">📥</span><b>Tài liệu tải về</b><span style="color:var(--mute);font-size:14px">Đề bản in (PDF), 8 đề kiểm tra thường xuyên kèm hướng dẫn tự sửa bài.</span></a><a class="card lab-card" href="#/exams"><span class="ic">⭐</span><b>Bài tóm tắt bằng AI tiêu biểu</b><span style="color:var(--mute);font-size:14px">8 bài tóm tắt điểm cao của học sinh để tham khảo cách học.</span></a></div>
  <div class="sec-title"><h2>🌏 Đánh giá theo hướng PISA</h2></div>
  <div class="grid g3"><a class="card lab-card" href="#/pisa"><span class="ic">🌏</span><b>${PISA.length} bài kiểm tra PISA</b><span style="color:var(--mute);font-size:14px">Mỗi bài học một tình huống thực tế, 4 câu hỏi, thang điểm 10, có rubric tự đánh giá.</span></a><a class="card lab-card" href="#/pisacd"><span class="ic">📘</span><b>Chuyên đề cho giáo viên</b><span style="color:var(--mute);font-size:14px">Nguyên tắc, kỹ thuật và ví dụ vận dụng PISA trong đánh giá Vật lí 11 (có bản PDF).</span></a></div>
` : ''}
  <div class="sec-title"><h2>🎮 Vui mà học</h2></div>
  <div class="grid g3">${Object.entries(GAMES).filter(([k, g]) => !g.lesson && G === 11).map(([k, g]) => `<a class="card lab-card" href="#/games/${k}"><span class="ic">${g.icon}</span><b>${g.title}</b><span style="color:var(--mute);font-size:14px">${g.desc}</span>${gameEn(k)}</a>`).join('')}<a class="card lab-card" href="#/games"><span class="ic">🧩</span><b>${Object.values(GAMES).filter(g => g.lesson && gradeOf(CH.find(c => String(c.id) === g.lesson.split('.')[0]) || {}) === G).length} game mô phỏng theo bài</b><span style="color:var(--mute);font-size:14px">Mỗi bài một game giải đố vật lí nhiều màn: ${G === 12 ? 'chuyển thể, nội năng, thang nhiệt độ, nhiệt dung riêng…' : G === 10 ? 'an toàn thí nghiệm, đồ thị, rơi tự do, ném…' : 'con lắc, sóng, điện tích, mạch điện…'} Thu thập sao!</span></a></div>`);
  const pb = $('#pfbtn'); if (pb) pb.onclick = () => profForm(pageHome);
  wireGrade(pageHome);
}
const gradeTabs = G => `<div class="grade-tabs">${[10, 11, 12].map(g => `<button class="btn ${g === G ? '' : 'ghost'}" data-grade="${g}">Khối ${g}</button>`).join('')}</div>`;
function wireGrade(redo) { $$('[data-grade]', app).forEach(b => b.onclick = () => { setGrade(+b.dataset.grade); redo(); }); }

/* ---------- Trang chương ---------- */
function pageChapter(id) {
  const c = CH.find(x => x.id === id); if (!c) return pageHome();
  setGrade(gradeOf(c));
  const last = Store.d.tests.filter(t => t.ch === id).slice(-1)[0];
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › ${cname(c)}</div>
  <div class="lhead" style="--cc:${c.color}"><h1>${c.icon} ${cname(c)}. ${c.title}</h1>${bi() ? `<p><i>${c.en}</i></p>` : ''}<p>${c.desc}</p></div>
  <div class="sec-title"><h2>Các bài học</h2></div>
  <ul class="lesson-list" style="--cc:${c.color}">${c.lessons.map(l => `<li><a href="#/lesson/${l.id}"><span class="n">${lno({ ...l, ch: c })}</span><span class="t">${l.title}${bi() ? ` <span class="en t-en">– ${l.en.title}</span>` : ''}</span><span class="st ${Store.d.done[l.id] ? 'done' : ''}">${Store.d.done[l.id] ? '✓ Đã học' : (Store.d.quiz[l.id] !== undefined ? 'Quiz ' + Store.d.quiz[l.id] + '/5' : '')}</span></a></li>`).join('')}</ul>
  <div class="sec-title"><h2>📝 Bài kiểm tra ${c.kind === 'cd' ? 'chuyên đề' : 'chương'}</h2></div>
  <div class="card"><p>${c.test.qs.length} câu trắc nghiệm · ${c.test.time} phút · tự động nộp khi hết giờ · xem điểm và đáp án đúng/sai ngay sau khi nộp.</p>${last ? `<p>Lần gần nhất: <b>${last.score}/10</b> (${last.right}/${last.n} câu)</p>` : ''}<a class="btn" href="#/test/${c.id}">Bắt đầu làm bài</a></div>`);
}

function prepQ(q) { const idx = shuffle([0, 1, 2, 3]); return { q: q.q, o: idx.map(i => q.o[i]), a: idx.indexOf(q.a), e: q.e, en: q.en ? { q: q.en[0], o: idx.map(i => q.en[1][i]), e: q.en[2] } : null }; }
const enQ = q => q.en ? `<div class="en2">${q.en.q}</div>` : '';
const enO = (q, j) => q.en ? `<span class="en2">${q.en.o[j]}</span>` : '';
/* ---------- Bài học ---------- */
function quizWidget(box, qs, key, onDone) {
  let ans = 0, right = 0; const sq = qs.map(prepQ);
  box.innerHTML = sq.map((q, i) => `<div class="quiz-q" data-i="${i}"><div class="qt">Câu ${i + 1}. ${q.q}${enQ(q)}</div><div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}"><span class="k">${'ABCD'[j]}.</span><span>${o}${enO(q, j)}</span></button>`).join('')}</div><div class="expl"></div></div>`).join('') + '<div id="qres"></div>';
  $$('.quiz-q', box).forEach((qq, i) => $$('.opt', qq).forEach(b => b.onclick = () => {
    const j = +b.dataset.j, q = sq[i]; $$('.opt', qq).forEach(x => x.disabled = true);
    $$('.opt', qq)[q.a].classList.add('right'); const ok = j === q.a; if (!ok) b.classList.add('wrong'); else right++; ans++; Music.beep(ok);
    const ex = $('.expl', qq); ex.innerHTML = (ok ? '✅ <b>Chính xác!</b> ' : '❌ <b>Chưa đúng.</b> ') + q.e + (q.en && q.en.e ? `<div class="en2">${ok ? 'Correct! ' : 'Not quite. '}${q.en.e}</div>` : ''); ex.classList.add('show'); if (!ok) ex.classList.add('bad');
    if (ans === sq.length) { $('#qres', box).innerHTML = `<div class="score"><span class="big">${right}/${sq.length}</span><div><b>${right === sq.length ? 'Tuyệt vời! 🎉' : right >= 3 ? 'Khá tốt, xem lại các câu sai nhé.' : 'Hãy đọc lại bài và thử lại.'}</b><br><button class="btn sm" id="retry">Làm lại</button></div></div>`; $('#retry', box).onclick = () => quizWidget(box, qs, key, onDone); onDone(right); }
  }));
}
function lessonGames(id) {
  const gs = Object.entries(GAMES).filter(([k, g]) => g.lesson === id); if (!gs.length && !LECT[id]) return '';
  return `<section class="sec card" id="sg"><h2>🎮 Chơi mà học</h2>${gs.map(([k, g]) => `<a class="gk-lesson" href="#/games/${k}"><span class="ic">${g.icon}</span><span><b>${g.title}</b><br><span style="color:var(--mute)">${g.desc}</span>${gameEn(k)}</span><span class="chip">⭐ ${Store.d.games[k] || 0}/${g.levels.length * 3}</span></a>`).join('')}
  ${LECT[id] ? `<a class="gk-lesson" href="https://phungnhatanh.github.io/vatli11/${LECT[id]}" target="_blank" rel="noopener"><span class="ic">📥</span><span><b>Bài giảng song ngữ Việt – Anh (PowerPoint)</b><br><span style="color:var(--mute)">Có nút <b>Listen</b> đọc tiếng Anh chuẩn Mỹ trên từng slide, công thức Equation, ví dụ, đề kiểm tra.</span><span class="en2">Bilingual slides with an English audio button on each slide.</span></span><span class="chip">PPTX</span></a>` : ''}</section>`;
}
function pageLesson(id) {
  const L = findLesson(id); if (!L) return pageHome(); const c = L.ch; setGrade(gradeOf(c)); const all = allLessons().filter(x => gradeOf(x.ch) === gradeOf(c)), i = all.findIndex(x => x.id === id), prev = all[i - 1], next = all[i + 1], sim = SIMS[L.sim];
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › <a href="#/ch/${c.id}">${cname(c)}. ${c.title}</a> › Bài ${lno(L)}</div>
  <div class="lhead" style="--cc:${c.color}"><h1>Bài ${lno(L)}. ${L.title}</h1>${en(L.en.title)}<p><b>Mục tiêu:</b> ${L.goal}</p></div>
  <div class="tabs"><a href="#" data-s="s1">📖 Kiến thức</a><a href="#" data-s="s2">🔬 Thí nghiệm</a>${VIDEOS[id] ? '<a href="#" data-s="sv">🎬 Video</a>' : ''}<a href="#" data-s="sg">🎮 Game</a><a href="#" data-s="s3">✍ Ví dụ</a><a href="#" data-s="s4">❓ Kiểm tra nhanh</a></div>
  <section class="sec card" id="s1"><h2>📖 Kiến thức cần nhớ</h2>${L.html}
    <div class="vocab">${L.en.html ? `<h3>🇬🇧 Key knowledge in English</h3>${L.en.html}` : ''}<h3>🇬🇧 English summary</h3><p class="en" style="display:block;font-style:normal;color:var(--ink)">${L.en.sum}</p><table class="t"><tr><th>Tiếng Việt</th><th>English</th></tr>${L.en.vocab.map(v => `<tr><td>${v[0]}</td><td><b>${v[1]}</b></td></tr>`).join('')}</table></div></section>
  ${aiBlock(id)}
  ${typeof phieuBlock === 'function' ? phieuBlock(id) : ''}
  ${sim ? `<section class="sec" id="s2"><h2>🔬 Thí nghiệm ảo: ${sim.title}</h2>${simEn(L.sim)}<div id="simbox"></div>${phetBlock(L.sim)}</section>${phetSection(L, 1)}` : phetSection(L)}
  ${videoBlock(id)}
  ${lessonGames(id)}
  <section class="sec" id="s3"><h2>✍ Ví dụ có hướng dẫn</h2><p style="color:var(--mute)">Tự suy nghĩ trước, sau đó bấm <b>Gợi ý</b>, cuối cùng mới xem <b>Lời giải</b>.</p>
    ${L.ex.map((e, k) => `<div class="ex"><div class="ex-q"><b>Ví dụ ${k + 1}.</b> ${e.q}${e.en ? `<div class="en2">${e.en[0]}</div>` : ''}</div><div class="ex-btns"><button class="btn sm ghost" data-t="h">💡 Gợi ý</button><button class="btn sm" data-t="s">✔ Lời giải</button></div><div class="ex-body" data-b="h"><h4>Gợi ý</h4>${e.hint}${e.en && e.en[1] ? `<div class="en2"><b>Hint:</b> ${e.en[1]}</div>` : ''}</div><div class="ex-body" data-b="s"><h4>Lời giải</h4>${e.sol}${e.en && e.en[2] ? `<div class="en2"><b>Solution:</b> ${e.en[2]}</div>` : ''}</div></div>`).join('')}</section>
  <section class="sec" id="s4"><h2>❓ Kiểm tra nhanh (5 câu)</h2><div id="quizbox"></div></section>
  ${pisaLink(id)}
  <div class="pager">${prev ? `<a class="btn ghost" href="#/lesson/${prev.id}">← Bài ${lno(prev)}</a>` : '<span></span>'}<button class="btn" id="markdone">${Store.d.done[id] ? '✓ Đã hoàn thành bài' : 'Đánh dấu đã học xong'}</button>${next ? `<a class="btn ghost" href="#/lesson/${next.id}">Bài ${lno(next)} →</a>` : `<a class="btn ghost" href="#/test/${c.id}">Làm bài kiểm tra chương →</a>`}</div>`);
  if (sim) sim.build($('#simbox'));
  $$('.ex', app).forEach(ex => ex.onclick = e => { const t = e.target.dataset.t; if (!t) return; $$('.ex-body', ex).forEach(b => b.classList.toggle('open', b.dataset.b === t ? !b.classList.contains('open') : (t === 's' ? b.classList.contains('open') : false))); });
  quizWidget($('#quizbox'), L.quiz, id, r => { Store.d.quiz[id] = Math.max(Store.d.quiz[id] || 0, r); if (r >= 4) Store.d.done[id] = true; Store.save(); const m = $('#markdone'); if (Store.d.done[id]) m.textContent = '✓ Đã hoàn thành bài'; });
  $('#markdone').onclick = () => { Store.d.done[id] = true; Store.save(); $('#markdone').textContent = '✓ Đã hoàn thành bài'; };
  $$('.tabs a', app).forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.s).scrollIntoView({ behavior: 'smooth' }); });
}

/* Khối 10: thí nghiệm ảo là mô phỏng PhET nêu trong bài giảng */
function phetSection(L, them) {
  if (!L.phet || !L.phet.length) return '';
  return `<section class="sec"${them ? '' : ' id="s2"'}><h2>🔬 ${them ? 'Thêm thí nghiệm ảo' : 'Thí nghiệm ảo'} (PhET)</h2>${L.phet.map(p => `<div class="card phet-box" style="margin-top:10px"><b>🌐 ${p[0]}</b><p style="margin:6px 0">👀 ${p[2]}</p>${phetBtns(p[1])}<div class="phet-frame"></div></div>`).join('')}<small style="color:var(--mute)">Cần kết nối Internet.</small></section>`;
}

/* ---------- Bài kiểm tra chương ---------- */
function pageTest(id) {
  const c = CH.find(x => x.id === id); if (!c) return pageHome();
  const hist = Store.d.tests.filter(t => t.ch === id).slice(-5).reverse();
  render(`<div class="crumb"><a href="#/">Trang chủ</a> › <a href="#/ch/${id}">${cname(c)}</a> › Kiểm tra</div>
  <div class="lhead" style="--cc:${c.color}"><h1>📝 Kiểm tra ${cname(c)}. ${c.title}</h1><p>${c.test.qs.length} câu · ${c.test.time} phút · mỗi câu 1 điểm quy về thang 10</p></div>
  <div class="card" style="margin-top:18px"><h3>Lưu ý</h3><ul><li>Đồng hồ đếm ngược bắt đầu khi em bấm “Bắt đầu”. Hết giờ hệ thống tự nộp bài.</li><li>Có thể quay lại sửa đáp án trước khi nộp.</li><li>Sau khi nộp, em biết ngay điểm, câu đúng, câu sai và lời giải.</li></ul><button class="btn" id="go">▶ Bắt đầu làm bài</button></div>
  ${hist.length ? `<div class="card" style="margin-top:16px"><h3>Các lần làm gần đây</h3><table class="hist"><tr><th>Thời điểm</th><th>Điểm</th><th>Đúng</th></tr>${hist.map(h => `<tr><td>${new Date(h.at).toLocaleString('vi-VN')}</td><td><b>${h.score}</b></td><td>${h.right}/${h.n}</td></tr>`).join('')}</table></div>` : ''}`);
  $('#go').onclick = () => { if (profDone()) runTest(c); else profForm(() => runTest(c)); };
}
function runTest(c) {
  const qs = shuffle(c.test.qs).map(prepQ), n = qs.length, A = new Array(n).fill(-1);
  let cur = 0, left = c.test.time * 60, finished = false; const total = left;
  render(`<div class="timer"><span>⏱</span><span class="clock" id="clk"></span><div class="pal" id="pal" style="flex:1"></div><button class="btn sm" id="sub">Nộp bài</button></div><div id="qa"></div>`);
  function paint() {
    $('#pal').innerHTML = qs.map((_, i) => `<button class="${A[i] >= 0 ? 'ans' : ''} ${i === cur ? 'cur' : ''}" data-i="${i}">${i + 1}</button>`).join('');
    $$('#pal button').forEach(b => b.onclick = () => { cur = +b.dataset.i; paint(); });
    const q = qs[cur]; $('#qa').innerHTML = `<div class="quiz-q"><div class="qt">Câu ${cur + 1}/${n}. ${q.q}${enQ(q)}</div><div class="opts">${q.o.map((o, j) => `<button class="opt ${A[cur] === j ? 'sel' : ''}" data-j="${j}"><span class="k">${'ABCD'[j]}.</span><span>${o}${enO(q, j)}</span></button>`).join('')}</div></div><div class="pager"><button class="btn ghost" id="pv" ${cur === 0 ? 'disabled' : ''}>← Câu trước</button><button class="btn ghost" id="nx" ${cur === n - 1 ? 'disabled' : ''}>Câu sau →</button></div>`;
    $$('#qa .opt').forEach(b => b.onclick = () => { A[cur] = +b.dataset.j; paint(); }); $('#pv').onclick = () => { cur--; paint(); }; $('#nx').onclick = () => { cur++; paint(); };
  }
  function clock() { const m = Math.floor(left / 60), s = left % 60, e = $('#clk'); if (!e) return; e.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); e.classList.toggle('low', left <= 60); }
  function finish(auto, forced) {
    if (finished) return; if (!auto && !forced && A.includes(-1)) { askYN(`Em còn ${A.filter(x => x < 0).length} câu chưa trả lời. Vẫn nộp bài?`, () => finish(false, true)); return; } finished = true; clearInterval(timerHandle);
    const right = qs.filter((q, i) => A[i] === q.a).length, score = Math.round(right / n * 100) / 10, used = total - left;
    Store.d.tests.push({ ch: c.id, score, right, n, at: Date.now(), used }); Store.save();
    render(`<div class="lhead" style="--cc:${c.color}"><h1>${auto ? '⏰ Hết giờ! ' : ''}Kết quả: ${String(score).replace('.', ',')}/10</h1><p>Đúng ${right}/${n} câu · Thời gian làm bài ${Math.floor(used / 60)} phút ${used % 60} giây${Store.d.name ? ' · ' + Store.d.name : ''}</p></div>
    <div class="card" style="margin:16px 0"><h3>Bảng câu hỏi</h3><div class="pal">${qs.map((q, i) => `<button class="${A[i] === q.a ? 'ok' : 'no'}" onclick="document.getElementById('r${i}').scrollIntoView({behavior:'smooth'})">${i + 1}</button>`).join('')}</div><p style="color:var(--mute)">Xanh: đúng · Đỏ: sai hoặc bỏ trống</p></div>
    ${qs.map((q, i) => `<div class="quiz-q" id="r${i}"><div class="qt">Câu ${i + 1}. ${q.q}${enQ(q)}</div><div class="opts">${q.o.map((o, j) => `<div class="opt ${j === q.a ? 'right' : (j === A[i] ? 'wrong' : '')}"><span class="k">${'ABCD'[j]}.</span><span>${o}${j === q.a ? ' ✔' : (j === A[i] ? ' ✘ (em chọn)' : '')}${enO(q, j)}</span></div>`).join('')}</div><div class="expl show ${A[i] === q.a ? '' : 'bad'}">${A[i] < 0 ? '⚠ Em chưa trả lời. ' : ''}<b>Giải thích:</b> ${q.e}${q.en ? `<div class="en2"><b>Explanation:</b> ${q.en.e}</div>` : ''}</div></div>`).join('')}
    <div class="card" style="margin:16px 0"><h3>📤 Gửi kết quả cho thầy</h3>${codeBox()}</div><div class="pager"><a class="btn ghost" href="#/ch/${c.id}">← Về chương</a><button class="btn" onclick="go('/test/${c.id}')">Làm lại</button></div>`); wireCode();
    Music.beep(score >= 5);
  }
  $('#sub').onclick = () => finish(false); paint(); clock();
  timerHandle = setInterval(() => { left--; clock(); if (left <= 0) finish(true); }, 1000);
}

/* ---------- Phòng thí nghiệm / Trò chơi ---------- */
function pageLab(k) {
  if (k && SIMS[k]) { const s = SIMS[k]; render(`<div class="crumb"><a href="#/lab">Phòng thí nghiệm</a> › ${s.title}</div><h1>${s.icon} ${s.title}</h1>${simEn(k)}<div id="simbox"></div>${phetBlock(k)}`); s.build($('#simbox')); return; }
  render(`<h1>🔬 Phòng thí nghiệm ảo</h1><p style="color:var(--mute)">Kéo thanh trượt, quan sát và rút ra quy luật. Mỗi thí nghiệm cũng nằm trong bài học tương ứng. Phía dưới là các mô phỏng chính thức của <a target="_blank" rel="noopener" href="https://phet.colorado.edu/vi/">PhET (Đại học Colorado)</a>.</p><div class="grid g3">${Object.entries(SIMS).map(([k, s]) => `<a class="card lab-card" href="#/lab/${k}"><span class="ic">${s.icon}</span><b>${s.title}</b><span style="color:var(--mute);font-size:14px">${s.desc}</span>${simEn(k)}</a>`).join('')}</div><div class="sec-title"><h2>🌐 Mô phỏng PhET</h2></div><div class="grid g2">${Object.keys(PHET).map(s => `<div class="card phet-box"><b>${PHET[s]}</b>${phetBtns(s)}<div class="phet-frame"></div></div>`).join('')}</div>`);
}
function pageGames(k) {
  if (k && GAMES[k]) { const g = GAMES[k]; render(`<div class="crumb"><a href="#/games">Trò chơi</a> › ${g.title}</div><h1>${g.icon} ${g.title}</h1>${gameEn(k)}<div class="card gm-area" id="gm"></div>`); g.build($('#gm')); return; }
  const gcard = ([k, g]) => `<a class="card lab-card" href="#/games/${k}"><span class="ic">${g.icon}</span><b>${g.lesson ? `Bài ${g.lesson.split('.')[1]}: ` : ''}${g.title}</b><span style="color:var(--mute);font-size:14px">${g.desc}</span>${gameEn(k)}<span class="chip">${g.lesson ? `⭐ ${Store.d.games[k] || 0}/${g.levels.length * 3}` : `Kỉ lục: ${Store.d.games[k] ?? '–'}`}</span></a>`;
  const G = curGrade(), E = Object.entries(GAMES);
  render(`<h1>🎮 Trò chơi vật lí</h1>
  <a class="card th-banner" href="#/thi"><span class="ic">🏆</span><span><b>Đấu trường – thi đua trên điện thoại</b><br><span style="color:var(--mute)">Ôn PISA cho giáo viên · Thi cá nhân học sinh · Leo núi tri thức 4 đội. Tính giờ, điểm tốc độ, bảng xếp hạng, vào phòng bằng mã PIN.</span></span><span class="btn sm">Vào →</span></a>
  ${gradeTabs(G)}
  <p style="color:var(--mute)">Mỗi bài có một game mô phỏng nhiều màn chơi. Hoàn thành màn trước để mở màn sau; càng ít lần thử càng nhiều sao.</p>
  ${CH.filter(c => gradeOf(c) === G).map(c => { const gs = E.filter(([k, g]) => g.lesson && g.lesson.split('.')[0] === String(c.id)); return gs.length ? `<div class="sec-title"><h2>${cname(c)}. ${c.title}</h2></div><div class="grid g3">${gs.map(gcard).join('')}</div>` : ''; }).join('')}
  ${G === 11 ? `<div class="sec-title"><h2>🎲 Trò chơi tổng hợp</h2></div><div class="grid g3">${E.filter(([k, g]) => !g.lesson).map(gcard).join('')}</div>` : ''}`);
  wireGrade(() => pageGames());
}

/* ---------- Kết quả ---------- */
function pageProgress() {
  const rows = allLessons();
  render(`<h1>📊 Kết quả của tôi</h1><div class="card" style="margin-bottom:16px"><h3>Thông tin học sinh</h3>${profCard()}</div>
  <div class="card"><h3>Bài học & kiểm tra nhanh</h3><table class="hist"><tr><th>Bài</th><th>Trạng thái</th><th>Kiểm tra nhanh tốt nhất</th></tr>${rows.map(l => `<tr><td>${l.ch.kind === 'cd' ? (l.ch.grade !== 11 && l.ch.grade ? 'K' + l.ch.grade + ' · ' : '') + 'CĐ ' + l.ch.rn + ' · Bài ' + l.no : (l.ch.grade ? 'K' + l.ch.grade + ' · ' : '') + lno(l)} ${l.title}</td><td class="${Store.d.done[l.id] ? 'done' : ''}">${Store.d.done[l.id] ? '✓ Đã học' : '–'}</td><td>${Store.d.quiz[l.id] !== undefined ? Store.d.quiz[l.id] + '/5' : '–'}</td></tr>`).join('')}</table></div>
  <div class="card" style="margin-top:16px"><h3>Bài kiểm tra chương và đề ôn tập</h3>${Store.d.tests.length ? `<table class="hist"><tr><th>Chương / Chuyên đề</th><th>Thời điểm</th><th>Điểm</th><th>Đúng</th></tr>${Store.d.tests.slice().reverse().map(t => `<tr><td>${cshort(t.ch)}</td><td>${new Date(t.at).toLocaleString('vi-VN')}</td><td><b>${t.score}</b></td><td>${t.right}/${t.n}</td></tr>`).join('')}</table>` : '<div class="empty">Chưa có bài kiểm tra nào.</div>'}</div>
  <div class="card" style="margin-top:16px"><h3>Trò chơi</h3>${Object.entries(GAMES).map(([k, g]) => `<p>${g.icon} ${g.title}: <b>${Store.d.games[k] ?? '–'}</b> (${g.best})</p>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h3>📤 Gửi kết quả cho thầy</h3>${codeBox()}</div>${inApp() ? '<p style="color:var(--mute);font-size:14px">Kết quả được lưu vào tài khoản của em, đăng nhập trên máy khác vẫn thấy.</p>' : '<p style="color:var(--mute);font-size:14px">Kết quả được lưu trên trình duyệt của thiết bị này.</p><button class="btn ghost sm" id="rst">Xóa toàn bộ kết quả</button>'}`);
  wireCode(pageProgress); const pb = $('#pfbtn'); if (pb) pb.onclick = () => profForm(pageProgress); const rb = $('#rst'); if (rb) rb.onclick = () => askYN('Xóa toàn bộ kết quả đã lưu trên thiết bị này?', () => { Store.reset(); pageProgress(); });
}

/* ---------- Nút giao diện ---------- */
(function init() {
  const root = document.documentElement;
  if (LS.get('vl_theme') === 'dark') root.dataset.theme = 'dark';
  $('#themeBtn').onclick = () => { const d = root.dataset.theme === 'dark'; if (d) delete root.dataset.theme; else root.dataset.theme = 'dark'; LS.set('vl_theme', d ? 'light' : 'dark'); };
  const lb = $('#langBtn'); if (LS.get('vl_bi') === '1') { document.body.classList.add('bi'); lb.textContent = 'VI·EN'; }
  lb.onclick = () => { const on = document.body.classList.toggle('bi'); lb.textContent = on ? 'VI·EN' : 'VI'; LS.set('vl_bi', on ? '1' : '0'); route(); };
  const mb = $('#musicBtn'); mb.onclick = () => { const on = Music.toggle(); mb.style.background = on ? 'var(--brand)' : ''; mb.style.color = on ? '#fff' : ''; mb.title = on ? 'Tắt nhạc nền' : 'Bật nhạc nền'; };
  window.addEventListener('hashchange', route); route();
})();



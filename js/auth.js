/* Tài khoản học sinh + đồng bộ kết quả (Firebase Authentication + Cloud Firestore).
   Chạy sau app.js. Dùng các hàm chung của app.js: Store, route, prof, trField, schoolYears, escH, cshort, pisaRowCols. */
import { FIREBASE_CONFIG, TEACHER_EMAILS } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { initializeFirestore, getFirestore, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, setDoc, collection, query, where, getDocs, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const TEACH = TEACHER_EMAILS.map(x => x.trim().toLowerCase());
let auth = null, db = null, me = null, stu = null, teacher = false, regWait = null;
const pending = new Set();

/* ---------- Giao diện khung đăng nhập ---------- */
const head = `<div style="text-align:center;margin-bottom:6px"><div class="logo" style="margin:0 auto 8px;width:56px;height:56px;font-size:30px">⚛</div><h2 style="margin:0;font-size:21px">Học Vật lí với thầy Phùng Nhật Anh</h2><p style="margin:4px 0 0;color:var(--mute);font-size:14px">THPT Nguyễn Hữu Huân · Vật lí 10 – 11 – 12</p></div>`;
const row = (vi, input) => `<label class="pf"><span>${vi}</span>${input}</label>`;
const lnk = (id, t) => `<button type="button" id="${id}" style="background:none;border:0;padding:0;color:var(--brand);font:inherit;font-weight:600;cursor:pointer">${t}</button>`;
const errBox = '<p id="gmsg" style="color:var(--bad);min-height:1.2em;margin:8px 0"></p>';
const full = 'style="width:100%;justify-content:center;margin-top:4px"';
function gate(html, closable) {
  let g = document.getElementById('gate');
  if (!g) { g = document.createElement('div'); g.id = 'gate'; document.body.appendChild(g); }
  g.className = 'modal' + (closable ? '' : ' gate');
  g.innerHTML = `<div class="modal-box wide">${html}</div>`;
  if (closable) g.onclick = e => { if (e.target === g || e.target.dataset.n !== undefined) g.remove(); }; else g.onclick = null;
  return g;
}
const isThi = () => /^#\/?thi/.test(location.hash);
const closeGate = () => { const g = document.getElementById('gate'); if (g) g.remove(); };
const gmsg = (t, ok) => { const m = document.getElementById('gmsg'); if (m) { m.style.color = ok ? 'var(--ok)' : 'var(--bad)'; m.textContent = t; } };
const ERR = {
  'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.', 'auth/wrong-password': 'Mật khẩu không đúng.', 'auth/user-not-found': 'Chưa có tài khoản với email này.',
  'auth/invalid-login-credentials': 'Email hoặc mật khẩu không đúng.',
  'auth/email-already-in-use': 'Email này đã được đăng ký. Em hãy đăng nhập, hoặc bấm “Quên mật khẩu”.', 'auth/invalid-email': 'Email không hợp lệ.',
  'auth/weak-password': 'Mật khẩu cần ít nhất 6 ký tự.', 'auth/too-many-requests': 'Em thử sai nhiều lần. Đợi vài phút rồi thử lại, hoặc bấm “Quên mật khẩu”.',
  'auth/network-request-failed': 'Không có mạng. Em kiểm tra kết nối rồi thử lại.', 'auth/missing-email': 'Em nhập email.'
};
const em = e => ERR[e && e.code] || ('Có lỗi: ' + ((e && e.message) || e));

function viewLogin(note) {
  const g = gate(`${head}<h3 style="margin:14px 0 6px">Đăng nhập</h3>${note ? `<p style="color:var(--ok);margin:0 0 6px">${note}</p>` : ''}
  <form id="lf" autocomplete="on">${row('Email', '<input class="fld" name="email" type="email" required autocomplete="username" inputmode="email">')}
  ${row('Mật khẩu', '<input class="fld" name="pw" type="password" required autocomplete="current-password">')}${errBox}
  <button class="btn" ${full}>Đăng nhập</button></form>
  <p style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:16px 0 0">${lnk('toReg', 'Chưa có tài khoản? Đăng ký')}${lnk('toFg', 'Quên mật khẩu?')}</p>`);
  const f = g.querySelector('#lf');
  g.querySelector('#toReg').onclick = viewRegister; g.querySelector('#toFg').onclick = () => viewForgot(f.elements.email.value);
  f.onsubmit = async e => {
    e.preventDefault(); const b = f.querySelector('button.btn'); b.disabled = true; gmsg('Đang đăng nhập…', true);
    try { await signInWithEmailAndPassword(auth, f.elements.email.value.trim().toLowerCase(), f.elements.pw.value); }
    catch (err) { gmsg(em(err)); b.disabled = false; }
  };
}

function profFields(p) {
  const yrs = schoolYears(), nh = p.nh || yrs[1];
  return `${row('Họ và tên', `<input class="fld" name="ten" required maxlength="60" placeholder="Ví dụ: Nguyễn Văn An" value="${escH(p.ten || '')}">`)}
  ${row('Lớp', `<input class="fld" name="lop" required maxlength="15" placeholder="Ví dụ: 11A3" value="${escH(p.lop || '')}">`)}
  ${row('Số thứ tự trong danh sách lớp', `<input class="fld" name="stt" type="number" required min="1" max="99" step="1" inputmode="numeric" placeholder="Ví dụ: 12" value="${escH(p.stt || '')}">`)}
  ${row('Trường', trField(p.tr || ''))}
  ${row('Tỉnh/Thành phố', `<input class="fld" name="tp" required maxlength="60" value="${escH(p.tp || 'TP. Hồ Chí Minh')}">`)}
  ${row('Năm học', `<select class="fld" name="nh">${yrs.map(y => `<option ${y === nh ? 'selected' : ''}>${y}</option>`).join('')}</select>`)}
  ${row('Số điện thoại', `<input class="fld" name="sdt" type="tel" required maxlength="13" inputmode="tel" placeholder="Ví dụ: 0912345678" value="${escH(p.sdt || '')}">`)}`;
}
function wireTr(f) { const sl = f.elements.trsel, ti = f.elements.tr; const sync = () => { ti.style.display = sl.value === '__other' ? '' : 'none'; }; sl.onchange = sync; sync(); }
function readProf(f) {
  const sl = f.elements.trsel; if (sl.value !== '__other') f.elements.tr.value = sl.value;
  const v = {}; ['ten', 'lop', 'stt', 'tr', 'tp', 'nh', 'sdt'].forEach(k => v[k] = f.elements[k].value.trim().replace(/\s+/g, ' '));
  const miss = Object.keys(v).find(k => !v[k]); if (miss) return [null, 'Em cần điền đầy đủ tất cả các mục.'];
  const s = +v.stt; if (!(s >= 1 && s <= 99) || s !== Math.floor(s)) return [null, 'Số thứ tự phải là số nguyên từ 1 đến 99.'];
  v.sdt = v.sdt.replace(/[\s.\-]/g, '').replace(/^\+?84/, '0'); if (!/^0\d{9}$/.test(v.sdt)) return [null, 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.'];
  v.stt = s; v.lop = v.lop.toUpperCase(); return [v, ''];
}

function viewRegister() {
  const g = gate(`${head}<h3 style="margin:14px 0 6px">Đăng ký tài khoản</h3><form id="rf" autocomplete="on">${profFields({})}
  ${row('Email (dùng để đăng nhập và lấy lại mật khẩu)', '<input class="fld" name="email" type="email" required autocomplete="email" inputmode="email" placeholder="Ví dụ: an.nguyen@gmail.com">')}
  ${row('Mật khẩu (ít nhất 6 ký tự)', '<input class="fld" name="pw" type="password" required minlength="6" autocomplete="new-password">')}
  ${row('Nhập lại mật khẩu', '<input class="fld" name="pw2" type="password" required minlength="6" autocomplete="new-password">')}
  <label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:14px"><input type="checkbox" name="ok" style="margin-top:4px"> <span>Em đồng ý cung cấp các thông tin trên để thầy/cô theo dõi kết quả học tập. Thông tin chỉ thầy/cô phụ trách xem được.</span></label>
  ${errBox}<button class="btn" ${full}>Tạo tài khoản</button></form><p style="margin:16px 0 0">${lnk('toLg', '← Đã có tài khoản? Đăng nhập')}</p>`);
  const f = g.querySelector('#rf'); wireTr(f); g.querySelector('#toLg').onclick = () => viewLogin();
  f.onsubmit = e => {
    e.preventDefault(); const [v, bad] = readProf(f); if (!v) return gmsg(bad);
    const email = f.elements.email.value.trim().toLowerCase(), pw = f.elements.pw.value;
    if (pw.length < 6) return gmsg('Mật khẩu cần ít nhất 6 ký tự.'); if (pw !== f.elements.pw2.value) return gmsg('Hai lần nhập mật khẩu chưa khớp.');
    if (!f.elements.ok.checked) return gmsg('Em đánh dấu ô đồng ý ở trên để tiếp tục.');
    const b = f.querySelector('button.btn'); b.disabled = true; gmsg('Đang tạo tài khoản…', true);
    regWait = (async () => {
      const c = await createUserWithEmailAndPassword(auth, email, pw);
      await setDoc(doc(db, 'students', c.user.uid), { ...v, email, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
      stu = { ...v, email }; LS.set('vl11_stu_' + c.user.uid, JSON.stringify(stu));
    })();
    regWait.catch(err => { gmsg(em(err)); b.disabled = false; regWait = null; });
  };
}

function viewForgot(email0) {
  const g = gate(`${head}<h3 style="margin:14px 0 6px">Quên mật khẩu</h3><p style="margin:0 0 8px">Em nhập email đã dùng khi đăng ký. App sẽ gửi thư có <b>đường link đặt lại mật khẩu</b> về email đó.</p>
  <form id="ff">${row('Email', `<input class="fld" name="email" type="email" required inputmode="email" value="${escH(email0 || '')}">`)}${errBox}<button class="btn" ${full}>Gửi thư đặt lại mật khẩu</button></form>
  <p style="margin:16px 0 0">${lnk('toLg', '← Quay lại đăng nhập')}</p><p style="color:var(--mute);font-size:13px">Quên cả email đăng ký? Em nhắn thầy/cô để được hỗ trợ.</p>`);
  const f = g.querySelector('#ff'); g.querySelector('#toLg').onclick = () => viewLogin();
  f.onsubmit = async e => {
    e.preventDefault(); const b = f.querySelector('button.btn'); b.disabled = true;
    try { await sendPasswordResetEmail(auth, f.elements.email.value.trim().toLowerCase()); gmsg('Đã gửi. Em mở hộp thư (xem cả mục Thư rác/Spam), bấm vào đường link, đặt mật khẩu mới rồi quay lại đăng nhập.', true); }
    catch (err) { gmsg(em(err)); } b.disabled = false;
  };
}

/* Sửa thông tin (thay cho form thông tin học sinh cũ của app.js) */
function viewProfile(first, onSave) {
  const g = gate(`${first ? head : ''}<h3 style="margin:${first ? '14px' : '0'} 0 6px">${first ? 'Hoàn tất thông tin học sinh' : '✏ Sửa thông tin học sinh'}</h3><form id="pf2">${profFields(stu || {})}${errBox}
  <div class="modal-btns" style="margin-top:6px">${first ? '' : '<button type="button" class="btn ghost" data-n>Hủy</button>'}<button class="btn" type="submit">Lưu thông tin</button></div></form>`, !first);
  const f = g.querySelector('#pf2'); wireTr(f);
  f.onsubmit = e => {
    e.preventDefault(); const [v, bad] = readProf(f); if (!v) return gmsg(bad);
    const data = { ...v, email: me.email || '', updatedAt: serverTimestamp() }; if (first) data.createdAt = serverTimestamp();
    setDoc(doc(db, 'students', me.uid), data, { merge: true }).catch(err => console.warn(err));
    stu = { ...(stu || {}), ...v, email: me.email || '' }; LS.set('vl11_stu_' + me.uid, JSON.stringify(stu)); applyProf(); closeGate();
    if (first) start(); else if (onSave) onSave(); else route();
  };
}
window.profForm = onSave => { if (me) viewProfile(false, onSave); };

function viewAccount() {
  const g = gate(`<h3 style="margin-top:0">👤 Tài khoản</h3><p style="margin:0"><b>${escH(stu ? stu.ten : (me.email || ''))}</b>${stu ? ` · Lớp ${escH(stu.lop)} · STT ${escH(stu.stt)}` : ''}</p><p style="margin:4px 0 12px;color:var(--mute)">${escH(me.email || '')}${teacher ? ' · <b style="color:var(--brand)">Giáo viên</b>' : ''}</p>
  <div style="display:grid;gap:8px">${teacher ? '<a class="btn ghost" href="#/teacher" data-n>📊 Trang giáo viên</a>' : ''}<button class="btn ghost" id="acEdit">✏ Sửa thông tin học sinh</button><button class="btn ghost" id="acPw">🔑 Đổi mật khẩu (gửi link qua email)</button><button class="btn ghost" id="acOut" style="color:var(--bad);border-color:var(--bad)">Đăng xuất</button></div>${errBox}<div class="modal-btns"><button class="btn" data-n>Đóng</button></div>`, true);
  g.querySelector('#acEdit').onclick = () => viewProfile(false);
  g.querySelector('#acPw').onclick = async () => { try { await sendPasswordResetEmail(auth, me.email); gmsg('Đã gửi link đổi mật khẩu về ' + me.email + '.', true); } catch (err) { gmsg(em(err)); } };
  g.querySelector('#acOut').onclick = () => askYN('Đăng xuất khỏi app trên máy này?', async () => { closeGate(); await signOut(auth); });
}

/* ---------- Dữ liệu ---------- */
const rawSave = () => { try { localStorage.setItem(Store.k, JSON.stringify(Store.d)); } catch (e) {} };
const chBack = s => /^\d+$/.test(String(s)) ? +s : s;
function applyProf() {
  if (!stu) return;
  Store.d.prof = { tp: stu.tp || '', tr: stu.tr || '', nh: stu.nh || '', lop: stu.lop || '', ten: stu.ten || '', ns: '', stt: String(stu.stt || '') };
  Store.d.name = stu.ten; Store.d.cls = stu.lop; rawSave();
}
function useStore(uid) { Store.k = 'vl11_' + uid; Store.load(); }
const nTests = () => Store.d.tests.length, nSent = () => Store.d.tests.filter(t => t.sent).length;
function status() {
  const n = nTests(), s = nSent(); if (!n) return '';
  if (s === n) return `✅ Đã lưu ${n}/${n} bài vào tài khoản. Thầy xem được ngay.`;
  return `⏳ Đã lưu ${s}/${n} bài. ${navigator.onLine ? 'Đang gửi…' : 'Máy chưa có mạng, app sẽ tự gửi khi có mạng.'} <button class="btn sm" id="resend">Gửi lại</button>`;
}
const upd = () => { const el = document.getElementById('sendst'); if (el) el.innerHTML = status(); };

function sync() {
  if (!me || !db) return;
  const p = prof();
  Store.d.tests.filter(t => !t.sent && !pending.has(t.at)).forEach(t => {
    pending.add(t.at);
    let ex = []; try { ex = pisaRowCols({ ch: t.ch, ip: t.ip || null, ans: t.ans || null }); } catch (e) {}
    const data = {
      uid: me.uid, ten: p.ten, lop: p.lop, tr: p.tr, tp: p.tp, nh: p.nh, stt: +p.stt || 0,
      ch: String(t.ch), chName: String(cshort(t.ch)), score: +t.score || 0, right: +t.right || 0, n: +t.n || 0, used: +t.used || 0, at: +t.at,
      ip: Array.isArray(t.ip) ? t.ip.map(x => +x || 0) : [], ans: Array.isArray(t.ans) ? t.ans.map(x => String(x).slice(0, 2000)) : [],
      auto: t.auto == null ? null : +t.auto, open: t.open == null ? null : +t.open, tc: ex.slice(7, 11).map(String), createdAt: serverTimestamp()
    };
    setDoc(doc(db, 'results', me.uid + '_' + t.at), data).then(
      () => { t.sent = 1; pending.delete(t.at); rawSave(); upd(); },
      e => { pending.delete(t.at); if (e && e.code === 'permission-denied') { t.sent = 1; rawSave(); } console.warn(e); upd(); });
  });
  setDoc(doc(db, 'progress', me.uid), { done: Store.d.done || {}, quiz: Store.d.quiz || {}, games: Store.d.games || {}, at: Date.now() }).catch(() => {});
  upd();
}

async function pull() {
  let ch = false;
  try {
    const qs = await getDocs(query(collection(db, 'results'), where('uid', '==', me.uid)));
    qs.forEach(d => {
      const r = d.data(), t = Store.d.tests.find(x => +x.at === +r.at);
      if (t) { if (!t.sent) { t.sent = 1; ch = true; } return; }
      const nt = { ch: chBack(r.ch), score: r.score, right: r.right, n: r.n, used: r.used, at: r.at, sent: 1 };
      if (r.ip && r.ip.length) { nt.ip = r.ip; nt.ans = r.ans || []; }
      if (r.auto != null) nt.auto = r.auto; if (r.open != null) nt.open = r.open;
      Store.d.tests.push(nt); ch = true;
    });
    if (ch) Store.d.tests.sort((a, b) => a.at - b.at);
    const pg = await getDoc(doc(db, 'progress', me.uid));
    if (pg.exists()) {
      const g = pg.data();
      Object.keys(g.done || {}).forEach(k => { if (g.done[k] && !Store.d.done[k]) { Store.d.done[k] = true; ch = true; } });
      Object.keys(g.quiz || {}).forEach(k => { if ((+g.quiz[k] || 0) > (+Store.d.quiz[k] || 0)) { Store.d.quiz[k] = g.quiz[k]; ch = true; } });
      Object.keys(g.games || {}).forEach(k => { const a = +g.games[k], b = +Store.d.games[k]; if (!isNaN(a) && (isNaN(b) || a > b)) { Store.d.games[k] = g.games[k]; ch = true; } });
    }
  } catch (e) { console.warn(e); }
  if (ch) { rawSave(); if (/^#\/?(home|progress|ch)?([-\/]|$)/.test(location.hash || '#')) route(); }
  sync();
}

async function loadAll() {
  const [rs, ss] = await Promise.all([getDocs(collection(db, 'results')), getDocs(collection(db, 'students'))]);
  const st = {}; ss.forEach(d => { st[d.id] = d.data(); });
  const rows = [];
  rs.forEach(d => {
    const r = d.data(), s = st[r.uid] || {};
    rows.push({
      p: [s.tp || r.tp || '', s.tr || r.tr || '', s.nh || r.nh || '', s.lop || r.lop || '', s.ten || r.ten || '', s.sdt || '', String(s.stt || r.stt || '')],
      who: r.uid, ch: chBack(r.ch), sc: r.score, r: r.right, q: r.n, m: Math.round((r.used || 0) / 60 * 10) / 10, at: r.at,
      ip: r.ip && r.ip.length ? r.ip : null, ans: r.ans && r.ans.length ? r.ans : null, ok: true
    });
  });
  return rows;
}

/* ---------- Vào app ---------- */
function acctBtn() {
  if (document.getElementById('acctBtn')) return;
  const b = document.createElement('button'); b.id = 'acctBtn'; b.className = 'icon-btn'; b.title = 'Tài khoản'; b.setAttribute('aria-label', 'Tài khoản'); b.textContent = '👤';
  b.onclick = () => { if (me) viewAccount(); }; const t = document.getElementById('themeBtn'); t.parentNode.insertBefore(b, t);
}
function start() { closeGate(); acctBtn(); route(); pull(); }
async function enter(user) {
  if (regWait) { try { await regWait; } catch (e) { /* tạo tài khoản được nhưng chưa lưu được thông tin: hỏi lại bên dưới */ } regWait = null; }
  me = user; teacher = TEACH.includes((user.email || '').toLowerCase());
  useStore(user.uid);
  if (!stu) { try { stu = JSON.parse(LS.get('vl11_stu_' + user.uid) || 'null'); } catch (e) { stu = null; } }
  try { const sn = await getDoc(doc(db, 'students', user.uid)); if (sn.exists()) { stu = sn.data(); LS.set('vl11_stu_' + user.uid, JSON.stringify(stu)); } } catch (e) { console.warn(e); }
  if (stu) applyProf();
  if (!stu && !teacher) return viewProfile(true);
  start();
}

window.APP = { status, sync, loadAll, isTeacher: () => teacher, user: () => me };

if (String(FIREBASE_CONFIG.apiKey).startsWith('DIEN')) {
  gate(`${head}<h3>App chưa được kết nối máy chủ</h3><p>Thầy/cô cần dán cấu hình Firebase vào tệp <code>js/firebase-config.js</code> (xem tệp hướng dẫn kèm theo).</p>`);
} else {
  const app = initializeApp(FIREBASE_CONFIG);
  auth = getAuth(app); auth.languageCode = 'vi';
  try { db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) }); } catch (e) { db = getFirestore(app); }
  const _save = Store.save.bind(Store);
  Store.save = function () { _save(); if (me) { clearTimeout(this._st); this._st = setTimeout(sync, 800); } };
  window.addEventListener('online', sync);
  gate(`${head}<p style="text-align:center;color:var(--mute)">Đang mở app…</p>`);
  onAuthStateChanged(auth, user => {
    if (user) enter(user);
    else { me = null; stu = null; teacher = false; pending.clear(); Store.k = 'vl11_khach'; Store.load(); const b = document.getElementById('acctBtn'); if (b) b.remove(); if (isThi()) closeGate(); else viewLogin(); }
  });
  // Đấu trường (trò chơi thi đua) mở được không cần đăng nhập; rời Đấu trường thì hiện lại khung đăng nhập
  window.addEventListener('hashchange', () => { if (auth && !me) { if (isThi()) closeGate(); else if (!document.getElementById('gate')) viewLogin(); } });
}

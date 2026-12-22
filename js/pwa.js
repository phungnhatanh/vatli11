/* Đăng ký service worker và nút "Cài app" */
(function () {
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(e => console.warn(e)));
  }
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) return;
  const btn = document.createElement('button');
  btn.className = 'icon-btn wide'; btn.id = 'instBtn'; btn.textContent = '📲 Cài app'; btn.style.display = 'none';
  const t = document.getElementById('langBtn'); t.parentNode.insertBefore(btn, t);
  let ev = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; btn.style.display = ''; });
  window.addEventListener('appinstalled', () => { btn.remove(); });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (ios) btn.style.display = '';
  btn.onclick = async () => {
    if (ev) { ev.prompt(); const r = await ev.userChoice; if (r.outcome === 'accepted') btn.remove(); ev = null; return; }
    const o = document.createElement('div'); o.className = 'modal';
    o.innerHTML = `<div class="modal-box"><h3 style="margin-top:0">📲 Cài app lên điện thoại</h3>${ios
      ? '<p><b>iPhone/iPad (mở bằng Safari):</b></p><ol><li>Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) ở thanh dưới.</li><li>Chọn <b>Thêm vào MH chính</b> (Add to Home Screen).</li><li>Bấm <b>Thêm</b>.</li></ol>'
      : '<p><b>Android (mở bằng Chrome):</b></p><ol><li>Bấm dấu <b>⋮</b> ở góc trên phải.</li><li>Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</li></ol>'}<div class="modal-btns"><button class="btn">Đã hiểu</button></div></div>`;
    document.body.appendChild(o); o.onclick = e => { if (e.target === o || e.target.tagName === 'BUTTON') o.remove(); };
  };
})();

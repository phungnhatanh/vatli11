/* Service worker: cho app mở nhanh và học được khi mất mạng.
   Khi sửa nội dung app, tăng số phiên bản VER để máy học sinh tải bản mới. */
const VER = 'vl11-v34';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/core.js', 'js/chiso.js', 'js/hinh_vd.js', 'js/data1.js', 'js/data2.js', 'js/data3.js', 'js/data4.js', 'js/data5.js', 'js/data6.js', 'js/data7.js',
  'js/en_quiz.js', 'js/en_ex.js', 'js/en_know.js', 'js/sims.js', 'js/sims2.js', 'js/sims3.js', 'js/sims_en.js', 'js/sims3_en.js',
  'js/videos.js', 'js/data_k10.js', 'js/data_k12.js', 'js/videos_th.js', 'js/sims4.js', 'js/exams_data.js', 'js/exams.js', 'js/pisa_data.js', 'js/pisa_x.js', 'js/pisa_hs.js', 'js/pisa_cd.js', 'js/pisa.js',
  'js/games.js', 'js/games_core.js', 'js/games_c2.js', 'js/games_c3.js', 'js/games_c4.js', 'js/games_cd.js', 'js/games_k10.js', 'js/games_k12.js', 'js/thi.js', 'js/app.js', 'js/pwa.js', 'js/auth.js', 'js/firebase-config.js', 'images/truong.jpg', 'images/vd/k10_c1b2_ampe_ke.webp', 'images/vd/k10_c2b1_duong_thang.webp', 'images/vd/k10_c2b2_abc.webp', 'images/vd/k10_c2b4_boi.webp', 'images/vd/k10_c2b4_hai_xe.webp', 'images/vd/k10_c2b4_xe_7_4.webp', 'images/vd/k10_c2b5_do_thi_8_2.webp', 'images/vd/k10_c2b6_hinh_9_2.webp', 'images/vd/k10_c2b6_hinh_9_3.webp', 'images/vd/k10_c2b6_hinh_9_4.webp', 'images/vd/k10_c2b6_hinh_9_5.webp', 'images/vd/k10_c3b3_thi_nghiem.webp', 'images/vd/k10_c3b6_xe_hang.webp', 'images/vd/k10_c7b1_ba_lo_xo.webp', 'images/vd/k10_c7b1_do_thi_F.webp', 'images/vd/k12_c1b1_do_thi_nc.webp', 'images/vd/k12_c1b1_do_thi_soi.webp'];

self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === self.location.origin, lib = u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
  const font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (!own && !lib && !font) return; // Firestore, đăng nhập… luôn đi thẳng ra mạng
  if (own) {
    // Tệp của app: lấy bản mới từ mạng, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
  } else {
    // Thư viện Firebase, phông chữ: dùng bản đã lưu nếu có
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); return res; })));
  }
});

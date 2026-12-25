/* Phiếu học tập (bản in, chỉ phần đề – đáp án thầy phát trên lớp). Khóa les = mã bài học trên app. */
const PHIEU = [
  ...[[1, 4], [2, 4], [3, 4], [4, 3]].flatMap(([c, n]) => Array.from({ length: n }, (_, i) => ({ f: `docs/phieu/k11_c${c}_b${i + 1}.pdf`, grade: 11, ch: c, les: `${c}.${i + 1}` }))),
  ...[1, 2, 3].map(b => ({ f: `docs/phieu/k10_c1_b${b}.pdf`, grade: 10, ch: 1, les: `101.${b}` })),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(b => ({ f: `docs/phieu/k10_c2_b${b}.pdf`, grade: 10, ch: 2, les: `102.${b}` })),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(b => ({ f: `docs/phieu/k10_c3_b${b}.pdf`, grade: 10, ch: 3, les: `103.${b}` })),
  ...[1, 2, 3, 4, 5].map(b => ({ f: `docs/phieu/k10_c4_b${b}.pdf`, grade: 10, ch: 4, les: `104.${b}` })),
  ...[1, 2, 3].map(b => ({ f: `docs/phieu/k10_c5_b${b}.pdf`, grade: 10, ch: 5, les: `105.${b}` })),
  ...[1, 2].map(b => ({ f: `docs/phieu/k10_c6_b${b}.pdf`, grade: 10, ch: 6, les: `106.${b}` })),
  ...[1, 2].map(b => ({ f: `docs/phieu/k10_c7_b${b}.pdf`, grade: 10, ch: 7, les: `107.${b}` })),
  ...[1, 2, 3, 4, 5, 6, 7].map(b => ({ f: `docs/phieu/k12_c1_b${b}.pdf`, grade: 12, ch: 1, les: `121.${b}` })),
  ...[1, 2, 3, 4, 5, 6].map(b => ({ f: `docs/phieu/k12_c2_b${b}.pdf`, grade: 12, ch: 2, les: `122.${b}` })),
  ...[1, 2, 3, 4, 5, 6, 7].map(b => ({ f: `docs/phieu/k12_c3_b${b}.pdf`, grade: 12, ch: 3, les: `123.${b}` })),
  ...[1, 2, 3, 4, 5].map(b => ({ f: `docs/phieu/k12_c4_b${b}.pdf`, grade: 12, ch: 4, les: `124.${b}` }))
];
const PHIEU_ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const phieuTitle = p => { const l = typeof findLesson === 'function' && findLesson(p.les); return `Chương ${PHIEU_ROMAN[p.ch]} – Bài ${p.les.split('.')[1]}${l ? ': ' + l.title : ''}`; };
function phieuBlock(lessonId) {
  const ps = PHIEU.filter(p => p.les === lessonId); if (!ps.length) return '';
  return `<section class="sec" id="sph"><div class="card ai-box"><h3 style="margin-top:0">📄 Phiếu học tập</h3><p style="color:var(--mute);margin:4px 0 10px">Bản in để làm bài: điền khuyết song ngữ, trắc nghiệm, đúng/sai, trả lời ngắn, tự luận. Đáp án thầy phát khi sửa bài trên lớp.</p>${ps.map(p => `<a class="btn sm ghost" target="_blank" rel="noopener" href="${p.f}">📄 Tải phiếu học tập (PDF)</a>`).join(' ')}</div></section>`;
}
function phieuSection() {
  const gs = [...new Set(PHIEU.map(p => p.grade))].sort((a, b) => b - a);
  return `<div class="sec-title"><h2>📄 Phiếu học tập (bản in)</h2></div><div class="card"><p style="color:var(--mute);margin-top:0">Mỗi bài một phiếu (8–10 trang): điền khuyết song ngữ Việt – Anh, trắc nghiệm, đúng/sai, trả lời ngắn và tự luận. Đáp án thầy phát khi sửa bài trên lớp.</p>${gs.map(g => `<h3>Vật lí ${g}</h3><ul class="doclist">${PHIEU.filter(p => p.grade === g).map(p => `<li><a target="_blank" rel="noopener" href="${p.f}">📄 ${phieuTitle(p)}</a></li>`).join('')}</ul>`).join('')}</div>`;
}

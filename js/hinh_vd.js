/* Hình cho ví dụ và câu hỏi có nhắc "Hình…", "đồ thị…" (Vật lí 10, 12). VD: bài → số thứ tự ví dụ → tệp; CH_Q: bài → số câu hỏi → tệp */
(() => {
  const VD = {"101.2": {"2": "k10_c1b2_ampe_ke.webp"}, "102.1": {"1": "k10_c2b1_duong_thang.webp"}, "102.2": {"3": "k10_c2b2_abc.webp"}, "102.4": {"2": "k10_c2b4_boi.webp", "4": "k10_c2b4_xe_7_4.webp", "5": "k10_c2b4_xe_7_4.webp", "6": "k10_c2b4_hai_xe.webp"}, "102.5": {"5": "k10_c2b5_do_thi_8_2.webp"}, "102.6": {"1": "k10_c2b6_hinh_9_2.webp", "2": "k10_c2b6_hinh_9_3.webp", "3": "k10_c2b6_hinh_9_4.webp", "4": "k10_c2b6_hinh_9_5.webp"}, "103.3": {"6": "k10_c3b3_thi_nghiem.webp"}, "103.6": {"3": "k10_c3b6_xe_hang.webp"}, "107.1": {"2": "k10_c7b1_do_thi_F.webp", "6": "k10_c7b1_ba_lo_xo.webp"}, "121.1": {"3": "k12_c1b1_do_thi_soi.webp", "6": "k12_c1b1_do_thi_nc.webp"}};
  const CH_Q = {"102.4": {"4": "k10_c2b4_boi.webp"}, "102.5": {"5": "k10_c2b5_do_thi_8_2.webp"}};
  const im = f => `<span style="display:block;text-align:center;margin:8px 0"><img src="images/vd/${f}" alt="Hình của câu hỏi" loading="lazy" style="max-width:min(100%,540px);max-height:380px;background:#fff;border-radius:10px;padding:6px;box-sizing:border-box"></span>`;
  CH.forEach(c => c.lessons.forEach(l => {
    Object.entries(VD[l.id] || {}).forEach(([n, f]) => { const e = l.ex && l.ex[n - 1]; if (e) e.q += im(f); });
    Object.entries(CH_Q[l.id] || {}).forEach(([n, f]) => { const q = l.quiz && l.quiz[n - 1]; if (q) q.q += im(f); });
  }));
})();

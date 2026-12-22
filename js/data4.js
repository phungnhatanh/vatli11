CH.push({
  id: 4, color: '#a855f7', icon: '🔌', title: 'Dòng điện', en: 'Electric current',
  desc: 'Cường độ dòng điện, điện trở, nguồn điện, công suất điện.',
  lessons: [
  { id: '4.1', title: 'Cường độ dòng điện', sim: 'current',
    en: { title: 'Electric current',
      sum: 'Electric current is the ordered flow of charge carriers. Its intensity is I = Δq/Δt, measured in amperes. By convention the current direction is that of positive charges, opposite to the electrons\' motion in a metal. The current also equals I = nSev, where n is the number density of charge carriers, S the cross-section and v the drift speed.',
      vocab: [['dòng điện','electric current'],['cường độ dòng điện','current intensity'],['ampe','ampere'],['electron tự do','free electron'],['tốc độ định hướng','drift speed'],['tiết diện','cross-section']] },
    goal: 'Nêu được bản chất và chiều quy ước của dòng điện; dùng I = Δq/Δt và I = nSev.',
    html: `<div class="prose"><p>Dòng điện là dòng chuyển dời <b>có hướng</b> của các hạt mang điện (electron tự do trong kim loại, ion trong dung dịch).</p>
${FM('I = ' + F('Δq', 'Δt') + '  (A)', '1 A = 1 C/s ; q = I·t')}
<ul><li>Chiều quy ước: chiều chuyển động của điện tích dương, <b>ngược chiều</b> chuyển động của electron.</li>
<li>Số electron qua tiết diện: N = q/|e| với |e| = 1,6·10<sup>−19</sup> C.</li></ul>
${FM('I = n S |e| v', 'n: mật độ hạt tải điện (m<sup>−3</sup>); S: tiết diện; v: tốc độ định hướng')}
<div class="note tip">Tốc độ định hướng của electron rất nhỏ (cỡ 10<sup>−4</sup> m/s) nhưng đèn vẫn sáng ngay vì điện trường lan truyền trong dây rất nhanh.</div></div>`,
    ex: [
      { q: 'Dòng điện 2 A chạy qua dây dẫn trong 30 s. Tính điện lượng và số electron qua tiết diện.', hint: 'q = It, N = q/e.', sol: 'q = 2·30 = 60 C; N = 60/(1,6·10<sup>−19</sup>) = 3,75·10<sup>20</sup> electron.' },
      { q: 'Điện lượng 120 C chuyển qua tiết diện trong 1 phút. Tính cường độ dòng điện.', hint: 'Đổi 1 phút = 60 s.', sol: 'I = q/t = 120/60 = 2 A.' },
      { q: 'Dây đồng tiết diện 1 mm², n = 8,5·10<sup>28</sup> m<sup>−3</sup>, I = 1 A. Tính tốc độ định hướng của electron.', hint: 'v = I/(nSe), đổi S sang m².', sol: 'v = 1/(8,5·10<sup>28</sup>·10<sup>−6</sup>·1,6·10<sup>−19</sup>) ≈ 7,4·10<sup>−5</sup> m/s.' }],
    quiz: [
      Q('Đơn vị của cường độ dòng điện là', ['Vôn (V)', 'Ampe (A)', 'Culông (C)', 'Ôm (Ω)'], 1, 'Ampe, 1 A = 1 C/s.'),
      Q('Dòng điện 0,5 A chạy trong 10 s. Điện lượng chuyển qua là', ['0,05 C', '5 C', '20 C', '50 C'], 1, 'q = It = 5 C.'),
      Q('Chiều quy ước của dòng điện là chiều chuyển động của', ['electron', 'điện tích dương', 'ion âm', 'phân tử khí'], 1, 'Quy ước theo điện tích dương, ngược chiều electron.'),
      Q('Trong kim loại, hạt tải điện là', ['ion dương', 'ion âm', 'electron tự do', 'proton'], 2, 'Electron tự do.'),
      Q('Điện lượng 3,2 C tương ứng bao nhiêu electron?', ['2·10<sup>19</sup>', '5·10<sup>18</sup>', '2·10<sup>−19</sup>', '5·10<sup>19</sup>'], 0, 'N = 3,2/1,6·10<sup>−19</sup> = 2·10<sup>19</sup>.')] },

  { id: '4.2', title: 'Điện trở, định luật Ohm', sim: 'ohm',
    en: { title: 'Resistance and Ohm\'s law',
      sum: 'Resistance R = U/I measures how much a conductor opposes current. For a metallic conductor at constant temperature I = U/R (Ohm\'s law). The resistance of a wire is R = ρl/S. In series R = R₁ + R₂; in parallel 1/R = 1/R₁ + 1/R₂.',
      vocab: [['điện trở','resistance'],['định luật Ohm','Ohm\'s law'],['điện trở suất','resistivity'],['mắc nối tiếp','in series'],['mắc song song','in parallel'],['ôm','ohm']] },
    goal: 'Vận dụng định luật Ohm, công thức điện trở dây dẫn và tính điện trở tương đương.',
    html: `<div class="prose">${FM('R = ' + F('U', 'I') + '  ⇔  I = ' + F('U', 'R'), 'đơn vị Ω (1 Ω = 1 V/A)')}
${FM('R = ρ' + F('l', 'S'), 'ρ: điện trở suất (Ω·m) ; l: chiều dài ; S: tiết diện')}
<table class="t"><tr><th></th><th>Nối tiếp</th><th>Song song</th></tr><tr><td>Cường độ</td><td>I = I<sub>1</sub> = I<sub>2</sub></td><td>I = I<sub>1</sub> + I<sub>2</sub></td></tr><tr><td>Hiệu điện thế</td><td>U = U<sub>1</sub> + U<sub>2</sub></td><td>U = U<sub>1</sub> = U<sub>2</sub></td></tr><tr><td>Điện trở</td><td>R = R<sub>1</sub> + R<sub>2</sub></td><td>1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub></td></tr></table>
<div class="note">Đồ thị U–I của dây dẫn kim loại (nhiệt độ không đổi) là đường thẳng qua gốc tọa độ, hệ số góc là R.</div></div>`,
    ex: [
      { q: 'Điện trở 6 Ω nối vào nguồn 12 V. Tính cường độ dòng điện.', hint: 'I = U/R.', sol: 'I = 12/6 = 2 A.' },
      { q: 'Dây đồng ρ = 1,7·10<sup>−8</sup> Ω·m, dài 100 m, tiết diện 1 mm². Tính điện trở.', hint: 'R = ρl/S, đổi mm² sang m².', sol: 'R = 1,7·10<sup>−8</sup>·100/10<sup>−6</sup> = 1,7 Ω.' },
      { q: 'Hai điện trở 6 Ω và 3 Ω mắc song song. Tính điện trở tương đương.', hint: 'R = R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>).', sol: 'R = 6·3/9 = 2 Ω.' }],
    quiz: [
      Q('Hiệu điện thế U = 9 V, R = 3 Ω. Cường độ dòng điện là', ['27 A', '6 A', '3 A', '0,33 A'], 2, 'I = U/R = 3 A.'),
      Q('Hai điện trở mắc nối tiếp thì', ['I bằng nhau', 'U bằng nhau', 'R = R<sub>1</sub>R<sub>2</sub>', 'I tổng cộng lại'], 0, 'Nối tiếp: cùng cường độ dòng điện.'),
      Q('Hai điện trở 10 Ω mắc song song có điện trở tương đương', ['20 Ω', '10 Ω', '5 Ω', '2 Ω'], 2, '10·10/20 = 5 Ω.'),
      Q('Tăng chiều dài dây gấp đôi (tiết diện không đổi) thì điện trở', ['tăng 2 lần', 'giảm 2 lần', 'tăng 4 lần', 'không đổi'], 0, 'R ∝ l.'),
      Q('Đồ thị U theo I của điện trở thuần là', ['đường thẳng qua gốc tọa độ', 'parabol', 'đường tròn', 'đường song song trục I'], 0, 'U = RI.')] },

  { id: '4.3', title: 'Nguồn điện', sim: 'source',
    en: { title: 'Electric sources',
      sum: 'A source does work to separate charges. Its electromotive force (emf) is ξ = A/q. For a circuit with external resistance R and internal resistance r the current is I = ξ/(R + r) and the terminal voltage is U = ξ − Ir.',
      vocab: [['nguồn điện','source (battery)'],['suất điện động','electromotive force (emf)'],['điện trở trong','internal resistance'],['mạch ngoài','external circuit'],['hiệu suất','efficiency'],['ngắn mạch','short circuit']] },
    goal: 'Nêu suất điện động, điện trở trong; dùng định luật Ohm cho toàn mạch.',
    html: `<div class="prose"><p>Nguồn điện tạo và duy trì hiệu điện thế giữa hai cực bằng cách thực hiện công để tách các điện tích.</p>
${FM('ξ = ' + F('A', 'q') + '  (V)', 'suất điện động: công của lực lạ khi dịch chuyển 1 C qua nguồn')}
${FM('I = ' + F('ξ', 'R + r') + '  ;  U = ξ − Ir', 'U: hiệu điện thế hai cực (cũng là hiệu điện thế mạch ngoài)')}
<ul><li>Hở mạch (I = 0): U = ξ. Ngắn mạch (R = 0): I = ξ/r rất lớn, nguy hiểm.</li><li>Hiệu suất của nguồn: H = U/ξ = R/(R + r).</li></ul></div>`,
    ex: [
      { q: 'Nguồn ξ = 12 V, r = 1 Ω nối với R = 5 Ω. Tính cường độ dòng điện và hiệu điện thế hai cực.', hint: 'I = ξ/(R + r), U = IR.', sol: 'I = 12/6 = 2 A; U = IR = 10 V (hoặc ξ − Ir = 12 − 2 = 10 V).' },
      { q: 'Khi mạch hở, vôn kế đo hai cực nguồn chỉ bao nhiêu?', hint: 'I = 0.', sol: 'U = ξ − 0 = ξ: vôn kế chỉ suất điện động.' },
      { q: 'Nguồn ξ = 12 V, r = 1 Ω bị ngắn mạch. Tính cường độ dòng điện.', hint: 'R = 0.', sol: 'I = ξ/r = 12 A.' }],
    quiz: [
      Q('Suất điện động của nguồn điện đo bằng', ['ampe', 'vôn', 'ôm', 'oát'], 1, 'Đơn vị của ξ là vôn (V).'),
      Q('Nguồn ξ = 6 V, r = 1 Ω, R = 2 Ω. Cường độ dòng điện là', ['2 A', '3 A', '6 A', '1 A'], 0, 'I = 6/3 = 2 A.'),
      Q('Khi mạch hở, hiệu điện thế hai cực của nguồn', ['bằng 0', 'bằng ξ', 'lớn hơn ξ', 'bằng Ir'], 1, 'I = 0 ⇒ U = ξ.'),
      Q('Khi cường độ dòng điện tăng thì hiệu điện thế hai cực nguồn (r ≠ 0)', ['tăng', 'giảm', 'không đổi', 'bằng ξ'], 1, 'U = ξ − Ir giảm.'),
      Q('Hiệu suất của nguồn là', ['R/(R + r)', 'r/(R + r)', 'R·r', 'ξ/R'], 0, 'H = U/ξ = R/(R + r).')] },

  { id: '4.4', title: 'Năng lượng và công suất điện', sim: 'power',
    en: { title: 'Electrical energy and power',
      sum: 'The electrical energy consumed by a section of circuit is A = UIt. The power is P = UI. In a resistor P = I²R = U²/R and the heat produced is Q = I²Rt (Joule\'s law). Household energy is measured in kilowatt-hours: 1 kWh = 3.6×10⁶ J.',
      vocab: [['năng lượng điện','electrical energy'],['công suất','power'],['oát','watt'],['nhiệt lượng','heat'],['định luật Joule','Joule\'s law'],['kilôoát giờ','kilowatt-hour']] },
    goal: 'Tính năng lượng, công suất điện và nhiệt lượng tỏa ra; tính tiền điện.',
    html: `<div class="prose">${FM('A = UIt  ;  P = ' + F('A', 't') + ' = UI', 'đơn vị J và W (1 W = 1 J/s)')}
${FM('P = I²R = ' + F('U²', 'R') + '  ;  Q = I²Rt', 'định luật Joule – Lenz')}
<ul><li>Đèn ghi 220 V – 100 W: hoạt động bình thường ở 220 V, công suất 100 W.</li><li>Điện năng tiêu thụ trong nhà: 1 kWh = 1000 W · 3600 s = 3,6·10<sup>6</sup> J.</li></ul>
<div class="note tip">Tiết kiệm điện: dùng thiết bị công suất thấp (đèn LED), tắt khi không dùng.</div></div>`,
    ex: [
      { q: 'Đèn ghi 220 V – 100 W. Tính điện trở và cường độ dòng điện định mức.', hint: 'R = U²/P, I = P/U.', sol: 'R = 220²/100 = 484 Ω; I = 100/220 ≈ 0,45 A.' },
      { q: 'Bàn là 1000 W dùng 2 giờ. Tính điện năng tiêu thụ theo kWh.', hint: 'A = P·t với P đổi ra kW.', sol: 'A = 1 kW · 2 h = 2 kWh.' },
      { q: 'Điện trở 10 Ω, dòng điện 2 A chạy trong 60 s. Tính nhiệt lượng tỏa ra.', hint: 'Q = I²Rt.', sol: 'Q = 2²·10·60 = 2400 J.' }],
    quiz: [
      Q('Công suất điện được tính bằng', ['U/I', 'UI', 'U + I', 'I/U'], 1, 'P = UI.'),
      Q('Điện trở 20 Ω có I = 0,5 A. Công suất tỏa nhiệt là', ['5 W', '10 W', '2,5 W', '40 W'], 0, 'P = I²R = 0,25·20 = 5 W.'),
      Q('1 kWh bằng', ['3,6·10<sup>3</sup> J', '3,6·10<sup>6</sup> J', '10<sup>3</sup> J', '60 J'], 1, '1000 W · 3600 s.'),
      Q('Giữ nguyên R, tăng hiệu điện thế gấp đôi thì công suất', ['tăng 2 lần', 'tăng 4 lần', 'giảm 2 lần', 'không đổi'], 1, 'P = U²/R.'),
      Q('Nhiệt lượng tỏa ra trên điện trở tỉ lệ với', ['I', 'I²', '1/I', '√I'], 1, 'Q = I²Rt.')] }
  ],
  test: { time: 12, qs: [
    Q('Điện lượng 24 C chạy qua dây trong 8 s. Cường độ dòng điện là', ['3 A', '192 A', '0,33 A', '16 A'], 0, 'I = 24/8 = 3 A.'),
    Q('Dòng điện 2 A trong 1 phút có điện lượng', ['2 C', '30 C', '120 C', '12 C'], 2, 'q = 2·60 = 120 C.'),
    Q('Điện trở R = 8 Ω chịu U = 16 V. Cường độ là', ['0,5 A', '2 A', '128 A', '8 A'], 1, 'I = 16/8 = 2 A.'),
    Q('R<sub>1</sub> = 4 Ω nối tiếp R<sub>2</sub> = 6 Ω. Điện trở tương đương', ['2,4 Ω', '10 Ω', '24 Ω', '5 Ω'], 1, '4 + 6 = 10 Ω.'),
    Q('R<sub>1</sub> = 4 Ω song song R<sub>2</sub> = 12 Ω. Điện trở tương đương', ['3 Ω', '16 Ω', '8 Ω', '48 Ω'], 0, '4·12/16 = 3 Ω.'),
    Q('Nguồn ξ = 9 V, r = 1 Ω, R = 8 Ω. U hai cực nguồn là', ['9 V', '8 V', '1 V', '7 V'], 1, 'I = 1 A; U = IR = 8 V.'),
    Q('Ngắn mạch nguồn ξ = 6 V, r = 0,5 Ω. Dòng điện là', ['12 A', '3 A', '6 A', '0,5 A'], 0, 'I = ξ/r = 12 A.'),
    Q('Đèn 220 V – 60 W. Dòng điện định mức xấp xỉ', ['0,27 A', '3,7 A', '13 A', '0,06 A'], 0, 'I = 60/220 ≈ 0,27 A.'),
    Q('Dùng thiết bị 500 W trong 4 giờ, điện năng là', ['2 kWh', '125 kWh', '0,5 kWh', '20 kWh'], 0, '0,5 kW · 4 h = 2 kWh.'),
    Q('Tăng dòng điện qua điện trở gấp 3 thì nhiệt tỏa ra (cùng thời gian) tăng', ['3 lần', '6 lần', '9 lần', '27 lần'], 2, 'Q ∝ I².')
  ] }
});

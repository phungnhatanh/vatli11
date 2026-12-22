CH.push({
  id: 3, color: '#f59e0b', icon: '⚡', title: 'Điện trường', en: 'Electric field',
  desc: 'Lực Coulomb, điện trường, điện thế, tụ điện.',
  lessons: [
  { id: '3.1', title: 'Lực tương tác giữa các điện tích', sim: 'coulomb',
    en: { title: 'Force between electric charges',
      sum: 'Like charges repel and unlike charges attract. Coulomb\'s law gives the force between two point charges: F = k|q₁q₂|/(εr²), where k = 9×10⁹ N·m²/C². The force is inversely proportional to the square of the distance.',
      vocab: [['điện tích','electric charge'],['điện tích điểm','point charge'],['lực đẩy','repulsive force'],['lực hút','attractive force'],['điện môi','dielectric'],['định luật Coulomb','Coulomb\'s law']] },
    goal: 'Phát biểu và vận dụng định luật Coulomb; xác định phương, chiều lực tương tác.',
    html: `<div class="prose">
<p>Có hai loại điện tích: dương và âm. <b>Cùng dấu thì đẩy, trái dấu thì hút.</b> Vật nhiễm điện do cọ xát (electron chuyển từ vật này sang vật khác), do tiếp xúc, do hưởng ứng.</p>
${FM('F = k' + F('|q<sub>1</sub>q<sub>2</sub>|', 'ε r²'), 'k = 9·10<sup>9</sup> N·m²/C² ; ε = 1 trong chân không/không khí')}
<ul><li>Phương: đường thẳng nối hai điện tích. Độ lớn tỉ lệ với tích |q<sub>1</sub>q<sub>2</sub>| và <b>tỉ lệ nghịch với r²</b>.</li>
<li>Đặt trong điện môi (ε > 1) lực giảm ε lần.</li></ul>
<div class="note tip">Đổi đơn vị: 1 µC = 10<sup>−6</sup> C; 1 nC = 10<sup>−9</sup> C; 1 cm = 10<sup>−2</sup> m.</div></div>`,
    ex: [
      { q: 'Hai điện tích q<sub>1</sub> = 2 µC và q<sub>2</sub> = −3 µC đặt cách nhau 30 cm trong không khí. Tính lực tương tác và cho biết hút hay đẩy.', hint: 'Đổi sang C và m. Hai điện tích trái dấu.', sol: 'F = 9·10<sup>9</sup>·(2·10<sup>−6</sup>·3·10<sup>−6</sup>)/0,3² = 9·10<sup>9</sup>·6·10<sup>−12</sup>/0,09 = 0,6 N; lực hút (trái dấu).' },
      { q: 'Tăng khoảng cách giữa hai điện tích lên 3 lần thì lực thay đổi thế nào?', hint: 'F ∝ 1/r².', sol: 'F giảm 3² = 9 lần.' },
      { q: 'Đặt hai điện tích trong dầu có ε = 2 (cùng khoảng cách) thì lực thay đổi thế nào?', hint: 'ε nằm ở mẫu số.', sol: 'Lực giảm 2 lần.' }],
    quiz: [
      Q('Hai điện tích cùng dấu thì', ['hút nhau', 'đẩy nhau', 'không tương tác', 'triệt tiêu'], 1, 'Cùng dấu đẩy nhau.'),
      Q('Giảm khoảng cách giữa hai điện tích 2 lần thì lực', ['tăng 2 lần', 'tăng 4 lần', 'giảm 2 lần', 'giảm 4 lần'], 1, 'F ∝ 1/r².'),
      Q('Hệ số k trong định luật Coulomb (chân không) có giá trị', ['9·10<sup>9</sup> N·m²/C²', '9·10<sup>−9</sup> N·m²/C²', '1,6·10<sup>−19</sup> C', '3·10<sup>8</sup> m/s'], 0, 'k = 9·10<sup>9</sup> N·m²/C².'),
      Q('Hai điện tích 1 µC cách nhau 3 cm trong không khí. Lực tương tác xấp xỉ', ['10 N', '100 N', '1 N', '0,1 N'], 0, 'F = 9·10<sup>9</sup>·10<sup>−12</sup>/9·10<sup>−4</sup> = 10 N.'),
      Q('Điện tích điểm là vật mang điện có', ['kích thước rất nhỏ so với khoảng cách xét', 'khối lượng rất nhỏ', 'điện tích rất nhỏ', 'hình cầu'], 0, 'Kích thước rất nhỏ so với khoảng cách.')] },

  { id: '3.2', title: 'Điện trường', sim: 'efield',
    en: { title: 'Electric field',
      sum: 'An electric field is the region around a charge in which it exerts forces. Field strength is E = F/q. For a point charge Q, E = k|Q|/(εr²). Field lines leave positive charges and end on negative charges. Between two parallel plates the field is uniform: E = U/d.',
      vocab: [['điện trường','electric field'],['cường độ điện trường','electric field strength'],['đường sức điện','field line'],['điện trường đều','uniform field'],['hiệu điện thế','voltage']] },
    goal: 'Nêu khái niệm điện trường, cường độ điện trường; vẽ đường sức; tính E của điện tích điểm và điện trường đều.',
    html: `<div class="prose">
<p>Điện trường là môi trường vật chất bao quanh điện tích, <b>truyền lực điện</b> lên điện tích khác đặt trong nó.</p>
${FM('E = ' + F('F', 'q') + '  (N/C = V/m)', 'E cùng chiều F nếu q > 0, ngược chiều nếu q < 0')}
${FM('E = k' + F('|Q|', 'ε r²'), 'điện tích điểm Q')}
<ul><li><b>Đường sức điện</b>: tiếp tuyến tại mỗi điểm trùng phương và chiều của E. Xuất phát từ điện tích dương, kết thúc ở điện tích âm; không cắt nhau; chỗ dày E lớn.</li>
<li><b>Điện trường đều</b> (giữa hai bản phẳng song song tích điện trái dấu): đường sức song song cách đều, E = U/d.</li>
<li>Nhiều điện tích: <b>nguyên lí chồng chất</b> E = E<sub>1</sub> + E<sub>2</sub> + … (cộng vectơ).</li></ul></div>`,
    ex: [
      { q: 'Điện tích q = 2 µC đặt trong điện trường chịu lực F = 0,04 N. Tính E.', hint: 'E = F/q.', sol: 'E = 0,04/(2·10<sup>−6</sup>) = 2·10<sup>4</sup> V/m.' },
      { q: 'Tính E tại điểm cách điện tích Q = 4 nC một khoảng 20 cm trong không khí.', hint: 'E = kQ/r².', sol: 'E = 9·10<sup>9</sup>·4·10<sup>−9</sup>/0,2² = 900 V/m.' },
      { q: 'Hai bản kim loại cách nhau 2 cm, hiệu điện thế 100 V. Tính E giữa hai bản.', hint: 'E = U/d.', sol: 'E = 100/0,02 = 5000 V/m.' }],
    quiz: [
      Q('Đơn vị của cường độ điện trường là', ['N', 'V/m', 'C', 'J'], 1, 'E = F/q = V/m.'),
      Q('Đường sức điện của điện tích dương điểm', ['hướng vào điện tích', 'hướng ra xa điện tích', 'là đường tròn', 'song song nhau'], 1, 'Đường sức hướng ra xa điện tích dương.'),
      Q('Tăng khoảng cách tới điện tích điểm 2 lần thì E', ['giảm 2 lần', 'giảm 4 lần', 'tăng 2 lần', 'không đổi'], 1, 'E ∝ 1/r².'),
      Q('Điện tích âm đặt trong điện trường chịu lực điện', ['cùng chiều E', 'ngược chiều E', 'vuông góc E', 'bằng 0'], 1, 'q < 0: F ngược chiều E.'),
      Q('Điện trường đều có đường sức', ['là những đường cong', 'song song và cách đều nhau', 'đồng quy', 'tròn'], 1, 'Đường sức song song, cách đều.')] },

  { id: '3.3', title: 'Điện thế, hiệu điện thế', sim: 'plates',
    en: { title: 'Electric potential and voltage',
      sum: 'In a uniform field the work done by the electric force moving a charge q a distance d along a field line is A = qEd. The voltage between two points is U = A/q = Ed. Work and energy are related: A = −ΔW.',
      vocab: [['công của lực điện','work of the electric force'],['thế năng điện','electric potential energy'],['điện thế','electric potential'],['hiệu điện thế','potential difference (voltage)'],['vôn','volt']] },
    goal: 'Tính công của lực điện trong điện trường đều; hiểu điện thế, hiệu điện thế; dùng U = Ed.',
    html: `<div class="prose">
${FM('A = qEd', 'd: hình chiếu độ dời lên phương đường sức (cùng chiều E: d > 0)')}
<ul><li>Công của lực điện <b>không phụ thuộc hình dạng đường đi</b>, chỉ phụ thuộc điểm đầu, điểm cuối (lực thế).</li>
<li>Công của lực điện bằng độ giảm thế năng: A = W<sub>M</sub> − W<sub>N</sub>.</li>
<li>Điện thế tại M: V<sub>M</sub> = W<sub>M</sub>/q (đơn vị V).</li></ul>
${FM('U<sub>MN</sub> = V<sub>M</sub> − V<sub>N</sub> = ' + F('A<sub>MN</sub>', 'q') + '  ;  U = Ed', '1 V = 1 J/1 C')}
<div class="note tip">Điện tích dương chuyển động từ nơi điện thế cao đến nơi điện thế thấp (cùng chiều đường sức); điện tích âm thì ngược lại.</div></div>`,
    ex: [
      { q: 'Electron (q = −1,6·10<sup>−19</sup> C) di chuyển ngược chiều đường sức 2 cm trong điện trường đều E = 1000 V/m. Tính công của lực điện.', hint: 'Ngược chiều E nên d = −0,02 m; A = qEd.', sol: 'A = (−1,6·10<sup>−19</sup>)·1000·(−0,02) = 3,2·10<sup>−18</sup> J (dương: electron đi ngược chiều E là thuận chiều lực).' },
      { q: 'Điện tích 2 µC di chuyển giữa hai điểm có U = 50 V. Tính công của lực điện.', hint: 'A = qU.', sol: 'A = 2·10<sup>−6</sup>·50 = 10<sup>−4</sup> J.' },
      { q: 'E = 4000 V/m, hai điểm cách nhau 0,5 cm dọc đường sức. Tính hiệu điện thế.', hint: 'U = Ed.', sol: 'U = 4000·0,005 = 20 V.' }],
    quiz: [
      Q('Công của lực điện trường khi điện tích di chuyển từ M đến N phụ thuộc vào', ['hình dạng đường đi', 'vị trí điểm đầu và điểm cuối', 'vận tốc của điện tích', 'thời gian di chuyển'], 1, 'Lực điện là lực thế.'),
      Q('Biểu thức nào đúng trong điện trường đều?', ['U = E/d', 'U = Ed', 'U = E + d', 'U = d/E'], 1, 'U = Ed.'),
      Q('Điện tích 1 µC di chuyển qua U = 100 V. Công của lực điện là', ['10<sup>−4</sup> J', '10<sup>−2</sup> J', '100 J', '10<sup>−6</sup> J'], 0, 'A = qU = 10<sup>−6</sup>·100 = 10<sup>−4</sup> J.'),
      Q('Đơn vị của hiệu điện thế là', ['J', 'V', 'N', 'W'], 1, 'Vôn (V).'),
      Q('Điện tích dương trong điện trường đều chuyển động tự do sẽ đi', ['cùng chiều đường sức', 'ngược chiều đường sức', 'vuông góc đường sức', 'đứng yên'], 0, 'Lực điện cùng chiều E với q > 0.')] },

  { id: '3.4', title: 'Tụ điện', sim: 'cap',
    en: { title: 'Capacitors',
      sum: 'A capacitor stores charge. Its capacitance is C = Q/U. For a parallel-plate capacitor C = εS/(4πkd): it increases with plate area and dielectric constant and decreases with separation. The stored energy is W = ½CU².',
      vocab: [['tụ điện','capacitor'],['điện dung','capacitance'],['bản tụ','plate'],['điện tích của tụ','charge stored'],['năng lượng tụ điện','stored energy'],['farad','farad']] },
    goal: 'Nêu cấu tạo, điện dung và năng lượng của tụ điện; tính C, Q, W.',
    html: `<div class="prose">
<p>Tụ điện gồm hai vật dẫn (bản tụ) đặt gần nhau, ngăn cách bởi điện môi. Dùng để tích điện và phóng điện (đèn flash, mạch điện tử).</p>
${FM('C = ' + F('Q', 'U') + '  (F)', '1 µF = 10<sup>−6</sup> F ; 1 nF = 10<sup>−9</sup> F ; 1 pF = 10<sup>−12</sup> F')}
${FM('C = ' + F('ε S', '4π k d'), 'tụ phẳng: S diện tích bản, d khoảng cách giữa hai bản (ε<sub>0</sub> = 1/(4πk) ≈ 8,85·10<sup>−12</sup> F/m)')}
${FM('W = ½CU² = ½QU = ' + F('Q²', '2C'))}
<div class="note">Điện dung chỉ phụ thuộc cấu tạo tụ (S, d, ε), không phụ thuộc Q, U.</div></div>`,
    ex: [
      { q: 'Tụ điện tích được điện tích 6 µC khi hiệu điện thế 3 V. Tính điện dung.', hint: 'C = Q/U.', sol: 'C = 6·10<sup>−6</sup>/3 = 2·10<sup>−6</sup> F = 2 µF.' },
      { q: 'Tụ 10 µF nối với nguồn 12 V. Tính năng lượng tích trữ.', hint: 'W = ½CU².', sol: 'W = ½·10·10<sup>−6</sup>·12² = 7,2·10<sup>−4</sup> J.' },
      { q: 'Tụ phẳng, tăng khoảng cách hai bản lên gấp đôi (các yếu tố khác không đổi). C thay đổi ra sao?', hint: 'C ∝ 1/d.', sol: 'C giảm 2 lần.' }],
    quiz: [
      Q('Điện dung của tụ điện phẳng tỉ lệ nghịch với', ['diện tích bản', 'khoảng cách hai bản', 'hằng số điện môi', 'hiệu điện thế'], 1, 'C = εS/(4πkd).'),
      Q('Tụ điện 2 µF tích điện ở U = 10 V. Điện tích của tụ là', ['20 µC', '0,2 µC', '5 µC', '12 µC'], 0, 'Q = CU = 20 µC.'),
      Q('Công thức năng lượng của tụ điện là', ['½CU²', 'CU²', '½C²U', 'C/U'], 0, 'W = ½CU².'),
      Q('Đơn vị của điện dung là', ['Fara (F)', 'Vôn (V)', 'Culông (C)', 'Jun (J)'], 0, 'Fara.'),
      Q('Nhét điện môi (ε > 1) vào giữa hai bản của tụ thì điện dung', ['tăng', 'giảm', 'không đổi', 'bằng 0'], 0, 'C ∝ ε.')] }
  ],
  test: { time: 12, qs: [
    Q('Hai điện tích cách nhau r, lực F. Khi r giảm một nửa thì lực là', ['F/2', '2F', '4F', 'F/4'], 2, 'F ∝ 1/r².'),
    Q('Hai điện tích q<sub>1</sub> = q<sub>2</sub> = 1 µC cách nhau 10 cm (không khí). Lực là', ['0,9 N', '9 N', '0,09 N', '90 N'], 0, 'F = 9·10<sup>9</sup>·10<sup>−12</sup>/10<sup>−2</sup> = 0,9 N.'),
    Q('Cường độ điện trường của điện tích điểm tỉ lệ với', ['r', 'r²', '1/r', '1/r²'], 3, 'E = kQ/r².'),
    Q('q = 5 µC chịu lực 0,1 N. Cường độ điện trường là', ['2·10<sup>4</sup> V/m', '5·10<sup>−7</sup> V/m', '0,5 V/m', '50 V/m'], 0, 'E = 0,1/5·10<sup>−6</sup> = 2·10<sup>4</sup> V/m.'),
    Q('Điện trường đều có U = 200 V, d = 4 cm. E bằng', ['5000 V/m', '50 V/m', '8 V/m', '800 V/m'], 0, 'E = U/d = 5000 V/m.'),
    Q('Công của lực điện khi q = 3 µC qua U = 20 V là', ['6·10<sup>−5</sup> J', '60 J', '1,5·10<sup>−7</sup> J', '6·10<sup>−6</sup> J'], 0, 'A = qU = 6·10<sup>−5</sup> J.'),
    Q('Tụ điện C = 4 µF, U = 5 V. Điện tích Q là', ['20 µC', '0,8 µC', '9 µC', '1,25 µC'], 0, 'Q = CU = 20 µC.'),
    Q('Năng lượng tụ C = 2 µF, U = 10 V là', ['10<sup>−4</sup> J', '2·10<sup>−4</sup> J', '10<sup>−5</sup> J', '2·10<sup>−5</sup> J'], 0, 'W = ½·2·10<sup>−6</sup>·100 = 10<sup>−4</sup> J.'),
    Q('Điện tích âm đặt trong điện trường đều sẽ chịu lực', ['cùng chiều E', 'ngược chiều E', 'bằng 0', 'vuông góc E'], 1, 'q < 0: F ngược chiều E.'),
    Q('Tụ phẳng, giảm diện tích bản đi một nửa thì C', ['tăng 2 lần', 'giảm 2 lần', 'không đổi', 'giảm 4 lần'], 1, 'C ∝ S.')
  ] }
});

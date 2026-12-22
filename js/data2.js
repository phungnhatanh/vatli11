CH.push({
  id: 2, color: '#0ea5a4', icon: '🌊', title: 'Sóng', en: 'Waves',
  desc: 'Mô tả sóng, sóng điện từ, giao thoa, sóng dừng.',
  lessons: [
  { id: '2.1', title: 'Mô tả sóng', sim: 'wave',
    en: { title: 'Describing waves',
      sum: 'A mechanical wave transfers energy through a medium without transporting matter. The wavelength λ is the distance travelled by the wave in one period: λ = vT = v/f. In a transverse wave particles vibrate perpendicular to the direction of propagation; in a longitudinal wave they vibrate parallel to it.',
      vocab: [['sóng cơ','mechanical wave'],['bước sóng','wavelength'],['sóng ngang','transverse wave'],['sóng dọc','longitudinal wave'],['tốc độ truyền sóng','wave speed'],['cường độ sóng','wave intensity'],['môi trường','medium']] },
    goal: 'Nêu được các đặc trưng của sóng; vận dụng λ = vT; phân biệt sóng ngang và sóng dọc.',
    html: `<div class="prose">
<h3>1. Sóng cơ</h3><p>Sóng cơ là dao động cơ lan truyền trong môi trường. Sóng <b>truyền năng lượng và pha dao động</b>, các phần tử môi trường chỉ dao động quanh VTCB chứ không bị truyền đi. Sóng cơ không truyền được trong chân không.</p>
<h3>2. Các đặc trưng</h3>
<ul><li><b>Biên độ A</b>, <b>chu kì T</b>, <b>tần số f</b> của sóng bằng của nguồn.</li><li><b>Bước sóng λ</b>: quãng đường sóng truyền trong một chu kì; cũng là khoảng cách gần nhất giữa hai điểm dao động cùng pha.</li></ul>
${FM('λ = vT = ' + F('v', 'f') + '  ⇔  v = λf', 'v: tốc độ truyền sóng (phụ thuộc môi trường)')}
${FM('Δφ = ' + F('2πd', 'λ'), 'độ lệch pha của hai điểm trên phương truyền cách nhau d')}
<h3>3. Sóng ngang và sóng dọc</h3>
<table class="t"><tr><th></th><th>Sóng ngang</th><th>Sóng dọc</th></tr><tr><td>Phần tử dao động</td><td>vuông góc phương truyền</td><td>cùng phương truyền</td></tr><tr><td>Ví dụ</td><td>sóng trên dây, sóng mặt nước, sóng điện từ</td><td>sóng âm trong không khí, sóng trên lò xo</td></tr><tr><td>Truyền trong</td><td>chất rắn, mặt chất lỏng</td><td>rắn, lỏng, khí</td></tr></table>
<h3>4. Cường độ sóng</h3>${FM('I = ' + F('E', 'S·t') + ' = ' + F('P', 'S'), 'đơn vị W/m²')}
<div class="note tip">Khi sóng phát ra từ nguồn điểm, năng lượng phân bố trên mặt cầu: I giảm tỉ lệ nghịch với bình phương khoảng cách.</div></div>`,
    ex: [
      { q: 'Sóng âm có f = 50 Hz truyền trong không khí với v = 340 m/s. Tính bước sóng.', hint: 'λ = v/f.', sol: 'λ = 340/50 = 6,8 m.' },
      { q: 'Phao nhô lên cao 6 lần trong 15 s; hai đỉnh sóng liên tiếp cách nhau 2,4 m. Tính tốc độ truyền sóng.', hint: '6 lần nhô lên ứng với 5 chu kì.', sol: '5T = 15 s ⇒ T = 3 s; λ = 2,4 m ⇒ v = λ/T = 0,8 m/s.' },
      { q: 'Hai điểm trên phương truyền sóng cách nhau 0,25 m, bước sóng 1 m. Tính độ lệch pha.', hint: 'Δφ = 2πd/λ.', sol: 'Δφ = 2π·0,25/1 = π/2 rad (vuông pha).' }],
    quiz: [
      Q('Sóng cơ KHÔNG truyền được trong', ['chất rắn', 'chất lỏng', 'chất khí', 'chân không'], 3, 'Sóng cơ cần môi trường vật chất.'),
      Q('Bước sóng là quãng đường sóng truyền được trong', ['một giây', 'một chu kì', 'nửa chu kì', 'một mét'], 1, 'λ = vT.'),
      Q('Sóng truyền trên mặt nước với f = 10 Hz, λ = 3 cm. Tốc độ truyền sóng là', ['0,3 cm/s', '3,3 cm/s', '30 cm/s', '300 cm/s'], 2, 'v = λf = 30 cm/s.'),
      Q('Sóng nào sau đây là sóng dọc?', ['Sóng trên sợi dây căng', 'Sóng mặt nước', 'Sóng âm trong không khí', 'Sóng điện từ'], 2, 'Âm trong khí là sóng dọc.'),
      Q('Hai điểm cùng pha gần nhau nhất trên phương truyền cách nhau', ['λ/4', 'λ/2', 'λ', '2λ'], 2, 'Khoảng cách gần nhất giữa hai điểm cùng pha là λ.')] },

  { id: '2.2', title: 'Sóng điện từ', sim: 'em',
    en: { title: 'Electromagnetic waves',
      sum: 'Electromagnetic waves are oscillating electric and magnetic fields that propagate through space. They are transverse waves, travel in vacuum at c = 3×10⁸ m/s and satisfy c = λf. The spectrum includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays.',
      vocab: [['sóng điện từ','electromagnetic wave'],['điện trường','electric field'],['từ trường','magnetic field'],['hồng ngoại','infrared'],['tử ngoại','ultraviolet'],['tia X','X-ray'],['ánh sáng nhìn thấy','visible light'],['chân không','vacuum']] },
    goal: 'Nêu được bản chất, tính chất sóng điện từ; sắp xếp thang sóng; dùng c = λf.',
    html: `<div class="prose">
<ul><li>Sóng điện từ là <b>điện trường và từ trường biến thiên</b> lan truyền trong không gian; hai trường vuông góc nhau và cùng vuông góc phương truyền ⇒ là <b>sóng ngang</b>.</li>
<li>Truyền được trong <b>chân không</b> với tốc độ c = 3·10<sup>8</sup> m/s.</li></ul>
${FM('c = λf', 'trong chân không')}
<h3>Thang sóng điện từ (bước sóng giảm dần →)</h3>
<p>Sóng vô tuyến → Hồng ngoại → Ánh sáng nhìn thấy (0,38–0,76 µm) → Tử ngoại → Tia X → Tia gamma.</p>
<div class="note tip">Bước sóng càng ngắn thì tần số càng lớn, năng lượng photon càng lớn, khả năng đâm xuyên càng mạnh (tia X, gamma).</div>
<p>Dùng thí nghiệm bên dưới: trượt thanh bước sóng để xem vùng sóng và ứng dụng.</p></div>`,
    ex: [
      { q: 'Đài phát thanh phát sóng ở tần số 100 MHz. Tính bước sóng trong không khí (c = 3·10<sup>8</sup> m/s).', hint: 'λ = c/f, đổi MHz sang Hz.', sol: 'λ = 3·10<sup>8</sup>/10<sup>8</sup> = 3 m.' },
      { q: 'Ánh sáng đỏ có λ = 0,75 µm. Tính tần số.', hint: 'f = c/λ.', sol: 'f = 3·10<sup>8</sup>/(0,75·10<sup>−6</sup>) = 4·10<sup>14</sup> Hz.' }],
    quiz: [
      Q('Sóng điện từ là', ['sóng dọc', 'sóng ngang', 'vừa dọc vừa ngang', 'sóng cơ'], 1, 'E ⊥ B ⊥ phương truyền.'),
      Q('Sóng điện từ truyền trong chân không với tốc độ', ['340 m/s', '3·10<sup>5</sup> m/s', '3·10<sup>8</sup> m/s', 'phụ thuộc tần số'], 2, 'c = 3·10<sup>8</sup> m/s.'),
      Q('Bức xạ có bước sóng NGẮN nhất trong các loại sau là', ['Hồng ngoại', 'Tia X', 'Sóng vô tuyến', 'Ánh sáng đỏ'], 1, 'Tia X ngắn hơn hồng ngoại, ánh sáng và vô tuyến.'),
      Q('Sóng điện từ có f = 10<sup>9</sup> Hz có bước sóng', ['0,3 m', '3 m', '30 m', '3·10<sup>17</sup> m'], 0, 'λ = c/f = 0,3 m.'),
      Q('Tia nào dùng để chụp ảnh xương trong y tế?', ['Hồng ngoại', 'Tử ngoại', 'Tia X', 'Sóng vô tuyến'], 2, 'Tia X đâm xuyên mạnh.')] },

  { id: '2.3', title: 'Giao thoa sóng', sim: 'interf',
    en: { title: 'Interference of waves',
      sum: 'Two coherent sources (same frequency, constant phase difference) produce interference. For in-phase sources, a point is a maximum when the path difference d₂ − d₁ = kλ, and a minimum when d₂ − d₁ = (k + ½)λ. In Young\'s experiment the fringe spacing is i = λD/a.',
      vocab: [['giao thoa','interference'],['nguồn kết hợp','coherent sources'],['cực đại','maximum (antinode line)'],['cực tiểu','minimum'],['hiệu đường đi','path difference'],['khoảng vân','fringe spacing'],['vân sáng','bright fringe'],['vân tối','dark fringe']] },
    goal: 'Xác định cực đại, cực tiểu giao thoa; đếm số cực đại trên đoạn nối hai nguồn; tính khoảng vân Young và đếm vân.',
    html: `<div class="prose">
<h3>1. Giao thoa sóng nước</h3>
<p>Hai nguồn <b>kết hợp</b>: cùng phương, cùng tần số, độ lệch pha không đổi. Gọi d<sub>1</sub>, d<sub>2</sub> là khoảng cách từ M đến hai nguồn cùng pha.</p>
${FM('Cực đại: d<sub>2</sub> − d<sub>1</sub> = kλ')}${FM('Cực tiểu: d<sub>2</sub> − d<sub>1</sub> = (k + ½)λ', 'k nguyên')}
<ul><li>Khoảng cách giữa hai cực đại (hoặc hai cực tiểu) liên tiếp trên đoạn nối hai nguồn: <b>λ/2</b>.</li>
<li>Số cực đại trên AB: −AB/λ < k < AB/λ. Số cực tiểu: −AB/λ − ½ < k < AB/λ − ½.</li></ul>
<h3>2. Giao thoa ánh sáng (Young)</h3>
${FM('i = ' + F('λD', 'a'), 'vân sáng: x = k·i ; vân tối: x = (k + ½)·i')}
<div class="note"><b>Đếm vân trên vùng rộng L (vân trung tâm ở giữa):</b> lấy n = L/(2i) = m + p (m nguyên, p phần thập phân).<br>• Số vân sáng N<sub>s</sub> = 2m + 1.<br>• Số vân tối N<sub>t</sub> = 2m + 2 nếu p ≥ 0,5; N<sub>t</sub> = 2m nếu p < 0,5.</div></div>`,
    ex: [
      { q: 'Hai nguồn cùng pha A, B cách nhau 9 cm, f = 20 Hz, v = 40 cm/s. Tính số cực đại trên đoạn AB.', hint: 'Tính λ = v/f rồi giải −AB/λ < k < AB/λ.', sol: 'λ = 2 cm; AB/λ = 4,5 ⇒ −4,5 < k < 4,5 ⇒ k = −4,…,4 ⇒ 9 cực đại.' },
      { q: 'Điểm M có d<sub>1</sub> = 10 cm, d<sub>2</sub> = 13 cm, λ = 1,5 cm (hai nguồn cùng pha). M thuộc cực đại hay cực tiểu?', hint: 'Tính (d<sub>2</sub> − d<sub>1</sub>)/λ.', sol: '(13 − 10)/1,5 = 2 (số nguyên) ⇒ cực đại bậc 2.' },
      { q: 'Young: λ = 0,5 µm, a = 1 mm, D = 2 m. Tính i; với vùng giao thoa rộng L = 12,5 mm, đếm số vân sáng và vân tối.', hint: 'i = λD/a; n = L/(2i) = m + p.', sol: 'i = 0,5·10<sup>−6</sup>·2/10<sup>−3</sup> = 1 mm. n = 12,5/2 = 6,25 ⇒ m = 6, p = 0,25 < 0,5 ⇒ N<sub>s</sub> = 13, N<sub>t</sub> = 2m = 12.' }],
    quiz: [
      Q('Hai nguồn kết hợp là hai nguồn có', ['cùng biên độ', 'cùng tần số, độ lệch pha không đổi', 'cùng vị trí', 'cùng pha ban đầu bất kì'], 1, 'Điều kiện nguồn kết hợp.'),
      Q('Hai nguồn cùng pha. Điểm cực đại giao thoa khi hiệu đường đi bằng', ['(k + ½)λ', 'kλ', 'kλ/2', '(2k + 1)λ'], 1, 'd<sub>2</sub> − d<sub>1</sub> = kλ.'),
      Q('Trên đoạn nối hai nguồn, khoảng cách hai cực đại liên tiếp là', ['λ/4', 'λ/2', 'λ', '2λ'], 1, 'Khoảng cách giữa hai cực đại liên tiếp là λ/2.'),
      Q('Young: a = 0,5 mm, D = 2 m, λ = 0,6 µm. Khoảng vân là', ['2,4 mm', '0,15 mm', '1,2 mm', '4,8 mm'], 0, 'i = λD/a = 2,4 mm.'),
      Q('Tăng khoảng cách hai khe a thì khoảng vân', ['tăng', 'giảm', 'không đổi', 'bằng 0'], 1, 'i ∝ 1/a.')] },

  { id: '2.4', title: 'Sóng dừng', sim: 'standing',
    en: { title: 'Standing waves',
      sum: 'A standing wave forms when an incident wave and its reflection interfere. Nodes stay at rest and antinodes oscillate with maximum amplitude. Adjacent nodes are λ/2 apart. For a string fixed at both ends l = kλ/2; with one end free l = (2k + 1)λ/4.',
      vocab: [['sóng dừng','standing wave'],['nút sóng','node'],['bụng sóng','antinode'],['sóng tới','incident wave'],['sóng phản xạ','reflected wave'],['đầu cố định','fixed end'],['đầu tự do','free end']] },
    goal: 'Giải thích sóng dừng; xác định điều kiện sóng dừng trên dây; tính bước sóng, tần số, tốc độ truyền sóng.',
    html: `<div class="prose">
<p>Sóng dừng là sóng tạo bởi sự giao thoa giữa sóng tới và sóng phản xạ trên cùng phương truyền. <b>Nút</b>: điểm đứng yên. <b>Bụng</b>: điểm dao động biên độ cực đại.</p>
<ul><li>Hai nút (hoặc hai bụng) liên tiếp cách nhau <b>λ/2</b>; nút – bụng gần nhất cách nhau <b>λ/4</b>.</li><li>Đầu cố định là nút; đầu tự do là bụng.</li></ul>
${FM('Hai đầu cố định: l = k·' + F('λ', '2') + '  (k bụng, k + 1 nút)')}
${FM('Một đầu cố định, một đầu tự do: l = (2k + 1)·' + F('λ', '4'), '(k + 1 bụng, k + 1 nút)')}
<div class="note tip">Tốc độ truyền sóng trên dây v = λf. Khoảng thời gian giữa hai lần liên tiếp dây duỗi thẳng là T/2.</div></div>`,
    ex: [
      { q: 'Dây dài 1,2 m, hai đầu cố định, có 4 bụng sóng, f = 50 Hz. Tính λ và v.', hint: 'l = kλ/2 với k = số bụng.', sol: '1,2 = 4·λ/2 ⇒ λ = 0,6 m; v = λf = 30 m/s.' },
      { q: 'Dây dài 0,9 m, một đầu cố định, một đầu tự do, có 3 bụng. Tính λ.', hint: 'l = (2k+1)λ/4 với số bụng = k + 1.', sol: '3 bụng ⇒ k = 2 ⇒ l = 5λ/4 ⇒ λ = 4·0,9/5 = 0,72 m.' },
      { q: 'Trên dây có sóng dừng, khoảng cách giữa hai nút liên tiếp là 5 cm, f = 100 Hz. Tính tốc độ truyền sóng.', hint: 'Khoảng cách hai nút liên tiếp là λ/2.', sol: 'λ/2 = 5 cm ⇒ λ = 10 cm = 0,1 m ⇒ v = 0,1·100 = 10 m/s.' }],
    quiz: [
      Q('Khoảng cách giữa hai nút liên tiếp trên dây có sóng dừng là', ['λ/4', 'λ/2', 'λ', '2λ'], 1, 'Hai nút liên tiếp cách λ/2.'),
      Q('Dây hai đầu cố định, chiều dài l, có sóng dừng với k bụng thì', ['l = kλ/2', 'l = kλ', 'l = (2k+1)λ/4', 'l = kλ/4'], 0, 'Điều kiện hai đầu cố định.'),
      Q('Dây dài 1 m hai đầu cố định, sóng dừng 2 bụng. Bước sóng là', ['0,5 m', '1 m', '2 m', '4 m'], 1, '1 = 2·λ/2 ⇒ λ = 1 m.'),
      Q('Đầu tự do của dây có sóng dừng là', ['nút', 'bụng', 'điểm bất kì', 'không có sóng'], 1, 'Đầu tự do là bụng sóng.'),
      Q('Dây một đầu cố định, một đầu tự do, dài l. Bước sóng lớn nhất là', ['4l', '2l', 'l', 'l/2'], 0, 'l = λ/4 (k = 0) ⇒ λ = 4l.')] }
  ],
  test: { time: 12, qs: [
    Q('Sóng có f = 25 Hz, v = 75 cm/s. Bước sóng là', ['0,33 cm', '3 cm', '30 cm', '1875 cm'], 1, 'λ = v/f = 3 cm.'),
    Q('Sóng nào sau đây là sóng ngang?', ['Sóng âm trong không khí', 'Sóng trên sợi dây căng', 'Sóng siêu âm trong nước', 'Sóng nén trên lò xo'], 1, 'Sóng trên dây là sóng ngang.'),
    Q('Phao nhô lên 8 lần trong 14 s, λ = 2,5 m. Tốc độ sóng là', ['1,25 m/s', '1,43 m/s', '0,8 m/s', '2 m/s'], 0, '7T = 14 ⇒ T = 2 s ⇒ v = 1,25 m/s.'),
    Q('Sóng điện từ có f = 100 MHz có bước sóng', ['3 m', '30 m', '0,3 m', '300 m'], 0, 'λ = c/f = 3 m.'),
    Q('Bức xạ nào có tần số lớn nhất?', ['Hồng ngoại', 'Tử ngoại', 'Sóng vô tuyến', 'Ánh sáng nhìn thấy'], 1, 'Trong 4 loại, tử ngoại có λ ngắn nhất.'),
    Q('Hai nguồn cùng pha. Điểm cực tiểu khi d<sub>2</sub> − d<sub>1</sub> bằng', ['kλ', '(k+½)λ', '2kλ', 'kλ/2'], 1, 'Cực tiểu: (k + ½)λ.'),
    Q('A, B cùng pha cách nhau 18 cm, f = 25 Hz, v = 75 cm/s. Số cực đại trên AB là', ['9', '10', '11', '12'], 2, 'λ = 3 cm; AB/λ = 6 ⇒ k = −5…5: 11 cực đại.'),
    Q('Young i = 1,6 mm, L = 30 mm (vân trung tâm giữa). Số vân tối là', ['17', '18', '19', '20'], 1, 'n = 30/3,2 = 9,375 ⇒ m = 9, p < 0,5 ⇒ N<sub>t</sub> = 18.'),
    Q('Dây hai đầu cố định dài 0,6 m có 3 bụng. λ là', ['0,2 m', '0,4 m', '0,6 m', '1,2 m'], 1, '0,6 = 3λ/2 ⇒ λ = 0,4 m.'),
    Q('Khoảng cách từ một nút đến bụng gần nhất bằng', ['λ/4', 'λ/2', 'λ', '3λ/4'], 0, 'Nút – bụng gần nhất: λ/4.')
  ] }
});

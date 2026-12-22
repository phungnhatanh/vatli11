CH.push({
  id: 1, color: '#3b82f6', icon: '〰', title: 'Dao động', en: 'Oscillations',
  desc: 'Dao động điều hòa, con lắc, năng lượng, cộng hưởng.',
  lessons: [
  { id: '1.1', title: 'Dao động điều hòa', sim: 'circle',
    en: { title: 'Simple harmonic motion',
      sum: 'In simple harmonic motion (SHM) the displacement is a cosine function of time: x = A cos(ωt + φ). The amplitude A is the maximum displacement, the period T is the time of one full oscillation and the frequency f = 1/T. The angular frequency is ω = 2π/T = 2πf. The maximum speed is ωA and the maximum acceleration is ω²A.',
      vocab: [['dao động','oscillation'],['li độ','displacement'],['biên độ','amplitude'],['chu kì','period'],['tần số','frequency'],['tần số góc','angular frequency'],['pha ban đầu','initial phase'],['vị trí cân bằng','equilibrium position']] },
    goal: 'Mô tả được dao động điều hòa; viết được phương trình li độ, vận tốc, gia tốc; xác định A, T, f, ω, φ.',
    html: `<div class="prose">
<h3>1. Dao động cơ</h3>
<p>Dao động cơ là chuyển động <b>lặp đi lặp lại</b> quanh một <b>vị trí cân bằng</b> (VTCB). Ví dụ: quả lắc đồng hồ, chiếc võng đung đưa, dây đàn rung.</p>
<h3>2. Các đại lượng đặc trưng</h3>
<ul><li><b>Li độ x</b>: độ lệch của vật so với VTCB (m hoặc cm).</li>
<li><b>Biên độ A</b>: độ lớn cực đại của li độ.</li>
<li><b>Chu kì T</b> (s): thời gian thực hiện một dao động toàn phần. <b>Tần số f</b> (Hz): số dao động trong 1 s.</li></ul>
${FM('f = ' + F('1', 'T') + '  ;  ω = ' + F('2π', 'T') + ' = 2πf', 'ω: tần số góc (rad/s)')}
<h3>3. Phương trình dao động điều hòa</h3>
${FM('x = A cos(ωt + φ)', '(ωt + φ) là pha dao động; φ là pha ban đầu (rad)')}
${FM('v = −ωA sin(ωt + φ)  ;  a = −ω²x', 'v<sub>max</sub> = ωA ; a<sub>max</sub> = ω²A')}
<div class="note tip"><b>Mẹo:</b> trong một chu kì vật đi được quãng đường <b>4A</b>; trong nửa chu kì đi được <b>2A</b>. Tại VTCB: |v| lớn nhất, a = 0. Tại biên: v = 0, |a| lớn nhất.</div>
<h3>4. Độ lệch pha</h3>
<p>Hai dao động cùng chu kì có độ lệch pha Δφ = 2π·Δt/T. Δφ = 0: <b>cùng pha</b>; Δφ = π: <b>ngược pha</b>; Δφ = π/2: <b>vuông pha</b>.</p></div>`,
    ex: [
      { q: 'Vật dao động theo phương trình x = 6cos(4πt + π/3) cm (t tính bằng s). Xác định biên độ, chu kì, tần số, pha ban đầu và li độ tại t = 0.', hint: 'So sánh với x = A cos(ωt + φ) để đọc A, ω, φ. Sau đó dùng T = 2π/ω, f = 1/T.', sol: 'A = 6 cm; ω = 4π rad/s ⇒ T = 2π/ω = 0,5 s; f = 1/T = 2 Hz; φ = π/3 rad. Tại t = 0: x = 6cos(π/3) = 3 cm.' },
      { q: 'Một vật dao động điều hòa với biên độ 10 cm và chu kì 2 s. Tính tốc độ cực đại và gia tốc cực đại.', hint: 'Tính ω = 2π/T trước, rồi v<sub>max</sub> = ωA, a<sub>max</sub> = ω²A.', sol: 'ω = 2π/2 = π rad/s. v<sub>max</sub> = ωA = 10π ≈ 31,4 cm/s. a<sub>max</sub> = ω²A = 10π² ≈ 98,7 cm/s².' },
      { q: 'Trong một chu kì, vật dao động điều hòa đi được quãng đường 40 cm. Biên độ dao động là bao nhiêu?', hint: 'Quãng đường trong 1 chu kì liên hệ với A thế nào?', sol: 'S = 4A ⇒ A = 40/4 = 10 cm.' }],
    quiz: [
      Q('Đại lượng nào sau đây cho biết số dao động toàn phần thực hiện trong 1 giây?', ['Chu kì', 'Tần số', 'Biên độ', 'Pha ban đầu'], 1, 'Tần số f (Hz) là số dao động toàn phần trong 1 s.'),
      Q('Vật dao động điều hòa x = 5cos(2πt) cm. Chu kì dao động là', ['0,5 s', '1 s', '2 s', '2π s'], 1, 'ω = 2π rad/s ⇒ T = 2π/ω = 1 s.'),
      Q('Khi vật dao động điều hòa đi qua vị trí cân bằng thì', ['gia tốc có độ lớn cực đại', 'tốc độ cực đại', 'li độ cực đại', 'tốc độ bằng 0'], 1, 'Tại VTCB x = 0 nên a = −ω²x = 0, còn tốc độ đạt cực đại v = ωA.'),
      Q('Vật dao động điều hòa với biên độ 4 cm. Quãng đường vật đi được trong nửa chu kì là', ['4 cm', '8 cm', '16 cm', '2 cm'], 1, 'Nửa chu kì: S = 2A = 8 cm.'),
      Q('Hai dao động cùng tần số, độ lệch pha π là hai dao động', ['cùng pha', 'vuông pha', 'ngược pha', 'lệch pha π/4'], 2, 'Δφ = π (2kπ + π) là ngược pha.')] },

  { id: '1.2', title: 'Con lắc lò xo và con lắc đơn', sim: 'spring',
    en: { title: 'Spring–mass and simple pendulum',
      sum: 'For a mass m on a spring of stiffness k, the period is T = 2π√(m/k). For a simple pendulum of length l (small angles) the period is T = 2π√(l/g). Neither depends on amplitude; the pendulum period does not depend on mass either.',
      vocab: [['con lắc lò xo','spring–mass system'],['con lắc đơn','simple pendulum'],['độ cứng','spring constant (stiffness)'],['khối lượng','mass'],['chiều dài dây','string length'],['gia tốc trọng trường','gravitational acceleration']] },
    goal: 'Vận dụng được công thức chu kì của con lắc lò xo và con lắc đơn; nêu được các yếu tố ảnh hưởng đến chu kì.',
    html: `<div class="prose">
<h3>1. Con lắc lò xo</h3>
<p>Vật nặng khối lượng m gắn vào lò xo có độ cứng k, dao động trên mặt phẳng nhẵn. Lực kéo về F = −kx nên vật dao động điều hòa với</p>
${FM('ω = ' + SQ(F('k', 'm')) + '  ;  T = 2π' + SQ(F('m', 'k')), 'm càng lớn → T càng lớn; k càng lớn → T càng nhỏ')}
<h3>2. Con lắc đơn (góc lệch nhỏ, θ<sub>0</sub> ≲ 10°)</h3>
${FM('T = 2π' + SQ(F('l', 'g')), 'g ≈ 9,8 m/s²')}
<ul><li>T <b>không phụ thuộc</b> khối lượng và biên độ (khi góc nhỏ).</li><li>T tăng khi chiều dài l tăng; T giảm khi g tăng (nơi có g lớn dao động nhanh hơn).</li></ul>
<div class="note tip"><b>Ứng dụng:</b> đo gia tốc rơi tự do g bằng con lắc đơn: g = 4π²l/T². Thăm dò khoáng sản nhờ g thay đổi theo vị trí.</div></div>`,
    ex: [
      { q: 'Con lắc lò xo có m = 0,4 kg, k = 100 N/m. Tính chu kì và tần số.', hint: 'Dùng T = 2π√(m/k).', sol: 'T = 2π√(0,4/100) = 2π·0,0632 ≈ 0,40 s; f = 1/T ≈ 2,5 Hz.' },
      { q: 'Con lắc đơn chiều dài 1 m tại nơi g = 9,8 m/s². Tính chu kì dao động.', hint: 'Dùng T = 2π√(l/g).', sol: 'T = 2π√(1/9,8) ≈ 2,007 s ≈ 2 s.' },
      { q: 'Cần thay đổi chiều dài con lắc đơn thế nào để chu kì tăng gấp đôi?', hint: 'T tỉ lệ với √l.', sol: 'T ∝ √l nên muốn T tăng 2 lần thì l tăng 4 lần.' }],
    quiz: [
      Q('Chu kì dao động của con lắc lò xo KHÔNG phụ thuộc vào', ['khối lượng vật nặng', 'độ cứng lò xo', 'biên độ dao động', 'cả khối lượng và độ cứng'], 2, 'T = 2π√(m/k) chỉ phụ thuộc m và k.'),
      Q('Tăng khối lượng vật nặng gấp 4 lần thì chu kì con lắc lò xo', ['tăng 2 lần', 'tăng 4 lần', 'giảm 2 lần', 'không đổi'], 0, 'T ∝ √m ⇒ m×4 thì T×2.'),
      Q('Con lắc đơn dao động nhỏ. Chu kì không phụ thuộc vào', ['chiều dài dây', 'gia tốc trọng trường', 'khối lượng vật nặng', 'cả l và g'], 2, 'T = 2π√(l/g) không chứa m.'),
      Q('Đưa con lắc đơn lên Mặt Trăng (g nhỏ hơn Trái Đất) thì chu kì', ['giảm', 'tăng', 'không đổi', 'bằng 0'], 1, 'g giảm ⇒ T = 2π√(l/g) tăng.'),
      Q('Con lắc lò xo k = 100 N/m, m = 1 kg. Lấy π² ≈ 10. Chu kì xấp xỉ', ['0,2 s', '0,6 s', '1 s', '2 s'], 1, 'T = 2π√(1/100) = 2π/10 ≈ 0,63 s.')] },

  { id: '1.3', title: 'Năng lượng trong dao động điều hòa', sim: 'energy',
    en: { title: 'Energy in simple harmonic motion',
      sum: 'The total mechanical energy of an oscillating mass is constant: W = ½kA² = ½mω²A². Kinetic energy is greatest at the equilibrium position and potential energy is greatest at the extremes. Kinetic and potential energy oscillate with frequency 2f.',
      vocab: [['động năng','kinetic energy'],['thế năng','potential energy'],['cơ năng','mechanical energy'],['bảo toàn','conserved']] },
    goal: 'Viết được biểu thức động năng, thế năng, cơ năng; giải các bài toán liên hệ x, v và năng lượng.',
    html: `<div class="prose">
${FM('W<sub>đ</sub> = ½mv²  ;  W<sub>t</sub> = ½kx²')}
${FM('W = W<sub>đ</sub> + W<sub>t</sub> = ½kA² = ½mω²A² = hằng số', 'khi bỏ qua ma sát')}
<ul><li>Tại VTCB: W<sub>t</sub> = 0, W<sub>đ</sub> = W (cực đại).</li><li>Tại biên (x = ±A): W<sub>đ</sub> = 0, W<sub>t</sub> = W.</li>
<li>Động năng và thế năng biến thiên tuần hoàn với <b>chu kì T/2</b> (tần số 2f); cơ năng không đổi.</li>
<li>Khi W<sub>đ</sub> = W<sub>t</sub> thì x = ±A/√2.</li></ul>
<div class="note">Cơ năng tỉ lệ với bình phương biên độ: A tăng gấp đôi thì W tăng 4 lần.</div></div>`,
    ex: [
      { q: 'Con lắc lò xo có k = 100 N/m dao động với biên độ 10 cm. Tính cơ năng; tính W<sub>t</sub> và W<sub>đ</sub> khi x = 5 cm.', hint: 'W = ½kA² (đổi cm sang m). W<sub>đ</sub> = W − W<sub>t</sub>.', sol: 'W = ½·100·0,1² = 0,5 J. Tại x = 0,05 m: W<sub>t</sub> = ½·100·0,05² = 0,125 J ⇒ W<sub>đ</sub> = 0,5 − 0,125 = 0,375 J.' },
      { q: 'Con lắc lò xo m = 0,2 kg, k = 50 N/m, A = 10 cm. Tính tốc độ khi x = 6 cm.', hint: 'Tính W, W<sub>t</sub>, suy ra W<sub>đ</sub> rồi v = √(2W<sub>đ</sub>/m).', sol: 'W = ½·50·0,1² = 0,25 J; W<sub>t</sub> = ½·50·0,06² = 0,09 J; W<sub>đ</sub> = 0,16 J ⇒ v = √(2·0,16/0,2) = √1,6 ≈ 1,26 m/s.' },
      { q: 'Tại li độ nào thì động năng bằng thế năng?', hint: 'W<sub>đ</sub> = W<sub>t</sub> = W/2.', sol: '½kx² = ½·(½kA²) ⇒ x² = A²/2 ⇒ x = ±A/√2 ≈ ±0,707A.' }],
    quiz: [
      Q('Cơ năng của con lắc lò xo dao động điều hòa (không ma sát) tỉ lệ với', ['A', 'A²', '√A', '1/A'], 1, 'W = ½kA².'),
      Q('Khi vật dao động điều hòa qua vị trí biên thì', ['động năng cực đại', 'thế năng cực đại', 'cơ năng bằng 0', 'thế năng bằng 0'], 1, 'Ở biên v = 0 nên W<sub>đ</sub> = 0, W<sub>t</sub> = W.'),
      Q('Vật dao động với chu kì T. Động năng của vật biến thiên tuần hoàn với chu kì', ['T/2', 'T', '2T', 'T/4'], 0, 'W<sub>đ</sub> biến thiên với chu kì T/2.'),
      Q('Biên độ tăng gấp 3 thì cơ năng', ['tăng 3 lần', 'tăng 6 lần', 'tăng 9 lần', 'không đổi'], 2, 'W ∝ A² ⇒ ×9.'),
      Q('Con lắc có W = 0,2 J. Khi W<sub>t</sub> = 0,05 J thì W<sub>đ</sub> bằng', ['0,05 J', '0,15 J', '0,25 J', '0,2 J'], 1, 'W<sub>đ</sub> = W − W<sub>t</sub> = 0,15 J.')] },

  { id: '1.4', title: 'Dao động tắt dần, cưỡng bức, cộng hưởng', sim: 'reso',
    en: { title: 'Damped, forced oscillations and resonance',
      sum: 'Damping forces make the amplitude decrease with time. A forced oscillation has the frequency of the driving force. Resonance occurs when the driving frequency equals the natural frequency f₀: the amplitude is then maximum. Resonance can be useful (musical instruments) or harmful (bridges).',
      vocab: [['dao động tắt dần','damped oscillation'],['dao động cưỡng bức','forced oscillation'],['cộng hưởng','resonance'],['tần số riêng','natural frequency'],['lực cản','resistive (damping) force']] },
    goal: 'Phân biệt dao động tự do, tắt dần, cưỡng bức; nêu điều kiện cộng hưởng và ứng dụng.',
    html: `<div class="prose">
<h3>1. Dao động tắt dần</h3><p>Do lực cản của môi trường, <b>cơ năng và biên độ giảm dần</b> theo thời gian. Ứng dụng: bộ giảm xóc ô tô, con lắc giảm chấn chống rung cho tòa nhà.</p>
<h3>2. Dao động cưỡng bức</h3><p>Dao động dưới tác dụng của ngoại lực tuần hoàn. Khi ổn định: tần số dao động = tần số ngoại lực; biên độ phụ thuộc biên độ ngoại lực và độ chênh giữa f và f<sub>0</sub>.</p>
<h3>3. Cộng hưởng</h3>
${FM('f = f<sub>0</sub>  ⇒  biên độ cực đại', 'f<sub>0</sub>: tần số riêng của hệ')}
<ul><li><b>Có lợi:</b> hộp đàn, kèn, ống sáo; lắp mạch chọn sóng radio.</li><li><b>Có hại:</b> cầu, nhà cao tầng bị rung mạnh khi gió hoặc người đi đều bước (cầu Millennium, Anh, 2000).</li></ul>
<div class="note tip">Nước sóng sánh mạnh nhất trong xô khi bước chân có chu kì bằng chu kì dao động riêng của nước (cộng hưởng).</div></div>`,
    ex: [
      { q: 'Người xách xô nước, mỗi bước dài 60 cm. Nước trong xô có chu kì dao động riêng 0,5 s. Người đó đi với tốc độ bao nhiêu thì nước sóng sánh mạnh nhất?', hint: 'Cộng hưởng khi chu kì bước chân bằng 0,5 s. v = quãng đường mỗi bước / thời gian mỗi bước.', sol: 'T = 0,5 s ⇒ v = 0,6/0,5 = 1,2 m/s = 4,32 km/h.' },
      { q: 'Hệ có tần số riêng 2 Hz chịu ngoại lực cưỡng bức có tần số 1,5 Hz; 2 Hz; 2,5 Hz. Với tần số nào biên độ lớn nhất?', hint: 'So sánh f với f<sub>0</sub>.', sol: 'Biên độ lớn nhất khi f = f<sub>0</sub> = 2 Hz (cộng hưởng).' }],
    quiz: [
      Q('Dao động tắt dần có', ['biên độ giảm dần theo thời gian', 'chu kì giảm dần', 'tần số tăng dần', 'cơ năng tăng dần'], 0, 'Lực cản làm cơ năng và biên độ giảm dần.'),
      Q('Hiện tượng cộng hưởng xảy ra khi', ['f > f<sub>0</sub>', 'f < f<sub>0</sub>', 'f = f<sub>0</sub>', 'ngoại lực có biên độ lớn'], 2, 'Điều kiện cộng hưởng: tần số ngoại lực bằng tần số riêng.'),
      Q('Tần số của dao động cưỡng bức ổn định bằng', ['tần số riêng của hệ', 'tần số của ngoại lực', 'hiệu hai tần số', 'luôn bằng 0'], 1, 'Dao động cưỡng bức có tần số bằng tần số ngoại lực.'),
      Q('Ví dụ nào là cộng hưởng CÓ LỢI?', ['Cầu rung mạnh khi gió thổi', 'Hộp đàn khuếch đại âm', 'Nhà rung khi động đất', 'Xe xóc khi qua đường gồ ghề'], 1, 'Hộp cộng hưởng của đàn làm âm to, rõ.'),
      Q('Bộ giảm xóc ô tô ứng dụng', ['dao động duy trì', 'dao động tắt dần', 'cộng hưởng', 'dao động tự do'], 1, 'Giảm xóc làm dao động tắt dần nhanh để xe êm.')] }
  ],
  test: { time: 12, qs: [
    Q('Vật dao động x = 8cos(5πt − π/3) cm. Khẳng định SAI là', ['A = 8 cm', 'f = 2,5 Hz', 'φ = −π/3 rad', 'T = 0,5 s'], 3, 'ω = 5π ⇒ T = 2π/ω = 0,4 s.'),
    Q('Vật thực hiện 45 dao động trong 90 s. Chu kì là', ['0,5 s', '1,5 s', '2 s', '4 s'], 2, 'T = 90/45 = 2 s.'),
    Q('Con lắc lò xo m = 0,2 kg, k = 80 N/m. Chu kì xấp xỉ', ['0,31 s', '0,63 s', '3,14 s', '0,05 s'], 0, 'T = 2π√(0,2/80) ≈ 0,31 s.'),
    Q('Vật dao động biên độ 5 cm, ω = 10 rad/s. Tốc độ cực đại là', ['0,5 cm/s', '5 cm/s', '50 cm/s', '500 cm/s'], 2, 'v<sub>max</sub> = ωA = 50 cm/s.'),
    Q('Cơ năng của vật dao động điều hòa là', ['½mωA²', '½mω²A²', 'mω²A²', '½mω²A'], 1, 'W = ½kA² = ½mω²A².'),
    Q('Con lắc đơn có chiều dài tăng 4 lần thì chu kì', ['tăng 2 lần', 'tăng 4 lần', 'giảm 2 lần', 'không đổi'], 0, 'T ∝ √l.'),
    Q('Con lắc lò xo W = 0,5 J, k = 100 N/m. Biên độ là', ['5 cm', '10 cm', '1 m', '0,5 cm'], 1, 'A = √(2W/k) = √0,01 = 0,1 m.'),
    Q('Đại lượng nào KHÔNG giảm trong dao động tắt dần chậm?', ['Biên độ', 'Cơ năng', 'Chu kì (gần như)', 'Năng lượng toàn phần của hệ'], 2, 'Chu kì hầu như không đổi; biên độ và cơ năng giảm.'),
    Q('Người xách xô có chu kì bước chân 0,8 s, mỗi bước 50 cm. Nước sóng sánh mạnh nhất khi v bằng', ['0,625 m/s', '1,6 m/s', '0,4 m/s', '1,25 m/s'], 0, 'Cộng hưởng: v = 0,5/0,8 = 0,625 m/s.'),
    Q('Vật qua x = A/2 của dao động điều hòa. Tỉ số W<sub>t</sub>/W là', ['1/4', '1/2', '3/4', '1'], 0, 'W<sub>t</sub> = ½k(A/2)² = W/4.')
  ] }
});

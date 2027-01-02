/* Chuyên đề học tập Vật lí 11 – Chuyên đề I: Trường hấp dẫn (Bài 1–3)
   Mỗi câu hỏi/ví dụ có sẵn bản tiếng Anh: QE(q, [4 phương án], đáp án, giải thích, q_en, [4 options_en], giải thích_en) */
const QE = (q, o, a, e, eq, eo, ee) => { const x = Q(q, o, a, e); x.en = [eq, eo, ee]; return x; };

CH.push({
  id: 5, kind: 'cd', rn: 'I', color: '#0284c7', icon: '🪐', title: 'Trường hấp dẫn', en: 'The gravitational field',
  desc: 'Định luật vạn vật hấp dẫn, cường độ trường hấp dẫn, thế năng hấp dẫn, tốc độ vũ trụ và vệ tinh địa tĩnh.',
  lessons: [
  { id: '5.1', no: 1, title: 'Trường hấp dẫn', sim: 'orbit',
    en: { title: 'The gravitational field',
      sum: 'Every body with mass produces a gravitational field around it. Two bodies attract each other with a force F = Gm₁m₂/r², where G = 6.67·10⁻¹¹ N·m²/kg². Weight is the special case of the force between the Earth and a body. Near the Earth g = GM/(R + h)², which gives g₀ ≈ 9.81 m/s² at the surface and decreases with height.',
      vocab: [['trường hấp dẫn','gravitational field'],['lực hấp dẫn','gravitational force'],['định luật vạn vật hấp dẫn','law of universal gravitation'],['hằng số hấp dẫn','gravitational constant'],['gia tốc rơi tự do','free-fall acceleration'],['lực hướng tâm','centripetal force'],['thủy triều','tide'],['hố đen','black hole']],
      html: `<div class="prose"><p>Every body with mass produces a <b>gravitational field</b> around it. This field is a form of matter that exerts a <b>gravitational force</b> on any mass placed in it.</p>
<h3>Law of universal gravitation (Newton, 1687)</h3>
<p>Two bodies attract each other with a force proportional to the product of their masses and inversely proportional to the square of the distance between them.</p>
${FM('F<sub>hd</sub> = G ' + F('m<sub>1</sub>m<sub>2</sub>', 'r²'), 'G = 6.67·10<sup>−11</sup> N·m²/kg²; r is the distance between the centres')}
<ul><li>The formula applies to <b>point masses</b> or to <b>uniform spheres</b> (the mass acts as if concentrated at the centre).</li>
<li>The two forces are equal in magnitude and opposite (Newton's third law): the apple pulls the Earth with the same force as the Earth pulls the apple.</li>
<li>Weight is the special case of the gravitational force between the Earth and a body.</li></ul>
<h3>Motion in the Earth's gravitational field</h3>
<p>Newton's thought experiment: a cannonball fired horizontally from a mountain top lands farther away as its speed increases. At about <b>8 km/s</b> it goes round the Earth. Gravity then acts as the <b>centripetal force</b>, which explains the motion of the Moon, satellites and planets.</p>
${FM('g = ' + F('G·M', '(R + h)²') + ' ,  g<sub>0</sub> = ' + F('G·M', 'R²') + ' ≈ 9.81 m/s²', 'g decreases with height; M = g<sub>0</sub>R²/G ≈ 6.0·10<sup>24</sup> kg')}
<div class="note tip">The Cavendish experiment measured G, so it is often called "weighing the Earth". Tides (the Moon and the Sun) and a black hole at the centre of our galaxy are further evidence that a gravitational field is real.</div></div>` },
    goal: 'Phát biểu và vận dụng định luật vạn vật hấp dẫn; nêu khái niệm trường hấp dẫn; tính g ở các độ cao và khối lượng Trái Đất.',
    html: `<div class="prose"><p>Mọi vật có khối lượng đều tạo ra xung quanh nó một <b>trường hấp dẫn</b>. Đó là dạng vật chất tác dụng <b>lực hấp dẫn</b> lên vật có khối lượng đặt trong nó.</p>
<h3>Định luật vạn vật hấp dẫn (Newton, 1687)</h3>
<p>Hai vật hút nhau với lực tỉ lệ thuận với tích hai khối lượng và tỉ lệ nghịch với bình phương khoảng cách giữa chúng.</p>
${FM('F<sub>hd</sub> = G ' + F('m<sub>1</sub>m<sub>2</sub>', 'r²'), 'G = 6,67·10<sup>−11</sup> N·m²/kg²; r: khoảng cách giữa hai tâm')}
<ul><li>Áp dụng cho <b>chất điểm</b> hoặc <b>hình cầu đồng chất</b> (khối lượng coi như tập trung ở tâm).</li>
<li>Hai lực hấp dẫn cùng độ lớn, ngược chiều (định luật III Newton): quả táo hút Trái Đất bằng đúng lực Trái Đất hút quả táo.</li>
<li>Trọng lực là trường hợp riêng của lực hấp dẫn giữa Trái Đất và vật.</li></ul>
<h3>Chuyển động trong trường hấp dẫn của Trái Đất</h3>
<p>Thí nghiệm tưởng tượng của Newton: bắn đạn đại bác theo phương ngang từ đỉnh núi, vận tốc càng lớn đạn rơi càng xa. Khi v ≈ <b>8 km/s</b> đạn bay vòng quanh Trái Đất. Lực hấp dẫn khi đó đóng vai trò <b>lực hướng tâm</b>, giải thích chuyển động của Mặt Trăng, vệ tinh, hành tinh.</p>
${FM('g = ' + F('G·M', '(R + h)²') + ' ,  g<sub>0</sub> = ' + F('G·M', 'R²') + ' ≈ 9,81 m/s²', 'càng lên cao g càng giảm; M = g<sub>0</sub>R²/G ≈ 6,0·10<sup>24</sup> kg')}
<div class="note tip">Thí nghiệm Cavendish đo được hằng số G nên còn gọi là “phép cân Trái Đất”. Thủy triều (do Mặt Trăng, Mặt Trời) và hố đen ở tâm Thiên Hà là những bằng chứng cho thấy trường hấp dẫn là có thật.</div></div>`,
    ex: [
      { q: 'Hai quả cầu giống nhau, mỗi quả 3 kg, bán kính 10 cm, tâm cách nhau 80 cm. Tính lực hấp dẫn giữa chúng và so với trọng lượng của mỗi quả cầu (g = 9,8 m/s²).', hint: 'Dùng F = Gm²/r² với r là khoảng cách hai tâm (0,8 m); trọng lượng P = mg.',
        sol: 'F = 6,67·10<sup>−11</sup>·3·3/0,8² ≈ 9,4·10<sup>−10</sup> N. Trọng lượng P = 3·9,8 = 29,4 N, lớn gấp ≈ 3,1·10<sup>10</sup> lần F. Lực hấp dẫn giữa hai vật nhỏ rất yếu vì G rất bé và khối lượng nhỏ; chỉ đáng kể khi một vật có khối lượng cỡ thiên thể.',
        en: ['Two identical spheres of mass 3 kg and radius 10 cm have their centres 80 cm apart. Find the gravitational force between them and compare it with the weight of one sphere (g = 9.8 m/s²).', 'Use F = Gm²/r² with r the distance between the centres (0.8 m); weight P = mg.', 'F = 6.67·10<sup>−11</sup>·3·3/0.8² ≈ 9.4·10<sup>−10</sup> N. The weight is P = 3·9.8 = 29.4 N, about 3.1·10<sup>10</sup> times larger than F. The force between small bodies is tiny because G is very small; it is noticeable only when one body has the mass of a celestial body.'] },
      { q: 'Cho g<sub>0</sub> = 9,81 m/s² tại mặt đất và bán kính Trái Đất R = 6400 km. Tính khối lượng Trái Đất.', hint: 'Ở mặt đất, mg<sub>0</sub> = GmM/R², suy ra M = g<sub>0</sub>R²/G.',
        sol: 'M = g<sub>0</sub>R²/G = 9,81·(6,4·10<sup>6</sup>)²/(6,67·10<sup>−11</sup>) ≈ 6,0·10<sup>24</sup> kg.',
        en: ['Given g<sub>0</sub> = 9.81 m/s² at the surface and the Earth\'s radius R = 6400 km, find the mass of the Earth.', 'At the surface mg<sub>0</sub> = GmM/R², so M = g<sub>0</sub>R²/G.', 'M = g<sub>0</sub>R²/G = 9.81·(6.4·10<sup>6</sup>)²/(6.67·10<sup>−11</sup>) ≈ 6.0·10<sup>24</sup> kg.'] },
      { q: 'Tính gia tốc rơi tự do trên đỉnh Fansipan (h = 3,1 km) và đỉnh Everest (h = 8,8 km). Lấy g<sub>0</sub> = 9,81 m/s², R = 6400 km.', hint: 'g<sub>h</sub> = g<sub>0</sub>R²/(R + h)²; chú ý h ≪ R nên chỉ giảm rất ít.',
        sol: 'Fansipan: g = 9,81·6400²/6403,1² ≈ 9,80 m/s². Everest: g = 9,81·6400²/6408,8² ≈ 9,78 m/s². Lên cao thêm vài km, g chỉ giảm cỡ 0,3%.',
        en: ['Find the free-fall acceleration at the top of Fansipan (h = 3.1 km) and of Everest (h = 8.8 km). Take g<sub>0</sub> = 9.81 m/s² and R = 6400 km.', 'g<sub>h</sub> = g<sub>0</sub>R²/(R + h)²; note that h ≪ R, so g decreases only slightly.', 'Fansipan: g = 9.81·6400²/6403.1² ≈ 9.80 m/s². Everest: g = 9.81·6400²/6408.8² ≈ 9.78 m/s². Climbing a few kilometres lowers g by only about 0.3 %.'] }],
    quiz: [
      QE('Định luật vạn vật hấp dẫn cho biết lực hấp dẫn giữa hai chất điểm', ['tỉ lệ thuận với khoảng cách giữa chúng', 'tỉ lệ nghịch với tích hai khối lượng', 'tỉ lệ thuận với tích hai khối lượng và nghịch với bình phương khoảng cách', 'không phụ thuộc khối lượng'], 2, 'F = Gm<sub>1</sub>m<sub>2</sub>/r².',
        'The law of universal gravitation says the gravitational force between two point masses is', ['proportional to the distance between them', 'inversely proportional to the product of the masses', 'proportional to the product of the masses and inversely proportional to the square of the distance', 'independent of the masses'], 'F = Gm<sub>1</sub>m<sub>2</sub>/r².'),
      QE('Quả táo rơi xuống đất. So sánh lực quả táo hút Trái Đất (F<sub>1</sub>) và lực Trái Đất hút quả táo (F<sub>2</sub>):', ['F<sub>1</sub> = F<sub>2</sub>', 'F<sub>1</sub> > F<sub>2</sub>', 'F<sub>1</sub> < F<sub>2</sub>', 'F<sub>1</sub> = 0'], 0, 'Hai lực là cặp lực – phản lực, cùng độ lớn. Ta thấy táo rơi vì khối lượng Trái Đất quá lớn nên gia tốc của nó không đáng kể.',
        'An apple falls to the ground. Compare the force of the apple on the Earth (F<sub>1</sub>) with the force of the Earth on the apple (F<sub>2</sub>):', ['F<sub>1</sub> = F<sub>2</sub>', 'F<sub>1</sub> > F<sub>2</sub>', 'F<sub>1</sub> < F<sub>2</sub>', 'F<sub>1</sub> = 0'], 'They form an action–reaction pair with equal magnitudes. We see only the apple fall because the Earth\'s huge mass makes its acceleration negligible.'),
      QE('Đơn vị của hằng số hấp dẫn G là', ['N·kg/m²', 'N·m²/kg²', 'N·m/kg', 'kg·m/s²'], 1, 'G = F·r²/(m<sub>1</sub>m<sub>2</sub>) nên đơn vị là N·m²/kg².',
        'The unit of the gravitational constant G is', ['N·kg/m²', 'N·m²/kg²', 'N·m/kg', 'kg·m/s²'], 'G = F·r²/(m<sub>1</sub>m<sub>2</sub>), so its unit is N·m²/kg².'),
      QE('Ở độ cao h = 2R so với mặt đất (R là bán kính Trái Đất), gia tốc rơi tự do bằng', ['g<sub>0</sub>/2', 'g<sub>0</sub>/3', 'g<sub>0</sub>/4', 'g<sub>0</sub>/9'], 3, 'r = R + 2R = 3R nên g = g<sub>0</sub>/3² = g<sub>0</sub>/9 ≈ 1,09 m/s².',
        'At a height h = 2R above the ground (R is the Earth\'s radius) the free-fall acceleration is', ['g<sub>0</sub>/2', 'g<sub>0</sub>/3', 'g<sub>0</sub>/4', 'g<sub>0</sub>/9'], 'r = R + 2R = 3R, so g = g<sub>0</sub>/3² = g<sub>0</sub>/9 ≈ 1.09 m/s².'),
      QE('Thí nghiệm Cavendish cho phép xác định', ['gia tốc rơi tự do', 'hằng số hấp dẫn G', 'tốc độ ánh sáng', 'bán kính Trái Đất'], 1, 'Cavendish đo lực hút giữa các quả cầu chì, từ đó tính G và suy ra khối lượng Trái Đất.',
        'The Cavendish experiment made it possible to determine', ['the free-fall acceleration', 'the gravitational constant G', 'the speed of light', 'the radius of the Earth'], 'Cavendish measured the attraction between lead spheres, which gives G and hence the mass of the Earth.')] },

  { id: '5.2', no: 2, title: 'Cường độ trường hấp dẫn', sim: 'gfield',
    en: { title: 'Gravitational field strength',
      sum: 'The gravitational field strength at a point is g = F_hd/m. It is a vector in N/kg (equivalent to m/s²) that points towards the centre of the body producing the field. Outside a uniform sphere g = GM/r². The field lines are straight lines directed towards the centre and are denser nearer the body. Close to the ground g is practically constant ≈ 9.81 N/kg, so the field is uniform.',
      vocab: [['cường độ trường hấp dẫn','gravitational field strength'],['đường sức','field line'],['trường hấp dẫn đều','uniform gravitational field'],['đại lượng vectơ','vector quantity'],['thiên thể','celestial body'],['lực quán tính li tâm','centrifugal inertial force']],
      html: `<div class="prose"><p>The gravitational force on a mass placed at a point depends on that mass, but the ratio F<sub>hd</sub>/m does not. This ratio describes the field itself.</p>
${FM('g = ' + F('F<sub>hd</sub>', 'm'), 'gravitational field strength: a vector, unit N/kg (= m/s²)')}
<p>Outside a uniform sphere of mass M, at distance r from its centre:</p>
${FM('g = ' + F('G·M', 'r²') + '  ;  F<sub>hd</sub> = m g', 'g points towards the centre of the body')}
<table class="t"><tr><th>Body</th><th>Mercury</th><th>Venus</th><th>Earth</th><th>Mars</th><th>Jupiter</th><th>Saturn</th></tr><tr><td>g (N/kg)</td><td>3.70</td><td>8.87</td><td>9.81</td><td>3.71</td><td>24.79</td><td>10.44</td></tr></table>
<ul><li><b>Field lines</b> are straight half-lines coming from infinity towards the centre. They are denser where g is larger (closer to the body).</li>
<li><b>Uniform field:</b> in a small region g is constant, so the field lines are parallel and equally spaced (the region near the ground).</li>
<li>At height h above the Earth, g = GM/(R + h)². For h ≪ R, g ≈ g<sub>0</sub> = GM/R² ≈ 9.81 N/kg.</li></ul>
<div class="note tip">Because of the Earth's rotation, a body also feels a centrifugal inertial force mω²r. This is so small compared with gravity that g<sub>0</sub> ≈ g near the surface.</div></div>` },
    goal: 'Nêu định nghĩa, biểu thức g = GM/r² và đơn vị của cường độ trường hấp dẫn; biểu diễn đường sức; giải thích trường hấp dẫn đều gần mặt đất.',
    html: `<div class="prose"><p>Lực hấp dẫn tác dụng lên vật đặt trong trường phụ thuộc khối lượng vật đó, nhưng tỉ số F<sub>hd</sub>/m thì không. Tỉ số này đặc trưng cho chính trường hấp dẫn.</p>
${FM('g = ' + F('F<sub>hd</sub>', 'm'), 'cường độ trường hấp dẫn: đại lượng vectơ, đơn vị N/kg (= m/s²)')}
<p>Ở ngoài vật hình cầu đồng chất khối lượng M, cách tâm một khoảng r:</p>
${FM('g = ' + F('G·M', 'r²') + '  ;  F<sub>hd</sub> = m g', 'g hướng vào tâm vật gây ra trường')}
<table class="t"><tr><th>Thiên thể</th><th>Thủy tinh</th><th>Kim tinh</th><th>Trái Đất</th><th>Hỏa tinh</th><th>Mộc tinh</th><th>Thổ tinh</th></tr><tr><td>g (N/kg)</td><td>3,70</td><td>8,87</td><td>9,81</td><td>3,71</td><td>24,79</td><td>10,44</td></tr></table>
<ul><li><b>Đường sức</b> là các nửa đường thẳng từ vô cùng hướng vào tâm vật; càng gần vật, g càng lớn nên đường sức càng dày.</li>
<li><b>Trường hấp dẫn đều:</b> trong vùng không gian nhỏ g không đổi, đường sức là các đường thẳng song song, cách đều (vùng gần mặt đất).</li>
<li>Ở độ cao h so với mặt đất: g = GM/(R + h)². Khi h ≪ R thì g ≈ g<sub>0</sub> = GM/R² ≈ 9,81 N/kg.</li></ul>
<div class="note tip">Do Trái Đất tự quay, vật còn chịu lực quán tính li tâm mω²r. Lực này rất nhỏ so với lực hấp dẫn nên gần mặt đất g<sub>0</sub> ≈ g.</div></div>`,
    ex: [
      { q: 'Tính cường độ trường hấp dẫn trên bề mặt Mặt Trăng. Biết M = 7,35·10<sup>22</sup> kg, R = 1,74·10<sup>6</sup> m.', hint: 'g = GM/R².',
        sol: 'g = 6,67·10<sup>−11</sup>·7,35·10<sup>22</sup>/(1,74·10<sup>6</sup>)² ≈ 1,62 N/kg, bằng khoảng 1/6 giá trị trên Trái Đất.',
        en: ['Find the gravitational field strength at the surface of the Moon. Given M = 7.35·10<sup>22</sup> kg and R = 1.74·10<sup>6</sup> m.', 'g = GM/R².', 'g = 6.67·10<sup>−11</sup>·7.35·10<sup>22</sup>/(1.74·10<sup>6</sup>)² ≈ 1.62 N/kg, about one sixth of the value on Earth.'] },
      { q: 'Tính tỉ số giữa cường độ trường hấp dẫn của Trái Đất tại tâm Mặt Trăng và của Mặt Trăng tại tâm Trái Đất (M<sub>TĐ</sub> ≈ 81 M<sub>MT</sub>). Vì sao tỉ số này khác 1 trong khi hai lực hấp dẫn bằng nhau?', hint: 'Cùng khoảng cách r, g chỉ phụ thuộc khối lượng gây ra trường.',
        sol: 'g<sub>TĐ</sub>/g<sub>MT</sub> = (GM<sub>TĐ</sub>/r²)/(GM<sub>MT</sub>/r²) = M<sub>TĐ</sub>/M<sub>MT</sub> = 81. Hai lực F = mg bằng nhau vì khối lượng vật chịu lực khác nhau (F = M<sub>MT</sub>g<sub>TĐ</sub> = M<sub>TĐ</sub>g<sub>MT</sub>), còn cường độ trường là lực trên mỗi kilôgam.',
        en: ['Find the ratio of the Earth\'s field strength at the centre of the Moon to the Moon\'s field strength at the centre of the Earth (M<sub>Earth</sub> ≈ 81 M<sub>Moon</sub>). Why is the ratio not 1 when the two forces are equal?', 'At the same distance r, g depends only on the mass producing the field.', 'g<sub>E</sub>/g<sub>M</sub> = (GM<sub>E</sub>/r²)/(GM<sub>M</sub>/r²) = M<sub>E</sub>/M<sub>M</sub> = 81. The forces F = mg are equal because they act on different masses (F = M<sub>M</sub>g<sub>E</sub> = M<sub>E</sub>g<sub>M</sub>), while field strength is the force per kilogram.'] },
      { q: 'Một học sinh khối lượng 60 kg. Tính trọng lượng của em trên Trái Đất (g = 9,81 N/kg) và trên Mộc tinh (g = 24,79 N/kg).', hint: 'P = mg; khối lượng không đổi, chỉ có g thay đổi.',
        sol: 'Trên Trái Đất: P = 60·9,81 ≈ 589 N. Trên Mộc tinh: P = 60·24,79 ≈ 1487 N, gấp ≈ 2,5 lần. Khối lượng vẫn là 60 kg.',
        en: ['A student has a mass of 60 kg. Find the student\'s weight on Earth (g = 9.81 N/kg) and on Jupiter (g = 24.79 N/kg).', 'P = mg; the mass stays the same, only g changes.', 'On Earth: P = 60·9.81 ≈ 589 N. On Jupiter: P = 60·24.79 ≈ 1487 N, about 2.5 times larger. The mass is still 60 kg.'] }],
    quiz: [
      QE('Cường độ trường hấp dẫn tại một điểm được định nghĩa là', ['g = F<sub>hd</sub>·m', 'g = F<sub>hd</sub>/m', 'g = m/F<sub>hd</sub>', 'g = F<sub>hd</sub>/r'], 1, 'Là lực hấp dẫn tác dụng lên một đơn vị khối lượng: g = F<sub>hd</sub>/m.',
        'The gravitational field strength at a point is defined as', ['g = F<sub>hd</sub>·m', 'g = F<sub>hd</sub>/m', 'g = m/F<sub>hd</sub>', 'g = F<sub>hd</sub>/r'], 'It is the gravitational force per unit mass: g = F<sub>hd</sub>/m.'),
      QE('Đơn vị nào sau đây KHÔNG phải của cường độ trường hấp dẫn?', ['N/kg', 'm/s²', 'N·m', 'J/(kg·m)'], 2, 'N·m (= J) là đơn vị của công/năng lượng. N/kg = m/s² = J/(kg·m).',
        'Which of the following is NOT a unit of gravitational field strength?', ['N/kg', 'm/s²', 'N·m', 'J/(kg·m)'], 'N·m (= J) is a unit of work/energy. N/kg = m/s² = J/(kg·m).'),
      QE('Tăng khoảng cách từ tâm Trái Đất lên gấp đôi thì cường độ trường hấp dẫn', ['tăng 2 lần', 'giảm 2 lần', 'giảm 4 lần', 'không đổi'], 2, 'g ∝ 1/r².',
        'If the distance from the centre of the Earth is doubled, the gravitational field strength', ['increases 2 times', 'decreases 2 times', 'decreases 4 times', 'stays the same'], 'g ∝ 1/r².'),
      QE('Đường sức của trường hấp dẫn của một vật hình cầu đồng chất là', ['các đường tròn đồng tâm', 'các nửa đường thẳng hướng vào tâm vật', 'các đường thẳng song song cách đều', 'các đường cong kín'], 1, 'Vectơ g luôn hướng vào tâm vật gây ra trường.',
        'The field lines of a uniform spherical body are', ['concentric circles', 'straight half-lines directed towards the centre', 'equally spaced parallel lines', 'closed curves'], 'The vector g always points towards the centre of the body producing the field.'),
      QE('Trong vùng không gian nhỏ gần mặt đất, đường sức của trường hấp dẫn là', ['các đường tròn', 'các đường thẳng song song, cách đều', 'các đường thẳng cắt nhau', 'các đường xoắn ốc'], 1, 'g gần như không đổi nên trường hấp dẫn đều: đường sức song song, cách đều.',
        'In a small region near the ground, the gravitational field lines are', ['circles', 'equally spaced parallel lines', 'intersecting lines', 'spirals'], 'g is practically constant, so the field is uniform: the field lines are parallel and equally spaced.')] },

  { id: '5.3', no: 3, title: 'Thế hấp dẫn và thế năng hấp dẫn', sim: 'orbit',
    en: { title: 'Gravitational potential and potential energy',
      sum: 'The work of gravity depends only on the initial and final positions, so gravity is a conservative force and its field is a conservative field. Taking zero at infinity, the gravitational potential energy is W = −GMm/r and the gravitational potential is Φ = −GM/r, in J/kg, with W = mΦ. The first cosmic speed is v₁ = √(gR) ≈ 7.9 km/s; the second is √2 times larger, about 11.2 km/s. A geostationary satellite moves in a circular orbit above the equator with a period of 24 h.',
      vocab: [['thế năng hấp dẫn','gravitational potential energy'],['thế hấp dẫn','gravitational potential'],['lực thế','conservative force'],['tốc độ vũ trụ cấp 1','first cosmic (orbital) speed'],['vệ tinh địa tĩnh','geostationary satellite'],['quỹ đạo','orbit'],['mặt đẳng thế','equipotential surface']],
      html: `<div class="prose"><h3>1. Work of gravity – conservative field</h3>
<p>When a body of mass m moves from B to C, the work of gravity is A = mgh<sub>B</sub> − mgh<sub>C</sub>. It does <b>not depend on the path</b>, only on the end points. Such a force is a <b>conservative force</b>; gravity, the elastic force and the electrostatic force are all conservative.</p>
<h3>2. Gravitational potential energy and potential</h3>
${FM('W = −' + F('G·M·m', 'r'), 'zero of energy at infinity; near the ground W = mgh')}
${FM('Φ = ' + F('W', 'm') + ' = −' + F('G·M', 'r'), 'gravitational potential, unit J/kg; W = mΦ')}
<ul><li>W and Φ are negative: work must be done to take the body away to infinity.</li><li>Points at the same distance from the centre have the same potential: the equipotential surfaces are spheres.</li></ul>
<h3>3. Cosmic speeds and satellites</h3>
<p>For a circular orbit gravity is the centripetal force: GMm/r² = mv²/r.</p>
${FM('v<sub>1</sub> = ' + SQ(F('G·M', 'R')) + ' = ' + SQ('gR') + ' ≈ 7.9 km/s', 'first cosmic speed (orbit just above the ground); second: v<sub>2</sub> = √(2gR) ≈ 11.2 km/s; third ≈ 16.7 km/s')}
<ul><li><b>LEO</b> 200–2000 km; <b>MEO</b> 2000–35 786 km; <b>GEO</b> (geostationary) 35 786 km above the equator; <b>HEO</b> above 35 786 km.</li>
<li>A geostationary satellite orbits above the equator with a period of 24 h, so it appears fixed above one point (Vinasat-1, Vinasat-2 for telecommunications and television).</li></ul></div>` },
    goal: 'Nêu khái niệm lực thế; biểu thức thế năng hấp dẫn W = −GMm/r và thế hấp dẫn Φ = −GM/r; tính tốc độ vũ trụ cấp 1; mô tả vệ tinh địa tĩnh.',
    html: `<div class="prose"><h3>1. Công của trọng lực – trường thế</h3>
<p>Vật khối lượng m dịch chuyển từ B đến C, công của trọng lực A = mgh<sub>B</sub> − mgh<sub>C</sub>. Công này <b>không phụ thuộc đường đi</b>, chỉ phụ thuộc vị trí đầu và cuối. Lực có đặc điểm đó gọi là <b>lực thế</b>; lực hấp dẫn, lực đàn hồi, lực tĩnh điện đều là lực thế.</p>
<h3>2. Thế năng hấp dẫn và thế hấp dẫn</h3>
${FM('W = −' + F('G·M·m', 'r'), 'mốc ở vô cùng; gần mặt đất W = mgh')}
${FM('Φ = ' + F('W', 'm') + ' = −' + F('G·M', 'r'), 'thế hấp dẫn, đơn vị J/kg; W = mΦ')}
<ul><li>W và Φ đều âm: phải thực hiện công mới đưa vật ra xa vô cùng được.</li><li>Các điểm cách đều tâm có cùng thế hấp dẫn: mặt đẳng thế là các mặt cầu.</li></ul>
<h3>3. Tốc độ vũ trụ và vệ tinh</h3>
<p>Chuyển động tròn quanh Trái Đất: lực hấp dẫn đóng vai trò lực hướng tâm, GMm/r² = mv²/r.</p>
${FM('v<sub>1</sub> = ' + SQ(F('G·M', 'R')) + ' = ' + SQ('gR') + ' ≈ 7,9 km/s', 'tốc độ vũ trụ cấp 1 (bay sát mặt đất); cấp 2: v<sub>2</sub> = √(2gR) ≈ 11,2 km/s; cấp 3 ≈ 16,7 km/s')}
<ul><li><b>LEO</b> 200–2000 km; <b>MEO</b> 2000–35 786 km; <b>GEO</b> (địa tĩnh) cách xích đạo 35 786 km; <b>HEO</b> trên 35 786 km.</li>
<li>Vệ tinh địa tĩnh: quỹ đạo tròn trên xích đạo, chu kì 24 h nên luôn “đứng yên” so với mặt đất (Vinasat-1, Vinasat-2 dùng cho viễn thông, truyền hình).</li></ul></div>`,
    ex: [
      { q: 'Tính thế hấp dẫn tại một điểm trên bề mặt Trái Đất (M = 6,0·10<sup>24</sup> kg, R = 6400 km) và trên bề mặt Mặt Trăng (M = 7,35·10<sup>22</sup> kg, R = 1740 km).', hint: 'Φ = −GM/R, nhớ đổi km sang m.',
        sol: 'Trái Đất: Φ = −6,67·10<sup>−11</sup>·6,0·10<sup>24</sup>/(6,4·10<sup>6</sup>) ≈ −6,25·10<sup>7</sup> J/kg. Mặt Trăng: Φ = −6,67·10<sup>−11</sup>·7,35·10<sup>22</sup>/(1,74·10<sup>6</sup>) ≈ −2,82·10<sup>6</sup> J/kg.',
        en: ['Find the gravitational potential at a point on the surface of the Earth (M = 6.0·10<sup>24</sup> kg, R = 6400 km) and on the surface of the Moon (M = 7.35·10<sup>22</sup> kg, R = 1740 km).', 'Φ = −GM/R; remember to convert km to m.', 'Earth: Φ = −6.67·10<sup>−11</sup>·6.0·10<sup>24</sup>/(6.4·10<sup>6</sup>) ≈ −6.25·10<sup>7</sup> J/kg. Moon: Φ = −6.67·10<sup>−11</sup>·7.35·10<sup>22</sup>/(1.74·10<sup>6</sup>) ≈ −2.82·10<sup>6</sup> J/kg.'] },
      { q: 'Tính tốc độ vũ trụ cấp 1 của Mặt Trăng, biết g = 1,62 m/s² và R = 1740 km.', hint: 'v<sub>1</sub> = √(gR) với R tính bằng mét.',
        sol: 'v<sub>1</sub> = √(1,62·1,74·10<sup>6</sup>) ≈ 1,68·10<sup>3</sup> m/s ≈ 1,68 km/s, nhỏ hơn nhiều so với 7,9 km/s của Trái Đất vì g và R của Mặt Trăng nhỏ hơn.',
        en: ['Find the first cosmic speed for the Moon, given g = 1.62 m/s² and R = 1740 km.', 'v<sub>1</sub> = √(gR) with R in metres.', 'v<sub>1</sub> = √(1.62·1.74·10<sup>6</sup>) ≈ 1.68·10<sup>3</sup> m/s ≈ 1.68 km/s, much smaller than the 7.9 km/s of the Earth because the Moon\'s g and R are smaller.'] },
      { q: 'Vệ tinh địa tĩnh bay ở độ cao 35 786 km so với mặt đất. Tính tốc độ dài và chu kì quay của nó. Lấy GM = g<sub>0</sub>R² với g<sub>0</sub> = 9,81 m/s², R = 6400 km.', hint: 'Bán kính quỹ đạo r = R + h; v = √(GM/r); T = 2πr/v.',
        sol: 'r = 6400 + 35 786 = 42 186 km = 4,2186·10<sup>7</sup> m. GM = 9,81·(6,4·10<sup>6</sup>)² ≈ 4,02·10<sup>14</sup>. v = √(4,02·10<sup>14</sup>/4,2186·10<sup>7</sup>) ≈ 3,09·10<sup>3</sup> m/s. T = 2πr/v ≈ 8,6·10<sup>4</sup> s ≈ 24 h, đúng bằng chu kì tự quay của Trái Đất.',
        en: ['A geostationary satellite orbits at a height of 35 786 km above the ground. Find its orbital speed and period. Use GM = g<sub>0</sub>R² with g<sub>0</sub> = 9.81 m/s² and R = 6400 km.', 'Orbit radius r = R + h; v = √(GM/r); T = 2πr/v.', 'r = 6400 + 35 786 = 42 186 km = 4.2186·10<sup>7</sup> m. GM = 9.81·(6.4·10<sup>6</sup>)² ≈ 4.02·10<sup>14</sup>. v = √(4.02·10<sup>14</sup>/4.2186·10<sup>7</sup>) ≈ 3.09·10<sup>3</sup> m/s. T = 2πr/v ≈ 8.6·10<sup>4</sup> s ≈ 24 h, equal to the Earth\'s rotation period.'] }],
    quiz: [
      QE('Công của trọng lực khi vật dịch chuyển từ B đến C', ['phụ thuộc hình dạng đường đi', 'chỉ phụ thuộc vị trí điểm đầu và điểm cuối', 'luôn bằng không', 'phụ thuộc thời gian chuyển động'], 1, 'Trọng lực là lực thế: A = mgh<sub>B</sub> − mgh<sub>C</sub>.',
        'The work of gravity when a body moves from B to C', ['depends on the shape of the path', 'depends only on the initial and final positions', 'is always zero', 'depends on the time taken'], 'Gravity is a conservative force: A = mgh<sub>B</sub> − mgh<sub>C</sub>.'),
      QE('Biểu thức thế năng hấp dẫn của vật m trong trường của vật M (mốc ở vô cùng) là', ['W = GMm/r', 'W = −GMm/r', 'W = −GMm/r²', 'W = mgh'], 1, 'W = −GMm/r (âm). W = mgh chỉ đúng gần mặt đất.',
        'The gravitational potential energy of a mass m in the field of M (zero at infinity) is', ['W = GMm/r', 'W = −GMm/r', 'W = −GMm/r²', 'W = mgh'], 'W = −GMm/r (negative). W = mgh holds only near the ground.'),
      QE('Đơn vị của thế hấp dẫn là', ['N/kg', 'J', 'J/kg', 'N·m'], 2, 'Φ = W/m nên đơn vị J/kg (= m²/s²).',
        'The unit of gravitational potential is', ['N/kg', 'J', 'J/kg', 'N·m'], 'Φ = W/m, so the unit is J/kg (= m²/s²).'),
      QE('Tốc độ vũ trụ cấp 1 của Trái Đất xấp xỉ', ['3,1 km/s', '7,9 km/s', '11,2 km/s', '16,7 km/s'], 1, 'v<sub>1</sub> = √(gR) ≈ 7,9 km/s.',
        'The first cosmic speed of the Earth is approximately', ['3.1 km/s', '7.9 km/s', '11.2 km/s', '16.7 km/s'], 'v<sub>1</sub> = √(gR) ≈ 7.9 km/s.'),
      QE('Vệ tinh địa tĩnh có đặc điểm nào sau đây?', ['Quỹ đạo tròn trên xích đạo, chu kì 24 h', 'Quỹ đạo elip qua hai cực, chu kì 90 phút', 'Quỹ đạo tròn bay sát mặt đất', 'Đứng yên so với Mặt Trời'], 0, 'Chu kì bằng chu kì tự quay của Trái Đất nên vệ tinh “đứng yên” so với mặt đất.',
        'Which of the following describes a geostationary satellite?', ['Circular orbit above the equator, period 24 h', 'Elliptical polar orbit, period 90 min', 'Circular orbit just above the ground', 'At rest relative to the Sun'], 'Its period equals the Earth\'s rotation period, so it appears at rest relative to the ground.')] }
  ],
  test: { time: 12, qs: [
    QE('Tăng khối lượng của mỗi vật lên gấp đôi (khoảng cách không đổi) thì lực hấp dẫn giữa hai vật', ['tăng 2 lần', 'tăng 4 lần', 'giảm 2 lần', 'không đổi'], 1, 'F ∝ m<sub>1</sub>m<sub>2</sub> nên tăng 2·2 = 4 lần.',
      'If the mass of each body is doubled (distance unchanged), the gravitational force between them', ['increases 2 times', 'increases 4 times', 'decreases 2 times', 'stays the same'], 'F ∝ m<sub>1</sub>m<sub>2</sub>, so it increases 2·2 = 4 times.'),
    QE('Tăng khoảng cách giữa hai vật lên gấp 3 thì lực hấp dẫn giữa chúng', ['giảm 3 lần', 'giảm 6 lần', 'giảm 9 lần', 'tăng 9 lần'], 2, 'F ∝ 1/r².',
      'If the distance between two bodies is tripled, the gravitational force between them', ['decreases 3 times', 'decreases 6 times', 'decreases 9 times', 'increases 9 times'], 'F ∝ 1/r².'),
    QE('Cho g<sub>0</sub> = 9,81 m/s², R = 6400 km, G = 6,67·10<sup>−11</sup> N·m²/kg². Khối lượng Trái Đất xấp xỉ', ['6,0·10<sup>21</sup> kg', '6,0·10<sup>24</sup> kg', '6,0·10<sup>27</sup> kg', '9,8·10<sup>24</sup> kg'], 1, 'M = g<sub>0</sub>R²/G ≈ 6,0·10<sup>24</sup> kg.',
      'Given g<sub>0</sub> = 9.81 m/s², R = 6400 km, G = 6.67·10<sup>−11</sup> N·m²/kg², the mass of the Earth is approximately', ['6.0·10<sup>21</sup> kg', '6.0·10<sup>24</sup> kg', '6.0·10<sup>27</sup> kg', '9.8·10<sup>24</sup> kg'], 'M = g<sub>0</sub>R²/G ≈ 6.0·10<sup>24</sup> kg.'),
    QE('Cường độ trường hấp dẫn được đo bằng đơn vị', ['N·kg', 'N/kg', 'kg/N', 'J·kg'], 1, 'g = F/m, đơn vị N/kg.',
      'Gravitational field strength is measured in', ['N·kg', 'N/kg', 'kg/N', 'J·kg'], 'g = F/m, so the unit is N/kg.'),
    QE('Ở độ cao bằng bán kính Trái Đất (h = R) cường độ trường hấp dẫn của Trái Đất xấp xỉ (g<sub>0</sub> = 9,81 N/kg)', ['9,81 N/kg', '4,9 N/kg', '2,45 N/kg', '1,09 N/kg'], 2, 'r = 2R nên g = g<sub>0</sub>/4 ≈ 2,45 N/kg.',
      'At a height equal to the Earth\'s radius (h = R) the Earth\'s gravitational field strength is approximately (g<sub>0</sub> = 9.81 N/kg)', ['9.81 N/kg', '4.9 N/kg', '2.45 N/kg', '1.09 N/kg'], 'r = 2R, so g = g<sub>0</sub>/4 ≈ 2.45 N/kg.'),
    QE('Vectơ cường độ trường hấp dẫn của Trái Đất tại một điểm luôn', ['hướng ra xa tâm Trái Đất', 'hướng vào tâm Trái Đất', 'tiếp tuyến với mặt đất', 'hướng về phía Mặt Trăng'], 1, 'Lực hấp dẫn là lực hút nên g hướng vào tâm vật gây ra trường.',
      'The vector of the Earth\'s gravitational field strength at a point always', ['points away from the centre of the Earth', 'points towards the centre of the Earth', 'is tangent to the ground', 'points towards the Moon'], 'Gravity is attractive, so g points towards the centre of the body producing the field.'),
    QE('Trên Mộc tinh g = 24,79 N/kg. Một người khối lượng 50 kg có trọng lượng xấp xỉ', ['490 N', '1240 N', '124 N', '2480 N'], 1, 'P = mg = 50·24,79 ≈ 1240 N.',
      'On Jupiter g = 24.79 N/kg. A person of mass 50 kg has a weight of about', ['490 N', '1240 N', '124 N', '2480 N'], 'P = mg = 50·24.79 ≈ 1240 N.'),
    QE('Tốc độ tối thiểu để một vật chuyển động tròn sát mặt đất quanh Trái Đất là', ['7,9 km/s', '11,2 km/s', '16,7 km/s', '3,1 km/s'], 0, 'Tốc độ vũ trụ cấp 1: v<sub>1</sub> = √(gR) ≈ 7,9 km/s.',
      'The speed needed for a body to move in a circle just above the ground around the Earth is', ['7.9 km/s', '11.2 km/s', '16.7 km/s', '3.1 km/s'], 'The first cosmic speed: v<sub>1</sub> = √(gR) ≈ 7.9 km/s.'),
    QE('Vệ tinh địa tĩnh quay quanh Trái Đất với chu kì', ['1,5 giờ', '12 giờ', '24 giờ', '1 năm'], 2, 'Bằng chu kì tự quay của Trái Đất, 24 h.',
      'A geostationary satellite orbits the Earth with a period of', ['1.5 hours', '12 hours', '24 hours', '1 year'], 'It equals the Earth\'s rotation period, 24 h.'),
    QE('Thế năng hấp dẫn W = −GMm/r mang dấu âm vì', ['lực hấp dẫn là lực đẩy', 'mốc thế năng được chọn ở vô cùng bằng 0', 'khối lượng m âm', 'r âm'], 1, 'Chọn W(∞) = 0; vật càng gần M thì năng lượng càng thấp hơn mốc nên W < 0.',
      'The gravitational potential energy W = −GMm/r is negative because', ['gravity is repulsive', 'the zero of energy is chosen at infinity', 'the mass m is negative', 'r is negative'], 'With W(∞) = 0, a body closer to M has less energy than at infinity, so W < 0.')
  ] }
});

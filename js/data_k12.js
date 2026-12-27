/* Vật lí 12 – sinh tự động từ bài giảng (gen_app_k12.py), đừng sửa tay. */
CH.push(...[
{
"id": 121,
"grade": 12,
"n": 1,
"color": "#dc2626",
"icon": "🔥",
"title": "Vật lí nhiệt",
"en": "Thermal physics",
"desc": "Cấu trúc của chất, sự chuyển thể, nội năng, nhiệt độ và các đại lượng nhiệt.",
"lessons": [
{
"id": "121.1",
"title": "Cấu trúc của chất. Sự chuyển thể",
"sim": null,
"phet": [
[
"Các trạng thái của vật chất · States of Matter: Basics",
"states-of-matter-basics",
"Đun nóng, làm lạnh neon và nước; quan sát khoảng cách và tốc độ phân tử."
],
[
"Chuyển thể · States of Matter",
"states-of-matter",
"Đổi nhiệt độ, nén khí; theo dõi giản đồ pha."
]
],
"en": {
"title": "Structure of matter. Changes of state",
"sum": "Matter is made of particles in constant random motion with attractive and repulsive forces between them. Solids, liquids and gases differ in particle spacing, arrangement and motion. Crystalline solids melt at a fixed temperature; amorphous solids soften gradually.",
"vocab": [
[
"phân tử",
"molecule"
],
[
"mô hình động học phân tử",
"kinetic molecular model"
],
[
"chuyển động nhiệt",
"thermal motion"
],
[
"lực tương tác",
"intermolecular force"
],
[
"sự chuyển thể",
"change of state"
],
[
"nóng chảy",
"melting (fusion)"
],
[
"đông đặc",
"freezing (solidification)"
],
[
"hoá hơi",
"vaporisation"
],
[
"ngưng tụ",
"condensation"
],
[
"bay hơi",
"evaporation"
],
[
"sôi",
"boiling"
],
[
"thăng hoa",
"sublimation"
],
[
"chất rắn kết tinh",
"crystalline solid"
],
[
"chất vô định hình",
"amorphous solid"
]
]
},
"goal": "Mô hình động học phân tử; cấu trúc rắn, lỏng, khí; sự hoá hơi, nóng chảy.",
"html": "<div class=\"prose\">\n<h3>1. Mô hình động học phân tử</h3><p>Chất gồm các phân tử chuyển động không ngừng, giữa chúng có lực hút và đẩy. Nhiệt độ càng cao, phân tử chuyển động càng nhanh.</p>\n<h3>2. Ba thể</h3><p>Rắn: gần, trật tự, dao động quanh vị trí cố định. Lỏng: vị trí cân bằng di chuyển. Khí: rất xa nhau, chuyển động hỗn loạn.</p>\n<h3>3. Chuyển thể</h3><p>Bay hơi ở mặt thoáng, sôi ở nhiệt độ xác định. Chất kết tinh có <b>nhiệt độ nóng chảy xác định</b>.</p></div>",
"ex": [
{
"q": "Mở nắp lọ nước hoa ở góc phòng, lát sau cả phòng đều ngửi thấy. Giải thích.",
"en": [
"Why does the smell of perfume spread across a room?",
"",
""
],
"sol": "<p>Nước hoa bay hơi: các phân tử thoát ra khỏi mặt thoáng.</p><p>Phân tử chuyển động hỗn loạn không ngừng, va chạm và lan đi khắp phòng (khuếch tán).</p><p><b>Đáp số:</b> Do phân tử chuyển động không ngừng</p>",
"hint": "Phân tử nước hoa chuyển động."
},
{
"q": "Gọi tên quá trình: a) sương đọng trên lá; b) viên băng phiến trong tủ quần áo nhỏ dần; c) làm đá trong tủ lạnh.",
"en": [
"Name the change: dew; mothballs shrinking; making ice.",
"",
""
],
"sol": "<p>a) Hơi nước chuyển thành nước lỏng.</p><p>b) Băng phiến chuyển thẳng từ rắn sang hơi.</p><p>c) Nước lỏng chuyển thành rắn.</p><p><b>Đáp số:</b> a) ngưng tụ; b) thăng hoa; c) đông đặc</p>",
"hint": "Xem sơ đồ chuyển thể."
},
{
"q": "Theo đồ thị đun nước, vì sao khi nước đã sôi ta vẫn đun mà nhiệt độ không tăng?",
"en": [
"Why does the temperature stay at 100 °C while water boils?",
"",
""
],
"sol": "<p>Năng lượng nhận thêm dùng để phá vỡ liên kết giữa các phân tử, đưa chúng ra xa nhau.</p><p>Động năng trung bình của phân tử không đổi nên nhiệt độ không đổi.</p><p><b>Đáp số:</b> Năng lượng dùng cho sự hoá hơi</p>",
"hint": "Năng lượng đi đâu?"
},
{
"q": "1 g nước lỏng có thể tích 1 cm³; khi thành hơi ở 100 °C, 1 atm, có thể tích khoảng 1700 cm³. Khoảng cách trung bình giữa các phân tử tăng khoảng bao nhiêu lần?",
"en": [
"1 g of water: 1 cm³ as liquid, about 1700 cm³ as steam. By what factor does the molecular spacing grow?",
"",
""
],
"sol": "<p>Số phân tử không đổi, thể tích ứng với mỗi phân tử tăng 1700 lần.</p><p>Khoảng cách tỉ lệ với căn bậc ba của thể tích:</p><p><span class=\"fr\"><span>d<sub>2</sub></span><span>d<sub>1</sub></span></span>=∛1700≈12</p><p><b>Đáp số:</b> Khoảng 12 lần</p>",
"hint": "Thể tích mỗi phân tử ∝ d³."
},
{
"q": "Phơi quần áo thế nào để nhanh khô? Giải thích bằng mô hình động học phân tử.",
"en": [
"How can clothes dry faster? Explain with the particle model.",
"",
""
],
"sol": "<p>Phơi nơi nắng: nhiệt độ cao, nhiều phân tử đủ nhanh để thoát ra.</p><p>Phơi căng rộng: tăng diện tích mặt thoáng.</p><p>Nơi có gió: cuốn hơi nước đi, ít phân tử quay trở lại.</p><p><b>Đáp số:</b> Tăng nhiệt độ, diện tích, gió</p>",
"hint": "Nhiệt độ, mặt thoáng, gió."
},
{
"q": "Trên đồ thị, đường nào là của chất rắn kết tinh? Đoạn nằm ngang cho biết điều gì?",
"en": [
"Which curve is a crystalline solid? What does the flat part mean?",
"",
""
],
"sol": "<p>Đường liền có đoạn nằm ngang là chất rắn kết tinh.</p><p>Trong đoạn đó chất đang nóng chảy: rắn và lỏng cùng tồn tại, nhiệt độ không đổi.</p><p><b>Đáp số:</b> Đường liền; đang nóng chảy</p>",
"hint": "Tìm đoạn nằm ngang."
}
],
"quiz": [
{
"q": "Phát biểu nào đúng về mô hình động học phân tử?",
"o": [
"Phân tử đứng yên ở thể rắn",
"Các phân tử chuyển động không ngừng",
"Giữa các phân tử chỉ có lực hút",
"Phân tử chỉ chuyển động khi bị đun"
],
"a": 1,
"e": "Chuyển động nhiệt không ngừng.",
"en": [
"Which statement is correct?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chất ở thể nào dễ bị nén nhất?",
"o": [
"rắn",
"lỏng",
"vô định hình",
"khí"
],
"a": 3,
"e": "Phân tử ở rất xa nhau.",
"en": [
"Which state is easiest to compress?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đặc điểm của sự bay hơi là",
"o": [
"chỉ ở 100 °C",
"trong lòng chất lỏng",
"làm chất lỏng nóng lên",
"xảy ra ở mặt thoáng, mọi nhiệt độ"
],
"a": 3,
"e": "Mục 3.",
"en": [
"Evaporation",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong khi nước đang sôi ở áp suất không đổi, nhiệt độ của nước",
"o": [
"không đổi",
"tăng dần",
"giảm dần",
"tăng rồi giảm"
],
"a": 0,
"e": "Đồ thị nằm ngang.",
"en": [
"While boiling, the temperature",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chất rắn kết tinh khác chất vô định hình ở chỗ",
"o": [
"không nóng chảy được",
"luôn trong suốt",
"có nhiệt độ nóng chảy xác định",
"mềm dần khi nung"
],
"a": 2,
"e": "Mục 3.",
"en": [
"Only crystalline solids",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "121.2",
"title": "Nội năng. Định luật I của nhiệt động lực học",
"sim": null,
"phet": [
[
"Các dạng năng lượng · Energy Forms and Changes",
"energy-forms-and-changes",
"Đun, làm lạnh nước và gạch; theo dõi dòng năng lượng."
],
[
"Ma sát · Friction",
"friction",
"Cọ xát hai quyển sách, quan sát phân tử dao động mạnh lên."
]
],
"en": {
"title": "Internal energy. First law of thermodynamics",
"sum": "The internal energy of a body is the total kinetic and potential energy of its molecules; it depends on temperature and volume. It changes by doing work or by heat transfer. First law: ΔU = A + Q, where A is work done on the system and Q is heat supplied to it.",
"vocab": [
[
"nội năng",
"internal energy"
],
[
"động năng phân tử",
"molecular kinetic energy"
],
[
"thế năng tương tác",
"potential energy"
],
[
"nhiệt lượng",
"heat (thermal energy transferred)"
],
[
"công",
"work"
],
[
"truyền nhiệt",
"heat transfer"
],
[
"thực hiện công",
"doing work"
],
[
"độ biến thiên",
"change"
],
[
"định luật I nhiệt động lực học",
"first law of thermodynamics"
],
[
"quy ước dấu",
"sign convention"
],
[
"động cơ nhiệt",
"heat engine"
],
[
"nguồn nóng",
"hot reservoir"
],
[
"nguồn lạnh",
"cold reservoir"
],
[
"tác nhân",
"working substance"
]
]
},
"goal": "Nội năng; thực hiện công, truyền nhiệt; ΔU = A + Q; động cơ nhiệt.",
"html": "<div class=\"prose\">\n<h3>1. Nội năng</h3><p>Tổng động năng và thế năng tương tác của các phân tử; phụ thuộc nhiệt độ và thể tích.</p>\n<h3>2. Hai cách thay đổi</h3><p>Thực hiện công và truyền nhiệt.</p>\n<h3>3. Định luật I</h3><p><b>ΔU = A + Q</b>. Q &gt; 0: nhận nhiệt; A &gt; 0: nhận công.</p></div>",
"ex": [
{
"q": "Khí trong xi lanh nhận nhiệt lượng 100 J, nở ra đẩy pit-tông, thực hiện công 70 J. Tính độ biến thiên nội năng.",
"en": [
"A gas receives 100 J of heat and does 70 J of work. Find ΔU.",
"",
""
],
"sol": "<p>Khí nhận nhiệt: Q = +100 J; khí sinh công: A = −70 J.</p><p>ΔU=A+Q=−70+100=30 J</p><p><b>Đáp số:</b> ΔU = 30 J (nội năng tăng)</p>",
"hint": "Khí sinh công thì A âm."
},
{
"q": "Người ta cung cấp nhiệt lượng 100 kJ cho một khối khí và nén nó bằng công 10 kJ. Tính ΔU.",
"en": [
"100 kJ of heat is supplied and 10 kJ of work is done on a gas. Find ΔU.",
"",
""
],
"sol": "<p>Q=+100 kJ,  A=+10 kJ</p><p>ΔU=10+100=110 kJ</p><p><b>Đáp số:</b> ΔU = 110 kJ</p>",
"hint": "Cả hai đều là nhận."
},
{
"q": "Cung cấp 25 J nhiệt cho khí; pit-tông đi lên 10 cm, lực ma sát giữa pit-tông và xi lanh là 20 N (bỏ qua khối lượng pit-tông và áp suất ngoài). Tính ΔU của khí.",
"en": [
"25 J of heat is added; the piston rises 10 cm against a 20 N friction force. Find ΔU.",
"",
""
],
"sol": "<p>A=−F s=−20×0,1=−2 J</p><p>ΔU=−2+25=23 J</p><p><b>Đáp số:</b> ΔU = 23 J</p>",
"hint": "Công của khí thắng ma sát: A = −F.s."
},
{
"q": "Vật 1 kg trượt 21 m trên dốc nghiêng 30°, từ nghỉ đạt 4,1 m/s (g = 9,8 m/s²). Tính phần cơ năng chuyển thành nội năng.",
"en": [
"A 1 kg body slides 21 m down a 30° slope and reaches 4.1 m/s. How much energy becomes internal energy?",
"",
""
],
"sol": "<p>W<sub>t</sub>=m g s sin30=1×9,8×21×0,5=102,9 J</p><p>W<sub>đ</sub>=<span class=\"fr\"><span>1×4,1<sup>2</sup></span><span>2</span></span>≈8,4 J</p><p>ΔU=102,9−8,4≈94,5 J</p><p><b>Đáp số:</b> Khoảng 94,5 J</p>",
"hint": "Lấy thế năng trừ động năng."
},
{
"q": "Một khối khí bị nén, nhận công 150 kJ, đồng thời toả ra ngoài nhiệt lượng 95 kJ. Tính ΔU.",
"en": [
"A gas is compressed (150 kJ of work) and loses 95 kJ of heat. Find ΔU.",
"",
""
],
"sol": "<p>A=+150 kJ,  Q=−95 kJ</p><p>ΔU=150−95=55 kJ</p><p><b>Đáp số:</b> ΔU = 55 kJ</p>",
"hint": "Toả nhiệt thì Q âm."
},
{
"q": "Mỗi chu trình, động cơ nhiệt nhận 2000 J từ nguồn nóng và nhả 1400 J cho nguồn lạnh. Tính công sinh ra và hiệu suất.",
"en": [
"An engine takes in 2000 J and rejects 1400 J per cycle. Find the work and efficiency.",
"",
""
],
"sol": "<p>Sau một chu trình tác nhân về trạng thái cũ: ΔU = 0.</p><p>A=2000−1400=600 J</p><p>H=<span class=\"fr\"><span>600</span><span>2000</span></span>=30%</p><p><b>Đáp số:</b> A = 600 J;  H = 30%</p>",
"hint": "Một chu trình: ΔU = 0."
}
],
"quiz": [
{
"q": "Nội năng của một vật là",
"o": [
"tổng động năng và thế năng của các phân tử",
"động năng chuyển động của cả vật",
"nhiệt lượng vật nhận được",
"thế năng trọng trường của vật"
],
"a": 0,
"e": "Định nghĩa.",
"en": [
"Internal energy is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hệ thức của định luật I là",
"o": [
"ΔU = A − Q",
"Q = ΔU + A",
"ΔU = Q − A",
"ΔU = A + Q"
],
"a": 3,
"e": "Quy ước KNTT.",
"en": [
"The first law is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi khí nhận nhiệt và sinh công thì",
"o": [
"Q < 0, A > 0",
"Q > 0, A < 0",
"Q > 0, A > 0",
"Q < 0, A < 0"
],
"a": 1,
"e": "Nhận: dương; sinh công: âm.",
"en": [
"Gas receives heat and does work:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khí nhận công 200 J và toả nhiệt 50 J. ΔU bằng",
"o": [
"−250 J",
"250 J",
"−150 J",
"150 J"
],
"a": 3,
"e": "200 − 50.",
"en": [
"200 J work on gas, 50 J heat out:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong động cơ nhiệt, công sinh ra bằng",
"o": [
"Q₁ + Q₂",
"Q₂ − Q₁",
"Q₁ − Q₂",
"Q₁"
],
"a": 2,
"e": "Bảo toàn năng lượng.",
"en": [
"Work output of an engine",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "121.3",
"title": "Nhiệt độ. Thang nhiệt độ – nhiệt kế",
"sim": null,
"phet": [
[
"Các dạng năng lượng · Energy Forms and Changes",
"energy-forms-and-changes",
"Kéo nhiệt kế vào nước, sắt, gạch; xem nhiệt truyền đến khi cân bằng."
],
[
"Chuyển thể · States of Matter",
"states-of-matter",
"Chọn thang K hoặc °C trên nhiệt kế; làm lạnh đến gần 0 K."
]
],
"en": {
"title": "Temperature scales and thermometers",
"sum": "Heat flows from the hotter body to the colder one until both reach thermal equilibrium at the same temperature. Kelvin and Celsius have equal-sized degrees: T(K) = t(°C) + 273. Absolute zero is 0 K. Thermometers use a property that changes with temperature.",
"vocab": [
[
"nhiệt độ",
"temperature"
],
[
"cân bằng nhiệt",
"thermal equilibrium"
],
[
"thang nhiệt độ",
"temperature scale"
],
[
"thang Celsius",
"Celsius scale"
],
[
"thang nhiệt động (Kelvin)",
"thermodynamic (Kelvin) scale"
],
[
"độ không tuyệt đối",
"absolute zero"
],
[
"điểm ba của nước",
"triple point of water"
],
[
"điểm đóng băng",
"ice point"
],
[
"điểm sôi",
"steam point"
],
[
"nhiệt kế",
"thermometer"
],
[
"nhiệt kế điện trở",
"resistance thermometer"
],
[
"cặp nhiệt điện",
"thermocouple"
],
[
"nhiệt kế hồng ngoại",
"infrared thermometer"
],
[
"điểm mốc",
"fixed point"
]
]
},
"goal": "Cân bằng nhiệt; thang Celsius, Kelvin, Fahrenheit; nhiệt kế.",
"html": "<div class=\"prose\">\n<h3>1. Cân bằng nhiệt</h3><p>Nhiệt truyền từ nóng sang lạnh đến khi nhiệt độ bằng nhau.</p>\n<h3>2. Thang đo</h3><p><b>T(K) = t(°C) + 273</b>; <b>t(°F) = 32 + 1,8t(°C)</b>.</p>\n<h3>3. Nhiệt kế</h3><p>Chất lỏng, điện trở, cặp nhiệt điện, hồng ngoại.</p></div>",
"ex": [
{
"q": "Đổi 27 °C sang kelvin và 77 K sang độ Celsius.",
"en": [
"Convert 27 °C to K and 77 K to °C.",
"",
""
],
"sol": "<p>T=27+273=300 K</p><p>t=77−273=−196 °C</p><p><b>Đáp số:</b> 300 K;  −196 °C</p>",
"hint": "Cộng hoặc trừ 273."
},
{
"q": "Một người có nhiệt độ cơ thể 102,2 °F. Đổi sang °C và cho biết người đó có sốt không.",
"en": [
"A patient reads 102.2 °F. Convert to °C.",
"",
""
],
"sol": "<p>t=<span class=\"fr\"><span>102,2−32</span><span>1,8</span></span>=39 °C</p><p>Cao hơn 37 °C nên người đó đang sốt.</p><p><b>Đáp số:</b> 39 °C, bị sốt</p>",
"hint": "Trừ 32 rồi chia 1,8."
},
{
"q": "Nước được đun từ 25 °C đến 75 °C. Độ tăng nhiệt độ theo thang Kelvin và Fahrenheit là bao nhiêu?",
"en": [
"Water warms from 25 °C to 75 °C. Find the rise in K and °F.",
"",
""
],
"sol": "<p>ΔT=Δt=50 K</p><p>Δt<sub>F</sub>=1,8×50=90 °F</p><p><b>Đáp số:</b> 50 K;  90 °F</p>",
"hint": "Độ chênh: không cộng 273, 32."
},
{
"q": "Thang Z lấy nước đá tan là −5 °Z, nước sôi là 105 °Z. Nhiệt kế Z chỉ 61 °Z thì nhiệt độ theo thang Celsius là bao nhiêu?",
"en": [
"On scale Z ice melts at −5 °Z and water boils at 105 °Z. What is 61 °Z in °C?",
"",
""
],
"sol": "<p>100 độ C ứng với 110 độ Z.</p><p>t<sub>Z</sub>=−5+1,1 t</p><p>t=<span class=\"fr\"><span>61+5</span><span>1,1</span></span>=60 °C</p><p><b>Đáp số:</b> 60 °C</p>",
"hint": "Lập hàm bậc nhất giữa hai thang."
},
{
"q": "Nhiệt kế điện trở có R = 100 Ω ở 0 °C và 139 Ω ở 100 °C (coi R biến thiên tuyến tính). Khi R = 115,6 Ω thì nhiệt độ bao nhiêu?",
"en": [
"A resistance thermometer reads 100 Ω at 0 °C, 139 Ω at 100 °C. Find t when R = 115.6 Ω.",
"",
""
],
"sol": "<p>Mỗi độ C làm R tăng 0,39 Ω.</p><p>t=<span class=\"fr\"><span>115,6−100</span><span>0,39</span></span>=40 °C</p><p><b>Đáp số:</b> 40 °C</p>",
"hint": "Điện trở tăng đều mỗi độ."
},
{
"q": "Cột thuỷ ngân cao 2 cm ở 0 °C và 22 cm ở 100 °C. Khi cột cao 9,4 cm thì nhiệt độ là bao nhiêu kelvin?",
"en": [
"A mercury column is 2 cm at 0 °C and 22 cm at 100 °C. At 9.4 cm, what is T in kelvin?",
"",
""
],
"sol": "<p>t=<span class=\"fr\"><span>9,4−2</span><span>0,2</span></span>=37 °C</p><p>T=37+273=310 K</p><p><b>Đáp số:</b> 310 K</p>",
"hint": "Tính t rồi đổi sang K."
}
],
"quiz": [
{
"q": "Khi hai vật tiếp xúc, nhiệt tự truyền từ vật",
"o": [
"có nội năng lớn hơn",
"có nhiệt độ cao hơn",
"có khối lượng lớn hơn",
"có thể tích lớn hơn"
],
"a": 1,
"e": "Chiều truyền nhiệt do nhiệt độ quyết định.",
"en": [
"Heat flows from the body with",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Độ không tuyệt đối xấp xỉ",
"o": [
"−273 °C",
"0 °C",
"−100 °C",
"273 °C"
],
"a": 0,
"e": "−273,15 °C.",
"en": [
"Absolute zero is about",
[
"",
"",
"",
""
],
""
]
},
{
"q": "100 °C bằng",
"o": [
"100 K",
"373 K",
"173 K",
"212 K"
],
"a": 1,
"e": "100 + 273.",
"en": [
"100 °C equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "50 °C ứng với bao nhiêu °F?",
"o": [
"82 °F",
"90 °F",
"132 °F",
"122 °F"
],
"a": 3,
"e": "32 + 90.",
"en": [
"50 °C in °F?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nhiệt độ nào sau đây không thể có?",
"o": [
"−200 °C",
"1 K",
"5000 K",
"−300 °C"
],
"a": 3,
"e": "Thấp hơn 0 K.",
"en": [
"Which temperature is impossible?",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "121.4",
"title": "Nhiệt dung riêng",
"sim": null,
"phet": [
[
"Các dạng năng lượng · Energy Forms and Changes",
"energy-forms-and-changes",
"Đun cùng lúc nước và sắt; so độ tăng nhiệt độ."
],
[
"Chuyển thể · States of Matter",
"states-of-matter",
"Đun nước ở mức phân tử; quan sát tốc độ tăng."
]
],
"en": {
"title": "Specific heat capacity",
"sum": "The specific heat capacity c is the energy needed to raise the temperature of 1 kg of a substance by 1 K: Q = mcΔT. Water has a very large c. It can be measured with an electric heater from the gradient of the temperature–time graph.",
"vocab": [
[
"nhiệt dung riêng",
"specific heat capacity"
],
[
"nhiệt lượng",
"heat energy"
],
[
"độ tăng nhiệt độ",
"temperature rise"
],
[
"khối lượng",
"mass"
],
[
"công suất",
"power"
],
[
"hiệu suất",
"efficiency"
],
[
"nhiệt lượng kế",
"calorimeter"
],
[
"oát kế",
"wattmeter"
],
[
"dây điện trở (dây đun)",
"heating element"
],
[
"cách nhiệt",
"insulation"
],
[
"đồ thị",
"graph"
],
[
"hệ số góc",
"gradient (slope)"
],
[
"sai số",
"uncertainty"
],
[
"hao phí nhiệt",
"heat loss"
]
]
},
"goal": "Q = mcΔT; đo nhiệt dung riêng của nước; ứng dụng.",
"html": "<div class=\"prose\">\n<h3>1. Định nghĩa</h3><p><b>Q = mcΔT</b>; c là nhiệt lượng để 1 kg chất tăng 1 K.</p>\n<h3>2. Đo c của nước</h3><p>𝒫τ = mcΔt; dùng đồ thị t – τ.</p>\n<h3>3. Trao đổi nhiệt</h3><p>Q toả = Q thu.</p></div>",
"ex": [
{
"q": "Cần bao nhiêu nhiệt lượng để đun 20 L nước từ 20 °C lên 70 °C? (c = 4200 J/(kg·K), 1 L nước nặng 1 kg)",
"en": [
"How much energy heats 20 L of water from 20 °C to 70 °C?",
"",
""
],
"sol": "<p>Q=m c Δt=20×4200×50</p><p>Q=4,2·10<sup>6</sup> J</p><p><b>Đáp số:</b> Q = 4,2 MJ</p>",
"hint": "Q = mcΔt, m tính bằng kg."
},
{
"q": "Dùng bếp điện 2,5 kW, hiệu suất 80% để đun lượng nước trên. Tính thời gian đun.",
"en": [
"A 2.5 kW heater with 80% efficiency does this job. How long does it take?",
"",
""
],
"sol": "<p>P<sub>ích</sub>=0,8×2500=2000 W</p><p>τ=<span class=\"fr\"><span>Q</span><span>P<sub>ích</sub></span></span>=<span class=\"fr\"><span>4200000</span><span>2000</span></span>=2100 s</p><p><b>Đáp số:</b> 2100 s = 35 phút</p>",
"hint": "Công suất có ích = H × P."
},
{
"q": "Vì sao \"hai sôi, ba lạnh\" cho nước ấm? Pha 2 ca nước sôi 100 °C với 3 ca nước 20 °C, tính nhiệt độ cân bằng (bỏ qua hao phí).",
"en": [
"Mix 2 cups of boiling water with 3 cups at 20 °C. Find the final temperature.",
"",
""
],
"sol": "<p>Nhiệt lượng nước sôi toả ra bằng nhiệt lượng nước lạnh thu vào:</p><p>2 (100−t)=3 (t−20)</p><p>t=52 °C</p><p><b>Đáp số:</b> t = 52 °C</p>",
"hint": "Toả bằng thu."
},
{
"q": "So sánh nhiệt lượng cần để tăng cùng một độ cho hai thể tích bằng nhau của nước (ρ = 1000 kg/m³, c = 4200) và rượu (ρ = 800 kg/m³, c = 2500).",
"en": [
"Equal volumes of water and alcohol, same temperature rise. Compare the energy.",
"",
""
],
"sol": "<p><span class=\"fr\"><span>Q<sub>1</sub></span><span>Q<sub>2</sub></span></span>=<span class=\"fr\"><span>1000×4200</span><span>800×2500</span></span></p><p><span class=\"fr\"><span>Q<sub>1</sub></span><span>Q<sub>2</sub></span></span>=2,1</p><p><b>Đáp số:</b> Nước cần gấp 2,1 lần</p>",
"hint": "m = ρV."
},
{
"q": "Thả miếng nhôm 0,2 kg ở 100 °C vào 0,5 kg nước ở 20 °C (c<sub>nhôm</sub> = 880, c<sub>nước</sub> = 4200 J/(kg·K)). Tính nhiệt độ cân bằng.",
"en": [
"A 0.2 kg aluminium piece at 100 °C goes into 0.5 kg of water at 20 °C. Find the final temperature.",
"",
""
],
"sol": "<p>0,2×880 (100−t)=0,5×4200 (t−20)</p><p>176 (100−t)=2100 (t−20)</p><p>t≈26,2 °C</p><p><b>Đáp số:</b> t ≈ 26,2 °C</p>",
"hint": "Đặt ẩn t, viết toả = thu."
},
{
"q": "Trong thí nghiệm, dây đun công suất 15 W làm 0,2 kg một chất lỏng tăng 9 °C trong 300 s. Tính c, bỏ qua hao phí.",
"en": [
"A 15 W heater raises 0.2 kg of liquid by 9 °C in 300 s. Find c.",
"",
""
],
"sol": "<p>Q=15×300=4500 J</p><p>c=<span class=\"fr\"><span>Q</span><span>m Δt</span></span>=<span class=\"fr\"><span>4500</span><span>0,2×9</span></span>=2500</p><p><b>Đáp số:</b> c = 2500 J/(kg·K)</p>",
"hint": "Q = 𝒫τ."
}
],
"quiz": [
{
"q": "Nhiệt dung riêng của một chất cho biết nhiệt lượng cần để",
"o": [
"làm 1 kg chất đó nóng chảy",
"làm 1 kg chất đó tăng 1 K",
"làm 1 kg chất đó hoá hơi",
"làm vật bất kì tăng 1 K"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"c is the energy needed to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công thức đúng là",
"o": [
"Q=m c ΔT",
"Q=m <span class=\"fr\"><span>c</span><span>ΔT</span></span>",
"Q=c <span class=\"fr\"><span>ΔT</span><span>m</span></span>",
"Q=m <span class=\"fr\"><span>ΔT</span><span>c</span></span>"
],
"a": 0,
"e": "Mục 1.",
"en": [
"Correct formula",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đun 2 kg nước từ 20 °C lên 30 °C cần",
"o": [
"8,4 kJ",
"84 kJ",
"840 kJ",
"252 kJ"
],
"a": 1,
"e": "2×4200×10.",
"en": [
"2 kg water, 20→30 °C:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Cùng khối lượng, cùng nhận một nhiệt lượng, chất tăng nhiệt độ nhiều nhất là",
"o": [
"nước (4200)",
"nhôm (880)",
"chì (130)",
"đồng (380)"
],
"a": 2,
"e": "c nhỏ nhất.",
"en": [
"Same m and Q: which warms most?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nếu không cách nhiệt tốt thì giá trị c đo được sẽ",
"o": [
"nhỏ hơn thực tế",
"lớn hơn thực tế",
"không đổi",
"bằng 0"
],
"a": 1,
"e": "Một phần 𝒫τ bị mất.",
"en": [
"Poor insulation makes the measured c",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "121.5",
"title": "Nhiệt nóng chảy riêng",
"sim": null,
"phet": [
[
"Chuyển thể · States of Matter",
"states-of-matter",
"Làm nóng khối rắn đến khi tan chảy; quan sát liên kết bị phá."
],
[
"Các dạng năng lượng · Energy Forms and Changes",
"energy-forms-and-changes",
"Theo dõi dòng năng lượng khi đun và làm lạnh."
]
],
"en": {
"title": "Specific latent heat of fusion",
"sum": "The specific latent heat of fusion λ is the energy needed to melt 1 kg of a solid at its melting point: Q = λm. The temperature stays constant during melting while the internal energy rises. Freezing releases the same energy.",
"vocab": [
[
"nóng chảy",
"melting"
],
[
"đông đặc",
"freezing"
],
[
"nhiệt độ nóng chảy",
"melting point"
],
[
"nhiệt nóng chảy",
"heat of fusion"
],
[
"nhiệt nóng chảy riêng",
"specific latent heat of fusion"
],
[
"nhiệt ẩn",
"latent heat"
],
[
"liên kết phân tử",
"molecular bonds"
],
[
"mạng tinh thể",
"crystal lattice"
],
[
"nước đá",
"ice"
],
[
"lò nấu kim loại",
"melting furnace"
],
[
"đúc kim loại",
"casting"
],
[
"nhiệt lượng kế",
"calorimeter"
],
[
"hao phí",
"loss"
],
[
"đồ thị",
"graph"
]
]
},
"goal": "Q = λm; đo nhiệt nóng chảy riêng của nước đá.",
"html": "<div class=\"prose\">\n<h3>1. Định nghĩa</h3><p><b>Q = λm</b>, λ đo bằng J/kg.</p>\n<h3>2. Đo λ của nước đá</h3><p>λ = 𝒫τ<sub>M</sub>/m, τ<sub>M</sub> là lúc đá tan hết. Số liệu Bảng 5.2 ứng với m = 0,025 kg.</p>\n<h3>3. Nhiều giai đoạn</h3><p>Làm nóng (mcΔt), nóng chảy (λm), rồi cộng lại.</p></div>",
"ex": [
{
"q": "Tính nhiệt lượng để 0,5 kg nước đá ở 0 °C tan hoàn toàn (λ = 3,34·10⁵ J/kg).",
"en": [
"Find the energy to melt 0.5 kg of ice at 0 °C.",
"",
""
],
"sol": "<p>Q=λ m=3,34·10<sup>5</sup>×0,5</p><p>Q=1,67·10<sup>5</sup> J</p><p><b>Đáp số:</b> Q = 167 kJ</p>",
"hint": "Q = λm."
},
{
"q": "Tính nhiệt lượng để làm nóng chảy hoàn toàn 2 kg đồng ban đầu ở 30 °C (c = 380, t<sub>nc</sub> = 1084 °C, λ = 1,80·10⁵ J/kg).",
"en": [
"Melt 2 kg of copper starting at 30 °C.",
"",
""
],
"sol": "<p>Q<sub>1</sub>=m c Δt=2×380×1054=801040 J</p><p>Q<sub>2</sub>=λ m=1,80·10<sup>5</sup>×2=360000 J</p><p>Q=Q<sub>1</sub>+Q<sub>2</sub>≈1,16·10<sup>6</sup> J</p><p><b>Đáp số:</b> Q ≈ 1,16 MJ</p>",
"hint": "Làm nóng trước rồi mới nóng chảy."
},
{
"q": "Lò điện 20 000 W, hiệu suất 50% nấu khối đồng ở ví dụ 2. Sau bao lâu thì đồng chảy hết?",
"en": [
"A 20 kW furnace with 50% efficiency melts it. How long?",
"",
""
],
"sol": "<p>P<sub>ích</sub>=10000 W</p><p>τ=<span class=\"fr\"><span>Q</span><span>P<sub>ích</sub></span></span>=<span class=\"fr\"><span>1161040</span><span>10000</span></span>≈116 s</p><p><b>Đáp số:</b> Khoảng 116 s</p>",
"hint": "Lấy công suất có ích."
},
{
"q": "1 kg nước đá ở −10 °C chuyển thành nước ở 20 °C cần bao nhiêu nhiệt lượng? (c<sub>đá</sub> = 2100, c<sub>nước</sub> = 4200)",
"en": [
"Turn 1 kg of ice at −10 °C into water at 20 °C.",
"",
""
],
"sol": "<p>Q<sub>1</sub>=1×2100×10=21000 J</p><p>Q<sub>2</sub>=3,34·10<sup>5</sup> J;  Q<sub>3</sub>=4200×20=84000 J</p><p>Q=Q<sub>1</sub>+Q<sub>2</sub>+Q<sub>3</sub>=439000 J</p><p><b>Đáp số:</b> Q = 439 kJ</p>",
"hint": "Ba giai đoạn."
},
{
"q": "Thả 100 g nước đá ở 0 °C vào 400 g nước ở 30 °C. Đá có tan hết không? Tính nhiệt độ cuối (bỏ qua hao phí).",
"en": [
"100 g of ice at 0 °C is put into 400 g of water at 30 °C. Does it all melt? Find the final temperature.",
"",
""
],
"sol": "<p>Nước hạ xuống 0 °C toả: 0,4×4200×30 = 50 400 J.</p><p>Đá tan hết cần: 0,1×3,34·10⁵ = 33 400 J, vậy đá tan hết.</p><p>t=<span class=\"fr\"><span>50400−33400</span><span>0,5×4200</span></span>≈8,1 °C</p><p><b>Đáp số:</b> Đá tan hết; t ≈ 8,1 °C</p>",
"hint": "So nhiệt nước toả với nhiệt cần để tan."
},
{
"q": "Nhà máy thép luyện 35 tấn sắt đang ở nhiệt độ nóng chảy (λ = 2,77·10⁵ J/kg). Đốt khí có năng suất toả nhiệt 44·10⁶ J/kg, coi không hao phí. Cần bao nhiêu kilôgam khí?",
"en": [
"A steel plant melts 35 t of iron at its melting point, burning gas of 44 MJ/kg. What mass of gas is needed?",
"",
""
],
"sol": "<p>Q=λ m=2,77·10<sup>5</sup>×35000≈9,7·10<sup>9</sup> J</p><p>m<sub>k</sub>=<span class=\"fr\"><span>Q</span><span>44·10<sup>6</sup></span></span>≈220 kg</p><p><b>Đáp số:</b> Khoảng 220 kg</p>",
"hint": "Q = λm rồi chia năng suất toả nhiệt."
}
],
"quiz": [
{
"q": "Nhiệt nóng chảy riêng là nhiệt lượng cần để",
"o": [
"1 kg chất tăng 1 K",
"1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy",
"1 kg chất hoá hơi",
"một vật bất kì nóng chảy"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"λ is the energy to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nhiệt lượng làm nóng chảy m kg chất là",
"o": [
"Q=λ m",
"Q=<span class=\"fr\"><span>λ</span><span>m</span></span>",
"Q=m/λ",
"Q=λ m ΔT"
],
"a": 0,
"e": "Mục 1.",
"en": [
"Melting heat",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong khi nước đá đang tan",
"o": [
"nhiệt độ tăng",
"nội năng không đổi",
"không nhận nhiệt",
"nội năng tăng, nhiệt độ không đổi"
],
"a": 3,
"e": "Phá liên kết.",
"en": [
"While ice melts",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Làm tan 2 kg nước đá ở 0 °C cần",
"o": [
"334 kJ",
"668 kJ",
"167 kJ",
"8,4 kJ"
],
"a": 1,
"e": "2×334.",
"en": [
"Melt 2 kg of ice",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đồ thị t – τ của nước đá đun nóng: đoạn nằm ngang ứng với",
"o": [
"nước đang sôi",
"đá đang tan",
"đá đang nóng lên",
"dây đun tắt"
],
"a": 1,
"e": "0 °C không đổi.",
"en": [
"The flat part means",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "121.6",
"title": "Nhiệt hoá hơi riêng",
"sim": null,
"phet": [
[
"Chuyển thể · States of Matter",
"states-of-matter",
"Đun chất lỏng; quan sát phân tử thoát khỏi khối lỏng."
],
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Thêm nhiệt, xem phân tử hơi chuyển động nhanh và áp suất tăng."
]
],
"en": {
"title": "Specific latent heat of vaporisation",
"sum": "The specific latent heat of vaporisation L is the energy needed to turn 1 kg of liquid into vapour at constant temperature: Q = Lm. For water at 100 °C, L = 2.26 MJ/kg, much larger than the latent heat of fusion. Condensation releases the same energy.",
"vocab": [
[
"hoá hơi",
"vaporisation"
],
[
"bay hơi",
"evaporation"
],
[
"sôi",
"boiling"
],
[
"ngưng tụ",
"condensation"
],
[
"nhiệt hoá hơi riêng",
"specific latent heat of vaporisation"
],
[
"nhiệt độ sôi",
"boiling point"
],
[
"hơi nước",
"steam / water vapour"
],
[
"áp suất",
"pressure"
],
[
"mặt thoáng",
"free surface"
],
[
"cân điện tử",
"electronic balance"
],
[
"tốc độ bay hơi",
"rate of evaporation"
],
[
"làm mát",
"cooling"
],
[
"nồi hơi",
"boiler"
],
[
"hao phí nhiệt",
"heat loss"
]
]
},
"goal": "Q = Lm; đo nhiệt hoá hơi riêng của nước; bay hơi làm lạnh.",
"html": "<div class=\"prose\">\n<h3>1. Định nghĩa</h3><p><b>Q = Lm</b>. Nước 100 °C: L = 2,26·10<sup>6</sup> J/kg.</p>\n<h3>2. Đo L</h3><p>L = 𝒫Δτ/Δm khi nước đang sôi.</p>\n<h3>3. Ứng dụng</h3><p>Bay hơi làm mát; hơi nước gây bỏng nặng.</p></div>",
"ex": [
{
"q": "Tính nhiệt lượng để 10 kg nước ở 25 °C hoá hơi hoàn toàn ở 100 °C (c = 4200, L = 2,26·10⁶).",
"en": [
"Turn 10 kg of water at 25 °C completely into steam.",
"",
""
],
"sol": "<p>Q<sub>1</sub>=10×4200×75=3,15·10<sup>6</sup> J</p><p>Q<sub>2</sub>=L m=2,26·10<sup>7</sup> J</p><p>Q=Q<sub>1</sub>+Q<sub>2</sub>≈2,58·10<sup>7</sup> J</p><p><b>Đáp số:</b> Q ≈ 25,8 MJ</p>",
"hint": "Làm nóng đến 100 °C rồi mới hoá hơi."
},
{
"q": "Vận động viên marathon chuyển hoá 11 000 kJ, 20% thành công cơ học, còn lại thải ra nhờ bay hơi mồ hôi (L = 2,45·10⁶ J/kg). Mất bao nhiêu lít nước?",
"en": [
"A runner uses 11 000 kJ, 20% as mechanical work; the rest is removed by sweating. How much water is lost?",
"",
""
],
"sol": "<p>Q=0,8×11000=8800 kJ</p><p>m=<span class=\"fr\"><span>Q</span><span>L</span></span>=<span class=\"fr\"><span>8,8·10<sup>6</sup></span><span>2,45·10<sup>6</sup></span></span>≈3,6 kg</p><p><b>Đáp số:</b> Khoảng 3,6 lít</p>",
"hint": "80% năng lượng thải qua mồ hôi."
},
{
"q": "Ấm điện 1000 W đun 300 g nước từ 20 °C. Sau bao lâu nước sôi (bỏ qua hao phí)?",
"en": [
"A 1000 W kettle heats 300 g of water from 20 °C. When does it boil?",
"",
""
],
"sol": "<p>Q=0,3×4200×80=100800 J</p><p>τ=<span class=\"fr\"><span>Q</span><span>P</span></span>≈101 s</p><p><b>Đáp số:</b> Khoảng 101 s</p>",
"hint": "Q = mcΔt."
},
{
"q": "Ấm ở ví dụ 3 đun tiếp thêm 2 phút sau khi sôi. Khối lượng nước còn lại là bao nhiêu?",
"en": [
"It keeps boiling for 2 more minutes. How much water is left?",
"",
""
],
"sol": "<p>Q=1000×120=120000 J</p><p>m=<span class=\"fr\"><span>Q</span><span>L</span></span>=<span class=\"fr\"><span>120000</span><span>2,26·10<sup>6</sup></span></span>≈0,053 kg</p><p>m<sub>còn</sub>=300−53=247 g</p><p><b>Đáp số:</b> Còn khoảng 247 g</p>",
"hint": "Năng lượng thêm chia cho L."
},
{
"q": "Ấm nhôm 600 g chứa 1,5 L nước ở 20 °C. Sau 35 phút đun, 20% nước đã hoá hơi. Hiệu suất 75%, c<sub>nhôm</sub> = 880. Tính công suất của bếp.",
"en": [
"An aluminium kettle (600 g) holds 1.5 L of water at 20 °C. After 35 minutes 20% has boiled away. Efficiency 75%. Find the power.",
"",
""
],
"sol": "<p>Q<sub>1</sub>=(0,6×880+1,5×4200)×80=546240 J</p><p>Q<sub>2</sub>=0,3×2,26·10<sup>6</sup>=678000 J</p><p>P=<span class=\"fr\"><span>Q<sub>1</sub>+Q<sub>2</sub></span><span>0,75×2100</span></span>≈777 W</p><p><b>Đáp số:</b> Khoảng 777 W</p>",
"hint": "Tính cả ấm nhôm và phần nước hoá hơi."
},
{
"q": "10 g hơi nước ở 100 °C ngưng tụ rồi nguội xuống 37 °C trên da toả bao nhiêu nhiệt? So với 10 g nước sôi nguội đến 37 °C.",
"en": [
"Compare 10 g of steam and 10 g of boiling water cooling to 37 °C on skin.",
"",
""
],
"sol": "<p>Q<sub>nước</sub>=0,01×4200×63=2646 J</p><p>Q<sub>hơi</sub>=0,01×2,26·10<sup>6</sup>+2646=25246 J</p><p>Hơi toả nhiệt gấp khoảng 9,5 lần.</p><p><b>Đáp số:</b> Hơi nước gây bỏng nặng hơn</p>",
"hint": "Cộng nhiệt ngưng tụ."
}
],
"quiz": [
{
"q": "Nhiệt hoá hơi riêng L là nhiệt lượng cần để",
"o": [
"1 kg chất lỏng tăng 1 K",
"1 kg chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi",
"1 kg chất rắn nóng chảy",
"1 kg hơi nóng lên 1 K"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"L is the energy to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công thức tính nhiệt hoá hơi là",
"o": [
"Q=L m",
"Q=<span class=\"fr\"><span>L</span><span>m</span></span>",
"Q=L m Δt",
"Q=m/L"
],
"a": 0,
"e": "Mục 1.",
"en": [
"Formula",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nhiệt hoá hơi riêng của nước ở 100 °C xấp xỉ",
"o": [
"3,34·10⁵ J/kg",
"4200 J/kg",
"2,26·10³ J/kg",
"2,26·10⁶ J/kg"
],
"a": 3,
"e": "Bảng.",
"en": [
"L of water at 100 °C",
[
"",
"",
"",
""
],
""
]
},
{
"q": "So với λ, L của nước",
"o": [
"nhỏ hơn",
"bằng nhau",
"không so được",
"lớn hơn nhiều"
],
"a": 3,
"e": "2260 so 334 kJ/kg.",
"en": [
"Compared with λ, L of water is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ra khỏi hồ bơi thấy lạnh chủ yếu vì",
"o": [
"nước dẫn điện",
"nước đóng băng",
"nước trên da bay hơi thu nhiệt",
"da tiết dầu"
],
"a": 2,
"e": "Bay hơi làm lạnh.",
"en": [
"Feeling cold after swimming is mainly due to",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "121.7",
"title": "Bài tập về vật lí nhiệt",
"sim": null,
"phet": [
[
"Các dạng năng lượng · Energy Forms and Changes",
"energy-forms-and-changes",
"Thiết kế chuỗi chuyển hoá năng lượng từ Mặt Trời đến bóng đèn."
],
[
"Chuyển thể · States of Matter",
"states-of-matter",
"Đi từ rắn đến khí và quan sát các giai đoạn."
]
],
"en": {
"title": "Thermal physics problems",
"sum": "Split the process into stages: temperature changes use Q = mcΔT and changes of state use λm or Lm. In an insulated system the heat lost equals the heat gained. The first law ΔU = A + Q accounts for work and heat.",
"vocab": [
[
"trao đổi nhiệt",
"heat exchange"
],
[
"cân bằng nhiệt",
"thermal equilibrium"
],
[
"hệ cô lập",
"isolated system"
],
[
"nhiệt lượng toả ra",
"heat released"
],
[
"nhiệt lượng thu vào",
"heat absorbed"
],
[
"đường đun nóng",
"heating curve"
],
[
"giai đoạn",
"stage"
],
[
"hiệu suất",
"efficiency"
],
[
"công suất",
"power"
],
[
"điện năng",
"electrical energy"
],
[
"tiền điện",
"electricity cost"
],
[
"pit-tông",
"piston"
],
[
"xi lanh",
"cylinder"
],
[
"ước lượng",
"estimate"
]
]
},
"goal": "Ôn tập: mcΔT, λm, Lm, ΔU = A + Q; bài toán nhiều giai đoạn.",
"html": "<div class=\"prose\">\n<h3>1. Công thức</h3><p>Q = mcΔT; Q = λm; Q = Lm; ΔU = A + Q.</p>\n<h3>2. Phương pháp</h3><p>Chia giai đoạn, lập phương trình cân bằng nhiệt, kiểm tra bậc độ lớn.</p></div>",
"ex": [
{
"q": "Cần bao nhiêu nước sôi 100 °C và bao nhiêu nước 10 °C để được 30 L nước ở 40 °C (bỏ qua hao phí)?",
"en": [
"How much water at 100 °C and at 10 °C make 30 L at 40 °C?",
"",
""
],
"sol": "<p>Gọi x (L) là lượng nước sôi:</p><p>x (100−40)=(30−x)(40−10)</p><p>x=10 L</p><p><b>Đáp số:</b> 10 L nước sôi và 20 L nước lạnh</p>",
"hint": "Toả bằng thu."
},
{
"q": "Cung cấp cho khí trong xi lanh 25 J nhiệt, pit-tông dịch chuyển 10 cm, lực ma sát 20 N (bỏ qua áp suất ngoài). Tính ΔU.",
"en": [
"25 J of heat; the piston moves 10 cm against 20 N friction. Find ΔU.",
"",
""
],
"sol": "<p>A=−20×0,1=−2 J</p><p>ΔU=A+Q=23 J</p><p><b>Đáp số:</b> ΔU = 23 J</p>",
"hint": "Công thắng ma sát: A âm."
},
{
"q": "Tính nhiệt lượng để biến 1 kg nước đá ở −20 °C thành hơi hoàn toàn ở 100 °C.",
"en": [
"Turn 1 kg of ice at −20 °C into steam at 100 °C.",
"",
""
],
"sol": "<p>Q<sub>1</sub>=2100×20=42000 J;  Q<sub>2</sub>=334000 J</p><p>Q<sub>3</sub>=4200×100=420000 J;  Q<sub>4</sub>=2260000 J</p><p>Q=Q<sub>1</sub>+Q<sub>2</sub>+Q<sub>3</sub>+Q<sub>4</sub>≈3,06·10<sup>6</sup> J</p><p><b>Đáp số:</b> Q ≈ 3,06 MJ</p>",
"hint": "Bốn giai đoạn."
},
{
"q": "Thể tích bằng nhau của nước và rượu cùng tăng thêm một độ. Nước cần nhiệt lượng gấp mấy lần rượu? (ρ: 1000 và 800 kg/m³; c: 4200 và 2500)",
"en": [
"Equal volumes of water and alcohol: ratio of heats for the same rise?",
"",
""
],
"sol": "<p><span class=\"fr\"><span>Q<sub>1</sub></span><span>Q<sub>2</sub></span></span>=<span class=\"fr\"><span>1000×4200</span><span>800×2500</span></span>=2,1</p><p><b>Đáp số:</b> Gấp 2,1 lần</p>",
"hint": "Q = ρVcΔT."
},
{
"q": "Quán ăn đun mỗi ngày 72 L nước từ 25 °C đến sôi. Bếp điện hiệu suất 70%, ấm điện 90%. Giá 1 980 đ/kWh, 26 ngày/tháng. Dùng ấm tiết kiệm bao nhiêu tiền mỗi tháng?",
"en": [
"A shop boils 72 L a day from 25 °C. Cooker 70% vs kettle 90%. 1980 VND/kWh, 26 days. How much is saved per month?",
"",
""
],
"sol": "<p>Q=72×4200×75=22,68·10<sup>6</sup> J</p><p>Điện năng: ấm Q/0,9 = 7 kWh; bếp Q/0,7 = 9 kWh mỗi ngày.</p><p>2×26×1980=102960 đ</p><p><b>Đáp số:</b> Tiết kiệm khoảng 103 000 đ/tháng</p>",
"hint": "Tính điện năng từng loại bếp rồi trừ."
},
{
"q": "Ấm nhôm 600 g chứa 1,5 L nước ở 20 °C, đun 35 phút thì 20% nước hoá hơi, H = 75%. Tính công suất bếp.",
"en": [
"A 600 g aluminium kettle with 1.5 L at 20 °C: after 35 min, 20% evaporates, efficiency 75%. Find the power.",
"",
""
],
"sol": "<p>Q=546240+678000=1224240 J</p><p>P=<span class=\"fr\"><span>Q</span><span>0,75×2100</span></span>≈777 W</p><p><b>Đáp số:</b> Khoảng 777 W</p>",
"hint": "Tính cả ấm và phần hơi."
}
],
"quiz": [
{
"q": "Theo quy ước, Q > 0 và A > 0 có nghĩa là",
"o": [
"hệ truyền nhiệt và sinh công",
"hệ nhận nhiệt và nhận công",
"hệ truyền nhiệt và nhận công",
"hệ nhận nhiệt và sinh công"
],
"a": 1,
"e": "Nhận thì dương.",
"en": [
"Q > 0 and A > 0 mean",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khối khí nhận công 120 J và toả 20 J. ΔU =",
"o": [
"140 J",
"−100 J",
"−140 J",
"100 J"
],
"a": 3,
"e": "120 − 20.",
"en": [
"120 J work in, 20 J out:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Pha 2 L nước 90 °C với 3 L nước 15 °C, nhiệt độ cân bằng",
"o": [
"52,5 °C",
"45 °C",
"60 °C",
"35 °C"
],
"a": 1,
"e": "(180+45)/5.",
"en": [
"2 L at 90 + 3 L at 15:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong đường đun 1 kg đá từ −20 °C đến hơi, giai đoạn tốn nhiều năng lượng nhất là",
"o": [
"đá nóng lên",
"đá tan",
"nước hoá hơi",
"nước nóng từ 0 đến 100 °C"
],
"a": 2,
"e": "2,26 MJ.",
"en": [
"Largest stage:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Thả cục đá 0 °C vào nước 0 °C trong bình cách nhiệt thì",
"o": [
"đá tan hết",
"nước đông hết",
"nhiệt độ giảm",
"không có sự trao đổi nhiệt thực"
],
"a": 3,
"e": "Cân bằng.",
"en": [
"Ice in water, both 0 °C, insulated:",
[
"",
"",
"",
""
],
""
]
}
]
}
],
"test": {
"time": 30,
"qs": [
{
"q": "Chuyển động Brown là chuyển động của",
"o": [
"các electron",
"các phân tử nước",
"các hạt nhỏ lơ lửng trong chất lỏng, khí",
"các vật rất lớn"
],
"a": 2,
"e": "Hạt phấn, hạt khói.",
"en": [
"Brownian motion is the motion of",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nhiệt độ của vật càng cao thì",
"o": [
"phân tử chuyển động càng nhanh",
"phân tử càng nặng",
"lực đẩy biến mất",
"số phân tử tăng"
],
"a": 0,
"e": "Chuyển động nhiệt.",
"en": [
"At higher temperature",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ở thể rắn kết tinh, các phân tử",
"o": [
"chuyển động tự do",
"dao động quanh vị trí cân bằng cố định",
"đứng yên hoàn toàn",
"ở rất xa nhau"
],
"a": 1,
"e": "Trật tự, cố định.",
"en": [
"In a crystalline solid, particles",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quá trình chuyển từ thể hơi sang thể lỏng gọi là",
"o": [
"ngưng kết",
"đông đặc",
"ngưng tụ",
"thăng hoa"
],
"a": 2,
"e": "Ngưng tụ (hoá lỏng).",
"en": [
"Gas to liquid is called",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nội năng của một vật phụ thuộc",
"o": [
"chỉ khối lượng",
"nhiệt độ và thể tích",
"vận tốc của vật",
"độ cao của vật"
],
"a": 1,
"e": "T và V.",
"en": [
"U depends on",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trường hợp nào làm thay đổi nội năng bằng thực hiện công?",
"o": [
"đun nước",
"phơi thóc",
"cưa gỗ làm lưỡi cưa nóng lên",
"thả đá vào trà"
],
"a": 2,
"e": "Ma sát sinh công.",
"en": [
"Which changes U by doing work?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của nội năng là",
"o": [
"K",
"W",
"J",
"N"
],
"a": 2,
"e": "Jun.",
"en": [
"Unit of internal energy",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nội năng của hệ không đổi khi",
"o": [
"A = −Q",
"A = Q > 0",
"Q = 0, A > 0",
"A = 0, Q > 0"
],
"a": 0,
"e": "A + Q = 0.",
"en": [
"ΔU = 0 when",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hai vật ở trạng thái cân bằng nhiệt thì có cùng",
"o": [
"nội năng",
"nhiệt lượng",
"nhiệt độ",
"khối lượng"
],
"a": 2,
"e": "Định nghĩa.",
"en": [
"In equilibrium they share",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Điểm ba của nước có nhiệt độ",
"o": [
"0 K",
"373,15 K",
"273 °C",
"273,16 K"
],
"a": 3,
"e": "0,01 °C.",
"en": [
"The triple point of water is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Một vật tăng thêm 20 °C thì nhiệt độ Kelvin tăng",
"o": [
"293 K",
"36 K",
"20 K",
"253 K"
],
"a": 2,
"e": "ΔT = Δt.",
"en": [
"A 20 °C rise equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nhiệt kế thuỷ ngân hoạt động dựa trên",
"o": [
"sự nở vì nhiệt của chất lỏng",
"sự thay đổi điện trở",
"bức xạ hồng ngoại",
"hiệu điện thế nhiệt điện"
],
"a": 0,
"e": "Mục 3.",
"en": [
"A mercury thermometer uses",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của nhiệt dung riêng là",
"o": [
"J/kg",
"J/K",
"J/(kg·K)",
"W/K"
],
"a": 2,
"e": "Q/(mΔT).",
"en": [
"Unit of c",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nước được dùng làm mát động cơ vì",
"o": [
"dẫn điện tốt",
"nhẹ",
"sôi ở nhiệt độ thấp",
"nhiệt dung riêng lớn"
],
"a": 3,
"e": "Thu nhiều nhiệt.",
"en": [
"Water is used for cooling because",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Muốn đo c của nước theo bài, KHÔNG cần đo",
"o": [
"khối lượng nước",
"công suất dây đun",
"thời gian đun",
"thể tích của bình"
],
"a": 3,
"e": "m, P, τ, Δt.",
"en": [
"You do NOT need to measure",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vật 5 kg nhận 19 000 J, tăng 10 °C. Nhiệt dung riêng là",
"o": [
"380 J/(kg·K)",
"3800 J/(kg·K)",
"950 J/(kg·K)",
"38 J/(kg·K)"
],
"a": 0,
"e": "19000/50.",
"en": [
"5 kg, 19 kJ, 10 °C:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của λ là",
"o": [
"J/(kg·K)",
"J/K",
"J/kg",
"J·kg"
],
"a": 2,
"e": "Q/m.",
"en": [
"Unit of λ",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Kim loại nào sau đây cần nhiệt lượng ít nhất để làm nóng chảy 1 kg ở nhiệt độ nóng chảy?",
"o": [
"sắt",
"đồng",
"chì",
"bạc (λ = 0,88·10⁵)"
],
"a": 2,
"e": "λ chì = 0,25·10⁵.",
"en": [
"Least energy to melt 1 kg:",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi 1 kg nước ở 0 °C đông đặc thì nó",
"o": [
"thu 334 kJ",
"thu 4,2 kJ",
"toả 4,2 kJ",
"toả 334 kJ"
],
"a": 3,
"e": "Đông đặc toả nhiệt.",
"en": [
"When 1 kg water freezes",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đo λ theo bài, cần đo",
"o": [
"công suất, thời gian tan hết, khối lượng đá",
"thể tích bình",
"áp suất",
"điện trở dây đun"
],
"a": 0,
"e": "λ = 𝒫τ/m.",
"en": [
"We need to measure",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của L là",
"o": [
"J/(kg·K)",
"J/K",
"J/kg",
"W/kg"
],
"a": 2,
"e": "Q/m.",
"en": [
"Unit of L",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Làm hoá hơi 0,5 kg nước ở 100 °C cần",
"o": [
"11,3 kJ",
"1,13 MJ",
"2,26 MJ",
"167 kJ"
],
"a": 1,
"e": "0,5×2,26.",
"en": [
"Vaporise 0.5 kg",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi hơi nước ngưng tụ thì",
"o": [
"thu nhiệt",
"nhiệt độ giảm về 0 °C",
"toả nhiệt",
"không trao đổi nhiệt"
],
"a": 2,
"e": "Ngược hoá hơi.",
"en": [
"When steam condenses",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong thí nghiệm đo L, đại lượng đọc trên cân là",
"o": [
"khối lượng nước còn lại theo thời gian",
"công suất",
"nhiệt độ",
"thể tích"
],
"a": 0,
"e": "m(τ).",
"en": [
"The balance reads",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đại lượng nào có đơn vị J/kg?",
"o": [
"nhiệt dung riêng",
"nội năng",
"nhiệt nóng chảy riêng",
"công suất"
],
"a": 2,
"e": "λ và L.",
"en": [
"Which has unit J/kg?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Giai đoạn nào KHÔNG làm nhiệt độ thay đổi?",
"o": [
"nước đá đang tan",
"nước đang nóng lên",
"hơi đang nóng lên",
"đá đang lạnh đi"
],
"a": 0,
"e": "Chuyển thể.",
"en": [
"Which stage keeps T constant?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Muốn nước sôi nhanh và tiết kiệm điện, nên",
"o": [
"đun thật nhiều nước",
"mở vung",
"dùng bếp hiệu suất thấp",
"đun vừa đủ và đậy kín"
],
"a": 3,
"e": "Giảm hao phí.",
"en": [
"To save energy",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Một bình nước 2 kg nhận 168 kJ. Độ tăng nhiệt độ là",
"o": [
"20 °C",
"40 °C",
"84 °C",
"10 °C"
],
"a": 0,
"e": "168000/8400.",
"en": [
"2 kg water, 168 kJ:",
[
"",
"",
"",
""
],
""
]
}
]
}
},
{
"id": 122,
"grade": 12,
"n": 2,
"color": "#ea580c",
"icon": "🎈",
"title": "Khí lí tưởng",
"en": "Ideal gases",
"desc": "Mô hình động học phân tử, các định luật chất khí, pV = nRT, áp suất và động năng phân tử.",
"lessons": [
{
"id": "122.1",
"title": "Mô hình động học phân tử chất khí",
"sim": null,
"phet": [
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Bơm khí vào hộp; đổi nhiệt độ và xem tốc độ phân tử."
],
[
"Khuếch tán · Diffusion",
"diffusion",
"Bỏ vách ngăn hai loại khí; quan sát chúng trộn vào nhau."
]
],
"en": {
"title": "The kinetic model of gases",
"sum": "Gas molecules are very small compared with their separation and move randomly all the time. Their collisions with the walls cause pressure. An ideal gas has point molecules that interact only in perfectly elastic collisions.",
"vocab": [
[
"chất khí",
"gas"
],
[
"phân tử",
"molecule"
],
[
"chuyển động Brown",
"Brownian motion"
],
[
"hỗn loạn",
"random"
],
[
"va chạm",
"collision"
],
[
"đàn hồi",
"elastic"
],
[
"áp suất",
"pressure"
],
[
"thành bình",
"container wall"
],
[
"lực liên kết",
"intermolecular force"
],
[
"tốc độ trung bình",
"average speed"
],
[
"khí lí tưởng",
"ideal gas"
],
[
"chất điểm",
"point particle"
],
[
"mật độ",
"density"
],
[
"kính hiển vi",
"microscope"
]
]
},
"goal": "Chuyển động Brown; mô hình động học phân tử; khí lí tưởng.",
"html": "<div class=\"prose\">\n<h3>1. Chuyển động phân tử</h3><p>Chuyển động Brown chứng tỏ phân tử khí chuyển động hỗn loạn, không ngừng.</p>\n<h3>2. Mô hình động học</h3><p>Phân tử rất nhỏ, ở xa nhau; va chạm vào thành bình gây áp suất.</p>\n<h3>3. Khí lí tưởng</h3><p>Chất điểm, chỉ tương tác khi va chạm đàn hồi.</p></div>",
"ex": [
{
"q": "Năm phân tử khí có tốc độ 200, 300, 400, 500 và 600 m/s. Tính tốc độ trung bình.",
"en": [
"Five molecules move at 200, 300, 400, 500, 600 m/s. Find the mean speed.",
"",
""
],
"sol": "<p>v̄=<span class=\"fr\"><span>200+300+400+500+600</span><span>5</span></span></p><p>v̄=400 m/s</p><p><b>Đáp số:</b> 400 m/s</p>",
"hint": "Cộng các tốc độ rồi chia cho số phân tử."
},
{
"q": "Một phân tử bay với tốc độ 500 m/s trong hộp dài 0,2 m, va vuông góc vào hai mặt đối diện. Mỗi giây nó va vào một mặt bao nhiêu lần?",
"en": [
"A molecule at 500 m/s bounces in a 0.2 m box. How many hits per second on one wall?",
"",
""
],
"sol": "<p>Giữa hai lần va vào cùng một mặt, phân tử đi quãng đường 2l = 0,4 m.</p><p>n=<span class=\"fr\"><span>v</span><span>2l</span></span>=<span class=\"fr\"><span>500</span><span>0,4</span></span>=1250</p><p><b>Đáp số:</b> 1250 lần/s</p>",
"hint": "Một lượt đi và về dài 2l."
},
{
"q": "1 mol khí có 6,02·10²³ phân tử. Tính số phân tử trong 4 g khí helium (M = 4 g/mol) và trong 16 g khí oxygen (M = 32 g/mol).",
"en": [
"Count the molecules in 4 g of He and 16 g of O₂.",
"",
""
],
"sol": "<p>N=(m/M) N<sub>A</sub></p><p>Helium: 1 mol nên N = 6,02·10²³.</p><p>Oxygen: 0,5 mol nên N = 3,01·10²³.</p><p><b>Đáp số:</b> 6,02·10²³ và 3,01·10²³</p>",
"hint": "n = m/M, N = n·N_A."
},
{
"q": "Một phòng chứa 60 m³ không khí, khối lượng riêng 1,2 kg/m³. Tính khối lượng không khí trong phòng.",
"en": [
"Mass of 60 m³ of air of density 1.2 kg/m³?",
"",
""
],
"sol": "<p>m=ρ V=1,2×60</p><p>m=72 kg</p><p><b>Đáp số:</b> 72 kg – không khí cũng \"nặng\"</p>",
"hint": "m = ρV."
},
{
"q": "Vì sao bơm xe càng nhiều thì lốp càng cứng (coi nhiệt độ và thể tích lốp gần như không đổi)?",
"en": [
"Why does a tyre get harder as you pump in more air?",
"",
""
],
"sol": "<p>Số phân tử trong lốp tăng, số va chạm vào thành lốp trong mỗi giây tăng.</p><p>Lực trung bình lên mỗi đơn vị diện tích tăng nên áp suất tăng.</p><p><b>Đáp số:</b> Áp suất tăng vì va chạm nhiều hơn</p>",
"hint": "Nghĩ tới số va chạm mỗi giây."
},
{
"q": "Khi 1 cm³ nước hoá hơi ở 100 °C thành khoảng 1700 cm³ hơi, khoảng cách trung bình giữa các phân tử tăng khoảng mấy lần?",
"en": [
"Water vapour takes 1700 times the volume of liquid. By what factor does the molecular spacing grow?",
"",
""
],
"sol": "<p>Thể tích ứng với mỗi phân tử tỉ lệ với lập phương khoảng cách.</p><p><span class=\"fr\"><span>d<sub>2</sub></span><span>d<sub>1</sub></span></span>=∛1700≈12</p><p><b>Đáp số:</b> Khoảng 12 lần</p>",
"hint": "Thể tích tỉ lệ lập phương khoảng cách."
}
],
"quiz": [
{
"q": "Chuyển động của hạt khói trong không khí quan sát bằng kính hiển vi là",
"o": [
"chuyển động thẳng đều",
"chuyển động Brown",
"dao động điều hoà",
"rơi tự do"
],
"a": 1,
"e": "Mục 1.",
"en": [
"Smoke particles in air show",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nội dung nào KHÔNG thuộc mô hình động học phân tử chất khí?",
"o": [
"Phân tử đứng yên ở vị trí cố định",
"Phân tử chuyển động không ngừng",
"Phân tử va chạm với thành bình",
"Kích thước phân tử rất nhỏ"
],
"a": 0,
"e": "Đó là chất rắn.",
"en": [
"Which is NOT part of the model?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Áp suất khí lên thành bình là do",
"o": [
"khối lượng bình",
"va chạm của phân tử vào thành bình",
"lực hút giữa các phân tử",
"màu của khí"
],
"a": 1,
"e": "Va chạm.",
"en": [
"Gas pressure is due to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong khí lí tưởng, các phân tử được coi là",
"o": [
"quả cầu lớn",
"vật rắn biến dạng",
"chất điểm",
"sóng âm"
],
"a": 2,
"e": "Định nghĩa.",
"en": [
"Ideal gas molecules are treated as",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chất khí dễ nén vì",
"o": [
"khoảng cách giữa các phân tử lớn",
"phân tử mềm",
"phân tử đứng yên",
"khí không có khối lượng"
],
"a": 0,
"e": "Còn nhiều khoảng trống.",
"en": [
"Gases compress easily because",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "122.2",
"title": "Định luật Boyle",
"sim": null,
"phet": [
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Giữ T không đổi, đổi thể tích hộp, đọc áp suất."
],
[
"Khí nhập môn · Gases Intro",
"gases-intro",
"Đẩy thành hộp và quan sát số va chạm."
]
],
"en": {
"title": "Boyle’s law",
"sum": "The state of a gas is given by p, V and T. For a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume: p₁V₁ = p₂V₂. Isotherms on a p–V diagram are hyperbolas.",
"vocab": [
[
"thông số trạng thái",
"state variable"
],
[
"áp suất",
"pressure"
],
[
"thể tích",
"volume"
],
[
"nhiệt độ tuyệt đối",
"absolute temperature"
],
[
"quá trình đẳng nhiệt",
"isothermal process"
],
[
"đường đẳng nhiệt",
"isotherm"
],
[
"tỉ lệ nghịch",
"inversely proportional"
],
[
"xi lanh",
"cylinder"
],
[
"pit-tông",
"piston"
],
[
"áp kế",
"pressure gauge"
],
[
"nén",
"compress"
],
[
"giãn",
"expand"
],
[
"hằng số",
"constant"
],
[
"áp suất khí quyển",
"atmospheric pressure"
]
]
},
"goal": "Quá trình đẳng nhiệt; pV = hằng số; đường đẳng nhiệt.",
"html": "<div class=\"prose\">\n<h3>1. Đẳng nhiệt</h3><p>Nhiệt độ không đổi, khối lượng khí xác định.</p>\n<h3>2. Định luật Boyle</h3><p><b>pV = hằng số</b>, p₁V₁ = p₂V₂.</p>\n<h3>3. Đồ thị</h3><p>Đường đẳng nhiệt (p, V) là hypebol. Dưới nước p = p₀ + ρgh.</p></div>",
"ex": [
{
"q": "Một lượng khí có V = 10 L ở áp suất 10⁵ Pa. Tính thể tích ở áp suất 1,25·10⁵ Pa, nhiệt độ không đổi.",
"en": [
"10 L of gas at 1.00·10⁵ Pa. Find V at 1.25·10⁵ Pa (constant T).",
"",
""
],
"sol": "<p>p<sub>1</sub> V<sub>1</sub>=p<sub>2</sub> V<sub>2</sub></p><p>V<sub>2</sub>=<span class=\"fr\"><span>10<sup>5</sup>×10</span><span>1,25·10<sup>5</sup></span></span>=8 L</p><p><b>Đáp số:</b> V₂ = 8 L</p>",
"hint": "p₁V₁ = p₂V₂."
},
{
"q": "Quả bóng chứa 0,04 m³ không khí ở 120 kPa. Nén còn 0,025 m³ ở nhiệt độ không đổi. Tính áp suất.",
"en": [
"A ball holds 0.04 m³ at 120 kPa. It is squeezed to 0.025 m³. Find the pressure.",
"",
""
],
"sol": "<p>p<sub>2</sub>=<span class=\"fr\"><span>p<sub>1</sub> V<sub>1</sub></span><span>V<sub>2</sub></span></span>=<span class=\"fr\"><span>120×0,04</span><span>0,025</span></span></p><p>p<sub>2</sub>=192 kPa</p><p><b>Đáp số:</b> 192 kPa</p>",
"hint": "Cùng đơn vị ở hai vế."
},
{
"q": "Bọt khí nổi từ đáy giếng sâu 6 m lên mặt nước. Thể tích tăng mấy lần? (p₀ = 1,013·10⁵ Pa; ρ = 1003 kg/m³; g = 9,8; T không đổi)",
"en": [
"A bubble rises 6 m in a well. By what factor does its volume grow?",
"",
""
],
"sol": "<p>p<sub>1</sub>=p<sub>0</sub>+ρ g h=1,013·10<sup>5</sup>+1003×9,8×6</p><p>p<sub>1</sub>≈1,603·10<sup>5</sup> Pa</p><p><span class=\"fr\"><span>V<sub>2</sub></span><span>V<sub>1</sub></span></span>=<span class=\"fr\"><span>p<sub>1</sub></span><span>p<sub>0</sub></span></span>≈1,58</p><p><b>Đáp số:</b> Khoảng 1,58 lần</p>",
"hint": "Áp suất đáy giếng p₀ + ρgh."
},
{
"q": "Nén đẳng nhiệt khí từ 9 L xuống 6 L thì áp suất tăng thêm 0,5·10⁵ Pa. Tính áp suất ban đầu.",
"en": [
"Compressing from 9 L to 6 L raises p by 0.5·10⁵ Pa. Find the initial pressure.",
"",
""
],
"sol": "<p>9 p=6 (p+0,5·10<sup>5</sup>)</p><p>p=10<sup>5</sup> Pa</p><p><b>Đáp số:</b> p₁ = 10⁵ Pa</p>",
"hint": "Viết p₂ = p₁ + 0,5·10⁵."
},
{
"q": "Bơm mỗi lần đưa 0,5 L không khí ở 10⁵ Pa vào bình 5 L ban đầu chứa không khí ở 10⁵ Pa. Sau 20 lần bơm, áp suất là bao nhiêu (T không đổi)?",
"en": [
"A pump adds 0.5 L of air per stroke to a 5 L tank. Find p after 20 strokes.",
"",
""
],
"sol": "<p>Tổng thể tích khí ở 10⁵ Pa: 5 + 20×0,5 = 15 L, nay bị nhốt trong 5 L.</p><p>p<sub>2</sub>=10<sup>5</sup>×<span class=\"fr\"><span>15</span><span>5</span></span>=3·10<sup>5</sup> Pa</p><p><b>Đáp số:</b> 3·10⁵ Pa</p>",
"hint": "Quy tất cả khí về áp suất 10⁵ Pa."
},
{
"q": "Bình 40 L chứa oxygen ở 150 atm. Lấy hết ra ở 1 atm, cùng nhiệt độ, được bao nhiêu lít (kể cả phần còn trong bình)?",
"en": [
"A 40 L cylinder at 150 atm: what volume of gas is this at 1 atm?",
"",
""
],
"sol": "<p>V<sub>2</sub>=150×<span class=\"fr\"><span>40</span><span>1</span></span>=6000 L</p><p><b>Đáp số:</b> 6000 L = 6 m³</p>",
"hint": "Cả khối khí ra 1 atm."
}
],
"quiz": [
{
"q": "Đại lượng nào KHÔNG là thông số trạng thái của lượng khí?",
"o": [
"áp suất",
"thể tích",
"nhiệt độ",
"nhiệt lượng"
],
"a": 3,
"e": "p, V, T.",
"en": [
"Which is not a state variable?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hệ thức của định luật Boyle là",
"o": [
"pV=const",
"<span class=\"fr\"><span>p</span><span>V</span></span>=const",
"<span class=\"fr\"><span>V</span><span>T</span></span>=const",
"<span class=\"fr\"><span>p</span><span>T</span></span>=const"
],
"a": 0,
"e": "Mục 2.",
"en": [
"Boyle’s law",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Thể tích giảm 2 lần ở nhiệt độ không đổi thì áp suất",
"o": [
"giảm 2 lần",
"không đổi",
"tăng 2 lần",
"tăng 4 lần"
],
"a": 2,
"e": "Tỉ lệ nghịch.",
"en": [
"V halved, p is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khí ở 2·10⁵ Pa có V = 6 L. Khi p = 3·10⁵ Pa (đẳng nhiệt) thì V bằng",
"o": [
"9 L",
"3 L",
"4 L",
"2 L"
],
"a": 2,
"e": "12/3.",
"en": [
"2·10⁵ Pa, 6 L → 3·10⁵ Pa",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đồ thị p theo 1/V ở nhiệt độ không đổi là",
"o": [
"hypebol",
"đường thẳng hướng về gốc toạ độ",
"đường nằm ngang",
"đường thẳng song song trục p"
],
"a": 1,
"e": "p tỉ lệ 1/V.",
"en": [
"p against 1/V is",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "122.3",
"title": "Định luật Charles",
"sim": null,
"phet": [
[
"Khí nhập môn · Gases Intro",
"gases-intro",
"Giữ áp suất không đổi, đun nóng và xem hộp giãn ra."
],
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Chọn giữ p cố định; lập bảng V theo T."
]
],
"en": {
"title": "Charles’s law",
"sum": "For a fixed mass of gas at constant pressure, the volume is directly proportional to the absolute temperature: V₁/T₁ = V₂/T₂. Extrapolating the V–t line to zero volume gives absolute zero, about −273 °C.",
"vocab": [
[
"quá trình đẳng áp",
"isobaric process"
],
[
"đường đẳng áp",
"isobar"
],
[
"tỉ lệ thuận",
"directly proportional"
],
[
"độ không tuyệt đối",
"absolute zero"
],
[
"thang Kelvin",
"Kelvin scale"
],
[
"thang Celsius",
"Celsius scale"
],
[
"giãn nở",
"expansion"
],
[
"co lại",
"contraction"
],
[
"ngoại suy",
"extrapolate"
],
[
"đồ thị",
"graph"
],
[
"nhiệt kế điện tử",
"digital thermometer"
],
[
"khí thực",
"real gas"
],
[
"khối lượng riêng",
"density"
],
[
"hằng số",
"constant"
]
]
},
"goal": "Quá trình đẳng áp; V/T = hằng số; độ không tuyệt đối.",
"html": "<div class=\"prose\">\n<h3>1. Đẳng áp</h3><p>Áp suất không đổi, khối lượng khí xác định.</p>\n<h3>2. Định luật Charles</h3><p><b>V/T = hằng số</b>, T = t + 273 (K).</p>\n<h3>3. Đồ thị</h3><p>Đường đẳng áp (V, T) thẳng, hướng về gốc; p càng lớn đường càng thấp.</p></div>",
"ex": [
{
"q": "Đun đẳng áp một lượng khí từ 32 °C lên 117 °C thì thể tích tăng thêm 1,7 L. Tính thể tích trước và sau.",
"en": [
"Heating from 32 °C to 117 °C at constant p adds 1.7 L. Find both volumes.",
"",
""
],
"sol": "<p><span class=\"fr\"><span>V<sub>1</sub></span><span>305</span></span>=<span class=\"fr\"><span>V<sub>1</sub>+1,7</span><span>390</span></span></p><p>V<sub>1</sub>=6,1 L</p><p>V<sub>2</sub>=V<sub>1</sub>+1,7=7,8 L</p><p><b>Đáp số:</b> 6,1 L và 7,8 L</p>",
"hint": "Đổi sang kelvin trước."
},
{
"q": "Thể tích khí tăng thêm 10% khi được đun đẳng áp tới 47 °C. Tính nhiệt độ ban đầu.",
"en": [
"Volume rises 10% on heating to 47 °C. Find the initial temperature.",
"",
""
],
"sol": "<p>T<sub>1</sub>=<span class=\"fr\"><span>T<sub>2</sub></span><span>1,1</span></span>=<span class=\"fr\"><span>320</span><span>1,1</span></span>≈291 K</p><p>t<sub>1</sub>≈18 °C</p><p><b>Đáp số:</b> Khoảng 18 °C</p>",
"hint": "V₂ = 1,1V₁."
},
{
"q": "12 g khí chiếm 4 L ở 7 °C. Đun đẳng áp đến khi khối lượng riêng còn 1,2 g/L. Tính nhiệt độ lúc đó.",
"en": [
"12 g of gas occupies 4 L at 7 °C. Heated at constant p until density is 1.2 g/L. Find T.",
"",
""
],
"sol": "<p>V<sub>2</sub>=<span class=\"fr\"><span>12</span><span>1,2</span></span>=10 L</p><p>T<sub>2</sub>=T<sub>1</sub> <span class=\"fr\"><span>V<sub>2</sub></span><span>V<sub>1</sub></span></span>=280×<span class=\"fr\"><span>10</span><span>4</span></span>=700 K</p><p>t<sub>2</sub>=427 °C</p><p><b>Đáp số:</b> t₂ = 427 °C</p>",
"hint": "D = m/V."
},
{
"q": "Một lượng khí có V = 3,0 L ở 27 °C. Đẳng áp, nhiệt độ nào làm thể tích còn 2,0 L?",
"en": [
"3.0 L at 27 °C. At what temperature is it 2.0 L at the same pressure?",
"",
""
],
"sol": "<p>T<sub>2</sub>=300×<span class=\"fr\"><span>2</span><span>3</span></span>=200 K</p><p>t<sub>2</sub>=−73 °C</p><p><b>Đáp số:</b> t₂ = −73 °C</p>",
"hint": "T₂ = T₁V₂/V₁."
},
{
"q": "Vì sao không được viết V₁/t₁ = V₂/t₂ với t là độ Celsius? Thử với 2 L ở 10 °C đun lên 20 °C.",
"en": [
"Why can we not use Celsius? Test with 2 L heated from 10 °C to 20 °C.",
"",
""
],
"sol": "<p>Định luật chỉ đúng với nhiệt độ tuyệt đối.</p><p>V<sub>2</sub>=2×<span class=\"fr\"><span>293</span><span>283</span></span>≈2,07 L</p><p>Thể tích chỉ tăng khoảng 4%, không phải gấp đôi.</p><p><b>Đáp số:</b> V₂ ≈ 2,07 L</p>",
"hint": "Dùng T, không dùng t."
},
{
"q": "Theo số liệu thí nghiệm: 30 mL ở 297,5 K. Dự đoán thể tích ở 350 K, áp suất không đổi.",
"en": [
"30 mL at 297.5 K. Predict V at 350 K.",
"",
""
],
"sol": "<p>V<sub>2</sub>=30×<span class=\"fr\"><span>350</span><span>297,5</span></span>≈35,3 mL</p><p><b>Đáp số:</b> Khoảng 35,3 mL</p>",
"hint": "V tỉ lệ với T."
}
],
"quiz": [
{
"q": "Quá trình đẳng áp là quá trình có",
"o": [
"nhiệt độ không đổi",
"thể tích không đổi",
"áp suất không đổi",
"khối lượng thay đổi"
],
"a": 2,
"e": "Định nghĩa.",
"en": [
"Isobaric means",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong định luật Charles, nhiệt độ phải tính theo thang",
"o": [
"Celsius",
"Fahrenheit",
"bất kì",
"Kelvin"
],
"a": 3,
"e": "Nhiệt độ tuyệt đối.",
"en": [
"Temperature must be in",
[
"",
"",
"",
""
],
""
]
},
{
"q": "27 °C ứng với",
"o": [
"27 K",
"300 K",
"246 K",
"327 K"
],
"a": 1,
"e": "27+273.",
"en": [
"27 °C is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường đẳng áp trong hệ (V, T) là",
"o": [
"hypebol",
"parabol",
"đường thẳng có đường kéo dài qua gốc toạ độ",
"đường thẳng song song trục T"
],
"a": 2,
"e": "V = const·T.",
"en": [
"An isobar on V–T is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khí 4 L ở 300 K đun đẳng áp đến 450 K có thể tích",
"o": [
"2,7 L",
"5 L",
"8 L",
"6 L"
],
"a": 3,
"e": "4×450/300.",
"en": [
"4 L, 300 K → 450 K",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "122.4",
"title": "Phương trình trạng thái của khí lí tưởng",
"sim": null,
"phet": [
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Thêm hạt, đổi V và T; kiểm tra pV/(NT) không đổi."
],
[
"Khí nhập môn · Gases Intro",
"gases-intro",
"Giữ thể tích không đổi, đun nóng và đọc áp suất."
]
],
"en": {
"title": "The ideal gas equation",
"sum": "For a fixed mass of ideal gas pV/T is constant. For n moles, pV = nRT with R = 8.31 J/(mol·K). At constant volume the pressure is proportional to the absolute temperature.",
"vocab": [
[
"phương trình trạng thái",
"equation of state"
],
[
"khí lí tưởng",
"ideal gas"
],
[
"số mol",
"amount of substance"
],
[
"khối lượng mol",
"molar mass"
],
[
"hằng số khí",
"gas constant"
],
[
"quá trình đẳng tích",
"isochoric process"
],
[
"đường đẳng tích",
"isochor"
],
[
"điều kiện tiêu chuẩn",
"standard conditions"
],
[
"trạng thái trung gian",
"intermediate state"
],
[
"khí cầu",
"balloon"
],
[
"túi khí",
"airbag"
],
[
"khối lượng riêng",
"density"
],
[
"nén",
"compress"
],
[
"khí quyển",
"atmosphere"
]
]
},
"goal": "pV/T = hằng số; pV = nRT; quá trình đẳng tích.",
"html": "<div class=\"prose\">\n<h3>1. Phương trình trạng thái</h3><p><b>p₁V₁/T₁ = p₂V₂/T₂</b>.</p>\n<h3>2. Clapeyron</h3><p><b>pV = nRT</b>; n = m/M; R = 8,31 J/(mol·K); dùng Pa, m³, K.</p>\n<h3>3. Đẳng tích</h3><p>p/T = hằng số.</p></div>",
"ex": [
{
"q": "Bơm chứa 100 cm³ không khí ở 27 °C, 10⁵ Pa. Nén còn 20 cm³, nhiệt độ tăng lên 39 °C. Tính áp suất.",
"en": [
"A pump holds 100 cm³ at 27 °C and 10⁵ Pa. It is compressed to 20 cm³ at 39 °C. Find p.",
"",
""
],
"sol": "<p>p<sub>2</sub>=<span class=\"fr\"><span>p<sub>1</sub> V<sub>1</sub> T<sub>2</sub></span><span>T<sub>1</sub> V<sub>2</sub></span></span></p><p>p<sub>2</sub>=<span class=\"fr\"><span>10<sup>5</sup>×100×312</span><span>300×20</span></span>=5,2·10<sup>5</sup> Pa</p><p><b>Đáp số:</b> 5,2·10⁵ Pa</p>",
"hint": "T tính bằng kelvin."
},
{
"q": "Tính số mol khí trong bình 16,62 L ở 27 °C, áp suất 3·10⁵ Pa (R = 8,31).",
"en": [
"Moles of gas in 16.62 L at 27 °C and 3·10⁵ Pa?",
"",
""
],
"sol": "<p>n=<span class=\"fr\"><span>p V</span><span>R T</span></span>=<span class=\"fr\"><span>3·10<sup>5</sup>×16,62·10<sup>-3</sup></span><span>8,31×300</span></span></p><p>n=2 mol</p><p><b>Đáp số:</b> 2 mol</p>",
"hint": "n = pV/RT, V đổi ra m³."
},
{
"q": "Bóng thám không lên tầng khí quyển có p = 0,03·10⁶ Pa, T = 200 K thì bán kính 10 m. Tính bán kính lúc bơm ở 1,02·10⁵ Pa, 300 K.",
"en": [
"At 0.3·10⁵ Pa and 200 K a balloon has radius 10 m. Find its radius when filled at 1.02·10⁵ Pa, 300 K.",
"",
""
],
"sol": "<p><span class=\"fr\"><span>V<sub>1</sub></span><span>V<sub>2</sub></span></span>=<span class=\"fr\"><span>p<sub>2</sub> T<sub>1</sub></span><span>p<sub>1</sub> T<sub>2</sub></span></span>=<span class=\"fr\"><span>0,3×300</span><span>1,02×200</span></span></p><p>r<sub>1</sub>=10×∛(0,4412)</p><p>r<sub>1</sub>≈7,6 m</p><p><b>Đáp số:</b> Khoảng 7,6 m</p>",
"hint": "V tỉ lệ r³."
},
{
"q": "Túi khí: 100 g NaN₃ (M = 65 g/mol) phân huỷ theo 2NaN₃ → 2Na + 3N₂. Tính áp suất khí N₂ trong túi 48 L ở 30 °C.",
"en": [
"100 g of NaN₃ decomposes. Find the N₂ pressure in a 48 L airbag at 30 °C.",
"",
""
],
"sol": "<p>n=<span class=\"fr\"><span>150</span><span>65</span></span>≈2,31 mol</p><p>p=<span class=\"fr\"><span>n R T</span><span>V</span></span>=<span class=\"fr\"><span>2,31×8,31×303</span><span>0,048</span></span></p><p>p≈1,21·10<sup>5</sup> Pa</p><p><b>Đáp số:</b> Khoảng 1,21·10⁵ Pa</p>",
"hint": "2 mol NaN₃ tạo 3 mol N₂."
},
{
"q": "Bình kín chứa khí ở 27 °C, 2 atm. Đun nóng đến 327 °C, thể tích không đổi. Áp suất?",
"en": [
"A sealed vessel at 27 °C, 2 atm is heated to 327 °C. Find p.",
"",
""
],
"sol": "<p>p<sub>2</sub>=<span class=\"fr\"><span>p<sub>1</sub> T<sub>2</sub></span><span>T<sub>1</sub></span></span>=<span class=\"fr\"><span>2×600</span><span>300</span></span>=4 atm</p><p><b>Đáp số:</b> 4 atm</p>",
"hint": "Thể tích không đổi."
},
{
"q": "Tính khối lượng riêng của oxygen (M = 32 g/mol) ở 27 °C, 10⁵ Pa.",
"en": [
"Density of oxygen at 27 °C and 10⁵ Pa?",
"",
""
],
"sol": "<p>D=<span class=\"fr\"><span>p M</span><span>R T</span></span>=<span class=\"fr\"><span>10<sup>5</sup>×0,032</span><span>8,31×300</span></span></p><p>D≈1,28 kg/m³</p><p><b>Đáp số:</b> Khoảng 1,28 kg/m³</p>",
"hint": "D = m/V = pM/RT."
}
],
"quiz": [
{
"q": "Phương trình trạng thái của một lượng khí lí tưởng xác định là",
"o": [
"<span class=\"fr\"><span>pV</span><span>T</span></span>=const",
"<span class=\"fr\"><span>pT</span><span>V</span></span>=const",
"<span class=\"fr\"><span>VT</span><span>p</span></span>=const",
"pVT=const"
],
"a": 0,
"e": "Mục 1.",
"en": [
"Combined gas law",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Giá trị hằng số khí R là",
"o": [
"1,38·10⁻²³ J/K",
"6,02·10²³ mol⁻¹",
"8,31 J/(mol·K)",
"22,4 J/(mol·K)"
],
"a": 2,
"e": "Hằng số khí.",
"en": [
"Value of R",
[
"",
"",
"",
""
],
""
]
},
{
"q": "p tăng 3 lần, V giảm còn một nửa thì T",
"o": [
"tăng 6 lần",
"giảm 1,5 lần",
"tăng 1,5 lần",
"không đổi"
],
"a": 2,
"e": "3×0,5.",
"en": [
"p ×3, V ×½: T",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Số mol của 56 g khí N₂ (M = 28 g/mol) là",
"o": [
"0,5",
"1",
"28",
"2"
],
"a": 3,
"e": "56/28.",
"en": [
"Moles in 56 g N₂",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Bình kín 27 °C được đun đến 57 °C thì áp suất",
"o": [
"tăng hơn 2 lần",
"giảm",
"không đổi",
"tăng 1,1 lần"
],
"a": 3,
"e": "330/300.",
"en": [
"Sealed vessel 27 → 57 °C: p",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "122.5",
"title": "Áp suất khí và động năng phân tử",
"sim": null,
"phet": [
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Bật biểu đồ tốc độ; so hạt nặng và hạt nhẹ cùng T."
],
[
"Khuếch tán · Diffusion",
"diffusion",
"So tốc độ khuếch tán của hai loại hạt."
]
],
"en": {
"title": "Gas pressure and molecular kinetic energy",
"sum": "Gas pressure comes from molecular collisions: p = (1/3)μm⟨v²⟩ = (2/3)μE. The mean translational kinetic energy of a molecule is (3/2)kT, so absolute temperature measures molecular kinetic energy.",
"vocab": [
[
"động lượng",
"momentum"
],
[
"độ biến thiên",
"change"
],
[
"mật độ phân tử",
"number density"
],
[
"động năng trung bình",
"mean kinetic energy"
],
[
"trung bình bình phương tốc độ",
"mean square speed"
],
[
"tốc độ căn quân phương",
"r.m.s. speed"
],
[
"hằng số Boltzmann",
"Boltzmann constant"
],
[
"số Avogadro",
"Avogadro constant"
],
[
"chuyển động tịnh tiến",
"translation"
],
[
"xung lượng",
"impulse"
],
[
"hình lập phương",
"cube"
],
[
"lực trung bình",
"mean force"
],
[
"khối lượng phân tử",
"molecular mass"
],
[
"nhiệt độ tuyệt đối",
"absolute temperature"
]
]
},
"goal": "p = (1/3)μmv²; động năng trung bình E = (3/2)kT.",
"html": "<div class=\"prose\">\n<h3>1. Áp suất</h3><p><b>p = (1/3)μmv² = (2/3)μE</b>, μ = N/V.</p>\n<h3>2. Động năng và nhiệt độ</h3><p><b>E = (3/2)kT</b>, k = 1,38·10⁻²³ J/K.</p>\n<h3>3. Tốc độ căn quân phương</h3><p>√(3RT/M).</p></div>",
"ex": [
{
"q": "Tính động năng tịnh tiến trung bình của phân tử khí ở 27 °C (k = 1,38·10⁻²³ J/K).",
"en": [
"Mean translational kinetic energy at 27 °C?",
"",
""
],
"sol": "<p>E<sub>đ</sub>=<span class=\"fr\"><span>3</span><span>2</span></span> k T=1,5×1,38·10<sup>-23</sup>×300</p><p>E<sub>đ</sub>≈6,21·10<sup>-21</sup> J</p><p><b>Đáp số:</b> Khoảng 6,21·10⁻²¹ J</p>",
"hint": "E = 3kT/2, T bằng kelvin."
},
{
"q": "Tính tốc độ căn quân phương của phân tử N₂ (M = 28 g/mol) ở 300 K.",
"en": [
"r.m.s. speed of N₂ at 300 K?",
"",
""
],
"sol": "<p>v=√<span class=\"ov\"><span class=\"fr\"><span>3×8,31×300</span><span>0,028</span></span></span></p><p>v≈517 m/s</p><p><b>Đáp số:</b> Khoảng 517 m/s</p>",
"hint": "M tính bằng kg/mol."
},
{
"q": "Một bình khí có mật độ phân tử 2,5·10²⁵ m⁻³, động năng trung bình 6,21·10⁻²¹ J. Tính áp suất.",
"en": [
"Number density 2.5·10²⁵ m⁻³ and mean KE 6.21·10⁻²¹ J. Find p.",
"",
""
],
"sol": "<p>p=<span class=\"fr\"><span>2 μ E<sub>đ</sub></span><span>3</span></span>=<span class=\"fr\"><span>2×2,5·10<sup>25</sup>×6,21·10<sup>-21</sup></span><span>3</span></span></p><p>p≈1,04·10<sup>5</sup> Pa</p><p><b>Đáp số:</b> Khoảng 1,04·10⁵ Pa</p>",
"hint": "p = 2μE/3."
},
{
"q": "Phải đun khí từ 27 °C đến bao nhiêu độ C để tốc độ căn quân phương tăng gấp đôi?",
"en": [
"To what temperature must a gas at 27 °C be heated to double its r.m.s. speed?",
"",
""
],
"sol": "<p>v tỉ lệ với √T nên T phải tăng 4 lần.</p><p>T<sub>2</sub>=1200 K</p><p>t<sub>2</sub>=927 °C</p><p><b>Đáp số:</b> 927 °C</p>",
"hint": "v tỉ lệ √T."
},
{
"q": "Ở cùng nhiệt độ, phân tử H₂ (M = 2) chạy nhanh gấp mấy lần phân tử O₂ (M = 32)?",
"en": [
"At the same T, how many times faster is H₂ than O₂?",
"",
""
],
"sol": "<p><span class=\"fr\"><span>v<sub>H</sub></span><span>v<sub>O</sub></span></span>=√<span class=\"ov\"><span class=\"fr\"><span>32</span><span>2</span></span></span>=4</p><p><b>Đáp số:</b> 4 lần</p>",
"hint": "v tỉ lệ 1/√M."
},
{
"q": "Không khí gồm N₂, O₂, CO₂ trong cùng một phòng. So sánh động năng trung bình và tốc độ của ba loại phân tử.",
"en": [
"Compare N₂, O₂ and CO₂ in the same room.",
"",
""
],
"sol": "<p>Cùng nhiệt độ nên động năng trung bình bằng nhau.</p><p>Khối lượng: N₂ < O₂ < CO₂ nên tốc độ: N₂ > O₂ > CO₂.</p><p><b>Đáp số:</b> Cùng động năng, khác tốc độ</p>",
"hint": "Cùng T thì cùng E."
}
],
"quiz": [
{
"q": "Công thức áp suất khí theo mô hình động học là",
"o": [
"p=μ m v<sup>2</sup>",
"p=<span class=\"fr\"><span>1</span><span>3</span></span> μ m v<sup>2</sup>",
"p=<span class=\"fr\"><span>3</span><span>2</span></span> μ m v<sup>2</sup>",
"p=<span class=\"fr\"><span>1</span><span>2</span></span> μ m v<sup>2</sup>"
],
"a": 1,
"e": "Mục 1.",
"en": [
"Kinetic theory pressure",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Động năng tịnh tiến trung bình của phân tử khí lí tưởng là",
"o": [
"E<sub>đ</sub>=<span class=\"fr\"><span>3</span><span>2</span></span> k T",
"E<sub>đ</sub>=<span class=\"fr\"><span>2</span><span>3</span></span> k T",
"E<sub>đ</sub>=k T",
"E<sub>đ</sub>=3 R T"
],
"a": 0,
"e": "Mục 2.",
"en": [
"Mean translational KE",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Một phân tử va vuông góc, đàn hồi vào thành bình. Độ lớn độ biến thiên động lượng là",
"o": [
"mv",
"2mv",
"0",
"mv/2"
],
"a": 1,
"e": "+mv → −mv.",
"en": [
"Momentum change on rebound",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hai khí khác nhau cùng nhiệt độ thì phân tử của chúng có cùng",
"o": [
"tốc độ trung bình",
"khối lượng",
"động năng tịnh tiến trung bình",
"động lượng"
],
"a": 2,
"e": "E chỉ phụ thuộc T.",
"en": [
"Two gases at the same T have equal",
[
"",
"",
"",
""
],
""
]
},
{
"q": "T tăng 4 lần thì tốc độ căn quân phương",
"o": [
"tăng 2 lần",
"tăng 4 lần",
"tăng 16 lần",
"không đổi"
],
"a": 0,
"e": "√T.",
"en": [
"T ×4: r.m.s. speed",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "122.6",
"title": "Bài tập về khí lí tưởng",
"sim": null,
"phet": [
[
"Tính chất chất khí · Gas Properties",
"gas-properties",
"Tự đặt một bài toán, tính trước rồi kiểm tra bằng mô phỏng."
],
[
"Khí nhập môn · Gases Intro",
"gases-intro",
"Lần lượt giữ T, p, V không đổi và ghi số liệu."
]
],
"en": {
"title": "Ideal gas problems",
"sum": "To solve a gas problem: check whether the amount of gas is fixed, write down the initial and final states, then choose the right equation. Always use kelvin.",
"vocab": [
[
"quá trình đẳng nhiệt",
"isothermal"
],
[
"quá trình đẳng áp",
"isobaric"
],
[
"quá trình đẳng tích",
"isochoric"
],
[
"chu trình",
"cycle"
],
[
"đồ thị trạng thái",
"state diagram"
],
[
"lực tối thiểu",
"minimum force"
],
[
"nắp đậy",
"lid"
],
[
"tiết diện",
"cross-section"
],
[
"áp lực",
"thrust"
],
[
"thoát khí",
"gas escaping"
],
[
"số mol",
"number of moles"
],
[
"dữ kiện",
"given data"
],
[
"quy đổi đơn vị",
"unit conversion"
],
[
"điều kiện tiêu chuẩn",
"STP"
]
]
},
"goal": "Ôn tập: các định luật chất khí, pV = nRT, đồ thị trạng thái.",
"html": "<div class=\"prose\">\n<h3>Ba bước</h3><p>Lượng khí – trạng thái đầu/cuối – chọn hệ thức.</p>\n<h3>Công thức</h3><p>pV/T = hằng số; pV = nRT; đổi T sang kelvin.</p>\n<h3>Đồ thị</h3><p>Đẳng tích: đường (p, T) hướng về gốc. Đẳng áp: đường (V, T) hướng về gốc.</p></div>",
"ex": [
{
"q": "Bình trụ 8 L chứa khí ở 100 °C, áp suất bằng áp suất khí quyển 10⁵ Pa. Nhiệt độ giảm còn 20 °C. Tính áp suất khí.",
"en": [
"An 8 L vessel at 100 °C and 10⁵ Pa cools to 20 °C. Find p.",
"",
""
],
"sol": "<p>Đẳng tích:</p><p>p<sub>2</sub>=<span class=\"fr\"><span>p<sub>1</sub> T<sub>2</sub></span><span>T<sub>1</sub></span></span>=<span class=\"fr\"><span>10<sup>5</sup>×293</span><span>373</span></span></p><p>p<sub>2</sub>≈7,86·10<sup>4</sup> Pa</p><p><b>Đáp số:</b> Khoảng 7,9·10⁴ Pa</p>",
"hint": "Thể tích không đổi."
},
{
"q": "Bình trên có nắp nặng 2 kg, đường kính 20 cm (g = 9,8). Tính lực tối thiểu để mở nắp.",
"en": [
"The lid has mass 2 kg and diameter 20 cm. Minimum force to open it?",
"",
""
],
"sol": "<p>S=π <span class=\"fr\"><span>d<sup>2</sup></span><span>4</span></span>≈0,0314 m²</p><p>F=m g+(p<sub>0</sub>−p<sub>2</sub>) S</p><p>F=19,6+(10<sup>5</sup>−78552)×0,0314≈693 N</p><p><b>Đáp số:</b> Khoảng 693 N</p>",
"hint": "Xét các lực lên nắp."
},
{
"q": "Bình kín chứa 1,00 kg khí ở 10⁷ Pa. Lấy khí ra đến khi áp suất còn 2,5·10⁶ Pa, nhiệt độ không đổi. Tính khối lượng khí lấy ra.",
"en": [
"1.00 kg of gas at 10⁷ Pa; gas is let out until p = 2.5·10⁶ Pa. Mass removed?",
"",
""
],
"sol": "<p>V, T không đổi nên p tỉ lệ với m.</p><p>m<sub>2</sub>=m<sub>1</sub> <span class=\"fr\"><span>p<sub>2</sub></span><span>p<sub>1</sub></span></span>=1,00×0,25=0,25 kg</p><p>Δm=0,75 kg</p><p><b>Đáp số:</b> Lấy ra 0,75 kg</p>",
"hint": "p tỉ lệ m."
},
{
"q": "Bình 40 L chứa 3,96 kg oxygen, chịu được tối đa 60 atm. Ở nhiệt độ nào bình có thể vỡ? (D ở 0 °C, 1 atm: 1,43 kg/m³)",
"en": [
"A 40 L cylinder holds 3.96 kg of O₂ and bursts above 60 atm. At what temperature?",
"",
""
],
"sol": "<p>V<sub>0</sub>=<span class=\"fr\"><span>3,96</span><span>1,43</span></span>≈2,77 m³</p><p>T=<span class=\"fr\"><span>60×0,040×273</span><span>1×2,77</span></span>≈237 K</p><p>t≈−36 °C</p><p><b>Đáp số:</b> Từ khoảng −36 °C trở lên</p>",
"hint": "Quy lượng khí về điều kiện tiêu chuẩn."
},
{
"q": "Bình chứa khí ở 27 °C, 40 atm. Nhiệt độ giảm còn 12 °C và một nửa lượng khí thoát ra. Tính áp suất.",
"en": [
"Gas at 27 °C, 40 atm. T falls to 12 °C and half the gas escapes. Find p.",
"",
""
],
"sol": "<p>p<sub>2</sub>=p<sub>1</sub>×(<span class=\"fr\"><span>n<sub>2</sub></span><span>n<sub>1</sub></span></span>)×(<span class=\"fr\"><span>T<sub>2</sub></span><span>T<sub>1</sub></span></span>)</p><p>p<sub>2</sub>=40×(<span class=\"fr\"><span>1</span><span>2</span></span>)×(<span class=\"fr\"><span>285</span><span>300</span></span>)=19 atm</p><p><b>Đáp số:</b> 19 atm</p>",
"hint": "n giảm còn một nửa."
},
{
"q": "Một lượng khí ở điều kiện tiêu chuẩn có thể tích 2 m³. Nén đẳng nhiệt đến 5·10⁵ Pa (coi p₀ = 10⁵ Pa). Tính thể tích.",
"en": [
"2 m³ of gas at standard pressure is compressed isothermally to 5·10⁵ Pa. Find V.",
"",
""
],
"sol": "<p>V<sub>2</sub>=10<sup>5</sup>×<span class=\"fr\"><span>2</span><span>5·10<sup>5</sup></span></span>=0,4 m³</p><p><b>Đáp số:</b> 0,4 m³</p>",
"hint": "Đẳng nhiệt."
}
],
"quiz": [
{
"q": "Lốp xe để ngoài nắng, thể tích coi không đổi. Quá trình là",
"o": [
"đẳng nhiệt",
"đẳng áp",
"đẳng tích",
"không phải ba loại trên"
],
"a": 2,
"e": "V không đổi.",
"en": [
"A tyre in the sun with fixed volume",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khí trong xi lanh có pit-tông tự do được đun từ từ. Quá trình là",
"o": [
"đẳng áp",
"đẳng tích",
"đẳng nhiệt",
"đoạn nhiệt"
],
"a": 0,
"e": "p không đổi.",
"en": [
"Gas under a free piston is heated",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong hệ (p, T), đường đẳng tích là đường",
"o": [
"hypebol",
"kéo dài qua gốc toạ độ",
"song song trục T",
"song song trục p"
],
"a": 1,
"e": "p/T const.",
"en": [
"An isochor on p–T",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Bình kín xả bớt một nửa khối lượng khí, T không đổi, áp suất",
"o": [
"không đổi",
"tăng 2 lần",
"giảm 2 lần",
"giảm 4 lần"
],
"a": 2,
"e": "p tỉ lệ m.",
"en": [
"Half the gas is released: p",
[
"",
"",
"",
""
],
""
]
},
{
"q": "3 L khí ở 2 atm, 300 K. Thành 1 L, 450 K thì p bằng",
"o": [
"4 atm",
"6 atm",
"3 atm",
"9 atm"
],
"a": 3,
"e": "2×3×1,5.",
"en": [
"3 L, 2 atm, 300 K → 1 L, 450 K",
[
"",
"",
"",
""
],
""
]
}
]
}
],
"test": {
"time": 30,
"qs": [
{
"q": "Hạt khói chuyển động được là do",
"o": [
"nó tự sinh lực",
"trọng lực",
"phân tử không khí va chạm không cân bằng",
"ánh sáng đẩy"
],
"a": 2,
"e": "Va chạm.",
"en": [
"The smoke particle moves because",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi nhiệt độ khí tăng thì",
"o": [
"khối lượng phân tử tăng",
"phân tử ngừng va chạm",
"kích thước phân tử tăng",
"tốc độ trung bình của phân tử tăng"
],
"a": 3,
"e": "Mục 2.",
"en": [
"When temperature rises",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Va chạm giữa phân tử khí lí tưởng và thành bình là",
"o": [
"mềm",
"làm mất động năng",
"làm phân tử dính lại",
"hoàn toàn đàn hồi"
],
"a": 3,
"e": "Giả thiết.",
"en": [
"Wall collisions are",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tốc độ trung bình của ba phân tử 300, 400, 500 m/s là",
"o": [
"300 m/s",
"400 m/s",
"500 m/s",
"1200 m/s"
],
"a": 1,
"e": "1200/3.",
"en": [
"Mean of 300, 400, 500 m/s",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quá trình đẳng nhiệt là quá trình có",
"o": [
"áp suất không đổi",
"nhiệt độ không đổi",
"thể tích không đổi",
"không trao đổi nhiệt"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"Isothermal means",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường đẳng nhiệt trong hệ (p, V) là",
"o": [
"đường thẳng qua gốc",
"đường hypebol",
"đường parabol",
"đường tròn"
],
"a": 1,
"e": "p = const/V.",
"en": [
"An isotherm on p–V is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hai đường đẳng nhiệt của cùng lượng khí: đường ở cao hơn ứng với",
"o": [
"khối lượng nhỏ hơn",
"thể tích không đổi",
"nhiệt độ thấp hơn",
"nhiệt độ cao hơn"
],
"a": 3,
"e": "pV lớn hơn.",
"en": [
"The higher isotherm has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ở độ sâu 10 m trong nước (p₀ ≈ 10⁵ Pa, ρgh ≈ 10⁵ Pa), áp suất tuyệt đối khoảng",
"o": [
"2·10⁵ Pa",
"10⁵ Pa",
"0,5·10⁵ Pa",
"10⁶ Pa"
],
"a": 0,
"e": "p₀ + ρgh.",
"en": [
"Absolute pressure 10 m deep",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hệ thức định luật Charles là",
"o": [
"pV=const",
"<span class=\"fr\"><span>V</span><span>T</span></span>=const",
"VT=const",
"<span class=\"fr\"><span>p</span><span>T</span></span>=const"
],
"a": 1,
"e": "Mục 1.",
"en": [
"Charles’s law",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đẳng áp, T tăng 2 lần thì V",
"o": [
"tăng 2 lần",
"giảm 2 lần",
"không đổi",
"tăng 4 lần"
],
"a": 0,
"e": "Tỉ lệ thuận.",
"en": [
"T doubled, V",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường đẳng áp dốc hơn trong hệ (V, T) ứng với áp suất",
"o": [
"nhỏ hơn",
"lớn hơn",
"bằng 0",
"không xác định"
],
"a": 0,
"e": "V = (nR/p)T.",
"en": [
"A steeper isobar means",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ở 0 °C khí có thể tích V₀. Đẳng áp, ở 273 °C thể tích bằng",
"o": [
"V₀",
"2V₀",
"273V₀",
"V₀/2"
],
"a": 1,
"e": "T gấp đôi.",
"en": [
"V₀ at 0 °C; at 273 °C",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phương trình Clapeyron là",
"o": [
"pV=<span class=\"fr\"><span>RT</span><span>n</span></span>",
"pV=nRT",
"p=nRTV",
"pT=nRV"
],
"a": 1,
"e": "Mục 2.",
"en": [
"Clapeyron equation",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quá trình đẳng tích có",
"o": [
"pT không đổi",
"p tỉ lệ nghịch với T",
"p không đổi",
"p/T không đổi"
],
"a": 3,
"e": "Hệ quả.",
"en": [
"At constant volume",
[
"",
"",
"",
""
],
""
]
},
{
"q": "p, V, T đều tăng 2 lần thì lượng khí",
"o": [
"không đổi",
"tăng 2 lần",
"giảm 2 lần",
"tăng 4 lần"
],
"a": 1,
"e": "n = pV/RT.",
"en": [
"p, V, T all double: the amount of gas",
[
"",
"",
"",
""
],
""
]
},
{
"q": "1 mol khí ở điều kiện tiêu chuẩn (0 °C, 1 atm) chiếm",
"o": [
"22,4 L",
"8,31 L",
"24,8 m³",
"1 L"
],
"a": 0,
"e": "Đã biết.",
"en": [
"Molar volume at STP",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đại lượng μ trong công thức áp suất là",
"o": [
"khối lượng mol",
"số mol",
"mật độ phân tử",
"khối lượng phân tử"
],
"a": 2,
"e": "N/V.",
"en": [
"μ is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hằng số Boltzmann bằng",
"o": [
"8,31 J/K",
"6,02·10²³ J/K",
"9,8 J/K",
"1,38·10⁻²³ J/K"
],
"a": 3,
"e": "R/N<sub>A</sub>.",
"en": [
"Boltzmann constant",
[
"",
"",
"",
""
],
""
]
},
{
"q": "T tăng từ 300 K lên 600 K thì động năng trung bình",
"o": [
"không đổi",
"tăng √2 lần",
"tăng 4 lần",
"tăng 2 lần"
],
"a": 3,
"e": "Tỉ lệ T.",
"en": [
"300 → 600 K: mean KE",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Mật độ phân tử và nhiệt độ đều tăng 2 lần thì áp suất",
"o": [
"tăng 2 lần",
"tăng 4 lần",
"không đổi",
"giảm 2 lần"
],
"a": 1,
"e": "p = μkT.",
"en": [
"μ and T both double: p",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong hệ (V, T), đường đẳng nhiệt là đường thẳng",
"o": [
"qua gốc O",
"song song trục T",
"không tồn tại",
"vuông góc trục T"
],
"a": 3,
"e": "T không đổi.",
"en": [
"An isotherm on V–T is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đun đẳng tích từ 300 K đến 450 K, áp suất từ 2 atm thành",
"o": [
"1,3 atm",
"3 atm",
"4 atm",
"2,5 atm"
],
"a": 1,
"e": "2×1,5.",
"en": [
"300 → 450 K at constant V",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Lực do chênh lệch áp suất Δp lên nắp diện tích S là",
"o": [
"F=Δp S",
"F=<span class=\"fr\"><span>Δp</span><span>S</span></span>",
"F=<span class=\"fr\"><span>S</span><span>Δp</span></span>",
"F=Δp S<sup>2</sup>"
],
"a": 0,
"e": "Định nghĩa áp suất.",
"en": [
"Force from pressure difference",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong hệ (p, V), một đường đẳng áp cắt hai đường đẳng nhiệt T₁, T₂ của cùng một lượng khí tại hai điểm có V₁ < V₂. Khi đó",
"o": [
"T₁ > T₂",
"T₁ < T₂",
"T₁ = T₂",
"không so sánh được"
],
"a": 1,
"e": "V tỉ lệ T.",
"en": [
"With V₁ < V₂ on an isobar",
[
"",
"",
"",
""
],
""
]
}
]
}
},
{
"id": 123,
"grade": 12,
"n": 3,
"color": "#2563eb",
"icon": "🧲",
"title": "Từ trường",
"en": "Magnetic field",
"desc": "Từ trường, lực từ, cảm ứng điện từ, dòng điện xoay chiều, máy biến áp và sóng điện từ.",
"lessons": [
{
"id": "123.1",
"title": "Từ trường",
"sim": null,
"phet": [
[
"Nam châm và la bàn · Magnet and Compass",
"magnet-and-compass",
"Di chuyển la bàn quanh nam châm, vẽ lại đường sức."
],
[
"Nam châm và nam châm điện",
"magnets-and-electromagnets",
"Đổi chiều dòng điện, quan sát cực của ống dây."
]
],
"en": {
"title": "Magnetic field",
"sum": "A magnetic field surrounds magnets and currents and exerts forces on other magnets and currents. Field lines are closed curves whose direction is given by the right-hand grip rule. The field inside a long solenoid is nearly uniform.",
"vocab": [
[
"từ trường",
"magnetic field"
],
[
"nam châm",
"magnet"
],
[
"cực Bắc",
"north pole"
],
[
"cực Nam",
"south pole"
],
[
"đường sức từ",
"magnetic field line"
],
[
"từ phổ",
"field pattern"
],
[
"cảm ứng từ",
"magnetic flux density"
],
[
"tương tác từ",
"magnetic interaction"
],
[
"kim nam châm",
"compass needle"
],
[
"mạt sắt",
"iron filings"
],
[
"ống dây",
"solenoid"
],
[
"dòng điện thẳng",
"straight current"
],
[
"từ trường đều",
"uniform field"
],
[
"lực từ",
"magnetic force"
]
]
},
"goal": "Tương tác từ; từ trường; đường sức từ; quy tắc nắm tay phải.",
"html": "<div class=\"prose\">\n<h3>1. Từ trường</h3><p>Tồn tại quanh nam châm và dòng điện; tác dụng <b>lực từ</b> lên nam châm, dòng điện đặt trong nó.</p>\n<h3>2. Cảm ứng từ</h3><p>B hướng từ cực Nam sang cực Bắc của kim nam châm thử.</p>\n<h3>3. Đường sức từ</h3><p>Khép kín, không cắt nhau; dày ở chỗ mạnh. Dây thẳng: đường tròn; ống dây: đều trong lòng ống. Dùng <b>quy tắc nắm tay phải</b>.</p></div>",
"ex": [
{
"q": "Dây dẫn thẳng đứng, dòng điện đi từ dưới lên. Nhìn từ trên xuống, đường sức từ quay theo chiều nào?",
"en": [
"A vertical wire carries current upwards. Seen from above, which way do the field lines go?",
"",
""
],
"sol": "<p>Nhìn từ trên xuống, dòng điện hướng về phía mắt (đi ra).</p><p>Ngón cái chỉ lên, các ngón khum ngược chiều kim đồng hồ.</p><p><b>Đáp số:</b> Ngược chiều kim đồng hồ</p>",
"hint": "Nhìn ngược chiều dòng điện."
},
{
"q": "Kim nam châm đặt ngay dưới một dây dẫn nằm ngang theo hướng Nam – Bắc, dòng điện chạy từ Nam đến Bắc. Cực Bắc của kim bị lệch về phía nào?",
"en": [
"A wire runs south–north with current towards north. Which way does the north end of a compass below it turn?",
"",
""
],
"sol": "<p>Nắm tay phải, ngón cái chỉ về Bắc: ở phía dưới dây, B hướng về phía Tây.</p><p>Cực Bắc của kim quay về phía Tây (lệch khỏi hướng Bắc).</p><p><b>Đáp số:</b> Lệch về phía Tây</p>",
"hint": "Xét B ngay dưới dây."
},
{
"q": "Ống dây nhìn từ đầu bên trái thấy dòng điện chạy ngược chiều kim đồng hồ. Đầu bên trái là cực gì?",
"en": [
"Seen from its left end, the current in a coil is anticlockwise. What pole is that end?",
"",
""
],
"sol": "<p>Các ngón khum ngược chiều kim đồng hồ thì ngón cái chỉ về phía người nhìn.</p><p>Đường sức đi ra khỏi đầu trái nên đó là cực Bắc.</p><p><b>Đáp số:</b> Cực Bắc (N)</p>",
"hint": "Nắm tay phải cho ống dây."
},
{
"q": "Hai dây dẫn song song mang dòng điện cùng chiều. Chúng hút hay đẩy nhau? Giải thích bằng từ trường.",
"en": [
"Two parallel wires carry currents in the same direction. Attract or repel?",
"",
""
],
"sol": "<p>Ở khoảng giữa hai dây, từ trường do hai dòng ngược chiều nhau nên yếu đi.</p><p>Phía ngoài mạnh hơn, đẩy hai dây vào trong: hai dây hút nhau.</p><p><b>Đáp số:</b> Hút nhau</p>",
"hint": "So sánh từ trường ở giữa hai dây."
},
{
"q": "Tại một điểm có hai từ trường B₁ = 3 mT và B₂ = 4 mT vuông góc nhau. Tính cảm ứng từ tổng hợp.",
"en": [
"Two perpendicular fields of 3 mT and 4 mT act at a point. Find the resultant.",
"",
""
],
"sol": "<p>B=√<span class=\"ov\">B<sub>1</sub><sup>2</sup>+B<sub>2</sub><sup>2</sup></span></p><p>B=√<span class=\"ov\">9+16</span>=5 mT</p><p><b>Đáp số:</b> B = 5 mT</p>",
"hint": "Cộng vectơ vuông góc."
},
{
"q": "Cực Bắc địa từ của Trái Đất nằm gần cực Nam hay cực Bắc địa lí? Vì sao?",
"en": [
"Is Earth’s magnetic north pole near the geographic south or north pole?",
"",
""
],
"sol": "<p>Cực Bắc của kim la bàn chỉ về phía bắc địa lí.</p><p>Kim bị cực Nam của “nam châm Trái Đất” hút, nên gần cực Bắc địa lí là một cực từ Nam.</p><p><b>Đáp số:</b> Gần cực Bắc địa lí là cực Nam của nam châm Trái Đất</p>",
"hint": "Kim la bàn bị cực khác tên hút."
}
],
"quiz": [
{
"q": "Tính chất cơ bản của từ trường là",
"o": [
"làm nóng mọi vật",
"hút mọi kim loại",
"tác dụng lực lên điện tích đứng yên",
"tác dụng lực từ lên nam châm, dòng điện đặt trong nó"
],
"a": 3,
"e": "Mục 1.",
"en": [
"The basic property of a magnetic field",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Để phát hiện từ trường người ta dùng",
"o": [
"kim nam châm thử",
"điện tích thử đứng yên",
"nhiệt kế",
"lực kế đo trọng lượng"
],
"a": 0,
"e": "Kim nam châm.",
"en": [
"A field is detected with",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường sức từ ngoài nam châm thẳng đi",
"o": [
"ra từ cực Nam, vào cực Bắc",
"thẳng ra vô cực ở cả hai đầu",
"ra từ cực Bắc, vào cực Nam",
"song song với trục mọi nơi"
],
"a": 2,
"e": "Quy ước.",
"en": [
"Outside a bar magnet, lines go",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường sức từ của dòng điện thẳng dài là",
"o": [
"đường thẳng song song dây",
"đường thẳng toả ra từ dây",
"hypebol",
"đường tròn đồng tâm quanh dây"
],
"a": 3,
"e": "Hình vẽ.",
"en": [
"Field lines of a straight wire",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong lòng ống dây dài mang dòng điện, từ trường",
"o": [
"gần như đều",
"bằng không",
"toả theo bán kính",
"tròn quanh trục ống"
],
"a": 0,
"e": "Hình ống dây.",
"en": [
"Inside a long solenoid the field is",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "123.2",
"title": "Lực từ. Cảm ứng từ",
"sim": null,
"phet": [
[
"Nam châm và nam châm điện",
"magnets-and-electromagnets",
"Tăng dòng điện, quan sát từ trường mạnh lên."
],
[
"Máy phát điện · Generator",
"generator",
"Đọc số đo B tại nhiều vị trí quanh nam châm."
]
],
"en": {
"title": "Magnetic force and flux density",
"sum": "A current-carrying conductor in a magnetic field experiences a force F = BIL sin α, perpendicular to both the wire and the field; its direction follows the left-hand rule. Flux density B = F/(IL sin α) is measured in tesla.",
"vocab": [
[
"lực từ",
"magnetic force"
],
[
"cảm ứng từ",
"magnetic flux density"
],
[
"tesla",
"tesla"
],
[
"quy tắc bàn tay trái",
"left-hand rule"
],
[
"cường độ dòng điện",
"current"
],
[
"chiều dài đoạn dây",
"length of wire"
],
[
"góc hợp",
"angle"
],
[
"nam châm điện",
"electromagnet"
],
[
"lực kế",
"force meter"
],
[
"biến trở",
"variable resistor"
],
[
"vuông góc",
"perpendicular"
],
[
"song song",
"parallel"
],
[
"tỉ lệ thuận",
"proportional"
],
[
"sai số",
"uncertainty"
]
]
},
"goal": "Quy tắc bàn tay trái; F = BILsinα; đơn vị tesla.",
"html": "<div class=\"prose\">\n<h3>1. Lực từ</h3><p><b>F = BILsinα</b>, vuông góc với dây và B; chiều theo <b>quy tắc bàn tay trái</b>.</p>\n<h3>2. Cảm ứng từ</h3><p>B = F/(ILsinα), đơn vị tesla (T).</p>\n<h3>3. Đo B</h3><p>Đo lực lên khung dây bằng lực kế hoặc cân điện tử.</p></div>",
"ex": [
{
"q": "Đoạn dây dài 1 m mang dòng điện 3 A đặt trong từ trường đều B = 5·10⁻² T, hợp với B góc 60°. Tính lực từ.",
"en": [
"A 1 m wire carrying 3 A makes 60° with B = 5×10⁻² T. Find F.",
"",
""
],
"sol": "<p>F=B I L sin α</p><p>F=5·10<sup>-2</sup>×3×1×sin 60°≈0,13 N</p><p><b>Đáp số:</b> F ≈ 0,13 N</p>",
"hint": "sin 60°."
},
{
"q": "Dây dài 10 cm, dòng 10 A, B = 5·10⁻² T. Khi lực từ bằng 0,043 N thì dây hợp với B góc bao nhiêu?",
"en": [
"L = 10 cm, I = 10 A, B = 0.05 T. For F = 0.043 N, find the angle.",
"",
""
],
"sol": "<p>sin α=<span class=\"fr\"><span>F</span><span>B I L</span></span>=<span class=\"fr\"><span>0,043</span><span>0,05×10×0,1</span></span>=0,86</p><p>α≈60°</p><p><b>Đáp số:</b> Khoảng 60°</p>",
"hint": "Rút sin α."
},
{
"q": "Một dây dài 50 cm có 10¹⁸ electron chạy qua mỗi giây, đặt vuông góc với B = 5 mT. Tính I và F.",
"en": [
"A 50 cm wire passes 10¹⁸ electrons per second, at 90° to B = 5 mT. Find I and F.",
"",
""
],
"sol": "<p>I=n e=10<sup>18</sup>×1,6·10<sup>-19</sup>=0,16 A</p><p>F=B I L=5·10<sup>-3</sup>×0,16×0,5=4·10<sup>-4</sup> N</p><p><b>Đáp số:</b> I = 0,16 A; F = 4·10⁻⁴ N</p>",
"hint": "I = n·e mỗi giây."
},
{
"q": "Thanh MN dài 20 cm, khối lượng 10 g, treo nằm ngang trong từ trường đều B = 0,25 T vuông góc thanh. Dòng điện bằng bao nhiêu thì lực từ cân bằng trọng lực (g = 9,8 m/s²)?",
"en": [
"A 20 cm, 10 g rod is in B = 0.25 T. What current makes the magnetic force balance its weight?",
"",
""
],
"sol": "<p>B I L=m g</p><p>I=<span class=\"fr\"><span>0,01×9,8</span><span>0,25×0,2</span></span>=1,96 A</p><p><b>Đáp số:</b> I = 1,96 A</p>",
"hint": "F = P = mg."
},
{
"q": "Đặt dây dẫn vuông góc với B, I = 2 A, chiều dài trong từ trường 5 cm, lực đo được 0,03 N. Tính B.",
"en": [
"F = 0.03 N on 5 cm of wire carrying 2 A at 90°. Find B.",
"",
""
],
"sol": "<p>B=<span class=\"fr\"><span>F</span><span>I L</span></span>=<span class=\"fr\"><span>0,03</span><span>2×0,05</span></span>=0,3 T</p><p><b>Đáp số:</b> B = 0,3 T</p>",
"hint": "B = F/(IL)."
},
{
"q": "Khung dây vuông cạnh 10 cm, 200 vòng, dòng 0,5 A; một cạnh vuông góc với B = 0,02 T. Tính lực từ lên cạnh đó.",
"en": [
"A square coil (10 cm, 200 turns, 0.5 A) has one side at 90° to B = 0.02 T. Find the force on that side.",
"",
""
],
"sol": "<p>F=N B I L=200×0,02×0,5×0,1=0,2 N</p><p><b>Đáp số:</b> F = 0,2 N</p>",
"hint": "Nhân số vòng."
}
],
"quiz": [
{
"q": "Lực từ lên đoạn dây dẫn có độ lớn",
"o": [
"F=B I L cos α",
"F=B <span class=\"fr\"><span>L</span><span>I</span></span>",
"F=B I L sin α",
"F=I <span class=\"fr\"><span>L</span><span>B</span></span>"
],
"a": 2,
"e": "Định luật Ampe.",
"en": [
"Size of the force",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Lực từ lên dây dẫn đặt song song với đường sức",
"o": [
"bằng không",
"cực đại",
"bằng BIL",
"ngược chiều dòng điện"
],
"a": 0,
"e": "sin 0 = 0.",
"en": [
"Wire parallel to the field",
[
"",
"",
"",
""
],
""
]
},
{
"q": "1 T bằng",
"o": [
"1 N·A/m",
"1 N/(A·m)",
"1 A·m/N",
"1 N·m/A"
],
"a": 1,
"e": "B = F/(IL).",
"en": [
"1 T equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng I gấp đôi, L giảm một nửa thì F",
"o": [
"tăng 4 lần",
"không đổi",
"giảm 2 lần",
"tăng 2 lần"
],
"a": 1,
"e": "F ∝ IL.",
"en": [
"I doubled, L halved",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dòng 4 A, dây 0,5 m vuông góc B = 0,1 T. Lực từ bằng",
"o": [
"2 N",
"0,8 N",
"0,02 N",
"0,2 N"
],
"a": 3,
"e": "0,1×4×0,5.",
"en": [
"F = ?",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "123.3",
"title": "Từ thông. Cảm ứng điện từ",
"sim": null,
"phet": [
[
"Định luật Faraday · Faraday’s Law",
"faradays-law",
"Di chuyển nam châm nhanh, chậm, đứng yên; quan sát vôn kế."
],
[
"Phòng thí nghiệm điện từ Faraday",
"faradays-electromagnetic-lab",
"Đổi số vòng dây và tốc độ nam châm."
]
],
"en": {
"title": "Magnetic flux and induction",
"sum": "Magnetic flux Φ = BS cos α is measured in webers. A changing flux through a closed circuit induces a current whose direction opposes the change (Lenz). Faraday’s law: e = −N ΔΦ/Δt.",
"vocab": [
[
"từ thông",
"magnetic flux"
],
[
"vêbe",
"weber"
],
[
"pháp tuyến",
"normal"
],
[
"cảm ứng điện từ",
"electromagnetic induction"
],
[
"dòng điện cảm ứng",
"induced current"
],
[
"suất điện động cảm ứng",
"induced e.m.f."
],
[
"định luật Lenz",
"Lenz’s law"
],
[
"định luật Faraday",
"Faraday’s law"
],
[
"cuộn dây",
"coil"
],
[
"vòng dây",
"turn"
],
[
"điện kế",
"galvanometer"
],
[
"biến thiên",
"change"
],
[
"tốc độ biến thiên",
"rate of change"
],
[
"chống lại",
"oppose"
]
]
},
"goal": "Φ = BScosα; định luật Lenz; định luật Faraday.",
"html": "<div class=\"prose\">\n<h3>1. Từ thông</h3><p><b>Φ = BScosα</b> (Wb), α là góc giữa B và pháp tuyến.</p>\n<h3>2. Cảm ứng điện từ, định luật Lenz</h3><p>Φ biến thiên thì có dòng cảm ứng; từ trường của nó <b>chống lại</b> sự biến thiên.</p>\n<h3>3. Định luật Faraday</h3><p><b>e = −NΔΦ/Δt</b>; thanh chuyển động: |e| = Blv.</p></div>",
"ex": [
{
"q": "Vòng dây diện tích 40 cm² trong từ trường đều B = 0,1 T, mặt vòng dây hợp với B góc 30°. Tính từ thông.",
"en": [
"A 40 cm² loop whose plane makes 30° with B = 0.1 T. Find the flux.",
"",
""
],
"sol": "<p>Góc giữa pháp tuyến và B là α = 60°.</p><p>Φ=B S cos α=0,1×40·10<sup>-4</sup>×0,5=2·10<sup>-4</sup> Wb</p><p><b>Đáp số:</b> Φ = 2·10⁻⁴ Wb</p>",
"hint": "α là góc giữa B và pháp tuyến."
},
{
"q": "Từ thông qua cuộn dây 100 vòng giảm đều từ 4·10⁻³ Wb xuống 1·10⁻³ Wb trong 0,05 s. Tính độ lớn suất điện động cảm ứng.",
"en": [
"Flux through a 100-turn coil falls from 4 to 1 mWb in 0.05 s. Find the e.m.f.",
"",
""
],
"sol": "<p>|e|=N <span class=\"fr\"><span>|ΔΦ|</span><span>Δt</span></span>=100×<span class=\"fr\"><span>3·10<sup>-3</sup></span><span>0,05</span></span>=6 V</p><p><b>Đáp số:</b> 6 V</p>",
"hint": "N|ΔΦ|/Δt."
},
{
"q": "Cuộn dây 200 vòng, diện tích 25 cm², đặt vuông góc với B. B tăng đều từ 0 đến 0,4 T trong 0,1 s. Tính |e|.",
"en": [
"N = 200, A = 25 cm², B rises from 0 to 0.4 T in 0.1 s. Find |e|.",
"",
""
],
"sol": "<p>|e|=N S <span class=\"fr\"><span>|ΔB|</span><span>Δt</span></span>=200×25·10<sup>-4</sup>×<span class=\"fr\"><span>0,4</span><span>0,1</span></span>=2 V</p><p><b>Đáp số:</b> 2 V</p>",
"hint": "Φ = BS."
},
{
"q": "Cuộn dây ở ví dụ 3 có điện trở 10 Ω, nối kín. Tính cường độ dòng điện cảm ứng và nhiệt lượng toả ra trong 0,1 s.",
"en": [
"The coil above has 10 Ω. Find the current and the heat in 0.1 s.",
"",
""
],
"sol": "<p>i=<span class=\"fr\"><span>|e|</span><span>R</span></span>=<span class=\"fr\"><span>2</span><span>10</span></span>=0,2 A</p><p>Q=R i<sup>2</sup> t=10×0,04×0,1=0,04 J</p><p><b>Đáp số:</b> i = 0,2 A; Q = 0,04 J</p>",
"hint": "i = e/R."
},
{
"q": "Thanh MN dài 0,5 m trượt đều 4 m/s trên hai ray, trong từ trường đều B = 0,2 T vuông góc mặt ray. Tính |e|.",
"en": [
"A 0.5 m rod slides at 4 m/s in B = 0.2 T normal to the rails. Find |e|.",
"",
""
],
"sol": "<p>|e|=B l v=0,2×0,5×4=0,4 V</p><p><b>Đáp số:</b> 0,4 V</p>",
"hint": "e = Blv."
},
{
"q": "Đưa cực Nam của nam châm lại gần một vòng dây kín. Mặt vòng dây phía nam châm là cực gì? Vòng dây bị hút hay đẩy?",
"en": [
"A south pole approaches a loop. What pole faces it? Is the loop attracted or repelled?",
"",
""
],
"sol": "<p>Từ thông tăng nên dòng cảm ứng chống lại: mặt đối diện phải đẩy nam châm ra.</p><p>Mặt đó là cực Nam; vòng dây bị đẩy ra xa.</p><p><b>Đáp số:</b> Cực Nam; bị đẩy</p>",
"hint": "Lenz: chống lại."
}
],
"quiz": [
{
"q": "Từ thông qua diện tích S đặt trong từ trường đều là",
"o": [
"Φ=B S cos α",
"Φ=B S sin α",
"Φ=<span class=\"fr\"><span>B</span><span>S</span></span>",
"Φ=B S tan α"
],
"a": 0,
"e": "α giữa B và n.",
"en": [
"Magnetic flux is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dòng điện cảm ứng xuất hiện trong mạch kín khi",
"o": [
"mạch đặt trong từ trường đều, đứng yên",
"từ thông lớn nhưng không đổi",
"mạch hở",
"từ thông qua mạch biến thiên"
],
"a": 3,
"e": "Faraday.",
"en": [
"A current is induced when",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Định luật Lenz cho biết",
"o": [
"độ lớn của suất điện động",
"điện trở của mạch",
"cảm ứng từ của nam châm",
"chiều của dòng điện cảm ứng"
],
"a": 3,
"e": "Chiều.",
"en": [
"Lenz’s law gives",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đưa nam châm lại gần vòng dây kín, vòng dây sẽ",
"o": [
"hút nam châm",
"không tương tác",
"đẩy nam châm",
"quay tròn mãi"
],
"a": 2,
"e": "Chống lại.",
"en": [
"A magnet approaching a loop",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Từ thông qua mạch giảm đều 0,6 Wb trong 0,2 s. Suất điện động bằng",
"o": [
"0,12 V",
"3 V",
"0,3 V",
"12 V"
],
"a": 1,
"e": "0,6/0,2.",
"en": [
"e.m.f. = ?",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "123.4",
"title": "Máy phát điện xoay chiều",
"sim": null,
"phet": [
[
"Máy phát điện · Generator",
"generator",
"Quay tuabin nhanh hơn, bóng đèn sáng thế nào?"
],
[
"Mạch điện xoay chiều · AC circuit kit",
"circuit-construction-kit-ac",
"Mắc nguồn xoay chiều với điện trở, xem đồ thị u, i."
]
],
"en": {
"title": "AC generators",
"sum": "A coil rotating uniformly in a uniform field produces a sinusoidal e.m.f. with peak NBSω. r.m.s. values are the peak values divided by √2. A generator has a field magnet and an armature; follow electrical safety rules.",
"vocab": [
[
"dòng điện xoay chiều",
"alternating current"
],
[
"máy phát điện",
"generator"
],
[
"phần cảm",
"field magnet"
],
[
"phần ứng",
"armature"
],
[
"rôto",
"rotor"
],
[
"stato",
"stator"
],
[
"vành khuyên",
"slip ring"
],
[
"chổi quét",
"brush"
],
[
"tần số",
"frequency"
],
[
"chu kì",
"period"
],
[
"giá trị cực đại",
"peak value"
],
[
"giá trị hiệu dụng",
"r.m.s. value"
],
[
"pha ban đầu",
"initial phase"
],
[
"độ lệch pha",
"phase difference"
]
]
},
"goal": "Nguyên tắc tạo dòng xoay chiều; giá trị hiệu dụng; an toàn điện.",
"html": "<div class=\"prose\">\n<h3>1. Nguyên tắc</h3><p>Khung quay đều trong từ trường đều: <b>e = NBSω·cos(ωt − π/2)</b>.</p>\n<h3>2. Dòng điện xoay chiều</h3><p>i = I₀cos(ωt + φ); <b>I = I₀/√2</b>, U = U₀/√2.</p>\n<h3>3. Máy phát, an toàn</h3><p>Phần cảm, phần ứng; rôto, stato. Không chạm dây hở, ngắt nguồn khi sửa chữa.</p></div>",
"ex": [
{
"q": "Cho i = 4cos(100πt) A. Tìm I₀, I, f và T.",
"en": [
"i = 4cos(100πt) A. Find I₀, I, f and T.",
"",
""
],
"sol": "<p>I<sub>0</sub>=4 A</p><p>I=<span class=\"fr\"><span>4</span><span>√<span class=\"ov\">2</span></span></span>≈2,83 A</p><p>f=<span class=\"fr\"><span>100π</span><span>2π</span></span>=50 Hz; T=0,02 s</p><p><b>Đáp số:</b> I ≈ 2,83 A; f = 50 Hz</p>",
"hint": "I = I₀/√2; f = ω/2π."
},
{
"q": "Khung 100 vòng, S = 20 cm², quay đều 50 vòng/s trong B = 0,1 T. Tính E₀.",
"en": [
"N = 100, A = 20 cm², 50 rev/s, B = 0.1 T. Find E₀.",
"",
""
],
"sol": "<p>ω=2π×50=100π rad/s</p><p>E<sub>0</sub>=N B S ω=100×0,1×2·10<sup>-3</sup>×100π≈6,28 V</p><p><b>Đáp số:</b> E₀ ≈ 6,28 V</p>",
"hint": "E₀ = NBSω."
},
{
"q": "Với khung ở ví dụ 2, chọn t = 0 khi pháp tuyến cùng chiều B. Viết Φ(t) và e(t).",
"en": [
"With n parallel to B at t = 0, write Φ(t) and e(t).",
"",
""
],
"sol": "<p>Φ=0,02 cos(100πt) Wb</p><p>e=6,28 cos(100πt−<span class=\"fr\"><span>π</span><span>2</span></span>) V</p><p><b>Đáp số:</b> e = 6,28cos(100πt − π/2) V</p>",
"hint": "Φ cực đại lúc t = 0."
},
{
"q": "Điện áp mạng 220 V – 50 Hz. Tính giá trị cực đại và số lần dòng điện đổi chiều trong 1 giây.",
"en": [
"220 V, 50 Hz mains. Find the peak voltage and reversals per second.",
"",
""
],
"sol": "<p>U<sub>0</sub>=220×√<span class=\"ov\">2</span>≈311 V</p><p>Mỗi chu kì đổi chiều 2 lần, 50 chu kì mỗi giây.</p><p><b>Đáp số:</b> 311 V; 100 lần</p>",
"hint": "U₀ = U√2."
},
{
"q": "Điện trở 50 Ω có dòng điện i = 2√(2)·cos(100πt) (A). Tính nhiệt lượng toả ra trong 10 phút.",
"en": [
"A 50 Ω resistor carries i = 2√(2)·cos(100πt) (A). Heat in 10 minutes?",
"",
""
],
"sol": "<p>I=2 A</p><p>Q=R I<sup>2</sup> t=50×4×600=120000 J</p><p><b>Đáp số:</b> 120 kJ</p>",
"hint": "Q = RI²t."
},
{
"q": "Đoạn mạch có u = 100cos(100πt + π/3) V, i = 2cos(100πt + π/6) A. Tính độ lệch pha của u so với i.",
"en": [
"u = 100cos(100πt + π/3), i = 2cos(100πt + π/6). Phase difference?",
"",
""
],
"sol": "<p>φ=<span class=\"fr\"><span>π</span><span>3</span></span>−<span class=\"fr\"><span>π</span><span>6</span></span>=<span class=\"fr\"><span>π</span><span>6</span></span> rad</p><p><b>Đáp số:</b> u sớm pha π/6 so với i</p>",
"hint": "Lấy φ_u − φ_i."
}
],
"quiz": [
{
"q": "Máy phát điện xoay chiều hoạt động dựa trên",
"o": [
"tác dụng nhiệt của dòng điện",
"hiện tượng quang điện",
"lực đàn hồi",
"hiện tượng cảm ứng điện từ"
],
"a": 3,
"e": "Bài 3.",
"en": [
"A generator relies on",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Suất điện động cực đại của khung N vòng quay đều là",
"o": [
"E<sub>0</sub>=N B <span class=\"fr\"><span>S</span><span>ω</span></span>",
"E<sub>0</sub>=N B S ω",
"E<sub>0</sub>=B S <span class=\"fr\"><span>ω</span><span>N</span></span>",
"E<sub>0</sub>=N B S"
],
"a": 1,
"e": "e = −Φ′.",
"en": [
"Peak e.m.f.",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Giá trị hiệu dụng của dòng điện xoay chiều là",
"o": [
"I=I<sub>0</sub> √<span class=\"ov\">2</span>",
"I=<span class=\"fr\"><span>I<sub>0</sub></span><span>2</span></span>",
"I=<span class=\"fr\"><span>I<sub>0</sub></span><span>√<span class=\"ov\">2</span></span></span>",
"I=2 I<sub>0</sub>"
],
"a": 2,
"e": "Định nghĩa.",
"en": [
"r.m.s. current",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dòng điện i = 5cos(120πt) (A) có tần số",
"o": [
"120 Hz",
"60 Hz",
"50 Hz",
"100 Hz"
],
"a": 1,
"e": "120π/2π.",
"en": [
"Frequency of i = 5cos(120πt)",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Điện áp hiệu dụng 220 V có giá trị cực đại gần",
"o": [
"156 V",
"440 V",
"311 V",
"220 V"
],
"a": 2,
"e": "220√2.",
"en": [
"Peak of 220 V r.m.s.",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "123.5",
"title": "Ứng dụng cảm ứng điện từ",
"sim": null,
"phet": [
[
"Định luật Faraday · Faraday’s Law",
"faradays-law",
"Hai cuộn dây: đổi số vòng, so sánh kim vôn kế."
],
[
"Phòng thí nghiệm điện từ Faraday",
"faradays-electromagnetic-lab",
"Thử mục Transformer: đổi số vòng hai cuộn."
]
],
"en": {
"title": "Applications of induction",
"sum": "Transformers use changing flux in a shared core: U₁/U₂ = N₁/N₂. High transmission voltage reduces line losses. Wireless chargers, guitar pickups, induction cookers and eddy-current brakes all use induction.",
"vocab": [
[
"máy biến áp",
"transformer"
],
[
"cuộn sơ cấp",
"primary coil"
],
[
"cuộn thứ cấp",
"secondary coil"
],
[
"lõi thép",
"iron core"
],
[
"tăng áp",
"step-up"
],
[
"hạ áp",
"step-down"
],
[
"hiệu suất",
"efficiency"
],
[
"truyền tải điện",
"power transmission"
],
[
"hao phí",
"power loss"
],
[
"dòng điện Foucault",
"eddy current"
],
[
"sạc không dây",
"wireless charging"
],
[
"bếp từ",
"induction cooker"
],
[
"phanh điện từ",
"electromagnetic brake"
],
[
"cuộn cảm ứng",
"pickup coil"
]
]
},
"goal": "Máy biến áp; truyền tải điện; sạc không dây, ghi ta điện, dòng Foucault.",
"html": "<div class=\"prose\">\n<h3>1. Máy biến áp</h3><p><b>U₁/U₂ = N₁/N₂</b>; lí tưởng: U₁I₁ = U₂I₂. Không đổi tần số, không dùng với một chiều.</p>\n<h3>2. Truyền tải</h3><p>Hao phí R·P²/(U²cos²φ): tăng U để giảm.</p>\n<h3>3. Ứng dụng khác</h3><p>Sạc không dây, ghi ta điện; dòng Foucault (bếp từ, phanh từ).</p></div>",
"ex": [
{
"q": "Máy biến áp có N₁ = 1100 vòng, N₂ = 55 vòng, U₁ = 220 V. Tính U₂.",
"en": [
"N₁ = 1100, N₂ = 55, U₁ = 220 V. Find U₂.",
"",
""
],
"sol": "<p>U<sub>2</sub>=U<sub>1</sub> <span class=\"fr\"><span>N<sub>2</sub></span><span>N<sub>1</sub></span></span>=220×<span class=\"fr\"><span>55</span><span>1100</span></span>=11 V</p><p><b>Đáp số:</b> U₂ = 11 V</p>",
"hint": "Dùng tỉ số số vòng."
},
{
"q": "Máy hạ áp lí tưởng 220 V → 22 V cấp cho tải 44 Ω. Tính dòng điện ở cuộn thứ cấp và sơ cấp.",
"en": [
"An ideal 220 V → 22 V transformer feeds 44 Ω. Find both currents.",
"",
""
],
"sol": "<p>I<sub>2</sub>=<span class=\"fr\"><span>U<sub>2</sub></span><span>R</span></span>=<span class=\"fr\"><span>22</span><span>44</span></span>=0,5 A</p><p>I<sub>1</sub>=I<sub>2</sub> <span class=\"fr\"><span>U<sub>2</sub></span><span>U<sub>1</sub></span></span>=0,05 A</p><p><b>Đáp số:</b> I₂ = 0,5 A; I₁ = 0,05 A</p>",
"hint": "Tính I₂ trước."
},
{
"q": "Truyền công suất 1 MW ở điện áp 10 kV trên đường dây có R = 5 Ω (cos φ = 1). Tính công suất hao phí.",
"en": [
"Send 1 MW at 10 kV over 5 Ω (cos φ = 1). Find the loss.",
"",
""
],
"sol": "<p>I=<span class=\"fr\"><span>P</span><span>U</span></span>=<span class=\"fr\"><span>10<sup>6</sup></span><span>10<sup>4</sup></span></span>=100 A</p><p>P<sub>hp</sub>=R I<sup>2</sup>=5×10<sup>4</sup>=50 kW</p><p><b>Đáp số:</b> 50 kW</p>",
"hint": "Tính I = P/U."
},
{
"q": "Ở ví dụ 3, nếu nâng điện áp lên 100 kV thì hao phí còn bao nhiêu?",
"en": [
"In example 3 raise U to 100 kV. New loss?",
"",
""
],
"sol": "<p>I=10 A</p><p>P<sub>hp</sub>=5×10<sup>2</sup>=500 W</p><p><b>Đáp số:</b> 500 W (giảm 100 lần)</p>",
"hint": "U tăng 10 lần."
},
{
"q": "Cuộn sơ cấp 1000 vòng nối vào ắc quy 12 V, cuộn thứ cấp 100 vòng. Điện áp ra là bao nhiêu khi dòng đã ổn định?",
"en": [
"Primary of 1000 turns on a 12 V battery; secondary 100 turns. Steady output?",
"",
""
],
"sol": "<p>Dòng một chiều không đổi nên từ thông không biến thiên.</p><p><b>Đáp số:</b> 0 V</p>",
"hint": "Từ thông có đổi không?"
},
{
"q": "Máy biến áp thực có hiệu suất 90 %, U₁ = 220 V, I₁ = 2 A, U₂ = 24 V. Tính I₂.",
"en": [
"A 90 % efficient transformer: U₁ = 220 V, I₁ = 2 A, U₂ = 24 V. Find I₂.",
"",
""
],
"sol": "<p>P<sub>2</sub>=0,9×220×2=396 W</p><p>I<sub>2</sub>=<span class=\"fr\"><span>396</span><span>24</span></span>=16,5 A</p><p><b>Đáp số:</b> I₂ = 16,5 A</p>",
"hint": "P₂ = H·P₁."
}
],
"quiz": [
{
"q": "Máy biến áp hoạt động dựa trên",
"o": [
"tác dụng hoá học",
"cảm ứng điện từ",
"hiện tượng quang điện",
"lực Coulomb"
],
"a": 1,
"e": "Faraday.",
"en": [
"A transformer relies on",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Máy tăng áp có",
"o": [
"N₂ < N₁",
"N₂ = N₁",
"N₂ = 0",
"N₂ > N₁"
],
"a": 3,
"e": "U₂ > U₁.",
"en": [
"A step-up transformer has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng điện áp truyền 20 lần thì hao phí",
"o": [
"giảm 20 lần",
"giảm 400 lần",
"tăng 20 lần",
"giảm 40 lần"
],
"a": 1,
"e": "20².",
"en": [
"U × 20: the loss",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Lõi máy biến áp ghép từ nhiều lá thép mỏng cách điện để",
"o": [
"tăng khối lượng",
"tăng điện trở cuộn dây",
"giảm dòng điện Foucault",
"dẫn điện từ sơ cấp sang thứ cấp"
],
"a": 2,
"e": "Giảm hao phí.",
"en": [
"The core is laminated to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đưa dòng điện một chiều không đổi vào cuộn sơ cấp thì cuộn thứ cấp",
"o": [
"có điện áp một chiều",
"không có điện áp",
"có điện áp xoay chiều",
"có điện áp gấp đôi"
],
"a": 1,
"e": "Φ không đổi.",
"en": [
"Steady d.c. on the primary",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "123.6",
"title": "Điện từ trường. Sóng điện từ",
"sim": null,
"phet": [
[
"Nhập môn sóng · Waves Intro",
"waves-intro",
"Đổi tần số, đo bước sóng của sóng ánh sáng."
],
[
"Phòng thí nghiệm điện từ Faraday",
"faradays-electromagnetic-lab",
"Cho dòng xoay chiều vào cuộn dây, quan sát từ trường biến thiên."
]
],
"en": {
"title": "Electromagnetic waves",
"sum": "A changing magnetic field produces a vortex electric field and a changing electric field produces a magnetic field. Together they propagate as transverse electromagnetic waves travelling at c in vacuum; λ = c/f.",
"vocab": [
[
"điện trường",
"electric field"
],
[
"điện trường xoáy",
"induced (vortex) electric field"
],
[
"điện từ trường",
"electromagnetic field"
],
[
"sóng điện từ",
"electromagnetic wave"
],
[
"lan truyền",
"propagate"
],
[
"chân không",
"vacuum"
],
[
"bước sóng",
"wavelength"
],
[
"tần số",
"frequency"
],
[
"tốc độ ánh sáng",
"speed of light"
],
[
"sóng ngang",
"transverse wave"
],
[
"cùng pha",
"in phase"
],
[
"phản xạ",
"reflection"
],
[
"khúc xạ",
"refraction"
],
[
"giao thoa",
"interference"
]
]
},
"goal": "Liên hệ E và B biến thiên; sóng điện từ; λ = c/f.",
"html": "<div class=\"prose\">\n<h3>1. Điện từ trường</h3><p>B biến thiên sinh <b>điện trường xoáy</b>; E biến thiên sinh từ trường.</p>\n<h3>2. Sóng điện từ</h3><p>Sóng ngang, E ⊥ B ⊥ phương truyền, cùng pha; truyền cả chân không.</p>\n<h3>3. Công thức</h3><p><b>λ = c/f</b>, c = 3·10⁸ m/s.</p></div>",
"ex": [
{
"q": "Đài FM phát ở tần số 99,9 MHz. Tính bước sóng.",
"en": [
"An FM station broadcasts at 99.9 MHz. Find the wavelength.",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>c</span><span>f</span></span>=<span class=\"fr\"><span>3·10<sup>8</sup></span><span>99,9·10<sup>6</sup></span></span>≈3,0 m</p><p><b>Đáp số:</b> Khoảng 3,0 m</p>",
"hint": "λ = c/f."
},
{
"q": "Ánh sáng vàng có bước sóng 589 nm trong chân không. Tính tần số.",
"en": [
"Yellow light has λ = 589 nm. Find f.",
"",
""
],
"sol": "<p>f=<span class=\"fr\"><span>c</span><span>λ</span></span>=<span class=\"fr\"><span>3·10<sup>8</sup></span><span>589·10<sup>-9</sup></span></span>≈5,09·10<sup>14</sup> Hz</p><p><b>Đáp số:</b> ≈ 5,09·10¹⁴ Hz</p>",
"hint": "f = c/λ."
},
{
"q": "Tín hiệu từ Trái Đất đến vệ tinh cách 36 000 km mất bao lâu?",
"en": [
"How long does a signal take to a satellite 36 000 km away?",
"",
""
],
"sol": "<p>t=<span class=\"fr\"><span>d</span><span>c</span></span>=<span class=\"fr\"><span>3,6·10<sup>7</sup></span><span>3·10<sup>8</sup></span></span>=0,12 s</p><p><b>Đáp số:</b> 0,12 s</p>",
"hint": "t = d/c."
},
{
"q": "Radar phát xung và nhận tín hiệu phản xạ sau 2·10⁻⁴ s. Tính khoảng cách đến vật.",
"en": [
"A radar echo returns after 2×10⁻⁴ s. How far is the target?",
"",
""
],
"sol": "<p>d=c <span class=\"fr\"><span>t</span><span>2</span></span>=<span class=\"fr\"><span>3·10<sup>8</sup>×2·10<sup>-4</sup></span><span>2</span></span>=3·10<sup>4</sup> m</p><p><b>Đáp số:</b> 30 km</p>",
"hint": "Sóng đi rồi về."
},
{
"q": "Tại một điểm trên phương truyền, E đang cực đại và hướng lên, sóng truyền về phía đông. B hướng về đâu?",
"en": [
"Wave travels east, E up at its maximum. Which way is B?",
"",
""
],
"sol": "<p>E, B và phương truyền theo tam diện thuận: B cực đại, hướng về phía nam.</p><p><b>Đáp số:</b> Phía Nam</p>",
"hint": "Quy tắc tam diện thuận."
},
{
"q": "Sóng điện từ tần số 2,45 GHz trong lò vi sóng có bước sóng bao nhiêu?",
"en": [
"Wavelength of 2.45 GHz microwaves?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>3·10<sup>8</sup></span><span>2,45·10<sup>9</sup></span></span>≈0,122 m</p><p><b>Đáp số:</b> ≈ 12,2 cm</p>",
"hint": "Đổi GHz ra Hz."
}
],
"quiz": [
{
"q": "Nơi có từ trường biến thiên theo thời gian sẽ xuất hiện",
"o": [
"điện trường tĩnh",
"điện tích mới",
"điện trường xoáy",
"trọng trường"
],
"a": 2,
"e": "Maxwell.",
"en": [
"A changing B field produces",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong sóng điện từ, E và B",
"o": [
"ngược pha",
"cùng pha và vuông góc nhau",
"vuông pha",
"cùng phương"
],
"a": 1,
"e": "Mô hình.",
"en": [
"In an EM wave, E and B",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sóng điện từ là sóng",
"o": [
"dọc",
"dừng",
"cơ học",
"ngang"
],
"a": 3,
"e": "E, B ⊥ phương truyền.",
"en": [
"EM waves are",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tốc độ sóng điện từ trong chân không",
"o": [
"340 m/s",
"3·10⁸ m/s",
"1500 m/s",
"3·10⁵ m/s"
],
"a": 1,
"e": "c.",
"en": [
"Speed in vacuum",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sóng tần số 1,5 MHz có bước sóng",
"o": [
"200 m",
"2 m",
"500 m",
"20 m"
],
"a": 0,
"e": "3·10⁸/1,5·10⁶.",
"en": [
"f = 1.5 MHz: λ =",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "123.7",
"title": "Bài tập về từ trường",
"sim": null,
"phet": [
[
"Định luật Faraday · Faraday’s Law",
"faradays-law",
"Dự đoán chiều kim vôn kế trước khi di chuyển nam châm."
],
[
"Máy phát điện · Generator",
"generator",
"Đổi số vòng, diện tích, tốc độ quay; so sánh e.m.f."
]
],
"en": {
"title": "Magnetic field problems",
"sum": "Review of the chapter: force on a current, flux and induced e.m.f., alternating current, transformers and waves, including a balance experiment to measure flux density.",
"vocab": [
[
"định tính",
"qualitative"
],
[
"định lượng",
"quantitative"
],
[
"đồ thị",
"graph"
],
[
"số liệu",
"data"
],
[
"lực từ",
"magnetic force"
],
[
"cảm ứng từ",
"flux density"
],
[
"từ thông",
"flux"
],
[
"suất điện động",
"e.m.f."
],
[
"giá trị hiệu dụng",
"r.m.s. value"
],
[
"cân điện tử",
"electronic balance"
],
[
"nam châm vĩnh cửu",
"permanent magnet"
],
[
"khung dây",
"loop"
],
[
"trục quay",
"rotation axis"
],
[
"trung bình",
"average"
]
]
},
"goal": "Ôn công thức; bài tập định tính, định lượng, thí nghiệm.",
"html": "<div class=\"prose\">\n<h3>1. Công thức</h3><p>F = BILsinα; Φ = NBScosα; |e| = N|ΔΦ|/Δt; I = I₀/√2; U₁/U₂ = N₁/N₂.</p>\n<h3>2. Chiều</h3><p>Bàn tay trái (lực), nắm tay phải (đường sức), Lenz (dòng cảm ứng).</p>\n<h3>3. Thí nghiệm</h3><p>Cân điện tử: F = Δm·g, B = F/(IL).</p></div>",
"ex": [
{
"q": "Đưa cực Bắc của nam châm lại gần một vòng dây kín treo nhẹ. Xác định mặt vòng dây đối diện là cực gì và vòng dây chuyển động thế nào.",
"en": [
"A north pole approaches a hanging loop. Which pole faces it and how does the loop move?",
"",
""
],
"sol": "<p>Từ thông tăng nên B cảm ứng ngược chiều B nam châm.</p><p>Mặt đối diện là cực Bắc: vòng dây bị đẩy ra xa.</p><p><b>Đáp số:</b> Cực Bắc; bị đẩy</p>",
"hint": "Lenz."
},
{
"q": "Dây 10 cm đặt trong B = 5·10⁻² T, dòng 10 A. Tính lực khi dây vuông góc B; với F = 0,043 N thì góc giữa dây và B bằng bao nhiêu?",
"en": [
"L = 10 cm, I = 10 A, B = 0.05 T. Find F at 90°, and the angle for F = 0.043 N.",
"",
""
],
"sol": "<p>F=0,05×10×0,1=0,05 N</p><p>sin α=<span class=\"fr\"><span>0,043</span><span>0,05</span></span>=0,86</p><p>α≈60°</p><p><b>Đáp số:</b> 0,05 N; 60°</p>",
"hint": "sin α = F/Fmax."
},
{
"q": "Cuộn 200 vòng, S = 50 cm², quay đều 25 vòng/s trong B = 0,2 T. Viết Φ(t) qua một vòng và e(t), chọn t = 0 khi n cùng chiều B.",
"en": [
"N = 200, A = 50 cm², 25 rev/s, B = 0.2 T. Write Φ(t) and e(t).",
"",
""
],
"sol": "<p>ω=50π rad/s</p><p>Φ=10<sup>-3</sup> cos(50πt) Wb</p><p>e=200×10<sup>-3</sup>×50π cos(50πt−<span class=\"fr\"><span>π</span><span>2</span></span>)≈31,4 cos(50πt−<span class=\"fr\"><span>π</span><span>2</span></span>) V</p><p><b>Đáp số:</b> e ≈ 31,4cos(50πt − π/2) V</p>",
"hint": "ω = 2πn."
},
{
"q": "Từ thông qua một vòng dây biến thiên: tăng đều từ 0 đến 6 mWb trong 0,2 s, giữ nguyên 0,3 s, rồi giảm đều về 0 trong 0,1 s. Tính |e| từng giai đoạn.",
"en": [
"Flux rises 0 → 6 mWb in 0.2 s, stays 0.3 s, falls to 0 in 0.1 s. Find |e|.",
"",
""
],
"sol": "<p>e<sub>1</sub>=<span class=\"fr\"><span>0,006</span><span>0,2</span></span>=0,03 V</p><p>e<sub>2</sub>=0</p><p>e<sub>3</sub>=<span class=\"fr\"><span>0,006</span><span>0,1</span></span>=0,06 V</p><p><b>Đáp số:</b> 0,03 V; 0; 0,06 V</p>",
"hint": "Độ dốc từng đoạn."
},
{
"q": "Cân điện tử: dây dài 4 cm nằm ngang vuông góc B, khi I = 3 A số chỉ tăng 1,53 g (g = 9,8). Tính B.",
"en": [
"A 4 cm wire carries 3 A; the balance reading rises by 1.53 g. Find B.",
"",
""
],
"sol": "<p>F=Δm g=1,53·10<sup>-3</sup>×9,8≈0,015 N</p><p>B=<span class=\"fr\"><span>F</span><span>I L</span></span>=<span class=\"fr\"><span>0,015</span><span>3×0,04</span></span>≈0,125 T</p><p><b>Đáp số:</b> B ≈ 0,125 T</p>",
"hint": "F = Δm·g."
},
{
"q": "Máy biến áp lí tưởng N₁ = 880, N₂ = 48, U₁ = 220 V cấp cho đèn 12 V – 24 W. Đèn sáng bình thường không? Tính I₁.",
"en": [
"N₁ = 880, N₂ = 48, 220 V feeds a 12 V, 24 W lamp. Normal brightness? Find I₁.",
"",
""
],
"sol": "<p>U<sub>2</sub>=220×<span class=\"fr\"><span>48</span><span>880</span></span>=12 V</p><p>I<sub>1</sub>=<span class=\"fr\"><span>24</span><span>220</span></span>≈0,109 A</p><p><b>Đáp số:</b> Sáng bình thường; I₁ ≈ 0,11 A</p>",
"hint": "Tính U₂ trước."
}
],
"quiz": [
{
"q": "Khung dây có dòng điện đặt sao cho mặt khung vuông góc đường sức của từ trường đều thì lực từ",
"o": [
"không làm khung quay, chỉ có thể làm dãn hoặc nén khung",
"làm khung quay",
"làm khung chuyển động tịnh tiến",
"bằng không trên mỗi cạnh"
],
"a": 0,
"e": "Các lực nằm trong mặt khung.",
"en": [
"A loop with its plane ⊥ to B: forces",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vòng dây 40 cm² trong B = 0,1 T, mặt vòng hợp với B góc 30°. Từ thông là",
"o": [
"3,5·10⁻⁴ Wb",
"4·10⁻⁴ Wb",
"2 Wb",
"2·10⁻⁴ Wb"
],
"a": 3,
"e": "α = 60°.",
"en": [
"Φ = ?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đưa nam châm ra xa vòng dây kín thì vòng dây",
"o": [
"đẩy nam châm",
"đứng yên, không tương tác",
"hút nam châm",
"quay ngược"
],
"a": 2,
"e": "Chống lại Φ giảm.",
"en": [
"A magnet moving away: the loop",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Số chỉ cân tăng khi bật dòng điện chứng tỏ lực từ lên dây hướng",
"o": [
"xuống dưới",
"lên trên",
"sang ngang",
"bằng không"
],
"a": 1,
"e": "Phản lực đè xuống.",
"en": [
"Balance reading rises, so the force on the wire is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dây dẫn không chịu lực từ khi",
"o": [
"song song với đường sức",
"vuông góc đường sức",
"hợp đường sức góc 45°",
"mang dòng điện lớn"
],
"a": 0,
"e": "sin α = 0.",
"en": [
"No force on a wire when",
[
"",
"",
"",
""
],
""
]
}
]
}
],
"test": {
"time": 30,
"qs": [
{
"q": "Từ trường tồn tại ở đâu?",
"o": [
"chỉ quanh nam châm",
"xung quanh nam châm và dòng điện",
"chỉ trong sắt",
"quanh mọi vật đứng yên"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"Where is there a magnetic field?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hướng của cảm ứng từ tại một điểm là hướng",
"o": [
"từ cực Bắc sang cực Nam của kim",
"của dòng điện",
"từ cực Nam sang cực Bắc của kim nam châm thử",
"thẳng đứng"
],
"a": 2,
"e": "Quy ước.",
"en": [
"The direction of B is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phát biểu nào SAI về đường sức từ?",
"o": [
"các đường sức có thể cắt nhau",
"đường sức dày ở chỗ từ trường mạnh",
"qua mỗi điểm vẽ được một đường",
"đường sức của dòng điện khép kín"
],
"a": 0,
"e": "Không cắt nhau.",
"en": [
"Which statement is wrong?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Từ trường đều có các đường sức",
"o": [
"đồng quy",
"song song, cách đều nhau",
"tròn đồng tâm",
"cắt nhau vuông góc"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"A uniform field has lines that are",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của cảm ứng từ là",
"o": [
"weber (Wb)",
"henry (H)",
"vôn (V)",
"tesla (T)"
],
"a": 3,
"e": "SI.",
"en": [
"Unit of B",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phương của lực từ",
"o": [
"vuông góc với dây dẫn và B",
"trùng với B",
"trùng với dòng điện",
"bất kì"
],
"a": 0,
"e": "Quy tắc.",
"en": [
"Direction of the force",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đổi chiều cả dòng điện và cảm ứng từ thì lực từ",
"o": [
"đổi chiều",
"bằng không",
"giữ nguyên chiều",
"tăng gấp đôi"
],
"a": 2,
"e": "Hai lần đổi chiều.",
"en": [
"Reversing both I and B",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong quy tắc bàn tay trái, ngón cái chỉ",
"o": [
"chiều cảm ứng từ",
"chiều dòng điện",
"chiều electron",
"chiều lực từ"
],
"a": 3,
"e": "Quy tắc.",
"en": [
"The thumb shows",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của từ thông là",
"o": [
"tesla (T)",
"henry (H)",
"vêbe (Wb)",
"ampe (A)"
],
"a": 2,
"e": "SI.",
"en": [
"Unit of flux",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Từ thông qua vòng dây bằng 0 khi",
"o": [
"mặt vòng dây vuông góc đường sức",
"mặt vòng dây song song với đường sức",
"B rất lớn",
"vòng dây hình tròn"
],
"a": 1,
"e": "α = 90°.",
"en": [
"Flux is zero when",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Độ lớn suất điện động cảm ứng tỉ lệ với",
"o": [
"độ lớn từ thông",
"tốc độ biến thiên từ thông",
"diện tích mạch",
"điện trở mạch"
],
"a": 1,
"e": "Faraday.",
"en": [
"The e.m.f. is proportional to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vòng dây 0,02 m² vuông góc B = 0,5 T. Từ thông bằng",
"o": [
"0,01 Wb",
"0,1 Wb",
"25 Wb",
"0,04 Wb"
],
"a": 0,
"e": "Φ = BS.",
"en": [
"Φ = ?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vôn kế xoay chiều chỉ giá trị",
"o": [
"hiệu dụng",
"cực đại",
"tức thời",
"trung bình bằng 0"
],
"a": 0,
"e": "Quy ước.",
"en": [
"An AC voltmeter reads",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phần cảm của máy phát điện có nhiệm vụ",
"o": [
"tạo ra suất điện động",
"đưa điện ra ngoài",
"quay tuabin",
"tạo ra từ trường"
],
"a": 3,
"e": "Phân biệt phần ứng.",
"en": [
"The field magnet",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vành khuyên và chổi quét dùng để",
"o": [
"dẫn điện từ khung dây quay ra mạch ngoài",
"làm tăng từ trường",
"đổi điện xoay chiều thành một chiều",
"làm mát máy"
],
"a": 0,
"e": "Cấu tạo.",
"en": [
"Slip rings and brushes",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi mặt khung vuông góc với B, suất điện động",
"o": [
"cực đại",
"bằng nửa cực đại",
"bằng 0",
"không đổi"
],
"a": 2,
"e": "Φ cực đại.",
"en": [
"Plane ⊥ B: e.m.f.",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công thức máy biến áp lí tưởng",
"o": [
"<span class=\"fr\"><span>U<sub>1</sub></span><span>U<sub>2</sub></span></span>=<span class=\"fr\"><span>N<sub>1</sub></span><span>N<sub>2</sub></span></span>",
"<span class=\"fr\"><span>U<sub>1</sub></span><span>U<sub>2</sub></span></span>=<span class=\"fr\"><span>N<sub>2</sub></span><span>N<sub>1</sub></span></span>",
"U<sub>1</sub> U<sub>2</sub>=N<sub>1</sub> N<sub>2</sub>",
"U<sub>1</sub>+U<sub>2</sub>=N<sub>1</sub>+N<sub>2</sub>"
],
"a": 0,
"e": "Mục 1.",
"en": [
"Turns ratio",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Máy biến áp làm thay đổi",
"o": [
"tần số dòng điện",
"công suất (tăng thêm)",
"điện áp và cường độ dòng điện",
"điện áp một chiều"
],
"a": 2,
"e": "Không đổi f.",
"en": [
"A transformer changes",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Để giảm hao phí truyền tải, cách hiệu quả nhất là",
"o": [
"tăng điện áp truyền",
"giảm điện áp truyền",
"tăng chiều dài dây",
"dùng dây sắt nhỏ"
],
"a": 0,
"e": "P<sub>hp</sub> ∝ 1/U².",
"en": [
"To cut line losses",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sạc không dây truyền năng lượng nhờ",
"o": [
"tia lửa điện",
"dòng điện chạy qua không khí",
"sóng âm",
"từ thông biến thiên qua cuộn dây"
],
"a": 3,
"e": "Như máy biến áp.",
"en": [
"Wireless chargers use",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường sức của điện trường xoáy là",
"o": [
"đường thẳng từ điện tích dương",
"đường thẳng song song",
"đường đi ra vô cực",
"đường cong khép kín"
],
"a": 3,
"e": "Khép kín.",
"en": [
"Lines of a vortex E field are",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sóng điện từ là",
"o": [
"điện từ trường lan truyền trong không gian",
"dao động của các phân tử",
"dòng electron bay",
"sóng âm tần số cao"
],
"a": 0,
"e": "Định nghĩa.",
"en": [
"An EM wave is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sóng nào sau đây KHÔNG phải sóng điện từ?",
"o": [
"ánh sáng",
"tia X",
"sóng siêu âm",
"sóng Wi-Fi"
],
"a": 2,
"e": "Siêu âm là sóng cơ.",
"en": [
"Which is not an EM wave?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công thức bước sóng trong chân không",
"o": [
"λ=<span class=\"fr\"><span>c</span><span>f</span></span>",
"λ=<span class=\"fr\"><span>f</span><span>c</span></span>",
"λ=c f",
"λ=<span class=\"fr\"><span>c</span><span>T</span></span>"
],
"a": 0,
"e": "λ = cT.",
"en": [
"Wavelength",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Độ dốc của đồ thị Φ theo t cho biết",
"o": [
"cảm ứng từ",
"suất điện động cảm ứng (trên một vòng)",
"điện trở",
"dòng điện cực đại"
],
"a": 1,
"e": "e = −ΔΦ/Δt.",
"en": [
"The gradient of Φ–t gives",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Cuộn dây quay đều, ω tăng gấp đôi và B giảm một nửa thì E₀",
"o": [
"tăng 2 lần",
"giảm 2 lần",
"không đổi",
"tăng 4 lần"
],
"a": 2,
"e": "E₀ = NBSω.",
"en": [
"ω doubled, B halved: E₀",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dòng điện i = 2cos(100πt) (A) có giá trị hiệu dụng",
"o": [
"1,41 A",
"2 A",
"2,83 A",
"1 A"
],
"a": 0,
"e": "2/√2.",
"en": [
"r.m.s. of 2cos(100πt)",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Máy biến áp có N₁ : N₂ = 5 : 1, U₁ = 220 V thì U₂ bằng",
"o": [
"1100 V",
"220 V",
"22 V",
"44 V"
],
"a": 3,
"e": "220/5.",
"en": [
"N₁:N₂ = 5:1",
[
"",
"",
"",
""
],
""
]
}
]
}
},
{
"id": 124,
"grade": 12,
"n": 4,
"color": "#7c3aed",
"icon": "⚛️",
"title": "Vật lí hạt nhân",
"en": "Nuclear physics",
"desc": "Cấu trúc hạt nhân, năng lượng liên kết, phóng xạ, phân hạch, nhiệt hạch và ứng dụng.",
"lessons": [
{
"id": "124.1",
"title": "Cấu trúc hạt nhân",
"sim": null,
"phet": [
[
"Tán xạ Rutherford · Rutherford scattering",
"rutherford-scattering",
"Đổi năng lượng hạt α và số proton, quan sát quỹ đạo."
],
[
"Đồng vị · Isotopes",
"isotopes-and-atomic-mass",
"Thêm neutron, xem đồng vị bền hay không."
]
],
"en": {
"title": "The structure of the nucleus",
"sum": "Alpha scattering shows that the atom has a tiny, dense, positive nucleus. A nucleus contains Z protons and A minus Z neutrons. Isotopes share Z but differ in A. Its radius grows with the cube root of A.",
"vocab": [
[
"hạt nhân",
"nucleus"
],
[
"proton",
"proton"
],
[
"neutron",
"neutron"
],
[
"nucleon",
"nucleon"
],
[
"số hiệu nguyên tử",
"proton number"
],
[
"số khối",
"nucleon number"
],
[
"đồng vị",
"isotope"
],
[
"tán xạ",
"scattering"
],
[
"hạt alpha",
"alpha particle"
],
[
"đơn vị khối lượng nguyên tử",
"atomic mass unit"
],
[
"điện tích",
"charge"
],
[
"bán kính",
"radius"
],
[
"khối lượng riêng",
"density"
],
[
"lá vàng",
"gold foil"
]
]
},
"goal": "Tán xạ hạt α; proton, neutron; đồng vị; bán kính hạt nhân.",
"html": "<div class=\"prose\">\n<h3>1. Phát hiện hạt nhân</h3><p>Tán xạ hạt α: nguyên tử gần như rỗng, điện tích dương tập trung ở <b>hạt nhân</b>.</p>\n<h3>2. Cấu tạo</h3><p>Hạt nhân X (số khối A, số hiệu Z) gồm Z proton và A − Z neutron. Đồng vị: cùng Z, khác A.</p>\n<h3>3. Khối lượng, kích thước</h3><p>1 amu ≈ 1,66054·10⁻²⁷ kg; R = 1,2·10⁻¹⁵·A<sup>1/3</sup> m.</p></div>",
"ex": [
{
"q": "Hạt nhân ²³⁸₉₂U có bao nhiêu proton, neutron?",
"en": [
"How many protons and neutrons are in ²³⁸₉₂U?",
"",
""
],
"sol": "<p>Z=92</p><p>N=A−Z=238−92=146</p><p><b>Đáp số:</b> 92 proton; 146 neutron</p>",
"hint": "N = A − Z."
},
{
"q": "Tính bán kính hạt nhân ²⁷₁₃Al.",
"en": [
"Find the radius of the ²⁷₁₃Al nucleus.",
"",
""
],
"sol": "<p>R=1,2·10<sup>-15</sup>·27<sup><span class=\"fr\"><span>1</span><span>3</span></span></sup></p><p>R=3,6·10<sup>-15</sup> m</p><p><b>Đáp số:</b> R = 3,6·10⁻¹⁵ m</p>",
"hint": "Căn bậc ba của 27."
},
{
"q": "Trong 1 g cacbon ¹²₆C có bao nhiêu proton? (N<sub>A</sub> = 6,022·10²³ /mol)",
"en": [
"How many protons are in 1 g of ¹²₆C?",
"",
""
],
"sol": "<p>Số mol 1/12; mỗi hạt nhân có 6 proton.</p><p>N<sub>p</sub>=(<span class=\"fr\"><span>1</span><span>12</span></span>)×6,022·10<sup>23</sup>×6≈3,01·10<sup>23</sup></p><p><b>Đáp số:</b> Khoảng 3,01·10²³ proton</p>",
"hint": "Đổi ra mol."
},
{
"q": "Đổi khối lượng proton 1,67262·10⁻²⁷ kg ra amu.",
"en": [
"Convert the proton mass to amu.",
"",
""
],
"sol": "<p>m=<span class=\"fr\"><span>1,67262</span><span>1,66054</span></span>≈1,00728 amu</p><p><b>Đáp số:</b> m ≈ 1,00728 amu</p>",
"hint": "Chia cho 1 amu."
},
{
"q": "Clo tự nhiên gồm 75,8 % ³⁵Cl và 24,2 % ³⁷Cl. Tính khối lượng nguyên tử trung bình (lấy xấp xỉ bằng số khối).",
"en": [
"Natural chlorine: 75.8 % ³⁵Cl, 24.2 % ³⁷Cl. Mean atomic mass?",
"",
""
],
"sol": "<p>M=35×0,758+37×0,242≈35,5 amu</p><p><b>Đáp số:</b> Khoảng 35,5 amu</p>",
"hint": "Trung bình theo tỉ lệ."
},
{
"q": "So sánh bán kính hạt nhân ¹⁹⁷Au và ⁴He.",
"en": [
"Compare the radii of ¹⁹⁷Au and ⁴He.",
"",
""
],
"sol": "<p>R tỉ lệ với căn bậc ba của A.</p><p>(<span class=\"fr\"><span>197</span><span>4</span></span>)<sup><span class=\"fr\"><span>1</span><span>3</span></span></sup>≈3,67</p><p><b>Đáp số:</b> Gấp khoảng 3,67 lần</p>",
"hint": "R tỉ lệ căn bậc ba A."
}
],
"quiz": [
{
"q": "Hạt nhân được cấu tạo từ",
"o": [
"proton và electron",
"proton và neutron",
"neutron và electron",
"chỉ có proton"
],
"a": 1,
"e": "Nucleon.",
"en": [
"A nucleus is made of",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Số neutron của hạt nhân ⁵⁶₂₆Fe là",
"o": [
"30",
"26",
"56",
"82"
],
"a": 0,
"e": "56 − 26.",
"en": [
"Neutrons in ⁵⁶₂₆Fe",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hai hạt nhân đồng vị có cùng",
"o": [
"số neutron",
"số khối",
"số proton",
"khối lượng"
],
"a": 2,
"e": "Cùng Z.",
"en": [
"Isotopes have the same",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Thí nghiệm tán xạ hạt α chứng tỏ",
"o": [
"electron nằm trong hạt nhân",
"nguyên tử đặc đều",
"nguyên tử có hạt nhân nhỏ, mang điện dương",
"neutron mang điện"
],
"a": 2,
"e": "Rutherford.",
"en": [
"Alpha scattering shows",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Bán kính hạt nhân tỉ lệ với",
"o": [
"số khối",
"căn bậc ba của số khối",
"bình phương số khối",
"căn bậc hai của số proton"
],
"a": 1,
"e": "R tỉ lệ với ∛A.",
"en": [
"Nuclear radius is proportional to",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "124.2",
"title": "Phản ứng hạt nhân. Năng lượng liên kết",
"sim": null,
"phet": [
[
"Dựng hạt nhân · Build a nucleus",
"build-a-nucleus",
"Thêm proton, neutron và quan sát hạt nhân bền."
],
[
"Đồng vị · Isotopes",
"isotopes-and-atomic-mass",
"So sánh khối lượng các đồng vị."
]
],
"en": {
"title": "Nuclear reactions and binding energy",
"sum": "Nucleon number and charge are conserved in nuclear reactions. The mass defect times c squared gives the binding energy. Binding energy per nucleon peaks near iron-56, so both fission of heavy nuclei and fusion of light nuclei release energy.",
"vocab": [
[
"phản ứng hạt nhân",
"nuclear reaction"
],
[
"bảo toàn",
"conservation"
],
[
"số khối",
"nucleon number"
],
[
"điện tích",
"charge"
],
[
"độ hụt khối",
"mass defect"
],
[
"năng lượng liên kết",
"binding energy"
],
[
"năng lượng liên kết riêng",
"binding energy per nucleon"
],
[
"phân hạch",
"fission"
],
[
"tổng hợp hạt nhân",
"fusion"
],
[
"phản ứng dây chuyền",
"chain reaction"
],
[
"neutron chậm",
"slow neutron"
],
[
"toả năng lượng",
"release energy"
],
[
"nhiệt độ rất cao",
"very high temperature"
],
[
"lực hạt nhân",
"nuclear force"
]
]
},
"goal": "Bảo toàn số khối, điện tích; độ hụt khối; phân hạch, tổng hợp.",
"html": "<div class=\"prose\">\n<h3>1. Phản ứng hạt nhân</h3><p>Bảo toàn số khối và điện tích.</p>\n<h3>2. Năng lượng liên kết</h3><p>Δm = Zmₚ + (A−Z)mₙ − m; E = Δm·c²; 1 amu ↔ 931,5 MeV.</p>\n<h3>3. Phân hạch, tổng hợp</h3><p>Hạt nặng vỡ ra hoặc hạt nhẹ kết hợp đều toả năng lượng.</p></div>",
"ex": [
{
"q": "Hoàn thành phản ứng ⁴₂He + ¹⁴₇N → ¹⁷₈O + X. X là hạt gì?",
"en": [
"Complete ⁴He + ¹⁴N → ¹⁷O + X.",
"",
""
],
"sol": "<p>A: 4 + 14 = 17 + A nên A = 1.</p><p>Z: 2 + 7 = 8 + Z nên Z = 1.</p><p><b>Đáp số:</b> X là proton ¹₁H</p>",
"hint": "Cân bằng A và Z."
},
{
"q": "Tính năng lượng liên kết của ⁴₂He. Khối lượng theo amu: proton 1,00728; neutron 1,00866; hạt nhân heli 4,00150.",
"en": [
"Find the binding energy of ⁴He.",
"",
""
],
"sol": "<p>Δm=2×1,00728+2×1,00866−4,00150=0,03038 amu</p><p>E=0,03038×931,5≈28,3 MeV</p><p><b>Đáp số:</b> 28,3 MeV; 7,07 MeV/nucleon</p>",
"hint": "Tính Δm trước."
},
{
"q": "Hạt nhân ¹⁶₈O có khối lượng 15,99052 amu. Tính năng lượng liên kết riêng.",
"en": [
"The ¹⁶O nucleus has mass 15.99052 amu. Binding energy per nucleon?",
"",
""
],
"sol": "<p>Δm=8×1,00728+8×1,00866−15,99052=0,13700 amu</p><p>E<sub>r</sub>=<span class=\"fr\"><span>0,137×931,5</span><span>16</span></span>≈7,98 MeV</p><p><b>Đáp số:</b> 7,98 MeV/nucleon</p>",
"hint": "Chia cho 16."
},
{
"q": "Phân hạch hết 1 kg ²³⁵U toả bao nhiêu năng lượng, biết mỗi phân hạch toả 200 MeV?",
"en": [
"Energy from fissioning 1 kg of ²³⁵U at 200 MeV each?",
"",
""
],
"sol": "<p>N=(<span class=\"fr\"><span>1000</span><span>235</span></span>)×6,022·10<sup>23</sup>≈2,56·10<sup>24</sup></p><p>E=N×200×1,6·10<sup>-13</sup>≈8,2·10<sup>13</sup> J</p><p><b>Đáp số:</b> Khoảng 8,2·10¹³ J</p>",
"hint": "Đổi ra số hạt."
},
{
"q": "Khối lượng theo amu: đơteri 2,01355; triti 3,01550; heli 4,00150; neutron 1,00866. Tính năng lượng toả ra của phản ứng D + T.",
"en": [
"Energy released in D + T fusion?",
"",
""
],
"sol": "<p>Δm=2,01355+3,01550−4,00150−1,00866=0,01889 amu</p><p>E=0,01889×931,5≈17,6 MeV</p><p><b>Đáp số:</b> 17,6 MeV</p>",
"hint": "Khối lượng trước trừ sau."
},
{
"q": "²³⁵₉₂U + ¹₀n → ⁹⁵₄₂Mo + ¹³⁹₅₇La + 2 ¹₀n + x e⁻. Tìm x.",
"en": [
"Find the number x of electrons emitted.",
"",
""
],
"sol": "<p>Bảo toàn điện tích: 92 = 42 + 57 − x.</p><p>x=7</p><p><b>Đáp số:</b> x = 7</p>",
"hint": "Bảo toàn điện tích."
}
],
"quiz": [
{
"q": "Đại lượng KHÔNG được bảo toàn trong phản ứng hạt nhân là",
"o": [
"số nucleon",
"điện tích",
"khối lượng nghỉ",
"năng lượng toàn phần"
],
"a": 2,
"e": "Khối lượng nghỉ thay đổi.",
"en": [
"Not conserved",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Độ hụt khối là",
"o": [
"khối lượng electron",
"khối lượng hạt nhân chia A",
"tổng khối lượng proton",
"hiệu giữa tổng khối lượng nucleon và khối lượng hạt nhân"
],
"a": 3,
"e": "Định nghĩa.",
"en": [
"Mass defect is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hạt nhân càng bền khi",
"o": [
"số khối càng lớn",
"năng lượng liên kết riêng càng lớn",
"số neutron càng lớn",
"độ hụt khối bằng 0"
],
"a": 1,
"e": "Năng lượng liên kết riêng.",
"en": [
"A nucleus is more stable when",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phân hạch là phản ứng",
"o": [
"hai hạt nhân nhẹ kết hợp",
"hạt nhân nặng vỡ thành các hạt nhân trung bình",
"hạt nhân phát tia γ",
"electron bị bứt ra"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"Fission is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong lò phản ứng, hệ số nhân neutron được giữ",
"o": [
"k > 1",
"k < 1",
"k = 0",
"k = 1"
],
"a": 3,
"e": "Duy trì ổn định.",
"en": [
"In a reactor k is kept",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "124.3",
"title": "Hiện tượng phóng xạ",
"sim": null,
"phet": [
[
"Dựng hạt nhân · Build a nucleus",
"build-a-nucleus",
"Tạo hạt nhân không bền và xem kiểu phân rã."
],
[
"Đồng vị · Isotopes",
"isotopes-and-atomic-mass",
"Phân biệt đồng vị bền và không bền."
]
],
"en": {
"title": "Radioactivity",
"sum": "Radioactive decay is spontaneous and random. Alpha particles are helium nuclei, beta particles are electrons or positrons, gamma rays are electromagnetic waves. N = N0·2<sup>−t/T</sup> and the activity is H = lambda N. Protect yourself with distance, shielding and short exposure time.",
"vocab": [
[
"phóng xạ",
"radioactivity"
],
[
"phân rã",
"decay"
],
[
"hạt nhân mẹ",
"parent nucleus"
],
[
"hạt nhân con",
"daughter nucleus"
],
[
"tia alpha",
"alpha radiation"
],
[
"tia beta",
"beta radiation"
],
[
"tia gamma",
"gamma radiation"
],
[
"chu kì bán rã",
"half-life"
],
[
"hằng số phóng xạ",
"decay constant"
],
[
"độ phóng xạ",
"activity"
],
[
"becơren",
"becquerel"
],
[
"ngẫu nhiên",
"random"
],
[
"đâm xuyên",
"penetrating"
],
[
"ion hoá",
"ionise"
]
]
},
"goal": "Tia α, β, γ; định luật phóng xạ; độ phóng xạ; an toàn.",
"html": "<div class=\"prose\">\n<h3>1. Ba loại tia</h3><p>α (⁴₂He), β (electron, positron), γ (sóng điện từ).</p>\n<h3>2. Định luật phóng xạ</h3><p>N = N₀·2<sup>−t/T</sup>; λ = ln2/T; H = λN (Bq).</p>\n<h3>3. An toàn</h3><p>Khoảng cách, che chắn, thời gian.</p></div>",
"ex": [
{
"q": "Viết phương trình phân rã α của ²³⁵₉₂U.",
"en": [
"Write the alpha decay of ²³⁵₉₂U.",
"",
""
],
"sol": "<p>²³⁵₉₂U→²³¹₉₀Th+⁴₂He</p><p><b>Đáp số:</b> Hạt nhân con là ²³¹₉₀Th</p>",
"hint": "A − 4, Z − 2."
},
{
"q": "Đồng vị ¹⁵O sau 244 s có 75 % số hạt ban đầu đã phân rã. Tính chu kì bán rã.",
"en": [
"75 % of ¹⁵O has decayed after 244 s. Half-life?",
"",
""
],
"sol": "<p>Còn lại 25 % = (1/2)² nên t = 2T.</p><p>T=<span class=\"fr\"><span>244</span><span>2</span></span>=122 s</p><p><b>Đáp số:</b> T = 122 s</p>",
"hint": "Còn 25 % = hai chu kì."
},
{
"q": "¹⁸F có chu kì bán rã 110 phút. Sau bao lâu lượng ¹⁸F còn 10 %?",
"en": [
"¹⁸F half-life 110 min. When is 10 % left?",
"",
""
],
"sol": "<p>2<sup>−<span class=\"fr\"><span>t</span><span>T</span></span></sup>=0,1</p><p>t=T·log<sub>2</sub>10≈365 phút</p><p><b>Đáp số:</b> Khoảng 365 phút</p>",
"hint": "Lấy log cơ số 2."
},
{
"q": "Liều thuốc chứa ¹⁸F (T = 110 phút) có độ phóng xạ 1,0·10⁸ Bq. Tính số hạt ¹⁸F.",
"en": [
"Activity 1.0×10⁸ Bq of ¹⁸F. Number of nuclei?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>0,693</span><span>110×60</span></span>≈1,05·10<sup>-4</sup> s⁻¹</p><p>N=<span class=\"fr\"><span>H</span><span>λ</span></span>≈9,5·10<sup>11</sup></p><p><b>Đáp số:</b> Khoảng 9,5·10¹¹ hạt</p>",
"hint": "N = H/λ."
},
{
"q": "Radon có T = 3,8 ngày. Sau 11,4 ngày còn lại bao nhiêu phần số hạt ban đầu?",
"en": [
"Radon T = 3.8 d. Fraction left after 11.4 d?",
"",
""
],
"sol": "<p><span class=\"fr\"><span>t</span><span>T</span></span>=<span class=\"fr\"><span>11,4</span><span>3,8</span></span>=3</p><p>N=<span class=\"fr\"><span>N<sub>0</sub></span><span>8</span></span></p><p><b>Đáp số:</b> Còn 1/8</p>",
"hint": "t/T = 3."
},
{
"q": "Mẫu gỗ cổ có tỉ lệ ¹⁴C còn 25 % so với cây sống (T = 5 730 năm). Tính tuổi mẫu.",
"en": [
"A wooden relic has 25 % of the living ¹⁴C level. Age?",
"",
""
],
"sol": "<p>t=2T=11460 năm</p><p><b>Đáp số:</b> Khoảng 11 460 năm</p>",
"hint": "25 % là hai chu kì."
}
],
"quiz": [
{
"q": "Tia α là dòng các hạt",
"o": [
"⁴₂He",
"electron",
"proton",
"photon"
],
"a": 0,
"e": "Hạt nhân helium.",
"en": [
"Alpha rays are",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tia đâm xuyên mạnh nhất là",
"o": [
"α",
"γ",
"β⁻",
"β⁺"
],
"a": 1,
"e": "γ.",
"en": [
"Most penetrating",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong phân rã β⁻, hạt nhân con có",
"o": [
"Z giảm 2, A giảm 4",
"Z giảm 1, A không đổi",
"Z và A không đổi",
"Z tăng 1, A không đổi"
],
"a": 3,
"e": "n → p + e⁻.",
"en": [
"In β⁻ decay the daughter has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hằng số phóng xạ λ và chu kì T liên hệ",
"o": [
"λ = ln 2 / T",
"λ = T ln 2",
"λ = 1 / T²",
"λ = 2T"
],
"a": 0,
"e": "Công thức.",
"en": [
"Relation",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sau thời gian 3T, số hạt còn lại là",
"o": [
"N₀/3",
"N₀/8",
"N₀/6",
"N₀/9"
],
"a": 1,
"e": "(1/2)³.",
"en": [
"After 3T",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "124.4",
"title": "Công nghiệp hạt nhân",
"sim": null,
"phet": [
[
"Dựng hạt nhân · Build a nucleus",
"build-a-nucleus",
"Tìm hạt nhân không bền dùng làm đồng vị."
],
[
"Đồng vị · Isotopes",
"isotopes-and-atomic-mass",
"So sánh các đồng vị."
]
],
"en": {
"title": "The nuclear industry",
"sum": "A nuclear power station uses controlled fission to make steam that drives a turbine. Control rods absorb neutrons. Radiation is used for medical imaging and radiotherapy, plant breeding and food preservation.",
"vocab": [
[
"lò phản ứng",
"reactor"
],
[
"thanh nhiên liệu",
"fuel rod"
],
[
"thanh điều khiển",
"control rod"
],
[
"chất làm chậm",
"moderator"
],
[
"chất tải nhiệt",
"coolant"
],
[
"bộ sinh hơi",
"heat exchanger"
],
[
"tua bin",
"turbine"
],
[
"chất thải phóng xạ",
"radioactive waste"
],
[
"đồng vị đánh dấu",
"tracer"
],
[
"xạ trị",
"radiotherapy"
],
[
"chiếu xạ",
"irradiation"
],
[
"khử trùng",
"sterilisation"
],
[
"đột biến",
"mutation"
],
[
"che chắn",
"shielding"
]
]
},
"goal": "Nhà máy điện hạt nhân; y học hạt nhân; nông nghiệp, thực phẩm.",
"html": "<div class=\"prose\">\n<h3>1. Điện hạt nhân</h3><p>Phân hạch có điều khiển → nhiệt → hơi → tua bin → máy phát.</p>\n<h3>2. Y học</h3><p>Chẩn đoán bằng đồng vị đánh dấu; xạ trị diệt tế bào ung thư.</p>\n<h3>3. Đời sống</h3><p>Tạo giống, đánh dấu phân bón, chiếu xạ thực phẩm.</p></div>",
"ex": [
{
"q": "Nhà máy có công suất điện 1 000 MW, hiệu suất 33 %. Mỗi giây có bao nhiêu phân hạch (mỗi phân hạch 200 MeV = 3,2·10⁻¹¹ J)?",
"en": [
"1000 MW electric, 33 % efficient. Fissions per second?",
"",
""
],
"sol": "<p>P<sub>nhiệt</sub>=<span class=\"fr\"><span>1000</span><span>0,33</span></span>≈3030 MW</p><p>n=<span class=\"fr\"><span>3,03·10<sup>9</sup></span><span>3,2·10<sup>-11</sup></span></span>≈9,5·10<sup>19</sup></p><p><b>Đáp số:</b> Khoảng 9,5·10¹⁹ phân hạch mỗi giây</p>",
"hint": "Tìm công suất nhiệt."
},
{
"q": "Với số liệu ví dụ 1, mỗi ngày nhà máy tiêu thụ bao nhiêu kg ²³⁵U?",
"en": [
"Mass of ²³⁵U used per day?",
"",
""
],
"sol": "<p>N=9,47·10<sup>19</sup>×86400≈8,18·10<sup>24</sup></p><p>m=<span class=\"fr\"><span>N×235</span><span>6,022·10<sup>23</sup></span></span>≈3190 g</p><p><b>Đáp số:</b> Khoảng 3,2 kg</p>",
"hint": "Nhân số giây trong ngày."
},
{
"q": "1 kg ²³⁵U toả 8,2·10¹³ J. Cần đốt bao nhiêu tấn than (2,9·10⁷ J/kg) để có năng lượng đó?",
"en": [
"Coal equivalent of 1 kg of ²³⁵U?",
"",
""
],
"sol": "<p>m=<span class=\"fr\"><span>8,2·10<sup>13</sup></span><span>2,9·10<sup>7</sup></span></span>≈2,8·10<sup>6</sup> kg</p><p><b>Đáp số:</b> Khoảng 2 800 tấn than</p>",
"hint": "Chia cho năng suất toả nhiệt."
},
{
"q": "¹³¹I (T = 8 ngày) dùng điều trị bướu cổ. Sau 24 ngày lượng ¹³¹I còn bao nhiêu phần?",
"en": [
"¹³¹I, T = 8 d. Fraction after 24 d?",
"",
""
],
"sol": "<p><span class=\"fr\"><span>t</span><span>T</span></span>=3</p><p>N=<span class=\"fr\"><span>N<sub>0</sub></span><span>8</span></span></p><p><b>Đáp số:</b> Còn 1/8</p>",
"hint": "t/T = 3."
},
{
"q": "Cường độ bức xạ cách nguồn điểm 1 m là 8 đơn vị. Cách 4 m là bao nhiêu (bỏ qua hấp thụ)?",
"en": [
"Intensity 8 units at 1 m. At 4 m?",
"",
""
],
"sol": "<p>Cường độ tỉ lệ nghịch với bình phương khoảng cách.</p><p>I=<span class=\"fr\"><span>8</span><span>16</span></span>=0,5</p><p><b>Đáp số:</b> 0,5 đơn vị</p>",
"hint": "Tỉ lệ nghịch bình phương."
},
{
"q": "Mỗi 2 cm chì làm cường độ tia γ giảm một nửa. Cần dày bao nhiêu để còn 1/16?",
"en": [
"Half-value thickness 2 cm. Thickness for 1/16?",
"",
""
],
"sol": "<p>1/16 = (1/2)⁴ nên cần 4 lớp.</p><p>d=4×2=8 cm</p><p><b>Đáp số:</b> 8 cm</p>",
"hint": "1/16 là bốn lần giảm nửa."
}
],
"quiz": [
{
"q": "Nhà máy điện hạt nhân hiện nay dùng phản ứng",
"o": [
"tổng hợp hạt nhân",
"phân rã γ",
"phản ứng hoá học",
"phân hạch có điều khiển"
],
"a": 3,
"e": "Phân hạch.",
"en": [
"Power stations use",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Thanh điều khiển trong lò có tác dụng",
"o": [
"sinh neutron",
"hấp thụ neutron",
"làm mát nước",
"phát tia γ"
],
"a": 1,
"e": "Điều chỉnh k.",
"en": [
"Control rods",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ưu điểm của điện hạt nhân là",
"o": [
"không có chất thải",
"không phát thải trực tiếp CO₂",
"chi phí xây dựng rất thấp",
"không cần nước làm mát"
],
"a": 1,
"e": "Phát thải thấp.",
"en": [
"An advantage",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đồng vị đánh dấu dùng trong chẩn đoán nên có",
"o": [
"chu kì bán rã ngắn",
"chu kì bán rã hàng nghìn năm",
"chỉ phát tia α",
"không phóng xạ"
],
"a": 0,
"e": "Giảm liều.",
"en": [
"A diagnostic tracer should have",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Thực phẩm sau khi chiếu xạ γ",
"o": [
"phát tia γ nhiều ngày",
"độc và không ăn được",
"không trở thành chất phóng xạ",
"mất hết dinh dưỡng"
],
"a": 2,
"e": "Chiếu xạ không gây nhiễm.",
"en": [
"Irradiated food",
[
"",
"",
"",
""
],
""
]
}
]
},
{
"id": "124.5",
"title": "Bài tập về vật lí hạt nhân",
"sim": null,
"phet": [
[
"Dựng hạt nhân · Build a nucleus",
"build-a-nucleus",
"Ôn lại cân bằng proton, neutron."
],
[
"Tán xạ Rutherford · Rutherford scattering",
"rutherford-scattering",
"Ôn thí nghiệm phát hiện hạt nhân."
]
],
"en": {
"title": "Nuclear physics problems",
"sum": "Review of the chapter: balancing nuclear equations, binding energy, the decay law, activity and radiation safety.",
"vocab": [
[
"số khối",
"nucleon number"
],
[
"năng lượng liên kết",
"binding energy"
],
[
"chu kì bán rã",
"half-life"
],
[
"độ phóng xạ",
"activity"
],
[
"phân hạch",
"fission"
],
[
"hạt nhân con",
"daughter nucleus"
],
[
"bảo toàn",
"conservation"
],
[
"xạ trị",
"radiotherapy"
],
[
"bảo dưỡng",
"maintenance"
],
[
"mẫu vật",
"sample"
],
[
"tuổi",
"age"
],
[
"che chắn",
"shielding"
],
[
"đồ thị",
"graph"
],
[
"hàm mũ",
"exponential"
]
]
},
"goal": "Ôn công thức; phương trình, năng lượng, phóng xạ.",
"html": "<div class=\"prose\">\n<h3>Công thức cần nhớ</h3><p>Bảo toàn A, Z; E = Δm·931,5 MeV; N = N₀·2<sup>−t/T</sup>; H = λN.</p>\n<h3>Lưu ý</h3><p>Đổi đơn vị thời gian; hạt nhẹ nhận phần lớn động năng.</p></div>",
"ex": [
{
"q": "⁶⁰Co có T = 5,3 năm. Máy xạ trị cần hiệu chỉnh khi độ phóng xạ giảm 7 %. Sau bao lâu phải hiệu chỉnh?",
"en": [
"⁶⁰Co, T = 5.3 y. When has the activity fallen by 7 %?",
"",
""
],
"sol": "<p>2<sup>−<span class=\"fr\"><span>t</span><span>T</span></span></sup>=0,93</p><p>t=T·log<sub>2</sub>(<span class=\"fr\"><span>100</span><span>93</span></span>)≈0,55 năm</p><p><b>Đáp số:</b> Khoảng 6,7 tháng</p>",
"hint": "Lấy log cơ số 2."
},
{
"q": "Với máy trên, nguồn được thay khi độ phóng xạ giảm 50 %. Sau bao lâu phải thay?",
"en": [
"When must the source be replaced (50 % drop)?",
"",
""
],
"sol": "<p>Giảm 50 % đúng bằng một chu kì bán rã.</p><p>t=T=5,3 năm</p><p><b>Đáp số:</b> 5,3 năm</p>",
"hint": "Một chu kì."
},
{
"q": "²³⁵₉₂U hấp thụ neutron, vỡ thành ¹⁴⁰₅₈Ce, ⁹⁴₄₀Zr, x neutron và y electron. Tìm x, y.",
"en": [
"Fission into ¹⁴⁰Ce, ⁹⁴Zr, x neutrons and y electrons. Find x, y.",
"",
""
],
"sol": "<p>235+1=140+94+x → x=2</p><p>92=58+40−y → y=6</p><p><b>Đáp số:</b> x = 2; y = 6</p>",
"hint": "Cân bằng A, Z."
},
{
"q": "1 g ²¹⁰Po (T = 138 ngày) phân rã α thành ²⁰⁶Pb. Sau 276 ngày tạo ra bao nhiêu gam chì?",
"en": [
"1 g of ²¹⁰Po (T = 138 d). Mass of lead after 276 d?",
"",
""
],
"sol": "<p>Sau 2T có 3/4 số hạt Po đã phân rã.</p><p>m=0,75×(<span class=\"fr\"><span>206</span><span>210</span></span>)≈0,74 g</p><p><b>Đáp số:</b> Khoảng 0,74 g</p>",
"hint": "Đã phân rã 3/4."
},
{
"q": "Tính độ phóng xạ của 1 g ²²⁶Ra (T = 1 600 năm; 1 năm = 3,156·10⁷ s).",
"en": [
"Activity of 1 g of ²²⁶Ra?",
"",
""
],
"sol": "<p>N=<span class=\"fr\"><span>6,022·10<sup>23</sup></span><span>226</span></span>≈2,66·10<sup>21</sup></p><p>H=λN≈3,7·10<sup>10</sup> Bq</p><p><b>Đáp số:</b> Khoảng 3,7·10¹⁰ Bq (1 Ci)</p>",
"hint": "H = λN."
},
{
"q": "²²⁶Ra đứng yên phân rã α toả 4,84 MeV (bỏ qua γ). Tính động năng hạt α.",
"en": [
"²²⁶Ra at rest releases 4.84 MeV in α decay. Kinetic energy of α?",
"",
""
],
"sol": "<p>Bảo toàn động lượng: động năng tỉ lệ nghịch với khối lượng.</p><p>W<sub>α</sub>=<span class=\"fr\"><span>4,84×222</span><span>226</span></span>≈4,75 MeV</p><p><b>Đáp số:</b> 4,75 MeV</p>",
"hint": "Bảo toàn động lượng."
}
],
"quiz": [
{
"q": "Số neutron trong ⁶⁰₂₇Co là",
"o": [
"27",
"33",
"60",
"87"
],
"a": 1,
"e": "60 − 27.",
"en": [
"Neutrons in Co-60",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Sau 2 chu kì bán rã, phần đã phân rã là",
"o": [
"25 %",
"50 %",
"100 %",
"75 %"
],
"a": 3,
"e": "1 − 1/4.",
"en": [
"Decayed after 2T",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Muốn đo tuổi cổ vật bằng gỗ người ta dùng",
"o": [
"²³⁵U",
"¹³¹I",
"¹⁴C",
"¹⁸F"
],
"a": 2,
"e": "Cacbon phóng xạ.",
"en": [
"For dating wood",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Năng lượng toả ra trong phản ứng có nguồn gốc từ",
"o": [
"độ giảm khối lượng nghỉ",
"electron lớp vỏ",
"nhiệt độ môi trường",
"liên kết hoá học"
],
"a": 0,
"e": "E = Δmc².",
"en": [
"The released energy comes from",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Mẫu có độ phóng xạ 640 Bq, T = 2 h. Sau 6 h còn",
"o": [
"320 Bq",
"160 Bq",
"80 Bq",
"213 Bq"
],
"a": 2,
"e": "640/8.",
"en": [
"After 6 h",
[
"",
"",
"",
""
],
""
]
}
]
}
],
"test": {
"time": 30,
"qs": [
{
"q": "Trong kí hiệu hạt nhân, Z cho biết",
"o": [
"số neutron",
"số nucleon",
"số electron trong hạt nhân",
"số proton"
],
"a": 3,
"e": "Số hiệu nguyên tử.",
"en": [
"Z is the",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phần lớn hạt α đi thẳng qua lá vàng vì",
"o": [
"nguyên tử gần như rỗng",
"lá vàng không có electron",
"hạt α không mang điện",
"hạt nhân hút hạt α"
],
"a": 0,
"e": "Khoảng trống lớn.",
"en": [
"Most α pass straight because",
[
"",
"",
"",
""
],
""
]
},
{
"q": "1 amu bằng",
"o": [
"khối lượng một proton",
"khối lượng nguyên tử ¹H",
"1/16 khối lượng nguyên tử ¹⁶O",
"1/12 khối lượng nguyên tử ¹²C"
],
"a": 3,
"e": "Định nghĩa.",
"en": [
"1 amu equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hạt nhân có Z = 2, A = 4 là",
"o": [
"helium",
"hydrogen",
"lithium",
"beryllium"
],
"a": 0,
"e": "⁴₂He.",
"en": [
"Z = 2, A = 4 is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hạt X trong ²³⁸₉₂U → ²³⁴₉₀Th + X là",
"o": [
"⁴₂He",
"⁰₋₁e",
"¹₀n",
"¹₁H"
],
"a": 0,
"e": "A = 4, Z = 2.",
"en": [
"X is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "1 amu tương ứng với năng lượng",
"o": [
"931,5 MeV",
"931,5 eV",
"9,315 MeV",
"93,15 MeV"
],
"a": 0,
"e": "E = mc².",
"en": [
"1 amu equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hạt nhân bền nhất nằm ở vùng số khối",
"o": [
"khoảng 4",
"khoảng 120",
"khoảng 56",
"khoảng 238"
],
"a": 2,
"e": "Đỉnh đồ thị.",
"en": [
"Most stable near A",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phản ứng tổng hợp cần nhiệt độ rất cao để",
"o": [
"làm chậm neutron",
"làm hạt nhân mất electron ngoài cùng là đủ",
"giảm năng lượng liên kết",
"hạt nhân thắng lực đẩy điện và lại gần nhau"
],
"a": 3,
"e": "Lực Coulomb.",
"en": [
"Fusion needs high temperature to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tia không bị lệch trong từ trường là",
"o": [
"tia α",
"tia β⁻",
"tia γ",
"tia β⁺"
],
"a": 2,
"e": "γ không mang điện.",
"en": [
"Not deflected",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hiện tượng phóng xạ",
"o": [
"nhanh hơn khi đun nóng",
"chậm hơn khi nén",
"chỉ xảy ra khi bị chiếu sáng",
"không phụ thuộc nhiệt độ, áp suất"
],
"a": 3,
"e": "Tự phát.",
"en": [
"Radioactive decay",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chu kì bán rã là thời gian để",
"o": [
"mọi hạt nhân phân rã",
"một nửa số hạt nhân mẹ phân rã",
"khối lượng mẫu bằng 0",
"hằng số phóng xạ giảm một nửa"
],
"a": 1,
"e": "Định nghĩa.",
"en": [
"Half-life is the time for",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của độ phóng xạ là",
"o": [
"Gy",
"Sv",
"Bq",
"MeV"
],
"a": 2,
"e": "Becquerel.",
"en": [
"Unit of activity",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chất làm chậm dùng để",
"o": [
"giảm số neutron về 0",
"làm nguội tua bin",
"giảm tốc độ neutron",
"che tia α"
],
"a": 2,
"e": "Neutron chậm dễ gây phân hạch.",
"en": [
"The moderator",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Bộ sinh hơi có nhiệm vụ",
"o": [
"truyền nhiệt từ vòng sơ cấp sang nước vòng thứ cấp",
"tạo neutron",
"phát điện trực tiếp",
"chứa chất thải"
],
"a": 0,
"e": "Trao đổi nhiệt.",
"en": [
"The heat exchanger",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nhược điểm lớn của điện hạt nhân là",
"o": [
"phát nhiều khói",
"công suất nhỏ",
"phụ thuộc thời tiết",
"chất thải phóng xạ tồn tại lâu"
],
"a": 3,
"e": "Chất thải.",
"en": [
"A drawback",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Xạ trị dùng tia phóng xạ để",
"o": [
"tạo ảnh quang học",
"làm mát khối u",
"tiêu diệt tế bào ung thư",
"tăng máu"
],
"a": 2,
"e": "Ion hoá phá huỷ tế bào.",
"en": [
"Radiotherapy",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hạt X trong ¹⁴₆C → ¹⁴₇N + X là",
"o": [
"⁰₋₁e",
"⁴₂He",
"⁰₊₁e",
"¹₀n"
],
"a": 0,
"e": "Phân rã β⁻.",
"en": [
"X is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong phân rã α của hạt nhân đứng yên, hạt α và hạt nhân con",
"o": [
"chuyển động cùng chiều",
"chuyển động ngược chiều, động lượng bằng độ lớn",
"có động năng bằng nhau",
"đều đứng yên"
],
"a": 1,
"e": "Bảo toàn động lượng.",
"en": [
"In α decay at rest",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phát biểu đúng về đồng vị",
"o": [
"cùng số neutron",
"cùng số khối",
"khác số proton",
"cùng tính chất hoá học, có thể khác tính phóng xạ"
],
"a": 3,
"e": "Cùng Z.",
"en": [
"About isotopes",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nguồn phù hợp đo độ dày tờ giấy trong sản xuất là nguồn phát",
"o": [
"α",
"neutron",
"không cần nguồn",
"β"
],
"a": 3,
"e": "α bị chặn hoàn toàn, γ xuyên gần hết.",
"en": [
"To gauge paper thickness",
[
"",
"",
"",
""
],
""
]
}
]
}
},
{
"id": 131,
"grade": 12,
"kind": "cd",
"rn": "I",
"color": "#0d9488",
"icon": "🔌",
"title": "Dòng điện xoay chiều",
"en": "Alternating current",
"desc": "Đặc trưng của dòng điện xoay chiều, mạch RLC nối tiếp, máy biến áp và chỉnh lưu.",
"lessons": [
{
"id": "131.1",
"title": "Đặc trưng của dòng điện xoay chiều",
"sim": null,
"phet": [
[
"Mạch xoay chiều · AC circuit kit",
"circuit-construction-kit-ac",
"Lắp nguồn xoay chiều với điện trở, xem đồ thị u và i."
],
[
"Máy phát điện · Generator",
"generator",
"Quay nhanh hơn, quan sát tần số và biên độ thay đổi."
]
],
"en": {
"title": "Characteristics of alternating current",
"sum": "A sinusoidal current is described by its peak value, frequency and phase. Its rms value is the peak divided by the square root of two. The mean power in a resistor is R times the square of the rms current.",
"vocab": [
[
"dòng điện xoay chiều",
"alternating current"
],
[
"điện áp",
"voltage"
],
[
"giá trị tức thời",
"instantaneous value"
],
[
"giá trị cực đại",
"peak value"
],
[
"giá trị hiệu dụng",
"root-mean-square value"
],
[
"chu kì",
"period"
],
[
"tần số",
"frequency"
],
[
"tần số góc",
"angular frequency"
],
[
"pha ban đầu",
"phase constant"
],
[
"cùng pha",
"in phase"
],
[
"điện trở thuần",
"pure resistance"
],
[
"công suất trung bình",
"mean power"
],
[
"đồng hồ đa năng",
"multimeter"
],
[
"máy phát âm tần",
"signal generator"
]
]
},
"goal": "Biểu thức i, u; giá trị hiệu dụng; đo tần số, điện áp; công suất toả nhiệt trên R.",
"html": "<div class=\"prose\"><h3>1. Biểu thức</h3><p>i = I₀cos(ωt + φ<sub>i</sub>), u = U₀cos(ωt + φ<sub>u</sub>).</p><h3>2. Hiệu dụng</h3><p>I = I₀/√2, U = U₀/√2; T = 2π/ω, f = 1/T.</p><h3>3. Công suất trên R</h3><p>P = RI₀²/2 = RI².</p></div>",
"ex": [
{
"q": "Điện áp u = 220√2 cos(100πt) V. Tìm U, U₀, f, T.",
"en": [
"u = 220√2 cos(100πt) V. Find U, U₀, f, T.",
"",
""
],
"sol": "<p>U₀ = 220√2 ≈ 311 V; U = 220 V.</p><p>f=<span class=\"fr\"><span>ω</span><span>2π</span></span>=<span class=\"fr\"><span>100π</span><span>2π</span></span>=50 Hz</p><p>T = 1/f = 0,02 s.</p><p><b>Đáp số:</b> U = 220 V; U₀ ≈ 311 V; f = 50 Hz; T = 0,02 s</p>",
"hint": "Chia cực đại cho √2."
},
{
"q": "Cường độ i = 4 cos(100πt − π/3) A. Tìm I và giá trị của i tại t = 0.",
"en": [
"i = 4 cos(100πt − π/3) A. Find I and i at t = 0.",
"",
""
],
"sol": "<p>I=<span class=\"fr\"><span>4</span><span>√<span class=\"ov\">2</span></span></span>≈2,83 A</p><p>t = 0: i = 4 cos(−π/3) = 2 A.</p><p><b>Đáp số:</b> I ≈ 2,83 A; i(0) = 2 A</p>",
"hint": "Thay t = 0."
},
{
"q": "Điện trở 50 Ω có dòng i = 2 cos(120πt) (A). Tính công suất toả nhiệt trung bình.",
"en": [
"i = 2 cos(120πt) A through 50 Ω. Mean power?",
"",
""
],
"sol": "<p>P=R <span class=\"fr\"><span>I₀<sup>2</sup></span><span>2</span></span></p><p>P = 50 × 2² : 2 = 100 W.</p><p><b>Đáp số:</b> P = 100 W</p>",
"hint": "P = RI₀²/2."
},
{
"q": "Một bếp điện 1100 W dùng ở 220 V (hiệu dụng). Tính I, I₀ và điện trở bếp.",
"en": [
"A 1100 W heater on 220 V rms. Find I, I₀, R.",
"",
""
],
"sol": "<p>I=<span class=\"fr\"><span>P</span><span>U</span></span>=<span class=\"fr\"><span>1100</span><span>220</span></span>=5 A</p><p>I₀ = 5√2 ≈ 7,07 A.</p><p>R=<span class=\"fr\"><span>U</span><span>I</span></span>=44 Ω</p><p><b>Đáp số:</b> I = 5 A; I₀ ≈ 7,07 A; R = 44 Ω</p>",
"hint": "Dùng I = P/U."
},
{
"q": "Bếp ở ví dụ 4 dùng trong 30 phút tiêu thụ bao nhiêu kWh?",
"en": [
"Energy used in 30 minutes, in kWh?",
"",
""
],
"sol": "<p>W=P t=1,1×0,5=0,55 kWh</p><p><b>Đáp số:</b> W = 0,55 kWh</p>",
"hint": "Đổi phút ra giờ, W ra kW."
}
],
"quiz": [
{
"q": "Giá trị hiệu dụng của dòng điện i = I₀cos(ωt) là",
"o": [
"I₀√2",
"I₀/2",
"I₀/√2",
"I₀"
],
"a": 2,
"e": "Định nghĩa.",
"en": [
"The rms current is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tần số của dòng điện i = 2 cos(100πt) A là",
"o": [
"50 Hz",
"100 Hz",
"100π Hz",
"0,02 Hz"
],
"a": 0,
"e": "f = ω/2π.",
"en": [
"Frequency",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Số chỉ của vôn kế xoay chiều cho biết",
"o": [
"điện áp cực đại",
"điện áp tức thời",
"điện áp hiệu dụng",
"điện áp trung bình bằng 0"
],
"a": 2,
"e": "Đồng hồ đo giá trị hiệu dụng.",
"en": [
"An AC voltmeter reads",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong một chu kì, giá trị trung bình của cường độ dòng điện hình sin bằng",
"o": [
"I₀",
"I₀/√2",
"I₀/2",
"0"
],
"a": 3,
"e": "Hai nửa chu kì triệt tiêu.",
"en": [
"Average of a sinusoidal current over a period",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công suất tức thời trên R biến thiên với tần số bằng mấy lần tần số dòng điện?",
"o": [
"1 lần",
"4 lần",
"không đổi theo thời gian",
"2 lần"
],
"a": 3,
"e": "cos² có tần số gấp đôi.",
"en": [
"Frequency of instantaneous power relative to current",
[
"",
"",
"",
""
],
""
]
}
],
"no": 1
},
{
"id": "131.2",
"title": "Đoạn mạch RLC mắc nối tiếp",
"sim": null,
"phet": [
[
"Lắp mạch RLC · AC circuit lab",
"circuit-construction-kit-ac",
"Mắc R, L, C nối tiếp; đổi tần số để tìm cộng hưởng."
],
[
"Định luật Ohm · Ohm’s law",
"ohms-law",
"Ôn lại đường thẳng I theo U với điện trở thuần."
]
],
"en": {
"title": "The series RLC circuit",
"sum": "In a series RLC circuit the impedance is the square root of R squared plus the square of the net reactance. At fixed frequency current is proportional to voltage. Resonance occurs when the two reactances are equal.",
"vocab": [
[
"điện trở",
"resistor"
],
[
"cuộn cảm",
"inductor"
],
[
"tụ điện",
"capacitor"
],
[
"cảm kháng",
"inductive reactance"
],
[
"dung kháng",
"capacitive reactance"
],
[
"tổng trở",
"impedance"
],
[
"độ lệch pha",
"phase difference"
],
[
"cộng hưởng",
"resonance"
],
[
"độ tự cảm",
"inductance"
],
[
"điện dung",
"capacitance"
],
[
"mắc nối tiếp",
"in series"
],
[
"đặc trưng vôn – ampe",
"V–I characteristic"
],
[
"giản đồ vectơ",
"phasor diagram"
],
[
"bộ lọc",
"filter"
]
]
},
"goal": "Tổng trở, định luật Ohm, đặc trưng vôn – ampe, cộng hưởng.",
"html": "<div class=\"prose\"><h3>1. Tổng trở</h3><p>Z = √(R² + (Z<sub>L</sub> − Z<sub>C</sub>)²), Z<sub>L</sub> = ωL, Z<sub>C</sub> = 1/(ωC).</p><h3>2. Đặc trưng vôn – ampe</h3><p>f không đổi: I = U/Z, đường thẳng qua gốc.</p><h3>3. Cộng hưởng</h3><p>Z<sub>L</sub> = Z<sub>C</sub>, f₀ = 1/(2π√(LC)).</p></div>",
"ex": [
{
"q": "Đoạn mạch có R = 30 Ω, Z<sub>L</sub> = 60 Ω, Z<sub>C</sub> = 20 Ω mắc nối tiếp, U = 100 V. Tính Z và I.",
"en": [
"R = 30 Ω, Z<sub>L</sub> = 60 Ω, Z<sub>C</sub> = 20 Ω, U = 100 V. Find Z and I.",
"",
""
],
"sol": "<p>Z=√<span class=\"ov\">30<sup>2</sup>+(60−20)<sup>2</sup></span>=50 Ω</p><p>I=<span class=\"fr\"><span>U</span><span>Z</span></span>=2 A</p><p><b>Đáp số:</b> Z = 50 Ω; I = 2 A</p>",
"hint": "Lấy hiệu cảm kháng, dung kháng rồi cộng vuông góc với R."
},
{
"q": "Ở ví dụ 1, u sớm hay trễ pha hơn i một góc bao nhiêu?",
"en": [
"In example 1, does u lead or lag i, and by how much?",
"",
""
],
"sol": "<p>tan φ=<span class=\"fr\"><span>60−20</span><span>30</span></span>=<span class=\"fr\"><span>4</span><span>3</span></span></p><p>φ ≈ 53°, φ > 0 nên u sớm pha hơn i.</p><p><b>Đáp số:</b> u sớm pha khoảng 53°</p>",
"hint": "Dùng tan φ."
},
{
"q": "Mạch có L = 0,1 H, C = 10 µF. Tính tần số cộng hưởng.",
"en": [
"L = 0.1 H, C = 10 µF. Resonant frequency?",
"",
""
],
"sol": "<p>f<sub>0</sub>=<span class=\"fr\"><span>1</span><span>2π√<span class=\"ov\">LC</span></span></span></p><p>Với L = 0,1 H và C = 10⁻⁵ F: căn bậc hai của LC bằng 10⁻³ s.</p><p>f₀ = 1 : (2π×10⁻³) ≈ 159 Hz.</p><p><b>Đáp số:</b> f₀ ≈ 159 Hz</p>",
"hint": "Đổi µF ra F."
},
{
"q": "Theo bảng đo: U = 6,0 V thì I = 41,8 mA. Tính tổng trở của mạch ở 1000 Hz.",
"en": [
"U = 6.0 V gives I = 41.8 mA. Find Z at 1000 Hz.",
"",
""
],
"sol": "<p>Z=<span class=\"fr\"><span>U</span><span>I</span></span>=<span class=\"fr\"><span>6,0</span><span>0,0418</span></span>≈144 Ω</p><p><b>Đáp số:</b> Z ≈ 144 Ω</p>",
"hint": "Đổi mA ra A."
},
{
"q": "Đo được U<sub>R</sub> = 30 V, U<sub>L</sub> = 80 V, U<sub>C</sub> = 40 V. Tính điện áp hiệu dụng hai đầu mạch.",
"en": [
"U<sub>R</sub> = 30 V, U<sub>L</sub> = 80 V, U<sub>C</sub> = 40 V. Total rms voltage?",
"",
""
],
"sol": "<p>U=√<span class=\"ov\">U<sub>R</sub><sup>2</sup>+(U<sub>L</sub>−U<sub>C</sub>)<sup>2</sup></span></p><p>U = √(30² + 40²) = 50 V.</p><p><b>Đáp số:</b> U = 50 V</p>",
"hint": "Trừ hai điện áp ngược pha trước."
}
],
"quiz": [
{
"q": "Cảm kháng của cuộn cảm được tính bằng",
"o": [
"1/(ωL)",
"ωL",
"ω/L",
"L/ω"
],
"a": 1,
"e": "Z<sub>L</sub> = ωL.",
"en": [
"Inductive reactance",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tổng trở của mạch RLC nối tiếp là",
"o": [
"R+Z<sub>L</sub>+Z<sub>C</sub>",
"√(R² + (Z<sub>L</sub> − Z<sub>C</sub>)²)",
"R+Z<sub>L</sub>−Z<sub>C</sub>",
"√(R² + Z<sub>L</sub>² + Z<sub>C</sub>²)"
],
"a": 1,
"e": "Cộng vectơ.",
"en": [
"Impedance",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi tần số không đổi, đường đặc trưng vôn – ampe của mạch RLC là",
"o": [
"đường parabol",
"đường hình sin",
"đường nằm ngang",
"đường thẳng qua gốc toạ độ"
],
"a": 3,
"e": "I = U/Z.",
"en": [
"At fixed f the V–I graph is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Mạch có Z<sub>L</sub> > Z<sub>C</sub> thì",
"o": [
"u trễ pha hơn i",
"u cùng pha i",
"u sớm pha hơn i",
"u ngược pha i"
],
"a": 2,
"e": "tan φ > 0.",
"en": [
"If Z<sub>L</sub> > Z<sub>C</sub>",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng tần số thì cảm kháng và dung kháng lần lượt",
"o": [
"tăng và giảm",
"giảm và tăng",
"cùng tăng",
"cùng giảm"
],
"a": 0,
"e": "Z<sub>L</sub> ∝ f, Z<sub>C</sub> ∝ 1/f.",
"en": [
"As f increases",
[
"",
"",
"",
""
],
""
]
}
],
"no": 2
},
{
"id": "131.3",
"title": "Máy biến áp và truyền tải điện năng",
"sim": null,
"phet": [
[
"Phòng thí nghiệm Faraday · Faraday’s lab",
"faradays-electromagnetic-lab",
"Mục máy biến áp: đổi số vòng, quan sát đèn sáng."
],
[
"Định luật Faraday · Faraday’s law",
"faradays-law",
"Đưa nam châm qua cuộn dây để thấy suất điện động cảm ứng."
]
],
"en": {
"title": "Transformers and power transmission",
"sum": "A transformer uses electromagnetic induction to change an alternating voltage in the ratio of the turns. Power lines run at high voltage because the loss RI squared falls with the square of the voltage.",
"vocab": [
[
"máy biến áp",
"transformer"
],
[
"cuộn sơ cấp",
"primary coil"
],
[
"cuộn thứ cấp",
"secondary coil"
],
[
"lõi thép",
"iron core"
],
[
"số vòng dây",
"number of turns"
],
[
"cảm ứng điện từ",
"electromagnetic induction"
],
[
"từ thông",
"magnetic flux"
],
[
"máy tăng áp",
"step-up transformer"
],
[
"máy hạ áp",
"step-down transformer"
],
[
"truyền tải điện năng",
"power transmission"
],
[
"hao phí",
"power loss"
],
[
"đường dây cao áp",
"high-voltage line"
],
[
"hiệu suất",
"efficiency"
],
[
"dòng điện xoáy",
"eddy current"
]
]
},
"goal": "Cấu tạo, nguyên tắc máy biến áp; truyền tải điện năng và giảm hao phí.",
"html": "<div class=\"prose\"><h3>1. Máy biến áp</h3><p>U₁/U₂ = N₁/N₂; lí tưởng: U₁I₁ = U₂I₂.</p><h3>2. Hao phí</h3><p>ΔP = RP²/U².</p><h3>3. Vai trò</h3><p>Tăng áp khi truyền, hạ áp khi dùng.</p></div>",
"ex": [
{
"q": "Máy biến áp có N₁ = 1000 vòng, N₂ = 50 vòng, U₁ = 220 V. Tính U₂.",
"en": [
"N₁ = 1000, N₂ = 50, U₁ = 220 V. Find U₂.",
"",
""
],
"sol": "<p><span class=\"fr\"><span>U₂</span><span>U₁</span></span>=<span class=\"fr\"><span>N₂</span><span>N₁</span></span></p><p>U₂ = 220 × 50 : 1000 = 11 V.</p><p><b>Đáp số:</b> U₂ = 11 V (hạ áp)</p>",
"hint": "Nhân U₁ với tỉ số vòng."
},
{
"q": "Máy ở ví dụ 1 cấp cho tải dòng 2 A, coi là lí tưởng. Tính cường độ dòng sơ cấp.",
"en": [
"The load in example 1 draws 2 A. Primary current?",
"",
""
],
"sol": "<p><span class=\"fr\"><span>I₁</span><span>I₂</span></span>=<span class=\"fr\"><span>N₂</span><span>N₁</span></span></p><p>I₁ = 2 × 50 : 1000 = 0,1 A.</p><p><b>Đáp số:</b> I₁ = 0,1 A</p>",
"hint": "Cường độ tỉ lệ nghịch số vòng."
},
{
"q": "Truyền 1,0 MW ở điện áp 10 kV trên đường dây điện trở 5 Ω (cos φ = 1). Tính hao phí và hiệu suất.",
"en": [
"1.0 MW at 10 kV through 5 Ω. Loss and efficiency?",
"",
""
],
"sol": "<p>I=<span class=\"fr\"><span>P</span><span>U</span></span>=<span class=\"fr\"><span>10<sup>6</sup></span><span>10<sup>4</sup></span></span>=100 A</p><p>ΔP=R I<sup>2</sup>=5×100<sup>2</sup>=50000 W</p><p>H = (1000 − 50) : 1000 = 95 %.</p><p><b>Đáp số:</b> ΔP = 50 kW; H = 95 %</p>",
"hint": "Tính I trước."
},
{
"q": "Vẫn bài trên nhưng truyền ở 100 kV. Hao phí là bao nhiêu?",
"en": [
"Same line at 100 kV. Loss?",
"",
""
],
"sol": "<p>I = 10⁶ : 10⁵ = 10 A</p><p>ΔP = 5 × 10² = 500 W, giảm 100 lần.</p><p><b>Đáp số:</b> ΔP = 0,50 kW</p>",
"hint": "U tăng 10 lần."
},
{
"q": "Trạm tăng áp đổi 20 kV thành 500 kV, cuộn sơ cấp 400 vòng. Tính số vòng cuộn thứ cấp.",
"en": [
"Step 20 kV up to 500 kV with N₁ = 400. N₂?",
"",
""
],
"sol": "<p><span class=\"fr\"><span>N₂</span><span>N₁</span></span>=<span class=\"fr\"><span>U₂</span><span>U₁</span></span></p><p>N₂ = 400 × 500 : 20 = 10000 vòng.</p><p><b>Đáp số:</b> N₂ = 10000 vòng</p>",
"hint": "Tỉ số 25."
}
],
"quiz": [
{
"q": "Máy biến áp hoạt động dựa trên hiện tượng",
"o": [
"cảm ứng điện từ",
"quang điện",
"nhiệt điện",
"điện phân"
],
"a": 0,
"e": "Từ thông biến thiên.",
"en": [
"A transformer is based on",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Máy tăng áp có",
"o": [
"N₂ > N₁",
"N₂ < N₁",
"N₂ = N₁",
"không cần cuộn thứ cấp"
],
"a": 0,
"e": "U₂ > U₁.",
"en": [
"A step-up transformer has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đặt điện áp một chiều không đổi vào cuộn sơ cấp thì ở cuộn thứ cấp",
"o": [
"có điện áp một chiều lớn hơn",
"không có điện áp",
"có điện áp xoay chiều",
"có điện áp bằng điện áp vào"
],
"a": 1,
"e": "Từ thông không biến thiên.",
"en": [
"With steady d.c. on the primary",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Máy lí tưởng, điện áp tăng 5 lần thì cường độ dòng điện",
"o": [
"tăng 5 lần",
"giảm 5 lần",
"giảm 25 lần",
"không đổi"
],
"a": 1,
"e": "Công suất bảo toàn.",
"en": [
"If V rises ×5, the current",
[
"",
"",
"",
""
],
""
]
},
{
"q": "N₁ = 500, N₂ = 100, U₁ = 100 V thì U₂ bằng",
"o": [
"500 V",
"100 V",
"20 V",
"5 V"
],
"a": 2,
"e": "100 × 100 : 500.",
"en": [
"U₂ = ?",
[
"",
"",
"",
""
],
""
]
}
],
"no": 3
},
{
"id": "131.4",
"title": "Chỉnh lưu dòng điện xoay chiều",
"sim": null,
"phet": [
[
"Mạch ảo như thật · Virtual lab",
"circuit-construction-kit-ac-virtual-lab",
"Mắc nguồn xoay chiều, điện trở, tụ; đo điện áp và xem đồ thị."
],
[
"Lắp mạch · Circuit construction kit",
"circuit-construction-kit-ac",
"Nhắc lại cách mắc nguồn xoay chiều với điện trở và tụ."
]
],
"en": {
"title": "Rectification of alternating current",
"sum": "A diode conducts in one direction. One diode gives half-wave rectification, a bridge of four gives full-wave rectification, and a capacitor smooths the output.",
"vocab": [
[
"diode bán dẫn",
"semiconductor diode"
],
[
"anode",
"anode"
],
[
"cathode",
"cathode"
],
[
"phân cực thuận",
"forward bias"
],
[
"phân cực ngược",
"reverse bias"
],
[
"chuyển tiếp p–n",
"p–n junction"
],
[
"chỉnh lưu",
"rectification"
],
[
"nửa chu kì",
"half-wave"
],
[
"cả chu kì",
"full-wave"
],
[
"mạch cầu",
"bridge circuit"
],
[
"dòng một chiều",
"direct current"
],
[
"tụ lọc",
"smoothing capacitor"
],
[
"độ gợn",
"ripple"
],
[
"bộ sạc",
"charger"
]
]
},
"goal": "Diode, đặc trưng I – U, chỉnh lưu nửa chu kì và cả chu kì, lọc.",
"html": "<div class=\"prose\"><h3>1. Diode</h3><p>Dẫn điện một chiều, anode → cathode.</p><h3>2. Chỉnh lưu</h3><p>Một diode: nửa chu kì; cầu 4 diode: cả chu kì.</p><h3>3. Lọc</h3><p>Tụ song song với tải làm giảm độ gợn.</p></div>",
"ex": [
{
"q": "Mạch cầu nối với nguồn u = 6cos(100πt) (V). Điện áp ra nhấp nhô với tần số bao nhiêu?",
"en": [
"u = 6cos(100πt) V through a bridge. Ripple frequency?",
"",
""
],
"sol": "<p>f nguồn = 50 Hz.</p><p>Mỗi chu kì có hai xung: f ra = 100 Hz.</p><p><b>Đáp số:</b> 100 Hz</p>",
"hint": "Mỗi chu kì hai xung."
},
{
"q": "Chỉnh lưu nửa chu kì với diode lí tưởng, U₀ = 6 V, R = 100 Ω. Tính cường độ dòng cực đại.",
"en": [
"Ideal diode, U₀ = 6 V, R = 100 Ω. Peak current?",
"",
""
],
"sol": "<p>I<sub>0</sub>=<span class=\"fr\"><span>U<sub>0</sub></span><span>R</span></span>=<span class=\"fr\"><span>6</span><span>100</span></span>=0,06 A</p><p><b>Đáp số:</b> I₀ = 60 mA</p>",
"hint": "Định luật Ohm cho giá trị cực đại."
},
{
"q": "Ở ví dụ 2, tính công suất trung bình trên R khi chỉnh lưu nửa chu kì.",
"en": [
"Mean power in R for half-wave rectification?",
"",
""
],
"sol": "<p>Chỉ có dòng trong nửa chu kì.</p><p>P=<span class=\"fr\"><span>U₀<sup>2</sup></span><span>4R</span></span>=<span class=\"fr\"><span>36</span><span>400</span></span>=0,09 W</p><p><b>Đáp số:</b> P = 0,09 W</p>",
"hint": "Một nửa công suất so với xoay chiều."
},
{
"q": "Thay bằng mạch cầu lí tưởng thì công suất trung bình trên R bằng bao nhiêu?",
"en": [
"With an ideal bridge, mean power?",
"",
""
],
"sol": "<p>Cả hai nửa chu kì đều có dòng.</p><p>P=<span class=\"fr\"><span>U₀<sup>2</sup></span><span>2R</span></span>=<span class=\"fr\"><span>36</span><span>200</span></span>=0,18 W</p><p><b>Đáp số:</b> P = 0,18 W, gấp đôi</p>",
"hint": "Cả hai nửa chu kì."
},
{
"q": "Mỗi diode thực sụt áp 0,7 V khi dẫn. Với mạch cầu và U₀ = 6 V, điện áp ra cực đại là bao nhiêu?",
"en": [
"Each diode drops 0.7 V. Peak output of the bridge?",
"",
""
],
"sol": "<p>Dòng luôn qua hai diode nối tiếp.</p><p>U ra cực đại = 6 − 2×0,7 = 4,6 V.</p><p><b>Đáp số:</b> 4,6 V</p>",
"hint": "Trừ sụt áp hai diode."
}
],
"quiz": [
{
"q": "Diode bán dẫn cho dòng điện đi theo chiều",
"o": [
"cathode sang anode",
"cả hai chiều như nhau",
"anode sang cathode",
"không chiều nào"
],
"a": 2,
"e": "Tính chỉnh lưu.",
"en": [
"A diode conducts from",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi phân cực ngược, dòng qua diode",
"o": [
"rất lớn",
"bằng dòng thuận",
"đổi chiều liên tục",
"rất nhỏ, gần bằng 0"
],
"a": 3,
"e": "Theo bảng đo.",
"en": [
"In reverse bias the current",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Mạch chỉnh lưu nửa chu kì cần ít nhất",
"o": [
"2 tụ điện",
"4 diode",
"1 diode",
"không cần diode"
],
"a": 2,
"e": "Một diode nối tiếp tải.",
"en": [
"Half-wave needs at least",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nguồn 50 Hz sau chỉnh lưu cả chu kì có tần số nhấp nhô",
"o": [
"100 Hz",
"50 Hz",
"25 Hz",
"200 Hz"
],
"a": 0,
"e": "Gấp đôi.",
"en": [
"Ripple frequency after full-wave",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tụ lọc có điện dung lớn hơn thì độ gợn",
"o": [
"nhỏ hơn",
"lớn hơn",
"không đổi",
"gấp đôi"
],
"a": 0,
"e": "Phóng điện chậm hơn.",
"en": [
"With a larger capacitor the ripple",
[
"",
"",
"",
""
],
""
]
}
],
"no": 4
}
],
"test": {
"time": 20,
"qs": [
{
"q": "Điện áp u = 120√2 cos(100πt) V có giá trị hiệu dụng là",
"o": [
"170 V",
"120 V",
"240 V",
"100 V"
],
"a": 1,
"e": "U = U₀/√2.",
"en": [
"rms voltage",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chu kì của điện lưới Việt Nam (50 Hz) là",
"o": [
"0,01 s",
"50 s",
"0,02 s",
"0,2 s"
],
"a": 2,
"e": "T = 1/f.",
"en": [
"Period of 50 Hz mains",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đoạn mạch chỉ có điện trở thuần thì u so với i",
"o": [
"cùng pha",
"sớm pha π/2",
"trễ pha π/2",
"ngược pha"
],
"a": 0,
"e": "u = Ri.",
"en": [
"For a resistor, u is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công suất toả nhiệt trung bình trên R khi có dòng cực đại I₀ là",
"o": [
"RI₀²",
"RI₀²/2",
"2RI₀²",
"RI₀/√2"
],
"a": 1,
"e": "P = RI².",
"en": [
"Mean power in R",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dòng điện i = 3 cos(100πt + π/6) A có pha ban đầu là",
"o": [
"100π rad",
"π/6 rad",
"3 rad",
"−π/6 rad"
],
"a": 1,
"e": "Đọc từ biểu thức.",
"en": [
"Phase constant",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dung kháng của tụ điện được tính bằng",
"o": [
"ωC",
"C/ω",
"1/(ωC)",
"ω/C"
],
"a": 2,
"e": "Z<sub>C</sub> = 1/(ωC).",
"en": [
"Capacitive reactance",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đơn vị của tổng trở là",
"o": [
"henry",
"fara",
"ôm",
"vôn"
],
"a": 2,
"e": "Giống điện trở.",
"en": [
"Unit of impedance",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Điều kiện cộng hưởng là",
"o": [
"Z<sub>L</sub> = Z<sub>C</sub>",
"R = Z<sub>L</sub>",
"R = Z<sub>C</sub>",
"Z<sub>L</sub> = 2Z_C"
],
"a": 0,
"e": "ω²LC = 1.",
"en": [
"Resonance condition",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi cộng hưởng, tổng trở của mạch bằng",
"o": [
"0",
"Z<sub>L</sub>",
"2R",
"R"
],
"a": 3,
"e": "Phần kháng triệt tiêu.",
"en": [
"At resonance Z equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đoạn mạch chỉ có tụ điện thì u so với i",
"o": [
"sớm pha π/2",
"trễ pha π/2",
"cùng pha",
"ngược pha"
],
"a": 1,
"e": "u<sub>C</sub> trễ pha.",
"en": [
"Pure capacitor",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Máy biến áp KHÔNG làm thay đổi đại lượng nào?",
"o": [
"điện áp hiệu dụng",
"cường độ hiệu dụng",
"điện áp cực đại",
"tần số"
],
"a": 3,
"e": "Cùng tần số.",
"en": [
"It does not change the",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Lõi máy biến áp ghép từ lá thép cách điện để",
"o": [
"tăng điện trở cuộn dây",
"đổi tần số",
"giảm dòng điện xoáy",
"cho đẹp"
],
"a": 2,
"e": "Giảm hao phí nhiệt.",
"en": [
"Laminations are used to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công suất hao phí trên đường dây tính bằng",
"o": [
"RU²/P²",
"RP²/U²",
"UI",
"P/(RU)"
],
"a": 1,
"e": "I = P/U.",
"en": [
"Line loss",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng điện áp truyền tải lên 20 lần thì hao phí giảm",
"o": [
"20 lần",
"40 lần",
"400 lần",
"không đổi"
],
"a": 2,
"e": "Tỉ lệ nghịch U².",
"en": [
"Voltage ×20: loss falls by",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ở nơi tiêu thụ cần dùng",
"o": [
"máy tăng áp",
"bộ chỉnh lưu",
"tụ điện",
"máy hạ áp"
],
"a": 3,
"e": "Đưa về 220 V.",
"en": [
"Near consumers we use",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phân cực thuận là khi",
"o": [
"anode nối cực âm của nguồn",
"hai cực nối tắt",
"không nối nguồn",
"anode nối cực dương của nguồn"
],
"a": 3,
"e": "A dương, K âm.",
"en": [
"Forward bias means",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đường đặc trưng I – U của diode",
"o": [
"không phải đường thẳng",
"là đường thẳng qua gốc",
"là đường nằm ngang",
"là hình sin"
],
"a": 0,
"e": "Không tuân theo định luật Ohm.",
"en": [
"The I–V graph of a diode",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Mạch cầu chỉnh lưu cả chu kì gồm",
"o": [
"1 diode",
"2 điện trở",
"4 diode",
"4 cuộn cảm"
],
"a": 2,
"e": "D₁ đến D₄.",
"en": [
"A bridge rectifier has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong mạch cầu, mỗi nửa chu kì có mấy diode dẫn?",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"e": "Hai diode đối diện.",
"en": [
"How many conduct each half cycle?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Để điện áp ra bằng phẳng hơn, người ta mắc",
"o": [
"tụ điện nối tiếp với tải",
"diode ngược song song với nguồn",
"công tắc nối tiếp",
"tụ điện song song với tải"
],
"a": 3,
"e": "Tụ lọc.",
"en": [
"To smooth the output add",
[
"",
"",
"",
""
],
""
]
}
]
}
},
{
"id": 132,
"grade": 12,
"kind": "cd",
"rn": "II",
"color": "#0891b2",
"icon": "🩻",
"title": "Một số ứng dụng vật lí trong chẩn đoán y học",
"en": "Physics in medical diagnosis",
"desc": "Tia X, chụp X-quang và cắt lớp, siêu âm, cộng hưởng từ.",
"lessons": [
{
"id": "132.1",
"title": "Tia X",
"sim": null,
"phet": [
[
"Định luật Beer – Lambert · Beer’s law",
"beers-law-lab",
"Mô hình ánh sáng qua dung dịch: tăng bề dày, cường độ giảm theo hàm mũ giống tia X."
],
[
"Phân tử và ánh sáng · Molecules and light",
"molecules-and-light",
"So sánh tác dụng của các bức xạ điện từ lên phân tử."
]
],
"en": {
"title": "X-rays",
"sum": "X-rays are electromagnetic waves produced when fast electrons are stopped in a metal anode. Their intensity falls exponentially in matter.",
"vocab": [
[
"tia X",
"X-ray"
],
[
"ống tia X",
"X-ray tube"
],
[
"cathode",
"cathode"
],
[
"anode",
"anode"
],
[
"dây nung",
"filament"
],
[
"cao áp",
"high voltage"
],
[
"chân không",
"vacuum"
],
[
"bước sóng",
"wavelength"
],
[
"đâm xuyên",
"penetration"
],
[
"cường độ chùm tia",
"intensity"
],
[
"suy giảm",
"attenuation"
],
[
"hệ số suy giảm",
"attenuation coefficient"
],
[
"tấm lọc",
"filter"
],
[
"ion hoá",
"ionisation"
]
]
},
"goal": "Bản chất, tính chất, cách tạo và điều khiển tia X; sự suy giảm cường độ.",
"html": "<div class=\"prose\"><h3>1. Bản chất</h3><p>Sóng điện từ bước sóng khoảng 10⁻¹¹ đến 10⁻⁸ m.</p><h3>2. Tạo tia X</h3><p>Electron nhanh bị hãm ở anode; photon lớn nhất bằng eU.</p><h3>3. Suy giảm</h3><p>I = I₀·exp(−μd); tấm lọc bỏ tia mềm.</p></div>",
"ex": [
{
"q": "Ống tia X hoạt động ở hiệu điện thế 100 kV. Tính năng lượng lớn nhất của photon tia X theo keV và J.",
"en": [
"Tube voltage 100 kV. Maximum photon energy?",
"",
""
],
"sol": "<p>W = eU = 100 keV.</p><p>W=1,6×10<sup>−19</sup>×10<sup>5</sup>=1,6×10<sup>−14</sup> J</p><p><b>Đáp số:</b> 100 keV = 1,6·10⁻¹⁴ J</p>",
"hint": "Động năng bằng eU."
},
{
"q": "Với ống ở ví dụ 1, tính bước sóng ngắn nhất. Cho h = 6,63·10⁻³⁴ J·s, c = 3·10⁸ m/s.",
"en": [
"Find the shortest wavelength.",
"",
""
],
"sol": "<p>Toàn bộ động năng thành một photon.</p><p>λ=<span class=\"fr\"><span>hc</span><span>W</span></span>=<span class=\"fr\"><span>19,89×10<sup>−26</sup></span><span>1,6×10<sup>−14</sup></span></span>≈1,24×10<sup>−11</sup> m</p><p><b>Đáp số:</b> λ ≈ 1,24·10⁻¹¹ m</p>",
"hint": "Photon lớn nhất ứng với bước sóng ngắn nhất."
},
{
"q": "Ống ở 100 kV, dòng 20 mA. Tính công suất điện và công suất tia X nếu hiệu suất 1%.",
"en": [
"100 kV, 20 mA, 1% efficiency. Find the X-ray power.",
"",
""
],
"sol": "<p>P=UI=10<sup>5</sup>×0,02=2000 W</p><p>Chỉ 1% của 2000 W thành tia X: 20 W; còn 1980 W thành nhiệt.</p><p><b>Đáp số:</b> 2000 W; 20 W</p>",
"hint": "Công suất P = UI."
},
{
"q": "Chùm tia X cường độ 20 W/m² đi qua lớp xương dày 4 mm, μ = 600 m⁻¹. Tính cường độ ló ra.",
"en": [
"I₀ = 20 W/m², bone 4 mm, μ = 600 m⁻¹. Find I.",
"",
""
],
"sol": "<p>μd = 600 × 0,004 = 2,4.</p><p>I=20×e<sup>−2,4</sup>≈1,8 W/m²</p><p><b>Đáp số:</b> I ≈ 1,8 W/m²</p>",
"hint": "Tính μd trước, chú ý đổi mm ra m."
},
{
"q": "Với μ = 600 m⁻¹, bề dày nào làm cường độ giảm còn một nửa?",
"en": [
"Find the half-value thickness.",
"",
""
],
"sol": "<p>Còn một nửa nên μd = ln 2.</p><p>d=<span class=\"fr\"><span>ln2</span><span>μ</span></span>=<span class=\"fr\"><span>0,693</span><span>600</span></span>≈1,16×10<sup>−3</sup> m</p><p><b>Đáp số:</b> d ≈ 1,16 mm</p>",
"hint": "Đặt I/I₀ = 0,5 rồi lấy logarit."
}
],
"quiz": [
{
"q": "Tia X là",
"o": [
"sóng điện từ",
"dòng electron",
"sóng âm tần số cao",
"dòng ion dương"
],
"a": 0,
"e": "Bản chất điện từ.",
"en": [
"X-rays are",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tia X đi qua điện trường thì",
"o": [
"lệch về bản dương",
"lệch về bản âm",
"bị dừng lại",
"không bị lệch"
],
"a": 3,
"e": "Không mang điện.",
"en": [
"In an electric field X-rays",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong ống tia X, electron được phát ra từ",
"o": [
"anode",
"vỏ thuỷ tinh",
"tấm lọc",
"cathode nung nóng"
],
"a": 3,
"e": "Phát xạ nhiệt.",
"en": [
"Electrons come from",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng dòng nung sợi cathode (giữ nguyên U) làm",
"o": [
"tăng năng lượng lớn nhất của photon",
"giảm cường độ chùm tia",
"đổi tia X thành tia gamma",
"tăng cường độ chùm tia"
],
"a": 3,
"e": "Nhiều electron hơn.",
"en": [
"Raising filament current",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Biểu thức suy giảm của chùm tia đơn năng là",
"o": [
"I=I<sub>0</sub> μd",
"I=I<sub>0</sub>−μd",
"I=I<sub>0</sub> e<sup>−μd</sup>",
"I=I<sub>0</sub> e<sup>μd</sup>"
],
"a": 2,
"e": "Giảm theo hàm mũ.",
"en": [
"Attenuation law",
[
"",
"",
"",
""
],
""
]
}
],
"no": 1
},
{
"id": "132.2",
"title": "Chụp X-quang và chụp cắt lớp",
"sim": null,
"phet": [
[
"Định luật Beer – Lambert · Beer’s law",
"beers-law-lab",
"Đổi “chất” và bề dày để thấy lượng ánh sáng tới cảm biến thay đổi, giống độ tương phản."
],
[
"Quang hình học · Geometric optics basics",
"geometric-optics-basics",
"Xem tia sáng đi thẳng và cách tạo ảnh."
]
],
"en": {
"title": "X-ray imaging and CT scanning",
"sum": "An X-ray image is a shadow picture. Sharpness, contrast and dose can be controlled, and CT combines many views into images of slices.",
"vocab": [
[
"chụp X-quang",
"radiography"
],
[
"phim",
"film"
],
[
"bộ cảm biến số",
"digital detector"
],
[
"bóng tối",
"shadow"
],
[
"độ sắc nét",
"sharpness"
],
[
"độ tương phản",
"contrast"
],
[
"tia tán xạ",
"scattered X-rays"
],
[
"lưới chống tán xạ",
"anti-scatter grid"
],
[
"màn tăng quang",
"intensifying screen"
],
[
"chất cản quang",
"contrast medium"
],
[
"liều chiếu",
"dose"
],
[
"chụp cắt lớp",
"CT scan"
],
[
"lát cắt",
"slice"
],
[
"dựng ảnh 3D",
"3D reconstruction"
]
]
},
"goal": "Nguyên lí chụp X-quang, chất lượng ảnh và chụp cắt lớp CT.",
"html": "<div class=\"prose\"><h3>1. X-quang</h3><p>Mô hấp thụ khác nhau tạo ảnh bóng trên phim.</p><h3>2. Chất lượng</h3><p>Nguồn hẹp, lưới chống tán xạ, chất cản quang.</p><h3>3. CT</h3><p>Ống tia quay, máy tính dựng lát cắt và ảnh 3D.</p></div>",
"ex": [
{
"q": "Nguồn coi là điểm, cách phim 100 cm; một chiếc xương cách phim 20 cm. Ảnh trên phim lớn gấp mấy lần xương?",
"en": [
"Source 100 cm from film, object 20 cm from film. Magnification?",
"",
""
],
"sol": "<p>Tam giác đồng dạng: tỉ số bằng khoảng cách tới nguồn.</p><p>k=<span class=\"fr\"><span>D</span><span>D−d</span></span>=<span class=\"fr\"><span>100</span><span>80</span></span>=1,25</p><p><b>Đáp số:</b> 1,25 lần</p>",
"hint": "Tam giác đồng dạng từ nguồn."
},
{
"q": "Vùng phát tia rộng 2 mm, D = 100 cm, vật cách phim 20 cm. Tính bề rộng vùng nửa tối.",
"en": [
"Source width 2 mm, D = 100 cm, object 20 cm from film. Penumbra?",
"",
""
],
"sol": "<p>Nửa tối tỉ lệ d/(D − d).</p><p>b=2×<span class=\"fr\"><span>20</span><span>80</span></span>=0,5 mm</p><p><b>Đáp số:</b> b = 0,5 mm</p>",
"hint": "Nửa tối tỉ lệ d/(D − d)."
},
{
"q": "Vẫn nguồn đó nhưng đặt vật cách phim 5 cm. Vùng nửa tối rộng bao nhiêu?",
"en": [
"Object now 5 cm from film. Penumbra?",
"",
""
],
"sol": "<p>d = 5 cm, D − d = 95 cm.</p><p>b=2×<span class=\"fr\"><span>5</span><span>95</span></span>≈0,11 mm</p><p><b>Đáp số:</b> b ≈ 0,11 mm: nét hơn</p>",
"hint": "Vật gần phim thì nửa tối nhỏ."
},
{
"q": "Tia X đi qua 2 cm mô mềm (μ = 20 m⁻¹). Còn lại bao nhiêu phần trăm cường độ?",
"en": [
"2 cm of soft tissue, μ = 20 m⁻¹. Fraction transmitted?",
"",
""
],
"sol": "<p>μd = 20 × 0,02 = 0,4.</p><p><span class=\"fr\"><span>I</span><span>I₀</span></span>=e<sup>−0,4</sup>≈0,67</p><p><b>Đáp số:</b> ≈ 67%</p>",
"hint": "Tính μd rồi lấy e mũ âm."
},
{
"q": "Cùng 2 cm nhưng là xương (μ = 60 m⁻¹). Còn lại bao nhiêu? So sánh với ví dụ 4.",
"en": [
"Now 2 cm of bone, μ = 60 m⁻¹.",
"",
""
],
"sol": "<p>μd = 60 × 0,02 = 1,2.</p><p><span class=\"fr\"><span>I</span><span>I₀</span></span>=e<sup>−1,2</sup>≈0,30</p><p><b>Đáp số:</b> ≈ 30%: xương sáng hơn trên phim</p>",
"hint": "So sánh hai tỉ số."
}
],
"quiz": [
{
"q": "Trên phim X-quang, xương hiện màu",
"o": [
"trắng (sáng)",
"đen",
"đỏ",
"trong suốt"
],
"a": 0,
"e": "Ít tia tới phim.",
"en": [
"On the film bones look",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phổi hiện sẫm trên phim vì",
"o": [
"hấp thụ rất mạnh tia X",
"không cho tia đi qua",
"chứa khí, hấp thụ ít tia X",
"phản xạ hết tia X"
],
"a": 2,
"e": "Nhiều tia tới phim.",
"en": [
"Lungs look dark because",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Lưới chống tán xạ có tác dụng",
"o": [
"chặn tia đi lệch hướng",
"tăng công suất ống",
"làm nguội anode",
"phóng to ảnh"
],
"a": 0,
"e": "Ảnh đỡ nhoè.",
"en": [
"The grid",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Màn tăng quang hoặc cảm biến nhạy giúp",
"o": [
"tăng liều chiếu",
"đổi tia X thành siêu âm",
"bỏ được nguồn tia",
"giảm liều chiếu"
],
"a": 3,
"e": "Cần ít tia hơn.",
"en": [
"An intensifying screen",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong máy CT đời mới, bộ phận quay là",
"o": [
"ống tia X",
"người bệnh",
"vòng cảm biến cố định",
"phòng chụp"
],
"a": 0,
"e": "Ống tia X quay quanh người bệnh.",
"en": [
"In the scanner what rotates is",
[
"",
"",
"",
""
],
""
]
}
],
"no": 2
},
{
"id": "132.3",
"title": "Siêu âm",
"sim": null,
"phet": [
[
"Sóng âm · Sound waves",
"sound-waves",
"Đổi tần số, quan sát bước sóng và sự phản xạ của sóng âm."
],
[
"Mở đầu về sóng · Waves intro",
"waves-intro",
"Xem sóng âm lan truyền; so sánh tần số thấp và cao."
]
],
"en": {
"title": "Ultrasound",
"sum": "A piezoelectric transducer sends and receives ultrasound pulses. Echo times give depths, and many lines form a B-scan image.",
"vocab": [
[
"siêu âm",
"ultrasound"
],
[
"tần số",
"frequency"
],
[
"đầu dò",
"transducer"
],
[
"hiệu ứng áp điện",
"piezoelectric effect"
],
[
"tinh thể thạch anh",
"quartz crystal"
],
[
"xung",
"pulse"
],
[
"tiếng vọng",
"echo"
],
[
"phản xạ",
"reflection"
],
[
"khúc xạ",
"refraction"
],
[
"ranh giới",
"boundary"
],
[
"gel truyền âm",
"coupling gel"
],
[
"ảnh kiểu A",
"A-scan"
],
[
"ảnh kiểu B",
"B-scan"
],
[
"độ phân giải",
"resolution"
]
]
},
"goal": "Đầu dò áp điện, phản xạ siêu âm, ảnh kiểu A và B.",
"html": "<div class=\"prose\"><h3>1. Siêu âm</h3><p>Sóng cơ tần số trên 20 kHz; đầu dò áp điện.</p><h3>2. Phản xạ</h3><p>Tiếng vọng tại ranh giới mô; cần gel.</p><h3>3. Ảnh</h3><p>d = v·Δt/2; A-scan và B-scan.</p></div>",
"ex": [
{
"q": "Đầu dò phát siêu âm 2 MHz. Trong thạch anh v = 5700 m/s. Tính bước sóng trong tinh thể.",
"en": [
"2 MHz wave in quartz, v = 5700 m/s. Wavelength?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>v</span><span>f</span></span>=<span class=\"fr\"><span>5700</span><span>2×10<sup>6</sup></span></span>=2,85×10<sup>−3</sup> m</p><p><b>Đáp số:</b> λ = 2,85 mm</p>",
"hint": "Dùng λ = v/f."
},
{
"q": "Trong mô mềm v = 1500 m/s. Tính bước sóng của siêu âm 3 MHz.",
"en": [
"Soft tissue, v = 1500 m/s, f = 3 MHz. Wavelength?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>v</span><span>f</span></span>=<span class=\"fr\"><span>1500</span><span>3×10<sup>6</sup></span></span>=5×10<sup>−4</sup> m</p><p><b>Đáp số:</b> λ = 0,5 mm</p>",
"hint": "Đổi MHz ra Hz."
},
{
"q": "Tiếng vọng từ mặt sau gan về sau 0,16 ms. Tính độ sâu (v = 1500 m/s).",
"en": [
"Echo returns after 0.16 ms, v = 1500 m/s. Depth?",
"",
""
],
"sol": "<p>Đổi Δt = 1,6·10⁻⁴ s.</p><p>d=<span class=\"fr\"><span>vΔt</span><span>2</span></span>=<span class=\"fr\"><span>1500×1,6×10<sup>−4</sup></span><span>2</span></span>=0,12 m</p><p><b>Đáp số:</b> d = 12 cm</p>",
"hint": "Nhớ chia 2 vì đi và về."
},
{
"q": "Hai tiếng vọng từ hai mặt của một xương cách nhau 12 μs, v trong xương 4000 m/s. Tính bề dày xương.",
"en": [
"Two echoes 12 μs apart, v = 4000 m/s in bone. Thickness?",
"",
""
],
"sol": "<p>Xung đi qua xương hai lần.</p><p>d=<span class=\"fr\"><span>vΔt</span><span>2</span></span>=<span class=\"fr\"><span>4000×12×10<sup>−6</sup></span><span>2</span></span>=0,024 m</p><p><b>Đáp số:</b> d = 2,4 cm</p>",
"hint": "Xung đi qua xương hai lần."
},
{
"q": "Đầu dò phát xung rồi chờ tiếng vọng từ độ sâu 15 cm mới phát xung tiếp. Số xung tối đa mỗi giây? (v = 1500 m/s)",
"en": [
"Depth 15 cm, v = 1500 m/s. Maximum pulses per second?",
"",
""
],
"sol": "<p>Thời gian đi và về: Δt = 2×0,15/1500 = 2·10⁻⁴ s.</p><p>n = 1/Δt = 5000 xung mỗi giây.</p><p><b>Đáp số:</b> 5000 xung/s</p>",
"hint": "Thời gian giữa hai xung ít nhất bằng thời gian đi và về."
}
],
"quiz": [
{
"q": "Siêu âm có tần số",
"o": [
"nhỏ hơn 16 Hz",
"từ 16 Hz đến 20 kHz",
"đúng bằng 50 Hz",
"lớn hơn 20 kHz"
],
"a": 3,
"e": "Trên ngưỡng nghe.",
"en": [
"Ultrasound frequency is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đầu dò hoạt động dựa trên",
"o": [
"hiệu ứng quang điện",
"hiệu ứng áp điện",
"cảm ứng điện từ",
"phát xạ nhiệt"
],
"a": 1,
"e": "Thạch anh, gốm áp điện.",
"en": [
"A transducer uses",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tiếng vọng xuất hiện tại",
"o": [
"giữa một môi trường đồng nhất",
"chỉ ở bề mặt da",
"ranh giới giữa hai môi trường",
"chỉ trong không khí"
],
"a": 2,
"e": "Phản xạ.",
"en": [
"Echoes occur at",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng tần số siêu âm thì",
"o": [
"đi sâu hơn",
"bước sóng dài hơn",
"ảnh chi tiết hơn nhưng đi nông hơn",
"tốc độ truyền tăng gấp đôi"
],
"a": 2,
"e": "Hấp thụ mạnh.",
"en": [
"Higher frequency gives",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong ảnh kiểu B, độ sáng của một điểm cho biết",
"o": [
"độ mạnh của tiếng vọng",
"nhiệt độ mô",
"tuổi của mô",
"màu thật của mô"
],
"a": 0,
"e": "Brightness.",
"en": [
"Brightness in a B-scan shows",
[
"",
"",
"",
""
],
""
]
}
],
"no": 3
},
{
"id": "132.4",
"title": "Cộng hưởng từ",
"sim": null,
"phet": [
[
"Nam châm và nam châm điện · Magnets and electromagnets",
"magnets-and-electromagnets",
"Tạo từ trường bằng cuộn dây, đổi dòng điện để đổi độ mạnh."
],
[
"Phòng thí nghiệm điện từ · Faraday’s lab",
"faradays-electromagnetic-lab",
"Xem từ trường biến thiên sinh tín hiệu trong cuộn thu."
]
],
"en": {
"title": "Magnetic resonance imaging (MRI)",
"sum": "A strong magnet lines up some hydrogen nuclei. A radio pulse at the Larmor frequency excites them, and the signals they emit while relaxing form the image.",
"vocab": [
[
"cộng hưởng từ",
"magnetic resonance"
],
[
"proton",
"proton"
],
[
"hạt nhân hydrogen",
"hydrogen nucleus"
],
[
"từ trường",
"magnetic field"
],
[
"nam châm siêu dẫn",
"superconducting magnet"
],
[
"tiến động",
"precession"
],
[
"tần số Larmor",
"Larmor frequency"
],
[
"sóng vô tuyến",
"radio waves"
],
[
"cộng hưởng",
"resonance"
],
[
"thời gian hồi phục",
"relaxation time"
],
[
"từ trường biến thiên (gradient)",
"gradient field"
],
[
"cuộn dây",
"coil"
],
[
"mô mềm",
"soft tissue"
],
[
"máy tạo nhịp tim",
"pacemaker"
]
]
},
"goal": "Proton trong từ trường, cộng hưởng, hồi phục và tạo ảnh MRI.",
"html": "<div class=\"prose\"><h3>1. Proton</h3><p>Hydrogen trong nước, mỡ; từ trường mạnh.</p><h3>2. Cộng hưởng</h3><p>f ≈ 42,6 MHz mỗi tesla; xung vô tuyến.</p><h3>3. Ảnh</h3><p>Thời gian hồi phục và gradient; không ion hoá.</p></div>",
"ex": [
{
"q": "Tính tần số Larmor của proton trong từ trường 1,5 T (hệ số 42,6 MHz/T).",
"en": [
"Larmor frequency at 1.5 T?",
"",
""
],
"sol": "<p>f=42,6×1,5=63,9 MHz</p><p><b>Đáp số:</b> f ≈ 64 MHz</p>",
"hint": "Nhân hệ số với B."
},
{
"q": "Một máy MRI làm việc ở tần số 128 MHz. Từ trường của máy bằng bao nhiêu?",
"en": [
"A scanner works at 128 MHz. Field?",
"",
""
],
"sol": "<p>B=<span class=\"fr\"><span>f</span><span>42,6</span></span>=<span class=\"fr\"><span>128</span><span>42,6</span></span>≈3,0 T</p><p><b>Đáp số:</b> B ≈ 3 T</p>",
"hint": "Chia tần số cho hệ số."
},
{
"q": "Tính bước sóng của sóng vô tuyến 64 MHz trong chân không.",
"en": [
"Wavelength of a 64 MHz wave?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>c</span><span>f</span></span>=<span class=\"fr\"><span>3×10<sup>8</sup></span><span>64×10<sup>6</sup></span></span>≈4,7 m</p><p><b>Đáp số:</b> λ ≈ 4,7 m</p>",
"hint": "λ = c/f."
},
{
"q": "Cuộn gradient làm B đổi từ 1,500 T đến 1,510 T dọc đoạn thân dài 50 cm. Tần số Larmor chênh lệch bao nhiêu giữa hai đầu?",
"en": [
"B varies from 1.500 T to 1.510 T along 50 cm. Frequency difference?",
"",
""
],
"sol": "<p>ΔB = 0,010 T.</p><p>Δf=42,6×0,010=0,426 MHz</p><p><b>Đáp số:</b> Δf ≈ 0,43 MHz</p>",
"hint": "Chỉ cần độ chênh từ trường."
},
{
"q": "Ở ví dụ 4, hai điểm cách nhau 5 cm có tần số chênh bao nhiêu?",
"en": [
"Two points 5 cm apart in example 4?",
"",
""
],
"sol": "<p>B đổi đều: 5 cm ứng với 0,001 T.</p><p>Δf=42,6×0,001≈0,043 MHz</p><p><b>Đáp số:</b> Δf ≈ 43 kHz</p>",
"hint": "B đổi đều theo khoảng cách."
}
],
"quiz": [
{
"q": "MRI chủ yếu khai thác tín hiệu từ hạt nhân",
"o": [
"hydrogen",
"calcium",
"oxygen",
"uranium"
],
"a": 0,
"e": "Nước và mỡ.",
"en": [
"MRI uses nuclei of",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Để tạo từ trường mạnh, ổn định người ta dùng",
"o": [
"nam châm điện siêu dẫn",
"nam châm lá cao su",
"ống tia X",
"tinh thể áp điện"
],
"a": 0,
"e": "Cuộn siêu dẫn.",
"en": [
"The main magnet is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Xung dùng để kích thích proton là",
"o": [
"tia X",
"sóng vô tuyến",
"tia gamma",
"siêu âm"
],
"a": 1,
"e": "Vùng MHz.",
"en": [
"The excitation pulse is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Cuộn gradient dùng để",
"o": [
"phát tia X",
"làm mát nam châm",
"đo huyết áp",
"xác định vị trí phát tín hiệu"
],
"a": 3,
"e": "Tần số theo vị trí.",
"en": [
"Gradient coils",
[
"",
"",
"",
""
],
""
]
},
{
"q": "So với CT, MRI",
"o": [
"dùng liều tia X lớn hơn",
"không dùng bức xạ ion hoá",
"chụp nhanh hơn nhiều",
"không cần máy tính"
],
"a": 1,
"e": "Sóng vô tuyến.",
"en": [
"Compared with CT, MRI",
[
"",
"",
"",
""
],
""
]
}
],
"no": 4
}
],
"test": {
"time": 20,
"qs": [
{
"q": "So với ánh sáng nhìn thấy, bước sóng tia X",
"o": [
"ngắn hơn nhiều",
"dài hơn nhiều",
"bằng nhau",
"không xác định"
],
"a": 0,
"e": "10⁻¹¹ đến 10⁻⁸ m.",
"en": [
"Compared with light, the wavelength is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tính chất được dùng nhiều nhất khi chụp ảnh y tế",
"o": [
"khúc xạ mạnh",
"đâm xuyên",
"tác dụng từ",
"phản xạ gương"
],
"a": 1,
"e": "Qua mô mềm, bị xương cản.",
"en": [
"Most used property in imaging",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Phần lớn năng lượng electron đập vào anode biến thành",
"o": [
"tia X",
"nhiệt",
"ánh sáng",
"điện năng"
],
"a": 1,
"e": "Khoảng 99%.",
"en": [
"Most energy becomes",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Muốn tia X đâm xuyên mạnh hơn, người ta",
"o": [
"giảm hiệu điện thế",
"tăng hiệu điện thế giữa anode và cathode",
"tăng bề dày tấm lọc chì che kín",
"tắt dây nung"
],
"a": 1,
"e": "eU lớn hơn.",
"en": [
"For more penetrating X-rays",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tấm lọc nhôm đặt trước chùm tia để",
"o": [
"loại bỏ tia mềm",
"tăng cường độ",
"làm nguội anode",
"tăng tốc electron"
],
"a": 0,
"e": "Giảm liều vô ích.",
"en": [
"The aluminium filter",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ảnh X-quang hình thành do các mô",
"o": [
"phát ra tia X khác nhau",
"hấp thụ tia X khác nhau",
"phản xạ tia X như gương",
"có màu khác nhau"
],
"a": 1,
"e": "Suy giảm khác nhau.",
"en": [
"The image forms because tissues",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Để ảnh nét hơn cần",
"o": [
"vùng phát tia rộng",
"đặt phim xa người",
"vùng phát tia trên anode nhỏ",
"người bệnh cử động"
],
"a": 2,
"e": "Nửa tối nhỏ.",
"en": [
"For a sharper image use",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vật liệu làm các lá chắn trong lưới",
"o": [
"giấy",
"chì",
"thuỷ tinh",
"nhựa"
],
"a": 1,
"e": "Hấp thụ tia X mạnh.",
"en": [
"Grid strips are made of",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chụp dạ dày thường cho người bệnh uống",
"o": [
"nước muối",
"dung dịch bari sulfat",
"sữa",
"dung dịch đường"
],
"a": 1,
"e": "Chất cản quang.",
"en": [
"For the stomach the patient drinks",
[
"",
"",
"",
""
],
""
]
},
{
"q": "CT khác X-quang thường ở chỗ",
"o": [
"không dùng tia X",
"dùng sóng âm",
"chỉ chụp một hướng",
"chụp nhiều hướng và dựng ảnh lát cắt"
],
"a": 3,
"e": "Máy tính dựng ảnh.",
"en": [
"CT differs because it",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Siêu âm là",
"o": [
"sóng điện từ",
"sóng cơ",
"dòng electron",
"tia phóng xạ"
],
"a": 1,
"e": "Cần môi trường.",
"en": [
"Ultrasound is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Đặt điện áp xoay chiều tần số cao vào tinh thể áp điện thì nó",
"o": [
"phát tia X",
"phát ánh sáng trắng",
"dao động và phát siêu âm",
"nóng chảy"
],
"a": 2,
"e": "Biến dạng tuần hoàn.",
"en": [
"With a high-frequency voltage the crystal",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Gel dùng khi siêu âm để",
"o": [
"loại lớp không khí giữa đầu dò và da",
"làm lạnh da",
"khử trùng",
"tăng tần số sóng"
],
"a": 0,
"e": "Truyền âm.",
"en": [
"The gel is used to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công thức độ sâu của ranh giới",
"o": [
"d = v·Δt",
"d = 2v·Δt",
"d = v/Δt",
"d = v·Δt/2"
],
"a": 3,
"e": "Đi và về.",
"en": [
"Depth of a boundary",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ảnh kiểu A cho thấy",
"o": [
"ảnh hai chiều màu",
"phổ màu",
"đường sức từ",
"các xung dội theo thời gian"
],
"a": 3,
"e": "Biên độ – thời gian.",
"en": [
"An A-scan shows",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Từ trường chính của máy MRI y tế cỡ",
"o": [
"1,5 đến 3 mT",
"50 μT",
"100 T",
"1,5 đến 3 T"
],
"a": 3,
"e": "Rất mạnh.",
"en": [
"Main field of a scanner",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tần số Larmor",
"o": [
"tỉ lệ thuận với B",
"tỉ lệ nghịch với B",
"không phụ thuộc B",
"tỉ lệ với B²"
],
"a": 0,
"e": "f = 42,6 B (MHz).",
"en": [
"The Larmor frequency is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Cộng hưởng xảy ra khi tần số sóng",
"o": [
"bằng 0",
"bằng 50 Hz",
"bằng tần số Larmor",
"rất lớn tuỳ ý"
],
"a": 2,
"e": "Đúng tần số riêng.",
"en": [
"Resonance occurs when the frequency",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tín hiệu tạo ảnh được thu khi proton",
"o": [
"bị bắn ra khỏi cơ thể",
"trở về trạng thái ban đầu",
"phân rã",
"biến thành electron"
],
"a": 1,
"e": "Hồi phục.",
"en": [
"The signal is received when protons",
[
"",
"",
"",
""
],
""
]
},
{
"q": "MRI có ưu thế rõ nhất khi khảo sát",
"o": [
"kiểm tra hành lí",
"vết nứt mối hàn",
"não, tuỷ sống, khớp",
"đo tốc độ xe"
],
"a": 2,
"e": "Mô mềm.",
"en": [
"MRI is best for",
[
"",
"",
"",
""
],
""
]
}
]
}
},
{
"id": 133,
"grade": 12,
"kind": "cd",
"rn": "III",
"color": "#7c3aed",
"icon": "⚛️",
"title": "Vật lí lượng tử",
"en": "Quantum physics",
"desc": "Quang điện, lưỡng tính sóng hạt, quang phổ vạch, vùng năng lượng.",
"lessons": [
{
"id": "133.1",
"title": "Hiệu ứng quang điện và năng lượng của photon",
"sim": null,
"phet": [
[
"Phổ bức xạ vật đen · Blackbody spectrum",
"blackbody-spectrum",
"Nơi giả thuyết lượng tử của Planck ra đời: đổi nhiệt độ, xem phổ."
],
[
"Phân tử và ánh sáng · Molecules and light",
"molecules-and-light",
"Photon năng lượng khác nhau gây tác dụng khác nhau."
]
],
"en": {
"title": "The photoelectric effect and photon energy",
"sum": "A photon of energy hf gives all its energy to one electron. Electrons leave only if hf is at least the work function.",
"vocab": [
[
"hiệu ứng quang điện",
"photoelectric effect"
],
[
"quang electron",
"photoelectron"
],
[
"photon",
"photon"
],
[
"lượng tử",
"quantum"
],
[
"hằng số Planck",
"Planck constant"
],
[
"công thoát",
"work function"
],
[
"giới hạn quang điện",
"threshold wavelength"
],
[
"tần số ngưỡng",
"threshold frequency"
],
[
"hiệu điện thế hãm",
"stopping potential"
],
[
"dòng quang điện bão hoà",
"saturation current"
],
[
"tế bào quang điện",
"photocell"
],
[
"động năng cực đại",
"maximum kinetic energy"
],
[
"cường độ chùm sáng",
"light intensity"
],
[
"electronvôn",
"electronvolt"
]
]
},
"goal": "Ba định luật quang điện, photon và công thức Einstein.",
"html": "<div class=\"prose\"><h3>1. Hiện tượng</h3><p>Bức xạ thích hợp làm bật electron khỏi kim loại.</p><h3>2. Photon</h3><p>ε = hf; công thoát A; giới hạn λ₀ = hc/A.</p><h3>3. Einstein</h3><p>hf = A + mv²/2.</p></div>",
"ex": [
{
"q": "Tính năng lượng photon của bức xạ λ = 0,12 μm theo J và eV.",
"en": [
"Photon energy for 0.12 μm?",
"",
""
],
"sol": "<p>ε=<span class=\"fr\"><span>hc</span><span>λ</span></span>=<span class=\"fr\"><span>19,88×10<sup>−26</sup></span><span>0,12×10<sup>−6</sup></span></span>≈1,66×10<sup>−18</sup> J</p><p>Đổi: ε ≈ 10,4 eV.</p><p><b>Đáp số:</b> 1,66·10⁻¹⁸ J ≈ 10,4 eV</p>",
"hint": "Dùng ε = hc/λ."
},
{
"q": "Kẽm có giới hạn quang điện 0,35 μm. Tính công thoát.",
"en": [
"Zinc: threshold 0.35 μm. Work function?",
"",
""
],
"sol": "<p>A=<span class=\"fr\"><span>19,88×10<sup>−26</sup></span><span>0,35×10<sup>−6</sup></span></span>≈5,68×10<sup>−19</sup> J</p><p>A ≈ 3,55 eV.</p><p><b>Đáp số:</b> A ≈ 3,55 eV</p>",
"hint": "A = hc/λ₀."
},
{
"q": "Chiếu ánh sáng λ = 0,40 μm vào natri (λ₀ = 0,50 μm). Electron có bật ra không? Động năng cực đại?",
"en": [
"0.40 μm light on sodium (threshold 0.50 μm). Maximum kinetic energy?",
"",
""
],
"sol": "<p>λ < λ₀ nên có quang electron.</p><p>ε = 3,11 eV; A = 2,48 eV.</p><p>Động năng cực đại = 3,11 − 2,48 ≈ 0,62 eV.</p><p><b>Đáp số:</b> ≈ 0,62 eV ≈ 9,9·10⁻²⁰ J</p>",
"hint": "So sánh λ với λ₀ trước."
},
{
"q": "Hiệu điện thế hãm là 0,80 V. Tính tốc độ ban đầu cực đại của quang electron (m = 9,1·10⁻³¹ kg).",
"en": [
"Stopping potential 0.80 V. Maximum speed?",
"",
""
],
"sol": "<p>Định lí động năng: mv²/2 = eU.</p><p>v=√<span class=\"ov\"><span class=\"fr\"><span>2×1,6×10<sup>−19</sup>×0,8</span><span>9,1×10<sup>−31</sup></span></span></span>≈5,3×10<sup>5</sup> m/s</p><p><b>Đáp số:</b> v ≈ 5,3·10⁵ m/s</p>",
"hint": "Định lí động năng."
},
{
"q": "Nguồn phát công suất 1 W ánh sáng λ = 500 nm. Mỗi giây phát bao nhiêu photon?",
"en": [
"1 W at 500 nm. Photons per second?",
"",
""
],
"sol": "<p>ε=<span class=\"fr\"><span>19,88×10<sup>−26</sup></span><span>5×10<sup>−7</sup></span></span>≈3,98×10<sup>−19</sup> J</p><p>N=<span class=\"fr\"><span>P</span><span>ε</span></span>=<span class=\"fr\"><span>1</span><span>3,98×10<sup>−19</sup></span></span>≈2,5×10<sup>18</sup> photon</p><p><b>Đáp số:</b> ≈ 2,5·10¹⁸ photon/s</p>",
"hint": "Số photon bằng công suất chia năng lượng một photon."
}
],
"quiz": [
{
"q": "Hiệu ứng quang điện là hiện tượng",
"o": [
"ánh sáng làm bật electron khỏi kim loại",
"kim loại nóng phát sáng",
"ánh sáng bị khúc xạ",
"dòng điện làm đèn sáng"
],
"a": 0,
"e": "Định nghĩa.",
"en": [
"The photoelectric effect is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ánh sáng nào có photon năng lượng lớn nhất?",
"o": [
"đỏ",
"vàng",
"tím",
"lục"
],
"a": 2,
"e": "Tần số lớn nhất.",
"en": [
"Which photon has most energy?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quang điện xảy ra khi bước sóng kích thích",
"o": [
"lớn hơn λ₀",
"nhỏ hơn hoặc bằng λ₀",
"bất kì nếu chiếu đủ lâu",
"bằng 2λ₀"
],
"a": 1,
"e": "Định luật 1.",
"en": [
"Emission occurs when λ is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chiếu ánh sáng đỏ rất mạnh vào tấm kẽm (λ₀ = 0,35 μm) thì",
"o": [
"electron bật ra rất nhiều",
"electron bật ra sau vài phút",
"không có quang electron",
"tấm kẽm tích điện âm thêm"
],
"a": 2,
"e": "λ > λ₀.",
"en": [
"Intense red light on zinc",
[
"",
"",
"",
""
],
""
]
},
{
"q": "1 eV bằng",
"o": [
"1,6·10¹⁹ J",
"1,6·10⁻¹⁹ J",
"6,6·10⁻³⁴ J",
"9,1·10⁻³¹ J"
],
"a": 1,
"e": "Công của lực điện.",
"en": [
"One electronvolt is",
[
"",
"",
"",
""
],
""
]
}
],
"no": 1
},
{
"id": "133.2",
"title": "Lưỡng tính sóng hạt",
"sim": null,
"phet": [
[
"Giao thoa sóng lượng tử · Quantum wave interference",
"quantum-wave-interference",
"Bắn từng hạt qua hai khe và xem vân giao thoa hình thành dần."
],
[
"Mở đầu về sóng · Waves intro",
"waves-intro",
"Ôn lại nhiễu xạ, giao thoa của sóng."
]
],
"en": {
"title": "Wave–particle duality",
"sum": "Radiation and matter both show wave and particle behaviour. A particle of momentum p has wavelength h/p, as electron diffraction shows.",
"vocab": [
[
"lưỡng tính sóng hạt",
"wave–particle duality"
],
[
"nhiễu xạ",
"diffraction"
],
[
"giao thoa",
"interference"
],
[
"tính chất hạt",
"particle nature"
],
[
"tính chất sóng",
"wave nature"
],
[
"động lượng",
"momentum"
],
[
"bước sóng de Broglie",
"de Broglie wavelength"
],
[
"chùm electron",
"electron beam"
],
[
"tinh thể",
"crystal"
],
[
"than chì",
"graphite"
],
[
"màn huỳnh quang",
"fluorescent screen"
],
[
"hiệu điện thế tăng tốc",
"accelerating voltage"
],
[
"vòng nhiễu xạ",
"diffraction ring"
],
[
"kính hiển vi điện tử",
"electron microscope"
]
]
},
"goal": "Lưỡng tính sóng hạt, bước sóng de Broglie, nhiễu xạ electron.",
"html": "<div class=\"prose\"><h3>1. Ánh sáng</h3><p>Vừa là sóng vừa là hạt.</p><h3>2. De Broglie</h3><p>λ = h/p cho mọi hạt.</p><h3>3. Kiểm chứng</h3><p>Nhiễu xạ electron trên tinh thể.</p></div>",
"ex": [
{
"q": "Electron có tốc độ 25 000 m/s. Tính bước sóng de Broglie (m = 9,1·10⁻³¹ kg).",
"en": [
"Electron at 25 000 m/s. Wavelength?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>h</span><span>mv</span></span>=<span class=\"fr\"><span>6,626×10<sup>−34</sup></span><span>9,1×10<sup>−31</sup>×2,5×10<sup>4</sup></span></span>≈2,9×10<sup>−8</sup> m</p><p><b>Đáp số:</b> λ ≈ 29 nm</p>",
"hint": "λ = h/(mv)."
},
{
"q": "Electron được tăng tốc từ trạng thái nghỉ bởi 5 kV. Tính tốc độ.",
"en": [
"Electron accelerated through 5 kV. Speed?",
"",
""
],
"sol": "<p>mv²/2 = eU = 8·10⁻¹⁶ J.</p><p>v=√<span class=\"ov\"><span class=\"fr\"><span>2×8×10<sup>−16</sup></span><span>9,1×10<sup>−31</sup></span></span></span>≈4,19×10<sup>7</sup> m/s</p><p><b>Đáp số:</b> v ≈ 4,19·10⁷ m/s</p>",
"hint": "eU bằng động năng."
},
{
"q": "Tính bước sóng de Broglie của electron ở ví dụ 2.",
"en": [
"Its wavelength?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>6,626×10<sup>−34</sup></span><span>9,1×10<sup>−31</sup>×4,19×10<sup>7</sup></span></span>≈1,74×10<sup>−11</sup> m</p><p><b>Đáp số:</b> λ ≈ 1,74·10⁻¹¹ m</p>",
"hint": "Dùng kết quả ví dụ 2."
},
{
"q": "Một con báo 50 kg chạy với tốc độ 72 km/h. Tính bước sóng de Broglie.",
"en": [
"A 50 kg cheetah at 72 km/h. Wavelength?",
"",
""
],
"sol": "<p>v = 20 m/s; p = 1000 kg·m/s.</p><p>λ=<span class=\"fr\"><span>6,626×10<sup>−34</sup></span><span>1000</span></span>≈6,6×10<sup>−37</sup> m</p><p><b>Đáp số:</b> ≈ 6,6·10⁻³⁷ m, không quan sát được</p>",
"hint": "Đổi km/h sang m/s."
},
{
"q": "Tính động lượng của photon ánh sáng 600 nm.",
"en": [
"Momentum of a 600 nm photon?",
"",
""
],
"sol": "<p>p=<span class=\"fr\"><span>h</span><span>λ</span></span>=<span class=\"fr\"><span>6,626×10<sup>−34</sup></span><span>6×10<sup>−7</sup></span></span>≈1,1×10<sup>−27</sup> kg·m/s</p><p><b>Đáp số:</b> p ≈ 1,1·10⁻²⁷ kg·m/s</p>",
"hint": "p = h/λ."
}
],
"quiz": [
{
"q": "Hiện tượng chứng tỏ ánh sáng có tính sóng là",
"o": [
"quang điện ngoài",
"quang điện trong",
"nhiễu xạ",
"sự truyền năng lượng theo photon"
],
"a": 2,
"e": "Đặc trưng của sóng.",
"en": [
"Evidence for wave nature",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Bước sóng de Broglie của hạt có động lượng p là",
"o": [
"λ = hp",
"λ = p/h",
"λ = h·v/m",
"λ = h/p"
],
"a": 3,
"e": "Công thức 1924.",
"en": [
"De Broglie wavelength",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Cùng tốc độ, hạt có khối lượng lớn hơn thì bước sóng",
"o": [
"dài hơn",
"ngắn hơn",
"bằng nhau",
"bằng 0 đúng"
],
"a": 1,
"e": "p lớn hơn.",
"en": [
"At equal speed a heavier particle has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Màng than chì trong ống nhiễu xạ đóng vai trò",
"o": [
"nguồn phát electron",
"màn hiển thị",
"mạng tinh thể làm vật nhiễu xạ",
"anode làm nguội"
],
"a": 2,
"e": "Khoảng cách nguyên tử cỡ λ.",
"en": [
"The graphite film acts as",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Kính hiển vi điện tử phân giải tốt vì",
"o": [
"electron nặng hơn photon nên đập mạnh",
"ảnh có màu",
"bước sóng electron rất ngắn",
"không cần chân không"
],
"a": 2,
"e": "λ ngắn.",
"en": [
"Electron microscopes resolve well because",
[
"",
"",
"",
""
],
""
]
}
],
"no": 2
},
{
"id": "133.3",
"title": "Quang phổ vạch của nguyên tử",
"sim": null,
"phet": [
[
"Mô hình nguyên tử hydrogen · Models of the hydrogen atom",
"models-of-the-hydrogen-atom",
"Chiếu ánh sáng vào nguyên tử, xem photon phát ra theo từng mô hình."
],
[
"Tán xạ Rutherford · Rutherford scattering",
"rutherford-scattering",
"Nhắc lại cấu tạo hạt nhân của nguyên tử."
]
],
"en": {
"title": "Atomic line spectra",
"sum": "Atoms have discrete energy levels. A photon is emitted or absorbed when an electron moves between two levels, giving line spectra unique to each element.",
"vocab": [
[
"quang phổ",
"spectrum"
],
[
"tán sắc",
"dispersion"
],
[
"lăng kính",
"prism"
],
[
"cách tử nhiễu xạ",
"diffraction grating"
],
[
"quang phổ liên tục",
"continuous spectrum"
],
[
"quang phổ vạch phát xạ",
"emission line spectrum"
],
[
"quang phổ vạch hấp thụ",
"absorption line spectrum"
],
[
"mức năng lượng",
"energy level"
],
[
"trạng thái dừng",
"stationary state"
],
[
"trạng thái cơ bản",
"ground state"
],
[
"trạng thái kích thích",
"excited state"
],
[
"chuyển mức",
"transition"
],
[
"ion hoá",
"ionisation"
],
[
"nguyên tố",
"element"
]
]
},
"goal": "Quang phổ vạch, trạng thái dừng và bức xạ, hấp thụ photon.",
"html": "<div class=\"prose\"><h3>1. Quang phổ</h3><p>Liên tục, vạch phát xạ, vạch hấp thụ.</p><h3>2. Mức năng lượng</h3><p>Trạng thái dừng, cơ bản, kích thích.</p><h3>3. Chuyển mức</h3><p>hf = E cao − E thấp.</p></div>",
"ex": [
{
"q": "Nguyên tử hydrogen chuyển từ E₃ = −1,51 eV về E₂ = −3,40 eV. Tính bước sóng phát ra.",
"en": [
"Hydrogen 3 → 2. Wavelength?",
"",
""
],
"sol": "<p>ΔE = 1,89 eV = 3,02·10⁻¹⁹ J.</p><p>λ=<span class=\"fr\"><span>hc</span><span>ΔE</span></span>=<span class=\"fr\"><span>19,88×10<sup>−26</sup></span><span>3,02×10<sup>−19</sup></span></span>≈6,57×10<sup>−7</sup> m</p><p><b>Đáp số:</b> λ ≈ 657 nm (vạch đỏ)</p>",
"hint": "Tính hiệu hai mức rồi đổi ra J."
},
{
"q": "Chuyển từ E₄ = −0,85 eV về E₂ = −3,40 eV. Tính bước sóng (hc = 1242 eV·nm).",
"en": [
"4 → 2. Wavelength?",
"",
""
],
"sol": "<p>ΔE = 2,55 eV.</p><p>λ=<span class=\"fr\"><span>1242</span><span>2,55</span></span>≈487 nm</p><p><b>Đáp số:</b> λ ≈ 487 nm (vạch lam)</p>",
"hint": "Dùng hc = 1242 eV·nm."
},
{
"q": "Nguyên tử đang ở trạng thái cơ bản. Tính bước sóng dài nhất của photon nó hấp thụ được.",
"en": [
"Ground state: longest wavelength absorbed?",
"",
""
],
"sol": "<p>Bước sóng dài nhất ứng với hiệu mức nhỏ nhất: 1 → 2.</p><p>ΔE = 13,6 − 3,4 = 10,2 eV.</p><p>λ=<span class=\"fr\"><span>1242</span><span>10,2</span></span>≈122 nm</p><p><b>Đáp số:</b> λ ≈ 122 nm (tử ngoại)</p>",
"hint": "Bước sóng dài nhất ứng với ΔE nhỏ nhất."
},
{
"q": "Cần tối thiểu bao nhiêu năng lượng để ion hoá hydrogen từ trạng thái cơ bản? Bước sóng tương ứng?",
"en": [
"Ionisation energy and wavelength?",
"",
""
],
"sol": "<p>ΔE = 0 − (−13,6) = 13,6 eV.</p><p>λ=<span class=\"fr\"><span>1242</span><span>13,6</span></span>≈91 nm</p><p><b>Đáp số:</b> 13,6 eV; 91 nm</p>",
"hint": "Ion hoá là đưa lên mức 0."
},
{
"q": "Trong quang phổ Mặt Trời có vạch tối ở khoảng 590 nm. Tính năng lượng photon bị hấp thụ.",
"en": [
"Dark line at 590 nm. Photon energy?",
"",
""
],
"sol": "<p>ε=<span class=\"fr\"><span>1242</span><span>590</span></span>≈2,1 eV</p><p><b>Đáp số:</b> ε ≈ 2,1 eV (vạch của sodium)</p>",
"hint": "ε = hc/λ."
}
],
"quiz": [
{
"q": "Quang phổ liên tục do nguồn nào phát ra?",
"o": [
"chất rắn bị nung nóng",
"khí áp suất thấp bị kích thích",
"khí lạnh trong bóng tối",
"đèn phát một bước sóng"
],
"a": 0,
"e": "Dải liền.",
"en": [
"A continuous spectrum comes from",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quang phổ vạch hấp thụ gồm",
"o": [
"các vạch màu trên nền đen",
"chỉ một vạch vàng",
"các vạch tối trên nền quang phổ liên tục",
"toàn màu đen"
],
"a": 2,
"e": "Bị khí hấp thụ.",
"en": [
"An absorption spectrum is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Nguyên tử phát photon khi",
"o": [
"chuyển từ mức thấp lên mức cao",
"đứng ở mức cơ bản",
"chuyển từ mức cao về mức thấp",
"đứng yên ở một mức"
],
"a": 2,
"e": "Giải phóng năng lượng.",
"en": [
"A photon is emitted when",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ở hydrogen, chuyển mức nào phát photon năng lượng lớn nhất?",
"o": [
"n = 3 về n = 2",
"n = 4 về n = 3",
"n = 4 về n = 2",
"n = 2 về n = 1"
],
"a": 3,
"e": "10,2 eV.",
"en": [
"Largest photon energy",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Dùng quang phổ vạch người ta xác định được",
"o": [
"khối lượng của mẫu",
"độ cứng của mẫu",
"điện trở của mẫu",
"thành phần nguyên tố"
],
"a": 3,
"e": "Vân tay nguyên tố.",
"en": [
"Line spectra are used to find",
[
"",
"",
"",
""
],
""
]
}
],
"no": 3
},
{
"id": "133.4",
"title": "Vùng năng lượng của tinh thể chất rắn",
"sim": null,
"phet": [
[
"Định luật Ohm · Ohm’s law",
"ohms-law",
"Ôn lại quan hệ U, I, R."
],
[
"Mạch ảo như thật · Virtual lab",
"circuit-construction-kit-ac-virtual-lab",
"Lắp mạch, đo điện trở của các vật dẫn khác nhau."
]
],
"en": {
"title": "Energy bands in crystalline solids",
"sum": "In a crystal, atomic levels spread into bands. The size of the forbidden gap explains why metals, semiconductors and insulators conduct so differently.",
"vocab": [
[
"tinh thể",
"crystal"
],
[
"vùng năng lượng",
"energy band"
],
[
"vùng được phép",
"allowed band"
],
[
"vùng cấm",
"forbidden gap"
],
[
"vùng hoá trị",
"valence band"
],
[
"vùng dẫn",
"conduction band"
],
[
"kim loại",
"metal"
],
[
"bán dẫn",
"semiconductor"
],
[
"điện môi",
"insulator"
],
[
"electron tự do",
"free electron"
],
[
"lỗ trống",
"hole"
],
[
"hạt tải điện",
"charge carrier"
],
[
"điện trở",
"resistance"
],
[
"quang điện trở",
"light-dependent resistor"
]
]
},
"goal": "Vùng năng lượng, kim loại – bán dẫn – điện môi, ảnh hưởng của nhiệt và ánh sáng.",
"html": "<div class=\"prose\"><h3>1. Vùng năng lượng</h3><p>Vùng được phép và vùng cấm.</p><h3>2. Phân loại</h3><p>Kim loại, bán dẫn, điện môi.</p><h3>3. Ảnh hưởng</h3><p>Nhiệt, ánh sáng làm thay đổi số hạt tải.</p></div>",
"ex": [
{
"q": "Silicon có vùng cấm 1,12 eV. Tính bước sóng dài nhất của ánh sáng đưa được electron lên vùng dẫn.",
"en": [
"Silicon, gap 1.12 eV. Longest wavelength?",
"",
""
],
"sol": "<p>Photon cần ε ≥ 1,12 eV.</p><p>λ=<span class=\"fr\"><span>1242</span><span>1,12</span></span>≈1109 nm</p><p><b>Đáp số:</b> λ ≈ 1,1 μm (hồng ngoại)</p>",
"hint": "Photon phải đủ năng lượng vượt vùng cấm."
},
{
"q": "Kim cương có vùng cấm 5,5 eV. Ánh sáng nhìn thấy (380 – 760 nm) có bị hấp thụ do chuyển vùng không?",
"en": [
"Diamond, gap 5.5 eV. Is visible light absorbed?",
"",
""
],
"sol": "<p>Photon nhìn thấy có ε từ 1,6 đến 3,3 eV.</p><p>Đều nhỏ hơn 5,5 eV nên không bị hấp thụ.</p><p><b>Đáp số:</b> Không: kim cương trong suốt</p>",
"hint": "So sánh năng lượng photon với vùng cấm."
},
{
"q": "Một LED phát ánh sáng khi electron từ vùng dẫn về vùng hoá trị, vùng cấm 2,26 eV. Tính bước sóng.",
"en": [
"LED with gap 2.26 eV. Wavelength?",
"",
""
],
"sol": "<p>λ=<span class=\"fr\"><span>1242</span><span>2,26</span></span>≈550 nm</p><p><b>Đáp số:</b> λ ≈ 550 nm (ánh sáng lục)</p>",
"hint": "λ = hc/E."
},
{
"q": "Quang điện trở làm bằng CdS có vùng cấm 2,42 eV. Giới hạn quang dẫn là bao nhiêu?",
"en": [
"CdS, gap 2.42 eV. Threshold?",
"",
""
],
"sol": "<p>λ<sub>0</sub>=<span class=\"fr\"><span>1242</span><span>2,42</span></span>≈513 nm</p><p><b>Đáp số:</b> λ₀ ≈ 513 nm</p>",
"hint": "Dùng hc = 1242 eV·nm."
},
{
"q": "Quang điện trở có R = 200 kΩ trong tối và 2 kΩ khi chiếu sáng, mắc vào nguồn 6 V. Tính dòng điện mỗi trường hợp.",
"en": [
"LDR 200 kΩ dark, 2 kΩ lit, 6 V. Currents?",
"",
""
],
"sol": "<p>Trong tối: I = 6/200000 = 3·10⁻⁵ A.</p><p>Khi sáng: I = 6/2000 = 3·10⁻³ A.</p><p><b>Đáp số:</b> 30 μA và 3 mA: tăng 100 lần</p>",
"hint": "Định luật Ohm."
}
],
"quiz": [
{
"q": "Vùng năng lượng hình thành do",
"o": [
"electron bị mất đi",
"hạt nhân phân rã",
"tương tác giữa các nguyên tử trong tinh thể",
"ánh sáng chiếu vào"
],
"a": 2,
"e": "Mức tách thành vùng.",
"en": [
"Bands form because",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Electron dẫn điện được khi ở",
"o": [
"vùng cấm",
"vùng dẫn",
"hạt nhân",
"lớp trong cùng"
],
"a": 1,
"e": "Tự do.",
"en": [
"Conducting electrons are in",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi nhiệt độ tăng, điện trở của kim loại",
"o": [
"giảm",
"không đổi",
"tăng",
"bằng 0"
],
"a": 2,
"e": "Va chạm nhiều hơn.",
"en": [
"Metal resistance on heating",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hạt tải điện trong bán dẫn là",
"o": [
"chỉ proton",
"chỉ ion dương",
"photon",
"electron dẫn và lỗ trống"
],
"a": 3,
"e": "Cả hai.",
"en": [
"Carriers in a semiconductor",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quang điện trở hoạt động dựa trên",
"o": [
"kim loại nóng chảy",
"ánh sáng tạo thêm hạt tải trong bán dẫn",
"cộng hưởng điện",
"áp điện"
],
"a": 1,
"e": "R giảm khi sáng.",
"en": [
"An LDR works by",
[
"",
"",
"",
""
],
""
]
}
],
"no": 4
}
],
"test": {
"time": 20,
"qs": [
{
"q": "Năng lượng của một photon là",
"o": [
"ε = hλ",
"ε = h/f",
"ε = f/h",
"ε = hf"
],
"a": 3,
"e": "h là hằng số Planck.",
"en": [
"Energy of a photon",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Giới hạn quang điện được tính bằng",
"o": [
"λ₀ = hc/A",
"λ₀ = A/(hc)",
"λ₀ = hA/c",
"λ₀ = cA/h"
],
"a": 0,
"e": "Từ hf ≥ A.",
"en": [
"Threshold wavelength",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng cường độ chùm kích thích (λ không đổi) thì",
"o": [
"động năng cực đại tăng",
"công thoát giảm",
"giới hạn quang điện tăng",
"dòng quang điện bão hoà tăng"
],
"a": 3,
"e": "Nhiều photon hơn.",
"en": [
"Brighter light (same λ) gives",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Động năng cực đại của quang electron phụ thuộc vào",
"o": [
"cường độ chùm sáng",
"bước sóng và kim loại",
"thời gian chiếu",
"diện tích tấm kim loại"
],
"a": 1,
"e": "Định luật 3.",
"en": [
"Maximum kinetic energy depends on",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Công thoát là",
"o": [
"động năng cực đại của electron",
"năng lượng của mọi photon",
"năng lượng tối thiểu để bứt electron khỏi mặt kim loại",
"công của nguồn điện"
],
"a": 2,
"e": "Định nghĩa.",
"en": [
"The work function is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Hiện tượng chứng tỏ ánh sáng có tính hạt là",
"o": [
"giao thoa",
"quang điện",
"nhiễu xạ",
"tán sắc"
],
"a": 1,
"e": "Photon.",
"en": [
"Evidence for particle nature",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tốc độ của electron tăng 2 lần (chưa xét tương đối tính) thì λ",
"o": [
"giảm 2 lần",
"tăng 2 lần",
"không đổi",
"giảm 4 lần"
],
"a": 0,
"e": "λ tỉ lệ nghịch v.",
"en": [
"Speed doubled, wavelength",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Thí nghiệm Davisson – Germer cho thấy",
"o": [
"electron bị nhiễu xạ",
"electron là photon",
"ánh sáng là hạt",
"hạt nhân phân chia"
],
"a": 0,
"e": "1927.",
"en": [
"Davisson–Germer showed",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Tăng điện áp tăng tốc trong ống nhiễu xạ thì các vòng",
"o": [
"to ra",
"không đổi",
"thành vạch thẳng",
"co nhỏ lại"
],
"a": 3,
"e": "λ giảm.",
"en": [
"Higher voltage makes the rings",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vì sao không thấy tính sóng của ô tô?",
"o": [
"bước sóng quá nhỏ",
"ô tô không có động lượng",
"ô tô đứng yên mãi",
"h bằng 0 với vật lớn"
],
"a": 0,
"e": "λ = h/p rất nhỏ.",
"en": [
"Why not for a car?",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Quang phổ vạch phát xạ gồm",
"o": [
"các vạch tối trên nền màu",
"một dải màu liền",
"một vệt trắng",
"các vạch màu trên nền tối"
],
"a": 3,
"e": "Khí kích thích.",
"en": [
"An emission spectrum is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Ở trạng thái dừng, nguyên tử",
"o": [
"bức xạ liên tục",
"không bức xạ",
"luôn đứng yên tuyệt đối",
"không có electron"
],
"a": 1,
"e": "Tiên đề Bohr.",
"en": [
"In a stationary state an atom",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Năng lượng photon phát ra bằng",
"o": [
"hiệu năng lượng hai mức",
"tổng năng lượng hai mức",
"năng lượng mức cao",
"năng lượng mức thấp"
],
"a": 0,
"e": "Bảo toàn năng lượng.",
"en": [
"The photon energy equals",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trạng thái cơ bản là trạng thái có",
"o": [
"năng lượng cao nhất",
"năng lượng thấp nhất",
"năng lượng bằng 0",
"thời gian sống 10⁻⁸ s"
],
"a": 1,
"e": "Bền.",
"en": [
"The ground state has",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vạch phát xạ và vạch hấp thụ của cùng một nguyên tố",
"o": [
"trùng vị trí bước sóng",
"không liên quan",
"lệch nhau 100 nm",
"đối xứng qua màu lục"
],
"a": 0,
"e": "Cùng hiệu mức.",
"en": [
"Emission and absorption lines of an element",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Trong vùng cấm, electron",
"o": [
"không thể có năng lượng ấy",
"chuyển động nhanh nhất",
"tích tụ rất nhiều",
"trở thành photon"
],
"a": 0,
"e": "Định nghĩa.",
"en": [
"In the forbidden gap electrons",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Chất có vùng cấm rộng nhất là",
"o": [
"kim loại",
"bán dẫn",
"điện môi",
"chất điện phân"
],
"a": 2,
"e": "Vài eV.",
"en": [
"The widest gap belongs to",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Khi nhiệt độ tăng, điện trở của bán dẫn tinh khiết",
"o": [
"tăng",
"không đổi",
"thành vô cùng",
"giảm"
],
"a": 3,
"e": "Nhiều hạt tải.",
"en": [
"Semiconductor resistance on heating",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Lỗ trống là",
"o": [
"một proton tự do",
"một neutron",
"một ion âm",
"chỗ thiếu electron ở vùng hoá trị, coi như hạt dương"
],
"a": 3,
"e": "Hạt tải trong bán dẫn.",
"en": [
"A hole is",
[
"",
"",
"",
""
],
""
]
},
{
"q": "Vùng cấm của silicon cỡ",
"o": [
"1 eV",
"100 eV",
"10⁻⁶ eV",
"1 MeV"
],
"a": 0,
"e": "1,12 eV.",
"en": [
"Silicon gap",
[
"",
"",
"",
""
],
""
]
}
]
}
}
]);
Object.assign(VIDEOS, {
"121.1": [
{
"id": "SVKZx7jW4n8",
"t": "Thầy Vũ Tuấn Anh – Bài 1: Cấu trúc của chất. Sự chuyển thể (KNTT)",
"en": "Lesson 1 lecture (Vietnamese)",
"n": "Bay hơi và sôi khác nhau ở những điểm nào?",
"ne": ""
},
{
"id": "bwGim-eceS8",
"t": "Edukite – The arrangement of particles in solids, liquids and gases",
"en": "Particles in solids, liquids and gases",
"n": "Phân tử ở thể lỏng chuyển động khác thể rắn thế nào?",
"ne": ""
}
],
"121.2": [
{
"id": "LtPQJ4Nzpl4",
"t": "OLM – Nội năng. Định luật I của nhiệt động lực học (Vật lí 12)",
"en": "Internal energy and the first law (Vietnamese)",
"n": "Khi nào A dương, khi nào A âm?",
"ne": ""
},
{
"id": "O7HwhkYt6YU",
"t": "The First Law of Thermodynamics: internal energy, heat and work",
"en": "The first law of thermodynamics",
"n": "Người nói dùng ΔE = q + w: so với ΔU = A + Q có giống không?",
"ne": ""
}
],
"121.3": [
{
"id": "J51OOb4eWC4",
"t": "Thầy Vũ Tuấn Anh – Bài 3: Nhiệt độ. Thang nhiệt độ – nhiệt kế (KNTT)",
"en": "Lesson 3 lecture (Vietnamese)",
"n": "Vì sao thang Kelvin không có nhiệt độ âm?",
"ne": ""
},
{
"id": "eEJqaNaq9v8",
"t": "Khan Academy – Absolute temperature and the Kelvin scale",
"en": "Absolute temperature and the Kelvin scale",
"n": "Độ không tuyệt đối được xác định thế nào?",
"ne": ""
}
],
"121.4": [
{
"id": "fBBU1MYvNqQ",
"t": "Thí nghiệm Vật lí 12: đo nhiệt dung riêng của nước",
"en": "Measuring c of water (Vietnamese)",
"n": "Người làm thí nghiệm giảm hao phí nhiệt bằng cách nào?",
"ne": ""
},
{
"id": "HAPmwu7byGM",
"t": "GCSE Required Practical: specific heat capacity",
"en": "Required practical: specific heat capacity",
"n": "Vì sao phải bọc cách nhiệt khối kim loại?",
"ne": ""
}
],
"121.5": [
{
"id": "mRd9ywV1rEQ",
"t": "Vật lí 12 – Bài 5: đo nhiệt nóng chảy riêng của nước đá (thí nghiệm SGK)",
"en": "Measuring λ of ice (Vietnamese)",
"n": "Vì sao phải khuấy liên tục trong khi đun?",
"ne": ""
},
{
"id": "D5T7GZAuffc",
"t": "Measuring the specific latent heat of fusion of ice",
"en": "Specific latent heat of fusion of ice",
"n": "Cách làm này khác SGK ở điểm nào?",
"ne": ""
}
],
"121.6": [
{
"id": "-vyFlBzEx0Q",
"t": "Thí nghiệm Vật lí 12: đo nhiệt hoá hơi riêng của nước",
"en": "Measuring L of water (Vietnamese)",
"n": "Vì sao phải mở nắp nhiệt lượng kế?",
"ne": ""
},
{
"id": "VcTvVwmzBbo",
"t": "The specific latent heat of vaporisation of water – experiment",
"en": "Latent heat of vaporisation of water",
"n": "Sai số chủ yếu đến từ đâu?",
"ne": ""
}
],
"121.7": [
{
"id": "qr3EOqm43mE",
"t": "Vật lí 12 KNTT – Bài 7: Bài tập Vật lí nhiệt",
"en": "Lesson 7 problems (Vietnamese)",
"n": "Người giảng chia bài toán thành mấy giai đoạn?",
"ne": ""
},
{
"id": "AhKRUA4_viY",
"t": "How much thermal energy turns ice into steam? – heating curve problems",
"en": "Turning ice into steam – heating curve problems",
"n": "Giai đoạn nào cần nhiều năng lượng nhất?",
"ne": ""
}
],
"122.1": [
{
"id": "d3olkzJX9AA",
"t": "Thầy Vũ Tuấn Anh – Bài 8: Mô hình động học phân tử chất khí (KNTT)",
"en": "The kinetic model of gases (Vietnamese)",
"n": "Chuyển động Brown chứng tỏ điều gì?",
"ne": ""
},
{
"id": "yLoR__BFuRY",
"t": "Kinetic Molecular Theory: assumptions, visualizations and limitations",
"en": "Kinetic molecular theory",
"n": "Which assumption explains why gases compress easily?",
"ne": ""
}
],
"122.2": [
{
"id": "iPZCsEMSsmo",
"t": "Thí nghiệm minh hoạ định luật Boyle",
"en": "Verifying Boyle’s law (Vietnamese)",
"n": "Vì sao phải nén khí thật chậm?",
"ne": ""
},
{
"id": "N5xft2fIqQU",
"t": "Boyle's Law demonstrations",
"en": "Boyle’s law demonstrations",
"n": "What happens to the balloon when the pressure drops?",
"ne": ""
}
],
"122.3": [
{
"id": "0lOPMkNNQ_w",
"t": "Thí nghiệm minh hoạ định luật Charles",
"en": "Demonstrating Charles’s law (Vietnamese)",
"n": "Vì sao pit-tông phải trơn?",
"ne": ""
},
{
"id": "pWfyGwEuhyA",
"t": "Charles's Law – A-level practical",
"en": "Charles’s law practical",
"n": "How is absolute zero estimated from the graph?",
"ne": ""
}
],
"122.4": [
{
"id": "d_HzVpSAO0w",
"t": "Thầy Vũ Tuấn Anh – Bài 11: Phương trình trạng thái (KNTT)",
"en": "The ideal gas equation (Vietnamese)",
"n": "Vì sao phải đổi nhiệt độ sang kelvin?",
"ne": ""
},
{
"id": "qObcdZj8YTM",
"t": "Khan Academy – The ideal gas law PV = nRT",
"en": "The ideal gas law PV = nRT",
"n": "Which units must be used with R = 8.31?",
"ne": ""
}
],
"122.5": [
{
"id": "F-nuzg9rl_0",
"t": "Thầy Vũ Tuấn Anh – Bài 12: Áp suất và động năng phân tử (KNTT)",
"en": "Pressure and kinetic energy (Vietnamese)",
"n": "Vì sao có thừa số 1/3?",
"ne": ""
},
{
"id": "2DzA2_ej_SU",
"t": "Molecular Kinetic Theory: a simple derivation",
"en": "Deriving the kinetic theory equation",
"n": "Why is the momentum change 2mc?",
"ne": ""
}
],
"122.6": [
{
"id": "5zv8l31pg5U",
"t": "Bài 13: Bài tập về khí lí tưởng (KNTT)",
"en": "Ideal gas problems (Vietnamese)",
"n": "Bước đầu tiên khi giải là gì?",
"ne": ""
},
{
"id": "kzESbNoNTn4",
"t": "Gas law practice problems: Boyle, Charles, Gay-Lussac, combined",
"en": "Gas law practice problems",
"n": "Which law fits each problem?",
"ne": ""
}
],
"123.1": [
{
"id": "2XLaGSER2zo",
"t": "Thầy Vũ Tuấn Anh – Bài 14: Từ trường (KNTT)",
"en": "Magnetic field (Vietnamese)",
"n": "Từ trường được phát hiện bằng cách nào?",
"ne": ""
},
{
"id": "IJgzVaTPEow",
"t": "Plotting magnetic field lines",
"en": "Plotting magnetic field lines",
"n": "How does a plotting compass trace a field line?",
"ne": ""
}
],
"123.2": [
{
"id": "D-kzTbOIPv4",
"t": "Thầy Vũ Tuấn Anh – Bài 15: Lực từ, cảm ứng từ (KNTT)",
"en": "Force on a current (Vietnamese)",
"n": "Quy tắc bàn tay trái đặt tay thế nào?",
"ne": ""
},
{
"id": "F1PWnu01IQg",
"t": "Force on a current-carrying wire in a magnetic field",
"en": "Force on a current-carrying wire",
"n": "What happens when the current is reversed?",
"ne": ""
}
],
"123.3": [
{
"id": "kw9hX_bu5TY",
"t": "Thầy Vũ Tuấn Anh – Bài 16: Từ thông, cảm ứng điện từ (KNTT)",
"en": "Flux and induction (Vietnamese)",
"n": "Kim điện kế lệch khi nào?",
"ne": ""
},
{
"id": "M856bqqbZcM",
"t": "Faraday’s law demo: pipe and magnet",
"en": "Faraday’s law demo: pipe and magnet",
"n": "Why does the magnet fall slowly in the pipe?",
"ne": ""
}
],
"123.4": [
{
"id": "daQUVmCvcCQ",
"t": "Thầy Vũ Tuấn Anh – Bài 17: Máy phát điện xoay chiều (KNTT)",
"en": "AC generators (Vietnamese)",
"n": "Vì sao cần vành khuyên và chổi quét?",
"ne": ""
},
{
"id": "gQyamjPrw-U",
"t": "AC generator 3D animation",
"en": "AC generator 3D animation",
"n": "When is the e.m.f. zero?",
"ne": ""
}
],
"123.5": [
{
"id": "UahwyxBBlo8",
"t": "Thầy Vũ Tuấn Anh – Bài 18: Ứng dụng cảm ứng điện từ (KNTT)",
"en": "Applications of induction (Vietnamese)",
"n": "Vì sao máy biến áp không dùng được với dòng một chiều?",
"ne": ""
},
{
"id": "QYSz8OWct48",
"t": "Eddy currents in transformers, with demonstrations",
"en": "Eddy currents in transformers",
"n": "How do laminations reduce eddy currents?",
"ne": ""
}
],
"123.6": [
{
"id": "nesUntRwA5Q",
"t": "Thầy Vũ Tuấn Anh – Bài 19: Điện từ trường, sóng điện từ (KNTT)",
"en": "EM waves (Vietnamese)",
"n": "Vì sao sóng điện từ truyền được trong chân không?",
"ne": ""
},
{
"id": "ZAkRoCMhzeQ",
"t": "Electromagnetic waves visualised in 3D",
"en": "EM waves visualised in 3D",
"n": "How are E and B oriented?",
"ne": ""
}
],
"123.7": [
{
"id": "H_GMkYWu6dc",
"t": "Bài 20: Bài tập về từ trường (KNTT)",
"en": "Exercises (Vietnamese)",
"n": "Góc α trong từ thông là góc nào?",
"ne": ""
},
{
"id": "LDOa7UdfcMQ",
"t": "Faraday’s law, magnetic flux and induced emf",
"en": "Flux and induced e.m.f. problems",
"n": "How is flux change turned into e.m.f.?",
"ne": ""
}
],
"124.1": [
{
"id": "DrHalQa0fuk",
"t": "Thầy Vũ Tuấn Anh – Bài 21: Cấu trúc hạt nhân (KNTT)",
"en": "Cấu trúc hạt nhân (tiếng Việt)",
"n": "Thí nghiệm tán xạ cho biết gì?",
"ne": ""
},
{
"id": "XBqHkraf8iE",
"t": "Rutherford gold foil experiment",
"en": "Rutherford gold foil experiment",
"n": "Why did a few particles bounce back?",
"ne": ""
}
],
"124.2": [
{
"id": "zFBpC4wdeuY",
"t": "Bài 22: Phản ứng hạt nhân và năng lượng liên kết (KNTT)",
"en": "Phản ứng hạt nhân (tiếng Việt)",
"n": "Độ hụt khối là gì?",
"ne": ""
},
{
"id": "G7orp_PPO-8",
"t": "Why do both fission and fusion generate energy?",
"en": "Fission and fusion energy",
"n": "Why can both release energy?",
"ne": ""
}
],
"124.3": [
{
"id": "9J8D775y3TY",
"t": "Bài 23: Hiện tượng phóng xạ (KNTT)",
"en": "Hiện tượng phóng xạ (tiếng Việt)",
"n": "Ba loại tia khác nhau thế nào?",
"ne": ""
},
{
"id": "IDkNlU7zKYU",
"t": "Half life – FuseSchool",
"en": "Half life",
"n": "What happens after two half-lives?",
"ne": ""
}
],
"124.4": [
{
"id": "gKMYooV9ArY",
"t": "Bài 24: Công nghiệp hạt nhân (KNTT)",
"en": "Công nghiệp hạt nhân (tiếng Việt)",
"n": "Nhà máy điện hạt nhân gồm gì?",
"ne": ""
},
{
"id": "jpDRfaWYk3I",
"t": "How does a nuclear power plant work?",
"en": "How a nuclear power plant works",
"n": "What do the control rods do?",
"ne": ""
}
],
"124.5": [
{
"id": "lkvsGBIuYxw",
"t": "Bài 25: Bài tập về vật lí hạt nhân (KNTT)",
"en": "Bài tập hạt nhân (tiếng Việt)",
"n": "Các dạng bài thường gặp?",
"ne": ""
},
{
"id": "_pcPz1VXVms",
"t": "Solving half-life problems",
"en": "Solving half-life problems",
"n": "How many half-lives have passed?",
"ne": ""
}
],
"131.1": [
{
"id": "QHYF5xeZ7vs",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 1: Đặc trưng của dòng điện xoay chiều",
"en": "Why root-mean-square?",
"n": "So sánh công suất của dòng một chiều 1 A và dòng xoay chiều có I₀ = 1 A.",
"ne": ""
},
{
"id": "ERIToctYUcQ",
"t": "The Organic Chemistry Tutor – AC vs DC: RMS voltage, peak current, average power",
"en": "RMS values explained",
"n": "Why is the mean of i not useful?",
"ne": ""
}
],
"131.2": [
{
"id": "OiNzsNAeDoU",
"t": "Vật lý THPT QT – Chuyên đề VL 12 KNTT, Bài 2: Mạch RLC mắc nối tiếp",
"en": "Impedance",
"n": "Tính Z khi R = 40 Ω, hiệu giữa cảm kháng và dung kháng là 30 Ω.",
"ne": ""
},
{
"id": "2GvqQvohP2k",
"t": "The Organic Chemistry Tutor – Series RLC circuits and reactance",
"en": "Series RLC circuits",
"n": "What happens to the current at resonance?",
"ne": ""
}
],
"131.3": [
{
"id": "aFeSIjO0Rfs",
"t": "Thầy Vũ Ngọc Anh – Vật lí 12 KNTT: Máy biến áp",
"en": "Why high voltage?",
"n": "Giải thích vì sao dòng xoay chiều thắng thế dòng một chiều cuối thế kỉ XIX.",
"ne": ""
},
{
"id": "7RtBUEZbKmI",
"t": "Cognito – GCSE Physics: How transformers work",
"en": "How transformers work",
"n": "Why does a transformer not work with d.c.?",
"ne": ""
}
],
"131.4": [
{
"id": "B7D5tYk5czs",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 4: Chỉnh lưu dòng điện xoay chiều",
"en": "From a.c. to d.c.",
"n": "Kể tên ba thiết bị trong nhà có mạch chỉnh lưu.",
"ne": ""
},
{
"id": "6WA-T_lQo7o",
"t": "LearnEngg – Operation of a bridge rectifier (animation)",
"en": "Bridge rectifier",
"n": "Why is full-wave better than half-wave?",
"ne": ""
}
],
"132.1": [
{
"id": "RnuGsZ34iDw",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 5: Tia X",
"en": "X-rays in daily life",
"n": "Kể hai nơi ngoài bệnh viện có dùng tia X.",
"ne": ""
},
{
"id": "4k3acNVCh1M",
"t": "Physeeks – X-ray production (A-level medical physics)",
"en": "How X-rays are made",
"n": "What happens to the energy of the electrons?",
"ne": ""
}
],
"132.2": [
{
"id": "nxsc_lm6hvQ",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 6: Chụp X-quang, chụp cắt lớp",
"en": "Film or computer?",
"n": "Nêu một ưu điểm của ảnh số so với ảnh phim.",
"ne": ""
},
{
"id": "QzGmZzUoGrI",
"t": "PhysicsHigh – Understanding CT scans",
"en": "How CT works",
"n": "Why does the X-ray tube rotate?",
"ne": ""
}
],
"132.3": [
{
"id": "jds6U-ba_dA",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 7: Siêu âm",
"en": "Listening to echoes",
"n": "Kể một con vật định vị bằng siêu âm.",
"ne": ""
},
{
"id": "sTcqtljxLOk",
"t": "Khan Academy Medicine – Ultrasound medical imaging",
"en": "How ultrasound imaging works",
"n": "Why is a gel put on the skin?",
"ne": ""
}
],
"132.4": [
{
"id": "259uMZT7g5s",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 8: Chụp cộng hưởng từ",
"en": "Tiny magnets in the body",
"n": "Vì sao phải tháo đồng hồ, chìa khoá trước khi vào phòng MRI?",
"ne": ""
},
{
"id": "nFkBhUYynUw",
"t": "Science Museum – How does an MRI machine work?",
"en": "How MRI works",
"n": "What do the radio waves do to the protons?",
"ne": ""
}
],
"133.1": [
{
"id": "pL_VD-Du7Fk",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 9: Hiệu ứng quang điện",
"en": "Light as particles",
"n": "Vì sao ánh sáng đỏ rất mạnh vẫn không làm electron bật khỏi tấm kẽm?",
"ne": ""
},
{
"id": "6VqNz4oT0ng",
"t": "Physics Online – The photoelectric effect",
"en": "The photoelectric effect",
"n": "What does the work function mean?",
"ne": ""
}
],
"133.2": [
{
"id": "aoGbaSmnjNo",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 10: Lưỡng tính sóng hạt",
"en": "Matter waves",
"n": "Nêu một thiết bị khai thác tính sóng của electron.",
"ne": ""
},
{
"id": "q80rdZLspoc",
"t": "Science Shorts – Electron diffraction",
"en": "Electron diffraction",
"n": "What happens to the rings when the voltage rises?",
"ne": ""
}
],
"133.3": [
{
"id": "zHxxg6YWZG0",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 11: Quang phổ vạch",
"en": "Fingerprints of atoms",
"n": "Làm thế nào biết thành phần của một ngôi sao ở rất xa?",
"ne": ""
},
{
"id": "xhaDuAkpF8A",
"t": "Physics Online – Emission and absorption line spectra",
"en": "Line spectra",
"n": "Why are only certain wavelengths emitted?",
"ne": ""
}
],
"133.4": [
{
"id": "bOR50b8FgXE",
"t": "CƯỜNG DT – Chuyên đề VL 12, Bài 12: Vùng năng lượng",
"en": "Bands and chips",
"n": "Kể hai thiết bị trong nhà có dùng vật liệu bán dẫn.",
"ne": ""
},
{
"id": "zdmEaXnB-5Q",
"t": "PhysicsHigh – Band theory explained",
"en": "Band theory",
"n": "Why does a semiconductor conduct better when heated?",
"ne": ""
}
]
});

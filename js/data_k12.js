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
"q": "Theo đồ thị hai đường đẳng nhiệt, cắt bằng đường đẳng áp có V₁ < V₂ thì",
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
]
});

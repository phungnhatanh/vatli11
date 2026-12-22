/* Chuyên đề II: Truyền thông tin bằng sóng vô tuyến (Bài 4–6) */
CH.push({
  id: 6, kind: 'cd', rn: 'II', color: '#e11d48', icon: '📡', title: 'Truyền thông tin bằng sóng vô tuyến', en: 'Transmitting information by radio waves',
  desc: 'Biến điệu AM – FM, tín hiệu tương tự và tín hiệu số, suy giảm tín hiệu và đơn vị decibel.',
  lessons: [
  { id: '6.1', no: 4, title: 'Biến điệu', sim: 'modul',
    en: { title: 'Modulation',
      sum: 'Modulation uses a high-frequency carrier wave to carry a low-frequency audio signal over long distances. In amplitude modulation (AM) the carrier amplitude follows the audio signal and the bandwidth is B = 2f_m. In frequency modulation (FM) the carrier frequency follows the signal; FM has better sound quality and less noise but needs a wider channel and has a shorter range. The wavelength of a channel is λ = c/f.',
      vocab: [['biến điệu','modulation'],['sóng mang','carrier wave'],['sóng âm tần','audio-frequency signal'],['biến điệu biên độ (AM)','amplitude modulation'],['biến điệu tần số (FM)','frequency modulation'],['băng thông','bandwidth'],['tầng điện li','ionosphere'],['nhiễu','noise']],
      html: `<div class="prose"><p>Signals that carry information (speech, music, video) have a low frequency and cannot travel far. <b>Modulation</b> uses a high-frequency electromagnetic wave, the <b>carrier</b>, to carry the low-frequency <b>audio signal</b> over long distances. There are three ways: AM (amplitude), FM (frequency) and PM (phase).</p>
<h3>Amplitude modulation (AM)</h3>
<p>The amplitude of the carrier follows the audio signal; its frequency and phase stay the same. The audio signal becomes the <b>envelope</b> of the modulated wave. It is made with a multiplier.</p>
${FM('B<sub>AM</sub> = 2f<sub>m</sub>', 'f<sub>m</sub>: highest audio frequency (4–5 kHz for speech and music) ⇒ each AM station needs 9–10 kHz')}
<p>AM band: Europe and Asia 526.5–1606.5 kHz, channels 9 kHz apart; the Americas 525–1705 kHz, channels 10 kHz apart.</p>
<h3>Frequency modulation (FM)</h3>
<p>The frequency of the carrier follows the amplitude of the audio signal; the peak amplitude and phase stay the same. It is made with a voltage-controlled oscillator (VCO).</p>
${FM('B<sub>FM</sub> = 2(1 + b)B', 'b depends on the technique; stereo sound has B ≈ 15 kHz')}
<p>FM band (VHF): 87.5–108 MHz, channels 100 kHz apart in Vietnam (200 kHz in some countries).</p>
<table class="t"><tr><th></th><th>AM</th><th>FM</th></tr><tr><td>Information carried by</td><td>carrier amplitude</td><td>carrier frequency</td></tr><tr><td>Frequency band</td><td>530–1700 kHz</td><td>88–108 MHz</td></tr><tr><td>Channel bandwidth</td><td>small (9–10 kHz)</td><td>large (100–200 kHz)</td></tr><tr><td>Sound quality</td><td>poorer</td><td>better</td></tr><tr><td>Range</td><td>wide (reflected by the ionosphere)</td><td>narrower (not reflected)</td></tr><tr><td>Noise</td><td>easily affected</td><td>little affected</td></tr></table>
<h3>Communication channels</h3>
<table class="t"><tr><th>Channel</th><th>AM</th><th>FM</th><th>TV (VHF, UHF)</th><th>Microwave (SHF)</th><th>Optical fibre</th></tr><tr><td>Frequency</td><td>530 kHz–1700 kHz</td><td>88–108 MHz</td><td>30–3000 MHz</td><td>300 MHz–300 GHz</td><td>187–374 THz</td></tr></table>
${FM('λ = ' + F('c', 'f') + '   (c = 3·10<sup>8</sup> m/s)', 'wavelength of the carrier')}</div>` },
    goal: 'Nêu khái niệm biến điệu, sóng mang; mô tả AM, FM và băng thông; so sánh AM – FM; tính bước sóng của kênh truyền thông.',
    html: `<div class="prose"><p>Tín hiệu mang thông tin (tiếng nói, nhạc, hình ảnh) có tần số thấp nên không truyền đi xa được. <b>Biến điệu</b> là dùng sóng điện từ cao tần (<b>sóng mang</b>) để mang tín hiệu tần số thấp (<b>sóng âm tần</b>) đi xa. Có ba cách: biến điệu biên độ (AM), tần số (FM) và pha (PM).</p>
<h3>Biến điệu biên độ (AM)</h3>
<p>Biên độ sóng mang thay đổi theo sóng âm tần; tần số và pha của sóng mang giữ nguyên. Sóng âm tần trở thành <b>đường bao</b> của sóng đã biến điệu. Thực hiện bằng bộ nhân.</p>
${FM('B<sub>AM</sub> = 2f<sub>m</sub>', 'f<sub>m</sub>: tần số cao nhất của tín hiệu âm tần (4–5 kHz với tiếng nói, nhạc) ⇒ mỗi đài AM cần 9–10 kHz')}
<p>Dải AM: châu Âu, châu Á 526,5–1606,5 kHz, các kênh cách nhau 9 kHz; châu Mỹ 525–1705 kHz, cách nhau 10 kHz.</p>
<h3>Biến điệu tần số (FM)</h3>
<p>Tần số sóng mang thay đổi theo biên độ sóng âm tần; biên độ đỉnh và pha giữ nguyên. Thực hiện bằng bộ dao động điều khiển bằng điện áp (VCO).</p>
${FM('B<sub>FM</sub> = 2(1 + b)B', 'b phụ thuộc kĩ thuật biến điệu; âm thanh nổi có B ≈ 15 kHz')}
<p>Dải FM (VHF): 87,5–108 MHz, khoảng cách kênh 100 kHz ở Việt Nam (200 kHz ở một số nước).</p>
<table class="t"><tr><th></th><th>AM</th><th>FM</th></tr><tr><td>Thông tin mang bởi</td><td>biên độ sóng mang</td><td>tần số sóng mang</td></tr><tr><td>Dải tần</td><td>530–1700 kHz</td><td>88–108 MHz</td></tr><tr><td>Băng thông kênh</td><td>nhỏ (9–10 kHz)</td><td>lớn (100–200 kHz)</td></tr><tr><td>Chất lượng âm thanh</td><td>kém hơn</td><td>tốt hơn</td></tr><tr><td>Phạm vi phủ sóng</td><td>rộng (phản xạ tầng điện li)</td><td>hẹp hơn (không phản xạ)</td></tr><tr><td>Nhiễu</td><td>dễ bị ảnh hưởng</td><td>ít bị ảnh hưởng</td></tr></table>
<h3>Các kênh truyền thông</h3>
<table class="t"><tr><th>Kênh</th><th>AM</th><th>FM</th><th>Truyền hình (VHF, UHF)</th><th>Viba (SHF)</th><th>Sợi quang</th></tr><tr><td>Dải tần</td><td>530 kHz–1700 kHz</td><td>88–108 MHz</td><td>30–3000 MHz</td><td>300 MHz–300 GHz</td><td>187–374 THz</td></tr></table>
${FM('λ = ' + F('c', 'f') + '   (c = 3·10<sup>8</sup> m/s)', 'bước sóng của sóng mang')}</div>`,
    ex: [
      { q: 'Trong dải 526,5 kHz – 1606,5 kHz, các kênh radio AM cách nhau 9 kHz. Có bao nhiêu kênh? Mỗi kênh chiếm băng thông bao nhiêu nếu tín hiệu âm tần có f<sub>m</sub> = 4,5 kHz?', hint: 'Số kênh = (khoảng tần số)/(khoảng cách kênh) + 1 (tính cả hai đầu mút). B = 2f<sub>m</sub>.',
        sol: 'Số kênh = (1606,5 − 526,5)/9 + 1 = 121 kênh. Băng thông B = 2·4,5 = 9 kHz đúng bằng khoảng cách giữa hai kênh, nên về nguyên tắc các kênh không chồng lấn lên nhau và có thể hoạt động cùng lúc.',
        en: ['In the band 526.5 kHz – 1606.5 kHz, AM radio channels are 9 kHz apart. How many channels are there? How much bandwidth does each need if the audio signal has f<sub>m</sub> = 4.5 kHz?', 'Number of channels = (frequency range)/(channel spacing) + 1 (both ends counted). B = 2f<sub>m</sub>.', 'Number of channels = (1606.5 − 526.5)/9 + 1 = 121. The bandwidth B = 2·4.5 = 9 kHz equals the channel spacing, so in principle the channels do not overlap and can operate at the same time.'] },
      { q: 'Băng FM 88 – 108 MHz có khoảng cách kênh 100 kHz, mỗi đài FM cần băng thông khoảng 200 kHz. Có khoảng bao nhiêu kênh? Có thể có bao nhiêu đài hoạt động cùng lúc ở một khu vực?', hint: 'Số kênh = 20 MHz/100 kHz. Mỗi đài chiếm 200 kHz = hai khoảng cách kênh.',
        sol: 'Khoảng (108 − 88)/0,1 = 200 kênh. Mỗi đài chiếm 200 kHz nên che mất kênh kề nó, vì vậy chỉ khoảng 200/2 = 100 đài hoạt động cùng lúc.',
        en: ['The FM band 88 – 108 MHz has a channel spacing of 100 kHz, and each FM station needs a bandwidth of about 200 kHz. About how many channels are there? How many stations can operate at the same time in one area?', 'Number of channels = 20 MHz/100 kHz. Each station occupies 200 kHz = two channel spacings.', 'About (108 − 88)/0.1 = 200 channels. Each station occupies 200 kHz and so covers the neighbouring channel, hence only about 200/2 = 100 stations can operate at once.'] },
      { q: 'Tính bước sóng của sóng mang FM có tần số 99,9 MHz và của sóng mang AM có tần số 900 kHz.', hint: 'λ = c/f, đổi MHz, kHz sang Hz.',
        sol: 'FM: λ = 3·10<sup>8</sup>/(99,9·10<sup>6</sup>) ≈ 3,0 m. AM: λ = 3·10<sup>8</sup>/(9·10<sup>5</sup>) ≈ 333 m. Sóng AM dài hơn nhiều nên nhiễu xạ và phản xạ tầng điện li tốt, truyền được xa.',
        en: ['Find the wavelength of an FM carrier of frequency 99.9 MHz and of an AM carrier of frequency 900 kHz.', 'λ = c/f; convert MHz and kHz to Hz.', 'FM: λ = 3·10<sup>8</sup>/(99.9·10<sup>6</sup>) ≈ 3.0 m. AM: λ = 3·10<sup>8</sup>/(9·10<sup>5</sup>) ≈ 333 m. The AM wave is much longer, diffracts well and is reflected by the ionosphere, so it travels far.'] }],
    quiz: [
      QE('Biến điệu là quá trình', ['khuếch đại sóng âm tần', 'dùng sóng cao tần (sóng mang) để mang tín hiệu tần số thấp đi xa', 'tách tín hiệu âm tần khỏi sóng mang', 'chuyển tín hiệu tương tự thành tín hiệu số'], 1, 'Biến điệu gắn tín hiệu tần số thấp lên sóng mang cao tần.',
        'Modulation is the process of', ['amplifying the audio signal', 'using a high-frequency carrier to carry a low-frequency signal over long distances', 'separating the audio signal from the carrier', 'converting an analog signal into a digital one'], 'Modulation places a low-frequency signal on a high-frequency carrier.'),
      QE('Trong biến điệu biên độ (AM), đại lượng nào của sóng mang thay đổi theo sóng âm tần?', ['Tần số', 'Biên độ', 'Pha ban đầu', 'Tốc độ truyền'], 1, 'AM: biên độ thay đổi; tần số và pha giữ nguyên.',
        'In amplitude modulation (AM), which quantity of the carrier follows the audio signal?', ['Frequency', 'Amplitude', 'Initial phase', 'Speed of propagation'], 'AM: the amplitude changes while the frequency and phase stay the same.'),
      QE('Tín hiệu âm tần có f<sub>m</sub> = 5 kHz. Băng thông của tín hiệu AM là', ['2,5 kHz', '5 kHz', '10 kHz', '15 kHz'], 2, 'B<sub>AM</sub> = 2f<sub>m</sub> = 10 kHz.',
        'The audio signal has f<sub>m</sub> = 5 kHz. The bandwidth of the AM signal is', ['2.5 kHz', '5 kHz', '10 kHz', '15 kHz'], 'B<sub>AM</sub> = 2f<sub>m</sub> = 10 kHz.'),
      QE('So với AM, biến điệu FM có đặc điểm', ['chất lượng âm thanh tốt hơn, ít nhiễu hơn nhưng phạm vi phủ sóng hẹp hơn', 'băng thông nhỏ hơn và phủ sóng rộng hơn', 'chất lượng âm thanh kém hơn và dễ nhiễu hơn', 'không cần sóng mang'], 0, 'FM cần kênh rộng (100–200 kHz), chất lượng tốt, ít nhiễu nhưng không phản xạ tầng điện li nên phủ sóng hẹp hơn.',
        'Compared with AM, FM modulation', ['gives better sound quality and less noise but a shorter range', 'needs a smaller bandwidth and has a wider range', 'gives poorer sound quality and is noisier', 'needs no carrier wave'], 'FM needs a wide channel (100–200 kHz) and gives good, low-noise sound, but it is not reflected by the ionosphere so its range is shorter.'),
      QE('Sóng mang FM có tần số 100 MHz có bước sóng bằng', ['0,3 m', '3 m', '30 m', '300 m'], 1, 'λ = c/f = 3·10<sup>8</sup>/10<sup>8</sup> = 3 m.',
        'An FM carrier of frequency 100 MHz has a wavelength of', ['0.3 m', '3 m', '30 m', '300 m'], 'λ = c/f = 3·10<sup>8</sup>/10<sup>8</sup> = 3 m.')] },

  { id: '6.2', no: 5, title: 'Tín hiệu tương tự và tín hiệu số', sim: 'adc',
    en: { title: 'Analog and digital signals',
      sum: 'An analog signal is continuous in time with infinitely many levels; a digital signal is discrete and takes a finite number of levels, each carrying bits. Digital transmission has less noise and errors, is easy to restore, process, store and secure, but needs more bandwidth. In a transmission system an ADC converts the analog signal to digital before transmission and a DAC converts it back at the receiver, because loudspeakers and ears need analog signals.',
      vocab: [['tín hiệu tương tự','analog signal'],['tín hiệu số','digital signal'],['bit','bit'],['bộ chuyển đổi ADC','analog-to-digital converter (ADC)'],['bộ chuyển đổi DAC','digital-to-analog converter (DAC)'],['tách sóng','demodulation (detection)'],['mức điện áp','voltage level']],
      html: `<div class="prose"><h3>Analog signal</h3>
<p>A signal that is <b>continuous</b> in time and takes infinitely many values. It can be periodic (sine, cosine) or non-periodic. Example: an AC current at 50 Hz has T = 1/f = 0.02 s = 20 ms. The signal from a microphone and old telephone and black-and-white TV signals are analog.</p>
<h3>Digital signal</h3>
<p>A signal that is <b>discrete</b> in time, usually a square pulse, taking a finite number of levels. For example "1" is a positive voltage and "0" is zero voltage. The <b>bit</b> (0 or 1) is the smallest unit of information. A signal with 2<sup>n</sup> levels carries n bits per level.</p>
<h3>Analog and digital transmission</h3>
<table class="t"><tr><th>Analog transmission</th><th>Digital transmission</th></tr><tr><td>Needs little bandwidth</td><td>Needs more bandwidth</td></tr><tr><td>Easily affected by noise</td><td>Less noise and fewer errors; errors are easy to detect and correct</td></tr><tr><td>Hard to restore the original; quality drops with each copy</td><td>Easy to restore, compress, store and process</td></tr><tr><td>—</td><td>High security; allows many users</td></tr></table>
<h3>System with ADC and DAC</h3>
<ul><li><b>ADC</b> (analog → digital) before transmission, for example by PCM. <b>DAC</b> (digital → analog) at reception, because loudspeakers and ears need analog signals.</li>
<li>Transmitter: microphone → amplifier → ADC → modulator → amplifier → transmitting antenna.</li>
<li>Receiver: receiving antenna → processing (tuning, amplifying) → demodulator → DAC → amplifier → loudspeaker.</li></ul>
<div class="note tip">Extension: a signal with highest frequency f<sub>max</sub> must be sampled at least 2f<sub>max</sub> times per second. Telephone speech (up to 4 kHz) is sampled 8000 times/s with 8 bits per sample = 64 kbit/s.</div></div>` },
    goal: 'Phân biệt tín hiệu tương tự và tín hiệu số; nêu ưu, nhược điểm của truyền dữ liệu dạng số; phân tích hệ thống truyền dùng ADC và DAC.',
    html: `<div class="prose"><h3>Tín hiệu tương tự</h3>
<p>Là tín hiệu <b>liên tục</b> theo thời gian, có vô số giá trị. Gồm dạng tuần hoàn (sin, cosin) và không tuần hoàn. Ví dụ: dòng điện xoay chiều 50 Hz có T = 1/f = 0,02 s = 20 ms. Tín hiệu từ micrô, điện thoại cố định, truyền hình đen trắng… là tín hiệu tương tự.</p>
<h3>Tín hiệu số</h3>
<p>Là tín hiệu <b>rời rạc</b> theo thời gian, thường là xung vuông, chỉ nhận một số hữu hạn mức. Ví dụ “1” là điện áp dương, “0” là điện áp 0. <b>Bit</b> (0 hoặc 1) là đơn vị nhỏ nhất biểu diễn thông tin. Tín hiệu 2<sup>n</sup> mức mang n bit trên mỗi mức.</p>
<h3>Truyền dạng tương tự và dạng số</h3>
<table class="t"><tr><th>Truyền tương tự</th><th>Truyền số</th></tr><tr><td>Tốn ít băng thông</td><td>Chiếm nhiều băng thông</td></tr><tr><td>Dễ bị ảnh hưởng bởi nhiễu</td><td>Ít nhiễu, ít lỗi; dễ phát hiện và sửa lỗi</td></tr><tr><td>Khó khôi phục tín hiệu gốc; suy giảm sau mỗi lần sao chép</td><td>Dễ khôi phục, nén, lưu trữ, xử lí</td></tr><tr><td>—</td><td>Bảo mật cao; cho phép nhiều người dùng</td></tr></table>
<h3>Hệ thống truyền dẫn dùng ADC và DAC</h3>
<ul><li><b>ADC</b> (tương tự → số) trước khi truyền, ví dụ kĩ thuật PCM. <b>DAC</b> (số → tương tự) khi nhận, vì loa và tai người cần tín hiệu tương tự.</li>
<li>Bộ phát: micro → khuếch đại → ADC → biến điệu → khuếch đại → anten phát.</li>
<li>Bộ thu: anten thu → xử lí (chọn sóng, khuếch đại) → tách sóng → DAC → khuếch đại → loa.</li></ul>
<div class="note tip">Mở rộng: tín hiệu có tần số cao nhất f<sub>max</sub> phải được lấy mẫu ít nhất 2f<sub>max</sub> lần mỗi giây. Tiếng nói điện thoại (đến 4 kHz) lấy mẫu 8000 lần/s, mỗi mẫu 8 bit = 64 kbit/s.</div></div>`,
    ex: [
      { q: 'Dòng điện xoay chiều dân dụng có tần số 50 Hz. Tính chu kì của nó. Đây là tín hiệu tương tự hay tín hiệu số? Vì sao?', hint: 'T = 1/f. Xét xem tín hiệu có liên tục theo thời gian và nhận vô số giá trị hay không.',
        sol: 'T = 1/50 = 0,02 s = 20 ms. Đây là tín hiệu tương tự (tuần hoàn dạng sin) vì liên tục theo thời gian và điện áp nhận vô số giá trị trong mỗi chu kì.',
        en: ['Household AC has a frequency of 50 Hz. Find its period. Is it an analog or a digital signal? Why?', 'T = 1/f. Decide whether the signal is continuous in time and takes infinitely many values.', 'T = 1/50 = 0.02 s = 20 ms. It is an analog (periodic sine) signal because it is continuous in time and the voltage takes infinitely many values in each period.'] },
      { q: 'Một tín hiệu số có 8 mức điện áp khác nhau. Mỗi mức mang bao nhiêu bit? Tín hiệu 2 mức và 4 mức mang số bit trên mỗi mức là bao nhiêu?', hint: 'Số mức = 2<sup>n</sup> với n là số bit trên mỗi mức.',
        sol: '8 = 2³ nên mỗi mức mang 3 bit. Tín hiệu 2 mức: 2 = 2¹ → 1 bit; tín hiệu 4 mức: 4 = 2² → 2 bit. Càng nhiều mức, mỗi mức mang càng nhiều bit.',
        en: ['A digital signal has 8 different voltage levels. How many bits does each level carry? How many bits per level do 2-level and 4-level signals carry?', 'Number of levels = 2<sup>n</sup>, where n is the number of bits per level.', '8 = 2³, so each level carries 3 bits. A 2-level signal: 2 = 2¹ → 1 bit; a 4-level signal: 4 = 2² → 2 bits. The more levels, the more bits each level carries.'] },
      { q: 'Tiếng nói điện thoại được lấy mẫu 8000 lần/giây, mỗi mẫu mã hóa bằng 8 bit. Tính tốc độ bit và dung lượng dữ liệu của một cuộc gọi dài 1 phút.', hint: 'Tốc độ bit = số mẫu/giây × số bit/mẫu; 8 bit = 1 byte.',
        sol: 'Tốc độ bit = 8000·8 = 64 000 bit/s = 64 kbit/s. Trong 60 s: 64 000·60 = 3,84·10<sup>6</sup> bit = 480 000 byte ≈ 0,48 MB.',
        en: ['Telephone speech is sampled 8000 times per second and each sample is coded with 8 bits. Find the bit rate and the amount of data in a 1-minute call.', 'Bit rate = samples per second × bits per sample; 8 bits = 1 byte.', 'Bit rate = 8000·8 = 64 000 bit/s = 64 kbit/s. In 60 s: 64 000·60 = 3.84·10<sup>6</sup> bits = 480 000 bytes ≈ 0.48 MB.'] }],
    quiz: [
      QE('Tín hiệu tương tự là tín hiệu', ['rời rạc theo thời gian, chỉ có hai mức 0 và 1', 'liên tục theo thời gian, có vô số giá trị', 'luôn là xung vuông', 'chỉ truyền được bằng cáp quang'], 1, 'Tín hiệu tương tự liên tục theo thời gian, có vô số mức biên độ.',
        'An analog signal is a signal that is', ['discrete in time, with only the levels 0 and 1', 'continuous in time, with infinitely many values', 'always a square pulse', 'transmitted only by optical fibre'], 'An analog signal is continuous in time and has infinitely many amplitude levels.'),
      QE('Bit là', ['đơn vị nhỏ nhất biểu diễn thông tin, nhận giá trị 0 hoặc 1', 'đơn vị đo tần số', 'một loại sóng mang', 'đơn vị đo công suất'], 0, 'Một bit là 0 hoặc 1.',
        'A bit is', ['the smallest unit of information, with the value 0 or 1', 'a unit of frequency', 'a type of carrier wave', 'a unit of power'], 'One bit is either 0 or 1.'),
      QE('Ưu điểm của truyền tín hiệu dạng số so với dạng tương tự là', ['chiếm ít băng thông hơn', 'ít nhiễu, dễ khôi phục và xử lí', 'không cần ADC', 'không cần anten'], 1, 'Dạng số ít nhiễu, ít lỗi, dễ lưu trữ và bảo mật, nhưng tốn băng thông hơn.',
        'An advantage of digital over analog transmission is that it', ['uses less bandwidth', 'is less noisy and easy to restore and process', 'needs no ADC', 'needs no antenna'], 'Digital transmission has less noise and fewer errors and is easy to store and secure, but it needs more bandwidth.'),
      QE('Trong hệ thống truyền giọng nói, bộ ADC được đặt ở', ['bộ thu, sau anten', 'bộ phát, sau micro', 'ngay trước loa', 'trong anten'], 1, 'Micro cho tín hiệu tương tự, cần ADC để chuyển thành số trước khi biến điệu và phát.',
        'In a voice transmission system the ADC is placed', ['in the receiver after the antenna', 'in the transmitter after the microphone', 'right before the loudspeaker', 'in the antenna'], 'The microphone gives an analog signal, so an ADC is needed to make it digital before modulation and transmission.'),
      QE('Tín hiệu có 16 mức thì mỗi mức mang', ['2 bit', '3 bit', '4 bit', '16 bit'], 2, '16 = 2⁴ nên mỗi mức mang 4 bit.',
        'A signal with 16 levels carries, per level,', ['2 bits', '3 bits', '4 bits', '16 bits'], '16 = 2⁴, so each level carries 4 bits.')] },

  { id: '6.3', no: 6, title: 'Suy giảm tín hiệu', sim: 'atten',
    en: { title: 'Signal attenuation',
      sum: 'A transmission medium is anything that carries information from source to destination; it can be wired (copper cable, optical fibre) or wireless (radio waves). Attenuation is the loss of signal energy during transmission. It is measured in decibels: dB = 10 lg(P₂/P₁). The loss of a cable is given in dB/km and absolute power in dBm = 10 lg(P/1 mW). Amplifiers are used to compensate for the loss.',
      vocab: [['môi trường truyền dẫn','transmission medium'],['suy giảm tín hiệu','signal attenuation'],['cáp đồng','copper cable'],['cáp sợi quang','optical fibre'],['hữu tuyến','wired'],['vô tuyến','wireless'],['bộ khuếch đại','amplifier'],['đa đường','multipath']],
      html: `<div class="prose"><h3>Transmission media</h3>
<p>A transmission medium is anything that can carry information from the source to the destination: free space, copper cable, optical fibre. They are classified as <b>wired</b> (twisted pair, coaxial cable, optical fibre) and <b>wireless</b> (radio waves, microwaves, infrared). Optical fibre increases the speed and quality of transmission.</p>
<h3>Attenuation</h3>
<p><b>Attenuation</b> is the loss of energy of a signal as it passes through the medium. For example, a wire heats up and part of the signal energy becomes heat. It is overcome with <b>amplifiers</b>.</p>
<table class="t"><tr><th>Copper cable</th><th>Optical fibre</th><th>Wireless</th></tr><tr><td>Length (longer ⇒ more loss), number of joints, temperature, resistance, dielectric loss, radiation</td><td>Absorption by the material and impurities, light scattering, bending of the fibre</td><td>Distance, multipath effects, obstacles, motion of transmitter or receiver, refraction, diffraction, scattering</td></tr></table>
<h3>Units</h3>
${FM('dB = 10 lg ' + F('P<sub>2</sub>', 'P<sub>1</sub>'), 'P<sub>1</sub>: input power, P<sub>2</sub>: output power; dB is a power ratio, not a power')}
${FM('dBm = 10 lg ' + F('P', '1 mW'), 'absolute power referred to 1 mW (0 dBm = 1 mW)')}
<ul><li>Attenuation coefficient in dB/km: single-mode fibre ≈ 0.2 dB/km; multimode ≈ 0.5 dB/km.</li><li>Loss over length L: α·L (dB), so P<sub>out</sub> = P<sub>in</sub>·10<sup>−αL/10</sup>.</li><li>A loss of 3 dB ≈ half the power; 10 dB = a factor of 10; 20 dB = a factor of 100.</li></ul></div>` },
    goal: 'Nêu môi trường truyền dẫn và cách phân loại; nguyên nhân suy giảm tín hiệu; dùng dB, dB/km, dBm để tính suy giảm.',
    html: `<div class="prose"><h3>Môi trường truyền dẫn</h3>
<p>Là bất cứ thứ gì có thể mang thông tin từ nguồn đến đích: không gian tự do, cáp đồng, cáp sợi quang. Phân loại: <b>hữu tuyến</b> (cáp xoắn đôi, cáp đồng trục, cáp quang) và <b>vô tuyến</b> (sóng radio, sóng micro, hồng ngoại). Cáp sợi quang giúp tăng tốc độ truyền và chất lượng tín hiệu.</p>
<h3>Suy giảm tín hiệu</h3>
<p><b>Suy giảm tín hiệu</b> là sự mất mát năng lượng khi tín hiệu truyền qua môi trường. Ví dụ dây dẫn nóng lên, một phần năng lượng tín hiệu thành nhiệt. Khắc phục bằng <b>bộ khuếch đại</b>.</p>
<table class="t"><tr><th>Cáp đồng</th><th>Cáp sợi quang</th><th>Vô tuyến</th></tr><tr><td>Chiều dài (càng dài càng suy giảm), số mối nối, nhiệt độ, điện trở, điện môi, phát xạ</td><td>Vật liệu hấp thụ ánh sáng và tạp chất, tán xạ ánh sáng, sợi bị uốn cong</td><td>Khoảng cách, hiệu ứng đa đường, vật cản, chuyển động của bộ thu/phát, khúc xạ, nhiễu xạ, tán xạ</td></tr></table>
<h3>Đơn vị đo</h3>
${FM('dB = 10 lg ' + F('P<sub>2</sub>', 'P<sub>1</sub>'), 'P<sub>1</sub>: công suất vào, P<sub>2</sub>: công suất ra; dB là tỉ số công suất, không phải công suất')}
${FM('dBm = 10 lg ' + F('P', '1 mW'), 'công suất tuyệt đối so với 1 mW (0 dBm = 1 mW)')}
<ul><li>Hệ số suy hao dB/km: sợi quang đơn mốt ≈ 0,2 dB/km; đa mốt ≈ 0,5 dB/km.</li><li>Suy hao trên chiều dài L: α·L (dB), nên P<sub>ra</sub> = P<sub>vào</sub>·10<sup>−αL/10</sup>.</li><li>Giảm 3 dB ≈ còn một nửa công suất; 10 dB = giảm 10 lần; 20 dB = giảm 100 lần.</li></ul></div>`,
    ex: [
      { q: 'Công suất tín hiệu đầu vào của cáp quang là 2 mW, hệ số suy giảm 0,3 dB/km. Tính công suất đầu ra sau 5 km.', hint: 'Tổng suy giảm = 0,3·5 dB. Dùng P<sub>ra</sub> = P<sub>vào</sub>·10<sup>−dB/10</sup>.',
        sol: 'Suy giảm = 0,3·5 = 1,5 dB. P<sub>ra</sub> = 2·10<sup>−0,15</sup> ≈ 2·0,708 ≈ 1,4 mW.',
        en: ['The input power of an optical fibre is 2 mW and its attenuation coefficient is 0.3 dB/km. Find the output power after 5 km.', 'Total loss = 0.3·5 dB. Use P<sub>out</sub> = P<sub>in</sub>·10<sup>−dB/10</sup>.', 'Loss = 0.3·5 = 1.5 dB. P<sub>out</sub> = 2·10<sup>−0.15</sup> ≈ 2·0.708 ≈ 1.4 mW.'] },
      { q: 'Tín hiệu có công suất 10 mW ở đầu vào và chỉ còn 0,1 mW ở đầu ra. Tính độ suy giảm theo dB.', hint: 'dB = 10 lg(P<sub>2</sub>/P<sub>1</sub>); kết quả âm nghĩa là công suất giảm.',
        sol: 'dB = 10 lg(0,1/10) = 10 lg(10<sup>−2</sup>) = −20 dB, tức suy giảm 20 dB (công suất giảm 100 lần).',
        en: ['A signal has a power of 10 mW at the input and only 0.1 mW at the output. Find the attenuation in dB.', 'dB = 10 lg(P<sub>2</sub>/P<sub>1</sub>); a negative result means the power decreases.', 'dB = 10 lg(0.1/10) = 10 lg(10<sup>−2</sup>) = −20 dB, i.e. an attenuation of 20 dB (the power falls 100 times).'] },
      { q: 'Đổi 5 mW sang dBm và đổi −10 dBm sang mW. Một sợi quang đơn mốt (0,2 dB/km) dài 100 km nhận tín hiệu 0 dBm. Công suất ra là bao nhiêu dBm và mW?', hint: 'dBm = 10 lg(P/1 mW). Suy giảm 100 km: 0,2·100 dB.',
        sol: '5 mW: 10 lg 5 ≈ 7 dBm. −10 dBm: P = 10<sup>−1</sup> = 0,1 mW. Sợi 100 km suy giảm 0,2·100 = 20 dB, nên P<sub>ra</sub> = 0 − 20 = −20 dBm = 0,01 mW = 10 µW. Công suất quá yếu, cần đặt bộ khuếch đại (trạm lặp) trên đường truyền.',
        en: ['Convert 5 mW to dBm and −10 dBm to mW. A single-mode fibre (0.2 dB/km) 100 km long receives a signal of 0 dBm. What is the output in dBm and in mW?', 'dBm = 10 lg(P/1 mW). Loss over 100 km: 0.2·100 dB.', '5 mW: 10 lg 5 ≈ 7 dBm. −10 dBm: P = 10<sup>−1</sup> = 0.1 mW. The 100 km fibre has a loss of 0.2·100 = 20 dB, so the output is 0 − 20 = −20 dBm = 0.01 mW = 10 µW. This is very weak, so amplifiers (repeaters) must be placed along the line.'] }],
    quiz: [
      QE('Suy giảm tín hiệu là', ['sự tăng công suất của tín hiệu khi truyền', 'sự mất mát năng lượng của tín hiệu khi truyền qua môi trường', 'sự đổi tần số của tín hiệu', 'sự chuyển tín hiệu số thành tương tự'], 1, 'Tín hiệu mất năng lượng (thành nhiệt, tán xạ, …) khi truyền.',
        'Signal attenuation is', ['an increase in the signal power during transmission', 'the loss of signal energy as it passes through the medium', 'a change in the frequency of the signal', 'the conversion of a digital signal into an analog one'], 'The signal loses energy (as heat, scattering, …) during transmission.'),
      QE('Môi trường truyền dẫn nào sau đây là vô tuyến?', ['Cáp xoắn đôi', 'Cáp đồng trục', 'Cáp sợi quang', 'Sóng radio'], 3, 'Sóng radio truyền trong không gian, không cần dây dẫn.',
        'Which of the following transmission media is wireless?', ['Twisted pair', 'Coaxial cable', 'Optical fibre', 'Radio waves'], 'Radio waves travel through space and need no wire.'),
      QE('Công thức đúng để tính độ suy giảm theo decibel là', ['dB = 10 lg(P<sub>1</sub>/P<sub>2</sub>)', 'dB = 10 lg(P<sub>2</sub>/P<sub>1</sub>)', 'dB = lg(P<sub>2</sub> − P<sub>1</sub>)', 'dB = 10(P<sub>2</sub>/P<sub>1</sub>)'], 1, 'dB = 10 lg(P<sub>2</sub>/P<sub>1</sub>) với P<sub>2</sub> là công suất ra, P<sub>1</sub> là công suất vào.',
        'The correct formula for attenuation in decibels is', ['dB = 10 lg(P<sub>1</sub>/P<sub>2</sub>)', 'dB = 10 lg(P<sub>2</sub>/P<sub>1</sub>)', 'dB = lg(P<sub>2</sub> − P<sub>1</sub>)', 'dB = 10(P<sub>2</sub>/P<sub>1</sub>)'], 'dB = 10 lg(P<sub>2</sub>/P<sub>1</sub>), where P<sub>2</sub> is the output power and P<sub>1</sub> the input power.'),
      QE('Cáp quang có hệ số suy hao 0,2 dB/km, dài 50 km. Công suất ra so với công suất vào', ['giảm 2 lần', 'giảm 10 lần', 'giảm 50 lần', 'giảm 100 lần'], 1, 'Suy giảm 0,2·50 = 10 dB, tức giảm 10 lần.',
        'An optical cable with an attenuation coefficient of 0.2 dB/km is 50 km long. The output power compared with the input power is', ['2 times smaller', '10 times smaller', '50 times smaller', '100 times smaller'], 'The loss is 0.2·50 = 10 dB, i.e. a decrease by a factor of 10.'),
      QE('Để khắc phục suy giảm tín hiệu trên đường truyền dài người ta dùng', ['bộ khuếch đại (trạm lặp)', 'điện trở nối tiếp', 'tăng nhiệt độ cáp', 'giảm tần số sóng mang về 0'], 0, 'Bộ khuếch đại bù lại năng lượng tín hiệu bị mất.',
        'To overcome signal attenuation on a long line, one uses', ['amplifiers (repeaters)', 'a series resistor', 'a higher cable temperature', 'a carrier frequency reduced to zero'], 'An amplifier restores the lost signal energy.')] }
  ],
  test: { time: 12, qs: [
    QE('Mục đích của việc biến điệu là', ['làm giảm công suất máy phát', 'đưa tín hiệu tần số thấp đi xa bằng sóng mang cao tần', 'biến tín hiệu số thành tín hiệu tương tự', 'tăng nhiệt độ môi trường'], 1, 'Tín hiệu âm tần có tần số thấp, không bức xạ và truyền xa được nên cần sóng mang cao tần.',
      'The purpose of modulation is to', ['reduce the transmitter power', 'carry a low-frequency signal over long distances using a high-frequency carrier', 'turn a digital signal into an analog one', 'raise the temperature of the medium'], 'An audio-frequency signal cannot be radiated and sent far, so a high-frequency carrier is needed.'),
    QE('Trong biến điệu tần số (FM), đại lượng của sóng mang thay đổi theo sóng âm tần là', ['biên độ', 'tần số', 'tốc độ', 'bước sóng không đổi'], 1, 'FM: tần số sóng mang thay đổi theo biên độ tín hiệu âm tần.',
      'In frequency modulation (FM) the quantity of the carrier that follows the audio signal is the', ['amplitude', 'frequency', 'speed', 'wavelength, which stays constant'], 'FM: the carrier frequency changes according to the amplitude of the audio signal.'),
    QE('Tín hiệu âm tần có tần số cao nhất 4,5 kHz được biến điệu AM. Băng thông của kênh là', ['4,5 kHz', '9 kHz', '13,5 kHz', '18 kHz'], 1, 'B = 2f<sub>m</sub> = 9 kHz.',
      'An audio signal with a highest frequency of 4.5 kHz is amplitude modulated. The channel bandwidth is', ['4.5 kHz', '9 kHz', '13.5 kHz', '18 kHz'], 'B = 2f<sub>m</sub> = 9 kHz.'),
    QE('Một đài AM phát ở tần số 1 MHz. Bước sóng của sóng mang là', ['3 m', '30 m', '300 m', '3000 m'], 2, 'λ = c/f = 3·10<sup>8</sup>/10<sup>6</sup> = 300 m.',
      'An AM station broadcasts at 1 MHz. The wavelength of the carrier is', ['3 m', '30 m', '300 m', '3000 m'], 'λ = c/f = 3·10<sup>8</sup>/10<sup>6</sup> = 300 m.'),
    QE('Vì sao nghe đài FM thường ít bị nhiễu hơn đài AM?', ['Vì FM mang thông tin bằng tần số sóng mang nên ít bị ảnh hưởng bởi nhiễu biên độ', 'Vì FM dùng tần số thấp hơn', 'Vì FM có băng thông nhỏ hơn', 'Vì FM phản xạ tầng điện li'], 0, 'Nhiễu thường làm thay đổi biên độ; FM lưu thông tin trong tần số nên ít bị ảnh hưởng.',
      'Why is FM radio usually less noisy than AM?', ['Because FM carries the information in the carrier frequency and is less affected by amplitude noise', 'Because FM uses a lower frequency', 'Because FM has a smaller bandwidth', 'Because FM is reflected by the ionosphere'], 'Noise mostly changes the amplitude; FM stores the information in the frequency, so it is less affected.'),
    QE('Tín hiệu số là tín hiệu', ['liên tục và có vô số mức', 'rời rạc theo thời gian và chỉ nhận một số hữu hạn mức', 'luôn là hình sin', 'chỉ có ở sóng vô tuyến'], 1, 'Tín hiệu số là rời rạc, hữu hạn mức.',
      'A digital signal is a signal that is', ['continuous with infinitely many levels', 'discrete in time and takes only a finite number of levels', 'always a sine wave', 'found only in radio waves'], 'A digital signal is discrete with a finite number of levels.'),
    QE('Ở bộ thu, bộ DAC có nhiệm vụ', ['chuyển tín hiệu tương tự thành số', 'chuyển tín hiệu số thành tương tự trước khi đưa ra loa', 'khuếch đại sóng mang', 'phát sóng ra anten'], 1, 'Loa và tai người cần tín hiệu tương tự.',
      'In the receiver the DAC has the task of', ['converting an analog signal to digital', 'converting the digital signal to analog before the loudspeaker', 'amplifying the carrier', 'radiating the wave from the antenna'], 'Loudspeakers and ears need an analog signal.'),
    QE('Công suất tín hiệu giảm từ 100 mW xuống 1 mW. Độ suy giảm là', ['10 dB', '20 dB', '99 dB', '100 dB'], 1, '10 lg(100) = 20 dB.',
      'A signal power falls from 100 mW to 1 mW. The attenuation is', ['10 dB', '20 dB', '99 dB', '100 dB'], '10 lg(100) = 20 dB.'),
    QE('Cáp có hệ số suy hao 0,5 dB/km, dài 8 km. Tổng độ suy giảm là', ['0,0625 dB', '4 dB', '8,5 dB', '16 dB'], 1, '0,5·8 = 4 dB.',
      'A cable with an attenuation coefficient of 0.5 dB/km is 8 km long. The total attenuation is', ['0.0625 dB', '4 dB', '8.5 dB', '16 dB'], '0.5·8 = 4 dB.'),
    QE('Công suất 10 mW tương ứng với', ['1 dBm', '10 dBm', '20 dBm', '100 dBm'], 1, 'dBm = 10 lg(10) = 10.',
      'A power of 10 mW corresponds to', ['1 dBm', '10 dBm', '20 dBm', '100 dBm'], 'dBm = 10 lg(10) = 10.')
  ] }
});

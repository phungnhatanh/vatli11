/* Bản tiếng Anh cho các thí nghiệm của Chuyên đề học tập (nạp sau sims_en.js) */
Object.assign(EN_LBL, {
  'Tốc độ phóng v': 'Launch speed v', 'Độ cao phóng h': 'Launch height h',
  'Thiên thể': 'Celestial body', 'Trái Đất (g = 9,81)': 'Earth (g = 9.81)', 'Mặt Trăng (g = 1,62)': 'Moon (g = 1.62)', 'Hỏa tinh (g = 3,71)': 'Mars (g = 3.71)', 'Mộc tinh (g = 24,79)': 'Jupiter (g = 24.79)',
  'Khoảng cách r tới tâm': 'Distance r from the centre', 'Khối lượng thử m': 'Test mass m',
  'Kiểu biến điệu': 'Type of modulation', 'AM – biến điệu biên độ': 'AM – amplitude modulation', 'FM – biến điệu tần số': 'FM – frequency modulation',
  'Độ sâu biến điệu m': 'Modulation depth m', 'Chu kì sóng mang / 1 chu kì âm tần': 'Carrier cycles per audio cycle', 'Tần số âm tần f_m': 'Audio frequency f_m',
  'Số bit mỗi mẫu n': 'Bits per sample n', 'Số mẫu trong mỗi chu kì': 'Samples per cycle',
  'Chiều dài tuyến L': 'Link length L', 'Hệ số suy hao α': 'Attenuation coefficient α', 'Công suất vào P₁': 'Input power P₁', 'Bộ khuếch đại': 'Amplifier',
  'Không có bộ khuếch đại': 'No amplifier', 'Trạm lặp cách nhau 20 km': 'Repeaters every 20 km', 'Trạm lặp cách nhau 30 km': 'Repeaters every 30 km',
  'Loại cảm biến': 'Sensor type', 'Quang điện trở (LDR)': 'Photoresistor (LDR)', 'Nhiệt điện trở NTC': 'NTC thermistor', 'Nhiệt điện trở PTC': 'PTC thermistor',
  'Cường độ sáng (%) hoặc nhiệt độ (°C)': 'Light intensity (%) or temperature (°C)', 'Điện trở R nối tiếp': 'Series resistor R', 'Nguồn ℰ': 'Source ℰ',
  'Điện áp chân vào không đảo U₊': 'Non-inverting input U₊', 'Điện áp chân vào đảo U₋ (ngưỡng U₀)': 'Inverting input U₋ (threshold U₀)', 'Thiết bị đầu ra': 'Output device',
  'Relay có diode': 'Relay with diode', 'Relay không diode': 'Relay without diode', 'LED nối tiếp điện trở 500 Ω': 'LED with 500 Ω series resistor',
  'Ứng dụng': 'Application', 'Tự động chiếu sáng (quang điện trở thay R₂)': 'Automatic lighting (photoresistor replaces R₂)', 'Cảnh báo rò rỉ khí (cảm biến khí thay R₁)': 'Gas-leak alarm (gas sensor replaces R₁)', 'Tự bật lò sưởi (NTC thay R₂)': 'Automatic heater (NTC replaces R₂)',
  'Kích thích (ánh sáng / nồng độ khí / nhiệt độ)': 'Stimulus (light / gas concentration / temperature)', 'Ngưỡng U₀ (đặt bằng biến trở)': 'Threshold U₀ (set by a variable resistor)'
});
Object.assign(SIM_EN, {
  orbit: ["Newton's cannon – motion in the gravitational field", 'Change the launch speed: falls, circles, ellipse or escape'],
  gfield: ['Gravitational field strength of a body', 'g = GM/r²: change the body, the distance and the test mass'],
  modul: ['Amplitude (AM) and frequency (FM) modulation', 'Carrier wave, audio signal and modulated wave'],
  adc: ['Analog-to-digital conversion (ADC)', 'Sampling, quantisation and coding into bits'],
  atten: ['Signal attenuation and the decibel', 'Signal power falls along the cable; the role of repeaters'],
  sensor: ['Resistive sensors and the potential divider', 'Photoresistor, NTC, PTC: resistance turned into voltage'],
  opamp: ['Op-amp as a comparator and output devices', 'Compare U₊ with U₋ and drive a relay or an LED'],
  auto: ['Automatic circuits: lamp, gas alarm, heater', 'Sensor → op-amp comparing with threshold U₀ → relay/buzzer → appliance']
});
Object.assign(CV, {
  'Trái Đất': 'Earth', 'v < v₁: viên đạn rơi xuống mặt đất': 'v < v₁: the cannonball falls to the ground', 'v = v₁: bay tròn quanh Trái Đất': 'v = v₁: circular orbit around the Earth', 'v₁ < v < v₂: quỹ đạo elip': 'v₁ < v < v₂: elliptical orbit', 'v ≥ v₂: thoát khỏi Trái Đất': 'v ≥ v₂: escapes from the Earth',
  'đường đứt nét: quỹ đạo tròn ở độ cao phóng': 'dashed line: circular orbit at the launch height', 'các vectơ g hướng vào tâm': 'the vectors g point towards the centre',
  'Tín hiệu âm tần': 'Audio signal', 'Sóng mang': 'Carrier wave', 'Sóng AM (đã biến điệu)': 'AM wave (modulated)', 'Sóng FM (đã biến điệu)': 'FM wave (modulated)', 'đường bao = sóng âm tần': 'envelope = audio signal',
  'mức': 'level', 'tín hiệu tương tự': 'analog signal', 'sau lấy mẫu và lượng tử hóa': 'after sampling and quantisation', 'tín hiệu số của chu kì đầu:': 'digital signal of the first cycle:',
  'máy phát': 'transmitter', 'máy thu': 'receiver', 'khoảng cách (km)': 'distance (km)', 'ngưỡng thu giả định −30 dBm': 'assumed receiver threshold −30 dBm',
  'R_S (kΩ, thang log)': 'R_S (kΩ, log scale)', 'ánh sáng (%)': 'light (%)', 'nhiệt độ (°C)': 'temperature (°C)',
  'U₊ > U₋ ⇒ đầu ra mức cao': 'U₊ > U₋ ⇒ output high', 'U₊ < U₋ ⇒ đầu ra mức thấp': 'U₊ < U₋ ⇒ output low', 'U₊ = U₋ ⇒ U_ra = 0': 'U₊ = U₋ ⇒ U_out = 0',
  'cuộn dây': 'coil', 'tiếp điểm relay': 'relay contact', 'relay đóng ⇒ đèn sáng': 'relay closed ⇒ lamp on', 'relay ngắt ⇒ đèn tắt': 'relay open ⇒ lamp off', 'LED tắt': 'LED off',
  'Cảm biến khí': 'Gas sensor', 'Quang điện trở': 'Photoresistor', 'Op-amp so sánh': 'Op-amp comparator', 'Còi': 'Buzzer', 'Bóng đèn': 'Lamp', 'Báo động': 'Alarm', 'Lò sưởi': 'Heater', 'Relay': 'Relay',
  'U_s > U₀ ⇒ U_ra mức cao': 'U_s > U₀ ⇒ U_out high', 'U_s < U₀ ⇒ U_ra mức thấp': 'U_s < U₀ ⇒ U_out low', 'kích thích →': 'stimulus →'
});
const _tr0 = trCv;
trCv = function (s) {
  const r = _tr0(s); if (r !== s || !isBi() || typeof s !== 'string') return r;
  const dot = x => x.replace(',', '.'); let m;
  if ((m = s.match(/^LED sáng, I ≈ (.+) mA$/))) return `LED on, I ≈ ${m[1]} mA`;
  if ((m = s.match(/^U_ra = (.+)$/))) return `U_out = ${dot(m[1])}`;
  if ((m = s.match(/^ánh sáng (\d.*)$/))) return `light ${m[1]}`;
  if ((m = s.match(/^khí (\d.*)$/))) return `gas ${m[1]}`;
  if ((m = s.match(/^nhiệt độ (\d.*)$/))) return `temperature ${dot(m[1])}`;
  return s;
};
const _en = s => s.replace(/(\d),(\d)/g, '$1.$2');
Object.assign(INFO_EN, {
  orbit: S => { const P = orbitCalc(S.p), T = { crash: 'v < v₁: the cannonball falls to the ground', circle: 'v = v₁: circular orbit', ellipse: 'v₁ < v < v₂: elliptical orbit', escape: 'v ≥ v₂: it escapes from the Earth' }[P.cls]; return _en(`First cosmic speed at this height v₁ = <b>${NF(P.vc, 2)} km/s</b> · second v₂ = √2·v₁ = <b>${NF(P.ve, 2)} km/s</b> · launch speed = <b>${NF(S.p.v, 1)} km/s</b> ⇒ ${T}${P.T && P.cls !== 'crash' ? ` · period ≈ <b>${NF(P.T, 0)} min</b>` : ''}. Gravity acts as the centripetal force.`); },
  gfield: S => { const { g0, r, m } = S.p, gg = g0 / (r * r); return _en(`g = GM/r² = g₀/(r/R)² = <b>${NF(gg, 2)} N/kg</b> · gravitational force on m = ${m} kg: F = mg = <b>${NF(m * gg, 1)} N</b> · doubling r makes g 4 times smaller · at the surface (r = R): g₀ = ${NF(g0, 2)} N/kg`); },
  modul: S => { const { mode, m, fm } = S.p, b = 8 * m; return _en(mode === 'am' ? `AM: the carrier amplitude follows the audio signal (depth ${NF(m, 2)}), the carrier frequency is unchanged · bandwidth B = 2f<sub>m</sub> = <b>${NF(2 * fm, 1)} kHz</b>` : `FM: the carrier frequency follows the audio signal, the amplitude is constant · with b ≈ ${NF(b, 1)}, B = 2(1 + b)f<sub>m</sub> ≈ <b>${NF(2 * (1 + b) * fm, 1)} kHz</b> (several times wider than AM, in return for less noise)`); },
  adc: S => { const { n, N } = S.p, L = 1 << n; return _en(`Number of levels L = 2<sup>${n}</sup> = <b>${L}</b> · each sample is coded with <b>${n} bits</b> · for a 1 kHz signal f<sub>s</sub> = ${N} kHz ⇒ bit rate = <b>${n * N} kbit/s</b> · maximum quantisation error ≈ <b>${NF(1 / (L - 1), 3)}</b> (relative to amplitude 1). More bits or more samples make the digital signal follow the original more closely but need more bandwidth.`); },
  atten: S => { const { L, al, P, sp } = S.p, loss = sp ? al * (L - sp * (Math.ceil(L / sp) - 1)) : al * L, pin = 10 * Math.log10(P), pout = pin - loss, pm = P * Math.pow(10, -loss / 10); return _en(`Attenuation over the last section = α·l = <b>${NF(loss, 1)} dB</b> (power falls ${NF(Math.pow(10, loss / 10), 1)} times) · P₁ = ${P} mW = ${NF(pin, 1)} dBm ⇒ P₂ = P₁·10<sup>−dB/10</sup> = <b>${NF(pm, 4)} mW</b> = <b>${NF(pout, 1)} dBm</b> · ${pout < -30 ? 'the signal is too weak (below the assumed threshold): add an amplifier' : 'the signal is still strong enough to be received'}`); },
  sensor: S => { const { type, x, R, E } = S.p, RS = sensorR(type, x), UR = E * R / (R + RS), t = type === 'ldr' ? 'the stronger the light, the smaller R<sub>S</sub>' : type === 'ntc' ? 'NTC: R<sub>S</sub> falls as the temperature rises' : 'PTC: R<sub>S</sub> rises as the temperature rises'; return _en(`R<sub>S</sub> = <b>${NF(RS, 2)} kΩ</b> · U<sub>R</sub> = ℰR/(R + R<sub>S</sub>) = <b>${NF(UR, 2)} V</b> · U<sub>RS</sub> = <b>${NF(E - UR, 2)} V</b> · ${t}. Each value of the stimulus gives a different output voltage (the graph is an illustrative model, not data of a particular component).`); },
  opamp: S => { const { up, un, dev } = S.p, d = up - un, Ur = Math.max(-VCC, Math.min(VCC, 1e5 * d)), dv = dev === 'rd' ? 'the relay closes only when U_out is positive' : dev === 'r' ? 'without a diode a negative or positive U_out both close the relay' : 'the series resistor limits the LED current to about (12 − 2)/500 = 20 mA'; return _en(`With K = 10<sup>5</sup>: K(U₊ − U₋) = <b>${NF(1e5 * d, 0)} V</b> ⇒ limited by the supply, so U<sub>out</sub> = <b>${NF(Ur, 1)} V</b> · a difference of only about 0.1 mV between U₊ and U₋ already saturates the output · ${dv}.`); },
  auto: S => { const { app, x, U0 } = S.p, A = APPS[app], Rs = A.Rs(x), Us = A.Us(12, 10, Rs), on = Us > U0, dev = app === 'light' ? 'lamp' : app === 'gas' ? 'buzzer' : 'heater', q = app === 'light' ? `light ${NF(Math.max(1, x), 0)} %` : app === 'gas' ? `gas ${NF(x * 10, 0)} ppm` : `temperature ${NF(x * .4, 1)} °C`; return _en(`ℰ = 12 V, R = 10 kΩ · ${q} ⇒ R<sub>S</sub> = ${NF(Rs, 1)} kΩ ⇒ U<sub>s</sub> = <b>${NF(Us, 2)} V</b> ${on ? '&gt;' : '&lt;'} U₀ = ${NF(U0, 1)} V ⇒ the <b>${dev} is ${on ? 'ON' : 'OFF'}</b>. Move the slider to find the switching point, then change the threshold U₀ to see the circuit switch earlier or later.`); }
});

/* Bản tiếng Anh của thí nghiệm: nhãn, thông tin, chữ trên hình */
const isBi = () => document.body.classList.contains('bi');
const EN_LBL = {
  'Biên độ A': 'Amplitude A', 'Chu kì T': 'Period T', 'Pha ban đầu φ': 'Initial phase φ', 'Khối lượng m': 'Mass m', 'Độ cứng k': 'Spring constant k', 'Chiều dài l': 'Length l',
  'Nơi đặt con lắc': 'Location', 'Trái Đất (g = 9,8)': 'Earth (g = 9.8)', 'Mặt Trăng (g = 1,62)': 'Moon (g = 1.62)', 'Sao Hỏa (g = 3,7)': 'Mars (g = 3.7)', 'Sao Mộc (g = 24,8)': 'Jupiter (g = 24.8)',
  'Góc lệch ban đầu': 'Initial angle', 'Tần số riêng f₀': 'Natural frequency f₀', 'Tần số ngoại lực f': 'Driving frequency f', 'Lực cản': 'Damping', 'Bước sóng λ': 'Wavelength λ', 'Tần số f': 'Frequency f',
  'Loại sóng': 'Wave type', 'Sóng ngang': 'Transverse wave', 'Sóng dọc': 'Longitudinal wave', 'Bước sóng λ (log)': 'Wavelength λ (log scale)', 'Khoảng cách hai nguồn': 'Source separation', 'Chế độ hiển thị': 'Display mode',
  'Sóng đang lan truyền': 'Travelling waves', 'Hình giao thoa (biên độ)': 'Interference pattern (amplitude)', 'Số bụng sóng': 'Number of antinodes', 'Kiểu dây': 'String type', 'Hai đầu cố định': 'Both ends fixed',
  'Một đầu cố định – một đầu tự do': 'One end fixed, one end free', 'Tốc độ truyền sóng v': 'Wave speed v', 'Điện tích q₁': 'Charge q₁', 'Điện tích q₂': 'Charge q₂', 'Khoảng cách r': 'Distance r',
  'Khoảng cách hai điện tích': 'Distance between charges', 'Điện tích q': 'Charge q', 'Cường độ điện trường E': 'Electric field E', 'Khoảng cách hai bản d': 'Plate separation d', 'Diện tích bản S': 'Plate area S',
  'Khoảng cách d': 'Separation d', 'Chất điện môi': 'Dielectric', 'Không khí (ε = 1)': 'Air (ε = 1)', 'Nhựa (ε ≈ 2,1)': 'Plastic (ε ≈ 2.1)', 'Thủy tinh (ε ≈ 4,5)': 'Glass (ε ≈ 4.5)', 'Nước (ε ≈ 81)': 'Water (ε ≈ 81)',
  'Hiệu điện thế U': 'Voltage U', 'Cường độ dòng điện I': 'Current I', 'Thời gian t': 'Time t', 'Điện trở R': 'Resistance R', 'Suất điện động ξ': 'EMF ξ', 'Điện trở trong r': 'Internal resistance r',
  'Điện trở mạch ngoài R': 'External resistance R', 'Thời gian sử dụng': 'Usage time',
  '⏸ Tạm dừng': 'Pause', '▶ Tiếp tục': 'Resume', '↺ Làm lại': 'Restart', '🐢 Chậm ×0,5': 'Slow ×0.5', '🐇 Bình thường': 'Normal speed'
};
const LB = s => (isBi() && EN_LBL[s]) ? s + ' / ' + EN_LBL[s] : s;
const SIM_EN = {
  circle: ['Simple harmonic motion – projection of circular motion', 'Rotating vector and the displacement–time graph'],
  spring: ['Spring–mass system', 'Change m, k, A and see the period'],
  pend: ['Simple pendulum', 'Length and gravity (Earth, Moon, Mars…)'],
  energy: ['Energy of a spring–mass system', 'Kinetic, potential and mechanical energy against displacement'],
  reso: ['Forced oscillation and resonance', 'Tune the driving frequency to the natural frequency'],
  wave: ['Mechanical waves – transverse and longitudinal', 'Wavelength, frequency and wave speed'],
  em: ['The electromagnetic spectrum', 'Choose a wavelength, see the frequency and uses'],
  interf: ['Interference of water waves', 'Two coherent in-phase sources – maxima and minima'],
  standing: ['Standing waves on a string', 'Nodes, antinodes and harmonics'],
  coulomb: ["Coulomb's law", 'Attraction and repulsion between two charges'],
  efield: ['Electric field and field lines', 'Click on the picture to measure E at a point'],
  plates: ['Uniform field and work of the electric force', 'A = qEd, U = Ed'],
  cap: ['Parallel-plate capacitor', 'Capacitance depends on S, d and ε'],
  current: ['Electric current', 'Moving electrons, I = q/t'],
  ohm: ["Ohm's law", 'Change U and R; watch I and the lamp brightness'],
  source: ["Sources and Ohm's law for a whole circuit", 'ξ, r, R → I, U and efficiency'],
  power: ['Electric power and heat', "P = UI = U²/R, Joule's law"]
};
const simEn = k => isBi() && SIM_EN[k] ? `<div class="en2"><b>${SIM_EN[k][0]}</b> – ${SIM_EN[k][1]}</div>` : '';

/* Chữ trên canvas: khi bật song ngữ thì hiện tiếng Anh */
const CV = { 'F kéo về': 'restoring F', 'VTCB': 'equilibrium', 'Biên độ A': 'Amplitude A', 'CỘNG HƯỞNG!': 'RESONANCE!', 'Thanh năng lượng': 'Energy bars', 'Wđ': 'K', 'Wt': 'U', 'phương truyền': 'propagation', 'B': 'A',
  'Các phần tử dao động CÙNG phương truyền: chỗ dày (nén) – chỗ thưa (dãn)': 'Particles oscillate PARALLEL to the propagation: dense (compression) – sparse (rarefaction)',
  'N: nút (đứng yên)   B: bụng (biên độ cực đại)': 'N: node (at rest)   A: antinode (maximum amplitude)', 'đồ thị U–I': 'U–I graph', 'chiều quy ước của I': 'conventional direction of I', 'electron': 'electrons', 'Pin': 'Battery' };
function trCv(s) {
  if (!isBi() || typeof s !== 'string') return s;
  if (CV[s] !== undefined) return CV[s];
  let m = s.match(/^Chấm đỏ dao động quanh vị trí cân bằng \(T = (.+)\) – nó không chạy theo sóng!$/); if (m) return `The red dot oscillates about its equilibrium position (T = ${m[1]}) – it does not travel with the wave!`;
  m = s.match(/^Điện năng (.+) kWh$/); if (m) return `Energy ${m[1]} kWh`;
  return s;
}
const _txt0 = txt; txt = function (g, s, ...r) { return _txt0(g, trCv(s), ...r); };

/* Thông tin bằng tiếng Anh dưới thông tin tiếng Việt */
const INFO_EN = {
  circle: S => { const { A, T, ph } = S.p, w = 2 * Math.PI / T, th = w * S.t + ph * Math.PI / 180, x = A * Math.cos(th); return `ω = 2π/T = <b>${nf(w, 2)} rad/s</b> · f = <b>${nf(1 / T, 2)} Hz</b> · x = <b>${nf(x, 1)} cm</b> · v = <b>${nf(-w * A * Math.sin(th), 1)} cm/s</b> · a = <b>${nf(-w * w * x, 1)} cm/s²</b> · v<sub>max</sub> = ${nf(w * A, 1)} cm/s`.replace(/,/g, ',').replace(/(\d),(\d)/g, '$1.$2'); },
  spring: S => { const { m, k, A } = S.p, w = Math.sqrt(k / m); return `T = 2π√(m/k) = <b>${nf(2 * Math.PI / w, 3)} s</b> · f = <b>${nf(w / 2 / Math.PI, 2)} Hz</b> · v<sub>max</sub> = <b>${nf(w * A / 100, 2)} m/s</b> · <i>T does not depend on A</i>`.replace(/(\d),(\d)/g, '$1.$2'); },
  pend: S => { const { l, g: gg } = S.p; return `T = 2π√(l/g) = <b>${nf(2 * Math.PI * Math.sqrt(l / gg), 3)} s</b> · <i>independent of mass and (for small angles) of amplitude</i>`.replace(/(\d),(\d)/g, '$1.$2'); },
  energy: S => { const { k, A, m } = S.p, w = Math.sqrt(k / m), x = A * Math.cos(w * S.t), W = .5 * k * (A / 100) ** 2, U = .5 * k * (x / 100) ** 2; return `W = ½kA² = <b>${nf(W, 3)} J</b> · potential U = <b>${nf(U, 3)} J</b> · kinetic K = <b>${nf(W - U, 3)} J</b> · x = ${nf(x, 1)} cm`.replace(/(\d),(\d)/g, '$1.$2'); },
  reso: S => { const { f0, f, b } = S.p, amp = ff => 1 / Math.sqrt((f0 * f0 - ff * ff) ** 2 + (b * ff) ** 2); let mx = 0; for (let ff = .5; ff <= 6; ff += .02) mx = Math.max(mx, amp(ff)); return `f = <b>${nf(f, 1)} Hz</b> · f₀ = <b>${nf(f0, 1)} Hz</b> · relative amplitude = <b>${nf(amp(f) / mx * 100, 0)}%</b> ${Math.abs(f - f0) < .15 ? '→ <b style="color:#dc2626">resonance</b>' : ''} · <i>less damping gives a higher, sharper peak</i>`.replace(/(\d),(\d)/g, '$1.$2'); },
  wave: S => { const { lam, f } = S.p; return `λ = <b>${nf(lam, 1)} m</b> · f = <b>${nf(f, 1)} Hz</b> · T = <b>${nf(1 / f, 2)} s</b> · v = λf = <b>${nf(lam * f, 2)} m/s</b>`.replace(/(\d),(\d)/g, '$1.$2'); },
  interf: S => { const { d, lam } = S.p, N = d / lam; let mx = 0, mn = 0; for (let k = -30; k <= 30; k++) { if (Math.abs(k) < N) mx++; if (Math.abs(k + .5) < N) mn++; } return `Maxima on S₁S₂: <b>${mx}</b> · minima: <b>${mn}</b> · adjacent maxima on S₁S₂ are λ/2 = <b>${nf(lam / 2, 2)} cm</b> apart. <i>Click a point to check its path difference.</i>`.replace(/(\d),(\d)/g, '$1.$2'); },
  standing: S => { const { n, mode, v } = S.p, lam = mode === 'fixed' ? 2 / n : 4 / (2 * n - 1), nut = mode === 'fixed' ? n + 1 : n; return `l = 1 m · ${mode === 'fixed' ? 'l = kλ/2' : 'l = (2k+1)λ/4'} ⇒ λ = <b>${nf(lam, 3)} m</b> · f = v/λ = <b>${nf(v / lam, 1)} Hz</b> · ${n} antinodes, ${nut} nodes (ends included) · adjacent nodes are λ/2 = ${nf(lam / 2, 3)} m apart`.replace(/(\d),(\d)/g, '$1.$2'); },
  coulomb: S => { const { q1, q2, r } = S.p, F = 9e9 * Math.abs(q1 * q2) * 1e-12 / ((r / 100) ** 2); return q1 * q2 === 0 ? 'One charge is zero, so there is no force.' : `F = k|q₁q₂|/r² = <b>${sci(F).replace(/(\d),(\d)/g, '$1.$2')} N</b> · the charges have <b>${q1 * q2 > 0 ? 'the same sign → repel' : 'opposite signs → attract'}</b> · try doubling r: F drops 4 times.`; },
  efield: S => S.aux.E !== undefined ? `At the chosen point: E = <b>${nf(S.aux.E, 1).replace(',', '.')} V/m</b> (the green arrow shows the direction of E; a negative charge feels a force opposite to it).` : '<i>Click anywhere on the picture to see the field vector E. Yellow field lines leave positive charges and enter negative charges.</i>',
  plates: S => { const { q, E, d } = S.p, U = E * d / 100, A = Math.abs(q) * 1e-6 * U; return `U = Ed = <b>${nf(U, 1).replace(',', '.')} V</b> · A = |q|Ed = |q|U = <b>${sci(A).replace(/(\d),(\d)/g, '$1.$2')} J</b> · ${q > 0 ? 'q > 0: moves along E' : q < 0 ? 'q < 0: moves against E' : 'q = 0: no force'}`; },
  cap: S => { const { S: ar, d, eps, U } = S.p, C = eps * 8.85e-12 * ar * 1e-4 / (d * 1e-3), Q = C * U; return `C = εε₀S/d = <b>${sci(C * 1e12).replace(/(\d),(\d)/g, '$1.$2')} pF</b> · Q = CU = <b>${sci(Q * 1e9).replace(/(\d),(\d)/g, '$1.$2')} nC</b> · W = ½CU² = <b>${sci(.5 * C * U * U * 1e9).replace(/(\d),(\d)/g, '$1.$2')} nJ</b> · <i>C grows with S and ε, and falls as d grows</i>`; },
  current: S => { const { I, tt } = S.p, q = I * tt, N = q / 1.6e-19; return `q = I·t = <b>${nf(q, 1).replace(',', '.')} C</b> · electrons through a cross-section N = q/e = <b>${sci(N).replace(/(\d),(\d)/g, '$1.$2')}</b> · a larger I means faster electrons (the electron density stays the same).`; },
  ohm: S => { const { U, R } = S.p; return `I = U/R = <b>${nf(U / R, 2).replace(',', '.')} A</b> · doubling U doubles I · doubling R halves I · slope of the graph = 1/R`; },
  source: S => { const { e, r, R } = S.p, I = e / (R + r); return `I = ξ/(R + r) = <b>${nf(I, 2).replace(',', '.')} A</b> · U = ξ − Ir = <b>${nf(e - I * r, 2).replace(',', '.')} V</b> · efficiency H = R/(R + r) = <b>${nf(R / (R + r) * 100, 1).replace(',', '.')}%</b> · short circuit (R = 0): I = ξ/r = ${nf(e / r, 1).replace(',', '.')} A`; },
  power: S => { const { U, R, h } = S.p, P = U * U / R, kwh = P / 1000 * h; return `P = U²/R = <b>${nf(P, 1).replace(',', '.')} W</b> · heat in 1 minute Q = Pt = <b>${nf(P * 60, 0)} J</b> · ${h} hours of use: <b>${nf(kwh, 2).replace(',', '.')} kWh</b>`; }
};

/* gắn khoá thí nghiệm vào mkSim */
Object.keys(SIMS).forEach(k => { const b = SIMS[k].build; SIMS[k].build = function (el) { window.__simKey = k; b.call(this, el); }; });

/* Thang sóng điện từ song ngữ */
SIMS.em.build = function (el) {
  const B = [['Sóng vô tuyến', 'Radio waves', -3, 4, '#ef4444', 'phát thanh, truyền hình, điện thoại, radar, wifi', 'radio, television, phones, radar, wifi'], ['Hồng ngoại', 'Infrared', -6.12, -3, '#f97316', 'điều khiển từ xa, camera đêm, sưởi ấm', 'remote controls, night cameras, heating'], ['Ánh sáng nhìn thấy', 'Visible light', -6.42, -6.12, '#22c55e', 'mắt người nhìn thấy: đỏ → tím (0,38–0,76 µm)', 'seen by the human eye: red → violet (0.38–0.76 µm)'], ['Tử ngoại', 'Ultraviolet', -8, -6.42, '#6366f1', 'diệt khuẩn, nhận biết tiền giả, tạo vitamin D', 'disinfection, detecting fake banknotes, vitamin D'], ['Tia X', 'X-rays', -11, -8, '#8b5cf6', 'chụp X-quang y tế, kiểm tra hành lí', 'medical imaging, luggage scanning'], ['Tia gamma', 'Gamma rays', -14, -11, '#a21caf', 'xạ trị ung thư, khử trùng, vật lí hạt nhân', 'cancer therapy, sterilisation, nuclear physics']];
  const bi = isBi();
  el.innerHTML = `<div class="sim"><div style="padding:16px 18px"><div class="spec">${B.map((b, i) => `<button data-i="${i}" style="background:${b[4]}">${b[0]}${bi ? '<br><small>' + b[1] + '</small>' : ''}</button>`).join('')}</div><div class="ctl"><label>${LB('Bước sóng λ (log)')}<span id="emv"></span></label><input id="emr" type="range" min="-13" max="4" step="0.05" value="-0.5"></div></div><div class="sim-info" id="emi"></div></div>`;
  const r = $('#emr', el), spec = $$('.spec button', el);
  function up() { const e = +r.value, lam = Math.pow(10, e), f = 3e8 / lam; let bj = B.findIndex(b => e >= b[2] && e < b[3]); if (bj < 0) bj = e < -14 ? 5 : 0; $('#emv', el).innerHTML = sci(lam) + ' m'; spec.forEach((s, i) => s.classList.toggle('on', i === bj));
    $('#emi', el).innerHTML = `λ = <b>${sci(lam)} m</b> · f = c/λ = <b>${sci(f)} Hz</b> · Vùng: <b style="color:${B[bj][4]}">${B[bj][0]}</b> · Ứng dụng: ${B[bj][5]}` + (bi ? `<div class="en2">Region: <b style="color:${B[bj][4]}">${B[bj][1]}</b> · Uses: ${B[bj][6]}</div>` : ''); }
  r.oninput = up; spec.forEach((s, i) => s.onclick = () => { r.value = ((B[i][2] + B[i][3]) / 2).toFixed(2); up(); }); up();
};

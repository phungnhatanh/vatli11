/* Thí nghiệm bổ sung cho Chương Dòng điện */
function bulb(g, x, y, k, c) { // k: 0..1 độ sáng
  if (k > 0) { const gr = g.createRadialGradient(x, y, 4, x, y, 40 + 50 * k); gr.addColorStop(0, `rgba(255,220,60,${.35 + .6 * k})`); gr.addColorStop(1, 'rgba(255,220,60,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 40 + 50 * k, 0, 7); g.fill(); }
  g.fillStyle = `rgb(255,${Math.round(235 - 40 * (1 - k))},${Math.round(170 * (1 - k) + 60)})`; g.strokeStyle = c.ink; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); g.stroke(); line(g, x - 9, y + 5, x - 4, y - 5, c.ink, 2); line(g, x - 4, y - 5, x + 4, y + 5, c.ink, 2); line(g, x + 4, y + 5, x + 9, y - 5, c.ink, 2);
}
function loop(g, c, x0, y0, x1, y1) { g.strokeStyle = c.mute; g.lineWidth = 3; g.strokeRect(x0, y0, x1 - x0, y1 - y0); }
function electrons(g, c, x0, y0, x1, y1, speed, t) { // electron chạy ngược chiều kim đồng hồ… (ngược chiều I)
  const P = 2 * ((x1 - x0) + (y1 - y0)), n = 36; for (let i = 0; i < n; i++) { let s = ((i / n) * P + speed * t * 60) % P; if (s < 0) s += P; let x, y; if (s < x1 - x0) { x = x0 + s; y = y0; } else if (s < x1 - x0 + y1 - y0) { x = x1; y = y0 + s - (x1 - x0); } else if (s < 2 * (x1 - x0) + y1 - y0) { x = x1 - (s - (x1 - x0) - (y1 - y0)); y = y1; } else { x = x0; y = y1 - (s - 2 * (x1 - x0) - (y1 - y0)); } dot(g, x, y, 3.5, c.blue); }
}

SIMS.current = { title: 'Dòng điện và cường độ dòng điện', icon: '🔆', desc: 'Electron chuyển động, I = q/t', phet: ['circuit-construction-kit-dc', 'Circuit Construction Kit: DC'],
  build(el) { mkSim(el, { h: 260, params: [{ k: 'I', l: 'Cường độ dòng điện I', min: .5, max: 5, step: .5, v: 2, u: 'A', d: 1 }, { k: 'tt', l: 'Thời gian t', min: 1, max: 60, step: 1, v: 10, u: 's' }],
    draw(g, S, c) { const { I } = S.p, x0 = 90, x1 = S.w - 90, y0 = 70, y1 = 200; loop(g, c, x0, y0, x1, y1); electrons(g, c, x0, y0, x1, y1, -I * 0.9, S.t); // electron đi ngược chiều kim đồng hồ khi I theo chiều kim đồng hồ
      arrow(g, S.w / 2 - 30, y0 - 20, S.w / 2 + 40, y0 - 20, c.red, 3, 10); txt(g, 'chiều quy ước của I', S.w / 2 + 50, y0 - 20, c.red, 13); arrow(g, S.w / 2 + 30, y1 + 22, S.w / 2 - 40, y1 + 22, c.blue, 3, 10); txt(g, 'electron', S.w / 2 - 50, y1 + 22, c.blue, 13, 'right');
      g.fillStyle = c.card || '#fff'; g.fillRect(x0 - 16, (y0 + y1) / 2 - 22, 32, 44); g.strokeStyle = c.ink; g.lineWidth = 2; g.strokeRect(x0 - 16, (y0 + y1) / 2 - 22, 32, 44); txt(g, 'Pin', x0, (y0 + y1) / 2, c.ink, 12, 'center'); },
    info(S) { const { I, tt } = S.p, q = I * tt, N = q / 1.6e-19; return `q = I·t = <b>${nf(q, 1)} C</b> · số electron qua tiết diện N = q/e = <b>${sci(N)}</b> · I càng lớn, electron càng chạy nhanh (mật độ electron không đổi).`; } }); } };

SIMS.ohm = { title: 'Định luật Ohm', icon: '💡', desc: 'Thay U, R và quan sát I, độ sáng bóng đèn', phet: ['ohms-law', "Ohm's Law"],
  build(el) { mkSim(el, { h: 300, params: [{ k: 'U', l: 'Hiệu điện thế U', min: 0, max: 12, step: .5, v: 6, u: 'V', d: 1 }, { k: 'R', l: 'Điện trở R', min: 1, max: 20, step: 1, v: 6, u: 'Ω' }],
    draw(g, S, c) { const { U, R } = S.p, I = U / R, x0 = 60, x1 = 360, y0 = 60, y1 = 220; loop(g, c, x0, y0, x1, y1); electrons(g, c, x0, y0, x1, y1, -I * .5, S.t);
      g.fillStyle = '#fff'; g.fillRect(x0 - 14, 110, 28, 60); g.strokeStyle = c.ink; g.lineWidth = 2; g.strokeRect(x0 - 14, 110, 28, 60); txt(g, `${nf(U, 1)} V`, x0, 140, c.ink, 11, 'center');
      g.fillStyle = '#fff'; g.fillRect(x1 - 40, y0 - 12, 80, 24); g.strokeRect(x1 - 40, y0 - 12, 80, 24); txt(g, `R = ${R} Ω`, x1, y0, c.ink, 12, 'center'); bulb(g, S.w < 0 ? 0 : (x0 + x1) / 2, y1, Math.min(1, I / 3), c); txt(g, `I = ${nf(I, 2)} A`, (x0 + x1) / 2, y1 + 50, c.red, 15, 'center', '800');
      const gx = 450, gy = 40, gw = S.w - gx - 30, gh = 210; line(g, gx, gy + gh, gx + gw, gy + gh, c.mute, 1.5); line(g, gx, gy, gx, gy + gh, c.mute, 1.5); txt(g, 'U (V)', gx + gw, gy + gh + 14, c.mute, 12, 'right'); txt(g, 'I (A)', gx + 6, gy, c.mute, 12); const X = u => gx + u / 12 * gw, Y = i => gy + gh - i / 12 * gh;
      line(g, X(0), Y(0), X(12), Y(12 / R), c.blue, 3); dot(g, X(U), Y(I), 7, c.red); line(g, X(U), Y(I), X(U), gy + gh, c.red, 1, [3, 3]); txt(g, 'đồ thị U–I', gx + gw / 2, gy + 6, c.mute, 12, 'center'); },
    info(S) { const { U, R } = S.p; return `I = U/R = <b>${nf(U / R, 2)} A</b> · gấp đôi U thì I gấp đôi · gấp đôi R thì I giảm một nửa · hệ số góc đồ thị = 1/R`; } }); } };

SIMS.source = { title: 'Nguồn điện và định luật Ohm toàn mạch', icon: '🔋', desc: 'ξ, r, R → I, U và hiệu suất', phet: ['circuit-construction-kit-dc', 'Circuit Construction Kit: DC'],
  build(el) { mkSim(el, { h: 300, static: true, params: [{ k: 'e', l: 'Suất điện động ξ', min: 1.5, max: 12, step: .5, v: 12, u: 'V', d: 1 }, { k: 'r', l: 'Điện trở trong r', min: .1, max: 3, step: .1, v: 1, u: 'Ω', d: 1 }, { k: 'R', l: 'Điện trở mạch ngoài R', min: .5, max: 20, step: .5, v: 5, u: 'Ω', d: 1 }],
    draw(g, S, c) { const { e, r, R } = S.p, I = e / (R + r), U = e - I * r, gx = 80, gy = 30, gw = S.w - 160, gh = 220, Im = e / r;
      line(g, gx, gy + gh, gx + gw, gy + gh, c.mute, 1.5); line(g, gx, gy, gx, gy + gh, c.mute, 1.5); txt(g, 'I (A)', gx + gw, gy + gh + 16, c.mute, 12, 'right'); txt(g, 'U (V)', gx + 8, gy, c.mute, 12);
      const X = i => gx + i / Im * gw, Y = u => gy + gh - u / 12 * gh * .95; line(g, X(0), Y(e), X(Im), Y(0), c.blue, 3); txt(g, 'U = ξ − Ir', X(Im * .5), Y(e / 2) - 14, c.blue, 13, 'left', '800'); txt(g, 'ξ', gx - 14, Y(e), c.ink, 13, 'center', '800'); txt(g, 'I<sub>max</sub>'.replace(/<\/?sub>/g, '') + '=ξ/r', X(Im), gy + gh + 16, c.mute, 12, 'right');
      line(g, X(I), Y(U), X(I), gy + gh, c.red, 1, [3, 3]); line(g, gx, Y(U), X(I), Y(U), c.red, 1, [3, 3]); dot(g, X(I), Y(U), 8, c.red); txt(g, `U = ${nf(U, 2)} V`, X(I) + 12, Y(U) - 12, c.red, 13, 'left', '800'); },
    info(S) { const { e, r, R } = S.p, I = e / (R + r); return `I = ξ/(R + r) = <b>${nf(I, 2)} A</b> · U = ξ − Ir = <b>${nf(e - I * r, 2)} V</b> · hiệu suất H = R/(R + r) = <b>${nf(R / (R + r) * 100, 1)}%</b> · khi R = 0 (ngắn mạch): I = ξ/r = ${nf(e / r, 1)} A`; } }); } };

SIMS.power = { title: 'Công suất điện và nhiệt lượng', icon: '🔥', desc: 'P = UI = U²/R, định luật Joule', phet: ['circuit-construction-kit-dc', 'Circuit Construction Kit: DC'],
  build(el) { mkSim(el, { h: 280, static: true, params: [{ k: 'U', l: 'Hiệu điện thế U', min: 10, max: 230, step: 10, v: 220, u: 'V' }, { k: 'R', l: 'Điện trở R', min: 50, max: 1000, step: 50, v: 484, u: 'Ω' }, { k: 'h', l: 'Thời gian sử dụng', min: 1, max: 10, step: 1, v: 4, u: 'giờ' }],
    draw(g, S, c) { const { U, R, h } = S.p, P = U * U / R; bulb(g, S.w / 2, 100, Math.min(1, P / 120), c); txt(g, `P = ${nf(P, 1)} W`, S.w / 2, 170, c.red, 22, 'center', '800'); txt(g, `I = ${nf(U / R, 3)} A`, S.w / 2, 205, c.ink, 15, 'center'); const kwh = P / 1000 * h; g.fillStyle = c.amber; g.fillRect(60, 230, Math.min(S.w - 120, kwh * 40), 18); txt(g, `Điện năng ${nf(kwh, 2)} kWh`, 60, 262, c.ink, 13); },
    info(S) { const { U, R, h } = S.p, P = U * U / R, kwh = P / 1000 * h; return `P = U²/R = <b>${nf(P, 1)} W</b> · nhiệt lượng trong 1 phút Q = Pt = <b>${nf(P * 60, 0)} J</b> · dùng ${h} giờ: <b>${nf(kwh, 2)} kWh</b> ≈ <b>${nf(kwh * 3000, 0)} đồng</b> (giả sử 3000 đ/kWh)`; } }); } };

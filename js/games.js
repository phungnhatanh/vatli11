/* Mini game */
const GAMES = {};
const bl = (vi, en) => isBi() ? `${vi} / ${en}` : vi;
const enl = t => isBi() ? `<div class="en2">${t}</div>` : '';
const bestScore = (id, v, hi = true) => { const o = Store.d.games[id]; if (o === undefined || (hi ? v > o : v < o)) { Store.d.games[id] = v; Store.save(); return true; } return false; };

/* 1. Ghép cặp công thức */
GAMES.match = { title: 'Ghép cặp công thức', icon: '🃏', desc: 'Lật thẻ, ghép tên đại lượng với công thức.', best: 'ít lượt nhất',
  build(el) {
    const P = [['Chu kì lò xo', 'T = 2π√(m/k)', 'Period of a spring–mass system'], ['Chu kì con lắc đơn', 'T = 2π√(l/g)', 'Period of a simple pendulum'], ['Cơ năng DĐĐH', 'W = ½kA²', 'Energy of SHM'], ['Bước sóng', 'λ = v/f', 'Wavelength'], ['Cực đại giao thoa', 'd₂ − d₁ = kλ', 'Interference maximum'], ['Khoảng vân Young', 'i = λD/a', 'Young fringe spacing'], ['Định luật Coulomb', 'F = k|q₁q₂|/r²', "Coulomb's law"], ['Năng lượng tụ điện', 'W = ½CU²', 'Energy of a capacitor']];
    let cards, open, moves, matched, lock, t0, timer;
    function start() {
      cards = shuffle(P.flatMap((p, i) => [{ id: i, t: p[0], en: p[2] }, { id: i, t: p[1] }])); open = []; moves = 0; matched = 0; lock = false; t0 = Date.now(); clearInterval(timer);
      el.innerHTML = `<div class="hud"><span class="pill">${bl('Lượt', 'Moves')}: <b id="mv">0</b></span><span class="pill">${bl('Thời gian', 'Time')}: <b id="tm">0</b> s</span><span class="pill">${bl('Kỉ lục', 'Best')}: ${Store.d.games.match || '–'}</span><button class="btn sm ghost" id="rs">${bl('Chơi lại', 'Play again')}</button></div><div class="cards">${cards.map((c, i) => `<button class="mcard" data-i="${i}">${c.t}${isBi() && c.en ? `<br><small>${c.en}</small>` : ''}</button>`).join('')}</div><div id="gmsg"></div>`;
      $('#rs', el).onclick = start; timer = setInterval(() => { if (!el.isConnected) return clearInterval(timer); $('#tm', el).textContent = Math.floor((Date.now() - t0) / 1000); }, 500);
      $$('.mcard', el).forEach(b => b.onclick = () => flip(+b.dataset.i, b));
    }
    function flip(i, b) {
      if (lock || b.classList.contains('up') || b.classList.contains('done')) return; b.classList.add('up'); open.push([i, b]);
      if (open.length === 2) { moves++; $('#mv', el).textContent = moves; const [a, c] = open;
        if (cards[a[0]].id === cards[c[0]].id) { a[1].classList.replace('up', 'done'); c[1].classList.replace('up', 'done'); open = []; matched++; Music.beep(true);
          if (matched === P.length) { clearInterval(timer); const nb = bestScore('match', moves, false); $('#gmsg', el).innerHTML = `<div class="score"><span class="big">🎉</span><div><b>Hoàn thành sau ${moves} lượt!</b> ${nb ? 'Kỉ lục mới!' : ''}${enl(`Done in ${moves} moves! ${nb ? 'New record!' : ''}`)}</div></div>`; } }
        else { lock = true; Music.beep(false); setTimeout(() => { a[1].classList.remove('up'); c[1].classList.remove('up'); open = []; lock = false; }, 800); } }
    }
    start();
  } };

/* 2. Đơn vị nhanh */
GAMES.units = { title: 'Đơn vị nhanh', icon: '⚡', desc: '60 giây – chọn đúng đơn vị của đại lượng.', best: 'điểm cao nhất',
  build(el) {
    const Dq = [['Tần số f', 'Hz', ['N', 'Hz', 'J', 'V'], 'Frequency f'], ['Chu kì T', 's', ['s', 'Hz', 'm', 'W'], 'Period T'], ['Bước sóng λ', 'm', ['m/s', 'Hz', 'm', 's'], 'Wavelength λ'], ['Tốc độ truyền sóng v', 'm/s', ['m/s', 'm', 'Hz', 'N'], 'Wave speed v'], ['Năng lượng (cơ năng) W', 'J', ['J', 'W', 'N', 'C'], 'Energy (mechanical energy) W'], ['Độ cứng lò xo k', 'N/m', ['N/m', 'N', 'kg', 'J'], 'Spring constant k'], ['Tần số góc ω', 'rad/s', ['rad/s', 'Hz', 'm/s', 'rad'], 'Angular frequency ω'], ['Điện tích q', 'C', ['C', 'V', 'F', 'J'], 'Electric charge q'], ['Cường độ điện trường E', 'V/m', ['V/m', 'C/m', 'N·m', 'F'], 'Electric field strength E'], ['Hiệu điện thế U', 'V', ['V', 'A', 'C', 'F'], 'Voltage U'], ['Điện dung C', 'F', ['F', 'C', 'V', 'J'], 'Capacitance C'], ['Cường độ sóng I', 'W/m²', ['W/m²', 'W', 'J', 'Pa·s'], 'Wave intensity I'], ['Gia tốc trọng trường g', 'm/s²', ['m/s²', 'm/s', 'N', 'kg'], 'Gravitational acceleration g'], ['Công của lực điện A', 'J', ['J', 'V', 'W', 'N/C'], 'Work of the electric force A']];
    let score, tl, combo, cur, timer, over;
    function next() { cur = Dq[Math.floor(Math.random() * Dq.length)]; $('#uq', el).innerHTML = cur[0] + enl(cur[3]); const o = shuffle(cur[2]); $('#uo', el).innerHTML = o.map(x => `<button class="opt" data-v="${x}"><span class="k">▸</span>${x}</button>`).join(''); $$('#uo .opt', el).forEach(b => b.onclick = () => pick(b)); }
    function pick(b) { if (over) return; if (b.dataset.v === cur[1]) { combo++; score += 10 + Math.min(combo, 5) * 2; Music.beep(true); b.classList.add('right'); } else { combo = 0; tl = Math.max(0, tl - 3); Music.beep(false); b.classList.add('wrong'); }
      $('#sc', el).textContent = score; $('#cb', el).textContent = combo; setTimeout(() => !over && next(), 250); }
    function start() { score = 0; tl = 60; combo = 0; over = false; clearInterval(timer);
      el.innerHTML = `<div class="hud"><span class="pill">⏱ <b id="tl">60</b> s</span><span class="pill">${bl('Điểm', 'Score')}: <b id="sc">0</b></span><span class="pill">Combo: <b id="cb">0</b> 🔥</span><span class="pill">${bl('Kỉ lục', 'Best')}: ${Store.d.games.units || 0}</span></div><div class="big-q" id="uq"></div><div class="opts row" id="uo"></div><div id="gmsg"></div>`;
      next(); timer = setInterval(() => { if (!el.isConnected) return clearInterval(timer); tl--; $('#tl', el).textContent = Math.max(0, tl); if (tl <= 0) { over = true; clearInterval(timer); const nb = bestScore('units', score); el.innerHTML = `<div class="score"><span class="big">${score}</span><div><b>Hết giờ!</b> ${nb ? 'Kỉ lục mới! 🏆' : ''}${enl(`Time is up! ${nb ? 'New record! 🏆' : ''}`)}</div></div><p><button class="btn" id="again">${bl('Chơi lại', 'Play again')}</button></p>`; $('#again', el).onclick = start; } }, 1000); }
    start();
  } };

/* 3. Săn cộng hưởng */
GAMES.reso = { title: 'Săn cộng hưởng', icon: '🎯', desc: 'Tìm tần số riêng ẩn của hệ dựa vào thanh biên độ.', best: 'điểm cao nhất',
  build(el) {
    let round, total, f0, f, tries;
    const amp = (ff, b = .6) => 1 / Math.sqrt((f0 * f0 - ff * ff) ** 2 + (b * ff) ** 2), mx = () => 1 / (.6 * f0 * Math.sqrt(1 - .6 * .6 / (4 * f0 * f0)) || 1);
    function newRound() { f0 = +(1 + Math.random() * 4).toFixed(1); f = 3; tries = 0;
      el.innerHTML = `<div class="hud"><span class="pill">${bl('Vòng', 'Round')}: <b>${round}/5</b></span><span class="pill">${bl('Tổng điểm', 'Total')}: <b>${total}</b></span><span class="pill">${bl('Kỉ lục', 'Best')}: ${Store.d.games.reso || 0}</span></div>
      <div class="card"><p>Hệ dao động có <b>tần số riêng f₀ bí mật</b> (1 – 5 Hz). Kéo thanh tần số ngoại lực, theo dõi <b>thanh biên độ</b> – khi biên độ cao nhất là cộng hưởng. Bạn có tối đa 12 lần thử trước khi chốt.</p>${enl('The system has a hidden natural frequency f₀ (1–5 Hz). Drag the driving-frequency slider and watch the amplitude bar: the highest amplitude is resonance. You have at most 12 tries before locking in your answer.')}
      <div class="ctl"><label>${bl('Tần số ngoại lực f', 'Driving frequency f')} <span id="fv">3,0 Hz</span></label><input id="fs" type="range" min="0.5" max="6" step="0.1" value="3"></div>
      <p>${bl('Biên độ', 'Amplitude')}: </p><div class="meter"><i id="mt" style="width:0"></i></div><p id="hint" style="color:var(--mute)">${bl('Hãy thử vài giá trị…', 'Try a few values…')}</p>
      <button class="btn" id="lock">🔒 ${bl('Chốt tần số này là f₀', 'Lock in this frequency as f₀')}</button></div><div id="gmsg"></div>`;
      const sl = $('#fs', el), upd = () => { f = +sl.value; $('#fv', el).textContent = nf(f, 1) + ' Hz'; const r = Math.min(1, amp(f) / (1 / (.6 * f0))); $('#mt', el).style.width = (Math.pow(r, .7) * 100) + '%'; };
      sl.oninput = () => { upd(); tries++; $('#hint', el).textContent = tries > 12 ? bl('Hết lượt thử – hãy chốt đáp án!', 'No tries left – lock in your answer!') : bl(`Đã thử ${tries} lần`, `${tries} tries`); if (tries > 12) sl.disabled = true; }; upd();
      $('#lock', el).onclick = () => { const err = Math.abs(f - f0), pts = Math.max(0, Math.round(100 - err * 40)); total += pts; Music.beep(pts > 60);
        $('#gmsg', el).innerHTML = `<div class="score"><div><b>f₀ = ${nf(f0, 1)} Hz</b>, bạn chọn ${nf(f, 1)} Hz (lệch ${nf(err, 1)} Hz) → <b>+${pts} điểm</b>${enl(`f₀ = ${f0.toFixed(1)} Hz, you chose ${f.toFixed(1)} Hz (off by ${err.toFixed(1)} Hz) → +${pts} points`)}</div></div><p><button class="btn" id="nx">${round >= 5 ? bl('Xem kết quả', 'See results') : bl('Vòng tiếp', 'Next round')}</button></p>`; $('#lock', el).disabled = true; sl.disabled = true;
        $('#nx', el).onclick = () => { if (round >= 5) { const nb = bestScore('reso', total); el.innerHTML = `<div class="score"><span class="big">${total}/500</span><div><b>Kết thúc 5 vòng!</b> ${nb ? 'Kỉ lục mới! 🏆' : ''}${enl(`All 5 rounds done! ${nb ? 'New record! 🏆' : ''}`)}</div></div><p><button class="btn" id="again">${bl('Chơi lại', 'Play again')}</button></p>`; $('#again', el).onclick = start; } else { round++; newRound(); } }; };
    }
    function start() { round = 1; total = 0; newRound(); }
    start();
  } };

const GAME_EN = { match: ['Formula matching', 'Flip cards and match each quantity with its formula.'], units: ['Quick units', '60 seconds – choose the correct unit of each quantity.'], reso: ['Resonance hunt', 'Find the hidden natural frequency from the amplitude bar.'] };
const gameEn = k => isBi() && GAME_EN[k] ? `<div class="en2"><b>${GAME_EN[k][0]}</b> – ${GAME_EN[k][1]}</div>` : '';

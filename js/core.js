/* Tiện ích dùng chung, lưu tiến độ, nhạc nền */
window.CH = [];
const LS = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const F = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const SQ = x => `√<span class="ov">${x}</span>`;
const FM = (x, note) => `<div class="fm">${x}${note ? `<small>${note}</small>` : ''}</div>`;
// Q(câu hỏi, [4 phương án], chỉ số đáp án đúng 0-3, giải thích)
const Q = (q, o, a, e) => ({ q, o, a, e });

const Store = {
  k: 'vl11_thaynhatanh',
  d: null,
  load() {
    try { this.d = JSON.parse(localStorage.getItem(this.k)) || {}; } catch (e) { this.d = {}; }
    this.d.quiz = this.d.quiz || {}; this.d.tests = this.d.tests || []; this.d.games = this.d.games || {}; this.d.done = this.d.done || {};
  },
  save() { try { localStorage.setItem(this.k, JSON.stringify(this.d)); } catch (e) {} },
  reset() { this.d = null; try { localStorage.removeItem(this.k); } catch (e) {} this.load(); }
};
Store.load();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Nhạc nền (tạo bằng WebAudio, không cần file) ---------- */
const Music = {
  ctx: null, on: false, timer: null, step: 0, master: null,
  scale: [0, 2, 4, 7, 9], // ngũ cung C
  prog: [[0, 4, 7], [-3, 0, 4], [-5, -1, 2], [-7, -3, 0]],
  tone(freq, t, dur, type, vol) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  hz(n) { return 261.63 * Math.pow(2, n / 12); },
  tick() {
    const c = this.ctx, t = c.currentTime + 0.05, s = this.step++;
    const bar = Math.floor(s / 8) % 4, ch = this.prog[bar];
    if (s % 8 === 0) ch.forEach(n => this.tone(this.hz(n - 12), t, 3.6, 'sine', 0.05));
    if (s % 2 === 0 || Math.random() < 0.35) {
      const n = this.scale[Math.floor(Math.random() * 5)] + (Math.random() < 0.5 ? 12 : 0) + (bar === 1 ? -3 : bar === 2 ? -5 : bar === 3 ? -7 : 0);
      this.tone(this.hz(n), t, 1.4, 'triangle', 0.035);
    }
  },
  start() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(this.ctx.destination);
    }
    this.ctx.resume(); this.on = true;
    clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 520); this.tick();
  },
  stop() { this.on = false; clearInterval(this.timer); if (this.ctx) this.ctx.suspend(); },
  toggle() { this.on ? this.stop() : this.start(); return this.on; },
  // âm hiệu ứng ngắn
  beep(ok) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime;
    if (ok) { this.tone(660, t, .25, 'sine', .12); this.tone(880, t + .1, .3, 'sine', .12); }
    else this.tone(180, t, .35, 'sawtooth', .06);
  }
};

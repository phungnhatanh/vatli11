/* Hiện chỉ số dưới: "v_max", "F_ms", "ω_B" → chữ nhỏ hạ thấp, trên trang và trong khung vẽ. Dữ liệu cứ viết dạng X_abc. */
(() => {
  const L = 'A-Za-z\\u00C0-\\u024F\\u1EA0-\\u1EF9', RE = new RegExp('([' + L + '\\u0370-\\u03FF\\u2113]+\\u20D7?)_([' + L + '0-9]+)', 'g'), LAT = new RegExp('[' + L + ']', 'g');
  // tách chuỗi thành [chữ, là chỉ số?]; phần đứng trước dấu "_" chỉ được 1–2 chữ cái để không đụng tên tệp, tên người
  const split = s => {
    const o = []; let k = 0, m; RE.lastIndex = 0;
    while ((m = RE.exec(s))) { if ((m[1].match(LAT) || []).length > 2) continue; o.push([s.slice(k, m.index) + m[1], 0], [m[2], 1]); k = m.index + m[0].length; }
    if (!o.length) return null; if (k < s.length) o.push([s.slice(k), 0]); return o;
  };
  const SKIP = /^(TEXTAREA|SCRIPT|STYLE|INPUT|OPTION|TITLE)$/;
  const fix = n => {
    const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.isContentEditable || p.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
    const o = split(n.data); if (!o) return;
    const f = document.createDocumentFragment();
    o.forEach(([t, s]) => { if (s) { const e = document.createElement('sub'); e.textContent = t; f.appendChild(e); } else f.appendChild(document.createTextNode(t)); });
    p.replaceChild(f, n);
  };
  const walk = r => {
    if (r.nodeType === 3) { if (r.data.indexOf('_') > 0) fix(r); return; }
    if (r.nodeType !== 1 || SKIP.test(r.nodeName) || r.textContent.indexOf('_') < 0) return;
    const w = document.createTreeWalker(r, 4), a = []; while (w.nextNode()) if (w.currentNode.data.indexOf('_') > 0) a.push(w.currentNode); a.forEach(fix);
  };
  new MutationObserver(ms => ms.forEach(m => m.type === 'characterData' ? walk(m.target) : m.addedNodes.forEach(walk))).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  const P = CanvasRenderingContext2D.prototype, F = P.fillText;
  P.fillText = function (s, x, y, mw) {
    const o = typeof s === 'string' && s.indexOf('_') > 0 ? split(s) : null;
    if (!o) return mw === undefined ? F.call(this, s, x, y) : F.call(this, s, x, y, mw);
    const f0 = this.font, al = this.textAlign, px = parseFloat((f0.match(/([\d.]+)px/) || [0, 14])[1]), f1 = f0.replace(/[\d.]+px/, (px * .72).toFixed(1) + 'px');
    const w = o.map(([t, i]) => { this.font = i ? f1 : f0; return this.measureText(t).width; }), W = w.reduce((a, b) => a + b, 0);
    let X = al === 'center' ? x - W / 2 : (al === 'right' || al === 'end' ? x - W : x); this.textAlign = 'left';
    o.forEach(([t, i], k) => { this.font = i ? f1 : f0; F.call(this, t, X, y + (i ? px * .24 : 0)); X += w[k]; });
    this.font = f0; this.textAlign = al;
  };
})();

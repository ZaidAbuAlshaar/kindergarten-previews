(() => {
  const c = document.getElementById('draw'), x = c.getContext('2d'), bs = [...document.querySelectorAll('.cray')];
  let col = '#1d4fb8', last = null;
  const size = () => { const keep = c.width ? c.toDataURL() : null, r = c.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
    c.width = r.width * k; c.height = r.height * k; x.setTransform(k, 0, 0, k, 0, 0);
    if (keep) { const i = new Image(); i.onload = () => x.drawImage(i, 0, 0, r.width, r.height); i.src = keep; } };
  new ResizeObserver(size).observe(c);
  const at = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  // خط شمعي: ضربات صغيرة متفرقة بدل خط واحد أملس
  const line = (a, b) => { const n = Math.max(1, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); x.fillStyle = col;
    for (let i = 0; i <= n; i++) { const px = a[0] + (b[0] - a[0]) * i / n, py = a[1] + (b[1] - a[1]) * i / n;
      for (let j = 0; j < 14; j++) { const t = Math.random() * 6.28, d = Math.sqrt(Math.random()) * 8; x.globalAlpha = .35 + Math.random() * .5; x.fillRect(px + Math.cos(t) * d, py + Math.sin(t) * d, 2.2, 2.2); } } x.globalAlpha = 1; };
  c.addEventListener('pointerdown', e => { last = at(e); c.setPointerCapture(e.pointerId); line(last, last); });
  c.addEventListener('pointermove', e => { if (!last) return; for (const v of (e.getCoalescedEvents?.() || [e])) { const p = at(v); line(last, p); last = p; } });
  ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { last = null; }));
  bs.forEach(b => b.addEventListener('click', () => { col = b.dataset.c; bs.forEach(o => o.setAttribute('aria-pressed', o === b)); }));
  let auto = 0;
  document.querySelector('.wipe').addEventListener('click', () => { cancelAnimationFrame(auto); x.clearRect(0, 0, c.width, c.height); });
  // خط بنرسم لحاله تحت الاسم أول ما تفتح الصفحة، عشان يبين إنه الصورة بترسموا عليها
  if (!KG.calm) document.fonts.ready.then(() => setTimeout(() => { if (last) return;
    const h = document.querySelector('.words h1'), q = document.createRange(); q.selectNodeContents(h);
    const r = q.getBoundingClientRect(), o = c.getBoundingClientRect(), y = r.bottom - o.top + 14, t0 = performance.now(); let p = null;
    const step = t => { if (last) return; const k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3), now = [r.right - o.left - e * r.width, y + Math.sin(e * 15) * 7];
      const was = col; col = '#c8261e'; if (p) line(p, now); col = was; p = now; if (k < 1) auto = requestAnimationFrame(step); };
    auto = requestAnimationFrame(step); }, 500));
  // قطع البازل بتركب ببعض
  const G = [[0, -34], [30, -24], [-30, -24], [30, 28], [-30, 28]];
  KG.enter(document.querySelector('.puz'), document.querySelectorAll('.puz li'), i => ({ opacity: 0, translate: `${G[i][0]}px ${G[i][1]}px`, rotate: i % 2 ? '3deg' : '-3deg' }), { d: 650, gap: 80 });
})();

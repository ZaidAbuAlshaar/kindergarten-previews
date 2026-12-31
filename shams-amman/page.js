(() => {
  const r = document.getElementById('hr'), o = document.querySelector('output'), sc = document.querySelector('.scene'), sun = document.querySelector('.sun'), tint = document.querySelector('.tint');
  const T = [[6, [255, 205, 190]], [8, [255, 244, 226]], [10, [255, 255, 255]], [15.5, [255, 255, 255]], [17.5, [255, 214, 158]], [19, [214, 140, 160]], [20, [92, 104, 168]]];
  const mix = h => { let i = 1; while (T[i][0] < h) i++; const [a, A] = T[i - 1], [b, B] = T[i], k = (h - a) / (b - a); return 'rgb(' + A.map((v, j) => Math.round(v + (B[j] - v) * k)).join() + ')'; };
  const draw = () => { const h = +r.value, p = (h - 6) / 14, w = sc.clientWidth, H = sc.clientHeight, s = sun.offsetWidth;
    // الشمس بتمشي مع مؤشر الشريط: من اليمين لليسار
    sun.style.setProperty('--x', (w - s) * (1 - p) + 'px'); sun.style.setProperty('--y', H * (.2 + .95 * Math.pow(Math.abs(p - .5) * 2, 2) * .34) + 'px');
    tint.style.setProperty('--t', mix(h)); sc.classList.toggle('night', h >= 19); const t = KG.H[0], open = h >= t[0] && h < t[1];
    o.textContent = `الساعة ${KG.fmt(h)}، الحضانة ${open ? 'مفتوحة' : 'مسكرة'}`; r.setAttribute('aria-valuetext', o.textContent); };
  r.addEventListener('input', draw); new ResizeObserver(draw).observe(sc); sun.addEventListener('load', draw); draw();
  // شروق: الشمس بتطلع من الـ6 للـ10 أول ما تفتح الصفحة، وبتوقف إذا الزائر مسك الشريط
  if (!KG.calm) { let held = false, t0; ['pointerdown', 'keydown', 'input', 'focus'].forEach(n => r.addEventListener(n, () => { held = true; }));
    o.setAttribute('aria-live', 'off'); r.step = 'any'; r.value = 6; draw();
    const end = () => { r.step = .5; r.value = Math.round(r.value * 2) / 2; draw(); o.removeAttribute('aria-live'); };
    const up = t => { t0 ??= t; if (held) return end(); const k = Math.min(1, (t - t0) / 2000); r.value = 6 + 4 * (1 - Math.pow(1 - k, 3)); draw(); k < 1 ? requestAnimationFrame(up) : end(); };
    requestAnimationFrame(up); }
})();

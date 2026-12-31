(() => {
  const w = [...document.querySelectorAll('.win')], s = document.querySelector('.say'), base = s.textContent;
  const T = ['Pre 1: من هون بتبدأ الرحلة.', 'Pre 2: خطوة قبل الـ KG.', 'KG1: ضل سنة وحدة للمدرسة.', 'KG2: آخر شباك، وبعده المدرسة.'];
  w.forEach((x, i) => x.addEventListener('click', () => { const on = x.getAttribute('aria-pressed') !== 'true'; w.forEach((o, k) => { o.setAttribute('aria-pressed', on && o === x); o.classList.toggle('lit', on && k <= i); }); s.textContent = on ? T[i] : base; }));
  const sn = document.querySelector('.trail img');
  if (!KG.calm) new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); sn.animate([{ transform: `translateX(-${sn.offsetLeft}px)` }, { transform: 'none' }], { duration: 2600, easing: 'cubic-bezier(.3,.1,.2,1)' }); }, { threshold: .6 }).observe(document.querySelector('.trail'));
  // الشبابيك بتضوي بالدور وبتطفي، وأي كبسة بتوقفها
  { const q = []; const stop = () => { q.forEach(clearTimeout); }; w.forEach(x => x.addEventListener('click', stop, true));
    KG.seen(document.querySelector('.body'), () => { if (w.some(x => x.classList.contains('lit'))) return;
      w.forEach((x, i) => { q.push(setTimeout(() => x.classList.add('lit'), 200 + i * 260)); q.push(setTimeout(() => x.classList.remove('lit'), 1900)); }); }, .5); }
})();

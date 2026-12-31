(() => {
  const d = [...document.querySelectorAll('.door')], c = document.querySelector('.count');
  d.forEach(b => { const n = b.getAttribute('aria-label');
    b.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o);
      b.setAttribute('aria-label', o ? n + ': ' + b.querySelector('b').textContent : n);
      const k = d.filter(x => x.getAttribute('aria-expanded') !== 'true').length;
      c.textContent = k === 0 ? 'فتحتوا كل الأبواب.' : k === 1 ? 'ضل باب واحد.' : k === 2 ? 'ضل بابين.' : `ضل ${k} أبواب مسكرة.`; }); });
  const w = document.querySelector('.bw'), C = ['#d6231d', '#ffc91a', '#0f4fa8', '#1f7f3c', '#ee760f'];
  for (let i = 0; i < 51; i++) { const b = document.createElement('i'); b.style.setProperty('--c', C[(i * 7 + (i / 5 | 0)) % 5]); w.append(b); }
  if (!KG.calm) new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect();
    [...w.children].forEach((b, i) => b.animate([{ transform: 'translateY(-70px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: (51 - i) * 14, easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'backwards' })); }, { threshold: .3 }).observe(w);
  // الأبواب بتوارب شوي وبترجع، عشان يبين إنها بتنفتح
  KG.seen(document.querySelector('.doors'), () => d.forEach((x, i) => { if (x.getAttribute('aria-expanded') !== 'true') x.querySelector('.leaf').animate([{ transform: 'none' }, { transform: 'rotateY(32deg)', offset: .45 }, { transform: 'none' }], { duration: 1000, delay: i * 80, easing: 'cubic-bezier(.77,0,.175,1)' }); }), .3);
})();

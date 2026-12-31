(() => {
  const T = ['مساحة رمل مفتوحة، للحفر والبناء بالإيدين.', 'للنط وتفريغ الطاقة بالساحة.', 'ألعاب تسلق وزحاليق بالساحة الخارجية.', 'بتغطي الساحة، فاللعب برا بصير بالظل.', 'طاولات حمرا وصفرا وخضرا، وكل صف بلونه.'];
  const b = [...document.querySelectorAll('[role=tab]')], p = document.getElementById('said');
  const go = i => { b.forEach((x, k) => { x.setAttribute('aria-selected', k === i); x.tabIndex = k === i ? 0 : -1; });
    p.setAttribute('aria-labelledby', 't' + i); p.querySelector('h3').textContent = b[i].textContent; p.querySelector('p').textContent = T[i];
    if (!KG.calm) p.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  b.forEach((x, i) => { x.addEventListener('click', () => go(i));
    x.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + b.length) % b.length; go(n); b[n].focus(); }); });
  // الدرجات بتطلع درجة درجة
  KG.enter(document.querySelector('.stair'), b, { opacity: 0, translate: '0 64px' }, { d: 600, gap: 80 });
})();

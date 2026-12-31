(() => {
  const b = [...document.querySelectorAll('.soil button')];
  const set = (x, on) => x.setAttribute('aria-pressed', on);
  b.forEach(x => x.addEventListener('click', () => set(x, x.getAttribute('aria-pressed') !== 'true')));
  // أول نبتة بتطلع لحالها لما يوصل الزائر، عشان تبين الفكرة
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); set(b[0], true); } }, { threshold: .4 }).observe(document.querySelector('.soil'));
})();

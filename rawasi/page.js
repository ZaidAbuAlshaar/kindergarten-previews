(() => {
  const t = document.querySelector('.track'), li = [...t.children], pv = document.querySelector('.pv'), nx = document.querySelector('.nx');
  const pos = () => Math.abs(t.scrollLeft), max = () => t.scrollWidth - t.clientWidth;
  const sync = () => { pv.disabled = pos() < 8; nx.disabled = pos() > max() - 8; };
  const by = k => t.scrollBy({ left: -k * li[0].offsetWidth, behavior: KG.calm ? 'auto' : 'smooth' });
  pv.addEventListener('click', () => by(-1)); nx.addEventListener('click', () => by(1));
  new IntersectionObserver(sync, { root: t, threshold: [0, .25, .5, .75, .98, 1] }).observe(li[0]);
  const o = new IntersectionObserver(sync, { root: t, threshold: [0, .25, .5, .75, .98, 1] }); li.forEach(x => o.observe(x));
  t.addEventListener('scrollend', sync); sync();
  // الجدران بتنسحب من جهة اللفة، والشادر بنشد
  KG.enter(t, li, i => ({ opacity: 0, translate: `${-90 - i * 30}px 0` }), { d: 800, gap: 60 });
  const s = document.querySelector('.sail');
  KG.seen(s, () => s.animate([{ clipPath: 'polygon(0 34%,100% 22%,80% 82%,14% 70%)' }, { clipPath: 'polygon(0 14%,100% 0,88% 100%,6% 82%)' }], { duration: 900, easing: 'cubic-bezier(.23,1,.32,1)' }), .4);
})();

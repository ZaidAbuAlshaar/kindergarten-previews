(() => {
  const t = document.querySelector('.track'), li = [...t.children], pv = document.querySelector('.pv'), nx = document.querySelector('.nx');
  const pos = () => Math.abs(t.scrollLeft), max = () => t.scrollWidth - t.clientWidth;
  const sync = () => { pv.disabled = pos() < 8; nx.disabled = pos() > max() - 8; };
  const by = k => t.scrollBy({ left: -k * li[0].offsetWidth, behavior: KG.calm ? 'auto' : 'smooth' });
  pv.addEventListener('click', () => by(-1)); nx.addEventListener('click', () => by(1));
  new IntersectionObserver(sync, { root: t, threshold: [0, .25, .5, .75, .98, 1] }).observe(li[0]);
  const o = new IntersectionObserver(sync, { root: t, threshold: [0, .25, .5, .75, .98, 1] }); li.forEach(x => o.observe(x));
  t.addEventListener('scrollend', sync); sync();
})();

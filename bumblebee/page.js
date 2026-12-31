(() => {
  const h = document.querySelector('.hive'), b = [...h.querySelectorAll('button')], bee = h.querySelector('img'), t = document.querySelector('.tell');
  const T = ['رفوف سداسية على الحيط، زي بيت النحل.', 'صف بلون أحمر.', 'صف بلون أخضر.', 'صف بلون أزرق.', 'ساحة مظللة وسور خشب.', 'حفل تخريج بآخر السنة.', 'تدريب إسعافات أولية للطاقم.'];
  let cur = 0;
  const fly = () => { const r = b[cur], x = r.offsetLeft + r.offsetWidth * .5 - bee.offsetWidth / 2, y = r.offsetTop - bee.offsetHeight * .12; bee.style.setProperty('--bx', x + 'px'); bee.style.setProperty('--by', y + 'px'); };
  b.forEach((x, i) => x.addEventListener('click', () => { cur = i; b.forEach(o => o.setAttribute('aria-pressed', o === x)); t.textContent = T[i]; fly(); }));
  bee.addEventListener('load', fly); new ResizeObserver(fly).observe(h); fly();
  // النحلة بتوصل من برا الشاشة على أول خلية
  KG.seen(h, () => { fly(); const g = bee.style, x = parseFloat(g.getPropertyValue('--bx')), y = parseFloat(g.getPropertyValue('--by'));
    bee.animate([{ transform: `translate(${x - 260}px,${y - 150}px) rotate(14deg)` }, { transform: `translate(${x - 90}px,${y + 46}px) rotate(-8deg)`, offset: .55 }, { transform: `translate(${x}px,${y}px)` }], { duration: 1500, easing: 'cubic-bezier(.45,.05,.3,1)' }); }, .3);
})();

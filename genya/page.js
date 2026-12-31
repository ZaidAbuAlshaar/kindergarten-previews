(() => {
  const T = ['كواكب وصواريخ، والروضة كلها بتلبس الفكرة.', 'الكل بيجي بالبيجاما، وبكون يوم هادي ومريح.', 'ألوان وفرش، وكل طفل برسم لوحته.', 'أكل ولعب على العشب برا.', 'شارع مرسوم بالساحة، بيمشوا عليه بالسيارات الصغيرة.'];
  const b = [...document.querySelectorAll('.stops button')], bus = document.querySelector('.bus'), road = document.querySelector('.road'), t = document.querySelector('.board');
  let cur = 0;
  const park = () => { const r = b[cur].getBoundingClientRect(), o = road.getBoundingClientRect(), w = bus.offsetWidth;
    bus.style.setProperty('--x', Math.max(8, Math.min(o.width - w - 8, r.left - o.left + r.width / 2 - w / 2)) + 'px'); };
  const go = i => { cur = i; b.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); t.children[0].textContent = b[i].textContent; t.children[1].textContent = T[i];
    b[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: KG.calm ? 'auto' : 'smooth' }); park(); };
  b.forEach((x, i) => x.addEventListener('click', () => go(i)));
  document.querySelector('.stops').addEventListener('scrollend', park);
  bus.complete ? park() : bus.addEventListener('load', park); new ResizeObserver(park).observe(road);
})();

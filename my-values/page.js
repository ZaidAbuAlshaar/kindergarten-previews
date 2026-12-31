(() => { const b = [...document.querySelectorAll('.pl button')];
  b.forEach(x => x.addEventListener('click', () => b.forEach(o => o.setAttribute('aria-expanded', o === x))));
  // ألواح السور بتنزرع لوح لوح، والإشارة بتلف وبتوقف على حالة الدوام
  KG.enter(document.querySelector('.pl'), b, { opacity: 0, translate: '0 46px' }, { d: 560, gap: 65 });
  const L = [...document.querySelectorAll('.light i')];
  KG.seen(document.querySelector('.light'), () => ['#ff4b3e', '#ffc92e', '#35c65a'].forEach((c, i) => L[i].animate(
    [0, 1, 2].flatMap(k => { const backgroundColor = k === i ? c : '#46555f'; return [{ backgroundColor, offset: k / 3 }, { backgroundColor, offset: (k + .92) / 3 }]; }), { duration: 1700 })), .6);
})();

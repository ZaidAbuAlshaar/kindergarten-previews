(() => { const b = [...document.querySelectorAll('.pl button')];
  b.forEach(x => x.addEventListener('click', () => b.forEach(o => o.setAttribute('aria-expanded', o === x)))); })();

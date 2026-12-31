(() => {
  const c = document.querySelector('.cart'), s = document.querySelector('.say'), p = document.querySelector('.pay'), b = [...document.querySelectorAll('.shelf button')];
  const N = ['', 'غرض واحد', 'غرضين', 'ثلاث أغراض', 'أربع أغراض', 'خمس أغراض', 'ست أغراض', 'سبع أغراض', 'ثمن أغراض', 'تسع أغراض', 'عشر أغراض'];
  b.forEach(x => x.addEventListener('click', () => {
    if (c.children.length >= 10) { s.textContent = 'السلة مليانة! فضوها وعبوها من جديد.'; return; }
    const i = x.querySelector('img').cloneNode(); c.append(i); const n = c.children.length; p.disabled = false;
    if (!KG.calm) i.animate([{ transform: 'translateY(-60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.3,1.5,.5,1)' });
    s.textContent = `حطيتوا ${x.dataset.n}. بالسلة ${N[n]}.`; }));
  p.addEventListener('click', () => { c.textContent = ''; p.disabled = true; s.textContent = 'السلة فاضية.'; b[0].focus({ preventScroll: true }); });
  // أيام الدوام بتطلع زي الفقاعات
  KG.enter(document.querySelector('.hours'), document.querySelectorAll('.hours li'), i => ({ opacity: 0, translate: `${i % 2 ? 14 : -14}px 70px`, scale: .9 }), { d: 900, gap: 75 });
})();

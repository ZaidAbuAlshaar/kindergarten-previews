(() => {
  const b = [...document.querySelectorAll('.bush button')], g = document.querySelector('.pick .sr'), bk = document.querySelector('.bk img'), back = document.querySelector('.back');
  b.forEach((x, i) => x.addEventListener('click', () => {
    if (!KG.calm) { const im = x.querySelector('img'), a = im.getBoundingClientRect(), z = bk.getBoundingClientRect(), c = im.cloneNode();
      Object.assign(c.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', zIndex: 9, pointerEvents: 'none' }); document.body.append(c);
      const dx = z.left + z.width / 2 - a.left - a.width / 2, dy = z.top + z.height * .5 - a.top - a.height / 2;
      c.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${Math.min(dy, 0) - 90}px) scale(.85)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(.35)` }], { duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)' }).onfinish = () => { c.remove(); bk.animate([{ transform: 'none' }, { transform: 'scale(1.05,.93)' }, { transform: 'none' }], 220); }; }
    const fact = x.nextElementSibling; fact.hidden = false; g.textContent = fact.querySelector('b').textContent + ': ' + fact.lastChild.textContent;
    if (!KG.calm) fact.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
    x.disabled = true; back.hidden = false; const n = b.slice(i + 1).concat(b).find(o => !o.disabled); (n || back).focus({ preventScroll: true });
  }));
  back.addEventListener('click', () => { b.forEach(x => { x.disabled = false; x.nextElementSibling.hidden = true; }); g.textContent = 'رجع التوت.'; back.hidden = true; b[0].focus({ preventScroll: true }); });
  // التوت بتدلى على الغصن، وتوتات التقييم بتنزل حبة حبة
  KG.enter(document.querySelector('.bush'), b, i => ({ opacity: 0, translate: '0 -40px', rotate: i % 2 ? '16deg' : '-16deg' }), { d: 700, gap: 70, ease: 'cubic-bezier(.2,1.3,.4,1)' });
  KG.enter(document.querySelector('.rs'), document.querySelectorAll('.rs img'), { opacity: 0, translate: '0 -46px' }, { d: 480, gap: 80, at: .6, ease: 'cubic-bezier(.2,1.3,.4,1)' });
})();

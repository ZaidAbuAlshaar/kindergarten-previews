// مشترك بين النماذج: حالة الدوام بتوقيت عمّان، ونموذج الزيارة
(() => {
  const D = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const body = document.body, H = JSON.parse(body.dataset.hours);
  const fmt = h => { const m = Math.round(h % 1 * 60), x = Math.floor(h);
    return `${x % 12 || 12}:${String(m).padStart(2,'0')} ${x < 12 ? 'صباحاً' : 'مساءً'}`; };
  const now = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Amman',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { d: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), h: +p.hour + p.minute / 60 };
  };
  const nextOpen = d => { for (let k = 1; k < 8; k++) if (H[(d + k) % 7]) return { d: (d + k) % 7, k }; };
  const status = () => {
    const { d, h } = now(), t = H[d], open = !!t && h >= t[0] && h < t[1];
    let s;
    if (open) s = `مفتوحة الآن لغاية ${fmt(t[1])}`;
    else if (t && h < t[0]) s = `مغلقة الآن، بتفتح اليوم ${fmt(t[0])}`;
    else { const n = nextOpen(d); s = `مغلقة الآن، بتفتح ${n.k === 1 ? 'بكرا' : 'يوم ' + D[n.d]} ${fmt(H[n.d][0])}`; }
    document.querySelectorAll('[data-status]').forEach(e => { e.textContent = s; });
    document.documentElement.dataset.open = open;
    document.querySelectorAll('.hours li').forEach(li => {
      const on = +li.dataset.d === d; li.classList.toggle('today', on);
      on ? li.setAttribute('aria-current', 'date') : li.removeAttribute('aria-current'); });
  };
  status(); setInterval(status, 60000);
  window.KG = { H, D, fmt, now, calm: matchMedia('(prefers-reduced-motion: reduce)').matches };
  // حركة لمرة وحدة لما يوصل الزائر للقسم. مع «تقليل الحركة» كل إشي بضل بمكانه وظاهر
  KG.seen = (box, fn, at = .25) => { if (KG.calm) return;
    new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); fn(); } }, { threshold: at }).observe(box); };
  KG.enter = (box, items, from, { d = 520, gap = 60, at = .15, ease = 'cubic-bezier(.23,1,.32,1)' } = {}) => { if (KG.calm) return;
    items = [...items]; items.forEach(x => { x.style.opacity = 0; });
    KG.seen(box, () => items.forEach((x, i) => { x.style.opacity = '';
      x.animate([{ ...(typeof from === 'function' ? from(i) : from), offset: 0 }], { duration: d, delay: i * gap, easing: ease, fill: 'backwards' }); }), at); };

  const f = document.querySelector('.vform');
  if (!f) return;
  const MSG = { name: 'اكتبوا اسمكم.', age: 'اختاروا عمر الطفل.', day: 'اختاروا يوم الزيارة.' };
  // جنب كل يوم تاريخه الجاي، بتوقيت عمّان
  { const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Amman' }).format(new Date()).split('-').map(Number), d0 = now().d;
    [...f.elements.day.options].forEach(o => { if (!o.dataset.d) return; const t = new Date(Date.UTC(p[0], p[1] - 1, p[2] + ((+o.dataset.d - d0 + 7) % 7 || 7)));
      o.textContent = o.value = `${o.textContent} ${t.getUTCDate()}/${t.getUTCMonth() + 1}`; });
    [...f.elements.day.options].slice(1).sort((a, b) => ((a.dataset.d - d0 + 7) % 7 || 7) - ((b.dataset.d - d0 + 7) % 7 || 7)).forEach(o => f.elements.day.append(o)); }
  const check = el => { const bad = !el.value.trim();
    el.setAttribute('aria-invalid', bad); f.querySelector('#e-' + el.name).textContent = bad ? MSG[el.name] : ''; return !bad; };
  const els = ['name','age','day'].map(n => f.elements[n]);
  els.forEach(e => e.addEventListener(e.tagName === 'SELECT' ? 'change' : 'input', () => { if (e.getAttribute('aria-invalid') === 'true') check(e); }));
  f.addEventListener('submit', ev => {
    ev.preventDefault();
    const bad = els.filter(e => !check(e));
    if (bad.length) { bad[0].focus(); return; }
    const [n, a, d] = els.map(e => e.value.trim());
    const text = `مرحبا، أنا ${n}. حابين نزور ${body.dataset.name} يوم ${d}. عمر الطفل: ${a}. شو الوقت المناسب؟`;
    const url = `https://wa.me/${body.dataset.wa}?text=${encodeURIComponent(text)}`;
    f.dataset.url = url;
    const w = window.open(url, '_blank', 'noopener');
    const ok = f.querySelector('.done');
    ok.innerHTML = ''; ok.append('الرسالة جاهزة على واتساب، بضل تكبسوا إرسال. ما فتح؟ ');
    const l = document.createElement('a'); l.href = url; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'افتحوه من هون'; ok.append(l);
  });
})();

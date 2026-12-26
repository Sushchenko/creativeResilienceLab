{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lead = document.querySelector('[data-light]');
  const ribbon = document.querySelector('.ribbon');

  // Contact button: appears once <body data-contact="name@example.org"> is filled in.
  const mail = document.body.dataset.contact, btn = document.getElementById('contact');
  if (mail) { btn.href = 'mailto:' + mail; btn.textContent = mail; btn.hidden = false; }

  if (!calm) {
    // The opening statement darkens word by word as it is scrolled through.
    const words = lead.textContent.trim().split(/\s+/);
    lead.replaceChildren(...words.flatMap(w => {
      const s = document.createElement('span'); s.textContent = w; return [s, ' '];
    }));
    const spans = [...lead.children];
    let queued = false;
    const paint = () => {
      queued = false;
      const r = lead.getBoundingClientRect(), h = innerHeight;
      const p = (h * .85 - r.top) / (r.height + h * .3);
      spans.forEach((s, i) => s.classList.toggle('on', i / spans.length < p));
      if (scrollY < h * 1.5) ribbon.style.transform = `translateY(${scrollY * .18}px)`;
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    paint();
  }
}

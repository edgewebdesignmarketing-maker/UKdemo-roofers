// Footer year
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

// Count-up numbers: fast spin through values, easing out onto the target
(() => {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => n.toLocaleString('en-GB');
  if (reduce || !('IntersectionObserver' in window)) return; // final values already in the HTML

  const run = el => {
    const target = +el.dataset.count;
    const dur = 1600 + Math.min(target, 2000) * 0.2;
    const start = performance.now();
    const ease = t => 1 - Math.pow(2, -10 * t); // easeOutExpo: quick spin, gentle landing
    const tick = now => {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = fmt(Math.round(target * ease(t)));
      if (t < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    };
    requestAnimationFrame(tick);
  };

  els.forEach(el => { el.textContent = '0'; });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  els.forEach(el => io.observe(el));
})();

// Quote form: client-side validation only (demo)
document.querySelectorAll('[data-form]').forEach(form => {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    phone: v => /^(\+44\s?|0)[\d\s]{9,13}$/.test(v.trim()) || 'Please enter a UK phone number.',
    postcode: v => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(v.trim()) || 'Please enter a valid postcode, e.g. ME14 1XX.',
    job: v => !!v || 'Please choose a type of job.'
  };
  const check = input => {
    const rule = rules[input.name];
    if (!rule) return true;
    const res = rule(input.value);
    const field = input.closest('.field');
    const ok = res === true;
    field.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    field.querySelector('.field__err').textContent = ok ? '' : res;
    return ok;
  };
  form.addEventListener('blur', e => { if (e.target.closest('.field.is-invalid')) check(e.target); }, true);
  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    Object.keys(rules).forEach(name => {
      const input = form.elements[name];
      if (input && !check(input) && !first) first = input;
    });
    if (first) { first.focus(); return; }
    form.classList.add('is-sent');
    form.reset();
  });
});

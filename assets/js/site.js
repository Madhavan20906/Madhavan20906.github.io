// Receipts print their lines and the award stamp lands, once, when each comes into view.
// Without JS, or with reduced motion, everything is simply visible.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const receipts = document.querySelectorAll('[data-print]');
  const stamps = document.querySelectorAll('[data-stamp]');

  receipts.forEach((r) => {
    r.querySelectorAll('.receipt__lines li, .receipt__foot').forEach((el, i) => el.style.setProperty('--i', i));
    r.classList.add('is-waiting');
  });
  stamps.forEach((s) => s.classList.add('is-waiting'));

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      el.classList.remove('is-waiting');
      el.classList.add(el.hasAttribute('data-stamp') ? 'is-stamped' : 'is-printed');
      io.unobserve(el);
    }
  }, { rootMargin: '0px 0px -15% 0px' });

  receipts.forEach((r) => {
    // the hero receipt is the first thing on the page: print it on load rather than waiting for the observer
    if (r.classList.contains('receipt--hero')) requestAnimationFrame(() => requestAnimationFrame(() => { r.classList.replace('is-waiting', 'is-printed'); }));
    else io.observe(r);
  });
  stamps.forEach((s) => io.observe(s));
})();

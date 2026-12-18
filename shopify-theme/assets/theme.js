(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const marks = document.querySelectorAll('[data-highlight]');
  const dotted = document.querySelectorAll('.dotted');

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    // Headline highlight: first phrase fills, then the second.
    const p = still ? 1 : Math.max(0, y / (window.innerWidth <= 820 ? 320 : 130));
    marks.forEach((el) => {
      const late = el.dataset.highlight === '1';
      el.style.setProperty('--p', late ? clamp((p - 0.4) / 0.6) : clamp(p / 0.6));
    });
    // Dotted underline travels sideways with the scroll.
    if (!still) dotted.forEach((el) => el.style.setProperty('--s', (y * 0.35).toFixed(1)));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

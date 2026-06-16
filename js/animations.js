/* ============================================================
   animations.js
   - Animation d'entrée du hero (typewriter + fade/slide)
   - Animation au scroll via IntersectionObserver
   - Bouton scroll-to-top
   ============================================================ */

/* ── SCROLL-TO-TOP ─────────────────────────────────────────── */
const scrollBtn = document.getElementById('scroll-top');
if (scrollBtn) {
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 300);
  });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── ANIMATION HERO ────────────────────────────────────────── */
(function animateHero() {
  // Sélectionne les enfants directs animables du hero
  const heroSelectors = [
    '.hero-tag',
    '.hero h1',
    '.apropos-hero h1',
    '.competences-hero h1',
    '.hero-titre',
    '.apropos-intro',
    '.competences-hero p',
    '.hero-tagline',
    '.hero-infos',
    '.hero-cta',
    '.hero-photo',
  ];

  heroSelectors.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.55s ease ${i * 0.10}s, transform 0.55s ease ${i * 0.10}s`;
    // Déclenche après le premier frame pour que la transition soit visible
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }));
  });
})();

/* ── ANIMATION AU SCROLL (IntersectionObserver) ────────────── */
(function animateOnScroll() {
  // Cibles : toutes les sections (sauf hero déjà animé), cards, items
  const targets = document.querySelectorAll(
    '.metriques, .metrique-card, ' +
    '.exp-card, ' +
    '.formation-section, .timeline-item, ' +
    '.certif-card, ' +
    '.extra-section, ' +
    '.competences-section, .skill-item, ' +
    '.section-contact'
  );

  targets.forEach(el => {
    el.classList.add('scroll-hidden');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
})();

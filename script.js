// =========================================================
// PRAGATI CORPORATE NEEDS — interactions
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- current year in footer ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- sticky nav state on scroll ---- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- mobile drawer ---- */
  const burger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      drawer.classList.toggle('open');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- stagger the directory board flap rows ---- */
  document.querySelectorAll('.flap-row').forEach((row, i) => {
    row.style.animationDelay = `${i * 0.09 + 0.15}s`;
  });

  /* ---- generic scroll reveal (IntersectionObserver) ---- */
  const revealTargets = document.querySelectorAll('.reveal, .service-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach((el, i) => {
    if (el.classList.contains('service-card')) {
      el.style.transitionDelay = `${(i % 3) * 0.08}s`;
    }
    revealObserver.observe(el);
  });

  /* ---- process timeline: fill line + activate steps on scroll ---- */
  const processSection = document.querySelector('.process');
  const processLine = document.querySelector('.process-line');
  const steps = document.querySelectorAll('.step');

  const activateProcess = () => {
    processLine.style.setProperty('--fill', '100%');
    steps.forEach((step, i) => {
      setTimeout(() => step.classList.add('active'), i * 260);
    });
  };

  if (processSection) {
    const processObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          activateProcess();
          processObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    processObserver.observe(processSection);
  }

  /* ---- smooth-scroll offset correction for fixed nav ---- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

});
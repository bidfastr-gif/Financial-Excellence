/* ========================================
   JS — SHARMA & ASSOCIATES PREMIUM CA SITE
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- PRELOADER ---- */
  const preloader = document.getElementById('preloader');
  setTimeout(() => preloader.classList.add('hidden'), 2400);

  /* ---- CUSTOM CURSOR (Liquid Trailing) ---- */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const flare = document.getElementById('heroLightFlare');
  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; 
    mouseY = e.clientY;

    // Light flare tracking
    if (flare) {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      flare.style.setProperty('--x', `${x}%`);
      flare.style.setProperty('--y', `${y}%`);
    }
  });

  function animateCursor() {
    // Smooth trailing for dot
    dotX += (mouseX - dotX) * 0.25;
    dotY += (mouseY - dotY) * 0.25;
    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';

    // Smooth trailing for ring
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrolly = window.scrollY;
    navbar.classList.toggle('scrolled', scrolly > 60);

    // Hero background parallax
    const heroImg = document.querySelector('.hero-bg-img');
    if (heroImg) {
      heroImg.style.transform = `translateY(${scrolly * 0.4}px) scale(${1 + scrolly * 0.0005})`;
    }

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (scrolly >= sec.offsetTop - 120) {
        current = sec.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spanToggle(spans, navLinksEl.classList.contains('open'));
  });

  navLinksEl.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spanToggle(spans, false);
    });
  });

  function spanToggle(spans, open) {
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  }

  /* ---- HERO PARTICLES ---- */
  const particleContainer = document.getElementById('heroParticles');
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${Math.random() * 6 + 5}s;
      --delay: ${Math.random() * 4}s;
      opacity: ${Math.random() * 0.5};
    `;
    particleContainer.appendChild(p);
  }

  /* ---- MAGNETIC BUTTONS ---- */
  const magneticButtons = document.querySelectorAll('.btn-primary, .btn-ghost, .btn-consultation, .theme-toggle');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  /* ---- COUNTER ANIMATION ---- */
  const counters = document.querySelectorAll('.stat-num');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        counter.textContent = Math.floor(current).toLocaleString();
      }, 16);
    });
  }

  /* ---- SCROLL REVEAL ---- */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  /* Counter observer (attached to hero stats) */
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) startCounters();
    }, { threshold: 0.5 });
    statsObserver.observe(heroStats);
  }

  /* Process step reveal */
  const processSteps = document.querySelectorAll('.process-step');
  const stepObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 150);
        stepObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  processSteps.forEach(step => stepObserver.observe(step));

  /* Service cards reveal */
  const serviceCards = document.querySelectorAll('.service-card');
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, entry.target.dataset.index * 80);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.35s ease, box-shadow 0.35s ease';
    cardObserver.observe(card);
  });

  /* Why cards reveal */
  const whyCards = document.querySelectorAll('.why-card');
  const whyObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 100);
        whyObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  whyCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(25px)';
    card.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
    whyObserver.observe(card);
  });

  /* Team cards reveal */
  const teamCards = document.querySelectorAll('.team-card');
  const teamObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 100);
        teamObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  teamCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(25px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.35s, box-shadow 0.35s';
    teamObserver.observe(card);
  });

  /* ---- TESTIMONIAL CAROUSEL ---- */
  const track = document.getElementById('testimonialTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('testiDots');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  let current = 0;
  let autoplayTimer;
  const VISIBLE_PER_VIEW = window.innerWidth < 768 ? 1 : 2;
  const totalSlides = Math.ceil(cards.length / VISIBLE_PER_VIEW);

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function goTo(idx) {
    current = (idx + totalSlides) % totalSlides;
    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${current * VISIBLE_PER_VIEW * cardWidth}px)`;
    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    resetAutoplay();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  function startAutoplay() {
    autoplayTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }
  startAutoplay();

  /* ---- CONTACT FORM ---- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', e => {
    e.preventDefault();
    submitBtn.querySelector('span').textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      successMsg.classList.add('visible');
      submitBtn.querySelector('span').textContent = 'Message Sent ✓';
      form.reset();
      setTimeout(() => {
        successMsg.classList.remove('visible');
        submitBtn.querySelector('span').textContent = 'Send Message';
        submitBtn.disabled = false;
      }, 5000);
    }, 1500);
  });

  /* ---- BACK TO TOP ---- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- SMOOTH REVEAL on about section ---- */
  const aboutSections = document.querySelectorAll('.about-grid > div');
  if (aboutSections.length) {
    aboutSections[0].classList.add('reveal-left');
    aboutSections[1].classList.add('reveal-right');
    aboutSections.forEach(el => revealObserver.observe(el));
  }

  /* ---- SECTION HEADERS REVEAL ---- */
  document.querySelectorAll('.section-header, .section-tag, .section-title, .section-subtitle, .cta-content, .footer-col, .footer-about').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ---- THEME TOGGLE ---- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');

  function updateThemeUI(theme) {
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  // Initialize icon based on current theme
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeUI(currentTheme);

  themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    updateThemeUI(newTheme);
  });

  console.log('%c⚖ Sharma & Associates — Premium CA Website', 'color: #c8a96e; font-size: 14px; font-weight: bold;');

});

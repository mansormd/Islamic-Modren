document.addEventListener('DOMContentLoaded', () => {

  /* ── Element References ── */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');
  const scrollTopBtn= document.getElementById('scrollTop');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const surahSearch = document.getElementById('surahSearch');
  const verseSearch = document.getElementById('verseSearch');

  /* 
     THEME (Dark / Light) */
  const savedTheme = localStorage.getItem('im-theme') || 'dark';
  applyTheme(savedTheme);

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('im-theme', theme);
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-moon';
      themeToggle.title = 'Switch to Light Mode';
    } else {
      themeIcon.className = 'fas fa-sun';
      themeToggle.title = 'Switch to Dark Mode';
    }
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveLink();
    toggleScrollTopBtn();
  }, { passive: true });

  /*  HAMBURGER MENU (Mobile)  */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    const isOpen = hamburger.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });

  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';

    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) {
        currentSection = sec.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  /*  SMOOTH SCROLL for all in-page links  */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 10;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /*  SCROLL TO TOP BUTTON  */
  function toggleScrollTopBtn() {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* SURAH SEARCH (Filter Surah Cards) */
  if (surahSearch) {
    surahSearch.addEventListener('input', function () {
      const query = this.value.trim().toLowerCase();
      const cards = document.querySelectorAll('.surah-card');

      cards.forEach(card => {
        const name   = card.querySelector('.surah-name')?.textContent.toLowerCase() || '';
        const arabic = card.querySelector('.surah-arabic')?.textContent.toLowerCase() || '';
        const num    = card.querySelector('.surah-number')?.textContent.toLowerCase() || '';
        const match  = name.includes(query) || arabic.includes(query) || num.includes(query);
        card.style.display = match ? '' : 'none';
      });
    });
  }



  /* CONTACT FORM SUBMIT */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
      let valid = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = '#e74c3c';
          valid = false;
        } else {
          input.style.borderColor = '';
        }
      });

      if (!valid) return;

      // Simulate sending
      const btn = contactForm.querySelector('.btn-primary');
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        contactForm.reset();
        formSuccess.classList.add('show');

        setTimeout(() => {
          formSuccess.classList.remove('show');
        }, 4500);
      }, 1600);
    });

    // Clear red border on input
    contactForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        input.style.borderColor = '';
      });
    });
  }

  /* SCROLL REVEAL ANIMATION
     Lightweight IntersectionObserver-based fade-in  */
  const revealElements = document.querySelectorAll(
    '.surah-card, .book-card, .mission-card, .category-card, .info-card, .section-header'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationName = 'fadeInUp';
        entry.target.style.animationDuration = '0.3s';
        entry.target.style.animationFillMode = 'both';
        entry.target.style.animationTimingFunction = 'ease';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.animationDelay = `${(i % 6) * 80}ms`;
    revealObserver.observe(el);
  });

  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function () {
      document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* QURAN CARD FLOAT ANIMATION  */
  const quranCard = document.querySelector('.quran-card');
  if (quranCard) {
    let tick = 0;
    setInterval(() => {
      tick += 0.05;
      const y = Math.sin(tick) * 8;
      quranCard.style.transform = `translateY(${y}px)`;
    }, 30);
  }

  /* INITIAL CALL  */
  highlightActiveLink();
  toggleScrollTopBtn();

});


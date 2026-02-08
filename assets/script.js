/* ==========================================================================
   CLIMATE RESILIENCE — INTERACTIVE SCRIPTS
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Scroll-Direction Detection & Auto-Hide Navbar ---------- */
  const navbar = document.querySelector('.navbar');
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNavbar() {
    const currentY = window.scrollY;
    if (currentY > lastScrollY && currentY > 80) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    if (currentY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  /* ---------- Mobile Menu Toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');

  function closeMenu() {
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
    if (navOverlay) navOverlay.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openMenu() {
    toggle.classList.add('open');
    navLinks.classList.add('open');
    if (navOverlay) navOverlay.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      if (navLinks.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu on overlay click
    if (navOverlay) {
      navOverlay.addEventListener('click', closeMenu);
    }

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  /* ---------- Active Page Highlighting ---------- */
  (function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      const href = a.getAttribute('href');
      if (href === currentPage) {
        a.classList.add('active');
      }
    });
  })();

  /* ---------- Parallax Background ---------- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    let parallaxTicking = false;
    window.addEventListener('scroll', function () {
      if (!parallaxTicking) {
        window.requestAnimationFrame(function () {
          const offset = window.scrollY * 0.35;
          heroBg.style.transform = 'translateY(' + offset + 'px)';
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    }, { passive: true });
  }

  /* ---------- Scroll-Triggered Reveal Animations ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Accordion Component ---------- */
  document.querySelectorAll('.accordion-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      // Close all
      btn.closest('.accordion').querySelectorAll('.accordion-item').forEach(function (it) {
        it.classList.remove('open');
        it.querySelector('.accordion-body').style.maxHeight = null;
      });

      // Open current if it was closed
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Tabs Component ---------- */
  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const tabs = btn.closest('.tabs');
      const target = btn.getAttribute('data-tab');

      tabs.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
      tabs.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.remove('active'); });

      btn.classList.add('active');
      tabs.querySelector('#' + target).classList.add('active');
    });
  });

  /* ---------- Counter Animation ---------- */
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800;
          const start = performance.now();

          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (c) { counterObserver.observe(c); });
  }

  /* ---------- Contact Form Validation ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      // Name
      var nameGroup = form.querySelector('.form-group-name');
      var nameInput = nameGroup.querySelector('input');
      if (nameInput.value.trim().length < 2) {
        nameGroup.classList.add('has-error');
        valid = false;
      } else {
        nameGroup.classList.remove('has-error');
      }

      // Email
      var emailGroup = form.querySelector('.form-group-email');
      var emailInput = emailGroup.querySelector('input');
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(emailInput.value.trim())) {
        emailGroup.classList.add('has-error');
        valid = false;
      } else {
        emailGroup.classList.remove('has-error');
      }

      // Message
      var msgGroup = form.querySelector('.form-group-message');
      var msgInput = msgGroup.querySelector('textarea');
      if (msgInput.value.trim().length < 10) {
        msgGroup.classList.add('has-error');
        valid = false;
      } else {
        msgGroup.classList.remove('has-error');
      }

      if (valid) {
        form.style.display = 'none';
        document.querySelector('.form-success').classList.add('show');
      }
    });

    // Live validation reset
    form.querySelectorAll('input, textarea').forEach(function (el) {
      el.addEventListener('input', function () {
        el.closest('.form-group').classList.remove('has-error');
      });
    });
  }

  /* ---------- Risk Assessment Interactive Widget ---------- */
  const riskForm = document.getElementById('riskAssessment');
  if (riskForm) {
    riskForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var region = riskForm.querySelector('[name="region"]').value;
      var hazard = riskForm.querySelector('[name="hazard"]').value;
      var population = riskForm.querySelector('[name="population"]').value;
      var resultBox = document.getElementById('riskResult');

      var riskScores = {
        'coastal': { 'flood': 9, 'earthquake': 5, 'wildfire': 3, 'storm': 8 },
        'inland': { 'flood': 6, 'earthquake': 7, 'wildfire': 5, 'storm': 5 },
        'mountain': { 'flood': 4, 'earthquake': 6, 'wildfire': 7, 'storm': 4 },
        'urban': { 'flood': 7, 'earthquake': 8, 'wildfire': 2, 'storm': 6 }
      };

      var popMultiplier = { 'small': 0.8, 'medium': 1.0, 'large': 1.3 };
      var baseScore = (riskScores[region] && riskScores[region][hazard]) || 5;
      var finalScore = Math.min(10, Math.round(baseScore * (popMultiplier[population] || 1)));

      var level, levelClass, recommendations;
      if (finalScore <= 3) {
        level = 'Low Risk';
        levelClass = 'low';
        recommendations = 'Maintain standard preparedness protocols. Ensure community awareness programs are active and emergency kits are up to date.';
      } else if (finalScore <= 6) {
        level = 'Moderate Risk';
        levelClass = 'moderate';
        recommendations = 'Enhance monitoring systems and conduct regular drills. Invest in early warning infrastructure and community training programs.';
      } else {
        level = 'High Risk';
        levelClass = 'high';
        recommendations = 'Immediate investment in resilient infrastructure is recommended. Deploy advanced sensor networks, establish evacuation plans, and secure emergency funding.';
      }

      resultBox.innerHTML =
        '<div class="risk-result-card risk-' + levelClass + '">' +
          '<div class="risk-score-display">' +
            '<span class="risk-score-num">' + finalScore + '</span>' +
            '<span class="risk-score-max">/10</span>' +
          '</div>' +
          '<h4>' + level + '</h4>' +
          '<p>' + recommendations + '</p>' +
        '</div>';

      resultBox.style.display = 'block';
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

})();

/* ============================================================
   ERICK TRAVEL — main.js
   JavaScript : navbar, menu mobile, animations, TikTok, stats
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ================================================
     1. NAVBAR — Transparent → Opaque au scroll
  ================================================ */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();


  /* ================================================
     2. MENU MOBILE — Toggle hamburger
  ================================================ */
  const mobileMenuBtn  = document.getElementById('mobile-menu-btn');
  const mobileMenu     = document.getElementById('mobile-menu');
  const iconOpen       = document.getElementById('menu-icon-open');
  const iconClose      = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      iconOpen.classList.toggle('hidden', !isHidden);
      iconClose.classList.toggle('hidden', isHidden);
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
      });
    });
  }


  /* ================================================
     3. SCROLL REVEAL — IntersectionObserver
  ================================================ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  function observeRevealElements(root) {
    (root || document).querySelectorAll('.reveal').forEach(el => {
      revealObserver.observe(el);
    });
  }
  observeRevealElements();


  /* ================================================
     4. STATS COUNTER — Animation au scroll
  ================================================ */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.stat-count').forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const interval = 16;
    const steps    = duration / interval;
    const increment = target / steps;
    let current    = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString('fr-FR') + suffix;
    }, interval);
  }


  /* ================================================
     5. TIKTOK VIDEOS — Génération dynamique
     ➜ Remplacez chaque "VIDEO_ID_X" par l'ID numérique
       de la vidéo TikTok (le nombre à la fin de l'URL)
       Exemple : https://www.tiktok.com/@user/video/7123456789012345678
                 → ID = 7123456789012345678
  ================================================ */
  const tiktokVideos = [
    { id: "VIDEO_ID_1",  title: "Voyage réussi avec ERICK TRAVEL" },
    { id: "VIDEO_ID_2",  title: "Assistance visa réussie" },
    { id: "VIDEO_ID_3",  title: "Séjour organisé avec succès" },
    { id: "VIDEO_ID_4",  title: "Voyage d'affaires parfait" },
    { id: "VIDEO_ID_5",  title: "Billet réservé en un clin d'œil" },
    { id: "VIDEO_ID_6",  title: "Destination rêvée atteinte" },
    { id: "VIDEO_ID_7",  title: "Visa obtenu grâce à ERICK TRAVEL" },
    { id: "VIDEO_ID_8",  title: "Famille heureuse en voyage" },
    { id: "VIDEO_ID_9",  title: "Expérience 5 étoiles" },
    { id: "VIDEO_ID_10", title: "Merci ERICK TRAVEL !" }
  ];

  const tiktokGrid = document.getElementById('tiktok-grid');

  if (tiktokGrid) {
    tiktokVideos.forEach((video, index) => {
      const isPlaceholder = video.id.startsWith('VIDEO_ID_');
      const delay = (index % 3) + 1;
      const card  = document.createElement('div');
      card.className = `tiktok-card reveal reveal-delay-${delay}`;

      if (isPlaceholder) {
        card.innerHTML = `
          <div class="tiktok-placeholder">
            <i class="fab fa-tiktok" style="font-size:3rem;color:#F5C542;margin-bottom:1rem"></i>
            <p style="color:rgba(255,255,255,0.55);font-size:0.82rem;margin-bottom:0.4rem;font-family:Poppins,sans-serif">
              Vidéo ${index + 1}
            </p>
            <p style="color:rgba(255,255,255,0.35);font-size:0.76rem;font-style:italic;font-family:Poppins,sans-serif;line-height:1.6">
              Remplacer <code style="color:#F5C542;font-size:0.7rem">VIDEO_ID_${index + 1}</code><br>
              par l'ID numérique TikTok dans main.js
            </p>
          </div>
          <div class="tiktok-card-title">${video.title}</div>`;
      } else {
        card.innerHTML = `
          <iframe
            src="https://www.tiktok.com/embed/v2/${video.id}"
            allow="encrypted-media"
            allowfullscreen
            loading="lazy">
          </iframe>
          <div class="tiktok-card-title">${video.title}</div>`;
      }

      tiktokGrid.appendChild(card);
    });

    // Observer les nouvelles cartes générées
    observeRevealElements(tiktokGrid);
  }


  /* ================================================
     6. SMOOTH SCROLL — Liens ancres
  ================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const selector = anchor.getAttribute('href');
      if (selector === '#') return;
      const target = document.querySelector(selector);
      if (target) {
        e.preventDefault();
        const offset = 76;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ================================================
     7. NAVBAR ACTIVE LINK — Highlight section active
  ================================================ */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  /* ================================================
     8. FORM SUBMIT — Feedback visuel (toutes les pages)
  ================================================ */
  document.querySelectorAll('form[data-feedback]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (!btn) return;
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check mr-2"></i>Demande envoyée !';
      btn.style.background = '#25D366';
      btn.style.borderColor = '#25D366';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
        form.reset();
      }, 3500);
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check mr-2"></i>Demande envoyée !';
      btn.style.background = '#25D366';
      btn.style.borderColor = '#25D366';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3500);
    });
  }


  /* ================================================
     9. FAQ ACCORDION — Toutes les pages
  ================================================ */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.classList.contains('faq-open');
      // Fermer tous
      document.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('faq-open');
        const a = b.nextElementSibling;
        if (a) a.style.maxHeight = null;
      });
      // Ouvrir si était fermé
      if (!isOpen && answer) {
        btn.classList.add('faq-open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

});

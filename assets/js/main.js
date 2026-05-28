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
     5. TIKTOK VIDEOS — Galerie Premium (Preview + Modal)
     Les 10 vidéos de @erickmwamba01 s'ouvrent en modal.
     Aucun script TikTok ne charge avant un clic utilisateur.
  ================================================ */
  const tiktokVideos = [
    { id: "7421835086464650501", title: "Réponse client — voyage réussi avec ERICK TRAVEL" },
    { id: "7351501656405576966", title: "Témoignage de voyage — @erickmwamba01" },
    { id: "7641153558292860181", title: "Expérience client ERICK TRAVEL" },
    { id: "7606684759502146836", title: "Voyage depuis Kinshasa — ERICK TRAVEL" },
    { id: "7603068454505139476", title: "Client satisfait — séjour organisé" },
    { id: "7589186899072273720", title: "Voyage organisé par ERICK TRAVEL" },
    { id: "7571930395218824460", title: "Voyage réussi — témoignage authentique" },
    { id: "7564758474870000907", title: "Expérience de voyage premium" },
    { id: "7551798376497450251", title: "Séjour organisé — client heureux" },
    { id: "7545887095466757381", title: "Voyage de rêve avec ERICK TRAVEL" }
  ];

  const tiktokGrid = document.getElementById('tiktok-grid');

  if (tiktokGrid) {
    tiktokVideos.forEach((video, index) => {
      const delay = (index % 3) + 1;
      const card  = document.createElement('div');
      card.className = `tiktok-card reveal reveal-delay-${delay}`;

      card.innerHTML = `
        <div class="tiktok-preview-wrap" role="button" tabindex="0"
             aria-label="Voir le témoignage : ${video.title}">
          <div class="tiktok-preview-bg">
            <span class="tiktok-preview-num">${String(index + 1).padStart(2, '0')}</span>
            <div class="tiktok-play-ring">
              <i class="fab fa-tiktok"></i>
            </div>
            <div class="tiktok-hover-overlay">
              <span class="tiktok-play-label">
                <i class="fas fa-play"></i>&nbsp;Lire ce témoignage
              </span>
            </div>
          </div>
          <div class="tiktok-card-title">${video.title}</div>
        </div>`;

      // Clic souris
      const wrap = card.querySelector('.tiktok-preview-wrap');
      wrap.addEventListener('click', () => openTikTokModal(video.id, video.title));
      // Accessibilité clavier
      wrap.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTikTokModal(video.id, video.title);
        }
      });

      tiktokGrid.appendChild(card);
    });

    observeRevealElements(tiktokGrid);
  }

  /* ---- MODAL : ouvrir une vidéo TikTok ---- */
  function openTikTokModal(videoId, title) {
    const modal   = document.getElementById('tiktok-modal');
    const titleEl = document.getElementById('tiktok-modal-title');
    const body    = document.getElementById('tiktok-modal-body');
    if (!modal || !body) return;

    if (titleEl) titleEl.textContent = title;

    // Injecter le blockquote officiel TikTok
    body.innerHTML = `
      <blockquote class="tiktok-embed"
        cite="https://www.tiktok.com/@erickmwamba01/video/${videoId}"
        data-video-id="${videoId}">
        <section></section>
      </blockquote>`;

    // Supprimer le script précédent puis recharger pour traiter le nouveau blockquote
    const prev = document.querySelector('script[data-tiktok-embed]');
    if (prev) prev.remove();
    const s = document.createElement('script');
    s.async = true;
    s.src   = 'https://www.tiktok.com/embed.js';
    s.setAttribute('data-tiktok-embed', '1');
    document.body.appendChild(s);

    modal.classList.add('tiktok-modal--open');
    document.body.style.overflow = 'hidden';
  }

  /* ---- MODAL : fermer ---- */
  function closeTikTokModal() {
    const modal = document.getElementById('tiktok-modal');
    const body  = document.getElementById('tiktok-modal-body');
    if (!modal) return;
    modal.classList.remove('tiktok-modal--open');
    document.body.style.overflow = '';
    // Détruire l'embed après la transition pour arrêter la vidéo
    setTimeout(() => { if (body) body.innerHTML = ''; }, 320);
  }

  // Fermer via overlay, bouton × et touche Escape
  const _mOverlay = document.getElementById('tiktok-modal-overlay');
  const _mClose   = document.getElementById('tiktok-modal-close');
  if (_mOverlay) _mOverlay.addEventListener('click', closeTikTokModal);
  if (_mClose)   _mClose.addEventListener('click', closeTikTokModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeTikTokModal();
  });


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

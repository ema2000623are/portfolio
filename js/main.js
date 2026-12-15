/* =========================================================
   Portfolio — interactions
   Aucune bibliothèque : le fichier fait tout, en ~200 lignes.
   Si JavaScript est désactivé, le site reste lisible (FR par défaut).
   ========================================================= */
(function () {
  'use strict';

  var html = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =======================================================
     1. BILINGUE FR / EN
     Chaque texte traduisible porte data-fr="…" data-en="…".
     On remplace simplement le contenu par la valeur de la langue.
     ======================================================= */
  var STORAGE_KEY = 'portfolio.lang';

  var PHRASES = {
    fr: [
      'Étudiant en L3 Génie informatique',
      'Passionné de cybersécurité',
      'Développeur web sur mesure',
      'Future ingénieur en sécurité logicielle'
    ],
    en: [
      'Computer Engineering student (year 3)',
      'Cybersecurity enthusiast',
      'Custom web developer',
      'Future software security engineer'
    ]
  };

  var TITLES = {
    fr: 'Emanuel Tienka Dembélé — Cybersécurité & développement web',
    en: 'Emanuel Tienka Dembélé — Cybersecurity & web development'
  };

  var langBtn = document.getElementById('lang-btn');

  function currentLang() {
    return html.getAttribute('lang') === 'en' ? 'en' : 'fr';
  }

  function translate(lang) {
    // Textes : title, meta, éléments courants
    document.querySelectorAll('[data-fr]').forEach(function (el) {
      var value = el.dataset[lang];
      if (!value) return;

      if (el.tagName === 'META') {
        el.setAttribute('content', value);
      } else if (el.tagName === 'TITLE') {
        el.textContent = value;
      } else {
        // textContent et non innerHTML : les traductions sont du texte pur,
        // et un futur contenu dynamique ne pourra pas injecter de balises.
        el.textContent = value;
      }
    });

    // Attributs placeholder
    document.querySelectorAll('[data-fr-placeholder]').forEach(function (el) {
      var value = el.dataset[lang + 'Placeholder'];
      if (value) el.setAttribute('placeholder', value);
    });

    // Attributs aria-label
    document.querySelectorAll('[data-fr-label]').forEach(function (el) {
      var value = el.dataset[lang + 'Label'];
      if (value) el.setAttribute('aria-label', value);
    });

    document.title = TITLES[lang];

    if (langBtn) {
      var code = lang === 'fr' ? 'EN' : 'FR';
      langBtn.querySelector('.lang-current').textContent = code;
      // Le libellé visible (« EN ») doit être contenu dans le nom accessible,
      // sinon les lecteurs d'écran et les audits d'accessibilité le signalent.
      langBtn.setAttribute(
        'aria-label',
        code + (lang === 'fr' ? ' — passer en anglais' : ' — switch to French')
      );
    }
  }

  function setLang(lang, remember) {
    html.setAttribute('lang', lang);
    translate(lang);
    restartTyping();

    if (remember) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* mode privé */ }
    }
  }

  // Langue initiale : choix mémorisé, sinon français
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  setLang(saved === 'en' ? 'en' : 'fr', false);

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLang(currentLang() === 'fr' ? 'en' : 'fr', true);
    });
  }

  /* =======================================================
     2. EFFET MACHINE À ÉCRIRE (ligne de rôle du hero)
     ======================================================= */
  var typedEl = document.getElementById('typed');
  var typeTimer = null;
  var phraseIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function stopTyping() {
    if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = null;
    }
  }

  function type() {
    var phrases = PHRASES[currentLang()] || PHRASES.fr;
    var phrase = phrases[phraseIndex % phrases.length];

    if (deleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    if (typedEl) typedEl.textContent = phrase.slice(0, charIndex);

    var delay = deleting ? 38 : 62;

    if (!deleting && charIndex === phrase.length) {
      delay = 1900;          // pause en fin de phrase
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex++;
      delay = 320;
    }

    typeTimer = setTimeout(type, delay);
  }

  function restartTyping() {
    if (!typedEl) return;

    stopTyping();
    phraseIndex = 0;
    charIndex = 0;
    deleting = false;

    if (reduceMotion) {
      typedEl.textContent = (PHRASES[currentLang()] || PHRASES.fr)[0];
      return;
    }

    typedEl.textContent = '';
    typeTimer = setTimeout(type, 480);
  }

  restartTyping();

  /* =======================================================
     3. MENU MOBILE
     ======================================================= */
  var menuBtn = document.getElementById('menu-btn');
  var navLinks = document.getElementById('nav-links');

  function closeMenu() {
    if (!navLinks || !menuBtn) return;
    navLinks.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    // Si on repasse en grand écran, on remet le menu à plat
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* =======================================================
     4. EN-TÊTE : fond au défilement + barre de progression
     ======================================================= */
  var nav = document.getElementById('nav');
  var scrollBar = document.getElementById('scroll-bar');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(function () {
      var y = window.scrollY || document.documentElement.scrollTop;

      if (nav) nav.classList.toggle('is-scrolled', y > 12);

      if (scrollBar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var pct = max > 0 ? (y / max) * 100 : 0;
        scrollBar.style.width = pct.toFixed(2) + '%';
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* =======================================================
     5. LIEN ACTIF DANS LA NAVIGATION
     ======================================================= */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));

  function markActive(id) {
    navAnchors.forEach(function (a) {
      var match = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', match);
      if (match) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) markActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* =======================================================
     6. APPARITION AU DÉFILEMENT
     ======================================================= */
  var revealEls = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* =======================================================
     7. HALO QUI SUIT LE CURSEUR DANS LES CARTES
     ======================================================= */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer && !reduceMotion) {
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest('.spot');
      if (!card) return;

      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }, { passive: true });
  }

  /* =======================================================
     8. DÉTAILS ANNEXES
     ======================================================= */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

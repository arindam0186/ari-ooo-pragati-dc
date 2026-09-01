(function () {
  'use strict';

  /* ============================================================
     Name order — mirrors the Save the Date site's ?order=arindam
     flip, so the "back" links return you to whichever variant of
     that page sent you here (default, or ?order=arindam/arindam.html).
     ============================================================ */
  var flipOrder = false;
  try {
    var orderParam = new URLSearchParams(window.location.search).get('order');
    flipOrder = !!orderParam && orderParam.toLowerCase() === 'arindam';
  } catch (e) {}

  var SAVE_THE_DATE_URL = 'https://arindam0186.github.io/ari-ooo-pragati/index.html';
  var backHref = flipOrder ? (SAVE_THE_DATE_URL + '?order=arindam') : SAVE_THE_DATE_URL;

  var backNavLink = document.getElementById('back-nav-link');
  var backClosingLink = document.getElementById('back-closing-link');
  if (backNavLink) backNavLink.setAttribute('href', backHref);
  if (backClosingLink) backClosingLink.setAttribute('href', backHref);

  if (flipOrder) {
    document.title = 'Arindam & Pragati — Style Guide';

    var ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) ogTitleTag.setAttribute('content', 'Arindam & Pragati — Style Guide');

    var metaDescTag = document.querySelector('meta[name="description"]');
    if (metaDescTag) metaDescTag.setAttribute('content', 'Colour, attire and décor for Arindam & Pragati\'s wedding celebrations, 11–12 December 2026.');
  }

  /* ============================================================
     Scroll reveal (same pattern as the main page)
     ============================================================ */
  var revealTargets = document.querySelectorAll('.will-reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ============================================================
     Ambient petals — same continuous field as the main page,
     for visual continuity between the two pages.
     ============================================================ */
  var ambientField = document.getElementById('ambient-petals');
  function spawnAmbientPetals(count) {
    if (!ambientField) return;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.left = (Math.random() * 100) + '%';
      p.style.animationDuration = (11 + Math.random() * 10) + 's';
      p.style.animationDelay = (Math.random() * 14) + 's';
      p.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
      p.style.transform = 'scale(' + (0.6 + Math.random() * 0.7) + ')';
      p.style.background = Math.random() > 0.5 ? '#E08A2C' : '#C7A94F';
      ambientField.appendChild(p);
    }
  }
  spawnAmbientPetals(14);

  /* ============================================================
     Tap-for-hearts — same effect as the monograms on the
     Save the Date page, for visual continuity.
     ============================================================ */
  var HEART_SVG = '<svg viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M16 28.3C9.3 23 1 16.7 1 9.5 1 4.8 4.7 1.1 9.3 1.1c2.7 0 5.2 1.3 6.7 3.5 1.5-2.2 4-3.5 6.7-3.5 4.6 0 8.3 3.7 8.3 8.4 0 7.2-8.3 13.5-15 18.8z" fill="currentColor"/>' +
    '</svg>';

  function spawnHearts(x, y, count) {
    if (!ambientField) return;
    for (var i = 0; i < count; i++) {
      var h = document.createElement('span');
      h.className = 'heart';
      h.innerHTML = HEART_SVG;
      h.style.left = x + 'px';
      h.style.top = y + 'px';
      h.style.color = Math.random() > 0.5 ? '#7A2E2E' : '#E08A2C';
      h.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      h.style.animationDuration = (1 + Math.random() * .6) + 's';
      ambientField.appendChild(h);
      (function (el) {
        setTimeout(function () { el.remove(); }, 1800);
      })(h);
    }
  }

  function bindTapHearts(el) {
    if (!el) return;
    function trigger() {
      el.classList.add('zapped');
      setTimeout(function () { el.classList.remove('zapped'); }, 500);
      var rect = el.getBoundingClientRect();
      spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
    }
    el.addEventListener('click', trigger);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); }
    });
  }

  bindTapHearts(document.getElementById('hero-monogram'));
  bindTapHearts(document.getElementById('closing-monogram'));

  /* ============================================================
     Wax seal — tap to break the seal and reveal the chapter's
     palette, attire and décor notes.
     ============================================================ */
  var seals = document.querySelectorAll('[data-seal]');
  seals.forEach(function (btn) {
    var chapter = btn.closest('.chapter');
    var disc = btn.querySelector('.seal-disc');
    var label = btn.querySelector('.seal-label');
    if (!chapter) return;

    function toggle() {
      var isOpen = chapter.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (label) {
        label.textContent = isOpen ? 'Seal broken — see you there' : 'Break the seal';
      }
      if (disc) {
        disc.classList.remove('stamped');
        // force reflow so the animation can re-trigger
        void disc.offsetWidth;
        disc.classList.add('stamped');
      }
    }

    btn.addEventListener('click', toggle);
  });

})();

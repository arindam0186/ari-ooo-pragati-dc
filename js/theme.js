(function () {
  'use strict';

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

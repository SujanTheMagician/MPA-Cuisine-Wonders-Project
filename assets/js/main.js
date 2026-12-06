/* Navigation, scroll state and small page-wide behaviour. */
'use strict';

(function () {
  const toggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function setNav(open) {
    navList.dataset.open = String(open);
    navList.style.display = open ? 'flex' : '';
    toggle.setAttribute('aria-expanded', String(open));
  }

  // Start closed on small screens, open on large ones.
  function syncNav() {
    const isSmall = window.matchMedia('(max-width: 900px)').matches;
    if (isSmall) {
      setNav(false);
    } else {
      navList.dataset.open = 'true';
      navList.style.display = '';
      toggle.setAttribute('aria-expanded', 'false');
    }
  }

  syncNav();
  window.addEventListener('resize', syncNav);

  toggle.addEventListener('click', function () {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setNav(!isOpen);
  });

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.matchMedia('(max-width: 900px)').matches) setNav(false);
    });
  });

  // Highlight the section currently in view.
  const sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('is-current', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }
})();

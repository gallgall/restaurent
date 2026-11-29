/* Design Lab – theme switching, dark mode, motion and interactions. */

(function () {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  root.classList.add('js');

  /* ------------------------------------------------------------------
     Theme + mode
     ------------------------------------------------------------------ */

  const THEMES = ['night', 'pop', 'fresh'];
  const DEFAULT_MODE = { night: 'dark', pop: 'light', fresh: 'light' };
  const THEME_COLORS = {
    night: { dark: '#0a0f0c', light: '#f1ede1' },
    pop: { dark: '#1b0f0a', light: '#ffefc9' },
    fresh: { dark: '#0b1a13', light: '#f2fbf5' }
  };

  const themeButtons = Array.from(document.querySelectorAll('[data-theme-btn]'));
  const modeButton = document.querySelector('[data-mode-toggle]');
  const modeLabel = document.querySelector('[data-mode-label]');
  const liveRegion = document.createElement('p');
  liveRegion.className = 'sr-only';
  liveRegion.setAttribute('aria-live', 'polite');
  document.body.appendChild(liveRegion);

  let savedTheme = null;
  let savedMode = null;
  let savedOverride = false;

  try {
    savedTheme = localStorage.getItem('vf-lab-theme');
    savedMode = localStorage.getItem('vf-lab-mode');
    savedOverride = localStorage.getItem('vf-lab-override') === '1';
  } catch (error) {
    /* localStorage can be unavailable; the lab still works. */
  }

  const params = new URLSearchParams(window.location.search);
  const queryTheme = params.get('theme');
  const queryMode = params.get('mode');

  let theme = THEMES.includes(queryTheme)
    ? queryTheme
    : THEMES.includes(savedTheme)
      ? savedTheme
      : 'night';

  let modeOverride =
    queryMode === 'light' || queryMode === 'dark'
      ? true
      : savedOverride;

  let mode =
    queryMode === 'light' || queryMode === 'dark'
      ? queryMode
      : modeOverride && (savedMode === 'light' || savedMode === 'dark')
        ? savedMode
        : DEFAULT_MODE[theme];

  function applyTheme(nextTheme, nextMode, persist) {
    if (!THEMES.includes(nextTheme)) nextTheme = 'night';
    nextMode = nextMode === 'light' ? 'light' : 'dark';

    root.dataset.theme = nextTheme;
    root.dataset.mode = nextMode;

    themeButtons.forEach(function (button) {
      const isActive = button.dataset.themeBtn === nextTheme;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    if (modeButton) {
      modeButton.setAttribute(
        'aria-pressed',
        String(nextMode === 'dark')
      );
      modeButton.setAttribute(
        'aria-label',
        nextMode === 'dark' ? 'Light Mode aktivieren' : 'Dark Mode aktivieren'
      );
    }

    if (modeLabel) {
      modeLabel.textContent = nextMode === 'dark' ? 'Dark' : 'Light';
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', THEME_COLORS[nextTheme][nextMode]);
    }

    if (persist) {
      try {
        localStorage.setItem('vf-lab-theme', nextTheme);
        localStorage.setItem('vf-lab-mode', nextMode);
      } catch (error) {
        /* ignore */
      }
    }

    const names = {
      night: 'Night Market',
      pop: 'Saigon Pop',
      fresh: 'Fresh Bowl'
    };
    liveRegion.textContent =
      names[nextTheme] +
      ', ' +
      (nextMode === 'dark' ? 'Dark Mode' : 'Light Mode');
  }

  applyTheme(theme, mode, false);

  themeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const nextTheme = button.dataset.themeBtn;
      const nextMode = modeOverride
        ? root.dataset.mode
        : DEFAULT_MODE[nextTheme];
      applyTheme(nextTheme, nextMode, true);
    });
  });

  if (modeButton) {
    modeButton.addEventListener('click', function () {
      modeOverride = true;
      try {
        localStorage.setItem('vf-lab-override', '1');
      } catch (error) {
        /* ignore */
      }
      applyTheme(
        root.dataset.theme,
        root.dataset.mode === 'dark' ? 'light' : 'dark',
        true
      );
    });
  }

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */

  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const menuClose = document.querySelector('[data-menu-close]');

  if (mobileMenu) {
    mobileMenu.inert = true;
  }

  function setMenu(open, focusAfter) {
    if (!navToggle || !mobileMenu) return;

    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute(
      'aria-label',
      open ? 'Menü schließen' : 'Menü öffnen'
    );
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.inert = !open;
    document.body.classList.toggle('nav-open', open);

    if (open && menuClose) {
      menuClose.focus({ preventScroll: true });
    } else if (focusAfter) {
      navToggle.focus({ preventScroll: true });
    }
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('is-open'), false);
    });

    if (menuClose) {
      menuClose.addEventListener('click', function () {
        setMenu(false, true);
      });
    }

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false, false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false, true);
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 961px)');
    desktopQuery.addEventListener('change', function (event) {
      if (event.matches && mobileMenu.classList.contains('is-open')) {
        setMenu(false, false);
      }
    });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */

  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(function (element) {
        element.classList.add('is-visible');
      });
    } else {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
      );

      revealElements.forEach(function (element) {
        observer.observe(element);
      });
    }
  }

  /* ------------------------------------------------------------------
     Cursor glow for Night Market
     ------------------------------------------------------------------ */

  const hero = document.querySelector('.hero');

  if (
    hero &&
    !reduceMotion &&
    window.matchMedia('(pointer: fine)').matches
  ) {
    hero.addEventListener('pointermove', function (event) {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', x.toFixed(1) + '%');
      hero.style.setProperty('--my', y.toFixed(1) + '%');
    });
  }

  /* ------------------------------------------------------------------
     Opening status (placeholder hours, Leipzig time)
     ------------------------------------------------------------------ */

  const OPEN_MINUTES = 12 * 60;
  const CLOSE_MINUTES = 22 * 60;

  function berlinMinutes() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());

      let hour = 0;
      let minute = 0;

      parts.forEach(function (part) {
        if (part.type === 'hour') hour = parseInt(part.value, 10);
        if (part.type === 'minute') minute = parseInt(part.value, 10);
      });

      return hour * 60 + minute;
    } catch (error) {
      const now = new Date();
      return now.getHours() * 60 + now.getMinutes();
    }
  }

  function statusInfo() {
    const minutes = berlinMinutes();

    if (minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES) {
      return { open: true, text: 'Jetzt geöffnet · bis 22:00' };
    }

    if (minutes < OPEN_MINUTES) {
      return { open: false, text: 'Geschlossen · öffnet um 12:00' };
    }

    return { open: false, text: 'Geschlossen · öffnet morgen um 12:00' };
  }

  function paintStatus() {
    const info = statusInfo();

    document.querySelectorAll('[data-status]').forEach(function (badge) {
      badge.classList.toggle('is-closed', !info.open);
      badge.classList.toggle('is-open', info.open);
      badge.setAttribute('title', info.text);

      const text = badge.querySelector('[data-status-text]');
      if (text) text.textContent = info.text;
    });
  }

  paintStatus();
  window.setInterval(paintStatus, 60 * 1000);
})();

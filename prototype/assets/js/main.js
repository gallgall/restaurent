/* Vietnam Food Leipzig – prototype interactions
   Menu rendering, search, opening status, mobile nav, reservation demo, map loader. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* ------------------------------------------------------------------
     Colour mode (dark default, light stored in localStorage)
     ------------------------------------------------------------------ */

  var modeToggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentMode() {
    return document.documentElement.dataset.mode === 'light'
      ? 'light'
      : 'dark';
  }

  function applyMode(mode, persist) {
    mode = mode === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.mode = mode;

    if (modeToggle) {
      modeToggle.setAttribute('aria-pressed', String(mode === 'dark'));
      modeToggle.setAttribute(
        'aria-label',
        mode === 'dark' ? 'Light Mode aktivieren' : 'Dark Mode aktivieren'
      );
    }

    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        mode === 'dark' ? '#0a0f0c' : '#f1ede1'
      );
    }

    if (persist) {
      try {
        localStorage.setItem('vf-mode', mode);
      } catch (error) {
        /* ignore */
      }
    }
  }

  var modeParams = new URLSearchParams(window.location.search);
  var savedMode = null;

  try {
    savedMode = localStorage.getItem('vf-mode');
  } catch (error) {
    /* ignore */
  }

  applyMode(modeParams.get('mode') || savedMode || 'dark', false);

  if (modeToggle) {
    modeToggle.addEventListener('click', function () {
      applyMode(currentMode() === 'dark' ? 'light' : 'dark', true);
    });
  }


  /* ------------------------------------------------------------------
     Prototype bar
     ------------------------------------------------------------------ */

  var protoBar = document.querySelector('[data-proto-bar]');
  if (protoBar) {
    var protoClose = protoBar.querySelector('[data-proto-close]');
    if (protoClose) {
      protoClose.addEventListener('click', function () {
        protoBar.remove();
      });
    }
  }

  /* ------------------------------------------------------------------
     Header shadow on scroll
     ------------------------------------------------------------------ */

  var header = document.querySelector('[data-site-header]');

  function paintHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 4);
  }

  window.addEventListener('scroll', paintHeader, { passive: true });
  paintHeader();


  /* ------------------------------------------------------------------
     Cursor glow on the hero
     ------------------------------------------------------------------ */

  var hero = document.querySelector('.hero');

  if (
    hero &&
    !prefersReducedMotion &&
    window.matchMedia('(pointer: fine)').matches
  ) {
    hero.addEventListener('pointermove', function (event) {
      var rect = hero.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 100;
      var y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', x.toFixed(1) + '%');
      hero.style.setProperty('--my', y.toFixed(1) + '%');
    });
  }

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */

  var navToggle = document.querySelector('[data-nav-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');

  function setNav(open) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    mobileNav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setNav(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Opening status (placeholder hours: daily 12:00–22:00, Europe/Berlin)
     ------------------------------------------------------------------ */

  var OPEN_MINUTES = 12 * 60;
  var CLOSE_MINUTES = 22 * 60;

  function berlinMinutes() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());

      var hour = 0;
      var minute = 0;

      parts.forEach(function (part) {
        if (part.type === 'hour') hour = parseInt(part.value, 10);
        if (part.type === 'minute') minute = parseInt(part.value, 10);
      });

      return hour * 60 + minute;
    } catch (error) {
      var now = new Date();
      return now.getHours() * 60 + now.getMinutes();
    }
  }

  function statusInfo() {
    var minutes = berlinMinutes();

    if (minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES) {
      return { open: true, text: 'Jetzt geöffnet · bis 22:00' };
    }

    if (minutes < OPEN_MINUTES) {
      return { open: false, text: 'Geschlossen · öffnet um 12:00' };
    }

    return { open: false, text: 'Geschlossen · öffnet morgen um 12:00' };
  }

  function paintStatus() {
    var info = statusInfo();

    document.querySelectorAll('[data-status]').forEach(function (badge) {
      badge.classList.toggle('is-open', info.open);
      badge.classList.toggle('is-closed', !info.open);
      badge.setAttribute('title', info.text);

      var text = badge.querySelector('[data-status-text]');
      if (text) text.textContent = info.text;
    });
  }

  paintStatus();
  window.setInterval(paintStatus, 60 * 1000);

  /* ------------------------------------------------------------------
     Current year
     ------------------------------------------------------------------ */

  document.querySelectorAll('[data-year]').forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */

  var revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(function (element) {
        element.classList.add('is-visible');
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      revealElements.forEach(function (element) {
        observer.observe(element);
      });
    }
  }

  /* ------------------------------------------------------------------
     Shared helpers
     ------------------------------------------------------------------ */

  var euroFormatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
  });

  function formatPrice(cents) {
    return euroFormatter.format(cents / 100);
  }

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd');
  }

  /* ------------------------------------------------------------------
     Menu page
     ------------------------------------------------------------------ */

  var menuRoot = document.getElementById('menu-root');

  if (menuRoot && window.MENU_DATA) {
    initMenu();
  }

  function initMenu() {
    var categoryNav = document.getElementById('category-nav');
    var searchInput = document.getElementById('menu-search');
    var emptyState = document.getElementById('menu-empty');
    var sections = [];
    var links = [];
    var lastActiveId = null;

    window.MENU_DATA.categories.forEach(function (category) {
      var section = document.createElement('section');
      section.className = 'menu-section';
      section.id = 'cat-' + category.id;

      var head = document.createElement('div');
      head.className = 'menu-section-head';

      var heading = document.createElement('h2');
      heading.appendChild(document.createTextNode(category.name));

      var vietnamese = document.createElement('span');
      vietnamese.className = 'vi';
      vietnamese.textContent = category.vi;
      heading.appendChild(vietnamese);
      head.appendChild(heading);

      if (category.intro) {
        var intro = document.createElement('p');
        intro.className = 'menu-cat-intro';
        intro.textContent = category.intro;
        head.appendChild(intro);
      }

      section.appendChild(head);

      var list = document.createElement('div');
      list.className = 'menu-list';

      category.items.forEach(function (item) {
        list.appendChild(buildMenuItem(item));
      });

      section.appendChild(list);
      menuRoot.appendChild(section);

      var link = document.createElement('a');
      link.href = '#cat-' + category.id;
      link.textContent = category.name;
      link.dataset.category = category.id;
      link.addEventListener('click', function () {
        links.forEach(function (other) {
          other.classList.remove('is-active');
        });
        link.classList.add('is-active');
      });
      categoryNav.appendChild(link);

      sections.push(section);
      links.push(link);
    });

    function buildMenuItem(item) {
      var article = document.createElement('article');
      article.className = 'menu-item';
      article.dataset.search = normalize(
        [item.num, item.name, item.desc].join(' ')
      );

      var number = document.createElement('span');
      number.className = 'menu-num';
      number.textContent = item.num;
      number.setAttribute('aria-hidden', 'true');

      var body = document.createElement('div');
      body.className = 'menu-body';

      var name = document.createElement('h3');
      name.textContent = item.name;
      body.appendChild(name);

      if (item.desc) {
        var description = document.createElement('p');
        description.className = 'menu-desc';
        description.textContent = item.desc;
        body.appendChild(description);
      }

      var price = document.createElement('div');
      price.className = 'menu-price';
      price.textContent = formatPrice(item.variants[0].priceCents);

      if (item.variants.length > 1) {
        var variantWrap = document.createElement('div');
        variantWrap.className = 'variant-select';

        var label = document.createElement('label');
        label.setAttribute('for', 'variant-' + item.id);
        label.textContent = 'Variante';

        var select = document.createElement('select');
        select.id = 'variant-' + item.id;

        item.variants.forEach(function (variant, index) {
          var option = document.createElement('option');
          option.value = String(variant.priceCents);
          option.textContent =
            (variant.key ? variant.key + ' · ' : '') +
            variant.label +
            ' – ' +
            formatPrice(variant.priceCents);
          option.selected = index === 0;
          select.appendChild(option);
        });

        select.addEventListener('change', function () {
          price.textContent = formatPrice(parseInt(select.value, 10));
        });

        variantWrap.appendChild(label);
        variantWrap.appendChild(select);
        body.appendChild(variantWrap);
      }

      article.appendChild(number);
      article.appendChild(body);
      article.appendChild(price);

      return article;
    }

    function updateActiveCategory() {
      var offset = (header ? header.offsetHeight : 0) + 150;
      var current = null;

      sections.forEach(function (section) {
        if (section.hidden) return;
        if (section.getBoundingClientRect().top <= offset) {
          current = section;
        }
      });

      if (!current) {
        for (var index = 0; index < sections.length; index += 1) {
          if (!sections[index].hidden) {
            current = sections[index];
            break;
          }
        }
      }

      var atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atPageBottom) {
        for (var last = sections.length - 1; last >= 0; last -= 1) {
          if (!sections[last].hidden) {
            current = sections[last];
            break;
          }
        }
      }

      var activeLink = null;

      links.forEach(function (link) {
        var isActive =
          Boolean(current) &&
          link.getAttribute('href') === '#' + current.id;
        link.classList.toggle('is-active', isActive);
        if (isActive) activeLink = link;
      });

      if (activeLink && categoryNav && current.id !== lastActiveId) {
        lastActiveId = current.id;

        var linkLeft = activeLink.offsetLeft;
        var linkRight = linkLeft + activeLink.offsetWidth;

        if (
          linkLeft < categoryNav.scrollLeft ||
          linkRight > categoryNav.scrollLeft + categoryNav.clientWidth
        ) {
          categoryNav.scrollTo({
            left: Math.max(
              0,
              linkLeft -
                categoryNav.clientWidth / 2 +
                activeLink.offsetWidth / 2
            ),
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
          });
        }
      }
    }

    function applySearch() {
      var query = normalize(searchInput ? searchInput.value.trim() : '');
      var visibleCount = 0;

      sections.forEach(function (section) {
        var items = section.querySelectorAll('.menu-item');
        var hasVisibleItem = false;

        items.forEach(function (item) {
          var matches = !query || item.dataset.search.indexOf(query) !== -1;
          item.hidden = !matches;
          if (matches) {
            hasVisibleItem = true;
            visibleCount += 1;
          }
        });

        section.hidden = !hasVisibleItem;
      });

      links.forEach(function (link) {
        var section = document.getElementById('cat-' + link.dataset.category);
        link.hidden = Boolean(section && section.hidden);
      });

      if (emptyState) emptyState.hidden = visibleCount !== 0;

      updateActiveCategory();
    }

    if (searchInput) {
      searchInput.addEventListener('input', applySearch);
      searchInput.addEventListener('search', applySearch);
    }

    var scrollTicking = false;

    window.addEventListener(
      'scroll',
      function () {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(function () {
          updateActiveCategory();
          scrollTicking = false;
        });
      },
      { passive: true }
    );

    updateActiveCategory();

    /* The menu is rendered client-side, so anchor targets from other pages
       only exist after this point. */
    if (window.location.hash) {
      var hashTarget = document.getElementById(
        window.location.hash.slice(1)
      );
      if (hashTarget) {
        window.setTimeout(function () {
          hashTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
        }, 0);
      }
    }
  }

  /* ------------------------------------------------------------------
     Reservation form (demo only – no backend)
     ------------------------------------------------------------------ */

  var reservationForm = document.getElementById('reservation-form');

  if (reservationForm) {
    initReservation(reservationForm);
  }

  function initReservation(form) {
    var dateInput = document.getElementById('res-date');
    var timeSelect = document.getElementById('res-time');
    var personsSelect = document.getElementById('res-persons');
    var privacy = document.getElementById('res-privacy');
    var nameInput = document.getElementById('res-name');
    var errorBox = document.getElementById('res-error');
    var successBox = document.getElementById('res-success');
    var summary = successBox
      ? successBox.querySelector('[data-summary]')
      : null;
    var resetButton = successBox
      ? successBox.querySelector('[data-reset]')
      : null;

    function pad(number) {
      return String(number).padStart(2, '0');
    }

    function toInputDate(date) {
      return (
        date.getFullYear() +
        '-' +
        pad(date.getMonth() + 1) +
        '-' +
        pad(date.getDate())
      );
    }

    if (dateInput) {
      var today = new Date();
      var latest = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

      dateInput.min = toInputDate(today);
      dateInput.max = toInputDate(latest);
    }

    if (timeSelect) {
      for (var hour = 12; hour <= 21; hour += 1) {
        for (var minute = 0; minute < 60; minute += 30) {
          var value = pad(hour) + ':' + pad(minute);
          var option = document.createElement('option');
          option.value = value;
          option.textContent = value + ' Uhr';
          timeSelect.appendChild(option);
        }
      }
    }

    function showError(message) {
      if (!errorBox) return;
      errorBox.textContent = message;
      errorBox.hidden = false;
    }

    function clearError() {
      if (!errorBox) return;
      errorBox.hidden = true;
      errorBox.textContent = '';
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearError();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var appointment = new Date(
        dateInput.value + 'T' + timeSelect.value + ':00'
      );
      var earliest = Date.now() + 2 * 60 * 60 * 1000;

      if (appointment.getTime() < earliest) {
        showError(
          'Bitte wählen Sie einen Termin mindestens 2 Stunden in der Zukunft.'
        );
        timeSelect.focus();
        return;
      }

      var personLabel =
        personsSelect.value === '1'
          ? '1 Person'
          : personsSelect.value + ' Personen';

      var dateLabel = appointment.toLocaleDateString('de-DE', {
        weekday: 'long',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });

      if (summary) {
        summary.textContent =
          nameInput.value.trim() +
          ' · ' +
          personLabel +
          ' · ' +
          dateLabel +
          ' · ' +
          timeSelect.value +
          ' Uhr';
      }

      form.hidden = true;

      if (successBox) {
        successBox.hidden = false;
        successBox.focus({ preventScroll: true });
        successBox.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center'
        });
      }
    });

    if (resetButton) {
      resetButton.addEventListener('click', function () {
        form.reset();
        clearError();
        form.hidden = false;

        if (successBox) successBox.hidden = true;
        if (nameInput) nameInput.focus();
      });
    }

    form.addEventListener('input', clearError);
    if (privacy) privacy.addEventListener('change', clearError);
  }

  /* ------------------------------------------------------------------
     Click-to-load OpenStreetMap
     ------------------------------------------------------------------ */

  document.querySelectorAll('[data-map-load]').forEach(function (button) {
    button.addEventListener('click', function () {
      var card = button.closest('[data-map]');
      if (!card) return;

      var src = card.getAttribute('data-map-src');
      if (!src) return;

      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = 'Karte: Lützner Straße 133, 04179 Leipzig';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';

      card.innerHTML = '';
      card.appendChild(iframe);
    });
  });
})();

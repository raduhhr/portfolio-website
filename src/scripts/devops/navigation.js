    /* Experience toggles */
    (function() {
      var items = [].slice.call(document.querySelectorAll('[data-experience-item]'));

      items.forEach(function(item) {
        var button = item.querySelector('[data-experience-toggle]');
        var panel = item.querySelector('[data-experience-panel]');
        var label = button ? button.querySelector('.sr-only') : null;
        var showLabel = label ? label.textContent : '';
        var hideLabel = button ? button.getAttribute('data-hide-label') || showLabel : showLabel;

        if (!button || !panel) {
          return;
        }

        button.addEventListener('click', function() {
          var isOpen = button.getAttribute('aria-expanded') === 'true';
          var nextState = !isOpen;

          button.setAttribute('aria-expanded', nextState ? 'true' : 'false');
          item.classList.toggle('is-open', nextState);
          panel.hidden = !nextState;

          if (label) {
            label.textContent = nextState ? hideLabel : showLabel;
          }
        });
      });
    })();

    /* Mobile menu (with focus trap) */
    (function() {
      var root = document.documentElement;
      var btn = document.getElementById('menuToggle');
      var nav = document.querySelector('header.site nav');
      if (!btn || !nav) return;

      var focusableSelector = 'a[href], button:not([disabled])';
      var words = root.lang === 'ro'
        ? { open: 'Deschide meniul', close: 'Închide meniul', menu: 'meniu', closeText: 'închide' }
        : { open: 'Open menu', close: 'Close menu', menu: 'menu', closeText: 'close' };
      btn.setAttribute('aria-label', words.open);

      function closeMenu() {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', words.open);
        btn.textContent = words.menu;
        root.classList.remove('nav-open');
        document.removeEventListener('keydown', trapFocus);
      }

      function trapFocus(e) {
        if (window.innerWidth > 768) return;
        if (!nav.classList.contains('open')) return;

        var focusable = [].slice.call(nav.querySelectorAll(focusableSelector));
        // Include the toggle button itself in the trap
        focusable.unshift(btn);
        if (focusable.length === 0) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.key === 'Escape') {
          closeMenu();
          btn.focus();
          return;
        }

        if (e.key !== 'Tab') return;

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }

      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? words.close : words.open);
        btn.textContent = open ? words.closeText : words.menu;
        root.classList.toggle('nav-open', open);

        if (open) {
          // Focus first link when menu opens
          var firstLink = nav.querySelector('a');
          if (firstLink) firstLink.focus();
          document.addEventListener('keydown', trapFocus);
        } else {
          document.removeEventListener('keydown', trapFocus);
        }
      });

      nav.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
          if (window.innerWidth <= 768) {
            closeMenu();
            document.removeEventListener('keydown', trapFocus);
          }
        });
      });

      document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
          var isMenuOpen = nav.classList.contains('open');
          var clickedInsideNav = nav.contains(e.target);
          var clickedToggle = btn.contains(e.target);

          if (isMenuOpen && !clickedInsideNav && !clickedToggle) {
            closeMenu();
            document.removeEventListener('keydown', trapFocus);
          }
        }
      });

      window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && nav.classList.contains('open')) {
          closeMenu();
          document.removeEventListener('keydown', trapFocus);
        }
      });
    })();

    /* Cross-site switcher */
    (function() {
      var switchers = [].slice.call(document.querySelectorAll('[data-site-switcher]'));

      if (!switchers.length) return;

      function closeSwitcher(switcher) {
        var button = switcher.querySelector('[data-site-switcher-toggle]');

        switcher.classList.remove('is-open');
        if (button) {
          button.setAttribute('aria-expanded', 'false');
        }
      }

      function closeAll(except) {
        switchers.forEach(function(switcher) {
          if (switcher !== except) {
            closeSwitcher(switcher);
          }
        });
      }

      switchers.forEach(function(switcher) {
        var button = switcher.querySelector('[data-site-switcher-toggle]');

        if (!button) return;

        button.addEventListener('click', function(event) {
          event.stopPropagation();
          var open = !switcher.classList.contains('is-open');

          closeAll(switcher);
          switcher.classList.toggle('is-open', open);
          button.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      });

      document.addEventListener('click', function(event) {
        var target = event.target;

        if (target && typeof target.closest === 'function' && target.closest('[data-site-switcher]')) {
          return;
        }

        closeAll();
      });

      document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
          closeAll();
        }
      });
    })();

    /* Active section nav */
    (function() {
      var nav = document.querySelector('header.site nav');
      if (!nav) return;

      var links = [].slice.call(nav.querySelectorAll('a[data-nav-section]'));
      if (!links.length) return;

      var sections = links
        .map(function(link) {
          var id = link.getAttribute('data-nav-section');
          var section = id ? document.getElementById(id) : null;
          return section ? { id: id, link: link, section: section } : null;
        })
        .filter(Boolean);

      if (!sections.length) return;

      var activeId = '';
      var ticking = false;

      function setActive(id) {
        if (!id || id === activeId) return;
        activeId = id;

        sections.forEach(function(item) {
          var isActive = item.id === id;
          if (isActive) {
            item.link.setAttribute('data-active', 'true');
            item.link.setAttribute('aria-current', 'location');
          } else {
            item.link.removeAttribute('data-active');
            item.link.removeAttribute('aria-current');
          }
        });
      }

      function getHeaderOffset() {
        var header = document.querySelector('header.site');
        return header ? header.getBoundingClientRect().height + 24 : 96;
      }

      function getScrollMetrics() {
        var doc = document.documentElement;
        var body = document.body;
        var scrollTop = Math.max(
          window.pageYOffset || 0,
          doc ? doc.scrollTop || 0 : 0,
          body ? body.scrollTop || 0 : 0
        );
        var scrollHeight = Math.max(
          doc ? doc.scrollHeight || 0 : 0,
          body ? body.scrollHeight || 0 : 0
        );

        return {
          bottomDistance: scrollHeight - (scrollTop + window.innerHeight)
        };
      }

      function pickCurrentSection() {
        var offset = getHeaderOffset();
        var referenceY = offset + Math.max(80, window.innerHeight * 0.18);
        var current = sections[0];

        sections.forEach(function(item) {
          var rect = item.section.getBoundingClientRect();
          if (rect.top <= referenceY) {
            current = item;
          }
        });

        if (getScrollMetrics().bottomDistance < 80) {
          current = sections[sections.length - 1];
        }

        setActive(current.id);
      }

      function requestPick() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function() {
          ticking = false;
          pickCurrentSection();
        });
      }

      links.forEach(function(link) {
        link.addEventListener('click', function() {
          var id = link.getAttribute('data-nav-section');
          if (id) {
            setActive(id);
            window.setTimeout(requestPick, 350);
          }
        });
      });

      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
          var visible = entries
            .filter(function(entry) { return entry.isIntersecting; })
            .sort(function(a, b) {
              return Math.abs(a.boundingClientRect.top - getHeaderOffset()) -
                Math.abs(b.boundingClientRect.top - getHeaderOffset());
            });

          if (visible[0] && visible[0].target.id) {
            setActive(visible[0].target.id);
          } else {
            requestPick();
          }
        }, {
          rootMargin: '-18% 0px -62% 0px',
          threshold: [0, 0.08, 0.18, 0.32]
        });

        sections.forEach(function(item) {
          observer.observe(item.section);
        });
      }

      window.addEventListener('scroll', requestPick, { passive: true });
      document.addEventListener('scroll', requestPick, { passive: true });
      if (document.body) {
        document.body.addEventListener('scroll', requestPick, { passive: true });
      }
      window.addEventListener('resize', requestPick);
      window.addEventListener('hashchange', requestPick);
      requestPick();
    })();

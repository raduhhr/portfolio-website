var yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

    /* Theme toggle */
    (function() {
      var html = document.documentElement;
      var btn = document.getElementById('themeToggle');
      var storageKey = 'portfolio-theme-mode';
      var ro = html.lang === 'ro';
      var modeNames = ro ? { light: 'zi', dark: 'noapte' } : { light: 'light', dark: 'dark' };

      var mode = html.getAttribute('data-theme-mode') || 'light';

      function resolveTheme() {
        return mode === 'light' ? 'light' : 'dark';
      }

      if (!btn) {
        html.setAttribute('data-theme-mode', mode);
        html.setAttribute('data-theme', resolveTheme());
        return;
      }

      function applyMode(nextMode) {
        mode = nextMode;
        html.setAttribute('data-theme-mode', mode);
        var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        try {
          window.localStorage.setItem(storageKey, mode);
        } catch (e) {}

        if (!reducedMotion) {
          html.classList.add('theme-transitioning');
        }

        html.setAttribute('data-theme', resolveTheme());
        updateUI();

        if (!reducedMotion) {
          setTimeout(function() {
            html.classList.remove('theme-transitioning');
          }, 500);
        }
      }

      function updateUI() {
        var name = (ro ? 'Temă: ' : 'Theme: ') + modeNames[mode];
        btn.setAttribute('aria-label', name);
        btn.title = name;
      }

      function cycleMode() {
        return mode === 'dark' ? 'light' : 'dark';
      }

      btn.addEventListener('click', function() {
        applyMode(cycleMode());
      });

      applyMode(mode);
    })();

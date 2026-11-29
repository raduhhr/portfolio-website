    /* lazy-load Turnstile when #contact scrolls into view */
    (function() {
      var contact = document.getElementById('contact');
      if (!contact || !('IntersectionObserver' in window)) {
        // Fallback: load immediately
        var s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
        s.async = true;
        document.head.appendChild(s);
        return;
      }

      var loaded = false;
      var io = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting && !loaded) {
          loaded = true;
          var s = document.createElement('script');
          s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
          s.async = true;
          document.head.appendChild(s);
          io.disconnect();
        }
      }, {
        rootMargin: '200px 0px' // start loading slightly before it's visible
      });

      io.observe(contact);
    })();

    /* input modality */
    (function() {
      var root = document.documentElement;

      function enableKeyboardMode() {
        root.classList.add('using-keyboard');
      }

      function disableKeyboardMode() {
        root.classList.remove('using-keyboard');
      }

      document.addEventListener('keydown', function(event) {
        if (event.metaKey || event.ctrlKey || event.altKey) {
          return;
        }

        if (
          event.key === 'Tab' ||
          event.key.indexOf('Arrow') === 0
        ) {
          enableKeyboardMode();
        }
      }, true);

      document.addEventListener('mousedown', disableKeyboardMode, true);

      if ('PointerEvent' in window) {
        document.addEventListener('pointerdown', function(event) {
          if (event.pointerType === 'mouse' || event.pointerType === 'touch' || event.pointerType === 'pen') {
            disableKeyboardMode();
          }
        }, true);
      }
    })();

    /* Touch: clear sticky hover/focus after taps */
    (function() {
      var root = document.documentElement;
      var isTouchCapable = ('ontouchstart' in window) || window.matchMedia('(pointer: coarse)').matches;

      if (!isTouchCapable) {
        return;
      }

      if (window.matchMedia('(pointer: coarse)').matches) {
        root.classList.add('touch-ui');
      }

      function clearSelection() {
        var selection = window.getSelection ? window.getSelection() : null;
        if (selection && typeof selection.removeAllRanges === 'function') {
          selection.removeAllRanges();
        }
      }

      function getInteractiveTarget(node) {
        return node && node.closest
          ? node.closest('a, button, summary, [role="button"]')
          : null;
      }

      function releaseFocus(control) {
        window.setTimeout(function() {
          if (control && typeof control.blur === 'function' && document.activeElement === control) {
            control.blur();
          } else if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
          }

          clearSelection();
        }, 0);
      }

      document.addEventListener('touchstart', function() {
        root.classList.add('touch-ui');
        root.classList.remove('using-keyboard');
      }, { passive: true });

      if ('PointerEvent' in window) {
        document.addEventListener('pointerdown', function(event) {
          if (event.pointerType === 'touch') {
            root.classList.add('touch-ui');
            root.classList.remove('using-keyboard');
          } else if (event.pointerType === 'mouse') {
            root.classList.remove('touch-ui');
            root.classList.remove('using-keyboard');
          }
        }, { passive: true });

        document.addEventListener('pointerup', function(event) {
          if (event.pointerType !== 'touch') {
            return;
          }

          releaseFocus(getInteractiveTarget(event.target));
        }, { passive: true });
      }

      document.addEventListener('touchend', function(event) {
        releaseFocus(getInteractiveTarget(event.target));
      }, { passive: true });

      document.addEventListener('click', function(event) {
        if (!root.classList.contains('touch-ui')) {
          return;
        }

        releaseFocus(getInteractiveTarget(event.target));
      });
    })();

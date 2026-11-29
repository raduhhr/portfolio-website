    /* Lazy-load Turnstile when #contact scrolls into view */
    /* project detail drawers */
    (function() {
      var root = document.documentElement;
      var openButtons = [].slice.call(document.querySelectorAll('[data-project-open]'));
      var dialogs = [].slice.call(document.querySelectorAll('[data-project-detail]'));
      var activeTrigger = null;

      if (!openButtons.length || !dialogs.length) {
        return;
      }

      function clearSelection() {
        var selection = window.getSelection ? window.getSelection() : null;
        if (selection && typeof selection.removeAllRanges === 'function') {
          selection.removeAllRanges();
        }
      }

      function requestClose(dialog) {
        if (dialog && dialog.open) {
          dialog.close();
        }
      }

      openButtons.forEach(function(button) {
        button.addEventListener('click', function() {
          var projectId = button.getAttribute('data-project-open');
          var dialog = document.getElementById('project-detail-' + projectId);

          if (!dialog || typeof dialog.showModal !== 'function') {
            return;
          }

          if (dialog.open) {
            return;
          }

          activeTrigger = button;
          clearSelection();
          dialog.showModal();
          root.classList.add('project-detail-open');
        });
      });

      dialogs.forEach(function(dialog) {
        var panel = dialog.querySelector('.project-detail__panel');
        var closeButton = dialog.querySelector('[data-project-detail-close]');

        if (closeButton) {
          closeButton.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            requestClose(dialog);
          });
        }

        dialog.addEventListener('click', function(event) {
          if (panel && !panel.contains(event.target)) {
            requestClose(dialog);
          }
        });

        dialog.addEventListener('cancel', function(event) {
          event.preventDefault();
          requestClose(dialog);
        });

        dialog.addEventListener('close', function() {
          root.classList.remove('project-detail-open');
          clearSelection();

          if (activeTrigger && activeTrigger.focus) {
            activeTrigger.focus();
          }

          activeTrigger = null;
        });
      });
    })();

    /* project image lightbox */
    (function() {
      var dialog = document.querySelector('[data-project-lightbox]');
      var image = dialog ? dialog.querySelector('[data-project-lightbox-image]') : null;
      var toolbar = dialog ? dialog.querySelector('.project-lightbox__toolbar') : null;
      var openLink = dialog ? dialog.querySelector('[data-project-lightbox-open]') : null;
      var zoomToggle = dialog ? dialog.querySelector('[data-project-lightbox-zoom-toggle]') : null;
      var zoomLabel = dialog ? dialog.querySelector('[data-project-lightbox-zoom-label]') : null;
      var isRo = document.documentElement.lang === 'ro';
      var closeButton = dialog ? dialog.querySelector('[data-project-lightbox-close]') : null;
      var previousButton = dialog ? dialog.querySelector('[data-project-lightbox-prev]') : null;
      var nextButton = dialog ? dialog.querySelector('[data-project-lightbox-next]') : null;
      var count = dialog ? dialog.querySelector('[data-project-lightbox-count]') : null;
      var caption = dialog ? dialog.querySelector('[data-project-lightbox-caption]') : null;
      var stage = dialog ? dialog.querySelector('.project-lightbox__stage') : null;
      var triggers = [].slice.call(document.querySelectorAll('[data-project-lightbox-trigger]'));
      var root = document.documentElement;
      var activeGroup = [];
      var currentIndex = -1;
      var lastTrigger = null;
      var isZoomed = false;

      if (!dialog || !image || typeof dialog.showModal !== 'function' || !triggers.length) {
        return;
      }

      function resolveTriggerSrc(trigger) {
        var lightSrc = trigger ? trigger.getAttribute('data-project-lightbox-light-src') : null;
        var darkSrc = trigger ? trigger.getAttribute('data-project-lightbox-dark-src') : null;
        var fallbackSrc = trigger
          ? (trigger.getAttribute('data-project-lightbox-fallback-src') || trigger.getAttribute('href'))
          : null;
        var isDark = root.getAttribute('data-theme') === 'dark';

        if (isDark) {
          return darkSrc || lightSrc || fallbackSrc;
        }

        return lightSrc || darkSrc || fallbackSrc;
      }

      function syncTriggerPreview(trigger) {
        var preview = trigger ? trigger.querySelector('img') : null;
        var src = resolveTriggerSrc(trigger);

        if (!trigger || !src) {
          return;
        }

        if (trigger.getAttribute('href') !== src) {
          trigger.setAttribute('href', src);
        }

        if (preview && preview.getAttribute('src') !== src) {
          preview.setAttribute('src', src);
        }
      }

      function syncThemeAwarePreviews() {
        triggers.forEach(function(trigger) {
          if (
            trigger.hasAttribute('data-project-lightbox-light-src') ||
            trigger.hasAttribute('data-project-lightbox-dark-src')
          ) {
            syncTriggerPreview(trigger);
          }
        });
      }

      function syncOpenTarget(src) {
        if (!openLink) {
          return;
        }

        if (src) {
          openLink.setAttribute('href', src);
        } else {
          openLink.removeAttribute('href');
        }
      }

      function setZoomed(nextState) {
        isZoomed = !!nextState;
        dialog.classList.toggle('project-lightbox--zoomed', isZoomed);

        if (zoomToggle) {
          zoomToggle.setAttribute('aria-pressed', isZoomed ? 'true' : 'false');
          zoomToggle.setAttribute('aria-label', isRo
            ? (isZoomed ? 'Potrivește imaginea pe ecran' : 'Vezi imaginea la dimensiunea reală')
            : (isZoomed ? 'Fit image to screen' : 'View image at full size'));
        }

        if (zoomLabel) {
          zoomLabel.textContent = isZoomed ? (isRo ? 'Potrivit' : 'Fit') : '1:1';
        }

        if (stage && !isZoomed) {
          stage.scrollTop = 0;
          stage.scrollLeft = 0;
        }
      }

      function updateNavigation() {
        var hasMultipleImages = activeGroup.length > 1;

        if (previousButton) {
          previousButton.hidden = !hasMultipleImages;
          previousButton.disabled = currentIndex <= 0;
        }

        if (nextButton) {
          nextButton.hidden = !hasMultipleImages;
          nextButton.disabled = currentIndex === -1 || currentIndex >= activeGroup.length - 1;
        }

        if (count) {
          count.textContent = currentIndex >= 0 ? (currentIndex + 1) + ' / ' + activeGroup.length : '';
        }

        if (caption) {
          caption.textContent =
            currentIndex >= 0 && activeGroup[currentIndex]
              ? (activeGroup[currentIndex].getAttribute('data-project-lightbox-caption') || '')
              : '';
        }
      }

      function showImageAt(index) {
        var trigger = activeGroup[index];
        var preview = trigger ? trigger.querySelector('img') : null;
        var src = resolveTriggerSrc(trigger);

        if (!trigger || !src) {
          return;
        }

        currentIndex = index;
        image.src = src;
        image.alt = preview ? preview.getAttribute('alt') || '' : '';
        syncOpenTarget(src);
        setZoomed(false);
        updateNavigation();
      }

      function cleanup() {
        root.classList.remove('project-lightbox-open');
        document.removeEventListener('keydown', onKeydown);
        image.removeAttribute('src');
        image.alt = '';
        syncOpenTarget('');
        setZoomed(false);
        activeGroup = [];
        currentIndex = -1;
        updateNavigation();

        if (lastTrigger && lastTrigger.focus) {
          lastTrigger.focus();
        }

        lastTrigger = null;
      }

      function requestClose() {
        if (dialog.open) {
          dialog.close();
        } else {
          cleanup();
        }
      }

      function step(delta) {
        var nextIndex = currentIndex + delta;

        if (nextIndex < 0 || nextIndex >= activeGroup.length) {
          return;
        }

        showImageAt(nextIndex);
      }

      function onKeydown(event) {
        if (event.key === 'Escape') {
          event.preventDefault();
          requestClose();
          return;
        }

        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          step(-1);
          return;
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          step(1);
        }
      }

      function openFrom(trigger) {
        var groupName = trigger.getAttribute('data-project-lightbox-group');

        activeGroup = triggers.filter(function(candidate) {
          return candidate.getAttribute('data-project-lightbox-group') === groupName;
        });

        currentIndex = activeGroup.indexOf(trigger);
        if (currentIndex === -1) {
          currentIndex = 0;
        }

        lastTrigger = trigger;
        showImageAt(currentIndex);
        dialog.showModal();
        root.classList.add('project-lightbox-open');
        document.addEventListener('keydown', onKeydown);
      }

      syncThemeAwarePreviews();

      if (typeof MutationObserver === 'function') {
        var themeObserver = new MutationObserver(function(mutations) {
          var themeChanged = false;

          mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'data-theme') {
              themeChanged = true;
            }
          });

          if (!themeChanged) {
            return;
          }

          syncThemeAwarePreviews();

          if (dialog.open && currentIndex >= 0) {
            showImageAt(currentIndex);
          }
        });

        themeObserver.observe(root, {
          attributes: true,
          attributeFilter: ['data-theme']
        });
      }

      triggers.forEach(function(trigger) {
        trigger.addEventListener('click', function(event) {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }

          event.preventDefault();
          openFrom(trigger);
        });
      });

      if (closeButton) {
        closeButton.addEventListener('click', function(event) {
          event.preventDefault();
          event.stopPropagation();
          requestClose();
        });
      }

      if (toolbar) {
        toolbar.addEventListener('click', function(event) {
          event.stopPropagation();
        });
      }

      if (openLink) {
        openLink.addEventListener('click', function(event) {
          var src = image.currentSrc || image.getAttribute('src');

          event.preventDefault();
          event.stopPropagation();

          if (!src) {
            return;
          }

          window.open(src, '_blank', 'noopener,noreferrer');
        });
      }

      if (zoomToggle) {
        zoomToggle.addEventListener('click', function(event) {
          event.preventDefault();
          event.stopPropagation();

          if (!image.getAttribute('src')) {
            return;
          }

          setZoomed(!isZoomed);
        });
      }

      if (previousButton) {
        previousButton.addEventListener('click', function(event) {
          event.preventDefault();
          event.stopPropagation();
          step(-1);
        });
      }

      if (nextButton) {
        nextButton.addEventListener('click', function(event) {
          event.preventDefault();
          event.stopPropagation();
          step(1);
        });
      }

      dialog.addEventListener('click', function(event) {
        if (
          event.target.closest &&
          event.target.closest('.project-lightbox__toolbar, .project-lightbox__nav, .project-lightbox__meta')
        ) {
          return;
        }

        var rect = image.getBoundingClientRect();
        var gutter = 8;
        var isInsideImage =
          event.clientX >= rect.left - gutter &&
          event.clientX <= rect.right + gutter &&
          event.clientY >= rect.top - gutter &&
          event.clientY <= rect.bottom + gutter;

        if (!isInsideImage) {
          requestClose();
        }
      });

      dialog.addEventListener('cancel', function(event) {
        event.preventDefault();
        requestClose();
      });

      dialog.addEventListener('close', cleanup);
      updateNavigation();
    })();

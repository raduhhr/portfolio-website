    /* Hero intro typing */
    (function() {
      var supportText = document.getElementById('heroSupport');
      if (!supportText) return;

      var fullText = supportText.getAttribute('data-text') || supportText.textContent || '';
      var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var compactViewport = window.matchMedia('(max-width: 768px)').matches;
      
      if (reducedMotion || compactViewport) {
        supportText.textContent = fullText;
        return;
      }

      supportText.textContent = '';
      supportText.classList.add('is-typing');

      var index = 0;
      var startDelay = 320;
      var stepDelay = 72;

      function finishTyping() {
        supportText.textContent = fullText;
        supportText.classList.remove('is-typing');
      }

      function typeNextCharacter() {
        index += 1;
        supportText.textContent = fullText.slice(0, index);

        if (index >= fullText.length) {
          finishTyping();
          return;
        }

        window.setTimeout(typeNextCharacter, stepDelay);
      }

      window.setTimeout(typeNextCharacter, startDelay);
    })();

    /* Scroll reveal + mobile IO */
    (function() {
      var revealItems = [].slice.call(document.querySelectorAll('.reveal'));
      var timelineItems = [].slice.call(document.querySelectorAll('.t-item'));
      var projectItems = [].slice.call(document.querySelectorAll('[data-project-card]'));
      var skillItems = [].slice.call(document.querySelectorAll('[data-skill-card]'));
      var heroCard = document.querySelector('.hero-card');
      var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      var mobileQuery = window.matchMedia('(max-width: 768px)');
      var revealIO = null;
      var mobileListIO = null;
      var mobileProjectIO = null;
      var projectRevealIO = null;

      function disconnectObserver(observer) {
        if (observer && typeof observer.disconnect === 'function') {
          observer.disconnect();
        }
      }

      function disconnectAllObservers() {
        disconnectObserver(revealIO);
        disconnectObserver(mobileListIO);
        disconnectObserver(mobileProjectIO);
        disconnectObserver(projectRevealIO);
        revealIO = null;
        mobileListIO = null;
        mobileProjectIO = null;
        projectRevealIO = null;
      }

      function setRevealVisible() {
        revealItems.forEach(function(item) {
          item.classList.add('in');
        });
      }

      function clearMobileInViewState() {
        timelineItems.forEach(function(item) {
          item.classList.remove('in-view');
        });

        projectItems.forEach(function(item) {
          item.classList.remove('in-view');
        });

        skillItems.forEach(function(item) {
          item.classList.remove('in-view');
        });

        if (heroCard) {
          heroCard.classList.remove('in-view');
        }
      }

      function setMobileInViewState() {
        timelineItems.forEach(function(item) {
          item.classList.add('in-view');
        });

        projectItems.forEach(function(item) {
          item.classList.add('in-view');
        });

        skillItems.forEach(function(item) {
          item.classList.add('in-view');
        });

        if (heroCard) {
          heroCard.classList.add('in-view');
        }
      }

      function enableDesktopMotion() {
        clearMobileInViewState();

        if (!('IntersectionObserver' in window)) {
          setRevealVisible();
          return;
        }

        revealIO = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add('in');
            revealIO.unobserve(entry.target);
          });
        }, { threshold: 0, rootMargin: '0px 0px 80px 0px' });

        revealItems.forEach(function(item) {
          if (!item.classList.contains('in')) {
            revealIO.observe(item);
          }
        });
      }

      function enableMobileMotion() {
        setRevealVisible();
        clearMobileInViewState();
      }

      function enableProjectMotion() {
        if (!('IntersectionObserver' in window)) return;
        var projects = document.getElementById('projects');
        if (!projects) return;
        projects.classList.add('project-motion-ready');
        projectRevealIO = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in-view');
            projectRevealIO.unobserve(entry.target);
          });
        }, { threshold: 0, rootMargin: '0px 0px 120px 0px' });
        projectItems.forEach(function(item) {
          if (!item.classList.contains('in-view')) projectRevealIO.observe(item);
        });
      }

      function syncMotionMode() {
        disconnectAllObservers();

        if (reducedMotionQuery.matches) {
          setRevealVisible();
          clearMobileInViewState();
          return;
        }

        if (mobileQuery.matches) {
          enableMobileMotion();
        } else {
          enableDesktopMotion();
        }
        enableProjectMotion();
      }

      function ensureVisibleFallback() {
        window.setTimeout(function() {
          setRevealVisible();
        }, 900);
      }

      if (typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', syncMotionMode);
      } else if (typeof reducedMotionQuery.addListener === 'function') {
        reducedMotionQuery.addListener(syncMotionMode);
      }

      if (typeof mobileQuery.addEventListener === 'function') {
        mobileQuery.addEventListener('change', syncMotionMode);
      } else if (typeof mobileQuery.addListener === 'function') {
        mobileQuery.addListener(syncMotionMode);
      }

      syncMotionMode();
      ensureVisibleFallback();
    })();

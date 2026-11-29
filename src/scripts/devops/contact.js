    /* Messages follow the page language */
    function t(en, ro) {
      return document.documentElement.lang === 'ro' ? ro : en;
    }

    /* Character count */
    (function() {
      var messageField = document.getElementById('message');
      var charCount = document.getElementById('charCount');

      if (messageField && charCount) {
        messageField.addEventListener('input', function() {
          var length = this.value.length;
          charCount.textContent = length + ' / 2000';

          charCount.classList.remove('warning', 'error');
          if (length > 1800) {
            charCount.classList.add('error');
          } else if (length > 1600) {
            charCount.classList.add('warning');
          }
        }, { passive: true });
      }
    })();

    /* Validation helpers */
    function validateEmail(email) {
      if (!email || email.length > 254 || email.length < 3) return false;
      if (/[\r\n\t]/.test(email)) return false;
      var pattern = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
      return pattern.test(email);
    }

    function showFieldError(fieldId, message) {
      var field = document.getElementById(fieldId);
      var errorDiv = document.getElementById(fieldId + 'Error');

      if (field && errorDiv) {
        field.classList.add('error');
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
      }
    }

    function clearFieldError(fieldId) {
      var field = document.getElementById(fieldId);
      var errorDiv = document.getElementById(fieldId + 'Error');

      if (field && errorDiv) {
        field.classList.remove('error');
        errorDiv.classList.remove('show');
      }
    }

    /* Inline validation on blur */
    (function() {
      var nameField = document.getElementById('name');
      var emailField = document.getElementById('email');
      var messageField = document.getElementById('message');

      if (nameField) {
        nameField.addEventListener('blur', function() {
          var value = this.value.trim();
          if (value && (value.length < 2 || value.length > 100)) {
            showFieldError('name', t('Name must be between 2 and 100 characters', 'Numele trebuie să aibă între 2 și 100 de caractere'));
          } else {
            clearFieldError('name');
          }
        });
      }

      if (emailField) {
        emailField.addEventListener('blur', function() {
          var value = this.value.trim();
          if (value && !validateEmail(value)) {
            showFieldError('email', t('Please enter a valid email address', 'Introdu o adresă de email validă'));
          } else {
            clearFieldError('email');
          }
        });
      }

      if (messageField) {
        messageField.addEventListener('blur', function() {
          var value = this.value.trim();
          if (value && (value.length < 10 || value.length > 2000)) {
            showFieldError('message', t('Message must be between 10 and 2000 characters', 'Mesajul trebuie să aibă între 10 și 2000 de caractere'));
          } else {
            clearFieldError('message');
          }
        });
      }
    })();

    /* Form submission */
    async function handleSubmit(event) {
      event.preventDefault();

      clearFieldError('name');
      clearFieldError('email');
      clearFieldError('message');

      var form = document.getElementById('contactForm');
      if (!form) return false;

      var nameField = document.getElementById('name');
      var emailField = document.getElementById('email');
      var messageField = document.getElementById('message');
      if (!nameField || !emailField || !messageField) return false;

      var submitBtn = form.querySelector('button[type="submit"]');
      var loader = document.getElementById('loader');
      var statusMsg = document.getElementById('statusMessage');
      var turnstileWidget = document.querySelector('.cf-turnstile');
      if (!submitBtn || !loader || !statusMsg) return false;

      var name = nameField.value.trim();
      var email = emailField.value.trim();
      var message = messageField.value.trim();

      var hasErrors = false;

      if (name.length < 2 || name.length > 100) {
        showFieldError('name', t('Name must be between 2 and 100 characters', 'Numele trebuie să aibă între 2 și 100 de caractere'));
        hasErrors = true;
      }

      if (!validateEmail(email)) {
        showFieldError('email', t('Please enter a valid email address', 'Introdu o adresă de email validă'));
        hasErrors = true;
      }

      if (message.length < 10 || message.length > 2000) {
        showFieldError('message', t('Message must be between 10 and 2000 characters', 'Mesajul trebuie să aibă între 10 și 2000 de caractere'));
        hasErrors = true;
      }

      if (hasErrors) return false;

      var turnstileToken = document.querySelector('[name="cf-turnstile-response"]')?.value;

      if (!turnstileToken) {
        if (turnstileWidget && !window.turnstile) {
          showStatus('error', t('Security verification is still loading. Please wait a moment and try again.', 'Verificarea de securitate încă se încarcă. Așteaptă puțin și încearcă din nou.'));
          return false;
        }
        showStatus('error', t('Please complete the verification challenge.', 'Completează verificarea.'));
        return false;
      }

      var formInputs = form.querySelectorAll('input, textarea, button');
      formInputs.forEach(function(input) { input.disabled = true; });

      submitBtn.textContent = 'sending...';
      loader.style.display = 'block';
      statusMsg.style.display = 'none';

      var formData = {
        name: name,
        email: email,
        message: message,
        turnstileToken: turnstileToken
      };

      try {
        var response = await fetch('https://contact.example.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        var data = await response.json().catch(function() { return {}; });

        if (response.ok) {
          showStatus('success', t('Message sent! I\'ll get back to you soon.', 'Mesaj trimis! Îți răspund în curând.'));
          form.reset();

          var charCount = document.getElementById('charCount');
          if (charCount) {
            charCount.textContent = '0 / 2000';
            charCount.classList.remove('warning', 'error');
          }

          if (window.turnstile) {
            window.turnstile.reset();
          }
        } else if (response.status === 429) {
          showStatus('error', t('Rate limit exceeded. Please try again in an hour.', 'Prea multe mesaje. Încearcă din nou peste o oră.'));
        } else if (response.status === 400) {
          showStatus('error', data.error || t('Invalid form data. Please check your inputs.', 'Date invalide în formular. Verifică ce ai completat.'));
        } else {
          showStatus('error', t('Something went wrong. Please try again or reach out via LinkedIn.', 'Ceva n-a mers. Încearcă din nou sau scrie-mi pe LinkedIn.'));
        }
      } catch (error) {
        console.error('Form submission error:', error);
        showStatus('error', t('Network error. Please check your connection or contact me via LinkedIn.', 'Eroare de rețea. Verifică conexiunea sau scrie-mi pe LinkedIn.'));
      } finally {
        formInputs.forEach(function(input) { input.disabled = false; });
        submitBtn.textContent = 'send()';
        loader.style.display = 'none';
      }

      return false;
    }

    function showStatus(type, message) {
      var statusMsg = document.getElementById('statusMessage');
      if (!statusMsg) return;

      statusMsg.style.display = 'block';
      statusMsg.textContent = message;

      statusMsg.classList.remove('success', 'error');
      statusMsg.classList.add(type);

      if (type === 'success') {
        setTimeout(function() {
          statusMsg.style.display = 'none';
        }, 8000);
      }
    }

    (function() {
      var form = document.getElementById('contactForm');
      if (!form) {
        return;
      }

      form.addEventListener('submit', handleSubmit);
    })();

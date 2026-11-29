/* radu.circei / webdev — production interactions */
(function () {
  "use strict";

  var root = document.documentElement;
  var ham = document.getElementById("hamBtn");
  var menu = document.getElementById("mobileMenu");
  var themeBtn = document.getElementById("themeBtn");
  var form = document.getElementById("contactForm");
  var messageField = document.getElementById("message");
  var charCount = document.getElementById("charCount");
  var statusMessage = document.getElementById("statusMessage");
  var sendBtn = document.getElementById("sendBtn");
  var lightThemeColor = "#EEEEEE";
  var darkThemeColor = "#0E0E0E";

  function currentLang() {
    return root.getAttribute("lang") === "en" ? "en" : "ro";
  }

  function text(ro, en) {
    return currentLang() === "en" ? en : ro;
  }

  function updateThemeColor(theme) {
    document.querySelectorAll("[data-webdev-theme-color]").forEach(function (meta) {
      var color = theme === "dark" ? darkThemeColor : lightThemeColor;
      meta.setAttribute("content", color);
    });
  }

  function setTheme(theme, options) {
    var explicit = options && options.explicit;

    root.setAttribute("data-theme", theme);
    root.setAttribute("data-theme-mode", explicit ? theme : "default");
    root.style.colorScheme = theme;
    updateThemeColor(theme);

    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? text("Schimbă la tema deschisă", "Switch to light theme") : text("Schimbă la tema întunecată", "Switch to dark theme")
      );
    }

    if (explicit) {
      try {
        window.localStorage.setItem("webdev-theme", theme);
      } catch {}
    }
  }

  function getSavedTheme() {
    try {
      var savedTheme = window.localStorage.getItem("webdev-theme");
      return savedTheme === "dark" || savedTheme === "light" ? savedTheme : null;
    } catch {
      return null;
    }
  }

  function validateEmail(email) {
    if (!email || email.length > 200 || email.length < 3) return false;
    if (/[\r\n\t]/.test(email)) return false;
    var pattern = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    return pattern.test(email);
  }

  function showFieldError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(fieldId + "Error");

    if (!field || !error) return;
    field.classList.add("error");
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", fieldId + "Error");
    error.textContent = message;
    error.classList.add("show");
  }

  function clearFieldError(fieldId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(fieldId + "Error");

    if (!field || !error) return;
    field.classList.remove("error");
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    error.textContent = "";
    error.classList.remove("show");
  }

  function showStatus(type, message) {
    if (!statusMessage) return;
    statusMessage.textContent = message;
    statusMessage.classList.remove("success", "error");
    statusMessage.classList.add(type, "show");
  }

  function clearStatus() {
    if (!statusMessage) return;
    statusMessage.textContent = "";
    statusMessage.classList.remove("success", "error", "show");
  }

  function loadTurnstile() {
    var contact = document.getElementById("contact");
    var alreadyLoaded = false;

    function inject() {
      if (alreadyLoaded || window.turnstile || document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
        alreadyLoaded = true;
        return;
      }

      alreadyLoaded = true;
      var script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    if (!contact || !("IntersectionObserver" in window)) {
      inject();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        if (entries[0] && entries[0].isIntersecting) {
          inject();
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(contact);
  }

  if (ham && menu) {
    ham.addEventListener("click", function () {
      var open = !menu.classList.contains("open");
      menu.classList.toggle("open", open);
      ham.setAttribute("aria-expanded", String(open));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        ham.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu && menu.classList.contains("open")) {
      menu.classList.remove("open");
      ham.setAttribute("aria-expanded", "false");
      ham.focus();
    }
  });

  document.querySelectorAll("[data-dismiss-note]").forEach(function (button) {
    button.addEventListener("click", function () {
      button.closest(".rail-note").hidden = true;
      document.getElementById("page-window").focus();
    });
  });

  var savedTheme = getSavedTheme();
  setTheme(savedTheme || "light", { explicit: Boolean(savedTheme) });

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", { explicit: true });
    });
  }

  if (messageField && charCount) {
    messageField.addEventListener("input", function () {
      charCount.textContent = String(messageField.value.length);
    });
  }

  if (form) {
    form.addEventListener("input", clearStatus);

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      clearStatus();
      clearFieldError("name");
      clearFieldError("email");
      clearFieldError("message");

      var name = form.elements.namedItem("name").value.trim();
      var email = form.elements.namedItem("email").value.trim();
      var message = form.elements.namedItem("message").value.trim();
      var hasErrors = false;

      if (name.length < 2 || name.length > 120) {
        showFieldError("name", text("Numele trebuie să aibă între 2 și 120 de caractere.", "Name must be between 2 and 120 characters."));
        hasErrors = true;
      }

      if (!validateEmail(email)) {
        showFieldError("email", text("Te rog introdu o adresă de email validă.", "Please enter a valid email address."));
        hasErrors = true;
      }

      if (message.length < 10 || message.length > 2000) {
        showFieldError("message", text("Mesajul trebuie să aibă între 10 și 2000 de caractere.", "Message must be between 10 and 2000 characters."));
        hasErrors = true;
      }

      if (hasErrors) {
        form.querySelector("[aria-invalid='true']").focus();
        return;
      }

      var turnstileTokenInput = document.querySelector('[name="cf-turnstile-response"]');
      var turnstileToken = turnstileTokenInput ? turnstileTokenInput.value : "";

      if (!turnstileToken) {
        showStatus("error", text("Te rog completează verificarea de securitate.", "Please complete the security verification."));
        return;
      }

      var controls = Array.prototype.slice.call(form.querySelectorAll("input, textarea, button"));
      controls.forEach(function (control) {
        control.disabled = true;
      });

      if (sendBtn) {
        sendBtn.textContent = text("se trimite…", "sending…");
      }

      try {
        var response = await fetch("https://contact.example.com", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
            turnstileToken: turnstileToken,
            form: "webdev"
          })
        });

        var data = await response.json().catch(function () {
          return {};
        });

        if (response.ok) {
          form.classList.add("sent");
          form.reset();
          if (charCount) charCount.textContent = "0";
          if (window.turnstile) window.turnstile.reset();
          return;
        }

        if (response.status === 429) {
          showStatus("error", text("Prea multe încercări. Te rog încearcă din nou mai târziu.", "Too many attempts. Please try again later."));
        } else if (response.status === 400) {
          showStatus("error", data.error || text("Datele formularului nu sunt valide.", "The form data is not valid."));
        } else {
          showStatus("error", text("Ceva nu a mers. Te rog încearcă din nou sau scrie-mi pe LinkedIn.", "Something went wrong. Please try again or reach out via LinkedIn."));
        }
      } catch (error) {
        console.error("Form submission error:", error);
        showStatus("error", text("Eroare de rețea. Verifică conexiunea sau contactează-mă pe LinkedIn.", "Network error. Check your connection or contact me via LinkedIn."));
      } finally {
        controls.forEach(function (control) {
          control.disabled = false;
        });

        if (sendBtn) {
          sendBtn.textContent = text("Trimite mesajul", "Send message");
        }
      }
    });
  }

  if (form) loadTurnstile();

})();

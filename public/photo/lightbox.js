(() => {
  const dialog = document.querySelector("[data-photo-lightbox]");
  const image = dialog?.querySelector("[data-photo-lightbox-image]");
  const closeButton = dialog?.querySelector("[data-photo-lightbox-close]");
  const previousButton = dialog?.querySelector("[data-photo-lightbox-prev]");
  const nextButton = dialog?.querySelector("[data-photo-lightbox-next]");
  const hint = dialog?.querySelector("[data-photo-lightbox-hint]");
  const hintCount = dialog?.querySelector("[data-photo-lightbox-count]");
  const hintMeta = dialog?.querySelector("[data-photo-lightbox-meta]");
  const triggers = Array.from(document.querySelectorAll("[data-photo-lightbox-trigger]"));
  const root = document.documentElement;
  let lastTrigger = null;
  let currentIndex = -1;

  const onKeydown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      requestClose();
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  if (!dialog || !image || typeof dialog.showModal !== "function" || !triggers.length) {
    return;
  }

  function updateNavigation() {
    const hasMultipleImages = triggers.length > 1;

    if (previousButton) {
      previousButton.hidden = !hasMultipleImages;
      previousButton.disabled = currentIndex <= 0;
    }

    if (nextButton) {
      nextButton.hidden = !hasMultipleImages;
      nextButton.disabled = currentIndex === -1 || currentIndex >= triggers.length - 1;
    }

    if (hint) {
      hint.hidden = false;
    }

    if (hintCount) {
      const showCount = hasMultipleImages && currentIndex >= 0;
      hintCount.hidden = !showCount;
      hintCount.textContent = showCount
        ? `${String(currentIndex + 1).padStart(2, "0")} / ${String(triggers.length).padStart(2, "0")}`
        : "";
    }

    if (hintMeta) {
      hintMeta.textContent = hasMultipleImages ? "Prev / next / esc" : "Tap outside / esc";
    }
  }

  function cleanup() {
    root.classList.remove("photo-lightbox-open");
    document.removeEventListener("keydown", onKeydown);
    image.removeAttribute("src");
    image.alt = "";
    currentIndex = -1;
    updateNavigation();

    if (lastTrigger instanceof HTMLElement && lastTrigger.isConnected) {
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

  function showImageAt(index) {
    const trigger = triggers[index];
    const preview = trigger?.querySelector("img");
    const src = trigger?.getAttribute("href");

    if (!trigger || !src) {
      return;
    }

    currentIndex = index;
    image.src = src;
    image.alt = preview?.getAttribute("alt") ?? "";
    updateNavigation();
  }

  function step(delta) {
    const nextIndex = currentIndex + delta;

    if (nextIndex < 0 || nextIndex >= triggers.length) {
      return;
    }

    showImageAt(nextIndex);
  }

  function openFrom(trigger) {
    const preview = trigger.querySelector("img");
    const src = trigger.getAttribute("href");
    const index = triggers.indexOf(trigger);

    if (!src || index === -1 || dialog.open) {
      return;
    }

    lastTrigger = trigger instanceof HTMLElement ? trigger : null;
    currentIndex = index;
    image.src = src;
    image.alt = preview?.getAttribute("alt") ?? "";
    updateNavigation();
    dialog.showModal();
    root.classList.add("photo-lightbox-open");
    document.addEventListener("keydown", onKeydown);
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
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

  closeButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    requestClose();
  });

  previousButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    step(-1);
  });

  nextButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    step(1);
  });

  dialog.addEventListener("click", (event) => {
    const rect = image.getBoundingClientRect();
    const gutter = 8;
    const isInsideImage =
      event.clientX >= rect.left - gutter &&
      event.clientX <= rect.right + gutter &&
      event.clientY >= rect.top - gutter &&
      event.clientY <= rect.bottom + gutter;

    if (!isInsideImage) {
      requestClose();
    }
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    requestClose();
  });

  updateNavigation();
  dialog.addEventListener("close", cleanup);
})();

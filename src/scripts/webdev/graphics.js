import { masks } from './graphics-masks.js';
import { DYING, paintField, toField, WAVE_LIFE } from './graphics-field.js';
import { initProjects } from './projects.js';
import { initRailField } from './rail-field.js';
import { initSmoothScroll } from './smooth-scroll.js';

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const viewport = document.getElementById('page-window');
const projects = viewport ? initProjects(viewport, motion) : null;
if (viewport) initSmoothScroll(viewport, motion, projects?.stops);
initRailField(motion);

const pointer = {x: 0, y: 0, seen: false};
addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.seen = true;
}, {passive: true});

for (const canvas of document.querySelectorAll('[data-webdev-pixels]')) {
  const context = canvas.getContext('2d');
  if (!context) continue;
  const kind = canvas.dataset.webdevPixels;
  const sequence = masks[kind];
  const stage = canvas.parentElement;
  let visible = false;
  let animation = 0;
  let lastPaint = -Infinity;
  let elapsed = kind === 'noise' ? 12000 : 0;
  let lastTime = 0;
  let width = canvas.width, height = canvas.height;
  let currentFrame = 0;
  let previousFrame = 0;
  let revealStarted = -Infinity;
  let nextChange = 2000;
  let focusX = 0, focusY = 0;
  const waves = [];
  const scars = new Map();
  let holding = false, holdStart = 0, holdX = 0, holdY = 0;

  function resize() {
    const bounds = stage.getBoundingClientRect();
    width = Math.max(1, Math.round(bounds.width));
    height = Math.max(1, Math.round(bounds.height));
    // One backing pixel per CSS pixel preserves the reference's coarse grid.
    canvas.width = width;
    canvas.height = height;
    context.imageSmoothingEnabled = false;
    draw();
  }
  function draw() {
    if (kind === 'noise') {
      const seconds = motion.matches ? 12 : elapsed / 1000;
      const bounds = canvas.getBoundingClientRect();
      const targetX = holding ? holdX - bounds.left : pointer.x - bounds.left;
      const targetY = holding ? holdY - bounds.top : pointer.y - bounds.top;
      const tracking = (pointer.seen || holding) && !motion.matches;
      if (tracking) {
        focusX += (targetX - focusX) * .25;
        focusY += (targetY - focusY) * .25;
      }
      while (waves.length && seconds - waves[0].start > WAVE_LIFE) waves.shift();
      const hold = holding ? seconds - holdStart : 0;
      paintField(context, width, height, seconds, tracking ? toField(focusX, focusY) : null, waves, hold, scars);
      return;
    }
    const {frames, width: cols, height: rows} = sequence;
    if (!motion.matches && elapsed >= nextChange) {
      previousFrame = currentFrame;
      currentFrame = (currentFrame + 1) % frames.length;
      revealStarted = elapsed;
      nextChange = elapsed + 2000;
    }
    const revealed = motion.matches ? cols * rows : Math.min(cols * rows, Math.floor((elapsed - revealStarted) / 640 * cols * rows));
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#DDB8CA';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const frame = y * cols + x < revealed ? currentFrame : previousFrame;
        if (frames[frame][y][x] !== '1') continue;
        const left = Math.round(x * width / cols), top = Math.round(y * height / rows);
        context.fillRect(left, top, Math.round((x + 1) * width / cols) - left, Math.round((y + 1) * height / rows) - top);
      }
    }
    stage.classList.add('is-ready');
  }
  function tick(time) {
    animation = 0;
    if (!visible || document.hidden || motion.matches) return;
    if (lastTime) elapsed += Math.min(100, time - lastTime);
    lastTime = time;
    if (time - lastPaint >= (kind === 'noise' ? 40 : 16)) {
      draw();
      lastPaint = time;
    }
    animation = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(animation);
    animation = 0;
    lastTime = 0;
    draw();
    if (visible && !document.hidden && !motion.matches) animation = requestAnimationFrame(tick);
  }
  if (kind === 'noise') {
    // A tap kills a small patch of memory. A full hold kills all of it.
    const release = fire => {
      if (!holding) return;
      holding = false;
      if (!fire) return;
      const bounds = canvas.getBoundingClientRect();
      const seconds = elapsed / 1000;
      const power = Math.min(1, (seconds - holdStart) / DYING);
      // Rapid clicks are ignored, because dropping a live fault would flash the field.
      if (waves.length > 3) return;
      waves.push({...toField(holdX - bounds.left, holdY - bounds.top), start: seconds, power});
    };
    stage.addEventListener('pointerdown', event => {
      if (motion.matches) return;
      holding = true;
      holdStart = elapsed / 1000;
      holdX = event.clientX;
      holdY = event.clientY;
      const bounds = canvas.getBoundingClientRect();
      focusX = holdX - bounds.left;
      focusY = holdY - bounds.top;
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointermove', event => {
      if (!holding) return;
      holdX = event.clientX;
      holdY = event.clientY;
    });
    stage.addEventListener('pointerup', () => release(true));
    stage.addEventListener('pointercancel', () => release(false));
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, {threshold: .01});
  observer.observe(canvas);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  resize();
}

// Wrap only label text; key icons and accessible names remain unchanged.
for (const link of document.querySelectorAll('a.btn, .nav-links a, .foot-links a, .window-actions a, .client-actions a')) {
  for (const node of [...link.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
    const label = document.createElement('span');
    label.dataset.scramble = '';
    label.textContent = node.textContent;
    node.replaceWith(label);
  }
}
// Per-character square cursor and four short random-letter beats from the reference.
const scramblers = new Map();
for (const label of document.querySelectorAll('[data-scramble]')) {
  const original = label.textContent;
  const readable = document.createElement('span');
  readable.className = 'sr-only';
  readable.textContent = original;
  const letters = [...original];
  const spans = letters.map(letter => {
    const span = document.createElement('span');
    span.className = 'scramble-char';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = letter;
    return span;
  });
  label.replaceChildren(readable, ...spans);
  let frame = 0;
  function restore() {
    cancelAnimationFrame(frame);
    spans.forEach((span, i) => { span.textContent = letters[i]; span.style.removeProperty('--cursor'); });
  }
  function scramble() {
    if (motion.matches) return;
    restore();
    const start = performance.now();
    const alphabet = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*-_+=;:<>,.';
    function tick(now) {
      const elapsed = now - start;
      spans.forEach((span, i) => {
        const age = elapsed - (i + 1) * 70;
        if (!letters[i].trim() || age < 0 || age >= 240) {
          span.textContent = letters[i];
          span.style.setProperty('--cursor', '0');
          return;
        }
        span.textContent = alphabet[(i * 7 + Math.floor(age / 70) * 13) % alphabet.length];
        span.style.setProperty('--cursor', age < 140 ? '1' : '0');
      });
      if (elapsed < letters.length * 70 + 240) frame = requestAnimationFrame(tick);
      else restore();
    }
    frame = requestAnimationFrame(tick);
  }
  scramblers.set(label, scramble);
  const trigger = label.closest('a,button,[data-scramble-group]') || label;
  // A finger lands on text to scroll, so only a mouse or pen hover scrambles it.
  trigger.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') scramble(); });
  trigger.addEventListener('pointerleave', restore);
  trigger.addEventListener('focus', () => { if (trigger.matches(':focus-visible')) scramble(); });
  trigger.addEventListener('blur', restore);
  motion.addEventListener('change', restore);
}

// Pricing and process come alive once, as they arrive.
const arrival = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  arrival.unobserve(entry.target);
  entry.target.classList.add('is-seen');
  entry.target.querySelectorAll('[data-scramble]').forEach((label, index) => setTimeout(scramblers.get(label), index * 220));
}), {threshold: .3});
document.querySelectorAll('[data-reveal]').forEach(section => arrival.observe(section));

// Keep same-page navigation inside the inset scrolling window.
// Native anchors remain the fallback with JavaScript disabled.
if (viewport) {
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank') return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target || !viewport.contains(target)) return;
    event.preventDefault();
    const rootScrolls = getComputedStyle(viewport).overflowY === 'auto';
    if (projects?.scrollToPanel(target)) {
      history.pushState(null, '', url.hash);
      return;
    }
    if (rootScrolls) {
      const top = target.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - 16;
      viewport.scrollTo({top, behavior: motion.matches ? 'instant' : 'smooth'});
    } else target.scrollIntoView({behavior: motion.matches ? 'instant' : 'smooth', block: 'start'});
    history.pushState(null, '', url.hash);
    // Move keyboard focus with the destination without a second scroll.
    const hadTabIndex = target.hasAttribute('tabindex');
    if (!hadTabIndex) target.setAttribute('tabindex', '-1');
    target.focus({preventScroll: true});
    if (!hadTabIndex) target.addEventListener('blur', () => target.removeAttribute('tabindex'), {once: true});
  });
}

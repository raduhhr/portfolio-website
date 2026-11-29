// Eases mouse-wheel scrolling inside the page window. Keyboard, scrollbar, and touch stay native.
const HOLD = 520, GAP = 90, NEW_SWIPE = 30;

// Where this wheel movement stops, if anywhere. Between two stops, any movement reaches the next one.
function stopFor(stops, from, delta) {
  if (!stops.length) return undefined;
  const first = stops[0], last = stops[stops.length - 1], to = from + delta;
  if (delta > 0) {
    if (from < first - 1) return to >= first ? first : undefined;
    return from < last - 1 ? stops.find(stop => stop > from + 1) : undefined;
  }
  if (from > last + 1) return to <= last ? last : undefined;
  return from > first + 1 ? stops.findLast(stop => stop < from - 1) : undefined;
}

export function initSmoothScroll(root, motion, stops = () => []) {
  const wide = matchMedia('(pointer: fine) and (min-width: 1001px)');
  let target = 0, current = 0, frame = 0, last = 0;
  let held = 0, lastWheel = 0, lastSize = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function tick(now) {
    current += (target - current) * (1 - Math.exp((last - now) / (held ? 130 : 90)));
    last = now;
    if (Math.abs(target - current) < .5) current = target;
    root.scrollTo({top: current, behavior: 'instant'});
    frame = current === target ? 0 : requestAnimationFrame(tick);
  }
  root.addEventListener('wheel', event => {
    if (!wide.matches || motion.matches || event.ctrlKey) return;
    const field = event.target.closest('textarea');
    if (field && field.scrollHeight > field.clientHeight) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? root.clientHeight : 1;
    const delta = event.deltaY * unit;
    if (!delta) return;
    const now = performance.now();
    // Trackpad momentum arrives in a fast, fading stream and counts as the same swipe.
    const fresh = now - lastWheel > GAP || Math.abs(delta) > Math.max(lastSize * 1.5, NEW_SWIPE);
    lastWheel = now;
    lastSize = Math.abs(delta);
    if (now < held || (held && !fresh)) return;
    held = 0;
    if (!frame) {
      target = current = root.scrollTop;
      last = now;
      frame = requestAnimationFrame(tick);
    }
    const landing = stopFor(stops(), target, delta);
    if (landing !== undefined) held = now + HOLD;
    target = landing ?? Math.max(0, Math.min(root.scrollHeight - root.clientHeight, target + delta));
  }, {passive: false});
  root.addEventListener('pointerdown', stop);
  addEventListener('keydown', stop);
  root.addEventListener('click', stop);
}

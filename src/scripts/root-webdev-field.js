import { paintField } from './webdev/graphics-field.js';

const canvas = document.getElementById('rootWebdevField');
const context = canvas?.getContext('2d');

if (context) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let timer;
  let seconds = 12;

  function draw() {
    paintField(context, canvas.width, canvas.height, motion.matches ? 12 : seconds);
  }

  function sync() {
    clearInterval(timer);
    draw();
    if (visible && !document.hidden && !motion.matches) {
      timer = setInterval(() => {
        seconds += .5;
        draw();
      }, 500);
    }
  }

  new ResizeObserver(([entry]) => {
    canvas.width = Math.max(1, Math.round(entry.contentRect.width));
    canvas.height = Math.max(1, Math.round(entry.contentRect.height));
    draw();
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);

  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
}

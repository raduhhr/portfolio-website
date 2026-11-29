// The footer's memory dump, small and without color. Color belongs to the footer alone.
// The pointer wears out blocks at its matching spot, so the trail shows how the mouse moves around the page.
import { BAD, BLOCK, blockFilled, faultColor, fieldColor, hash } from './graphics-field.js';

export const SIZE = 88, CELL = 2;
export const inks = ['', '#000000', '#535353', '#BBBBBB', '#000000', '#000000', '#000000'];
const IDLE = 150, TRAIL = 1.2, LAST = SIZE / BLOCK - 1;

// The picture has no frame, so the outer blocks usually borrow a pattern to draw its edge.
export function railColor(x, y, seconds) {
  const blockX = Math.floor(x / BLOCK), blockY = Math.floor(y / BLOCK);
  const edge = !blockX || !blockY || blockX === LAST || blockY === LAST;
  if (!edge || hash(blockX, blockY, 7) > .88) return fieldColor(x, y, seconds);
  for (let shift = 0; shift < 40; shift += 7) {
    if (blockFilled(blockX + shift, blockY, seconds)) return fieldColor(x + shift * BLOCK, y, seconds);
  }
  return fieldColor(x, y, seconds);
}

export function initRailField(motion) {
  const canvas = document.querySelector('[data-rail-field]');
  const context = canvas?.getContext('2d');
  if (!context) return;
  const scars = new Map();
  let timer = 0, block = -1;

  function paint(seconds) {
    context.clearRect(0, 0, SIZE * CELL, SIZE * CELL);
    for (const [key, scar] of scars) {
      if (seconds - scar > TRAIL + hash(key, 0, 5) * 1.6) scars.delete(key);
    }
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const scar = scars.get(Math.floor(y / BLOCK) * SIZE + Math.floor(x / BLOCK));
        const ink = scar === undefined ? railColor(x, y, seconds) : faultColor(x, y, BAD, Math.floor(scar * 10), seconds);
        if (!ink) continue;
        context.fillStyle = inks[ink];
        context.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }
  }
  function tick() {
    if (!document.hidden && canvas.clientWidth) paint(performance.now() / 1000);
    timer = setTimeout(tick, IDLE);
  }
  function start() {
    clearTimeout(timer);
    if (motion.matches) paint(12);
    else tick();
  }
  start();
  motion.addEventListener('change', start);
  canvas.parentElement.classList.add('is-ready');
  addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || motion.matches || !canvas.clientWidth) return;
    const pointerX = Math.floor(event.clientX / innerWidth * SIZE / BLOCK);
    const pointerY = Math.floor(event.clientY / innerHeight * SIZE / BLOCK);
    if (pointerY * SIZE + pointerX === block) return;
    block = pointerY * SIZE + pointerX;
    const seconds = performance.now() / 1000;
    for (let blockY = pointerY - 1; blockY <= pointerY + 1; blockY++) {
      for (let blockX = pointerX - 1; blockX <= pointerX + 1; blockX++) {
        if (blockX < 0 || blockY < 0 || blockX * BLOCK >= SIZE || blockY * BLOCK >= SIZE) continue;
        const near = blockX === pointerX && blockY === pointerY;
        if (near || hash(blockX, blockY, Math.floor(seconds * 4)) < .45) scars.set(blockY * SIZE + blockX, seconds);
      }
    }
    paint(seconds);
  }, {passive: true});
}

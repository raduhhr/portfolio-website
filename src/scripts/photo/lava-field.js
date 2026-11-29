// A pixel lava lamp: wax rises and sinks, the pointer heats it, and a click pops a bubble.
const ROWS = 62;
const BLOBS = 13;
export const palette = ['#000000', '#6E1236', '#E9502E', '#F5B52A', '#FFF1C9'];
const BANDS = [.42, .6, 1, 1.5];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(value => (value + .5) / 16 - .5);
const TAU = Math.PI * 2;

export function createLava() {
  const blobs = Array.from({length: BLOBS}, (_, i) => ({
    phase: (i * .618) % 1,
    period: 50 + (i * 37) % 40,
    column: (i * .382 + .03) % 1,
    size: .2 + ((i * .73) % 1) * .2,
    pushX: 0, pushY: 0, speedX: 0, speedY: 0,
  }));
  const bubbles = [];
  const ripples = [];
  let heat = 0, last = null, heatX = null, heatY = null;

  function position(blob, index, seconds, cols) {
    const turn = (seconds / blob.period + blob.phase) % 1;
    return {
      x: cols * (.03 + blob.column * .94) + Math.sin(turn * TAU + index) * cols * .025 + blob.pushX,
      y: ROWS * (1.14 - 1.28 * (.5 - .5 * Math.cos(turn * TAU))) + blob.pushY,
    };
  }
  function settle(dt, seconds, cols) {
    heat += ((heatX === null ? 0 : 1) - heat) * Math.min(1, dt * 5);
    blobs.forEach((blob, index) => {
      if (heatX !== null) {
        const place = position(blob, index, seconds, cols);
        const dx = heatX - place.x, dy = heatY - place.y;
        const distance = Math.hypot(dx, dy) || 1;
        const pull = 30 * Math.exp(-((distance / (ROWS * .75)) ** 2));
        blob.speedX += dx / distance * pull * dt;
        blob.speedY += dy / distance * pull * dt;
      }
      blob.speedX += -blob.pushX * 1.2 * dt;
      blob.speedY += -blob.pushY * 1.2 * dt;
      const drag = Math.exp(-dt * 1.8);
      blob.speedX *= drag;
      blob.speedY *= drag;
      blob.pushX += blob.speedX * dt;
      blob.pushY += blob.speedY * dt;
    });
  }
  function paint(context, width, height, seconds, focus) {
    const step = height / ROWS;
    const cols = Math.ceil(width / step);
    const dt = last === null ? 0 : Math.min(.05, Math.max(0, seconds - last));
    last = seconds;
    heatX = focus ? focus.x / step : null;
    heatY = focus ? focus.y / step : null;
    settle(dt, seconds, cols);
    while (bubbles.length && seconds - bubbles[0].start > 9) bubbles.shift();
    while (ripples.length && seconds - ripples[0].start > 1.6) ripples.shift();

    const balls = blobs.map((blob, index) => ({...position(blob, index, seconds, cols), reach: ROWS * blob.size}));
    for (const bubble of bubbles) {
      const age = seconds - bubble.start;
      balls.push({x: bubble.x + Math.sin(age * 1.4) * 3, y: bubble.y - age * 9, reach: ROWS * .2 * Math.max(.3, 1 - age / 9)});
    }
    if (heat > .02 && focus) balls.push({x: heatX, y: heatY, reach: heat * ROWS * .28});

    context.fillStyle = palette[0];
    context.fillRect(0, 0, width, height);
    const wave = seconds * .12;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < cols; x++) {
        const floor = ROWS + 1 + Math.sin(x * .05 + wave) * 3 + Math.sin(x * .13 - wave) * 2;
        let value = 1.5 * Math.exp((y - floor) / 3.5) + .7 * Math.exp(-(y + 2) / 2.5);
        for (const ball of balls) {
          const dx = x - ball.x, dy = (y - ball.y) * .82;
          const inside = 1 - (dx * dx + dy * dy) / (ball.reach * ball.reach);
          if (inside > 0) value += 1.5 * inside * inside;
        }
        for (const ripple of ripples) {
          const age = seconds - ripple.start;
          const gap = (Math.hypot(x - ripple.x, y - ripple.y) - age * 70) / 7;
          value *= 1 - .9 * Math.exp(-gap * gap) * (1 - age / 1.6);
        }
        value += BAYER[(y % 4) * 4 + (x % 4)] * .22;
        let color = 0;
        while (color < BANDS.length && value >= BANDS[color]) color++;
        if (!color) continue;
        context.fillStyle = palette[color];
        context.fillRect(Math.floor(x * step), Math.floor(y * step), Math.ceil(step), Math.ceil(step));
      }
    }
  }
  function burst(x, y, width, height, seconds) {
    const step = height / ROWS;
    const cols = Math.ceil(width / step);
    const cellX = x / step, cellY = y / step;
    blobs.forEach((blob, index) => {
      const place = position(blob, index, seconds, cols);
      const dx = place.x - cellX, dy = place.y - cellY;
      const distance = Math.hypot(dx, dy) || 1;
      const force = 60 * Math.exp(-distance / (ROWS * .8));
      blob.speedX += dx / distance * force;
      blob.speedY += dy / distance * force;
    });
    if (bubbles.length > 5) bubbles.shift();
    bubbles.push({x: cellX, y: cellY, start: seconds});
    if (ripples.length > 2) ripples.shift();
    ripples.push({x: cellX, y: cellY, start: seconds});
  }
  return {paint, burst};
}

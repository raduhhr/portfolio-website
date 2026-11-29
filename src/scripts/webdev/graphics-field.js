// A memory dump going bad: a grid of blocks, each showing one pattern until it re-rolls at its own slow moment.
// Healthy memory is white and grey on black. Color only ever means a fault.
// Nothing here may flash more than twice a second.
const palette = ['#000000', '#FFFFFF', '#BBBBBB', '#535353', '#DDB8CA', '#94AAD4', '#BD932F'];
const GREYS = 3;
const FAULTS = 3;
const CELL = 4;
export const BLOCK = 8;
const TILE = 12;
const STRIDE = 3;
const FRONT = 64;
const PATCH = 12;
export const BAD = 1;
const DEAD = 2, PULLED = 3;
export const DYING = 3;
export const WAVE_LIFE = 3.2;
export function hash(a, b, c) {
  const mixed = Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791);
  const spread = Math.imul(mixed ^ mixed >>> 13, 1274126177);
  return ((spread ^ spread >>> 16) >>> 0) / 4294967296;
}
export const toField = (x, y) => ({x: x / CELL, y: y / CELL});
function rollOf(blockX, blockY, seconds) {
  const life = 1.8 + hash(blockX, blockY, 1) * 6;
  return Math.floor(seconds / life + hash(blockX, blockY, 2)) + 3;
}
export const blockFilled = (blockX, blockY, seconds) => hash(blockX, blockY, rollOf(blockX, blockY, seconds)) >= .6;
export function fieldColor(x, y, seconds) {
  const blockX = Math.floor(x / BLOCK), blockY = Math.floor(y / BLOCK);
  const roll = rollOf(blockX, blockY, seconds);
  const kind = hash(blockX, blockY, roll), tint = hash(blockY, blockX, roll);
  // A few blocks were always bad.
  const color = hash(blockX, blockY, 9) < .1 ? 1 + GREYS + Math.floor(tint * FAULTS) : 1 + Math.floor(tint * GREYS);
  const noise = hash(x, y, roll);
  if (kind < .6) return 0;
  if (kind < .73) return noise < .22 ? color : 0;
  if (kind < .82) return noise < .6 ? color : 0;
  if (kind < .89) return y & 1 ? 0 : color;
  if (kind < .94) return x & 1 ? 0 : color;
  if (kind < .98) return (x + y) & 1 ? 0 : color;
  return color;
}
export function faultColor(x, y, fault, seed, seconds) {
  const blockX = Math.floor(x / BLOCK), blockY = Math.floor(y / BLOCK);
  const accent = 1 + GREYS + Math.floor(hash(blockX, blockY, seed) * FAULTS);
  // Dead memory reads as nothing, apart from a few stuck bits.
  if (fault === DEAD) return hash(x, y, 7) < .04 ? 3 : 0;
  if (fault === PULLED) {
    // Pulled RAM: dead address lines make a few blocks repeat everywhere, one row out of step with the next.
    const address = blockX + blockY * STRIDE;
    const tile = address % TILE, band = Math.floor(address / (TILE * 2));
    const kind = hash(tile, 8, seed), shade = hash(tile, 9, seed);
    const color = shade < .4 ? 3 : shade < .6 ? 2 : 1 + GREYS + band % FAULTS;
    if (kind < .3) return 0;
    if (kind < .6) return color;
    return (kind < .8 ? y : x) & 2 ? color : 0;
  }
  // A bad block reads from the wrong address, has stuck lines, or has flipped bits.
  const kind = hash(blockY, blockX, seed);
  if (kind < .3) return fieldColor(x + BLOCK * 5, y, seconds) ? accent : 0;
  if (kind < .55) return x & 1 ? 0 : accent;
  if (kind < .8) return hash(x, y, seed) < .4 ? accent : 0;
  return accent;
}
// How far a failure gets from a point, so a full charge always covers the field in the same time.
const reach = (charge, point, columns, rows) => PATCH + charge * (Math.hypot(Math.max(point.x, columns - point.x), Math.max(point.y, rows - point.y)) + FRONT);
export function paintField(context, width, height, seconds, focus, waves = [], hold = 0, scars = new Map()) {
  const columns = Math.ceil(width / CELL), rows = Math.ceil(height / CELL);
  const tick = Math.floor(seconds * 2);
  const across = Math.ceil(columns / BLOCK), down = Math.ceil(rows / BLOCK);
  const charge = Math.min(1, hold / DYING);
  // Hovering wears out the few blocks under the pointer, and they stay bad for a while.
  if (focus && !hold) {
    const pointerX = Math.floor(focus.x / BLOCK), pointerY = Math.floor(focus.y / BLOCK);
    for (let blockY = pointerY - 2; blockY <= pointerY + 2; blockY++) {
      for (let blockX = pointerX - 2; blockX <= pointerX + 2; blockX++) {
        if (blockX < 0 || blockX >= across || blockY < 0 || blockY >= down) continue;
        const key = blockX * 4096 + blockY;
        const away = Math.max(Math.abs(blockX - pointerX), Math.abs(blockY - pointerY));
        if (hash(blockX, blockY, tick) < [1, .65, .22][away] && !scars.has(key)) scars.set(key, seconds);
      }
    }
  }
  const faults = new Uint8Array(across * down), seeds = new Int32Array(across * down);
  for (let blockY = 0; blockY < down; blockY++) {
    for (let blockX = 0; blockX < across; blockX++) {
      const index = blockY * across + blockX;
      const centerX = (blockX + .5) * BLOCK, centerY = (blockY + .5) * BLOCK;
      const noise = hash(blockX, blockY, 4) * FRONT;
      const key = blockX * 4096 + blockY, scar = scars.get(key);
      if (scar !== undefined) {
        if (seconds - scar > 1.5 + hash(blockX, blockY, 5) * 3) scars.delete(key);
        else { faults[index] = BAD; seeds[index] = Math.floor(scar * 10); }
      }
      // A hold kills memory outward from the pointer: a band of bad blocks, then nothing behind it.
      if (hold && focus) {
        const left = reach(charge, focus, columns, rows) - Math.hypot(centerX - focus.x, centerY - focus.y) - noise;
        if (left > 0) faults[index] = left > FRONT ? DEAD : BAD;
      }
      // The release is sudden death over the same area. Memory comes back from the top, block by block.
      for (let wave = 0; wave < waves.length; wave++) {
        const {start, power} = waves[wave];
        const back = .25 + power * blockY / down * 2.4 + hash(blockX, blockY, 6) * .5;
        if (seconds - start > back || Math.hypot(centerX - waves[wave].x, centerY - waves[wave].y) + noise > reach(power, waves[wave], columns, rows)) continue;
        faults[index] = PULLED;
        seeds[index] = Math.floor(start * 10);
      }
    }
  }
  context.fillStyle = palette[0];
  context.fillRect(0, 0, width, height);
  for (let y = 0; y < rows; y++) {
    const row = Math.floor(y / BLOCK) * across;
    for (let x = 0; x < columns; x++) {
      const index = row + Math.floor(x / BLOCK);
      const color = faults[index] ? faultColor(x, y, faults[index], seeds[index], seconds) : fieldColor(x, y, seconds);
      if (!color) continue;
      context.fillStyle = palette[color];
      context.fillRect(x * CELL, y * CELL, CELL, CELL);
    }
  }
}

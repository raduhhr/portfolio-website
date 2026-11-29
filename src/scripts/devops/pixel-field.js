// One page-wide heat field, modelled on craft.wild.as: the clouds, pointer, click waves,
// marquee and Pac-Man all write into it, so they blend instead of stacking as layers.
const field = document.getElementById("pixel-field");
const art = document.querySelector(".hero-art");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
let cell = 9;
const styles = getComputedStyle(document.documentElement);
const palette = ["navy", "blue", "yellow", "coral", "neon"].map(
  (color) => styles.getPropertyValue(`--signal-${color}`).trim(),
);
const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));

function hash(x, y) {
  let value = Math.imul(x + 17, 374761393) + Math.imul(y + 53, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function colorFor(value) {
  return value < 0.46 ? 0 : value < 0.62 ? 1 : value < 0.78 ? 2 : value >= 0.86 && value < 1.02 ? 4 : 3;
}

// Canvases render at CSS resolution and scale up pixelated, which costs a quarter of the fill on
// high-density screens and looks the same for square cells.
function sizeCanvas(canvas, width, height) {
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  return canvas.getContext("2d");
}

if (field instanceof HTMLCanvasElement) {
  const context = field.getContext("2d");
  if (context) {
    const seed = Math.random() * 1000;
    const safeBlocks = document.querySelectorAll(".hero-statement, .hero-intro");
    const buckets = palette.map(() => []);
    const marquee = document.querySelector("[data-pixel-marquee]");
    const experience = document.getElementById("experience");
    const contactLinks = document.querySelectorAll(".contact-link");
    const interactive = "a, button, input, textarea, select, summary, [role='button'], dialog";
    const mask = document.createElement("canvas");
    const maskContext = mask.getContext("2d", { willReadFrequently: true });
    const waves = [];
    const sparks = [];
    const levelUpCells = [
      "..XX.. XX..XX XXXX.",
      ".XXXX. XX..XX XX.XX",
      "XXXXXX .XXXX. XX.XX",
      "..XX.. ..XX.. XXXX.",
      "..XX.. .XXXX. XX...",
      "..XX.. XX..XX XX...",
      "..XX.. XX..XX XX...",
    ].flatMap((line, row) => [...line].flatMap((mark, col) => (mark === "X" ? [[col, row]] : [])));
    let width = 0, height = 0, columns = 0, rows = 0;
    let heat = new Float32Array(0);
    let glyphs = [], textWidth = 0, textRows = 0, textScroll = 0;
    let x = -100, y = -100, previousX = -100, previousY = -100;
    let lastInput = 0, lastFrame = 0, lastScroll = 0, frameId = 0, time = 0, intro = 0;
    let pressed = false, pressStart = 0, inLevelUp = false;
    let pac = null;
    let overControl = false, drawn = false, tick = 0;
    let ambient = new Float32Array(0), ambientRows = 0, ambientStart = 0;
    let layout = { artTop: 0, artHeight: 0, expTop: 0, expBottom: 0, marqueeTop: 0, marqueeBottom: 0, safes: [], links: [] };

    // Positions are cached in page coordinates so frames never read layout.
    function measure() {
      const scroll = window.scrollY || 0;
      const box = (element) => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top + scroll, bottom: rect.bottom + scroll, width: rect.width };
      };
      const artBox = art ? box(art) : null, expBox = experience ? box(experience) : null;
      const marqueeBox = marquee ? box(marquee) : null;
      layout = {
        artTop: artBox?.top ?? 0, artHeight: artBox ? artBox.bottom - artBox.top : 0,
        expTop: expBox?.top ?? 0, expBottom: expBox?.bottom ?? 0,
        marqueeTop: marqueeBox?.top ?? 0, marqueeBottom: marqueeBox?.bottom ?? 0,
        safes: [...safeBlocks].map(box).filter((rect) => rect.width)
          .map((rect) => [rect.left - 18, rect.top - 12, rect.right + 18, rect.bottom + 12]),
        links: [...contactLinks].map(box),
      };
      ambientStart = Math.ceil(layout.artTop / cell);
      ambientRows = Math.ceil(layout.artHeight / cell);
      ambient = new Float32Array(columns * ambientRows).fill(-1);
    }

    function updateAmbient() {
      const { artTop, artHeight } = layout;
      const fadeStart = artTop + artHeight * 0.78, fadeSpan = artHeight * 0.16, ragged = artHeight * 0.14;
      const span = Math.max(width, 900);
      for (let index = 0; index < ambientRows; index++) {
        const pageRow = ambientStart + index, depth = pageRow * cell, ny = depth / height;
        for (let col = 0; col < columns; col++) {
          // A ragged cutoff from column waves and blocky patches, then a blob-shaped fade.
          const offset = Math.max(0, (Math.sin(col * 0.5 + seed) + Math.sin(col * 0.21 - seed * 1.3)) * 0.16
            + hash(col >> 1, pageRow >> 2) * 0.6 + 0.15);
          const reach = depth + offset * ragged;
          const threshold = reach <= fadeStart ? 0 : Math.min(1, (reach - fadeStart) / fadeSpan);
          const nx = col * cell / span;
          ambient[index * columns + col] = region(nx, ny, time) > threshold && hash(col * 3 + 11, pageRow * 7 + 5) < intro
            ? base(nx, ny, time) + (hash(col, pageRow) - 0.5) * 0.12 + Math.sin(col * 0.6 + pageRow * 0.8 + time * 1.7) * 0.045
            : -1;
        }
      }
    }

    // Layered sines give the long diagonal bands; the skew keeps them from looking ruled.
    function base(nx, ny, tt) {
      nx += Math.sin(ny * 5 + tt * 0.5 + seed) * 0.05;
      ny += Math.cos(nx * 5 - tt * 0.4) * 0.05;
      const value = Math.sin(nx * 5.6 + seed * 1.3 + tt * 0.3) * Math.cos(ny * 4.7 - seed * 0.7 + tt * 0.22)
        + Math.sin((nx * 1.4 + ny * 1.7) * 4.1 - seed + tt * 0.16)
        + Math.sin(ny * 9 + seed * 2.1 + nx * 3) * 0.5 + Math.sin(nx * 13 - seed * 1.7) * 0.28;
      return 0.5 + 0.5 * (value / 2.55);
    }

    function region(nx, ny, tt) {
      return 0.5 + 0.5 * Math.sin(nx * 2.1 + tt * 0.12 + seed * 0.7) * Math.cos(ny * 1.8 - tt * 0.09 + seed * 0.3);
    }

    function buildMarquee() {
      textRows = Math.floor(marquee.clientHeight / cell);
      const font = `700 ${Math.round(textRows * 0.9)}px Arial, sans-serif`;
      maskContext.font = font;
      textWidth = Math.ceil(maskContext.measureText("LET'S TALK!   ").width) + 4;
      mask.width = textWidth; mask.height = textRows;
      maskContext.font = font; maskContext.textBaseline = "middle";
      maskContext.fillText("LET'S TALK!   ", 0, textRows / 2);
      const pixels = maskContext.getImageData(0, 0, textWidth, textRows).data;
      glyphs = [];
      for (let row = 0; row < textRows; row++) for (let col = 0; col < textWidth; col++) {
        if (pixels[(row * textWidth + col) * 4 + 3] > 120) glyphs.push([col, row]);
      }
    }

    function resize() {
      const nextWidth = window.innerWidth;
      // Mobile browser chrome changes innerHeight during a scroll. Keep the canvas stable.
      const nextHeight = finePointer.matches ? window.innerHeight : Math.max(window.innerHeight, window.screen?.height ?? window.innerHeight);
      if (width === nextWidth && height === nextHeight) return;
      width = nextWidth;
      height = nextHeight;
      field.style.height = `${height}px`;
      // Phones get finer cells so the grid keeps its desktop proportions.
      cell = width <= 768 ? 6 : 9;
      columns = Math.ceil(width / cell) + 1;
      rows = Math.ceil(height / cell) + 1;
      heat = new Float32Array(columns * rows);
      sizeCanvas(field, width, height);
      if (marquee) buildMarquee();
      measure();
    }

    function deposit(cx, cy, sigma, amount) {
      const radius = sigma * 3;
      const left = Math.max(0, Math.floor((cx - radius) / cell));
      const right = Math.min(columns - 1, Math.ceil((cx + radius) / cell));
      const top = Math.max(0, Math.floor((cy - radius) / cell));
      const bottom = Math.min(rows - 1, Math.ceil((cy + radius) / cell));
      for (let row = top; row <= bottom; row++) {
        for (let col = left; col <= right; col++) {
          const dx = (col + 0.5) * cell - cx, dy = (row + 0.5) * cell - cy;
          const index = row * columns + col;
          heat[index] = Math.min(1, heat[index] + amount * Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma)));
        }
      }
    }

    function raise(col, row, value) {
      if (col < 0 || row < 0 || col >= columns || row >= rows) return;
      const index = row * columns + col;
      if (value > heat[index]) heat[index] = value;
    }

    // Pac-Man: a chomping wedge on a straight line, with a fresh row after each crossing.
    function stampPac(now, elapsed) {
      const radius = 34;
      if (!pac) pac = { x, start: x, y: clamp(y, 60, height - 60), direction: x < width / 2 ? 1 : -1, born: now };
      pac.x += pac.direction * elapsed * 0.156;
      if (pac.x > width + radius + 12 || pac.x < -radius - 12) {
        pac.direction = Math.random() < 0.5 ? 1 : -1;
        pac.y = 70 + Math.random() * (height - 140);
        pac.x = pac.start = pac.direction > 0 ? -radius : width + radius;
      }
      const pelletRow = Math.round(pac.y / cell);
      for (let n = 1; n * 34 < width + radius * 2; n++) {
        const pelletX = pac.start + pac.direction * n * 34;
        if (pac.direction * (pelletX - pac.x) > radius * 0.7) raise(Math.round(pelletX / cell), pelletRow, 0.72);
      }
      const mouth = 0.05 + 0.6 * Math.abs(Math.sin((now - pac.born) * 0.0096));
      for (let row = Math.floor((pac.y - radius) / cell); row <= Math.ceil((pac.y + radius) / cell); row++) {
        for (let col = Math.floor((pac.x - radius) / cell); col <= Math.ceil((pac.x + radius) / cell); col++) {
          const dx = (col + 0.5) * cell - pac.x, dy = (row + 0.5) * cell - pac.y;
          if (dx * dx + dy * dy > radius * radius) continue;
          if (Math.abs(Math.atan2(dy, dx * pac.direction)) >= mouth) raise(col, row, 0.72);
        }
      }
    }

    // In Experience the pointer becomes an up arrow and XP, stamped along its path so it leaves a trail.
    function stampLevelUp() {
      const distance = Math.hypot(x - previousX, y - previousY);
      const steps = Math.min(20, Math.max(1, Math.round(distance / (cell * 2))));
      for (let step = 1; step <= steps; step++) {
        const part = step / steps;
        const left = Math.round((previousX + (x - previousX) * part) / cell) - 9;
        const top = Math.round((previousY + (y - previousY) * part) / cell) - 3;
        for (const [col, row] of levelUpCells) raise(left + col, top + row, 0.74);
      }
    }

    function popLevelUp(now) {
      for (let i = 0; i < 16; i++) {
        const angle = i / 16 * Math.PI * 2, speed = 7 + hash(i, Math.floor(now)) * 7;
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1 });
      }
    }

    function stampSparks(elapsed) {
      const pace = elapsed / 16.67;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        spark.x += spark.vx * pace; spark.y += spark.vy * pace;
        spark.vx *= Math.pow(0.88, pace); spark.vy *= Math.pow(0.88, pace);
        spark.life -= 0.06 * pace;
        if (spark.life <= 0) sparks.splice(i, 1);
        else deposit(spark.x, spark.y, 6, 0.45 + 0.45 * spark.life);
      }
    }

    // Near the contact links the pointer becomes the reference arrow: a thin shaft aimed at the
    // closest link, a bright band travelling to the tip, and two crisp barbs.
    function nearestLink() {
      let best = null, bestDistance = Infinity;
      const scroll = window.scrollY || 0;
      for (const rect of layout.links) {
        const top = rect.top - scroll, bottom = rect.bottom - scroll;
        if (x < rect.left - 150 || x > rect.right + 150 || y < top - 150 || y > bottom + 150) continue;
        const aimX = Math.min(rect.left + 70, rect.right) - x, aimY = (top + bottom) / 2 - y;
        const distance = Math.hypot(aimX, aimY);
        if (distance < bestDistance) { best = { aimX, aimY, distance }; bestDistance = distance; }
      }
      return best;
    }

    function stampArrow(now, target) {
      const angle = Math.atan2(target.aimY, target.aimX);
      const length = Math.min(130, target.distance - 24), barb = length * 0.4;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const pulse = (now * 0.0009) % 1;
      const steps = Math.round(length / (cell * 0.5));
      for (let step = 0; step <= steps; step++) {
        const part = step / steps;
        raise(Math.round((x + cos * length * part) / cell), Math.round((y + sin * length * part) / cell),
          0.6 + 0.38 * Math.exp(-Math.pow((part - pulse) * 3, 2)));
      }
      for (const side of [-1, 1]) {
        const back = angle + Math.PI + side * 0.62;
        for (let step = 0; step <= 12; step++) {
          raise(Math.round((x + cos * length + Math.cos(back) * barb * step / 12) / cell),
            Math.round((y + sin * length + Math.sin(back) * barb * step / 12) / cell), 0.72);
        }
      }
    }

    function stampWaves(now) {
      for (let i = waves.length - 1; i >= 0; i--) {
        const wave = waves[i];
        const progress = (now - wave.time) / (650 + wave.power * 650);
        if (progress >= 1) { waves.splice(i, 1); continue; }
        const radius = (1 - Math.pow(1 - progress, 2)) * (170 + wave.power * Math.hypot(width, height));
        const thickness = 12 + wave.power * 42;
        const left = Math.max(0, Math.floor((wave.x - radius - thickness) / cell));
        const right = Math.min(columns - 1, Math.ceil((wave.x + radius + thickness) / cell));
        const top = Math.max(0, Math.floor((wave.y - radius - thickness) / cell));
        const bottom = Math.min(rows - 1, Math.ceil((wave.y + radius + thickness) / cell));
        for (let row = top; row <= bottom; row++) {
          for (let col = left; col <= right; col++) {
            const distance = Math.hypot((col + 0.5) * cell - wave.x, (row + 0.5) * cell - wave.y);
            const band = Math.abs(distance - radius) / thickness;
            if (band > 1 || hash(col, row) < progress * 0.25) continue;
            raise(col, row, band < 0.24 && wave.power > 0.2 ? 0.92 : band < 0.65 ? 0.6 : 0.42);
          }
        }
      }
    }

    function stampMarquee(now, scroll) {
      const rectTop = layout.marqueeTop - scroll;
      textScroll += 0.14;
      const offset = Math.floor(textScroll - rectTop / 72);
      const top = Math.round(rectTop / cell);
      for (let repeat = -1; repeat <= Math.ceil(columns / textWidth) + 1; repeat++) {
        for (const [col, row] of glyphs) {
          const value = 0.59 + 0.30 * Math.sin(col * 0.12 + row * 0.2 - now * 0.0009);
          raise(col - (offset % textWidth) + repeat * textWidth, top + row, Math.max(0.34, value / 0.9));
        }
      }
    }

    function frame(now) {
      frameId = 0;
      if (document.hidden || reducedMotion.matches) return;
      frameId = requestAnimationFrame(frame);
      const coarse = !finePointer.matches;
      if (coarse && now - lastScroll > 220 && now - lastFrame < 30) return;
      const elapsed = Math.min(now - (lastFrame || now - 16.67), 40);
      lastFrame = now;
      const scroll = window.scrollY || 0;
      const heroVisible = layout.artTop < scroll + height && layout.artTop + layout.artHeight > scroll;
      const marqueeVisible = marquee && layout.marqueeTop < scroll + height && layout.marqueeBottom > scroll;
      time += elapsed / 1000;
      intro += elapsed / 1000;

      const decay = Math.pow(0.878, elapsed / 16.67);
      let hottest = 0;
      for (let i = 0; i < heat.length; i++) {
        const value = heat[i];
        if (!value) continue;
        const next = value < 0.003 ? 0 : value * decay;
        heat[i] = next;
        if (next > hottest) hottest = next;
      }

      if (x >= 0 && y >= 0) {
        const pageY = y + scroll;
        const idle = now - lastInput > 4500 && !pressed;
        const levelUp = !pressed && experience && pageY >= layout.expTop && pageY <= layout.expBottom;
        const link = !pressed && !idle ? nearestLink() : null;
        if (levelUp && !idle && !inLevelUp) popLevelUp(now);
        inLevelUp = levelUp && !idle;
        if (idle) stampPac(now, elapsed);
        else if (levelUp && !overControl) stampLevelUp();
        else if (levelUp) { /* Stay out of the way of buttons such as Details. */ }
        else if (link && link.distance > 70) stampArrow(now, link);
        else {
          const inField = pageY >= layout.artTop && pageY <= layout.artTop + layout.artHeight;
          const charge = pressed ? clamp((now - pressStart) / 2200) : 0;
          const sigma = ((inField ? 30 : 19) + charge * 74) * cell / 9;
          const distance = Math.hypot(x - previousX, y - previousY);
          const steps = Math.min(48, Math.max(1, Math.round(distance / (cell * 0.8))));
          for (let step = 1; step <= steps; step++) {
            const part = step / steps;
            deposit(previousX + (x - previousX) * part, previousY + (y - previousY) * part,
              sigma, 0.16 * elapsed / 16.67);
          }
        }
      }
      previousX = x; previousY = y;
      if (marqueeVisible) stampMarquee(now, scroll);
      stampSparks(elapsed);
      stampWaves(now);

      // Nothing on screen: skip the whole draw while the page is being read.
      if (!heroVisible && !marqueeVisible && hottest === 0 && x < 0 && !waves.length && !sparks.length) {
        if (drawn) { context.clearRect(0, 0, width, height); drawn = false; }
        return;
      }
      if (heroVisible && tick++ % 2 === 0) updateAmbient();

      for (const bucket of buckets) bucket.length = 0;
      const firstRow = Math.floor(scroll / cell) - 1;
      const safes = heroVisible ? layout.safes : [];
      for (let pageRow = firstRow; pageRow <= firstRow + rows + 1; pageRow++) {
        const top = Math.round(pageRow * cell - scroll), centerY = top + cell * 0.5, pageCenter = pageRow * cell + cell * 0.5;
        const viewRow = Math.floor(centerY / cell);
        if (viewRow < 0 || viewRow >= rows) continue;
        const ambientRow = pageRow - ambientStart;
        const inArt = heroVisible && ambientRow >= 0 && ambientRow < ambientRows;
        for (let col = 0; col < columns; col++) {
          let value = heat[viewRow * columns + col] * 0.9;
          if (inArt) {
            const cloud = ambient[ambientRow * columns + col];
            if (cloud >= 0) value += cloud;
          }
          if (value < 0.30) continue;
          const left = col * cell;
          if (safes.length && safes.some(([a, b, c, d]) => left + 4 >= a && left + 4 <= c && pageCenter >= b && pageCenter <= d)) continue;
          buckets[colorFor(value)].push(left, top);
        }
      }
      context.clearRect(0, 0, width, height);
      const size = cell - 1;
      buckets.forEach((bucket, color) => {
        if (!bucket.length) return;
        context.fillStyle = palette[color];
        for (let i = 0; i < bucket.length; i += 2) context.fillRect(bucket[i], bucket[i + 1], size, size);
      });
      drawn = true;
    }

    function clearPointer() {
      pressed = false; pac = null; inLevelUp = false; x = y = previousX = previousY = -100;
      waves.length = 0; sparks.length = 0;
    }
    function resume() {
      art?.classList.toggle("hero-art--live", !reducedMotion.matches);
      if (!frameId && !document.hidden && !reducedMotion.matches) {
        lastFrame = 0;
        frameId = requestAnimationFrame(frame);
      }
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });
    new ResizeObserver(measure).observe(document.body);
    document.fonts?.ready.then(measure);
    window.addEventListener("load", measure);
    window.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" || !finePointer.matches) return;
      if (x < 0) { previousX = event.clientX; previousY = event.clientY; }
      x = event.clientX; y = event.clientY;
      overControl = event.target instanceof Element && !!event.target.closest(interactive);
      lastInput = performance.now(); pac = null;
    }, { passive: true });
    window.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.pointerType === "touch" || !finePointer.matches) return;
      if (event.target instanceof Element && event.target.closest(interactive)) return;
      x = previousX = event.clientX; y = previousY = event.clientY;
      lastInput = pressStart = performance.now();
      pressed = true; pac = null;
    });
    window.addEventListener("pointerup", () => {
      if (!pressed) return;
      const now = performance.now();
      waves.push({ x, y, time: now, power: clamp((now - pressStart - 140) / 2060) });
      if (waves.length > 5) waves.shift();
      pressed = false; lastInput = now;
    });
    // Touch has no pointer to follow, so a tap sends a small click wave instead.
    window.addEventListener("click", (event) => {
      if (finePointer.matches || (event.target instanceof Element && event.target.closest(interactive))) return;
      waves.push({ x: event.clientX, y: event.clientY, time: performance.now(), power: 0.12 });
      if (waves.length > 5) waves.shift();
    });
    window.addEventListener("pointercancel", clearPointer);
    window.addEventListener("blur", clearPointer);
    window.addEventListener("pointerout", (event) => { if (!event.relatedTarget) clearPointer(); });
    window.addEventListener("scroll", () => { lastScroll = lastInput = performance.now(); pac = null; }, { passive: true });
    document.addEventListener("visibilitychange", resume);
    reducedMotion.addEventListener("change", resume);
    resume();
  }
}

// Footer skyline that builds itself from falling blocks, then blinks out and starts again.
for (const canvas of document.querySelectorAll("[data-pixel-tetris]")) {
  const context = canvas.getContext("2d");
  if (!context) continue;
  const shapes = [
    [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]],
    [[0, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]],
  ];
  let width = 0, height = 0, columns = 0, rows = 0, grid = new Uint8Array(0);
  let piece = null, clearing = 0, visible = false, frameId = 0, lastStep = 0;

  function reset() {
    grid = new Uint8Array(columns * rows);
    for (let col = 0; col < columns; col++) {
      if (hash(col, 3) < 0.3) continue;
      const tall = 1 + Math.floor(hash(col, 7) * rows * 0.58);
      for (let row = rows - 1; row >= rows - tall; row--) grid[row * columns + col] = 1 + Math.floor(hash(col, row) * 5);
    }
    piece = null; clearing = 0;
  }

  function resize() {
    width = canvas.clientWidth; height = canvas.clientHeight;
    columns = Math.ceil(width / cell); rows = Math.ceil(height / cell);
    sizeCanvas(canvas, width, height);
    reset();
    draw();
  }

  function hits(shape, left, top) {
    return shape.some(([dx, dy]) => {
      const col = left + dx, row = top + dy;
      return row >= rows || (row >= 0 && (col < 0 || col >= columns || grid[row * columns + col]));
    });
  }

  function step() {
    if (clearing) { clearing += 0.08; if (clearing >= 1) reset(); return; }
    if (!piece) {
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const span = Math.max(...shape.map(([dx]) => dx));
      piece = { shape, left: Math.floor(Math.random() * (columns - span)), top: -2, color: 1 + Math.floor(Math.random() * 5) };
      return;
    }
    if (!hits(piece.shape, piece.left, piece.top + 1)) { piece.top++; return; }
    let highest = rows;
    for (const [dx, dy] of piece.shape) {
      const row = piece.top + dy;
      if (row >= 0) { grid[row * columns + piece.left + dx] = piece.color; highest = Math.min(highest, row); }
    }
    if (highest <= 1) clearing = 0.01;
    piece = null;
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const color = grid[row * columns + col];
        if (!color || (clearing && hash(col, row) < clearing)) continue;
        context.fillStyle = palette[color - 1];
        context.fillRect(col * cell, row * cell, cell - 1, cell - 1);
      }
    }
    if (!piece) return;
    context.fillStyle = palette[piece.color - 1];
    for (const [dx, dy] of piece.shape) {
      if (piece.top + dy >= 0) context.fillRect((piece.left + dx) * cell, (piece.top + dy) * cell, cell - 1, cell - 1);
    }
  }

  function frame(now) {
    frameId = 0;
    if (!visible || document.hidden || reducedMotion.matches) return;
    frameId = requestAnimationFrame(frame);
    if (now - lastStep < 90) return;
    lastStep = now;
    step();
    draw();
  }
  function resume() {
    if (!frameId && visible && !document.hidden && !reducedMotion.matches) frameId = requestAnimationFrame(frame);
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); }).observe(canvas);
  document.addEventListener("visibilitychange", resume);
  reducedMotion.addEventListener("change", resume);
}

const canvas = document.getElementById("rootSignal");

if (canvas instanceof HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const colors = ["#1c2541", "#3b5bd9", "#f5c518", "#e9502e", "#dfff00"];
  const hash = (x, y) => {
    let n = Math.imul(x + 17, 374761393) + Math.imul(y + 53, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  let width = 0;
  let height = 0;
  let visible = true;
  let frame = 0;
  let last = 0;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;
    draw(0);
  }

  function draw(time) {
    const cell = width < 400 ? 6 : 9;
    const cols = Math.ceil(width / cell);
    const rows = Math.ceil(height / cell);
    const drift = time * 0.0002;
    context.clearRect(0, 0, width, height);

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col / cols;
        const y = row / rows;
        const grain = hash(col, row);
        const wave = Math.sin(x * 10 + y * 5 - drift) * 0.28
          + Math.sin(x * 19 - y * 8 + drift * 0.7) * 0.12
          + Math.sin(x * 5 + drift * 0.5) * 0.17;
        const edge = 0.36 + wave + (grain - 0.5) * 0.15;
        if (y > edge + 0.42 || grain < 0.025) continue;

        const depth = y - edge;
        const color = depth < -0.1 ? colors[0]
          : depth < 0.12 ? colors[1]
          : depth < 0.25 ? colors[2]
          : depth < 0.37 ? colors[3] : colors[4];
        context.fillStyle = color;
        context.fillRect(col * cell, row * cell, cell - 1, cell - 1);
      }
    }
  }

  function tick(now) {
    if (visible && !motion.matches && now - last > 45) {
      draw(now);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
  motion.addEventListener("change", () => draw(0));
  resize();
  frame = requestAnimationFrame(tick);
}

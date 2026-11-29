// Shared wire renderer for the diagram sheets.
// A page defines `const wires = [...]` before loading this file. Each wire has:
//   c:      color key (blue, coral, yellow, navy, lan)
//   pts:    points; "@id:side+off" is a box edge midpoint (side l/r/t/b; off shifts along the edge),
//           ["x", n] / ["y", n] move along one axis to an absolute value,
//           ["x", "@id:side"] / ["y", "@id:side"] move along one axis to that edge point's coordinate
//   join:   true = no end cap (the wire merges into another one)
//   tube:   true = drawn as a hollow pipe, for tunnels
//   ["at", "@a:side", "@b:side"] starts a wire at x of the first edge point and y of the second
//   label:  [text, x, y] centered text, or [text] with vlabel: true to sit beside the first vertical run
const colors = { blue: "var(--blue)", coral: "var(--coral)", yellow: "var(--yellow)", navy: "var(--navy-line)", lan: "var(--muted)" };
const sheetBox = () => document.querySelector(".sheet").getBoundingClientRect();
function box(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error("no box " + id);
  const r = el.getBoundingClientRect(), s = sheetBox();
  return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
}
function edge(spec) {
  const [id, sideRaw] = spec.slice(1).split(":");
  const [side, offRaw] = sideRaw.split("+");
  const off = Number(offRaw || 0), b = box(id);
  return {
    l: [b.x, b.y + b.h / 2 + off], r: [b.x + b.w, b.y + b.h / 2 + off],
    t: [b.x + b.w / 2 + off, b.y], b: [b.x + b.w / 2 + off, b.y + b.h],
  }[side];
}
function draw() {
  const svg = document.getElementById("wires"), ns = "http://www.w3.org/2000/svg";
  svg.innerHTML = "";
  for (const w of wires) {
    const out = []; let cur = null;
    for (const s of w.pts) {
      if (typeof s === "string") { cur = edge(s); out.push(cur); continue; }
      if (s[0] === "at") { cur = [edge(s[1])[0], edge(s[2])[1]]; out.push(cur); continue; }
      const [k, v] = s, n = typeof v === "string" ? edge(v)[k === "x" ? 0 : 1] : v;
      cur = k === "x" ? [n, cur[1]] : [cur[0], n];
      out.push(cur);
    }
    // two edge points that are not aligned get an elbow in the middle
    if (out.length === 2 && Math.abs(out[0][0] - out[1][0]) > 1 && Math.abs(out[0][1] - out[1][1]) > 1) {
      const horizontal = w.pts[0].match(/:[lr]/);
      if (horizontal) { const xm = Math.round((out[0][0] + out[1][0]) / 2); out.splice(1, 0, [xm, out[0][1]], [xm, out[1][1]]); }
      else { const ym = Math.round((out[0][1] + out[1][1]) / 2); out.splice(1, 0, [out[0][0], ym], [out[1][0], ym]); }
    }
    const d = out.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", d); p.setAttribute("stroke", colors[w.c]); p.setAttribute("class", "wire" + (w.dash ? " dash" : "") + (w.tube ? " tube" : ""));
    svg.appendChild(p);
    if (w.tube) {
      const core = document.createElementNS(ns, "path");
      core.setAttribute("d", d); core.setAttribute("stroke", "var(--bg)"); core.setAttribute("class", "wire tube-core");
      svg.appendChild(core);
    }
    if (!w.join) {
      const [ex, ey] = out[out.length - 1], [px, py] = out[out.length - 2];
      const dx = Math.sign(ex - px), dy = Math.sign(ey - py), cap = document.createElementNS(ns, "rect");
      cap.setAttribute("x", dx > 0 ? ex - 8 : dx < 0 ? ex : ex - 4);
      cap.setAttribute("y", dy > 0 ? ey - 8 : dy < 0 ? ey : ey - 4);
      cap.setAttribute("width", 8); cap.setAttribute("height", 8); cap.setAttribute("fill", colors[w.c]);
      svg.appendChild(cap);
    }
    if (w.label) {
      let [text, lx, ly] = w.label;
      const t = document.createElementNS(ns, "text");
      if (w.vlabel) {
        const i = out.findIndex((q, j) => j && Math.abs(q[0] - out[j - 1][0]) < 1);
        const a = out[i - 1], b = out[i];
        lx = a[0] + 10; ly = (a[1] + b[1]) / 2 + 4; t.setAttribute("text-anchor", "start");
      } else t.setAttribute("text-anchor", w.anchor || "middle");
      t.setAttribute("x", lx); t.setAttribute("y", ly); t.setAttribute("class", "wire-label"); t.textContent = text;
      svg.appendChild(t);
    }
  }
}
document.fonts.ready.then(() => { draw(); document.body.dataset.ready = "1"; });

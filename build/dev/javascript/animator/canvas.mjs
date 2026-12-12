// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = packPaths(pathList);
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  ensureRunning();
}

function packPaths(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
    });
  }
  return paths;
}

function ensureRunning() {
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  if (drawing) {
    clock += dt * rate * TENTHS_PER_SECOND;
    clock = clamp(clock, 0, drawing.endClock);
  }
  render();
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
    listenForEraser(canvas);
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing ? drawing.paths : []) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawUpToU(p, u);
    }
  }
  renderCover(w, h);
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  ctx.lineWidth = p.thickness;
  ctx.strokeStyle = p.color;
  ctx.stroke();
}

// ── The cover ────────────────────────────────────────────────────────────────
//
// A drawing's cover function draws a layer that hides the drawing. The viewer
// removes it by dragging an eraser over the canvas, or with an automatic reveal
// (wipe, fade, or peel). The cover is drawn complete, all at once, onto an
// offscreen canvas, with the eraser's strokes cut out of it; each frame, that
// canvas is laid over the drawing, shaped by any reveal in progress.

// { paths } (packed as in setDrawing), or null when the drawing has no cover.
let cover = null;
// The eraser's strokes, in world units so they survive resizing:
// [{ size, pts: [x0, y0, x1, y1, ...] }]. The last one may still be growing.
let erasures = [];
let erasing = false;
// The eraser's width, in world units.
let eraserSize = 60;
// The automatic reveal in progress: { kind, startMs }, or null.
let reveal = null;
// Whether a reveal has finished uncovering the drawing completely.
let revealed = false;
// Where the pointer is over the canvas, in world units, or null.
let pointer = null;
// The cover with the erasures cut out, and a scratch canvas for reveals.
let coverCanvas = null;
let workCanvas = null;
// Whether coverCanvas needs redrawing (the cover, erasures, or size changed).
let coverDirty = true;

const REVEAL_MS = 1500;

// Replace the cover layer with `pathList` (a List(RenderPath)); an empty list
// means no cover. What has been erased stays erased.
export function setCover(pathList) {
  const paths = packPaths(pathList);
  cover = paths.length === 0 ? null : { paths };
  coverDirty = true;
  ensureRunning();
}

// Put the whole cover back: forget the erasures and any reveal.
export function recover() {
  erasures = [];
  erasing = false;
  reveal = null;
  revealed = false;
  coverDirty = true;
}

// Set the eraser's width, in world units.
export function setEraserSize(size) {
  eraserSize = size;
}

// Uncover the drawing automatically: kind is "wipe", "fade", or "peel".
export function startReveal(kind) {
  if (!cover || revealed) return;
  reveal = { kind, startMs: performance.now() };
}

function coverShowing() {
  return cover !== null && !revealed;
}

function toWorld(event) {
  const rect = canvas.getBoundingClientRect();
  return [
    ((event.clientX - rect.left) / rect.width) * 1000 - 500,
    ((event.clientY - rect.top) / rect.height) * 1000 - 500,
  ];
}

function listenForEraser(el) {
  el.addEventListener("pointerdown", (event) => {
    if (!coverShowing()) return;
    event.preventDefault();
    // Keep receiving the stroke's moves even if the pointer leaves the canvas.
    // (Capture can fail for a pointer the browser isn't tracking.)
    try {
      el.setPointerCapture(event.pointerId);
    } catch {}
    erasing = true;
    erasures.push({ size: eraserSize, pts: toWorld(event) });
    coverDirty = true;
  });
  el.addEventListener("pointermove", (event) => {
    pointer = toWorld(event);
    if (erasing) {
      erasures[erasures.length - 1].pts.push(...pointer);
      coverDirty = true;
    }
  });
  const stop = () => {
    erasing = false;
  };
  el.addEventListener("pointerup", stop);
  el.addEventListener("pointercancel", stop);
  el.addEventListener("pointerleave", () => {
    pointer = null;
  });
}

function offscreen(existing, w, h) {
  const c = existing || document.createElement("canvas");
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
    coverDirty = true;
  }
  return c;
}

// Draw the cover, minus the erasures, onto coverCanvas.
function paintCover(w, h) {
  const c = coverCanvas.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, w, h);
  c.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  c.lineCap = "round";
  c.lineJoin = "round";
  for (const p of cover.paths) {
    if (p.pts.length < 4) continue;
    c.beginPath();
    c.moveTo(p.pts[0], p.pts[1]);
    for (let i = 2; i < p.pts.length; i += 2) c.lineTo(p.pts[i], p.pts[i + 1]);
    c.lineWidth = p.thickness;
    c.strokeStyle = p.color;
    c.stroke();
  }
  c.globalCompositeOperation = "destination-out";
  for (const e of erasures) {
    c.beginPath();
    if (e.pts.length === 2) {
      // A single tap erases a dot (a zero-length stroke wouldn't draw).
      c.arc(e.pts[0], e.pts[1], e.size / 2, 0, 2 * Math.PI);
      c.fill();
      continue;
    }
    c.moveTo(e.pts[0], e.pts[1]);
    for (let i = 2; i < e.pts.length; i += 2) c.lineTo(e.pts[i], e.pts[i + 1]);
    c.lineWidth = e.size;
    c.stroke();
  }
  c.globalCompositeOperation = "source-over";
  coverDirty = false;
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function renderCover(w, h) {
  canvas.style.cursor = coverShowing() ? "none" : "";
  canvas.style.touchAction = coverShowing() ? "none" : "";
  if (!coverShowing()) return;
  coverCanvas = offscreen(coverCanvas, w, h);
  if (coverDirty) paintCover(w, h);

  let t = 0;
  if (reveal) {
    t = (performance.now() - reveal.startMs) / REVEAL_MS;
    if (t >= 1) {
      reveal = null;
      revealed = true;
      return;
    }
    t = easeInOut(t);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!reveal) {
    ctx.drawImage(coverCanvas, 0, 0);
  } else if (reveal.kind === "fade") {
    ctx.globalAlpha = 1 - t;
    ctx.drawImage(coverCanvas, 0, 0);
    ctx.globalAlpha = 1;
  } else if (reveal.kind === "wipe") {
    drawWiped(w, h, t);
  } else {
    drawPeeled(w, h, t);
  }
  drawEraserOutline(w, h);
}

// A soft edge sweeps left to right, uncovering everything behind it.
function drawWiped(w, h, t) {
  const work = startWork(w, h);
  const band = w * 0.12;
  const edge = t * (w + band);
  const g = work.createLinearGradient(edge - band, 0, edge, 0);
  g.addColorStop(0, "rgba(0, 0, 0, 1)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  work.globalCompositeOperation = "destination-out";
  work.fillStyle = g;
  work.fillRect(0, 0, w, h);
  work.globalCompositeOperation = "source-over";
  ctx.drawImage(workCanvas, 0, 0);
}

// The bottom-right corner folds back along a diagonal crease that travels to
// the top-left, showing the cover's pale back side, until the cover is gone.
function drawPeeled(w, h, t) {
  // s is how far a point is from the bottom-right corner, measured along the
  // diagonal; everything with s < d has peeled away.
  const k = Math.SQRT1_2;
  const s = ([x, y]) => (w - x + (h - y)) * k;
  const d = t * (w + h) * k;
  const corners = [[0, 0], [w, 0], [w, h], [0, h]];
  const peeled = clipPolygon(corners, (pt) => d - s(pt));
  // The flap is the peeled part folded over the crease: each point moves
  // toward the top-left by twice its distance from the crease.
  const flap = peeled.map((pt) => {
    const m = 2 * (d - s(pt)) * k;
    return [pt[0] - m, pt[1] - m];
  });

  const work = startWork(w, h);
  work.globalCompositeOperation = "destination-out";
  fillPolygon(work, peeled, "#000");
  work.globalCompositeOperation = "source-over";
  ctx.drawImage(workCanvas, 0, 0);

  if (flap.length >= 3) {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 6;
    // Shaded at the crease, lighter toward the flap's tip (the folded-over
    // corner, which lands twice as far along the diagonal as the crease).
    const g = ctx.createLinearGradient(
      w - d * k,
      h - d * k,
      w - 2 * d * k,
      h - 2 * d * k,
    );
    g.addColorStop(0, "#cfc7b2");
    g.addColorStop(1, "#f7f2e6");
    fillPolygon(ctx, flap, g);
    ctx.restore();
  }
}

function startWork(w, h) {
  workCanvas = offscreen(workCanvas, w, h);
  const work = workCanvas.getContext("2d");
  work.setTransform(1, 0, 0, 1, 0, 0);
  work.clearRect(0, 0, w, h);
  work.drawImage(coverCanvas, 0, 0);
  return work;
}

// The part of a convex polygon where inside(point) >= 0 (Sutherland-Hodgman
// against one straight edge, where inside is linear).
function clipPolygon(points, inside) {
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const fa = inside(a);
    const fb = inside(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) {
      const r = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]);
    }
  }
  return out;
}

function fillPolygon(c, points, style) {
  if (points.length < 3) return;
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) c.lineTo(x, y);
  c.closePath();
  c.fillStyle = style;
  c.fill();
}

// A ring the size of the eraser where the pointer is, light with a dark edge so
// it shows on any cover.
function drawEraserOutline(w, h) {
  if (!pointer || reveal) return;
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.beginPath();
  ctx.arc(pointer[0], pointer[1], eraserSize / 2, 0, 2 * Math.PI);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.6)";
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
  ctx.stroke();
}


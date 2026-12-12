//// Convert each shape into a list of points called a RenderPath.

import shape.{type Path, type Point, ColorLine, Line}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

// ── The cover (canvas.mjs) ────────────────────────────────────────────────────

/// Replace the layer that hides the drawing, which is drawn complete over it;
/// an empty list means no cover. What the eraser has removed stays removed.
/// Dragging over the canvas erases the cover.
@external(javascript, "./canvas.mjs", "setCover")
pub fn set_cover(paths: List(RenderPath)) -> Nil

/// Put the whole cover back, undoing the eraser and any reveal.
@external(javascript, "./canvas.mjs", "recover")
pub fn recover() -> Nil

/// Set the eraser's width, in the same units as path thickness.
@external(javascript, "./canvas.mjs", "setEraserSize")
pub fn set_eraser_size(size: Float) -> Nil

/// Uncover the drawing automatically, over about 1.5 seconds: kind is "wipe",
/// "fade", or "peel".
@external(javascript, "./canvas.mjs", "startReveal")
pub fn start_reveal(kind: String) -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  case path.shape {
    Line(a, b) ->
      RenderPath([a, b], path.thickness, color, path.start, path.end)
    // A ColorLine ignores the default colour for its own.
    ColorLine(a, b, own) ->
      RenderPath([a, b], path.thickness, own, path.start, path.end)
  }
}

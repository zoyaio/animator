//// Drawing a program: call its draw function on the shape slider's value and
//// convert the list it returns into the Paths the animator renders.
////
//// The user's integers become the Float fields the geometry needs.

import errors.{type EvalError, BadDrawing, PathLimit}
import evaluator.{type GlobalFrame, type Value, VData, VInt, VList}
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import limits
import mutable_dict
import shape.{type Path, type Point, type Shape, ColorLine, Line, Path, Point}

/// Call the program's draw function on shape_slider, returning its list of
/// paths or the evaluation error, so the app can show failures.
pub fn try_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(List(Path), EvalError) {
  case evaluator.run("draw", [VInt(shape_slider)], global) {
    Ok(VList(items)) ->
      // The step allowance bounds what evaluation can build, but the
      // renderer redraws every path each frame, so a finished drawing is
      // also capped.
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False -> list.try_map(items, to_path)
      }
    Ok(_) -> Error(BadDrawing("return value of draw is not a list"))
    Error(err) -> Error(err)
  }
}

/// Call the program's cover function on shape_slider, if it has one, returning
/// the paths of the layer that hides the drawing. Ok(None) means the program
/// defines no cover, so nothing hides the drawing.
pub fn try_cover(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(Option(List(Path)), EvalError) {
  case mutable_dict.get(global, "cover") {
    Error(Nil) -> Ok(None)
    Ok(_) ->
      case evaluator.run("cover", [VInt(shape_slider)], global) {
        Ok(VList(items)) ->
          case list.length(items) > limits.path_limit {
            True -> Error(PathLimit)
            False -> list.try_map(items, to_path) |> result.map(Some)
          }
        Ok(_) -> Error(BadDrawing("return value of cover is not a list"))
        Error(err) -> Error(err)
      }
  }
}

fn to_path(v: Value) -> Result(Path, EvalError) {
  case v {
    VData("Path", [shape, VInt(start), VInt(end), VInt(thickness)]) -> {
      use s <- result.try(to_shape(shape))
      Ok(Path(
        s,
        int.to_float(start),
        int.to_float(end),
        int.to_float(thickness),
      ))
    }
    _ -> Error(BadDrawing("some element is not a well-formed path"))
  }
}

fn to_shape(v: Value) -> Result(Shape, EvalError) {
  case v {
    VData("Line", [start, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(Line(a, b))
    }
    VData("ColorLine", [start, end, color]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      use c <- result.try(to_color(color))
      Ok(ColorLine(a, b, c))
    }
    _ -> Error(BadDrawing("a Path's shape must be a recognized shape"))
  }
}

// An Rgb(r, g, b) as the CSS colour "rgb(r, g, b)". Each part must be in
// [0, 255].
fn to_color(v: Value) -> Result(String, EvalError) {
  case v {
    VData("Rgb", [VInt(r), VInt(g), VInt(b)]) ->
      case list.all([r, g, b], fn(n) { n >= 0 && n <= 255 }) {
        True ->
          Ok(
            "rgb("
            <> int.to_string(r)
            <> ", "
            <> int.to_string(g)
            <> ", "
            <> int.to_string(b)
            <> ")",
          )
        False -> Error(BadDrawing("each part of an Rgb must be in [0, 255]"))
      }
    _ -> Error(BadDrawing("a ColorLine's color must be an Rgb(r, g, b)"))
  }
}

fn to_point(v: Value) -> Result(Point, EvalError) {
  case v {
    VData("Point", [VInt(x), VInt(y)]) ->
      Ok(Point(int.to_float(x), int.to_float(y)))
    _ -> Error(BadDrawing("expected a Point"))
  }
}

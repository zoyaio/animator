//// Ready-made cover functions, which the cover menu adds to a drawing's code,
//// and the code edit that adds one: replacing the drawing's own cover function
//// if it has one, or adding the template at the end if it doesn't.

import glance
import gleam/bit_array
import gleam/list
import gleam/result
import gleam/string

/// A plain grey scratch card, with a faint shine across it.
pub const grey_card =
  "fn cover(shape_slider: Int) -> List(Path) {
  let card =
    list.map([-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500], fn(y) {
      Path(ColorLine(Point(-520, y), Point(520, y), Rgb(150, 150, 158)), 0, 0, 120)
    })
  let shine =
    list.map([-900, -650, -400, -150, 100, 350], fn(x) {
      Path(ColorLine(Point(x, 520), Point(x + 450, -520), Rgb(170, 170, 178)), 0, 0, 16)
    })
  list.append(card, shine)
}
"

/// Red wrapping paper with pale stripes, a gold ribbon, and a bow.
pub const gift_wrap =
  "fn cover(shape_slider: Int) -> List(Path) {
  let red = Rgb(196, 30, 52)
  let gold = Rgb(242, 190, 64)
  let dark_gold = Rgb(214, 150, 34)
  let paper =
    list.map([-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500], fn(y) {
      Path(ColorLine(Point(-520, y), Point(520, y), red), 0, 0, 120)
    })
  let stripes =
    list.map(
      [-1520, -1400, -1280, -1160, -1040, -920, -800, -680, -560, -440, -320, -200, -80, 40, 160, 280, 400],
      fn(x) {
        Path(ColorLine(Point(x, 520), Point(x + 1040, -520), Rgb(250, 228, 232)), 0, 0, 12)
      },
    )
  let ribbon = [
    Path(ColorLine(Point(0, -520), Point(0, 520), gold), 0, 0, 80),
    Path(ColorLine(Point(-520, 0), Point(520, 0), gold), 0, 0, 80),
  ]
  let bow_line = fn(x1, y1, x2, y2, thickness) {
    Path(ColorLine(Point(x1, y1), Point(x2, y2), dark_gold), 0, 0, thickness)
  }
  let bow = [
    bow_line(0, 0, -160, -100, 28),
    bow_line(-160, -100, -160, 40, 28),
    bow_line(-160, 40, 0, 0, 28),
    bow_line(0, 0, 160, -100, 28),
    bow_line(160, -100, 160, 40, 28),
    bow_line(160, 40, 0, 0, 28),
    bow_line(0, 0, -80, 170, 30),
    bow_line(0, 0, 80, 170, 30),
    bow_line(-20, -5, 20, -5, 56),
  ]
  list.flatten([paper, stripes, ribbon, bow])
}
"

/// Snow piled over the drawing: pale bands, rounded drifts, and snowflakes.
pub const snow_drift =
  "fn cover(shape_slider: Int) -> List(Path) {
  let snow =
    list.map([-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500], fn(y) {
      let depth = y + 500
      let color = Rgb(196 + depth / 20, 216 + depth / 30, 238 + depth / 60)
      Path(ColorLine(Point(-520, y), Point(520, y), color), 0, 0, 120)
    })
  let drifts =
    list.map(
      [Point(-360, 250), Point(40, 330), Point(380, 230), Point(-180, 430), Point(300, 450)],
      fn(p) {
        Path(ColorLine(Point(p.x - 170, p.y), Point(p.x + 170, p.y), Rgb(252, 253, 255)), 0, 0, 180)
      },
    )
  let flake = fn(p) {
    let white = Rgb(255, 255, 255)
    [
      Path(ColorLine(Point(p.x - 16, p.y), Point(p.x + 16, p.y), white), 0, 0, 5),
      Path(ColorLine(Point(p.x - 8, p.y - 14), Point(p.x + 8, p.y + 14), white), 0, 0, 5),
      Path(ColorLine(Point(p.x - 8, p.y + 14), Point(p.x + 8, p.y - 14), white), 0, 0, 5),
    ]
  }
  let flakes =
    list.flatten(list.map(
      [
        Point(-400, -380), Point(-150, -300), Point(120, -420), Point(350, -330),
        Point(-300, -150), Point(0, -180), Point(260, -120), Point(-420, 40),
        Point(-80, 20), Point(200, 60), Point(420, -20), Point(-220, -440),
      ],
      flake,
    ))
  list.flatten([snow, drifts, flakes])
}
"

/// The cover menu's templates: #(value, label, source).
pub const templates = [
  #("grey", "grey scratch card", grey_card),
  #("gift", "gift wrap", gift_wrap),
  #("snow", "snow drift", snow_drift),
]

/// The source of the template with this value, if there is one.
pub fn template(value: String) -> Result(String, Nil) {
  list.find_map(templates, fn(t) {
    case t.0 == value {
      True -> Ok(t.2)
      False -> Error(Nil)
    }
  })
}

/// Whether source has a cover function. Code that doesn't parse counts as
/// having one if the text "fn cover(" appears in it.
pub fn has_cover(source: String) -> Bool {
  case cover_span(source) {
    Ok(Ok(_)) -> True
    Ok(Error(Nil)) -> False
    Error(Nil) -> string.contains(source, "fn cover(")
  }
}

/// source with its cover function replaced by template, or with template added
/// at the end if it has none. An Error if source doesn't parse but seems to
/// have a cover function, since then there's no telling where it ends.
pub fn with_cover(source: String, template: String) -> Result(String, Nil) {
  let template = string.trim_end(template)
  case cover_span(source) {
    Ok(Ok(span)) -> {
      let bytes = bit_array.from_string(source)
      let size = bit_array.byte_size(bytes)
      use before <- result.try(bit_array.slice(bytes, 0, span.start))
      use after <- result.try(bit_array.slice(bytes, span.end, size - span.end))
      use before <- result.try(bit_array.to_string(before))
      use after <- result.try(bit_array.to_string(after))
      Ok(before <> template <> after)
    }
    Ok(Error(Nil)) -> Ok(string.trim_end(source) <> "\n\n" <> template <> "\n")
    Error(Nil) ->
      case string.contains(source, "fn cover(") {
        True -> Error(Nil)
        False -> Ok(string.trim_end(source) <> "\n\n" <> template <> "\n")
      }
  }
}

/// source without its cover function (and the blank lines around it). An
/// Error if it has none, or if it doesn't parse, since then there's no telling
/// where the cover function ends.
pub fn without_cover(source: String) -> Result(String, Nil) {
  case cover_span(source) {
    Ok(Ok(span)) -> {
      let bytes = bit_array.from_string(source)
      let size = bit_array.byte_size(bytes)
      use before <- result.try(bit_array.slice(bytes, 0, span.start))
      use after <- result.try(bit_array.slice(bytes, span.end, size - span.end))
      use before <- result.try(bit_array.to_string(before))
      use after <- result.try(bit_array.to_string(after))
      let after = string.trim(after)
      case after {
        "" -> Ok(string.trim_end(before) <> "\n")
        _ -> Ok(string.trim_end(before) <> "\n\n" <> after <> "\n")
      }
    }
    _ -> Error(Nil)
  }
}

// Where source's cover function is, as a byte span: Ok(Error(Nil)) if it has
// none, and Error(Nil) if source doesn't parse.
fn cover_span(source: String) -> Result(Result(glance.Span, Nil), Nil) {
  use module <- result.map(glance.module(source) |> result.replace_error(Nil))
  list.find_map(module.functions, fn(def) {
    case def.definition.name == "cover" {
      True -> Ok(def.definition.location)
      False -> Error(Nil)
    }
  })
}

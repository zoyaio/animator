//# sourceMappingURL=covers.mjs.map
import * as $glance from "../glance/glance.mjs";
import * as $bit_array from "../gleam_stdlib/gleam/bit_array.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";

/**
 * Snow piled over the drawing: pale bands, rounded drifts, and snowflakes.
 */
export const snow_drift = "fn cover(shape_slider: Int) -> List(Path) {\n  let snow =\n    list.map([-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500], fn(y) {\n      let depth = y + 500\n      let color = Rgb(196 + depth / 20, 216 + depth / 30, 238 + depth / 60)\n      Path(ColorLine(Point(-520, y), Point(520, y), color), 0, 0, 120)\n    })\n  let drifts =\n    list.map(\n      [Point(-360, 250), Point(40, 330), Point(380, 230), Point(-180, 430), Point(300, 450)],\n      fn(p) {\n        Path(ColorLine(Point(p.x - 170, p.y), Point(p.x + 170, p.y), Rgb(252, 253, 255)), 0, 0, 180)\n      },\n    )\n  let flake = fn(p) {\n    let white = Rgb(255, 255, 255)\n    [\n      Path(ColorLine(Point(p.x - 16, p.y), Point(p.x + 16, p.y), white), 0, 0, 5),\n      Path(ColorLine(Point(p.x - 8, p.y - 14), Point(p.x + 8, p.y + 14), white), 0, 0, 5),\n      Path(ColorLine(Point(p.x - 8, p.y + 14), Point(p.x + 8, p.y - 14), white), 0, 0, 5),\n    ]\n  }\n  let flakes =\n    list.flatten(list.map(\n      [\n        Point(-400, -380), Point(-150, -300), Point(120, -420), Point(350, -330),\n        Point(-300, -150), Point(0, -180), Point(260, -120), Point(-420, 40),\n        Point(-80, 20), Point(200, 60), Point(420, -20), Point(-220, -440),\n      ],\n      flake,\n    ))\n  list.flatten([snow, drifts, flakes])\n}\n";

/**
 * Red wrapping paper with pale stripes, a gold ribbon, and a bow.
 */
export const gift_wrap = "fn cover(shape_slider: Int) -> List(Path) {\n  let red = Rgb(196, 30, 52)\n  let gold = Rgb(242, 190, 64)\n  let dark_gold = Rgb(214, 150, 34)\n  let paper =\n    list.map([-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500], fn(y) {\n      Path(ColorLine(Point(-520, y), Point(520, y), red), 0, 0, 120)\n    })\n  let stripes =\n    list.map(\n      [-1520, -1400, -1280, -1160, -1040, -920, -800, -680, -560, -440, -320, -200, -80, 40, 160, 280, 400],\n      fn(x) {\n        Path(ColorLine(Point(x, 520), Point(x + 1040, -520), Rgb(250, 228, 232)), 0, 0, 12)\n      },\n    )\n  let ribbon = [\n    Path(ColorLine(Point(0, -520), Point(0, 520), gold), 0, 0, 80),\n    Path(ColorLine(Point(-520, 0), Point(520, 0), gold), 0, 0, 80),\n  ]\n  let bow_line = fn(x1, y1, x2, y2, thickness) {\n    Path(ColorLine(Point(x1, y1), Point(x2, y2), dark_gold), 0, 0, thickness)\n  }\n  let bow = [\n    bow_line(0, 0, -160, -100, 28),\n    bow_line(-160, -100, -160, 40, 28),\n    bow_line(-160, 40, 0, 0, 28),\n    bow_line(0, 0, 160, -100, 28),\n    bow_line(160, -100, 160, 40, 28),\n    bow_line(160, 40, 0, 0, 28),\n    bow_line(0, 0, -80, 170, 30),\n    bow_line(0, 0, 80, 170, 30),\n    bow_line(-20, -5, 20, -5, 56),\n  ]\n  list.flatten([paper, stripes, ribbon, bow])\n}\n";

/**
 * A plain grey scratch card, with a faint shine across it.
 */
export const grey_card = "fn cover(shape_slider: Int) -> List(Path) {\n  let card =\n    list.map([-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500], fn(y) {\n      Path(ColorLine(Point(-520, y), Point(520, y), Rgb(150, 150, 158)), 0, 0, 120)\n    })\n  let shine =\n    list.map([-900, -650, -400, -150, 100, 350], fn(x) {\n      Path(ColorLine(Point(x, 520), Point(x + 450, -520), Rgb(170, 170, 178)), 0, 0, 16)\n    })\n  list.append(card, shine)\n}\n";

/**
 * The cover menu's templates: #(value, label, source).
 */
export const templates = /* @__PURE__ */ listPrepend(
  ["grey", "grey scratch card", grey_card],
  listPrepend(
    ["gift", "gift wrap", gift_wrap],
    listPrepend(["snow", "snow drift", snow_drift], $List$Empty$const),
  ),
);

/**
 * The source of the template with this value, if there is one.
 */
export function template(value) {
  return $list.find_map(
    templates,
    (t) => {
      let $ = t[0] === value;
      if ($) {
        return new Ok(t[2]);
      } else {
        return new Error(undefined);
      }
    },
  );
}

function cover_span(source) {
  return $result.map(
    (() => {
      let _pipe = $glance.module(source);
      return $result.replace_error(_pipe, undefined);
    })(),
    (module) => {
      return $list.find_map(
        module.functions,
        (def) => {
          let $ = def.definition.name === "cover";
          if ($) {
            return new Ok(def.definition.location);
          } else {
            return new Error(undefined);
          }
        },
      );
    },
  );
}

/**
 * Whether source has a cover function. Code that doesn't parse counts as
 * having one if the text "fn cover(" appears in it.
 */
export function has_cover(source) {
  let $ = cover_span(source);
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof Ok) {
      return true;
    } else {
      return false;
    }
  } else {
    return $string.contains(source, "fn cover(");
  }
}

/**
 * source with its cover function replaced by template, or with template added
 * at the end if it has none. An Error if source doesn't parse but seems to
 * have a cover function, since then there's no telling where it ends.
 */
export function with_cover(source, template) {
  let template$1 = $string.trim_end(template);
  let $ = cover_span(source);
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof Ok) {
      let span = $1[0];
      let bytes = $bit_array.from_string(source);
      let size = $bit_array.byte_size(bytes);
      return $result.try$(
        $bit_array.slice(bytes, 0, span.start),
        (before) => {
          return $result.try$(
            $bit_array.slice(bytes, span.end, size - span.end),
            (after) => {
              return $result.try$(
                $bit_array.to_string(before),
                (before) => {
                  return $result.try$(
                    $bit_array.to_string(after),
                    (after) => { return new Ok((before + template$1) + after); },
                  );
                },
              );
            },
          );
        },
      );
    } else {
      return new Ok((($string.trim_end(source) + "\n\n") + template$1) + "\n");
    }
  } else {
    let $1 = $string.contains(source, "fn cover(");
    if ($1) {
      return new Error(undefined);
    } else {
      return new Ok((($string.trim_end(source) + "\n\n") + template$1) + "\n");
    }
  }
}

/**
 * source without its cover function (and the blank lines around it). An
 * Error if it has none, or if it doesn't parse, since then there's no telling
 * where the cover function ends.
 */
export function without_cover(source) {
  let $ = cover_span(source);
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof Ok) {
      let span = $1[0];
      let bytes = $bit_array.from_string(source);
      let size = $bit_array.byte_size(bytes);
      return $result.try$(
        $bit_array.slice(bytes, 0, span.start),
        (before) => {
          return $result.try$(
            $bit_array.slice(bytes, span.end, size - span.end),
            (after) => {
              return $result.try$(
                $bit_array.to_string(before),
                (before) => {
                  return $result.try$(
                    $bit_array.to_string(after),
                    (after) => {
                      let after$1 = $string.trim(after);
                      if (after$1 === "") {
                        return new Ok($string.trim_end(before) + "\n");
                      } else {
                        return new Ok(
                          (($string.trim_end(before) + "\n\n") + after$1) + "\n",
                        );
                      }
                    },
                  );
                },
              );
            },
          );
        },
      );
    } else {
      return new Error(undefined);
    }
  } else {
    return new Error(undefined);
  }
}

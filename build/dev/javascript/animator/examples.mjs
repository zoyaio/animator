//# sourceMappingURL=examples.mjs.map
import * as $covers from "./covers.mjs";
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "color_fan",
            "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [\n      Path(ColorLine(start, Point(n * 10, 200), Rgb(255 - n * 6, 80 + n * 4, 60 + n * 6)), 0, 30, 3),\n      ..fan(n - 1, start)\n    ]\n    False -> []\n  }\n}\n",
          ],
          listPrepend(
            [
              "present",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let ends = [\n    Point(0, -400), Point(150, -370), Point(283, -283), Point(370, -150),\n    Point(400, 0), Point(370, 150), Point(283, 283), Point(150, 370),\n    Point(0, 400), Point(-150, 370), Point(-283, 283), Point(-370, 150),\n    Point(-400, 0), Point(-370, -150), Point(-283, -283), Point(-150, -370),\n  ]\n  list.map(ends, fn(p) {\n    Path(ColorLine(Point(0, 0), p, Rgb(155 + p.x / 4, 155 + p.y / 4, 200)), 0, 20, 8)\n  })\n}\n\n" + $covers.gift_wrap,
            ],
            listPrepend(
              [
                "scratch_card",
                "fn draw(shape_slider: Int) -> List(Path) {\n  squares(8)\n}\n\nfn squares(n: Int) -> List(Path) {\n  case n == 0 {\n    True -> []\n    False -> {\n      let r = n * 50\n      let c = Rgb(255 - n * 25, 60 + n * 20, 120 + n * 15)\n      list.append(\n        [\n          Path(ColorLine(Point(0 - r, 0 - r), Point(r, 0 - r), c), 0, 0, 14),\n          Path(ColorLine(Point(r, 0 - r), Point(r, r), c), 0, 0, 14),\n          Path(ColorLine(Point(r, r), Point(0 - r, r), c), 0, 0, 14),\n          Path(ColorLine(Point(0 - r, r), Point(0 - r, 0 - r), c), 0, 0, 14),\n        ],\n        squares(n - 1),\n      )\n    }\n  }\n}\n\n" + $covers.grey_card,
              ],
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  ),
);

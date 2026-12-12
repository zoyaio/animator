//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

import covers

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  #(
    "color_fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [
      Path(ColorLine(start, Point(n * 10, 200), Rgb(255 - n * 6, 80 + n * 4, 60 + n * 6)), 0, 30, 3),
      ..fan(n - 1, start)
    ]
    False -> []
  }
}
",
  ),
  #("present", "fn draw(shape_slider: Int) -> List(Path) {
  let ends = [
    Point(0, -400), Point(150, -370), Point(283, -283), Point(370, -150),
    Point(400, 0), Point(370, 150), Point(283, 283), Point(150, 370),
    Point(0, 400), Point(-150, 370), Point(-283, 283), Point(-370, 150),
    Point(-400, 0), Point(-370, -150), Point(-283, -283), Point(-150, -370),
  ]
  list.map(ends, fn(p) {
    Path(ColorLine(Point(0, 0), p, Rgb(155 + p.x / 4, 155 + p.y / 4, 200)), 0, 20, 8)
  })
}

" <> covers.gift_wrap),
  #("scratch_card", "fn draw(shape_slider: Int) -> List(Path) {
  squares(8)
}

fn squares(n: Int) -> List(Path) {
  case n == 0 {
    True -> []
    False -> {
      let r = n * 50
      let c = Rgb(255 - n * 25, 60 + n * 20, 120 + n * 15)
      list.append(
        [
          Path(ColorLine(Point(0 - r, 0 - r), Point(r, 0 - r), c), 0, 0, 14),
          Path(ColorLine(Point(r, 0 - r), Point(r, r), c), 0, 0, 14),
          Path(ColorLine(Point(r, r), Point(0 - r, r), c), 0, 0, 14),
          Path(ColorLine(Point(0 - r, r), Point(0 - r, 0 - r), c), 0, 0, 14),
        ],
        squares(n - 1),
      )
    }
  }
}

" <> covers.grey_card),
]

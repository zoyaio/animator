//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.
////
//// The library lives in localStorage under two kinds of keys:
////
//// - index_key holds JSON naming every drawing, in menu order, and the one
////   that's open: {"open": "tree", "names": ["fan", "tree"]}.
//// - Each drawing's source is stored exactly as written, under source_key(name).
////   Storing it as plain text (not inside JSON, which escapes newlines and
////   quotes) keeps what the user typed findable as-is.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result
import gleam/string

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

/// Ask the user a yes-or-no question in a browser dialog: True means they
/// chose OK.
@external(javascript, "./data_ffi.mjs", "confirmAction")
pub fn confirm(message: String) -> Bool

// ── The library ───────────────────────────────────────────────────────────────

/// Every saved drawing as #(name, source), in menu order, and the name of the
/// one that's open, which is always one of them.
pub type Library {
  Library(open: String, drawings: List(#(String, String)))
}

/// The code a new drawing starts with: a draw function that draws one line.
pub const starter_code =
  "fn draw(shape_slider: Int) -> List(Path) {
  [Path(Line(Point(-200, 0), Point(200, 0)), 0, 10, 3)]
}
"

const index_key = "animator:library"

fn source_key(name: String) -> String {
  "animator:drawing:" <> name
}

/// The library of examples.all, with the first one open.
pub fn examples_library() -> Library {
  let assert [#(first, _), ..] = examples.all
  Library(open: first, drawings: examples.all)
}

/// The library saved in localStorage, or the examples if none is saved (or
/// what's saved can't be read). The examples are saved right away, so that
/// later saves of single drawings have an index to belong to. Examples added
/// since the library was saved join it at the end; any drawing with the same
/// name is kept as it is.
pub fn load() -> Library {
  case load_saved() {
    Ok(library) -> {
      let missing =
        list.filter(examples.all, fn(example) {
          list.key_find(library.drawings, example.0) |> result.is_error
        })
      case missing {
        [] -> library
        _ -> {
          let library =
            Library(..library, drawings: list.append(library.drawings, missing))
          list.each(missing, fn(d) { storage_set(source_key(d.0), d.1) })
          save_index(library)
          library
        }
      }
    }
    Error(Nil) -> {
      let library = examples_library()
      save_all(library)
      library
    }
  }
}

fn load_saved() -> Result(Library, Nil) {
  use text <- result.try(storage_get(index_key))
  use #(open, names) <- result.try(
    json.parse(from: text, using: index_decoder())
    |> result.replace_error(Nil),
  )
  // A drawing whose source has gone missing is left out.
  let drawings =
    list.filter_map(names, fn(name) {
      storage_get(source_key(name))
      |> result.map(fn(source) { #(name, source) })
    })
  case drawings, list.key_find(drawings, open) {
    [], _ -> Error(Nil)
    _, Ok(_) -> Ok(Library(open:, drawings:))
    [#(first, _), ..], Error(Nil) -> Ok(Library(open: first, drawings:))
  }
}

fn index_decoder() -> decode.Decoder(#(String, List(String))) {
  use open <- decode.field("open", decode.string)
  use names <- decode.field("names", decode.list(decode.string))
  decode.success(#(open, names))
}

/// Save the whole library: its index and every drawing's source.
pub fn save_all(library: Library) -> Nil {
  list.each(library.drawings, fn(drawing) {
    storage_set(source_key(drawing.0), drawing.1)
  })
  save_index(library)
}

/// Save which drawings there are and which one is open.
pub fn save_index(library: Library) -> Nil {
  json.object([
    #("open", json.string(library.open)),
    #(
      "names",
      json.array(list.map(library.drawings, fn(d) { d.0 }), json.string),
    ),
  ])
  |> json.to_string
  |> storage_set(index_key, _)
}

/// Save the open drawing's source.
pub fn save_open_source(library: Library) -> Nil {
  storage_set(source_key(library.open), open_source(library))
}

/// The source of the open drawing.
pub fn open_source(library: Library) -> String {
  list.key_find(library.drawings, library.open) |> result.unwrap("")
}

/// Every drawing's name, in menu order.
pub fn names(library: Library) -> List(String) {
  list.map(library.drawings, fn(d) { d.0 })
}

/// Replace the open drawing's source.
pub fn set_open_source(library: Library, source: String) -> Library {
  Library(
    ..library,
    drawings: list.key_set(library.drawings, library.open, source),
  )
}

/// Open the drawing called name, if there is one.
pub fn open(library: Library, name: String) -> Result(Library, Nil) {
  list.key_find(library.drawings, name)
  |> result.replace(Library(..library, open: name))
}

/// Add a drawing called name (with surrounding spaces trimmed), starting from
/// starter_code, and open it. An Error if the name is blank or already taken.
pub fn add(library: Library, name: String) -> Result(Library, Nil) {
  let name = string.trim(name)
  case name == "" || list.key_find(library.drawings, name) |> result.is_ok {
    True -> Error(Nil)
    False ->
      Ok(Library(
        open: name,
        drawings: list.append(library.drawings, [#(name, starter_code)]),
      ))
  }
}

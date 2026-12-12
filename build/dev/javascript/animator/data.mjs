//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
  confirmAction as confirm,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";

export { confirm, prompt_drawing_name, storage_get, storage_set };

const FILEPATH = "src\\data.gleam";

export class Library extends $CustomType {
  constructor(open, drawings) {
    super();
    this.open = open;
    this.drawings = drawings;
  }
}
export const Library$Library = (open, drawings) => new Library(open, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$open = (value) => value.open;
export const Library$Library$0 = (value) => value.open;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const index_key = "animator:library";

/**
 * The code a new drawing starts with: a draw function that draws one line.
 */
export const starter_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(-200, 0), Point(200, 0)), 0, 10, 3)]\n}\n";

function source_key(name) {
  return "animator:drawing:" + name;
}

/**
 * The library of examples.all, with the first one open.
 */
export function examples_library() {
  let $ = $examples.all;
  let first;
  if ($ instanceof $Empty) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "data",
      65,
      "examples_library",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 2678,
        end: 2721,
        pattern_start: 2689,
        pattern_end: 2706
      }
    )
  } else {
    first = $.head[0];
  }
  return new Library(first, $examples.all);
}

/**
 * Save which drawings there are and which one is open.
 */
export function save_index(library) {
  let _pipe = $json.object(
    listPrepend(
      ["open", $json.string(library.open)],
      listPrepend(
        [
          "names",
          $json.array(
            $list.map(library.drawings, (d) => { return d[0]; }),
            $json.string,
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(index_key, _capture); })(_pipe$1);
}

/**
 * Save the whole library: its index and every drawing's source.
 */
export function save_all(library) {
  $list.each(
    library.drawings,
    (drawing) => { return storage_set(source_key(drawing[0]), drawing[1]); },
  );
  return save_index(library);
}

function index_decoder() {
  return $decode.field(
    "open",
    $decode.string,
    (open) => {
      return $decode.field(
        "names",
        $decode.list($decode.string),
        (names) => { return $decode.success([open, names]); },
      );
    },
  );
}

function load_saved() {
  return $result.try$(
    storage_get(index_key),
    (text) => {
      return $result.try$(
        (() => {
          let _pipe = $json.parse(text, index_decoder());
          return $result.replace_error(_pipe, undefined);
        })(),
        (_use0) => {
          let open$1 = _use0[0];
          let names$1 = _use0[1];
          let drawings = $list.filter_map(
            names$1,
            (name) => {
              let _pipe = storage_get(source_key(name));
              return $result.map(_pipe, (source) => { return [name, source]; });
            },
          );
          let $ = $list.key_find(drawings, open$1);
          if (drawings instanceof $Empty) {
            return new Error(undefined);
          } else if ($ instanceof Ok) {
            return new Ok(new Library(open$1, drawings));
          } else {
            let first = drawings.head[0];
            return new Ok(new Library(first, drawings));
          }
        },
      );
    },
  );
}

/**
 * The library saved in localStorage, or the examples if none is saved (or
 * what's saved can't be read). The examples are saved right away, so that
 * later saves of single drawings have an index to belong to. Examples added
 * since the library was saved join it at the end; any drawing with the same
 * name is kept as it is.
 */
export function load() {
  let $ = load_saved();
  if ($ instanceof Ok) {
    let library = $[0];
    let missing = $list.filter(
      $examples.all,
      (example) => {
        let _pipe = $list.key_find(library.drawings, example[0]);
        return $result.is_error(_pipe);
      },
    );
    if (missing instanceof $Empty) {
      return library;
    } else {
      let library$1 = new Library(
        library.open,
        $list.append(library.drawings, missing),
      );
      $list.each(
        missing,
        (d) => { return storage_set(source_key(d[0]), d[1]); },
      );
      save_index(library$1);
      return library$1;
    }
  } else {
    let library = examples_library();
    save_all(library);
    return library;
  }
}

/**
 * The source of the open drawing.
 */
export function open_source(library) {
  let _pipe = $list.key_find(library.drawings, library.open);
  return $result.unwrap(_pipe, "");
}

/**
 * Save the open drawing's source.
 */
export function save_open_source(library) {
  return storage_set(source_key(library.open), open_source(library));
}

/**
 * Every drawing's name, in menu order.
 */
export function names(library) {
  return $list.map(library.drawings, (d) => { return d[0]; });
}

/**
 * Replace the open drawing's source.
 */
export function set_open_source(library, source) {
  return new Library(
    library.open,
    $list.key_set(library.drawings, library.open, source),
  );
}

/**
 * Open the drawing called name, if there is one.
 */
export function open(library, name) {
  let _pipe = $list.key_find(library.drawings, name);
  return $result.replace(_pipe, new Library(name, library.drawings));
}

/**
 * Add a drawing called name (with surrounding spaces trimmed), starting from
 * starter_code, and open it. An Error if the name is blank or already taken.
 */
export function add(library, name) {
  let name$1 = $string.trim(name);
  let $ = (name$1 === "") || (() => {
    let _pipe = $list.key_find(library.drawings, name$1);
    return $result.is_ok(_pipe);
  })();
  if ($) {
    return new Error(undefined);
  } else {
    return new Ok(
      new Library(
        name$1,
        $list.append(
          library.drawings,
          listPrepend([name$1, starter_code], $List$Empty$const),
        ),
      ),
    );
  }
}

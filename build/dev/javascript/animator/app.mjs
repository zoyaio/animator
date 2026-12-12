//# sourceMappingURL=app.mjs.map
import * as $bool from "../gleam_stdlib/gleam/bool.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { None, Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $covers from "./covers.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  remainderInt,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { after } from "./timer_ffi.mjs";

const FILEPATH = "src\\app.gleam";

export class Model extends $CustomType {
  constructor(library, menu_version, notice, notices, code_open, error, cover_error, has_cover, eraser, reveal, cover_panel_open, controls_open, cover_menu_version, frozen, edits, shape, speed, paused) {
    super();
    this.library = library;
    this.menu_version = menu_version;
    this.notice = notice;
    this.notices = notices;
    this.code_open = code_open;
    this.error = error;
    this.cover_error = cover_error;
    this.has_cover = has_cover;
    this.eraser = eraser;
    this.reveal = reveal;
    this.cover_panel_open = cover_panel_open;
    this.controls_open = controls_open;
    this.cover_menu_version = cover_menu_version;
    this.frozen = frozen;
    this.edits = edits;
    this.shape = shape;
    this.speed = speed;
    this.paused = paused;
  }
}
export const Model$Model = (library, menu_version, notice, notices, code_open, error, cover_error, has_cover, eraser, reveal, cover_panel_open, controls_open, cover_menu_version, frozen, edits, shape, speed, paused) =>
  new Model(library,
  menu_version,
  notice,
  notices,
  code_open,
  error,
  cover_error,
  has_cover,
  eraser,
  reveal,
  cover_panel_open,
  controls_open,
  cover_menu_version,
  frozen,
  edits,
  shape,
  speed,
  paused);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$1 = (value) => value.menu_version;
export const Model$Model$notice = (value) => value.notice;
export const Model$Model$2 = (value) => value.notice;
export const Model$Model$notices = (value) => value.notices;
export const Model$Model$3 = (value) => value.notices;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$4 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$5 = (value) => value.error;
export const Model$Model$cover_error = (value) => value.cover_error;
export const Model$Model$6 = (value) => value.cover_error;
export const Model$Model$has_cover = (value) => value.has_cover;
export const Model$Model$7 = (value) => value.has_cover;
export const Model$Model$eraser = (value) => value.eraser;
export const Model$Model$8 = (value) => value.eraser;
export const Model$Model$reveal = (value) => value.reveal;
export const Model$Model$9 = (value) => value.reveal;
export const Model$Model$cover_panel_open = (value) => value.cover_panel_open;
export const Model$Model$10 = (value) => value.cover_panel_open;
export const Model$Model$controls_open = (value) => value.controls_open;
export const Model$Model$11 = (value) => value.controls_open;
export const Model$Model$cover_menu_version = (value) =>
  value.cover_menu_version;
export const Model$Model$12 = (value) => value.cover_menu_version;
export const Model$Model$frozen = (value) => value.frozen;
export const Model$Model$13 = (value) => value.frozen;
export const Model$Model$edits = (value) => value.edits;
export const Model$Model$14 = (value) => value.edits;
export const Model$Model$shape = (value) => value.shape;
export const Model$Model$15 = (value) => value.shape;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$16 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$17 = (value) => value.paused;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class LibraryLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$LibraryLoaded = ($0) => new LibraryLoaded($0);
export const Msg$isLibraryLoaded = (value) => value instanceof LibraryLoaded;
export const Msg$LibraryLoaded$0 = (value) => value[0];

export class ChooseDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ChooseDrawing = ($0) => new ChooseDrawing($0);
export const Msg$isChooseDrawing = (value) => value instanceof ChooseDrawing;
export const Msg$ChooseDrawing$0 = (value) => value[0];

export class NameChosen extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NameChosen = ($0) => new NameChosen($0);
export const Msg$isNameChosen = (value) => value instanceof NameChosen;
export const Msg$NameChosen$0 = (value) => value[0];

export class ClearNotice extends $CustomType {
  constructor(notices) {
    super();
    this.notices = notices;
  }
}
export const Msg$ClearNotice = (notices) => new ClearNotice(notices);
export const Msg$isClearNotice = (value) => value instanceof ClearNotice;
export const Msg$ClearNotice$notices = (value) => value.notices;
export const Msg$ClearNotice$0 = (value) => value.notices;

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class Replay extends $CustomType {}
export const Msg$Replay$const = new Replay();
export const Msg$Replay = () => Msg$Replay$const;
export const Msg$isReplay = (value) => value instanceof Replay;

export class RestartAnimation extends $CustomType {
  constructor(edits) {
    super();
    this.edits = edits;
  }
}
export const Msg$RestartAnimation = (edits) => new RestartAnimation(edits);
export const Msg$isRestartAnimation = (value) =>
  value instanceof RestartAnimation;
export const Msg$RestartAnimation$edits = (value) => value.edits;
export const Msg$RestartAnimation$0 = (value) => value.edits;

export class ToggleFreeze extends $CustomType {}
export const Msg$ToggleFreeze$const = new ToggleFreeze();
export const Msg$ToggleFreeze = () => Msg$ToggleFreeze$const;
export const Msg$isToggleFreeze = (value) => value instanceof ToggleFreeze;

export class SetEraser extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetEraser = ($0) => new SetEraser($0);
export const Msg$isSetEraser = (value) => value instanceof SetEraser;
export const Msg$SetEraser$0 = (value) => value[0];

export class SetReveal extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetReveal = ($0) => new SetReveal($0);
export const Msg$isSetReveal = (value) => value instanceof SetReveal;
export const Msg$SetReveal$0 = (value) => value[0];

export class StartReveal extends $CustomType {}
export const Msg$StartReveal$const = new StartReveal();
export const Msg$StartReveal = () => Msg$StartReveal$const;
export const Msg$isStartReveal = (value) => value instanceof StartReveal;

export class Recover extends $CustomType {}
export const Msg$Recover$const = new Recover();
export const Msg$Recover = () => Msg$Recover$const;
export const Msg$isRecover = (value) => value instanceof Recover;

export class ChooseCover extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ChooseCover = ($0) => new ChooseCover($0);
export const Msg$isChooseCover = (value) => value instanceof ChooseCover;
export const Msg$ChooseCover$0 = (value) => value[0];

export class ApplyCover extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApplyCover = ($0) => new ApplyCover($0);
export const Msg$isApplyCover = (value) => value instanceof ApplyCover;
export const Msg$ApplyCover$0 = (value) => value[0];

export class ToggleCoverPanel extends $CustomType {}
export const Msg$ToggleCoverPanel$const = new ToggleCoverPanel();
export const Msg$ToggleCoverPanel = () => Msg$ToggleCoverPanel$const;
export const Msg$isToggleCoverPanel = (value) =>
  value instanceof ToggleCoverPanel;

export class ToggleControls extends $CustomType {}
export const Msg$ToggleControls$const = new ToggleControls();
export const Msg$ToggleControls = () => Msg$ToggleControls$const;
export const Msg$isToggleControls = (value) => value instanceof ToggleControls;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

class Drawn extends $CustomType {
  constructor(paths, cover) {
    super();
    this.paths = paths;
    this.cover = cover;
  }
}

/**
 * The shape slider's value when the app opens. It runs from 0 to 100.
 * 
 * @ignore
 */
const initial_shape = 10;

/**
 * The eraser's width when the app opens, and its range, in the same units as
 * path thickness (the canvas is 1000 wide).
 * 
 * @ignore
 */
const initial_eraser = 60;

/**
 * The colour every path is stroked in: the app's warm cream text colour.
 * 
 * @ignore
 */
const path_color = "#e8d8b0";

/**
 * How long a notice (such as a taken drawing name) shows, in milliseconds.
 * 
 * @ignore
 */
const notice_ms = 4000;

/**
 * The value of the drawing menu's "+ New drawing…" option. No drawing can have
 * it as its name, because names can't be blank.
 * 
 * @ignore
 */
const new_drawing_value = "";

/**
 * The cover menu's value for removing the drawing's cover function.
 * 
 * @ignore
 */
const no_cover_value = "none";

/**
 * How long the code must go unedited, in milliseconds, before the animation
 * restarts from the beginning to show the new drawing.
 * 
 * @ignore
 */
const restart_delay_ms = 1000;

const speed_step = "0.1";

const max_speed = "2";

/**
 * The speed slider's range and step, as multiples of normal speed: negative
 * speeds play the animation backward, and 0 pauses it. It starts at 1.0.
 * 
 * @ignore
 */
const min_speed = "-2";

const max_eraser = "200";

const min_eraser = "10";

/**
 * The automatic reveals: #(value, label). The first is chosen at the start.
 * 
 * @ignore
 */
const reveals = /* @__PURE__ */ listPrepend(
  ["wipe", "wipe"],
  listPrepend(
    ["fade", "fade"],
    listPrepend(["peel", "peel"], $List$Empty$const),
  ),
);

const snowflake_count = 70;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let model = new Model(
    $data.examples_library(),
    0,
    Option$None$const,
    0,
    true,
    Option$None$const,
    Option$None$const,
    false,
    initial_eraser,
    "wipe",
    true,
    true,
    0,
    false,
    0,
    initial_shape,
    1.0,
    false,
  );
  return [
    model,
    $effect.from(
      (dispatch) => { return dispatch(new LibraryLoaded($data.load())); },
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    return $result.map(
      (() => {
        let _pipe = $drawing.try_draw(shape_slider, program);
        return $result.map_error(_pipe, $errors.error_message);
      })(),
      (paths) => {
        let _block;
        let _pipe = $drawing.try_cover(shape_slider, program);
        _block = $result.map_error(_pipe, $errors.error_message);
        let cover = _block;
        return new Drawn(paths, cover);
      },
    );
  } else {
    return $;
  }
}

function set_cover(paths) {
  return $effect.from(
    (_) => {
      return $render.set_cover(
        $list.map(
          paths,
          (_capture) => { return $render.render_path(_capture, path_color); },
        ),
      );
    },
  );
}

function set_drawing(paths) {
  return $effect.from(
    (_) => {
      return $render.set_drawing(
        $list.map(
          paths,
          (_capture) => { return $render.render_path(_capture, path_color); },
        ),
      );
    },
  );
}

function show_drawn(model, drawn) {
  let _block;
  let $1 = drawn.cover;
  if ($1 instanceof Ok) {
    let $2 = $1[0];
    if ($2 instanceof Some) {
      let paths = $2[0];
      _block = [paths, Option$None$const];
    } else {
      _block = [$List$Empty$const, Option$None$const];
    }
  } else {
    let msg = $1[0];
    _block = [$List$Empty$const, new Some("in cover: " + msg)];
  }
  let $ = _block;
  let cover = $[0];
  let cover_error$1 = $[1];
  return [
    new Model(
      model.library,
      model.menu_version,
      model.notice,
      model.notices,
      model.code_open,
      Option$None$const,
      cover_error$1,
      !(cover instanceof $Empty),
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits,
      model.shape,
      model.speed,
      model.paused,
    ),
    $effect.batch(
      listPrepend(
        set_drawing(drawn.paths),
        listPrepend(set_cover(cover), $List$Empty$const),
      ),
    ),
  ];
}

function cover_error(drawn) {
  let $ = drawn.cover;
  if ($ instanceof Ok) {
    return Option$None$const;
  } else {
    let msg = $[0];
    return new Some("in cover: " + msg);
  }
}

function draw_source(model) {
  let $ = model.frozen;
  let $1 = run_source(model.shape, $data.open_source(model.library));
  if ($1 instanceof Ok) {
    if ($) {
      let drawn = $1[0];
      return [
        new Model(
          model.library,
          model.menu_version,
          model.notice,
          model.notices,
          model.code_open,
          Option$None$const,
          cover_error(drawn),
          model.has_cover,
          model.eraser,
          model.reveal,
          model.cover_panel_open,
          model.controls_open,
          model.cover_menu_version,
          model.frozen,
          model.edits,
          model.shape,
          model.speed,
          model.paused,
        ),
        $effect.none(),
      ];
    } else {
      let drawn = $1[0];
      return show_drawn(model, drawn);
    }
  } else {
    let msg = $1[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        new Some(msg),
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

function recover() {
  return $effect.from((_) => { return $render.recover(); });
}

function reset_clock() {
  return $effect.from((_) => { return $render.reset_clock(); });
}

function show_opened(model) {
  let source = $data.open_source(model.library);
  let model$1 = new Model(
    model.library,
    model.menu_version,
    Option$None$const,
    model.notices,
    model.code_open,
    model.error,
    model.cover_error,
    model.has_cover,
    model.eraser,
    model.reveal,
    model.cover_panel_open,
    model.controls_open,
    model.cover_menu_version,
    model.frozen,
    model.edits + 1,
    model.shape,
    model.speed,
    model.paused,
  );
  let mount = $editor.mount(source, (var0) => { return new SetCode(var0); });
  let $ = model$1.frozen;
  let $1 = run_source(model$1.shape, source);
  if ($) {
    if ($1 instanceof Ok) {
      let drawn = $1[0];
      return [
        new Model(
          model$1.library,
          model$1.menu_version,
          model$1.notice,
          model$1.notices,
          model$1.code_open,
          Option$None$const,
          cover_error(drawn),
          model$1.has_cover,
          model$1.eraser,
          model$1.reveal,
          model$1.cover_panel_open,
          model$1.controls_open,
          model$1.cover_menu_version,
          model$1.frozen,
          model$1.edits,
          model$1.shape,
          model$1.speed,
          model$1.paused,
        ),
        mount,
      ];
    } else {
      let msg = $1[0];
      return [
        new Model(
          model$1.library,
          model$1.menu_version,
          model$1.notice,
          model$1.notices,
          model$1.code_open,
          new Some(msg),
          model$1.cover_error,
          model$1.has_cover,
          model$1.eraser,
          model$1.reveal,
          model$1.cover_panel_open,
          model$1.controls_open,
          model$1.cover_menu_version,
          model$1.frozen,
          model$1.edits,
          model$1.shape,
          model$1.speed,
          model$1.paused,
        ),
        mount,
      ];
    }
  } else if ($1 instanceof Ok) {
    let drawn = $1[0];
    let _block;
    let $2 = model$1.paused;
    if ($2) {
      _block = $effect.none();
    } else {
      _block = reset_clock();
    }
    let restart = _block;
    let $3 = show_drawn(model$1, drawn);
    let model$2 = $3[0];
    let show = $3[1];
    return [
      model$2,
      $effect.batch(
        listPrepend(
          mount,
          listPrepend(
            recover(),
            listPrepend(show, listPrepend(restart, $List$Empty$const)),
          ),
        ),
      ),
    ];
  } else {
    let msg = $1[0];
    return [
      new Model(
        model$1.library,
        model$1.menu_version,
        model$1.notice,
        model$1.notices,
        model$1.code_open,
        new Some(msg),
        Option$None$const,
        false,
        model$1.eraser,
        model$1.reveal,
        model$1.cover_panel_open,
        model$1.controls_open,
        model$1.cover_menu_version,
        model$1.frozen,
        model$1.edits,
        model$1.shape,
        model$1.speed,
        model$1.paused,
      ),
      $effect.batch(
        listPrepend(
          mount,
          listPrepend(
            set_drawing($List$Empty$const),
            listPrepend(set_cover($List$Empty$const), $List$Empty$const),
          ),
        ),
      ),
    ];
  }
}

function save(save, library) {
  return $effect.from((_) => { return save(library); });
}

function apply_speed(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return $effect.from((_) => { return $render.set_speed(rate); });
}

function dispatch_after(ms, msg) {
  return $effect.from(
    (dispatch) => { return after(ms, () => { return dispatch(msg); }); },
  );
}

function show_notice(model, text) {
  let notices = model.notices + 1;
  return [
    new Model(
      model.library,
      model.menu_version,
      new Some(text),
      notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits,
      model.shape,
      model.speed,
      model.paused,
    ),
    dispatch_after(notice_ms, new ClearNotice(notices)),
  ];
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_open_source(model.library, text);
    let model$1 = new Model(
      library,
      model.menu_version,
      model.notice,
      model.notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits + 1,
      model.shape,
      model.speed,
      model.paused,
    );
    let $ = draw_source(model$1);
    let model$2 = $[0];
    let draw = $[1];
    let _block;
    let $1 = model$2.error;
    let $2 = model$2.frozen;
    if ($1 instanceof None && !$2) {
      _block = dispatch_after(
        restart_delay_ms,
        new RestartAnimation(model$2.edits),
      );
    } else {
      _block = $effect.none();
    }
    let restart = _block;
    return [
      model$2,
      $effect.batch(
        listPrepend(
          save($data.save_open_source, library),
          listPrepend(draw, listPrepend(restart, $List$Empty$const)),
        ),
      ),
    ];
  } else if (msg instanceof LibraryLoaded) {
    let library = msg[0];
    return show_opened(
      new Model(
        library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
    );
  } else if (msg instanceof ChooseDrawing) {
    let choice = msg[0];
    let model$1 = new Model(
      model.library,
      model.menu_version + 1,
      model.notice,
      model.notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits,
      model.shape,
      model.speed,
      model.paused,
    );
    let $ = choice === new_drawing_value;
    if ($) {
      return [
        model$1,
        $effect.from(
          (dispatch) => {
            return dispatch(new NameChosen($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let $1 = $data.open(model$1.library, choice);
      if ($1 instanceof Ok) {
        let library = $1[0];
        let $2 = show_opened(
          new Model(
            library,
            model$1.menu_version,
            model$1.notice,
            model$1.notices,
            model$1.code_open,
            model$1.error,
            model$1.cover_error,
            model$1.has_cover,
            model$1.eraser,
            model$1.reveal,
            model$1.cover_panel_open,
            model$1.controls_open,
            model$1.cover_menu_version,
            model$1.frozen,
            model$1.edits,
            model$1.shape,
            model$1.speed,
            model$1.paused,
          ),
        );
        let model$2 = $2[0];
        let effects = $2[1];
        return [
          model$2,
          $effect.batch(
            listPrepend(
              save($data.save_index, library),
              listPrepend(effects, $List$Empty$const),
            ),
          ),
        ];
      } else {
        return [model$1, $effect.none()];
      }
    }
  } else if (msg instanceof NameChosen) {
    let name = msg[0];
    let $ = $string.trim(name);
    let $1 = $data.add(model.library, name);
    if ($ === "") {
      return [model, $effect.none()];
    } else if ($1 instanceof Ok) {
      let library = $1[0];
      let $2 = show_opened(
        new Model(
          library,
          model.menu_version,
          model.notice,
          model.notices,
          model.code_open,
          model.error,
          model.cover_error,
          model.has_cover,
          model.eraser,
          model.reveal,
          model.cover_panel_open,
          model.controls_open,
          model.cover_menu_version,
          model.frozen,
          model.edits,
          model.shape,
          model.speed,
          model.paused,
        ),
      );
      let model$1 = $2[0];
      let effects = $2[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(
            save($data.save_open_source, library),
            listPrepend(
              save($data.save_index, library),
              listPrepend(effects, $List$Empty$const),
            ),
          ),
        ),
      ];
    } else {
      let trimmed = $;
      return show_notice(model, ("name “" + trimmed) + "” is unavailable");
    }
  } else if (msg instanceof ClearNotice) {
    let notices = msg.notices;
    let $ = notices === model.notices;
    if ($) {
      return [
        new Model(
          model.library,
          model.menu_version,
          Option$None$const,
          model.notices,
          model.code_open,
          model.error,
          model.cover_error,
          model.has_cover,
          model.eraser,
          model.reveal,
          model.cover_panel_open,
          model.controls_open,
          model.cover_menu_version,
          model.frozen,
          model.edits,
          model.shape,
          model.speed,
          model.paused,
        ),
        $effect.none(),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetShape) {
    let shape = msg[0];
    return draw_source(
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        shape,
        model.speed,
        model.paused,
      ),
    );
  } else if (msg instanceof SetSpeed) {
    let speed = msg[0];
    let model$1 = new Model(
      model.library,
      model.menu_version,
      model.notice,
      model.notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits,
      model.shape,
      speed,
      model.paused,
    );
    return [model$1, apply_speed(model$1)];
  } else if (msg instanceof TogglePause) {
    let model$1 = new Model(
      model.library,
      model.menu_version,
      model.notice,
      model.notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits,
      model.shape,
      model.speed,
      !model.paused,
    );
    return [model$1, apply_speed(model$1)];
  } else if (msg instanceof Replay) {
    let model$1 = new Model(
      model.library,
      model.menu_version,
      model.notice,
      model.notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version,
      model.frozen,
      model.edits,
      model.shape,
      model.speed,
      false,
    );
    return [
      model$1,
      $effect.batch(
        listPrepend(
          reset_clock(),
          listPrepend(apply_speed(model$1), $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof RestartAnimation) {
    let edits = msg.edits;
    let $ = ((edits === model.edits) && !model.frozen) && !model.paused;
    if ($) {
      return [model, reset_clock()];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ToggleFreeze) {
    let $ = model.frozen;
    if ($) {
      let $1 = draw_source(
        new Model(
          model.library,
          model.menu_version,
          model.notice,
          model.notices,
          model.code_open,
          model.error,
          model.cover_error,
          model.has_cover,
          model.eraser,
          model.reveal,
          model.cover_panel_open,
          model.controls_open,
          model.cover_menu_version,
          false,
          model.edits,
          model.shape,
          model.speed,
          model.paused,
        ),
      );
      let model$1 = $1[0];
      let draw = $1[1];
      let _block;
      let $2 = model$1.error;
      if ($2 instanceof Some) {
        _block = $effect.none();
      } else {
        _block = reset_clock();
      }
      let restart = _block;
      return [
        model$1,
        $effect.batch(
          listPrepend(draw, listPrepend(restart, $List$Empty$const)),
        ),
      ];
    } else {
      return [
        new Model(
          model.library,
          model.menu_version,
          model.notice,
          model.notices,
          model.code_open,
          model.error,
          model.cover_error,
          model.has_cover,
          model.eraser,
          model.reveal,
          model.cover_panel_open,
          model.controls_open,
          model.cover_menu_version,
          true,
          model.edits,
          model.shape,
          model.speed,
          model.paused,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SetEraser) {
    let size = msg[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        size,
        model.reveal,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
      $effect.from(
        (_) => { return $render.set_eraser_size($int.to_float(size)); },
      ),
    ];
  } else if (msg instanceof SetReveal) {
    let kind = msg[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        kind,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof StartReveal) {
    return [
      model,
      $effect.from((_) => { return $render.start_reveal(model.reveal); }),
    ];
  } else if (msg instanceof Recover) {
    return [model, recover()];
  } else if (msg instanceof ChooseCover) {
    let choice = msg[0];
    let model$1 = new Model(
      model.library,
      model.menu_version,
      model.notice,
      model.notices,
      model.code_open,
      model.error,
      model.cover_error,
      model.has_cover,
      model.eraser,
      model.reveal,
      model.cover_panel_open,
      model.controls_open,
      model.cover_menu_version + 1,
      model.frozen,
      model.edits,
      model.shape,
      model.speed,
      model.paused,
    );
    let removing = choice === no_cover_value;
    return $bool.guard(
      !removing && $result.is_error($covers.template(choice)),
      [model$1, $effect.none()],
      () => {
        let $ = $covers.has_cover($data.open_source(model$1.library));
        if ($) {
          let _block;
          if (removing) {
            _block = "Remove this drawing's cover function?";
          } else {
            _block = "This drawing already has a cover function. Replace it?";
          }
          let question = _block;
          return [
            model$1,
            $effect.from(
              (dispatch) => {
                let $1 = $data.confirm(question);
                if ($1) {
                  return dispatch(new ApplyCover(choice));
                } else {
                  return undefined;
                }
              },
            ),
          ];
        } else if (removing) {
          return [model$1, $effect.none()];
        } else {
          return update(model$1, new ApplyCover(choice));
        }
      },
    );
  } else if (msg instanceof ApplyCover) {
    let choice = msg[0];
    let source = $data.open_source(model.library);
    let _block;
    let $ = choice === no_cover_value;
    if ($) {
      _block = $covers.without_cover(source);
    } else {
      let _pipe = $covers.template(choice);
      _block = $result.try$(
        _pipe,
        (_capture) => { return $covers.with_cover(source, _capture); },
      );
    }
    let changed = _block;
    if (changed instanceof Ok) {
      let source$1 = changed[0];
      let library = $data.set_open_source(model.library, source$1);
      let model$1 = new Model(
        library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits + 1,
        model.shape,
        model.speed,
        model.paused,
      );
      let $1 = draw_source(model$1);
      let model$2 = $1[0];
      let draw = $1[1];
      return [
        model$2,
        $effect.batch(
          listPrepend(
            save($data.save_open_source, library),
            listPrepend(
              $editor.mount(source$1, (var0) => { return new SetCode(var0); }),
              listPrepend(recover(), listPrepend(draw, $List$Empty$const)),
            ),
          ),
        ),
      ];
    } else {
      return show_notice(
        model,
        "fix the code's syntax error before changing its cover",
      );
    }
  } else if (msg instanceof ToggleCoverPanel) {
    return [
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        !model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ToggleControls) {
    return [
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        model.cover_panel_open,
        !model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  } else {
    return [
      new Model(
        model.library,
        model.menu_version,
        model.notice,
        model.notices,
        !model.code_open,
        model.error,
        model.cover_error,
        model.has_cover,
        model.eraser,
        model.reveal,
        model.cover_panel_open,
        model.controls_open,
        model.cover_menu_version,
        model.frozen,
        model.edits,
        model.shape,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

function parse_number(text, fallback) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    let x = $[0];
    return x;
  } else {
    let _pipe = $int.parse(text);
    let _pipe$1 = $result.map(_pipe, $int.to_float);
    return $result.unwrap(_pipe$1, fallback);
  }
}

function view_slider(
  label,
  value_text,
  test_id,
  min,
  max,
  step,
  value,
  on_input
) {
  return $html.label(
    listPrepend($attr.class$("control"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.class$("control-slider"),
              listPrepend(
                $attr.attribute("data-test-id", test_id),
                listPrepend(
                  $attr.attribute("min", min),
                  listPrepend(
                    $attr.attribute("max", max),
                    listPrepend(
                      $attr.attribute("step", step),
                      listPrepend(
                        $attr.value(value),
                        listPrepend(
                          $event.on_input(on_input),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("control-value"), $List$Empty$const),
            listPrepend($html.text(value_text), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function control_button(icon, title, msg) {
  return $html.button(
    listPrepend(
      $attr.class$("icon-btn control-btn"),
      listPrepend(
        $attr.attribute("title", title),
        listPrepend(
          $attr.attribute("aria-label", title),
          listPrepend($event.on_click(msg), $List$Empty$const),
        ),
      ),
    ),
    listPrepend($html.text(icon), $List$Empty$const),
  );
}

function panel_toggle(label, title, msg) {
  return $html.button(
    listPrepend(
      $attr.class$("icon-btn panel-toggle"),
      listPrepend(
        $attr.attribute("title", title),
        listPrepend(
          $attr.attribute("aria-label", title),
          listPrepend($event.on_click(msg), $List$Empty$const),
        ),
      ),
    ),
    listPrepend($html.text(label), $List$Empty$const),
  );
}

function view_controls(model) {
  let _block;
  let $1 = model.paused;
  if ($1) {
    _block = ["▶", "Play animation"];
  } else {
    _block = ["⏸", "Pause animation"];
  }
  let $ = _block;
  let pause_icon = $[0];
  let pause_title = $[1];
  let _block$1;
  let $3 = model.controls_open;
  if ($3) {
    _block$1 = [
      "controls",
      panel_toggle("▾", "Hide the playback panel", Msg$ToggleControls$const),
    ];
  } else {
    _block$1 = [
      "controls collapsed",
      panel_toggle("▶ ▴", "Show the playback panel", Msg$ToggleControls$const),
    ];
  }
  let $2 = _block$1;
  let panel_class = $2[0];
  let toggle = $2[1];
  return $html.div(
    listPrepend($attr.class$(panel_class), $List$Empty$const),
    listPrepend(
      toggle,
      listPrepend(
        $html.div(
          listPrepend($attr.class$("control-buttons"), $List$Empty$const),
          listPrepend(
            control_button("↻", "Replay animation", Msg$Replay$const),
            listPrepend(
              control_button(pause_icon, pause_title, Msg$TogglePause$const),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          view_slider(
            "shape",
            $int.to_string(model.shape),
            "shape-slider",
            "0",
            "100",
            "1",
            $int.to_string(model.shape),
            (text) => {
              return new SetShape($result.unwrap($int.parse(text), model.shape));
            },
          ),
          listPrepend(
            view_slider(
              "speed",
              $float.to_string($float.to_precision(model.speed, 1)) + "×",
              "speed-slider",
              min_speed,
              max_speed,
              speed_step,
              $float.to_string(model.speed),
              (text) => { return new SetSpeed(parse_number(text, model.speed)); },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function cover_button(icon, title, msg, disabled) {
  return $html.button(
    listPrepend(
      $attr.class$("icon-btn cover-btn go-btn"),
      listPrepend(
        $attr.attribute("title", title),
        listPrepend(
          $attr.attribute("aria-label", title),
          listPrepend(
            $attr.disabled(disabled),
            listPrepend($event.on_click(msg), $List$Empty$const),
          ),
        ),
      ),
    ),
    listPrepend($html.text(icon), $List$Empty$const),
  );
}

function view_cover_panel(model) {
  let no_cover = !model.has_cover;
  let template_menu = $html.select(
    listPrepend(
      $attr.class$("cover-select"),
      listPrepend(
        $attr.attribute("aria-label", "Add a cover"),
        listPrepend(
          $attr.attribute(
            "title",
            "Add a ready-made cover function to the code",
          ),
          listPrepend(
            $event.on_change((var0) => { return new ChooseCover(var0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    listPrepend(
      $html.option(
        listPrepend(
          $attr.value(""),
          listPrepend($attr.selected(true), $List$Empty$const),
        ),
        "select cover layer…",
      ),
      listPrepend(
        $html.option(
          listPrepend($attr.value(no_cover_value), $List$Empty$const),
          "none",
        ),
        $list.map(
          $covers.templates,
          (t) => {
            return $html.option(
              listPrepend($attr.value(t[0]), $List$Empty$const),
              t[1],
            );
          },
        ),
      ),
    ),
  );
  let reveal_menu = $html.select(
    listPrepend(
      $attr.class$("cover-select"),
      listPrepend(
        $attr.attribute("aria-label", "Reveal style"),
        listPrepend(
          $attr.disabled(no_cover),
          listPrepend(
            $event.on_change((var0) => { return new SetReveal(var0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    $list.map(
      reveals,
      (r) => {
        return $html.option(
          listPrepend(
            $attr.value(r[0]),
            listPrepend(
              $attr.selected(r[0] === model.reveal),
              $List$Empty$const,
            ),
          ),
          r[1],
        );
      },
    ),
  );
  let _block;
  let $1 = model.cover_panel_open;
  if ($1) {
    _block = [
      "cover-panel",
      panel_toggle("▴", "Hide the cover panel", Msg$ToggleCoverPanel$const),
    ];
  } else {
    _block = [
      "cover-panel collapsed",
      panel_toggle("🎁 ▾", "Show the cover panel", Msg$ToggleCoverPanel$const),
    ];
  }
  let $ = _block;
  let panel_class = $[0];
  let toggle = $[1];
  return $html.div(
    listPrepend($attr.class$(panel_class), $List$Empty$const),
    listPrepend(
      $keyed.div(
        listPrepend($attr.class$("cover-template"), $List$Empty$const),
        listPrepend(
          [
            "templates-" + $int.to_string(model.cover_menu_version),
            template_menu,
          ],
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend(
            $attr.class$("cover-eraser"),
            listPrepend(
              $attr.attribute("title", "Eraser size"),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.span(
              listPrepend(
                $attr.class$("eraser-icon"),
                listPrepend(
                  $attr.attribute("aria-hidden", "true"),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.class$("cover-slider"),
                    listPrepend(
                      $attr.attribute("min", min_eraser),
                      listPrepend(
                        $attr.attribute("max", max_eraser),
                        listPrepend(
                          $attr.attribute("step", "5"),
                          listPrepend(
                            $attr.attribute("aria-label", "Eraser size"),
                            listPrepend(
                              $attr.value($int.to_string(model.eraser)),
                              listPrepend(
                                $attr.disabled(no_cover),
                                listPrepend(
                                  $event.on_input(
                                    (text) => {
                                      return new SetEraser(
                                        $result.unwrap(
                                          $int.parse(text),
                                          model.eraser,
                                        ),
                                      );
                                    },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("cover-value"), $List$Empty$const),
                  listPrepend(
                    $html.text($int.to_string(model.eraser)),
                    $List$Empty$const,
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend(
          cover_button(
            "🎁 re-cover",
            "Put the cover back",
            Msg$Recover$const,
            no_cover,
          ),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("cover-divider"), $List$Empty$const),
              $List$Empty$const,
            ),
            listPrepend(
              reveal_menu,
              listPrepend(
                cover_button(
                  "🪄",
                  "Reveal the drawing",
                  Msg$StartReveal$const,
                  no_cover,
                ),
                listPrepend(toggle, $List$Empty$const),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_freeze_button(model) {
  let _block;
  let $1 = model.frozen;
  if ($1) {
    _block = ["icon-btn freeze-btn active", "Unfreeze drawing"];
  } else {
    _block = ["icon-btn freeze-btn", "Freeze drawing"];
  }
  let $ = _block;
  let class$ = $[0];
  let title = $[1];
  return $html.button(
    listPrepend(
      $attr.class$(class$),
      listPrepend(
        $attr.attribute("title", title),
        listPrepend(
          $attr.attribute(
            "aria-pressed",
            (() => {
              let $2 = model.frozen;
              if ($2) {
                return "true";
              } else {
                return "false";
              }
            })(),
          ),
          listPrepend(
            $event.on_click(Msg$ToggleFreeze$const),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    listPrepend($html.text("❄"), $List$Empty$const),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_snowflake(i) {
  let left = (i * 37 + 11) % 100;
  let size = 2 + (i * 7 % 4);
  let duration = 7 + (i * 13 % 7);
  let delay = remainderInt(i * 53, duration * 10);
  let drift = (i * 29 % 60) - 30;
  return $html.span(
    listPrepend(
      $attr.class$("snowflake"),
      listPrepend(
        $attr.style("left", $int.to_string(left) + "%"),
        listPrepend(
          $attr.style("width", $int.to_string(size) + "px"),
          listPrepend(
            $attr.style("height", $int.to_string(size) + "px"),
            listPrepend(
              $attr.style("animation-duration", $int.to_string(duration) + "s"),
              listPrepend(
                $attr.style(
                  "animation-delay",
                  ((("-" + $int.to_string(globalThis.Math.trunc(delay / 10))) + ".") + $int.to_string(
                    delay % 10,
                  )) + "s",
                ),
                listPrepend(
                  $attr.style("--drift", $int.to_string(drift) + "px"),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    $List$Empty$const,
  );
}

function view_snow(model) {
  let $ = model.frozen;
  if ($) {
    return $html.div(
      listPrepend(
        $attr.class$("snow"),
        listPrepend($attr.attribute("aria-hidden", "true"), $List$Empty$const),
      ),
      $list.index_map(
        $list.repeat(undefined, snowflake_count),
        (_, i) => { return view_snowflake(i); },
      ),
    );
  } else {
    return $element.none();
  }
}

function view_anim(model) {
  let _block;
  let $ = model.frozen;
  if ($) {
    _block = "canvas-area frozen";
  } else {
    _block = "canvas-area";
  }
  let area_class = _block;
  return $html.div(
    listPrepend($attr.class$(area_class), $List$Empty$const),
    listPrepend(
      view_snow(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_reveal_code(model),
          listPrepend(
            view_freeze_button(model),
            listPrepend(
              view_cover_panel(model),
              listPrepend(view_controls(model), $List$Empty$const),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = $option.or(model.error, model.cover_error);
  if ($ instanceof Some) {
    let msg = $[0];
    return $html.div(
      listPrepend(
        $attr.class$("code-error"),
        listPrepend($attr.role("alert"), $List$Empty$const),
      ),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function view_library_menu(model) {
  let open = model.library.open;
  let options = $list.map(
    $data.names(model.library),
    (name) => {
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === open), $List$Empty$const),
        ),
        name,
      );
    },
  );
  let new_option = $html.option(
    listPrepend($attr.value(new_drawing_value), $List$Empty$const),
    "+ New drawing…",
  );
  let menu = $html.select(
    listPrepend(
      $attr.class$("library-select"),
      listPrepend(
        $attr.attribute("data-test-id", "drawing-select"),
        listPrepend(
          $attr.attribute("aria-label", "Drawing"),
          listPrepend(
            $attr.attribute("title", "Open or create a drawing"),
            listPrepend(
              $event.on_change((var0) => { return new ChooseDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
    $list.append(options, listPrepend(new_option, $List$Empty$const)),
  );
  let _block;
  let $ = model.notice;
  if ($ instanceof Some) {
    let text = $[0];
    _block = $html.span(
      listPrepend(
        $attr.class$("library-notice"),
        listPrepend($attr.role("alert"), $List$Empty$const),
      ),
      listPrepend($html.text(text), $List$Empty$const),
    );
  } else {
    _block = $html.span(
      listPrepend($attr.class$("library-notice-slot"), $List$Empty$const),
      $List$Empty$const,
    );
  }
  let notice = _block;
  return $keyed.div(
    listPrepend($attr.class$("library-menu"), $List$Empty$const),
    listPrepend(
      [
        "icon",
        $html.span(
          listPrepend(
            $attr.class$("library-icon"),
            listPrepend(
              $attr.attribute("aria-hidden", "true"),
              $List$Empty$const,
            ),
          ),
          listPrepend($html.text("🗂"), $List$Empty$const),
        ),
      ],
      listPrepend(
        ["menu-" + $int.to_string(model.menu_version), menu],
        listPrepend(["notice", notice], $List$Empty$const),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(
            Msg$ToggleCode$const,
            view_library_menu(model),
            view_error(model),
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      946,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 31794,
        end: 31843,
        pattern_start: 31805,
        pattern_end: 31810
      }
    )
  }
  return undefined;
}

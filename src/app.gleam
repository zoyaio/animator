//// Animator -- an application for program-generated drawings.

import builtins
import covers
import data.{type Library}
import drawing
import editor
import errors
import gleam/bool
import gleam/float
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/keyed
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

/// The colour every path is stroked in: the app's warm cream text colour.
const path_color = "#e8d8b0"

/// How long the code must go unedited, in milliseconds, before the animation
/// restarts from the beginning to show the new drawing.
const restart_delay_ms = 1000

/// The shape slider's value when the app opens. It runs from 0 to 100.
const initial_shape = 10

/// How long a notice (such as a taken drawing name) shows, in milliseconds.
const notice_ms = 4000

/// The value of the drawing menu's "+ New drawing…" option. No drawing can have
/// it as its name, because names can't be blank.
const new_drawing_value = ""

/// The speed slider's range and step, as multiples of normal speed: negative
/// speeds play the animation backward, and 0 pauses it. It starts at 1.0.
const min_speed = "-2"

const max_speed = "2"

const speed_step = "0.1"

/// The eraser's width when the app opens, and its range, in the same units as
/// path thickness (the canvas is 1000 wide).
const initial_eraser = 60

const min_eraser = "10"

const max_eraser = "200"

/// The cover menu's value for removing the drawing's cover function.
const no_cover_value = "none"

/// The automatic reveals: #(value, label). The first is chosen at the start.
const reveals = [#("wipe", "wipe"), #("fade", "fade"), #("peel", "peel")]

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The saved drawings, including the code in the editor (the open drawing's).
    library: Library,
    // Bumped whenever a drawing is chosen from the menu, so the menu is rebuilt
    // showing the open drawing (even when "+ New drawing…" changed nothing).
    menu_version: Int,
    // A short message shown beside the drawing menu, such as a taken name.
    notice: Option(String),
    // Counts notices, so that clearing one can tell whether it's still showing.
    notices: Int,
    // Whether the code editor is shown.
    code_open: Bool,
    // Why the code in the editor can't be drawn (a parse or evaluation error),
    // or None if it draws. While there is an error, the canvas keeps showing the
    // last drawing that worked.
    error: Option(String),
    // Why the code's cover function can't be drawn, or None if it draws (or
    // there is none). The drawing is then shown uncovered.
    cover_error: Option(String),
    // Whether the drawing on the canvas has a cover, which the cover panel's
    // eraser and reveal controls work on.
    has_cover: Bool,
    // The eraser's width.
    eraser: Int,
    // Which automatic reveal the reveal button plays: a value from reveals.
    reveal: String,
    // Whether the cover panel and the playback panel are showing, rather than
    // collapsed to small tabs.
    cover_panel_open: Bool,
    controls_open: Bool,
    // Bumped whenever a cover template is chosen, so the template menu goes back
    // to its prompt.
    cover_menu_version: Int,
    // Whether the drawing is frozen: while it is, the canvas ignores edits to
    // the code and keeps showing what it had.
    frozen: Bool,
    // Counts edits to the code, so that a delayed restart can tell whether the
    // code has changed again since it was scheduled.
    edits: Int,
    // The shape slider's value, which is passed to draw.
    shape: Int,
    // The animation's speed, as a multiple of normal speed.
    speed: Float,
    // Whether the animation is paused. Pausing doesn't change speed, so playing
    // again continues at the speed the slider shows.
    paused: Bool,
  )
}

pub type Msg {
  SetCode(String)
  // The library has been read from localStorage, at start-up.
  LibraryLoaded(Library)
  // A drawing's name (or new_drawing_value) was chosen from the menu.
  ChooseDrawing(String)
  // The user typed this name for a new drawing ("" if they cancelled).
  NameChosen(String)
  // Hide notice number `notices`, if it's still the one showing.
  ClearNotice(notices: Int)
  // Animation controls
  SetShape(Int)
  SetSpeed(Float)
  TogglePause
  // Play the animation again from an empty canvas.
  Replay
  // Restart the animation, if the code hasn't been edited since edit number
  // `edits` (the code has been left alone for restart_delay_ms).
  RestartAnimation(edits: Int)
  ToggleFreeze

  // Cover controls
  SetEraser(Int)
  SetReveal(String)
  StartReveal
  // Put the whole cover back.
  Recover
  // A cover template (a value from covers.templates), or no_cover_value, was
  // chosen from the menu.
  ChooseCover(String)
  // Add this cover template to the code, replacing any cover function there,
  // or remove the cover function for no_cover_value.
  ApplyCover(String)
  // Hide or show the cover panel, or the playback panel.
  ToggleCoverPanel
  ToggleControls

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let model =
    Model(
      library: data.examples_library(),
      menu_version: 0,
      notice: None,
      notices: 0,
      code_open: True,
      error: None,
      cover_error: None,
      has_cover: False,
      eraser: initial_eraser,
      reveal: "wipe",
      cover_menu_version: 0,
      cover_panel_open: True,
      controls_open: True,
      frozen: False,
      edits: 0,
      shape: initial_shape,
      speed: 1.0,
      paused: False,
    )
  // The saved library is read in an effect, so that rendering the app (as the
  // tests do) never touches localStorage.
  #(model, effect.from(fn(dispatch) { dispatch(LibraryLoaded(data.load())) }))
}

// What a program draws: its drawing's paths, and its cover's paths (None if it
// has no cover function), or why the cover can't be drawn.
type Drawn {
  Drawn(paths: List(Path), cover: Result(Option(List(Path)), String))
}

// Parse a program and evaluate its draw and cover functions at the given
// shape-slider value. An Error is a human-readable message saying why the
// program can't be parsed or drawn.
fn run_source(shape_slider: Int, source: String) -> Result(Drawn, String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) -> {
      // Convert Error(EvalError) to Error(String) with a useful error message.
      use paths <- result.map(
        drawing.try_draw(shape_slider, program)
        |> result.map_error(errors.error_message),
      )
      let cover =
        drawing.try_cover(shape_slider, program)
        |> result.map_error(errors.error_message)
      Drawn(paths, cover)
    }
  }
}

// Record what drawn says about the cover, and return the effect that puts the
// drawing and its cover on the canvas. A cover that errors isn't shown.
fn show_drawn(model: Model, drawn: Drawn) -> #(Model, Effect(Msg)) {
  let #(cover, cover_error) = case drawn.cover {
    Ok(Some(paths)) -> #(paths, None)
    Ok(None) -> #([], None)
    Error(msg) -> #([], Some("in cover: " <> msg))
  }
  #(
    Model(..model, error: None, cover_error:, has_cover: cover != []),
    effect.batch([set_drawing(drawn.paths), set_cover(cover)]),
  )
}

// Run model.source and record whether it worked. Returns the effect that puts
// its drawing on the canvas, unless the code errored or the drawing is frozen,
// in which case the canvas keeps what it has.
fn draw_source(model: Model) -> #(Model, Effect(Msg)) {
  case model.frozen, run_source(model.shape, data.open_source(model.library)) {
    _, Error(msg) -> #(Model(..model, error: Some(msg)), effect.none())
    True, Ok(drawn) -> #(
      Model(..model, error: None, cover_error: cover_error(drawn)),
      effect.none(),
    )
    False, Ok(drawn) -> show_drawn(model, drawn)
  }
}

// The message for drawn's cover, if it errors.
fn cover_error(drawn: Drawn) -> Option(String) {
  case drawn.cover {
    Error(msg) -> Some("in cover: " <> msg)
    Ok(_) -> None
  }
}

// Show the drawing just opened from the library: its code in the editor, and
// its drawing played from the start. If its code doesn't work, the canvas is
// cleared and its error shown. While frozen, the canvas keeps what it has.
fn show_opened(model: Model) -> #(Model, Effect(Msg)) {
  let source = data.open_source(model.library)
  // Counting this as an edit cancels any pending restart from the last one.
  let model = Model(..model, edits: model.edits + 1, notice: None)
  let mount = editor.mount(source, SetCode)
  case model.frozen, run_source(model.shape, source) {
    True, Ok(drawn) -> #(
      Model(..model, error: None, cover_error: cover_error(drawn)),
      mount,
    )
    True, Error(msg) -> #(Model(..model, error: Some(msg)), mount)
    False, Ok(drawn) -> {
      // A paused animation stays where it is rather than going blank.
      let restart = case model.paused {
        True -> effect.none()
        False -> reset_clock()
      }
      let #(model, show) = show_drawn(model, drawn)
      // A newly opened drawing starts fully covered.
      #(model, effect.batch([mount, recover(), show, restart]))
    }
    False, Error(msg) -> #(
      Model(..model, error: Some(msg), cover_error: None, has_cover: False),
      effect.batch([mount, set_drawing([]), set_cover([])]),
    )
  }
}

fn save(save: fn(Library) -> Nil, library: Library) -> Effect(Msg) {
  effect.from(fn(_dispatch) { save(library) })
}

fn set_cover(paths: List(Path)) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    render.set_cover(list.map(paths, render.render_path(_, path_color)))
  })
}

fn recover() -> Effect(Msg) {
  effect.from(fn(_dispatch) { render.recover() })
}

fn set_drawing(paths: List(Path)) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    render.set_drawing(list.map(paths, render.render_path(_, path_color)))
  })
}

// Run the animation at model.speed, or hold it still if it's paused.
fn apply_speed(model: Model) -> Effect(Msg) {
  let rate = case model.paused {
    True -> 0.0
    False -> model.speed
  }
  effect.from(fn(_dispatch) { render.set_speed(rate) })
}

fn reset_clock() -> Effect(Msg) {
  effect.from(fn(_dispatch) { render.reset_clock() })
}

@external(javascript, "./timer_ffi.mjs", "after")
fn after(ms: Int, callback: fn() -> Nil) -> Nil

// Send msg after ms milliseconds.
fn dispatch_after(ms: Int, msg: Msg) -> Effect(Msg) {
  effect.from(fn(dispatch) { after(ms, fn() { dispatch(msg) }) })
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // Redraw at the new value without touching the clock, so a finished
    // drawing shows each new shape complete as the slider moves.
    SetShape(shape) -> draw_source(Model(..model, shape: shape))

    // While paused, the new speed waits until the animation plays again.
    SetSpeed(speed) -> {
      let model = Model(..model, speed: speed)
      #(model, apply_speed(model))
    }

    TogglePause -> {
      let model = Model(..model, paused: !model.paused)
      #(model, apply_speed(model))
    }

    // Replaying also plays a paused animation, since replaying it paused would
    // just show an empty canvas.
    Replay -> {
      let model = Model(..model, paused: False)
      #(model, effect.batch([reset_clock(), apply_speed(model)]))
    }

    // After each keystroke in the editor, evaluate user code, show it (or its
    // error), and schedule a restart of the animation for when typing pauses.
    SetCode(text) -> {
      let library = data.set_open_source(model.library, text)
      let model = Model(..model, library:, edits: model.edits + 1)
      let #(model, draw) = draw_source(model)
      let restart = case model.error, model.frozen {
        None, False ->
          dispatch_after(restart_delay_ms, RestartAnimation(model.edits))
        _, _ -> effect.none()
      }
      #(
        model,
        effect.batch([save(data.save_open_source, library), draw, restart]),
      )
    }

    LibraryLoaded(library) -> show_opened(Model(..model, library:))

    SetEraser(size) -> #(
      Model(..model, eraser: size),
      effect.from(fn(_dispatch) { render.set_eraser_size(int.to_float(size)) }),
    )

    SetReveal(kind) -> #(Model(..model, reveal: kind), effect.none())

    StartReveal -> #(
      model,
      effect.from(fn(_dispatch) { render.start_reveal(model.reveal) }),
    )

    Recover -> #(model, recover())

    ToggleCoverPanel -> #(
      Model(..model, cover_panel_open: !model.cover_panel_open),
      effect.none(),
    )

    ToggleControls -> #(
      Model(..model, controls_open: !model.controls_open),
      effect.none(),
    )

    // Replacing or removing a cover function asks first, since the editor's
    // undo history doesn't survive the code being replaced.
    ChooseCover(choice) -> {
      let model =
        Model(..model, cover_menu_version: model.cover_menu_version + 1)
      let removing = choice == no_cover_value
      use <- bool.guard(
        !removing && result.is_error(covers.template(choice)),
        #(model, effect.none()),
      )
      case covers.has_cover(data.open_source(model.library)), removing {
        // There's no cover function to remove.
        False, True -> #(model, effect.none())
        False, False -> update(model, ApplyCover(choice))
        True, _ -> {
          let question = case removing {
            True -> "Remove this drawing's cover function?"
            False -> "This drawing already has a cover function. Replace it?"
          }
          #(
            model,
            effect.from(fn(dispatch) {
              case data.confirm(question) {
                True -> dispatch(ApplyCover(choice))
                False -> Nil
              }
            }),
          )
        }
      }
    }

    ApplyCover(choice) -> {
      let source = data.open_source(model.library)
      let changed = case choice == no_cover_value {
        True -> covers.without_cover(source)
        False ->
          covers.template(choice) |> result.try(covers.with_cover(source, _))
      }
      case changed {
        Error(Nil) ->
          show_notice(
            model,
            "fix the code's syntax error before changing its cover",
          )
        Ok(source) -> {
          let library = data.set_open_source(model.library, source)
          let model = Model(..model, library:, edits: model.edits + 1)
          let #(model, draw) = draw_source(model)
          #(
            model,
            effect.batch([
              save(data.save_open_source, library),
              editor.mount(source, SetCode),
              recover(),
              draw,
            ]),
          )
        }
      }
    }

    ChooseDrawing(choice) -> {
      let model = Model(..model, menu_version: model.menu_version + 1)
      case choice == new_drawing_value {
        True -> #(
          model,
          effect.from(fn(dispatch) {
            dispatch(NameChosen(data.prompt_drawing_name()))
          }),
        )
        False ->
          case data.open(model.library, choice) {
            Ok(library) -> {
              let #(model, effects) = show_opened(Model(..model, library:))
              #(model, effect.batch([save(data.save_index, library), effects]))
            }
            Error(Nil) -> #(model, effect.none())
          }
      }
    }

    NameChosen(name) ->
      case string.trim(name), data.add(model.library, name) {
        // Cancelled, or left blank: nothing changes.
        "", _ -> #(model, effect.none())
        trimmed, Error(Nil) ->
          show_notice(model, "name “" <> trimmed <> "” is unavailable")
        _, Ok(library) -> {
          let #(model, effects) = show_opened(Model(..model, library:))
          #(
            model,
            effect.batch([
              save(data.save_open_source, library),
              save(data.save_index, library),
              effects,
            ]),
          )
        }
      }

    ClearNotice(notices) ->
      case notices == model.notices {
        True -> #(Model(..model, notice: None), effect.none())
        False -> #(model, effect.none())
      }

    // Only the latest edit's restart counts: an older one means the code was
    // edited again within restart_delay_ms, so typing hasn't paused yet. A
    // paused animation isn't restarted, because it would stay on an empty canvas.
    RestartAnimation(edits) ->
      case edits == model.edits && !model.frozen && !model.paused {
        True -> #(model, reset_clock())
        False -> #(model, effect.none())
      }

    ToggleFreeze ->
      case model.frozen {
        True -> {
          // Unfreezing draws the latest code and plays it from the start.
          let #(model, draw) = draw_source(Model(..model, frozen: False))
          let restart = case model.error {
            None -> reset_clock()
            Some(_) -> effect.none()
          }
          #(model, effect.batch([draw, restart]))
        }
        False -> #(Model(..model, frozen: True), effect.none())
      }
  }
}

// Show text beside the drawing menu for notice_ms.
fn show_notice(model: Model, text: String) -> #(Model, Effect(Msg)) {
  let notices = model.notices + 1
  #(
    Model(..model, notice: Some(text), notices:),
    dispatch_after(notice_ms, ClearNotice(notices)),
  )
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode, view_library_menu(model), view_error(model)),
    ]),
    view_anim(model),
  ])
}

// The drawing menu in the code panel's header: an archive icon, a drop-down of
// the saved drawings ending in "+ New drawing…", and any notice beside it.
fn view_library_menu(model: Model) -> Element(Msg) {
  let open = model.library.open
  let options =
    list.map(data.names(model.library), fn(name) {
      html.option([attr.value(name), attr.selected(name == open)], name)
    })
  let new_option =
    html.option([attr.value(new_drawing_value)], "+ New drawing…")
  let menu =
    html.select(
      [
        attr.class("library-select"),
        attr.attribute("data-test-id", "drawing-select"),
        attr.attribute("aria-label", "Drawing"),
        attr.attribute("title", "Open or create a drawing"),
        event.on_change(ChooseDrawing),
      ],
      list.append(options, [new_option]),
    )
  // Always an element (empty when there's no notice): an element.none() in a
  // keyed list breaks Lustre's event handling for everything after it.
  let notice = case model.notice {
    None -> html.span([attr.class("library-notice-slot")], [])
    Some(text) ->
      html.span([attr.class("library-notice"), attr.role("alert")], [
        html.text(text),
      ])
  }
  // Keying the menu by menu_version rebuilds it after each choice, so it
  // always shows the open drawing.
  keyed.div([attr.class("library-menu")], [
    #(
      "icon",
      html.span(
        [attr.class("library-icon"), attr.attribute("aria-hidden", "true")],
        [html.text("🗂")],
      ),
    ),
    #("menu-" <> int.to_string(model.menu_version), menu),
    #("notice", notice),
  ])
}

// The error bar under the editor, saying why the code can't be drawn. Nothing
// is rendered while the code works.
fn view_error(model: Model) -> Element(Msg) {
  // A draw error matters most, since then nothing new is drawn at all.
  case option.or(model.error, model.cover_error) {
    None -> element.none()
    Some(msg) ->
      html.div([attr.class("code-error"), attr.role("alert")], [html.text(msg)])
  }
}

fn view_anim(model: Model) -> Element(Msg) {
  let area_class = case model.frozen {
    True -> "canvas-area frozen"
    False -> "canvas-area"
  }
  html.div([attr.class(area_class)], [
    view_snow(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_reveal_code(model),
    view_freeze_button(model),
    view_cover_panel(model),
    view_controls(model),
  ])
}

// The cover panel, in gold along the top of the canvas: a menu that adds a
// ready-made cover function to the code, the eraser's size, a button that puts
// the cover back, and the automatic reveals. Everything but the menu is
// disabled while the drawing has no cover.
fn view_cover_panel(model: Model) -> Element(Msg) {
  let no_cover = !model.has_cover
  let template_menu =
    html.select(
      [
        attr.class("cover-select"),
        attr.attribute("aria-label", "Add a cover"),
        attr.attribute("title", "Add a ready-made cover function to the code"),
        event.on_change(ChooseCover),
      ],
      [
        html.option(
          [attr.value(""), attr.selected(True)],
          "select cover layer…",
        ),
        html.option([attr.value(no_cover_value)], "none"),
        ..list.map(covers.templates, fn(t) {
          html.option([attr.value(t.0)], t.1)
        })
      ],
    )
  let reveal_menu =
    html.select(
      [
        attr.class("cover-select"),
        attr.attribute("aria-label", "Reveal style"),
        attr.disabled(no_cover),
        event.on_change(SetReveal),
      ],
      list.map(reveals, fn(r) {
        html.option([attr.value(r.0), attr.selected(r.0 == model.reveal)], r.1)
      }),
    )
  let #(panel_class, toggle) = case model.cover_panel_open {
    True -> #(
      "cover-panel",
      panel_toggle("▴", "Hide the cover panel", ToggleCoverPanel),
    )
    False -> #(
      "cover-panel collapsed",
      panel_toggle("🎁 ▾", "Show the cover panel", ToggleCoverPanel),
    )
  }
  html.div([attr.class(panel_class)], [
    // Keyed by cover_menu_version, so it goes back to its prompt after each
    // choice.
    keyed.div([attr.class("cover-template")], [
      #("templates-" <> int.to_string(model.cover_menu_version), template_menu),
    ]),
    html.label(
      [attr.class("cover-eraser"), attr.attribute("title", "Eraser size")],
      [
        html.span(
          [attr.class("eraser-icon"), attr.attribute("aria-hidden", "true")],
          [],
        ),
        html.input([
          attr.type_("range"),
          attr.class("cover-slider"),
          attr.attribute("min", min_eraser),
          attr.attribute("max", max_eraser),
          attr.attribute("step", "5"),
          attr.attribute("aria-label", "Eraser size"),
          attr.value(int.to_string(model.eraser)),
          attr.disabled(no_cover),
          event.on_input(fn(text) {
            SetEraser(result.unwrap(int.parse(text), model.eraser))
          }),
        ]),
        html.span([attr.class("cover-value")], [
          html.text(int.to_string(model.eraser)),
        ]),
      ],
    ),
    cover_button("🎁 re-cover", "Put the cover back", Recover, no_cover),
    html.span([attr.class("cover-divider")], []),
    reveal_menu,
    cover_button("🪄", "Reveal the drawing", StartReveal, no_cover),
    toggle,
  ])
}

// The button that collapses a panel to a small tab, and expands it again. A
// collapsed panel shows only this button (see .collapsed in animator.css); its
// other controls stay in the page, hidden.
fn panel_toggle(label: String, title: String, msg: Msg) -> Element(Msg) {
  html.button(
    [
      attr.class("icon-btn panel-toggle"),
      attr.attribute("title", title),
      attr.attribute("aria-label", title),
      event.on_click(msg),
    ],
    [html.text(label)],
  )
}

fn cover_button(
  icon: String,
  title: String,
  msg: Msg,
  disabled: Bool,
) -> Element(Msg) {
  html.button(
    [
      attr.class("icon-btn cover-btn go-btn"),
      attr.attribute("title", title),
      attr.attribute("aria-label", title),
      attr.disabled(disabled),
      event.on_click(msg),
    ],
    [html.text(icon)],
  )
}

// How many snowflakes fall while the drawing is frozen.
const snowflake_count = 70

// Snowflakes drifting down behind the drawing while it is frozen. Each flake's
// position, size, and timing come from its index, so they look scattered but
// stay put across re-renders (the CSS animation does the falling).
fn view_snow(model: Model) -> Element(Msg) {
  case model.frozen {
    False -> element.none()
    True ->
      html.div(
        [attr.class("snow"), attr.attribute("aria-hidden", "true")],
        list.index_map(list.repeat(Nil, snowflake_count), fn(_, i) {
          view_snowflake(i)
        }),
      )
  }
}

fn view_snowflake(i: Int) -> Element(Msg) {
  let left = { i * 37 + 11 } % 100
  let size = 2 + { i * 7 } % 4
  let duration = 7 + { i * 13 } % 7
  // A negative delay starts each flake partway through its fall, so the snow
  // fills the area at once instead of all arriving from the top together.
  let delay = { i * 53 } % { duration * 10 }
  let drift = { i * 29 } % 60 - 30
  html.span(
    [
      attr.class("snowflake"),
      attr.style("left", int.to_string(left) <> "%"),
      attr.style("width", int.to_string(size) <> "px"),
      attr.style("height", int.to_string(size) <> "px"),
      attr.style("animation-duration", int.to_string(duration) <> "s"),
      attr.style(
        "animation-delay",
        "-"
          <> int.to_string(delay / 10)
          <> "."
          <> int.to_string(delay % 10)
          <> "s",
      ),
      attr.style("--drift", int.to_string(drift) <> "px"),
    ],
    [],
  )
}

// The playback buttons and the shape and speed sliders, in a panel overlaid on
// the bottom of the canvas.
fn view_controls(model: Model) -> Element(Msg) {
  let #(pause_icon, pause_title) = case model.paused {
    True -> #("▶", "Play animation")
    False -> #("⏸", "Pause animation")
  }
  let #(panel_class, toggle) = case model.controls_open {
    True -> #(
      "controls",
      panel_toggle("▾", "Hide the playback panel", ToggleControls),
    )
    False -> #(
      "controls collapsed",
      panel_toggle("▶ ▴", "Show the playback panel", ToggleControls),
    )
  }
  html.div([attr.class(panel_class)], [
    toggle,
    html.div([attr.class("control-buttons")], [
      control_button("↻", "Replay animation", Replay),
      control_button(pause_icon, pause_title, TogglePause),
    ]),
    view_slider(
      label: "shape",
      value_text: int.to_string(model.shape),
      test_id: "shape-slider",
      min: "0",
      max: "100",
      step: "1",
      value: int.to_string(model.shape),
      // A range input only ever reports a whole number here, so the fallback
      // just keeps the current value.
      on_input: fn(text) {
        SetShape(result.unwrap(int.parse(text), model.shape))
      },
    ),
    view_slider(
      label: "speed",
      value_text: float.to_string(float.to_precision(model.speed, 1)) <> "×",
      test_id: "speed-slider",
      min: min_speed,
      max: max_speed,
      step: speed_step,
      value: float.to_string(model.speed),
      on_input: fn(text) { SetSpeed(parse_number(text, model.speed)) },
    ),
  ])
}

fn control_button(icon: String, title: String, msg: Msg) -> Element(Msg) {
  html.button(
    [
      attr.class("icon-btn control-btn"),
      attr.attribute("title", title),
      attr.attribute("aria-label", title),
      event.on_click(msg),
    ],
    [html.text(icon)],
  )
}

// The number in text, which a range input writes as "1" or as "0.5", or
// fallback if it isn't one.
fn parse_number(text: String, fallback: Float) -> Float {
  case float.parse(text) {
    Ok(x) -> x
    Error(Nil) ->
      int.parse(text) |> result.map(int.to_float) |> result.unwrap(fallback)
  }
}

// One labelled slider, showing its current value beside it.
fn view_slider(
  label label: String,
  value_text value_text: String,
  test_id test_id: String,
  min min: String,
  max max: String,
  step step: String,
  value value: String,
  on_input on_input: fn(String) -> Msg,
) -> Element(Msg) {
  html.label([attr.class("control")], [
    html.span([attr.class("control-label")], [html.text(label)]),
    html.input([
      attr.type_("range"),
      attr.class("control-slider"),
      attr.attribute("data-test-id", test_id),
      attr.attribute("min", min),
      attr.attribute("max", max),
      attr.attribute("step", step),
      attr.value(value),
      event.on_input(on_input),
    ]),
    html.span([attr.class("control-value")], [html.text(value_text)]),
  ])
}

// Freezes and unfreezes the drawing, overlaid on the top-right of the canvas.
fn view_freeze_button(model: Model) -> Element(Msg) {
  let #(class, title) = case model.frozen {
    True -> #("icon-btn freeze-btn active", "Unfreeze drawing")
    False -> #("icon-btn freeze-btn", "Freeze drawing")
  }
  html.button(
    [
      attr.class(class),
      attr.attribute("title", title),
      attr.attribute("aria-pressed", case model.frozen {
        True -> "true"
        False -> "false"
      }),
      event.on_click(ToggleFreeze),
    ],
    [html.text("❄")],
  )
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}

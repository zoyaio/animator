// The browser timer behind app.gleam's delayed messages.

// Call `callback` once, after `ms` milliseconds.
export function after(ms, callback) {
  setTimeout(callback, ms);
}

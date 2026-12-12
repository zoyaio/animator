// Small DOM helpers behind app.gleam's effects.

// Set the value of the <select> that matches selector, choosing the option with
// that value. Lustre only touches a select when its view changes, so this puts
// a menu back on the right option after a choice that changed nothing.
export function setSelectValue(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.value = value;
}

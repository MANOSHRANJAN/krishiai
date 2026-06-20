// router.js — hash-based router. Routes register a render(root, params) function.
// On navigate, the previous route's cleanup() (if returned) is called.

const routes = new Map();
let currentCleanup = null;
let currentName = null;

export function route(name, renderFn) {
  routes.set(name, renderFn);
}

export function navigate(name, params) {
  const hash = "#/" + name + (params ? "?" + new URLSearchParams(params).toString() : "");
  if (location.hash !== hash) {
    location.hash = hash;
  } else {
    // re-render manually if same route
    render();
  }
}

function parse() {
  const raw = (location.hash || "#/home").replace(/^#\/?/, "");
  const [name, qs] = raw.split("?");
  const params = {};
  if (qs) for (const [k, v] of new URLSearchParams(qs)) params[k] = v;
  return { name: name || "home", params };
}

export function render() {
  const root = document.getElementById("app");
  if (!root) return;
  const { name, params } = parse();
  const renderFn = routes.get(name) || routes.get("home");
  if (!renderFn) {
    root.innerHTML = "<p style='padding:24px'>Route not found: " + name + "</p>";
    return;
  }
  if (typeof currentCleanup === "function") {
    try { currentCleanup(); } catch (_) {}
    currentCleanup = null;
  }
  root.innerHTML = "";
  currentName = name;
  const cleanup = renderFn(root, params);
  if (typeof cleanup === "function") currentCleanup = cleanup;
  window.scrollTo({ top: 0, behavior: "instant" });
}

export function currentRoute() { return currentName; }

export function start() {
  window.addEventListener("hashchange", render);
  render();
}

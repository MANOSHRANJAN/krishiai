// chrome.js — shared shells: app bar and bottom nav.

import { icon } from "./icons.js";
import { t, getLang, setLang, LANG_META } from "./i18n.js";
import { navigate, currentRoute } from "./router.js";
import { getState, saveState } from "./storage.js";
import { escapeHTML } from "./ui.js";

const NAV_ITEMS = [
  { route: "home",     iconName: "home",       labelKey: "home" },
  { route: "doctor",   iconName: "doctor",     labelKey: "plantDoctor" },
  { route: "assistant",iconName: "assistant",  labelKey: "assistant" },
  { route: "fertilizer", iconName: "fertilizer", labelKey: "fertilizer" },
  { route: "mandi",    iconName: "mandi",      labelKey: "mandi" },
];

export function appBar({ title, showBack = false, showLangPicker = true }) {
  const bar = document.createElement("div");
  bar.className = "app-bar";

  if (showBack) {
    const back = document.createElement("button");
    back.className = "app-bar__back";
    back.setAttribute("aria-label", t("back"));
    back.innerHTML = icon("back", { size: 22 });
    back.addEventListener("click", () => {
      if (history.length > 1) history.back();
      else navigate("home");
    });
    bar.appendChild(back);
  }

  const titleEl = document.createElement("div");
  titleEl.className = "app-bar__title";
  titleEl.textContent = title || t("appName");
  bar.appendChild(titleEl);

  // Demo chip — always visible since this is offline demo data
  const demo = document.createElement("span");
  demo.className = "demo-chip";
  demo.textContent = t("demoMode");
  bar.appendChild(demo);

  if (showLangPicker) bar.appendChild(buildLangPicker());

  return bar;
}

function buildLangPicker() {
  const wrap = document.createElement("div");
  wrap.className = "lang-picker";
  wrap.setAttribute("role", "group");
  wrap.setAttribute("aria-label", "Language");

  const cur = getLang();
  for (const code of ["en", "hi", "as"]) {
    const meta = LANG_META[code];
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = meta.short;
    b.title = meta.label;
    b.setAttribute("aria-pressed", code === cur ? "true" : "false");
    b.addEventListener("click", () => {
      setLang(code);
      saveState({ lang: code });
      // re-render current route
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    wrap.appendChild(b);
  }
  return wrap;
}

export function bottomNav() {
  const nav = document.createElement("nav");
  nav.className = "bottom-nav";
  nav.setAttribute("aria-label", "Primary");

  const cur = currentRoute() || "home";
  for (const item of NAV_ITEMS) {
    const btn = document.createElement("button");
    btn.type = "button";
    if (cur === item.route) btn.setAttribute("aria-current", "page");
    btn.innerHTML = `
      <span class="icon" aria-hidden="true">${icon(item.iconName, { size: 26 })}</span>
      <span>${escapeHTML(t(item.labelKey))}</span>
    `;
    btn.addEventListener("click", () => navigate(item.route));
    nav.appendChild(btn);
  }
  return nav;
}

// Convenience wrapper used by every page module:
//   const { container, page } = renderShell(root, { title, showBack });
//   page.append(...your content...);
export function renderShell(root, { title, showBack = false, showNav = true } = {}) {
  root.innerHTML = "";
  root.appendChild(appBar({ title, showBack }));
  const page = document.createElement("main");
  page.className = "page";
  root.appendChild(page);
  if (showNav) root.appendChild(bottomNav());
  return { container: root, page };
}

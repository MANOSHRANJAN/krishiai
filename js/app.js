// app.js — entry point. Loads state, registers routes, starts router.

import { route, start, navigate } from "./router.js";
import { loadState, saveState } from "./storage.js";
import { setLang } from "./i18n.js";

import { renderOnboarding } from "./modules/onboarding.js";
import { renderHome }       from "./modules/home.js";
import { renderDoctor }     from "./modules/doctor.js";
import { renderAssistant }  from "./modules/assistant.js";
import { renderFertilizer } from "./modules/fertilizer.js";
import { renderWeather }    from "./modules/weather.js";
import { renderMandi }      from "./modules/mandi.js";
import { renderRecommend }  from "./modules/recommend.js";
import { renderMarket }     from "./modules/market.js";
import { renderSchemes }    from "./modules/schemes.js";

// Restore language from saved state (and sync <html lang>)
const state = loadState();
setLang(state.lang || "en");

// Routes — onboarding gate
route("home", (root, params) => {
  if (!loadState().onboarded) return renderOnboarding(root);
  return renderHome(root, params);
});
route("onboarding", (root) => renderOnboarding(root));
route("doctor",     (root, p) => loadState().onboarded ? renderDoctor(root, p)     : renderOnboarding(root));
route("assistant",  (root, p) => loadState().onboarded ? renderAssistant(root, p)  : renderOnboarding(root));
route("fertilizer", (root, p) => loadState().onboarded ? renderFertilizer(root, p) : renderOnboarding(root));
route("weather",    (root, p) => loadState().onboarded ? renderWeather(root, p)    : renderOnboarding(root));
route("mandi",      (root, p) => loadState().onboarded ? renderMandi(root, p)      : renderOnboarding(root));
route("recommend",  (root, p) => loadState().onboarded ? renderRecommend(root, p)  : renderOnboarding(root));
route("market",     (root, p) => loadState().onboarded ? renderMarket(root, p)     : renderOnboarding(root));
route("schemes",    (root, p) => loadState().onboarded ? renderSchemes(root, p)    : renderOnboarding(root));

// Default to home if no hash
if (!location.hash) location.hash = "#/home";

start();

// Remove the boot splash once the app has painted its first route
requestAnimationFrame(() => {
  const splash = document.getElementById("boot-splash");
  if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
});

// Expose for quick console debugging
window.__agri = { saveState, navigate, state: () => loadState() };

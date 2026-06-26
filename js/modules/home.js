// home.js — Home dashboard with hero, big actions, today's weather + price.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, setActiveCrop } from "../storage.js";
import { getCrop } from "../data/crops.js";
import { getLocation } from "../data/locations.js";
import { getForecast, getFarmingTip } from "../data/weather.js";
import { bestPrice, PRICE_UNIT } from "../data/mandi.js";
import { speak } from "../voice.js";
import { navigate, render as rerender } from "../router.js";
import { escapeHTML } from "../ui.js";

export function renderHome(root) {
  const state = getState();
  const lang = getLang();
  const crop = getCrop(state.activeCropId);
  const loc  = getLocation(state.locationId);

  const { page } = renderShell(root, { title: t("appName"), showBack: false });

  // Crop switcher — only show if user grows more than one (or any, so they can add)
  const cropIds = state.cropIds || [];
  const switcher = document.createElement("div");
  switcher.className = "crop-switcher";
  switcher.setAttribute("role", "tablist");
  switcher.setAttribute("aria-label", t("yourCrops"));
  for (const cid of cropIds) {
    const c = getCrop(cid);
    if (!c) continue;
    const isActive = cid === state.activeCropId;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "crop-chip" + (isActive ? " crop-chip--active" : "");
    chip.setAttribute("role", "tab");
    chip.setAttribute("aria-selected", isActive ? "true" : "false");
    chip.innerHTML = `
      <span class="crop-chip__dot" style="background:${c.color};">${escapeHTML(c.short)}</span>
      <span class="crop-chip__name">${escapeHTML(tn(c.name))}</span>
    `;
    chip.addEventListener("click", () => {
      if (cid === state.activeCropId) return;
      setActiveCrop(cid);
      rerender();
    });
    switcher.appendChild(chip);
  }
  const addChip = document.createElement("button");
  addChip.type = "button";
  addChip.className = "crop-chip crop-chip--add";
  addChip.innerHTML = `<span style="font-weight:800;">＋</span> <span>${escapeHTML(t("addCrop"))}</span>`;
  addChip.addEventListener("click", () => navigate("onboarding"));
  switcher.appendChild(addChip);
  page.appendChild(switcher);

  // Hero greeting card
  const today = getForecast(state.locationId, new Date().getMonth())[0];
  const tip = getFarmingTip(getForecast(state.locationId, new Date().getMonth()), state.activeCropId);

  const hero = document.createElement("section");
  hero.className = "card card--hero";
  hero.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
      <div>
        <p style="margin:0; opacity:.85; font-size:14px;">${escapeHTML(t("helloFarmer"))}</p>
        <h1 style="margin:4px 0 0; font-size:24px;">${escapeHTML(tn(crop?.name) || "")}</h1>
        <p style="margin:2px 0 0; opacity:.9; font-size:14px;">${escapeHTML(tn(loc?.name) || "")}, ${escapeHTML(loc?.state || "")}</p>
      </div>
      <div style="text-align:right;">
        <div style="font-size:36px; font-weight:800; line-height:1;">${today.temp}°</div>
        <div style="font-size:13px; opacity:.85;">${escapeHTML(tn(today.cond))}</div>
      </div>
    </div>
    <div style="margin-top:14px; padding:12px; background:rgba(255,255,255,.18); border-radius:14px; font-size:15px; line-height:1.45;">
      ${escapeHTML(tn(tip))}
    </div>
    <div style="display:flex; gap:8px; margin-top:12px;">
      <button class="chip" id="speak-tip" aria-label="${escapeHTML(t("listen"))}" style="background:rgba(255,255,255,.2); color:#fff; box-shadow:none;">
        <span class="icon" aria-hidden="true">${icon("speaker", { size: 18 })}</span>
        ${escapeHTML(t("listen"))}
      </button>
    </div>
  `;
  page.appendChild(hero);

  hero.querySelector("#speak-tip").addEventListener("click", () => {
    speak(`${tn(crop?.name)}. ${tn(tip)}`, lang);
  });

  // Primary action — scan crop
  const primary = document.createElement("button");
  primary.className = "capture-btn";
  primary.style.minHeight = "96px";
  primary.innerHTML = `
    <span class="icon" aria-hidden="true">${icon("camera", { size: 36 })}</span>
    <span style="display:flex; flex-direction:column; align-items:flex-start; line-height:1.2;">
      <span>${escapeHTML(t("scanCrop"))}</span>
      <span style="font-size:13px; font-weight:500; opacity:.9;">${escapeHTML(t("scanCropSub"))}</span>
    </span>
  `;
  primary.addEventListener("click", () => navigate("doctor"));
  page.appendChild(primary);

  // Quick actions tiles
  const heading = document.createElement("h2");
  heading.style.margin = "8px 0 0";
  heading.style.fontSize = "18px";
  heading.textContent = t("quickActions");
  page.appendChild(heading);

  const grid = document.createElement("div");
  grid.className = "grid-2";
  grid.append(
    tile(icon("assistant", { size: 32 }), t("askAQuestion"),    t("askAQuestionSub"),    "#1565c0", () => navigate("assistant")),
    tile(icon("fertilizer", { size: 32 }), t("checkFertilizer"), t("checkFertilizerSub"), "#6a1b9a", () => navigate("fertilizer")),
  );
  page.appendChild(grid);

  // Today's weather + price summary cards
  const today2 = getForecast(state.locationId, new Date().getMonth())[0];
  const summaryGrid = document.createElement("div");
  summaryGrid.className = "grid-2";

  const weatherTile = document.createElement("button");
  weatherTile.className = "tile";
  weatherTile.style.background = "linear-gradient(135deg,#42a5f5,#1565c0)";
  weatherTile.style.color = "#fff";
  weatherTile.innerHTML = `
    <span class="icon" aria-hidden="true">${icon(today2.icon, { size: 36 })}</span>
    <p class="tile__title" style="color:#fff;">${escapeHTML(t("todayWeather"))}</p>
    <p class="tile__sub" style="color:rgba(255,255,255,.85);">${today2.hi}° / ${today2.lo}° · ${today2.rainPct}% ${escapeHTML(t("rainChance"))}</p>
  `;
  weatherTile.addEventListener("click", () => navigate("weather"));
  summaryGrid.appendChild(weatherTile);

  const best = bestPrice(state.activeCropId, state.locationId);
  const priceTile = document.createElement("button");
  priceTile.className = "tile";
  priceTile.style.background = "linear-gradient(135deg,#66bb6a,#2e7d32)";
  priceTile.style.color = "#fff";
  if (best) {
    priceTile.innerHTML = `
      <span class="icon" aria-hidden="true">${icon("mandi", { size: 36 })}</span>
      <p class="tile__title" style="color:#fff;">${escapeHTML(t("todayPrice"))}</p>
      <p class="tile__sub" style="color:rgba(255,255,255,.85);">₹${best.price} / ${PRICE_UNIT(state.activeCropId)} · ${escapeHTML(tn(best.location.name))}</p>
    `;
  } else {
    priceTile.innerHTML = `
      <span class="icon" aria-hidden="true">${icon("mandi", { size: 36 })}</span>
      <p class="tile__title" style="color:#fff;">${escapeHTML(t("mandi"))}</p>
    `;
  }
  priceTile.addEventListener("click", () => navigate("mandi"));
  summaryGrid.appendChild(priceTile);

  page.appendChild(summaryGrid);

  // More features (Recommend / Market / Schemes)
  const more = document.createElement("h2");
  more.style.margin = "8px 0 0";
  more.style.fontSize = "18px";
  more.textContent = t("more") || "More";
  page.appendChild(more);

  const moreGrid = document.createElement("div");
  moreGrid.className = "grid-2";
  moreGrid.appendChild(tile(icon("seedling", { size: 32 }), t("recommendTitle"), t("recommendIntro"), "#33691e", () => navigate("recommend")));
  moreGrid.appendChild(tile(icon("cart",     { size: 32 }), t("marketTitle"),     t("marketIntro"),     "#bf360c", () => navigate("market")));
  page.appendChild(moreGrid);

  const schemesTile = tile(icon("scheme", { size: 32 }), t("schemesTitle"), t("schemesIntro"), "#1565c0", () => navigate("schemes"));
  schemesTile.style.width = "100%";
  page.appendChild(schemesTile);

  // Location chip (multi-crop is handled by the switcher above)
  const ctxRow = document.createElement("div");
  ctxRow.className = "context-strip";
  ctxRow.innerHTML = `
    <span class="chip chip--soft">
      <span class="icon" aria-hidden="true">${icon("pin", { size: 16 })}</span>
      ${escapeHTML(tn(loc?.name) || "")}
    </span>
    <button class="chip chip--accent" id="change-onboarding" style="cursor:pointer;">
      ${escapeHTML(t("changeCrop"))}
    </button>
  `;
  page.appendChild(ctxRow);
  ctxRow.querySelector("#change-onboarding").addEventListener("click", () => navigate("onboarding"));
}

function tile(iconHtml, title, sub, color, onClick) {
  const b = document.createElement("button");
  b.className = "tile";
  b.innerHTML = `
    <span class="icon" aria-hidden="true" style="color:${color}">${iconHtml}</span>
    <p class="tile__title">${escapeHTML(title)}</p>
    <p class="tile__sub">${escapeHTML(sub)}</p>
  `;
  b.addEventListener("click", onClick);
  return b;
}

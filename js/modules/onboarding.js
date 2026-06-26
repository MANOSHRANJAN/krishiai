// onboarding.js — 3-step wizard: language → crop → location.

import { t, setLang, getLang, LANG_META, tn } from "../i18n.js";
import { CROPS } from "../data/crops.js";
import { LOCATIONS } from "../data/locations.js";
import { saveState, getState } from "../storage.js";
import { icon } from "../icons.js";
import { escapeHTML, h } from "../ui.js";
import { navigate } from "../router.js";

export function renderOnboarding(root) {
  let step = 1;
  const existing = getState();
  const draft = {
    lang: existing.lang || "en",
    cropIds: Array.isArray(existing.cropIds) && existing.cropIds.length
      ? [...existing.cropIds]
      : (existing.cropId ? [existing.cropId] : []),
    locationId: existing.locationId || null,
  };

  // Build the overlay shell once; re-render the inner card per step.
  root.innerHTML = "";
  const overlay = h(`<div class="onboard" role="dialog" aria-modal="true"></div>`);
  root.appendChild(overlay);

  function renderStep() {
    overlay.innerHTML = "";
    const card = document.createElement("div");
    card.className = "onboard__card";
    overlay.appendChild(card);

    if (step === 1) renderLang(card);
    else if (step === 2) renderCrop(card);
    else renderLoc(card);
  }

  function renderLang(card) {
    card.innerHTML = `
      <p class="onboard__step">${escapeHTML(t("welcome"))} · 1 / 3</p>
      <h2 class="onboard__title">${escapeHTML(t("pickLang"))}</h2>
      <div class="opt-grid" id="lang-grid"></div>
      <button class="btn btn--primary btn--lg btn--block" id="next-btn">${escapeHTML(t("next"))}</button>
    `;
    const grid = card.querySelector("#lang-grid");
    for (const code of ["en", "hi", "as"]) {
      const meta = LANG_META[code];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = draft.lang === code ? "selected" : "";
      btn.innerHTML = `<span class="icon">${icon("globe", { size: 28 })}</span><span>${escapeHTML(meta.native)}</span>`;
      btn.addEventListener("click", () => {
        draft.lang = code;
        setLang(code);
        renderStep(); // re-render in chosen language
      });
      grid.appendChild(btn);
    }
    card.querySelector("#next-btn").addEventListener("click", () => {
      step = 2;
      renderStep();
    });
  }

  function renderCrop(card) {
    const count = draft.cropIds.length;
    card.innerHTML = `
      <p class="onboard__step">2 / 3</p>
      <h2 class="onboard__title">${escapeHTML(t("pickCrop"))}</h2>
      <p class="page__sub" style="margin:-8px 0 0;">${escapeHTML(t("pickCropsHelp"))}</p>
      <div class="opt-grid" id="crop-grid" style="grid-template-columns: repeat(3, 1fr);"></div>
      <p id="sel-count" style="margin:0; font-weight:700; color:var(--c-primary); text-align:center; min-height: 1.4em;">
        ${count ? escapeHTML(t("selectedCount", { n: count })) : escapeHTML(t("needAtLeastOne"))}
      </p>
      <div style="display:flex; gap:12px;">
        <button class="btn btn--ghost" id="back-btn" style="flex:1;">${escapeHTML(t("back"))}</button>
        <button class="btn btn--primary" id="next-btn" style="flex:2;" ${count ? "" : "disabled"}>${escapeHTML(t("next"))}</button>
      </div>
    `;
    const grid = card.querySelector("#crop-grid");
    for (const c of CROPS) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isOn = draft.cropIds.includes(c.id);
      btn.className = isOn ? "selected" : "";
      btn.setAttribute("aria-pressed", isOn ? "true" : "false");
      btn.innerHTML = `
        <span class="icon" style="background:${c.color};color:#fff;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px; position:relative;">
          ${escapeHTML(c.short)}
          ${isOn ? `<span style="position:absolute; bottom:-4px; right:-4px; background:var(--c-primary); color:#fff; width:20px; height:20px; border-radius:50%; display:grid; place-items:center; font-size:13px; font-weight:800; border:2px solid var(--c-surface);">✓</span>` : ""}
        </span>
        <span style="font-size:13px;text-align:center;">${escapeHTML(tn(c.name))}</span>
      `;
      btn.addEventListener("click", () => {
        const idx = draft.cropIds.indexOf(c.id);
        if (idx >= 0) draft.cropIds.splice(idx, 1);
        else draft.cropIds.push(c.id);
        renderStep();
      });
      grid.appendChild(btn);
    }
    card.querySelector("#back-btn").addEventListener("click", () => { step = 1; renderStep(); });
    const nextBtn = card.querySelector("#next-btn");
    nextBtn.addEventListener("click", () => {
      if (!draft.cropIds.length) return;
      step = 3;
      renderStep();
    });
  }

  function renderLoc(card) {
    card.innerHTML = `
      <p class="onboard__step">3 / 3</p>
      <h2 class="onboard__title">${escapeHTML(t("pickLocation"))}</h2>
      <div class="field">
        <input type="text" id="loc-search" placeholder="${escapeHTML(t("pickLocation"))}" autocomplete="off"/>
      </div>
      <div id="loc-list" style="max-height:280px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; margin: -8px 0;"></div>
      <div style="display:flex; gap:12px;">
        <button class="btn btn--ghost" id="back-btn" style="flex:1;">${escapeHTML(t("back"))}</button>
        <button class="btn btn--primary" id="finish-btn" style="flex:2;" ${draft.locationId ? "" : "disabled"}>${escapeHTML(t("finish"))}</button>
      </div>
    `;
    const list = card.querySelector("#loc-list");
    const search = card.querySelector("#loc-search");
    const finishBtn = card.querySelector("#finish-btn");

    function paint(filter) {
      list.innerHTML = "";
      const f = (filter || "").toLowerCase().trim();
      const items = LOCATIONS.filter(l => {
        if (!f) return true;
        const name = tn(l.name).toLowerCase();
        return name.includes(f) || l.state.toLowerCase().includes(f) || l.id.includes(f);
      }).slice(0, 12);
      for (const l of items) {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "fert-list-item" + (draft.locationId === l.id ? " selected" : "");
        if (draft.locationId === l.id) {
          row.style.background = "var(--c-primary-soft)";
          row.style.color = "var(--c-primary-dark)";
        }
        row.innerHTML = `
          <span class="icon" style="color:var(--c-primary)">${icon("pin", { size: 22 })}</span>
          <div style="flex:1;">
            <div class="fert-list-item__name">${escapeHTML(tn(l.name))}</div>
            <div class="fert-list-item__npk">${escapeHTML(l.state)}</div>
          </div>
        `;
        row.addEventListener("click", () => {
          draft.locationId = l.id;
          finishBtn.disabled = false;
          paint(search.value);
        });
        list.appendChild(row);
      }
    }
    paint("");
    search.addEventListener("input", () => paint(search.value));

    card.querySelector("#back-btn").addEventListener("click", () => { step = 2; renderStep(); });
    finishBtn.addEventListener("click", () => {
      if (!draft.locationId || !draft.cropIds.length) return;
      saveState({
        onboarded: true,
        lang: draft.lang,
        cropIds: draft.cropIds,
        activeCropId: draft.cropIds[0],
        locationId: draft.locationId,
      });
      navigate("home");
    });
  }

  renderStep();
}
